// Sikringsskapet. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skilt } from '../felles.js';
import { malt, klart, glass, lagBlekk, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, kule, dreid, plate, slange, ror, kopier, skap, skinne, strom } from '../deler.js';
import { lagSkap, steg, slaPa, test, maling } from './logikk.js';

const $ = (id) => document.getElementById(id);
const { kurser } = lagSkap();
let valgt = kurser[0];
const slaBryter = (k) => { if (k.pa) { k.pa = false; k.hvorfor = 'av'; } else slaPa(k); };

/* ---------- 3D ---------- */
const s = lagScene({ kamera: [1.4, 6.0, 16], mal: [0, 4.2, 0], bredde: 9.6, hoyde: 11, maksAvstand: 26, stil: (r) => lagBlekk(r, 4) });
let tegn3d = () => {};
if (s) {
  const S = s.scene, PI = Math.PI, Y = 4.1, X = [-0.35, 0.95, 2.25], treff = [], klikk = (geo, pos, fn) => { const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); o.position.set(...pos); o.userData = { klikk: fn, utenBlekk: true }; treff.push(o); S.add(o); };
  /* skapet */
  const K = skap(S, [0, Y, 0], 6.7, 2.55, 0.8); nett(rund(6.5, 2.35, 0.03, 0.01), 'graa', K, [0, 0, -0.35]); skinne(K, 0, 6.3, -0.27);
  // moduler på skinnen: hus med nese, klemmer og hendel
  const modul = (x, b, farge = 'hvit') => { const g = gruppe(S, [x, Y, 0]); nett(rund(b, 1.3, 0.42, 0.04), farge, g, [0, 0, 0]); nett(rund(b, 0.66, 0.26, 0.04), farge, g, [0, 0, 0.3]); const n = Math.round(b / 0.42); for (const e of [-1, 1]) for (let i = 0; i < n; i++) { const kx = (i - (n - 1) / 2) * 0.42; nett(syl(0.095, 0.095, 0.03, 24), 'svart', g, [kx, e * 0.5, 0.21], [PI / 2, 0, 0]); nett(syl(0.07, 0.07, 0.03, 20), 'messing', g, [kx, e * 0.5, 0.215], [PI / 2, 0, 0]); nett(rund(0.11, 0.018, 0.01, 0.003), 'svart', g, [kx, e * 0.5, 0.233], [0, 0, 0.6]); } return g; };
  const hendel = (g, x, b = 0.3) => { const h = gruppe(g, [x, 0.02, 0.38]); nett(syl(0.12, 0.12, b, 24), 'svart', h, null, [0, 0, PI / 2]); nett(rund(b * 0.9, 0.15, 0.32, 0.04), 'svart', h, [0, 0, 0.17]); return h; };
  const hm = modul(-2.5, 0.86); hendel(hm, 0, 0.62).rotation.x = -0.55; const im = skilt('I', 0.2); im.position.set(0, -0.23, 0.44); hm.add(im);
  const ov = modul(-1.55, 0.72); for (const x of [-0.17, 0.17]) { nett(rund(0.26, 0.42, 0.06, 0.02), 'graa', ov, [x, 0.02, 0.43]); const q = malt('groenn'); q.glo(0.6, '#35b871'); nett(rund(0.13, 0.08, 0.03, 0.01), q, ov, [x, -0.08, 0.46]); }
  const br = kurser.map((k, i) => { const g = modul(X[i], 1.05), h = hendel(g, -0.2); nett(rund(0.2, 0.2, 0.08, 0.03), 'gul', g, [0.26, 0.06, 0.45]); const I = skilt('I', 0.22), O = skilt('O', 0.22); I.position.set(-0.2, -0.24, 0.44); O.position.copy(I.position); const T = skilt('T', 0.13); T.position.set(0.26, 0.06, 0.5); g.add(I, O, T); klikk(new THREE.BoxGeometry(1.15, 1.4, 1), [X[i], Y, 0.3], () => { valgt = k; slaBryter(k); }); return { hendel: h, I, O }; });
  // N-skinne og jordskinne nederst i skapet
  for (const [x, m] of [[-1.7, 'blaa'], [1.7, 'groenn']]) { nett(rund(1.9, 0.12, 0.12, 0.02), 'messing', K, [x, -1.04, -0.22]); for (const e of [-1, 1]) nett(rund(0.12, 0.2, 0.2, 0.02), m, K, [x + e * 0.95, -1.04, -0.25]); kopier(syl(0.035, 0.035, 0.04, 12), 'stal', 9, (o, n) => { o.position.set(x - 0.76 + n * 0.19, -1.04, -0.15); o.rotation.x = PI / 2; }, K); }
  /* ledere */
  const prikkM = klart('#ffc21f', 1, 0), leder = (p, r = 0.05, m = 'gummi') => ror(p, r, m, S, 0.18), lagStrom = (o, n, r = 0.085) => ({ v: strom(S, o.userData.sti, n, r, prikkM) });
  const inn = leder([[-4.1, 7.6, 0], [-4.1, Y + 1.0, 0], [-2.5, Y + 1.0, 0], [-2.5, Y + 0.6, 0]], 0.09), samle = leder([[-2.5, Y - 0.6, 0.12], [-2.5, Y - 0.82, 0.12], [-1.03, Y - 0.82, 0.12], [-1.03, Y + 0.84, 0.12], [2.25, Y + 0.84, 0.12]], 0.06, 'brun'); X.forEach((x) => leder([[x, Y + 0.84, 0.12], [x, Y + 0.6, 0.12]], 0.05, 'brun'));
  const hoved = [lagStrom(inn, 6, 0.12), lagStrom(samle, 12)];
  /* apparater */
  const AX = [[-4.1, -2.75, -1.4], [0.35, 1.75], [3.9]], skive = (r, h, m, til, pos) => nett(syl(r, r, h), m, til, pos, [PI / 2, 0, 0]);
  const lag = {
    Vannkoker: (g) => { nett(syl(0.42, 0.45, 0.1), 'svart', g, [0, 0.05, 0]); dreid([[0, 0.12], [0.41, 0.12], [0.42, 0.18], [0.31, 1.0], [0, 1.0]], 'stal', g); dreid([[0, 1.0], [0.32, 1.0], [0.3, 1.07], [0.06, 1.12], [0.06, 1.18], [0, 1.18]], 'svart', g); slange([[0.3, 0.95, 0], [0.62, 0.95, 0], [0.62, 0.35, 0], [0.4, 0.28, 0]], 0.055, 'svart', g); nett(new THREE.ConeGeometry(0.13, 0.3, 20), 'stal', g, [-0.35, 0.9, 0], [0, 0, 0.9]); nett(rund(0.09, 0.45, 0.05, 0.02), klart('#cfe9fa', 0.7, 0), g, [-0.02, 0.58, 0.36], [-0.13, 0, 0]); const l = malt('hvit'); nett(rund(0.16, 0.09, 0.05, 0.02), l, g, [0, 0.22, 0.41]); return (p) => l.glo(p ? 1 : 0, '#2f9be0'); },
    Kokeplate: (g) => { nett(rund(1.1, 0.2, 0.9, 0.05), 'hvit', g, [0, 0.16, 0]); for (const x of [-0.4, 0.4]) nett(syl(0.06, 0.06, 0.08), 'svart', g, [x, 0.04, 0.3]); nett(syl(0.42, 0.42, 0.05), 'stal', g, [0, 0.28, -0.04]); const l = malt('graa'); nett(syl(0.37, 0.37, 0.06), l, g, [0, 0.31, -0.04]); for (const r of [0.13, 0.24]) nett(new THREE.TorusGeometry(r, 0.012, 6, 40), 'svart', g, [0, 0.342, -0.04], [PI / 2, 0, 0]); skive(0.08, 0.08, 'svart', g, [0.33, 0.17, 0.47]); return (p) => l.glo(p ? 1 : 0, '#f2502e'); },
    'Brødrister': (g) => { nett(rund(0.98, 0.62, 0.56, 0.14), 'roed', g, [0, 0.38, 0]); nett(rund(1.0, 0.08, 0.58, 0.03), 'svart', g, [0, 0.05, 0]); const l = malt('svart'); for (const z of [-0.12, 0.12]) { nett(rund(0.7, 0.03, 0.11, 0.01), l, g, [0, 0.69, z]); nett(rund(0.52, 0.42, 0.07, 0.05), 'tre', g, [0, 0.72, z]); } nett(rund(0.05, 0.34, 0.03, 0.01), 'svart', g, [0.49, 0.4, 0]); nett(rund(0.12, 0.07, 0.16, 0.02), 'svart', g, [0.54, 0.5, 0]); skive(0.07, 0.05, 'krom', g, [0.28, 0.24, 0.29]); return (p) => l.glo(p ? 1 : 0, '#ff8a3c'); },
    Lampe: (g) => { dreid([[0, 0], [0.32, 0], [0.32, 0.05], [0.1, 0.12], [0.04, 0.16], [0, 0.16]], 'messing', g); nett(syl(0.035, 0.035, 1.1), 'messing', g, [0, 0.68, 0]); const l = malt('hvit', { dobbel: 1 }), q = malt('hvit'); nett(new THREE.CylinderGeometry(0.24, 0.46, 0.55, 44, 1, true), l, g, [0, 1.42, 0]); nett(kule(0.13), q, g, [0, 1.28, 0]); return (p) => { l.glo(p ? 0.75 : 0, '#ffdf6b'); q.glo(p ? 1 : 0, '#fff0a8'); }; },
    TV: (g) => { nett(rund(1.4, 0.86, 0.08, 0.03), 'svart', g, [0, 0.8, 0]); nett(rund(0.6, 0.4, 0.12, 0.04), 'svart', g, [0, 0.75, -0.08]); nett(rund(0.12, 0.35, 0.06, 0.02), 'svart', g, [0, 0.25, -0.03]); nett(rund(0.7, 0.05, 0.4, 0.02), 'svart', g, [0, 0.03, 0]); const l = malt('gummi'); nett(rund(1.3, 0.74, 0.02, 0.005), l, g, [0, 0.82, 0.045]); return (p) => l.glo(p ? 1 : 0, '#6fc3ff'); },
    Vaskemaskin: (g) => { nett(rund(1.2, 1.4, 1, 0.05), 'hvit', g, [0, 0.72, 0]); nett(rund(1.16, 0.24, 0.04, 0.02), 'graa', g, [0, 1.27, 0.5]); nett(rund(0.34, 0.15, 0.03, 0.01), 'hvit', g, [-0.36, 1.27, 0.53]); skive(0.08, 0.08, 'krom', g, [0.05, 1.27, 0.54]); nett(new THREE.TorusGeometry(0.36, 0.055, 14, 50), 'krom', g, [0, 0.62, 0.52]); const t = gruppe(g, [0, 0.62, 0.42]); skive(0.34, 0.04, 'svart', t, [0, 0, 0]); for (let i = 0; i < 3; i++) nett(rund(0.07, 0.2, 0.05, 0.02), 'krom', gruppe(t, null, [0, 0, (i * 2 * PI) / 3]), [0, 0.24, 0.04]); for (const [x, y, m] of [[0.06, 0.08, 'roed'], [-0.12, -0.04, 'gul'], [0.08, -0.12, 'hvit']]) { const q = nett(kule(0.13), m, t, [x, y, 0.02]); q.scale.z = 0.4; } nett(new THREE.SphereGeometry(0.33, 36, 12, 0, 2 * PI, 0, PI / 2), glass('#8ecbf2', 0.3), g, [0, 0.62, 0.5], [PI / 2, 0, 0]).scale.y = 0.3; for (const x of [-0.45, 0.45]) nett(syl(0.06, 0.06, 0.05), 'svart', g, [x, 0.02, 0.35]); const l = malt('graa'); skive(0.045, 0.04, l, g, [0.4, 1.27, 0.53]); return (p, dt) => { l.glo(p ? 1 : 0, '#17b26a'); if (p) t.rotation.z += dt * 5; }; },
  };
  const grener = [];
  kurser.forEach((k, i) => k.ting.forEach((t, j) => {
    const x = AX[i][j], z = 0.1, yK = 2.02, g = gruppe(S, [x, 0, 0.75]), vis = lag[t.navn](g);
    // stikkontakt med støpsel
    nett(rund(0.56, 0.56, 0.08, 0.05), 'hvit', S, [x, yK, -0.06]); skive(0.21, 0.06, 'graa', S, [x, yK, 0]); skive(0.17, 0.22, 'hvit', S, [x, yK, 0.12]); skive(0.12, 0.06, 'hvit', S, [x, yK, 0.24]);
    const yG = 2.6, o = leder(Math.abs(x - X[i]) < 0.1 ? [[X[i], Y - 0.6, z], [x, yK + 0.25, z]] : [[X[i], Y - 0.6, z], [X[i], yG, z], [x, yG, z], [x, yK + 0.25, z]], 0.055, 'hvit'); o.userData.oid = 200 + i;
    slange([[x, yK, 0.26], [x + 0.05, yK - 0.2, 0.42], [x + 0.2, 1.1, 0.3], [x + 0.1, 0.4, 0.15], [x, 0.25, 0.45]], 0.035, 'gummi', S); klikk(new THREE.BoxGeometry(1.2, 1.8, 1), [x, 0.85, 0.75], () => { valgt = k; t.pa = !t.pa; });
    grener.push({ k, t, ...lagStrom(o, 9), vis, merke: s.merke(t.navn, [x, j % 2 ? -0.62 : -0.26, 1.1]) });
  }));
  /* det åpnede vernet, i stor størrelse */
  const VY = 7.35, W = gruppe(S, [0.35, VY, 0.2]), omriss = [[-2.9, -1.35], [2.9, -1.35], [2.9, 0.75], [1.45, 0.75], [1.45, 1.3], [-1.45, 1.3], [-1.45, 0.75], [-2.9, 0.75]];
  plate(omriss, 0.05, 'graa', W, [0, 0, -0.5]); { const f = new THREE.Shape(omriss.map((p) => new THREE.Vector2(...p))); f.holes.push(new THREE.Path([[-2.8, -1.25], [-2.8, 0.65], [-1.35, 0.65], [-1.35, 1.2], [1.35, 1.2], [1.35, 0.65], [2.8, 0.65], [2.8, -1.25]].map((p) => new THREE.Vector2(...p)))); nett(new THREE.ExtrudeGeometry(f, { depth: 0.75, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), 'hvit', W, [0, 0, -0.45]); }
  for (const [x, y] of [[-2.65, -1.1], [2.65, -1.1], [-1.2, 1.05], [1.2, 1.05]]) nett(syl(0.07, 0.07, 0.7), 'graa', W, [x, y, -0.12], [PI / 2, 0, 0]);
  const klem = (x, y) => { nett(rund(0.44, 0.44, 0.44, 0.03), 'messing', W, [x, y, -0.1]); nett(syl(0.13, 0.13, 0.08), 'stal', W, [x, y, 0.15], [PI / 2, 0, 0]); nett(rund(0.2, 0.035, 0.02, 0.005), 'svart', W, [x, y, 0.195], [0, 0, 0.5]); };
  const F = 0.35, Q = -0.92; for (const x of [-2.45, 2.45]) { klem(x, F); klem(x, Q); const e = Math.sign(x); ror([[x, F, -0.1], [x + e * 1.05, F, -0.1]], 0.1, 'brun', W); ror([[x, Q, -0.1], [x + e * 1.05, Q, -0.1]], 0.1, 'blaa', W); }
  // fast kontakt, bevegelig kontaktarm og hendel
  nett(rund(0.75, 0.09, 0.22, 0.02), 'kobber', W, [-1.95, F, -0.1]); nett(syl(0.08, 0.08, 0.08), 'krom', W, [-1.66, F + 0.08, -0.1]);
  const arm = gruppe(W, [-0.8, F + 0.13, -0.1]); nett(rund(0.95, 0.1, 0.18, 0.03), 'kobber', arm, [-0.44, 0.06, 0]); nett(syl(0.08, 0.08, 0.08), 'krom', arm, [-0.86, -0.01, 0]); nett(syl(0.1, 0.1, 0.34), 'stal', arm, null, [PI / 2, 0, 0]);
  const spak = gruppe(W, [-0.55, 1.12, -0.1]); nett(syl(0.24, 0.24, 0.4), 'svart', spak, null, [PI / 2, 0, 0]); nett(rund(0.26, 0.62, 0.36, 0.06), 'svart', spak, [0, 0.38, 0]); const stang = nett(syl(0.028, 0.028, 1, 12), 'stal', W);
  nett(rund(0.34, 0.2, 0.3, 0.04), 'gul', W, [0.75, 1.36, -0.1]); const TT = skilt('T', 0.18); TT.position.set(0.75, 1.36, 0.06); W.add(TT);
  // lysbuekammer
  kopier(rund(0.05, 0.62, 0.4, 0.008), 'blikk', 9, (o, i) => o.position.set(-2.0 + i * 0.105, -0.22, -0.14), W); for (const y of [-0.57, 0.12]) nett(rund(1.0, 0.04, 0.42, 0.01), 'keramikk', W, [-1.58, y, -0.14]);
  const bue = [0, 1, 2].map((i) => { const m = malt('gul'); m.glo(1, i ? '#fff3b0' : '#ffb52e'); const o = nett(new THREE.IcosahedronGeometry(0.16 - i * 0.035, 0), m, W); o.visible = false; return o; });
  // spole med kjerne som rykker til
  const vikl = Array.from({ length: 181 }, (_, i) => { const a = (i / 180) * 2 * PI * 7; return [-0.36 + (i / 180) * 0.78, F + 0.02 + Math.cos(a) * 0.25, -0.1 + Math.sin(a) * 0.25]; }), kv = vikl.map((p) => new THREE.Vector3(...p)); const spole = malt('kobber'); nett(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kv), 420, 0.042, 10), spole, W); for (const x of [-0.45, 0.5]) nett(syl(0.32, 0.32, 0.04), 'keramikk', W, [x, F + 0.02, -0.1], [0, 0, PI / 2]);
  const kjerne = nett(syl(0.12, 0.12, 0.9), 'stal', W, [0.22, F + 0.02, -0.1], [0, 0, PI / 2]); slange([[-0.78, F + 0.1, 0.08], [-0.62, F - 0.12, 0.16], [-0.4, F - 0.2, 0.05]], 0.04, 'kobber', W);
  // bimetall: to lag som bøyer seg mot venstre
  const bim = [malt('messing'), malt('stal')], ledd = []; { let p = gruppe(W, [0.98, -0.52, -0.1]); nett(rund(0.3, 0.14, 0.3, 0.02), 'messing', W, [0.98, -0.56, -0.1]); for (let i = 0; i < 9; i++) { for (const e of [0, 1]) nett(rund(0.055, 0.115, 0.26, 0.004), bim[e], p, [e ? -0.028 : 0.028, 0.055, 0]); ledd.push(p); p = gruppe(p, [0, 0.105, 0]); } } slange([[0.44, F - 0.18, 0.06], [0.62, F - 0.05, 0.2], [0.8, F + 0.2, 0.15], [0.95, F + 0.05, 0.06]], 0.035, 'kobber', W);
  // jordfeilring: begge lederne går gjennom
  const ring = gruppe(W, [1.62, -0.42, -0.08], [0, PI / 2 - 0.55, 0]), rm = malt('stal'); nett(new THREE.TorusGeometry(0.4, 0.13, 18, 60), rm, ring); for (let i = 0; i < 12; i++) { const a = -0.5 + i * 0.09; nett(new THREE.TorusGeometry(0.15, 0.022, 8, 24), 'kobber', ring, [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0], [PI / 2, a, 0]); }
  ror([[1.0, -0.56, -0.08], [1.25, -0.27, -0.08], [2.0, -0.27, -0.08], [2.25, F, -0.08]], 0.055, 'brun', W, 0.12); ror([[-2.3, Q, -0.05], [0.9, Q, -0.05], [1.2, -0.52, -0.08], [2.0, -0.52, -0.08], [2.3, Q, -0.08]], 0.055, 'blaa', W, 0.12);
  nett(rund(0.72, 0.5, 0.05, 0.01), 'groenn', W, [0.3, -0.42, -0.35]); nett(rund(0.26, 0.17, 0.09, 0.01), 'svart', W, [0.2, -0.42, -0.29]); for (const y of [-0.3, -0.54]) nett(syl(0.04, 0.04, 0.16), 'messing', W, [0.52, y, -0.28], [0, 0, PI / 2]);
  const bane = (p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'catmullrom', 0.2), ut = strom(W, bane([[-3.5, F, 0.12], [-2.2, F + 0.02, 0.22], [-0.8, F + 0.2, 0.22], [0.5, F, 0.3], [0.85, F + 0.12, 0.25], [1.0, F, 0.25], [1.05, -0.5, 0.25], [1.3, -0.27, 0.15], [2.0, -0.27, 0.15], [2.3, F, 0.25], [3.5, F, 0.12]]), 16, 0.075, prikkM), hjem = strom(W, bane([[3.5, Q, 0.12], [2.3, Q, 0.25], [2.0, -0.52, 0.12], [1.2, -0.52, 0.12], [0.9, Q, 0.12], [-3.5, Q, 0.12]]), 16, 0.075, prikkM);
  // forstørrelsesstreker fra vernet i skapet
  const lupe = [-1, 1].map(() => { const o = nett(syl(0.02, 0.02, 1, 8), 'svart', S); o.userData.utenBlekk = true; return o; }), mellom = (o, a, b) => { o.position.copy(a).add(b).multiplyScalar(0.5); o.scale.y = a.distanceTo(b); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); };
  klikk(new THREE.BoxGeometry(5.8, 2.7, 0.8), [0.35, VY, 0.2], () => slaBryter(valgt));
  S.add(skygge(12, 4)); S.children.at(-1).position.set(0, 0.004, 0.6);
  s.merke('Inntak', [-4.1, 7.85, 0]); s.merke('Hovedbryter', [-3.3, Y + 1.45, 0.4], 'bred'); s.merke('Overspenningsvern', [-2.2, Y - 1.5, 0.4], 'bred');
  const kM = kurser.map((k, i) => s.merke(k.navn, [X[i], Y + 0.52, 0.5])), dM = { kontakt: s.merke('Kontakt', [-1.75, VY + 1.12, 0.4]), kort: s.merke('Spole', [0.38, VY + 0.95, 0.4]), over: s.merke('Bimetall', [1.5, VY + 0.98, 0.4]), jord: s.merke('Jordfeilring', [2.25, VY - 1.62, 0.4]) }; s.merke('Lysbuekammer', [-1.05, VY - 1.62, 0.4], 'bred');
  /* klikk på bryter eller apparat */
  const strale = new THREE.Raycaster(), pk = new THREE.Vector2(); let ned;
  const finn = (e) => { const r = s.dom.getBoundingClientRect(); pk.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); strale.setFromCamera(pk, s.cam); return strale.intersectObjects(treff)[0]?.object; };
  s.dom.addEventListener('pointerdown', (e) => { ned = [e.clientX, e.clientY]; });
  s.dom.addEventListener('pointerup', (e) => { if (ned && Math.hypot(e.clientX - ned[0], e.clientY - ned[1]) < 6) { finn(e)?.userData.klikk(); panel(); } });
  s.dom.addEventListener('pointermove', (e) => { s.dom.style.cursor = finn(e) ? 'pointer' : 'grab'; });
  let gt = 0, slag = 0, aapen = 0, bx = X[0]; const fart = (A) => 0.08 + Math.min(A, 40) * 0.018, A0 = new THREE.Vector3(), B0 = new THREE.Vector3();
  tegn3d = (dt) => {
    let sum = 0;
    kurser.forEach((k, i) => {
      sum += maling(k).ut; const b = br[i]; b.hendel.rotation.x += ((k.pa ? -0.55 : 0.75) - b.hendel.rotation.x) * Math.min(1, dt * 18); b.I.visible = k.pa; b.O.visible = !k.pa;
      kM[i].classList.toggle('varsel', !k.pa); kM[i].classList.toggle('paa', k === valgt && k.pa); if (k.ny) { k.ny = false; if (k === valgt) { if (k.hvorfor === 'kort') gt = 0.7; slag = 1; } }
    });
    hoved.forEach((o) => o.v(sum > 0.02, fart(sum), dt));
    grener.forEach((g) => { const p = g.k.pa && g.t.pa; g.v(p, fart(g.t.watt / 230), dt); g.vis(p, dt); g.merke.classList.toggle('paa', p); });
    // det store vernet følger kursen som er valgt
    const k = valgt, I = maling(k), hv = k.hvorfor; aapen += ((k.pa ? 0 : 1) - aapen) * Math.min(1, dt * 16); arm.rotation.z = -aapen * 0.55; spak.rotation.z = 0.5 - aapen * 1.0;
    A0.set(-0.55 + Math.sin(spak.rotation.z) * 0.18, 1.12 - Math.cos(spak.rotation.z) * 0.18, 0.02); B0.set(-0.8 - Math.cos(arm.rotation.z) * 0.3, F + 0.19 - Math.sin(arm.rotation.z) * 0.3, 0.02); mellom(stang, A0, B0);
    const v = Math.min(1, k.varme); ledd.forEach((p, i) => { if (i) p.rotation.z = v * 0.085; }); bim.forEach((m) => m.glo(v * 0.8, '#ff6a2c'));
    slag = Math.max(0, slag - dt * 0.8); const kort = hv === 'kort'; kjerne.position.x += ((kort ? -0.12 : 0.22) - kjerne.position.x) * Math.min(1, dt * 20); spole.glo(kort ? 0.6 : 0, '#ff6a2c');
    const jf = hv === 'jord' || hv === 'test' || k.feil === 'jord'; rm.glo(jf ? 0.85 : 0, '#e4372b');
    gt -= dt; bue.forEach((o, i) => { o.visible = gt > 0; o.position.set(-1.68 + Math.sin(gt * 40 + i * 2) * 0.12, F - (0.7 - gt) * 0.75 + i * 0.1 + 0.1, 0.1 + i * 0.04); o.rotation.z += dt * 20; o.scale.setScalar(0.8 + Math.random() * 0.7); });
    ut(I.ut > 0.02, fart(I.ut), dt); hjem(I.tilbake > 0.02, fart(I.tilbake), dt);
    dM.over.classList.toggle('varsel', hv === 'over' || v > 0.75); dM.kort.classList.toggle('varsel', kort); dM.jord.classList.toggle('varsel', jf); dM.kontakt.textContent = k.pa ? 'Kontakt lukket' : 'Kontakt åpen';
    bx += (X[kurser.indexOf(k)] - bx) * Math.min(1, dt * 8); lupe.forEach((o, i) => { const e = i ? 1 : -1; A0.set(bx + e * 0.5, Y + 0.66, 0.3); B0.set(0.35 + e * 2.9, VY - 1.36, 0.45); mellom(o, A0, B0); });
    s.tegn();
  };
}

/* ---------- Panel ---------- */
$('inni').innerHTML = `
  <g><text x="78" y="26" text-anchor="middle">Bimetall</text><rect x="30" y="50" width="14" height="86" fill="#14213d"/>
    <g id="bi"></g><rect x="118" y="42" width="8" height="30" fill="#14213d"/><text class="t" x="78" y="164" text-anchor="middle">Bøyer seg av varme</text><text x="78" y="188" text-anchor="middle">Overlast</text></g>
  <g><text x="230" y="26" text-anchor="middle">Spole</text><rect id="kjerne" x="219" y="44" width="22" height="58" fill="#8b97ad" stroke="#14213d" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse class="vik" cx="230" cy="${76 + i * 13}" rx="30" ry="7" fill="none" stroke="#c8641e" stroke-width="6"/>`).join('')}<text class="t" x="230" y="164" text-anchor="middle">Magnet som rykker til</text><text x="230" y="188" text-anchor="middle">Kortslutning</text></g>
  <g><text x="382" y="26" text-anchor="middle">Ring</text><circle cx="382" cy="92" r="36" fill="none" stroke="#14213d" stroke-width="22"/><circle id="ring" cx="382" cy="92" r="36" fill="none" stroke="#8b97ad" stroke-width="15"/>
    <path d="M372 44V142" stroke="#9a5a1f" stroke-width="6"/><path id="retur" d="M392 44V142" stroke="#2f78d6" stroke-width="6"/><text class="t" x="382" y="164" text-anchor="middle">Sammenligner ut og inn</text><text x="382" y="188" text-anchor="middle">Jordfeil</text></g>`;
const tall = (v, d = v > 0 && v < 1 ? 2 : 1) => v.toFixed(d).replace('.', ',');
const lagKnapper = (el, liste, tekst, ved) => liste.map((x) => { const b = document.createElement('button'); b.textContent = tekst(x); b.onclick = () => { ved(x); panel(); }; el.append(b); return b; });
const kKnapper = lagKnapper($('kurser'), kurser, (k) => k.navn, (k) => { valgt = k; });
let tKnapper = [], vistKurs = null;
function panel() {
  if (vistKurs !== valgt) { $('ting').textContent = ''; tKnapper = lagKnapper($('ting'), valgt.ting, (t) => `${t.navn} ${t.watt} W`, (t) => { t.pa = !t.pa; }); vistKurs = valgt; $('tittel').textContent = `${valgt.navn}, kurs på ${valgt.maks} A`; }
  kKnapper.forEach((b, i) => b.setAttribute('aria-pressed', kurser[i] === valgt));
  tKnapper.forEach((b, i) => b.setAttribute('aria-pressed', valgt.ting[i].pa));
  $('pa').textContent = valgt.pa ? 'Slå av vernet' : 'Slå på vernet'; $('test').disabled = !valgt.pa;
  document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', valgt.feil === b.dataset.f));
}
$('pa').onclick = () => { slaBryter(valgt); panel(); };
$('test').onclick = () => { test(valgt); panel(); };
$('feil').onclick = (e) => { const f = e.target.dataset.f; if (f) { valgt.feil = valgt.feil === f ? '' : f; panel(); } };
function status(k) {
  const I = maling(k).ut;
  if (k.hvorfor === 'over') return ['Vernet slo ut: overlast. Slå av noe før du slår det på igjen.', 1];
  if (k.hvorfor === 'kort') return [`Vernet slo ut: kortslutning. Strømmen ble flere hundre ampere og ble brutt med en gang.${k.feil ? ' Feilen er der ennå.' : ''}`, 1];
  if (k.hvorfor === 'jord') return [`Vernet slo ut: jordfeil. 40 mA gikk en annen vei enn tilbake gjennom ledningen.${k.feil ? ' Feilen er der ennå.' : ''}`, 1];
  if (k.hvorfor === 'test') return ['Vernet slo ut fordi du trykket Test. Da vet du at jordfeildelen virker. Slå det på igjen.'];
  if (!k.pa) return ['Vernet er slått av. Kursen har ikke strøm.'];
  if (I > k.maks) return [`Overlast: ${tall(I)} A på en kurs for ${k.maks} A. Bimetallet blir varmere.`, 1];
  if (I === 0) return ['Alt er av på denne kursen. Slå på et apparat.'];
  return [`Alt i orden: ${tall(I)} A av ${k.maks} A i bruk.`];
}
let sistTekst = '';
function vis(dt) {
  const k = valgt, slatt = ['over', 'kort', 'jord'].includes(k.hvorfor), I = slatt ? k.sist : maling(k);
  $('nar').textContent = slatt ? 'Målt idet vernet slo ut:' : 'Målt nå:';
  const b = Math.min(1, k.varme) * 34; // hvor mye bimetallet bøyer seg
  $('bi').innerHTML = `<path d="M44 126Q82 126 ${120} ${126 - b * 1.6}" fill="none" stroke="#14213d" stroke-width="15"/><path d="M44 129Q82 129 120 ${129 - b * 1.6}" fill="none" stroke="hsl(${30 - k.varme * 25} 85% ${68 - k.varme * 16}%)" stroke-width="6"/><path d="M44 123Q82 123 120 ${123 - b * 1.6}" fill="none" stroke="#c9d0dd" stroke-width="5"/>`;
  $('kjerne').setAttribute('y', k.hvorfor === 'kort' ? 74 : 44);
  $('ring').setAttribute('stroke', k.hvorfor === 'jord' || k.hvorfor === 'test' ? '#e4372b' : '#8b97ad');
  $('retur').setAttribute('stroke-width', k.hvorfor === 'jord' ? 2 : 6);
  $('ut').textContent = `${tall(I.ut)} A`; $('tilbake').textContent = `${tall(I.tilbake)} A`; $('diff').textContent = `${Math.round(I.diff * 1000)} mA`;
  const [t, f] = status(k);
  if (t !== sistTekst) { $('status').textContent = t; $('status').classList.toggle('feil', !!f); sistTekst = t; }
  
  tegn3d(dt);
}
panel();
kjor((dt) => kurser.forEach((k) => { if (!k.pa) { steg(k, dt); return; } k.sist = maling(k); steg(k, dt); if (!k.pa) { k.ny = true; panel(); } }), vis);
