#!/usr/bin/env bash
# Run once on the server with sudo: serve bigyandahal.com from the Node app,
# and point the CI deploy key at the app folder.
set -euo pipefail

site=$(readlink -f /etc/nginx/sites-enabled/bigyandahal.com)
keys=/home/user/.ssh/authorized_keys
backup=/root/bigyandahal.com.nginx.$(date +%Y%m%d-%H%M%S).bak

curl -fsS -o /dev/null http://127.0.0.1:3001/ || { echo 'The app is not answering on port 3001, nothing changed' >&2; exit 1; }
grep -qF 'try_files $uri $uri/ =404;' "$site" || { echo "Unexpected config in $site, nothing changed" >&2; exit 1; }

cp "$site" "$backup"
sed -i 's|try_files $uri $uri/ =404;|proxy_pass http://127.0.0.1:3001;\
        proxy_set_header Host $host;\
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\
        proxy_set_header X-Forwarded-Proto $scheme;|' "$site"
if ! nginx -t; then
    cp "$backup" "$site"
    echo 'nginx rejected the change, restored the old config' >&2
    exit 1
fi
systemctl reload nginx

sed -i '/portfolio-deploy$/s|rrsync -wo /var/www/html/bigyandahal.com|rrsync -wo /home/user/apps/portfolio|' "$keys"

echo "Done. Old nginx config: $backup"
