#!/usr/bin/env bash
# Run once on the server with sudo: let this site accept uploads of up to 6 MB.
set -euo pipefail

site=$(readlink -f /etc/nginx/sites-enabled/bigyandahal.com)
backup=/root/bigyandahal.com.nginx.$(date +%Y%m%d-%H%M%S).bak
line='^[[:space:]]*server_name bigyandahal\.com;$'

if grep -q client_max_body_size "$site"; then
    echo "$site already sets client_max_body_size, nothing changed"
    exit 0
fi
[ "$(grep -c "$line" "$site")" = 1 ] || { echo "Unexpected config in $site, nothing changed" >&2; exit 1; }

cp "$site" "$backup"
sed -i "/$line/a\\    client_max_body_size 6m;" "$site"
if ! nginx -t; then
    cp "$backup" "$site"
    echo 'nginx rejected the change, restored the old config' >&2
    exit 1
fi
systemctl reload nginx
echo "Done. Old nginx config: $backup"
