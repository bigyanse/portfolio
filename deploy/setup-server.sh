#!/usr/bin/env bash
# One-time server setup, run from your own machine. Needs no sudo.
# Installs Node 24 and PM2 for the deploy user, uploads a build and starts it.
# Usage: deploy/setup-server.sh [ssh host]   (default: nanode)
set -euo pipefail

host=${1:-nanode}
cd "$(dirname "$0")/.."

pnpm install --frozen-lockfile
pnpm build

ssh "$host" 'bash -s' <<'INSTALL'
set -euo pipefail
mkdir -p ~/apps/portfolio ~/.local

# remove the systemd services from the earlier version of this script
export XDG_RUNTIME_DIR=/run/user/$(id -u)
units=~/.config/systemd/user
if [ -e "$units/portfolio.service" ]; then
    systemctl --user disable --now portfolio.service portfolio-restart.path
    rm "$units"/portfolio.service "$units"/portfolio-restart.path "$units"/portfolio-restart.service
    systemctl --user daemon-reload
fi

if [ ! -x ~/.local/node/bin/node ]; then
    tmp=$(mktemp -d)
    trap 'rm -rf "$tmp"' EXIT
    cd "$tmp"
    base=https://nodejs.org/dist/latest-v24.x
    curl -fsSO "$base/SHASUMS256.txt"
    file=$(grep -o 'node-v24[0-9.]*-linux-x64.tar.xz' SHASUMS256.txt)
    curl -fsSO "$base/$file"
    grep " $file\$" SHASUMS256.txt | sha256sum -c -
    tar -xJf "$file" -C ~/.local
    ln -sfn ~/.local/"${file%.tar.xz}" ~/.local/node
fi

PATH=$HOME/.local/node/bin:$PATH npm install -g pm2@7.1.4
INSTALL

scp -q deploy/ecosystem.config.cjs deploy/backup-db.sh deploy/allow-uploads.sh "$host":apps/portfolio/
deploy/deploy.sh "$host":apps/portfolio/

ssh "$host" 'bash -s' <<'START'
set -euo pipefail
export PATH=$HOME/.local/node/bin:$PATH
# started afresh, so that changed settings apply; a reload can also get stuck
pm2 delete portfolio 2>/dev/null || true
pm2 start ~/apps/portfolio/ecosystem.config.cjs
pm2 save

# start PM2 again after a reboot
line='@reboot PATH=$HOME/.local/node/bin:$PATH pm2 resurrect # portfolio-pm2'
# and back up the database every night
backup='30 2 * * * $HOME/apps/portfolio/backup-db.sh # portfolio-backup'
{ crontab -l 2>/dev/null | grep -vE '# portfolio-(pm2|backup)' || true; echo "$line"; echo "$backup"; } | crontab -

sleep 3
curl -fsS -o /dev/null http://127.0.0.1:3001/
echo 'The app is answering on port 3001. Crontab is now:'
crontab -l
START
