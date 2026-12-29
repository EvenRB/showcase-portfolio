// Programmet i PLS-en og tanken det styrer. Uten 3D, så det kan testes for seg.
export const LAV = 0.12, HOY = 0.85, RORETID = 5;
export const FEIL = ['ingen', 'hoy', 'lav', 'pumpe', 'kabel'];

export function lagAnlegg() {
  return { niva: 0.05, sol: 0, start: false, stopp: false, feil: 'ingen', tid: 0,
    m: { START: false, STOPP: true, LAV: false, HOY: false, DRIFT: false, FULL: false, VENTIL: false, TID: false, RORVERK: false, PUMPE: false } };
}

export function skann(a, dt) {
  const m = a.m;
  // 1. Les inngangene
  m.START = a.start;
  m.STOPP = !a.stopp && a.feil !== 'kabel'; // brytende kontakt: strøm så lenge ingen trykker
  m.LAV = a.niva >= LAV || a.feil === 'lav';
  m.HOY = a.niva >= HOY && a.feil !== 'hoy';
  // 2. Kjør programmet, linje for linje
  m.DRIFT = (m.START || m.DRIFT) && m.STOPP;
  m.FULL = (m.HOY || m.FULL) && m.LAV;
  m.VENTIL = m.DRIFT && !m.FULL;
  a.tid = m.DRIFT && m.FULL ? Math.min(a.tid + dt, RORETID) : 0;
  m.TID = a.tid >= RORETID - 1e-9;
  m.RORVERK = m.DRIFT && m.FULL && !m.TID;
  m.PUMPE = m.DRIFT && m.FULL && m.TID;
}

export function steg(a, dt) {
  skann(a, dt);
  // 3. Utgangene virker på tanken
  if (a.m.VENTIL) a.niva += dt * 0.12;
  if (a.m.PUMPE && a.feil !== 'pumpe') a.niva -= dt * 0.12;
  if (a.niva > 1) { a.sol = Math.min(1, a.sol + dt * 0.12); a.niva = 1; } else if (!a.m.VENTIL) a.sol = Math.max(0, a.sol - dt * 0.03);
  a.niva = Math.max(0, a.niva);
}
