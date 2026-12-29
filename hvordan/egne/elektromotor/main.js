// Elektromotoren. Laget av Even R Brekne med Claude.
import { THREE, boks, syl, form, lagScene, kjor, skilt, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { lagMotor, steg, synkront, sakking, faser } from './logikk.js';

const $ = (id) => document.getElementById(id);
const m = lagMotor();
const FARGE = [0x2b2f3a, 0x8a5a2b, 0x9aa1ad], HEX = ['#14213d', '#9a5a1f', '#7d8594'];
const s = lagScene({ kamera: [2.2, 3.7, 12], mal: [0, 2.45, 0], bredde: 6.6, hoyde: 6.4 });
let tegn3d = () => {};
if (s) {
  const Y = 2.55, ring = (r0, r1, d, seg = 72) => { const f = new THREE.Shape(); f.absarc(0, 0, r1, 0, 2 * Math.PI); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, 2 * Math.PI); f.holes.push(h); return new THREE.ExtrudeGeometry(f, { depth: d, bevelEnabled: false, curveSegments: seg }); };
  s.legg(form(ring(2.0, 2.2, 1.9), 0x3f7fd6, { pos: [0, Y, -1.2] }), form(ring(1.78, 2.0, 1.6), 0xc3cad8, { pos: [0, Y, -1.05] }));
  for (let i = 0; i < 14; i++) { const v = (i / 14) * 2 * Math.PI; if (Math.sin(v) < -0.6) continue; s.legg(boks(0.3, 0.09, 1.7, 0x3f7fd6, { pos: [Math.cos(v) * 2.28, Y + Math.sin(v) * 2.28, -0.25], rot: [0, 0, v] })); }
  s.legg(boks(3, 0.3, 1.9, 0x2f64ad, { pos: [0, 0.15, -0.25] }), boks(0.5, 0.6, 1.5, 0x3f7fd6, { pos: [-1, 0.5, -0.25] }), boks(0.5, 0.6, 1.5, 0x3f7fd6, { pos: [1, 0.5, -0.25] }));
  // Spoler: U øverst, så V og W med klokka, og motsatt side av hver
  const spoler = [];
  for (let k = 0; k < 6; k++) {
    const fase = [0, 2, 1][k % 3], fortegn = k % 2 ? -1 : 1, v = Math.PI / 2 - (k * Math.PI) / 3;
    const g = new THREE.Group(); g.position.set(Math.cos(v) * 1.48, Y + Math.sin(v) * 1.48, -0.1); g.rotation.z = v - Math.PI / 2;
    const kjerne = boks(0.42, 0.55, 1.5, 0xc3cad8), vik = boks(0.86, 0.34, 1.75, FARGE[fase]);
    const lys = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.2), new THREE.MeshBasicMaterial({ transparent: true })); lys.position.z = 0.9; g.add(kjerne, vik, lys); s.legg(g);
    spoler.push({ fase, fortegn, lys });
    if (k % 2 === 0) s.merke(['U', 'W', 'V'][k / 2 === 0 ? 0 : k / 2 === 1 ? 2 : 1], [Math.cos(v) * 2.62, Y + Math.sin(v) * 2.62, 0.6]);
  }
  // Rotor
  const rotor = new THREE.Group(); rotor.position.set(0, Y, 0); s.legg(rotor);
  rotor.add(syl(0.95, 0.95, 1.5, 0xaeb7c8, { rot: [Math.PI / 2, 0, 0], pos: [0, 0, -0.1] }), syl(0.2, 0.2, 3.6, 0xe5e9f1, { rot: [Math.PI / 2, 0, 0], pos: [0, 0, 0.35] }), boks(0.1, 0.12, 0.8, 0xe4372b, { pos: [0, 0.2, 1.7], strek: false }));
  for (let i = 0; i < 12; i++) { const v = (i / 12) * 2 * Math.PI; rotor.add(syl(0.09, 0.09, 1.56, 0xd9853b, { rot: [Math.PI / 2, 0, 0], pos: [Math.cos(v) * 0.78, Math.sin(v) * 0.78, -0.08], strek: false })); }
  const strek = boks(0.13, 0.62, 0.05, 0xe4372b, { pos: [0, 0.6, 0.68], strek: false }); rotor.add(strek);
  // Skive som lasten bremser
  const skive = syl(0.44, 0.44, 0.2, 0xffd23f, { rot: [Math.PI / 2, 0, 0], pos: [0, 0, 1.95] }); rotor.add(skive);
  for (const v of [0, Math.PI]) skive.add(boks(0.14, 0.05, 0.22, 0x14213d, { pos: [0, 0.1, v ? -0.31 : 0.31], strek: false }));
  const kloss = [-1, 1].map((r) => { const b = boks(0.24, 0.4, 0.36, 0xe4372b, { pos: [r * 1.0, Y, 1.95] }); s.legg(b); return b; });
  // Magnetfeltet: en pil som går rundt
  const felt = new THREE.Group(); felt.position.set(0, Y, 0.95); s.legg(felt);
  const mat = new THREE.MeshBasicMaterial({ color: 0xe4372b, transparent: true, opacity: 0.85 }), hvit = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });

  const bueN = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.2, 40, 1, Math.PI / 2 - 0.55, 1.1), mat), bueS = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.2, 40, 1, -Math.PI / 2 - 0.55, 1.1), hvit);
  const N = skilt('N', 0.36, '#ffffff'), S = skilt('S', 0.36, '#14213d'); N.position.set(0, 1.1, 0.02); S.position.set(0, -1.1, 0.02); felt.add(bueN, bueS, N, S);
  s.merke('Rotor', [-1.05, Y - 0.62, 1.3]); s.merke('Last', [1.15, Y - 0.4, 2.1]);
  const c = new THREE.Color(), varm = new THREE.Color(0xffc93c), av = new THREE.Color(0x596175);
  tegn3d = () => {
    const I = faser(m);
    spoler.forEach((q) => { const i = I[q.fase] * q.fortegn; q.lys.material.color.copy(c.copy(av).lerp(i >= 0 ? varm : new THREE.Color(0xffffff), Math.abs(i))); q.lys.material.opacity = 0.25 + 0.75 * Math.abs(i); });
    rotor.rotation.z = -m.vinkel;
    felt.visible = m.pa; felt.rotation.z = m.faseUt ? (Math.cos(m.felt) >= 0 ? Math.PI / 6 : Math.PI + Math.PI / 6) : -m.felt;
    felt.scale.setScalar(m.faseUt ? 0.9 + 0.1 * Math.abs(Math.cos(m.felt)) : 1); mat.opacity = m.faseUt ? 0.85 * Math.abs(Math.cos(m.felt)) : 0.85; hvit.opacity = mat.opacity; N.material.opacity = S.material.opacity = m.faseUt ? mat.opacity : 1;
    kloss.forEach((b, i) => { b.position.x = (i ? 1 : -1) * (0.78 - Math.min(m.last, 3) * 0.05 + (m.last > 0 ? 0 : 0.25)); });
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
