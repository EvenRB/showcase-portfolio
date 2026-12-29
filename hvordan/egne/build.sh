#!/usr/bin/env bash
# Bygger våre egne modeller. Bruk: build.sh MAPPE [modell ...]
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund --include=dev
ut="$1"; shift
[ $# -gt 0 ] || set -- tank-pls stromskap elektromotor destillasjon pid fotosyntese plater
for m in "$@"; do
  mkdir -p "$ut/$m"
  npx esbuild "$m/main.js" --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile="$ut/$m/main.js" --log-level=warning
  node side.mjs "$m/side.html" "$ut/$m/index.html"
  cp LICENSE-illustrate.txt felles.css node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2 "$ut/$m/"
done
