#!/usr/bin/env bash
# Copies the real database to an encrypted file: scripts/backup.sh backup.sql.gz.enc
# Needs Docker, BACKUP_DATABASE_URL (the direct address) and BACKUP_PASSPHRASE. To restore, see docs/technical/operations.md.
set -euo pipefail

file=${1:?Usage: $0 file}
: "${BACKUP_DATABASE_URL:?}" "${BACKUP_PASSPHRASE:?}"

# pg_dump must not be older than the database, which is Postgres 18.
docker run --rm --network host --env BACKUP_DATABASE_URL postgres:18 \
  sh -c 'pg_dump --no-owner --no-privileges "$BACKUP_DATABASE_URL"' \
  | gzip \
  | openssl enc -aes-256-cbc -pbkdf2 -iter 600000 -salt -pass env:BACKUP_PASSPHRASE -out "$file"

# A copy that was cut short, or that the passphrase cannot open, must fail here and not on the day it is needed.
openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -pass env:BACKUP_PASSPHRASE -in "$file" \
  | gunzip | tail -n 20 | grep 'PostgreSQL database dump complete' >/dev/null
echo "OK: $file ($(stat -c %s "$file") bytes)"
