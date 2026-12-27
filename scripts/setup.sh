#!/usr/bin/env bash
# Run by the dev container (postCreateCommand). Safe to run repeatedly. Do not assume /home/node or the firewall here.
set -euo pipefail

cd "$(dirname "$0")/.."

npm ci --no-audit --no-fund
