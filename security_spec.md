# Security Specification — CBT Firestore Rules (Phase 0 TDD)

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`match /{document=**} { allow read, write: if false; }`).
2. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
3. **No Plaintext Passwords in Firestore**: `cbt_config/settings` MUST NEVER contain `passwordAdmin` or `passwordGuru` fields; only SHA-256 hashes (`passwordAdminHash`, `passwordGuruHash`) are permitted.
4. **Immutable Submission Identity & Timestamps**: Once created in `hasil_ujian/{submissionId}`, `id`, `studentId`, `namaSiswa`, `kelas`, `mataPelajaran`, `waktuMulai`, `waktuSelesai`, and `createdAt` can NEVER be altered.
5. **Temporal Integrity**: `createdAt == request.time` on creation and `updatedAt == request.time` on creation/update across all collections.
6. **Action-Based Updates & Validation Blueprints**: Every `create` and `update` calls `isValidHasilUjian`, `isValidCbtConfig`, `isValidBankSoal`, or `isValidAdminUser` first, and updates restrict mutated keys using `affectedKeys().hasOnly(...)`.
7. **Verified Admin Identity**: `isAdmin()` strictly requires `request.auth != null && request.auth.token.email_verified == true` before checking bootstrapped admin email or `admins/{uid}`.
8. **Strict Deletion Control**: Deleting `hasil_ujian`, `cbt_config`, `cbt_bank_soal`, or `admins` is strictly restricted to verified `isAdmin()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on `hasil_ujian` create**: Valid submission plus ghost field `isSuperAdmin: true` -> MUST be denied by `hasOnly`.
2. **Invalid Document ID Poisoning**: Creating `/hasil_ujian/../../../etc/passwd` or 300-char ID -> MUST be denied by `isValidId`.
3. **Client-Spoofed Timestamp**: Creating `hasil_ujian` with client timestamp instead of `request.time` -> MUST be denied.
4. **Pre-Approved Submission Forgery**: Unauthenticated student creating `hasil_ujian` with `sudahDitinjauGuru: true` -> MUST be denied.
5. **Missing Exam Token on Create**: Unauthenticated student creating `hasil_ujian` without `examToken` -> MUST be denied.
6. **Immutable Identity Tampering**: Updating `hasil_ujian` to change `studentId` or `namaSiswa` -> MUST be denied.
7. **Value Poisoning on Essay Grading Update**: Updating `skorAkhir` to `999999` or string `"100"` -> MUST be denied by `isValidHasilUjian`.
8. **Unauthorized Deletion**: Non-admin attempting `delete` on `/hasil_ujian/{id}` -> MUST be denied.
9. **Plaintext Password Leak in `cbt_config/settings`**: Writing `payload.passwordAdmin = "admin123"` -> MUST be denied.
10. **Invalid Config Document ID**: Writing `/cbt_config/arbitrary_doc` -> MUST be denied (`configId in ['settings', 'subjects', 'students']`).
11. **Oversized String / Array Denial-of-Wallet**: Sending 500KB `namaSiswa` or 500-item `detailJawaban` -> MUST be denied by `.size()`.
12. **Unverified Email Admin Spoofing**: Authenticated user with `email: 'irfan.nurkholism@gmail.com'` and `email_verified: false` attempting `delete` or `admins` write -> MUST be denied.
