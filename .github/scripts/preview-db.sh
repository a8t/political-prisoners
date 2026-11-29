#!/usr/bin/env bash
# Provision or tear down a per-PR Coolify Postgres and sync Vercel preview env.
#
# Usage:
#   preview-db.sh create
#   preview-db.sh destroy
#
# Required env:
#   PR_NUMBER, GIT_BRANCH
#   Coolify: see coolify-api.sh (+ COOLIFY_* UUIDs below)
#   Vercel: VERCEL_TOKEN, VERCEL_PROJECT_ID, VERCEL_TEAM_ID
#
# Optional env:
#   COOLIFY_DB_HOST          (default 107.174.37.125)
#   COOLIFY_SERVER_UUID      (default Coolify-Racknerd)
#   COOLIFY_PROJECT_UUID     (default political-prisoners)
#   COOLIFY_ENVIRONMENT_UUID (default staging)
#   COOLIFY_DESTINATION_UUID (default coolify network)
#   PUBLIC_PORT_BASE         (default 9100; port = base + PR%800)
#   MIGRATE_COMMAND          (optional; run after create with DATABASE_URL set)
#   PAYLOAD_SECRET, PREVIEW_ADMIN_EMAIL, PREVIEW_ADMIN_PASSWORD — seed Payload admin
#   PREVIEW_ADMIN_NAME       (optional display name)
#   SKIP_PREVIEW_ADMIN_SEED  (set to 1 to skip seed even when secrets are present)
#   GITHUB_TOKEN, GITHUB_REPOSITORY, PR_NUMBER — for PR comments
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=coolify-api.sh
source "${SCRIPT_DIR}/coolify-api.sh"

: "${PR_NUMBER:?PR_NUMBER required}"
: "${GIT_BRANCH:?GIT_BRANCH required}"
: "${VERCEL_TOKEN:?VERCEL_TOKEN required}"
: "${VERCEL_PROJECT_ID:?VERCEL_PROJECT_ID required}"
: "${VERCEL_TEAM_ID:?VERCEL_TEAM_ID required}"

COOLIFY_DB_HOST="${COOLIFY_DB_HOST:-107.174.37.125}"
COOLIFY_SERVER_UUID="${COOLIFY_SERVER_UUID:-x48coc4g8ckcsc08gko0sgoc}"
COOLIFY_PROJECT_UUID="${COOLIFY_PROJECT_UUID:-jnpno1fdoaitse25sapsjggu}"
COOLIFY_ENVIRONMENT_UUID="${COOLIFY_ENVIRONMENT_UUID:-5e8nzbw2xmggfzasoxkwfnlx}"
COOLIFY_DESTINATION_UUID="${COOLIFY_DESTINATION_UUID:-gg8ckco8k0swo8ckkc04coc0}"
PUBLIC_PORT_BASE="${PUBLIC_PORT_BASE:-9100}"

DB_NAME="pp-pr-${PR_NUMBER}-postgres"
DB_USER="pp_pr_${PR_NUMBER}"
DB_DBNAME="pp_pr_${PR_NUMBER}"
PUBLIC_PORT=$((PUBLIC_PORT_BASE + PR_NUMBER % 800))

MARKER="<!-- coolify-preview-db:pr-${PR_NUMBER} -->"

require_jq() {
  command -v jq >/dev/null || { echo "jq is required" >&2; exit 1; }
}

list_databases() {
  coolify_api GET /databases
}

find_db_uuid_by_name() {
  local name="$1"
  list_databases | jq -r --arg n "$name" '
    if type == "array" then
      [.[] | select(.name == $n) | .uuid] | first // empty
    else
      empty
    end
  '
}

wait_healthy() {
  local uuid="$1"
  local i status
  for i in $(seq 1 36); do
    status="$(coolify_api GET "/databases/${uuid}" | jq -r '.status // empty')"
    echo "Coolify DB ${uuid} status: ${status}"
    if [[ "$status" == *healthy* ]]; then
      return 0
    fi
    sleep 5
  done
  echo "Timed out waiting for database ${uuid} to become healthy" >&2
  return 1
}

build_database_url() {
  local user="$1" pass="$2" host="$3" port="$4" db="$5"
  # URL-encode password for connection string safety
  local enc
  enc="$(python3 -c "import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1], safe=''))" "$pass")"
  printf 'postgresql://%s:%s@%s:%s/%s?sslmode=disable' "$user" "$enc" "$host" "$port" "$db"
}

vercel_upsert_branch_env() {
  local key="$1" value="$2" branch="$3"
  local payload
  payload="$(jq -n \
    --arg key "$key" \
    --arg value "$value" \
    --arg branch "$branch" \
    '{key:$key, value:$value, type:"encrypted", target:["preview"], gitBranch:$branch}')"

  curl -sS -X POST \
    "https://api.vercel.com/v10/projects/${VERCEL_PROJECT_ID}/env?upsert=true&teamId=${VERCEL_TEAM_ID}" \
    -H "Authorization: Bearer ${VERCEL_TOKEN}" \
    -H "Content-Type: application/json" \
    -d "$payload" | jq -c '{created: (.created.id // .id // null), key: (.created.key // .key // null), error: .error}'
}

vercel_delete_branch_envs() {
  local branch="$1"
  local envs ids id
  envs="$(curl -sS \
    "https://api.vercel.com/v9/projects/${VERCEL_PROJECT_ID}/env?teamId=${VERCEL_TEAM_ID}" \
    -H "Authorization: Bearer ${VERCEL_TOKEN}")"

  ids="$(echo "$envs" | jq -r --arg branch "$branch" '
    [.envs[]? | select(.gitBranch == $branch) | select(.key == "DATABASE_URL" or .key == "DATABASE_URL_UNPOOLED") | .id] | .[]
  ')"

  if [[ -z "$ids" ]]; then
    echo "No branch-specific DATABASE_URL envs for ${branch}"
    return 0
  fi

  while IFS= read -r id; do
    [[ -z "$id" ]] && continue
    echo "Deleting Vercel env ${id} for branch ${branch}"
    curl -sS -X DELETE \
      "https://api.vercel.com/v9/projects/${VERCEL_PROJECT_ID}/env/${id}?teamId=${VERCEL_TEAM_ID}" \
      -H "Authorization: Bearer ${VERCEL_TOKEN}" >/dev/null
  done <<<"$ids"
}

vercel_redeploy_branch() {
  local branch="$1"
  # Best-effort: trigger a new preview deployment so it picks up env changes.
  # Prefer GitHub deployment integration; force redeploy via deployments API if a recent deployment exists.
  local deps dep_id
  deps="$(curl -sS \
    "https://api.vercel.com/v6/deployments?teamId=${VERCEL_TEAM_ID}&projectId=${VERCEL_PROJECT_ID}&limit=20" \
    -H "Authorization: Bearer ${VERCEL_TOKEN}")"
  dep_id="$(echo "$deps" | jq -r --arg branch "$branch" '
    [.deployments[]? | select(.meta.githubCommitRef == $branch) | .uid] | first // empty
  ')"
  if [[ -z "$dep_id" ]]; then
    echo "No existing Vercel deployment for ${branch}; env will apply on next deploy"
    return 0
  fi
  echo "Requesting redeploy of ${dep_id} for branch ${branch}"
  curl -sS -X POST \
    "https://api.vercel.com/v13/deployments?teamId=${VERCEL_TEAM_ID}&forceNew=1" \
    -H "Authorization: Bearer ${VERCEL_TOKEN}" \
    -H "Content-Type: application/json" \
    -d "$(jq -n --arg id "$dep_id" --arg name "political-prisoners" '{name:$name, deploymentId:$id}')" \
    | jq -c '{id: .id, url: .url, error: .error}' || true
}

comment_pr() {
  local body="$1"
  if [[ -z "${GITHUB_TOKEN:-}" || -z "${GITHUB_REPOSITORY:-}" ]]; then
    echo "Skipping PR comment (GITHUB_TOKEN/GITHUB_REPOSITORY unset)"
    return 0
  fi

  local comments existing
  comments="$(curl -sS \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/${GITHUB_REPOSITORY}/issues/${PR_NUMBER}/comments?per_page=100")"

  existing="$(echo "$comments" | jq -r --arg m "$MARKER" '
    [.[] | select(.body | contains($m)) | .id] | first // empty
  ')"

  local payload
  payload="$(jq -n --arg body "${MARKER}"$'\n'"${body}" '{body:$body}')"

  if [[ -n "$existing" ]]; then
    curl -sS -X PATCH \
      -H "Authorization: Bearer ${GITHUB_TOKEN}" \
      -H "Accept: application/vnd.github+json" \
      -H "Content-Type: application/json" \
      "https://api.github.com/repos/${GITHUB_REPOSITORY}/issues/comments/${existing}" \
      -d "$payload" >/dev/null
    echo "Updated PR comment ${existing}"
  else
    curl -sS -X POST \
      -H "Authorization: Bearer ${GITHUB_TOKEN}" \
      -H "Accept: application/vnd.github+json" \
      -H "Content-Type: application/json" \
      "https://api.github.com/repos/${GITHUB_REPOSITORY}/issues/${PR_NUMBER}/comments" \
      -d "$payload" >/dev/null
    echo "Created PR comment"
  fi
}

create_db() {
  require_jq
  local existing uuid pass payload resp db_url

  existing="$(find_db_uuid_by_name "$DB_NAME" || true)"
  if [[ -n "$existing" ]]; then
    echo "Database ${DB_NAME} already exists (${existing}); refreshing Vercel env requires the password."
    echo "Reusing existing DB is only supported if PREVIEW_DB_PASSWORD is provided."
    if [[ -z "${PREVIEW_DB_PASSWORD:-}" ]]; then
      comment_pr "$(cat <<EOF
### Preview database already provisioned

- Coolify name: \`${DB_NAME}\`
- UUID: \`${existing}\`
- Public port: \`${PUBLIC_PORT}\` (expected)
- Branch: \`${GIT_BRANCH}\`

Password not available on re-run; Vercel env was not rotated. Close/reopen the PR to recreate, or set \`PREVIEW_DB_PASSWORD\` only for recovery.
EOF
)"
      return 0
    fi
    uuid="$existing"
    pass="$PREVIEW_DB_PASSWORD"
  else
    pass="$(openssl rand -base64 32 | tr -d '/+=' | head -c 40)"
    payload="$(jq -n \
      --arg server "$COOLIFY_SERVER_UUID" \
      --arg project "$COOLIFY_PROJECT_UUID" \
      --arg env "$COOLIFY_ENVIRONMENT_UUID" \
      --arg dest "$COOLIFY_DESTINATION_UUID" \
      --arg name "$DB_NAME" \
      --arg user "$DB_USER" \
      --arg password "$pass" \
      --arg db "$DB_DBNAME" \
      --arg desc "PR ${PR_NUMBER} preview Postgres" \
      --argjson port "$PUBLIC_PORT" \
      '{
        server_uuid: $server,
        project_uuid: $project,
        environment_uuid: $env,
        destination_uuid: $dest,
        name: $name,
        description: $desc,
        image: "postgres:17-alpine",
        postgres_user: $user,
        postgres_password: $password,
        postgres_db: $db,
        is_public: true,
        public_port: $port,
        instant_deploy: true
      }')"

    echo "Creating Coolify Postgres ${DB_NAME} on port ${PUBLIC_PORT}"
    resp="$(coolify_api POST /databases/postgresql "$payload")"
    uuid="$(echo "$resp" | jq -r '.uuid // empty')"
    if [[ -z "$uuid" ]]; then
      echo "Create failed: $resp" >&2
      exit 1
    fi
    echo "Created uuid=${uuid}"
    wait_healthy "$uuid"
  fi

  db_url="$(build_database_url "$DB_USER" "$pass" "$COOLIFY_DB_HOST" "$PUBLIC_PORT" "$DB_DBNAME")"

  echo "Setting Vercel preview env for branch ${GIT_BRANCH}"
  vercel_upsert_branch_env DATABASE_URL "$db_url" "$GIT_BRANCH"
  vercel_upsert_branch_env DATABASE_URL_UNPOOLED "$db_url" "$GIT_BRANCH"
  vercel_redeploy_branch "$GIT_BRANCH" || true

  if [[ -n "${MIGRATE_COMMAND:-}" ]]; then
    echo "Running MIGRATE_COMMAND"
    DATABASE_URL="$db_url" DATABASE_URL_UNPOOLED="$db_url" bash -lc "$MIGRATE_COMMAND"
  fi

  local admin_note="Skipped (set \`PAYLOAD_SECRET\`, \`PREVIEW_ADMIN_EMAIL\`, \`PREVIEW_ADMIN_PASSWORD\` Actions secrets to enable)."
  if seed_preview_admin "$db_url"; then
    admin_note="Seeded \`${PREVIEW_ADMIN_EMAIL}\` (password is Actions secret \`PREVIEW_ADMIN_PASSWORD\` / 1P Homelab-Agent \`political-prisoners preview admin\` — not posted here)."
  fi

  # Persist non-secret outputs for the workflow
  if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
    {
      echo "db_uuid=${uuid}"
      echo "db_name=${DB_NAME}"
      echo "public_port=${PUBLIC_PORT}"
      echo "db_host=${COOLIFY_DB_HOST}"
    } >>"$GITHUB_OUTPUT"
  fi

  comment_pr "$(cat <<EOF
### Preview database ready

A fresh Coolify Postgres was provisioned for this PR (Neon-style branch DB).

| | |
| --- | --- |
| Coolify name | \`${DB_NAME}\` |
| UUID | \`${uuid}\` |
| Host / port | \`${COOLIFY_DB_HOST}:${PUBLIC_PORT}\` |
| Database / user | \`${DB_DBNAME}\` / \`${DB_USER}\` |
| Git branch | \`${GIT_BRANCH}\` |
| Payload admin | ${admin_note} |

\`DATABASE_URL\` and \`DATABASE_URL_UNPOOLED\` were set as **encrypted Vercel Preview env vars for this branch only**. DB and admin passwords are not posted here.

Closing or merging this PR deletes the database and cleans those branch env vars.
EOF
)"
}

seed_preview_admin() {
  local db_url="$1"
  if [[ "${SKIP_PREVIEW_ADMIN_SEED:-}" == "1" ]]; then
    echo "SKIP_PREVIEW_ADMIN_SEED=1 — not seeding admin"
    return 1
  fi
  if [[ -z "${PAYLOAD_SECRET:-}" || -z "${PREVIEW_ADMIN_EMAIL:-}" || -z "${PREVIEW_ADMIN_PASSWORD:-}" ]]; then
    echo "Preview admin seed skipped (PAYLOAD_SECRET / PREVIEW_ADMIN_EMAIL / PREVIEW_ADMIN_PASSWORD not all set)"
    return 1
  fi
  if [[ ! -f package.json ]]; then
    echo "No package.json — cannot seed Payload admin yet"
    return 1
  fi

  echo "Installing deps + seeding Payload preview admin"
  # development so db-postgres will push schema onto an empty preview DB
  export DATABASE_URL="$db_url"
  export DATABASE_URL_UNPOOLED="$db_url"
  export PAYLOAD_SECRET
  export PREVIEW_ADMIN_EMAIL
  export PREVIEW_ADMIN_PASSWORD
  export PREVIEW_ADMIN_NAME="${PREVIEW_ADMIN_NAME:-Preview Admin}"
  export NODE_ENV=development

  corepack enable
  corepack prepare pnpm@10 --activate
  pnpm install --frozen-lockfile
  pnpm run seed:preview-admin
}

destroy_db() {
  require_jq
  local uuid
  uuid="$(find_db_uuid_by_name "$DB_NAME" || true)"
  if [[ -z "$uuid" ]]; then
    echo "No Coolify DB named ${DB_NAME}; skipping delete"
  else
    echo "Deleting Coolify DB ${DB_NAME} (${uuid})"
    coolify_api DELETE "/databases/${uuid}?delete_volumes=true&delete_configurations=true&docker_cleanup=false&delete_connected_networks=false"
    echo
  fi

  echo "Cleaning Vercel branch env for ${GIT_BRANCH}"
  vercel_delete_branch_envs "$GIT_BRANCH"

  comment_pr "$(cat <<EOF
### Preview database removed

Torn down Coolify Postgres \`${DB_NAME}\` and deleted branch-specific Vercel \`DATABASE_URL\` / \`DATABASE_URL_UNPOOLED\` for \`${GIT_BRANCH}\`.
EOF
)"
}

cmd="${1:-}"
case "$cmd" in
  create) create_db ;;
  destroy) destroy_db ;;
  *)
    echo "Usage: $0 create|destroy" >&2
    exit 1
    ;;
esac
