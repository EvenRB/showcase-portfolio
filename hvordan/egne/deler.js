// Felles deler i bokstil: rør, flenser, ventil, pumpe, girmotor, føler og skap. Brukes av flere modeller.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { malt, klart } from './stil.js';

const V2 = THREE.Vector2, V3 = THREE.Vector3;
export const mt = (m, o) => (typeof m === 'string' ? malt(m, o) : m);
export const nett = (geo, m, til, pos, rot) => { const o = new THREE.Mesh(geo, mt(m)); if (pos) o.position.set(...pos); if (rot) o.rotation.set(...rot); til.add(o); return o; };
export const gruppe = (til, pos, rot) => { const g = new THREE.Group(); if (pos) g.position.set(...pos); if (rot) g.rotation.set(...rot); til.add(g); return g; };
export const rund = (b, h, d, k = 0.03) => new RoundedBoxGeometry(b, h, d, 3, Math.min(k, b / 2.01, h / 2.01, d / 2.01));
export const syl = (r1, r2, h, n = 40) => new THREE.CylinderGeometry(r1, r2, h, n);
export const kule = (r) => new THREE.SphereGeometry(r, 36, 24);
export const dreid = (pkt, m, til, pos, rot, seg = 80) => nett(new THREE.LatheGeometry([...pkt, pkt[0]].map((p) => new V2(...p)), seg), m, til, pos, rot);
export const plate = (pkt, dybde, m, til, pos, rot, fas = 0.02) => { const f = new THREE.Shape(pkt.map((p) => new V2(...p))), g = new THREE.ExtrudeGeometry(f, { depth: dybde, bevelEnabled: fas > 0, bevelSize: fas, bevelThickness: fas, bevelSegments: 2, curveSegments: 24 }); return nett(g, m, til, pos, rot); };
export const slange = (pkt, r, m, til, n = 70) => { const v = pkt.map((p) => new V3(...p)), k = new THREE.CatmullRomCurve3(v, false, 'catmullrom', 0.35), o = nett(new THREE.TubeGeometry(k, n, r, 14), m, til); o.userData.sti = k; return o; };
export function kopier(geo, m, n, sett, til) { const o = new THREE.InstancedMesh(geo, mt(m), n), d = new THREE.Object3D(); for (let i = 0; i < n; i++) { d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); sett(d, i); d.updateMatrix(); o.setMatrixAt(i, d.matrix); } o.frustumCulled = false; til.add(o); return o; }
export const iRing = (n, r, y = 0, fra = 0) => (o, i) => { const a = fra + (i / n) * 2 * Math.PI; o.position.set(Math.sin(a) * r, y, Math.cos(a) * r); o.rotation.y = a; };
// Rette rør med bend. Gir banen, så noe kan renne i den.
export function ror(pkt, r, m, til, bend = 0.3) {
  const v = pkt.map((p) => new V3(...p)), sti = new THREE.CurvePath(); let fra = v[0];
  for (let i = 1; i < v.length; i++) { if (i === v.length - 1) { sti.add(new THREE.LineCurve3(fra, v[i])); break; } const a = v[i].clone().add(v[i - 1].clone().sub(v[i]).setLength(bend)), b = v[i].clone().add(v[i + 1].clone().sub(v[i]).setLength(bend)); sti.add(new THREE.LineCurve3(fra, a)); sti.add(new THREE.QuadraticBezierCurve3(a, v[i], b)); fra = b; }
  const o = nett(new THREE.TubeGeometry(sti, 110, r, 22), m, til); o.userData.sti = sti; return o;
}
// Flens langs y, med bolter
export function flens(til, pos, rot, r = 0.3, m = 'stal') { const g = gruppe(til, pos, rot); for (const y of [-0.045, 0.045]) nett(syl(r, r, 0.075), m, g, [0, y, 0]); kopier(syl(0.032, 0.032, 0.24, 6), 'graa', 6, iRing(6, r * 0.76), g); return g; }
// Kuleventil i et vannrett rør (langs x) med elektrisk aktuator. sett(0..1) viser stillingen.
export function ventil(til, pos, r = 0.16) {
  const g = gruppe(til, pos); nett(kule(0.32), 'stal', g); nett(syl(0.24, 0.24, 0.72), 'stal', g, null, [0, 0, Math.PI / 2]); for (const e of [-1, 1]) flens(g, [e * 0.42, 0, 0], [0, 0, Math.PI / 2], r + 0.16);
  nett(syl(0.11, 0.15, 0.3), 'stal', g, [0, 0.4, 0]); nett(rund(0.42, 0.06, 0.42, 0.02), 'graa', g, [0, 0.56, 0]); for (const [x, z] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) nett(syl(0.028, 0.028, 0.22, 10), 'stal', g, [x, 0.66, z]);
  nett(rund(0.78, 0.46, 0.56, 0.1), 'roed', g, [0, 0.98, 0]); nett(rund(0.7, 0.05, 0.5, 0.02), 'svart', g, [0, 0.76, 0]); nett(rund(0.34, 0.14, 0.02, 0.01), 'hvit', g, [-0.1, 0.98, 0.29]); nett(syl(0.06, 0.06, 0.16, 6), 'svart', g, [0.42, 0.9, 0], [0, 0, Math.PI / 2]);
  nett(syl(0.17, 0.19, 0.08), 'svart', g, [0, 1.24, 0]); const v = gruppe(g, [0, 1.31, 0]); nett(rund(0.52, 0.06, 0.13, 0.03), 'gul', v); nett(syl(0.07, 0.07, 0.09, 24), 'gul', v); return { g, sett: (a) => { v.rotation.y = (1 - a) * Math.PI / 2; } };
}
// Stående girmotor. Akselen peker ned.
export function girmotor(til, pos, k = 1, farge = 'blaa') {
  const g = gruppe(til, pos); g.scale.setScalar(k); dreid([[0, 0], [0.42, 0], [0.42, 0.07], [0.33, 0.1], [0.3, 0.42], [0.36, 0.46], [0.36, 0.52], [0, 0.52]], 'graa', g); kopier(syl(0.035, 0.035, 0.06, 6), 'stal', 6, iRing(6, 0.36, 0.09), g);
  nett(syl(0.32, 0.32, 0.8), farge, g, [0, 0.92, 0]); kopier(rund(0.022, 0.72, 0.09, 0.008), farge, 28, iRing(28, 0.34, 0.92), g); dreid([[0, 1.32], [0.37, 1.32], [0.37, 1.55], [0.3, 1.64], [0, 1.64]], 'svart', g); kopier(rund(0.02, 0.02, 0.2, 0.005), 'graa', 12, iRing(12, 0.17, 1.65), g);
  nett(rund(0.34, 0.36, 0.2, 0.04), farge, g, [0.1, 0.98, 0.4]); nett(rund(0.3, 0.32, 0.03, 0.01), 'graa', g, [0.1, 0.98, 0.51]); return g;
}
// Sentrifugalpumpe, åpnet i front. Sugerør langs x inn i midten, trykkrør rett opp. Gir løpehjulet.
export function pumpe(til, pos, farge = 'blaa') {
  const g = gruppe(til, pos), n = 60, ytre = [], indre = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + 0.25 + (i / n) * (2 * Math.PI - 0.25 - 0.02), r = 0.5 + 0.16 * (i / n); ytre.push([Math.cos(a) * (r + 0.07), Math.sin(a) * (r + 0.07)]); indre.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const hus = new THREE.Shape(ytre.map((p) => new V2(...p))); hus.holes.push(new THREE.Path(indre.reverse().map((p) => new V2(...p)))); nett(new THREE.ExtrudeGeometry(hus, { depth: 0.4, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), farge, g, [0, 0, -0.2]);
  nett(syl(0.6, 0.6, 0.05), farge, g, [0, 0, -0.2], [Math.PI / 2, 0, 0]); const vann = nett(syl(0.55, 0.55, 0.3), klart('#7cc4f0', 0.45, 0), g, [0, 0, 0], [Math.PI / 2, 0, 0]);
  const hjul = gruppe(g, [0, 0, -0.02]); nett(syl(0.4, 0.4, 0.04), 'messing', hjul, [0, 0, -0.12], [Math.PI / 2, 0, 0]); for (let i = 0; i < 6; i++) { const b = gruppe(hjul, null, [0, 0, (i * Math.PI) / 3]), p = []; for (let j = 0; j <= 10; j++) { const t = j / 10, a = -t * 0.9, r = 0.13 + t * 0.27; p.push([Math.cos(a) * r, Math.sin(a) * r]); } plate([...p, ...p.slice().reverse().map(([x, y]) => [x * 0.97 + 0.012, y * 0.97 + 0.026])], 0.18, 'messing', b, [0, 0, -0.1], null, 0.004); } nett(syl(0.1, 0.1, 0.26), 'krom', hjul, null, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI + 0.35; nett(syl(0.03, 0.03, 0.06, 6), 'stal', g, [Math.cos(a) * 0.63, Math.sin(a) * 0.63, 0.22], [Math.PI / 2, 0, 0]); }
  nett(syl(0.3, 0.34, 0.24), 'graa', g, [0, 0, -0.36], [Math.PI / 2, 0, 0]); nett(syl(0.4, 0.4, 1), farge, g, [0, 0, -0.98], [Math.PI / 2, 0, 0]); const r = gruppe(g, [0, 0, -0.98], [Math.PI / 2, 0, 0]); kopier(rund(0.025, 0.86, 0.1, 0.008), farge, 30, iRing(30, 0.42), r); nett(syl(0.44, 0.44, 0.22), 'svart', g, [0, 0, -1.56], [Math.PI / 2, 0, 0]);
  nett(rund(0.42, 0.24, 0.42, 0.04), farge, g, [0, 0.5, -0.95]); nett(rund(1.05, 0.12, 1.9, 0.03), 'graa', g, [0, -0.7, -0.75]); for (const x of [-0.28, 0.28]) nett(rund(0.14, 0.3, 0.7, 0.03), 'graa', g, [x, -0.52, -0.95]); nett(rund(0.6, 0.2, 0.2, 0.03), 'graa', g, [0, -0.62, 0]); return { g, hjul, vann };
}
// Nivåbryter eller temperaturføler med plugg og lampe, peker mot -x
export function nivabryter(til, pos) { const g = gruppe(til, pos); nett(syl(0.055, 0.055, 0.5), 'krom', g, [-0.42, 0, 0], [0, 0, Math.PI / 2]); nett(kule(0.075), 'krom', g, [-0.66, 0, 0]); nett(syl(0.15, 0.15, 0.13, 6), 'stal', g, [-0.12, 0, 0], [0, 0, Math.PI / 2]); nett(syl(0.12, 0.12, 0.42), 'krom', g, [0.13, 0, 0], [0, 0, Math.PI / 2]); const l = nett(syl(0.125, 0.125, 0.06), 'hvit', g, [0.32, 0, 0], [0, 0, Math.PI / 2]); nett(syl(0.1, 0.08, 0.24, 12), 'svart', g, [0.46, 0, 0], [0, 0, Math.PI / 2]); return l.material; }
// Stålbeholder rundt y, åpnet med et snitt. Buet bunn og topp.
export function tank(til, { r, bunn, h, snitt, topp = true }) {
  const m = malt('stal', { snitt }), t = 0.06, bue = (R, y, s) => Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI / 2; return [Math.sin(a) * R, y - s * Math.cos(a) * 0.32]; });
  const nede = bue(r + t, bunn, 1), inni = bue(r, bunn + 0.02, 1); dreid([...nede, [r + t, bunn + h], [r, bunn + h], ...inni.reverse()], m, til);
  dreid([[r, bunn + h - 0.06], [r + 0.22, bunn + h - 0.06], [r + 0.22, bunn + h + 0.02], [r, bunn + h + 0.02]], m, til); for (const y of [0.18, 0.62]) dreid([[r + t, bunn + h * y], [r + t + 0.03, bunn + h * y], [r + t + 0.03, bunn + h * y + 0.07], [r + t, bunn + h * y + 0.07]], m, til);
  if (topp) { dreid([[0, bunn + h + 0.03], [r + 0.22, bunn + h + 0.03], [r + 0.22, bunn + h + 0.11], [0, bunn + h + 0.11]], 'stal', til); kopier(syl(0.04, 0.04, 0.26, 6), 'graa', 20, iRing(20, r + 0.14, bunn + h + 0.03), til); }
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2, x = Math.sin(a) * (r - 0.05), z = Math.cos(a) * (r - 0.05); nett(syl(0.085, 0.085, bunn + 0.25), 'stal', til, [x, (bunn + 0.25) / 2, z]); nett(syl(0.2, 0.22, 0.06), 'graa', til, [x, 0.03, z]); if (z < 0) nett(rund(0.3, 0.34, 0.08, 0.02), 'stal', til, [x * 1.04, bunn + 0.2, z * 1.04], [0, a, 0]); }
  return m;
}
// Vann i en beholder: sylinder og flate med ringer. sett(høyde)
export function vann(til, r, y0, farge = '#5fb2ea') {
  const m = klart(farge, 0.62, 0.25), f = klart('#b9e2fb', 0.75, 0), bunn = nett(new THREE.SphereGeometry(r, 40, 12, 0, 2 * Math.PI, Math.PI / 2, Math.PI / 2), m, til, [0, y0, 0]); bunn.scale.y = 0.28 / r; const s = nett(syl(r, r, 1, 56), m, til), d = nett(new THREE.CircleGeometry(r, 56), f, til, null, [-Math.PI / 2, 0, 0]), ring = [0.45, 0.72].map((k) => nett(new THREE.TorusGeometry(r * k, 0.012, 8, 60), klart('#ffffff', 0.8, 0), til, null, [-Math.PI / 2, 0, 0]));
  s.geometry = new THREE.CylinderGeometry(r, r, 1, 56, 1, true); bunn.renderOrder = 1; s.renderOrder = 2; d.renderOrder = 3; ring.forEach((q) => { q.renderOrder = 4; }); let t = 0;
  return { m, f, sett(h, dt = 0) { t += dt; s.scale.y = Math.max(0.001, h); s.position.y = y0 + h / 2; d.position.y = y0 + h; ring.forEach((q, i) => { q.position.y = y0 + h + 0.004; q.scale.setScalar(1 + 0.03 * Math.sin(t * 2 + i * 2)); }); d.visible = s.visible = h > 0.004; } };
}
// Styreskap, åpent i front
export function skap(til, pos, b, h, d = 0.7) { const g = gruppe(til, pos); nett(rund(b, h, 0.06, 0.02), 'hvit', g, [0, 0, -d / 2]); for (const [x, y, w, k] of [[0, h / 2, b, 0.07], [0, -h / 2, b, 0.07], [-b / 2, 0, 0.07, h], [b / 2, 0, 0.07, h]]) nett(rund(w, k, d, 0.02), 'hvit', g, [x, y, 0]); return g; }
export const skinne = (til, y, b, z) => { nett(rund(b, 0.16, 0.03, 0.008), 'krom', til, [0, y, z]); for (const e of [-1, 1]) nett(rund(b, 0.03, 0.06, 0.008), 'krom', til, [0, y + e * 0.08, z + 0.02]); };
// Prikker som følger en bane, for strøm eller væske
export function strom(til, sti, n, r, m) { const g = kule(r), p = Array.from({ length: n }, () => nett(g, m, til)); let f = 0; return (paa, fart, dt) => { f = (f + fart * dt) % 1; p.forEach((q, i) => { q.visible = paa; if (paa) sti.getPointAt((f + i / n) % 1, q.position); }); }; }
// Lite display eller skilt med tekst, som kan endres
export function tavle(b, h, tekst = '', farge = '#14213d') {
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.round((256 * h) / b); const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); let sist = null;
  const skriv = (x) => { if (x === sist) return; sist = x; g.clearRect(0, 0, c.width, c.height); g.fillStyle = farge; g.font = `800 ${c.height * 0.82}px Gabarito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(x, c.width / 2, c.height * 0.54); t.needsUpdate = true; }; skriv(tekst); document.fonts?.load('800 20px Gabarito').then(() => { const x = sist; sist = null; skriv(x); }); return { m, skriv };
}
