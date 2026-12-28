#!/usr/bin/env bash
# Builds the Norwegian edition from a pinned commit of the original project.
# Usage: build.sh OUTPUT_FOLDER
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$1"
out="$(cd "$1" && pwd)"
commit=757fc9a369c41e44ec3f5bd3452f6d5ffe645f97
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
git clone --quiet https://github.com/anaba5is/anatomy-studio.git "$work/app"
git -C "$work/app" checkout --quiet "$commit"
cd "$work/app"
npm ci --ignore-scripts --no-audit --no-fund --include=dev
node "$here/generate.mjs" "$work/app"
node "$here/apply.mjs" "$work/app"
npm run build
rm -rf "$out"
cp -r dist "$out"
