# Maïssa Saad | Cloud & DevOps Portfolio

Personal portfolio built with **Next.js** (App Router), **Tailwind CSS** and a **Supabase** (PostgreSQL) database.
It runs locally and in production, on two hosts:

| Host | What it is | URL |
|---|---|---|
| Vercel | Full site with a server and API routes | https://portfolio-maissa-saad.vercel.app |
| GitHub Pages | Static copy of the site, built by the CI | https://maissa-saad.github.io/portfolio/ |

## Architecture

```
Browser ──> Next.js site ──> API routes (/api/*) ──> Supabase (PostgreSQL)
                │                                        ▲
                └── pages (server components) ───────────┘
```

- **Pages** read the content (projects, experiences, skills) from the database. If the database is
  unreachable or empty, they fall back to the static files in `src/data/`, so the site never shows an empty page.
- **API routes** (`app/api/`): `GET /api/projects`, `/api/experiences`, `/api/skills`, `/api/health`
  and `POST /api/contact` (validation + honeypot anti-spam, then insert in the database).
- **Database**: 4 tables (`experiences`, `projects`, `skill_groups`, `contact_messages`) defined in
  `supabase/schema.sql`, filled by `supabase/seed.sql`. **Row Level Security** is enabled:
  anyone can read the content, anyone can add a valid contact message, nobody can read the messages.

## Environments

| Environment | Database | Where the variables come from |
|---|---|---|
| Local development | `portfolio-dev` | `.env.development.local` (`npm run dev`) |
| Local production build | `portfolio-prod` | `.env.production.local` (`npm run build` / `npm start`) |
| CI (GitHub Actions) | `portfolio-dev` | GitHub secrets `SUPABASE_URL_DEV`, `SUPABASE_PUBLISHABLE_KEY_DEV` |
| Vercel Preview (every non-main branch) | `portfolio-dev` | Vercel environment variables (Preview) |
| Vercel Production (`main`) | `portfolio-prod` | Vercel environment variables (Production) |
| GitHub Pages (`main`) | `portfolio-prod` | GitHub secrets `SUPABASE_URL_PROD`, `SUPABASE_PUBLISHABLE_KEY_PROD` |

Variables (see `.env.example`): `APP_ENV`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`.
Real values are never committed (`.env*` files are ignored by Git). Only the public *publishable* key is used,
never the secret key; the database rules (RLS) are what protect the data.

## Run it locally

```bash
npm install
# create .env.development.local from .env.example (portfolio-dev values)
npm run dev          # http://localhost:3000
```

Create the database in a new Supabase project: run `supabase/schema.sql`, then `supabase/seed.sql`
in the SQL editor. `seed.sql` is generated from `src/data/` with `node scripts/generate-seed.mjs`.

## Tests

Integration tests call a **running** site over HTTP (GET and POST). The same file is used everywhere,
only the address changes:

```bash
# local (site started with npm run dev)
REQUIRE_DB=true npm run test:integration

# production
BASE_URL=https://portfolio-maissa-saad.vercel.app REQUIRE_DB=true npm run test:integration
```

(On Windows PowerShell: `$env:BASE_URL="..."; $env:REQUIRE_DB="true"; npm run test:integration`.)

`npm run test:smoke` is a lighter test for the static GitHub Pages site (no API there).

## Git workflow

- `main`: production. Every push deploys Vercel and GitHub Pages.
- `develop`: integration branch.
- `feature/*`: one branch per feature (`feature/design`, `feature/database`, `feature/github-pages`),
  merged into `develop`, then into `main`, with pull requests.

## CI/CD

- `.github/workflows/ci.yml` (every push and pull request): install, lint, build, start the site,
  run the integration tests against the dev database, then build and push a Docker image to ghcr.io.
- `.github/workflows/pages.yml` (push on `main`): build the static site (`STATIC_EXPORT=true`),
  deploy to GitHub Pages, run the smoke test on the deployed site.
- Vercel deploys `main` to production and every other branch to a preview URL.

## Static version (GitHub Pages)

GitHub Pages has no server, so `STATIC_EXPORT=true` makes Next.js generate plain HTML.
The API routes are removed from this build, the pages are generated from the database at build time,
and the contact form writes straight to Supabase with the public key (RLS only allows valid inserts).

## Project structure

```
app/            pages and API routes
src/sections/   page sections (hero, timeline, projects, skills, contact)
src/components/ reusable UI parts
src/lib/        database client, content layer, contact validation
src/data/       static fallback content
supabase/       schema.sql and seed.sql
tests/          integration and smoke tests
```
