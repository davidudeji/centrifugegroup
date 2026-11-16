// src/config/adminCredentials.ts
// ─────────────────────────────────────────────────────────────────
// ADMIN CREDENTIALS — read from environment variables at build time.
//
// Set VITE_ADMIN_USERNAME and VITE_ADMIN_PASSWORD in your .env file
// (never commit .env — it is already in .gitignore).
//
// On Netlify / Vercel: add these as Environment Variables in the
// project dashboard so values are injected securely at build time.
//
// RULES:
//   - Only authStore.ts should import from this file.
//   - Never import this in a page, component, or hook.
//   - Never log these values to the console.
// ─────────────────────────────────────────────────────────────────

export const ADMIN_CREDENTIALS = {
  username: import.meta.env.VITE_ADMIN_USERNAME ?? '',
  password: import.meta.env.VITE_ADMIN_PASSWORD ?? '',
} as const
