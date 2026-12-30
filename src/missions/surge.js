// Surf the storm surge: hold station just above and behind the crest while it rolls from the harbor to the George Washington Bridge.
const END = -5400, NEED = 78, R = Math.random;
export default {
  id: 'surge', name: 'Ride the surge', line: 'A wall of water is going up the Hudson. Ride its crest and scan it.',
  fits: (s) => !!s.bore,
  start(m) { Object.assign(m, { scan: 0, lock: 0, crestV: 98, lostLock: 0, foamT: 0, hitT2: 0, ownBore: true }); m.env.uBore.value.set(8750, 30, 85, 1.6); m.lane = m.sea.channel(9000, -6000, -800); return { x: -760, y: 92, z: 8960, heading: 0 }; },
  step(m, dt) {
    const f = m.flight, b = m.env.uBore.value, t = m.t;
    // The crest runs in pulses: it surges ahead, then eases, so boost is needed but not all the time.
    const pulse = Math.max(0, Math.sin(t * .29 - .9)), lead = f.z - b.x; m.crestV += (92 + pulse * 46 + Math.max(-14, Math.min(10, (150 - lead) * .06)) - m.crestV) * (1 - Math.exp(-dt * .9));
    b.x -= m.crestV * dt; b.y = 30 * Math.min(1, Math.max(0, (b.x - END) / 900));
    const top = m.sea.level + b.y, low = f.y < top + 92, close = lead > -120 && lead < 480, wet = m.sea.shore(f.x, b.x) > 6 || m.sea.shore(f.x, f.z) > 6, on = low && close && wet;
    m.lock += ((on ? 1 : 0) - m.lock) * (1 - Math.exp(-dt * 3)); if (on) { m.scan = Math.min(1, m.scan + dt / NEED); m.lostLock = 0; } else m.lostLock += dt;
    m.surf = Math.max(0, 1 - Math.abs(lead - 40) / 700) * Math.max(0, 1 - (f.y - top) / 300);
    if (m.scan > .02) m.say('s1', 'Lock. That is the crest right under you. Stay with it.'); if (m.scan > .3) m.say('s2', 'Good picture. It is going to hit the Battery. Do not look away.');
    if (pulse > .75) m.say('s3', 'It is accelerating. Boost, or you lose it.'); if (m.scan > .65) m.say('s4', 'We can see where it breaks now. Midtown has a warning because of you.');
    if (m.lostLock > 3) m.say('lost' + ((t / 14) | 0), lead > 480 ? 'You are falling behind. Boost.' : lead < -120 ? 'You are out ahead of it. Weave and let it catch you.' : !low ? 'Too high. Get down on the crest.' : 'You are over land. Get back on the river.', 3);
    // Spray blown off the lip, and towers of water where it meets the seawalls
    if ((m.foamT -= dt) < 0) { m.foamT = .035; const x = f.x + (R() - .5) * 760, z = b.x - 6 - R() * 26; if (m.sea.shore(x, z) > 12) m.fx.puff({ x, y: top * (.72 + R() * .3), z }, { x: 0, y: 9 + R() * 8, z: -26 }, 10 + R() * 17, 1.9 + R(), [.7, .74, .76]); }
    if ((m.hitT2 -= dt) < 0) { m.hitT2 = .05; const x = f.x + (R() - .5) * 2400, z = b.x - R() * 60, s = m.sea.shore(x, z); if (s > 3 && s < 34) { for (let i = 0; i < 3; i++) m.fx.puff({ x: x + (R() - .5) * 24, y: 6 + i * 9, z: z - 8 }, { x: (R() - .5) * 16, y: 52 + R() * 44, z: -18 }, 24 + R() * 22, 3 + R() * 1.3, [.68, .72, .74]); m.audio.crash(Math.hypot(x - f.x, z - f.z)); } }
    if (m.scan >= 1 || b.x < END + 250) m.finish(m.scan > .4);
  },
  target(m) { const f = m.flight, b = m.env.uBore.value, x = m.lane(b.x - 600); return m.lock > .5 && Math.abs(f.x - m.lane(f.z)) < 260 ? null : { x, y: 60, z: b.x - 600, label: 'Crest', dist: Math.hypot(f.x - x, f.z - b.x) }; },
  bot: (m) => { const f = m.flight, b = m.env.uBore.value, lead = f.z - b.x; return { x: m.lane(f.z - 700), z: f.z - 700, y: 0, alt: 95, boost: lead > 230 }; },
  meter: (m) => ({ text: m.lock > .5 ? 'Scanning the crest' : 'Signal lost', v: m.scan, hot: m.lock > .5 }),
  score: (m) => Math.min(1, m.scan * 1.02),
  stats: (m) => [['Crest mapped', `${Math.round(m.scan * 100)}%`]],
  debrief: (m, won) => won ? (m.scan > .95 ? 'You surfed a hundred-foot surge past Manhattan and never lost it.' : 'Enough of the crest to warn the city. Stay lower and closer for the rest.') : 'The surge got away. Boost when it accelerates and stay low.',
};
