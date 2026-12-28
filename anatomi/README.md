# Anatomy Studio, norsk utgave

En uoffisiell norsk utgave av **[Anatomy Studio](https://github.com/anaba5is/anatomy-studio)**, et gratis 3D-atlas over kroppen.

## Hvem har laget det?

Anatomy Studio er laget av **[anaba5is](https://github.com/anaba5is)** og [bidragsyterne](https://github.com/anaba5is/anatomy-studio/graphs/contributors). Originalen ligger på [anatomystudio.org](https://anatomystudio.org/). Prosjektet bygger på [Human Atlas](https://github.com/slorksmo/Human-Atlas) av slorksmo.

Even R Brekne har bare lagt til norsk språk. 3D-modellene, CT-bildene og fotografiene er ikke endret.

- Koden: MIT-lisens, © 2026 ashemag. Se `LICENSE`.
- Modeller og bilder: egne lisenser, i hovedsak CC BY 4.0 og CC BY-SA 4.0. Alle er listet i [ATTRIBUTION.md](https://github.com/anaba5is/anatomy-studio/blob/main/public/ATTRIBUTION.md), som også ligger på nettstedet.

## Hva er oversatt?

Menyer, knapper, hjelp, quiz, anatomiske navn, beskrivelser og hele grunnkurset (Undergraduate). Selve leksjonene i kurset Medisin (Preclinical) og de detaljerte fagmerknadene er på engelsk. Kildetitler beholdes på originalspråket. Oversettelsen er ikke kontrollert av fagfolk.

## Slik virker det

`build.sh` henter en fast versjon av originalen, legger til norsk og bygger nettstedet. `npm run build` i roten legger det i `dist/anatomi/`.

| Fil | Innhold |
| --- | --- |
| `messages.txt` | Tekster i grensesnittet, `engelsk|norsk` |
| `terms.txt` | Anatomiske navn, `engelsk|norsk|alternativt søkeord` |
| `names.txt` | Flere anatomiske navn, samme format |
| `latin.mjs` | Regler som setter sammen latinske og norske navn |
| `descriptions.txt` | Beskrivelser av strukturer |
| `course.txt` | Grunnkurset setning for setning, og titler i medisinkurset |
| `summaries.txt` | Korte forklaringer |
| `systems.txt` | Beskrivelser av kroppens systemer |
| `generate.mjs` | Lager språkfilene |
| `apply.mjs` | Legger norsk og kreditering inn i originalen |

For å hente en nyere original, bytt `commit` i `build.sh` og kjør skriptet.
