#!/usr/bin/env bash
# Checks a running copy of the site while it is closed to the public: scripts/smoke-test.sh https://civic-tec-br.vercel.app
set -euo pipefail

site=${1:?Usage: $0 https://address}
site=${site%/}

fail() { echo "FAILED: $*" >&2; exit 1; }
status() { curl -sS --max-time 60 -o /dev/null -w '%{http_code}' "$site$1"; }

# The first answer may wait for a sleeping database.
curl -sS --fail --max-time 60 --retry 5 --retry-delay 5 --retry-all-errors "$site/saude" | grep -qx ok || fail "the site or its database is down"
[ "$(status /entrar)" = 200 ] || fail "the login page does not open"
curl -sS --max-time 60 "$site/entrar" | grep -q 'O mapa ainda não abriu' || fail "the login page does not say that the site is closed"
[ "$(status /)" = 302 ] || fail "the home page is not closed to the public"
[ "$(status /revisao)" = 302 ] || fail "the review area is not protected"
[ "$(status /ferramentas.json)" = 401 ] || fail "the data is not closed to the public"
# Vercel lists where the visit arrived and then where the site ran.
region=$(curl -sS --max-time 60 -D - -o /dev/null "$site/saude" | tr -d '\r' | sed -n 's/^x-vercel-id: *[^:]*::\([a-z0-9]*\)::.*/\1/Ip')
[ -z "$region" ] || [ "$region" = gru1 ] || fail "the site runs in $region, not in São Paulo"
echo "OK: $site is up, reaches its database and is closed to the public."
