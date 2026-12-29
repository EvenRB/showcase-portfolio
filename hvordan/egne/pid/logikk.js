// Temperaturregulering av en tank: førsteordens prosess med dødtid, og PID-regulator på standardform.
export const K = 0.8, TAU = 20, DOD = 2, ROM = 20; // °C per %, sekunder, sekunder, °C
export const VERN = 95; // eget overtemperaturvern, uavhengig av regulatoren
// SIMC-reglene (Skogestad, NTNU) med τc = dødtiden
export const SIMC = { Kp: TAU / (K * (DOD + DOD)), Ti: Math.min(TAU, 4 * (DOD + DOD)), Td: 0 };
export const INNST = {
  P: { Kp: 2, Ti: 0, Td: 0 }, PI: SIMC, PID: { Kp: 7.5, Ti: 14, Td: 0.8 }, HARD: { Kp: 24, Ti: 16, Td: 0 },
};
export const lagSloyfe = () => ({ t: 0, T: ROM, maalt: ROM, sett: 60, u: 0, I: 0, forrige: ROM, d: 0, kaldt: 0, manuell: false, losFoler: false, vern: false, ko: Array(Math.round(DOD / 0.02)).fill(0), Kp: SIMC.Kp, Ti: SIMC.Ti, Td: SIMC.Td });
export function steg(s, dt) {
  s.t += dt;
  s.maalt = s.losFoler ? s.maalt + (ROM - s.maalt) * dt * 0.5 : s.T; // en løs føler måler rommet, ikke tanken
  const e = s.sett - s.maalt;
  s.d += (((s.maalt - s.forrige) / dt) - s.d) * Math.min(1, dt / 0.3); s.forrige = s.maalt;
  s.P = s.Kp * e; s.D = -s.Kp * s.Td * s.d;
  const v = s.P + s.I + s.D;
  if (!s.manuell) {
    const mett = Math.min(100, Math.max(0, v));
    if (s.Ti > 0 && (v === mett || Math.sign(e) !== Math.sign(v - mett))) s.I += (s.Kp * e * dt) / s.Ti;
    if (!(s.Ti > 0)) s.I += (0 - s.I) * dt; // uten I-ledd
    s.u = mett;
  }
  if (s.T >= VERN) s.vern = true;
  const u = s.vern ? 0 : s.u;
  s.ko.push(u); const virker = s.ko.shift();
  s.kaldt = Math.max(0, s.kaldt - dt);
  s.T += ((K * virker - (s.T - ROM) - (s.kaldt > 0 ? 18 : 0)) / TAU) * dt;
}
