#!/usr/bin/env bash
# Henter modellene til «Hvordan virker det?» fra låste versjoner, tilpasser dem
# og legger dem i mappen som oppgis. Endringene våre står i patch.mjs.
# Bruk: build.sh MAPPE
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$1"
out="$(cd "$1" && pwd)"
base=/hvordan/modeller
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

hent() { # hent NAVN REPO COMMIT
  git clone --quiet "https://github.com/$2.git" "$work/$1"
  git -C "$work/$1" checkout --quiet "$3"
}

# illustrate (MIT, boraiks): én ferdig HTML-fil per modell
hent illustrate boraiks/illustrate b83d3a8e72fe52dee19ccd6471949c4fc4752cd0
mkdir -p "$out/illustrate"
cp "$work"/illustrate/examples/*.html "$work/illustrate/LICENSE" "$out/illustrate/"

# Egen modell, bygget med illustrate
cp "$here/vindturbin/vindturbin.html" "$out/vindturbin.html"

# Egne modeller i three.js (tank med PLS, sikringsskap)
bash "$here/egne/build.sh" "$out"

# 3D Water Cycle (MIT, Grups666)
hent vann Grups666/3D-water-cycle aaf4930e55c1e63e068ddc59ba819b630bf68be8
mkdir -p "$out/vannets-kretslop"
cp -r "$work"/vann/{index.html,assets,src,LICENSE,README.md} "$out/vannets-kretslop/"

# Phyto Morphix (GPL-3.0, Adishura-05)
hent planten Adishura-05/Phyto-Morphix 342ba60da5ca6bc54604e710b3708cde61610ad0
mkdir -p "$out/planten"
cp -r "$work"/planten/{index.html,css,js,LICENSE,README.md} "$out/planten/"

# Phyto Hermes (GPL-3.0, Leonidas-Adi), uten kolibrien
hent blomsten Leonidas-Adi/Phyto-Hermes 826ec7e901b37763c31479fb158b7021159d8e4c
node "$here/patch.mjs" blomsten "$work/blomsten"
mkdir -p "$out/blomsten/assets"
cp -r "$work"/blomsten/{index.html,css,js,vendor,LICENSE,README.md,ENDRINGER.md} "$out/blomsten/"
cp -r "$work/blomsten/assets/fonts" "$out/blomsten/assets/"

# Elementa (MIT, ecyrbe)
hent grunnstoffer ecyrbe/periodic-table 3e82f9c4220dee50e318d4108f9e3eaa2b850c6a
(
  cd "$work/grunnstoffer"
  npm ci --ignore-scripts --no-audit --no-fund --include=dev
  npm i --ignore-scripts --no-audit --no-fund --no-save \
    @fontsource/chakra-petch@5 @fontsource/orbitron@5 @fontsource/share-tech-mono@5
  node "$here/patch.mjs" grunnstoffer .
  npx vite build --base="$base/grunnstoffer/" --outDir "$out/grunnstoffer" --emptyOutDir
  cp LICENSE "$out/grunnstoffer/"
)

# Solar System Explorer (MIT, karimseh). Bildene: se THIRD_PARTY_ASSETS.md
hent solsystemet karimseh/solar-sys 2625bae5fa9a0b2022cf48dea6fcbac772f94daa
(
  cd "$work/solsystemet"
  npm ci --ignore-scripts --no-audit --no-fund --include=dev
  npm i --ignore-scripts --no-audit --no-fund --no-save geist@1.10.0
  node "$here/patch.mjs" solsystemet . "$base/solsystemet"
  NEXT_TELEMETRY_DISABLED=1 npx next build
  mkdir -p "$out/solsystemet"
  cp -r out/. "$out/solsystemet/"
  cp LICENSE THIRD_PARTY_ASSETS.md "$out/solsystemet/"
)
