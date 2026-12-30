// Everything that happens on top of the mission: combos, balloon trails, things the storm throws at you, surprise events and postcards.
import { progress } from './progress.js';
const R = Math.random, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const MINT = [.35, 1, .72], GOLD = [1, .62, .10], WARM = [1, .42, .12];
export const multiplier = (n) => Math.min(5, 1 + Math.floor(n / 8));

/** Surprises. Each picks its moment, says so out loud, and pays out if you fly through it. `fits` keeps them where they make sense. */
const EVENTS = [
  { id: 'debris', dur: 9, fits: () => true, start(x, m) { x.call('Debris field! Weave through it!'); }, step(x, m, dt) { x.throwT -= dt * 5; }, end(x) { x.add('Through the debris', 300); } },
  { id: 'burst', dur: 5, fits: (m) => m.flight.y > 170 && !m.storm.wallMode, start(x) { x.call('Microburst! Climb, climb, climb!'); }, step(x, m, dt) { const k = Math.sin(Math.PI * Math.min(1, x.evT / 5)); m.air.wy -= 34 * k; m.jolt = Math.max(m.jolt, .8 * k); m.gush = k; }, end(x, m) { m.gush = 0; x.add('Rode out the microburst', 300); } },
  { id: 'barrage', dur: 6.5, fits: (m) => m.storm.lightning && !m.storm.wallMode, start(x) { x.call('Lightning walking toward you. Get through it!'); x.zapT = .3; }, step(x, m, dt) { if ((x.zapT -= dt) < 0) { x.zapT = .22 + R() * .5; const a = m.flight.heading; m.bolts?.strike({ x: m.flight.x, y: m.flight.y, z: m.flight.z }, { x: Math.sin(a + (R() - .5)), y: 0, z: -Math.cos(a + (R() - .5)) }, 'bolt'); } }, end(x) { x.add('Walked through lightning', 350); } },
  { id: 'spouts', dur: 26, fits: (m) => !m.storm.wallMode && m.storm.precip !== 'snow', start(x, m) {
    const f = m.flight; let n = 0; for (let k = 0; k < 60 && n < 3; k++) { const a = f.heading + (R() - .5) * 1.1, d = 900 + R() * 1900, px = f.x + Math.sin(a) * d, pz = f.z - Math.cos(a) * d; if (m.sea.shore(px, pz) < 90 || m.fx2.spouts.some((s) => s.on && Math.hypot(s.x - px, s.z - pz) < 420)) continue; Object.assign(m.fx2.spouts[n], { on: true, x: px, z: pz, t: 0, vx: (R() - .5) * 16, vz: (R() - .5) * 16, done: false }); n++; }
    if (!n) return false; x.call(n > 1 ? 'Waterspouts on the river. Thread them!' : 'Waterspout, dead ahead!'); }, step() {}, end() {} },
  { id: 'pigeon', dur: 34, once: true, fits: (m) => m.t > 25 && !m.storm.wallMode, start(x, m) { const f = m.flight, a = f.heading + .15; const p = x.bird = { x: f.x + Math.sin(a) * 1500, z: f.z - Math.cos(a) * 1500, y: 0, h: f.heading, got: false }; p.y = Math.max(260, f.y + 30, f.safety.near(p.x, p.z) + 130); x.call('Is that... the pigeon from the parade? It got loose! Catch it!'); }, step(x) { if (x.bird?.got) x.evT = 99; }, end(x) { x.bird = null; } },
];

export class Extras {
  constructor(m, landmarks) { this.m = m; this.landmarks = landmarks; this.reset(); }
  reset() { Object.assign(this, { score: 0, combo: 0, comboT: 0, top: 1, string: null, strings: 0, wait: 3, got: 0, throwT: 6, ev: null, evT: 0, nextEv: 20 + R() * 10, last: null, seen: new Set(), charge: 0, dodged: 0, bird: null, hitT: 0, cardT: 2, zapT: 0 }); this.m.fx2?.reset(); }
  call(text) { this.m.ui.radio(text, 4); this.m.talkT = this.m.t + 3.5; this.m.audio.squelch(); }
  /** Adds points at the current multiplier and keeps the chain alive. Quiet ones do not take the screen. */
  add(text, pts, { quiet = false, chain = 1 } = {}) { const m = this.m; if (m.phase === 'done' || m.phase === 'lost') return; this.combo += chain; this.comboT = 7; const k = multiplier(this.combo) * (this.charge > 0 ? 2 : 1), n = Math.round(pts * k); this.top = Math.max(this.top, k); this.score += n; m.bonus += pts / 60; m.ui.score?.(this.score, k); if (!quiet) { m.ui.style(`${text}  +${n.toLocaleString('en-US')}`); m.audio.chime(Math.min(6, this.combo / 5)); } }
  drop() { if (this.combo >= 8) this.m.ui.style('Chain broken'); this.combo = 0; this.m.ui.score?.(this.score, 1); }
  overcharge() { this.charge = 8; this.m.ui.style('Overcharged. Nothing can touch you'); this.m.audio.surge?.(); }

  update(dt) {
    const m = this.m, f = m.flight, live = m.phase === 'in' || m.phase === 'out'; if (!m.fx2) return;
    this.charge = Math.max(0, this.charge - dt); f.super = this.charge > 0 ? 1 : 0; if (this.combo && live && (this.comboT -= dt) < 0) this.drop();
    if (live) { this.trail(dt); this.hazards(dt); this.events(dt); if ((this.cardT -= dt) < 0) { this.cardT = .25; this.postcards(); } }
    this.draw(dt);
  }
  /** Heading the player should be going: the mission's marker if there is one, otherwise straight on. */
  want() { const m = this.m, f = m.flight, q = m.job.target(m); return q && q.dist > 300 ? Math.atan2(q.x - f.x, -(q.z - f.z)) : f.heading; }
  trail(dt) {
    const m = this.m, f = m.flight, G = this.string;
    if (!G) { if ((this.wait -= dt) > 0) return; this.string = this.lay(); return; }
    let left = 0; for (const b of G.b) {
      if (b.got) continue; b.y += Math.sin(m.t * 1.3 + b.k) * dt * 1.5; const dx = b.x - f.x, dy = b.y - f.y, dz = b.z - f.z, d = Math.hypot(dx, dy, dz);
      if (d < 120) { const p = Math.min(1, dt * (d < 60 ? 9 : 4)); b.x -= dx * p; b.y -= dy * p; b.z -= dz * p; }
      if (d < 38) { b.got = true; this.got++; G.n++; this.add('', b.gold ? 150 : 25, { quiet: true }); m.audio.pluck?.(G.n + (this.strings % 3)); for (let i = 0, n = b.gold ? 14 : 8, v = f.speed; i < n; i++) { const a = i / n * 6.283 + R(), k = 16 + R() * 14; m.fx.puff({ x: f.x + Math.sin(f.heading) * 14, y: f.y + 2, z: f.z - Math.cos(f.heading) * 14 }, { x: Math.sin(f.heading) * v + Math.cos(f.heading) * Math.cos(a) * k, y: Math.sin(a) * k, z: -Math.cos(f.heading) * v + Math.sin(f.heading) * Math.cos(a) * k }, .7 + R() * .8, .55, b.gold ? [5, 3, .6] : [1.2, 4.2, 3]); } if (b.gold) this.overcharge(); if (G.n === G.b.length) this.add('Whole string', 200, { chain: 2 }); continue; }
      if (dx * Math.sin(f.heading) - dz * Math.cos(f.heading) < -90) b.past = true; if (!b.past) left++;
    }
    G.t = (G.t ?? 0) + dt; if (!left || G.t > 15) { this.string = null; this.wait = 2.2 + R() * 2.5; }
  }
  lay() {
    const m = this.m, f = m.flight, gold = ++this.strings % 3 === 0, n = gold ? 6 : 8, to = this.want(), turn = clamp(wrap(to - f.heading), -.8, .8), q = m.job.target(m), side = (R() < .5 ? -1 : 1) * (60 + R() * 70), rise = (R() - .5) * 70, b = []; let x = f.x, z = f.z, h = f.heading;
    const base = clamp(q?.y > 60 ? (q.y + f.y) / 2 : f.y, 90, 640), step = 78 + f.boost * 34; for (let i = -7; i < n; i++) { h += turn / 14; x += Math.sin(h) * step; z -= Math.cos(h) * step; if (i < 0) continue; const s = Math.sin((.18 + i / (n - 1) * 1.1) * Math.PI) * side, px = x + Math.cos(h) * s, pz = z + Math.sin(h) * s; const floor = Math.max(f.safety.near(px, pz) > 20 ? f.safety.near(px, pz) + 62 : 0, m.sea.level + 48); b.push({ x: px, z: pz, y: Math.max(floor, base + rise * i / n), k: i, gold: gold && i === n - 1 }); }
    for (let i = 1; i < b.length; i++) b[i].y = Math.max(b[i].y, b[i - 1].y - 26); for (let i = b.length - 2; i >= 0; i--) b[i].y = Math.max(b[i].y, b[i + 1].y - 26); return { b, n: 0 };
  }
  hazards(dt) {
    const m = this.m, f = m.flight, W = m.W, X = m.fx2, rate = (m.storm.flotsam ?? 1) * (m.twist === 'debris' ? 2.4 : 1), rough = clamp(W.turb * .7 + (W.debris ?? W.damage) * .7 + (W.wall ?? 0) * .4, 0, 1.6); this.hitT -= dt;
    if ((this.throwT -= dt * rate) < 0 && rough > .12) { this.throwT = (2.9 - 1.5 * Math.min(1, rough)) * (.5 + R()); this.hurl(R() < .42); }
    for (const o of X.pool) {
      if (!o.on) continue;
      // Aimed pieces keep adjusting to where the plane is going until the last few seconds, then they are committed and it is yours to dodge
      if (o.aim && !o.hit) { const hx = Math.sin(f.heading), hz = -Math.cos(f.heading), ahead = (o.x - f.x) * hx + (o.z - f.z) * hz; if (ahead > 210) { const T = ahead / f.speed, e = Math.min(1, dt * 2.2), tx = f.x + hx * f.speed * T - hz * o.aim[0], tz = f.z + hz * f.speed * T + hx * o.aim[0], ty = f.y + Math.sin(f.pitch) * f.speed * T + o.aim[1]; o.vx += (clamp((tx - o.x) / T, -75, 75) - o.vx) * e; o.vz += (clamp((tz - o.z) / T, -75, 75) - o.vz) * e; o.vy += (clamp((ty - o.y) / T, -45, 45) - o.vy) * e; } else o.aim = null; }
      o.x += o.vx * dt; o.y += (o.vy + Math.sin(o.t * 1.7) * 4) * dt; o.z += o.vz * dt; o.vy -= dt * 1.6; const dx = o.x - f.x, dy = o.y - f.y, dz = o.z - f.z, d = Math.hypot(dx, dy * 1.7, dz), fl = m.sea.level + 2; if (o.y < fl) { if (!o.wet) m.fx.puff({ x: o.x, y: fl + 1, z: o.z }, { x: 0, y: 18, z: 0 }, 16, 1.6, [.7, .75, .78]); o.wet = true; o.vy = 0; o.vx *= .9; o.vz *= .9; o.y = fl; } else o.wet = false;
      if (d < o.r * o.size + 5 && !o.hit) { o.hit = true; o.vx += Math.sin(f.heading) * 60 + (R() - .5) * 60; o.vz -= Math.cos(f.heading) * 60; o.vy += 20; if (this.charge > 0) this.add(`Smashed a ${o.name}`, 120); else if (this.hitT < 0) { this.hitT = 1.2; m.hurt(4); m.audio.thump(1.8); m.ui.style(`Hit by a ${o.name}`); this.drop(); } }
      if (d < o.near) o.near = d; else if (!o.paid && !o.hit && o.near < 58 && d > o.near + 14) { o.paid = true; if (f.busy <= 0) continue; this.dodged++; this.add(`Dodged a ${o.name}`, o.near < 34 ? 120 : 60); m.audio.whoosh?.(); }
      const back = dx * Math.sin(f.heading) - dz * Math.cos(f.heading); if (o.t > 14 || back < -260 || d > 2600) o.gone = true;
    }
    for (const s of X.spouts) { if (!s.on) continue; s.x += s.vx * dt; s.z += s.vz * dt; const d = Math.hypot(s.x - f.x, s.z - f.z); if (f.y < 560 && d < 260) { const k = (1 - d / 260) * 22; m.air.wx += (s.x - f.x) / d * k - (s.z - f.z) / d * k; m.air.wz += (s.z - f.z) / d * k + (s.x - f.x) / d * k; m.jolt = Math.max(m.jolt, .5 * (1 - d / 260)); } if (d < 34 && this.charge <= 0 && this.hitT < 0) { this.hitT = 1.4; m.hurt(8); m.air.wy += 40; } if (d < 150) s.close = true; else if (s.close && !s.done) { s.done = true; this.add('Skirted a waterspout', 300); } if (s.t > 24) s.on = false; }
    const b = this.bird; if (b && !b.got) { b.x += (Math.sin(b.h) * 46) * dt; b.z -= Math.cos(b.h) * 46 * dt; b.y += Math.sin(m.t * .8) * 7 * dt; const need = f.safety.near(b.x, b.z) + 70; if (b.y < need) b.y += (need - b.y) * dt; if (Math.hypot(b.x - f.x, (b.y - f.y) * 1.2, b.z - f.z) < 74) { b.got = true; progress.find('pigeon'); this.add('You caught the pigeon', 1500, { chain: 6 }); this.overcharge(); m.ui.radio('You got the pigeon! There is a new paint job waiting in the hangar.', 5); for (let i = 0; i < 26; i++) m.fx.puff({ x: b.x + (R() - .5) * 22, y: b.y + (R() - .5) * 16, z: b.z + (R() - .5) * 22 }, { x: (R() - .5) * 26, y: 8, z: (R() - .5) * 26 }, 3 + R() * 5, 1.6 + R(), [[1.4, .4, .1], [.3, .8, 1.3], [1.3, 1, .3]][i % 3]); } }
  }
  /** Sends something across the plane's path. Half of it is aimed close enough to matter; the rest is the storm being a storm. */
  hurl(aimed) {
    const m = this.m, f = m.flight, W = m.W, v = Math.hypot(W.wx, W.wz) || 1, s = clamp(v * .8, 26, 62), vx = W.wx / v * s, vz = W.wz / v * s, D = 620 + R() * 380, T = D / f.speed, sp = f.speed, hx = Math.sin(f.heading), hz = -Math.cos(f.heading);
    const off = (R() < .5 ? -1 : 1) * (aimed ? 8 + R() * 44 : 80 + R() * 260), up = aimed ? (R() - .45) * 34 : (R() - .6) * 130, px = f.x + hx * sp * T - hz * off, pz = f.z + hz * sp * T + hx * off, py = Math.max(f.y + Math.sin(f.pitch) * sp * T * .5 + up, m.sea.level + 14), vy = 5 + R() * 5 + .8 * T; const o = m.fx2.throwOne(null, px - vx * T, py - vy * T + .8 * T * T, pz - vz * T, vx, vy, vz, aimed ? 1.65 : 1.3 + R() * .7); if (o) { o.aim = aimed ? [off, up] : null; o.paid = false; }
  }
  events(dt) {
    const m = this.m; if (this.ev) { this.evT += dt; this.ev.step(this, m, dt); if (this.evT > this.ev.dur) { this.ev.end(this, m); this.ev = null; this.nextEv = 14 + R() * 14; } return; }
    if ((this.nextEv -= dt) > 0 || m.t < m.talkT || m.job.calm) return; const L = EVENTS.filter((e) => e.id !== this.last && e.fits(m) && !(e.once && this.seen.has(e.id))); const e = L[(R() * L.length) | 0]; if (!e) { this.nextEv = 8; return; }
    this.last = e.id; this.seen.add(e.id); this.evT = 0; if (e.start(this, m) === false) { this.nextEv = 3; return; } this.ev = e;
  }
  /** Fly past a landmark with a clear view of it and the crew takes a picture. */
  postcards() {
    const m = this.m, f = m.flight; if (!m.view || m.t < 3) return; for (const L of this.landmarks) { if (this.seen.has('card:' + L.id)) continue; const d = Math.hypot(L.x - f.x, L.z - f.z); if (d > (L.far ?? 1100) || d < 260) continue; const p = m.view(L.x, L.y, L.z); if (p.z > 1 || Math.abs(p.x) > .62 || Math.abs(p.y) > .7 || Math.exp(-d * m.env.uSigma.value) < .42) continue;
      this.seen.add('card:' + L.id); const isNew = !progress.hasCard(L.id); this.add(isNew ? `New postcard: ${L.name}` : L.name, isNew ? 500 : 50, { quiet: true, chain: isNew ? 3 : 1 }); m.audio.shutter?.(); m.snap?.(L, isNew); break; }
  }
  draw(dt) {
    const m = this.m, X = m.fx2, f = m.flight; if (this.string) for (const b of this.string.b) { if (b.got) continue; const d = Math.hypot(b.x - f.x, b.y - f.y, b.z - f.z), s = clamp(d / 420, 1, 1.9), tint = b.gold ? GOLD : MINT; X.balloon(b.x, b.y, b.z, tint, s, Math.sin(m.t * 1.7 + b.k) * .22); if (d < 1700) m.fx.light(b.x, b.y, b.z, b.gold ? 34 : 20, tint, b.gold ? .5 : .15); }
    const G = m.gates; if (G) for (let i = 0; i < 3; i++) { const g = G[m.gate + i]; if (g) X.ring(g.x, g.y, g.z, g.h, 66, i ? [.6, .8, 1] : WARM, i ? .5 - i * .16 : 1.9); }
    for (const s of X.spouts) { if (!s.on && !s.m.visible) continue; s.t += dt; const k = s.on ? Math.min(1, s.t / 4) * Math.min(1, (26 - s.t) / 3) : 0; s.m.visible = k > .01; s.u.uK.value = Math.max(0, k); s.u.uAt.value.set(s.x, m.sea.level, s.z, X.spouts.indexOf(s) / 3); if (k > .3 && R() < dt * 26) { const a = R() * 6.28; m.fx.puff({ x: s.x + Math.cos(a) * 26, y: m.sea.level + 3, z: s.z + Math.sin(a) * 26 }, { x: Math.cos(a) * 14, y: 16, z: Math.sin(a) * 14 }, 17, 1.5, [.7, .75, .78]); } }
    const b = this.bird; X.pigeon.visible = !!b && !b.got; if (b) { X.pigeon.position.set(b.x, b.y, b.z); X.pigeon.rotation.set(Math.sin(m.t * .9) * .22, Math.PI - b.h + Math.sin(m.t * .37) * .5, Math.sin(m.t * 1.1) * .3); X.pigeon.scale.setScalar(1.35); } X.settle(dt);
  }
}
