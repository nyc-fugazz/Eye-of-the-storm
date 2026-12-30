// Haboob: a kilometre-high wall of dust rolls off New Jersey, swallows the river, then the city. Stylised for New York.
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const N = [0.94, 0.34], S0 = -900, SPEED = 15, core = { x: 0, z: 0 };
export default {
  id: 'dust', name: 'Dust storm', tagline: 'A wall of dust a mile high is about to eat the skyline.', category: 'Haboob', coreName: 'Heart of the wall',
  core, normal: N, front: S0, start: { x: -950, y: 260, z: 7900, heading: -0.1 },
  coreRadius: 420, escapeRadius: 3300, wallAt: 2300,
  cloudBase: 900, cloudTop: 1500, cloudFloor: -60, cloudDensity: 0.013, cloudRange: 1900, wallMode: true, visibility: 9000, exposure: .92, clearSky: .9,
  lightDir: [0.80, 0.24, 0.50], spin: 0, reach: [0, 420], damage: .42, build: 60, blackout: .8, push: .3, wearRate: .95, fall: .8, surge: .1, waves: 2.2, precip: 'dust', dustTint: [1.55, .92, .5],
  colors: { hazeCold: [0.22, 0.2, 0.175], hazeWarm: [0.62, 0.42, 0.22], zenith: [0.05, 0.08, 0.13], cloudLight: [0.25, 0.22, 0.19], flash: [1.0, 0.82, 0.66], sun: [1.75, 1.12, 0.62] },
  lightning: { every: [3, 9], boltShare: 0.25, landmarkShare: 0.2 }, arcs: 1,
  jobs: { core: { name: 'Into the wall', line: 'Fly blind to the heart of it, drop the probe, and find daylight again.' } },
  reset() { this.front = S0; this.tick(0, 0, {}); },
  tick(dt, t, m) { this.front = S0 + SPEED * t; const s = this.front - 1500, z = -1900; core.z = z + s * N[1] * .4; core.x = (s - N[1] * core.z) / N[0]; },
  sample(x, y, z, t, o) {
    const d = x * N[0] + z * N[1] - this.front, r = Math.hypot(x - core.x, z - core.z) + 1, top = 1 - sm(1000, 1450, y), ins = sm(90, -160, d) * top, deep = sm(-250, -900, d) * top, gust = 1 + .2 * Math.sin(t * 1.1 + z * .002), out = sm(1500, 0, d);
    const v = (7 + 16 * out + 14 * ins + 6 * deep) * gust; o.wx = N[0] * v + Math.sin(z * .004 + t * .4) * 7 * ins; o.wz = N[1] * v + Math.cos(x * .004 + t * .3) * 7 * ins; o.up = sm(260, 0, Math.abs(d)) * 9; o.wall = ins; o.band = 0; o.eye = 0; o.clear = 1 - ins; o.wind = v * 1.35;
    o.rain = ins * 1.25 + sm(500, 0, d) * .25; o.turb = .15 + out * .2 + ins * .8 + deep * .35; o.haze = 1; o.light = 1 - ins * .28 - deep * .22; o.damage = ins * .7; o.debris = ins * .5; o.pressure = 1008 - 9 * ins - 6 * sm(1500, 200, r); o.core = r; o.roar = sm(900, 0, Math.abs(d)) * .5; return o;
  },
  glsl: /* glsl */`
    float ahead(vec2 p){ return dot(p,uFront.xy)-uFront.z; }
    float stormHaze(vec3 p){ return .35+1.6*smoothstep(700.,0.,ahead(p.xz))*exp(-max(p.y,0.)/90.); }
    // The face: billows that roll upward and outward, with a nose low down and a ragged top
    vec3 stormCloud(vec3 p,float h){
      float d=ahead(p.xz); if(d>520.) return vec3(0.); vec3 q=p; q.xz-=uFront.xy*uFront.z; q.y-=uTime*13.; q.xz-=uFront.xy*uTime*5.;
      float a=texture(uNoise3,q/vec3(1250.,900.,1250.)).r, b=texture(uNoise3,q/vec3(430.,360.,430.)+.37).g, c=texture(uNoise3,q/vec3(170.,150.,170.)).g; float y=max(p.y,0.), nose=150.*exp(-pow((y-170.)/210.,2.))-pow(y/1350.,2.)*330.;
      float e=d-nose-(a-.5)*560.-(b-.5)*210.-(c-.5)*60.; float top=1.-smoothstep(-150.,60.,y-1190.-(texture2D(uNoise2,vec2(dot(p.xz,vec2(-uFront.y,uFront.x))/5200.+uTime*.002,.2)).a-.5)*520.-(b-.5)*190.);
      return vec3(smoothstep(18.,-46.,e)*top*mix(1.7,.2,smoothstep(-120.,-620.,e))*(.55+.9*b),-1.6,-520.); }
    float stormSkip(vec3 ro,vec3 rd){ float s=ahead(ro.xz)-500.; if(s<=0.) return 0.; float k=-dot(rd.xz,uFront.xy); return k<1e-3?1e6:s/k; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,
  radio: {
    start: 'That brown line over Jersey is not haze. That is the wall. It is moving at you.', dark: 'It is on the river. Midtown is next.', wall: 'Going in. You will lose sight of everything. Fly the marker.', inwall: 'Dust in the intakes. Get this done fast.',
    probe: 'Probe is away. Reading static charge off the scale.', out: 'Got it. Turn for daylight. East, go east.', outwall: 'Still in it. Keep going.', done: 'Blue sky. You are out.', struck: 'Static discharge! Instruments are jumping!',
  },
};
