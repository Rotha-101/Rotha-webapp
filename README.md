# chearotha.dev

Personal site of **Chea Rotha** — Data Scientist & Machine Learning Engineer (Applied Mathematics & Statistics) in Phnom Penh, Cambodia.

Built on the open-source [sagarshah.dev](https://github.com/shahsagarm/sagarshah.dev) template by Sagar Shah (MIT), extended with a professional API layer and database-backed CMS at `/admin`.

**Domain:** `https://chearotha.dev` — configured in [`src/content/site.ts`](src/content/site.ts).
**Database:** `chearotha.webapp` (PostgreSQL).

| | |
|---|---|
| Lighthouse (desktop) | **99** performance · **100** accessibility · **100** SEO |
| Lighthouse (mobile) | 86 performance · **100** accessibility · **100** SEO |
| Layout shift (CLS) | **0** |
| Client-side JavaScript | **3** small components on the public site |
| Dependencies beyond React/Next | **6** for the site, **+5** for the CMS (Drizzle, postgres.js, Zod, Vercel Blob, sharp) |
| Content | Edited in a built-in CMS at `/admin`; saved changes are live on the next page load |
| License | MIT |

## What makes it different

- **All styling lives in one file.** Every colour, font size, radius and shadow is defined in
  [`src/design/tokens.ts`](src/design/tokens.ts). If a style is written anywhere else, the
  build fails. Restyling the entire site means editing that one file — and a commit in the
  git history proves it: fonts, weights and surfaces were swapped without touching a single
  section file.

- **Almost no JavaScript in the browser.** The mobile menu, the FAQ accordion and the
  navigation highlighting all use built-in browser features instead of React code. Only
  three client components exist: the mobile nav, a copy button, and the error screen.

- **The build checks the copy.** A link to a section that doesn't exist fails the build.
  The day "over a decade of experience" stops being true, the build fails and says so —
  the words on the page can't quietly go stale.

- **Accessibility is measured, not assumed.** Colour-contrast numbers are recorded next to
  the colours they justify, and combinations that fail the standard are blocked — some of
  them by the type checker itself.

- **A CMS that matches the site.** `/admin` is a role-based dashboard (administrators and
  editors) for every section of the page, the media library, SEO and users. It is built from
  the same design tokens and primitives as the public page, validates with the same rules
  the build used to enforce, and refreshes the public page through tag revalidation — the
  page itself is still prerendered.

- **Minimal on purpose.** No UI library, no animation library, no state library. Decisions
  that were tried and rejected are written down in the code as comments, with the numbers
  that justified them.

## Built with

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) ·
[TypeScript](https://typescriptlang.org) · [Tailwind CSS v4](https://tailwindcss.com) ·
[Lucide](https://lucide.dev) icons · CMS: [PostgreSQL](https://www.postgresql.org) +
[Drizzle](https://orm.drizzle.team) · [Zod](https://zod.dev) · [Vercel Blob](https://vercel.com/docs/vercel-blob)
· tested with [Playwright](https://playwright.dev) + [axe](https://github.com/dequelabs/axe-core)

## Project layout

```
src/
├── content/     types, code-owned copy (nav, section links, 404) and the CMS seed data
├── design/      tokens.ts — every style decision in the project, admin included
├── components/  building blocks → cards → page sections → client islands; admin/ for the CMS
├── lib/         cms/ (reads, schemas, action plumbing), db/ (Drizzle schema), auth/, media/
├── app/(site)/  the public page          app/admin/  the CMS
└── proxy.ts     sends signed-out visitors of /admin to the login page
drizzle/         SQL migrations          e2e/  Playwright suite      tests/unit/  node:test
```

To change what the site says, sign in at `/admin`. To change how it looks, edit
`src/design/tokens.ts`. The two never mix.

## Running locally

Requires **Node 22.18 or newer** and **Docker** (for the local database).

```bash
git clone https://github.com/chearotha/chearotha.dev.git
cd chearotha.dev
npm install
cp .env.example .env.local        # then set ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME
npm run db:up                     # Postgres 17 in Docker on localhost:5436
npm run db:migrate                # create the tables
npm run db:seed                   # load the current site content and images
npm run db:create-admin           # your first administrator
npm run dev                       # http://localhost:3002 — CMS at /admin
```

The page is prerendered **from the database**, so `build` and `verify` need it running.
Locally, uploaded images are stored in `.uploads/`; leave `BLOB_READ_WRITE_TOKEN` empty.

| Script | What it does |
|---|---|
| `npm run dev` | Development server on port 3002 |
| `npm run build` | Production build |
| `npm run verify` | Types, lint, design-token/anchor/duration checks, unit tests and the build — the single gate before shipping |
| `npm run test:unit` | Fast unit tests (no database) |
| `npm run test:e2e` | Playwright end-to-end suite against a production build and a throwaway database |
| `npm run db:seed:reset` | Throw away all CMS content and images and reload the original content |
| `npm run db:generate` | Write a migration after changing `src/lib/db/schema.ts` |

## The CMS

Sign in at `/admin`. Two roles:

| | Editor | Administrator |
|---|---|---|
| Edit profile, hero, about, contact, projects, experience, testimonials, FAQ, tech stack, client logos, section headings | ✓ | ✓ |
| Upload, replace and describe images | ✓ | ✓ |
| Delete content and images | | ✓ |
| SEO settings, user management | | ✓ |

Every form validates on the server and shows errors next to the field; destructive actions
ask for confirmation; images that are in use cannot be deleted; and the rules the build
used to enforce on the content files (32-character terminal lines, exactly one featured
project, links that point at real sections, verbatim testimonial quotes…) are enforced on
save instead. Navigation, the footer's section links, the Services cards and the 404 page
stay in code — they are the structure the page is checked against.

### Deploying on Vercel

1. Add the **Neon** integration (sets `DATABASE_URL`; use the pooled connection string).
2. Create a **Blob** store and connect it (sets `BLOB_READ_WRITE_TOKEN`).
3. Set the build command to `npm run vercel-build` (runs migrations, then `next build`).
4. Once, from your machine with the production `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN`
   in the environment: `npm run db:seed` and `npm run db:create-admin`.

## Make it yours

MIT-licensed, so fork away. The build catches most mistakes for you:

1. **Content** — either edit the seed files in [`src/content/`](src/content/) and run
   `npm run db:seed:reset`, or sign in at `/admin` and edit everything there.
2. **Images** — upload them in the admin's media library; the CV PDF lives in `public/`.
3. **Restyle** — change [`src/design/tokens.ts`](src/design/tokens.ts) and the three font
   lines in `src/app/globals.css`. Nothing else to hunt down.
4. **Verify** — `npm run verify`. If it passes, ship it.

[`DESIGN.md`](DESIGN.md) is the full design spec. [`AGENTS.md`](AGENTS.md) briefs AI coding
agents on the house rules.

## License

Code is [MIT](LICENSE) (template © Sagar Shah). The content is personal — the copy, photo,
CV and work history describe Eh Sonthorng; please replace them with your own.
