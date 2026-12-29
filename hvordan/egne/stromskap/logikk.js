// Tre kurser med jordfeilautomat. Varmemodellen er forenklet og går mye fortere enn i virkeligheten.
export const VOLT = 230;
export const LEKK = 0.04; // ampere som går feil vei ved jordfeil
export const lagSkap = () => ({
  kurser: [
    { id: 'kjokken', navn: 'Kjøkken', maks: 16, pa: true, varme: 0, hvorfor: '', feil: '', ting: [
      { navn: 'Vannkoker', watt: 2200, pa: false }, { navn: 'Kokeplate', watt: 2000, pa: false }, { navn: 'Brødrister', watt: 1000, pa: false }] },
    { id: 'stue', navn: 'Stue', maks: 10, pa: true, varme: 0, hvorfor: '', feil: '', ting: [
      { navn: 'Lampe', watt: 10, pa: true }, { navn: 'TV', watt: 120, pa: false }] },
    { id: 'vask', navn: 'Vaskerom', maks: 16, pa: true, varme: 0, hvorfor: '', feil: '', ting: [
      { navn: 'Vaskemaskin', watt: 2200, pa: false }] },
  ],
});
export const last = (k) => (k.pa ? k.ting.reduce((s, t) => s + (t.pa ? t.watt : 0), 0) / VOLT : 0);
export function maling(k) {
  const tilbake = last(k);
  if (!k.pa) return { ut: 0, tilbake: 0, diff: 0 };
  if (k.feil === 'kort') return { ut: 400, tilbake: 400, diff: 0 };
  const diff = k.feil === 'jord' ? LEKK : 0;
  return { ut: tilbake + diff, tilbake, diff };
}
const slaUt = (k, hvorfor) => { k.pa = false; k.hvorfor = hvorfor; };
export const test = (k) => { if (k.pa) slaUt(k, 'test'); };
export function steg(k, dt) {
  const { ut, diff } = maling(k);
  if (k.pa && ut >= k.maks * 5) { k.topp = ut; slaUt(k, 'kort'); return; }
  if (k.pa && diff >= 0.03) { slaUt(k, 'jord'); return; }
  const mal = (ut / (k.maks * 1.13)) ** 2;
  k.varme += ((mal - k.varme) * dt) / 7;
  if (k.pa && k.varme >= 1) slaUt(k, 'over');
}
export function slaPa(k) { k.pa = true; k.hvorfor = ''; }
