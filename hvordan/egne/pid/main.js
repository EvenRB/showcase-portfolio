// PID-regulering av temperaturen i en tank. Laget av Even R Brekne med Claude.
import { THREE, boks, syl, form, ror, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf, skilt } from '../felles.js';
import { lagSloyfe, steg, INNST } from './logikk.js';

const $ = (id) => document.getElementById(id);
let r = lagSloyfe(), logg = [];
const s = lagScene({ kamera: [2, 4.4, 14], mal: [0.1, 2.35, 0], bredde: 9.4, hoyde: 6.2 });
let tegn3d = () => {};
if (s) {
  const R = 1.45, B = 0.9, H = 2.7, X = 0.4, STAL = 0xd5dbe6;
  s.legg(syl(R + 0.12, R + 0.12, 0.18, STAL, { pos: [X, B - 0.08, 0] }));
  for (const a of [0.6, 2.2, 4, 5.4]) s.legg(syl(0.09, 0.09, 0.85, 0x8b97ad, { pos: [X + Math.cos(a) * 1.15, 0.42, Math.sin(a) * 1.15] }));
  const vann = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.05, R - 0.05, H * 0.86, 48), new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.72, depthWrite: false })); vann.position.set(X, B + H * 0.43, 0); vann.renderOrder = 1;
  const flate = new THREE.Mesh(new THREE.CircleGeometry(R - 0.05, 48), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9 })); flate.rotation.x = -Math.PI / 2; flate.position.set(X, B + H * 0.86 + 0.01, 0); flate.renderOrder = 2;
  const vegg = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 48, 1, true), new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); vegg.position.set(X, B + H / 2, 0); vegg.renderOrder = 3;
  s.legg(vann, flate, vegg, form(new THREE.TorusGeometry(R, 0.06, 12, 60), STAL, { pos: [X, B + H, 0], rot: [Math.PI / 2, 0, 0] }));
  // varmeelement
  const el = ror([[X - R - 0.45, B + 0.5, 0.25], [X + 0.7, B + 0.5, 0.25], [X + 0.7, B + 0.5, -0.35], [X - R - 0.45, B + 0.5, -0.35]], 0.09, 0, { strek: false, mat: new THREE.MeshBasicMaterial() }); s.legg(el, boks(0.4, 0.6, 1, 0x14213d, { pos: [X - R - 0.35, B + 0.5, -0.05], strek: false }));
  // røreverk
  const rv = new THREE.Group(); rv.position.x = X; rv.add(syl(0.05, 0.05, 2.2, 0x8b97ad, { pos: [0, B + 2.2, 0] })); for (const v of [0, 1, 2]) rv.add(boks(0.62, 0.2, 0.05, 0xf0a63a, { pos: [Math.cos(v * 2.094) * 0.34, B + 1.2, -Math.sin(v * 2.094) * 0.34], rot: [0.4, v * 2.094, 0] })); s.legg(rv, syl(0.3, 0.3, 0.55, 0xf0a63a, { pos: [X, B + 3.4, 0] }), boks(3.3, 0.12, 0.3, 0x8b97ad, { pos: [X, B + 3.06, 0] }));
  // føler
  const foler = new THREE.Group(); foler.add(syl(0.06, 0.06, 1.5, 0xf6f7fb), form(new THREE.SphereGeometry(0.11, 20, 14), 0xe4372b, { pos: [0, -0.75, 0] }), boks(0.32, 0.3, 0.32, 0x14213d, { pos: [0, 0.85, 0], strek: false })); s.legg(foler);
  // kaldt vann
  const inn = [ror([[X + 3.9, 4.3, 0], [X + 0.95, 4.3, 0], [X + 0.95, 3.75, 0]], 0.14, 0x3f7fd6)]; s.legg(...inn, form(new THREE.SphereGeometry(0.28, 24, 16), STAL, { pos: [X + 2.4, 4.3, 0] }));
  const spak = boks(0.6, 0.1, 0.16, 0x3f7fd6, { pos: [X + 2.4, 4.68, 0] }), stral = syl(0.1, 0.1, 0.55, 0x9ed8f7, { pos: [X + 0.95, 3.48, 0], strek: false }); s.legg(spak, stral);
  // regulatorskap med søyle for pådrag
  s.legg(boks(1.7, 1.9, 0.45, 0xf3f5fa, { pos: [-3.5, 2.1, 0] }), boks(0.2, 1.3, 0.2, 0x8b97ad, { pos: [-3.5, 0.6, -0.05] }), boks(0.34, 1.3, 0.06, 0xc9d0dd, { pos: [-4.0, 2.05, 0.24], strek: false }));
  const soyle = boks(0.3, 1, 0.06, 0xe4372b, { pos: [-4.0, 2, 0.28], strek: false }); s.legg(soyle);
  const leds = [0x3f7fd6, 0xf0a63a, 0x17b26a].map((f, i) => { const b = boks(1, 0.16, 0.06, f, { pos: [-3.3, 2.55 - i * 0.45, 0.28], strek: false }); s.legg(b); const t = skilt(['P', 'I', 'D'][i], 0.3); t.position.set(-3.6, 2.72 - i * 0.45, 0.3); s.legg(t); return b; });
  const kabel = (p, f) => { const m = ror(p, 0.04, 0, { strek: false, mat: new THREE.MeshBasicMaterial({ color: f }) }); s.legg(m); };
  kabel([[-2.7, 1.6, 0], [-2.1, 1.6, 0], [-2.1, B + 0.5, 0], [X - R - 0.5, B + 0.5, 0]], 0xe4372b); kabel([[-3.5, 3.05, 0], [-3.5, 4.9, 0], [X - 0.75, 4.9, 0.6], [X - 0.75, 4.35, 0.6]], 0x14213d);
  const mT = s.merke('', [X - 0.75, 0, 0.6]); s.merke('Regulator', [-3.5, 3.3, 0.3]); s.merke('Varmeelement', [X - R - 0.5, B - 0.1, 0.8], 'bred'); s.merke('Kaldt vann', [X + 3.1, 3.85, 0]); const mV = s.merke('Overtemperaturvern', [-3.5, 0.85, 0.4]);
  const c = new THREE.Color(), kald = new THREE.Color(0x3f8fe0), varm = new THREE.Color(0xf0563a), graa = new THREE.Color(0x596175), gul = new THREE.Color(0xffb03a); let fy = 0;
  tegn3d = (dt) => {
    const v = Math.min(1, Math.max(0, (r.T - 15) / 75)); vann.material.color.copy(c.copy(kald).lerp(varm, v)); flate.material.color.copy(c).lerp(new THREE.Color(0xffffff), 0.35);
    const u = r.vern ? 0 : r.u; el.material.color.copy(c.copy(graa).lerp(varm, Math.min(1, u / 50)).lerp(gul, Math.max(0, (u - 50) / 50)));
    rv.rotation.y += dt * 5; fy += ((r.losFoler ? 1.75 : 0) - fy) * Math.min(1, dt * 4); foler.position.set(X - 0.75, 3.35 + fy * 0.75, 0.6); s.flytt(mT)(X - 0.75 - 1.1, 3.3 + fy * 0.75, 0.7);
    mT.textContent = `Føler: ${norsk(r.maalt, 0)} °C`; mT.classList.toggle('varsel', r.losFoler); mV.classList.toggle('varsel', r.vern); mV.textContent = r.vern ? 'Vernet har slått av' : 'Overtemperaturvern';
    stral.visible = r.kaldt > 0; spak.rotation.y += ((r.kaldt > 0 ? 0 : Math.PI / 2) - spak.rotation.y) * Math.min(1, dt * 8);
    const h = Math.max(0.01, (u / 100) * 1.26); soyle.scale.y = h; soyle.position.y = 1.42 + h / 2;
    [r.P, r.I, r.D].forEach((x, i) => { const w = Math.max(-1, Math.min(1, (x || 0) / 60)); leds[i].scale.x = Math.max(0.02, Math.abs(w) * 0.55); leds[i].position.x = -3.4 + (Math.sign(w) * leds[i].scale.x) / 2 + 0.3; });
    s.tegn();
  };
}
const g = graf('graf', { x: [0, 100], y: [20, 100, 20], xt: 'Siste 100 sekunder', yt: 'Temperatur (°C)', h: 210 }), g2 = graf('graf2', { x: [0, 100], y: [0, 100, 50], xt: '', yt: 'Pådrag (%)', h: 120 });
g.lag.innerHTML = '<path class="strek" style="stroke-dasharray:7 6;stroke-width:2.5"/><path class="strek" style="stroke:#e4372b"/>'; g2.lag.innerHTML = '<path class="strek" style="stroke:#2f64ad"/>';
const status = lagStatus();
function tekst() {
  if (r.vern) return ['Vernet slo av varmen ved 95 °C, uavhengig av regulatoren. Trykk Start på nytt.', 1];
  if (r.losFoler) return [`Føleren måler rommet, ikke vannet. Regulatoren gir full varme, og vannet er egentlig ${norsk(r.T, 0)} °C.`, 1];
  const siste = logg.slice(-160).map((p) => p[1]), sp = Math.max(...siste) - Math.min(...siste), e = r.sett - r.T;
  if (r.Kp === 0) return ['Kp er null, så regulatoren gjør ingenting.'];
  if (r.kaldt > 0) return ['Kaldt vann renner inn. Regulatoren må gi mer varme.'];
  if (logg.length > 160 && sp > 3 && logg.slice(-160).filter((p, i, l) => i && (p[1] - r.sett) * (l[i - 1][1] - r.sett) < 0).length >= 3) return ['Temperaturen svinger. Regulatoren reagerer for hardt.', 1];
  if (Math.abs(e) < 0.7 && sp < 1.5) return ['Vannet holder settpunktet.'];
  if (logg.length > 160 && sp < 0.6) return [`Temperaturen har lagt seg ${norsk(Math.abs(e))} °C ${e > 0 ? 'under' : 'over'} settpunktet. Det kalles varig avvik.`, 1];
  return [e > 0 ? `Varmer opp: ${norsk(e)} °C igjen.` : `Vannet er ${norsk(-e)} °C for varmt.`];
}
let teller = 0;
const vis = (dt) => {
  const t0 = r.t - 100, p = logg.filter((q) => q[0] > t0);
  g.lag.children[0].setAttribute('d', g.sti(p.map((q) => [q[0] - t0, q[3]]))); g.lag.children[1].setAttribute('d', g.sti(p.map((q) => [q[0] - t0, Math.min(100, Math.max(20, q[1]))]))); g2.lag.children[0].setAttribute('d', g2.sti(p.map((q) => [q[0] - t0, q[2]])));
  $('vP').textContent = `${norsk(r.P || 0, 0)} %`; $('vI').textContent = `${norsk(r.I, 0)} %`; $('vD').textContent = `${norsk(r.D || 0, 0)} %`;
  status(tekst()); tegn3d(dt);
};
const sett = skyver('sett', 60, (v) => { r.sett = v; });
const merk = (navn) => document.querySelectorAll('[data-i]').forEach((b) => trykk(b, b.dataset.i === navn));
const kp = skyver('kp', r.Kp, (v) => { r.Kp = v; merk(); }), ti = skyver('ti', r.Ti, (v) => { r.Ti = v; merk(); }, (v) => (v ? `${v} s` : 'av')), td = skyver('td', r.Td, (v) => { r.Td = v; merk(); });
const velg = (navn) => { const i = INNST[navn]; Object.assign(r, i); kp.vis(i.Kp); ti.vis(i.Ti); td.vis(i.Td); merk(navn); };
$('forslag').onclick = (e) => { if (e.target.dataset.i) velg(e.target.dataset.i); };
$('kaldt').onclick = () => { r.kaldt = 20; };
$('los').onclick = () => { r.losFoler = !r.losFoler; trykk($('los'), r.losFoler); };
$('nytt').onclick = () => { const { Kp, Ti, Td, sett: sp } = r; r = Object.assign(lagSloyfe(), { Kp, Ti, Td, sett: sp }); logg = []; trykk($('los'), false); };
velg('PI');
kjor((dt) => { steg(r, dt); if (++teller % 5 === 0) { logg.push([r.t, r.T, r.vern ? 0 : r.u, r.sett]); if (logg.length > 1100) logg.shift(); } }, vis);
