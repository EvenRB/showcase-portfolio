// Lager index.html for en modell fra side.html (tittel på første linje), så hodet er likt overalt.
import { readFileSync, writeFileSync } from 'node:fs';
const [inn, ut] = process.argv.slice(2);
const [tittel, ...rest] = readFileSync(inn, 'utf8').split('\n');
writeFileSync(ut, `<!doctype html>
<html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${tittel}</title><link rel="stylesheet" href="felles.css"></head><body>
${rest.join('\n')}
<script type="module" src="main.js"></script></body></html>
`);
