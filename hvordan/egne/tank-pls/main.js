// Tank med PLS-styring. Laget av Even R Brekne med Claude.
import { THREE, boks, syl, form, ror, lagScene, kjor } from '../felles.js';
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
const VANN = 0x2f9be0, STAL = 0xd5dbe6, RAD = 1.35, BUNN = 1.25, H = 2.9;
const s = lagScene({ kamera: [2.5, 4.6, 14], mal: [0, 2.75, 0], bredde: 10.4, hoyde: 7.4 });
let tegn3d = () => {};
if (s) {
  const glass = new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, shininess: 120, depthWrite: false, side: THREE.DoubleSide });
  const kar = boks(4.4, 0.3, 3.4, 0x6f7f9c, { pos: [0, 0.15, 0] });
  const sol = new THREE.Mesh(new THREE.CircleGeometry(1.95, 48), new THREE.MeshBasicMaterial({ color: VANN, transparent: true, opacity: 0.85 }));
  sol.rotation.x = -Math.PI / 2; sol.position.y = 0.32;
  s.legg(kar, sol);
  for (const [x, z] of [[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]]) s.legg(syl(0.09, 0.09, 1, 0x8b97ad, { pos: [x, 0.75, z] }));
  s.legg(syl(RAD + 0.1, RAD + 0.1, 0.16, STAL, { pos: [0, BUNN - 0.04, 0] }), syl(RAD + 0.1, RAD + 0.1, 0.16, STAL, { pos: [0, BUNN + H + 0.12, 0] }));
  const vann = new THREE.Mesh(new THREE.CylinderGeometry(RAD - 0.05, RAD - 0.05, 1, 48), new THREE.MeshLambertMaterial({ color: VANN, transparent: true, opacity: 0.72, depthWrite: false }));
  const flate = new THREE.Mesh(new THREE.CircleGeometry(RAD - 0.05, 48), new THREE.MeshBasicMaterial({ color: 0x8fd0f7, transparent: true, opacity: 0.9 }));
  flate.rotation.x = -Math.PI / 2; vann.renderOrder = 1; flate.renderOrder = 2;
  const vegg = new THREE.Mesh(new THREE.CylinderGeometry(RAD, RAD, H, 48, 1, true), glass); vegg.position.y = BUNN + H / 2 + 0.04; vegg.renderOrder = 3;
  s.legg(vann, flate, vegg);
  // rørverk
  const rorverk = new THREE.Group();
  rorverk.add(syl(0.06, 0.06, 2.6, 0x8b97ad, { pos: [0, BUNN + 1.85, 0] }));
  for (const r of [0, 1, 2]) { const b = boks(0.75, 0.26, 0.05, 0xf0a63a, { pos: [Math.cos(r * 2.094) * 0.42, BUNN + 0.65, -Math.sin(r * 2.094) * 0.42], rot: [0.5, r * 2.094, 0, 'YXZ'] }); b.rotation.order = 'YXZ'; rorverk.add(b); }
  s.legg(rorverk, syl(0.36, 0.36, 0.7, 0xf0a63a, { pos: [0, BUNN + H + 0.55, 0] }), syl(0.44, 0.44, 0.12, 0x8b97ad, { pos: [0, BUNN + H + 0.24, 0] }));
  // rør med synlig vann
  const klar = new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false });
  const stripe = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 4; const g = c.getContext('2d'); g.fillStyle = '#2f9be0'; g.fillRect(0, 0, 64, 4); g.fillStyle = '#a9dcfb'; g.fillRect(0, 0, 20, 4); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; };
  const lagRor = (p, rep) => {
    const t = stripe(); t.repeat.x = rep;
    const inni = ror(p, 0.1, 0, { strek: false, mat: new THREE.MeshBasicMaterial({ map: t }) });
    s.legg(inni, ror(p, 0.16, 0, { mat: klar, strek: false })); return { inni, t };
  };
  const inn = lagRor([[-4.6, 4.95, 0], [-0.85, 4.95, 0], [-0.85, 4.2, 0]], 10);
  const stral = syl(0.1, 0.1, 1, 0, { strek: false, mat: new THREE.MeshBasicMaterial({ color: 0x8fd0f7 }) }); stral.position.x = -0.85; s.legg(stral);
  const utr = lagRor([[0, 1.2, 0], [0, 0.72, 0], [2.95, 0.72, 0]], 8), ut2 = lagRor([[3.15, 0.9, 0], [3.15, 2.1, 0], [4.7, 2.1, 0]], 7);
  for (const [x, y, r] of [[-3.2, 4.95, 1], [-2.2, 4.95, 1], [-0.85, 4.32, 0]]) s.legg(syl(0.22, 0.22, 0.1, STAL, { pos: [x, y, 0], rot: [0, 0, r * Math.PI / 2] }));
  // ventil
  const vHode = boks(0.62, 0.5, 0.55, 0xe4372b, { pos: [-2.7, 5.75, 0] });
  s.legg(form(new THREE.SphereGeometry(0.34, 32, 20), STAL, { pos: [-2.7, 4.95, 0] }), syl(0.07, 0.07, 0.6, 0x8b97ad, { pos: [-2.7, 5.35, 0] }), vHode);
  const spak = boks(0.5, 0.09, 0.12, 0x14213d, { pos: [-2.7, 6.06, 0], strek: false }); s.legg(spak);
  // pumpe
  const pHus = syl(0.5, 0.5, 0.42, 0x3f7fd6, { pos: [3.1, 0.72, 0], rot: [Math.PI / 2, 0, 0] });
  const hjul = new THREE.Group(); hjul.position.set(3.1, 0.72, 0.23);
  for (const r of [0, 1, 2]) hjul.add(boks(0.7, 0.1, 0.05, 0xffffff, { rot: [0, 0, r * Math.PI / 3], strek: false }));
  s.legg(pHus, hjul, syl(0.3, 0.3, 0.75, 0x3f7fd6, { pos: [3.1, 0.72, -0.6], rot: [Math.PI / 2, 0, 0] }), boks(0.9, 0.2, 1.4, 0x6f7f9c, { pos: [3.1, 0.1, -0.2] }));
  // følere
  const foler = (y) => {
    const l = form(new THREE.SphereGeometry(0.1, 20, 14), 0x9aa3b5, { pos: [2.06, y, 0.17] });
    s.legg(syl(0.12, 0.12, 0.5, STAL, { pos: [1.45, y, 0], rot: [0, 0, Math.PI / 2] }), boks(0.5, 0.36, 0.36, 0x14213d, { pos: [1.9, y, 0], strek: false }), l);
    return l;
  };
  const yN = (n) => BUNN + 0.05 + n * H * 0.97;
  const fH = foler(yN(HOY)), fL = foler(yN(LAV));
  // PLS med ledninger
  s.legg(boks(1.75, 1.35, 0.5, 0xf3f5fa, { pos: [-3.7, 2.1, 0] }), boks(1.75, 0.3, 0.54, 0x14213d, { pos: [-3.7, 2.65, 0], strek: false }), boks(0.2, 1.5, 0.2, 0x8b97ad, { pos: [-3.7, 0.72, -0.05] }));
  const lys = (rad, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshBasicMaterial()); m.position.set(-4.35 + i * 0.32, rad ? 1.72 : 2.24, 0.26); s.legg(m); return m; };
  const innLys = [0, 1, 2, 3].map((i) => lys(0, i)), utLys = [0, 1, 2].map((i) => lys(1, i));
  const kabel = (p) => { const m = ror(p, 0.035, 0, { strek: false, mat: new THREE.MeshBasicMaterial({ color: 0x14213d }) }); s.legg(m); return m; };
  const kab = {
    VENTIL: kabel([[-3.4, 2.75, -0.1], [-3.4, 5.75, -0.1], [-2.9, 5.75, -0.1]]),
    RORVERK: kabel([[-3.1, 2.75, -0.2], [-3.1, 4.45, -0.5], [-1.6, 4.55, -0.5], [-0.3, 4.75, -0.3]]),
    PUMPE: kabel([[-3, 1.6, -0.2], [-2.5, 1.6, -0.6], [-2.5, 0.42, -1.9], [3.1, 0.42, -1.9], [3.1, 0.6, -0.8]]),
    HOY: kabel([[-2.9, 2.35, -0.2], [-2.3, 2.35, -1.7], [2.35, 3.2, -1.7], [2.35, yN(HOY), 0], [2.1, yN(HOY), 0]]),
    LAV: kabel([[-2.9, 2.1, -0.2], [-2.2, 2.1, -1.7], [2.45, 1.9, -1.7], [2.45, yN(LAV), 0], [2.1, yN(LAV), 0]]),
  };
  const M = { VENTIL: s.merke('Ventil', [-2.0, 5.9, 0]), RORVERK: s.merke('Rørverk', [0.95, 4.95, 0]), PUMPE: s.merke('Pumpe', [3.1, 1.45, 0.4]), HOY: s.merke('HØY', [2.75, yN(HOY) + 0.02, 0]), LAV: s.merke('LAV', [2.8, yN(LAV) + 0.2, 0]) };
  s.merke('PLS', [-3.7, 2.66, 0.35]);
  const pa = new THREE.Color(0x17b26a), av = new THREE.Color(0xb9c0cf), rod = new THREE.Color(0xe4372b), ink = new THREE.Color(0x14213d);
  let spakV = 0;
  tegn3d = (dt) => {
    const { m } = a, pumper = m.PUMPE && a.feil !== 'pumpe' && a.niva > 0;
    const h = Math.max(0.001, a.niva * H * 0.97);
    vann.scale.y = h; vann.position.y = BUNN + 0.05 + h / 2; flate.position.y = BUNN + 0.06 + h; vann.visible = flate.visible = a.niva > 0.003;
    flate.rotation.z += dt;
    sol.visible = a.sol > 0.01; sol.scale.setScalar(Math.sqrt(a.sol) * 0.85 + 0.05);
    inn.inni.visible = stral.visible = m.VENTIL; inn.t.offset.x -= dt * 1.6;
    const topp = 4.25, bunn = flate.position.y; stral.scale.y = Math.max(0.01, topp - bunn); stral.position.y = (topp + bunn) / 2;
    utr.inni.visible = a.niva > 0.003; if (pumper) { utr.t.offset.x -= dt * 1.6; ut2.t.offset.x -= dt * 1.6; } ut2.inni.visible = pumper;
    if (m.RORVERK) rorverk.rotation.y += dt * 7;
    if (m.PUMPE && a.feil !== 'pumpe') hjul.rotation.z -= dt * 11;
    spakV += ((m.VENTIL ? 0 : Math.PI / 2) - spakV) * Math.min(1, dt * 9); spak.rotation.y = spakV;
    fH.material.color.copy(m.HOY ? pa : a.feil === 'hoy' ? rod : av); fL.material.color.copy(m.LAV ? pa : av);
    ['START', 'STOPP', 'LAV', 'HOY'].forEach((n, i) => innLys[i].material.color.copy(m[n] ? pa : av));
    ['VENTIL', 'RORVERK', 'PUMPE'].forEach((n, i) => utLys[i].material.color.copy(m[n] ? pa : av));
    for (const n in kab) { kab[n].material.color.copy(m[n] ? pa : ink); M[n].classList.toggle('paa', m[n]); }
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
