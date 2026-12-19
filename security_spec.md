# Security Specification — Ɗalibin Sunnah (Gmail Account & Cloud Sync)

## 1. Data Invariants
1. **Strict Owner Isolation (PII Protection):** A user's `/users/{userId}` document (which contains their verified Gmail address, display name, and photo URL) may only be read, created, updated, or deleted by that exact authenticated, email-verified user (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. **Master Gate on Subcollections:** Every document in `/users/{userId}/sync/*`, `/users/{userId}/bookmarks/*`, and `/users/{userId}/fasting/*` requires the parent `/users/{userId}` document to exist and strictly verifies `ownerId == request.auth.uid`.
3. **Immutable Identity & Creation Timestamps:** `uid`, `ownerId`, and `createdAt` can never be changed after creation.
4. **Server-Authoritative Timestamps:** `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. **Strict Volumetric & Format Bounds:** Every string field enforces `.size() <= MAX` verbatim from `firebase-blueprint.json`; all IDs match `^[a-zA-Z0-9_\-]+$`; fasting date keys match `^[0-9]{4}-[0-9]{2}-[0-9]{2}$`; integer counters are bounded non-negative integers.
6. **Zero Shadow Fields:** Every `create` uses `hasAll` + `hasOnly`, and every `update` uses action-based `affectedKeys().hasOnly(...)` wrapped by the entity's `isValid*` helper.

## 2. The "Dirty Dozen" Payloads (All Must Return `PERMISSION_DENIED`)
1. **Cross-user profile read:** User `B` attempts `get(/users/userA)` -> `PERMISSION_DENIED`.
2. **Unverified email write:** User with `email_verified: false` attempts `set(/users/userA)` -> `PERMISSION_DENIED`.
3. **UID spoofing on create:** User `A` attempts `set(/users/userA, { uid: "userB", ... })` -> `PERMISSION_DENIED`.
4. **Shadow field injection on profile:** User `A` attempts `create(/users/userA, { ..., isAdmin: true })` -> `PERMISSION_DENIED`.
5. **Immutable `createdAt` tampering:** User `A` attempts `update(/users/userA, { createdAt: <newTime> })` -> `PERMISSION_DENIED`.
6. **Client-forged `updatedAt` timestamp:** User `A` attempts `update(/users/userA, { updatedAt: Timestamp("2099-01-01") })` -> `PERMISSION_DENIED`.
7. **Orphan bookmark write:** User `A` writes `/users/userA/bookmarks/quran_1` before `/users/userA` exists -> `PERMISSION_DENIED`.
8. **ID poisoning attack:** User `A` attempts to write `/users/userA/bookmarks/<150-char-invalid-id:!!!>` -> `PERMISSION_DENIED`.
9. **Value poisoning on Tasbih:** User `A` attempts `update(/users/userA/sync/tasbih, { subhanallah: -50 })` or `{ subhanallah: "hacked" }` -> `PERMISSION_DENIED`.
10. **Invalid theme enum injection:** User `A` attempts `update(/users/userA/sync/preferences, { themeMode: "neon" })` -> `PERMISSION_DENIED`.
11. **Oversized bookmark title (Denial of Wallet):** User `A` attempts to save a bookmark with a 500-character `title` -> `PERMISSION_DENIED`.
12. **Blanket list query by non-owner:** User `B` attempts `list(/users/userA/bookmarks)` -> `PERMISSION_DENIED`.
