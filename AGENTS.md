<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# chearotha.dev (on the sagarshah.dev v2 template)

Single-page portfolio of Chea Rotha (Data Scientist & ML Engineer, Applied Mathematics & Statistics) **with a database-backed CMS admin at `/admin` and REST API at `/api/v1`**, built on the MIT sagarshah.dev template. Database: `chearotha.webapp`. Next.js 16.2.12 (App Router, Turbopack default) · React 19 · TypeScript 5.9 strict · Tailwind CSS v4 (CSS-first — there is no `tailwind.config.*`; the theme lives in `src/app/globals.css` via `@theme`) · PostgreSQL via Drizzle. Package manager: npm. Node >= 22.18 required — scripts import `.ts` files relying on Node's built-in type stripping.

Deliberately minimal dependencies: no UI/animation/state/form/auth libraries. Runtime deps beyond the framework: `lucide-react`, `clsx`, `tailwind-merge`, `@next/third-parties`, `@vercel/analytics` + `@vercel/speed-insights`, and for the CMS only `drizzle-orm` + `postgres` (typed queries, real transactions, one driver for local Docker and Neon), `zod` (one set of validation rules shared by actions, seed and tests), `@vercel/blob` (production image storage) and `sharp` (real image format/dimensions, EXIF stripping, blur placeholders). Dev-only additions: `drizzle-kit`, `@playwright/test`, `@next/env`. Auth is hand-rolled on `node:crypto` (scrypt + random session tokens stored hashed). Keep it that way — justify any new dependency here.

## Commands

- `npm run db:up` / `db:down` — local Postgres in Docker (`compose.yaml`, host port **5436**; also creates `portfolio_e2e`).
- `npm run db:migrate` — apply `drizzle/*.sql`. After editing `src/lib/db/schema.ts`: `npm run db:generate` and commit the new migration.
- `npm run db:seed` — fill an empty database from `src/content/*.ts` (no-op if already seeded). `db:seed:reset` wipes content + media (never users) and reseeds.
- `npm run db:create-admin` — first admin from `ADMIN_EMAIL`/`ADMIN_PASSWORD`/`ADMIN_NAME`; `-- --reset-password` resets it.
- `npm run dev` — dev server on **port 3002** (never add `--turbopack`; it is the Next 16 default). Admin at `/admin`.
- `npm run verify` — **the gate**: `tsc --noEmit && eslint . && check-tokens && check-anchors && check-duration && test:unit && next build`. Run before declaring any task done. The build prerenders `/` **from the database**, so Postgres must be up, migrated and seeded.
- `npm run test:unit` — `node:test` suites in `tests/unit/` (schemas, seed content, permissions, passwords, media sniffing). No database needed.
- `npm run test:e2e` — Playwright against a **production** build on **port 3003** with its own database (`E2E_DATABASE_URL`, wiped and reseeded by `e2e:prepare` every run) and its own upload dir (`.uploads-e2e`). Covers auth, permissions, CRUD, media, settings, users and axe accessibility. `E2E_REUSE=1` reuses an already-running e2e server when debugging.
- `npm run check:duration` — checks `src/lib/duration.ts` against the CV internship dates and asserts the current role (since 2025-08) is under 36 months old — around mid-2028 this starts failing `verify` **by design** (staleness alarm: revisit the "recent graduate / intern" copy, then move the bound; do not patch `duration.ts` to silence it).
- `npm run icons:generate` — rebuilds the `public/` PWA icons. Not part of `verify`. Its hardcoded `rgb()` literals are deliberate.
- Lighthouse: `npm run build && npm start`, then `npm run lh:mobile` / `npm run lh:desktop` (port 3002). Never audit the dev server.
- Prettier (+ `prettier-plugin-tailwindcss`) is editor-only: no format script, not in `verify`.

## Token contract (strongest rule in the repo)

Every colour, type-size, radius, shadow, and border class string lives **only** in `src/design/tokens.ts`. Files under `src/components/sections/`, `src/components/data-display/`, `src/app/(site)/page.tsx` **and the whole admin** (`src/components/admin/**`, `src/app/admin/**`) must never hand-write such utilities (authoritative list: `BANNED_PREFIXES` in `scripts/check-tokens.mjs`; text-*flow* utilities like `text-center` are allowlisted) — `check-tokens` fails `verify` if they do. Separately, **everywhere** under `src/`: no hex literals, no `oklch()`, no Tailwind arbitrary values.

- Adding a token key: only `typography` and `components` are mirrored key-for-key in `DESIGN.md`'s front matter — edit both sides. `overrides`/`layout` are not diffed; the admin's tokens (form controls, tables, dialog, toasts, admin shell, `button-danger`) live in `overrides`.
- `src/components/primitives/` is exempt by design — a primitive is where a token becomes a className. Form primitives (`input.tsx`, `field.tsx`) live there too.
- Watch out: a string-literal union containing a banned-looking word (`"text-link"`) inside an admin file trips the scanner — import the type (`ButtonVariant`) instead of restating it.

## Architecture

### Public site

- **One page (`/`)**, in the `src/app/(site)/` route group: its layout renders the public chrome (`SiteChrome` = skip link, header, `<main>`, footer), JSON-LD and analytics. The **root** `src/app/layout.tsx` is shared by site and admin: `<html>/<body>`, fonts, `globals.css`, SEO `generateMetadata` and `viewport`. The root `not-found.tsx` renders `SiteChrome` itself. Other routes: `llms.txt/route.ts`, `sitemap.ts`, `robots.ts` (disallows `/admin`), `manifest.ts`, `opengraph-image.tsx`, `uploads/[...key]/route.ts` (serves local uploads; 404 when Blob is active), `(dev)/tokens`.
- **Data flow:** every section is an async server component calling `getSiteData()` (`src/lib/cms/public.ts`) — one `unstable_cache` snapshot of all CMS rows, mapped by `src/lib/cms/mappers.ts` into the exact types in `src/content/types.ts`, so the data-display cards are unchanged. The snapshot is tagged `cms`; its cache key includes a hash of `DATABASE_URL` and the deployment id (entries outlive builds/deploys). `/` and `/llms.txt` set `revalidate = 86400` only so computed durations and the footer year stay current between edits.
- **Revalidation rule:** every CMS mutation must end in `revalidateCms()` (`src/lib/cms/revalidate.ts` — `updateTag("cms")` + `revalidatePath("/", "layout")`). `defineAction` does this for you; never call one-argument `revalidateTag`. `unstable_cache` results round-trip through JSON: no `Date`s in `SiteData` (ISO strings).
- **No fallback:** `getDb()` throws if `DATABASE_URL` is missing — a build that cannot reach the database fails instead of shipping stale copy.
- **What stays code-owned** in `src/content/`: nav, the footer *Sections*/*Resources* columns and every `#section` link (they are what `check-anchors` verifies), `SECTION_IDS`, Services/capabilities, `url`/`repoUrl`/`cv`/`themeColor`/`ogImageAlt`, skip/landmark labels, 404 and error-page copy (`global-error` is a client component), the hero wave. Everything else in `src/content/*.ts` is **seed data** — the CMS's first state, validated by the same schemas (`scripts/db/seed-data.ts` + `tests/unit/seed-content.test.ts`). Editing those files no longer changes the live site.
- **`src/lib/now.ts`:** `getNow()` — React-`cache`d, one `new Date()` per render. Still the only permitted `new Date()` in rendered code (auth/expiry code uses real time on purpose).
- **Images:** CMS media rows (`ImageAsset = { src, width, height, blurDataURL? }`, which `StaticImageData` also satisfies). Local dev/e2e: files in `UPLOADS_DIR` served by the uploads route (not `public/` — `next start` snapshots it at boot). Production: Vercel Blob (`images.remotePatterns` allows `*.public.blob.vercel-storage.com`). Uploads ≤ 4 MB (Vercel's 4.5 MB request cap; `serverActions.bodySizeLimit: "4.5mb"`). Admin thumbnails are `unoptimized` on purpose.
- **Light & dark mode.** `RootLayout` applies `portfolio_theme` (defaulting to `prefers-color-scheme`) via `.dark`, `data-theme`, and `colorScheme` on `<html>`; `src/lib/theme.ts` (`useTheme()`) and `src/components/islands/theme-toggle.tsx` switch both the public Tokyo editorial site (light paper vs. dark navy + matching Seigaiha tiles) and `/admin` (Primer tokens). Full-bleed photo heroes (`Hero`, `TokyoPageHero`, `TokyoDetailHero`, `CtaBand`, `.tokyo-card`) stay light-on-scrim via `--tokyo-hero-*` in both modes.

### Admin (`/admin`)

- **Auth:** `src/proxy.ts` only redirects requests without a session cookie (no DB, optimistic). The real gate is the DAL `src/lib/auth/dal.ts` (`server-only`): `getCurrentUser()` verifies the hashed session token, expiry and `is_active` against the DB on every request; `requirePagePermission()` in every page; `defineAction()` checks permission first in every server action. Cookie `admin_session`: httpOnly, `sameSite=lax`, `path=/admin` (public pages stay cookie-free and cacheable), 7 days, renewed inside actions only (cookies cannot be set during render). Login is rate-limited (5 failures/email or 20/IP per 15 min) with one generic error message and a dummy hash for unknown emails.
- **Roles** (`src/lib/auth/permissions.ts`, unit-tested): editor = content write, media upload/replace, own account; admin = also delete, SEO settings, users. UI hides what a role cannot do; pages and actions enforce it. An admin cannot demote/deactivate/delete themselves; the last active admin cannot be removed; deactivation and password resets end that user's sessions.
- **Mutations:** `src/app/admin/_actions/*.ts` (`"use server"`), each built with `defineAction` (`src/lib/cms/define-action.ts`): permission → `formDataToObject` → zod (`src/lib/cms/schemas.ts`) → run → revalidate → mapped errors (`23505` unique, `23503` in use, `ConcurrencyError` for stale `updated_at`). Return `{ redirectTo }` instead of calling `redirect()` so revalidation runs first. List items use `updated_at` as an optimistic-concurrency token (`updateVersioned`, millisecond precision); site-settings forms each write only their own JSON column instead.
- **Invariants the schemas/actions enforce** (formerly content-file comments): hero terminal lines ≤ 32 code points, no emoji/wide glyphs, ≤ 1 cursor; exactly one featured project (partial unique index + first project auto-featured + featuring is a swap + featured project undeletable); screenshot alt must not repeat the project name; testimonial quotes kept verbatim (trim only); `Href` rules incl. `#` + a real `SECTION_ID` and no `//`; https-only external links; photos/screenshots must be raster; media deletes blocked while used (`ON DELETE RESTRICT` backstop).
- **Client components:** the public site still has exactly three (`islands/mobile-nav.tsx`, `islands/copy-button.tsx`, `app/global-error.tsx`). The admin's interactive pieces live in `src/components/admin/` (`ActionForm` + field components with inline errors and per-form `idPrefix`, `ConfirmAction` on native `<dialog>`, `MediaPicker`, list editors, `ReorderButtons`, toasts). Keep them out of `src/components/sections|data-display|primitives`.
- **Media safety** (`src/lib/media/process.ts`): format from magic bytes (client MIME ignored), sharp must agree, ≤ 8000 px, re-encoded to strip EXIF/GPS; SVGs with scripts, handlers, `foreignObject`, entities or external refs are rejected, not sanitised; keys are server-generated UUIDs; deletion is by DB id only. The uploads route sends `nosniff` and a sandbox CSP.

## Gotchas

- The `nextjs-agent-rules` block at the top of this file is machine-managed — project text stays outside the markers.
- **Code comments are load-bearing spec**: measured contrast ratios, WCAG target sizes, browser quirks, explicit "never do X" rules. Do not strip them.
- `role="list"` on `ul`/`ol` is intentional (Safari/VoiceOver); `eslint.config.mjs` allows it.
- `next.config.ts` stays minimal: the CSP omits `script-src` on purpose; `outputFileTracingIncludes` bundles the OG-image font; the only CMS additions are `images.remotePatterns` (Blob) and `experimental.serverActions.bodySizeLimit`.
- `notFound()` inside an admin page returns HTTP 200 with the not-found UI, because `(panel)/loading.tsx` starts streaming first. Harmless (admin is noindex, behind auth); remove `loading.tsx` if a real 404 status is ever needed.
- Env vars (all server-only, see `.env.example`): `DATABASE_URL`, `E2E_DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` (empty locally → disk), `UPLOADS_DIR`, `ADMIN_*` (create-admin script only), `GOOGLE_ANALYTICS_ID`. No session secret exists — tokens are random and stored hashed.
- Scripts under `scripts/db/` and the unit tests load `src/` through `scripts/lib/register-hooks.mjs` (resolves `@/`, loads image imports as file paths). Modules they import — `schema`, `schemas`, `rich-text`, `mappers`' types, `media/*`, `auth/password|permissions` — must not import `server-only` or Next runtime code.
- This repo does **not** enable `cacheComponents` — for caching questions read `node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md`; for "does this API still exist" read `.../upgrading/version-16.md`.
