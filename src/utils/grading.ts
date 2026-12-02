import {
  Question,
  QuestionScoreDetail,
  StudentSubmission,
  TPAnalysisItem,
  TipeSoal,
} from "../types/cbt";

interface EssayApiResult {
  questionId: string;
  skor: number;
  catatanAI: string;
  statusKualitas: "Sangat Baik" | "Baik" | "Cukup" | "Perlu Perbaikan";
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function gradeObjectiveQuestion(
  question: Question,
  answer: string | string[] | undefined
): QuestionScoreDetail {
  const max = Number(question.bobotSkor) || 0;

  if (question.tipeSoal === TipeSoal.PG) {
    const studentAns = typeof answer === "string" ? answer : "";
    const key = typeof question.kunciJawaban === "string" ? question.kunciJawaban : "";
    const isCorrect =
      studentAns.trim().length > 0 && normalizeText(studentAns) === normalizeText(key);

    return {
      questionId: question.id,
      tipeSoal: question.tipeSoal,
      kodeTP: question.kodeTP,
      deskripsiTP: question.deskripsiTP,
      jawabanSiswa: studentAns,
      skorDiperoleh: isCorrect ? max : 0,
      bobotMaksimal: max,
      benar: isCorrect,
      dinilaiOleh: "sistem",
    };
  }

  if (question.tipeSoal === TipeSoal.PG_KOMPLEKS) {
    const selected = Array.isArray(answer) ? answer : [];
    const expected = Array.isArray(question.kunciJawaban)
      ? question.kunciJawaban
      : typeof question.kunciJawaban === "string" && question.kunciJawaban
      ? [question.kunciJawaban]
      : [];

    const expectedSet = new Set(expected.map(normalizeText));
    const selectedSet = new Set(selected.map(normalizeText));

    let correctPicked = 0;
    let wrongPicked = 0;

    selectedSet.forEach((item) => {
      if (expectedSet.has(item)) {
        correctPicked += 1;
      } else {
        wrongPicked += 1;
      }
    });

    const isExactMatch =
      expectedSet.size > 0 &&
      correctPicked === expectedSet.size &&
      wrongPicked === 0;

    let earned = 0;
    if (isExactMatch) {
      earned = max;
    } else if (expectedSet.size > 0 && correctPicked > 0) {
      const ratio = Math.max(0, (correctPicked - wrongPicked * 0.5) / expectedSet.size);
      earned = Math.round(max * ratio * 10) / 10;
    }

    return {
      questionId: question.id,
      tipeSoal: question.tipeSoal,
      kodeTP: question.kodeTP,
      deskripsiTP: question.deskripsiTP,
      jawabanSiswa: selected,
      skorDiperoleh: earned,
      bobotMaksimal: max,
      benar: isExactMatch,
      dinilaiOleh: "sistem",
    };
  }

  if (question.tipeSoal === TipeSoal.ISIAN_SINGKAT) {
    const studentAns = typeof answer === "string" ? answer : "";
    const normalizedStudent = normalizeText(studentAns);

    const rawKeys = Array.isArray(question.kunciJawaban)
      ? question.kunciJawaban
      : String(question.kunciJawaban || "")
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);

    const isCorrect =
      normalizedStudent.length > 0 &&
      rawKeys.some((k) => normalizeText(k) === normalizedStudent);

    return {
      questionId: question.id,
      tipeSoal: question.tipeSoal,
      kodeTP: question.kodeTP,
      deskripsiTP: question.deskripsiTP,
      jawabanSiswa: studentAns,
      skorDiperoleh: isCorrect ? max : 0,
      bobotMaksimal: max,
      benar: isCorrect,
      dinilaiOleh: "sistem",
    };
  }

  // Fallback for URAIAN before AI grading resolves
  const essayAns = typeof answer === "string" ? answer : "";
  return {
    questionId: question.id,
    tipeSoal: question.tipeSoal,
    kodeTP: question.kodeTP,
    deskripsiTP: question.deskripsiTP,
    jawabanSiswa: essayAns,
    skorDiperoleh: 0,
    bobotMaksimal: max,
    benar: false,
    dinilaiOleh: "menunggu",
  };
}

export async function requestAIEssayGrading(
  essayQuestions: Question[],
  answers: Record<string, string | string[]>
): Promise<{
  results: Record<string, EssayApiResult>;
  aiError?: string;
}> {
  if (essayQuestions.length === 0) {
    return { results: {} };
  }

  const payload = essayQuestions.map((q) => ({
    questionId: q.id,
    pertanyaan: q.pertanyaan,
    rubrik: q.rubrik || "",
    kunciJawaban: Array.isArray(q.kunciJawaban)
      ? q.kunciJawaban.join("; ")
      : String(q.kunciJawaban || ""),
    bobotSkor: Number(q.bobotSkor) || 10,
    jawabanSiswa: typeof answers[q.id] === "string" ? (answers[q.id] as string) : "",
  }));

  if (typeof window !== "undefined" && window.location.protocol === "file:") {
    return {
      results: {},
      aiError:
        "Mode file statis aktif: jawaban uraian tersimpan untuk dikoreksi manual oleh guru di panel admin.",
    };
  }

  try {
    const resp = await fetch("/api/grade-essays", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ essays: payload }),
    });

    const contentType = (resp.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) {
      return {
        results: {},
        aiError:
          "Penilaian AI otomatis tidak tersedia di hosting statis. Jawaban uraian tetap tersimpan untuk dikoreksi manual oleh guru.",
      };
    }

    const json = (await resp.json()) as {
      results?: EssayApiResult[];
      error?: string;
      aiUsed?: boolean;
    };

    const mapped: Record<string, EssayApiResult> = {};
    if (Array.isArray(json.results)) {
      for (const item of json.results) {
        mapped[item.questionId] = item;
      }
    }

    if (!resp.ok) {
      return {
        results: mapped,
        aiError:
          json.error ||
          "Penilaian AI tidak tersedia saat ini. Jawaban uraian tetap tersimpan untuk koreksi guru.",
      };
    }

    return { results: mapped };
  } catch {
    return {
      results: {},
      aiError:
        "Koneksi ke layanan AI Auto-Grading terputus. Jawaban uraian tersimpan untuk koreksi manual guru.",
    };
  }
}

export function buildTPAnalysis(
  details: QuestionScoreDetail[],
  kktp: number
): TPAnalysisItem[] {
  const tpMap = new Map<
    string,
    { kodeTP: string; deskripsiTP: string; skorDiperoleh: number; bobotMaksimal: number }
  >();

  for (const d of details) {
    const key = d.kodeTP.trim() || "TP-UMUM";
    const existing = tpMap.get(key);
    if (existing) {
      existing.skorDiperoleh += d.skorDiperoleh;
      existing.bobotMaksimal += d.bobotMaksimal;
    } else {
      tpMap.set(key, {
        kodeTP: key,
        deskripsiTP: d.deskripsiTP || "Tujuan Pembelajaran",
        skorDiperoleh: d.skorDiperoleh,
        bobotMaksimal: d.bobotMaksimal,
      });
    }
  }

  const list: TPAnalysisItem[] = [];
  tpMap.forEach((entry) => {
    const pct =
      entry.bobotMaksimal > 0
        ? Math.round((entry.skorDiperoleh / entry.bobotMaksimal) * 100)
        : 0;
    list.push({
      kodeTP: entry.kodeTP,
      deskripsiTP: entry.deskripsiTP,
      skorDiperoleh: Math.round(entry.skorDiperoleh * 10) / 10,
      bobotMaksimal: entry.bobotMaksimal,
      persentase: pct,
      tercapai: pct >= kktp,
    });
  });

  return list;
}

export function recalculateSubmission(
  submission: StudentSubmission,
  updatedDetails: QuestionScoreDetail[]
): StudentSubmission {
  const totalPoinDiperoleh =
    Math.round(updatedDetails.reduce((acc, d) => acc + d.skorDiperoleh, 0) * 10) / 10;
  const totalPoinMaksimal = updatedDetails.reduce((acc, d) => acc + d.bobotMaksimal, 0);
  const rawScore =
    totalPoinMaksimal > 0 ? Math.round((totalPoinDiperoleh / totalPoinMaksimal) * 100) : 0;
  const isRemedial = submission.jenisAsesmen === "remidial";
  const kktp = Number(submission.kktp) || 75;
  // Jika asesmen remidial sudah dilaksanakan, nilai final otomatis menjadi KKM
  const skorAkhir = isRemedial ? kktp : rawScore;
  const tuntas = isRemedial ? true : rawScore >= kktp;
  const analisisTP = buildTPAnalysis(updatedDetails, kktp);
  const hasWaitingEssay = updatedDetails.some(
    (d) => d.tipeSoal === TipeSoal.URAIAN && d.dinilaiOleh === "menunggu"
  );
  const hasAiEssay = updatedDetails.some(
    (d) => d.tipeSoal === TipeSoal.URAIAN && d.dinilaiOleh === "ai"
  );

  return {
    ...submission,
    detailJawaban: updatedDetails,
    totalPoinDiperoleh,
    totalPoinMaksimal,
    skorAsli: rawScore,
    nilaiFinal: skorAkhir,
    skorAkhir,
    tuntas,
    statusRemidial: isRemedial
      ? "sudah_remidial"
      : rawScore >= kktp
      ? "tuntas"
      : "perlu_remidial",
    perluTinjauanGuru: submission.sudahDitinjauGuru
      ? false
      : hasWaitingEssay || hasAiEssay,
    analisisTP,
  };
}

export function getTipeSoalLabel(tipe: TipeSoal): string {
  switch (tipe) {
    case TipeSoal.PG:
      return "Pilihan Ganda";
    case TipeSoal.PG_KOMPLEKS:
      return "PG Kompleks (Checkbox)";
    case TipeSoal.ISIAN_SINGKAT:
      return "Isian Singkat";
    case TipeSoal.URAIAN:
      return "Uraian (Esai)";
    default:
      return "Soal";
  }
}
