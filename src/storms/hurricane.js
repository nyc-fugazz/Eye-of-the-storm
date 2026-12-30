// Hurricane: rain bands, a black eyewall, then a calm eye open to the evening sky.
const EYE = 1750, WALL = 3700, OUT = 9500;
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const core = { x: 250, z: -350 };

export default {
  id: 'hurricane',
  name: 'Hurricane',
  tagline: 'Punch through the eyewall. Reach the calm.',
  category: 'Category 4',
  core,
  start: { x: -950, y: 230, z: 9500, heading: 0.1 },
  river: true, coreRadius: 520,          // the probe drops inside this
  escapeRadius: 6200,
  cloudBase: 560, cloudTop: 2900, cloudDensity: 0.017,
  lightDir: [-0.93, 0.15, -0.36],
  spin: 0.017,              // rad/s, cloud rotation about the core
  colors: {
    hazeCold: [0.058, 0.077, 0.09], hazeWarm: [0.40, 0.29, 0.2],
    zenith: [0.017, 0.023, 0.03], cloudLight: [0.17, 0.205, 0.235], flash: [0.72, 0.8, 1.0], sun: [1.5, 0.82, 0.4],
  },
  lightning: { every: [1.1, 5.5], boltShare: 0.45, landmarkShare: 0.35 },
  arcs: 1, waves: 12, surge: 3.1, bore: { z: 8150, speed: 27, height: 24, until: -5200 },
  precip: 'rain',
  /** Weather at a point. Filled into `o` so nothing is allocated per frame. */
  sample(x, y, z, t, o) {
    const dx = x - core.x, dz = z - core.z, r = Math.hypot(dx, dz) + 1, a = Math.atan2(dz, dx);
    const wall = sm(EYE * 0.93, EYE * 1.2, r) * (1 - sm(WALL * 0.8, WALL * 1.12, r));
    const band = sm(0.05, 0.85, Math.sin(a * 2 + Math.log(r) * 6.2 + t * 0.035)) * sm(EYE, WALL, r) * (1 - sm(OUT * 0.8, OUT * 1.25, r));
    const eye = 1 - sm(EYE * 0.78, EYE * 1.04, r);
    const v = r < EYE ? 74 * Math.pow(r / EYE, 3) : 74 * Math.pow(EYE / r, 0.52);
    // Counter-clockwise seen from above, with some inflow toward the core.
    const inflow = 0.24 * (1 - eye);
    o.wx = v * (dz / r - inflow * dx / r); o.wz = v * (-dx / r - inflow * dz / r);
    o.wall = wall; o.band = band; o.eye = eye; o.wind = v * (1 + wall * 0.12);
    o.rain = Math.min(1.6, 0.42 + band * 0.55 + wall * 1.15) * (1 - eye);
    o.turb = (0.35 + band * 0.45 + wall * 1.5) * (1 - eye * 0.96);
    o.haze = 1;
    o.light = 1 - wall * 0.2 - band * 0.14 + eye * 0.9;
    o.damage = sm(8800, 2100, r); o.pressure = 1004 - 72 * (1 - sm(0, 9000, r) * 0.55 - sm(EYE * .6, WALL, r) * 0.45);
    o.core = r;
    return o;
  },
  glsl: /* glsl */`
    float stormBand(vec2 d,float r){ float a=atan(d.y,d.x); return smoothstep(.05,.85,sin(a*2.+log(r)*6.2+uTime*.035))*smoothstep(${EYE}.,${WALL}.,r)*(1.-smoothstep(${OUT * 0.8}.,${OUT * 1.25}.,r)); }
    float stormWall(float r){ return smoothstep(${EYE * 0.93},${EYE * 1.2}.,r)*(1.-smoothstep(${WALL * 0.8}.,${WALL * 1.12}.,r)); }
    // Haze multiplier from rain at ground level.
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float r=length(d)+1.; return mix(.55+5.5*stormWall(r)+1.5*stormBand(d,r),.16,1.-smoothstep(${EYE * 0.72}.,${EYE * 1.02}.,r)); }
    // x: density multiplier, y: coverage cut, z: cloud base height
    vec3 stormCloud(vec3 p,float h){
      vec2 d=p.xz-uCore.xy; float r=length(d)+1.; float w=stormWall(r), b=stormBand(d,r);
      float k=max(h,0.); float open=${EYE}.*(1.+1.9*pow(k,1.05)+.055*sin(k*21.)); float hole=smoothstep(open*.97,open*1.06,r+(texture2D(uNoise2,p.xz/2600.+p.y/9000.).a-.5)*520.);
      return vec3(hole*(1.+w*1.3),mix(.34,.0,max(smoothstep(float(${WALL * 1.9}),float(${EYE * 1.1}),r),b*.75)),mix(560.,150.,w)+b*-90.);
    }
    // Skip the empty middle when looking out from inside the eye.
    float stormSkip(vec3 ro,vec3 rd){ vec2 o=ro.xz-uCore.xy; float R=float(${EYE * 0.86}); float c=dot(o,o)-R*R; if(c>0.) return 0.; float a=dot(rd.xz,rd.xz)+1e-6, b=dot(o,rd.xz); return (-b+sqrt(b*b-a*c))/a; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,
  radio: {
    start: 'Storm one, Kermit base. Eye is over midtown. Follow the Hudson in.',
    bore: 'Surge front in the harbor. That is a wall of water. Stay high.',
    band: 'First rain band. It gets worse from here.',
    dark: 'City is losing power, block by block. You can see where the core is.',
    wall: 'Eyewall ahead. Hold her steady and keep going.',
    inwall: 'You are in it. Do not stop now.',
    eye: 'You are through. That is the eye. Get to the center.',
    probe: 'Probe away. Good chute. Reading pressure all the way down.',
    out: 'That is the data. Now get out the far side.',
    outwall: 'Eyewall again. Same as before, worse airplane.',
    done: 'You are clear. Come on home.',
  },
};
