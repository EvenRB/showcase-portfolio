// Sikringsskapet. Laget av Even R Brekne med Claude.
import { THREE, boks, syl, form, ror, lagScene, kjor, skilt } from '../felles.js';
import { lagSkap, steg, slaPa, test, maling } from './logikk.js';

const $ = (id) => document.getElementById(id);
const { kurser } = lagSkap();
let valgt = kurser[0];
const slaBryter = (k) => { if (k.pa) { k.pa = false; k.hvorfor = 'av'; } else slaPa(k); };

/* ---------- 3D ---------- */
const s = lagScene({ kamera: [1.5, 4.4, 15], mal: [0, 2.95, 0], bredde: 10.6, hoyde: 7.6 });
let tegn3d = () => {};
if (s) {
  const Y = 4.55, HVIT = 0xf6f7fb;
  s.legg(boks(6.6, 2.5, 0.5, 0xe3e7f0, { pos: [0, Y, -0.35] }), boks(6.1, 2.0, 0.12, 0xb9c2d3, { pos: [0, Y, -0.1], strek: false }), boks(5.8, 0.16, 0.1, 0x8b97ad, { pos: [0, Y, 0], strek: false }));
  const X = [-0.35, 0.95, 2.25];
  const modul = (x, b, farge) => s.legg(boks(b, 1.3, 0.5, farge, { pos: [x, Y, 0.2] }), boks(b * 0.96, 0.55, 0.2, farge, { pos: [x, Y, 0.48], strek: false }));
  modul(-2.55, 0.7, HVIT); modul(-1.6, 0.85, HVIT);
  s.legg(boks(0.4, 0.14, 0.05, 0x17b26a, { pos: [-2.55, Y, 0.6], strek: false }), boks(0.28, 0.34, 0.2, 0x14213d, { pos: [-1.6, Y + 0.1, 0.62], rot: [-0.35, 0, 0], strek: false }));
  const treff = [];
  const br = kurser.map((k, i) => {
    modul(X[i], 1.05, HVIT);
    const hendel = new THREE.Group(); hendel.position.set(X[i] - 0.2, Y, 0.52);
    const h = boks(0.34, 0.2, 0.34, 0x14213d, { pos: [0, 0.02, 0.16], strek: false }); hendel.add(h);
    const knapp = boks(0.2, 0.2, 0.12, 0xffd23f, { pos: [X[i] + 0.27, Y + 0.02, 0.6] });
    const I = skilt('I', 0.34), O = skilt('O', 0.34); I.position.set(X[i] - 0.2, Y - 0.44, 0.47); O.position.copy(I.position);
    const flate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.4, 1), new THREE.MeshBasicMaterial({ visible: false })); flate.position.set(X[i], Y, 0.4); flate.userData = { klikk: () => { valgt = k; slaBryter(k); } };
    treff.push(flate); s.legg(hendel, knapp, I, O, flate);
    return { hendel, I, O };
  });
  // inntak og samleskinne
  const LED = 0x5b6785, prikk = new THREE.SphereGeometry(0.085, 12, 10);
  const leder = (p, r = 0.055) => { const m = ror(p, r, LED, { strek: false, rund: 0.18 }); s.legg(m); return m; };
  const prikker = (n) => Array.from({ length: n }, () => { const q = new THREE.Mesh(prikk, new THREE.MeshBasicMaterial({ color: 0xffd23f })); s.legg(q); return q; });
  const inntak = leder([[-1.6, 7.1, 0.1], [-1.6, Y + 0.6, 0.1]], 0.09), skinne = leder([[-1.6, Y - 0.6, 0.3], [-1.6, Y - 0.86, 0.3], [-0.85, Y - 0.86, 0.3], [-0.85, Y + 0.86, 0.3], [2.25, Y + 0.86, 0.3]], 0.07);
  const hoved = [{ m: inntak, p: prikker(4), f: 0 }, { m: skinne, p: prikker(9), f: 0 }];
  X.forEach((x) => leder([[x, Y + 0.86, 0.3], [x, Y + 0.6, 0.3]]));
  // apparater
  const AX = [[-4.1, -2.75, -1.4], [0.35, 1.75], [3.9]];
  const glo = (m, pa, farge) => { m.material.color.setHex(pa ? farge : 0xaab2c3); };
  const lag = {
    Vannkoker: (g) => { g.add(syl(0.3, 0.4, 0.85, HVIT, { pos: [0, 0.5, 0] }), boks(0.12, 0.6, 0.14, 0x14213d, { pos: [0.48, 0.55, 0], strek: false }), syl(0.43, 0.43, 0.1, 0x14213d, { pos: [0, 0.05, 0], strek: false })); const l = boks(0.2, 0.1, 0.1, 0, { pos: [0, 0.22, 0.39], strek: false }); g.add(l); return (p) => glo(l, p, 0x2f9be0); },
    Kokeplate: (g) => { g.add(boks(1.05, 0.26, 0.85, HVIT, { pos: [0, 0.15, 0] })); const l = syl(0.33, 0.33, 0.06, 0, { pos: [0, 0.31, 0] }); g.add(l); return (p) => glo(l, p, 0xf2502e); },
    'Brødrister': (g) => { g.add(boks(0.95, 0.6, 0.5, 0xe4372b, { pos: [0, 0.35, 0] }), boks(0.6, 0.35, 0.13, 0xd9a05b, { pos: [0, 0.7, 0] })); const l = boks(0.68, 0.05, 0.24, 0, { pos: [0, 0.66, 0], strek: false }); g.add(l); return (p) => glo(l, p, 0xff8a3c); },
    Lampe: (g) => { g.add(syl(0.28, 0.32, 0.1, 0x14213d, { pos: [0, 0.05, 0], strek: false }), syl(0.05, 0.05, 1.3, 0x8b97ad, { pos: [0, 0.7, 0] })); const l = syl(0.22, 0.45, 0.5, 0, { pos: [0, 1.5, 0] }); g.add(l); return (p) => glo(l, p, 0xffe27a); },
    TV: (g) => { g.add(boks(1.35, 0.85, 0.12, 0x14213d, { pos: [0, 0.72, 0], strek: false }), boks(0.6, 0.08, 0.35, 0x14213d, { pos: [0, 0.05, 0], strek: false }), boks(0.1, 0.3, 0.08, 0x14213d, { pos: [0, 0.2, 0], strek: false })); const l = boks(1.2, 0.7, 0.03, 0, { pos: [0, 0.72, 0.07], strek: false }); g.add(l); return (p) => glo(l, p, 0x6fc3ff); },
    Vaskemaskin: (g) => { g.add(boks(1.15, 1.3, 0.95, HVIT, { pos: [0, 0.66, 0] }), syl(0.41, 0.41, 0.08, 0x8b97ad, { pos: [0, 0.6, 0.48], rot: [Math.PI / 2, 0, 0] })); const t = new THREE.Group(); t.position.set(0, 0.6, 0.54); t.add(syl(0.32, 0.32, 0.05, 0x2f9be0, { rot: [Math.PI / 2, 0, 0], strek: false }), boks(0.4, 0.13, 0.03, 0xffffff, { pos: [0, 0.1, 0.03], strek: false })); g.add(t); const l = boks(0.24, 0.09, 0.05, 0, { pos: [0.33, 1.17, 0.47], strek: false }); g.add(l); return (p, dt) => { glo(l, p, 0x17b26a); if (p) t.rotation.z += dt * 5; }; },
  };
  const grener = [];
  kurser.forEach((k, i) => {
    const yG = 2.65; // høyden der kursen deler seg
    k.ting.forEach((t, j) => {
      const x = AX[i][j], z = 0.1, g = new THREE.Group(); g.position.set(x, 0, 0.75); s.legg(g);
      const vis = lag[t.navn](g);
      s.legg(boks(0.42, 0.42, 0.1, HVIT, { pos: [x, 2.0, -0.05] }));
      const m = leder(Math.abs(x - X[i]) < 0.1 ? [[X[i], Y - 0.6, z], [x, 2.0, z]] : [[X[i], Y - 0.6, z], [X[i], yG, z], [x, yG, z], [x, 2.0, z]]);
      leder([[x, 2.0, 0.05], [x, 1.6, 0.25], [x, 0.4, 0.35]], 0.035);
      const f = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.7, 1), new THREE.MeshBasicMaterial({ visible: false })); f.position.set(x, 0.8, 0.75); f.userData = { klikk: () => { valgt = k; t.pa = !t.pa; } }; treff.push(f); s.legg(f);
      grener.push({ k, t, m, p: prikker(7), f: 0, vis, merke: s.merke(t.navn, [x, j % 2 ? -0.62 : -0.24, 1.1]) });
    });
  });
  s.merke('Inntak', [-0.85, 6.6, 0]); s.merke('Overspenningsvern', [-3.3, 3.55, 0.4], 'bred'); s.merke('Hovedbryter', [-1.75, 5.52, 0.6], 'bred');
  const kM = kurser.map((k, i) => s.merke(k.navn, [X[i], Y + 0.45, 0.6]));
  const gnist = form(new THREE.IcosahedronGeometry(0.3, 0), 0xffd23f); gnist.visible = false; s.legg(gnist);

  // Klikk på bryter eller apparat
  const strale = new THREE.Raycaster(), pk = new THREE.Vector2(); let ned;
  const finn = (e) => { const r = s.dom.getBoundingClientRect(); pk.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); strale.setFromCamera(pk, s.cam); return strale.intersectObjects(treff)[0]?.object; };
  s.dom.addEventListener('pointerdown', (e) => { ned = [e.clientX, e.clientY]; });
  s.dom.addEventListener('pointerup', (e) => { if (ned && Math.hypot(e.clientX - ned[0], e.clientY - ned[1]) < 6) { finn(e)?.userData.klikk(); panel(); } });
  s.dom.addEventListener('pointermove', (e) => { s.dom.style.cursor = finn(e) ? 'pointer' : 'grab'; });

  const flytt = (o, ampere, dt) => {
    const paa = ampere > 0.02; o.f = (o.f + dt * (0.08 + Math.min(ampere, 40) * 0.018)) % 1;
    o.p.forEach((q, i) => { q.visible = paa; if (paa) o.m.userData.path.getPointAt((o.f + i / o.p.length) % 1, q.position); q.position.z += 0.05; });
  };
  let gt = 0;
  tegn3d = (dt) => {
    let sum = 0;
    kurser.forEach((k, i) => {
      const I = maling(k); sum += I.ut;
      const b = br[i]; b.hendel.rotation.x += ((k.pa ? -0.55 : 0.75) - b.hendel.rotation.x) * Math.min(1, dt * 18);
      b.I.visible = k.pa; b.O.visible = !k.pa;
      kM[i].classList.toggle('varsel', !k.pa); kM[i].classList.toggle('paa', k === valgt && k.pa);
      if (k.hvorfor === 'kort' && k.ny) { gt = 0.6; k.ny = false; gnist.position.set(AX[i][0], 2.0, 0.35); }
    });
    gt -= dt; gnist.visible = gt > 0; gnist.scale.setScalar(0.6 + Math.random() * 0.8); gnist.rotation.z += dt * 20;
    hoved.forEach((o) => flytt(o, sum, dt));
    grener.forEach((g) => { const p = g.k.pa && g.t.pa; flytt(g, p ? g.t.watt / 230 : 0, dt); g.vis(p, dt); g.merke.classList.toggle('paa', p); });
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
