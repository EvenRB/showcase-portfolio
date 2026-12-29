// Aceton og vann ved 101,3 kPa. Likevekten er regnet ut med modifisert UNIFAC (Dortmund).
// Rad: molandel aceton i væsken, molandel i dampen, koketemperatur i °C
export const LIKEVEKT = [[0, 0, 100], [0.01, 0.248, 92.4], [0.02, 0.398, 86.9], [0.03, 0.494, 82.6], [0.05, 0.609, 76.7], [0.1, 0.728, 68.9], [0.15, 0.773, 65.3], [0.2, 0.797, 63.3], [0.3, 0.819, 61.3], [0.4, 0.832, 60.3], [0.5, 0.842, 59.6], [0.6, 0.854, 58.9], [0.7, 0.87, 58.1], [0.8, 0.894, 57.3], [0.9, 0.932, 56.6], [0.95, 0.96, 56.3], [1, 1, 56.1]];
const slaOpp = (x, k) => { const i = Math.max(1, LIKEVEKT.findIndex((r) => r[0] >= x)); const [a, b] = [LIKEVEKT[i - 1], LIKEVEKT[i]]; return a[k] + ((b[k] - a[k]) * (x - a[0])) / (b[0] - a[0]); };
export const damp = (x) => slaOpp(x, 1), koker = (x) => slaOpp(x, 2);
const ML = { a: 58.08 / 0.791, v: 18.02 / 0.998 }; // ml per mol
export const volum = (k) => k.a * ML.a + k.v * ML.v;
export const andel = (k) => (volum(k) > 0.01 ? (k.a * ML.a) / volum(k) : 0); // volumandel aceton
export const FART = 10, STOR = 230; // tiden går 10 ganger fortere, og hver kolbe rommer 230 ml
export const lagForsok = () => ({ kolbe: { a: 100 / ML.a, v: 100 / ML.v }, T: 20, effekt: 0, vann: true, kolonne: false, valgt: 0, samlet: [{ a: 0, v: 0 }, { a: 0, v: 0 }], topp: 20, y: 0, rate: 0, sloppet: 0, logg: [] });
export const start = () => ({ a: 100 / ML.a, v: 100 / ML.v });
// Kolonnen gir flere fordampninger etter hverandre. Varmer du hardt, rekker ikke dampen å skille seg.
export const trinn = (f) => 1 + (f.kolonne ? 3 * Math.max(0, Math.min(1, (320 - f.effekt) / 200)) : 0);
export function steg(f, dtEkte) {
  const dt = dtEkte * FART, k = f.kolbe, n = k.a + k.v; f.rate = 0;
  if (n < 0.15) { f.T += (20 - f.T) * dt * 0.002; f.topp += (f.T - f.topp) * dt * 0.02; f.tom = true; return; }
  const x = k.a / n, Tk = koker(x), varme = k.a * 126 + k.v * 75.3, tap = (f.T - 20) * 0.5; // J/K og W
  f.T += ((f.effekt - tap) * dt) / varme;
  if (f.T < Tk) { f.topp += (Math.min(f.T, 25) - f.topp) * dt * 0.01; return; }
  const over = (f.T - Tk) * varme; f.T = Tk;
  // Hvor ren dampen er når den når toppen
  const N = trinn(f), hel = Math.floor(N); let y = x;
  for (let i = 0; i < hel; i++) y = damp(y);
  y += (damp(y) - y) * (N - hel);
  const mol = Math.min(over / (y * 30500 + (1 - y) * 40700), n * 0.2);
  const a = Math.min(k.a, mol * y), v = Math.min(k.v, mol * (1 - y));
  k.a -= a; k.v -= v; f.y = y; f.rate = mol / dt; f.topp += (koker(y) - f.topp) * Math.min(1, dt * 0.05);
  if (f.vann) { const s = f.samlet[f.valgt]; s.a += a; s.v += v; f.logg.push([f.samlet.reduce((m, q) => m + volum(q), 0), f.topp]); } else f.sloppet += a * ML.a + v * ML.v;
}
