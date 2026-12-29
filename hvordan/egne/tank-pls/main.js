// Tank med PLS-styring. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor } from '../felles.js';
import { malt, klart, glass, lagBlekk, snittY, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, slange, ror, kopier, flens, ventil, girmotor, pumpe, nivabryter, tank, vann, skap, skinne, strom } from '../deler.js';
import { lagAnlegg, steg, LAV, HOY, RORETID } from './logikk.js';

const $ = (id) => document.getElementById(id);
let a = lagAnlegg();

/* ---------- Ladderdiagram ---------- */
const T = { START: 'START', STOPP: 'STOPP', LAV: 'LAV', HOY: 'HØY', DRIFT: 'DRIFT', FULL: 'FULL', VENTIL: 'VENTIL', TID: 'TID', RORVERK: 'RØRVERK', PUMPE: 'PUMPE' };
const LINJER = [
  { tekst: 'Start slår på driften. Den holder seg selv på.', ledd: [['START', 0, 'DRIFT'], ['STOPP']], ut: 'DRIFT' },
  { tekst: 'Husk at tanken har vært full, til den er tom.', ledd: [['HOY', 0, 'FULL'], ['LAV']], ut: 'FULL' },
  { tekst: 'Fyll så lenge tanken ikke har vært full.', ledd: [['DRIFT'], ['FULL', 1]], ut: 'VENTIL' },
  { tekst: 'Tell fem sekunder når tanken er full.', ledd: [['DRIFT'], ['FULL']], ut: 'TID', klokke: true },
  { tekst: 'Rør til tiden er ute.', ledd: [['DRIFT'], ['FULL'], ['TID', 1]], ut: 'RORVERK' },
  { tekst: 'Tøm når tiden er ute.', ledd: [['DRIFT'], ['FULL'], ['TID']], ut: 'PUMPE' },
];
const oppdater = []; // funksjoner som farger diagrammet
{
  let ut = '', y = 0;
  const el = [];
  const strek = (d, f) => { el.push([`<path d="${d}"/>`, f]); };
  const kontakt = (x, y, navn, nei, inn) => {
    const sluttet = () => a.m[navn] !== !!nei;
    ut += `<text x="${x + 20}" y="${y - 15}" text-anchor="middle">${T[navn]}</text>`;
    strek(`M${x + 13} ${y - 11}V${y + 11}M${x + 27} ${y - 11}V${y + 11}${nei ? `M${x + 9} ${y + 11}L${x + 31} ${y - 11}` : ''}`, sluttet);
    strek(`M${x} ${y}H${x + 13}`, inn); strek(`M${x + 27} ${y}H${x + 40}`, () => inn() && sluttet());
    return () => inn() && sluttet();
  };
  LINJER.forEach((l, i) => {
    const gren = l.ledd[0][2];
    ut += `<text class="t" x="16" y="${y + 16}">${i + 1}. ${l.tekst}</text>`;
    const m = y + 52; let x = 40, f = () => true;
    strek(`M8 ${m}H${x}`, f);
    l.ledd.forEach(([navn, nei, par]) => {
      const g = kontakt(x, m, navn, nei, f); let etter = g;
      if (par) {
        const h = kontakt(x, m + 42, par, 0, () => true);
        etter = () => g() || h();
        strek(`M28 ${m}V${m + 42}H${x}`, () => true); strek(`M${x + 40} ${m + 42}H${x + 52}V${m}`, h);
      }
      f = etter; strek(`M${x + 40} ${m}H${x + 100}`, f); x += 100;
    });
    strek(`M${x} ${m}H${l.klokke ? 340 : 362}`, f);
    if (l.klokke) {
      el.push([`<rect class="felt" x="340" y="${m - 17}" width="88" height="34" rx="3"/>`, f]);
      ut += `<!--o--><text id="klokke" x="384" y="${m + 5}" text-anchor="middle"></text>`;
      strek(`M428 ${m}H452`, () => a.m.TID);
    } else {
      el.push([`<circle class="felt" cx="376" cy="${m}" r="14"/>`, () => a.m[l.ut]]);
      strek(`M390 ${m}H452`, f);
    }
    ut += `<text x="${l.klokke ? 384 : 376}" y="${m - 21}" text-anchor="middle">${T[l.ut]}</text>`;
    y += gren ? 122 : 78;
  });
  strek(`M8 28V${y - 16}`, () => true); strek(`M452 28V${y - 16}`, () => false);
  const svg = $('stige');
  svg.setAttribute('viewBox', `0 0 460 ${y - 8}`);
  svg.innerHTML = el.map(([s]) => s).join('') + ut;
  [...svg.children].slice(0, el.length).forEach((n, i) => { let sist; oppdater.push(() => { const v = el[i][1](); if (v !== sist) { n.classList.toggle('paa', v); sist = v; } }); });
}

/* ---------- 3D ---------- */
const RAD = 1.35, BUNN = 1.55, H = 2.75;
const s = lagScene({ kamera: [2.6, 6.0, 14], mal: [0.1, 3.15, 0], bredde: 10.8, hoyde: 7.4, stil: (r) => lagBlekk(r, 4.5) });
let tegn3d = () => {};
if (s) {
  const S = s.scene, kutt = snittY(-62, 58);
  tank(S, { r: RAD, bunn: BUNN, h: H, snitt: kutt });
  const v = vann(S, RAD - 0.02, BUNN);
  for (const a of [2.2, 3.6, 5.0]) nett(rund(0.05, H - 0.5, 0.2, 0.01), 'stal', S, [Math.sin(a) * (RAD - 0.12), BUNN + H / 2, Math.cos(a) * (RAD - 0.12)], [0, a, 0]);
  // røreverk
  const TOPP = BUNN + H + 0.11; girmotor(S, [0.15, TOPP, 0], 0.95);
  const rv = gruppe(S, [0.15, 0, 0]); nett(syl(0.055, 0.055, H + 0.1), 'krom', rv, [0, BUNN + H / 2 + 0.25, 0]);
  for (const [y, k] of [[BUNN + 0.45, 1], [BUNN + 1.35, 0.8]]) { nett(syl(0.12, 0.12, 0.2), 'krom', rv, [0, y, 0]); for (let i = 0; i < 3; i++) { const b = gruppe(rv, [0, y, 0], [0, (i * 2 * Math.PI) / 3, 0]); nett(rund(0.62 * k, 0.24, 0.035, 0.015), 'krom', b, [0.4 * k, 0, 0], [0.75, 0, 0]); } }
  // innløp: rør, ventil og stråle
  const YI = TOPP + 0.95, stalror = malt('stal'), siktglass = glass(), blaavann = klart('#5fb2ea', 0.75, 0);
  ror([[-5, YI, 0], [-3.35, YI, 0]], 0.17, stalror, S); const inn = ventil(S, [-2.9, YI, 0]); const innRor = ror([[-2.4, YI, 0], [-0.85, YI, 0], [-0.85, TOPP - 0.25, 0]], 0.17, siktglass, S, 0.35); flens(S, [-0.85, TOPP + 0.12, 0], null, 0.32); flens(S, [-5, YI, 0], [0, 0, Math.PI / 2], 0.33);
  const innVann = nett(new THREE.TubeGeometry(innRor.userData.sti, 60, 0.12, 14), blaavann, S), stral = nett(syl(0.12, 0.09, 1, 20), blaavann, S), boblerInn = strom(S, innRor.userData.sti, 7, 0.035, klart('#ffffff', 0.95, 0));
  // utløp: fra bunnen til pumpa og opp
  const PX = 3.05, PZ = 0.15; ror([[0, BUNN - 0.3, 0], [0, 0.62, 0], [1.9, 0.62, 0.05]], 0.16, stalror, S, 0.4); flens(S, [0, BUNN - 0.5, 0], null, 0.3); ror([[1.9, 0.62, 0.05], [2.45, 0.62, 0.05]], 0.16, siktglass, S); flens(S, [1.85, 0.62, 0.05], [0, 0, Math.PI / 2], 0.31);
  const p = pumpe(S, [PX, 0.84, PZ]), ut = ror([[PX + 0.42, 1.15, PZ], [PX + 0.42, 2.75, PZ], [4.9, 2.75, PZ]], 0.16, siktglass, S, 0.35), utVann = nett(new THREE.TubeGeometry(ut.userData.sti, 60, 0.115, 14), blaavann, S), boblerUt = strom(S, ut.userData.sti, 7, 0.035, klart('#ffffff', 0.95, 0)); flens(S, [PX + 0.42, 1.42, PZ], null, 0.31); flens(S, [4.75, 2.75, PZ], [0, 0, Math.PI / 2], 0.31);
  nett(syl(0.16, 0.16, 0.4), blaavann, S, [2.18, 0.62, 0.05], [0, 0, Math.PI / 2]);
  // oppsamlingskar
  for (const [x, z, b, d] of [[0, 1.75, 3.9, 0.12], [0, -1.75, 3.9, 0.12], [-1.9, 0, 0.12, 3.6], [1.9, 0, 0.12, 3.6]]) nett(rund(b, 0.34, d, 0.03), 'graa', S, [x, 0.17, z]); nett(rund(3.8, 0.04, 3.5, 0.01), 'graa', S, [0, 0.02, 0]);
  const sol = nett(rund(3.66, 1, 3.38, 0.01), klart('#5fb2ea', 0.7, 0), S), rennes = [-0.9, 0.2, 1.05].map((a) => nett(syl(0.05, 0.035, H - 0.1, 12), blaavann, S, [Math.sin(a) * (RAD + 0.12), BUNN + H / 2, Math.cos(a) * (RAD + 0.12)]));
  // følere
  const yN = (n) => BUNN + n * (H - 0.12), lH = nivabryter(S, [RAD + 0.32, yN(HOY), 0.35]), lL = nivabryter(S, [RAD + 0.32, yN(LAV), 0.35]);
  // styreskap med PLS på skinne
  const SX = -3.75, SY = 2.35, K = skap(S, [SX, SY, 0.2], 2.1, 2.5, 0.75); nett(rund(1.9, 2.3, 0.03, 0.01), 'aluminium', K, [0, 0, -0.3]); skinne(K, 0.45, 1.85, -0.25); skinne(K, -0.62, 1.85, -0.25);
  const led = (x, y, z = 0.215) => { const q = malt('graa'); nett(syl(0.034, 0.034, 0.03, 16), q, K, [x, y, z], [Math.PI / 2, 0, 0]); return q; };
  nett(rund(0.62, 1.05, 0.42, 0.04), 'graa', K, [-0.55, 0.45, 0]); nett(rund(0.52, 0.3, 0.03, 0.01), 'svart', K, [-0.55, 0.7, 0.21]); nett(rund(0.42, 0.1, 0.03, 0.01), 'groenn', K, [-0.55, 0.32, 0.21]); nett(rund(0.24, 0.16, 0.04, 0.01), 'svart', K, [-0.55, 0.1, 0.21]);
  for (const x of [0.02, 0.5]) { nett(rund(0.42, 1.05, 0.42, 0.04), 'graa', K, [x, 0.45, 0]); kopier(rund(0.07, 0.09, 0.05, 0.01), 'svart', 8, (o, i) => o.position.set(x - 0.09 + (i % 2) * 0.18, 0.06 + Math.floor(i / 2) * 0.11, 0.21), K); }
  const innLys = [0, 1, 2, 3].map((i) => led(0.02, 0.88 - i * 0.1)), utLys = [0, 1, 2].map((i) => led(0.5, 0.88 - i * 0.1));
  kopier(rund(0.09, 0.42, 0.3, 0.015), 'graa', 12, (o, i) => o.position.set(-0.6 + i * 0.105, -0.62, -0.05), K); kopier(syl(0.026, 0.026, 0.02, 10), 'messing', 24, (o, i) => { o.position.set(-0.6 + (i % 12) * 0.105, -0.52 - Math.floor(i / 12) * 0.2, 0.108); o.rotation.x = Math.PI / 2; }, K);
  nett(rund(1.8, 0.14, 0.2, 0.02), 'graa', K, [0, -0.2, -0.16]); for (const x of [-0.75, 0.75]) nett(rund(0.16, 1.15, 0.16, 0.03), 'graa', S, [SX + x, 0.58, 0]); nett(rund(2, 0.08, 0.7, 0.02), 'graa', S, [SX, 0.04, 0]);
  const knapp = (x, r) => { nett(syl(0.13, 0.13, 0.06), 'krom', K, [x, -1.03, 0.36], [Math.PI / 2, 0, 0]); return nett(syl(0.095, 0.095, 0.09), r, K, [x, -1.03, 0.4], [Math.PI / 2, 0, 0]); }; nett(rund(1.96, 0.36, 0.06, 0.02), 'hvit', K, [0, -1.03, 0.33]); const kStart = knapp(-0.35, 'hvit'), kStopp = knapp(0.35, 'svart');
  // kabler
  const kabel = (pk) => { const q = malt('gummi'); slange(pk, 0.045, q, S, 90); return q; }, xs = SX + 1.05;
  const kab = {
    VENTIL: kabel([[SX + 0.5, SY + 1.25, 0.1], [SX + 0.55, SY + 2, 0], [-3.1, YI + 0.55, -0.5], [-2.55, YI + 0.95, -0.15], [-2.5, YI + 0.9, 0]]),
    RORVERK: kabel([[SX + 0.3, SY + 1.25, 0], [SX + 0.6, SY + 1.7, -0.7], [-1.7, TOPP + 0.35, -1], [-0.3, TOPP + 0.9, -0.55], [0.1, TOPP + 0.95, -0.3]]),
    PUMPE: kabel([[xs, SY - 0.9, 0], [xs + 0.4, 0.5, -0.8], [-1.6, 0.08, -2.15], [1.6, 0.08, -2.2], [2.8, 0.5, -1.8], [PX, 1.35, -0.95]]),
    HOY: kabel([[xs, SY + 0.3, -0.1], [-2.2, SY + 0.5, -1.4], [0, yN(HOY) - 0.6, -1.95], [1.9, yN(HOY) - 0.2, -1.3], [2.5, yN(HOY), 0.1], [RAD + 0.88, yN(HOY), 0.35]]),
    LAV: kabel([[xs, SY, -0.1], [-2.2, SY - 0.1, -1.4], [0, yN(LAV) + 0.1, -1.95], [1.9, yN(LAV) + 0.15, -1.3], [2.5, yN(LAV) + 0.02, 0.1], [RAD + 0.88, yN(LAV), 0.35]]),
  };
  S.add(skygge(13.5, 7)); S.children.at(-1).position.set(0, 0.004, -0.2);
  const M = { VENTIL: s.merke('Ventil', [-2.9, YI + 1.75, 0]), RORVERK: s.merke('Rørverk', [1.05, TOPP + 1.15, 0]), PUMPE: s.merke('Pumpe', [PX, 0.02, 0.75]), HOY: s.merke('HØY', [2.75, yN(HOY) + 0.28, 0.35]), LAV: s.merke('LAV', [2.75, yN(LAV) + 0.28, 0.35]) };
  s.merke('PLS', [SX, SY + 1.5, 0.4]);
  const GR = '#35d07f'; let aapen = 0, tid = 0;
  tegn3d = (dt) => {
    const { m } = a, pumper = m.PUMPE && a.feil !== 'pumpe' && a.niva > 0; tid += dt;
    const h = a.niva * (H - 0.12); v.sett(h, dt * (m.RORVERK ? 4 : 1));
    sol.visible = a.sol > 0.01; sol.scale.y = Math.max(0.01, a.sol * 0.26); sol.position.y = 0.04 + sol.scale.y / 2; rennes.forEach((q) => { q.visible = a.niva >= 1 && m.VENTIL; });
    innVann.visible = stral.visible = m.VENTIL; boblerInn(m.VENTIL, 0.5, dt); const t0 = TOPP - 0.3, t1 = BUNN + h; stral.scale.y = Math.max(0.01, t0 - t1); stral.position.set(-0.85, (t0 + t1) / 2, 0); if (t0 - t1 < 0.02) stral.visible = false;
    utVann.visible = pumper; boblerUt(pumper, 0.5, dt); p.vann.visible = a.niva > 0.003;
    if (m.RORVERK) rv.rotation.y += dt * 7; if (m.PUMPE && a.feil !== 'pumpe') p.hjul.rotation.z -= dt * 11;
    aapen += ((m.VENTIL ? 1 : 0) - aapen) * Math.min(1, dt * 8); inn.sett(aapen);
    lH.glo(m.HOY || a.feil === 'hoy' ? 1 : 0, a.feil === 'hoy' ? '#ff5a45' : GR); lL.glo(m.LAV ? 1 : 0, GR);
    ['START', 'STOPP', 'LAV', 'HOY'].forEach((n, i) => innLys[i].glo(m[n] ? 1 : 0, GR)); ['VENTIL', 'RORVERK', 'PUMPE'].forEach((n, i) => utLys[i].glo(m[n] ? 1 : 0, GR));
    kStart.position.z = a.start ? 0.36 : 0.4; kStopp.position.z = a.stopp ? 0.36 : 0.4;
    for (const n in kab) { kab[n].glo(m[n] ? 0.9 : 0, GR); M[n].classList.toggle('paa', m[n]); }
    M.HOY.classList.toggle('varsel', a.feil === 'hoy'); M.PUMPE.classList.toggle('varsel', a.feil === 'pumpe' && m.PUMPE);
    s.tegn();
  };
}

/* ---------- Tekst og knapper ---------- */
function status() {
  const { m, feil } = a;
  if (a.sol > 0.02 && m.VENTIL) return ['Tanken renner over! Føleren HØY sier aldri fra, så PLS-en tror det er plass til mer.', 1];
  if (feil === 'lav' && m.PUMPE && a.niva <= 0) return ['Pumpa går tørr! PLS-en tror fortsatt det er vann, fordi LAV henger på.', 1];
  if (feil === 'pumpe' && m.PUMPE) return ['PLS-en har slått på pumpa, men nivået synker ikke. Den vet ikke at pumpa er ødelagt.', 1];
  if (feil === 'kabel') return ['Anlegget står, og Start virker ikke. For PLS-en ser et brudd ut som et trykk på Stopp. Det er trygt.', 1];
  if (m.VENTIL) return ['Fyller: ventilen er åpen til vannet når føleren HØY.'];
  if (m.RORVERK) return [`Rører: ${Math.ceil(RORETID - a.tid)} sekunder igjen.`];
  if (m.PUMPE) return ['Tømmer: pumpa går til vannet er under føleren LAV.'];
  return ['Anlegget står. Trykk Start.'];
}
let sistTekst = '';
const klokke = $('klokke');
const visAlt = (dt) => {
  oppdater.forEach((f) => f());
  klokke.textContent = `${a.tid.toFixed(1).replace('.', ',')} av 5 s`;
  const [t, f] = status();
  if (t !== sistTekst) { $('status').textContent = t; $('status').classList.toggle('feil', !!f); sistTekst = t; }
  tegn3d(dt);
};
const trykk = (n) => { a[n] = true; setTimeout(() => { a[n] = false; }, 250); };
$('start').onclick = () => trykk('start');
$('stopp').onclick = () => trykk('stopp');
const nytt = () => { a = lagAnlegg(); a.feil = document.querySelector('[name=f]:checked').value; };
$('nullstill').onclick = nytt;
$('feil').onchange = nytt;
kjor((dt) => steg(a, dt), visAlt);
