import {
  Question,
  StatusRemidial,
  StudentRecord,
  StudentSubmission,
  SubjectConfig,
  TPAnalysisItem,
  TipeSoal,
} from "../types/cbt";
import { getQuestionClass, getSubjectClass, isSameClass, normalizeKelas } from "./classAccess";

export const REMEDIAL_QUESTION_COUNT = 5;
export const REMEDIAL_DURATION_MINUTES = 30;

function makeSubjectSlug(subject: SubjectConfig): string {
  return `${subject.id || subject.kode || subject.nama}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

function pickFiveBalancedQuestions(pool: Question[]): Question[] {
  if (pool.length === 0) return [];
  const chosen: Question[] = [];
  const usedIds = new Set<string>();

  const pickByType = (tipe: TipeSoal, limit: number) => {
    for (const q of pool) {
      if (chosen.length >= REMEDIAL_QUESTION_COUNT) break;
      if (usedIds.has(q.id)) continue;
      if (q.tipeSoal === tipe) {
        chosen.push(q);
        usedIds.add(q.id);
        if (
          chosen.filter((item) => item.tipeSoal === tipe).length >= limit
        ) {
          break;
        }
      }
    }
  };

  // Komposisi 5 soal remidial seimbang: 2 PG, 1 PG Kompleks, 1 Isian Singkat, 1 Uraian
  pickByType(TipeSoal.PG, 2);
  pickByType(TipeSoal.PG_KOMPLEKS, 1);
  pickByType(TipeSoal.ISIAN_SINGKAT, 1);
  pickByType(TipeSoal.URAIAN, 1);

  for (const q of pool) {
    if (chosen.length >= REMEDIAL_QUESTION_COUNT) break;
    if (!usedIds.has(q.id)) {
      chosen.push(q);
      usedIds.add(q.id);
    }
  }

  return chosen.slice(0, REMEDIAL_QUESTION_COUNT);
}

/**
 * Membangun 5 soal remidial default untuk setiap mata pelajaran.
 */
export function buildDefaultRemedialQuestionsForSubject(
  subject: SubjectConfig,
  examQuestions: Question[],
  practiceQuestions: Question[]
): Question[] {
  const subjKelas = getSubjectClass(subject);
  const slug = makeSubjectSlug(subject);

  const practicePool = practiceQuestions.filter(
    (q) =>
      q.mataPelajaran === subject.nama &&
      isSameClass(getQuestionClass(q, [subject]), subjKelas)
  );
  const examPool = examQuestions.filter(
    (q) =>
      q.mataPelajaran === subject.nama &&
      isSameClass(getQuestionClass(q, [subject]), subjKelas)
  );

  // Gabungkan latihan mandiri + cadangan soal ujian jika kurang dari 5
  const combinedPool: Question[] = [...practicePool];
  const seen = new Set(practicePool.map((q) => q.id));
  for (const eq of examPool) {
    if (!seen.has(eq.id)) {
      combinedPool.push(eq);
      seen.add(eq.id);
    }
  }

  const picked = pickFiveBalancedQuestions(combinedPool);
  if (picked.length > 0) {
    const out = picked.map((q, idx) => ({
      ...structuredClone(q),
      id: `rem-${slug}-${idx + 1}`,
      mataPelajaran: subject.nama,
      kelas: subjKelas,
      bobotSkor: q.tipeSoal === TipeSoal.URAIAN ? Math.max(4, Number(q.bobotSkor) || 4) : Math.max(1, Number(q.bobotSkor) || 2),
    }));

    // Pastikan jumlah selalu 5 butir jika pool awal < 5
    while (out.length < REMEDIAL_QUESTION_COUNT) {
      const idx = out.length + 1;
      out.push({
        id: `rem-${slug}-${idx}`,
        mataPelajaran: subject.nama,
        kelas: subjKelas,
        tipeSoal: TipeSoal.URAIAN,
        kodeTP: `TP.${idx}`,
        deskripsiTP: `Pemahaman konsep inti mata pelajaran ${subject.nama}`,
        tingkatKesulitan: "Sedang",
        pertanyaan: `Jelaskan secara singkat konsep penting yang telah Anda pelajari pada mata pelajaran ${subject.nama} (Soal Remidial #${idx}).`,
        opsiJawaban: [],
        kunciJawaban: "Jawaban mencakup konsep inti sesuai materi pembelajaran.",
        rubrik:
          "Skor penuh jika siswa mampu menjelaskan konsep inti dengan tepat, runtut, dan disertai contoh sederhana.",
        bobotSkor: 4,
      });
    }
    return out;
  }

  // Fallback jika mapel custom belum punya bank soal sama sekali
  return Array.from({ length: REMEDIAL_QUESTION_COUNT }, (_, i) => {
    const idx = i + 1;
    return {
      id: `rem-${slug}-${idx}`,
      mataPelajaran: subject.nama,
      kelas: subjKelas,
      tipeSoal: idx <= 3 ? TipeSoal.ISIAN_SINGKAT : TipeSoal.URAIAN,
      kodeTP: `TP.${idx}`,
      deskripsiTP: `Penguatan kompetensi dasar ${subject.nama} bagian ${idx}`,
      tingkatKesulitan: "Sedang",
      pertanyaan:
        idx <= 3
          ? `Tuliskan ringkasan jawaban singkat terkait materi pokok ${subject.nama} nomor ${idx}.`
          : `Jelaskan dengan kalimatmu sendiri pemahamanmu tentang materi utama ${subject.nama} nomor ${idx}.`,
      opsiJawaban: [],
      kunciJawaban: "Sesuai pedoman guru pengampu.",
      rubrik: "Dinilai berdasarkan ketepatan konsep dan kejelasan penjelasan siswa.",
      bobotSkor: idx <= 3 ? 2 : 4,
    };
  });
}

export function buildAllDefaultRemedialQuestions(
  subjects: SubjectConfig[],
  examQuestions: Question[],
  practiceQuestions: Question[]
): Question[] {
  const result: Question[] = [];
  for (const subj of subjects) {
    result.push(
      ...buildDefaultRemedialQuestionsForSubject(subj, examQuestions, practiceQuestions)
    );
  }
  return result;
}

export function isRemedialSubmission(sub: Pick<StudentSubmission, "jenisAsesmen">): boolean {
  return sub.jenisAsesmen === "remidial";
}

export function getEffectiveFinalScore(sub: StudentSubmission): number {
  if (typeof sub.nilaiFinal === "number" && Number.isFinite(sub.nilaiFinal)) {
    return Math.max(0, Math.min(100, Math.round(sub.nilaiFinal)));
  }
  if (isRemedialSubmission(sub)) {
    return Math.max(0, Math.min(100, Math.round(sub.kktp || 75)));
  }
  return Math.max(0, Math.min(100, Math.round(sub.skorAkhir || 0)));
}

export function getRawAssessmentScore(sub: StudentSubmission): number {
  if (typeof sub.skorAsli === "number" && Number.isFinite(sub.skorAsli)) {
    return Math.max(0, Math.min(100, Math.round(sub.skorAsli)));
  }
  return Math.max(0, Math.min(100, Math.round(sub.skorAkhir || 0)));
}

export interface StudentSubjectFinalSummary {
  key: string;
  studentId: string;
  namaSiswa: string;
  kelas: string;
  noAbsen: number;
  mataPelajaran: string;
  kktp: number;
  bestMainSubmission: StudentSubmission | null;
  latestRemedialSubmission: StudentSubmission | null;
  nilaiAwal: number | null;
  skorRemidialAsli: number | null;
  nilaiFinal: number;
  statusRemidial: StatusRemidial;
  statusLabel: string;
  tpTercapai: TPAnalysisItem[];
  tpBelumTercapai: TPAnalysisItem[];
  remedialNeedsTeacherReview: boolean;
  remedialReviewedByTeacher: boolean;
  latestActivityAt: string;
}

function matchStudentAndSubject(
  sub: StudentSubmission,
  student: Pick<StudentRecord, "id" | "nama" | "kelas">,
  mataPelajaran: string
): boolean {
  if (sub.mataPelajaran !== mataPelajaran) return false;
  if (sub.studentId && student.id && sub.studentId === student.id) return true;
  return (
    sub.namaSiswa.trim().toLowerCase() === student.nama.trim().toLowerCase() &&
    isSameClass(sub.kelas, student.kelas)
  );
}

/**
 * Menghitung ringkasan Nilai Final, Status Remidial, dan daftar TP Tuntas/Perlu Bimbingan
 * untuk 1 siswa pada 1 mata pelajaran.
 */
export function evaluateStudentSubjectSummary(
  student: Pick<StudentRecord, "id" | "nama" | "kelas" | "noAbsen">,
  subject: Pick<SubjectConfig, "nama" | "kktp">,
  submissions: StudentSubmission[]
): StudentSubjectFinalSummary | null {
  const related = submissions.filter((s) =>
    matchStudentAndSubject(s, student, subject.nama)
  );
  if (related.length === 0) return null;

  const mainSubs = related
    .filter((s) => !isRemedialSubmission(s))
    .sort(
      (a, b) =>
        b.skorAkhir - a.skorAkhir ||
        new Date(b.waktuSelesai).getTime() - new Date(a.waktuSelesai).getTime()
    );

  const remSubs = related
    .filter((s) => isRemedialSubmission(s))
    .sort(
      (a, b) =>
        new Date(b.waktuSelesai).getTime() - new Date(a.waktuSelesai).getTime()
    );

  const bestMain = mainSubs[0] || null;
  const latestRem = remSubs[0] || null;
  const kktp = Number(subject.kktp) || bestMain?.kktp || latestRem?.kktp || 75;

  const nilaiAwal = bestMain ? getRawAssessmentScore(bestMain) : null;
  const skorRemidialAsli = latestRem ? getRawAssessmentScore(latestRem) : null;

  let statusRemidial: StatusRemidial = "tuntas";
  let statusLabel = "Tuntas";
  let nilaiFinal = nilaiAwal ?? kktp;

  if (bestMain && nilaiAwal !== null && nilaiAwal >= kktp) {
    statusRemidial = "tuntas";
    statusLabel = "Tuntas";
    nilaiFinal = nilaiAwal;
  } else if (latestRem) {
    // Siswa yang sudah melaksanakan asesmen remidial otomatis nilainya menjadi KKM
    statusRemidial = "sudah_remidial";
    statusLabel = "Sudah Remidial (Nilai KKM)";
    nilaiFinal = kktp;
  } else {
    statusRemidial = "perlu_remidial";
    statusLabel = "Perlu Remidial";
    nilaiFinal = nilaiAwal ?? 0;
  }

  // Ambil pemetaan TP dari hasil asesmen utama (atau remidial jika belum ada utama)
  const tpSource = bestMain?.analisisTP?.length
    ? bestMain.analisisTP
    : latestRem?.analisisTP || [];
  const tpTercapai = tpSource.filter((tp) => tp.tercapai);
  const tpBelumTercapai = tpSource.filter((tp) => !tp.tercapai);

  const latestActivityAt = [bestMain?.waktuSelesai, latestRem?.waktuSelesai]
    .filter((d): d is string => Boolean(d))
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0] || "";

  return {
    key: `${student.nama.trim().toLowerCase()}::${normalizeKelas(student.kelas)}::${subject.nama}`,
    studentId: student.id || bestMain?.studentId || latestRem?.studentId || "",
    namaSiswa: student.nama,
    kelas: normalizeKelas(student.kelas),
    noAbsen: student.noAbsen,
    mataPelajaran: subject.nama,
    kktp,
    bestMainSubmission: bestMain,
    latestRemedialSubmission: latestRem,
    nilaiAwal,
    skorRemidialAsli,
    nilaiFinal,
    statusRemidial,
    statusLabel,
    tpTercapai,
    tpBelumTercapai,
    remedialNeedsTeacherReview: Boolean(latestRem && !latestRem.sudahDitinjauGuru),
    remedialReviewedByTeacher: Boolean(latestRem && latestRem.sudahDitinjauGuru),
    latestActivityAt,
  };
}

/**
 * Mengelompokkan seluruh data pengumpulan ujian + remidial menjadi rekap Nilai Final per (Siswa, Mapel).
 */
export function buildAllFinalGradeSummaries(
  submissions: StudentSubmission[],
  subjects: SubjectConfig[]
): StudentSubjectFinalSummary[] {
  const subjectByName = new Map<string, SubjectConfig>();
  for (const s of subjects) {
    const k = `${s.nama}::${normalizeKelas(s.kelas)}`;
    subjectByName.set(k, s);
    if (!subjectByName.has(s.nama)) {
      subjectByName.set(s.nama, s);
    }
  }

  const groups = new Map<
    string,
    {
      student: { id: string; nama: string; kelas: string; noAbsen: number };
      mataPelajaran: string;
      subs: StudentSubmission[];
    }
  >();

  for (const sub of submissions) {
    const normKelas = normalizeKelas(sub.kelas);
    const groupKey = `${sub.namaSiswa.trim().toLowerCase()}::${normKelas}::${sub.mataPelajaran}`;
    const existing = groups.get(groupKey);
    if (existing) {
      existing.subs.push(sub);
    } else {
      groups.set(groupKey, {
        student: {
          id: sub.studentId,
          nama: sub.namaSiswa,
          kelas: normKelas,
          noAbsen: sub.noAbsen,
        },
        mataPelajaran: sub.mataPelajaran,
        subs: [sub],
      });
    }
  }

  const summaries: StudentSubjectFinalSummary[] = [];
  for (const entry of groups.values()) {
    const subjCfg =
      subjectByName.get(`${entry.mataPelajaran}::${entry.student.kelas}`) ||
      subjectByName.get(entry.mataPelajaran);
    const fallbackKktp = entry.subs[0]?.kktp || 75;
    const summary = evaluateStudentSubjectSummary(
      entry.student,
      { nama: entry.mataPelajaran, kktp: subjCfg?.kktp ?? fallbackKktp },
      entry.subs
    );
    if (summary) summaries.push(summary);
  }

  return summaries.sort(
    (a, b) =>
      new Date(b.latestActivityAt).getTime() - new Date(a.latestActivityAt).getTime()
  );
}

/**
 * Menentukan status remidial efektif untuk sebuah record submission tunggal
 * (memperhitungkan apakah siswa tsb sudah melaksanakan remidial pada mapel yang sama).
 */
export function resolveSubmissionRemedialStatus(
  submission: StudentSubmission,
  allSubmissions: StudentSubmission[]
): {
  status: StatusRemidial;
  label: string;
  nilaiFinal: number;
  skorAsli: number;
  hasCompletedRemedial: boolean;
} {
  const kktp = Number(submission.kktp) || 75;
  const skorAsli = getRawAssessmentScore(submission);

  if (isRemedialSubmission(submission)) {
    return {
      status: "sudah_remidial",
      label: "Sudah Remidial (Nilai KKM)",
      nilaiFinal: getEffectiveFinalScore(submission),
      skorAsli,
      hasCompletedRemedial: true,
    };
  }

  // Cek apakah siswa sudah menyelesaikan asesmen remidial untuk mapel & kelas ini
  const remCompleted = allSubmissions.some(
    (other) =>
      isRemedialSubmission(other) &&
      other.mataPelajaran === submission.mataPelajaran &&
      (other.studentId === submission.studentId ||
        (other.namaSiswa.trim().toLowerCase() ===
          submission.namaSiswa.trim().toLowerCase() &&
          isSameClass(other.kelas, submission.kelas)))
  );

  // Cek apakah ada percobaan utama lain yang sudah >= KKM
  const passedInOtherAttempt = allSubmissions.some(
    (other) =>
      !isRemedialSubmission(other) &&
      other.mataPelajaran === submission.mataPelajaran &&
      other.skorAkhir >= kktp &&
      (other.studentId === submission.studentId ||
        (other.namaSiswa.trim().toLowerCase() ===
          submission.namaSiswa.trim().toLowerCase() &&
          isSameClass(other.kelas, submission.kelas)))
  );

  if (submission.skorAkhir >= kktp || submission.tuntas || passedInOtherAttempt) {
    return {
      status: "tuntas",
      label: "Tuntas",
      nilaiFinal: Math.max(skorAsli, submission.skorAkhir),
      skorAsli,
      hasCompletedRemedial: remCompleted,
    };
  }

  if (remCompleted) {
    return {
      status: "sudah_remidial",
      label: "Sudah Remidial (Nilai KKM)",
      nilaiFinal: kktp,
      skorAsli,
      hasCompletedRemedial: true,
    };
  }

  return {
    status: "perlu_remidial",
    label: "Perlu Remidial",
    nilaiFinal: skorAsli,
    skorAsli,
    hasCompletedRemedial: false,
  };
}
