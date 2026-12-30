import * as THREE from 'three';
import { Extras } from './extras.js';

const R = Math.random, clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;

/** Runs one flight. The mission module sets the job; this decides what breaks, and when, and keeps score. */
export class Mission {
  constructor(ctx) { Object.assign(this, ctx); this.x = new Extras(this, ctx.landmarks ?? []); this.air = { wx: 0, wz: 0, wy: 0 }; this.W = {}; this.reset(this.storm, this.job); }
  reset(storm, job) {
    this.job?.end?.(this);
    Object.assign(this, { storm, job, closeT: -1, won: false, t: 0, phase: 'in', hull: 100, engines: [1, 1, 1, 1], said: new Set(), peakWind: 0, minP: 1013, near: 0, arcT: 2, arcLife: 9, burstT: 1, hitT: 0, zap: 0, jolt: 0, hurtFlash: 0, dropT: 0, lostT: 0, smokeT: 0, sprayT: 0, lastEye: 0, surf: 0, bonus: 0, skim: 0, skims: 0, wallT: 0, wallB: 0, ownBore: false, talkT: 0, ice: 0, trail: [], offset: storm.jobs?.[job.id]?.offset ?? 0, core: storm.core });
    this.fx.probe.visible = false; this.fx.reset(); this.x.reset(); this.gush = 0; this.endT = 0; if (this.twist === 'paper') this.hull = 50; if (this.twist === 'dark') this.env.uOut.value = 1; storm.reset?.();
    const e = this.env; e.uBore.value.set(storm.bore ? storm.bore.z : 9e4, storm.bore ? storm.bore.height : 0, 85, storm.bore ? 1.1 : 0);
    return job.start(this) ?? null;
  }
  /** A one-off line. Unlike storm lines it waits its turn, so two never overlap. */
  say(key, text, hold = 5) { if (this.said.has(key) || this.t < this.talkT || this.phase === 'done' || this.phase === 'lost') return; this.said.add(key); this.talkT = this.t + hold * .8; this.ui.radio(text, hold); this.audio.squelch(); }
  /** Flying worth noticing. */
  style(text, pts) { if (this.phase === 'done' || this.phase === 'lost') return; this.bonus += pts * .6; this.x.add(text, pts * 12); }
  finish(won) { if (this.phase === 'done' || this.phase === 'lost') return; this.phase = won ? 'done' : 'over'; this.won = won; this.audio.music?.sting(won); this.result(won); if (!won) this.phase = 'done'; }
  result(won) {
    const job = Math.min(1, this.job.score(this)), parts = [job * 70, won ? this.hull * .2 : 0, Math.min(10, this.bonus / 8)].map(Math.round), pts = parts[0] + parts[1] + parts[2], grade = !won ? 'D' : pts >= 90 ? 'S' : pts >= 78 ? 'A' : pts >= 62 ? 'B' : 'C';
    const free = !!this.job.free; this.ui.debrief(this, { won, pts, grade: free ? '' : grade, parts, free, extra: this.x.score, score: (free ? 0 : (parts[0] + parts[1]) * 100) + this.x.score });
  }
  radio(key, hold = 5.5) { const s = this.storm.radio[key]; if (!s || this.said.has(key)) return; this.said.add(key); this.talkT = this.t + hold * .8; this.ui.radio(s, hold); this.audio.squelch(); }
  hurt(n, thump = true) { if (this.x.charge > 0) return; if (this.phase === 'done' || this.phase === 'lost') return; this.hull = Math.max(0, this.hull - n); this.jolt = Math.max(this.jolt, Math.min(1.4, .35 + n * .1)); this.hurtFlash = Math.min(1, this.hurtFlash + n * .05); if (thump) this.audio.thump(n / 8); }
  update(dt, playing) {
    const { storm, flight: f, env, fx, W } = this; this.t += playing ? dt : dt * .15; const t = this.t;
    storm.tick?.(dt, t, this);
    storm.sample(f.x, f.y, f.z, t, W);
    // A moving storm leaves a scar: the last ten waypoints of where it has been
    if (storm.trail) this.scar();
    const gust = Math.sin(t * 1.9) * .5 + Math.sin(t * 3.7 + 1) * .3 + Math.sin(t * 7.3 + 2) * .2;
    // Ice loads up the wings; a burst of power shakes it off
    if (playing && this.phase !== 'drop') { const was = this.ice, b = this.flight.boost; this.ice = Math.min(1, Math.max(0, this.ice + dt * ((W.ice ?? 0) / 52 * (1 - b) - b / 2.4))); if (was > .45 && this.ice <= .45 && b > .5) { this.audio.glass(300); for (let i = 0; i < 9; i++) fx.puff({ x: f.x + (R() - .5) * 26, y: f.y + 1, z: f.z + (R() - .5) * 8 }, { x: 0, y: -4, z: 0 }, 2 + R() * 3, .9, [.95, 1, 1.05]); } if (this.ice > .72) this.hurt((this.ice - .7) * dt * 3.4, false); }
    const push = (storm.push ?? .3) * .7; this.air.wx = W.wx * push; this.air.wz = W.wz * push; this.air.wy = gust * 6 * W.turb + (W.up ?? 0) - this.ice * 4;
    { const q = playing && (this.phase === 'in' || this.phase === 'out') ? this.job.target(this) : null; this.air.aim = q && q.dist > 250 ? Math.atan2(Math.sin(Math.atan2(q.x - f.x, -(q.z - f.z)) - f.heading), Math.cos(Math.atan2(q.x - f.x, -(q.z - f.z)) - f.heading)) : 0; }
    this.near += (clamp(W.damage * 1.1 - .05, 0, 1) - this.near) * (1 - Math.exp(-dt));

    // Citywide state: damage, blackout and surge all build over the run.
    const k = clamp(t / (storm.build ?? 130), 0, 1), D = env.uDmg.value;
    D.x = lerp(.5, .95, k) * (storm.damage ?? 1); D.y = (.12 + .42 * this.near) * (storm.damage ?? 1);
    if (this.twist !== 'dark' && this.job.id !== 'lights') env.uOut.value = 0; env.uDark.value = lerp(.25, 1, clamp(k * 1.25, 0, 1)) * (storm.blackout ?? 1);
    env.uWave.value.y = lerp(.25, storm.surge ?? 0, k); env.uWave.value.x = storm.waves ?? 1.5;
    if (storm.bore && !this.ownBore) { const b = env.uBore.value; b.x -= storm.bore.speed * dt * (playing ? 1 : 0); b.y = storm.bore.height * THREE.MathUtils.smoothstep(b.x, storm.bore.until, storm.bore.until + 2500); if (t > 6 && Math.abs(b.x - f.z) < 1100) this.radio('bore'); }

    this.peakWind = Math.max(this.peakWind, W.wind); this.minP = Math.min(this.minP, W.pressure);
    if (!playing) return;
    this.script(dt); this.x.update(dt); this.heat = (this.x.ev ? .2 : 0) + (this.x.charge > 0 ? .3 : 0); this.wear(dt); this.wreck(dt);
    this.jolt *= Math.exp(-dt * 2.6); this.hurtFlash *= Math.exp(-dt * 1.8); this.zap *= Math.exp(-dt * 7);
    f.hurt = Math.min(1.4, 1 - this.hull / 100 + this.ice * .7); const [a, b, c, d] = this.engines; f.pull = ((a + b) - (c + d)) * .07 * (this.phase === 'lost' ? 0 : 1);
  }
  script(dt) {
    const { W, t, flight: f } = this;
    if (this.phase === 'done' || this.phase === 'lost') return;
    if (this.job.id === 'core') { if (t > 1.2) this.radio('start'); if (W.band > .5) this.radio('band'); if (t > 34) this.radio('dark'); }
    this.job.step(this, dt);
    // Style: skimming wave tops, and going through the wall flat out
    const low = f.y - this.sea.height(f.x, f.z) < 34 && this.sea.shore(f.x, f.z) > 10; this.skim = low ? this.skim + dt : 0; if (this.skim > 2.5) { this.skim = -4; if (this.skims++ < 5) this.style('Skimming the waves', 6); }
    if (W.wall > .5) { this.wallT += dt; this.wallB += dt * f.boost; } else { if (this.wallT > 5 && this.wallB / this.wallT > .7) this.style('Flat out through the wall', 14); this.wallT = this.wallB = 0; }
  }
  scar() { const { storm } = this; const T = this.trail, c = storm.core, l = T.at(-2); if (!T.length) T.push({ x: c.x, z: c.z }, { x: c.x, z: c.z }); else { Object.assign(T.at(-1), { x: c.x, z: c.z }); if (Math.hypot(c.x - l.x, c.z - l.z) > (T.length < 10 ? 480 : 1e9)) T.push({ x: c.x, z: c.z }); } }
  near2(d) { if (d < 900 && this.t > (this.closeT ?? -1)) { this.closeT = this.t + 12; this.style('Close strike', 5); } }
  /** What the storm does to the airframe. */
  wear(dt) {
    const { W, flight: f, storm } = this;
    if (this.phase === 'lost') { this.lostT += dt; return; }
    if (this.phase === 'done' || this.phase === 'drop') return;
    if (W.turb > 1) this.hurt((W.turb - .9) * dt * .8 * (storm.wearRate ?? 1.1) * (1 + f.boost * .4), false);
    if ((this.hitT -= dt) < 0) {
      this.hitT = .8 + R() * 2.4; const low = 1 - THREE.MathUtils.smoothstep(f.y, 140, 480), risk = (W.debris ?? W.damage * low) * .15 + (W.hail ?? 0) * .6;
      if (R() < risk) this.hurt(2 + R() * 4.5);
    }
    if (W.wall > .6 && R() < dt * .045) { this.zap = 1; this.hurt(6); this.audio.thunder(60, true); this.radio('struck'); }
    // Engines go one at a time, worst side first.
    const out = this.hull < 18 ? 2 : this.hull < 46 ? 1 : 0; for (let i = 0; i < out; i++) { const e = [0, 2][i]; if (this.engines[e]) { this.engines[e] = 0; this.audio.thump(1.6); this.ui.radio(i ? 'Second engine gone. Nurse her out of there.' : 'Engine one is out. She will pull left. Fly through it.', 5); } }
    if (this.hull <= 0) { this.phase = 'lost'; this.lostT = 0; this.won = false; this.result(false); }
    if ((this.smokeT -= dt) < 0 && this.hull < 72) {
      this.smokeT = .045 + this.hull * .0009; const h = f.heading, side = -7.7 * Math.cos(f.bank), c = Math.cos(h), s = Math.sin(h), dead = !this.engines[0];
      this.fx.puff({ x: f.x + side * c - 4 * s, y: f.y + .4 - side * Math.sin(-f.bank) * -1, z: f.z + side * s + 4 * c }, { x: s * 20, y: 1, z: -c * 20 }, dead ? 5 : 2.6, dead ? 2.2 : 1.1, dead ? [.05, .05, .055] : [.3, .31, .32]);
    }
  }
  /** What the storm does to the city, staged where the player can see it. */
  wreck(dt) {
    const { W, flight: f, env, fx, city, storm } = this, now = env.uTime.value, fx0 = Math.sin(f.heading), fz0 = -Math.cos(f.heading);
    const ahead = (min, max, spread) => { const a = f.heading + (R() - .5) * spread, r = min + R() * (max - min); return [f.x + Math.sin(a) * r, f.z - Math.cos(a) * r]; };
    // Windows and cladding
    if ((this.burstT -= dt) < 0) {
      this.burstT = lerp(1.1, .1, this.near) * (.5 + R()); const S = city.sites; let best = null, bs = 1e9;
      for (let i = 0; i < 70; i++) { const s = S[(R() * S.length) | 0], dx = s[0] - f.x, dz = s[1] - f.z, r = Math.hypot(dx, dz), c = (dx * fx0 + dz * fz0) / r, face = -(s[4] * dx + s[5] * dz) / r; if (r < 180 || r > 1300 || c < .72 || face < .05) continue; const q = r * (1.6 - c) - face * 200; if (q < bs) { bs = q; best = s; } }
      if (best && R() < .25 + this.near) { const y = lerp(best[2], best[3], .3 + R() * .7); fx.burst(best[0] + best[4], y, best[1] + best[5], best[4], best[5], 10 + R() * 22, 8 + R() * 26); fx.puff({ x: best[0] + best[4] * 4, y, z: best[1] + best[5] * 4 }, { x: best[4] * 10, y: 2, z: best[5] * 10 }, 9 + R() * 10, 3.5, [.32, .31, .29]); this.audio.glass(bs); }
    }
    // Transformers: a small red flash, then the big blue one, in a stuttering series
    if (storm.arcs !== 0) {
      const A = fx.uArc.value, C = fx.uArcC.value;
      if ((this.arcT -= dt) < 0) { this.arcT = (storm.land > .5 ? .5 : lerp(5, 1.3, this.near)) * (.6 + R() * .9); for (let i = 0; i < 14; i++) { const q = storm.land > .5 && R() < .8, a = R() * 6.28, r = 90 + R() * 420, [x, z] = q ? [this.core.x + Math.cos(a) * r, this.core.z + Math.sin(a) * r] : ahead(450, 3300, 1.5); if (city.glowAt(x, z) > .2) { A.set(x, city.groundAt(x, z) + 14, z, 0); this.arcLife = 0; this.arcD = Math.hypot(x - f.x, z - f.z); this.audio.arc(this.arcD); break; } } }
      this.arcLife += dt; const a = this.arcLife; let v = 0; if (a < .12) { v = .3; C.set(1, .3, .12); } else if (a < 1.9) { v = Math.exp(-(a - .12) * 1.5) * (.45 + .55 * Math.abs(Math.sin(a * 47) * Math.sin(a * 19))); C.set(.22, .72, 1); }
      A.w = v; const F = env.uFlash.value[2]; F.set(A.x, A.y + 30, A.z, v * 3.2); env.uFlashCol.value[2].copy(C);
    }
    // Spray torn off the crests when flying low over water
    if ((this.sprayT -= dt) < 0) { this.sprayT = .07; const [x, z] = ahead(60, 420, 1.3), s = this.sea.shore(x, z); if (f.y < 260 && s > 25 && (storm.waves ?? 0) > 3) { const y = this.sea.height(x, z); if (y > 1.5 + this.sea.level) fx.puff({ x, y: y + 1, z }, { x: 0, y: 5, z: 0 }, 6 + R() * 10, 1.8, [.62, .66, .68]); } }
  }
}
