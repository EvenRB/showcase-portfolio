// Felles scene for våre egne modeller: vegg og gulv som på forsiden, tegneseriestil med mørk kontur.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

const INK = 0x14213d;
const trinn = new THREE.DataTexture(new Uint8Array([150, 205, 255]), 3, 1, THREE.RedFormat);
trinn.needsUpdate = true;
export const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: trinn, ...extra });
const kontur = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  uniforms: { farge: { value: new THREE.Color(INK) } },
  vertexShader: 'void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*.0032*-p.z;gl_Position=projectionMatrix*p;}',
  fragmentShader: 'uniform vec3 farge;void main(){gl_FragColor=vec4(farge,1.);\n#include <colorspace_fragment>\n}',
});

export function form(geo, farge, { pos = [0, 0, 0], rot = [0, 0, 0], strek = true, mat } = {}) {
  const m = new THREE.Mesh(geo, mat ?? toon(farge));
  m.position.set(...pos); m.rotation.set(...rot);
  if (strek) m.add(new THREE.Mesh(geo, kontur));
  return m;
}
export const boks = (w, h, d, farge, o) => form(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.14), farge, o);
export const syl = (r1, r2, h, farge, o) => form(new THREE.CylinderGeometry(r1, r2, h, 40), farge, o);

export function ror(punkter, r, farge, { strek = true, mat, rund = 0.25 } = {}) {
  const v = punkter.map((p) => new THREE.Vector3(...p));
  const path = new THREE.CurvePath();
  let fra = v[0];
  for (let i = 1; i < v.length; i++) {
    if (i === v.length - 1) { path.add(new THREE.LineCurve3(fra, v[i])); break; }
    const inn = v[i].clone().add(v[i - 1].clone().sub(v[i]).setLength(rund));
    const ut = v[i].clone().add(v[i + 1].clone().sub(v[i]).setLength(rund));
    path.add(new THREE.LineCurve3(fra, inn)); path.add(new THREE.QuadraticBezierCurve3(inn, v[i], ut)); fra = ut;
  }
  const m = form(new THREE.TubeGeometry(path, 90, r, 14), farge, { strek, mat });
  m.userData.path = path;
  return m;
}

// #bilde i adressen: gjennomsiktig bakgrunn og ingen skygge, til bildene på forsiden
const BILDE = location.hash === '#bilde';
export function lagScene({ kamera, mal, minAvstand = 5, maksAvstand = 18, bredde = 9, hoyde = 6, stil }) {
  const el = document.getElementById('scene');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: BILDE }); } catch {
    el.insertAdjacentHTML('afterbegin', '<p class="ikke3d">Nettleseren viser ikke 3D. Diagrammet og knappene virker likevel.</p>');
    return null;
  }
  el.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.setPixelRatio(stil ? Math.min(2, Math.max(1.5, devicePixelRatio)) : Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcdbdff);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc4ff, 1.9));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(-4, 8, 7); scene.add(sol);
  const gulv = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ color: 0xa892f2 }));
  gulv.rotation.x = -Math.PI / 2; gulv.position.z = 11.5; scene.add(gulv);
  if (stil) { scene.background.set(0xffffff); scene.remove(gulv); }
  if (BILDE) { scene.background = null; renderer.setClearColor(0, 0); }
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const c = new OrbitControls(cam, renderer.domElement);
  c.target.set(...mal); c.enablePan = false; c.enableDamping = true;
  c.minDistance = minAvstand; c.maxPolarAngle = 1.6; c.minPolarAngle = 0.7; c.minAzimuthAngle = -1.15; c.maxAzimuthAngle = 1.15;
  const retning = new THREE.Vector3(...kamera).sub(c.target).normalize();
  const merker = [], tegnScene = stil ? stil(renderer) : (a, b) => renderer.render(a, b);
  let rort = false; c.addEventListener('start', () => { rort = true; });
  const tilpass = () => {
    const w = el.clientWidth, h = el.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const t = Math.tan((cam.fov * Math.PI) / 360);
    const d = Math.max(hoyde / 2 / t, bredde / 2 / t / cam.aspect);
    c.maxDistance = Math.max(maksAvstand, d * 1.3);
    if (!rort) cam.position.copy(c.target).addScaledVector(retning, d);
  };
  new ResizeObserver(tilpass).observe(el); tilpass();
  const v = new THREE.Vector3();
  return {
    scene, cam, gulv, dom: renderer.domElement,
    legg: (...ting) => { scene.add(...ting); return ting[0]; },
    klipp() { renderer.localClippingEnabled = true; },
    flytt: (s) => { const p = merker.find((q) => q[0] === s)[1]; return (x, y, z) => p.set(x, y, z); },
    merke(tekst, pos, klasse = '') {
      const s = document.createElement('span'); s.className = `merke ${klasse}`.trim(); s.textContent = tekst; el.append(s);
      merker.push([s, new THREE.Vector3(...pos)]); return s;
    },
    tegn() {
      if (BILDE) scene.traverse((o) => { if (o.userData.skygge) o.visible = false; });
      c.update(); tegnScene(scene, cam);
      for (const [s, p] of merker) {
        v.copy(p).project(cam);
        const h = s.offsetWidth / 2 + 4, x = Math.min(el.clientWidth - h, Math.max(h, ((v.x + 1) / 2) * el.clientWidth)); // hold merket innenfor bildet
        s.style.transform = `translate(-50%,-50%) translate(${x}px,${((1 - v.y) / 2) * el.clientHeight}px)`;
      }
    },
  };
}

// Kjører steg(dt) i faste små steg, og tegn(dt) én gang per bilde
export function kjor(steg, tegn) {
  let sist = performance.now(), rest = 0;
  const runde = (na) => { // første bilde kan ha et tidspunkt før «sist», derfor aldri under 0
    const dt = Math.max(0, Math.min((na - sist) / 1000, 0.2)); sist = na; rest += dt;
    while (rest >= 0.02) { steg(0.02); rest -= 0.02; }
    tegn(dt); requestAnimationFrame(runde);
  };
  requestAnimationFrame(runde);
}

// Bokstav eller tegn som skilt i scenen
export function skilt(tekst, h, farge = '#14213d', bunn = null) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  if (bunn) { g.fillStyle = bunn; g.fillRect(0, 0, 128, 128); }
  g.fillStyle = farge; g.font = `800 ${tekst.length > 1 ? 76 : 104}px Gabarito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tekst, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(h, h), new THREE.MeshBasicMaterial({ map: t, transparent: !bunn }));
}

/* ---------- Panel ---------- */
export const norsk = (v, d = 1) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('.', ',').replace('-', '\u2212');
// <label class="skyver" id="x" data-navn data-min data-max data-steg data-enhet>: gir {verdi, sett}
export function skyver(id, verdi, ved, vis = (v) => String(v).replace('.', ',')) {
  const el = document.getElementById(id), { navn, min, max, steg = 1, enhet = '' } = el.dataset;
  el.innerHTML = `<span>${navn}</span><output></output><input type="range" min="${min}" max="${max}" step="${steg}">`;
  const i = el.querySelector('input'), o = el.querySelector('output');
  const tekst = () => { o.textContent = `${vis(+i.value)} ${enhet}`.trim(); i.setAttribute('aria-valuetext', o.textContent); };
  i.value = verdi; tekst(); i.addEventListener('input', () => { tekst(); ved(+i.value); });
  return { sett(v) { i.value = v; tekst(); ved(+i.value); }, vis(v) { i.value = v; tekst(); } };
}
export function lagStatus() {
  const el = document.getElementById('status'); let sist = '';
  return ([t, feil]) => { if (t === sist) return; sist = t; el.textContent = t; el.classList.toggle('feil', !!feil); };
}
export const trykk = (el, pa) => el.setAttribute('aria-pressed', String(!!pa));
// Akser og rutenett til en graf i SVG. Gir funksjoner fra verdi til piksel.
export function graf(id, { x: [x0, x1, xs], y: [y0, y1, ys], xt, yt, b = 460, h = 230 }) {
  const V = 46, N = 42, T = 26, X = (v) => V + ((v - x0) / (x1 - x0)) * (b - V - 10), Y = (v) => h - N - ((v - y0) / (y1 - y0)) * (h - N - T);
  const svg = document.getElementById(id); svg.setAttribute('viewBox', `0 0 ${b} ${h}`); let s = '';
  for (let v = y0; v <= y1 + 1e-9; v += ys) s += `<path class="rute" d="M${V} ${Y(v)}H${b - 10}"/><text x="${V - 7}" y="${Y(v) + 5}" text-anchor="end">${norsk(v, ys < 1 ? 1 : 0)}</text>`;
  if (xs) for (let v = x0; v <= x1 + 1e-9; v += xs) s += `<text x="${X(v)}" y="${h - N + 18}" text-anchor="middle">${norsk(v, xs < 1 ? 1 : 0)}</text>`;
  svg.innerHTML = `${s}<text class="akse" x="${b - 10}" y="${h - 5}" text-anchor="end">${xt}</text><text class="akse" x="2" y="15">${yt}</text><g></g>`;
  return { X, Y, lag: svg.querySelector('g'), sti: (p) => p.map(([a, c], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(c).toFixed(1)}`).join('') };
}
