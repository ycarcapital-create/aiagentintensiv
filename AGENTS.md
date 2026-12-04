# AGENTS.md

Next.js 16 (App Router) + React 19 + TypeScript landing page (Russian, single page) for a paid offline intensive. Forms persist to Postgres and notify via Telegram.

## Commands

- `npm ci` — lockfile is committed.
- `npm run dev` — `next dev`
- `npm run build` — `next build`
- `npm run start` — `next start`
- `npm run lint` — `eslint .`
- `npm run typecheck` — `tsc --noEmit`

There is no test script. No codegen, no migration runner — `drizzle-kit` is a devDependency but `drizzle.config.json` is never executed by any script.

## Environment

Required env vars (no `.env` file is committed):

- `DATABASE_URL` — Postgres connection string. `getDb()` throws when a route calls it and the variable is missing. The page render and `next build` do not need it. Drizzle config hardcodes a local default (`postgresql://postgres:postgres@127.0.0.1:5432/app_db`), but that file is not read by the app at runtime.
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — optional. `TELEGRAM_CHAT_ID_INTENSIVE` overrides the chat for new leads and falls back to `TELEGRAM_CHAT_ID`. If either token or chat id is missing, the lead is still saved and a warning is written to the server log.

## Architecture

- App entry: `src/app/page.tsx` composes the landing. Interactive pieces live in `src/components/landing/`.
- Path alias: `@/*` → `src/*` (`tsconfig.json`).
- API routes: `src/app/api/health/route.ts` (DB ping), `src/app/api/lead/route.ts` (физлицо), `src/app/api/lead-legal/route.ts` (юрлицо), `src/app/api/payment-webhook/route.ts` (заглушка PayPro).
- DB: `src/db/index.ts` creates a single `pg` Pool, guarded by a `globalThis` symbol so it survives HMR in dev. `getDb()` is lazy and throws only when called without `DATABASE_URL`.
- Schema: `src/db/schema.ts` defines `leads` and `legal_leads`. Tables are created with `CREATE TABLE IF NOT EXISTS` on the first write (`src/db/ensure.ts`). The old `registrations` table is no longer used by the app.
- Copy and public event settings: `src/content.ts` and `src/config.ts`. Secrets stay in the environment.
- Client forms: `src/components/landing/RegisterForms.tsx` validates via `src/lib/leads.ts`, then POSTs to `/api/lead` or `/api/lead-legal`.
- Styling: Tailwind CSS v4 through `@tailwindcss/postcss` (`postcss.config.mjs`), custom tokens in `src/app/globals.css` (`--color-cyan`, `--color-gold`, etc.). Fonts: `Manrope` (sans) and `Unbounded` (display), both Google Fonts with Cyrillic subset.

## Conventions / quirks

- API routes set `export const dynamic = "force-dynamic"` — they are never statically rendered.
- Lead endpoints have an in-memory rate limit (5 requests / 10 minutes per IP, keyed off `x-forwarded-for`/`x-real-ip`) and a honeypot `website` field. The rate-limit Map is process-local and resets on deploy/restart.
- `src/db/index.ts` only attaches the pool to `globalThis` when `NODE_ENV !== "production"`.
- Copy and validation messages are in Russian; do not "fix" Cyrillic strings or regex flags (`/u` on `NAME_RE`).
- ESLint is the flat config from `eslint-config-next/core-web-vitals`; it ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts`.

## Gotchas

- `DATABASE_URL` is required only when a route actually calls `getDb()` (health check and lead writes). The landing page itself renders without it. A lead request returns 500 if the database is unreachable.
- Images live in `public/images/` (`asimo-logo.png`, `speaker.webp`, `knot.webp`).
- No CI, pre-commit hooks, or formatter config beyond ESLint — do not assume `prettier` or husky exists.