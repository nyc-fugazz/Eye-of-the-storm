// All sound is synthesised: four turboprops, airflow, rain on the hull, and thunder that arrives late.
export class Audio {
  start() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(); c.resume?.();
    const out = this.out = c.createDynamicsCompressor(); this.master = c.createGain(); this.master.gain.value = 0; out.connect(this.master).connect(c.destination);
    this.master.gain.linearRampToValueAtTime(.8, c.currentTime + 2.5);
    const len = c.sampleRate * 3, b = this.noise = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const hiss = (type, f, q, g) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const F = c.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const G = c.createGain(); G.gain.value = g; s.connect(F).connect(G).connect(out); s.start(0, Math.random() * 2); return { F, G }; };
    this.wind = hiss('bandpass', 420, .6, .16); this.rain = hiss('highpass', 3200, .4, .035); this.rumble = hiss('lowpass', 95, .8, .5);
    this.eng = []; const eg = this.engGain = c.createGain(), ef = this.engF = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 330; eg.gain.value = .15; ef.connect(eg).connect(out);
    for (const [f, t] of [[68, 'sawtooth'], [68.7, 'sawtooth'], [136.4, 'triangle'], [34.1, 'sine']]) { const o = c.createOscillator(); o.type = t; o.frequency.value = f; const g = c.createGain(); g.gain.value = t === 'sine' ? .8 : .33; o.connect(g).connect(ef); o.start(); this.eng.push([o, f]); }
  }
  update(speed01, boost, turn, cloud) {
    if (!this.ctx) return; const t = this.ctx.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .18);
    for (const [o, f] of this.eng) s(o.frequency, f * (1 + boost * .2)); s(this.engF.frequency, 320 + boost * 420); s(this.engGain.gain, .14 + boost * .07);
    s(this.wind.F.frequency, 380 + speed01 * 620); s(this.wind.G.gain, .1 + speed01 * .22 + Math.abs(turn) * .09); s(this.rain.G.gain, .03 + cloud * .03);
  }
  thunder(dist, bolt) {
    const c = this.ctx; if (!c || c.state !== 'running') return; const t = c.currentTime + Math.min(dist / 343, 11), near = Math.max(0, 1 - dist / 4500), dur = 3 + Math.random() * 3.5;
    const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(120 + near * near * 2600, t); f.frequency.exponentialRampToValueAtTime(65, t + .5 + dur * .5);
    const g = c.createGain(), v = (bolt ? 1.5 : .85) * (.3 + near * .9); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03 + (1 - near) * .35);
    for (let k = .4; k < dur; k += .35 + Math.random() * .4) g.gain.linearRampToValueAtTime(v * (.25 + Math.random() * .7) * (1 - k / dur), t + k); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 2); s.stop(t + dur + .1);
  }
  pause(v) { if (this.ctx) v ? this.ctx.suspend() : this.ctx.resume(); }
}
