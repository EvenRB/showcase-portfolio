// Data til «Hvordan virker det?» (/hvordan/). Én linje per modell.
export type SalId = 'kroppen' | 'cellen' | 'maskiner' | 'elektro' | 'jorda';
export type KildeId = 'illustrate' | 'egen' | 'egen3' | 'celle' | 'kropp' | 'elementa' | 'vann' | 'sol' | 'hermes' | 'morphix';

export interface Sal { id: SalId; navn: string; tekst: string; bilde: string }
export interface Kilde { laget: string; navn: string; url: string; lisens: string; lisensUrl?: string; note?: string }
export interface Modell {
  slug: string; sal: SalId; bilde: string; navn: string; sporsmal: string;
  bredde: number; hoyde: number; src: string; kilde: KildeId; norsk: boolean; tips?: string; sokeord?: string;
}
export interface Stopp { slug: string; navn: string; hvorfor: string; hoyde: number }
export interface Sti { navn: string; tekst: string; stopp: Stopp[] }

const LOKAL = '/hvordan/modeller';

export const SALER: Sal[] = [
  { id: 'kroppen', navn: 'Kroppen', tekst: 'Slå, puste, se og bøye', bilde: 'heart.webp' },
  { id: 'cellen', navn: 'Cellen', tekst: 'Så smått at du trenger mikroskop', bilde: 'celle-plant-cell.webp' },
  { id: 'maskiner', navn: 'Maskiner', tekst: 'Motorer, låser og kjøkkenting', bilde: 'petrol-engine.webp' },
  { id: 'elektro', navn: 'Elektro og prosess', tekst: 'Motorer, styring og kjemi', bilde: 'tank-pls.webp' },
  { id: 'jorda', navn: 'Jorda', tekst: 'Vind, vann, planter og planeter', bilde: 'vindturbin.webp' },
];

export const KILDER: Record<KildeId, Kilde> = {
  illustrate: { laget: 'Bora (boraiks)', navn: 'illustrate', url: 'https://github.com/boraiks/illustrate', lisens: 'MIT', lisensUrl: `${LOKAL}/illustrate/LICENSE` },
  egen: { laget: 'Even R Brekne med Claude', navn: 'illustrate av Bora (boraiks)', url: 'https://github.com/boraiks/illustrate', lisens: 'MIT', lisensUrl: `${LOKAL}/illustrate/LICENSE`, note: 'Bygget med verktøyet illustrate.' },
  egen3: { laget: 'Even R Brekne med Claude', navn: 'Kildekoden', url: 'https://github.com/EvenRB/showcase-portfolio/tree/main/hvordan/egne', lisens: 'three.js er MIT', lisensUrl: 'https://github.com/mrdoob/three.js/blob/dev/LICENSE', note: 'Bygget med three.js. Tegnestilen bygger på illustrate av Bora (MIT).' },
  celle: { laget: 'GordenSun og flere', navn: 'LearningCell', url: 'https://github.com/GordenSun/LearningCell', lisens: 'kilder og vilkår', lisensUrl: 'https://github.com/EvenRB/celle-lab/blob/main/CREDITS.md', note: 'Oversatt og utvidet av Even R Brekne. Noen modeller er fra NIH 3D.' },
  kropp: { laget: 'anaba5is og bidragsyterne', navn: 'Anatomy Studio', url: 'https://github.com/anaba5is/anatomy-studio', lisens: 'MIT, modellene CC BY og CC BY-SA', lisensUrl: '/anatomi/ATTRIBUTION.md', note: 'Oversatt av Even R Brekne. Bygger på Human Atlas av slorksmo.' },
  elementa: { laget: 'ecyrbe', navn: 'Elementa', url: 'https://github.com/ecyrbe/periodic-table', lisens: 'MIT', lisensUrl: `${LOKAL}/grunnstoffer/LICENSE`, note: 'Tekstene om grunnstoffene er fra Wikipedia (CC BY-SA 4.0). Bildene og flaggene er tatt ut.' },
  vann: { laget: 'Grups666', navn: '3D Water Cycle', url: 'https://github.com/Grups666/3D-water-cycle', lisens: 'MIT', lisensUrl: `${LOKAL}/vannets-kretslop/LICENSE`, note: 'Tallene er fra USGS (2022) og Abbott m.fl. (2019).' },
  sol: { laget: 'Karim Sehimi', navn: 'Solar System Explorer', url: 'https://github.com/karimseh/solar-sys', lisens: 'MIT, bildene CC BY 4.0', lisensUrl: `${LOKAL}/solsystemet/THIRD_PARTY_ASSETS.md`, note: 'Bildene av planetene er fra Solar System Scope.' },
  hermes: { laget: 'Aditya Sai Prasad (Leonidas-Adi)', navn: 'Phyto Hermes', url: 'https://github.com/Leonidas-Adi/Phyto-Hermes', lisens: 'GPL-3.0, modellene CC BY 4.0', lisensUrl: `${LOKAL}/blomsten/LICENSE`, note: 'Endret: kolibrien er tatt ut. Koden vår ligger åpent.' },
  morphix: { laget: 'Aditya Sai Prasad (Adishura-05)', navn: 'Phyto Morphix', url: 'https://github.com/Adishura-05/Phyto-Morphix', lisens: 'GPL-3.0, modellene CC BY 4.0', lisensUrl: `${LOKAL}/planten/LICENSE`, note: '3D-modeller av swhylina1 og arloopa.' },
};

type Rad = [slug: string, bilde: string, navn: string, sporsmal: string, bredde: number, hoyde: number];

const fraIllustrate = (sal: SalId, rader: Rad[]): Modell[] =>
  rader.map(([slug, bilde, navn, sporsmal, bredde, hoyde]) => ({
    slug, sal, bilde: `${bilde}.webp`, navn, sporsmal, bredde, hoyde,
    src: `${LOKAL}/illustrate/${bilde}.html`, kilde: 'illustrate', norsk: false,
  }));

const fraCellelab = (rader: Rad[]): Modell[] =>
  rader.map(([slug, bilde, navn, sporsmal, bredde, hoyde]) => ({
    slug, sal: 'cellen', bilde: `celle-${bilde}.webp`, navn, sporsmal, bredde, hoyde,
    src: 'https://evenrb.github.io/celle-lab/', kilde: 'celle', norsk: true, tips: `Velg «${navn}» i menyen.`,
  }));

const KROPPEN = fraIllustrate('kroppen', [
  ['hjertet', 'heart', 'Hjertet', 'Hvordan slår hjertet?', 440, 400],
  ['oyet', 'eye', 'Øyet', 'Hvordan ser øyet?', 380, 290],
  ['hjernen', 'brain', 'Hjernen', 'Hva gjør delene av hjernen?', 340, 250],
  ['nyren', 'kidney', 'Nyren', 'Hvordan renser nyrene blodet?', 230, 270],
  ['magesekken', 'stomach', 'Magesekken', 'Hva skjer med maten i magesekken?', 240, 290],
  ['huden', 'skin', 'Huden', 'Hva finnes under huden?', 210, 230],
  ['leveren', 'liver', 'Leveren', 'Hva gjør leveren?', 290, 270],
  ['kneet', 'knee', 'Kneet', 'Hvordan bøyer kneet seg?', 180, 290],
  ['ryggraden', 'spine', 'Ryggraden', 'Hvordan er ryggraden bygd?', 190, 300],
]);

export const MODELLER: Modell[] = [
  ...KROPPEN.slice(0, 1),
  { slug: 'hele-kroppen', sal: 'kroppen', bilde: 'kroppen.webp', navn: 'Kroppen', sporsmal: 'Hele kroppen i 3D', bredde: 240, hoyde: 420, src: '/anatomi/', kilde: 'kropp', norsk: true },
  ...KROPPEN.slice(1),
  ...fraCellelab([
    ['plantecelle', 'plant-cell', 'Plantecelle', 'Hva er inni en plantecelle?', 420, 360],
    ['dyrecelle', 'animal-cell', 'Dyrecelle', 'Hva er inni en dyrecelle?', 400, 300],
    ['dna', 'dna', 'DNA', 'Hvordan er DNA bygd?', 300, 380],
    ['nervecelle', 'neuron', 'Nervecelle', 'Hvordan er en nervecelle bygd?', 420, 230],
    ['hvit-blodcelle', 'white-blood-cell', 'Hvit blodcelle', 'Hvordan er en hvit blodcelle bygd?', 320, 270],
    ['bakterie', 'bacteria', 'Bakterie', 'Hvordan er en bakterie bygd?', 320, 240],
  ]),
  ...fraIllustrate('maskiner', [
    ['bensinmotor', 'petrol-engine', 'Bensinmotor', 'Hvordan virker en bensinmotor?', 320, 420],
    ['jetmotor', 'jet-engine', 'Jetmotor', 'Hvordan virker en jetmotor?', 520, 310],
    ['las', 'lock', 'Lås', 'Hvordan kjenner låsen igjen nøkkelen?', 360, 210],
    ['ubat', 'submarine', 'Ubåt', 'Hvordan dykker en ubåt?', 560, 230],
    ['vannkoker', 'kettle', 'Vannkoker', 'Hvorfor slår vannkokeren seg av?', 260, 280],
    ['spilledase', 'music-box', 'Spilledåse', 'Hvordan spiller en spilledåse?', 360, 240],
    ['stovsuger', 'vacuum-cleaner', 'Støvsuger', 'Hvordan suger en støvsuger?', 400, 250],
    ['harfoner', 'hair-dryer', 'Hårføner', 'Hvordan blir luften i en hårføner varm?', 320, 270],
    ['blender', 'blender', 'Blender', 'Hvordan virker en blender?', 220, 320],
    ['elektrisk-drill', 'electric-drill', 'Elektrisk drill', 'Hvordan virker en elektrisk drill?', 340, 230],
    ['handboremaskin', 'hand-drill', 'Håndbore\u00admaskin', 'Hvordan virker en håndboremaskin?', 360, 160],
    ['vannpumpe', 'water-pump', 'Vannpumpe', 'Hvordan flytter en pumpe vann?', 360, 230],
    ['kanalvifte', 'ducted-fan', 'Kanalvifte', 'Hvordan virker en kanalvifte?', 300, 220],
  ]),
  { slug: 'tank-pls', sal: 'elektro', bilde: 'tank-pls.webp', navn: 'Tank med PLS', sporsmal: 'Hvordan styrer en PLS en tank?', bredde: 580, hoyde: 430, src: `${LOKAL}/tank-pls/index.html`, kilde: 'egen3', norsk: true, sokeord: 'styring automasjon ladder kjemi prosess nivå pumpe ventil' },
  { slug: 'sikringsskap', sal: 'elektro', bilde: 'stromskap.webp', navn: 'Sikringsskap', sporsmal: 'Hvorfor går sikringen?', bredde: 440, hoyde: 450, src: `${LOKAL}/stromskap/index.html`, kilde: 'egen3', norsk: true, sokeord: 'strømskap jordfeil kortslutning overlast vern elektro' },
  { slug: 'elektromotor', sal: 'elektro', bilde: 'elektromotor.webp', navn: 'Elektromotor', sporsmal: 'Hvordan blir strøm til bevegelse?', bredde: 420, hoyde: 370, src: `${LOKAL}/elektromotor/index.html`, kilde: 'egen3', norsk: true, sokeord: 'asynkronmotor trefase magnetfelt fysikk' },
  { slug: 'destillasjon', sal: 'elektro', bilde: 'destillasjon.webp', navn: 'Destillasjon', sporsmal: 'Hvordan skiller man to væsker?', bredde: 440, hoyde: 410, src: `${LOKAL}/destillasjon/index.html`, kilde: 'egen3', norsk: true, sokeord: 'kjemi kokepunkt aceton raffineri' },
  { slug: 'pid-regulering', sal: 'elektro', bilde: 'pid.webp', navn: 'PID-regulering', sporsmal: 'Hvordan holder et anlegg riktig temperatur?', bredde: 560, hoyde: 390, src: `${LOKAL}/pid/index.html`, kilde: 'egen3', norsk: true, sokeord: 'automasjon regulator settpunkt prosess' },
  { slug: 'vindturbin', sal: 'jorda', bilde: 'vindturbin.webp', navn: 'Vindturbin', sporsmal: 'Hvordan blir vind til strøm?', bredde: 400, hoyde: 380, src: `${LOKAL}/vindturbin.html`, kilde: 'egen', norsk: true },
  { slug: 'fotosyntese', sal: 'jorda', bilde: 'fotosyntese.webp', navn: 'Fotosyntese', sporsmal: 'Hvordan lager planter sukker av lys?', bredde: 560, hoyde: 440, src: `${LOKAL}/fotosyntese/index.html`, kilde: 'egen3', norsk: true, sokeord: 'biologi naturfag plante co2 oksygen' },
  { slug: 'jordskjelv', sal: 'jorda', bilde: 'plater.webp', navn: 'Jordskjelv', sporsmal: 'Hvorfor skjelver jorda?', bredde: 580, hoyde: 390, src: `${LOKAL}/plater/index.html`, kilde: 'egen3', norsk: true, sokeord: 'platetektonikk vulkan geofag fjell' },
  { slug: 'vannets-kretslop', sal: 'jorda', bilde: 'vannets-kretslop.webp', navn: 'Vannets kretsløp', sporsmal: 'Hvor blir det av vannet når det har regnet?', bredde: 420, hoyde: 250, src: `${LOKAL}/vannets-kretslop/index.html`, kilde: 'vann', norsk: false },
  { slug: 'solsystemet', sal: 'jorda', bilde: 'solsystemet.webp', navn: 'Solsystemet', sporsmal: 'Hvordan beveger planetene seg?', bredde: 230, hoyde: 230, src: `${LOKAL}/solsystemet/index.html`, kilde: 'sol', norsk: false },
  { slug: 'planten', sal: 'jorda', bilde: 'planten.webp', navn: 'Planten', sporsmal: 'Hva er inni en stengel, et blad og en rot?', bredde: 240, hoyde: 280, src: `${LOKAL}/planten/index.html`, kilde: 'morphix', norsk: false },
  { slug: 'pollinering', sal: 'jorda', bilde: 'blomsten.webp', navn: 'Pollinering', sporsmal: 'Hvordan formerer en blomst seg?', bredde: 230, hoyde: 270, src: `${LOKAL}/blomsten/index.html`, kilde: 'hermes', norsk: false },
  { slug: 'grunnstoffer', sal: 'jorda', bilde: 'grunnstoffer.svg', navn: 'Grunnstoffer', sporsmal: 'Hva er alt laget av?', bredde: 230, hoyde: 250, src: `${LOKAL}/grunnstoffer/index.html`, kilde: 'elementa', norsk: false },
];

export const STIER: Sti[] = [
  { navn: 'Vifter', tekst: 'Fire av disse flytter luft med en vifte. Den siste gjør det motsatte: der er det luften som flytter bladene.', stopp: [
    { slug: 'kanalvifte', navn: 'Kanalvifte', hvorfor: 'Bare en vifte i et rør', hoyde: 170 },
    { slug: 'harfoner', navn: 'Hårføner', hvorfor: 'Vifte og varme', hoyde: 210 },
    { slug: 'stovsuger', navn: 'Støvsuger', hvorfor: 'Viften suger luften inn', hoyde: 200 },
    { slug: 'jetmotor', navn: 'Jetmotor', hvorfor: 'Viften skyver flyet fram', hoyde: 200 },
    { slug: 'vindturbin', navn: 'Vindturbin', hvorfor: 'Vinden dreier bladene', hoyde: 235 },
  ] },
  { navn: 'Strøm og bevegelse', tekst: 'Vinden lager strøm, og strømmen lager bevegelse. Imellom ligger sikringen og passer på.', stopp: [
    { slug: 'vindturbin', navn: 'Vindturbin', hvorfor: 'Bevegelse blir til strøm', hoyde: 235 },
    { slug: 'sikringsskap', navn: 'Sikringsskap', hvorfor: 'Bryter hvis noe er galt', hoyde: 215 },
    { slug: 'elektromotor', navn: 'Elektromotor', hvorfor: 'Strøm blir til bevegelse', hoyde: 220 },
  ] },
  { navn: 'Styrt av en maskin', tekst: 'To tanker som passer på seg selv. Den ene teller og slår av og på, den andre justerer hele tiden.', stopp: [
    { slug: 'tank-pls', navn: 'Tank med PLS', hvorfor: 'Enten av eller på', hoyde: 215 },
    { slug: 'pid-regulering', navn: 'PID-regulering', hvorfor: 'Litt mer eller litt mindre', hoyde: 205 },
  ] },
  { navn: 'Pumper', tekst: 'Hjertet er en pumpe. Sammenlign det med en pumpe som er bygd av metall.', stopp: [
    { slug: 'hjertet', navn: 'Hjertet', hvorfor: 'Klemmer blodet videre', hoyde: 245 },
    { slug: 'vannpumpe', navn: 'Vannpumpe', hvorfor: 'Slynger vannet videre', hoyde: 210 },
  ] },
  { navn: 'Blodets reise', tekst: 'Følg blodet gjennom kroppen, og møt en av cellene som er med på turen.', stopp: [
    { slug: 'hvit-blodcelle', navn: 'Hvit blodcelle', hvorfor: 'Reiser med blodet', hoyde: 200 },
    { slug: 'hjertet', navn: 'Hjertet', hvorfor: 'Pumper det rundt', hoyde: 245 },
    { slug: 'nyren', navn: 'Nyren', hvorfor: 'Renser det', hoyde: 215 },
    { slug: 'leveren', navn: 'Leveren', hvorfor: 'Tar imot næring fra tarmen', hoyde: 210 },
  ] },
  { navn: 'Fra lys til tanke', tekst: 'Slik blir lys til noe du ser.', stopp: [
    { slug: 'oyet', navn: 'Øyet', hvorfor: 'Fanger lyset', hoyde: 200 },
    { slug: 'nervecelle', navn: 'Nervecelle', hvorfor: 'Sender signalet', hoyde: 170 },
    { slug: 'hjernen', navn: 'Hjernen', hvorfor: 'Lager bildet du ser', hoyde: 205 },
  ] },
];

export const finnModell = (slug: string): Modell => {
  const m = MODELLER.find((x) => x.slug === slug);
  if (!m) throw new Error(`Ukjent modell: ${slug}`);
  return m;
};
