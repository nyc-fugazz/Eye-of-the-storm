import test from 'node:test';
import assert from 'node:assert/strict';
import { Governor } from '../src/core/quality.js';
globalThis.window = { devicePixelRatio: 3 };
// A pretend phone whose frame time depends on what it is asked to draw.
const run = (base, secs = 120) => {
  const q = { budget: [19, 37], scale: [.75, 1.7], ratio: 1.25, strain: 0, farK: 1, reachK: 1, volK: 1 }; let changes = 0, late = 0, t = 0, ms = 0; const g = new Governor(q, () => { changes++; if (t > secs * .6) late++; });
  while (t < secs) { ms = base * (.25 + .45 * (q.ratio / 1.25) ** 2 * (.5 + .5 * q.volK ** 2) + .3 * q.farK); g.tick(ms); t += ms / 1000; } return { q, ms, changes, late };
};
test('a slow phone is brought to 27 fps or better by shedding detail', () => { const r = run(62); assert.ok(r.ms < 37.5, `${r.ms.toFixed(1)} ms`); assert.ok(r.q.strain > 0); });
test('a fast phone keeps everything and sharpens', () => { const r = run(14); assert.equal(r.q.strain, 0); assert.ok(r.q.ratio > 1.25); });
test('settings settle instead of bouncing', () => { for (const b of [20, 30, 45, 55, 62, 80]) { const r = run(b, 240); assert.ok(r.late <= 6, `base ${b}: ${r.late} late changes`); } });
