// Lights on: the grid is down from the harbor to Harlem. Drop a relay on each dead substation and watch its neighborhood come back.
const SITES = [['Battery', 350, 5650], ['Lower East Side', 2650, 4300], ['Chelsea', 1250, 1850], ['Murray Hill', 3150, 1750], ['Upper West Side', 2900, -2350], ['Yorkville', 4650, -1750], ['Harlem', 4500, -4900], ['Hoboken', -1500, 2500]], LIMIT = 200, NEED = 5;
export default {
  id: 'lights', name: 'Lights on', night: true, line: 'The city is black. Drop a relay on each substation and bring it back, block by block.',
  fits: (s) => !!s.clearCity || s.id === 'derecho',
  start(m) { m.left = LIMIT; m.lit = 0; const s = m.flight.safety; m.sites = SITES.map(([name, x, z], i) => ({ name, x, z, y: Math.max(150, s.near(x, z) + 85), done: false, r: 0, i, best: 1e9 })); m.env.uOut.value = 1; for (const v of m.env.uLit.value) v.set(0, 0, 0); return { x: -500, y: 230, z: 8000, heading: .25 }; },
  end(m) { m.env.uOut.value = 0; for (const v of m.env.uLit.value) v.set(0, 0, 0); m.sites = null; },
  step(m, dt) {
    const f = m.flight; m.left -= dt; m.say('l1', 'Con Ed is blind. Eight substations are down. Put a relay on each one.', 5); if (m.left < 45) m.say('l3', 'Forty five seconds. Bring back what you can.', 4);
    for (const q of m.sites) {
      if (q.done) { if (q.r < 1750) { q.r = Math.min(1750, q.r + dt * (260 + q.r * .7)); m.env.uLit.value[q.slot].z = q.r; } continue; }
      const d = Math.hypot(q.x - f.x, q.z - f.z), hi = f.y - q.y; m.fx.light(q.x, q.y - 40, q.z, 60, [.25, .6, 1], 1.1 + .9 * Math.sin(m.t * 5 + q.i)); const inside = d < 260 && hi < 190;
      if (inside && (d < 70 || d > q.best + .5)) { q.done = true; q.slot = m.lit++; m.env.uLit.value[q.slot].set(q.x, q.z, 1); m.fx.drop('pod', f.x, f.y - 5, f.z, Math.sin(f.heading) * f.speed * .5 + (q.x - f.x) * .3, -Math.cos(f.heading) * f.speed * .5 + (q.z - f.z) * .3); m.audio.release(); m.audio.surge?.(); const F = m.fx.uArc.value; F.set(q.x, q.y - 40, q.z, 0); m.arcLife = 0; m.x.add(`${q.name} is back`, 500, { chain: 3 }); m.say('g' + q.i, [`${q.name} has power!`, `Look at that. ${q.name} just lit up.`, `${q.name} is back. People are cheering on the roofs.`][m.lit % 3], 3.5); } else if (d < 260 && hi >= 190) m.say('h' + q.i, 'Too high. Come around lower.', 3);
      q.best = inside ? Math.min(q.best, d) : 1e9;
    }
    if (m.lit === 8 || m.left <= 0) { if (m.lit === 8 && !m.endT) m.endT = m.t; if (m.left <= 0 || m.t > m.endT + 2.5) m.finish(m.lit >= NEED); }
  },
  target(m) { const f = m.flight, sx = Math.sin(f.heading), sz = -Math.cos(f.heading); let b = null, bs = 1e9; for (const q of m.sites ?? []) { if (q.done) continue; const dx = q.x - f.x, dz = q.z - f.z, d = Math.hypot(dx, dz), s = d * (1.35 - .35 * (dx * sx + dz * sz) / (d + 1)); if (s < bs) { bs = s; b = q; } } return b && { x: b.x, y: b.y, z: b.z, label: b.name, dist: Math.hypot(b.x - f.x, b.z - f.z) }; },
  bot(m) { const q = this.target(m); return q && { ...q, alt: q.y + 40, boost: q.dist > 900 }; },
  meter: (m) => ({ text: `${m.lit} of 8 lit`, v: Math.max(0, m.left / LIMIT), hot: m.left > 40, clock: Math.max(0, Math.ceil(m.left)) }),
  score: (m) => m.lit / 8 * .88 + (m.lit === 8 ? .12 * Math.min(1, m.left / 50) : 0), stats: (m) => [['Neighborhoods lit', `${m.lit} of 8`]],
  debrief: (m, won) => won ? (m.lit === 8 ? 'Every light in the city is on, and you did that.' : `${m.lit} neighborhoods have their lights back.`) : 'Most of the city is still dark. Line them up in one loop, south to north.',
};
