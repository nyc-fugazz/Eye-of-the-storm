import { Music, note } from './music.js';
// All sound is synthesised: turboprops, airflow, rain on the hull, wind howl, thunder that arrives late.
export class Audio {
  constructor(phone) { this.phone = phone; try { this.muted = localStorage.getItem('eots:mute') === '1'; this.tuneOff = localStorage.getItem('eots:music') === '0'; } catch { this.muted = false; } }
  /** Call from every tap. Phones only allow sound to begin inside one, and can take it away again after a call or a lock. */
  unlock() {
    // Web sound is silenced by the iPhone's silent mode unless the page says it is playing media.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older iOS: the silent track below does the same job */ }
    if (!this.track && this.phone && !navigator.audioSession) { const n = 4000, v = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
      const a = this.track = document.createElement('audio'); a.loop = true; a.setAttribute('playsinline', ''); a.src = URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' })); }
    if (!this.muted && this.track?.paused) this.track.play().catch(() => {});
    this.start(); const c = this.ctx; if (c && c.state !== 'running') c.resume().catch(() => {});
  }
  mute(v) { this.muted = v; try { localStorage.setItem('eots:mute', v ? '1' : '0'); } catch { /* private browsing */ } if (v) this.track?.pause(); else this.unlock(); }
  tune(on) { this.tuneOff = !on; try { localStorage.setItem('eots:music', on ? '1' : '0'); } catch { /* private browsing */ } if (on) this.unlock(); }
  start() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(); c.resume?.();
    const out = this.out = c.createDynamicsCompressor(); this.master = c.createGain(); this.master.gain.value = 0; this.tone = c.createBiquadFilter(); this.tone.type = 'lowpass'; this.tone.frequency.value = 16000;
    // Phone speakers cannot move air below about 200 Hz, so spend the headroom where they can be heard.
    const lim = this.mix = c.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12; lim.connect(this.master);
    if (this.phone) { const cut = c.createBiquadFilter(), lift = c.createBiquadFilter(); cut.type = 'highpass'; cut.frequency.value = 130; lift.type = 'highshelf'; lift.frequency.value = 420; lift.gain.value = 7; this.tone.connect(cut).connect(lift).connect(lim); } else this.tone.connect(lim);
    this.duck = c.createGain(); out.connect(this.duck).connect(this.tone); this.master.connect(c.destination);
    const len = c.sampleRate * 3, b = this.noise = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const hiss = (type, f, q, g) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const F = c.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const G = c.createGain(); G.gain.value = g; s.connect(F).connect(G).connect(out); s.start(0, Math.random() * 2); return { F, G }; };
    this.wind = hiss('bandpass', 420, .6, .16); this.rain = hiss('highpass', 3200, .4, .035); this.rumble = hiss('lowpass', 95, .8, .5); this.howl = [hiss('bandpass', 310, 14, 0), hiss('bandpass', 470, 18, 0)];
    this.eng = []; const eg = this.engGain = c.createGain(), ef = this.engF = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 330; eg.gain.value = .15; ef.connect(eg).connect(out);
    for (const [f, t] of [[68, 'sawtooth'], [68.7, 'sawtooth'], [136.4, 'triangle'], [34.1, 'sine']]) { const o = c.createOscillator(); o.type = t; o.frequency.value = f; const g = c.createGain(); g.gain.value = t === 'sine' ? .8 : .33; o.connect(g).connect(ef); o.start(); this.eng.push([o, f]); }
    // Propeller rasp: upper harmonics that beat against each other, which is what makes four turboprops recognisable on a small speaker
    this.rasp = c.createBiquadFilter(); this.rasp.type = 'bandpass'; this.rasp.frequency.value = 720; this.rasp.Q.value = .7; this.raspG = c.createGain(); this.raspG.gain.value = 0; this.rasp.connect(this.raspG).connect(out);
    for (const f of [204.3, 206.1, 273.2, 409.7]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const g = c.createGain(); g.gain.value = .25; o.connect(g).connect(this.rasp); o.start(); this.eng.push([o, f]); }
    this.music = new Music(c, lim, this.noise, this.phone);
    this.alarm = c.createOscillator(); this.alarm.type = 'square'; this.alarm.frequency.value = 860; this.alarmG = c.createGain(); this.alarmG.gain.value = 0; this.alarm.connect(this.alarmG).connect(out); this.alarm.start();
  }
  update(s) { // speed01, boost, turn, rain, wind (m/s), eye, hull, engines, live
    if (!this.ctx) return; const t = this.ctx.currentTime, p = (a, v, k = .18) => a.setTargetAtTime(v, t, k), W = Math.min(1, s.wind / 78);
    const sick = (4 - s.engines) * .06; for (const [o, f] of this.eng) p(o.frequency, f * (1 + s.boost * .2 - sick)); p(this.engF.frequency, 420 + s.boost * 520); p(this.raspG.gain, (.10 + s.boost * .12) * s.live); p(this.rasp.frequency, 680 + s.boost * 520); p(this.engGain.gain, (.14 + s.boost * .07) * s.live);
    p(this.wind.F.frequency, 380 + s.speed01 * 620 + W * 350); p(this.wind.G.gain, .15 + s.speed01 * .22 + W * .32 + Math.abs(s.turn) * .09); p(this.rain.G.gain, .008 + s.rain * .075 + (s.surf ?? 0) * .06); p(this.rumble.G.gain, .3 + W * .7 + (s.surf ?? 0) * 1.1);
    this.howl.forEach((h, i) => { p(h.G.gain, W * W * 1.5 * (.6 + .4 * Math.sin(t * (.7 + i * .5)))); p(h.F.frequency, (i ? 470 : 310) * (1 + .22 * Math.sin(t * (.43 + i * .3)) + W * .3)); });
    p(this.tone.frequency, s.eye > .5 ? 2600 : 16000, .8); p(this.master.gain, this.muted ? 0 : s.eye > .5 ? .42 : .8, this.muted ? .04 : .8);
    // The storm steps back a little so the band can be heard over it
    p(this.duck.gain, this.tuneOff ? 1 : .68, .5); const M = this.music; M.volume(this.tuneOff || this.muted ? 0 : s.score ?? .8, .35); if (!this.tuneOff && !this.muted && this.ctx.state === 'running') M.update(s.level ?? .3);
    p(this.alarmG.gain, s.hull < 25 && s.live && t % 1.1 < .16 ? .035 : 0, .01);
  }
  hit(type, f0, f1, dur, vol, delay = 0) {
    const c = this.ctx; if (!c || c.state !== 'running') return; const t = c.currentTime + delay, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; F.type = type; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + dur); s.connect(F).connect(g).connect(this.out); s.start(t, Math.random() * 2); s.stop(t + dur + .05);
  }
  thump(k) { this.hit('lowpass', 700, 50, .5, .9 * Math.min(1.5, k)); this.hit('bandpass', 2400, 900, .12, .25 * k); }
  glass(d) { const v = Math.max(0, 1 - d / 1500) * .22; if (v > .02) { this.hit('highpass', 4200, 6500, .5, v, d / 900); this.hit('lowpass', 300, 60, .7, v * 2, d / 900); } }
  arc(d) { const v = Math.max(.08, 1 - d / 3500); this.hit('lowpass', 420, 45, 1.6, v * .9, d / 700); this.hit('bandpass', 1900, 1200, .9, v * .12, d / 700); }
  crash(d) { const v = Math.max(0, 1 - d / 1800); if (v > .05 && (this.ctx?.currentTime ?? 0) > (this.crashT ?? 0)) { this.crashT = this.ctx.currentTime + .35; this.hit('lowpass', 900, 90, 2.4, v * .8, d / 700); this.hit('highpass', 1800, 900, 1.8, v * .12, d / 700 + .1); } }
  chime(k = 0) { const c = this.ctx; if (!c || c.state !== 'running') return; [0, 1].forEach((i) => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .09; o.type = 'sine'; o.frequency.value = (i ? 990 : 660) * (1 + k * .12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .01); g.gain.exponentialRampToValueAtTime(.0004, t + .5); o.connect(g).connect(this.out); o.start(t); o.stop(t + .55); }); }
  tone1(type, f, t, dur, vol, f2) { const c = this.ctx; if (!c || c.state !== 'running') return; const o = c.createOscillator(), g = c.createGain(), at = c.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .006); g.gain.exponentialRampToValueAtTime(.0004, at + dur); o.connect(g).connect(this.mix); o.start(at); o.stop(at + dur + .02); }
  key(d) { const m = this.music; return 440 * 2 ** ((note((m?.theme.root ?? 50) + 24, d) - 69) / 12); }
  /** Balloons climb the scale of whatever is playing, so a full string is a run in key. */
  pluck(n) { const d = [0, 2, 4, 6, 7, 9, 11, 13, 14, 16, 18][Math.min(10, n)]; this.tone1('triangle', this.key(d), 0, .34, .2); this.tone1('sine', this.key(d) * 2, 0, .2, .09); }
  ring(clean) { for (const [i, d] of (clean ? [0, 4, 7, 11] : [0, 2]).entries()) this.tone1('triangle', this.key(d), i * .055, .5, .17); this.hit('highpass', 5000, 9000, .5, .16); }
  surge() { this.tone1('sawtooth', this.key(-7), 0, .9, .13, this.key(7)); this.hit('bandpass', 400, 6000, .9, .4); for (const [i, d] of [0, 4, 7].entries()) this.tone1('square', this.key(d), .5 + i * .06, .5, .06); }
  whoosh() { this.hit('bandpass', 1600, 260, .5, .55); }
  shutter() { this.hit('highpass', 3500, 3000, .035, .4); this.hit('highpass', 2500, 2200, .05, .35, .07); }
  squelch() { this.hit('bandpass', 2100, 2300, .09, .16); this.hit('bandpass', 1500, 1500, .05, .12, .13); }
  release() { this.hit('bandpass', 900, 300, .22, .5); this.hit('highpass', 2500, 1200, .9, .2, .15); }
  thunder(dist, bolt) {
    const c = this.ctx; if (!c || c.state !== 'running') return; const t = c.currentTime + Math.min(dist / 343, 11), near = Math.max(0, 1 - dist / 4500), dur = 3 + Math.random() * 3.5;
    const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(120 + near * near * 2600, t); f.frequency.exponentialRampToValueAtTime(65, t + .5 + dur * .5);
    const g = c.createGain(), v = (bolt ? 1.5 : .85) * (.3 + near * .9); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03 + (1 - near) * .35);
    for (let k = .4; k < dur; k += .35 + Math.random() * .4) g.gain.linearRampToValueAtTime(v * (.25 + Math.random() * .7) * (1 - k / dur), t + k); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 2); s.stop(t + dur + .1);
  }
  pause(v) { if (this.ctx) v ? this.ctx.suspend() : this.ctx.resume().catch(() => {}); if (v) this.track?.pause(); else if (!this.muted) this.track?.play().catch(() => {}); }
}
