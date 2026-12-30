// Get ahead of the tornado, low, and leave sensor pods in its path. If it runs over one, the pod goes up the funnel.
const LEAD = 23, LIMIT = 200, NEED = 3, z = {};
export default {
  id: 'intercept', name: 'Intercept', line: 'Get in front of it and drop pods in its path. Three have to go up the funnel.',
  fits: (s) => !!s.track,
  start(m) { Object.assign(m, { pods: [], caught: 0, left: 8, wait: 0 }); },
  zone(m) { return m.storm.track(m.t + (m.offset ?? 0) + LEAD, z); },
  step(m, dt) {
    const f = m.flight, q = this.zone(m), c = m.core, d = Math.hypot(f.x - q.x, f.z - q.z), hi = f.y - m.sea.level; m.wait -= dt;
    m.say('i1', 'It is heading up the river. Get in front of it and stay low. The pods do the rest.');
    const s = 1 - Math.min(1, m.t * 1.2 % 1); if (m.wait < 0 && m.left) for (let i = 0; i < 4; i++) { const a = i * 1.571 + m.t * .4; m.fx.light(q.x + Math.cos(a) * 130, 9 + m.sea.height(q.x, q.z), q.z + Math.sin(a) * 130, 22, [1, .42, .12], .7 + s * 1.6); }
    if (m.wait < 0 && m.left && d < 175 && hi < 230) { m.wait = 7; m.left--; m.pods.push({ x: f.x, z: f.z, best: 1e9, drop: m.fx.drop('pod', f.x, f.y - 5, f.z, Math.sin(f.heading) * 34, -Math.cos(f.heading) * 34) }); m.audio.release(); m.style(hi < 90 ? 'Pod away, on the deck' : 'Pod away', hi < 90 ? 10 : 4); }
    else if (d < 200 && hi >= 230) m.say('hi' + ((m.t / 9) | 0), 'Too high. The pod will blow away. Lower.', 3);
    for (const p of m.pods) {
      if (p.done) continue; p.x = p.drop.x; p.z = p.drop.z; const r = Math.hypot(c.x - p.x, c.z - p.z);
      if (r < 165 && p.drop.wet) { p.done = true; m.caught++; p.drop.lift = { a: Math.atan2(p.z - c.z, p.x - c.x), r }; p.drop.live = true; m.audio.chime(3); m.style('Pod in the funnel', 15); m.talkT = 0; m.say('c' + m.caught, ['One pod is in! Look at those numbers!', 'Second pod is up! Wind at the wall is two hundred and ten!', 'Third one! We have the whole funnel! Get out of there!'][m.caught - 1] ?? 'Another one in!'); }
      else if (r > p.best + 260) { p.done = true; m.say('miss' + m.pods.indexOf(p), 'That one missed. It wobbled off the line. Go again.', 4); }
      p.best = Math.min(p.best, r);
    }
    if (m.t > 140) m.say('i2', 'It makes landfall in Midtown in about a minute. We need that data now.');
    if (m.caught >= NEED || m.t > LIMIT) m.finish(m.caught >= 2); // one can go in by luck
  },
  target(m) { const q = this.zone(m); if (m.wait > 0 || !m.left) return { x: m.core.x, y: 200, z: m.core.z, label: 'Tornado', dist: Math.hypot(m.core.x - m.flight.x, m.core.z - m.flight.z) }; return { x: q.x, y: 20, z: q.z, label: 'Drop zone', dist: Math.hypot(q.x - m.flight.x, q.z - m.flight.z) }; },
  bot(m) { const q = this.zone(m), f = m.flight, d = Math.hypot(q.x - f.x, q.z - f.z); if (m.wait > 0) { const a = m.storm.track(m.t + 60, {}); return { x: a.x, y: 0, z: a.z, alt: 120 }; } return { x: q.x, y: 0, z: q.z, alt: 100, boost: d > 1500 }; },
  meter: (m) => ({ text: `${m.caught} of ${NEED} pods in`, v: Math.max(0, 1 - m.t / LIMIT), hot: m.t < LIMIT - 50, clock: Math.max(0, Math.ceil(LIMIT - m.t)) }),
  score: (m) => Math.min(1, m.caught / NEED * .85 + (m.caught >= NEED ? .15 * Math.min(1, (LIMIT - m.t) / 70) : 0)),
  stats: (m) => [['Pods in the funnel', `${m.caught} of ${NEED}`]],
  debrief: (m, won) => won ? (m.caught >= NEED ? 'Nobody has ever seen inside one like that. The warning went out nine minutes early.' : 'Some data is better than none. Get further ahead next time and drop in the middle of the zone.') : m.caught ? 'One pod is not enough to go on. Get in front of it again, low, and drop in the middle of the zone.' : 'Nothing went up the funnel. Get in front of it, low, and fly through the drop zone.',
};
