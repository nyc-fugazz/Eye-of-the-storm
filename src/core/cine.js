import * as THREE from 'three';
// Film camera: a sweep round the nose when a mission starts, and rotating shots behind the menu and the debrief.
const INTRO = 3.4, ease = (x) => x * x * (3 - 2 * x), SHOTS = ['hero', 'orbit', 'flyby', 'wing'];
const p = new THREE.Vector3(), l = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export class Cine {
  constructor(flight, sea) { Object.assign(this, { flight, sea, intro: 0, shot: -1, t: 0, dur: 0, fix: new THREE.Vector3(), seed: 0 }); }
  /** Start again: with an opening sweep, or straight into the rotating shots. */
  open(sweep) { this.intro = sweep ? INTRO : 0; this.shot = -1; }
  get busy() { return this.intro > .25; }
  /** Point in the plane's own frame: right, up, ahead. */
  at(right, up, ahead, out = p) { const f = this.flight, s = Math.sin(f.heading), c = Math.cos(f.heading); return out.set(f.x + c * right + s * ahead, f.y + up, f.z + s * right - c * ahead); }
  clear(v) { const roof = this.flight.safety.close(v.x, v.z); v.y = Math.max(v.y, this.sea.height(v.x, v.z) + 5, roof ? roof + 8 : 0); }
  /** Bends the chase camera into the opening sweep. Any steering hurries it along. */
  sweep(camera, look, chase, dt, steering) {
    if (this.intro <= 0) return; this.intro -= dt * (steering ? 2.6 : 1); const k = ease(Math.min(1, Math.max(0, 1 - this.intro / INTRO))), a = (1 - k) * 2.75, r = 25 + (chase.back - 25) * k;
    this.at(Math.sin(a) * r, 2.4 + (chase.up - 2.4) * k + Math.sin(k * Math.PI) * 4, -Math.cos(a) * r); this.clear(p); const w = ease(Math.min(1, k * 1.05));
    camera.position.lerpVectors(p, camera.position, w ** 3); l.set(this.flight.x, this.flight.y + .6, this.flight.z).lerp(look, k * k); camera.up.copy(UP); camera.lookAt(l); camera.fov = 44 + (chase.fov - 44) * k;
  }
  /** Rotating shots. Returns true on a cut, so the picture does not smear between two cameras. */
  roll(camera, dt, core) {
    let cut = false; this.t += dt; const f = this.flight;
    if (this.shot < 0 || this.t > this.dur) { this.shot = (this.shot + 1) % SHOTS.length; this.t = 0; this.seed = Math.random(); this.dur = [11, 9, 6.2, 8][this.shot]; cut = true; this.at(this.seed < .5 ? 24 : -24, -5, 420, this.fix); this.clear(this.fix); }
    const s = SHOTS[this.shot], u = this.t / this.dur, side = this.seed < .5 ? 1 : -1; camera.up.copy(UP); l.set(f.x, f.y, f.z);
    if (s === 'hero') { // the plane against the storm
      const dx = f.x - core.x, dz = f.z - core.z, d = Math.hypot(dx, dz) || 1, a = Math.atan2(dx, dz) + side * (.34 - .2 * u), r = 40 + 8 * u; p.set(f.x + Math.sin(a) * r, f.y - 3.5 + 6 * u, f.z + Math.cos(a) * r); l.set(f.x - dx / d * 70, f.y + 13, f.z - dz / d * 70); camera.fov = 52;
    } else if (s === 'orbit') { const a = this.seed * 6.28 + u * 1.7 * side; this.at(Math.sin(a) * 31, 5 + 5 * Math.sin(u * 3.1), Math.cos(a) * 31); camera.fov = 50; } else if (s === 'flyby') { p.copy(this.fix); const d = p.distanceTo(l); camera.fov = THREE.MathUtils.clamp(3000 / d, 9, 62); } else { this.at(side * (15 - 2 * u), 1.7, 9 - 6 * u); this.at(side * -2, .5, -9, l); camera.fov = 58; }
    this.clear(p); camera.position.copy(p); camera.lookAt(l); camera.rotateY(.0042 * camera.fov); return cut; // words sit on the left, so the plane goes right
  }
}
