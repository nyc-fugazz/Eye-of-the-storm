// CPU copy of the swell in render/env.js, so the plane can skim real wave crests.
const WV = [[.18, -.98, 264, .33], [-.36, -.93, 151, .25], [.55, -.83, 83, .19], [-.1, -.99, 57, .07], [.8, -.6, 37, .03]];
export class Sea {
  constructor(city) { const g = city.meta.shoreGrid; Object.assign(this, { g, d: city.shore, x0: city.meta.bounds[0], z0: city.meta.bounds[2], amp: 1, level: 0, bore: [9e4, 0, 160, 0], t: 0, core: [0, 0] }); }
  shore(x, z) { const g = this.g, i = Math.floor((x - this.x0) / g.cell), j = Math.floor((z - this.z0) / g.cell); return i < 0 || j < 0 || i >= g.w || j >= g.h ? 255 : this.d[j * g.w + i]; }
  /** Middle of the channel at each step north, so missions can lead the pilot up the river. */
  channel(z0, z1, x0, step = 100) {
    const out = []; let x = x0;
    for (let z = z0; z > z1; z -= step) {
      let best = null; for (let a = -3200, on = null; a <= 3200; a += 25) { const wet = a < 3200 && this.shore(a, z) > 12; if (wet && on === null) on = a; if (!wet && on !== null) { const mid = (on + a) / 2, w = a - on, s = Math.abs(mid - x) - Math.min(w, 900) * .5; if (w > 250 && (!best || s < best.s)) best = { mid, s, w }; on = null; } }
      if (best && z < 6600) x += Math.max(-60, Math.min(60, best.mid - x)); out.push(x);
    }
    for (let k = 0; k < 6; k++) for (let i = 1; i < out.length - 1; i++) out[i] = (out[i - 1] + out[i] * 2 + out[i + 1]) / 4;
    return (z) => out[Math.max(0, Math.min(out.length - 1, Math.round((z0 - z) / step)))];
  }
  height(x, z) {
    const s = Math.min(1, Math.max(0, (this.shore(x, z) - 8) / 207)), a = this.amp * (.05 + .95 * s * s * (3 - 2 * s)); let y = this.level + (z > this.bore[0] ? this.bore[3] : 0);
    WV.forEach(([dx, dz, L, w], i) => { const k = 6.28318 / L; y += w * a * Math.sin(k * (dx * x + dz * z) - Math.sqrt(9.81 * k) * this.t * 1.15 + i * 1.7); });
    const q = Math.min(1, this.shore(x, z) / 45); return y + this.bore[1] * (.3 + .7 * q * q * (3 - 2 * q)) / Math.cosh(Math.max(-6, Math.min(6, (z - this.bore[0]) / this.bore[2]))) ** 2;
  }
}
