// Supercell tornado: comes off New Jersey, runs up the Hudson as a waterspout, then cuts across Midtown.
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const TRACK = [[-2500, 5300], [-1700, 5000], [-1150, 4400], [-860, 3700], [-640, 2700], [-360, 1500], [-80, 350], [620, -420], [1800, -1100], [3100, -2100], [4400, -3300]], SPEED = 27, CORE_R = 120, VMAX = 98;
// Smooth curve through the track, resampled every 20 m so speed stays constant.
const PATH = (() => {
  const P = [], n = TRACK.length, g = (i) => TRACK[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 40; k++) { const t = k / 40, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; P.push([0, 1].map((q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); }
  const out = [P[0]]; let left = 20; for (let i = 1; i < P.length; i++) { let [x, z] = P[i - 1]; const [X, Z] = P[i]; let L = Math.hypot(X - x, Z - z); while (L >= left) { x += (X - x) * left / L; z += (Z - z) * left / L; out.push([x, z]); L -= left; left = 20; } left -= L; } return out;
})();
/** Forecast position at mission time t: the track without the wobble, as a chase crew would call it. */
const track = (t, o = {}) => { const f = Math.min(PATH.length - 1.001, Math.max(0, t * SPEED / 20)), i = Math.floor(f), k = f - i, a = PATH[i], b = PATH[i + 1]; o.x = a[0] + (b[0] - a[0]) * k; o.z = a[1] + (b[1] - a[1]) * k; return o; };
const core = track(0);

export default {
  id: 'tornado', name: 'Tornado', tagline: 'A wedge is coming up the Hudson. Get in front of it.', category: 'EF4', coreName: 'Tornado',
  core, track, start: { x: -900, y: 230, z: 8500, heading: -0.12 },
  coreRadius: 330, escapeRadius: 2900, wallAt: 1900, dropShot: 4.5,
  cloudBase: 640, cloudTop: 3300, cloudFloor: 300, cloudDensity: 0.02, funnel: 520, visibility: 7600, exposure: 1.12,
  lightDir: [-0.62, 0.13, -0.78], spin: -0.055, reach: [170, 640], trail: true, build: 60, blackout: .55, push: .27, wearRate: 1.5, quake: 1,
  colors: { hazeCold: [0.062, 0.082, 0.078], hazeWarm: [0.62, 0.47, 0.25], zenith: [0.016, 0.026, 0.026], cloudLight: [0.17, 0.215, 0.205], flash: [0.78, 0.82, 1.0] },
  lightning: { every: [1.4, 5], boltShare: 0.5, landmarkShare: 0.3 }, arcs: 1, waves: 4.2, surge: .3, precip: 'rain',
  reset() { track(0, core); this.land = 0; },
  jobs: { core: { name: 'Into the funnel', line: 'Chase it into Midtown and put a probe inside it.', offset: 128 } },
  tick(dt, t, m) { t += m.offset ?? 0; track(t, core); core.x += Math.sin(t * .31) * 42 + Math.sin(t * .83) * 16; core.z += Math.cos(t * .27) * 30; const wet = m.sea.shore(core.x, core.z) > 6; this.land += ((wet ? 0 : 1) - this.land) * Math.min(1, dt * 1.2); },
  sample(x, y, z, t, o) {
    const dx = x - core.x, dz = z - core.z, r = Math.hypot(dx, dz) + 1, v = r < CORE_R ? VMAX * r / CORE_R : VMAX * Math.pow(CORE_R / r, .74), meso = 17 * sm(5200, 900, r), V = v + meso * .6, near = sm(1000, 170, r);
    const rainy = sm(300, 1500, dx * .75 - dz * .66) * (1 - sm(2600, 4200, r)), hail = sm(900, 1700, dx * .8 - dz * .6) * (1 - sm(1900, 2800, r));
    o.wx = V * (dz / r - .34 * dx / r) + 7; o.wz = V * (-dx / r - .34 * dz / r) - 5; o.up = near * 11; o.wall = near * .8; o.band = rainy; o.eye = 0; o.wind = V + 7;
    o.rain = .16 + rainy * 1.1 + near * .35; o.turb = .3 + rainy * .3 + near * 1.75; o.haze = 1; o.light = 1 - rainy * .16 - near * .12; o.damage = near; o.debris = sm(1500, 260, r) * (1 - sm(300, 900, y)); o.hail = hail * .5; o.roar = sm(2600, 200, r);
    o.pressure = 1001 - 12 * sm(5000, 800, r) - 88 / (1 + Math.pow(r / CORE_R, 2)); o.core = r; return o;
  },
  glsl: /* glsl */`
    float rainy(vec2 d){ float r=length(d); return smoothstep(300.,1500.,dot(d,vec2(.75,-.66)))*(1.-smoothstep(2600.,4200.,r)); }
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float r=length(d); return .32+4.2*rainy(d)+2.6*exp(-r/330.)*exp(-max(p.y,0.)/120.); }
    vec3 stormCloud(vec3 p,float h){
      vec2 d=p.xz-uCore.xy; float r=length(d)+1., a=atan(d.y,d.x);
      // Rotating wall cloud: a lowered, ribbed collar around the funnel
      float w=exp(-r*r/6.2e5), rib=sin(r/64.+a*2.+uTime*.22)*.5+.5;
      float slot=smoothstep(.35,.95,sin(a+log(r)*1.7+.6))*smoothstep(520.,900.,r)*(1.-smoothstep(1900.,3000.,r)); // the clear slot wrapping in behind
      return vec3((1.+w*3.4)*(1.-.88*slot),mix(.30,0.,smoothstep(4200.,900.,r)),mix(690.,400.,w)-rib*(24.+34.*w)*smoothstep(3000.,500.,r));
    }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    // rgb: light leaving the funnel, a: density per metre
    vec4 stormFunnel(vec3 p){
      float y=max(p.y,0.), k=clamp(y/600.,0.,1.25); vec2 c=uCore.xy+vec2(sin(y/210.+uTime*.55),cos(y/250.+uTime*.41))*26.*k+vec2(70.,-85.)*k*k;
      vec2 d=p.xz-c; float r=length(d), a=atan(d.y,d.x)*.159155;
      float t1=texture2D(uNoise2,vec2(a*2.+uTime*.30+y/760.,y/640.-uTime*.03)).a, t2=texture2D(uNoise2,vec2(a*5.+uTime*.85+y/260.,y/230.-uTime*.11)).a;
      float R=mix(82.,370.,pow(k,2.1))+22.*exp(-k*10.), e=r-R*(.72+.42*t1+.2*t2), body=smoothstep(10.,-26.,e)*(1.-smoothstep(430.,640.,y+90.*(t2-.5)));
      // Debris cloud at the foot: spray over water, torn-up city over land
      float hb=y/(150.+70.*uCore.w), Rb=(215.+90.*uCore.w)*(.75+.6*t1); float deb=smoothstep(Rb,Rb*.3,r)*exp(-hb*hb*1.3)*(.25+1.3*t2);
      float lit=dot(d/max(r,1.),normalize(uSun.xz))*.5+.5, inn=smoothstep(0.,-55.,e);
      vec3 col=(uHazeCold*(.5+.35*k)+uCloudLight*.2*k*k+uHazeWarm*pow(lit,2.2)*.62)*(.55+.75*t2)*mix(1.,.5,inn);
      vec3 dust=mix(uCloudLight*1.25+uHazeWarm*.25,vec3(.105,.085,.062)*(1.+uCloudLight*2.)+uHazeWarm*.12*lit,uCore.w)*(.55+.8*t1);
      float A=.055*body, B=.024*deb; return vec4((col*A+dust*B)/(A+B+1e-6),A+B);
    }
  `,
  radio: {
    start: 'Tornado on the ground in Jersey City. It is coming to the river.', band: 'You are in the rain. Hail in here too. Get out of it.', dark: 'It is on the water now. It is not slowing down.',
    wall: 'There it is. That is a big wedge. Do not let it get behind you.', inwall: 'Inflow has you! Fight it!', probe: 'Probe is in! It is going right up the funnel!', out: 'That is the first one ever from inside. Now go. Go!', outwall: 'It is pulling you round. Full power.', done: 'You are clear of it. Unbelievable flying.', struck: 'You took a strike. You still have me?',
  },
};
