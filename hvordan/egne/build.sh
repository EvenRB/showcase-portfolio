#!/usr/bin/env bash
# Bygger våre egne modeller. Bruk: build.sh MAPPE
set -euo pipefail
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit --no-fund --include=dev
for m in tank-pls stromskap; do
  mkdir -p "$1/$m"
  npx esbuild "$m/main.js" --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile="$1/$m/main.js" --log-level=warning
  cp "$m/index.html" felles.css node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2 "$1/$m/"
done
