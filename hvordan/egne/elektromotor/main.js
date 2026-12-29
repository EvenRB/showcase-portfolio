// Elektromotoren. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { malt, klart, lagSnitt, lagBlekk, skygge } from '../stil.js';
import { lagMotor, steg, synkront, sakking, faser } from './logikk.js';

const $ = (id) => document.getElementById(id);
const m = lagMotor();
const HEX = ['#14213d', '#9a5a1f', '#7d8594'];
const AY = 2.35; // akselhøyde
const s = lagScene({ kamera: [4.6, 5.2, 11], mal: [0.15, 2.45, 0], bredde: 8.6, hoyde: 5.9, stil: (r) => lagBlekk(r, 4.5) });
let tegn3d = () => {};
if (s) {
  // Alt som er rundt akselen, bygges langs y og legges ned langs x. Akselenden (D-siden) er til høyre.
  const L = new THREE.Group(); L.position.y = AY; L.rotation.z = -Math.PI / 2; s.legg(L);
  const ytre = lagSnitt(-38, 74, AY), indre = lagSnitt(-24, 60, AY), V2 = THREE.Vector2;
  const nett = (geo, mat, til = L) => { const m = new THREE.Mesh(geo, mat); til.add(m); return m; };
  const dreid = (pkt, mat, til = L, seg = 96) => nett(new THREE.LatheGeometry([...pkt, pkt[0]].map((p) => new V2(...p)), seg), mat, til);
  const profil = (form, dybde, y0, mat, til = L, hull) => { if (hull) form.holes.push(...hull); const g = new THREE.ExtrudeGeometry(form, { depth: dybde, bevelEnabled: false, curveSegments: 64 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return nett(g, mat, til); };
  const kopier = (geo, mat, n, sett, til = L) => { const m = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); sett(o, i); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.frustumCulled = false; til.add(m); return m; };
  const sirkel = (r) => new THREE.Path().absarc(0, 0, r, 0, 2 * Math.PI, true);
  const rundt = (o, a, r, y) => { o.position.set(Math.sin(a) * r, y, Math.cos(a) * r); o.rotation.y = a; };
  const rund = (b, h, d, k = 0.03) => new RoundedBoxGeometry(b, h, d, 3, k);

  /* Hus: støpt mantel med kjøleribber på langs, og to lagerskjold */
  const blaa = malt('blaa', { snitt: ytre }), blaaHel = malt('blaa');
  dreid([[1.52, -1.75], [1.66, -1.75], [1.66, 1.75], [1.52, 1.75]], blaa);
  const F = new THREE.Shape(); for (let i = 0; i < 40; i++) { const a = (i / 40) * 2 * Math.PI, w = 0.022; for (const [r, d] of [[1.655, -w * 1.5], [1.86, -w], [1.86, w], [1.655, w * 1.5]]) F[i || r !== 1.655 || d > 0 ? 'lineTo' : 'moveTo'](Math.cos(a + d) * r, Math.sin(a + d) * r); }
  profil(F, 3.2, -1.6, blaa, L, [sirkel(1.56)]);
  const skjold = (r) => dreid([[0.34, r * 1.86], [0.5, r * 2.02], [0.62, r * 1.98], [0.7, r * 1.9], [1.3, r * 1.88], [1.6, r * 1.84], [1.74, r * 1.78], [1.74, r * 1.68], [1.52, r * 1.68], [1.46, r * 1.76], [0.78, r * 1.78], [0.62, r * 1.7], [0.52, r * 1.7], [0.52, r * 1.86]].map(([a, b]) => [a, b]), blaa);
  skjold(1); skjold(-1);
  kopier(new THREE.CylinderGeometry(0.075, 0.075, 0.1, 6), malt('stal', { snitt: ytre }), 8, (o, i) => rundt(o, (i % 4) * Math.PI / 2 + Math.PI / 4, 1.62, i < 4 ? 1.86 : -1.86));

  /* Stator: blikkpakke med 24 spor og kobber i sporene */
  const S = new THREE.Shape().absarc(0, 0, 1.52, 0, 2 * Math.PI, false), H = new THREE.Path();
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI, p = (r, d) => [Math.cos(a + d) * r, Math.sin(a + d) * r]; const pk = [p(0.93, -0.125), p(0.93, -0.03), p(0.99, -0.03), p(1.02, -0.075), p(1.3, -0.082), p(1.3, 0.082), p(1.02, 0.075), p(0.99, 0.03), p(0.93, 0.03), p(0.93, 0.125)]; pk.forEach((q, j) => H[i || j ? 'lineTo' : 'moveTo'](...q)); } H.closePath(); S.holes.push(H);
  profil(S, 2.1, -1.05, malt('blikk', { snitt: indre, ribber: [-1.05, 1.05, 0.06, 0.4], kutt: '#a9abc2' }));
  // Spolene: tre faser, hver med to grupper på motsatt side. Fargen på båndet er lederfargen.
  const FASE = ['svart', 'brun', 'graa'], kobber = [0, 1, 2].map(() => [malt('kobber', { snitt: indre }), malt('kobber', { snitt: indre })]);
  const vinkel = (k) => (k * Math.PI) / 3; // seks grupper: U, -W, V, -U, W, -V
  const gruppe = [0, 2, 1, 0, 2, 1], tegnV = [1, -1, 1, -1, 1, -1];
  for (let k = 0; k < 6; k++) {
    const mt = kobber[gruppe[k]][k > 2 ? 1 : 0], a0 = Math.PI / 2 - vinkel(k); // vinkel fra «opp» når motoren ses fra akselenden
    for (let j = 0; j < 4; j++) { const a = a0 + (j - 1.5) * (Math.PI / 12) ; const r = 1.16; kopier(rund(0.15, 2.3, 0.22, 0.04), mt, 1, (o) => rundt(o, a + Math.PI / 2 - Math.PI / 2, r, 0)); }
    for (const e of [-1, 1]) for (let j = 0; j < 4; j++) {
      const pk = []; for (let i = 0; i <= 30; i++) { const t = i / 30, a = a0 + (t - 0.5) * (1.02 + j * 0.13), bue = Math.sin(t * Math.PI); pk.push(new THREE.Vector3(Math.sin(a) * (1.02 + j * 0.085), e * (1.08 + 0.36 * Math.pow(bue, 0.6) - (j % 2) * 0.05), Math.cos(a) * (1.02 + j * 0.085))); }
      nett(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pk), 48, 0.062, 10), mt);
    }
    for (const e of [-1, 1]) for (const d of [-0.2, 0.2]) { const b = nett(rund(0.16, 0.14, 0.46, 0.05), malt(FASE[gruppe[k]], { snitt: indre })); rundt(b, a0 + d, 1.15, e * 1.41); }
  }
  // Magnetfeltet i luftspalten: en rød nordpol og en blå sørpol som går rundt utenpå rotoren
  const felt = new THREE.Group(); L.add(felt);
  const poler = [0, Math.PI].map((a, i) => { const mt = klart(i ? '#2f78ff' : '#ff3b2a', 0.5, 0), g = new THREE.CylinderGeometry(0.915, 0.915, 2.04, 40, 1, true, a - 0.85, 1.7); const q = nett(g, mt, felt); q.renderOrder = 3; return mt; });

  /* Rotor med kortslutningsvikling, aksel, lagre og vifte */
  const R = new THREE.Group(); L.add(R);
  dreid([[0.3, -1.05], [0.86, -1.05], [0.86, 1.05], [0.3, 1.05]], malt('blikk', { ribber: [-1.05, 1.05, 0.06, 0.35], farge: '#b1b4cc' }), R);
  { const pk = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * 2 * Math.PI, t = new THREE.CatmullRomCurve3([-1.06, -0.5, 0, 0.5, 1.06].map((y) => new THREE.Vector3(Math.sin(a + y * 0.16) * 0.845, y, Math.cos(a + y * 0.16) * 0.845))); nett(new THREE.TubeGeometry(t, 14, 0.052, 8), pk[0] ??= malt('aluminium'), R); } }
  for (const e of [-1, 1]) { dreid([[0.56, e * 1.05], [0.88, e * 1.05], [0.88, e * 1.22], [0.84, e * 1.26], [0.56, e * 1.26]], malt('aluminium'), R); kopier(rund(0.05, 0.2, 0.24, 0.02), malt('aluminium'), 10, (o, i) => rundt(o, (i / 10) * 2 * Math.PI, 0.72, e * 1.34), R); }
  dreid([[0, -2.75], [0.2, -2.75], [0.24, -2.7], [0.24, -1.9], [0.3, -1.88], [0.36, -1.5], [0.36, 1.5], [0.3, 1.88], [0.3, 2.1], [0.27, 2.12], [0.27, 3.25], [0.23, 3.3], [0, 3.3]], malt('aksel'), R, 64);
  const kile = nett(rund(0.1, 0.62, 0.1, 0.03), malt('messing'), R); kile.position.set(0, 2.45, 0.27);
  for (const e of [-1, 1]) { // kulelager
    dreid([[0.3, e * 1.68], [0.37, e * 1.68], [0.37, e * 1.88], [0.3, e * 1.88]], malt('krom', { snitt: indre })); dreid([[0.46, e * 1.68], [0.53, e * 1.68], [0.53, e * 1.88], [0.46, e * 1.88]], malt('krom', { snitt: indre }));
    kopier(new THREE.SphereGeometry(0.07, 20, 14), malt('polert', { snitt: indre }), 11, (o, i) => rundt(o, (i / 11) * 2 * Math.PI, 0.415, e * 1.78));
  }
  dreid([[0.22, -2.62], [0.42, -2.62], [0.46, -2.3], [0.22, -2.3]], malt('svart'), R); kopier(rund(0.045, 0.4, 0.95, 0.02), malt('svart'), 9, (o, i) => rundt(o, (i / 9) * 2 * Math.PI, 0.86, -2.45), R);
  // viftedeksel med rist
  const deksel = malt('graa', { snitt: ytre }); dreid([[1.7, -1.8], [1.78, -1.8], [1.78, -2.75], [1.66, -2.92], [1.3, -2.95], [1.3, -2.88], [1.62, -2.85], [1.7, -2.7]], deksel);
  for (const r of [0.35, 0.6, 0.85, 1.1]) dreid([[r, -2.95], [r + 0.07, -2.95], [r + 0.07, -2.88], [r, -2.88]], deksel); kopier(rund(1.3, 0.06, 0.07, 0.02), deksel, 6, (o, i) => { const a = (i / 6) * 2 * Math.PI; o.position.set(Math.cos(a) * 0.68, -2.92, Math.sin(a) * 0.68); o.rotation.y = -a; });

  /* Last: skive med bremsekloss, som viser hvor hardt motoren må jobbe */
  dreid([[0.27, 2.62], [0.5, 2.62], [0.5, 2.78], [1.02, 2.78], [1.05, 2.8], [1.05, 2.9], [1.02, 2.92], [0.5, 2.92], [0.5, 3.12], [0.27, 3.12]], malt('gul'), R);
  kopier(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 16), malt('stal'), 4, (o, i) => rundt(o, (i / 4) * 2 * Math.PI, 0.39, 2.95), R); kopier(rund(0.12, 0.03, 0.4, 0.01), malt('svart'), 3, (o, i) => rundt(o, (i / 3) * 2 * Math.PI, 0.78, 2.93), R);
  const bakke = [-1, 1].map((e) => { const m = new THREE.Mesh(rund(0.16, 0.5, 0.6, 0.05), malt('roed')); s.legg(m); m.userData.e = e; return m; }); const bro = new THREE.Mesh(rund(0.72, 0.6, 0.22, 0.08), malt('roed')); bro.position.set(2.85, AY, -1.2); s.legg(bro);
  s.legg(new THREE.Mesh(rund(0.26, AY, 0.3, 0.06), malt('graa'))).position.set(2.85, AY / 2 - 0.05, -1.24);

  /* Føtter, koblingsboks, løfteøye og merkeskilt */
  for (const x of [-1.05, 1.05]) for (const z of [-1.2, 1.2]) { const f = new THREE.Shape(); f.moveTo(-0.5, 0); f.lineTo(0.5, 0); f.lineTo(0.5, 0.16); f.lineTo(0.05, 0.22); f.lineTo(-0.16, 1.3); f.lineTo(-0.5, 1.2); f.closePath(); const g = new THREE.ExtrudeGeometry(f, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); g.translate(0, 0, -0.25); g.rotateY(z > 0 ? -Math.PI / 2 : Math.PI / 2); const m = new THREE.Mesh(g, blaaHel); m.position.set(x, 0.03, z * 1.12); s.legg(m); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 6), malt('stal')); b.position.set(x, 0.27, z * 1.12 + Math.sign(z) * 0.26); s.legg(b); }
  const boks2 = new THREE.Group(); boks2.position.set(0.1, AY + 1.93, -0.32); s.legg(boks2);
  const inn = (geo, rolle, x, y, z, til = boks2) => { const m = new THREE.Mesh(geo, typeof rolle === 'string' ? malt(rolle) : rolle); m.position.set(x, y, z); til.add(m); return m; };
  inn(rund(1.5, 0.16, 1.15, 0.06), 'blaa', 0, 0, 0); for (const [x, z, a, b] of [[0, 0.54, 1.5, 0.08], [0, -0.54, 1.5, 0.08], [0.71, 0, 0.08, 1.1], [-0.71, 0, 0.08, 1.1]]) inn(rund(a, z > 0 ? 0.2 : 0.46, b, 0.03), 'blaa', x, z > 0 ? 0.16 : 0.28, z);
  inn(rund(1.1, 0.12, 0.72, 0.03), 'svart', 0, 0.14, 0);
  ['U1', 'V1', 'W1'].forEach((n, i) => { const x = (i - 1) * 0.36; for (const z of [-0.18, 0.18]) { inn(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 16), 'messing', x, 0.3, z); inn(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 6), 'messing', x, 0.27, z); } });
  inn(rund(0.86, 0.035, 0.12, 0.015), 'kobber', 0, 0.35, -0.18);
  const led = ['svart', 'brun', 'graa'].map((r, i) => { const x = (i - 1) * 0.36, mt = malt(r, r === 'svart' ? { farge: '#6d6b7a' } : {}); const k = new THREE.CatmullRomCurve3([[x, 0.36, 0.18], [x, 0.5, 0.36], [x * 0.5 + 0.35, 0.42, 0.42], [0.95, 0.3, 0.1 + (i - 1) * 0.1], [1.35, 0.26, (i - 1) * 0.03]].map((p) => new THREE.Vector3(...p))); boks2.add(new THREE.Mesh(new THREE.TubeGeometry(k, 40, 0.045, 10), mt)); return mt; });
  { const m = inn(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 6), 'svart', 0.85, 0.26, 0); m.rotation.z = Math.PI / 2; const h = inn(new THREE.CylinderGeometry(0.14, 0.17, 0.2, 24), 'svart', 1.05, 0.26, 0); h.rotation.z = -Math.PI / 2; const k = new THREE.CatmullRomCurve3([[1.1, 0.26, 0], [1.6, 0.2, -0.15], [1.95, -0.3, -0.7], [1.95, -1.6, -1.5], [1.7, -3.3, -1.9], [0.9, -4.15, -2.3], [-0.8, -4.18, -2.9]].map((p) => new THREE.Vector3(...p))); boks2.add(new THREE.Mesh(new THREE.TubeGeometry(k, 50, 0.11, 14), malt('gummi'))); }
  const oye = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 14, 40), malt('stal')); oye.position.set(-1.2, AY + 2.0, -0.3); oye.rotation.y = 0.4; s.legg(oye);
  s.legg(skygge(9.5, 5.4)).position.y = 0.005;

  s.merke('Koblingsboks', [0.1, AY + 2.75, -0.3]); s.merke('Stator', [-1.0, AY - 0.95, 1.6], 'bred'); s.merke('Rotor', [0.1, AY + 0.35, 1.1]); s.merke('Vifte', [-2.45, AY + 1.25, 0.9]); s.merke('Kulelager', [1.95, AY + 1.0, 0.7], 'bred'); s.merke('Aksel', [3.45, AY + 0.45, 0.2], 'bred'); s.merke('Last', [2.85, AY - 1.35, 0.6]);
  tegn3d = () => {
    const I = faser(m);
    for (let f = 0; f < 3; f++) { for (let h = 0; h < 2; h++) kobber[f][h].glo(Math.abs(I[f]) * 0.85, '#ffb52e'); led[f].glo(Math.abs(I[f]) * 0.2, '#ffb52e'); }
    // nordpolen peker mot vinkelen felt, med klokka sett fra akselenden
    const styrke = m.pa ? (m.faseUt ? Math.cos(m.felt) * 0.87 : 1) : 0, retning = m.faseUt ? -Math.PI / 6 : m.felt;
    felt.rotation.y = Math.PI / 2 - retning; felt.visible = m.pa; poler.forEach((q, i) => { const b = i ? -styrke : styrke; q.color.set(b > 0 ? '#ff3b2a' : '#2f78ff'); q.uniforms.body.value = 0.55 * Math.abs(b); });
    R.rotation.y = -m.vinkel;
    bakke.forEach((b) => { const e = b.userData.e; b.position.set(2.85 + e * (0.17 + (m.last > 0 ? 0 : 0.1) + Math.max(0, 0.03 - m.last * 0.01)), AY, -0.86); });
    s.tegn();
  };
}
const g = graf('graf', { x: [0, 40, 10], y: [-1, 1, 1], xt: 'Tid (tusendels sekund)', yt: 'Strøm', h: 190 });
g.lag.innerHTML = HEX.map((h) => `<path class="strek" style="stroke:${h}"/>`).join('') + '<path id="na" style="stroke:#e4372b;stroke-width:3"/>';
const linjer = [...g.lag.children];
const status = lagStatus();
function tekst() {
  const n = Math.abs(m.n), ns = synkront(m.f);
  if (!m.pa) return n > 5 ? ['Strømmen er av. Motoren ruller ut.'] : ['Motoren står. Trykk Start.'];
  if (m.faseUt) return n < 5 ? ['Motoren brummer, men står stille. Med to faser svinger feltet bare fram og tilbake.', 1] : ['En fase mangler. Motoren går videre, men er svakere og blir varm.', 1];
  if (n < 5) return ['Motoren står fast. Lasten er for tung, og strømmen blir farlig høy.', 1];
  if (n < ns * 0.8) return m.last > 2.4 ? ['Lasten er for tung. Rotoren mister taket i feltet.', 1] : ['Motoren er på vei opp. Nå trekker den mye strøm.'];
  return [`Motoren går. Rotoren ligger ${norsk(ns - n, 0)} omdreininger i minuttet bak feltet.`];
}
const vis = () => {
  const ns = synkront(m.f), T = 1000 / m.f;
  $('ns').textContent = `${m.pa ? norsk(ns, 0) : 0} o/min`; $('n').textContent = `${norsk(Math.abs(m.n), 0)} o/min`; $('s').textContent = m.pa && !m.faseUt ? `${norsk(Math.max(0, sakking(m)) * 100)} %` : '–';
  for (let k = 0; k < 3; k++) { const p = []; for (let t = 0; t <= 40; t += 0.5) { const v = (2 * Math.PI * t) / T; p.push([t, !m.pa || (m.faseUt && k === 2) ? 0 : m.faseUt && k === 1 ? -Math.cos(v) : Math.cos(v - ((m.retning * k) * 2 * Math.PI) / 3)]); } linjer[k].setAttribute('d', g.sti(p)); }
  const na = ((((m.felt * m.retning) / (2 * Math.PI)) % 1) + 1) % 1 * T; linjer[3].setAttribute('d', m.pa ? `M${g.X(na)} ${g.Y(1)}V${g.Y(-1)}` : '');
  $('pa').textContent = m.pa ? 'Stopp' : 'Start'; status(tekst()); tegn3d();
};
skyver('f', 50, (v) => { m.f = v; }); skyver('last', 100, (v) => { m.last = v / 100; });
$('pa').onclick = () => { m.pa = !m.pa; };
$('bytt').onclick = () => { m.retning *= -1; trykk($('bytt'), m.retning < 0); };
$('fase').onclick = () => { m.faseUt = !m.faseUt; trykk($('fase'), m.faseUt); };
kjor((dt) => steg(m, dt), vis);
