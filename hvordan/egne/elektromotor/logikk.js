// Trefase kortslutningsmotor med ett polpar (2-polet), 50 Hz som i det europeiske nettet.
export const POLPAR = 1, MERKE = 2880; // vanlig merketurtall for 2-polet motor, o/min
const KIPP = 2.5, DKIPP = 575; // største moment (ganger merkemoment) og sakkingen der, o/min
export const synkront = (f) => (60 * f) / POLPAR;
// Kloss' formel, pluss et tillegg ved start fordi stavene i rotoren er dype (strømfortrengning)
const kloss = (d) => (d === 0 ? 0 : (2 * KIPP) / (d / DKIPP + DKIPP / d) + Math.sign(d) * Math.min(1, (d / 3000) ** 2));
export const lagMotor = () => ({ pa: false, f: 50, last: 1, retning: 1, faseUt: false, n: 0, felt: 0, vinkel: 0 });
export function moment(m) {
  if (!m.pa || m.f <= 0) return 0;
  const ns = synkront(m.f) * m.retning;
  // Mangler en fase, blir feltet bare et som svinger fram og tilbake: to motsatte dreiefelt på halv styrke.
  return m.faseUt ? 0.4 * (kloss(ns - m.n) + kloss(-ns - m.n)) : kloss(ns - m.n);
}
export function steg(m, dt) {
  const M = moment(m), brems = 0.03 + m.last;
  const g = 1500; // o/min per sekund per merkemoment
  if (Math.abs(m.n) < 1 && Math.abs(M) <= brems) m.n = 0;
  else {
    const fart = Math.sign(Math.abs(m.n) < 1 ? M : m.n);
    const ny = m.n + (M - fart * brems) * g * dt;
    m.n = Math.sign(ny) !== fart && Math.abs(M) <= brems ? 0 : ny;
  }
  // Vises 100 ganger saktere enn i virkeligheten
  if (m.pa) m.felt += (synkront(m.f) * m.retning / 60 / 100) * 2 * Math.PI * dt;
  m.vinkel += (m.n / 60 / 100) * 2 * Math.PI * dt;
}
export const sakking = (m) => { const ns = synkront(m.f) * m.retning; return ns ? (ns - m.n) / ns : 0; };
// Strømmen i hver spolegruppe, forskjøvet 120°. Byttes to faser, går feltet (og fortegnet på vinkelen) motsatt vei.
export const faser = (m) => [0, 1, 2].map((k) => (!m.pa || (m.faseUt && k === 2) ? 0 : m.faseUt && k === 1 ? -Math.cos(m.felt) : Math.cos(m.felt - (k * 2 * Math.PI) / 3)));
