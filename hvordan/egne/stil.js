/*
 * Bokstil: malt metall, plast og glass med blekkstrek og myke skygger.
 * Skyggeleggingen, fargerollene og blekkpasset er hentet og forenklet fra illustrate
 * (https://github.com/boraiks/illustrate), MIT License, Copyright (c) 2026 Bora.
 * Full lisenstekst: LICENSE-illustrate.txt
 */
import * as T from 'three';

const PAL = ['#16121e', '#3e3854', '#8984a2', '#cecedb', '#fcfcfe'].map((h) => new T.Color(h));
// c: farge, val/off: hvor lys, env: hvor mye den speiler, gloss: hvor skarpt, spec: høylys
export const ROLLER = {
  polert: { c: '#eeeef6', val: 1, off: 0, env: 1, gloss: 0.92, spec: 1 }, aksel: { c: '#f2f2f8', val: 1, off: 0, env: 1, gloss: 0.9, spec: 1 },
  stal: { c: '#dddbd0', val: 0.42, off: 0.42, env: 0.25, gloss: 0.65, spec: 0.6 }, krom: { c: '#f2f3f5', val: 0.95, off: 0.04, env: 0.55, gloss: 0.95, spec: 1 },
  aluminium: { c: '#e9ebf3', val: 0.95, off: 0.04, env: 0.7, gloss: 0.55, spec: 0.5 }, blikk: { c: '#c3c4d6', val: 0.8, off: 0.04, env: 0.5, gloss: 0.45, spec: 0.3 },
  kobber: { c: '#f0a878', val: 0.9, off: 0.04, env: 0.7, gloss: 0.7, spec: 0.6 }, messing: { c: '#f0cf72', val: 0.95, off: 0.06, env: 0.85, gloss: 0.75, spec: 0.7 },
  blaa: { c: '#93b8f2', val: 1, off: 0.06, env: 0.42, gloss: 0.58, spec: 0.45 }, roed: { c: '#ff8f7e', val: 1, off: 0.1, env: 0.35, gloss: 0.58, spec: 0.45 },
  gul: { c: '#ffd96a', val: 1, off: 0.1, env: 0.35, gloss: 0.58, spec: 0.45 }, groenn: { c: '#a7d995', val: 1, off: 0.1, env: 0.28, gloss: 0.55, spec: 0.42 },
  hvit: { c: '#f7f7fa', val: 1, off: 0.08, env: 0.3, gloss: 0.55, spec: 0.4 }, graa: { c: '#c4c8d2', val: 0.95, off: 0.06, env: 0.28, gloss: 0.5, spec: 0.36 },
  svart: { c: '#8e8c9a', val: 0.5, off: 0, env: 0.3, gloss: 0.5, spec: 0.3 }, brun: { c: '#c48a55', val: 0.85, off: 0.04, env: 0.28, gloss: 0.5, spec: 0.35 },
  gummi: { c: '#9a98a6', val: 0.42, off: 0, env: 0.15, gloss: 0.2, spec: 0.08 }, tre: { c: '#d39a62', val: 0.92, off: 0.06, env: 0.12, gloss: 0.25, spec: 0.12 },
  keramikk: { c: '#fbf8f2', val: 1, off: 0.1, env: 0.35, gloss: 0.8, spec: 0.6 },
};
const VS = `
#include <common>
#include <clipping_planes_pars_vertex>
varying vec3 vN; varying vec3 vV; varying vec3 vL;
void main(){
  vec4 p = vec4(position, 1.0); vec3 n = normal;
  #ifdef USE_INSTANCING
  p = instanceMatrix*p; n = mat3(instanceMatrix)*n;
  #endif
  vL = p.xyz; vec4 mvPosition = modelViewMatrix*p; vN = normalMatrix*n; vV = -mvPosition.xyz; gl_Position = projectionMatrix*mvPosition;
  #include <clipping_planes_vertex>
}`;
const FS = `
#include <common>
#include <clipping_planes_pars_fragment>
uniform vec3 color; uniform vec4 shade; uniform float spec; uniform float glo; uniform vec3 gloC; uniform vec3 cutCol; uniform vec3 pal[5]; uniform vec4 ribs;
varying vec3 vN; varying vec3 vV; varying vec3 vL;
vec3 palette(float t){
  vec3 c = mix(pal[0], pal[1], smoothstep(0.0, 0.28, t)); c = mix(c, pal[2], smoothstep(0.24, 0.56, t));
  c = mix(c, pal[3], smoothstep(0.52, 0.84, t)); return mix(c, pal[4], smoothstep(0.84, 1.04, t));
}
float chrome(vec3 r, float s){
  float y = r.y + 0.16*r.x, c = 0.30;
  c = mix(c, 0.46, smoothstep(-0.78 - s, -0.62 + s, y)); c = mix(c, 0.06, smoothstep(-0.36 - s, -0.30 + s, y)); c = mix(c, 0.52, smoothstep(-0.10 - s, -0.04 + s, y));
  c = mix(c, 1.00, smoothstep(0.30 - s, 0.36 + s, y)); c = mix(c, 0.72, smoothstep(0.78 - s, 0.86 + s, y)); return c*(0.84 + 0.3*smoothstep(-1.0, 1.0, -r.x));
}
void main(){
  #include <clipping_planes_fragment>
  #ifdef FILLED
  if (!gl_FrontFacing){ gl_FragColor = vec4(cutCol, 1.0);
  #include <colorspace_fragment>
    return; }
  #endif
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV), L = normalize(vec3(-0.45, 0.8, 0.42)), r = reflect(-v, n);
  float ndv = clamp(dot(n, v), 0.0, 1.0), diff = smoothstep(-0.3, 0.8, dot(n, L));
  float val = mix(0.1 + 0.85*diff, chrome(r, mix(0.16, 0.02, shade.w)), shade.z);
  val += spec*smoothstep(0.992 - 0.05*(1.0 - shade.w), 0.999, dot(r, L)); val = val*shade.x + shade.y;
  val *= 1.0 - 0.18*pow(1.0 - ndv, 3.0);
  #ifdef RIBS
  { float q = (vL.y - ribs.x)/ribs.z, f = fwidth(vL.y)*1.2, d = abs(fract(q + 0.5) - 0.5)*ribs.z; val *= 1.0 - ribs.w*step(ribs.x, vL.y)*step(vL.y, ribs.y)*(1.0 - smoothstep(0.35, 1.0, d/f))*smoothstep(1.0, 0.35, f/ribs.z); }
  #endif
  val = 0.10 + 0.90*pow(max(val, 0.0), 0.8);
  vec3 col = palette(val)*color; col = mix(col, gloC*(0.72 + 0.4*val), glo);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;
const snittfarge = (c) => new T.Color('#e2c9a4').lerp(new T.Color(c), 0.55);
// rolle: navn i ROLLER. snitt: {planes} fra lagSnitt. ribber: [fra, til, avstand, styrke] langs y. snittfarge: egen farge på snittflaten
export function malt(rolle, { snitt, ribber, farge, kutt, dobbel } = {}) {
  const r = ROLLER[rolle], u = { color: { value: new T.Color(farge ?? r.c) }, shade: { value: new T.Vector4(r.val, r.off, r.env, r.gloss) }, spec: { value: r.spec }, glo: { value: 0 }, gloC: { value: new T.Color('#ffb52e') }, cutCol: { value: kutt ? new T.Color(kutt) : snittfarge(farge ?? r.c) }, pal: { value: PAL }, ribs: { value: new T.Vector4(...(ribber ?? [0, 0, 1, 0])) } };
  const m = new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, defines: { ...(snitt && { FILLED: '' }), ...(ribber && { RIBS: '' }) }, clipping: !!snitt, side: snitt || dobbel ? T.DoubleSide : T.FrontSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  if (snitt) { m.clippingPlanes = snitt; m.clipIntersection = true; m.userData.fylt = true; }
  m.color = u.color.value; m.glo = (v, c) => { u.glo.value = v; if (c) u.gloC.value.set(c); }; return m;
}
// Glass: gjennomsiktig, lysere langs kanten
export function klart(farge = '#d9eefa', kropp = 0.1, kant = 1, snitt) {
  const u = { color: { value: new T.Color(farge) }, body: { value: kropp }, rim: { value: kant } };
  const m = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, clipping: !!snitt, vertexShader: VS,
    fragmentShader: `#include <clipping_planes_pars_fragment>
uniform vec3 color; uniform float body; uniform float rim; varying vec3 vN; varying vec3 vV; varying vec3 vL;
void main(){
  #include <clipping_planes_fragment>
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float f = 1.0 - abs(dot(n, normalize(vV))), lit = 0.55 + 0.45*clamp(dot(n, normalize(vec3(-0.5, 0.7, 0.6))), 0.0, 1.0);
  vec3 col = mix(color*(0.82 + 0.3*lit), vec3(1.0), smoothstep(0.55, 0.98, f)*rim); gl_FragColor = vec4(col, body + (1.0 - body)*smoothstep(0.35, 0.97, f)*rim);
  #include <colorspace_fragment>
}` });
  m.color = u.color.value; if (snitt) { m.clippingPlanes = snitt; m.clipIntersection = snitt.length > 1; } return m;
}
// Tar bort en kile rundt x-aksen gjennom (0, y0, 0), fra vinkel a til b (grader, 0 = mot leseren, 90 = opp). Mindre enn 180.
export function lagSnitt(a, b, y0 = 0) {
  const r = Math.PI / 180, retning = (g) => new T.Vector3(0, Math.sin(g * r), Math.cos(g * r)), P = new T.Vector3(0, y0, 0);
  const A = new T.Vector3(1, 0, 0).cross(retning(a)), B = new T.Vector3(1, 0, 0).cross(retning(b)).negate(), midt = retning((a + b) / 2);
  return [A, B].map((n) => { if (n.dot(midt) > 0) n.negate(); return new T.Plane().setFromNormalAndCoplanarPoint(n, P); });
}

const NVS = VS.replace('varying vec3 vN;', 'uniform float oid; varying float vId; varying vec3 vN;').replace('vL = p.xyz;', `vL = p.xyz; vId = oid;
  #ifdef USE_INSTANCING
  vId += float(gl_InstanceID)*0.3819;
  #endif
`);
const NFS = `#include <clipping_planes_pars_fragment>
varying float vId; varying vec3 vN;
void main(){
  #include <clipping_planes_fragment>
  vec3 n = normalize(vN); float id = vId; if (!gl_FrontFacing) n = -n;
  #ifdef FILLED
  if (!gl_FrontFacing){ n = vec3(0.0, 0.0, 1.0); id += 0.37; }
  #endif
  gl_FragColor = vec4(n.xy*0.5 + 0.5, 1.0, fract(id));
}`;
const BLEKK = `uniform sampler2D tN; uniform sampler2D tD; uniform vec2 px; uniform float near; uniform float far; uniform float k; uniform float mal;
float lin(float d){ return near*far/(far - d*(far - near))*mal; }
vec3 nor(vec4 t){ vec2 q = t.xy*2.0 - 1.0; return vec3(q, sqrt(max(0.0, 1.0 - dot(q, q)))); }
void main(){
  vec2 vUv = gl_FragCoord.xy*px, o = px*k; float dC = texture2D(tD, vUv).r; bool bg = dC > 0.99999; vec4 nC = texture2D(tN, vUv); float zC = lin(dC);
  float sil = 0.0, ovl = 0.0, cre = 0.0, idE = 0.0;
  if (!bg){
    for (int i=0; i<8; i++){ float a = float(i)*0.7853982; if (texture2D(tD, vUv + vec2(cos(a), sin(a))*o).r > 0.99999) sil += 0.4; }
    vec2 ax[4]; ax[0] = vec2(1.0, 0.0); ax[1] = vec2(0.0, 1.0); ax[2] = vec2(0.7071, 0.7071); ax[3] = vec2(0.7071, -0.7071);
    for (int i=0; i<4; i++){ vec2 dd = ax[i]*o; float da = texture2D(tD, vUv + dd).r, db = texture2D(tD, vUv - dd).r; if (da > 0.99999 || db > 0.99999) continue;
      ovl = max(ovl, smoothstep(0.12, 0.45, abs(lin(da) + lin(db) - 2.0*zC))); vec4 na = texture2D(tN, vUv + dd), nb = texture2D(tN, vUv - dd);
      cre = max(cre, smoothstep(0.18, 0.5, 1.0 - dot(nor(na), nor(nb)))); idE = max(idE, step(0.002, abs(na.a - nC.a)) + step(0.002, abs(nb.a - nC.a)) > 0.0 ? 1.0 : 0.0); }
  }
  float ink = max(min(1.0, sil), max(ovl, max(cre*0.5, idE*0.8))), occ = 0.0;
  if (!bg){ for (int i=0; i<12; i++){ float t = (float(i) + 0.5)/12.0, a = float(i)*2.3999632, d2 = texture2D(tD, vUv + vec2(cos(a), sin(a))*o*9.0*(0.2 + 0.8*t)).r; if (d2 > 0.99999) continue; float dz = zC - lin(d2); occ += smoothstep(0.05, 0.8, dz)*(1.0 - smoothstep(3.0, 7.0, dz)); } occ /= 12.0; }
  gl_FragColor = vec4(0.0113, 0.0091, 0.0194, max(ink*0.78, occ*0.34*(1.0 - ink)));
  #include <colorspace_fragment>
}`;
// Tegner scenen, og så blekk og skygge oppå. mal: hvor mange boksenheter én enhet i scenen er.
export function lagBlekk(renderer, mal = 5) {
  const rt = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1), magFilter: T.NearestFilter, minFilter: T.NearestFilter }); rt.depthTexture.type = T.UnsignedIntType;
  const comp = new T.ShaderMaterial({ uniforms: { tN: { value: rt.texture }, tD: { value: rt.depthTexture }, px: { value: new T.Vector2() }, near: { value: 1 }, far: { value: 1 }, k: { value: 1 }, mal: { value: mal } }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: BLEKK, transparent: true, depthTest: false, depthWrite: false });
  const qs = new T.Scene(), qc = new T.Camera(), q = new T.Mesh(new T.PlaneGeometry(2, 2), comp); q.frustumCulled = false; qs.add(q);
  let oid = 0; const sz = new T.Vector2();
  const nmat = (o) => { const m0 = o.material; if (o.userData.nmat?.userData.av === m0) return o.userData.nmat; const m = new T.ShaderMaterial({ uniforms: { oid: { value: ((((o.userData.oid ?? ++oid) * 35) % 253) + 1) / 255 } }, vertexShader: NVS, fragmentShader: NFS, defines: m0.userData.fylt ? { FILLED: '' } : {}, clipping: !!m0.clippingPlanes?.length, side: m0.side }); m.clippingPlanes = m0.clippingPlanes; m.clipIntersection = m0.clipIntersection; m.userData.av = m0; o.userData.nmat = m; return m; };
  renderer.localClippingEnabled = true;
  return (scene, cam) => {
    renderer.getDrawingBufferSize(sz); if (rt.width !== sz.x || rt.height !== sz.y) rt.setSize(sz.x, sz.y);
    const byttet = [], skjult = [], bak = scene.background; scene.background = null;
    scene.traverseVisible((o) => { if (!o.isMesh && !o.isLine) return; if (o.isLine || o.userData.utenBlekk || (o.material.transparent && !o.material.depthWrite)) skjult.push(o); else byttet.push([o, o.material]); });
    byttet.forEach(([o]) => { o.material = nmat(o); }); skjult.forEach((o) => { o.visible = false; });
    renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null);
    byttet.forEach(([o, m]) => { o.material = m; }); skjult.forEach((o) => { o.visible = true; }); scene.background = bak;
    renderer.render(scene, cam);
    const u = comp.uniforms; u.px.value.set(1 / sz.x, 1 / sz.y); u.near.value = cam.near; u.far.value = cam.far; u.k.value = renderer.getPixelRatio();
    renderer.autoClear = false; renderer.render(qs, qc); renderer.autoClear = true;
  };
}
// Myk skygge på underlaget
export function skygge(bx, bz) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(36,40,56,0.34)'); r.addColorStop(0.55, 'rgba(36,40,56,0.14)'); r.addColorStop(1, 'rgba(36,40,56,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const m = new T.Mesh(new T.PlaneGeometry(bx, bz), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = -1; m.userData.skygge = true; return m;
}
// Som lagSnitt, men rundt den loddrette aksen gjennom (x0, z0). 0 grader er mot leseren, 90 mot høyre.
export function snittY(a, b, x0 = 0, z0 = 0) {
  const r = Math.PI / 180, ret = (g) => new T.Vector3(Math.sin(g * r), 0, Math.cos(g * r)), Y = new T.Vector3(0, 1, 0), P = new T.Vector3(x0, 0, z0), midt = ret((a + b) / 2);
  return [ret(a), ret(b)].map((v) => { const n = Y.clone().cross(v); if (n.dot(midt) > 0) n.negate(); return new T.Plane().setFromNormalAndCoplanarPoint(n, P); });
}
// Glass på hvit bunn: nesten usynlig midt på, mørk strek langs kanten og et lyst høylys
export function glass(farge = '#a9cfe6', kropp = 0.1) {
  return new T.ShaderMaterial({ uniforms: { color: { value: new T.Color(farge) }, body: { value: kropp } }, transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: VS,
    fragmentShader: `uniform vec3 color; uniform float body; varying vec3 vN; varying vec3 vV; varying vec3 vL;
void main(){
  vec3 n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n; float f = 1.0 - abs(dot(n, v)), kant = smoothstep(0.72, 0.95, f), lys = smoothstep(0.93, 0.985, dot(reflect(-v, n), normalize(vec3(-0.55, 0.45, 0.7))));
  vec3 col = mix(mix(color, color*0.62, smoothstep(0.3, 0.8, f)), vec3(0.035, 0.05, 0.12), kant); col = mix(col, vec3(1.0), lys*(1.0 - kant));
  gl_FragColor = vec4(col, max(body + 0.28*smoothstep(0.25, 0.8, f) + 0.5*kant, lys*0.9*(1.0 - kant)));
  #include <colorspace_fragment>
}` });
}
