// Fotosyntese i en tomatplante. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skyver, lagStatus, trykk, graf } from '../felles.js';
import { malt, klart, glass, lagBlekk, snittY, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, kule, dreid, slange, kopier } from '../deler.js';
import { netto, bremse, pust } from './logikk.js';

const $ = (id) => document.getElementById(id);
const v = { L: 900, C: 420, T: 22 };
const STEDER = [[80, 420, 15], [1300, 420, 24], [220, 1000, 21], [0, 420, 14]];
const s = lagScene({ kamera: [1.6, 4.4, 14], mal: [0.35, 3.05, 0], bredde: 9.7, hoyde: 7.7, stil: (r) => lagBlekk(r, 5) });
let tegn3d = () => {};
if (s) {
  const S = s.scene, PI = Math.PI, PX = -2.45, tilf = (i, k = 1) => { const q = Math.sin(i * 91.7 + k * 47.3) * 4375.85; return q - Math.floor(q); };
  /* potte, åpnet så du ser røttene */
  const kutt = snittY(-60, 48, PX);
  dreid([[0, 0.12], [0.62, 0.12], [0.66, 0.18], [0.86, 1.02], [0.98, 1.02], [1.0, 1.3], [0.9, 1.32], [0.78, 1.1], [0.57, 0.24], [0, 0.24]], malt('brun', { farge: '#ee9a6c', snitt: kutt, kutt: '#d97f50' }), S, [PX, 0, 0]); dreid([[0, 0], [0.86, 0], [0.95, 0.14], [0.89, 0.15], [0.82, 0.07], [0, 0.07]], malt('brun', { farge: '#ee9a6c' }), S, [PX, 0, 0]);
  dreid([[0, 0.25], [0.565, 0.25], [0.77, 1.12], [0.4, 1.17], [0, 1.2]], malt('brun', { farge: '#8d6a52', snitt: kutt, kutt: '#6d4d39' }), S, [PX, 0, 0]);
  for (let i = 0; i < 15; i++) { const a = -1.0 + (i / 14) * 1.75, l = 0.35 + tilf(i) * 0.55, d = 0.25 + tilf(i, 2) * 0.6, p = [[PX, 1.15, 0.04]]; for (let n = 1; n <= 4; n++) { const f = n / 4, r = l * f * (0.72 - 0.25 * f * d); p.push([PX + Math.sin(a + (tilf(i * 5 + n) - 0.5) * 0.4) * r, 1.15 - d * f * 1.05, 0.04 + Math.cos(a) * r]); } slange(p, 0.02 - (i % 3) * 0.004, 'keramikk', S, 30); if (i % 2) slange([p[2], [p[2][0] + 0.1 * (i % 4 ? 1 : -1), p[2][1] - 0.12, p[2][2] + 0.05], [p[2][0] + 0.13 * (i % 4 ? 1 : -1), p[2][1] - 0.27, p[2][2] + 0.03]], 0.01, 'keramikk', S, 16); }
  kopier(kule(0.03), malt('brun', { farge: '#a98268' }), 40, (o, i) => { const a = 0.9 + tilf(i) * 4.2, r = Math.sqrt(tilf(i, 3)) * 0.74; o.position.set(PX + Math.sin(a) * r, 1.17, Math.cos(a) * r); o.scale.setScalar(0.5 + tilf(i, 4)); }, S);
  /* stengel, pinne og blader */
  const gron = malt('groenn', { farge: '#86b86a' }), stengel = new THREE.CatmullRomCurve3([[PX, 1.1, 0], [PX + 0.06, 2.1, 0.02], [PX - 0.05, 3.2, 0], [PX + 0.03, 4.3, 0.02], [PX, 5.0, 0]].map((p) => new THREE.Vector3(...p))); nett(new THREE.TubeGeometry(stengel, 80, 0.062, 14), gron, S);
  nett(syl(0.035, 0.035, 4.1, 14), 'tre', S, [PX - 0.16, 3.15, -0.12]); for (const y of [2.0, 3.1, 4.2]) nett(new THREE.TorusGeometry(0.15, 0.014, 8, 30), 'hvit', S, [PX - 0.07, y, -0.05], [PI / 2, 0, 0]);
  const blad = () => { const P = [], I = [], nx = 8, ny = 24; for (let j = 0; j <= ny; j++) { const y = j / ny, tann = 1 + 0.14 * (1 - ((y * 5.5) % 1)) * (y > 0.08 && y < 0.95 ? 1 : 0), w = 0.33 * Math.sin(PI * y ** 0.72) ** 0.85 * tann; for (let i = 0; i <= nx; i++) { const u = (i / nx) * 2 - 1; P.push(u * w, y * (1 - 0.06 * Math.abs(u)), Math.abs(u) * w * 0.42 - y * y * 0.26 + 0.018 * Math.sin(y * 30) * Math.abs(u)); } } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = j * (nx + 1) + i; I.push(q, q + 1, q + nx + 2, q, q + nx + 2, q + nx + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const bladmat = malt('groenn', { farge: '#7cc062', dobbel: 1 }), smaa = [], bladholder = gruppe(S); let spiss = null;
  [[1.75, 0.5, 0.95], [2.15, 2.9, 1.0], [2.6, 5.05, 1.05], [2.95, 1.15, 1.1], [3.35, 3.6, 1.05], [3.75, 5.6, 1.0], [4.1, 0.75, 0.9], [4.45, 2.7, 0.75], [4.72, 4.7, 0.6], [4.95, 0.9, 0.45]].forEach(([y, a, k], n) => {
    const q = stengel.getPointAt(Math.min(1, (y - 1.1) / 3.95)), g = gruppe(bladholder, [q.x, y, q.z], [0, a, 0]); g.scale.setScalar(k); const st = new THREE.CatmullRomCurve3([[0, 0, 0], [0, 0.24, 0.35], [0, 0.32, 0.8], [0, 0.18, 1.2]].map((p) => new THREE.Vector3(...p))); nett(new THREE.TubeGeometry(st, 24, 0.024, 8), gron, g);
    const sett = (t, vri, str) => { const p = st.getPointAt(t), ta = st.getTangentAt(t), o = new THREE.Object3D(); o.position.copy(p); o.rotation.set(PI / 2 + Math.atan2(-ta.y, ta.z) * 0.6 + 0.62, 0, 0); const i = new THREE.Object3D(); i.rotation.z = vri; i.scale.setScalar(str * 1.4); o.add(i); g.add(o); smaa.push(i); return i; };
    for (const [t, str] of [[0.42, 0.42], [0.7, 0.52]]) for (const e of [-1, 1]) sett(t, e * 1.05, str); const e = sett(0.97, 0, 0.72); if (n === 3) spiss = e;
  });
  bladholder.updateMatrixWorld(true); { const m = new THREE.InstancedMesh(blad(), bladmat, smaa.length); smaa.forEach((o, i) => m.setMatrixAt(i, o.matrixWorld)); m.frustumCulled = false; S.add(m); }
  const fraBlad = new THREE.Vector3(0, 0.6, 0).applyMatrix4(spiss.matrixWorld);
  /* tomater i klase */
  slange([[PX, 2.75, 0.03], [PX - 0.3, 2.85, 0.4], [PX - 0.45, 2.6, 0.62], [PX - 0.4, 2.0, 0.7]], 0.022, gron, S, 40);
  [[-0.62, 2.42, 0.62, 0.2, '#ff8f7e'], [-0.22, 2.25, 0.78, 0.21, '#ff8f7e'], [-0.55, 1.95, 0.72, 0.19, '#ffb46a'], [-0.22, 1.75, 0.8, 0.15, '#a9cf7c']].forEach(([x, y, z, r, f]) => { const g = gruppe(S, [PX + x, y, z]); const k = nett(kule(r), malt('roed', { farge: f }), g); k.scale.y = 0.88; for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI, q = nett(new THREE.ConeGeometry(0.028, r * 0.95, 6), gron, g, [Math.sin(a) * r * 0.42, r * 0.86, Math.cos(a) * r * 0.42]); q.rotation.set(Math.cos(a) * 1.75, 0, -Math.sin(a) * 1.75); } nett(syl(0.018, 0.018, 0.16, 8), gron, g, [0, r, 0]); });
  /* vekstlampe */
  const LY = 6.35; nett(rund(2.5, 0.13, 0.85, 0.03), 'aluminium', S, [PX, LY, 0]); kopier(rund(0.02, 0.2, 0.75, 0.004), 'aluminium', 30, (o, i) => o.position.set(PX - 1.12 + i * 0.077, LY + 0.15, 0), S); const led = malt('hvit'); kopier(syl(0.055, 0.055, 0.05, 16), led, 36, (o, i) => o.position.set(PX - 1.1 + (i % 12) * 0.2, LY - 0.08, -0.28 + Math.floor(i / 12) * 0.28), S); for (const x of [-1, 1]) nett(syl(0.012, 0.012, 1, 6), 'stal', S, [PX + x, LY + 0.6, 0]);
  const kjegle = klart('#ffe98a', 0.17, 0), kj = nett(new THREE.CylinderGeometry(1.05, 1.75, LY - 0.35, 40, 1, true), kjegle, S, [PX, (LY + 0.2) / 2, 0]); kj.renderOrder = 8; kj.scale.z = 0.7;
  /* bit av bladet, forstørret */
  const LX = 2.35, BX = 1.95, BZ = 0.62, L = gruppe(S, [LX, 0, 0]), vegg = glass('#a8d67e', 0.3), blek = glass('#cfe3a8', 0.34), korn = malt('groenn', { farge: '#5fae49' }), celle = [];
  nett(rund(2 * BX, 0.06, 2 * BZ, 0.02), klart('#e9e2a0', 0.6, 0.3), L, [0, 4.98, 0]).renderOrder = 7;
  const rad = (y, h, til) => { const l = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const x = -BX + 0.325 + i * 0.65 + (k ? 0.12 : 0); if (til(x)) l.push([Math.min(BX - 0.3, x), y, k ? -0.31 : 0.31]); } kopier(new THREE.CapsuleGeometry(0.5, 0.0001, 8, 24), blek, l.length, (o, i) => { o.position.set(...l[i]); o.scale.set(0.63, h * 1.0, 0.6); }, L).renderOrder = 6; };
  rad(4.79, 0.34, () => true); const SP = [-0.95, 1.0]; rad(1.42, 0.32, (x) => SP.every((q) => Math.abs(q - x) > 0.36));
  // palisadeceller og svampceller med grønnkorn
  for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) celle.push({ p: [-BX + 0.25 + i * 0.49 + (k ? 0.1 : 0) - (i > 6 && k ? 0.1 : 0), 4.0, k ? -0.32 : 0.3], r: 0.225, h: 0.62 });
  const nPal = celle.length; [[-1.62, 2.85, 0.3], [-1.05, 3.05, 0.2], [-1.5, 2.25, 0.25], [-0.72, 2.5, 0.35], [-1.72, 1.82, 0.05], [-0.42, 1.92, 0.3], [0.72, 2.95, 0.3], [1.28, 3.05, 0.2], [1.68, 2.72, 0.3], [1.02, 2.38, 0.3], [1.6, 2.12, 0.2], [0.45, 1.9, 0.3], [-1.1, 2.75, -0.35], [1.0, 2.7, -0.35], [-0.6, 3.0, -0.3], [1.45, 1.78, -0.2]].forEach((p, i) => celle.push({ p, r: 0.24 + tilf(i, 6) * 0.05, h: 0.06 + 0.1 * tilf(i, 8), v: tilf(i, 9) * 3 }));
  celle.forEach(({ p, r, h, v: vr = 0 }) => { const o = nett(new THREE.CapsuleGeometry(r, h, 12, 28), vegg, L, p, [0, 0, vr]); o.renderOrder = 6; });
  const kr = []; celle.forEach(({ p, r, h, v: vr = 0 }, c) => { const n = c < nPal ? 15 : 7; for (let i = 0; i < n; i++) { const a = i * 2.4 + c, t = (i + 0.5) / n - 0.5, H = t * (h + r * 1.1), R = r * 0.74 * Math.sqrt(Math.max(0.15, 1 - Math.max(0, (Math.abs(H) - h / 2) / r) ** 2)); const x = Math.sin(a) * R, z = Math.cos(a) * R; kr.push([p[0] + x * Math.cos(vr) - H * Math.sin(vr), p[1] + x * Math.sin(vr) + H * Math.cos(vr), p[2] + z, a, c < nPal ? 1 : 0.85]); } });
  kopier(kule(0.066), korn, kr.length, (o, i) => { const [x, y, z, a, k] = kr[i]; o.position.set(x, y, z); o.rotation.y = a; o.scale.set(1.0 * k, 1.35 * k, 0.55 * k); }, L);
  // bladnerve: vannrør (blå) og sukkerrør (gule)
  const VY = 2.55; nett(syl(0.46, 0.46, 2 * BZ - 0.02, 48), malt('groenn', { farge: '#cfe0a6' }), L, [0.05, VY, 0], [PI / 2, 0, 0]); for (const [x, y, r, m] of [[-0.12, 0.2, 0.13, 'blaa'], [0.18, 0.22, 0.115, 'blaa'], [0.03, 0.02, 0.1, 'blaa'], [-0.24, -0.04, 0.075, 'blaa'], [-0.15, -0.24, 0.085, 'gul'], [0.05, -0.27, 0.095, 'gul'], [0.24, -0.18, 0.08, 'gul'], [0.29, 0.02, 0.06, 'gul']]) { nett(new THREE.TorusGeometry(r, 0.024, 10, 30), m, L, [0.05 + x, VY + y, BZ + 0.01]); nett(new THREE.CircleGeometry(r, 28), malt(m, { farge: m === 'blaa' ? '#4f7fd0' : '#e0a92e' }), L, [0.05 + x, VY + y, BZ + 0.004]); }
  // spalteåpninger med lukkeceller
  const lukke = SP.map((x) => [-1, 1].map((e) => { const g = gruppe(L, [x, 1.42, 0]); nett(new THREE.CapsuleGeometry(0.15, 2 * BZ - 0.42, 12, 28), malt('groenn', { farge: '#8fcb6c' }), g, [e * 0.13, 0, 0], [PI / 2, 0, 0]); kopier(kule(0.05), korn, 5, (o, i) => { const a = 0.6 + i * 1.25; o.position.set(e * 0.13 + Math.cos(a) * 0.085, Math.sin(a) * 0.085, BZ - 0.09); o.scale.set(1, 1.2, 0.5); }, g); return { g, e, x }; })).flat();
  // ramme og streker fra bladet
  [-1, 1].forEach((e) => { const a = fraBlad, b = new THREE.Vector3(LX - BX, e > 0 ? 5.0 : 1.3, BZ), o = nett(syl(0.014, 0.014, a.distanceTo(b), 8), 'svart', S); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); o.userData.utenBlekk = true; }); nett(new THREE.TorusGeometry(0.17, 0.018, 8, 36), 'svart', S, fraBlad.toArray());
  /* molekyler: karbon svart, oksygen rødt, hydrogen hvitt */
  const at = { C: malt('svart', { farge: '#6d6b78' }), O: malt('roed'), H: malt('hvit') }, kg = kule(1), mol = (d) => { const g = gruppe(S); for (const [t, r, x, y] of d) nett(kg, at[t], g, [x, y, 0]).scale.setScalar(r); return g; };
  const co2 = Array.from({ length: 8 }, () => mol([['C', 0.085, 0, 0], ['O', 0.075, 0.12, 0], ['O', 0.075, -0.12, 0]])), o2 = Array.from({ length: 8 }, () => mol([['O', 0.075, 0.06, 0], ['O', 0.075, -0.06, 0]])), h2o = Array.from({ length: 9 }, () => mol([['O', 0.07, 0, 0], ['H', 0.042, 0.06, 0.055], ['H', 0.042, -0.06, 0.055]])), sukker = Array.from({ length: 8 }, () => { const m = nett(syl(0.1, 0.1, 0.05, 6), 'gul', S); return m; });
  const V3 = (x, y, z = 0.75) => new THREE.Vector3(x, y, z), vei = (...p) => new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0.5), gass = SP.flatMap((x, i) => { const X = LX + x, e = i ? 1 : -1; return [vei(V3(X + e * 0.55, 0.25, 0.4), V3(X + 0.05, 0.95, 0.1), V3(X, 1.45, 0.05), V3(X - e * 0.02, 2.1, 0.55), V3(X - e * 0.3, 3.35, 0.72), V3(X - e * 0.3, 3.95, 0.72)), vei(V3(X - e * 0.45, 0.25, 0.4), V3(X - 0.05, 0.95, 0.1), V3(X, 1.45, 0.05), V3(X + e * 0.22, 2.1, 0.55), V3(X + e * 0.42, 3.35, 0.72), V3(X + e * 0.42, 4.1, 0.72))]; });
  const inV = [gass[0], gass[2]], utV = [gass[1], gass[3]], vannV = [-1, 1].map((e) => vei(V3(LX + 0.05 + e * 0.1, VY + 0.2, 0.75), V3(LX + e * 0.35, 3.2, 0.78), V3(LX + e * 0.6, 3.75, 0.72))), sukV = [-1, 1].map((e) => vei(V3(LX + e * 0.95, 4.15, 0.74), V3(LX + e * 0.5, 3.35, 0.8), V3(LX + 0.05 + e * 0.12, VY - 0.2, 0.76)));
  S.add(skygge(5, 3.4)); S.children.at(-1).position.set(PX, 0.004, 0); const m2 = skygge(4.6, 2); m2.position.set(LX, 0.004, 0); S.add(m2);
  const mC = s.merke('CO₂', [0, 0, 0]), mO = s.merke('O₂', [0, 0, 0]); s.merke('Overhud', [LX - 1.35, 5.3, 0.4]); s.merke('Grønnkorn', [LX + 1.6, 3.44, 0.8]); s.merke('Bladnerve', [LX + 0.05, VY - 0.68, 0.8]); s.merke('Spalteåpning', [LX - 0.95, 0.98, 0.6], 'bred'); s.merke('Vann opp', [PX + 1.05, 1.62, 0.5]); s.merke('Røtter', [PX + 1.15, 0.6, 0.6]);
  let t = 0, f = 0, aapen = 1; const c = new THREE.Color(), natfarge = new THREE.Color('#9aa0c4'), hvit = new THREE.Color('#ffffff');
  tegn3d = (dt) => {
    const n = netto(v.L, v.C, v.T), br = n + pust(v.T); f += ((Math.abs(n) / 30) * 0.4 + 0.04) * dt; t += (br / 30) * dt * 0.45;
    const natt = n < 0, tett = Math.min(1, Math.abs(n) / 14 + 0.15), lag = (l, vv, fr, ut) => l.forEach((m, i) => { const p = (f + i / l.length + fr) % 1; m.visible = i / l.length < tett; if (m.visible) { vv[i % 2].getPointAt(ut ? 1 - p : p, m.position); m.rotation.z = f * 4 + i; } });
    lag(co2, natt ? utV : inV, 0, natt); lag(o2, natt ? inV : utV, 0.06, !natt);
    h2o.forEach((m, i) => { m.visible = br > 0.5; if (i < 5) { const p = (t + i / 5) % 1; stengel.getPointAt(p, m.position); m.position.z += 0.13; m.position.x += 0.04; m.scale.setScalar(0.85); } else vannV[i % 2].getPointAt((t * 1.6 + i / 4) % 1, m.position); });
    sukker.forEach((m, i) => { m.visible = br > 0.5; if (i < 4) { const p = (t * 0.6 + i / 4) % 1; stengel.getPointAt(1 - p, m.position); m.position.z += 0.13; m.position.x -= 0.09; m.scale.setScalar(0.8); } else sukV[i % 2].getPointAt((t * 1.2 + i / 4) % 1, m.position); m.rotation.set(PI / 2 - 0.3, t * 2, 0); });
    s.flytt(natt ? mO : mC)(LX + 0.2, 0.42, 0.6); s.flytt(natt ? mC : mO)(LX + 1.55, 0.42, 0.6); mC.textContent = natt ? 'CO₂ ut' : 'CO₂ inn'; mO.textContent = natt ? 'O₂ inn' : 'O₂ ut';
    aapen += ((v.L < 20 ? 0.12 : 1) - aapen) * Math.min(1, dt * 2); lukke.forEach(({ g, e, x }) => { g.position.x = x + e * (0.035 + aapen * 0.09); });
    const l = Math.min(1, v.L / 900), mork = 1 - Math.min(1, v.L / 150); led.glo(v.L > 0 ? 0.35 + 0.65 * Math.sqrt(l) : 0, '#fff0a0'); kjegle.uniforms.body.value = 0.2 * Math.sqrt(l); kj.visible = v.L > 0; s.scene.background?.copy(c.copy(hvit).lerp(natfarge, mork)); korn.glo(br > 0.5 ? 0.22 * Math.min(1, br / 20) : 0, '#8fe85c');
    bladmat.color.set('#7cc062').lerp(c.set(v.T > 36 ? '#d6c04c' : '#6fae9c'), v.T > 36 ? (v.T - 36) / 9 : v.T < 8 ? (8 - v.T) / 12 : 0);
    s.tegn();
  };
}
let akse = 'L', g;
const AKSER = { L: { x: [0, 1500, 500], xt: 'Lys (µmol/m²s)', av: (x) => netto(x, v.C, v.T) }, C: { x: [0, 1500, 500], xt: 'CO₂ (ppm)', av: (x) => netto(v.L, x, v.T) }, T: { x: [0, 45, 15], xt: 'Temperatur (°C)', av: (x) => netto(v.L, v.C, x) } };
const nyGraf = () => { g = graf('graf', { x: AKSER[akse].x, y: [-10, 40, 10], xt: AKSER[akse].xt, yt: 'Netto opptak av CO₂ (µmol/m²s)', h: 230 }); g.lag.innerHTML = '<path class="strek" style="stroke:#2c8a3a"/><path style="stroke:#14213d;stroke-width:2"/><circle r="8" fill="#e4372b" stroke="#14213d" stroke-width="3"/>'; document.querySelectorAll('[data-a]').forEach((b) => trykk(b, b.dataset.a === akse)); };
const status = lagStatus();
const TEKST = { natt: 'Det er mørkt. Planten puster bare, og slipper ut CO₂.', lys: 'Lyset bremser. Gi planten mer lys.', co2: 'Karbondioksid bremser. Planten har mer lys enn den får brukt.', kaldt: 'Det er for kaldt. Enzymene i bladet jobber sakte.', varmt: 'Det er for varmt. Enzymene virker dårligere, og planten puster mer.', ingen: 'Planten har det bra. Ingen enkelt ting bremser den mye nå.' };
let endret = true;
const vis = (dt) => {
  if (endret) {
    endret = false; const n = netto(v.L, v.C, v.T), a = AKSER[akse], p = []; for (let i = 0; i <= 90; i++) { const x = (a.x[1] * i) / 90; p.push([x, Math.max(-10, a.av(x))]); }
    g.lag.children[0].setAttribute('d', g.sti(p)); g.lag.children[1].setAttribute('d', `M${g.X(0)} ${g.Y(0)}H${g.X(a.x[1])}`); g.lag.children[2].setAttribute('cx', g.X(v[akse])); g.lag.children[2].setAttribute('cy', g.Y(Math.max(-10, n)));
    const b = bremse(v.L, v.C, v.T); status([`${TEKST[b]}${b !== 'natt' && n < 0 ? ' Den bruker mer sukker enn den lager.' : ''}`, b === 'varmt' || b === 'kaldt' || (n < 0 && b !== 'natt')]);
  }
  tegn3d(dt);
};
const ny = (k) => (x) => { v[k] = x; endret = true; document.querySelectorAll('[data-s]').forEach((b) => trykk(b, false)); };
const sk = { L: skyver('lys', v.L, ny('L')), C: skyver('co2', v.C, ny('C')), T: skyver('temp', v.T, ny('T')) };
$('sted').onclick = (e) => { const i = e.target.dataset.s; if (i === undefined) return; ['L', 'C', 'T'].forEach((k, j) => sk[k].sett(STEDER[i][j])); trykk(e.target, true); };
$('akse').onclick = (e) => { if (e.target.dataset.a) { akse = e.target.dataset.a; nyGraf(); endret = true; } };
nyGraf();
kjor(() => {}, vis);
