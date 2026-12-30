import { VESSELS, vesselAt } from '../render/props.js';
// Ships adrift in the dark are firing red flares. Pass low and close and a raft goes out the door.
const PICK = [11, 0, 3, 4, 6, 7], NAMES = ['Ferry Molly B', 'Ferry Kill Van', 'Barge crew', 'Tug Marjorie', 'Ferry North River', 'Tug Little Red'], LIMIT = 210, R = Math.random, RED = [1, .1, .05];
export default {
  id: 'mayday', name: 'Mayday', line: 'Six crews adrift, firing flares. Drop each one a raft, low and close.',
  fits: (s) => !s.wallMode, // nobody can see the crews once the dust lands
  start(m) { m.left = LIMIT; m.saved = 0; m.crews = PICK.map((v, i) => ({ v, name: NAMES[i], done: false, best: 1e9, flareT: 1 + i * 1.3, flare: null, p: { x: 0, z: 0 } })); return { x: -100, y: 170, z: 9700, heading: 0.06 }; },
  step(m, dt) {
    const f = m.flight, { fx, sea } = m; m.left -= dt;
    m.say('m1', 'Coast Guard cannot launch in this. You are all they have. Look for the red flares.');
    for (const c of m.crews) {
      vesselAt(c.v, m.env.uTime.value, sea.amp, c.p); const { x, z } = c.p, y = sea.height(x, z), d = Math.hypot(f.x - x, f.z - z), hi = f.y - y;
      // Hand flare on deck, plus a parachute flare that climbs, hangs and drifts
      if (!c.done) fx.light(x, y + 13, z, 34, RED, 1.1 + R() * .7);
      if ((c.flareT -= dt) < 0 && !c.done && d < 7000) { c.flareT = 9.5 + R() * 4; c.flare = { x, y: y + 12, z, t: 0 }; }
      const q = c.flare; if (q) { q.t += dt; const up = q.t < 2.3; q.y += (up ? 78 * (1 - q.t / 2.9) : -5.5) * dt; q.x += m.W.wx * .16 * dt; q.z += m.W.wz * .16 * dt; const k = up ? 1 : Math.max(0, 1 - (q.t - 7.5) / 1.6); if (q.t > 9.2) c.flare = null; else { fx.light(q.x, q.y, q.z, up ? 40 : 95, RED, (up ? 1.6 : 3.4) * Math.min(1, k) * (.85 + R() * .3)); if (R() < dt * 11 && d < 3500) fx.puff(q, { x: 0, y: 1, z: 0 }, 4, 3.4, [1.5, .3, .22]); } }
      if (c.done) continue;
      const inside = d < 240 && hi < 175; if (inside && (d < 60 || d > c.best + .5)) {
        c.done = true; m.saved++; fx.drop('raft', f.x, f.y - 5, f.z, Math.sin(f.heading) * f.speed * .55 + (x - f.x) * .35, -Math.cos(f.heading) * f.speed * .55 + (z - f.z) * .35); m.audio.release(); m.style(hi < 70 ? 'Right on the deck' : 'Raft away', hi < 70 ? 14 : 5);
        m.say('r' + c.v, [`${c.name}: raft is in the water. We see it. God bless you.`, `${c.name}: we have it! We are getting them in now.`, `${c.name}: got the line. All hands accounted for.`][m.saved % 3], 4.5);
      } else if (d < 260 && hi >= 175) m.say('hi' + c.v, 'Too high for a drop. Come back round, lower.', 3);
      c.best = inside ? Math.min(c.best, d) : 1e9;
    }
    if (m.left < 60) m.say('m2', 'One minute. After that there is nobody left to drop to.'); if (m.saved === 5) m.say('m3', 'Five down. One more crew out there.');
    if (m.saved === 6 || m.left <= 0) m.finish(m.saved >= 3);
  },
  target(m) { const f = m.flight; let b = null, bd = 1e9; const fx = Math.sin(f.heading), fz = -Math.cos(f.heading); for (const c of m.crews) { if (c.done) continue; const dx = c.p.x - f.x, dz = c.p.z - f.z, d = Math.hypot(dx, dz), s = d * (1.35 - .35 * (dx * fx + dz * fz) / (d + 1)); if (s < bd) { bd = s; b = c; } } return b && { x: b.p.x, y: 14, z: b.p.z, label: b.name, dist: Math.hypot(b.p.x - f.x, b.p.z - f.z) }; },
  bot(m) { const q = this.target(m); return q && { ...q, alt: 75, boost: q.dist > 1400 }; },
  meter: (m) => ({ text: `${m.saved} of 6 crews`, v: Math.max(0, m.left / LIMIT), hot: m.left > 45, clock: Math.max(0, Math.ceil(m.left)) }),
  score: (m) => m.saved / 6 * .88 + (m.saved === 6 ? .12 * Math.min(1, m.left / 60) : 0),
  stats: (m) => [['Crews reached', `${m.saved} of 6`]],
  debrief: (m, won) => won ? (m.saved === 6 ? 'Every crew has a raft. Nobody was left out there.' : `${m.saved} crews have a raft tonight because of you.`) : 'Most of them are still out there. Head for the nearest flare first.',
};
