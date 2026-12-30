// Arcade flight model. Pure maths, no rendering, so it can be tested in Node.
// Heading 0 = north (-z), positive = clockwise (east).
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const expo = (v) => Math.sign(v) * Math.pow(Math.abs(v), 1.45);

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
    const R = 3; // widen every obstacle by ~150 m
    const tmp = new Uint8Array(w * h), out = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let m = 0; for (let k = Math.max(0, i - R); k <= Math.min(w - 1, i + R); k++) m = Math.max(m, grid[j * w + k]);
      tmp[j * w + i] = m;
    }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let m = 0; for (let k = Math.max(0, j - R); k <= Math.min(h - 1, j + R); k++) m = Math.max(m, tmp[k * w + i]);
      out[j * w + i] = m;
    }
    this.wide = out;
  }
  at(field, x, z) {
    const i = clamp(Math.floor((x - this.x0) / this.cell), 0, this.w - 1);
    const j = clamp(Math.floor((z - this.z0) / this.cell), 0, this.h - 1);
    return field[j * this.w + i] * this.unit;
  }
  top(x, z) { return this.at(this.raw, x, z); }
  near(x, z) { return this.at(this.wide, x, z); }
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
      boost: 0, guard: 0, turnBack: false, driftX: 0, driftZ: 0, lift: 0, hurt: 0, pull: 0, sea: 0,
    });
  }
  /** How far below a safe climb-out path the plane would be, flying an arc at `rate` rad/s. */
  shortfall(rate) {
    const climb = this.p.guardClimb, clear = this.p.clearance;
    let worst = -1e9, x = this.x, z = this.z, h = this.heading;
    const n = 22, dt = 0.5;
    for (let i = 0; i <= n; i++) {
      const top = this.safety.near(x, z);
      worst = Math.max(worst, top + clear - (this.y + climb * Math.max(0, i * dt - 0.7)));
      x += (Math.sin(h) * this.speed + this.driftX) * dt; z += (-Math.cos(h) * this.speed + this.driftZ) * dt;
      if (i < 6) h += rate * dt;
    }
    return worst;
  }
  /** `air` = { wx, wz, wy } wind in m/s, already scaled to how hard it should push the plane. */
  step(dt, input, air = CALM) {
    const g = 1 - Math.exp(-dt * 1.6); this.driftX += (air.wx - this.driftX) * g; this.driftZ += (air.wz - this.driftZ) * g; this.lift += (air.wy - this.lift) * (1 - Math.exp(-dt * 2.4));
    const p = this.p, a = this.area;
    let sx = clamp(expo(clamp(input.x, -1, 1)) + this.pull, -1, 1), sy = expo(clamp(input.y, -1, 1));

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
    const straight = this.shortfall(this.headingRate);
    if (straight > -25) {
      guard = clamp((straight + 25) / 25, 0, 1);
      if (straight > 0) {
        const L = this.shortfall(-0.5), R = this.shortfall(0.5);
        const away = clamp((L - R) / 60, -1, 1);
        const k = clamp(straight / 40, 0, 1);
        sx = sx * (1 - k) + away * k;
      }
    }
    this.guard += (guard - this.guard) * (1 - Math.exp(-dt * 6));

    this.boost += ((input.boost ? 1 : 0) - this.boost) * (1 - Math.exp(-dt * 2.2));
    spring(this, 'speed', p.cruise + (p.boost - p.cruise) * (input.boost ? 1 : 0) - this.hurt * 14, 1.1, dt);
    spring(this, 'bank', sx * p.maxBank, Math.abs(sx) > 0.02 ? p.rollTime : p.levelTime, dt);

    let wantPitch = sy > 0 ? sy * p.maxClimb : sy * p.maxDive;
    const ceil = clamp((a.ceiling - this.y) / 120, 0, 1);
    if (wantPitch > 0) wantPitch *= ceil;
    wantPitch = wantPitch * (1 - guard) + Math.max(wantPitch, p.guardPitch * ceil) * guard;
    spring(this, 'pitch', wantPitch, guard > 0.5 ? 0.45 : p.pitchTime, dt);

    // Coordinated turn, sharpened so it feels responsive on a small screen.
    this.headingRate = 9.81 * Math.tan(this.bank) / this.speed * p.turnGain;
    this.heading += this.headingRate * dt;
    const c = Math.cos(this.pitch);
    this.x += (Math.sin(this.heading) * c * this.speed + this.driftX) * dt;
    this.z += (-Math.cos(this.heading) * c * this.speed + this.driftZ) * dt;
    this.y += (Math.sin(this.pitch) * this.speed + this.lift * (1 - guard)) * dt;

    // Last line of defence, and the water.
    const floor = Math.max(a.floor + this.sea, this.safety.near(this.x, this.z) > 60 ? this.safety.near(this.x, this.z) + 10 : 0);
    if (this.y < floor) {
      this.y = Math.min(floor, this.y + Math.max(60, (floor - this.y) * 2.5) * dt);
      if (this.pitch < 0) this.pitch *= Math.exp(-dt * 6);
    }
  }
}
