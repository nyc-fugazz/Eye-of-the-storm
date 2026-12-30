import test from 'node:test';
import assert from 'node:assert/strict';
const box = new Map(); globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
const { daily, parseDare, dayKey, progress, PAINTS } = await import('../src/core/progress.js');
const { multiplier } = await import('../src/core/extras.js');
const { THEMES, TUNES } = await import('../src/core/music.js');
const { STORMS } = await import('../src/storms/index.js');
const catalog = [['hurricane', 'core'], ['tornado', 'intercept'], ['supercell', 'tour'], ['dust', 'skim']];

test('the daily storm is the same for everyone and moves around', () => {
  assert.deepEqual(daily(catalog, '2026-12-30'), daily(catalog, '2026-12-30'));
  const seen = new Set(); for (let d = 1; d < 29; d++) { const t = daily(catalog, `2027-01-${String(d).padStart(2, '0')}`); assert.ok(catalog.some(([s, j]) => s === t.storm && j === t.job) && t.twist); seen.add(t.storm + t.twist.id); } assert.ok(seen.size > 8, `only ${seen.size} different days`);
});
test('dare links only accept a real mission and a number', () => {
  assert.deepEqual(parseDare('tornado.intercept.14300', catalog), { storm: 'tornado', job: 'intercept', score: 14300 });
  for (const bad of [null, '', 'tornado.intercept', 'nope.core.5', 'hurricane.core.<b>', 'hurricane.core.99999999', '<img>.core.5', 'hurricane.core.5.x']) assert.equal(parseDare(bad, catalog), null, String(bad));
});
test('streaks grow day to day and reset after a gap', () => {
  assert.equal(progress.fileDay('2027-02-28', 100).streak, 1); assert.equal(progress.fileDay('2027-03-01', 90).streak, 2); assert.equal(progress.fileDay('2027-03-01', 300).score, 300); assert.equal(progress.fileDay('2027-03-01', 50).streak, 2); assert.equal(progress.fileDay('2027-03-04', 10).streak, 1);
});
test('a worse flight never lowers a best score or grade', () => {
  progress.file('dust', 'skim', { pts: 91, grade: 'S', score: 9000 }); const r = progress.file('dust', 'skim', { pts: 65, grade: 'B', score: 12000 }); assert.ok(r.top); assert.deepEqual(progress.best('dust', 'skim'), { pts: 91, grade: 'S', score: 12000 }); assert.equal(progress.stars(catalog), 3);
});
test('scores saved by the first version still count', () => { box.set('eots:hurricane:core', JSON.stringify({ pts: 80, grade: 'A' })); assert.equal(progress.stars(catalog), 5); assert.ok(progress.file('hurricane', 'core', { pts: 50, grade: 'D', score: 100 }).top); assert.equal(progress.best('hurricane', 'core').grade, 'A'); });
test('chains build to five times and no further', () => { assert.equal(multiplier(0), 1); assert.equal(multiplier(8), 2); assert.equal(multiplier(500), 5); });
test('every storm has music, and every bar of every tune is full', () => { for (const s of STORMS) assert.ok(THEMES[s.id], s.id); for (const [k, t] of Object.entries(TUNES)) t.lead.forEach((b, i) => assert.equal(b.reduce((n, [, l]) => n + l, 0), 16, `${k} bar ${i + 1}`)); });
test('paint jobs can all be earned', () => { const most = STORMS.length * 4 * 3; for (const p of PAINTS) assert.ok(p.secret || p.need < most, p.id); assert.match(dayKey(new Date(2027, 0, 5)), /^2027-01-05$/); });
