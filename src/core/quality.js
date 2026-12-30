// Two tiers, picked automatically. Add ?q=ultra or ?q=mobile to the link to force one.
const TIERS = {
  ultra: { name: 'Ultra', msaa: 4, volScale: .5, cloudSteps: 44, hazeSteps: 14, rain: 13000, streetLights: 1, cityFar: 9500, water: [220, 150], props: 1.5, reach: 1, debris: 520, bursts: 22, puffs: 260, funnelSteps: 26, scale: [.6, 1.5], start: 1.15, budget: [17.6, 21] },
  mobile: { name: 'Mobile', msaa: 2, volScale: .34, cloudSteps: 22, hazeSteps: 9, rain: 5200, streetLights: .7, cityFar: 7000, water: [120, 96], props: 1, reach: 1, debris: 220, bursts: 12, puffs: 130, funnelSteps: 14, scale: [.75, 1.7], start: 1.25, budget: [19, 37] },
};
export function pickQuality() {
  const q = new URLSearchParams(location.search).get('q');
  const phone = matchMedia('(pointer: coarse)').matches || /iPhone|iPad|Android/i.test(navigator.userAgent);
  const t = { ...TIERS[q] ?? TIERS[phone ? 'mobile' : 'ultra'], uPx: { value: 800 } };
  t.ratio = Math.min(t.start, Math.max(1, window.devicePixelRatio)); return t;
}
/** Nudges render resolution so the frame rate holds. */
export class Governor {
  constructor(q, apply) { Object.assign(this, { q, apply, sum: 0, n: 0, hold: 2, fps: 0 }); }
  tick(ms) {
    if (ms > 250) return; this.sum += ms; this.n++;
    if (this.sum < 900) return;
    const avg = this.sum / this.n, [good, bad] = this.q.budget, [lo, hi] = this.q.scale; this.fps = Math.round(1000 / avg); this.sum = this.n = 0;
    if (this.hold-- > 0) return; const max = Math.min(hi, window.devicePixelRatio || 1); let r = this.q.ratio;
    if (avg > bad && r > lo) { r = Math.max(lo, r * .87); this.ceil = r * 1.05; } else if (avg < good && r < Math.min(max, this.ceil ?? 9)) r = Math.min(max, r * 1.06);
    if (Math.abs(r - this.q.ratio) > .01) { this.q.ratio = r; this.hold = 2; this.apply(); }
  }
}
