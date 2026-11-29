# Per-PR preview databases (Coolify + Vercel)

This repo mirrors Neon’s “branch database” workflow using **Coolify Postgres on vps-coolify** and **Vercel branch-scoped Preview env vars**.

Workflow: [`.github/workflows/preview-database.yml`](../.github/workflows/preview-database.yml)

| Event | What happens |
| --- | --- |
| PR opened / reopened / synchronize | Create `pp-pr-{N}-postgres` on Coolify (public port `9100 + N%800`), set encrypted Vercel Preview `DATABASE_URL` + `DATABASE_URL_UNPOOLED` for the PR branch, comment on the PR (no passwords) |
| PR closed / merged | Delete the Coolify DB (volumes included) and remove those branch env vars |

Shared staging (`:9002`) and prod (`:9003`) are untouched. Default Preview still points at staging until a branch-specific override exists.

## Expected CI until secrets are set

- **`provision` / `teardown`** will fail with an explicit “missing GitHub Actions secrets” error until the table below is filled in. That is intentional — do not force a green run without credentials.
- **Vercel Preview** on Action-only branches (no `package.json`) is skipped via `vercel.json` `ignoreCommand` (exit `0` = skip, exit `1` = build — inverted from shell `test -f` intuition). Once the Payload/Next app lands on the branch (or on `main`), Vercel builds normally.

Cloud agents and the Homelab PAT cannot write Actions secrets on this repo (GitHub returns **403** on `…/actions/secrets` / public-key). Andy (or anyone with admin) must set them in the UI or with a token that has `actions` secrets write / repo admin.

## How Andy enables secrets

Repo → **Settings → Secrets and variables → Actions**.

### Required secrets

Copy values from 1Password **Homelab-Agent** (do not paste into chat).

| GitHub secret | Source | Notes |
| --- | --- | --- |
| `COOLIFY_API_TOKEN` | `Coolify Agent API Token` → `credential` / `API_TOKEN` | PAT with `read,write,delete,deploy` on vps-coolify |
| `COOLIFY_SSH_HOST` | `107.174.37.125` | vps-coolify |
| `COOLIFY_SSH_USER` | `cursor` | Agent SSH user (docker group) |
| `COOLIFY_SSH_KEY` | Cursor / 1P `HOMELAB_SSH_PRIVATE_KEY` (`cursor-homelab-agent`) | Private key PEM; used only to reach the VPS and call Coolify’s in-container API |
| `COOLIFY_API_ALLOWLIST_IP` | `184.144.68.173` | Homelab WAN currently on Coolify `allowed_ips`. Sent as `X-Forwarded-For` for in-container API calls |
| `VERCEL_TOKEN` | Homelab-Agent `Vercel` → `credential` | Token that can manage project env vars |
| `VERCEL_PROJECT_ID` | `prj_gJ4XyLw1h3wsw1p3tmCZoGqmIHAo` | Vercel project `political-prisoners` |
| `VERCEL_TEAM_ID` | `team_U1Zz06u5LRbACKV3tIMKbwGl` | Team `a8ts-projects` |

`GITHUB_TOKEN` is provided automatically (needs `pull-requests: write`, already set on the workflow).

### Optional repository variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `COOLIFY_ACCESS_MODE` | `ssh` | `ssh` (recommended) or `http` if the public Coolify API is reachable from GitHub runners |
| `COOLIFY_BASE_URL` | `https://coolify.a8t.dev` | Used only in `http` mode |
| `COOLIFY_DB_HOST` | `107.174.37.125` | Host embedded in `DATABASE_URL` |
| `COOLIFY_SERVER_UUID` | `x48coc4g8ckcsc08gko0sgoc` | Coolify-Racknerd |
| `COOLIFY_PROJECT_UUID` | `jnpno1fdoaitse25sapsjggu` | project `political-prisoners` |
| `COOLIFY_ENVIRONMENT_UUID` | `5e8nzbw2xmggfzasoxkwfnlx` | staging env (preview DBs land here) |
| `COOLIFY_DESTINATION_UUID` | `gg8ckco8k0swo8ckkc04coc0` | `coolify` docker network |
| `MIGRATE_COMMAND` | _(empty)_ | Optional shell command run after create with `DATABASE_URL` set (e.g. `npx payload migrate`) |

## Why SSH mode (not public HTTPS)

From agents and GitHub-hosted runners:

- `https://coolify.a8t.dev/api/v1/*` is not a reliable API path today (Pangolin edge + Coolify IP allowlist).
- On the VPS, `docker exec coolify curl http://127.0.0.1:8080/api/v1/...` works when `X-Forwarded-For` is an allowlisted IP.

So the Action SSHs to vps-coolify as `cursor` and runs the API inside the `coolify` container. If you later open the Coolify API to GitHub runners (empty/wider allowlist + edge pass-through for `/api`), set variable `COOLIFY_ACCESS_MODE=http` and you can drop the SSH secrets.

## Optional schema migrate hook

Once the Payload/Next app exists, set repository variable:

```text
MIGRATE_COMMAND=npm ci && npx payload migrate
```

(or whatever the repo’s migrate script is). It runs only on provision, with `DATABASE_URL` exported.

## Safety notes

- PR comments list host/port/UUID/name only — never the password.
- Credentials go only to Vercel as **encrypted** Preview env vars scoped to the PR’s git branch.
- Teardown deletes volumes (`delete_volumes=true`).
- Do not point production or shared staging env at a `pp-pr-*` database.
- Keep Payload CMS draft work on its own branch; this workflow is additive and does not touch app code.

## Manual smoke check

After secrets are set, open a throwaway PR. Confirm:

1. Coolify UI → project **political-prisoners** → staging → `pp-pr-{N}-postgres` healthy.
2. Vercel → Project → Settings → Environment Variables → branch-specific `DATABASE_URL`.
3. PR comment posted without secrets.
4. Close the PR → DB gone, branch env vars gone.
