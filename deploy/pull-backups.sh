#!/usr/bin/env bash
# Run on your own machine: takes a fresh backup on the server and copies the
# server's backups here, so that losing the server does not lose the data.
# Copies are kept for 90 days, and the newest of each kind for good.
# Usage: deploy/pull-backups.sh [ssh host] [folder]
#        (default: nanode, ~/backups/portfolio)
set -euo pipefail

host=${1:-nanode}
dir=${2:-$HOME/backups/portfolio}

# a popup with the result, where there is a desktop to show it on
notify() {
    local status=$?
    command -v notify-send >/dev/null || return 0
    if [ "$status" = 0 ]; then
        notify-send -a portfolio 'Portfolio backup done' "Copied to $dir" || true
    else
        notify-send -a portfolio -u critical 'Portfolio backup failed' \
            'See: journalctl --user -u portfolio-backup' || true
    fi
}
trap notify EXIT

# the dumps hold password hashes and visitors' messages
umask 077
mkdir -p "$dir"

# if this fails, still fetch the backups the server already has
fresh=true
ssh "$host" apps/portfolio/backup-db.sh || fresh=false

# nothing is deleted here just because it is gone from the server
rsync -rtz --chmod=D700,F600 --exclude='*.part' "$host":apps/portfolio/backups/ "$dir/"

for kind in 'portfolio-*.sql.gz' 'uploads-*.tar.gz'; do
    # the date in the name makes the last one the newest
    newest=$(find "$dir" -maxdepth 1 -name "$kind" | sort | tail -n 1)
    [ -n "$newest" ] || continue
    gzip -t "$newest"
    find "$dir" -maxdepth 1 -name "$kind" ! -path "$newest" -mtime +89 -delete
    echo "Newest: $newest ($(du -h "$newest" | cut -f1))"
done

if ! find "$dir" -maxdepth 1 -name "portfolio-$(date +%F).sql.gz" | grep -q .; then
    echo "Warning: no database backup dated today in $dir" >&2
    exit 1
fi
if ! $fresh; then
    echo 'Warning: the server could not take a fresh backup' >&2
    exit 1
fi
