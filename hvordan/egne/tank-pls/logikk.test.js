import test from 'node:test';
import assert from 'node:assert/strict';
import { lagAnlegg, steg, HOY } from './logikk.js';

const kjor = (a, s, etter = () => {}) => { for (let t = 0; t < s; t += 0.02) { steg(a, 0.02); etter(a); } };
const start = (feil = 'ingen') => { const a = lagAnlegg(); a.feil = feil; a.start = true; kjor(a, 0.1); a.start = false; return a; };

test('går av seg selv: fyll, rør, tøm og på nytt', () => {
  const a = start(); const rekke = [];
  kjor(a, 45, ({ m }) => { const n = m.VENTIL ? 'fyll' : m.RORVERK ? 'rør' : m.PUMPE ? 'tøm' : '-'; if (rekke.at(-1) !== n) rekke.push(n); });
  assert.deepEqual(rekke.slice(0, 5), ['fyll', 'rør', 'tøm', 'fyll', 'rør']);
  assert.equal(a.sol, 0);
});
test('ventil og pumpe er aldri på samtidig', () => { kjor(start(), 60, ({ m }) => assert.ok(!(m.VENTIL && m.PUMPE))); });
test('stopp stanser alt', () => { const a = start(); kjor(a, 3); a.stopp = true; kjor(a, 0.1); a.stopp = false; kjor(a, 1); assert.ok(!a.m.DRIFT && !a.m.VENTIL); });
test('død HØY-føler gir oversvømmelse', () => { const a = start('hoy'); kjor(a, 15); assert.ok(a.sol > 0 && a.m.VENTIL); });
test('LAV-føler som henger på, gir tørrkjøring', () => { const a = start('lav'); kjor(a, 30); assert.ok(a.niva === 0 && a.m.PUMPE); });
test('ødelagt pumpe: utgangen er på, men nivået står', () => { const a = start('pumpe'); kjor(a, 30); assert.ok(a.m.PUMPE && a.niva >= HOY); });
test('brudd i stoppkabelen stanser og hindrer start', () => { const a = start(); a.feil = 'kabel'; a.start = true; kjor(a, 1); assert.ok(!a.m.DRIFT); });
