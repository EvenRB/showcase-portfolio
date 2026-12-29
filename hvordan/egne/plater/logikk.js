// Spenning bygges opp mens platene sitter fast, og løses ut i et skjelv.
// Styrken er momentmagnitude: Mw = 2/3 (log10 M0 − 9,1), der M0 = stivhet · areal · forskyvning.
export const TYPER = {
  fra: { bredde: 8, lengde: 20 }, under: { bredde: 100, lengde: 50 }, mot: { bredde: 40, lengde: 40 }, forbi: { bredde: 15, lengde: 50 },
}; // km: hvor dypt bruddet går, og hvor langt det blir per meter forskyvning
export const moment = (type, d) => 3e10 * (TYPER[type].bredde * 1e3) * (TYPER[type].lengde * 1e3 * d) * d;
export const styrke = (type, d) => (2 / 3) * (Math.log10(moment(type, d)) - 9.1);
export const lagPlater = (type = 'forbi') => ({ type, fart: 2, feste: 2, aar: 0, spenning: 0, forskjovet: 0, skjelv: [], rist: 0, geo: 0 });
export function steg(p, aar) { // feste = hvor mange meter platene kan bøye seg før de glipper
  p.aar += aar; p.spenning += (p.fart / 100) * aar;
  if (p.spenning < p.feste * (p.grense ?? 1)) return null;
  const d = p.spenning, s = { aar: p.aar, d, Mw: styrke(p.type, d) };
  p.spenning = 0; p.forskjovet += d; p.skjelv.push(s); p.grense = 0.75 + ((Math.sin(p.skjelv.length * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.5;
  return s;
}
export const energi = (dM) => 10 ** (1.5 * dM);
