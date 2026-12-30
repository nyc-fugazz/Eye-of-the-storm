// Nor'easter: snow bands that breathe between whiteout and city glow, thundersnow, pack ice on the river, ice on the wings.
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const core = { x: 560, z: -1500 };
export default {
  id: 'blizzard', name: 'Blizzard', tagline: 'Whiteout, thundersnow, and ice on the wings.', category: "Nor'easter", coreName: 'Storm center',
  core, start: { x: -500, y: 250, z: 7600, heading: 0.05 },
  coreRadius: 480, escapeRadius: 5200, wallAt: 4300,
  cloudBase: 520, cloudTop: 2600, cloudFloor: 260, cloudDensity: 0.016, visibility: 2500, exposure: 1.0,
  lightDir: [-0.8, 0.1, 0.35], spin: 0.006, reach: [700, 6400], damage: .62, build: 100, blackout: .62, push: .36, wearRate: .8, fall: 3.2, snow: 1,
  colors: { hazeCold: [0.165, 0.19, 0.228], hazeWarm: [0.33, 0.27, 0.25], zenith: [0.075, 0.09, 0.115], cloudLight: [0.2, 0.235, 0.29], flash: [0.74, 0.7, 1.0] },
  lightning: { every: [2.2, 8], boltShare: 0.3, landmarkShare: 0.5 }, arcs: 1, waves: 1.5, surge: .9, precip: 'snow',
  jobs: { core: { name: 'Into the whiteout', line: 'Cross the thundersnow, drop the probe at the center, get out before the ice wins.' } },
  sample(x, y, z, t, o) {
    const dx = x - core.x, dz = z - core.z, r = Math.hypot(dx, dz) + 1, s = (x * .72 + z * .69) / 1000;
    const band = sm(.35, .95, Math.sin(s * 2.1 - t * .085) * .5 + .5 + .22 * Math.sin(s * 5.3 + t * .06)), wall = sm(3300, 2300, r) * sm(620, 1150, r), eye = sm(900, 420, r), gust = 1 + .22 * Math.sin(t * .8 + s * 3) + .12 * Math.sin(t * 2.3);
    const v = (25 + 9 * band + 17 * wall) * gust * (1 - eye * .75); o.wx = -.74 * v; o.wz = .67 * v; o.wall = wall; o.band = band; o.eye = 0; o.wind = v * 1.25;
    o.rain = .45 + band * .65 + wall * .75 - eye * .3; o.turb = .3 + band * .35 + wall * 1.15; o.haze = 1; o.light = 1 - wall * .12 + eye * .12; o.damage = sm(6400, 900, r) * .7; o.debris = .1 * wall; o.pressure = 1000 - 36 * sm(8000, 300, r); o.core = r; o.ice = (.5 + band * .4 + wall * .75) * (1 - eye); return o;
  },
  glsl: /* glsl */`
    float bandAt(vec2 p){ float s=dot(p,vec2(.72,.69))/1000.; return smoothstep(.35,.95,sin(s*2.1-uTime*.085)*.5+.5+.22*sin(s*5.3+uTime*.06)); }
    float stormHaze(vec3 p){ float r=distance(p.xz,uCore.xy), w=smoothstep(3300.,2300.,r)*smoothstep(620.,1150.,r); return .45+3.0*bandAt(p.xz)+3.8*w+1.8*exp(-max(p.y,0.)/55.)-.3*smoothstep(900.,420.,r); }
    vec3 stormCloud(vec3 p,float h){ float r=distance(p.xz,uCore.xy), w=smoothstep(3500.,2300.,r)*smoothstep(500.,1200.,r); return vec3(1.+w,.16*(1.-w),mix(540.,330.,max(w,bandAt(p.xz)*.6))); }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,
  radio: {
    start: 'You are cleared into the storm. Center is over the Upper West Side.', band: 'Whiteout. Trust the marker, not your eyes.', dark: 'Power is going. Snow is taking the lines down.', wall: 'Thundersnow ahead. If the wings ice up, hit the boost and shake it off.',
    inwall: 'Heaviest band. Keep her moving.', probe: 'Probe is away. Pressure is still falling.', out: 'Got it. Now get south before you are a snowball.', outwall: 'Back through the heavy stuff. Watch the ice.', done: 'You are out of it. Coffee is on.', struck: 'Lightning. In a snowstorm. Of course.',
  },
};
