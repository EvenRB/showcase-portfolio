// PID-regulering av temperaturen i en tank. Laget av Even R Brekne med Claude.
import { THREE, lagScene, kjor, skyver, lagStatus, norsk, trykk, graf } from '../felles.js';
import { malt, klart, lagBlekk, snittY, skygge } from '../stil.js';
import { nett, gruppe, rund, syl, kule, dreid, slange, ror, kopier, flens, ventil, girmotor, tank, vann, skap, tavle } from '../deler.js';
import { lagSloyfe, steg, INNST } from './logikk.js';

const $ = (id) => document.getElementById(id);
let r = lagSloyfe(), logg = [];
const s = lagScene({ kamera: [2.6, 5.6, 14], mal: [0.1, 2.75, 0], bredde: 10.4, hoyde: 6.9, stil: (q) => lagBlekk(q, 4.5) });
let tegn3d = () => {};
if (s) {
  const S = s.scene, R = 1.45, B = 1.35, H = 2.75, X = 0.55;
  const T = gruppe(S, [X, 0, 0]); tank(T, { r: R, bunn: B, h: H, snitt: snittY(-62, 58, X) }); const v = vann(T, R - 0.02, B); v.sett(H * 0.84);
  // isolasjon rundt den bakre delen
  dreid([[R + 0.09, B + 0.12], [R + 0.27, B + 0.12], [R + 0.27, B + H - 0.2], [R + 0.09, B + H - 0.2]], malt('gul', { snitt: snittY(-78, 74, X), kutt: '#f3d991' }), T); dreid([[R + 0.27, B + 0.08], [R + 0.3, B + 0.08], [R + 0.3, B + H - 0.16], [R + 0.27, B + H - 0.16]], malt('aluminium', { snitt: snittY(-78, 74, X) }), T);
  const TOPP = B + H + 0.11; girmotor(S, [X + 0.25, TOPP, 0], 0.9); const rv = gruppe(S, [X + 0.25, 0, 0]); nett(syl(0.055, 0.055, H - 0.2), 'krom', rv, [0, B + H / 2 + 0.35, 0]); nett(syl(0.12, 0.12, 0.2), 'krom', rv, [0, B + 1.35, 0]);
  for (let i = 0; i < 3; i++) nett(rund(0.56, 0.24, 0.035, 0.015), 'krom', gruppe(rv, [0, B + 1.35, 0], [0, (i * 2 * Math.PI) / 3, 0]), [0.37, 0, 0], [0.75, 0, 0]);
  // varmeelement: tre bøyde rør på en flens, med koblingshode
  const glo = malt('krom'); for (let i = 0; i < 3; i++) { const y = B + 0.36 + i * 0.17, z = 0.18; ror([[X - R - 0.2, y, z], [X + 0.85, y, z], [X + 0.85, y, -z], [X - R - 0.2, y, -z]], 0.05, glo, S, 0.17); }
  flens(S, [X - R - 0.22, B + 0.53, 0], [0, 0, Math.PI / 2], 0.5); nett(syl(0.34, 0.34, 0.5), 'graa', S, [X - R - 0.52, B + 0.53, 0], [0, 0, Math.PI / 2]); nett(syl(0.37, 0.37, 0.07), 'svart', S, [X - R - 0.8, B + 0.53, 0], [0, 0, Math.PI / 2]);
  // temperaturføler i lomme, med hode
  const foler = gruppe(S, [X - 0.75, 0, 0.45]); nett(syl(0.05, 0.05, 1.7), 'krom', foler, [0, -0.45, 0]); nett(kule(0.05), 'krom', foler, [0, -1.3, 0]); nett(syl(0.12, 0.12, 0.1, 6), 'messing', foler, [0, 0.42, 0]); nett(syl(0.07, 0.07, 0.3), 'krom', foler, [0, 0.58, 0]); nett(syl(0.21, 0.19, 0.24), 'blaa', foler, [0, 0.82, 0]); dreid([[0, 0.94], [0.23, 0.94], [0.23, 1.0], [0.16, 1.08], [0, 1.1]], 'blaa', foler); const spiss = malt('krom'); nett(syl(0.055, 0.055, 0.28), spiss, foler, [0, -1.16, 0]);
  // kaldt vann: rør, ventil og stråle
  const YI = TOPP + 0.75; ror([[4.75, YI, 0], [4.0, YI, 0]], 0.17, 'blaa', S); const kv = ventil(S, [3.5, YI, 0]); ror([[3.05, YI, 0], [X + 1.05, YI, 0], [X + 1.05, TOPP - 0.2, 0]], 0.17, 'blaa', S, 0.35); flens(S, [X + 1.05, TOPP + 0.12, 0], null, 0.31); flens(S, [4.72, YI, 0], [0, 0, Math.PI / 2], 0.33);
  const stral = nett(syl(0.1, 0.07, 0.42, 20), klart('#5fb2ea', 0.75, 0), S, [X + 1.05, B + H * 0.84 + 0.2, 0]);
  // regulatorskap
  const SX = -3.7, SY = 2.35, K = skap(S, [SX, SY, 0.1], 2.1, 2.5, 0.75); nett(rund(1.96, 2.36, 0.06, 0.03), 'hvit', K, [0, 0, 0.33]);
  nett(rund(1.3, 1.3, 0.08, 0.06), 'svart', K, [0, 0.38, 0.38]); nett(rund(1.12, 0.42, 0.03, 0.02), 'groenn', K, [0, 0.72, 0.42]);
  const vis1 = tavle(0.52, 0.2), vis2 = tavle(0.52, 0.2); vis1.m.position.set(K.position.x - 0.27, SY + 0.72, 0.1 + 0.445); vis2.m.position.set(K.position.x + 0.27, SY + 0.72, 0.1 + 0.445); S.add(vis1.m, vis2.m);
  const farger = ['#4f8df0', '#ffb52e', '#35d07f'], soyler = farger.map((c, i) => { const y = 0.36 - i * 0.2; nett(rund(0.72, 0.11, 0.03, 0.01), 'graa', K, [0.16, y, 0.425]); const q = malt('hvit'); q.glo(1, c); const b = nett(rund(1, 0.08, 0.03, 0.01), q, K, [0.16, y, 0.445]); const t = tavle(0.16, 0.16, ['P', 'I', 'D'][i], '#ffffff'); t.m.position.set(SX - 0.4, SY + y, 0.1 + 0.44); S.add(t.m); return b; });
  // pådragsmåler og vern
  nett(syl(0.32, 0.32, 0.08), 'krom', K, [-0.45, -0.72, 0.38], [Math.PI / 2, 0, 0]); nett(syl(0.28, 0.28, 0.03), 'keramikk', K, [-0.45, -0.72, 0.425], [Math.PI / 2, 0, 0]); kopier(rund(0.015, 0.06, 0.01, 0.002), 'svart', 11, (o, i) => { const q = 2.3 - (i / 10) * 4.6; o.position.set(-0.45 - Math.sin(q) * 0.22, -0.72 + Math.cos(q) * 0.22, 0.445); o.rotation.z = q; }, K); const viser = gruppe(K, [-0.45, -0.72, 0.455]); nett(rund(0.025, 0.2, 0.012, 0.003), 'roed', viser, [0, 0.08, 0]); nett(syl(0.035, 0.035, 0.03), 'svart', viser, null, [Math.PI / 2, 0, 0]);
  nett(rund(0.5, 0.5, 0.12, 0.04), 'gul', K, [0.5, -0.72, 0.38]); const vernlys = malt('roed'); nett(syl(0.1, 0.1, 0.08), vernlys, K, [0.5, -0.64, 0.46], [Math.PI / 2, 0, 0]); nett(rund(0.22, 0.07, 0.05, 0.02), 'svart', K, [0.5, -0.86, 0.45]);
  for (const x of [-0.75, 0.75]) nett(rund(0.16, 1.15, 0.16, 0.03), 'graa', S, [SX + x, 0.58, 0]); nett(rund(2, 0.08, 0.7, 0.02), 'graa', S, [SX, 0.04, 0]);
  const kraft = malt('gummi'), signal = malt('gummi');
  slange([[X - 0.95, TOPP + 0.35, 0.45], [X - 1.5, TOPP + 0.75, 0.3], [-2.2, TOPP + 0.55, 0], [SX + 0.3, SY + 1.7, 0], [SX + 0.2, SY + 1.22, 0]], 0.045, signal, S, 90);
  slange([[SX + 1.05, SY - 0.8, 0.1], [SX + 1.35, SY - 1.1, 0.1], [X - R - 1.35, B + 0.2, 0], [X - R - 0.8, B + 0.5, 0]], 0.075, kraft, S);
  S.add(skygge(13, 6.6)); S.children.at(-1).position.set(0.2, 0.004, -0.1);
  // varme bobler ved elementet
  const boble = Array.from({ length: 14 }, () => nett(kule(0.035), klart('#ffffff', 0.9, 0), S));
  const mT = s.merke('', [0, 0, 0]); s.merke('Regulator', [SX, SY + 1.5, 0.4]); s.merke('Varmeelement', [X - R - 0.55, B - 0.12, 0.6], 'bred'); s.merke('Kaldt vann', [4.1, YI - 0.55, 0]); const mV = s.merke('Overtemperaturvern', [SX + 0.35, SY - 1.5, 0.5]);
  const c = new THREE.Color(), kald = new THREE.Color('#4aa3ee'), lun = new THREE.Color('#e9a0c0'), varm = new THREE.Color('#ff5b3d'); let fy = 0, aapen = 0, t = 0;
  tegn3d = (dt) => {
    t += dt; const k = Math.min(1, Math.max(0, (r.T - 15) / 75)); c.copy(kald).lerp(lun, Math.min(1, k * 2)).lerp(varm, Math.max(0, k * 2 - 1)); v.m.color.copy(c); v.f.color.copy(c).lerp(new THREE.Color('#ffffff'), 0.5); v.sett(H * 0.84, dt * 2.5);
    const u = r.vern ? 0 : r.u; glo.glo(Math.min(1, u / 45), u > 60 ? '#ffb340' : '#ff5a2c'); kraft.glo(Math.min(0.8, u / 100), '#ff5a2c'); rv.rotation.y += dt * 5;
    boble.forEach((b, i) => { const f = (t * (0.5 + (i % 3) * 0.12) + i * 0.37) % 1; b.visible = i < u / 7; b.position.set(X - 1.0 + (i * 0.137) % 1.7, B + 0.55 + f * (H * 0.84 - 0.6), 0.3 + Math.sin(i * 2) * 0.25); });
    fy += ((r.losFoler ? 1 : 0) - fy) * Math.min(1, dt * 4); foler.position.y = TOPP - 0.35 + fy * 1.75; spiss.glo(k * (1 - fy) * 0.7, '#ff5a2c'); signal.glo(r.losFoler ? 0.7 : 0, '#ff5a45');
    s.flytt(mT)(X - 2.05, TOPP + 0.45 + fy * 1.4, 0.5); mT.textContent = `Føler: ${norsk(r.maalt, 0)} °C`; mT.classList.toggle('varsel', r.losFoler);
    mV.classList.toggle('varsel', r.vern); mV.textContent = r.vern ? 'Vernet har slått av' : 'Overtemperaturvern'; vernlys.glo(r.vern ? 1 : 0, '#ff3b2a');
    stral.visible = r.kaldt > 0; aapen += ((r.kaldt > 0 ? 1 : 0) - aapen) * Math.min(1, dt * 7); kv.sett(aapen); viser.rotation.z = 2.3 - (u / 100) * 4.6;
    vis1.skriv(`${norsk(r.maalt, 0)}°`); vis2.skriv(`${norsk(r.sett, 0)}°`);
    [r.P, r.I, r.D].forEach((x, i) => { const w = Math.max(-1, Math.min(1, (x || 0) / 60)); soyler[i].scale.x = Math.max(0.015, Math.abs(w) * 0.34); soyler[i].position.x = 0.16 + (Math.sign(w) * soyler[i].scale.x) / 2; });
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
