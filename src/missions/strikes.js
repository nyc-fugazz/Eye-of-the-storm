import * as THREE from 'three';
// Charge builds in a column before each strike. Be close when it goes, but not underneath it.
const NEED = 12, LIMIT = 150, R = Math.random, BLUE = [.34, .55, 1];
export default {
  id: 'strikes', name: 'Strike hunter', line: 'Race to where lightning is about to hit. Be close when it does, but not under it.',
  fits: (s) => !!s.hunt,
  start(m) { Object.assign(m, { got: 0, seen: 0, left: LIMIT, q: null, gapT: 3 }); m.lane = m.sea.channel(9000, -7000, -800); return { x: -800, y: 230, z: 7800, heading: 0 }; },
  step(m, dt) {
    const f = m.flight; m.left -= dt; m.say('h1', 'Our sensors see charge building before each strike. Blue glow. Get next to it and stay there.');
    if (!m.q && (m.gapT -= dt) < 0) {
      // Pick somewhere reachable: ahead but far enough to one side that flying straight never gets a reading, pulled toward open water
      const a = f.heading + (R() < .5 ? -1 : 1) * (.5 + R() * .5), r = 950 + R() * 450; let x = f.x + Math.sin(a) * r, z = f.z - Math.cos(a) * r; const lx = m.lane(z); if (m.sea.shore(x, z) < 60) x += (lx - x) * .75; if (z < -5200 || z > 9300) z = f.z + (z < 0 ? 1 : -1) * 900;
      const c = Math.cos(f.heading), s = Math.sin(f.heading), off = (x - f.x) * c + (z - f.z) * s, side = Math.sign(off) || 1; if (Math.abs(off) < 480) { x += c * (480 - Math.abs(off)) * side; z += s * (480 - Math.abs(off)) * side; }
      m.q = { x, z, t: 0, life: 9.5 + r / 420, y: 640 };
    }
    const q = m.q; if (q) {
      q.t += dt; const k = q.t / q.life, d = Math.hypot(f.x - q.x, f.z - q.z), n = 26, fl = .6 + R() * .8;
      for (let i = 0; i < n; i++) { const u = i / (n - 1), rise = Math.min(1, k * 1.6), y = 14 + u * q.y; if (u <= rise) m.fx.light(q.x + Math.sin(u * 9 + m.t * 3) * 9 * k, y, q.z + Math.cos(u * 7 + m.t * 2.3) * 9 * k, 24 + 26 * k, BLUE, (.22 + 1.1 * k * k) * fl * (.35 + 1.1 * R())); }
      if (k > .8) m.fx.light(q.x, 16, q.z, 90, [.7, .8, 1], (k - .8) * 14 * R());
      if (q.t >= q.life) {
        const top = new THREE.Vector3(q.x + (R() - .5) * 200, m.storm.cloudBase + 200, q.z + (R() - .5) * 200); m.bolts.hit(top, new THREE.Vector3(q.x, 2, q.z)); m.seen++; m.closeT = m.t + 6; for (let i = 0; i < 6; i++) m.fx.puff({ x: q.x, y: 4, z: q.z }, { x: (R() - .5) * 40, y: 30 + R() * 30, z: (R() - .5) * 40 }, 14 + R() * 12, 1.8, [.8, .85, .95]);
        if (d < 400) { const tight = d < 210; m.got = Math.min(NEED, m.got + (tight ? 2 : 1)); m.jolt = 1.3; m.zap = tight ? .8 : .35; m.style(tight ? 'Right on top of it' : 'Reading', tight ? 10 : 4); if (d < 95) { m.hurt(11); m.say('zap' + m.seen, 'Too close! That one went through you.', 3); } }
        else m.say('sl' + m.seen, 'Too far for a reading. Boost to the next one.', 2.5);
        m.q = null; m.gapT = 1.1;
      }
    }
    if (m.got >= 6) m.say('h2', 'Half way. The line is almost on you. Keep hunting.'); if (m.got >= NEED || m.left <= 0) m.finish(m.got >= 7);
  },
  target(m) { const q = m.q, f = m.flight; return q && { x: q.x, y: 120, z: q.z, label: `Strike in ${Math.max(0, Math.ceil(q.life - q.t))}`, dist: Math.hypot(q.x - f.x, q.z - f.z) }; },
  bot(m) { const q = m.q, f = m.flight; if (!q) return { x: m.lane(f.z - 800), z: f.z - 800, y: 0, alt: 200 }; const d = Math.hypot(q.x - f.x, q.z - f.z); return { x: q.x + 130, z: q.z, y: 0, alt: 190, boost: d > (q.life - q.t) * 95 + 150 }; },
  meter: (m) => ({ text: `${m.got} of ${NEED} readings`, v: Math.max(0, m.left / LIMIT), hot: m.left > 30, clock: Math.max(0, Math.ceil(m.left)) }),
  score: (m) => m.got / NEED * .85 + (m.got >= NEED ? .15 * Math.min(1, m.left / 50) : 0), stats: (m) => [['Readings', `${m.got} of ${NEED}`]],
  debrief: (m, won) => won ? (m.got >= NEED ? 'Twelve readings, all taken from the inside of the flash.' : 'Good data. Boost early and circle tight to catch the rest.') : 'Watch for the blue glow, boost straight at it, and circle until it goes.',
};
