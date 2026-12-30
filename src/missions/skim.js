// Fly along the face of the wall, close enough to scan it, without letting a billow swallow you.
const NEED = 62, END = -6200, NEAR = 30, FAR = 430;
export default {
  id: 'skim', name: 'Skim the wall', line: 'Fly the face of it, close enough to scan, without being swallowed.',
  fits: (s) => !!s.wallMode,
  start(m) { Object.assign(m, { scan: 0, lock: 0, off: 0, gap: 900 }); return { x: -1700, y: 330, z: 5900, heading: -.12 }; },
  step(m, dt) {
    const f = m.flight, s = m.storm, [nx, nz] = s.normal, d = m.gap = f.x * nx + f.z * nz - s.front, on = d > NEAR && d < FAR && f.y < 700; m.lock += ((on ? 1 : 0) - m.lock) * (1 - Math.exp(-dt * 3));
    if (on) { m.scan = Math.min(1, m.scan + dt / NEED * (d < 200 ? 1.35 : 1)); m.off = 0; } else m.off += dt;
    m.say('k1', 'Turn in and run along the face. Closer is better. Do not let it take you.'); if (m.scan > .25) m.say('k2', 'Beautiful. We can see it folding over on itself.'); if (m.scan > .6) m.say('k3', 'It just took the Jersey waterfront. Keep going.');
    if (on && d < 130) { m.tight = (m.tight ?? 0) + dt; if (m.tight > 4) { m.tight = -5; m.style('Hand in the dust', 9); } }
    if (m.off > 3.5) m.say('w' + ((m.t / 13) | 0), d <= NEAR ? 'You are in it! Turn right, get back to daylight!' : f.y >= 700 ? 'Too high. Come down the face.' : 'Too far out. Turn left, toward the wall.', 3);
    if (m.scan >= 1 || f.z < END) m.finish(m.scan > .4);
  },
  target(m) { if (m.lock > .5) return null; const f = m.flight, [nx, nz] = m.storm.normal, k = (m.gap - 170); return { x: f.x - nx * k + nz * 700, y: f.y, z: f.z - nz * k - nx * 700, label: m.gap < NEAR ? 'Daylight' : 'The wall', dist: Math.max(30, Math.abs(k)) }; },
  bot(m) { const f = m.flight, [nx, nz] = m.storm.normal, k = m.gap - 170; return { x: f.x - nx * k + nz * 520, z: f.z - nz * k - nx * 520, y: 0, alt: 360 }; },
  meter: (m) => ({ text: m.lock > .5 ? 'Scanning the face' : m.gap < NEAR ? 'Swallowed' : 'Get closer', v: m.scan, hot: m.lock > .5 }),
  score: (m) => m.scan, stats: (m) => [['Face scanned', `${Math.round(m.scan * 100)}%`]],
  debrief: (m, won) => won ? (m.scan > .95 ? 'You ran the whole face with a wingtip in the dust.' : 'Good scan. Get inside two hundred yards for the rest.') : 'Turn left into the wall and hold just outside it.',
};
