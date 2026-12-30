// City Dash: a checkpoint race round the whole city, with the storm turning overhead. Every ring buys time.
const COURSE = [[-1700, 7650, 170], [-250, 7300, 150], [1250, 6250, 190], [2500, 5250, 230], [3900, 3900, 190], [4550, 1900, 190], [4500, -100, 230], [3650, -1500, 330], [4350, -3500, 210], [4250, -5100, 230], [3000, -5300, 170], [2250, -3700, 130], [1150, -1750, 120], [250, -100, 110], [-150, 1900, 105], [-350, 3700, 110]];
export default {
  id: 'tour', name: 'City Dash', line: 'Race the rings from the harbor, up the East River, over the park and home. Every ring buys time.',
  fits: (s) => !!s.clearCity, ring: 66,
  start(m) { const s = m.flight.safety, y = (x, z) => { let t = 0; for (const a of [-120, 0, 120]) for (const b of [-120, 0, 120]) t = Math.max(t, s.near(x + a, z + b)); return t > 25 ? t + 112 : 0; }; m.gates = COURSE.map(([x, z, h], i) => { const p = COURSE[i - 1] ?? [-2900, 8900], n = COURSE[i + 1] ?? [x - 100, z + 900]; return { x, z, y: Math.max(h, y(x, z)), h: Math.atan2(n[0] - p[0], -(n[1] - p[1])) }; }); m.gate = 0; m.left = 24; m.lap = 0; m.fast = 0; return { x: -3000, y: 210, z: 8900, heading: .8 }; },
  end(m) { m.gates = null; },
  step(m, dt) {
    const f = m.flight, g = m.gates[m.gate]; m.left -= dt; m.lap += dt; m.say('t1', 'Sixteen rings, one lap of the city. Boost the straights.', 4); if (!g) return;
    const dx = f.x - g.x, dz = f.z - g.z, on = dx * Math.sin(g.h) - dz * Math.cos(g.h), off = Math.hypot(dx * Math.cos(g.h) + dz * Math.sin(g.h), f.y - g.y);
    if (m.lastOn < 0 && on >= 0 && off < 190) { const clean = off < this.ring, n = m.gates[m.gate + 1], gain = n ? Math.hypot(n.x - g.x, n.z - g.z) / 150 + 1.6 : 0; m.gate++; m.left = Math.min(m.left, 22) + (clean ? gain : gain * .72); if (clean) m.fast++; m.x.add(clean ? 'Clean ring' : 'Wide', clean ? 300 : 80); m.audio.ring?.(clean); m.lastOn = -1e4; if (m.gate === 8) m.say('t2', 'Halfway. Park is below you, and so is the hail.', 4); if (m.gate === m.gates.length) m.finish(true); return; }
    m.lastOn = on > 260 || off > 900 ? -1 : on; if (m.left <= 0) m.finish(false);
  },
  target(m) { const g = m.gates?.[m.gate], f = m.flight; return g && { x: g.x, y: g.y, z: g.z, label: `Ring ${m.gate + 1}`, dist: Math.hypot(g.x - f.x, g.z - f.z) }; },
  bot(m) { const q = this.target(m); return q && { ...q, alt: q.y, boost: q.dist > 700 }; },
  meter: (m) => ({ text: `Ring ${Math.min(m.gate + 1, 16)} of 16`, v: Math.max(0, Math.min(1, m.left / 24)), hot: m.left > 7, clock: Math.max(0, Math.ceil(m.left)) }),
  score: (m) => m.gate / 16 * .7 + m.fast / 16 * .15 + (m.gate === 16 ? .15 * Math.min(1, m.left / 14) : 0),
  stats: (m) => [['Rings', `${m.gate} of 16`], ['Clean', `${m.fast}`], ['Lap', `${Math.floor(m.lap / 60)}:${String(Math.floor(m.lap % 60)).padStart(2, '0')}`]],
  debrief: (m, won) => won ? (m.fast > 13 ? 'That was a clean lap. Nobody flies the city like that.' : 'A full lap of New York with a supercell on your back.') : 'Out of time. Boost the long straights, ease off for the rings.',
};
