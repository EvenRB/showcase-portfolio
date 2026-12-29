// Destillasjon av aceton og vann. Laget av Even R Brekne med Claude.
import { THREE, boks, syl, form, ror, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { lagForsok, steg, volum, andel, trinn } from './logikk.js';

const $ = (id) => document.getElementById(id);
let f = lagForsok();
const VAESKE = 0x4fb3e8;
const s = lagScene({ kamera: [0.6, 4.2, 14], mal: [0.0, 2.75, 0], bredde: 7.8, hoyde: 6.4 });
let tegn3d = () => {};
if (s) {
  s.klipp();
  const glass = new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, shininess: 140, depthWrite: false, side: THREE.DoubleSide });
  const g = (geo, o = {}) => { const m = form(geo, 0, { ...o, mat: glass, strek: false }); m.renderOrder = 4; m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 40), new THREE.LineBasicMaterial({ color: 0x14213d }))); s.legg(m); return m; };
  const KX = -2.2, KY = 1.55, R = 0.82;
  s.legg(boks(2.2, 0.62, 1.8, 0x3b475f, { pos: [KX, 0.45, 0] }), syl(0.92, 0.72, 0.5, 0x6f7f9c, { pos: [KX, 0.95, 0] }));
  const lampe = syl(0.09, 0.09, 0.06, 0xffc93c, { pos: [KX + 0.7, 0.45, 0.92], rot: [Math.PI / 2, 0, 0], strek: false }); s.legg(lampe);
  g(new THREE.SphereGeometry(R, 48, 32), { pos: [KX, KY, 0] }); g(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 32, 1, true), { pos: [KX, KY + R + 0.2, 0] });
  // væske med en flate som klippes i riktig høyde
  const plan = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const vaeske = (geo, pos) => { const p = plan.clone(), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: VAESKE, transparent: true, opacity: 0.8, clippingPlanes: [p], side: THREE.DoubleSide })); m.position.set(...pos); m.renderOrder = 2; const d = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x9ed8f7 })); d.rotation.x = -Math.PI / 2; d.position.set(pos[0], 0, pos[2]); d.renderOrder = 3; s.legg(m, d); return (y, r, x = pos[0]) => { m.position.x = d.position.x = x; p.constant = y; d.position.y = y; d.scale.setScalar(Math.max(0.001, r)); m.visible = d.visible = r > 0.01; }; };
  const iKolbe = vaeske(new THREE.SphereGeometry(R - 0.04, 40, 28), [KX, KY, 0]);
  // kolonne eller kort rør, med T-stykke, termometer og kjøler
  const kol = new THREE.Group(), kort = 0.25, lang = 1.5; s.legg(kol);
  const topp = new THREE.Group(); s.legg(topp);
  const del = (geo, pos, rot = [0, 0, 0]) => { const m = new THREE.Mesh(geo, glass); m.position.set(...pos); m.rotation.set(...rot); m.renderOrder = 4; m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 40), new THREE.LineBasicMaterial({ color: 0x14213d }))); return m; };
  const kr = del(new THREE.CylinderGeometry(0.27, 0.27, 1, 32, 1, true), [KX, 0, 0]); kol.add(kr);
  const fyll = new THREE.Group(); kol.add(fyll);
  for (let i = 0; i < 26; i++) fyll.add(syl(0.07, 0.07, 0.1, 0xf3f5fa, { pos: [Math.sin(i * 2.4) * 0.14, -0.55 + i * 0.043, Math.cos(i * 2.4) * 0.14], rot: [i, i * 2, 0], strek: false }));
  topp.add(del(new THREE.CylinderGeometry(0.17, 0.17, 0.9, 32, 1, true), [KX, 0.35, 0]), del(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 32, 1, true), [KX + 0.45, 0.32, 0], [0, 0, 1.22]));
  topp.add(syl(0.045, 0.045, 1.3, 0xffffff, { pos: [KX, 0.95, 0] }), form(new THREE.SphereGeometry(0.075, 20, 14), 0xe4372b, { pos: [KX, 0.3, 0], strek: false }));
  const soyle = syl(0.024, 0.024, 1, 0xe4372b, { pos: [KX, 0.8, 0.045], strek: false }); topp.add(soyle);
  const V = -0.35, L = 2.6, kjoler = new THREE.Group(); kjoler.position.set(KX + 0.85, 0.2, 0); kjoler.rotation.z = V; topp.add(kjoler);
  const kappe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, L * 0.76, 32), new THREE.MeshLambertMaterial({ color: 0x7fd0f5, transparent: true, opacity: 0.45, depthWrite: false })); kappe.rotation.z = Math.PI / 2; kappe.position.x = L / 2; kappe.renderOrder = 3;
  kjoler.add(del(new THREE.CylinderGeometry(0.27, 0.27, L * 0.8, 32), [L / 2, 0, 0], [0, 0, Math.PI / 2]), kappe, del(new THREE.CylinderGeometry(0.09, 0.09, L + 0.5, 24, 1, true), [L / 2, 0, 0], [0, 0, Math.PI / 2]));
  const slange = (x, opp) => { const m = ror([[x, opp ? 0.25 : -0.25, 0], [x, opp ? 0.6 : -0.75, 0], [x + 0.3, opp ? 0.9 : -1.0, -0.6]], 0.06, 0x2f78d6, { strek: false }); kjoler.add(m); return m; };
  const slanger = [slange(L * 0.82, false), slange(L * 0.18, true)];
  // prikker: damp og dråper
  const prikk = (n, farge, r) => Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: farge, transparent: true, opacity: 0.85 })); m.renderOrder = 5; s.legg(m); return m; });
  const dampA = prikk(16, 0xffffff, 0.05), sky = prikk(14, 0xffffff, 0.12), boble = prikk(10, 0xe8f7ff, 0.045), draper = prikk(3, VAESKE, 0.06);
  // glass til å samle i
  const profil = [[0.0, 0], [0.62, 0], [0.62, 0.06], [0.24, 0.95], [0.2, 1.3], [0.24, 1.34]].map((p) => new THREE.Vector2(...p));
  const GX = [1.4, 2.95], ute = [], iGlass = GX.map((x) => { ute.push(g(new THREE.LatheGeometry(profil, 40), { pos: [x, 0.02, 0.35] })); return vaeske(new THREE.LatheGeometry([[0, 0.03], [0.59, 0.03], [0.22, 0.93], [0, 0.93]].map((p) => new THREE.Vector2(...p)), 40), [x, 0.02, 0.35]); });
  const m1 = s.merke('Glass 1', [GX[0], -0.3, 0.6]), m2 = s.merke('Glass 2', [GX[1], -0.3, 0.6]);
  s.merke('Varmekappe', [KX, -0.02, 1]); const mT = s.merke('Termometer', [0, 0, 0]), mK = s.merke('Kjøler', [0, 0, 0]), mKol = s.merke('Kolonne', [0, 0, 0]);
  const pos = (m) => s.flytt(m);
  let t = 0, h = kort, bytt = 0;
  const kulehoyde = (ml) => { let lo = 0, hi = 2; const F = Math.min(1, ml / 330); for (let i = 0; i < 24; i++) { const y = (lo + hi) / 2; if ((y * y * (3 - y)) / 4 < F) lo = y; else hi = y; } return lo; };
  tegn3d = (dt) => {
    t += dt; h += ((f.kolonne ? lang : kort) - h) * Math.min(1, dt * 6);
    const bunn = KY + R + 0.45; kr.scale.y = h; kr.position.y = bunn + h / 2; fyll.visible = f.kolonne && h > 1.4; fyll.position.set(KX, bunn + h / 2 + 0.02, 0); topp.position.y = bunn + h;
    // væskehøyder
    const y = kulehoyde(volum(f.kolbe)) * (R - 0.04), yy = KY - (R - 0.04) + y; iKolbe(yy, volum(f.kolbe) < 1 ? 0 : Math.sqrt(Math.max(0, (R - 0.04) ** 2 - (yy - KY) ** 2)));
    f.samlet.forEach((q, i) => { const v = Math.min(1, volum(q) / 230), H = 0.9 * (1 - (1 - v * 0.95) ** (1 / 2.2)); const x = GX[0] + (GX[1] - GX[0]) * (i ? 1 - bytt : bytt); ute[i].position.x = x; iGlass[i](0.06 + H, v < 0.002 ? 0 : 0.59 - H * 0.41, x); pos(i ? m2 : m1)(x, -0.3, 0.6); });
    const kok = f.rate > 0, tetthet = Math.min(1, f.rate / 0.006);
    soyle.scale.y = 0.2 + (f.topp / 110) * 0.85; soyle.position.y = 0.32 + soyle.scale.y / 2;
    lampe.material.color.setHex(f.effekt > 0 ? 0xffc93c : 0x596175);
    kappe.visible = f.vann; slanger.forEach((q) => q.material.color.setHex(f.vann ? 0x2f78d6 : 0x8b97ad));
    boble.forEach((b, i) => { const p = (t * 1.3 + i * 0.37) % 1; b.visible = kok; b.position.set(KX + Math.sin(i * 2.1) * 0.35, KY - 0.6 + p * Math.max(0.05, yy - KY + 0.6), Math.cos(i * 1.7) * 0.3); });
    const X0 = KX + 0.85, Y0 = topp.position.y + 0.2;
    dampA.forEach((b, i) => { const p = (t * (0.25 + tetthet * 0.35) + i / dampA.length) % 1; b.visible = kok; if (p < 0.55) { const q = p / 0.55; b.position.set(KX + Math.sin(i * 3 + t * 2) * 0.09, yy + q * (Y0 + 0.2 - yy), Math.cos(i * 5) * 0.08); } else { const q = ((p - 0.55) / 0.45) * (f.vann ? 1.5 : L + 0.4); b.position.set(X0 - 0.3 + q * Math.cos(V), Y0 + 0.12 + (q - 0.3) * Math.sin(V), 0); if (f.vann && q > 1.2) b.visible = false; } });
    const ex = X0 + (L + 0.25) * Math.cos(V), ey = Y0 + (L + 0.25) * Math.sin(V);
    bytt += (f.valgt - bytt) * Math.min(1, dt * 6);
    sky.forEach((b, i) => { const p = (t * 0.4 + i / sky.length) % 1; b.visible = kok && !f.vann; b.position.set(ex + p * 0.9 + Math.sin(i) * 0.25, ey + p * 1.3, Math.cos(i * 2) * 0.3); b.material.opacity = 0.7 * (1 - p); });
    draper.forEach((b, i) => { const p = (t * 1.1 + i / 3) % 1, x = GX[0]; b.visible = kok && f.vann; b.position.set(ex + (x - ex) * Math.min(1, p * 2.2), ey - 0.05 - p * p * (ey - 0.5), 0.35 * p); });
    pos(mT)(KX, topp.position.y + 1.85, 0); pos(mK)(X0 + 1.35, Y0 + 0.25, 0.4); pos(mKol)(KX - 0.85, bunn + h / 2, 0.3); mKol.hidden = !f.kolonne;
    m1.classList.toggle('paa', f.valgt === 0); m2.classList.toggle('paa', f.valgt === 1);
    s.tegn();
  };
}
const g = graf('graf', { x: [0, 200, 50], y: [20, 100, 20], xt: 'Samlet volum (ml)', yt: 'Temperatur i toppen (°C)', h: 200 });
g.lag.innerHTML = '<path class="strek" style="stroke:#e4372b"/>';
const status = lagStatus();
function tekst() {
  const [a, b] = f.samlet, va = volum(a);
  if (!f.vann && f.rate > 0) return ['Kjølevannet er av! Brannfarlig acetondamp slipper ut i rommet. Skru av varmen eller på vannet.', 1];
  if (f.tom) return ['Kolben er nesten tom. Skru av varmen før den koker tørr.', 1];
  if (f.effekt === 0 && f.T < 25) return ['Skru på varmen for å begynne. Et godt forsøk starter rolig.'];
  if (f.rate === 0) return [f.effekt === 0 ? 'Varmen er av. Blandingen kjøles ned.' : `Blandingen varmes opp: ${norsk(f.T, 0)} °C i kolben.`];
  if (va > 60 && andel(a) > 0.95 && f.valgt === 1) return ['Godt skille! Glass 1 har nesten ren aceton, og resten går i glass 2.'];
  if (f.topp > 75 && f.y < 0.7) return ['Nå kommer det mye vann over. Har du byttet glass?'];
  if (f.kolonne && trinn(f) < 2.2) return ['Det koker for hardt. Dampen rekker ikke å skille seg i kolonnen.'];
  return ['Dampen er mest aceton. Den blir til væske igjen i kjøleren.'];
}
const linje = (k) => (volum(k) < 0.5 ? 'tomt' : `${norsk(volum(k), 0)} ml, ${norsk(andel(k) * 100, 0)} % aceton`);
let sistN = -1;
const vis = (dt) => {
  $('topp').textContent = `${norsk(f.topp, 0)} °C`; $('g0').textContent = linje(f.samlet[0]); $('g1').textContent = linje(f.samlet[1]); $('kolbe').textContent = linje(f.kolbe);
  if (f.logg.length !== sistN) { sistN = f.logg.length; const n = Math.max(1, Math.floor(sistN / 200)); g.lag.firstChild.setAttribute('d', g.sti(f.logg.filter((_, i) => i % n === 0))); }
  status(tekst()); tegn3d(dt);
};
const eff = skyver('effekt', 0, (v) => { f.effekt = v; });
const knapper = () => { trykk($('kolonne'), f.kolonne); trykk($('vann'), f.vann); $('kolonne').textContent = f.kolonne ? 'Ta av kolonnen' : 'Sett på kolonne'; $('vann').textContent = f.vann ? 'Kjølevann er på' : 'Kjølevann er av'; $('bytt').textContent = `Bytt til glass ${f.valgt ? 1 : 2}`; };
$('kolonne').onclick = () => { f.kolonne = !f.kolonne; knapper(); };
$('vann').onclick = () => { f.vann = !f.vann; knapper(); };
$('bytt').onclick = () => { f.valgt = 1 - f.valgt; knapper(); };
$('nytt').onclick = () => { const { kolonne } = f; f = { ...lagForsok(), kolonne }; eff.sett(0); sistN = -1; knapper(); };
knapper();
kjor((dt) => steg(f, dt), vis);
