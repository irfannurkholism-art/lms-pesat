import "dotenv/config";
import express from "express";
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EMBEDDED_SLOT = "<!-- CBT_EMBEDDED_DATA_SLOT -->";
let standaloneBuildPromise: Promise<string> | null = null;

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readExistingStandaloneHtml(): string | null {
  const candidates = [
    path.resolve(__dirname, "export", "index.html"),
    path.resolve(__dirname, "dist", "index.html"),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const html = fs.readFileSync(filePath, "utf8");
      if (html.includes('data-cbt-bundle="js"')) {
        return html;
      }
    }
  }
  return null;
}

async function ensureStandaloneTemplateHtml(forceRebuild = false): Promise<string> {
  if (!forceRebuild) {
    const existing = readExistingStandaloneHtml();
    if (existing) {
      return existing;
    }
  }

  if (!standaloneBuildPromise) {
    standaloneBuildPromise = (async () => {
      const viteBin = path.resolve(__dirname, "node_modules", "vite", "bin", "vite.js");
      const singleFileScript = path.resolve(__dirname, "scripts", "build-singlefile.mjs");

      if (!fs.existsSync(viteBin) || !fs.existsSync(singleFileScript)) {
        throw new Error(
          "Skrip build satu file tidak ditemukan di server. Pastikan aplikasi sudah di-build."
        );
      }

      await execFileAsync(process.execPath, [viteBin, "build"], {
        cwd: __dirname,
        timeout: 90000,
        maxBuffer: 10 * 1024 * 1024,
      });

      await execFileAsync(process.execPath, [singleFileScript], {
        cwd: __dirname,
        timeout: 30000,
        maxBuffer: 10 * 1024 * 1024,
      });

      const builtHtml = readExistingStandaloneHtml();
      if (!builtHtml) {
        throw new Error("Build selesai tetapi file index.html mandiri tidak ditemukan.");
      }
      return builtHtml;
    })().finally(() => {
      standaloneBuildPromise = null;
    });
  }

  return standaloneBuildPromise;
}

function injectDataIntoStandaloneHtml(
  templateHtml: string,
  payload: {
    snapshot?: unknown;
    firebasePref?: unknown;
    pageTitle?: string;
    versionStamp?: string;
  }
): string {
  const versionStamp =
    typeof payload.versionStamp === "string" && payload.versionStamp.trim()
      ? payload.versionStamp.trim()
      : `cbt-${Date.now()}`;

  const embeddedScript = `<script id="cbt-embedded-data">window.__CBT_EMBEDDED_VERSION__=${escapeJsonForScript(
    versionStamp
  )};window.__CBT_EMBEDDED_DATA__=${escapeJsonForScript(
    payload.snapshot ?? {}
  )};window.__CBT_FIREBASE_PREF__=${escapeJsonForScript(
    payload.firebasePref ?? null
  )};</script>`;

  let finalHtml = templateHtml;

  if (typeof payload.pageTitle === "string" && payload.pageTitle.trim()) {
    const safeTitle = escapeHtmlText(payload.pageTitle.trim().slice(0, 180));
    finalHtml = finalHtml.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${safeTitle}</title>`);
  }

  if (finalHtml.includes(EMBEDDED_SLOT)) {
    finalHtml = finalHtml.replace(EMBEDDED_SLOT, () => embeddedScript);
  } else if (finalHtml.includes('<script type="module" data-cbt-bundle="js">')) {
    finalHtml = finalHtml.replace(
      '<script type="module" data-cbt-bundle="js">',
      () => `${embeddedScript}\n    <script type="module" data-cbt-bundle="js">`
    );
  } else {
    finalHtml = finalHtml.replace("</body>", () => `${embeddedScript}\n  </body>`);
  }

  return finalHtml;
}

interface EssayGradeInput {
  questionId: string;
  pertanyaan: string;
  rubrik: string;
  kunciJawaban: string;
  bobotSkor: number;
  jawabanSiswa: string;
}

interface EssayGradeResult {
  questionId: string;
  skor: number;
  catatanAI: string;
  statusKualitas: "Sangat Baik" | "Baik" | "Cukup" | "Perlu Perbaikan";
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        const delayMs = 600 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "8mb" }));
  app.use(express.urlencoded({ extended: false, limit: "8mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, aiAvailable: Boolean(getGeminiClient()) });
  });

  app.get("/api/standalone-html", async (req, res) => {
    try {
      const forceRebuild =
        req.query.rebuild === "1" && process.env.NODE_ENV !== "production";
      const html = await ensureStandaloneTemplateHtml(forceRebuild);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      if (req.query.download === "1") {
        res.setHeader("Content-Disposition", 'attachment; filename="index.html"');
      }
      res.send(html);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Gagal menyiapkan file index.html mandiri di server.";
      console.error("Standalone HTML Error:", err);
      res.status(500).json({
        ok: false,
        error: message,
      });
    }
  });

  app.post("/api/standalone-html/download", async (req, res) => {
    try {
      const rawPayload =
        typeof req.body?.payload === "string"
          ? (JSON.parse(req.body.payload) as Record<string, unknown>)
          : ((req.body ?? {}) as Record<string, unknown>);

      const templateHtml = await ensureStandaloneTemplateHtml(false);
      const finalHtml = injectDataIntoStandaloneHtml(templateHtml, {
        snapshot:
          rawPayload && typeof rawPayload.snapshot === "object" && rawPayload.snapshot !== null
            ? rawPayload.snapshot
            : {},
        firebasePref:
          rawPayload && typeof rawPayload.firebasePref === "object"
            ? rawPayload.firebasePref
            : null,
        pageTitle:
          typeof rawPayload?.pageTitle === "string" ? rawPayload.pageTitle : undefined,
        versionStamp:
          typeof rawPayload?.versionStamp === "string" ? rawPayload.versionStamp : undefined,
      });

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="index.html"');
      res.setHeader("Cache-Control", "no-store");
      res.send(finalHtml);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Gagal mengunduh file index.html mandiri dari server.";
      console.error("Standalone HTML Download Error:", err);
      res.status(500).json({ ok: false, error: message });
    }
  });

  app.post("/api/send-to-sheets", async (req, res) => {
    try {
      const body = req.body as { webhookUrl?: string; payload?: Record<string, unknown> };
      const rawUrl = typeof body?.webhookUrl === "string" ? body.webhookUrl.trim() : "";

      if (!rawUrl) {
        res.status(400).json({ ok: false, error: "URL Webhook Google Apps Script belum diisi." });
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        res.status(400).json({ ok: false, error: "Format URL Webhook tidak valid." });
        return;
      }

      if (parsedUrl.protocol !== "https:") {
        res.status(400).json({
          ok: false,
          error: "URL Webhook harus menggunakan protokol https:// (contoh: https://script.google.com/macros/s/.../exec).",
        });
        return;
      }

      const host = parsedUrl.hostname.toLowerCase();
      if (
        host === "localhost" ||
        host === "127.0.0.1" ||
        host === "0.0.0.0" ||
        host.startsWith("10.") ||
        host.startsWith("192.168.") ||
        host.startsWith("169.254.") ||
        /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
      ) {
        res.status(400).json({ ok: false, error: "Host URL Webhook tidak diizinkan." });
        return;
      }

      const payload = body?.payload ?? {};
      const upstreamResp = await fetch(parsedUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
      });

      const responseText = await upstreamResp.text();
      const upstreamContentType = (upstreamResp.headers.get("content-type") || "").toLowerCase();

      if (!upstreamResp.ok) {
        res.status(502).json({
          ok: false,
          status: upstreamResp.status,
          error: `Google Apps Script merespons status HTTP ${upstreamResp.status}. Pastikan akses Web App diatur ke 'Anyone' (Siapa saja) dan URL berakhiran /exec.`,
          detail: responseText.slice(0, 300),
        });
        return;
      }

      const trimmedResp = responseText.trim();
      if (
        upstreamContentType.includes("text/html") ||
        trimmedResp.startsWith("<!DOCTYPE") ||
        trimmedResp.startsWith("<!doctype") ||
        trimmedResp.startsWith("<html")
      ) {
        res.status(502).json({
          ok: false,
          status: upstreamResp.status,
          error:
            "Google Apps Script mengembalikan halaman HTML/login Google, bukan JSON. Pastikan Deploy Web App diatur: 'Execute as: Me' dan 'Who has access: Anyone (Siapa saja)', serta URL berakhiran /exec.",
          detail: trimmedResp.slice(0, 200),
        });
        return;
      }

      let parsedUpstream: { status?: string; message?: string } | null = null;
      try {
        parsedUpstream = JSON.parse(trimmedResp) as { status?: string; message?: string };
      } catch {
        parsedUpstream = null;
      }

      if (parsedUpstream && parsedUpstream.status === "error") {
        res.status(502).json({
          ok: false,
          status: upstreamResp.status,
          error:
            parsedUpstream.message ||
            "Google Apps Script mengembalikan error saat memproses data.",
        });
        return;
      }

      res.json({
        ok: true,
        status: upstreamResp.status,
        data: parsedUpstream,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal menghubungi URL Webhook Google Apps Script.";
      console.error("Sheets Webhook Error:", err);
      res.status(502).json({ ok: false, error: message });
    }
  });

  app.post("/api/grade-essays", async (req, res) => {
    try {
      const body = req.body as { essays?: EssayGradeInput[] };
      const essays = Array.isArray(body?.essays) ? body.essays : [];

      if (essays.length === 0) {
        res.json({ results: [], aiUsed: false });
        return;
      }

      const emptyResults: EssayGradeResult[] = [];
      const nonEmptyEssays: EssayGradeInput[] = [];

      for (const item of essays) {
        const trimmed = (item.jawabanSiswa || "").trim();
        if (!trimmed) {
          emptyResults.push({
            questionId: item.questionId,
            skor: 0,
            catatanAI: "Siswa tidak menuliskan jawaban pada soal uraian ini.",
            statusKualitas: "Perlu Perbaikan",
          });
        } else {
          nonEmptyEssays.push(item);
        }
      }

      if (nonEmptyEssays.length === 0) {
        res.json({ results: emptyResults, aiUsed: false });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            "Kunci API Gemini belum tersedia di environment server. Jawaban tersimpan untuk ditinjau manual oleh guru.",
          results: emptyResults,
          aiUsed: false,
        });
        return;
      }

      const promptPayload = nonEmptyEssays.map((e, idx) => ({
        nomor: idx + 1,
        questionId: e.questionId,
        pertanyaan: e.pertanyaan,
        kunciJawaban: e.kunciJawaban,
        rubrikPenskoran: e.rubrik,
        bobotSkorMaksimal: e.bobotSkor,
        jawabanSiswa: e.jawabanSiswa,
      }));

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: `Evaluasi dan beri skor secara objektif untuk setiap jawaban uraian siswa berikut berdasarkan kunci jawaban, rubrik penskoran, dan bobot skor maksimalnya.

Data Soal & Jawaban:
${JSON.stringify(promptPayload, null, 2)}

Aturan penilaian:
1. Skor harus berupa angka bulat atau setengah (misal 0, 5, 7.5, 10) dalam rentang 0 hingga bobotSkorMaksimal masing-masing soal.
2. Nilai berdasarkan ketepatan konsep, kelengkapan poin sesuai rubrik, dan kejelasan penjelasan (jangan menghukum kesalahan ketik kecil jika konsep benar).
3. Berikan catatanAI yang ringkas, konstruktif, dan spesifik dalam Bahasa Indonesia (1-2 kalimat) yang menjelaskan poin yang sudah benar dan kekurangan jika ada.
4. Tentukan statusKualitas: "Sangat Baik" (>=85% bobot), "Baik" (70-84%), "Cukup" (50-69%), atau "Perlu Perbaikan" (<50%).`,
          config: {
            systemInstruction:
              "Anda adalah penilai akademik profesional untuk sekolah di Indonesia. Tugas Anda menilai esai siswa secara adil, konsisten, dan akurat sesuai rubrik.",
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionId: {
                    type: Type.STRING,
                    description: "ID soal persis seperti pada input.",
                  },
                  skor: {
                    type: Type.NUMBER,
                    description: "Nilai numerik dari 0 sampai bobotSkorMaksimal.",
                  },
                  catatanAI: {
                    type: Type.STRING,
                    description: "Umpan balik ringkas dan alasan pemberian nilai dalam Bahasa Indonesia.",
                  },
                  statusKualitas: {
                    type: Type.STRING,
                    description: "Salah satu dari: Sangat Baik, Baik, Cukup, Perlu Perbaikan.",
                  },
                },
                required: ["questionId", "skor", "catatanAI", "statusKualitas"],
              },
            },
          },
        })
      );

      const rawText = (response.text ?? "[]").trim();
      let parsed: Array<{
        questionId: string;
        skor: number;
        catatanAI: string;
        statusKualitas?: string;
      }> = [];

      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = [];
      }

      const aiResults: EssayGradeResult[] = nonEmptyEssays.map((item) => {
        const found = parsed.find((p) => p.questionId === item.questionId);
        const rawScore = found && typeof found.skor === "number" ? found.skor : 0;
        const clamped = Math.max(0, Math.min(item.bobotSkor, Math.round(rawScore * 10) / 10));
        const pct = item.bobotSkor > 0 ? (clamped / item.bobotSkor) * 100 : 0;
        const allowedStatus = ["Sangat Baik", "Baik", "Cukup", "Perlu Perbaikan"];
        const fallbackStatus: EssayGradeResult["statusKualitas"] =
          pct >= 85 ? "Sangat Baik" : pct >= 70 ? "Baik" : pct >= 50 ? "Cukup" : "Perlu Perbaikan";
        const statusKualitas =
          found?.statusKualitas && allowedStatus.includes(found.statusKualitas)
            ? (found.statusKualitas as EssayGradeResult["statusKualitas"])
            : fallbackStatus;

        return {
          questionId: item.questionId,
          skor: clamped,
          catatanAI:
            found?.catatanAI ||
            "Penilaian AI selesai. Guru dapat meninjau kembali skor rekomendasi ini.",
          statusKualitas,
        };
      });

      res.json({
        results: [...emptyResults, ...aiResults],
        aiUsed: true,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan saat menilai uraian dengan AI.";
      console.error("AI Grading Error:", err);
      res.status(500).json({
        error: message,
        aiUsed: false,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("/{*splat}", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server CBT berjalan pada http://0.0.0.0:${port}`);
  });
}

startServer();
