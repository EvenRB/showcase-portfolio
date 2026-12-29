// Forenklet modell av et tomatblad (C3-plante). Blackmans lov: den faktoren det er minst av, bremser.
// Tilpasset slik at 400 → 1000 ppm CO2 gir om lag 50 % mer fotosyntese i sterkt lys.
export const pust = (T) => 1.0 * 2 ** ((T - 20) / 10); // celleånding, µmol CO2/m²s
export const lysdel = (L) => 0.055 * L;
export const co2del = (C) => Math.max(0, (43 * (C - 50)) / (C + 352));
export const varmedel = (T, C) => { const opt = 25 + 4 * Math.min(1, Math.max(0, (C - 400) / 600)); return Math.max(0, T < opt ? 1 - ((opt - T) / (opt - 2)) ** 2 : 1 - ((T - opt) / (44 - opt)) ** 2); };
export function brutto(L, C, T) {
  const a = lysdel(L), b = co2del(C) * varmedel(T, C), o = 0.92, s = a + b;
  return (s - Math.sqrt(Math.max(0, s * s - 4 * o * a * b))) / (2 * o);
}
export const netto = (L, C, T) => brutto(L, C, T) - pust(T);
// Hva hjelper mest? Prøver 10 % av skalaen mer av hver
export function bremse(L, C, T) {
  if (L < 1) return 'natt';
  const na = netto(L, C, T);
  const v = { lys: netto(Math.min(1500, L + 100), C, T) - na, co2: netto(L, Math.min(1500, C + 150), T) - na, varme: Math.max(netto(L, C, T + 4), netto(L, C, T - 4)) - na };
  const [navn, mest] = Object.entries(v).sort((a, b) => b[1] - a[1])[0];
  if (mest < 0.6) return 'ingen';
  return navn === 'varme' ? (netto(L, C, T + 4) > na ? 'kaldt' : 'varmt') : navn;
}
