# Fagplan for «Hvordan virker det?»

Dette er den ene listen vi styrer etter. Forslagsagenten leser den hver måned.
Modellene vi har, står i `src/lib/modeller.ts`.

**Hvem:** elever på 8.–10. trinn og i videregående. De utforsker oftest selv.
**Mål:** heller få modeller som blir brukt, enn mange som ingen finner.

> Prioriteringen under er et forslag fra Claude 29.12.2026. Even har ikke bekreftet fagene ennå.
> Kompetansemål fra LK20 legges bare inn når de er hentet fra udir.no og kontrollert av en faglærer.

| Pri. | Område | Har | Mangler |
|---|---|---|---|
| 1 | Elektro og automasjon | PLS-tank, sikringsskap | elektromotor, transformator, kontaktor, PID-regulering |
| 1 | Kjemi og prosess | PLS-tank, vannpumpe, grunnstoffer | destillasjon, varmeveksler, syre og base, kjemiske bindinger |
| 2 | Fysikk | vindturbin | krefter, bølger, strømkrets |
| 2 | Biologi | kroppen, organer, celler, planter | fotosyntese, celledeling, fordøyelse |
| 3 | Geofag | vannets kretsløp, solsystemet | platetektonikk, jordskjelv, vær |
| 3 | Bygg og anlegg | ingen | yttervegg, tak, isolasjon og fukt |
| 3 | Bil og maskin | bensinmotor, jetmotor, drill | bremser, girkasse, elbil, hydraulikk |
| 4 | IT og KI | ingen | hvordan nettet virker, kryptering, språkmodeller |
| 4 | Matematikk | ingen | funksjoner, vektorer, volum |

## Krav til nye modeller
- Eleven kan **gjøre** noe og se hva som skjer, ikke bare se.
- Svarer på ett spørsmål som begynner med «hvordan», «hvorfor» eller «hva».
- Norsk tekst, eller enkel å oversette.
- Lisensen til både kode og 3D-filer er tydelig og tillater deling. Ingen lisens betyr nei.
- Virker uten innlogging og uten kall til andre nettsteder.

## Kø
Vedtatt av Even, i rekkefølge:
- (tom)

## Avvist
Foreslås ikke på nytt:
- Kolibrimodellen i Phyto Hermes: uklar lisens

## Kvalitetskrav til alle modeller
Bestemt av Even 29.12.2026: Den nye elektromotoren er standarden for alt som lages.

- **Tegnestil:** `hvordan/egne/stil.js` (malt metall, glass, blekkstrek, myk skygge, hvit bunn). `lagScene({ …, stil: (r) => lagBlekk(r, 4.5) })`. Aldri flate farger, lilla bakgrunn eller de gamle `boks`/`syl`/`form` fra `felles.js`.
- **Deler:** Bruk `deler.js` (rør, flens, ventil, girmotor, pumpe, føler, tank, skap, skinne, strøm i ledninger) og `land.js` (landskap med lag, hus og skog) før du lager noe nytt. Nye deler som kan brukes igjen, legges der.
- **Åpnet:** Modellen er snittet opp, eller har en forstørret del, så eleven ser hvordan det virker inni.
- **Ekte detaljer:** Bolter, klemmer, flenser, lager, ribber, skruer og kabler der de finnes i virkeligheten. En kloss med etikett er ikke godt nok.
- **Det som skjer, vises i 3D:** Væske, strøm, varme og bevegelse følger simuleringen.
- **Kontroll før Even får se den:** Se på bilder på PC og mobil (390 px), og sammenlign med elektromotoren og jetmotoren. Ingenting skal sveve, gå gjennom hverandre eller flimre. La modellen gå i minst 15 sekunder og sjekk at tallene og bildet faktisk endrer seg. «Ingen feilmeldinger» er ikke nok.
- **Bilde til forsiden:** Åpne modellen med `#bilde` i adressen. Da er bakgrunnen gjennomsiktig.

## Standarder og kilder
Bestemt av Even 29.12.2026: Alt skal bygge på norske og europeiske standarder. Ingen amerikanske.

- **Enheter:** SI-enheter, °C, komma som desimaltegn, 24-timers klokke.
- **Elektro:** 230/400 V og 50 Hz. NEK 400, NEK EN-normer og IEC-symboler. Faseledere svart, brun og grå, nøytral blå, jord gulgrønn. Ikke NEC, NFPA, UL, ANSI eller AWG.
- **Styring:** ladder etter NEK EN 61131-3. Norske ord: settpunkt, måleverdi, pådrag, avvik.
- **Kjemi:** merking etter CLP (EF) nr. 1272/2008, med norsk ordlyd på H-setningene.
- **Maskin og bygg:** NS-EN og NS-EN ISO, Eurokoder, TEK. Ikke ASME, ASTM eller tommer.
- **Geofag:** momentmagnitude (Mw), ikke Richter. Bruk eksempler fra Norge og Europa.
- **Kilder:** først norske (snl.no, universiteter, NIBIO, NVE, SSB, NEK, DSB), så europeiske. Hver modell har punktet «Kilder og standarder» og et punkt om hva som er forenklet.
- **Kan ikke bekreftes?** Da skrives det ikke. Normteksten selv er ofte betalt innhold, så si fra når noe bygger på en omtale av normen.
- **Personvern:** ingen innlogging, sporing eller kall til andre nettsteder.
