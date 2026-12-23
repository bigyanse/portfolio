#!/usr/bin/env bash
# Runs on the server, from cron: dumps the database and keeps the last 14 days.
# Usage: backup-db.sh [app folder]
set -euo pipefail

app=${1:-$HOME/apps/portfolio}
dir=$app/backups
url=$(sed -n 's/^DATABASE_URL=//p' "$app/.env")
[ -n "$url" ] || { echo "No DATABASE_URL in $app/.env" >&2; exit 1; }

umask 077
mkdir -p "$dir"
file=$dir/portfolio-$(date +%F).sql.gz
# written under another name first, so that a failed dump never replaces a good one
pg_dump --no-owner "$url" | gzip > "$file.part"
mv "$file.part" "$file"
find "$dir" -name 'portfolio-*.sql.gz' -mtime +13 -delete
