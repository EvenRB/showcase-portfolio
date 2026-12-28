// Endringene våre i andres prosjekter. Stopper bygget hvis teksten som skal byttes ikke finnes.
// Bruk: patch.mjs PROSJEKT MAPPE [BASE]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [project, dir, base = ''] = process.argv.slice(2);

function edit(file, changes) {
  const path = join(dir, file);
  let text = readFileSync(path, 'utf8');
  for (const [from, to] of changes) {
    const next = typeof from === 'string' ? text.split(from).join(to) : text.replace(from, to);
    if (next === text) throw new Error(`${project}/${file}: fant ikke ${String(from).slice(0, 80)}`);
    text = next;
  }
  writeFileSync(path, text);
}

const patches = {
  // Kolibrimodellen har uklar lisens. Modellen, knappen og krediteringen tas ut.
  blomsten() {
    edit('js/main.js', [
      [/^const BIRD_B64='[^']*';?/m, '/* Changed 2026-12-28 by Even R Brekne: hummingbird model removed, its licence is unclear. */'],
      [/^\{ const g=await new Promise\(\(res,rej\)=>gltfL\.parse\(b64buf\(BIRD_B64\),'',res,rej\)\);\r?\n  birdModel=g\.scene;/m, '{ birdModel=new THREE.Group();'],
      ["await loadStep('Calling the hummingbird',0.86);", ''],
      [", ib('m_bird','bird','Bird pollination',()=>runMode('bird'))", ''],
      [/^ +bird:`"<a href=[^`]*`,?$/m, " bird:'',"],
    ]);
    edit('index.html', [
      [/<div class="ci"><div class="cr">Hummingbird<\/div>.*?<\/div><\/div>(?=<div class="ci"><div class="cr">Pollen-tube tip)/s, ''],
    ]);
    writeFileSync(join(dir, 'ENDRINGER.md'), `# Changes from the original

Original: https://github.com/Leonidas-Adi/Phyto-Hermes (commit 826ec7e), GPL-3.0.
Changed by Even R Brekne on 2026-12-28. This version is also under GPL-3.0.

- The hummingbird model, its button and its credit are removed, because the licence of the model is unclear.

Source of the changes: https://github.com/EvenRB/showcase-portfolio/tree/main/hvordan
`);
  },

  // Ingen kall til andre nettsteder: skriftene ligger hos oss, flagg og bilder er tatt ut.
  grunnstoffer() {
    edit('index.html', [
      [/ *<link rel="preconnect"[\s\S]*?rel="stylesheet"\s*\/>\n/, ''],
    ]);
    const weights = { 'chakra-petch': [400, 500, 600, 700], orbitron: [500, 600, 700, 800], 'share-tech-mono': [400] };
    const imports = Object.entries(weights)
      .flatMap(([font, list]) => list.map((w) => `import '@fontsource/${font}/${w}.css'`)).join('\n');
    const main = join(dir, 'src/main.tsx');
    writeFileSync(main, `${imports}\n${readFileSync(main, 'utf8')}`);
    edit('src/App.tsx', [[/<img className="flag-img"[^>]*\/>/g, '']]);
    const data = join(dir, 'src/data/elements.json');
    const elements = JSON.parse(readFileSync(data, 'utf8'));
    writeFileSync(data, JSON.stringify(elements.map((e) => ({ ...e, image: null }))));
  },

  // Undermappe i stedet for rot, og skriftene fra npm i stedet for Google.
  solsystemet() {
    writeFileSync(join(dir, 'next.config.ts'), `import type { NextConfig } from "next"
const nextConfig: NextConfig = { output: "export", basePath: "${base}", trailingSlash: true, images: { unoptimized: true } }
export default nextConfig
`);
    edit('src/app/layout.tsx', [
      ['import { Geist, Geist_Mono } from "next/font/google"', 'import { GeistSans as geistSans } from "geist/font/sans"\nimport { GeistMono as geistMono } from "geist/font/mono"'],
      [/const geistSans = Geist\(\{[\s\S]*?\}\)\s*const geistMono = Geist_Mono\(\{[\s\S]*?\}\)\n/, ''],
    ]);
    edit('src/lib/solar-system/bodies.ts', [['"/textures/', `"${base}/textures/`]]);
  },
};

patches[project]();
