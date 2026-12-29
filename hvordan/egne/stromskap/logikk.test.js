import test from 'node:test';
import assert from 'node:assert/strict';
import { lagSkap, steg, slaPa, test as testknapp, maling } from './logikk.js';
const kjor = (k, s) => { for (let t = 0; t < s && k.pa; t += 0.02) steg(k, 0.02); };
const kjokken = (...pa) => { const k = lagSkap().kurser[0]; k.ting.forEach((t, i) => { t.pa = pa.includes(i); }); return k; };

test('under merkestrømmen holder vernet', () => { const k = kjokken(0, 2); kjor(k, 300); assert.ok(maling(k).ut < 16 && k.pa); });
test('alt på samtidig gir overlast', () => { const k = kjokken(0, 1, 2); kjor(k, 60); assert.equal(k.hvorfor, 'over'); });
test('kortslutning løser ut med en gang, også når den slås på igjen', () => { const k = kjokken(0); k.feil = 'kort'; steg(k, 0.02); assert.equal(k.hvorfor, 'kort'); slaPa(k); steg(k, 0.02); assert.ok(!k.pa); });
test('jordfeil løser ut selv om strømmen er liten', () => { const k = kjokken(); k.feil = 'jord'; steg(k, 0.02); assert.equal(k.hvorfor, 'jord'); });
test('testknappen løser ut', () => { const k = kjokken(); testknapp(k); assert.ok(!k.pa); });
test('stue og vaskerom tåler alt på', () => { for (const k of lagSkap().kurser.slice(1)) { k.ting.forEach((t) => { t.pa = true; }); kjor(k, 300); assert.ok(k.pa); } });
