// CPU copy of the swell in render/env.js, so the plane can skim real wave crests.
const WV = [[.18, -.98, 264, .33], [-.36, -.93, 151, .25], [.55, -.83, 83, .19], [-.1, -.99, 52, .12], [.8, -.6, 33, .075], [-.7, -.71, 21, .045]];
export class Sea {
  constructor(city) { const g = city.meta.shoreGrid; Object.assign(this, { g, d: city.shore, x0: city.meta.bounds[0], z0: city.meta.bounds[2], amp: 1, level: 0, bore: [9e4, 0, 160, 0], t: 0, core: [0, 0] }); }
  shore(x, z) { const g = this.g, i = Math.floor((x - this.x0) / g.cell), j = Math.floor((z - this.z0) / g.cell); return i < 0 || j < 0 || i >= g.w || j >= g.h ? 255 : this.d[j * g.w + i]; }
  height(x, z) {
    const s = Math.min(1, Math.max(0, (this.shore(x, z) - 8) / 207)), a = this.amp * (.05 + .95 * s * s * (3 - 2 * s)); let y = this.level + (z > this.bore[0] ? this.bore[3] : 0);
    WV.forEach(([dx, dz, L, w], i) => { const k = 6.28318 / L; y += w * a * Math.sin(k * (dx * x + dz * z) - Math.sqrt(9.81 * k) * this.t * 1.15 + i * 1.7); });
    return y + this.bore[1] / Math.cosh(Math.max(-6, Math.min(6, (z - this.bore[0]) / this.bore[2]))) ** 2;
  }
}
