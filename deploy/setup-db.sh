#!/usr/bin/env bash
# One-time database setup on the server, run from your own machine.
# Asks for your sudo password there.
# Usage: deploy/setup-db.sh [ssh host]   (default: nanode)
set -euo pipefail

ssh -t "${1:-nanode}" '
set -eu
env=~/apps/portfolio/.env
if [ -e "$env" ]; then echo "$env already exists, nothing changed" >&2; exit 1; fi
pw=$(openssl rand -hex 24)
printf "CREATE ROLE portfolio LOGIN PASSWORD \047%s\047;\nCREATE DATABASE portfolio OWNER portfolio;\n" "$pw" |
    sudo -u postgres psql -q -v ON_ERROR_STOP=1
(umask 077; echo "DATABASE_URL=postgres://portfolio:$pw@127.0.0.1:5432/portfolio" > "$env")
echo "Database created"
'
