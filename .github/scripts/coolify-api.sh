#!/usr/bin/env bash
# Coolify API helper for preview databases.
#
# Modes:
#   COOLIFY_ACCESS_MODE=ssh  (default) — SSH to the Coolify host and call the
#     in-container API. Required today because coolify.a8t.dev is behind
#     Pangolin and Coolify's IP allowlist blocks GitHub-hosted runners.
#   COOLIFY_ACCESS_MODE=http — call COOLIFY_BASE_URL directly with Bearer token.
#
# Required env (ssh mode):
#   COOLIFY_API_TOKEN, COOLIFY_SSH_HOST, COOLIFY_SSH_USER, COOLIFY_SSH_KEY
# Optional (ssh mode):
#   COOLIFY_API_ALLOWLIST_IP — sent as X-Forwarded-For so Coolify's allowed_ips
#     check passes when calling from inside the container.
#
# Required env (http mode):
#   COOLIFY_API_TOKEN, COOLIFY_BASE_URL
set -euo pipefail

MODE="${COOLIFY_ACCESS_MODE:-ssh}"
BASE_URL="${COOLIFY_BASE_URL:-https://coolify.a8t.dev}"
API_PREFIX="${BASE_URL%/}/api/v1"

coolify_http() {
  local method="$1" path="$2" body="${3:-}"
  local url="${API_PREFIX}${path}"
  local args=(-sS -X "$method" -H "Authorization: Bearer ${COOLIFY_API_TOKEN}" -H "Accept: application/json")
  if [[ -n "$body" ]]; then
    args+=(-H "Content-Type: application/json" -d "$body")
  fi
  curl "${args[@]}" "$url"
}

_write_ssh_key() {
  if [[ -n "${COOLIFY_SSH_KEY_FILE:-}" ]]; then
    printf '%s' "$COOLIFY_SSH_KEY_FILE"
    return
  fi
  local f
  f="$(mktemp)"
  printf '%s\n' "${COOLIFY_SSH_KEY}" >"$f"
  chmod 600 "$f"
  printf '%s' "$f"
}

coolify_ssh() {
  local method="$1" path="$2" body="${3:-}"
  local key_file ephemeral=0
  if [[ -n "${COOLIFY_SSH_KEY_FILE:-}" ]]; then
    key_file="$COOLIFY_SSH_KEY_FILE"
  else
    key_file="$(_write_ssh_key)"
    ephemeral=1
  fi

  local ssh_base=(ssh -i "$key_file"
    -o IdentitiesOnly=yes
    -o StrictHostKeyChecking=accept-new
    -o BatchMode=yes
    "${COOLIFY_SSH_USER}@${COOLIFY_SSH_HOST}")

  local out
  if [[ -n "$body" ]]; then
    # Body on stdin → remote temp file → curl -d @file (smoke-tested pattern).
    out="$(
      printf '%s' "$body" | "${ssh_base[@]}" \
        "TOKEN=$(printf %q "$COOLIFY_API_TOKEN") XFF=$(printf %q "${COOLIFY_API_ALLOWLIST_IP:-}") METHOD=$(printf %q "$method") PATH_API=$(printf %q "$path") docker exec -i -e TOKEN -e XFF -e METHOD -e PATH_API coolify sh -c '
cat > /tmp/coolify-api-body.json
if [ -n \"\$XFF\" ]; then
  curl -sS -X \"\$METHOD\" \
    -H \"Authorization: Bearer \$TOKEN\" \
    -H \"Accept: application/json\" \
    -H \"X-Forwarded-For: \$XFF\" \
    -H \"Content-Type: application/json\" \
    -d @/tmp/coolify-api-body.json \
    \"http://127.0.0.1:8080/api/v1\$PATH_API\"
else
  curl -sS -X \"\$METHOD\" \
    -H \"Authorization: Bearer \$TOKEN\" \
    -H \"Accept: application/json\" \
    -H \"Content-Type: application/json\" \
    -d @/tmp/coolify-api-body.json \
    \"http://127.0.0.1:8080/api/v1\$PATH_API\"
fi
rm -f /tmp/coolify-api-body.json
'"
    )"
  else
    out="$(
      "${ssh_base[@]}" \
        "TOKEN=$(printf %q "$COOLIFY_API_TOKEN") XFF=$(printf %q "${COOLIFY_API_ALLOWLIST_IP:-}") METHOD=$(printf %q "$method") PATH_API=$(printf %q "$path") docker exec -e TOKEN -e XFF -e METHOD -e PATH_API coolify sh -c '
if [ -n \"\$XFF\" ]; then
  curl -sS -X \"\$METHOD\" \
    -H \"Authorization: Bearer \$TOKEN\" \
    -H \"Accept: application/json\" \
    -H \"X-Forwarded-For: \$XFF\" \
    \"http://127.0.0.1:8080/api/v1\$PATH_API\"
else
  curl -sS -X \"\$METHOD\" \
    -H \"Authorization: Bearer \$TOKEN\" \
    -H \"Accept: application/json\" \
    \"http://127.0.0.1:8080/api/v1\$PATH_API\"
fi
'"
    )"
  fi

  if [[ "$ephemeral" -eq 1 ]]; then
    rm -f "$key_file"
  fi
  printf '%s' "$out"
}

coolify_api() {
  local method="$1" path="$2" body="${3:-}"
  case "$MODE" in
    http) coolify_http "$method" "$path" "$body" ;;
    ssh)  coolify_ssh "$method" "$path" "$body" ;;
    *)
      echo "Unknown COOLIFY_ACCESS_MODE=$MODE (use ssh or http)" >&2
      exit 1
      ;;
  esac
}

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  coolify_api "$@"
  echo
fi
