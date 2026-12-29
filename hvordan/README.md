# Hvordan virker det?

Siden ligger på <https://evenrb.vercel.app/hvordan/>.

- `src/lib/modeller.ts`: listen over modeller, saler, stier og kreditering
- `src/pages/hvordan/`: forsiden og én side per modell
- `build.sh`: henter andres prosjekter i låste versjoner og bygger dem
- `patch.mjs`: endringene våre i dem
- `FAGPLAN.md`: hva vi har, hva som mangler, og kø
- `egne/`: egne modeller i three.js. Test logikken med `cd egne && npm test`
- `vindturbin/`: egen modell, bygget med [illustrate](https://github.com/boraiks/illustrate) (MIT)

## Ny modell
1. Legg modellen inn i `build.sh`, og sjekk lisensen til både kode og 3D-filer.
2. Legg et bilde med gjennomsiktig bakgrunn i `public/hvordan/bilder/`.
3. Legg til en linje i `src/lib/modeller.ts`.

Phyto Hermes og Phyto Morphix har lisensen GPL-3.0. Endringer i dem må ligge åpent her.
