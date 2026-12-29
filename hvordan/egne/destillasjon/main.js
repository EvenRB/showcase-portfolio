// Destillasjon av aceton og vann. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { malt, klart, glass, lagBlekk, snittY, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, kule, dreid, slange, ror, kopier } from '../deler.js';
import { lagForsok, steg, volum, andel, trinn } from './logikk.js';

const $ = (id) => document.getElementById(id);
let f = lagForsok();
const s = lagScene({ kamera: [1.2, 4.6, 14], mal: [0.15, 2.85, 0], bredde: 8.3, hoyde: 8.2, stil: (r) => lagBlekk(r, 5) });
let tegn3d = () => {};
if (s) {
  const S = s.scene, KX = -2.2, KY = 1.62, R = 0.82, G = glass(), slip = klart('#e8edf5', 0.62, 0.2), PI = Math.PI;
  const gl = (geo, til, pos, rot, m = G) => { const o = nett(geo, m, til, pos, rot); o.renderOrder = 6; return o; };
  const kant = (r, til, pos, rot = [PI / 2, 0, 0], t = 0.018) => gl(new THREE.TorusGeometry(r, t, 10, 48), til, pos, rot, slip);
  const lat = (p, til, pos, rot) => gl(new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), 56), til, pos, rot);
  // varmekappe, åpnet så du ser varmetrådene
  const kutt = snittY(-58, 62, KX), bue = (r, fra, til) => Array.from({ length: 15 }, (_, i) => { const a = fra + ((til - fra) * i) / 14; return [Math.sin(a) * r, KY - Math.cos(a) * r]; });
  nett(rund(2.5, 0.5, 2.2, 0.14), 'blaa', S, [KX, 0.33, 0]); for (const [x, z] of [[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]]) nett(syl(0.12, 0.12, 0.1), 'gummi', S, [KX + x, 0.05, z]);
  dreid([[0, 0.56], [1.08, 0.56], [1.16, 0.66], [1.16, 1.36], [1.08, 1.46], [0.97, 1.46], ...bue(0.98, 1.4, 0.02)], malt('aluminium', { snitt: kutt }), S, [KX, 0, 0]);
  dreid([...bue(0.96, 0.02, 1.4), ...bue(0.85, 1.4, 0.02)], malt('hvit', { snitt: kutt, kutt: '#fff3dc' }), S, [KX, 0, 0]);
  const trader = [0.45, 0.68, 0.9, 1.12, 1.3].map((a) => { const m = malt('kobber', { snitt: kutt, kutt: '#b5561f' }); nett(new THREE.TorusGeometry(Math.sin(a) * 0.905, 0.034, 10, 70), m, S, [KX, KY - Math.cos(a) * 0.905, 0], [PI / 2, 0, 0]); return m; });
  nett(syl(0.24, 0.24, 0.06), 'krom', S, [KX - 0.45, 0.34, 1.11], [PI / 2, 0, 0]); const bryter = gruppe(S, [KX - 0.45, 0.34, 1.18]); nett(syl(0.18, 0.2, 0.12), 'svart', bryter, null, [PI / 2, 0, 0]); nett(rund(0.03, 0.15, 0.03, 0.01), 'hvit', bryter, [0, 0.09, 0.06]);
  const lampe = malt('graa'); nett(syl(0.08, 0.08, 0.08), lampe, S, [KX + 0.5, 0.34, 1.12], [PI / 2, 0, 0]); nett(syl(0.115, 0.115, 0.04), 'krom', S, [KX + 0.5, 0.34, 1.1], [PI / 2, 0, 0]);
  slange([[KX - 1.2, 0.3, -0.5], [KX - 1.5, 0.12, -0.6], [KX - 1.55, 0.06, -1.3], [KX - 0.9, 0.05, -2]], 0.05, 'gummi', S);
  // rundkolbe med slip
  lat([...bue(R, 0.001, PI - 0.25).map(([x, y]) => [x, y - KY]), [0.2, R + 0.08], [0.2, R + 0.34]], S, [KX, KY, 0]); gl(syl(0.225, 0.215, 0.24), S, [KX, KY + R + 0.3, 0], null, slip); kant(0.235, S, [KX, KY + R + 0.42, 0]);
  // væske med en flate som klippes i riktig høyde
  const vaeske = (geo, pos) => { const p = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), m = nett(geo, klart('#5fb2ea', 0.72, 0.15, [p]), S, pos), d = nett(new THREE.CircleGeometry(1, 48), klart('#b9e2fb', 0.85, 0), S, [pos[0], 0, pos[2]], [-PI / 2, 0, 0]); m.renderOrder = 2; d.renderOrder = 3; return (y, r, x = pos[0]) => { m.position.x = d.position.x = x; p.constant = y; d.position.y = y; d.scale.setScalar(Math.max(0.001, r)); m.visible = d.visible = r > 0.01; }; };
  const iKolbe = vaeske(new THREE.SphereGeometry(R - 0.03, 48, 32), [KX, KY, 0]);
  // kolonne eller kort skjøt
  const kort = 0.12, lang = 1.5, kr = gl(new THREE.CylinderGeometry(0.25, 0.25, 1, 40, 1, true), S, [KX, 0, 0]), fyll = gruppe(S), topp = gruppe(S);
  kopier(new THREE.TorusGeometry(0.058, 0.024, 8, 18), 'keramikk', 64, (o, i) => { o.position.set(Math.sin(i * 2.4) * (i % 3 ? 0.155 : 0.05), -0.6 + i * 0.0188, Math.cos(i * 2.4) * (i % 3 ? 0.155 : 0.05)); o.rotation.set(i * 1.7, i * 2.3, 0); }, fyll);
  nett(syl(0.22, 0.22, 0.03), 'stal', fyll, [0, -0.67, 0]); kant(0.25, fyll, [0, -0.75, 0]); kant(0.25, fyll, [0, 0.75, 0]);
  // destillasjonshode og termometer
  const V = -0.35, L = 2.6, C = Math.cos(V), N = Math.sin(V);
  lat([[0.2, -0.02], [0.2, 0.9], [0.15, 1.0], [0.15, 1.16]], topp, [KX, 0, 0]); gl(syl(0.225, 0.215, 0.24), topp, [KX, 0.04, 0], null, slip);
  for (const y of [-0.08]) { const k = gruppe(topp, [KX, y, 0]); nett(new THREE.TorusGeometry(0.25, 0.035, 10, 40, 4.4), 'gul', k, null, [PI / 2, 0, -0.6]); nett(rund(0.1, 0.12, 0.16, 0.02), 'gul', k, [-0.27, 0, 0.02]); }
  nett(syl(0.2, 0.2, 0.2, 24), 'blaa', topp, [KX, 1.2, 0]); kopier(rund(0.02, 0.18, 0.03, 0.005), 'blaa', 20, (o, i) => { const a = (i / 20) * 2 * PI; o.position.set(KX + Math.sin(a) * 0.2, 1.2, Math.cos(a) * 0.2); o.rotation.y = a; }, topp);
  gl(syl(0.055, 0.055, 1.75, 24), topp, [KX, 1.36, 0]); nett(rund(0.055, 1.05, 0.012, 0.004), 'hvit', topp, [KX, 1.68, -0.02]); const roed = malt('roed'); roed.glo(1, '#e4372b'); nett(kule(0.062), roed, topp, [KX, 0.5, 0]); const soyle = nett(syl(0.02, 0.02, 1, 12), roed, topp, [KX, 0.8, 0.01]);
  kopier(rund(0.045, 0.008, 0.01, 0.002), 'svart', 21, (o, i) => { o.position.set(KX - 0.005, 1.3 + i * 0.041, 0.056); o.scale.x = i % 5 ? 0.6 : 1.3; }, topp);
  // kjøler: indre rør, kappe med vann og slangestusser
  const kj = gruppe(topp, [KX + 0.85, 0.2, 0], [0, 0, V]), lx = [0, 0, -PI / 2];
  gl(new THREE.CylinderGeometry(0.11, 0.11, 1.05, 28, 1, true), kj, [-0.32, 0, 0], lx); gl(new THREE.CylinderGeometry(0.1, 0.1, L, 28, 1, true), kj, [L / 2 + 0.15, 0, 0], lx); gl(syl(0.15, 0.14, 0.2), kj, [0.14, 0, 0], lx, slip); kant(0.155, kj, [0.04, 0, 0], [0, PI / 2, 0]);
  const A = 0.36, B = L - 0.1; lat([[0.1, A], [0.22, A + 0.05], [0.28, A + 0.16], [0.28, B - 0.16], [0.22, B - 0.05], [0.1, B]], kj, null, lx);
  const kappe = nett(syl(0.255, 0.255, B - A - 0.2, 40), klart('#6cc0f2', 0.42, 0.1), kj, [(A + B) / 2, 0, 0], lx); kappe.renderOrder = 3; const vannprikk = Array.from({ length: 12 }, () => { const q = nett(kule(0.025), klart('#ffffff', 0.95, 0), kj); q.renderOrder = 5; return q; });
  const ST = [[B - 0.3, -1], [A + 0.3, 1]]; ST.forEach(([x, o]) => { gl(new THREE.CylinderGeometry(0.06, 0.07, 0.24, 20, 1, true), kj, [x, o * 0.38, 0]); kopier(syl(0.075, 0.06, 0.05, 20), slip, 3, (q, i) => q.position.set(x, o * (0.38 + i * 0.05), 0), kj); });
  // forlenger ned til glasset
  const ex = KX + 0.85 + (L + 0.38) * C, eyL = 0.2 + (L + 0.38) * N, G1 = ror([[ex - 0.36 * C, eyL - 0.36 * N, 0], [ex, eyL, 0], [ex, eyL - 0.34, 0]], 0.13, G, topp, 0.16); G1.renderOrder = 6; gl(syl(0.15, 0.14, 0.2), topp, [ex - 0.3 * C, eyL - 0.3 * N, 0], lx.map((q, i) => (i === 2 ? q + V : q)), slip);
  const nedror = gl(new THREE.CylinderGeometry(0.13, 0.09, 1, 28, 1, true), S, [ex, 0, 0]);
  // stativer med klemmer
  const klemme = (til, x, y, z0, r, vri = 0) => { const k = gruppe(til, [x, y, 0], [0, 0, vri]); nett(syl(0.05, 0.05, -z0 - r - 0.05), 'krom', k, [0, 0, (z0 - r) / 2 - 0.02], [PI / 2, 0, 0]); nett(rund(0.24, 0.24, 0.24, 0.04), 'graa', k, [0, 0, z0]); nett(syl(0.045, 0.045, 0.26, 12), 'krom', k, [0.2, 0, z0], [0, 0, PI / 2]); nett(rund(0.03, 0.16, 0.07, 0.01), 'krom', k, [0.34, 0, z0]); for (const e of [-1, 1]) nett(new THREE.TorusGeometry(r + 0.05, 0.04, 10, 24, 1.25), 'graa', k, null, [PI / 2, 0, e > 0 ? -PI / 2 + 0.12 : -PI / 2 - 1.37]); };
  const stativ = (x, z, h) => { nett(rund(1.5, 0.1, 1, 0.04), 'graa', S, [x, 0.06, z + 0.25]); nett(syl(0.055, 0.055, h), 'krom', S, [x, h / 2 + 0.1, z]); nett(kule(0.056), 'krom', S, [x, h + 0.1, z]); };
  const S2 = KX + 0.85 + 1.3 * C; stativ(KX, -1.5, 5.6); stativ(S2, -1.1, 5.0); klemme(S, KX, KY + R + 0.12, -1.5, 0.21); klemme(topp, S2, 0.2 + 1.3 * N, -1.1, 0.29, V);
  // vannkran og slanger, som tegnes på nytt når kjøleren flyttes
  const TX = 3.35, TZ = -1.6; nett(rund(1.1, 0.1, 0.7, 0.04), 'graa', S, [TX, 0.06, TZ]); nett(syl(0.12, 0.15, 1.5), 'krom', S, [TX, 0.85, TZ]); nett(syl(0.17, 0.17, 0.12), 'blaa', S, [TX, 1.68, TZ]); kopier(syl(0.035, 0.035, 0.52, 12), 'blaa', 2, (o, i) => { o.position.set(TX, 1.7, TZ); o.rotation.set(PI / 2, 0, (i * PI) / 2); }, S); nett(syl(0.06, 0.06, 0.4), 'krom', S, [TX - 0.25, 1.25, TZ], [0, 0, PI / 2]); nett(syl(0.26, 0.12, 0.3), 'hvit', S, [TX - 0.35, 0.42, TZ + 0.15]);
  const slm = [malt('blaa'), malt('blaa')], sl = slm.map((m) => nett(new THREE.BufferGeometry(), m, S)); let sistH = -1;
  const slanger = (y0) => ST.forEach(([x, o], i) => {
    const w = (lx1, ly) => new THREE.Vector3(KX + 0.85 + lx1 * C - ly * N, y0 + 0.2 + lx1 * N + ly * C, 0), a = w(x, o * 0.44), b = w(x, o * 0.72);
    const p = i ? [a, b, new THREE.Vector3(a.x + 0.9, b.y + 0.25, -0.75), new THREE.Vector3(2.4, Math.max(1.6, y0 - 1), TZ), new THREE.Vector3(TX - 0.35, 0.95, TZ + 0.15), new THREE.Vector3(TX - 0.35, 0.45, TZ + 0.15)] : [a, b, new THREE.Vector3(b.x + 0.4, Math.max(1.5, b.y - 0.35), -0.7), new THREE.Vector3(2.1, 1.35, TZ + 0.1), new THREE.Vector3(TX - 0.4, 1.25, TZ)];
    sl[i].geometry.dispose(); sl[i].geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0.4), 70, 0.075, 14);
  });
  // erlenmeyerkolber
  const profil = [[0.001, 0.02], [0.56, 0.02], [0.62, 0.08], [0.6, 0.16], [0.23, 0.98], [0.2, 1.1], [0.2, 1.3], [0.25, 1.35]], GX = [ex, ex + 1.5], GZ = 0;
  const ute = [], iGlass = GX.map((x) => { const q = gruppe(S, [x, 0.02, GZ]); lat(profil, q); kant(0.245, q, [0, 1.35, 0]); [0.3, 0.5, 0.7].forEach((y) => { const r = 0.665 - y * 0.44; nett(new THREE.TorusGeometry(r, 0.008, 6, 20, 0.5), 'svart', q, [0, y, 0], [PI / 2, 0, PI / 2 - 0.1]); }); ute.push(q); return vaeske(new THREE.LatheGeometry([[0, 0.03], [0.55, 0.03], [0.59, 0.09], [0.57, 0.16], [0.22, 0.95], [0, 0.95]].map((p) => new THREE.Vector2(...p)), 44), [x, 0.02, GZ]); });
  // prikker: damp, bobler og dråper
  const prikk = (n, farge, r, o = 0.9) => Array.from({ length: n }, () => { const m = nett(kule(r), klart(farge, o, 0), S); m.renderOrder = 5; return m; });
  const dampA = prikk(26, '#f29a4b', 0.036), sky = prikk(16, '#f0a45c', 0.11, 0.6), boble = prikk(14, '#ffffff', 0.045), draper = prikk(4, '#3f9fe0', 0.05);
  S.add(skygge(10.5, 6)); S.children.at(-1).position.set(0.2, 0.004, -0.2);
  const m1 = s.merke('Glass 1', [0, 0, 0]), m2 = s.merke('Glass 2', [0, 0, 0]), mT = s.merke('Termometer', [0, 0, 0]), mK = s.merke('Kjøler', [0, 0, 0]), mKol = s.merke('Kolonne', [0, 0, 0]); s.merke('Varmekappe', [KX + 0.15, -0.3, 1.1]);
  const pos = (m) => s.flytt(m); let t = 0, h = kort, bytt = 0;
  const kulehoyde = (ml) => { let lo = 0, hi = 2; const F = Math.min(1, ml / 330); for (let i = 0; i < 24; i++) { const y = (lo + hi) / 2; if ((y * y * (3 - y)) / 4 < F) lo = y; else hi = y; } return lo; };
  tegn3d = (dt) => {
    t += dt; h += ((f.kolonne ? lang : kort) - h) * Math.min(1, dt * 6); if (Math.abs((f.kolonne ? lang : kort) - h) < 0.002) h = f.kolonne ? lang : kort;
    const bunn = KY + R + 0.42, RR = R - 0.03; kr.scale.y = h; kr.position.y = bunn + h / 2; fyll.visible = f.kolonne && h > 1.4; fyll.position.set(KX, bunn + h / 2, 0); topp.position.y = bunn + h; if (h !== sistH) { sistH = h; slanger(bunn + h); }
    const ey = topp.position.y + eyL - 0.34, NED = 1.46; nedror.scale.y = Math.max(0.01, ey - NED); nedror.position.y = (ey + NED) / 2; nedror.visible = ey > NED + 0.02;
    const y = kulehoyde(volum(f.kolbe)) * RR, yy = KY - RR + y; iKolbe(yy, volum(f.kolbe) < 1 ? 0 : Math.sqrt(Math.max(0, RR ** 2 - (yy - KY) ** 2)));
    bytt += (f.valgt - bytt) * Math.min(1, dt * 6);
    f.samlet.forEach((q, i) => { const v = Math.min(1, volum(q) / 230), H = 0.9 * (1 - (1 - v * 0.95) ** (1 / 2.2)), x = GX[0] + (GX[1] - GX[0]) * (i ? 1 - bytt : bytt); ute[i].position.x = x; iGlass[i](0.06 + H, v < 0.002 ? 0 : Math.min(0.58, 0.63 - H * 0.44), x); pos(i ? m2 : m1)(x, -0.24, 0.7); });
    const kok = f.rate > 0, tetthet = Math.min(1, f.rate / 0.006);
    soyle.scale.y = 0.35 + (f.topp / 110) * 1.25; soyle.position.y = 0.52 + soyle.scale.y / 2;
    lampe.glo(f.effekt > 0 ? 1 : 0, '#ffb52e'); trader.forEach((m) => m.glo(Math.min(1, f.effekt / 160), f.effekt > 200 ? '#ff9a3c' : '#ff5a2c')); bryter.rotation.z = 2.3 - (f.effekt / 300) * 4.6;
    kappe.visible = f.vann; slm.forEach((m, i) => m.glo(f.vann ? 0.55 : 0, i ? '#5b8fe6' : '#2f78d6')); vannprikk.forEach((q, i) => { const p = (t * 0.35 + i / 12) % 1; q.visible = f.vann; q.position.set(B - 0.2 - p * (B - A - 0.4), Math.sin(i * 2.4) * 0.18, Math.cos(i * 2.4) * 0.18); });
    boble.forEach((b, i) => { const p = (t * 1.3 + i * 0.37) % 1; b.visible = kok; b.scale.setScalar(0.5 + p * 0.7); b.position.set(KX + Math.sin(i * 2.1) * 0.35, KY - 0.6 + p * Math.max(0.05, yy - KY + 0.6), Math.cos(i * 1.7) * 0.3); });
    const X0 = KX + 0.85, Y0 = topp.position.y + 0.2;
    dampA.forEach((b, i) => { const p = (t * (0.25 + tetthet * 0.35) + i / dampA.length) % 1; b.visible = kok; if (p < 0.55) { const q = p / 0.55; b.position.set(KX + Math.sin(i * 3 + t * 2) * 0.1, yy + q * (Y0 + 0.31 - yy), Math.cos(i * 5) * 0.09); } else { const u = -0.9 + ((p - 0.55) / 0.45) * (f.vann ? 2.0 : L + 1.2); b.position.set(X0 + u * C, Y0 + u * N, 0); } });
    sky.forEach((b, i) => { const p = (t * 0.4 + i / sky.length) % 1; b.visible = kok && !f.vann; b.position.set(ex + p * 0.7 + Math.sin(i) * 0.25, 1.45 + p * 1.6, 0.2 + Math.cos(i * 2) * 0.3); b.scale.setScalar(0.5 + p); });
    draper.forEach((b, i) => { const p = (t * 0.8 + i / 4) % 1; b.visible = kok && f.vann; if (p < 0.45) { const u = 1.1 + (p / 0.45) * (L + 0.38 - 1.1); b.position.set(X0 + u * C, Y0 + u * N - 0.06, 0); } else { const q = (p - 0.45) / 0.55; b.position.set(ex, ey + 0.34 - q * q * (ey + 0.34 - 0.2), 0); } });
    pos(mT)(KX - 0.95, topp.position.y + 1.75, 0); pos(mK)(X0 + 1.75, Y0 + 0.2, 0.4); pos(mKol)(KX - 0.85, bunn + h / 2, 0.3); mKol.hidden = !f.kolonne;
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
