// Arcade flight model. Pure maths, no rendering, so it can be tested in Node.
// Heading 0 = north (-z), positive = clockwise (east).
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const expo = (v) => Math.sign(v) * Math.pow(Math.abs(v), 1.12);

// Critically damped spring: smooth start and stop, no overshoot.
function spring(s, key, target, time, dt) {
  const w = 2 / time, x = w * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const d = s[key] - target, vk = key + 'V', t = (s[vk] + w * d) * dt;
  s[vk] = (s[vk] - w * t) * e;
  s[key] = target + (d + t) * e;
}

const CALM = { wx: 0, wz: 0, wy: 0 };

/** Height field of the tallest thing in each cell, used by the city guard. */
export class SafetyMap {
  constructor(meta, grid) {
    const { w, h, cell, unit } = meta.safeGrid;
    Object.assign(this, { w, h, cell, unit, x0: meta.bounds[0], z0: meta.bounds[2], raw: grid });
    // Two margins: the guard plans around the wide one, the hard floor enforces the tight one,
    // so grazing the edge of the first never means a jolt from the second.
    this.wide = this.spread(grid, 5); this.tight = this.spread(grid, 2);
  }
  /** Widens every obstacle by R cells in each direction. */
  spread(grid, R) {
    const { w, h } = this, tmp = new Uint8Array(w * h), out = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let m = 0; for (let k = Math.max(0, i - R); k <= Math.min(w - 1, i + R); k++) m = Math.max(m, grid[j * w + k]);
      tmp[j * w + i] = m;
    }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let m = 0; for (let k = Math.max(0, j - R); k <= Math.min(h - 1, j + R); k++) m = Math.max(m, tmp[k * w + i]);
      out[j * w + i] = m;
    }
    return out;
  }
  at(field, x, z) {
    const i = clamp(Math.floor((x - this.x0) / this.cell), 0, this.w - 1);
    const j = clamp(Math.floor((z - this.z0) / this.cell), 0, this.h - 1);
    return field[j * this.w + i] * this.unit;
  }
  top(x, z) { return this.at(this.raw, x, z); }
  near(x, z) { return this.at(this.wide, x, z); }
  close(x, z) { return this.at(this.tight, x, z); }
}

export class Flight {
  constructor(plane, area, safety) {
    this.p = plane; this.area = area; this.safety = safety;
    this.reset();
  }
  reset() {
    const s = this.start ?? this.area.start;
    Object.assign(this, {
      x: s.x, y: s.y, z: s.z, heading: s.heading, headingRate: 0,
      bank: 0, bankV: 0, pitch: 0, pitchV: 0, speed: this.p.cruise, speedV: 0,
      boost: 0, guard: 0, turnBack: false, driftX: 0, driftZ: 0, lift: 0, hurt: 0, pull: 0, sea: 0, dodge: 0, rise: 0,
    });
  }
  /**
   * How far below a safe climb-out path the plane would be if it rolled into a turn of `rate` rad/s now.
   * Only turns the plane can really make at this speed count, so the guard never plans an escape it cannot fly.
   */
  shortfall(rate) {
    const climb = this.p.guardClimb, clear = this.p.clearance, dt = 0.4;
    let worst = -1e9, x = this.x, z = this.z, h = this.heading, r = this.headingRate;
    for (let i = 0; i <= 30; i++) {
      worst = Math.max(worst, this.safety.near(x, z) + clear - (this.y + climb * Math.max(0, i * dt - 0.8)));
      x += (Math.sin(h) * this.speed + this.driftX) * dt; z += (-Math.cos(h) * this.speed + this.driftZ) * dt;
      r += (rate - r) * 0.5; h += r * dt;
    }
    return worst;
  }
  /** Turn rate at a bank angle. Set by the thumb, not by physics: boosting costs a little agility, never most of it. */
  turn(bank) { const p = this.p; return p.turnRate * Math.sin(clamp(bank / p.maxBank, -1, 1) * 1.3) / Math.sin(1.3) * Math.pow(p.cruise / this.speed, .4); }
  /** `air` = { wx, wz, wy, aim } wind in m/s, already scaled to how hard it should push the plane. */
  step(dt, input, air = CALM) {
    const g = 1 - Math.exp(-dt * 1.6); this.driftX += (air.wx - this.driftX) * g; this.driftZ += (air.wz - this.driftZ) * g; this.lift += (air.wy - this.lift) * (1 - Math.exp(-dt * 2.4));
    const p = this.p, a = this.area;
    let sx = clamp(expo(clamp(input.x, -1, 1)) + this.pull, -1, 1), sy = expo(clamp(input.y, -1, 1));

    // A light hand on the yoke: with the stick near centre, drift the nose onto whatever the marker points at.
    this.busy = Math.max(0, (this.busy ?? 0) - dt); if (Math.hypot(input.x, input.y) > .12) this.busy = 1.2; // only while someone is flying
    if (air.aim && Math.hypot(input.x, input.y) > .03 && Math.abs(air.aim) < .5) sx = clamp(sx + clamp(air.aim * 1.1, -.2, .2) * Math.max(0, 1 - Math.abs(sx) * 2.5), -1, 1);

    // Edge of the map: ease the plane back round toward the middle.
    const m = a.limits;
    this.turnBack = this.x < m[0] || this.x > m[1] || this.z < m[2] || this.z > m[3];
    if (this.turnBack) {
      const want = Math.atan2(a.centre.x - this.x, -(a.centre.z - this.z));
      const d = Math.atan2(Math.sin(want - this.heading), Math.cos(want - this.heading));
      sx = clamp(d * 1.6, -1, 1);
    }

    // City guard: the plane cannot be flown into a building. It climbs over or turns away.
    let guard = 0;
    const most = this.turn(p.maxBank), want = this.turn(sx * p.maxBank);
    const straight = Math.max(this.shortfall(want), this.shortfall(this.headingRate));
    if (straight > -40) {
      guard = clamp((straight + 40) / 40, 0, 1);
      if (straight > -15) {
        // Pick the gentlest turn that clears everything, and hold it until the danger is past.
        let best = 0, low = 1e9;
        for (const k of [0, -0.5, 0.5, -1, 1]) { const v = this.shortfall(k * most) + Math.abs(k) * 4 - (this.dodge !== 0 && Math.sign(k) === this.dodge ? 14 : 0); if (v < low) { low = v; best = k; } }
        this.dodge = Math.sign(best); const k = clamp((straight + 15) / 25, 0, 1); sx = sx * (1 - k) + best * k;
      }
    } else this.dodge = 0;
    this.guard += (guard - this.guard) * (1 - Math.exp(-dt * 6));

    this.boost += ((input.boost ? 1 : 0) - this.boost) * (1 - Math.exp(-dt * 2.2));
    spring(this, 'speed', p.cruise + (p.boost - p.cruise) * (input.boost && guard < .3 ? 1 : 0) + (this.super && guard < .3 ? 38 : 0) - this.hurt * 14 - Math.abs(sx * sx * sx) * 12, .9, dt);
    spring(this, 'bank', sx * p.maxBank, Math.abs(sx) > 0.02 || guard > 0 ? p.rollTime : p.levelTime, dt);

    let wantPitch = sy > 0 ? sy * p.maxClimb : sy * p.maxDive;
    const ceil = clamp((a.ceiling - this.y) / 120, 0, 1);
    if (wantPitch > 0) wantPitch *= ceil;
    wantPitch = wantPitch * (1 - guard) + Math.max(wantPitch, p.guardPitch * ceil) * guard;
    spring(this, 'pitch', wantPitch, guard > 0.5 ? 0.45 : p.pitchTime, dt);

    this.headingRate = this.turn(this.bank);
    this.heading += this.headingRate * dt;
    const c = Math.cos(this.pitch);
    this.x += (Math.sin(this.heading) * c * this.speed + this.driftX) * dt;
    this.z += (-Math.cos(this.heading) * c * this.speed + this.driftZ) * dt;
    this.y += (Math.sin(this.pitch) * this.speed + this.lift * (1 - guard)) * dt;

    // Last line of defence, and the water.
    const roof = this.safety.close(this.x, this.z), floor = Math.max(a.floor + this.sea, roof > 60 ? roof + 10 : 0);
    if (this.y < floor) {
      this.y = Math.min(floor, this.y + clamp((floor - this.y) * 2.5, 60, 130) * dt);
      if (this.pitch < 0) this.pitch *= Math.exp(-dt * 6);
    }
  }
}
