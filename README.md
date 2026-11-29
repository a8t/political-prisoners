# political-prisoners

Payload CMS 3 + Next.js remake of [free-all-political-prisoners](https://github.com/a8t/free-all-political-prisoners) (ICHRP Canada / “Set Them Free”).

English only. Schema is code-first (changed via deploys). Organizers edit prisoners, pages, and resources in Payload admin — not Git.

Vercel project: [a8ts-projects/political-prisoners](https://vercel.com/a8ts-projects/political-prisoners)

## Stack

- **Next.js** App Router + **Payload 3** (admin at `/admin`)
- **Postgres** via `@payloadcms/db-postgres`
- Hosting target: **Vercel** project `political-prisoners` (team `a8ts-projects`)
- DB: Coolify on **vps-coolify** — staging `:9002`, production `:9003`

## Quick start (local)

Requirements: Node `^22.23.5` (or `^24.22.3` / `>=26.13.1`) and pnpm `^9 || ^10 || ^11`.

```bash
corepack enable
corepack prepare pnpm@10 --activate
cp .env.example .env
# Edit .env — see Environment variables below
pnpm install
pnpm dev
```

Open:

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin) (create the first editor user on first visit)

### Local database options

1. **Docker Postgres** (recommended for offline work)

   ```bash
   docker compose up -d
   ```

   Then use the `DATABASE_URL` from `.env.example`.

2. **Staging Coolify Postgres** (`107.174.37.125:9002`)

   Pull credentials from 1Password item **`political-prisoners staging Coolify Postgres`** (vault **Homelab-Agent**).  
   Connection string shape:

   `postgresql://USER:PASSWORD@107.174.37.125:9002/DB?sslmode=disable`

   Do **not** point local `.env` at production (`:9003`).

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | yes | Postgres URL. Already set on Vercel (prod → `:9003`, preview/dev → staging `:9002`). PR previews can get a branch-scoped URL — see Preview databases. |
| `DATABASE_URL_UNPOOLED` | optional | Already on Vercel for tooling; Payload uses `DATABASE_URL`. |
| `PAYLOAD_SECRET` | yes | Long random secret (`openssl rand -hex 32`). Stored in 1Password and set on Vercel (all envs). |
| `NEXT_PUBLIC_SERVER_URL` | recommended for deploy | e.g. `https://your-deployment.vercel.app` |
| `NEXT_PUBLIC_POSTHOG_KEY` | optional (analytics) | PostHog project API key (`phc_…`). **Different key per env** (local / Preview / Production). Leave unset locally to disable. |
| `NEXT_PUBLIC_POSTHOG_HOST` | optional (analytics) | Usually `https://us.i.posthog.com` (US cloud). Set alongside the key. |

### PostHog

Public routes capture pageviews via `posthog-js` (mounted only from the `(frontend)` layout — Payload `/admin` is not tracked).

Use **separate PostHog projects** (or at least distinct project keys) for local, Preview, and Production. Wire them with the same env var names; on Vercel, scope each value to **Development**, **Preview**, or **Production** only so preview traffic never lands in prod analytics.

Suggested 1Password items (Homelab-Agent), once keys exist:

- `political-prisoners PostHog production`
- `political-prisoners PostHog preview`
- `political-prisoners PostHog local` (optional)

### Vercel

Project already exists — do **not** recreate:

- Dashboard: https://vercel.com/a8ts-projects/political-prisoners  
- GitHub: `a8t/political-prisoners`

`DATABASE_URL` / `DATABASE_URL_UNPOOLED` and **`PAYLOAD_SECRET`** are configured. Optionally set `NEXT_PUBLIC_SERVER_URL` when the public domain is known. After creating env-specific PostHog projects, set `NEXT_PUBLIC_POSTHOG_KEY` + `NEXT_PUBLIC_POSTHOG_HOST` on each matching Vercel environment.

## Preview databases

Pull requests get an ephemeral Coolify Postgres (Neon-style branch DB) and a branch-scoped Vercel `DATABASE_URL`. See [docs/preview-databases.md](docs/preview-databases.md) for the workflow and the GitHub Actions secrets Andy needs to enable.

## CMS model (lean)

**Collections:** `users` (editors), `media`, `sectors`, `prisoners`, `pages`, `resources`, `adopt-submissions`  

**Globals:** `site-settings`, `navigation`, `homepage`, `learn-page`, `act-page`  

Kitchen-sink Sanity plugs (pricing, LaTeX, Instagram, experiments, etc.) are **not** migrated.

## Public routes (draft skeleton)

| Path | Purpose |
| --- | --- |
| `/` | Homepage (hero + Learn/Act teasers from globals) |
| `/learn` | Featured / priority / all prisoners |
| `/act` | Action cards |
| `/adopt`, `/adopt/form`, `/adopt/thanks` | Adopt flow + submission → CMS |
| `/write`, `/join`, `/resources`, `/privacy` | Campaign pages (draft copy) |
| `/pages/[slug]` | Extra CMS landing pages |
| `/admin` | Payload admin |

Public UI uses Tailwind CSS with Tailwind UI–style patterns from the legacy Gatsby site (red CTAs, Inter, dark hero). Still draft content/copy — not a full asset migration.

## Useful scripts

```bash
pnpm dev                 # local Next + Payload
pnpm build               # production build
pnpm payload             # Payload CLI
pnpm generate:types      # refresh src/payload-types.ts after schema changes
pnpm generate:importmap  # refresh admin import map when needed
```

## Out of scope (this scaffold)

- Airtable → Payload import
- Pixel-perfect design / brand assets migration
- Blob storage adapter (local disk uploads for now)
- Production cutover / retiring Netlify + Sanity + Airtable
- Blog, calendar, i18n

## Schema changes

Edit TypeScript under `src/collections` and `src/globals`, deploy, then run `pnpm generate:types`. Non-technical editors should not change the schema in admin.
