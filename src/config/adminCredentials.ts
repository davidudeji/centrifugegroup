// src/config/adminCredentials.ts
// ─────────────────────────────────────────────────────────────────
// ADMIN CREDENTIALS — hardcoded for internal prototype use only.
// Change ADMIN_PASSWORD before any public deployment.
//
// RULES:
//   - Only authStore.ts should import from this file.
//   - Never import this in a page, component, or hook.
//   - Never log these values to the console.
// ─────────────────────────────────────────────────────────────────

export const ADMIN_CREDENTIALS = {
  username: 'admin@centrifugegroup',
  password: 'Admin2026',   // ← Change this before deploying
} as const

