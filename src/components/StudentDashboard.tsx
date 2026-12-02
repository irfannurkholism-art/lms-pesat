import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  KeyRound,
  Loader2,
  LogOut,
  Moon,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  X,
  Zap,
} from "lucide-react";
import {
  ActiveSession,
  AppSettings,
  InProgressExam,
  MAX_EXAM_ATTEMPTS,
  Question,
  StudentSubmission,
  SubjectConfig,
} from "../types/cbt";
import {
  getQuestionClass,
  getSubjectClass,
  isSameClass,
  normalizeKelas,
} from "../utils/classAccess";
import { getTitleFontClass } from "../utils/titleTypography";
import { getSubjectTheme, stripAuthorFromDescription } from "../utils/subjectThemes";
import {
  evaluateStudentSubjectSummary,
  isRemedialSubmission,
  REMEDIAL_DURATION_MINUTES,
  REMEDIAL_QUESTION_COUNT,
  resolveSubmissionRemedialStatus,
  StudentSubjectFinalSummary,
} from "../utils/remedial";
import { requestFullscreenSafe } from "./ExamRunner";
import { PracticeView } from "./PracticeView";
import { ResultView } from "./ResultView";
import { SchoolLogo } from "./SchoolLogo";
import { SubjectIcon } from "./SubjectIcon";

interface StudentDashboardProps {
  session: ActiveSession;
  settings: AppSettings;
  subjects: SubjectConfig[];
  questions: Question[];
  practiceQuestions: Question[];
  remedialQuestions: Question[];
  submissions: StudentSubmission[];
  inProgressExam: InProgressExam | null;
  initialResultSubmission?: StudentSubmission | null;
  onClearInitialResult?: () => void;
  theme: "light" | "dark";
  aiNotice?: string;
  onDismissNotice: () => void;
  cloudSyncNotice?: { status: "saving" | "success" | "error"; message: string } | null;
  onDismissCloudSyncNotice?: () => void;
  onRetryCloudSync?: () => void;
  onToggleTheme: () => void;
  onStartExam: (subject: SubjectConfig) => void;
  onStartRemedial: (subject: SubjectConfig) => void;
  onResumeExam: () => void;
  onLogout: () => void;
}

export function StudentDashboard({
  session,
  settings,
  subjects,
  questions,
  practiceQuestions,
  remedialQuestions,
  submissions,
  inProgressExam,
  initialResultSubmission,
  onClearInitialResult,
  theme,
  aiNotice,
  onDismissNotice,
  cloudSyncNotice,
  onDismissCloudSyncNotice,
  onRetryCloudSync,
  onToggleTheme,
  onStartExam,
  onStartRemedial,
  onResumeExam,
  onLogout,
}: StudentDashboardProps) {
  const student = session.student!;
  const studentKelas = normalizeKelas(student.kelas);
  const [activeNav, setActiveNav] = useState<"ujian" | "remidial" | "riwayat" | "latihan">(
    "ujian"
  );
  const [selectedResult, setSelectedResult] = useState<StudentSubmission | null>(
    () => initialResultSubmission || null
  );
  const [remedialConfirmSubject, setRemedialConfirmSubject] = useState<SubjectConfig | null>(
    null
  );

  // Selalu sinkronkan hasil yang sedang dibuka agar perubahan nilai uraian/remidial guru langsung tampil real-time
  const liveSelectedResult = useMemo(() => {
    if (!selectedResult) return null;
    return submissions.find((s) => s.id === selectedResult.id) || selectedResult;
  }, [selectedResult, submissions]);

  // Automatically jump straight to ResultView (Menu Skor) after exam submission / auto-submit
  useEffect(() => {
    if (initialResultSubmission) {
      setSelectedResult(initialResultSubmission);
      setActiveNav("riwayat");
      onClearInitialResult?.();
    }
  }, [initialResultSubmission, onClearInitialResult]);

  // Token Modal State
  const [tokenTargetSubject, setTokenTargetSubject] = useState<SubjectConfig | null>(null);
  const [tokenInput, setTokenInput] = useState("");
  const [tokenError, setTokenError] = useState("");

  // Isolasi akses soal & ujian berdasarkan kelas siswa (Kelas V vs Kelas VI)
  const activeSubjects = useMemo(
    () =>
      subjects.filter(
        (s) => s.aktif && isSameClass(getSubjectClass(s), studentKelas)
      ),
    [subjects, studentKelas]
  );

  const classPracticeQuestions = useMemo(
    () =>
      practiceQuestions.filter((q) =>
        isSameClass(getQuestionClass(q, subjects), studentKelas)
      ),
    [practiceQuestions, subjects, studentKelas]
  );

  const allQuestionsForResult = useMemo(
    () => [...questions, ...remedialQuestions],
    [questions, remedialQuestions]
  );

  const canResumeExam = useMemo(() => {
    if (!inProgressExam) return false;
    if (!inProgressExam.studentKey.startsWith(`${student.id}_`)) return false;
    return activeSubjects.some((s) => s.id === inProgressExam.subjectId);
  }, [inProgressExam, student.id, activeSubjects]);

  const mySubmissions = useMemo(() => {
    return submissions
      .filter(
        (sub) =>
          sub.studentId === student.id ||
          (sub.namaSiswa.toLowerCase() === student.nama.toLowerCase() &&
            isSameClass(sub.kelas, studentKelas))
      )
      .sort((a, b) => new Date(b.waktuSelesai).getTime() - new Date(a.waktuSelesai).getTime());
  }, [submissions, student, studentKelas]);

  const subjectSummaries = useMemo(() => {
    const map = new Map<string, StudentSubjectFinalSummary | null>();
    for (const subj of activeSubjects) {
      map.set(
        subj.id,
        evaluateStudentSubjectSummary(student, subj, mySubmissions)
      );
    }
    return map;
  }, [activeSubjects, student, mySubmissions]);

  const remedialCounts = useMemo(() => {
    let perlu = 0;
    let sudah = 0;
    let tuntas = 0;
    for (const subj of activeSubjects) {
      const s = subjectSummaries.get(subj.id);
      if (!s) continue;
      if (s.statusRemidial === "perlu_remidial") perlu += 1;
      else if (s.statusRemidial === "sudah_remidial") sudah += 1;
      else tuntas += 1;
    }
    return { perlu, sudah, tuntas };
  }, [activeSubjects, subjectSummaries]);

  const getMainSubmissionsForSubject = (subjectName: string) =>
    mySubmissions.filter(
      (s) => s.mataPelajaran === subjectName && !isRemedialSubmission(s)
    );

  const openTokenModal = (subject: SubjectConfig) => {
    const attempts = getMainSubmissionsForSubject(subject.nama).length;
    if (attempts >= MAX_EXAM_ATTEMPTS) return;
    setTokenTargetSubject(subject);
    setTokenInput("");
    setTokenError("");
  };

  const handleVerifyToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenTargetSubject) return;
    if (!isSameClass(getSubjectClass(tokenTargetSubject), studentKelas)) {
      setTokenError(`Akses ditolak: ujian ini khusus untuk ${getSubjectClass(tokenTargetSubject)}.`);
      return;
    }

    const attempts = getMainSubmissionsForSubject(tokenTargetSubject.nama).length;
    if (attempts >= MAX_EXAM_ATTEMPTS) {
      setTokenError(
        `Anda telah mencapai batas maksimal mengulang (${MAX_EXAM_ATTEMPTS} kali) untuk mata pelajaran ini.`
      );
      return;
    }

    const entered = tokenInput.trim().toUpperCase();
    const expected = tokenTargetSubject.token.trim().toUpperCase();

    if (!entered) {
      setTokenError("Masukkan Token Ujian yang diberikan oleh Pengawas / Guru.");
      return;
    }
    if (entered !== expected) {
      setTokenError("Token tidak valid. Periksa kembali huruf/angka token mata pelajaran ini.");
      return;
    }

    const chosen = tokenTargetSubject;
    setTokenTargetSubject(null);
    // Wajib meminta Fullscreen tepat saat user menekan tombol mulai
    void requestFullscreenSafe();
    onStartExam(chosen);
  };

  const studentInitial = student.nama.trim().charAt(0).toUpperCase() || "S";

  return (
    <div className="min-h-screen emerald-ambient-canvas flex flex-col lg:flex-row">
      {/* Left Institutional Sidebar */}
      <aside className="w-full lg:w-68 shrink-0 liquid-glass-strong border-b lg:border-b-0 lg:border-r border-emerald-600/15 p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          {/* Brand Lockup + Theme Toggle */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <SchoolLogo logoUrl={settings.logoUrl} schoolName={settings.namaSekolah} size="md" />
              <div className="min-w-0">
                <div
                  className={`${getTitleFontClass(
                    settings.ukuranFontJudul,
                    "compact"
                  )} font-bold text-emerald-950 dark:text-emerald-50 truncate`}
                >
                  {settings.judulAplikasi}
                </div>
                <div className="text-xs text-emerald-800/70 dark:text-emerald-200/70 truncate">
                  {settings.namaSekolah}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/20 transition-colors shrink-0 cursor-pointer"
              title="Ubah Tema Terang/Gelap"
              aria-label="Ubah tema"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Menu Utama */}
          <nav className="space-y-1.5" aria-label="Menu Utama Peserta">
            <div className="px-2 pb-1 text-xs font-semibold text-emerald-800/60 dark:text-emerald-300/60">
              Menu Utama
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedResult(null);
                setActiveNav("ujian");
              }}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                activeNav === "ujian" && !selectedResult
                  ? "bg-emerald-600/12 text-emerald-800 dark:text-emerald-100 border border-emerald-600/25"
                  : "text-emerald-900/75 dark:text-emerald-100/75 hover:bg-emerald-500/10"
              }`}
            >
              <ClipboardList size={17} />
              <span>Daftar Ujian Aktif</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedResult(null);
                setActiveNav("remidial");
              }}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                activeNav === "remidial" && !selectedResult
                  ? "bg-amber-500/15 text-amber-900 dark:text-amber-100 border border-amber-500/35"
                  : "text-emerald-900/75 dark:text-emerald-100/75 hover:bg-emerald-500/10"
              }`}
            >
              <span className="flex items-center gap-3">
                <RefreshCw size={17} />
                <span>Menu Remidial</span>
              </span>
              {remedialCounts.perlu > 0 ? (
                <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[11px] font-bold font-mono-tabular">
                  {remedialCounts.perlu}
                </span>
              ) : (
                <span className="text-xs font-mono-tabular text-emerald-700 dark:text-emerald-300">
                  {activeSubjects.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedResult(null);
                setActiveNav("riwayat");
              }}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                activeNav === "riwayat" || selectedResult
                  ? "bg-emerald-600/12 text-emerald-800 dark:text-emerald-100 border border-emerald-600/25"
                  : "text-emerald-900/75 dark:text-emerald-100/75 hover:bg-emerald-500/10"
              }`}
            >
              <BookOpen size={17} />
              <span>Riwayat & Analisis TP</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedResult(null);
                setActiveNav("latihan");
              }}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                activeNav === "latihan" && !selectedResult
                  ? "bg-emerald-600/12 text-emerald-800 dark:text-emerald-100 border border-emerald-600/25"
                  : "text-emerald-900/75 dark:text-emerald-100/75 hover:bg-emerald-500/10"
              }`}
            >
              <span className="flex items-center gap-3">
                <Zap size={17} />
                <span>Latihan Mandiri</span>
              </span>
              <span className="text-xs font-mono-tabular text-emerald-700 dark:text-emerald-300">
                {classPracticeQuestions.length}
              </span>
            </button>
          </nav>
        </div>

        {/* Bottom Dark Emerald Student Profile Card */}
        <div className="rounded-2xl bg-[#022C22] text-white p-4 space-y-3.5 border border-emerald-500/25 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600/40 border border-emerald-400/40 flex items-center justify-center font-bold text-sm shrink-0">
              {studentInitial}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold truncate">{student.nama}</div>
              <div className="text-xs text-emerald-200/80 font-mono-tabular">
                Kelas {student.kelas} · Absen {student.noAbsen}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2 px-3 rounded-xl bg-emerald-700/60 hover:bg-emerald-600 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 max-w-6xl w-full mx-auto space-y-6">
        {cloudSyncNotice && (
          <div
            role="status"
            className={`rounded-2xl liquid-glass px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-medium border ${
              cloudSyncNotice.status === "success"
                ? "border-emerald-500/40 bg-emerald-50/85 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100"
                : cloudSyncNotice.status === "error"
                ? "border-red-500/40 bg-red-50/85 dark:bg-red-950/45 text-red-900 dark:text-red-100"
                : "border-emerald-500/30 bg-white/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {cloudSyncNotice.status === "saving" ? (
                <Loader2 size={16} className="animate-spin shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : cloudSyncNotice.status === "success" ? (
                <CheckCircle2 size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle size={16} className="shrink-0 text-red-600 dark:text-red-400" />
              )}
              <span>{cloudSyncNotice.message}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {cloudSyncNotice.status === "error" && onRetryCloudSync && (
                <button
                  type="button"
                  onClick={onRetryCloudSync}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <RefreshCw size={12} />
                  <span>Kirim Ulang</span>
                </button>
              )}
              {onDismissCloudSyncNotice && (
                <button
                  type="button"
                  onClick={onDismissCloudSyncNotice}
                  className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                  aria-label="Tutup notifikasi sinkronisasi"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
        )}

        {aiNotice && (
          <div className="rounded-2xl liquid-glass border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/40 px-5 py-3.5 flex items-center justify-between gap-4 text-xs text-amber-950 dark:text-amber-100">
            <span>{aiNotice}</span>
            <button
              type="button"
              onClick={onDismissNotice}
              className="p-1 rounded-lg hover:bg-amber-500/15 cursor-pointer"
              aria-label="Tutup pemberitahuan"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {canResumeExam && inProgressExam && !liveSelectedResult && (
          <div className="rounded-2xl liquid-glass border-emerald-500/35 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {inProgressExam.jenisAsesmen === "remidial"
                  ? "Sesi Asesmen Remidial Sedang Berjalan"
                  : "Sesi Ujian Sedang Berjalan"}
              </div>
              <div className="text-sm font-bold text-emerald-950 dark:text-emerald-50">
                {inProgressExam.mataPelajaran} — Progres jawaban Anda tersimpan otomatis.
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                void requestFullscreenSafe();
                onResumeExam();
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
            >
              {inProgressExam.jenisAsesmen === "remidial"
                ? "Lanjutkan Remidial"
                : "Lanjutkan Ujian"}
            </button>
          </div>
        )}

        {liveSelectedResult ? (
          <ResultView
            submission={liveSelectedResult}
            allSubmissions={mySubmissions}
            questions={allQuestionsForResult}
            tampilkanNilaiKeSiswa={settings.tampilkanNilaiKeSiswa}
            labelLaporanHasil={settings.labelLaporanHasil}
            onOpenRemedialMenu={() => {
              setSelectedResult(null);
              setActiveNav("remidial");
            }}
            onBack={() => setSelectedResult(null)}
          />
        ) : activeNav === "latihan" ? (
          <PracticeView
            subjects={subjects}
            practiceQuestions={practiceQuestions}
            studentKelas={studentKelas}
            settings={settings}
          />
        ) : activeNav === "remidial" ? (
          /* Menu Remidial Per Mata Pelajaran (5 Soal) */
          <div className="space-y-6">
            <section className="emerald-hero-surface rounded-2xl p-6 md:p-7 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-emerald-200">
                    PROGRAM PERBAIKAN NILAI · {studentKelas} · {student.nama}
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
                    Menu Remidial Mata Pelajaran ({REMEDIAL_QUESTION_COUNT} Soal)
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/85 max-w-2xl leading-relaxed">
                    Siswa yang nilai ujian utamanya belum mencapai KKM wajib mengerjakan paket remidial 5 soal pada mata pelajaran terkait. Jawaban dapat dikoreksi guru, dan setelah Anda menyelesaikan asesmen remidial ini, nilai final otomatis menjadi KKM masing-masing mata pelajaran.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center">
                  <div className="rounded-xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                    <div className="text-[11px] text-amber-200 font-medium">Perlu Remidial</div>
                    <div className="text-xl font-extrabold font-mono-tabular">
                      {remedialCounts.perlu}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                    <div className="text-[11px] text-emerald-200 font-medium">Sudah Remidial</div>
                    <div className="text-xl font-extrabold font-mono-tabular">
                      {remedialCounts.sudah}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/12 border border-white/20 px-3.5 py-2.5">
                    <div className="text-[11px] text-emerald-200 font-medium">Sudah Tuntas</div>
                    <div className="text-xl font-extrabold font-mono-tabular">
                      {remedialCounts.tuntas}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {activeSubjects.length === 0 ? (
              <div className="liquid-glass rounded-2xl p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-50">
                  Belum ada mata pelajaran aktif untuk {studentKelas}.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeSubjects.map((subject) => {
                  const subjTheme = getSubjectTheme(subject.nama, subject.kode);
                  const subjRemQuestions = remedialQuestions
                    .filter(
                      (q) =>
                        q.mataPelajaran === subject.nama &&
                        isSameClass(getQuestionClass(q, subjects), studentKelas)
                    )
                    .slice(0, REMEDIAL_QUESTION_COUNT);
                  const summary = subjectSummaries.get(subject.id) || null;
                  const status = summary?.statusRemidial || null;

                  return (
                    <article
                      key={subject.id}
                      className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 backdrop-blur-md ${subjTheme.cardSurface}`}
                    >
                      <div className={`h-1.5 w-full ${subjTheme.topBar}`} aria-hidden="true" />
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${subjTheme.iconWrap}`}
                              >
                                <SubjectIcon iconKey={subjTheme.key} size={19} />
                              </div>
                              <div className="min-w-0">
                                <div className={`text-xs font-bold font-mono-tabular ${subjTheme.codeText}`}>
                                  {subject.kode} · {getSubjectClass(subject)}
                                </div>
                                <h3 className={`text-base font-bold leading-snug ${subjTheme.titleText}`}>
                                  {subject.nama}
                                </h3>
                              </div>
                            </div>

                            {status === "perlu_remidial" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-200 text-[11px] font-bold shrink-0">
                                <AlertTriangle size={12} />
                                Perlu Remidial
                              </span>
                            ) : status === "sudah_remidial" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold shrink-0">
                                <CheckCircle2 size={12} />
                                Sudah Remidial
                              </span>
                            ) : status === "tuntas" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold shrink-0">
                                <CheckCircle2 size={12} />
                                Tuntas
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-lg bg-zinc-500/12 text-zinc-600 dark:text-zinc-300 text-[11px] font-semibold shrink-0">
                                Belum Ujian
                              </span>
                            )}
                          </div>

                          <div
                            className={`grid grid-cols-4 gap-2 rounded-xl p-3 text-center ${subjTheme.statsBox}`}
                          >
                            <div>
                              <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                SOAL
                              </div>
                              <div className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}>
                                {subjRemQuestions.length}
                              </div>
                            </div>
                            <div>
                              <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                KKM
                              </div>
                              <div className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}>
                                {subject.kktp}
                              </div>
                            </div>
                            <div>
                              <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                NILAI AWAL
                              </div>
                              <div className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}>
                                {summary?.nilaiAwal ?? "-"}
                              </div>
                            </div>
                            <div>
                              <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                NILAI FINAL
                              </div>
                              <div className={`text-sm font-extrabold font-mono-tabular ${subjTheme.accentText}`}>
                                {summary ? summary.nilaiFinal : "-"}
                              </div>
                            </div>
                          </div>

                          {summary && status === "sudah_remidial" && summary.latestRemedialSubmission && (
                            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-100 space-y-0.5">
                              <div className="font-bold flex items-center gap-1.5">
                                {summary.remedialReviewedByTeacher && (
                                  <UserCheck size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                                )}
                                <span>
                                  {summary.remedialReviewedByTeacher
                                    ? `Nilai Final (Setelah Dikoreksi Guru): ${summary.nilaiFinal}/100`
                                    : `Nilai Final Otomatis KKM: ${summary.nilaiFinal}/100`}
                                </span>
                              </div>
                              <div className="text-[11px] opacity-85">
                                Skor 5 soal remidial: {summary.skorRemidialAsli}/100 ·{" "}
                                {summary.remedialReviewedByTeacher
                                  ? "Sudah dikoreksi & disahkan guru"
                                  : "Menunggu koreksi guru"}
                              </div>
                            </div>
                          )}

                          {summary && status === "tuntas" && summary.bestMainSubmission?.sudahDitinjauGuru && (
                            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-100 flex items-center gap-2 font-semibold">
                              <UserCheck size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span>
                                Nilai Final (Setelah Dikoreksi Guru): {summary.nilaiFinal}/100
                              </span>
                            </div>
                          )}

                          {summary && status === "perlu_remidial" && (
                            <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-100">
                              Nilai ujian utama ({summary.nilaiAwal}) masih di bawah KKM ({subject.kktp}). Kerjakan {subjRemQuestions.length} soal remidial di bawah ini agar nilai final Anda otomatis menjadi KKM ({subject.kktp}).
                            </div>
                          )}
                        </div>

                        <div>
                          {status === "perlu_remidial" ? (
                            <button
                              type="button"
                              disabled={subjRemQuestions.length === 0}
                              onClick={() => setRemedialConfirmSubject(subject)}
                              className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-45 cursor-pointer"
                            >
                              <Play size={15} />
                              <span>
                                {subjRemQuestions.length === 0
                                  ? "Soal Remidial Belum Tersedia"
                                  : `Mulai Remidial (${subjRemQuestions.length} Soal)`}
                              </span>
                            </button>
                          ) : status === "sudah_remidial" && summary?.latestRemedialSubmission ? (
                            <button
                              type="button"
                              onClick={() => setSelectedResult(summary.latestRemedialSubmission)}
                              className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${subjTheme.primaryBtn}`}
                            >
                              <Sparkles size={15} />
                              <span>Lihat Hasil Remidial</span>
                            </button>
                          ) : status === "tuntas" ? (
                            <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/20 py-2.5 px-4 text-center text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                              Sudah Tuntas ({summary?.nilaiAwal} ≥ KKM {subject.kktp}) — Tidak perlu remidial
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveNav("ujian")}
                              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${subjTheme.secondaryBtn}`}
                            >
                              Kerjakan Ujian Utama Terlebih Dahulu
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeNav === "ujian" ? (
          <>
            {/* Deep Emerald Hero Greeting Banner */}
            <section className="emerald-hero-surface rounded-2xl p-6 md:p-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-emerald-200">
                    {settings.labelPortalSiswa || "PORTAL PESERTA"} · {student.kelas} · No. Absen{" "}
                    {student.noAbsen}
                  </div>
                  <h1
                    className={`${getTitleFontClass(
                      settings.ukuranFontJudul,
                      "hero"
                    )} font-extrabold tracking-tight text-white text-balance`}
                  >
                    {settings.judulAplikasi}
                  </h1>
                  <p className="text-base font-bold text-emerald-100">
                    Salam, {student.nama}!
                  </p>
                  <p className="text-sm text-emerald-100/85 max-w-xl">
                    {settings.deskripsiPortalSiswa ||
                      "Pilih mata pelajaran aktif di bawah, lalu masukkan Token Ujian yang diberikan oleh Pengawas atau Guru sebelum mulai mengerjakan."}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-4 flex items-center gap-3.5 shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center text-amber-300 shrink-0">
                    <KeyRound size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-emerald-200">
                      TOKEN RESMI NASKAH
                    </div>
                    <div className="text-sm font-bold text-white">
                      1 Token Unik Per Mata Pelajaran
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Subject Exam Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-emerald-950 dark:text-emerald-50">
                  {settings.judulDaftarUjian || "Daftar Ujian CBT Aktif"}
                </h2>
                <span className="text-xs font-semibold font-mono-tabular text-emerald-700 dark:text-emerald-300">
                  {activeSubjects.length} Ujian Tersedia
                </span>
              </div>

              {activeSubjects.length === 0 ? (
                <div className="liquid-glass rounded-2xl p-10 text-center space-y-2">
                  <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-50">
                    Belum ada mata pelajaran ujian aktif untuk {studentKelas}.
                  </p>
                  <p className="text-xs text-emerald-800/70 dark:text-emerald-200/70">
                    Siswa {studentKelas} hanya dapat mengakses naskah ujian khusus {studentKelas}. Silakan hubungi admin atau guru jika jadwal ujian belum diaktifkan.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {activeSubjects.map((subject) => {
                    const subjTheme = getSubjectTheme(subject.nama, subject.kode);
                    const cleanDesc = stripAuthorFromDescription(subject.deskripsi || "");
                    const subjQuestions = questions.filter(
                      (q) =>
                        q.mataPelajaran === subject.nama &&
                        isSameClass(getQuestionClass(q, subjects), studentKelas)
                    );
                    const subjectSubmissions = getMainSubmissionsForSubject(subject.nama);
                    const attemptCount = subjectSubmissions.length;
                    const remainingAttempts = Math.max(0, MAX_EXAM_ATTEMPTS - attemptCount);
                    const latestSubmission = subjectSubmissions[0];
                    const summary = subjectSummaries.get(subject.id) || null;
                    const displayScore = summary ? summary.nilaiFinal : 0;
                    const isReviewedByTeacher = Boolean(
                      summary?.latestRemedialSubmission?.sudahDitinjauGuru ||
                        summary?.bestMainSubmission?.sudahDitinjauGuru ||
                        latestSubmission?.sudahDitinjauGuru
                    );
                    const canShowSubjectScore =
                      settings.tampilkanNilaiKeSiswa || isReviewedByTeacher;

                    return (
                      <article
                        key={subject.id}
                        className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 backdrop-blur-md ${subjTheme.cardSurface}`}
                      >
                        <div className={`h-1.5 w-full ${subjTheme.topBar}`} aria-hidden="true" />
                        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div className="space-y-3.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div
                                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${subjTheme.iconWrap}`}
                                >
                                  <SubjectIcon iconKey={subjTheme.key} size={19} />
                                </div>
                                <div className="min-w-0">
                                  <div
                                    className={`text-xs font-bold font-mono-tabular ${subjTheme.codeText}`}
                                  >
                                    {subject.kode} · {getSubjectClass(subject)}
                                  </div>
                                  <div className="text-[11px] font-semibold mt-0.5">
                                    {attemptCount >= MAX_EXAM_ATTEMPTS ? (
                                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                        <CheckCircle2 size={13} />
                                        Selesai ({attemptCount}/{MAX_EXAM_ATTEMPTS})
                                      </span>
                                    ) : attemptCount > 0 ? (
                                      <span
                                        className={`inline-flex items-center gap-1 font-mono-tabular ${subjTheme.accentText}`}
                                      >
                                        <CheckCircle2 size={13} />
                                        Percobaan {attemptCount}/{MAX_EXAM_ATTEMPTS}
                                      </span>
                                    ) : (
                                      <span className={subjTheme.statusReadyText}>
                                        Siap Ujian (0/{MAX_EXAM_ATTEMPTS})
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {summary && summary.statusRemidial === "perlu_remidial" && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-200 text-[11px] font-bold shrink-0">
                                  <AlertTriangle size={12} />
                                  Perlu Remidial
                                </span>
                              )}
                              {summary && summary.statusRemidial === "sudah_remidial" && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 text-[11px] font-bold shrink-0">
                                  <CheckCircle2 size={12} />
                                  Sudah Remidial (KKM)
                                </span>
                              )}
                            </div>

                            <div>
                              <h3 className={`text-lg font-bold leading-snug ${subjTheme.titleText}`}>
                                {subject.nama}
                              </h3>
                              <p
                                className={`mt-1 text-xs line-clamp-2 leading-relaxed ${subjTheme.descText}`}
                              >
                                {cleanDesc}
                              </p>
                            </div>

                            <div
                              className={`grid grid-cols-4 gap-2 rounded-xl p-3 text-center ${subjTheme.statsBox}`}
                            >
                              <div>
                                <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                  DURASI
                                </div>
                                <div
                                  className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}
                                >
                                  {subject.durasiMenit}m
                                </div>
                              </div>
                              <div>
                                <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                  SOAL
                                </div>
                                <div
                                  className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}
                                >
                                  {subjQuestions.length}
                                </div>
                              </div>
                              <div>
                                <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                  KKM
                                </div>
                                <div
                                  className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}
                                >
                                  {subject.kktp}
                                </div>
                              </div>
                              <div>
                                <div className={`text-[11px] font-medium ${subjTheme.statsLabel}`}>
                                  ULANG
                                </div>
                                <div
                                  className={`text-sm font-bold font-mono-tabular ${subjTheme.statsValue}`}
                                >
                                  {attemptCount}/{MAX_EXAM_ATTEMPTS}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2.5 pt-1">
                            {latestSubmission ? (
                              <>
                                <div className="flex flex-wrap items-center justify-between gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedResult(latestSubmission)}
                                    className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${subjTheme.primaryBtn}`}
                                  >
                                    <Sparkles size={15} />
                                    <span>Lihat Hasil</span>
                                  </button>

                                  {remainingAttempts > 0 && subjQuestions.length > 0 && (
                                    <button
                                      type="button"
                                      onClick={() => openTokenModal(subject)}
                                      className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${subjTheme.secondaryBtn}`}
                                    >
                                      <RotateCcw size={14} />
                                      <span>Ulangi ({remainingAttempts}x)</span>
                                    </button>
                                  )}

                                  {canShowSubjectScore && (
                                    <div className="text-right shrink-0 pl-1">
                                      <div className={`text-[10px] font-semibold ${subjTheme.statsLabel}`}>
                                        {isReviewedByTeacher
                                          ? "Nilai Final (Guru)"
                                          : summary?.statusRemidial === "sudah_remidial"
                                          ? "Nilai Final (KKM)"
                                          : "Nilai Final"}
                                      </div>
                                      <div
                                        className={`text-base font-extrabold font-mono-tabular ${subjTheme.accentText}`}
                                      >
                                        {displayScore}
                                      </div>
                                    </div>
                                  )}
                                </div>

                                {isReviewedByTeacher && summary && (
                                  <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/25 px-3 py-2 text-[11px] font-semibold text-emerald-900 dark:text-emerald-100 flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5">
                                      <UserCheck size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                                      Nilai Final setelah dikoreksi guru:
                                    </span>
                                    <span className="font-mono-tabular font-extrabold text-emerald-700 dark:text-emerald-300">
                                      {displayScore}/100
                                    </span>
                                  </div>
                                )}

                                {summary?.statusRemidial === "perlu_remidial" && (
                                  <button
                                    type="button"
                                    onClick={() => setRemedialConfirmSubject(subject)}
                                    className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                                  >
                                    <RefreshCw size={13} />
                                    <span>Ikuti Remidial ({REMEDIAL_QUESTION_COUNT} Soal) — Belum Mencapai KKM</span>
                                  </button>
                                )}

                                {remainingAttempts === 0 && (
                                  <div className={`text-[11px] text-center font-medium ${subjTheme.descText}`}>
                                    Kesempatan mengulang ujian utama sudah habis (maksimal {MAX_EXAM_ATTEMPTS} kali).
                                  </div>
                                )}
                              </>
                            ) : (
                              <button
                                type="button"
                                disabled={subjQuestions.length === 0}
                                onClick={() => openTokenModal(subject)}
                                className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed ${subjTheme.primaryBtn}`}
                              >
                                <Play size={15} />
                                <span>
                                  {subjQuestions.length === 0
                                    ? "Soal Belum Tersedia"
                                    : "Mulai Ujian (Masukkan Token)"}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        ) : (
          /* Riwayat & Analisis TP View */
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-emerald-950 dark:text-emerald-50">
                {settings.judulRiwayatHasil || "Riwayat & Analisis Tujuan Pembelajaran"}
              </h2>
              <p className="text-xs text-emerald-800/75 dark:text-emerald-200/75">
                Klik salah satu hasil ujian untuk melihat rincian capaian TP dan umpan balik AI.
              </p>
            </div>

            {mySubmissions.length === 0 ? (
              <div className="liquid-glass rounded-2xl p-10 text-center space-y-2">
                <Clock size={28} className="mx-auto text-emerald-600/60" />
                <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-50">
                  Belum ada riwayat ujian yang dikumpulkan.
                </p>
                <p className="text-xs text-emerald-800/70 dark:text-emerald-200/70">
                  Silakan kerjakan ujian aktif pada menu Daftar Ujian Aktif.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {mySubmissions.map((sub) => {
                  const subTheme = getSubjectTheme(sub.mataPelajaran);
                  const isRem = isRemedialSubmission(sub);
                  const remInfo = resolveSubmissionRemedialStatus(sub, mySubmissions);
                  const canShowHistoryScore =
                    settings.tampilkanNilaiKeSiswa || Boolean(sub.sudahDitinjauGuru);

                  return (
                    <div
                      key={sub.id}
                      className={`rounded-2xl overflow-hidden backdrop-blur-md transition-all ${subTheme.cardSurface}`}
                    >
                      <div className={`h-1 w-full ${subTheme.topBar}`} aria-hidden="true" />
                      <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${subTheme.iconWrap}`}
                          >
                            <SubjectIcon iconKey={subTheme.key} size={18} />
                          </div>
                          <div className="space-y-1 min-w-0">
                            <div className={`flex flex-wrap items-center gap-2 text-xs font-medium ${subTheme.codeText}`}>
                              <span
                                className={`px-2 py-0.5 rounded-md font-bold ${
                                  isRem
                                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-200"
                                    : "bg-emerald-500/12 text-emerald-800 dark:text-emerald-200"
                                }`}
                              >
                                {isRem ? "Remidial (5 Soal)" : `Ujian Utama #${sub.attemptNumber || 1}`}
                              </span>
                              <span>
                                {new Date(sub.waktuSelesai).toLocaleString("id-ID")} · KKM {sub.kktp}
                              </span>
                            </div>
                            <h3 className={`text-base font-bold ${subTheme.titleText}`}>
                              {sub.mataPelajaran}
                            </h3>
                            <div className={`flex flex-wrap items-center gap-2 text-xs ${subTheme.descText}`}>
                              <span>
                                TP Tercapai: {sub.analisisTP.filter((t) => t.tercapai).length} /{" "}
                                {sub.analisisTP.length} Kompetensi
                              </span>
                              {sub.sudahDitinjauGuru && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 font-semibold">
                                  <UserCheck size={12} />
                                  Dikoreksi Guru · Nilai Final: {remInfo.nilaiFinal}
                                </span>
                              )}
                              {remInfo.status === "perlu_remidial" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-200 font-semibold">
                                  <AlertTriangle size={12} />
                                  Status: Perlu Remidial
                                </span>
                              )}
                              {remInfo.status === "sudah_remidial" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 font-semibold">
                                  <CheckCircle2 size={12} />
                                  Sudah Remidial · Nilai Final KKM ({remInfo.nilaiFinal})
                                </span>
                              )}
                              {(sub.autoSubmitPelanggaran || (sub.jumlahPelanggaran || 0) > 0) && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/12 border border-red-500/30 text-red-700 dark:text-red-300 font-semibold">
                                  <ShieldAlert size={12} />
                                  {sub.autoSubmitPelanggaran
                                    ? `Auto-Submit (${sub.jumlahPelanggaran || 3}x Pelanggaran)`
                                    : `${sub.jumlahPelanggaran}x Pelanggaran`}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          {canShowHistoryScore && (
                            <div className="text-right">
                              <div className={`text-[11px] font-semibold ${subTheme.descText}`}>
                                {sub.sudahDitinjauGuru
                                  ? "Nilai Final (Dikoreksi Guru)"
                                  : "Nilai Final"}
                              </div>
                              <div className={`text-2xl font-extrabold font-mono-tabular ${subTheme.accentText}`}>
                                {remInfo.nilaiFinal}
                              </div>
                              <div className={`text-xs font-semibold ${subTheme.descText}`}>
                                {isRem
                                  ? `Skor 5 Soal: ${remInfo.skorAsli} · Nilai Final KKM`
                                  : remInfo.status === "tuntas"
                                  ? "Tuntas"
                                  : remInfo.status === "sudah_remidial"
                                  ? "Sudah Remidial (KKM)"
                                  : "Perlu Remidial"}
                              </div>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedResult(sub)}
                            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer ${subTheme.primaryBtn}`}
                          >
                            Lihat Analisis TP
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Pop-up Konfirmasi Mulai Asesmen Remidial (5 Soal) */}
      {remedialConfirmSubject && (
        <div className="fixed inset-0 z-50 bg-emerald-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="liquid-glass-strong rounded-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                  Konfirmasi Asesmen Remidial
                </div>
                <h3 className="text-lg font-bold text-emerald-950 dark:text-emerald-50 mt-0.5">
                  {remedialConfirmSubject.nama}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRemedialConfirmSubject(null)}
                className="p-1.5 rounded-lg hover:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 cursor-pointer"
                aria-label="Tutup konfirmasi remidial"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed space-y-2">
              <div>
                Paket remidial berisi{" "}
                <strong className="font-mono-tabular">{REMEDIAL_QUESTION_COUNT} soal</strong>{" "}
                dengan durasi maksimal{" "}
                <strong className="font-mono-tabular">
                  {Math.min(remedialConfirmSubject.durasiMenit, REMEDIAL_DURATION_MINUTES)} menit
                </strong>
                .
              </div>
              <div>
                Setelah Anda menyelesaikan asesmen remidial ini, jawaban akan tersimpan untuk dikoreksi oleh guru dan{" "}
                <strong>Nilai Final Anda otomatis menjadi KKM ({remedialConfirmSubject.kktp})</strong>.
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setRemedialConfirmSubject(null)}
                className="px-4 py-2.5 rounded-xl liquid-glass text-sm font-semibold text-emerald-900 dark:text-emerald-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = remedialConfirmSubject;
                  setRemedialConfirmSubject(null);
                  void requestFullscreenSafe();
                  onStartRemedial(chosen);
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold cursor-pointer inline-flex items-center gap-2"
              >
                <Play size={15} />
                <span>Mulai Remidial Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Token Ujian Modal */}
      {tokenTargetSubject && (
        <div className="fixed inset-0 z-50 bg-emerald-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="liquid-glass-strong rounded-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Verifikasi Token Naskah
                </div>
                <h3 className="text-lg font-bold text-emerald-950 dark:text-emerald-50 mt-0.5">
                  {tokenTargetSubject.nama}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTokenTargetSubject(null)}
                className="p-1.5 rounded-lg hover:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 cursor-pointer"
                aria-label="Tutup modal token"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3.5 text-xs text-emerald-900 dark:text-emerald-100 leading-relaxed space-y-2">
              <div>
                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                  Percobaan ke-{getMainSubmissionsForSubject(tokenTargetSubject.nama).length + 1} dari{" "}
                  {MAX_EXAM_ATTEMPTS}
                </span>{" "}
                · Durasi pengerjaan{" "}
                <span className="font-bold font-mono-tabular">
                  {tokenTargetSubject.durasiMenit} menit
                </span>{" "}
                · KKTP{" "}
                <span className="font-bold font-mono-tabular">{tokenTargetSubject.kktp}</span> ·{" "}
                <span className="font-bold">{getSubjectClass(tokenTargetSubject)}</span>.
                Masukkan Token Ujian resmi dari Pengawas / Guru untuk memulai.
              </div>
              <div className="pt-2 border-t border-emerald-500/15 flex items-start gap-2 text-[11px] text-emerald-800/90 dark:text-emerald-200/90">
                <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Sistem Anti-Mencontek aktif: ujian dibuka dalam mode layar penuh, pindah tab/jendela maksimal 3x sebelum terkirim otomatis, serta klik kanan &amp; salin/tempel diblokir.
                </span>
              </div>
            </div>

            <form onSubmit={handleVerifyToken} className="space-y-4">
              <div>
                <label
                  htmlFor="modal-token-input"
                  className="block text-sm font-semibold text-emerald-950 dark:text-emerald-100 mb-1.5"
                >
                  Token Ujian
                </label>
                <input
                  id="modal-token-input"
                  type="text"
                  autoFocus
                  value={tokenInput}
                  onChange={(e) => {
                    setTokenInput(e.target.value.toUpperCase());
                    setTokenError("");
                  }}
                  placeholder="Masukkan kode token..."
                  className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-emerald-950/70 border border-emerald-600/25 text-center font-mono-tabular text-lg font-bold tracking-widest uppercase text-emerald-950 dark:text-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {tokenError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-500/10 border border-red-500/25 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300"
                >
                  {tokenError}
                </div>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setTokenTargetSubject(null)}
                  className="px-4 py-2.5 rounded-xl liquid-glass text-sm font-semibold text-emerald-900 dark:text-emerald-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                >
                  Verifikasi & Mulai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
