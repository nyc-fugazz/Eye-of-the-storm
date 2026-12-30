import * as THREE from 'three';
import { ENV, DIST_BLEND } from './env.js';

const TILE = 900;

const FACADE = /* glsl */`
${ENV}
varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; // vInfo: wall length, seed, style
varying float vTop;

// Windows that keep sparkling at any distance: pick a cell size close to one pixel and blend between two sizes.
vec3 litCells(vec2 cell, float seed, float style, vec2 px){
  float lod=max(0.,log2(max(px.x,px.y)*2.7)); float l0=floor(lod), k=lod-l0;
  vec3 sum=vec3(0.);
  for(int i=0;i<2;i++){
    float s=exp2(l0+float(i)); vec2 id=floor(cell/s);
    float r=hash31(vec3(id,seed+s)), q=hash31(vec3(id.yx+7.,seed*1.7+s));
    float fl=hash21(vec2(id.y,seed+3.1));
    float zone=hash31(vec3(floor(id/vec2(5.,4.)),seed+13.+s));
    float share=mix(.15*(.35+1.3*zone),.42*step(.68,fl)*step(.25,zone)+.03,step(.5,style))*mix(.35,1.35,hash11(seed*.37));
    float on=l0+float(i)<.5?step(1.-share,r):share*(.25+1.5*r*r*1.3);
    vec3 warm=mix(vec3(1.,.56,.25),vec3(1.,.74,.47),q), cool=mix(vec3(1.,.88,.70),vec3(.80,.89,1.),q*q);
    vec3 c=mix(warm,cool,step(mix(.86,.45,step(.5,style)),hash21(vec2(seed,id.y*.13+q))));
    sum+=c*on*(.25+1.1*q*q)*(i==0?1.-k:k);
  }
  return sum;
}
void main(){
  vec3 V=uCam-vP; float d=length(V); V/=d;
  vec3 N=normalize(vN);
  if(dot(N,V)<0.) N=-N;
  float seed=vInfo.y, style=vInfo.z;
  bool roof=vInfo.x<=0.;
  float h1=hash11(seed*.71), h2=hash11(seed*1.93+4.);
  vec3 brick=mix(vec3(.19,.115,.08),vec3(.27,.235,.19),h1); brick=mix(brick,vec3(.16,.155,.15),step(.7,h2));
  float h3=hash11(seed*3.31+1.), day=smoothstep(.36,.78,dot(uHazeWarm+uCloudLight,vec3(.3333))), day0=max(day,uClear);
  brick=mix(brick,vec3(.31,.285,.24),step(.62,h3)*step(h2,.7)); brick=mix(brick,vec3(.23,.10,.065),step(h3,.2)); brick=mix(brick,vec3(.36,.35,.33),step(.93,h3));
  vec3 curtain=h3<.3?vec3(.035,.055,.07):h3<.55?vec3(.04,.062,.058):h3<.8?vec3(.022,.022,.024):vec3(.075,.06,.045);
  vec3 alb=style>.5?curtain*(.7+.6*h1):brick;
  vec3 em=vec3(0.); float glass=style>.5?1.:0.;
  float street=exp(-max(vUV.y,0.)/20.), glow=cityGlow(vP.xz);
  if(roof){
    vec4 rn=texture2D(uNoise2,vP.xz/46.+seed*.13); alb=mix(vec3(.055,.056,.06),h1>.72?vec3(.21,.205,.19):vec3(.10,.095,.09),h2)*(.55+.9*rn.a);
    if(d<2600.&&N.y>.9){ vec2 rp=mat2(.8746,.4848,-.4848,.8746)*vP.xz, rc=rp/8.5, ri=floor(rc), rf=fract(rc)-.5; float r0=hash21(ri+seed), near=smoothstep(2600.,1200.,d);
      vec2 hs=vec2(.16+.2*fract(r0*17.),.14+.2*fract(r0*31.)), o=(vec2(fract(r0*57.),fract(r0*91.))-.5)*.25, e=abs(rf-o)-hs, sh=abs(rf-o-vec2(.14,.1))-hs; float aa=d*.0009/8.5+.01, on=step(.66,r0)*near;
      float box=(1.-smoothstep(-aa,aa,max(e.x,e.y)))*on, shade=(1.-smoothstep(-aa,aa+.05,max(sh.x,sh.y)))*on; alb*=1.-.62*shade*(1.-box); alb=mix(alb,mix(vec3(.20,.21,.215),vec3(.09,.095,.1),step(.5,fract(r0*7.)))*(.8+.4*step(.5,fract(rf.x*14.))),box);
      alb*=1.-.3*near*(1.-smoothstep(0.,.03+aa,abs(fract(rp.x/11.+seed)-.5)))*(1.-box); }
  } else {
    float ww=mix(2.6,1.55,glass)*(.9+.7*h2), fh=mix(3.3,4.05,glass);
    float n=max(1.,floor(vInfo.x/ww)); vec2 cell=vec2(vUV.x/vInfo.x*n,vUV.y/fh);
    vec2 px=fwidth(cell)+1e-4, f=fract(cell);
    vec2 lo=mix(vec2(.27,.24),vec2(.05,.13),glass), hi=mix(vec2(.73,.80),vec2(.95,.97),glass);
    vec2 m=smoothstep(lo-px,lo+px,f)*(1.-smoothstep(hi-px,hi+px,f));
    float fill=(hi.x-lo.x)*(hi.y-lo.y);
    float win=mix(m.x*m.y,fill,clamp(max(px.x,px.y)*1.7-.45,0.,1.));
    float inside=step(0.,vUV.y);
    float sc=scarAt(vP.xz), dm=max(dmgAt(vP.xz),sc)*step(6.,vUV.y), pw=powerAt(vP.xz)*(1.-sc);
    em=litCells(cell,seed,style,px)*win*inside*mix(1.4,.85,glass)*pw;
    // a few battery lamps and torches once the grid is gone
    em+=vec3(1.,.72,.4)*step(.9975,hash31(vec3(floor(cell),seed+9.)))*win*inside*(1.-pw)*.8*step(px.x,.8);
    alb=mix(alb,vec3(.02,.024,.028),win);
    // blown windows: empty dark holes, then whole panels peeled back to slab and insulation
    float sharp=1.-smoothstep(.22,.6,max(px.x,px.y)); float blown=mix(dm*.4,step(hash31(vec3(floor(cell),seed+21.)),dm*.5),sharp)*win; em*=1.-blown*.93; alb=mix(alb,vec3(.006),blown);
    vec2 pq=vec2(vUV.x/19.+seed*.37,vUV.y/26.); float tear=texture2D(uNoise2,pq).a*.6+texture2D(uNoise2,pq*3.3).b*.4;
    float rip=smoothstep(0.,.02,dm*.62-.12-tear*.72+.1*hash11(seed)+sc*.3)*step(24.,vTop);
    if(rip>0.){ float slab=1.-smoothstep(.10,.16+px.y,f.y), stud=1.-smoothstep(.04,.09+px.x,abs(f.x-.5)*.5); vec3 inner=mix(vec3(.012,.011,.01),vec3(.30,.27,.19),stud*.5*step(.3,hash21(floor(cell)+seed))); inner=mix(inner,vec3(.24,.23,.22),slab); alb=mix(alb,inner,rip); em*=1.-rip; blown=max(blown,rip); }
    // stone banding and grime so big walls are not flat
    alb*=.6+.5*texture2D(uNoise2,vec2(vUV.x/37.+seed,vUV.y/90.)).a;
    alb*=1.-.25*(1.-smoothstep(0.,.06+px.y,f.y))*(1.-glass);
    float bay=2.+floor(h1*3.), bf=abs(fract((cell.x+.0)/bay)-.5)*2., bp=px.x*2./bay, solid=1.-win; float pier=smoothstep(.80-bp,.88+bp,bf)*(1.-smoothstep(.25,.9,bp));
    alb*=mix(1.,mix(.80,1.24,pier),solid*(1.-.5*glass)); // piers stand proud and catch light, the bays between sit back
    alb*=mix(1.,.55+.45*smoothstep(0.,.09+px.y,1.-f.y),solid*step(px.y,.5)*(1.-rip)*.6);
    float top=vTop-vUV.y; if(vTop>12.){ alb*=1.+.45*(1.-smoothstep(.9,1.3+px.y*3.,top))*(1.-glass); alb*=1.-.45*smoothstep(1.2,1.5,top)*(1.-smoothstep(1.8,4.2,top))*(1.-glass); }
    float ex=min(vUV.x,vInfo.x-vUV.x); alb*=.78+.22*smoothstep(0.,2.2,ex);
    alb=mix(alb,alb*(.55+.9*hash31(vec3(floor(cell/vec2(1.,1.)),seed+3.))),glass*win*smoothstep(.7,.25,px.x)*.7);
    em*=mix(1.,.34,day); alb=mix(alb,vec3(.115,.092,.068)*(.4+1.2*tear),sc*(.4+.5*exp(-max(vUV.y,0.)/30.)));
    glass=max(glass*.75,win*.95)*(1.-blown);
    // floodlit crowns on some of the tall towers
    float crown=step(170.,vTop)*step(.55,h1)*smoothstep(vTop-26.,vTop-4.,vUV.y);
    em+=mix(vec3(1.,.93,.82),vec3(.6,.8,1.),step(.7,h2))*crown*.3*pw*(1.-.9*day);
    // street and shopfront spill on the lowest floors
    em+=vec3(1.,.60,.29)*street*glow*alb*1.7*pw;
  }
  if(roof){ float sr=scarAt(vP.xz); if(sr>0.){ vec4 k=texture2D(uNoise2,vP.xz/17.); float hole=smoothstep(.42,.55,k.a*.6+k.b*.4+sr*.25-.12)*sr; alb=mix(alb,mix(vec3(.17,.135,.10),vec3(.008),step(.52,k.b))*(.5+k.a),hole); } }
  float ao=roof?1.:mix(.42,1.,smoothstep(-5.,70.,vUV.y));
  vec3 amb=mix(uHazeCold*1.1,uCloudLight*1.25,N.y*.5+.5)*ao;
  vec3 sun=uHazeWarm*max(dot(N,normalize(vec3(uSun.x,.22,uSun.z))),0.)*1.15*ao;
  sun+=uSunCol*uClear*max(dot(N,normalize(uSun+vec3(0.,.12,0.))),0.)*1.5*smoothstep(-10.,120.,vP.y);
  if(uSnow>0.){ float cover=roof?1.:smoothstep(.45,.8,texture2D(uNoise2,vec2(vUV.x,vUV.y)/23.+seed).a)*.55; alb=mix(alb,vec3(.62,.66,.7),cover*uSnow); em*=1.-cover*uSnow*.5; }
  vec3 col=alb*(amb*1.5+sun+flashOn(vP,N)*2.4)+em;
  // wet surfaces mirror the sky
  vec3 R=reflect(-V,N); float fr=mix(.035,.17,glass)+(roof?.35:.75)*pow(1.-max(dot(N,V),0.),5.);
  vec3 sk=skyFar(vec3(R.x,abs(R.y)*.6+.02,R.z)); sk=mix(sk,vec3(dot(sk,vec3(.3,.5,.2))),.62*day0); col+=sk*fr*mix(.55,1.5,glass);
  col+=flashOn(vP,R)*fr*mix(.4,1.4,glass);
  gl_FragColor=vec4(col,d);
}`;

export function buildCity(city, env, quality) {
  const { meta, buildings: S } = city;
  const q = 1 / meta.q, group = new THREE.Group();
  const tiles = new Map();
  const tile = (x, z) => {
    const k = Math.floor(x / TILE) + ',' + Math.floor(z / TILE);
    let t = tiles.get(k);
    if (!t) tiles.set(k, t = { walls: [], roof: [], x: (Math.floor(x / TILE) + .5) * TILE, z: (Math.floor(z / TILE) + .5) * TILE, top: 0 });
    return t;
  };
  const beacons = [], sites = [];
  let o = 0;
  while (o < S.length) {
    const n = S[o], type = S[o + 1] & 15, style = S[o + 1] >> 4, y0 = S[o + 2], y1 = S[o + 3], y2 = S[o + 4], seed = S[o + 5];
    o += 6;
    let cx = 0, cz = 0;
    for (let i = 0; i < n; i++) { cx += S[o + 2 * i]; cz += S[o + 2 * i + 1]; }
    cx /= n; cz /= n;
    const t = tile(cx * q, cz * q);
    t.top = Math.max(t.top, y2 * q);
    if (y2 * q > 165) beacons.push(cx * q, y2 * q + 3, cz * q, seed);
    if (y1 > y0) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if ((y1 - Math.max(y0, 0)) * q > 45 && (i + o) % 3 === 0) { const ax = S[o + 2 * i], az = S[o + 2 * i + 1], bx = S[o + 2 * j], bz = S[o + 2 * j + 1], L = Math.hypot(bx - ax, bz - az) || 1; if (L * q > 10) sites.push([(ax + bx) / 2 * q, (az + bz) / 2 * q, Math.max(y0, 40) * q, y1 * q, (bz - az) / L, -(bx - ax) / L]); }
      t.walls.push(S[o + 2 * i], S[o + 2 * i + 1], S[o + 2 * j], S[o + 2 * j + 1], y0, y1, seed, style);
    }
    if (type === 1 && y2 > y1) {
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        t.roof.push(S[o + 2 * i], y1, S[o + 2 * i + 1], seed, S[o + 2 * j], y1, S[o + 2 * j + 1], seed, cx, y2, cz, seed);
      }
    } else if (n === 4) {
      const v = (i) => [S[o + 2 * i], y1, S[o + 2 * i + 1], seed];
      t.roof.push(...v(0), ...v(1), ...v(2), ...v(0), ...v(2), ...v(3));
    } else {
      const pts = []; for (let i = 0; i < n; i++) pts.push(new THREE.Vector2(S[o + 2 * i], S[o + 2 * i + 1]));
      for (const f of THREE.ShapeUtils.triangulateShape(pts, [])) for (const i of f) t.roof.push(S[o + 2 * i], y1, S[o + 2 * i + 1], seed);
    }
    o += 2 * n;
  }

  const wallMat = new THREE.ShaderMaterial({
    uniforms: env, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      attribute vec4 aSeg; attribute vec4 aInf;
      varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop;
      void main(){
        vec2 a=aSeg.xy*${q}, b=aSeg.zw*${q}, e=b-a; float L=max(length(e),.01);
        float y=mix(aInf.x,aInf.y,position.y)*${q};
        vP=vec3(mix(a.x,b.x,position.x),y,mix(a.y,b.y,position.x));
        vN=vec3(e.y/L,0.,-e.x/L); vUV=vec2(position.x*L,y-max(aInf.x*${q},0.)+(aInf.x>120.?40.:0.));
        vInfo=vec3(L,aInf.z,aInf.w); vTop=aInf.y*${q}-max(aInf.x*${q},0.)+(aInf.x>120.?40.:0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,
    fragmentShader: FACADE,
  });
  const roofMat = new THREE.ShaderMaterial({
    uniforms: env, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      attribute vec4 aPos; varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop;
      void main(){ vP=aPos.xyz*${q}; vN=vec3(0.,1.,0.); vUV=vec2(0.,vP.y); vInfo=vec3(0.,aPos.w,0.); vTop=0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: FACADE.replace('vec3 N=normalize(vN);', 'vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); if(N.y<0.) N=-N;'),
  });

  const corner = new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3);
  const list = [];
  for (const t of tiles.values()) {
    const sphere = new THREE.Sphere(new THREE.Vector3(t.x, t.top / 2, t.z), Math.hypot(TILE * .75, t.top / 2) + 80);
    const meshes = [];
    if (t.walls.length) {
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', corner); g.setIndex([0, 1, 2, 0, 2, 3]);
      const ib = new THREE.InstancedInterleavedBuffer(new Int16Array(t.walls), 8);
      g.setAttribute('aSeg', new THREE.InterleavedBufferAttribute(ib, 4, 0));
      g.setAttribute('aInf', new THREE.InterleavedBufferAttribute(ib, 4, 4));
      g.instanceCount = t.walls.length / 8; g.boundingSphere = sphere;
      meshes.push(new THREE.Mesh(g, wallMat));
    }
    if (t.roof.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('aPos', new THREE.BufferAttribute(new Int16Array(t.roof), 4));
      g.setDrawRange(0, t.roof.length / 4); g.boundingSphere = sphere;
      meshes.push(new THREE.Mesh(g, roofMat));
    }
    for (const m of meshes) { m.matrixAutoUpdate = false; group.add(m); }
    list.push({ x: t.x, z: t.z, meshes });
    t.walls = t.roof = null;
  }

  // One World Trade Center: square base turning through 45 degrees to a square top.
  const wtc = meta.special['One World Trade Center'];
  if (wtc) {
    const pos = [], b = 31, y0 = wtc.base + 56, y1 = wtc.base + 417, rot = 0.5;
    const P = (r, a, y) => [wtc.x + Math.cos(a + rot) * r, y, wtc.z + Math.sin(a + rot) * r];
    const tri = (...v) => v.forEach((p) => pos.push(...p));
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2, m = a + Math.PI / 4, n = a + Math.PI / 2, R = b * Math.SQRT2;
      tri(P(R, a, 0), P(R, n, 0), P(R, n, y0)); tri(P(R, a, 0), P(R, n, y0), P(R, a, y0));
      tri(P(R, a, y0), P(R, n, y0), P(b, m, y1)); tri(P(R, n, y0), P(b, n + Math.PI / 4, y1), P(b, m, y1));
      tri(P(b, m, y1), P(b, n + Math.PI / 4, y1), [wtc.x, y1, wtc.z]);
      tri(P(2.4, a, y1), P(2.4, n, y1), [wtc.x, y1 + 124, wtc.z]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: env, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop; void main(){ vP=position; vN=vec3(0.,1.,0.); vUV=vec2(0.); vInfo=vec3(62.,417.,1.); vTop=0.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
      fragmentShader: FACADE.replace('vec3 N=normalize(vN);', 'vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));')
        .replace(/vUV/g, 'wUV').replace('varying vec2 wUV;', '')
        .replace('void main(){', `void main(){ vec2 wUV=vec2(dot(vP.xz-vec2(${wtc.x.toFixed(1)},${wtc.z.toFixed(1)}),vec2(.707,.707))+dot(vP.xz-vec2(${wtc.x.toFixed(1)},${wtc.z.toFixed(1)}),vec2(-.707,.707))*.6+60.,vP.y);`),
    }));
    m.matrixAutoUpdate = false; group.add(m);
    beacons.push(wtc.x, y1 + 126, wtc.z, 5);
  }

  group.add(buildLand(city, env, q), buildLights(city, env, q, quality), buildBeacons(beacons, env));
  return {
    group,
    update(cam) { const far2 = (quality.cityFar * (quality.farK ?? 1)) ** 2; for (const t of list) { const v = (t.x - cam.x) ** 2 + (t.z - cam.z) ** 2 < far2; for (const m of t.meshes) m.visible = v; } },
    sites,
  };
}

function buildLand(city, env, q) {
  const g = new THREE.BufferGeometry(), c = city.coast, n = c.length / 4;
  g.setAttribute('aPos', new THREE.BufferAttribute(city.landVerts, 4));
  g.setIndex(new THREE.BufferAttribute(city.landIndex, 1));
  const vs = /* glsl */`attribute vec4 aPos; varying vec3 vP; varying float vG;
    void main(){ vP=aPos.xyz*${q}; vP=vec3(vP.x,aPos.z*${q},aPos.y*${q}); vG=aPos.w/255.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
  const fs = /* glsl */`${ENV}
    varying vec3 vP; varying float vG;
    void main(){
      vec3 V=uCam-vP; float d=length(V); V/=d;
      vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); if(N.y<0.) N=-N;
      vec4 n1=texture2D(uNoise2,vP.xz/310.), n2=texture2D(uNoise2,vP.zx/57.);
      vec3 veg=mix(vec3(.012,.02,.011),vec3(.035,.042,.022),n1.a*n2.a*1.6), road=vec3(.035,.036,.038)*(.6+n2.a);
      float built=smoothstep(.03,.22,vG), pw=powerAt(vP.xz); vec3 alb=mix(veg,road,built);
      alb=mix(alb,vec3(.105,.084,.062)*(.35+1.3*n2.a),scarAt(vP.xz)*.9);
      if(N.y<.5) alb=vec3(.06,.056,.05)*(.5+n2.a);
      alb=mix(alb,vec3(.6,.64,.68)*(.7+.5*n2.a),uSnow*smoothstep(.2,.6,N.y));
      vec3 col=alb*(uCloudLight*2.2+uSunCol*uClear*.35+flashOn(vP,N)*2.4);
      col+=vec3(1.,.56,.25)*vG*vG*.13*(.35+1.3*n2.a*n1.a*2.)*(pw*.94+.06);
      float fr=.03+.5*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N);
      col+=skyFar(vec3(R.x,abs(R.y),R.z))*fr*built*.8;
      gl_FragColor=vec4(col,d);
    }`;
  const mat = new THREE.ShaderMaterial({ uniforms: env, vertexShader: vs, fragmentShader: fs, side: THREE.DoubleSide });
  const land = new THREE.Mesh(g, mat);
  // Seawalls and pier edges
  const pos = new Int16Array(n * 6 * 4);
  for (let i = 0; i < n; i++) {
    const [ax, az, bx, bz] = [c[4 * i], c[4 * i + 1], c[4 * i + 2], c[4 * i + 3]], t = 11, b = -12;
    pos.set([ax, az, b, 40, bx, bz, b, 40, bx, bz, t, 40, ax, az, b, 40, bx, bz, t, 40, ax, az, t, 40], i * 24);
  }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('aPos', new THREE.BufferAttribute(pos, 4)); wg.setDrawRange(0, n * 6);
  const wall = new THREE.Mesh(wg, mat), out = new THREE.Group();
  for (const m of [land, wall]) { m.frustumCulled = false; m.matrixAutoUpdate = false; out.add(m); }
  return out;
}

function buildLights(city, env, q, quality) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('aPos', new THREE.BufferAttribute(city.lights, 4));
  g.setDrawRange(0, Math.floor(city.lights.length / 4 * quality.streetLights));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { ...env, uPx: quality.uPx }, ...DIST_BLEND,
    vertexShader: /* glsl */`${ENV} uniform float uPx; attribute vec4 aPos; varying vec3 vC;
      void main(){
        vec3 p=vec3(aPos.x,aPos.z,aPos.y)*${q}; float d=distance(p,uCam), r=fract(sin(dot(p.xz,vec2(12.9,78.2)))*43758.5);
        float s=uPx*2.6/d; gl_PointSize=clamp(s,1.6,26.); float k=min(1.,s/1.6);
        vC=mix(vec3(1.,.55,.22),vec3(.95,.93,.86),step(.55,r+aPos.w*.08))*(1.5+aPos.w*.5)*max(k*k,.12)*(d>${quality.cityFar.toFixed(1)}?0.:1.)*powerAt(p.xz);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: 'varying vec3 vC; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vC*exp(-r*3.2)*step(r,1.),0.); }',
  }));
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 5;
  return m;
}

function buildBeacons(list, env) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(list), 4));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: env, ...DIST_BLEND,
    vertexShader: /* glsl */`uniform vec3 uCam; uniform float uTime; attribute vec4 position4; varying float vA;
      void main(){ vec4 a=vec4(position,1.); float d=distance(position,uCam); gl_PointSize=clamp(9000./d,2.5,22.);
        float ph=fract(sin(dot(position.xz,vec2(1.3,2.7)))*917.); vA=.25+1.0*pow(.5+.5*sin(uTime*2.4+ph*6.28),3.);
        gl_Position=projectionMatrix*viewMatrix*a; }`.replace('attribute vec4 position4; ', ''),
    fragmentShader: 'varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vec3(3.4,.22,.12)*vA*exp(-r*4.)*step(r,1.),0.); }',
  }));
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 6;
  return m;
}
