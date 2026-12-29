// Fotosyntese i en tomatplante. Laget av Even R Brekne med Claude.
import { THREE, toon, boks, syl, form, ror, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { netto, bremse, pust } from './logikk.js';

const $ = (id) => document.getElementById(id);
const v = { L: 900, C: 420, T: 22 };
const STEDER = [[80, 420, 15], [1300, 420, 24], [220, 1000, 21], [0, 420, 14]];
const s = lagScene({ kamera: [1.2, 4.2, 13], mal: [0, 3.0, 0], bredde: 7.6, hoyde: 7.2 });
let tegn3d = () => {};
if (s) {
  const GRONN = 0x3fa64b;
  s.legg(syl(0.95, 0.7, 1.1, 0xd9743f, { pos: [0, 0.55, 0] }), syl(1.05, 1.05, 0.22, 0xd9743f, { pos: [0, 1.12, 0] }), syl(0.88, 0.88, 0.06, 0x5a3b28, { pos: [0, 1.23, 0], strek: false }));
  s.legg(ror([[0, 1.1, 0], [0.05, 2.6, 0], [-0.05, 4.4, 0]], 0.08, 0x4f9a3f));
  const form2 = new THREE.Shape(); form2.moveTo(0, 0); form2.bezierCurveTo(0.35, 0.18, 0.62, 0.62, 0.34, 1.05); form2.lineTo(0.3, 1.0); form2.quadraticCurveTo(0.22, 1.35, 0, 1.6); form2.quadraticCurveTo(-0.22, 1.35, -0.3, 1.0); form2.lineTo(-0.34, 1.05); form2.bezierCurveTo(-0.62, 0.62, -0.35, 0.18, 0, 0);
  const bladgeo = new THREE.ExtrudeGeometry(form2, { depth: 0.04, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 14 });
  { const p = bladgeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setZ(i, p.getZ(i) - y * y * 0.16 + Math.abs(x) * 0.22); } bladgeo.computeVertexNormals(); }
  const bladmat = toon(GRONN), blader = [];
  [[1.75, 0.4, 1.0], [2.1, 2.7, 1.05], [2.55, 5.0, 1.1], [2.9, 1.2, 1.1], [3.3, 3.5, 1.05], [3.7, 5.7, 0.95], [4.0, 0.2, 0.85], [4.25, 2.9, 0.75]].forEach(([y, a, k]) => {
    const g = new THREE.Group(); g.position.y = y; g.rotation.y = a; const st = syl(0.035, 0.035, 0.5, 0x4f9a3f, { pos: [0, 0.12, 0.26], rot: [1.15, 0, 0], strek: false }), b = form(bladgeo, 0, { mat: bladmat, pos: [0, 0.2, 0.45], rot: [1.12, 0, 0] }); b.scale.setScalar(k); g.add(st, b); s.legg(g); blader.push(g);
  });
  [[0.55, 2.35, 0.55], [-0.5, 2.9, 0.6], [0.45, 3.15, 0.5]].map(([x, y, z], i) => { const m = form(new THREE.SphereGeometry(0.23, 28, 20), i === 1 ? 0xf0a63a : 0xe4372b, { pos: [x, y, z] }); m.add(syl(0.1, 0.02, 0.05, 0x3a7d35, { pos: [0, 0.22, 0], strek: false })); s.legg(m); return m; });
  // lampe med stråler
  const lampe = boks(2.6, 0.22, 0.8, 0x14213d, { pos: [0, 6.15, 0], strek: false }), lys = boks(2.4, 0.08, 0.7, 0xfff1b0, { pos: [0, 6.0, 0], strek: false }); lys.material = new THREE.MeshBasicMaterial();
  const kjegle = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.4, 4.6, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1b0, transparent: true, side: THREE.DoubleSide, depthWrite: false })); kjegle.position.y = 3.7; kjegle.renderOrder = 6;
  s.legg(lampe, lys, kjegle);
  // molekyler: karbon svart, oksygen rødt, hydrogen hvitt
  const kule = new THREE.SphereGeometry(1, 14, 10), mat = { C: toon(0x2b2f3a), O: toon(0xe4372b), H: toon(0xffffff) };
  const mol = (d) => { const g = new THREE.Group(); for (const [t, r, x, y] of d) { const m = new THREE.Mesh(kule, mat[t]); m.scale.setScalar(r); m.position.set(x, y, 0); g.add(m); } g.scale.setScalar(1.15); s.legg(g); return g; };
  const co2 = Array.from({ length: 9 }, () => mol([['C', 0.09, 0, 0], ['O', 0.08, 0.14, 0], ['O', 0.08, -0.14, 0]])), o2 = Array.from({ length: 9 }, () => mol([['O', 0.08, 0.065, 0], ['O', 0.08, -0.065, 0]])), h2o = Array.from({ length: 7 }, () => mol([['O', 0.075, 0, 0], ['H', 0.045, 0.07, 0.06], ['H', 0.045, -0.07, 0.06]]));
  const sukker = Array.from({ length: 5 }, () => { const m = syl(0.12, 0.12, 0.07, 0xffd23f, {}); m.geometry = new THREE.CylinderGeometry(0.12, 0.12, 0.07, 6); m.children[0].geometry = m.geometry; s.legg(m); return m; });
  const mC = s.merke('CO₂', [0, 0, 0]), mO = s.merke('O₂', [0, 0, 0]); s.merke('Vann', [0.75, 1.5, 0.9]); const mS = s.merke('Sukker', [-0.75, 1.85, 0.9]);
  const maal = (i) => [Math.sin(i * 2.4) * 1.0, 2.3 + (i % 5) * 0.45, 0.5 + Math.cos(i * 2.4) * 0.3 + 0.3];
  let t = 0, f = 0; const c = new THREE.Color();
  tegn3d = (dt) => {
    const n = netto(v.L, v.C, v.T), br = n + pust(v.T); f += (Math.abs(n) / 30 * 0.55 + 0.05) * dt; t += (br / 30) * dt * 0.5;
    const natt = n < 0, tetthet = Math.min(1, Math.abs(n) / 14 + 0.15), sted = (i, p, ut) => { const [x, y, z] = maal(i), sd = ut ? 1 : -1, q = ut ? p : 1 - p; return [x + sd * q * 2.6, y + q * (ut ? 0.9 : 0.25) + Math.sin(p * 7 + i) * 0.08, z + q * 0.7]; };
    co2.forEach((m, i) => { const p = (f + i / 9) % 1; m.visible = i / 9 < tetthet; m.position.set(...sted(i, p, natt)); m.rotation.z = f * 3 + i; });
    o2.forEach((m, i) => { const p = (f + i / 9 + 0.05) % 1; m.visible = i / 9 < tetthet; m.position.set(...sted(i + 4, p, !natt)); m.rotation.z = f * 2 + i * 2; });
    h2o.forEach((m, i) => { const p = (t + i / 7) % 1; m.visible = br > 0.5; m.position.set(0.13 + Math.sin(i) * 0.03, 1.25 + p * 3, 0.14); });
    sukker.forEach((m, i) => { const p = (t * 0.6 + i / 5) % 1; m.visible = br > 0.5; m.position.set(-0.17, 4.1 - p * 2.8, 0.16); m.rotation.set(1.2, t * 2, 0); }); mS.hidden = br <= 0.5;
    s.flytt(natt ? mO : mC)(-2.9, 2.35, 0.9); s.flytt(natt ? mC : mO)(2.9, 3.0, 0.9); mC.textContent = natt ? 'CO₂ ut' : 'CO₂ inn'; mO.textContent = natt ? 'O₂ inn' : 'O₂ ut';
    const l = Math.min(1, v.L / 900); lys.material.color.copy(c.set(0x596175).lerp(new THREE.Color(0xfff1b0), Math.sqrt(l))); kjegle.material.opacity = 0.17 * Math.sqrt(l);
    s.scene.background.set(0xcdbdff).lerp(new THREE.Color(0x5d5590), 0.75 * (1 - Math.min(1, v.L / 150))); s.gulv.material.color.set(0xa892f2).lerp(new THREE.Color(0x453d78), 0.75 * (1 - Math.min(1, v.L / 150)));
    bladmat.color.set(GRONN).lerp(new THREE.Color(v.T > 36 ? 0xb5a23a : 0x4c8f7d), v.T > 36 ? (v.T - 36) / 9 : v.T < 8 ? (8 - v.T) / 12 : 0);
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
