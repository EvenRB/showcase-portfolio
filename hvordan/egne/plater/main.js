// Plategrenser og jordskjelv. Laget av Even R Brekne med Claude.
import { THREE, boks, form, lagScene, kjor, skyver, lagStatus, norsk, trykk } from '../felles.js';
import { lagPlater, steg } from './logikk.js';

const $ = (id) => document.getElementById(id);
const STED = {
  forbi: 'Slik er det i Tyrkia, langs den nordanatoliske forkastningen.',
  fra: 'Slik er det på Island. Den nordamerikanske og den eurasiske platen glir omtrent 2 cm fra hverandre hvert år.',
  under: 'Slik er det sør for Kreta i Hellas. Den afrikanske platen går ned under Egeerhavet, og Santorini er en av vulkanene.',
  mot: 'Slik ble den kaledonske fjellkjeden til, da Norge og Grønland kolliderte for omtrent 420 millioner år siden. Himalaya vokser slik i dag.',
};
let p = lagPlater('forbi'), gar = true, mal = 0, vei0 = 0;
const s = lagScene({ kamera: [3.2, 7.2, 13], mal: [0, 1.75, 0], bredde: 10.6, hoyde: 6.4 });
let tegn3d = () => {}, bygg = () => {};
if (s) {
  const D = 3.4, TOPP = 2.6, JORD = 0xd9b58a, GRESS = 0x7fbf5a, HAV = 0x5f7a94, BASALT = 0x4c5568, MANTEL = 0xf08a4b, MAGMA = 0xe4372b;
  const verden = new THREE.Group(); s.legg(verden);
  let deler = new THREE.Group(); verden.add(deler);
  const tomt = (g) => g.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
  const blokk = (pkt, farge, { z = -D / 2, d = D, til = deler, o = {} } = {}) => { const f = new THREE.Shape(pkt.map((q) => new THREE.Vector2(...q))); const m = form(new THREE.ExtrudeGeometry(f, { depth: d, bevelEnabled: false }), farge, { pos: [0, 0, z], strek: false, ...o }); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 25), new THREE.LineBasicMaterial({ color: 0x14213d }))); til.add(m); return m; };
  const hus = (x, z, farge, til) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(boks(0.36, 0.3, 0.34, farge, { pos: [0, 0.15, 0] })); const t = form(new THREE.ConeGeometry(0.33, 0.24, 4), 0x14213d, { pos: [0, 0.42, 0], rot: [0, Math.PI / 4, 0], strek: false }); g.add(t); til.add(g); return g; };
  let husene = [], sider = [], vei = [], magma = [], sprekk = null, sist = '';
  const vulkan = (x, y, h, til = deler) => { if (h < 0.05) return; const k = form(new THREE.CylinderGeometry(0.13 + h * 0.08, 0.28 + h * 0.75, h, 28), 0x6d6470, { pos: [x, y + h / 2, 0.2] }); til.add(k); const l = form(new THREE.CylinderGeometry(0.1 + h * 0.07, 0.1 + h * 0.07, 0.05, 20), MAGMA, { pos: [x, y + h, 0.2], strek: false }); til.add(l); const lava = form(new THREE.SphereGeometry(0.09, 12, 10), 0xffc93c, { strek: false }); til.add(lava); magma.push({ m: lava, fra: [x, y + h, 0.2], hopp: true }); };
  const boble = (sti, n = 4) => { for (let i = 0; i < n; i++) { const m = form(new THREE.SphereGeometry(0.1, 14, 10), 0xffc93c, { strek: false }); deler.add(m); magma.push({ m, sti, i: i / n }); } };
  bygg = (g) => {
    tomt(deler); verden.remove(deler); deler = new THREE.Group(); verden.add(deler); husene = []; sider = []; vei = []; magma = []; sprekk = null;
    const W = 4.6, B = 0.25, t = p.type;
    if (t === 'forbi') {
      for (const r of [-1, 1]) {
        const til = new THREE.Group(); deler.add(til); sider.push({ g: til, r }); const z = r < 0 ? -D / 2 : 0.02, d = D / 2 - 0.02;
        blokk([[-W, B], [W, B], [W, 1.3], [-W, 1.3]], MANTEL, { z, d, til }); blokk([[-W, 1.3], [W, 1.3], [W, TOPP - 0.14], [-W, TOPP - 0.14]], JORD, { z, d, til }); blokk([[-W, TOPP - 0.14], [W, TOPP - 0.14], [W, TOPP], [-W, TOPP]], GRESS, { z, d, til });
        [[-2.8, 0xffffff], [-1.5, 0xe4372b], [2.2, 0xffd23f], [3.3, 0xffffff]].forEach(([x, f], i) => { const h = hus(x, r * (0.75 + (i % 2) * 0.45), f, til); h.position.y = TOPP; husene.push(h); });
      }
      for (let i = 0; i < 22; i++) { const z = -D / 2 + (i + 0.5) * (D / 22), m = boks(0.5, 0.05, D / 22 + 0.005, 0x3b475f, { pos: [0.4, TOPP + 0.03, z], strek: false }), h = boks(0.05, 0.06, D / 44, 0xffffff, { pos: [0, 0.01, 0], strek: false }); m.add(h); deler.add(m); vei.push({ m, z }); }
      sprekk = boks(2 * W, 0.05, 0.07, 0xffd23f, { pos: [0, TOPP + 0.01, 0], strek: false }); deler.add(sprekk);
    } else if (t === 'fra') {
      const w = 0.12 + g * 1.5; blokk([[-W, B], [W, B], [W, 1.35], [w, 1.35], [0.12, 1.75], [-0.12, 1.75], [-w, 1.35], [-W, 1.35]], MANTEL);
      for (const r of [-1, 1]) {
        blokk([[r * W, 1.35], [r * (w + 0.0), 1.35], [r * w, TOPP - 0.34], [r * (w + 0.5), TOPP - 0.14], [r * W, TOPP - 0.14]], JORD); blokk([[r * (w + 0.5), TOPP - 0.14], [r * W, TOPP - 0.14], [r * W, TOPP], [r * (w + 0.55), TOPP]], GRESS);
        if (g > 0.03) blokk([[r * 0.1, 1.7], [r * w, 1.35], [r * w, TOPP - 0.34], [r * 0.1, TOPP - 0.42]], BASALT);
        [[1.1, 0.7, 0xffffff], [2.0, -0.6, 0xe4372b], [2.9, 0.9, 0xffd23f]].forEach(([x, z, f]) => { const X = w + 0.35 + x * (W - w - 0.6) / 3.4; const h = hus(r * X, z, f, deler); h.position.y = TOPP; husene.push(h); });
      }
      blokk([[-0.1, 1.6], [0.1, 1.6], [0.07, TOPP - 0.4], [-0.07, TOPP - 0.4]], MAGMA); boble([[0, 0.6], [0, TOPP - 0.35]]); vulkan(0, TOPP - 0.42, 0.25 + g * 0.55);
      sprekk = boks(0.08, 0.05, D, 0xffd23f, { pos: [0, TOPP - 0.38, 0], strek: false }); deler.add(sprekk);
    } else if (t === 'under') {
      const dy = 1.15 + g * 0.55, ex = 1.6 + g * 1.3, ey = 1.35 - dy; // enden av platen som synker
      blokk([[-W, B], [W, B], [W, 1.35], [0.4, 1.35], [-1.2, 1.55], [-W, 1.55]], MANTEL, { d: D - 0.02 });
      blokk([[-W, 1.55], [-1.5, 1.55], [-0.4, 1.2], [ex - 0.25, Math.max(B, ey) + 0.02], [ex + 0.2, Math.max(B, ey) + 0.3], [0.1, 1.75], [-1.1, 2.05], [-W, 2.05]], BASALT, { z: -D / 2 - 0.01, d: D + 0.02 });
      blokk([[-1.1, 2.03], [0.1, 1.73], [1.2, 1.35], [W, 1.35], [W, TOPP - 0.14], [0.4, TOPP - 0.14], [-0.5, 2.3]], JORD); blokk([[0.4, TOPP - 0.14], [W, TOPP - 0.14], [W, TOPP], [0.55, TOPP]], GRESS);
      blokk([[-W, 2.05], [-1.1, 2.05], [-0.5, 2.31], [0.25, 2.5], [-W, 2.5]], 0, { o: { mat: new THREE.MeshLambertMaterial({ color: 0x2f9be0, transparent: true, opacity: 0.55, depthWrite: false }) } });
      vulkan(2.2, TOPP, 0.3 + g * 0.95); boble([[1.9, 0.75], [2.2, TOPP + 0.2]]); [[1.0, 0.9, 0xffffff], [1.1, -0.7, 0xe4372b], [3.6, 0.8, 0xffd23f], [3.9, -0.6, 0xffffff]].forEach(([x, z, f]) => { const h = hus(x, z, f, deler); h.position.y = TOPP; husene.push(h); });
      sprekk = boks(1.6, 0.06, D + 0.04, 0xffd23f, { pos: [-0.5, 1.9, 0], rot: [0, 0, -0.245], strek: false }); deler.add(sprekk);
    } else {
      const h = 0.15 + g * 1.7, rot = 0.15 + g * 0.75, topper = [[-1.5, 0.35], [-0.95, 0.62], [-0.6, 0.5], [0, 1], [0.45, 0.62], [0.8, 0.74], [1.55, 0.25]];
      blokk([[-W, B], [W, B], [W, 1.35], [1.6, 1.35], [0, 1.35 - rot], [-1.6, 1.35], [-W, 1.35]], MANTEL);
      const v = topper.filter((q) => q[0] <= 0).map(([x, y]) => [x, TOPP + y * h]), r = topper.filter((q) => q[0] >= 0).map(([x, y]) => [x, TOPP + y * h]);
      blokk([[-W, 1.35], [-1.6, 1.35], [0, 1.35 - rot], [0, TOPP + h], ...v.slice(0, -1).reverse(), [-2.3, TOPP - 0.12], [-W, TOPP - 0.12]], JORD); blokk([[W, 1.35], [1.6, 1.35], [0, 1.35 - rot], ...r, [2.3, TOPP - 0.12], [W, TOPP - 0.12]], 0xc99a72);
      for (const q of [-1, 1]) { blokk([[q * 2.3, TOPP - 0.12], [q * W, TOPP - 0.12], [q * W, TOPP], [q * 2.2, TOPP]], GRESS); [[2.7, 0.8, 0xffffff], [3.3, -0.5, 0xe4372b], [3.9, 0.9, 0xffd23f]].forEach(([x, z, f]) => { const m = hus(q * x, z, f, deler); m.position.y = TOPP; husene.push(m); }); }
      if (g > 0.35) blokk([[-0.22, TOPP + h * 0.815], [0, TOPP + h + 0.015], [0.2, TOPP + h * 0.84], [0.05, TOPP + h * 0.78]], 0xffffff, { z: -D / 2 - 0.015, d: D + 0.03 });
      sprekk = boks(0.06, 1.0, 0.04, 0xffd23f, { pos: [0, 1.75, D / 2 + 0.03], strek: false }); deler.add(sprekk);
    }
    sist = `${t}${g.toFixed(3)}`;
  };
  const piler = [-1, 1].map((r) => { const g = new THREE.Group(); g.add(boks(0.8, 0.16, 0.16, 0x14213d, { strek: false }), form(new THREE.ConeGeometry(0.2, 0.36, 4), 0x14213d, { pos: [0.55, 0, 0], rot: [0, 0, -Math.PI / 2], strek: false })); s.legg(g); return { g, r }; });
  const m1 = s.merke('Spenningen vokser', [0, 0, 0]);
  const c = new THREE.Color(), gul = new THREE.Color(0xffd23f), rod = new THREE.Color(0xe4372b); let t = 0;
  tegn3d = (dt) => {
    t += dt; const k = `${p.type}${p.geo.toFixed(3)}`; if (k !== sist) bygg(p.geo);
    const andel = Math.min(1, p.spenning / (p.feste * (p.grense ?? 1))), a = p.rist * p.rist;
    verden.position.set(Math.sin(t * 61) * 0.1 * a, Math.sin(t * 83) * 0.05 * a, Math.sin(t * 47) * 0.05 * a);
    husene.forEach((h, i) => { h.rotation.z = Math.sin(t * 40 + i) * 0.16 * a; });
    sprekk.material.color.copy(c.copy(gul).lerp(rod, andel));
    const SK = 0.16, tot = (p.forskjovet - vei0 + p.spenning) * SK, laas = (p.forskjovet - vei0) * SK;
    sider.forEach((q) => { q.g.position.x = 0; });
    vei.forEach(({ m, z }) => { const n = Math.min(1, Math.abs(z) / 1.3), b = n * n * (3 - 2 * n); m.position.x = 0.4 + (Math.sign(z) * (laas + (tot - laas) * b)) / 2; });
    husene.forEach((h, i) => { if (p.type !== 'forbi') return; const r = i < 4 ? -1 : 1; h.userData.x ??= h.position.x; h.position.x = h.userData.x + (r * tot) / 2; });
    if (tot > 2.6) vei0 = p.forskjovet;
    magma.forEach((q) => { if (q.hopp) { const f = (t * 0.7) % 1; q.m.visible = p.geo > 0.15; q.m.position.set(q.fra[0] + f * 0.5, q.fra[1] + f * 1.3 - f * f * 1.5, q.fra[2]); } else { const f = (t * 0.25 + q.i) % 1; q.m.position.set(q.sti[0][0] + (q.sti[1][0] - q.sti[0][0]) * f, q.sti[0][1] + (q.sti[1][1] - q.sti[0][1]) * f, D / 2 + 0.02); } });
    const inn = p.type === 'under' || p.type === 'mot';
    piler.forEach(({ g, r }) => { const sv = gar ? Math.sin(t * 2.5) * 0.12 : 0; if (p.type === 'forbi') { g.position.set(r * 3.4 + r * sv, 3.35, r * 0.95); g.rotation.z = r > 0 ? 0 : Math.PI; } else { const ut = inn ? -r : r; g.position.set(r * 3.7 + ut * sv, 3.5, 1.2); g.rotation.z = ut > 0 ? 0 : Math.PI; g.visible = !(p.type === 'under' && r > 0); } if (p.type !== 'under') g.visible = true; });
    s.flytt(m1)(...({ forbi: [-3.6, 2.62, 1.75], fra: [0, 3.75, 1.5], under: [-2.2, 1.15, 1.8], mot: [0, 0.75, 1.8] })[p.type]); m1.textContent = p.rist > 0.05 ? 'Skjelv!' : 'Spenningen vokser'; m1.classList.toggle('varsel', p.rist > 0.05 || andel > 0.8);
    s.tegn();
  };
}
// Seismograf
const svg = $('seis'); svg.innerHTML = '<path class="rute" d="M0 55H460"/><path class="strek" style="stroke-width:2"/>'; const spor = Array(230).fill(0); let ti = 0, fase = 0;
const status = lagStatus();
const ord = (M) => (M < 6 ? 'Merkes godt, og gir noen skader.' : M < 7 ? 'Kraftig. Gir store skader der husene er dårlig bygd.' : M < 8 ? 'Svært kraftig. Gir store skader over et stort område.' : 'Blant de aller kraftigste som finnes.');
let siste = null, vises = 0;
const vis = (dt) => {
  p.rist = Math.max(0, p.rist - dt * 0.45); vises -= dt;
  p.geo += Math.sign(mal - p.geo) * Math.min(Math.abs(mal - p.geo), dt * 0.3);
  ti += dt; while (ti > 0.03) { ti -= 0.03; fase++; const amp = siste ? Math.min(50, 10 ** (siste.Mw - 7) * 26 + 6) : 0; spor.push((Math.sin(fase * 1.9) * 0.6 + Math.sin(fase * 3.3) * 0.4) * (amp * p.rist * p.rist + 0.8)); spor.shift(); }
  svg.lastChild.setAttribute('d', spor.map((y, i) => `${i ? 'L' : 'M'}${i * 2} ${(55 + y).toFixed(1)}`).join(''));
  $('aar').textContent = `${norsk(p.aar, 0)} år`; $('sp').textContent = `${norsk(p.spenning)} m`; $('mw').textContent = siste ? `Mw ${norsk(siste.Mw)}, ${norsk(siste.d)} m` : 'ingen ennå';
  if (mal > 0 && p.geo < 1) status(['Millioner av år på noen sekunder …']);
  else if (vises > 0 && siste) status([`Skjelv med styrke ${norsk(siste.Mw)}! Platene glapp ${norsk(siste.d)} meter. ${ord(siste.Mw)}`, 1]);
  else if (p.geo >= 1) status([{ forbi: 'Her blir det verken fjell eller vulkaner. Landskapet blir bare forskjøvet.', fra: 'Magma har fylt gapet. Det er blitt ny jordskorpe i midten.', under: 'Platen som synker, får berget over til å smelte. Det gir vulkaner.', mot: 'Skorpen er presset sammen og opp. Det er blitt en fjellkjede.' }[p.type]]);
  else status([gar ? 'Platene skyver, men sitter fast i hverandre. Spenningen vokser.' : 'Pause.']);
  tegn3d(dt);
};
const nullstill = (type) => { const { fart, feste } = p; p = Object.assign(lagPlater(type), { fart, feste }); mal = 0; vei0 = 0; siste = null; vises = 0; $('spol').textContent = 'Spol fram 10 millioner år'; $('sted').textContent = STED[type]; document.querySelectorAll('[data-t]').forEach((b) => trykk(b, b.dataset.t === type)); };
const fart = skyver('fart', 2, (v) => { p.fart = v; }); skyver('feste', 2, (v) => { p.feste = v; });
$('type').onclick = (e) => { const t = e.target.dataset.t; if (t) { nullstill(t); fart.sett(t === 'under' ? 4 : 2); } };
$('kjor').onclick = () => { gar = !gar; $('kjor').textContent = gar ? 'Pause' : 'Fortsett'; };
$('spol').onclick = () => { mal = mal ? 0 : 1; $('spol').textContent = mal ? 'Tilbake til i dag' : 'Spol fram 10 millioner år'; };
nullstill('forbi');
kjor((dt) => { if (!gar || p.rist > 0.35 || (mal && p.geo < 1)) return; const q = steg(p, dt * 18); if (q) { siste = q; p.rist = 1; vises = 5; } }, vis);
