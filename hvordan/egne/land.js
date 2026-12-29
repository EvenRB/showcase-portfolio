// Landskap i bokstil: blokker av jordskorpe med lag i snittet, gress, stein og snø på toppen.
import * as THREE from 'three';
import { malt } from './stil.js';
import { nett, gruppe, rund, syl, plate, kopier } from './deler.js';

const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
export const stoy = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
export const ruglete = (x, y, n = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < n; i++) { s += a * stoy(x * f + i * 7.3, y * f - i * 3.1); a *= 0.5; f *= 2.03; } return s; };
export const rygg = (x, y, n = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < n; i++) { s += a * (1 - Math.abs(2 * stoy(x * f + i * 5.1, y * f + i * 2.7) - 1)); a *= 0.5; f *= 2.1; } return s; };
// a, b: farger som veksler i lagene. n: antall lag. topp: farge på overflaten. hav, stein, sno: høyder der overflaten skifter
export function jord({ a, b = a, n = 1, topp = a, hav = -9, stein = 99, sno = 99, fold = 0, varm = 0 }) {
  const f = (c) => ({ value: new THREE.Color(c) });
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, uniforms: { A: f(a), B: f(b), G: f(topp), N: { value: n }, H: { value: new THREE.Vector3(hav, stein, sno) }, fold: { value: fold }, varm: { value: varm } },
    vertexShader: 'attribute float flate; varying vec3 vN; varying vec3 vP; varying vec2 vU; varying float vF; varying float vO; void main(){ vP = position; vU = uv; vF = flate; vO = normal.y; vN = normalMatrix*normal; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 A; uniform vec3 B; uniform vec3 G; uniform float N; uniform vec3 H; uniform float fold; uniform float varm; varying vec3 vN; varying vec3 vP; varying vec2 vU; varying float vF; varying float vO;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float s(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ return 0.5*s(p) + 0.25*s(p*2.1 + 3.0) + 0.125*s(p*4.3 + 7.0); }
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float d = smoothstep(-0.35, 0.95, dot(n, normalize(vec3(-0.45, 0.8, 0.42)))); vec3 c;
  if (vF > 0.5){
    float k = fb(vP.xz*4.0), bratt = 1.0 - abs(vO); c = G*(0.86 + 0.32*k);
    vec3 st = vec3(0.36, 0.31, 0.31)*(0.75 + 0.6*k); c = mix(c, st, clamp(smoothstep(H.y - 0.12, H.y + 0.15, vP.y + 0.25*k) + smoothstep(0.35, 0.6, bratt)*step(H.y, 90.0), 0.0, 1.0));
    c = mix(c, vec3(0.93, 0.96, 1.0), smoothstep(H.z, H.z + 0.1, vP.y + 0.45*(k - 0.45) - 0.25*bratt)); c = mix(vec3(0.72, 0.58, 0.36)*(0.8 + 0.4*k), c, smoothstep(H.x, H.x + 0.05, vP.y));
    gl_FragColor = vec4(c*(0.42 + 0.75*d), 1.0);
  } else {
    vec2 p = vec2(vP.x + vP.z*0.8, vP.y); float w = (fb(vec2(p.x*1.1, vU.y*2.0)) - 0.44)*0.22 + fold*0.11*sin(vP.x*7.0)*exp(-vP.x*vP.x/2.2);
    float q = (vU.y + w)*N, i = floor(q), e = fract(q), l = min(e, 1.0 - e)/max(fwidth(q), 1e-4); c = mix(A, B, fract(i*0.5)*1.6*step(1.5, N) + (h(vec2(i, 2.0)) - 0.5)*0.3*step(1.5, N));
    c *= 0.9 + 0.3*fb(p*vec2(5.0, 11.0)); if (N > 1.5) c *= 1.0 - 0.45*(1.0 - smoothstep(0.6, 1.6, l)); c *= 1.0 - 0.22*smoothstep(0.72, 0.8, s(p*13.0));
    c = mix(c, mix(vec3(0.93, 0.26, 0.1), vec3(1.0, 0.72, 0.26), smoothstep(0.3, 0.62, fb(p*2.2 + 4.0) + 0.25*(1.0 - vU.y))), varm*(0.55 + 0.45*(1.0 - vU.y)));
    gl_FragColor = vec4(c*(0.62 + 0.45*d), 1.0);
  }
  #include <colorspace_fragment>
}` });
}
// Lukket blokk. bunn(u, z) og topp(u, z) gir [x, y] for u fra 0 til 1.
export function kropp(bunn, topp, m, til, z0, z1, nx = 90, nz = 24) {
  const P = [], U = [], F = [], I = [], rute = (a, b, f, fl) => { const s = P.length / 3; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const [p, v] = f(i / a, j / b); P.push(...p); U.push(i / a, v); F.push(fl); } for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const q = s + j * (a + 1) + i; I.push(q, q + a + 2, q + 1, q, q + a + 1, q + a + 2); } };
  const Z = (k) => z0 + (z1 - z0) * k, T = (u, z) => [...topp(u, z), z], B = (u, z) => [...bunn(u, z), z], M = (u, z, v) => { const a = B(u, z), b = T(u, z); return a.map((q, i) => q + (b[i] - q) * v); };
  rute(nx, nz, (u, k) => [T(u, Z(k)), 1], 1); rute(nx, 1, (u, k) => [B(u, Z(1 - k)), 0], 0);
  rute(nx, 4, (u, v) => [M(u, z1, 1 - v), 1 - v], 0); rute(nx, 1, (u, v) => [M(u, z0, v), v], 0); for (const e of [0, 1]) rute(nz, 4, (k, v) => [M(e, Z(e ? 1 - k : k), 1 - v), 1 - v], 0);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('flate', new THREE.Float32BufferAttribute(F, 1)); g.setIndex(I); g.computeVertexNormals(); return nett(g, m, til);
}
export function hus(til, x, y, z, farge, k = 1, vri = 0) {
  const g = gruppe(til, [x, y, z], [0, vri, 0]); g.scale.setScalar(k); nett(rund(0.46, 0.36, 0.34, 0.01), farge, g, [0, 0.12, 0]);
  plate([[-0.24, 0], [0, 0.2], [0.24, 0]], 0.52, 'svart', g, [-0.26, 0.29, 0], [0, Math.PI / 2, 0], 0.012); nett(rund(0.07, 0.2, 0.07, 0.005), 'roed', g, [0.12, 0.45, -0.05]);
  for (const a of [-0.13, 0.13]) { nett(rund(0.09, 0.1, 0.02, 0.004), 'hvit', g, [a, 0.17, 0.172]); nett(rund(0.065, 0.075, 0.02, 0.004), 'blaa', g, [a, 0.17, 0.178]); } nett(rund(0.075, 0.17, 0.02, 0.004), 'brun', g, [0, 0.09, 0.175]); return g;
}
// Grantrær. steder: [x, y, z, størrelse]
export function skog(til, steder) {
  const g = gruppe(til), m = malt('groenn', { farge: '#5f9a5c' }); kopier(syl(0.02, 0.025, 0.12, 8), 'brun', steder.length, (o, i) => { const [x, y, z, k] = steder[i]; o.position.set(x, y + 0.04 * k, z); o.scale.setScalar(k); }, g);
  for (let n = 0; n < 3; n++) kopier(new THREE.ConeGeometry(0.13 - n * 0.03, 0.2, 9), m, steder.length, (o, i) => { const [x, y, z, k] = steder[i]; o.position.set(x, y + (0.17 + n * 0.1) * k, z); o.rotation.y = i + n; o.scale.setScalar(k); }, g); return g;
}
