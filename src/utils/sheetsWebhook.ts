import { AppSettings, StudentSubmission } from "../types/cbt";

export interface SheetsWebhookPayload {
  isTest?: boolean;
  waktuKirim: string;
  waktuSelesai: string;
  namaSekolah: string;
  judulAplikasi: string;
  namaSiswa: string;
  kelas: string;
  noAbsen: number;
  mataPelajaran: string;
  percobaanKe: number;
  skorAkhir: number;
  nilaiFinal: number;
  jenisAsesmen: string;
  statusRemidial: string;
  totalPoinDiperoleh: number;
  totalPoinMaksimal: number;
  kktp: number;
  statusKetuntasan: string;
  daftarTpTercapai: string;
  daftarTpBelumTercapai: string;
  tpTercapai: Array<{ kodeTP: string; deskripsiTP: string; persentase: number }>;
  tpBelumTercapai: Array<{ kodeTP: string; deskripsiTP: string; persentase: number }>;
  jumlahPelanggaran: number;
  autoSubmitPelanggaran: boolean;
  catatanPelanggaran: string;
  riwayatPelanggaran: Array<{ pelanggaranKe: number; waktu: string; alasan: string }>;
}

export function buildSheetsWebhookPayload(
  submission: StudentSubmission,
  settings: AppSettings
): SheetsWebhookPayload {
  const tpTercapai = submission.analisisTP
    .filter((tp) => tp.tercapai)
    .map((tp) => ({
      kodeTP: tp.kodeTP,
      deskripsiTP: tp.deskripsiTP,
      persentase: tp.persentase,
    }));

  const tpBelumTercapai = submission.analisisTP
    .filter((tp) => !tp.tercapai)
    .map((tp) => ({
      kodeTP: tp.kodeTP,
      deskripsiTP: tp.deskripsiTP,
      persentase: tp.persentase,
    }));

  const daftarTpTercapai =
    tpTercapai.length > 0
      ? tpTercapai.map((tp) => `${tp.kodeTP} (${tp.persentase}%)`).join("; ")
      : "-";

  const daftarTpBelumTercapai =
    tpBelumTercapai.length > 0
      ? tpBelumTercapai.map((tp) => `${tp.kodeTP} (${tp.persentase}%)`).join("; ")
      : "-";

  const logs = submission.riwayatPelanggaran || [];
  const jumlahPelanggaran = submission.jumlahPelanggaran ?? logs.length;

  let catatanPelanggaran = "Tidak ada pelanggaran";
  if (jumlahPelanggaran > 0 || submission.autoSubmitPelanggaran) {
    const header = submission.autoSubmitPelanggaran
      ? `Auto-Submit (${jumlahPelanggaran}x pelanggaran)`
      : `${jumlahPelanggaran}x peringatan`;
    const details = logs
      .map(
        (log) =>
          `[${log.pelanggaranKe}] ${new Date(log.waktu).toLocaleTimeString("id-ID")} - ${log.alasan}`
      )
      .join(" | ");
    catatanPelanggaran = details ? `${header}: ${details}` : header;
  }

  return {
    waktuKirim: new Date().toISOString(),
    waktuSelesai: new Date(submission.waktuSelesai).toLocaleString("id-ID"),
    namaSekolah: settings.namaSekolah,
    judulAplikasi: settings.judulAplikasi,
    namaSiswa: submission.namaSiswa,
    kelas: submission.kelas,
    noAbsen: submission.noAbsen,
    mataPelajaran: submission.mataPelajaran,
    percobaanKe: submission.attemptNumber || 1,
    skorAkhir: submission.skorAkhir,
    nilaiFinal:
      typeof submission.nilaiFinal === "number"
        ? submission.nilaiFinal
        : submission.jenisAsesmen === "remidial"
        ? submission.kktp
        : submission.skorAkhir,
    jenisAsesmen: submission.jenisAsesmen === "remidial" ? "Remidial (5 Soal)" : "Ujian Utama",
    statusRemidial:
      submission.statusRemidial === "sudah_remidial"
        ? "Sudah Remidial (Nilai KKM)"
        : submission.statusRemidial === "perlu_remidial"
        ? "Perlu Remidial"
        : submission.tuntas
        ? "Tuntas"
        : "Perlu Remidial",
    totalPoinDiperoleh: submission.totalPoinDiperoleh,
    totalPoinMaksimal: submission.totalPoinMaksimal,
    kktp: submission.kktp,
    statusKetuntasan: submission.tuntas ? "Tuntas" : "Belum Tuntas",
    daftarTpTercapai,
    daftarTpBelumTercapai,
    tpTercapai,
    tpBelumTercapai,
    jumlahPelanggaran,
    autoSubmitPelanggaran: Boolean(submission.autoSubmitPelanggaran),
    catatanPelanggaran,
    riwayatPelanggaran: logs,
  };
}

async function postDirectToAppsScript(
  webhookUrl: string,
  payload: SheetsWebhookPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const resp = await fetch(webhookUrl, {
      method: "POST",
      mode: "cors",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const text = (await resp.text()).trim();
    const contentType = (resp.headers.get("content-type") || "").toLowerCase();

    if (!resp.ok) {
      return {
        ok: false,
        error: `Google Apps Script merespons HTTP ${resp.status}. Pastikan akses Web App diatur ke 'Siapa saja' (Anyone).`,
      };
    }

    if (
      contentType.includes("text/html") ||
      text.startsWith("<!DOCTYPE") ||
      text.startsWith("<!doctype") ||
      text.startsWith("<html")
    ) {
      return {
        ok: false,
        error:
          "Google Apps Script mengembalikan halaman HTML/login. Pastikan Web App di-deploy dengan akses 'Siapa saja' (Anyone) dan URL berakhiran /exec.",
      };
    }

    if (text) {
      try {
        const parsed = JSON.parse(text) as { status?: string; message?: string };
        if (parsed.status === "error") {
          return {
            ok: false,
            error: parsed.message || "Google Apps Script melaporkan kegagalan saat menyimpan baris.",
          };
        }
      } catch {
        // Plain text or non-JSON success acknowledgement
      }
    }

    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    return {
      ok: false,
      error:
        msg && msg !== "Failed to fetch"
          ? `Gagal menghubungi Google Apps Script: ${msg}`
          : "Gagal terhubung ke Google Apps Script. Pastikan URL benar (berakhiran /exec) dan akses deployment Web App diatur ke 'Siapa saja' (Anyone).",
    };
  }
}

export async function postToSheetsWebhook(
  webhookUrl: string,
  payload: SheetsWebhookPayload
): Promise<{ ok: true } | { ok: false; error: string }> {
  const cleanUrl = webhookUrl.trim();
  if (!cleanUrl) {
    return { ok: false, error: "URL Webhook Google Apps Script belum diisi." };
  }
  if (!cleanUrl.startsWith("https://")) {
    return {
      ok: false,
      error: "URL Webhook harus diawali https:// (contoh: https://script.google.com/macros/s/.../exec).",
    };
  }

  if (typeof window !== "undefined" && window.location.protocol === "file:") {
    return postDirectToAppsScript(cleanUrl, payload);
  }

  try {
    const resp = await fetch("/api/send-to-sheets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ webhookUrl: cleanUrl, payload }),
    });

    const contentType = (resp.headers.get("content-type") || "").toLowerCase();

    // Jika /api/send-to-sheets tidak tersedia (mis. di hosting statis / SPA fallback mengembalikan HTML 200 atau 404/405),
    // kirim langsung ke Google Apps Script menggunakan Content-Type text/plain agar bebas CORS preflight.
    if (!contentType.includes("application/json")) {
      return postDirectToAppsScript(cleanUrl, payload);
    }

    const json = (await resp.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;

    if (!json) {
      return postDirectToAppsScript(cleanUrl, payload);
    }

    if (!resp.ok || !json.ok) {
      return {
        ok: false,
        error: json.error || `Gagal mengirim data ke Google Sheets (HTTP ${resp.status}).`,
      };
    }
    return { ok: true };
  } catch {
    return postDirectToAppsScript(cleanUrl, payload);
  }
}

export async function sendSubmissionToSheetsWebhook(
  submission: StudentSubmission,
  settings: AppSettings
): Promise<{ ok: true } | { ok: false; error: string }> {
  const url = (settings.googleSheetsWebhookUrl || "").trim();
  if (!url) {
    return { ok: false, error: "URL Webhook Google Apps Script belum diatur." };
  }
  const payload = buildSheetsWebhookPayload(submission, settings);
  return postToSheetsWebhook(url, payload);
}

export async function testSheetsWebhook(
  webhookUrl: string,
  settings: AppSettings
): Promise<{ ok: true } | { ok: false; error: string }> {
  const payload: SheetsWebhookPayload = {
    isTest: true,
    waktuKirim: new Date().toISOString(),
    waktuSelesai: new Date().toLocaleString("id-ID"),
    namaSekolah: settings.namaSekolah,
    judulAplikasi: settings.judulAplikasi,
    namaSiswa: "Contoh Uji Coba Siswa",
    kelas: "Kelas V",
    noAbsen: 1,
    mataPelajaran: "Uji Koneksi Webhook",
    percobaanKe: 1,
    jenisAsesmen: "Ujian Utama",
    skorAkhir: 92,
    nilaiFinal: 92,
    totalPoinDiperoleh: 64.5,
    totalPoinMaksimal: 70,
    kktp: 75,
    statusKetuntasan: "Tuntas",
    statusRemidial: "Tuntas",
    daftarTpTercapai: "TP 1 (100%); TP 2 (90%)",
    daftarTpBelumTercapai: "TP 3 (70%)",
    tpTercapai: [
      { kodeTP: "TP 1", deskripsiTP: "Contoh TP 1", persentase: 100 },
      { kodeTP: "TP 2", deskripsiTP: "Contoh TP 2", persentase: 90 },
    ],
    tpBelumTercapai: [{ kodeTP: "TP 3", deskripsiTP: "Contoh TP 3", persentase: 70 }],
    jumlahPelanggaran: 0,
    autoSubmitPelanggaran: false,
    catatanPelanggaran: "Tidak ada pelanggaran (Data Uji Coba)",
    riwayatPelanggaran: [],
  };
  return postToSheetsWebhook(webhookUrl, payload);
}

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Waktu Selesai",
      "Nama Siswa",
      "Kelas",
      "No Absen",
      "Mata Pelajaran",
      "Percobaan Ke",
      "Skor Akhir",
      "Poin Diperoleh",
      "Status Ketuntasan",
      "Daftar TP Tercapai",
      "Daftar TP Belum Tercapai",
      "Jumlah Pelanggaran",
      "Catatan Pelanggaran"
    ]);
  }

  sheet.appendRow([
    data.waktuSelesai || data.waktuKirim,
    data.namaSiswa,
    data.kelas,
    data.noAbsen,
    data.mataPelajaran,
    data.percobaanKe || 1,
    data.skorAkhir,
    (data.totalPoinDiperoleh || 0) + "/" + (data.totalPoinMaksimal || 0),
    data.statusKetuntasan,
    data.daftarTpTercapai,
    data.daftarTpBelumTercapai,
    data.jumlahPelanggaran || 0,
    data.catatanPelanggaran
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
