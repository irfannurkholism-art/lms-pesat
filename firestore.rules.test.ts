/**
 * Phase 0 TDD Security Test Cases — Dirty Dozen Adversarial Payloads
 * Documents and verifies expected PERMISSION_DENIED outcomes against firestore.rules.
 */

export interface AdversarialTestCase {
  id: string;
  name: string;
  collectionPath: string;
  operation: "create" | "update" | "delete" | "get";
  expected: "PERMISSION_DENIED";
  payload: Record<string, unknown>;
  blockedBy: string;
}

export const DIRTY_DOZEN_PAYLOADS: AdversarialTestCase[] = [
  {
    id: "DD-01",
    name: "Shadow Field Injection on hasil_ujian create",
    collectionPath: "hasil_ujian/sub-test-01",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { id: "sub-test-01", isSuperAdmin: true },
    blockedBy: "isValidHasilUjian -> data.keys().hasOnly(...)",
  },
  {
    id: "DD-02",
    name: "Invalid Document ID Poisoning",
    collectionPath: "hasil_ujian/bad$id..with/slash",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { id: "bad$id..with/slash" },
    blockedBy: "isValidId(submissionId)",
  },
  {
    id: "DD-03",
    name: "Client-Spoofed Timestamp on create",
    collectionPath: "hasil_ujian/sub-test-03",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { id: "sub-test-03", createdAt: "2020-01-01T00:00:00Z" },
    blockedBy: "incoming().createdAt == request.time",
  },
  {
    id: "DD-04",
    name: "Student Self-Approving Essay Review",
    collectionPath: "hasil_ujian/sub-test-04",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { id: "sub-test-04", sudahDitinjauGuru: true, examToken: "MTK5A" },
    blockedBy: "incoming().sudahDitinjauGuru == false",
  },
  {
    id: "DD-05",
    name: "Student Submission Without Exam Token",
    collectionPath: "hasil_ujian/sub-test-05",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { id: "sub-test-05", sudahDitinjauGuru: false },
    blockedBy: "'examToken' in incoming() && incoming().examToken.size() >= 2",
  },
  {
    id: "DD-06",
    name: "Immutable Student Identity Tampering on Update",
    collectionPath: "hasil_ujian/sub-test-06",
    operation: "update",
    expected: "PERMISSION_DENIED",
    payload: { studentId: "hijacked-id", namaSiswa: "Imposter" },
    blockedBy: "incoming().studentId == existing().studentId && incoming().namaSiswa == existing().namaSiswa",
  },
  {
    id: "DD-07",
    name: "Value Poisoning on Essay Grading Score",
    collectionPath: "hasil_ujian/sub-test-07",
    operation: "update",
    expected: "PERMISSION_DENIED",
    payload: { skorAkhir: 999999, reviewerRole: "guru" },
    blockedBy: "isValidHasilUjian -> data.skorAkhir >= 0 && data.skorAkhir <= 100",
  },
  {
    id: "DD-08",
    name: "Unauthorized Submission Deletion",
    collectionPath: "hasil_ujian/sub-test-08",
    operation: "delete",
    expected: "PERMISSION_DENIED",
    payload: {},
    blockedBy: "allow delete: if isValidId(submissionId) && isAdmin()",
  },
  {
    id: "DD-09",
    name: "Plaintext Password Injection in cbt_config/settings",
    collectionPath: "cbt_config/settings",
    operation: "update",
    expected: "PERMISSION_DENIED",
    payload: { docType: "settings", payload: { passwordAdmin: "admin123" } },
    blockedBy: "isValidSettingsPayload -> !('passwordAdmin' in p) && !('passwordGuru' in p)",
  },
  {
    id: "DD-10",
    name: "Arbitrary Config Document ID",
    collectionPath: "cbt_config/malicious_doc",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { docType: "malicious_doc" },
    blockedBy: "configId in ['settings', 'subjects', 'students']",
  },
  {
    id: "DD-11",
    name: "Oversized String Resource Exhaustion",
    collectionPath: "hasil_ujian/sub-test-11",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { namaSiswa: "A".repeat(500) },
    blockedBy: "data.namaSiswa.size() <= 120",
  },
  {
    id: "DD-12",
    name: "Unverified Email Admin Spoofing",
    collectionPath: "admins/fake-uid",
    operation: "create",
    expected: "PERMISSION_DENIED",
    payload: { uid: "fake-uid", email: "irfan.nurkholism@gmail.com", role: "admin" },
    blockedBy: "isVerifiedEmail() -> request.auth.token.email_verified == true",
  },
];
