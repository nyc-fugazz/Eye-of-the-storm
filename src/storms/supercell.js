// Supercell: one enormous rotating storm parked over Manhattan at dusk, with clear air all round it. The storm you can see the whole city under.
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// Kept wide, dark and flat on purpose: a ceiling, never a plume over the city.
const R = 12500, HOME = { x: 2700, z: -1500 }, core = { ...HOME };
export default {
  id: 'supercell', name: 'Supercell', tagline: 'A mothership over Manhattan, and the whole city laid out below it.', category: 'Rotating storm', coreName: 'Updraft',
  core, start: { x: -1500, y: 250, z: 8600, heading: 0.2 }, coreRadius: 450, escapeRadius: 4200, wallAt: 2600,
  cloudBase: 900, cloudTop: 3600, cloudFloor: 330, cloudDensity: 0.02, cloudAir: .3, cloudRange: 9000, shade: true, visibility: 9800, exposure: 1.1, clearSky: .7,
  lightDir: [-0.90, 0.085, 0.43], spin: 0.042, reach: [500, 3600], damage: .8, build: 60, blackout: .75, push: .3, wearRate: .8, surge: .3, waves: 3.4, precip: 'rain', hunt: true, clearCity: true,
  colors: { hazeCold: [0.10, 0.125, 0.165], hazeWarm: [0.56, 0.31, 0.17], zenith: [0.03, 0.045, 0.07], cloudLight: [0.13, 0.16, 0.205], flash: [0.78, 0.8, 1.0], sun: [1.25, .56, .25] },
  lightning: { every: [.5, 2.6], boltShare: 0.55, landmarkShare: 0.45 }, arcs: 1,
  jobs: { core: { name: 'Under the mothership', line: 'Fly in beneath the updraft, drop the probe dead centre, get out.' } },
  reset() { Object.assign(core, HOME); },
  tick(dt, t) { core.x = HOME.x + Math.sin(t * .013) * 700; core.z = HOME.z + t * 3.2 - 250; },
  sample(x, y, z, t, o) {
    const dx = x - core.x, dz = z - core.z, r = Math.hypot(dx, dz) + 1, under = 1 - sm(1500, 3300, r), hr = Math.hypot(dx - 1000, dz + 800), hail = Math.exp(-((hr / 620) ** 2)), wall = sm(1500, 1050, r) * sm(250, 620, r), v = 14 + 46 * under * Math.min(1, r / 900);
    o.wx = v * (dz / r - .3 * dx / r); o.wz = v * (-dx / r - .3 * dz / r); o.wall = wall * .8; o.band = under * .5; o.eye = 0; o.wind = v * (1 + .5 * hail);
    o.up = 11 * (1 - sm(200, 1000, r)) - 9 * hail; o.rain = Math.min(1.4, .02 + under * .3 + hail * 1.3); o.hail = hail * .55; o.turb = .12 + under * .55 + wall * .55 + hail * .7; o.debris = Math.min(1, .12 + under * .75);
    o.haze = 1 + hail * 2.5; o.light = 1.12 - under * .3; o.clear = 1 - under * .72; o.damage = sm(3600, 500, r); o.pressure = 1006 - 38 * sm(2600, 100, r); o.core = r; return o;
  },
  glsl: /* glsl */`
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float h=length(d-vec2(1000.,-800.)); return .16+7.*exp(-h*h/380000.)*(.6+.8*texture2D(uNoise2,vec2(atan(d.y,d.x)*3.,p.y/2600.+uTime*.06)).a)+.35*(1.-smoothstep(1600.,3300.,length(d))); }
    // A stack of plates, each lower and narrower than the last, with a ragged lowering in the middle
    vec3 stormCloud(vec3 p,float h){ vec2 d=p.xz-uCore.xy; float r=length(d)+(texture2D(uNoise2,p.xz/3900.).a-.5)*620.*(.3+h), k=max(h,0.);
      float body=1.-smoothstep(${(R * .7).toFixed(1)},${R}.,r), t=clamp(1.-r/5200.,0.,1.)*5., st=(floor(t)+smoothstep(.55,1.,fract(t)))/5.;
      float base=1240.-st*760.-230.*smoothstep(760.,260.,r);
      return vec3(body*1.6,mix(.34,-.42,body*smoothstep(9000.,4300.,r)),base); }
    float stormSkip(vec3 ro,vec3 rd){ vec2 o=ro.xz-uCore.xy; float C=dot(o,o)-1.6e8; if(C<0.) return 0.; float a=dot(rd.xz,rd.xz)+1e-6, b=dot(o,rd.xz), q=b*b-a*C; if(q<0.||b>0.) return 1e6; return (-b-sqrt(q))/a; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
    void stormShade(vec3 p,float d,inout vec3 L){ vec2 q=p.xz-uCore.xy; float r=length(q), a=atan(q.y,q.x)-uCore.z*1.6, y=p.y+r*.10;
      float st=texture2D(uNoise2,vec2(a*.95,y/520.)).a*.6+texture2D(uNoise2,vec2(a*2.9,y/170.)).b*.4; L*=.24+.78*smoothstep(.28,.72,st);
      L+=vec3(.010,.052,.043)*exp(-r*r/3.2e6)*(1.-smoothstep(600.,1300.,p.y))*.8;
      L=mix(vec3(dot(L,vec3(.3,.5,.2))),L,.35)*vec3(.80,.97,1.22); /* cold slate, never smoke-brown */ float rim=smoothstep(4200.,9000.,r)*max(dot(normalize(q),normalize(uSun.xz)),0.); L+=uSunCol*rim*(1.-smoothstep(1000.,1500.,p.y))*.10*st*st; }
  `,
  radio: { start: 'That is the biggest supercell I have ever seen, and it is sitting on Midtown.', band: 'You are under the edge of it. Watch for hail.', dark: 'Grid is failing underneath it.', wall: 'Rotation is tightening. Hang on.', inwall: 'Right under the updraft now.', probe: 'Probe away, and it is going up, not down.', out: 'Beautiful. Now get out from under that thing.', outwall: 'Last of the rotation. Keep going.', done: 'Clear air. What a view.', struck: 'You just took a bolt. Still flying.' },
};
