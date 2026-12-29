import test from 'node:test';
import assert from 'node:assert/strict';
import { lagPlater, steg, styrke, energi } from './logikk.js';
test('2 cm i året i 100 år gir 2 meter', () => { const p = lagPlater(); let s, i = 0; while (!s) { s = steg(p, 1); i++; } assert.equal(i, 100); assert.ok(Math.abs(s.d - 2) < 1e-9); });
test('styrkene er rimelige', () => { assert.ok(Math.abs(styrke('forbi', 2) - 7.2) < 0.15, styrke('forbi', 2)); assert.ok(styrke('fra', 1) < 6.6); assert.ok(styrke('under', 6) > 8.2 && styrke('under', 6) < 9); });
test('én magnitude mer er 32 ganger mer energi', () => assert.equal(Math.round(energi(1)), 32));
test('sterkere feste gir sjeldnere og sterkere skjelv', () => { const a = lagPlater(), b = { ...lagPlater(), feste: 4, skjelv: [] }; for (let i = 0; i < 2000; i++) { steg(a, 1); steg(b, 1); } assert.ok(a.skjelv.length > b.skjelv.length && b.skjelv[0].Mw > a.skjelv[0].Mw); });
