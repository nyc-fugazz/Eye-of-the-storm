import { buildHeli } from '../render/heli.js';
// A rescue helicopter is lost in the whiteout. Find it, then let it follow your lights down the river to a pad on Governors Island.
const PAD = { x: -640, z: 7120 }, LIMIT = 260, KEEP = 520;
export default {
  id: 'escort', name: 'Lead them out', line: 'A rescue helicopter is lost in the whiteout. Find it and lead it home.',
  fits: (s) => s.precip === 'snow' || s.precip === 'dust',
  start(m) {
    m.heli ??= buildHeli(m.fx); const lane = m.lane = m.sea.channel(9000, -7000, -800); Object.assign(m, { left: LIMIT, got: false, lost: 0, close: 0, tot: 0, safe: 1, h: { x: lane(-3300) + 60, y: 175, z: -3300, vx: 0, vy: 0, vz: 0, a: 0, bank: 0, pitch: 0 } });
    return { x: lane(1500), y: 210, z: 1500, heading: .3 };
  },
  step(m, dt) {
    const f = m.flight, h = m.h, d = Math.hypot(f.x - h.x, f.z - h.z, f.y - h.y), t = m.t; m.left -= dt;
    m.say('e1', 'Angel Two is a medevac with a patient on board. She has lost all her instruments. Find her strobe.');
    if (!m.got && d < 420) { m.got = true; m.style('Contact', 10); m.talkT = 0; m.say('e2', 'Angel Two: I see your lights! I am on your wing. Take us home, slowly.', 6); }
    // Formation slot: ahead and to the right, where the pilot can see her
    let gx = m.lane(-3300) + 60 + Math.sin(t * .2) * 60, gz = -3300 + Math.cos(t * .17) * 60, gy = 175, top = 22;
    if (m.got) {
      const ok = d < KEEP; m.tot += dt; if (ok) { m.lost = 0; m.close += dt; const s = Math.sin(f.heading), c = -Math.cos(f.heading), pad = Math.hypot(PAD.x - h.x, PAD.z - h.z); if (pad < 700) { gx = PAD.x; gz = PAD.z; gy = Math.max(26, pad * .16); top = 74; if (pad < 90) { m.finish(true); } } else { gx = f.x + s * 135 - c * 58; gz = f.z + c * 135 + s * 58; gy = Math.max(70, f.y + 6); top = 91; } }
      else { m.lost += dt; gx = h.x; gz = h.z; gy = h.y; top = 12; m.say('far' + ((t / 12) | 0), 'Angel Two: I lost you! Holding here. Come back!', 4); }
      if (ok && t > 95) m.say('e3', 'Angel Two: patient is stable. I can almost see the river now.'); if (ok && h.z > 4200) m.say('e4', 'Kermit base to Angel Two: pad lights are on at Governors Island.');
    }
    const ex = gx - h.x, ez = gz - h.z, ed = Math.hypot(ex, ez) + .01, sp = Math.min(top, ed * .55), k = 1 - Math.exp(-dt * 1.7), ax = h.vx, az = h.vz; h.vx += (ex / ed * sp - h.vx) * k; h.vz += (ez / ed * sp - h.vz) * k; h.vy += (Math.max(-9, Math.min(9, (gy - h.y) * .5)) - h.vy) * k;
    // She keeps well clear of rooftops by the same map the city guard uses
    const roof = f.safety.close(h.x, h.z); h.x += h.vx * dt; h.z += h.vz * dt; h.y = Math.max(h.y + h.vy * dt, h.z > 6600 && !roof ? 20 : roof + 35);
    const v = Math.hypot(h.vx, h.vz), want = v > 8 ? Math.atan2(h.vx, -h.vz) : h.a, da = Math.atan2(Math.sin(want - h.a), Math.cos(want - h.a)); h.a += da * Math.min(1, dt * 2.2); h.bank += (Math.max(-.5, Math.min(.5, da * .9)) - h.bank) * k; h.pitch += (-Math.min(.22, v * .0024) - h.pitch) * k;
    m.heli.place(h, t, dt, m.env, d); m.fx.light(h.x, h.y + 3, h.z, 40, [1, .12, .06], (t * 1.4) % 1 < .12 ? 5 : .25); m.fx.light(h.x, h.y - 1.5, h.z, 26, [1, .97, .9], 1.1);
    if (m.got) for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; m.fx.light(PAD.x + Math.cos(a) * 26, 12, PAD.z + Math.sin(a) * 26, 26, [.25, 1, .45], 1.4 + ((t * 2 + i / 6) % 1 < .3 ? 2.4 : 0)); }
    if (m.left < 50) m.say('e5', 'Angel Two is low on fuel. She needs that pad now.'); if (m.left <= 0) m.finish(false);
  },
  end(m) { m.heli?.hide(); },
  target(m) { const f = m.flight, h = m.h, d = Math.hypot(f.x - h.x, f.z - h.z); if (!m.got || d > KEEP * .8) return { x: h.x, y: h.y, z: h.z, label: 'Angel Two', dist: d }; return { x: PAD.x, y: 30, z: PAD.z, label: 'Landing pad', dist: Math.hypot(PAD.x - f.x, PAD.z - f.z) }; },
  bot(m) { const f = m.flight, h = m.h, d = Math.hypot(f.x - h.x, f.z - h.z); if (!m.got) return { x: h.x, y: 0, z: h.z, alt: 190, boost: m.ice > .6 }; if (d > 330) return { x: h.x, y: 0, z: h.z, alt: 190 }; const z = f.z < 6400 ? f.z + 700 : PAD.z; return { x: f.z < 6400 ? m.lane(z) : PAD.x, y: 0, z, alt: 170, boost: m.ice > .7 }; },
  meter: (m) => ({ text: m.got ? (m.lost > 0 ? 'She lost you' : 'On your wing') : 'Find Angel Two', v: Math.max(0, m.left / LIMIT), hot: m.got && m.lost === 0, clock: Math.max(0, Math.ceil(m.left)) }),
  score: (m) => m.won ? .6 + .25 * Math.min(1, m.close / Math.max(m.tot, 1)) + .15 * Math.min(1, m.left / 70) : m.got ? .2 : 0,
  stats: (m) => [['Kept in formation', `${m.tot ? Math.round(m.close / m.tot * 100) : 0}%`]],
  debrief: (m, won) => won ? 'Angel Two is on the pad. The patient is on the way to surgery.' : m.got ? 'She ran out of fuel holding for you. Boost only when the ice makes you.' : 'You never found her. Follow the marker north and look for the strobe.',
};
