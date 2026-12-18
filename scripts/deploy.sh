#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

: "${SFTP_HOST:?Missing SFTP_HOST}"
: "${SFTP_USERNAME:?Missing SFTP_USERNAME}"
: "${SFTP_PASSWORD:?Missing SFTP_PASSWORD}"
: "${SFTP_KNOWN_HOSTS:?Missing SFTP_KNOWN_HOSTS}"

for file in build/{index.html,.htaccess,pages.json,asset-manifest.json,favicon.ico,robots.txt,sitemap.xml} \
            public/index.php src/server/{countClicks.php,missionDay.php,pokemon.json}; do
  if [[ ! -s "$file" ]]; then
    echo "Missing or empty deployment file: $file" >&2
    exit 1
  fi
done

tmp=$(mktemp -d)
trap 'rm -f "$tmp/askpass" "$tmp/known_hosts"; rmdir "$tmp"' EXIT
printf '%s\n' "$SFTP_KNOWN_HOSTS" > "$tmp/known_hosts"

# OpenSSH reads the password through this helper, never from the command line.
export SSH_ASKPASS="$tmp/askpass" SSH_ASKPASS_REQUIRE=force
cat > "$SSH_ASKPASS" <<'ASKPASS'
#!/bin/sh
printf '%s\n' "$SFTP_PASSWORD"
ASKPASS
chmod 700 "$SSH_ASKPASS"

# BatchMode=no must precede -b so password prompts work and failed uploads abort.
# Only publish the listed files. Keep server dependencies, secrets and live data.
sftp -P "${SFTP_PORT:-22}" \
  -oBatchMode=no -oNumberOfPasswordPrompts=1 \
  -oPreferredAuthentications=password,keyboard-interactive \
  -oStrictHostKeyChecking=yes -oUserKnownHostsFile="$tmp/known_hosts" \
  -oConnectTimeout=20 -b - "$SFTP_USERNAME@$SFTP_HOST" <<'SFTP'
cd www/
ls server/vendor/autoload.php
-mkdir static
cd static
put -R build/static/js
put -R build/static/css
cd ..
put build/favicon.ico
put build/robots.txt
put build/sitemap.xml
put src/server/pokemon.json server/pokemon.json
put src/server/countClicks.php server/countClicks.php
put src/server/missionDay.php server/missionDay.php
put build/asset-manifest.json
put build/pages.json
put build/index.html
put public/index.php index.php
put build/.htaccess
SFTP
