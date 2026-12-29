import test from 'node:test';
import assert from 'node:assert/strict';
import { netto, bremse } from './logikk.js';
test('400 til 1000 ppm gir rundt 50 % mer i sterkt lys', () => { const f = netto(1000, 1000, 25) / netto(1000, 400, 25); assert.ok(f > 1.4 && f < 1.65, f); });
test('om natten slipper planten ut CO2', () => assert.ok(netto(0, 400, 18) < 0));
test('lite lys: lyset bremser', () => assert.equal(bremse(100, 1000, 22), 'lys'));
test('sterk sol ute: CO2 bremser', () => assert.equal(bremse(1300, 420, 24), 'co2'));
test('kaldt og varmt bremser', () => { assert.equal(bremse(800, 900, 6), 'kaldt'); assert.equal(bremse(800, 900, 41), 'varmt'); });
test('mer lys gir aldri mindre', () => { let f = -9; for (let L = 0; L <= 1500; L += 50) { const n = netto(L, 600, 22); assert.ok(n >= f - 1e-9); f = n; } });
