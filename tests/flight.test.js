import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseCity } from '../src/core/pak.js';
import { Flight, SafetyMap } from '../src/core/flight.js';
import plane from '../src/planes/orion.js';
import nyc from '../src/cities/nyc.js';

const raw = gunzipSync(readFileSync(new URL('../public/data/nyc.pak', import.meta.url)));
const city = parseCity(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
const safety = new SafetyMap(city.meta, city.safe);
let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Returns the smallest gap between the plane and the tallest thing in its map cell.
function fly(pilot, seconds, dt = 1 / 30, wind) {
  const f = new Flight(plane, nyc.area, safety); let gap = 1e9, where = null, jump = 0;
  for (let t = 0; t < seconds; t += dt) {
    const y = f.y; f.step(dt, pilot(t, f), wind?.(f, t)); jump = Math.max(jump, Math.abs(f.y - y) / dt);
    const top = safety.top(f.x, f.z), g = f.y - top;
    if (top > 20 && g < gap) { gap = g; where = [f.x, f.y, f.z, top, t].map(Math.round); }
    assert.ok(Number.isFinite(f.x + f.y + f.z), 'position is finite');
  }
  return { gap, where, jump, f };
}

test('random flying never touches a building', () => {
  for (let k = 0; k < 12; k++) {
    let i = { x: 0, y: 0, boost: false }, next = 0;
    const r = fly((t) => { if (t > next) { next = t + .3 + rnd() * 5; i = { x: rnd() * 2 - 1, y: rnd() * 2 - 1.3, boost: rnd() < .5 }; } return i; }, 900);
    assert.ok(r.gap > 0, `run ${k}: gap ${r.gap.toFixed(1)} at ${r.where}`);
  }
});

test('deliberately aiming at the tallest towers never touches a building', () => {
  const targets = [[2260, 1290], [-58, 5223], [1000, 680], [2660, -540], [2900, 780], [3400, 960]];
  for (const [tx, tz] of targets) for (const boost of [false, true]) {
    const r = fly((t, f) => {
      const want = Math.atan2(tx - f.x, -(tz - f.z)), d = Math.atan2(Math.sin(want - f.heading), Math.cos(want - f.heading));
      return { x: Math.max(-1, Math.min(1, d * 3)), y: -1, boost };
    }, 400);
    assert.ok(r.gap > 0, `target ${tx},${tz} boost ${boost}: gap ${r.gap.toFixed(1)} at ${r.where}`);
    assert.ok(r.jump < 135, `target ${tx},${tz} boost ${boost}: guard moved the plane ${r.jump.toFixed(0)} m/s`);
  }
});

test('a half stick turns the plane right round in under ten seconds, and boosting costs little', () => {
  for (const [boost, most] of [[false, 9], [true, 11]]) { const f = new Flight(plane, { ...nyc.area, limits: [-1e6, 1e6, -1e6, 1e6] }, { near: () => 0, close: () => 0 }); f.y = 300; let t = 0; while (f.heading < Math.PI && t < 60) { f.step(1 / 60, { x: .5, y: 0, boost }); t += 1 / 60; } assert.ok(t < most, `boost ${boost}: ${t.toFixed(1)} s`); }
});

test('letting go levels the plane out within 1.5 s', () => {
  const f = new Flight(plane, nyc.area, safety);
  for (let i = 0; i < 90; i++) f.step(1 / 60, { x: 1, y: .6, boost: false });
  assert.ok(f.bank > .8);
  for (let i = 0; i < 90; i++) f.step(1 / 60, { x: 0, y: 0, boost: false });
  assert.ok(Math.abs(f.bank) < .08 && Math.abs(f.pitch) < .05, `bank ${f.bank} pitch ${f.pitch}`);
});

for (const id of ['hurricane', 'supercell', 'tornado', 'blizzard', 'dust', 'derecho']) test(`${id} wind cannot blow the plane into a building`, async (c) => {
  const { STORMS } = await import('../src/storms/index.js'); const storm = STORMS.find((s) => s.id === id); if (!storm) return c.skip('not built yet');
  const o = {}, air = {}, push = storm.push ?? .3, wet = { sea: { shore: () => 255 } }; storm.reset?.();
  const wind = (f, t) => { storm.tick?.(1 / 30, t % 420, wet); storm.sample(f.x, f.y, f.z, t % 420, o); air.wx = o.wx * push; air.wz = o.wz * push; air.wy = Math.sin(t * 1.7) * 9 * o.turb - 3 + (o.up ?? 0); return air; };
  for (let k = 0; k < 8; k++) {
    let i = { x: 0, y: 0, boost: false }, next = 0; const chase = k % 2 === 1; // half the runs fly straight at the core
    const r = fly((t, f) => { if (chase) { const w = Math.atan2(storm.core.x - f.x, -(storm.core.z - f.z)), d = Math.atan2(Math.sin(w - f.heading), Math.cos(w - f.heading)); return { x: Math.max(-1, Math.min(1, d * 3)), y: -1, boost: k % 4 === 1 }; } if (t > next) { next = t + .3 + rnd() * 5; i = { x: rnd() * 2 - 1, y: rnd() * 2 - 1.5, boost: rnd() < .5 }; } return i; }, 900, 1 / 30, wind);
    assert.ok(r.gap > 0, `run ${k}: gap ${r.gap.toFixed(1)} at ${r.where}`); assert.ok(r.jump < 190, `run ${k}: moved ${r.jump.toFixed(0)} m/s`);
  }
});
