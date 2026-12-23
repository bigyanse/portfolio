#!/usr/bin/env bash
# Upload a finished build. The server restarts the app when the file "deployed" changes.
# Usage: deploy/deploy.sh <rsync destination of the app folder>
set -euo pipefail

dest=${1:?usage: deploy.sh <rsync destination>}
cd "$(dirname "$0")/.."
[ -f build/index.js ] || { echo 'No build found, run "pnpm build" first' >&2; exit 1; }

rsync -rlz --chmod=D755,F644 --delete-after --delay-updates build drizzle package.json "$dest"

stamp=$(mktemp)
trap 'rm -f "$stamp"' EXIT
date -u +%FT%TZ > "$stamp"
rsync -z --chmod=F644 "$stamp" "${dest%/}/deployed"
