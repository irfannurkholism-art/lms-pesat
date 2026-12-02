import { Question, SubjectConfig } from "../types/cbt";

export const STANDARD_CLASSES = ["Kelas V", "Kelas VI"] as const;

export function normalizeKelas(raw?: string): string {
  const cleaned = (raw || "").trim();
  if (!cleaned) return "Kelas V";

  const lower = cleaned.toLowerCase().replace(/\s+/g, " ");
  if (
    lower === "5" ||
    lower === "v" ||
    lower === "kelas 5" ||
    lower === "kelas v" ||
    /^kelas\s*(5|v)\b/.test(lower)
  ) {
    return "Kelas V";
  }

  if (
    lower === "6" ||
    lower === "vi" ||
    lower === "kelas 6" ||
    lower === "kelas vi" ||
    /^kelas\s*(6|vi)\b/.test(lower)
  ) {
    return "Kelas VI";
  }

  return cleaned;
}

export function isSameClass(a?: string, b?: string): boolean {
  return normalizeKelas(a) === normalizeKelas(b);
}

export function getSubjectClass(subject?: Pick<SubjectConfig, "kelas"> | null): string {
  return normalizeKelas(subject?.kelas);
}

export function getQuestionClass(
  question: Pick<Question, "kelas" | "mataPelajaran">,
  subjects?: SubjectConfig[]
): string {
  if (question.kelas && question.kelas.trim()) {
    return normalizeKelas(question.kelas);
  }
  const matchedSubj = subjects?.find((s) => s.nama === question.mataPelajaran);
  return normalizeKelas(matchedSubj?.kelas);
}
