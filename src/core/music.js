// The score, played live. Every storm has its own key, tempo and tune; how much of the band is playing follows the danger.
// Layers, quietest first: pad, arpeggio, bass, drums, gallop guitars, lead, choir hits. Changes land on bar lines, so a drop feels like a drop.
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
/** Scale degree to MIDI note. 7 is the octave. */
export const note = (root, d) => root + 12 * Math.floor(d / 7) + MINOR[((d % 7) + 7) % 7];
// Tunes: eight bars of [scale degree, length in sixteenths], each written over its own chords.
const TUNES = {
  heroic: { chords: [0, 5, 2, 6], lead: [[[4, 6], [4, 2], [7, 4], [6, 4]], [[5, 6], [4, 2], [2, 8]], [[4, 6], [4, 2], [6, 4], [8, 4]], [[8, 6], [6, 2], [8, 8]], [[7, 6], [8, 2], [9, 4], [7, 4]], [[9, 6], [8, 2], [7, 8]], [[9, 6], [11, 2], [9, 4], [8, 4]], [[8, 6], [6, 2], [8, 8]]] },
  soaring: { chords: [0, 2, 6, 5], lead: [[[2, 4], [4, 4], [7, 8]], [[6, 6], [4, 2], [4, 8]], [[3, 4], [6, 4], [8, 8]], [[7, 6], [5, 2], [5, 8]], [[9, 4], [7, 4], [9, 4], [11, 4]], [[11, 6], [9, 2], [9, 8]], [[8, 6], [10, 2], [8, 4], [6, 4]], [[7, 6], [9, 2], [12, 8]]] },
  driving: { chords: [0, 0, 5, 6], lead: [[[7, 3], [7, 3], [6, 2], [7, 4], [4, 4]], [[7, 3], [7, 3], [9, 2], [8, 4], [7, 4]], [[9, 3], [9, 3], [7, 2], [5, 8]], [[8, 3], [8, 3], [10, 2], [8, 8]], [[11, 3], [9, 3], [7, 2], [9, 4], [7, 4]], [[11, 3], [9, 3], [7, 2], [4, 8]], [[12, 3], [9, 3], [7, 2], [9, 8]], [[10, 3], [8, 3], [6, 2], [8, 8]]] },
};
export const THEMES = {
  hurricane: { root: 50, bpm: 146, tune: 'heroic' }, tornado: { root: 52, bpm: 156, tune: 'driving' }, blizzard: { root: 54, bpm: 138, tune: 'soaring' },
  dust: { root: 48, bpm: 148, tune: 'driving' }, derecho: { root: 45, bpm: 152, tune: 'heroic' }, supercell: { root: 55, bpm: 150, tune: 'soaring' },
};
export { TUNES };
const GALLOP = 'x.xxx.xxx.xxx.xx', ARP = [0, 2, 4, 7, 4, 2, 9, 7, 0, 2, 4, 7, 11, 9, 7, 4], KICK = 'x...x...x...x...', KICK2 = 'x..xx...x.x.x..x';

export class Music {
  constructor(c, dest, noise, phone = false) {
    Object.assign(this, { c, noise, level: .3, bar: 0, step: 0, next: 0, theme: THEMES.hurricane, want: null, L: .3 });
    const G = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.bus = c.createGain(); this.bus.gain.value = 0; const cut = c.createBiquadFilter(), air = c.createBiquadFilter(); cut.type = 'highpass'; cut.frequency.value = phone ? 115 : 34; air.type = 'highshelf'; air.frequency.value = 2200; air.gain.value = 4; this.bus.connect(cut).connect(air).connect(dest); this.pump = G(1, this.bus); // everything but the drums ducks under the kick
    // A short hall, and a dotted-eighth echo for the arpeggio and lead
    const len = c.sampleRate * 1.6 | 0, ir = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    const hall = c.createConvolver(); hall.buffer = ir; hall.connect(G(.32, this.bus)); this.send = G(.5, hall);
    this.echo = c.createDelay(1); this.echo.delayTime.value = .3; const fb = G(.34, this.echo); this.echo.connect(fb); this.echo.connect(G(.5, this.pump)); this.echo.connect(this.send);
    // Guitars: saws driven hard into a soft clipper, then a cabinet
    const drive = c.createWaveShaper(), curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) curve[i] = Math.tanh((i / 511.5 - 1) * 7); drive.curve = curve; const cab = c.createBiquadFilter(), low = c.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = 3400; low.type = 'highpass'; low.frequency.value = 130; drive.connect(cab).connect(low).connect(G(.2, this.pump)); this.gtr = drive;
  }
  /** Swells or fades the whole band. */
  volume(v, k = .5) { this.bus.gain.setTargetAtTime(v, this.c.currentTime, k); }
  play(id) { const t = THEMES[id] ?? THEMES.hurricane; if (t !== this.theme) this.want = t; }
  restart() { this.bar = this.step = 0; this.next = Math.max(this.next, this.c.currentTime + .05); if (this.want) { this.theme = this.want; this.want = null; } }
  osc(type, f, t, dur, vol, to, { a = .005, r = .08, det = 0, cut = 0, cut2 = 0, q = 1 } = {}) {
    const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0, t + dur + r);
    if (cut) { const F = c.createBiquadFilter(); F.type = 'lowpass'; F.Q.value = q; F.frequency.setValueAtTime(cut, t); F.frequency.exponentialRampToValueAtTime(cut2 || cut, t + dur); o.connect(F).connect(g); } else o.connect(g);
    for (const d of [].concat(to)) g.connect(d); o.start(t); o.stop(t + dur + r + .02); return o;
  }
  hiss(type, f, t, dur, vol, to = this.bus) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; F.type = type; F.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(F).connect(g).connect(to); s.start(t, Math.random()); s.stop(t + dur + .02); return F; }
  kick(t, v = 1) { const o = this.osc('sine', 170, t, .16, .36 * v, this.bus, { a: .001, r: .1 }); o.frequency.exponentialRampToValueAtTime(46, t + .11); this.hiss('highpass', 2600, t, .03, .34 * v); this.hiss('bandpass', 1100, t, .03, .3 * v); const p = this.pump.gain; p.setValueAtTime(.42, t); p.linearRampToValueAtTime(1, t + .2); }
  snare(t, v = 1) { this.hiss('bandpass', 1900, t, .2, .8 * v); this.hiss('highpass', 5200, t, .14, .42 * v); this.osc('triangle', 210, t, .07, .26 * v, this.bus, { a: .001 }).frequency.exponentialRampToValueAtTime(140, t + .07); this.hiss('bandpass', 1500, t, .1, .22 * v, this.send); }
  tom(t, f, v) { this.osc('sine', f, t, .2, .42 * v, [this.bus, this.send], { a: .001, r: .1 }).frequency.exponentialRampToValueAtTime(f * .55, t + .2); }
  /** Call every frame. Schedules a little ahead of the clock, so a slow frame never drops a beat. */
  update(level, ahead = .35) {
    this.level = level; const now = this.c.currentTime; if (this.next < now) { this.next = now + .06; }
    while (this.next < now + ahead) { this.sixteenth(this.next); this.next += 15 / this.theme.bpm; if (++this.step === 16) { this.step = 0; this.bar++; } }
  }
  sixteenth(t) {
    const s = this.step;
    if (s === 0) { this.was = this.L; this.L = this.level; if (this.want && this.bar % 2 === 0) { this.theme = this.want; this.want = null; this.bar = 0; } this.echo.delayTime.setTargetAtTime(45 / this.theme.bpm, t, .05); }
    const L = this.L, { root, bpm, tune } = this.theme, T = TUNES[tune], S = 15 / bpm, B = this.bar, chord = T.chords[B % 4], N = (d, o = 0) => hz(note(root, d) + o * 12), D = this.pump, fill = B % 8 === 7 && L > .3;
    // A drop: the bar the danger jumps, everything lands at once
    if (s === 0 && L > .55 && this.was < .45) { this.hiss('highpass', 3500, t, 2.4, .4, this.send); this.hiss('highpass', 5000, t, 1.6, .22); this.osc('sine', 90, t, .9, .5, this.bus, { a: .002, r: .5 }).frequency.exponentialRampToValueAtTime(30, t + .9); }
    if (s === 0) for (const d of [0, 2, 4, 7]) for (const det of [-9, 9]) this.osc('sawtooth', N(chord + d), t, S * 16, (.034 + .016 * (1 - L)), [D, this.send], { a: .12, r: .25, det, cut: 900 + L * 2200, cut2: 1500 + L * 3000 });
    // Arpeggio: always there, brighter with danger
    if (s % (L < .25 ? 2 : 1) === 0) this.osc('square', N(chord + ARP[(s + (B % 2) * 3) % 16], 1), t, S * .7, .062 + .03 * L, [D, this.echo], { a: .003, r: .05, cut: 2200 + L * 4200, cut2: 500, q: 5 });
    if (L > .22) { const oct = s % 4 === 2 ? 1 : 0; if (s % 2 === 0 || L > .6) { this.osc('sawtooth', N(chord - 7 + oct * 7), t, S * .85, .13, D, { a: .003, r: .03, cut: 900 + L * 2200, cut2: 300, q: 4 }); this.osc('square', N(chord - 7 + oct * 7, -1), t, S * .8, .05, D, { a: .003, r: .03, cut: 500, cut2: 200 }); } }
    if (L > .3 && !(fill && s > 11)) { if ((L > .72 ? KICK2 : KICK)[s] === 'x') this.kick(t); }
    if (L > .38 && (s === 4 || s === 12) && !(fill && s > 7)) this.snare(t);
    if (L > .34) { if (s % 4 === 2) this.hiss('highpass', 7500, t, .11, .3); if (L > .5) this.hiss('highpass', 9000, t, .03, s % 2 ? .11 : .2); }
    if (fill) { if (s >= 8) this.snare(t, .4 + (s - 8) * .07); if (s >= 12) this.tom(t, [190, 160, 130, 100][s - 12], 1); }
    if (s === 0 && B % 8 === 0 && L > .4) this.hiss('highpass', 4200, t, 1.7, .26);
    if (B % 8 === 6 && s === 0 && L > .35) { const F = this.hiss('bandpass', 500, t, S * 32, .001); F.frequency.exponentialRampToValueAtTime(7000, t + S * 31); this.riser(t, S * 32); }
    if (L > .58 && GALLOP[s] === 'x') for (const d of [0, 4, 7]) this.osc('sawtooth', N(chord - 7 + d), t, S * (s % 4 === 0 ? 1.1 : .6), .16, this.gtr, { a: .002, r: .02, det: d });
    // The tune: second half of every sixteen bars, or straight through when it is really bad
    const on = L > .45 && (B % 16 >= 8 || L > .75); if (on) { let p = 0; for (const [d, len] of T.lead[B % 8]) { if (p === s) { for (const det of [-11, 0, 11]) this.osc('sawtooth', N(d, 1), t, S * len * .92, .125, [D, this.echo, this.send], { a: .012, r: .09, det, cut: 6500, cut2: 3600 }); if (L > .75) this.osc('square', N(d), t, S * len * .9, .07, D, { a: .01, cut: 2400 }); } p += len; } }
    if (L > .8 && (s === 0 || s === 6 || s === 12)) for (const d of [0, 2, 4]) this.osc('sawtooth', N(chord + d), t, S * 1.8, .1, [D, this.send], { a: .01, r: .12, cut: 3000, cut2: 900 });
  }
  riser(t, dur) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; F.type = 'bandpass'; F.Q.value = 2; F.frequency.setValueAtTime(400, t); F.frequency.exponentialRampToValueAtTime(8000, t + dur); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.16, t + dur * .97); g.gain.linearRampToValueAtTime(0, t + dur); s.connect(F).connect(g).connect(this.bus); s.start(t); s.stop(t + dur + .02); }
  /** Four notes home, or a fall. */
  sting(won) { const t = this.c.currentTime + .05, r = this.theme.root, S = 15 / this.theme.bpm; (won ? [[0, 0], [4, 2], [7, 4], [9, 6], [11, 8]] : [[4, 0], [2, 3], [0, 6], [-3, 10]]).forEach(([d, at], i, A) => { for (const o of won ? [0, 1] : [0]) for (const det of [-8, 8]) this.osc('sawtooth', hz(note(r, d) + (won ? 0 : -12) + o * 12), t + at * S, i === A.length - 1 ? 1.6 : S * 2, .07, [this.bus, this.send, this.echo], { a: .008, r: .3, det, cut: won ? 4500 : 1400, cut2: 1200 }); }); }
}
