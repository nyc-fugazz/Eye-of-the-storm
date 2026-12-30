// Derecho: a bow of straight-line wind behind a layered shelf cloud, firing lightning nonstop as it crosses the river.
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const N = [0.80, 0.60], S0 = -2300, SPEED = 26, core = { x: 0, z: 0 };
export default {
  id: 'derecho', name: 'Derecho', tagline: 'A hundred-mile line of wind and lightning, one shelf cloud wide.', category: 'Bow echo', coreName: 'Bow apex',
  core, normal: N, front: S0, start: { x: -900, y: 240, z: 7900, heading: -0.05 },
  coreRadius: 450, escapeRadius: 3000, wallAt: 2600,
  cloudBase: 700, cloudTop: 3000, cloudFloor: 170, cloudDensity: 0.021, cloudAir: .3, shade: true, visibility: 6200, exposure: 1.05,
  lightDir: [0.62, 0.12, 0.78], spin: 0, reach: [0, 900], damage: .9, build: 40, blackout: .9, push: .3, wearRate: 1.05, surge: .5, waves: 5.5, precip: 'rain', hunt: true,
  colors: { hazeCold: [0.06, 0.088, 0.1], hazeWarm: [0.40, 0.32, 0.23], zenith: [0.022, 0.034, 0.045], cloudLight: [0.16, 0.215, 0.235], flash: [0.72, 0.84, 1.0] },
  lightning: { every: [.35, 1.7], boltShare: 0.5, landmarkShare: 0.4 }, arcs: 1,
  jobs: { core: { name: 'Break the line', line: 'Punch through the shelf, drop the probe at the apex, get out ahead of it.' } },
  reset() { this.front = S0; this.tick(0, 0, {}); },
  tick(dt, t) { this.front = S0 + SPEED * t; const s = this.front - 850; core.z = 1500; core.x = (s - N[1] * core.z) / N[0]; if (core.x > 1800) { core.x = 1800; } },
  sample(x, y, z, t, o) {
    const d = x * N[0] + z * N[1] - this.front, r = Math.hypot(x - core.x, z - core.z) + 1, ins = sm(120, -260, d), heavy = sm(-150, -700, d) * (1 - sm(-2600, -4200, d)), gust = 1 + .18 * Math.sin(t * 1.3 + z * .002) + .1 * Math.sin(t * 3.1), apex = sm(2600, 300, r), near = sm(1300, 0, d);
    const v = (9 + 9 * near + 24 * ins + 13 * ins * apex) * gust; o.wx = N[0] * v; o.wz = N[1] * v; o.up = sm(420, 0, Math.abs(d - 120)) * 12 - heavy * 4; o.wall = heavy * (.6 + .4 * apex); o.band = ins; o.eye = 0; o.wind = v * 1.2;
    o.rain = .06 + ins * .45 + heavy * .95; o.turb = .2 + near * .3 + ins * .6 + heavy * .65; o.haze = 1; o.light = 1 - heavy * .15; o.damage = ins * (.6 + .4 * apex); o.debris = ins * (1 - sm(150, 600, y)) * .8; o.hail = 0; o.pressure = 1004 - 10 * apex - 5 * ins; o.core = r; o.roar = sm(1200, -200, d) * .35; return o;
  },
  glsl: /* glsl */`
    float ahead(vec2 p){ return dot(p,uFront.xy)-uFront.z; }
    float stormHaze(vec3 p){ float d=ahead(p.xz), w=texture2D(uNoise2,vec2(dot(p.xz,vec2(-uFront.y,uFront.x))/2600.,uTime*.01)).a; return .24+3.2*smoothstep(-60.+260.*(w-.5),-900.,d)*(1.-.75*smoothstep(-2600.,-4400.,d)); }
    // Shelf: stacked plates on a steep face at the gust front, each one catching light on top and dark beneath,
    // with rain-lit turquoise under the lip and a torn ceiling running out ahead.
    vec4 plates(vec3 p){ // x: distance ahead of the bowed front, y: height within a plate 0..1, z: plate number, w: how crisp the layering is here
      float d=ahead(p.xz), al=dot(p.xz,vec2(-uFront.y,uFront.x)); vec4 n1=texture2D(uNoise2,vec2(al/9000.,.3)), n2=texture2D(uNoise2,vec2(al/2300.,p.y/2600.+.71)), n3=texture2D(uNoise2,vec2(al/760.,p.y/900.+uTime*.002));
      d+=(n1.a-.5)*800.+(n2.b-.5)*190.; float y=max(p.y-185.+d*.13+(n2.a-.5)*260.+(n3.a-.5)*60.,0.)/1250.; y=5.4*pow(y,.68); return vec4(d,fract(y),floor(y),smoothstep(.36,.66,n3.b*.5+n2.a*.5)); }
    vec3 stormCloud(vec3 p,float h){
      vec4 q=plates(p); float d=q.x, y=max(p.y-250.,0.);
      float lip=190.-y*.40+(110.*smoothstep(0.,.35,q.y)*smoothstep(1.,.7,q.y)+120.*hash11(q.z*3.7+2.))*(.35+.65*q.w);
      float shelf=smoothstep(lip+30.,lip-90.,d)*smoothstep(-1900.,-700.,d); float base=mix(1650.,mix(620.,225.,smoothstep(-1700.,-300.,d)),smoothstep(900.,60.,d));
      return vec3(mix(.45,1.,smoothstep(1300.,100.,d))+shelf*1.7,mix(.42,-.45,shelf),mix(base,215.,shelf)); }
    void stormShade(vec3 p,float dens,inout vec3 L){
      vec4 q=plates(p); float on=smoothstep(560.,260.,q.x)*smoothstep(1500.,800.,p.y), lo=smoothstep(400.,205.,p.y);
      float plate=smoothstep(.0,.8,q.y)*(1.-.6*smoothstep(.88,1.,q.y)), fine=.5+.5*sin(q.y*19.+q.z*2.); float s=mix(.58,mix(.24,.92,plate)*(.7+.45*hash11(q.z*1.3)),.3+.7*q.w)*(.94+.12*fine); L*=mix(1.,s,on);
      L+=on*(vec3(.006,.05,.046)*lo*(.5+.5*q.w)+vec3(.006,.015,.017)*plate); }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,
  radio: {
    start: 'Line of storms two hundred miles long, coming in off Jersey. You are looking at the front edge.', band: 'Gust front! That is ninety miles an hour, all one direction.', dark: 'Hoboken just went dark. The whole grid is rolling over.', wall: 'Shelf cloud dead ahead. Go under it.', inwall: 'You are behind the line. Trees are going down everywhere.',
    probe: 'Probe away at the apex.', out: 'Good. Now outrun it.', outwall: 'Keep going. It is chasing you.', done: 'You beat the line. Nice flying.', struck: 'Direct hit! You still have all your engines?',
  },
};
