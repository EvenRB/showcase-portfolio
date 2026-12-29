// Plategrenser og jordskjelv. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skyver, lagStatus, norsk, trykk } from '../felles.js';
import { malt, klart, lagBlekk, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, kule, plate, slange } from '../deler.js';
import { jord, kropp, stoy, ruglete, rygg, hus, skog } from '../land.js';
import { lagPlater, steg } from './logikk.js';

const $ = (id) => document.getElementById(id);
const STED = {
  forbi: 'Slik er det i Tyrkia, langs den nordanatoliske forkastningen.',
  fra: 'Slik er det på Island. Den nordamerikanske og den eurasiske platen glir omtrent 2 cm fra hverandre hvert år.',
  under: 'Slik er det sør for Kreta i Hellas. Den afrikanske platen går ned under Egeerhavet, og Santorini er en av vulkanene.',
  mot: 'Slik ble den kaledonske fjellkjeden til, da Norge og Grønland kolliderte for omtrent 420 millioner år siden. Himalaya vokser slik i dag.',
};
let p = lagPlater('forbi'), gar = true, mal = 0, vei0 = 0;
const s = lagScene({ kamera: [3.0, 6.9, 13], mal: [0, 1.9, 0], bredde: 10.4, hoyde: 6.6, stil: (r) => lagBlekk(r, 4) });
let tegn3d = () => {}, bygg = () => {};
if (s) {
  const S = s.scene, D = 3.4, Z = D / 2, TOPP = 2.6, W = 4.6, B = 0.2, PI = Math.PI, HAV = 2.5;
  const GRESS = '#6da84c', verden = gruppe(S); let deler = gruppe(verden), husene = [], sider = [], magma = [], royk = [], vei = null, sist = '', hoyde = () => TOPP;
  const M = {
    mantel: jord({ a: '#c8502a', b: '#e8793a', varm: 1 }), skorpe: jord({ a: '#c79a6b', b: '#a87650', n: 5, topp: GRESS, stein: 3.05 }), skorpe2: jord({ a: '#b58d86', b: '#8f6a68', n: 5, topp: GRESS, stein: 3.05 }),
    fjellA: jord({ a: '#c79a6b', b: '#a87650', n: 7, topp: GRESS, stein: 2.95, sno: 3.72 }), fjellB: jord({ a: '#b58d86', b: '#8f6a68', n: 7, topp: GRESS, stein: 2.95, sno: 3.72 }), hav: jord({ a: '#59637a', b: '#454d63', n: 3, topp: '#6f7a8f' }), basalt: jord({ a: '#565b6e', b: '#434759', n: 4, topp: '#5a5866', stein: 9 }), kyst: jord({ a: '#c79a6b', b: '#a87650', n: 5, topp: GRESS, hav: HAV, stein: 2.98 }), vann: klart('#3f9be0', 0.55, 0.1),
  };
  const glod = (c = '#ff6a2c') => { const m = malt('gul'); m.glo(1, c); return m; }, LAVA = glod('#ff5a24'), GUL = glod('#ffc23a'), SPR = malt('gul');
  const strekk = (a, b) => (u) => a + (b - a) * u, blokk = (x0, x1, bunn, topp, m, z0 = -Z, z1 = Z, til = deler, nx = 80, nz = 26) => { const X = strekk(x0, x1); return kropp((u, z) => [X(u), bunn(X(u), z)], (u, z) => [X(u), topp(X(u), z)], m, til, z0, z1, nx, nz); };
  const myk = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, klokke = (x, b) => Math.exp(-((x / b) ** 2));
  const settHus = (liste, til, f = hoyde) => liste.forEach(([x, z, c, v = 0]) => { const h = hus(til, x, f(x, z) + 0.03, z, c, 0.95, v); h.userData.x = x; husene.push(h); });
  const plant = (n, x0, x1, til, f = hoyde, ok = () => true, z0 = -Z + 0.2, z1 = Z - 0.2, fro = 1) => { const l = []; for (let i = 0; i < n * 5 && l.length < n; i++) { const a = stoy(i * 3.7 + fro * 17, fro * 5.1), b = stoy(i * 5.3 + fro * 3, fro * 9.7 + 40), x = x0 + (x1 - x0) * Math.min(1, Math.max(0, (a - 0.12) * 1.32)), z = z0 + (z1 - z0) * Math.min(1, Math.max(0, (b - 0.12) * 1.32)); if (ok(x, z)) l.push([x, f(x, z) - 0.02, z, 0.8 + 0.7 * stoy(i, 3)]); } if (l.length) skog(til, l); };
  const naerHus = (l, x, z, a = 0.42) => l.some((h) => Math.hypot(h[0] - x, h[1] - z) < a);
  const kjegle = (x, z, cx, cz, h, r) => { const d = Math.hypot(x - cx, z - cz), t = Math.max(0, 1 - d / r); return h * t ** 1.55 - Math.max(0, 1 - d / 0.17) * 0.22 * Math.min(1, h); };
  const utbrudd = (x, y, z, k) => { nett(syl(0.12, 0.12, 0.03, 24), LAVA, deler, [x, y - 0.12, z]); for (let i = 0; i < 9; i++) magma.push({ m: nett(kule(0.045 * k), i % 2 ? GUL : LAVA, deler), hopp: [x, y - 0.1, z], i, k }); for (let i = 0; i < 7; i++) { const m = nett(kule(0.16 * k), klart('#a6a3b0', 0.45, 0.1), deler); royk.push({ m, fra: [x, y, z], i, k }); } };
  const boble = (sti, n = 5) => { for (let i = 0; i < n; i++) magma.push({ m: nett(kule(0.075), GUL, deler), sti, i: i / n }); };
  bygg = (g) => {
    deler.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); verden.remove(deler); deler = gruppe(verden); husene = []; sider = []; magma = []; royk = []; vei = null; const t = p.type;
    if (t === 'forbi') {
      hoyde = (x, z) => TOPP + 0.34 * (ruglete(x * 0.9 + 9, z * 0.9 + 4) - 0.45) * myk(1.7, 2.8, Math.abs(x - 0.4)) - 0.07 * klokke(z, 0.12);
      for (const r of [-1, 1]) {
        const z0 = r < 0 ? -Z : 0.012, z1 = r < 0 ? -0.012 : Z, c = r < 0 ? M.skorpe2 : M.skorpe; blokk(-W, W, () => B, () => 1.15, M.mantel, z0, z1, deler, 60, 8); blokk(-W, W, () => 1.15, hoyde, c, z0, z1);
        const til = gruppe(deler), l = [[-3.1, 0.95, 'hvit', 0.2], [-1.7, 1.25, 'roed', -0.2], [2.1, 0.85, 'gul', 0.1], [3.2, 1.2, 'hvit', -0.3]].map(([x, z, f, v]) => [x, r * z, f, v]); sider.push({ g: til, r }); settHus(l, til);
        plant(24, -3.3, 3.2, til, hoyde, (x, z) => Math.abs(x - 0.4) > 0.75 && Math.abs(z) > 0.3 && !naerHus(l, x, z), r < 0 ? -Z + 0.15 : 0.3, r < 0 ? -0.3 : Z - 0.15, r + 3);
      }
      const N = 60, bygVei = (b, m) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((N + 1) * 6), 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: (N + 1) * 2 }, () => [0, 1, 0]).flat(), 3)); const ix = []; for (let i = 0; i < N; i++) if (b > 0.1 || i % 4 < 2) ix.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); q.setIndex(ix); const o = nett(q, malt(m, { dobbel: 1 }), deler); o.frustumCulled = false; return { q, b, N }; };
      vei = [bygVei(0.26, 'gummi'), bygVei(0.022, 'hvit')]; slange(Array.from({ length: 30 }, (_, i) => { const x = -W + (2 * W * i) / 29; return [x, hoyde(x, 0) + 0.015, 0]; }), 0.028, SPR, deler, 120);
      for (const e of [-1, 1]) nett(rund(0.03, TOPP - 1.2, 0.04, 0.005), SPR, deler, [e * (W + 0.004), (TOPP + 1.15) / 2, 0]);
    } else if (t === 'fra') {
      const w = 0.16 + g * 1.5, dal = TOPP - 0.46, kant = (x) => { const a = Math.abs(x) - w; return dal + 0.2 * myk(0, 0.1, a) + 0.13 * myk(0.26, 0.34, a) + 0.13 * myk(0.52, 0.62, a); };
      const cz = [[0, 0.75, 0.24 + g * 0.5], [0, -0.1, 0.16 + g * 0.3], [0, -0.95, 0.2 + g * 0.42]]; hoyde = (x, z) => Math.max(kant(x), dal + 0.06 * (ruglete(x * 4, z * 4) - 0.4) + Math.max(...cz.map(([a, b, h]) => kjegle(x, z, a, b, h, 0.35 + h * 0.75)))) + 0.26 * (ruglete(x * 0.9 + 3, z * 0.9) - 0.45) * myk(w + 0.7, w + 1.5, Math.abs(x));
      const under = (x) => 1.35 + 0.42 * klokke(x, w + 0.25); blokk(-W, W, () => B, (x) => under(x) + 0.02, M.mantel, -Z + 0.01, Z - 0.01);
      for (const r of [-1, 1]) blokk(r < 0 ? -W : w, r < 0 ? -w : W, under, hoyde, M.skorpe); blokk(-w, w, under, hoyde, M.basalt, -Z, Z, deler, 60, 46);
      nett(new THREE.SphereGeometry(1, 36, 20), LAVA, deler, [0, 1.5, Z - 0.02]).scale.set(0.42 + g * 0.25, 0.17, 0.05); nett(rund(0.1, 0.62, 0.05, 0.02), LAVA, deler, [0, 1.85, Z - 0.005]); slange(Array.from({ length: 26 }, (_, i) => { const z = -Z + (D * i) / 25; return [0, hoyde(0, z) + 0.01, z]; }), 0.035, SPR, deler); boble([[0, 0.7, Z + 0.03], [0, 2.1, Z + 0.03]]); if (g > 0.12) cz.forEach(([x, z, h], i) => i !== 1 && utbrudd(x, hoyde(x + 0.17, z) + 0.06, z, 0.5 + g * 0.5));
      const l = [[1.2, 0.8, 'hvit', 0.3], [2.1, -0.6, 'roed', -0.2], [2.9, 1.0, 'gul', 0.1]].flatMap(([x, z, f, v]) => [-1, 1].map((r) => [r * (w + 0.55 + (x * (W - w - 1.1)) / 3.4), z * r, f, v])); settHus(l, deler); for (const r of [-1, 1]) plant(18, r * (w + 0.85), r * (W - 0.25), deler, hoyde, (x, z) => !naerHus(l, x, z), undefined, undefined, r + 5);
    } else if (t === 'under') {
      const ex = 1.7 + g * 1.5, ey = 0.72 - g * 0.18, kurve = new THREE.CatmullRomCurve3([[-W, 2.02], [-3.2, 2.02], [-1.7, 1.96], [-0.6, 1.72], [0.4, 1.3], [ex, ey]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'catmullrom', 0.5), pk = kurve.getPoints(160), sy = (x) => { const i = pk.findIndex((q) => q.x >= x); return i < 1 ? (i ? -9 : pk[0].y) : pk[i - 1].y + ((pk[i].y - pk[i - 1].y) * (x - pk[i - 1].x)) / (pk[i].x - pk[i - 1].x || 1); };
      const vx = 2.45, vz = 0.55, vh = 0.45 + g * 1.05; const land = (x, z) => 1.92 + (TOPP - 1.92) * myk(-1.35, 0.75, x + 0.18 * (ruglete(z * 1.4, 2) - 0.45) * 2) + 0.3 * (ruglete(x * 0.9 + 5, z * 0.9 + 1) - 0.42) * myk(0.6, 1.4, x); hoyde = (x, z) => land(x, z) + kjegle(x, z, vx, vz, vh, 0.6 + vh * 0.75) + kjegle(x, z, 3.7, -1.1, vh * 0.5, 0.75);
      blokk(-W, W, () => B, (x) => Math.max(B + 0.1, x < -1.35 ? sy(x) - 0.2 : Math.max(1.34, x < 0.6 ? sy(x) - 0.2 : 0)), M.mantel, -Z + 0.02, Z - 0.02);
      kropp((u) => { const q = kurve.getPoint(u), n = kurve.getTangent(u); return [q.x + n.y * 0.42, Math.max(B + 0.02, q.y - n.x * 0.42)]; }, (u, z) => { const q = kurve.getPoint(u); return [q.x, q.y + 0.06 * (ruglete(q.x * 2, z * 2) - 0.45) * (q.x < -1.5 ? 1 : 0)]; }, M.hav, deler, -Z, Z + 0.012, 90, 14);
      blokk(-1.35, W, (x) => Math.max(1.33, sy(x) + 0.015), hoyde, M.kyst, -Z, Z, deler, 130, 60); const kyst = (z) => { let x = -1.3; while (land(x, z) < HAV - 0.005 && x < 1.5) x += 0.02; return x; };
      kropp((u, z) => { const x = -W + (kyst(z) + W) * u; return [x, x < -1.35 ? sy(x) + 0.02 : Math.min(HAV, land(x, z) + 0.008)]; }, (u, z) => [-W + (kyst(z) + W) * u, HAV], M.vann, deler, -Z, Z + 0.005, 60, 24).renderOrder = 4;
      const mx = Math.min(ex, 2.15), my = 1.0; nett(new THREE.SphereGeometry(1, 36, 20), LAVA, deler, [vx, 1.62, Z - 0.02]).scale.set(0.42, 0.15, 0.05); boble([[mx, my, Z + 0.03], [vx, 1.55, Z + 0.03]]); boble([[vx, 1.7, Z + 0.03], [vx, TOPP + 0.05, Z + 0.03]], 3); if (g > 0.05) utbrudd(vx, hoyde(vx + 0.17, vz) + 0.08, vz, 0.6 + g * 0.6);
      const l = [[1.15, 1.2, 'hvit', 0.3], [1.0, -0.4, 'roed', 0], [1.45, -1.2, 'gul', 0.2], [4.05, 1.1, 'hvit', -0.3]]; settHus(l, deler); plant(26, 0.75, W - 0.2, deler, hoyde, (x, z) => !naerHus(l, x, z) && hoyde(x, z) < TOPP + 0.2 && hoyde(x, z) > HAV + 0.05, undefined, undefined, 8);
      kropp((u) => { const q = kurve.getPoint(0.47 + u * 0.25); return [q.x, q.y - 0.012]; }, (u) => { const q = kurve.getPoint(0.47 + u * 0.25); return [q.x, q.y + 0.035]; }, SPR, deler, -Z - 0.01, Z + 0.03, 40, 1);
    } else {
      const h = 0.12 + g * 1.55, b = 1.1 + g * 0.35, rot = 0.1 + g * 0.8; hoyde = (x, z) => TOPP + h * klokke(x, b) * (0.35 + 0.95 * rygg(x * 0.95 + 2.2, z * 0.8 + 1.3)) + 0.28 * (ruglete(x * 0.9 + 6, z * 0.9) - 0.45) * myk(1.6, 2.6, Math.abs(x)); const bunn = (x) => 1.35 - rot * klokke(x, 1.15);
      blokk(-W, W, () => B, (x) => bunn(x) + 0.02, M.mantel, -Z + 0.01, Z - 0.01); for (const m of [M.fjellA, M.fjellB]) m.uniforms.fold.value = g; blokk(-W, 0, bunn, hoyde, M.fjellA, -Z, Z, deler, 110, 60); blokk(0, W, bunn, hoyde, M.fjellB, -Z, Z, deler, 110, 60);
      slange([[0, bunn(0) + 0.03, Z + 0.01], [0, (bunn(0) + TOPP) / 2, Z + 0.01], [0, hoyde(0, Z) - 0.02, Z + 0.01]], 0.03, SPR, deler);
      const l = [[2.7, 0.9, 'hvit', 0.2], [3.4, -0.5, 'roed', -0.2], [3.95, 1.0, 'gul', 0.1]].flatMap(([x, z, f, v]) => [-1, 1].map((r) => [r * x, z, f, v])); settHus(l, deler); for (const r of [-1, 1]) plant(26, r * 1.5, r * (W - 0.2), deler, hoyde, (x, z) => !naerHus(l, x, z) && hoyde(x, z) < 2.95, undefined, undefined, r + 11);
    }
    sist = `${t}${g.toFixed(3)}`;
  };
  const pil = [[-0.55, -0.1], [0.15, -0.1], [0.15, -0.25], [0.6, 0], [0.15, 0.25], [0.15, 0.1], [-0.55, 0.1]], piler = [-1, 1].map((r) => { const g = gruppe(S); plate(pil, 0.12, 'blaa', g, [0, 0, -0.06], null, 0.025); return { g, r }; });
  S.add(skygge(13, 7)); S.children.at(-1).position.set(0, 0.0, 0.1); const m1 = s.merke('Spenningen vokser', [0, 0, 0]); s.merke('Mantel', [-3.9, 0.62, Z + 0.05]); s.merke('Jordskorpe', [-3.75, 1.72, Z + 0.05]); let t = 0; const c = new THREE.Color(), gul = new THREE.Color('#ffd23f'), rod = new THREE.Color('#e4372b');
  tegn3d = (dt) => {
    t += dt; const k = `${p.type}${p.geo.toFixed(3)}`; if (k !== sist) bygg(p.geo);
    const andel = Math.min(1, p.spenning / (p.feste * (p.grense ?? 1))), a = p.rist * p.rist; verden.position.set(Math.sin(t * 61) * 0.1 * a, Math.sin(t * 83) * 0.05 * a, Math.sin(t * 47) * 0.05 * a);
    c.copy(gul).lerp(rod, andel); SPR.glo(0.95, c); const SK = 0.16, tot = (p.forskjovet - vei0 + p.spenning) * SK, laas = (p.forskjovet - vei0) * SK; if (tot > 2.6) vei0 = p.forskjovet;
    husene.forEach((h, i) => { h.rotation.z = Math.sin(t * 40 + i) * 0.16 * a; }); sider.forEach((q) => { q.g.position.x = (q.r * tot) / 2; });
    vei?.forEach(({ q, b, N }) => { const P = q.attributes.position; for (let i = 0; i <= N; i++) { const z = -Z + (D * i) / N, n = Math.min(1, Math.abs(z) / 1.3), e = n * n * (3 - 2 * n), x = 0.4 + (Math.sign(z) * (laas + (tot - laas) * e)) / 2, y = hoyde(x, z) + (b > 0.1 ? 0.025 : 0.034); P.setXYZ(i * 2, x - b, y, z); P.setXYZ(i * 2 + 1, x + b, y, z); } P.needsUpdate = true; });
    magma.forEach((q) => { if (q.hopp) { const f = (t * 0.8 + q.i * 0.271) % 1, v = q.i * 2.4; q.m.position.set(q.hopp[0] + Math.sin(v) * f * 0.45 * q.k, q.hopp[1] + (f * 1.9 - f * f * 2.1) * q.k, q.hopp[2] + Math.cos(v) * f * 0.45 * q.k); } else { const f = (t * 0.25 + q.i) % 1; q.m.position.set(...q.sti[0].map((v, i) => v + (q.sti[1][i] - v) * f)); } });
    royk.forEach((q) => { const f = (t * 0.16 + q.i / 7) % 1; q.m.position.set(q.fra[0] + f * 0.7 + Math.sin(q.i * 2) * 0.08, q.fra[1] + 0.1 + f * 1.1 * q.k, q.fra[2] + Math.cos(q.i * 3) * 0.08); q.m.scale.setScalar(0.4 + f * 1.5); q.m.material.uniforms.body.value = 0.5 * (1 - f); });
    const inn = p.type === 'under' || p.type === 'mot';
    piler.forEach(({ g, r }) => { const sv = gar ? Math.sin(t * 2.5) * 0.12 : 0; if (p.type === 'forbi') { g.position.set(r * 3.5 + r * sv, 3.55, r * 0.95); g.rotation.z = r > 0 ? 0 : PI; } else { const ut = inn ? -r : r; g.position.set(r * 3.7 + ut * sv, 3.6, 0.9); g.rotation.z = ut > 0 ? 0 : PI; } g.visible = !(p.type === 'under' && r > 0); });
    s.flytt(m1)(...({ forbi: [-0.4, 3.35, 0], fra: [0, 4.1, 0.6], under: [-1.0, 1.2, 1.8], mot: [0, 0.6, 1.8] })[p.type]); m1.textContent = p.rist > 0.05 ? 'Skjelv!' : 'Spenningen vokser'; m1.classList.toggle('varsel', p.rist > 0.05 || andel > 0.8);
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
