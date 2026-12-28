#!/usr/bin/env bash
# Builds the Norwegian edition from a pinned commit of the original project.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
commit=757fc9a369c41e44ec3f5bd3452f6d5ffe645f97
work="$here/.work"
rm -rf "$work" "$here/dist"
git clone --quiet https://github.com/anaba5is/anatomy-studio.git "$work"
git -C "$work" checkout --quiet "$commit"
cd "$work"
npm ci --ignore-scripts --no-audit --no-fund
node "$here/generate.mjs" "$work"
node "$here/apply.mjs" "$work"
npm run build
mv dist "$here/dist"
