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

export function lagScene({ kamera, mal, minAvstand = 5, maksAvstand = 18, bredde = 9, hoyde = 6 }) {
  const el = document.getElementById('scene');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch {
    el.insertAdjacentHTML('afterbegin', '<p class="ikke3d">Nettleseren viser ikke 3D. Diagrammet og knappene virker likevel.</p>');
    return null;
  }
  el.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcdbdff);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc4ff, 1.9));
  const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(-4, 8, 7); scene.add(sol);
  const gulv = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ color: 0xa892f2 }));
  gulv.rotation.x = -Math.PI / 2; gulv.position.z = 11.5; scene.add(gulv);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const c = new OrbitControls(cam, renderer.domElement);
  c.target.set(...mal); c.enablePan = false; c.enableDamping = true;
  c.minDistance = minAvstand; c.maxPolarAngle = 1.6; c.minPolarAngle = 0.7; c.minAzimuthAngle = -1.15; c.maxAzimuthAngle = 1.15;
  const retning = new THREE.Vector3(...kamera).sub(c.target).normalize();
  const merker = [];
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
    scene, cam, dom: renderer.domElement,
    legg: (...ting) => { scene.add(...ting); return ting[0]; },
    merke(tekst, pos, klasse = '') {
      const s = document.createElement('span'); s.className = `merke ${klasse}`; s.textContent = tekst; el.append(s);
      merker.push([s, new THREE.Vector3(...pos)]); return s;
    },
    tegn() {
      c.update(); renderer.render(scene, cam);
      for (const [s, p] of merker) {
        v.copy(p).project(cam);
        s.style.transform = `translate(-50%,-50%) translate(${((v.x + 1) / 2) * el.clientWidth}px,${((1 - v.y) / 2) * el.clientHeight}px)`;
      }
    },
  };
}

// Kjører steg(dt) i faste små steg, og tegn(dt) én gang per bilde
export function kjor(steg, tegn) {
  let sist = performance.now(), rest = 0;
  const runde = (na) => {
    const dt = Math.min((na - sist) / 1000, 0.2); sist = na; rest += dt;
    while (rest >= 0.02) { steg(0.02); rest -= 0.02; }
    tegn(dt); requestAnimationFrame(runde);
  };
  requestAnimationFrame(runde);
}
