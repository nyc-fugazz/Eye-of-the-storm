import * as THREE from 'three';
import { ENV, WAVES } from './env.js';

const TILE = 900;
// Vessels torn loose: x, z, heading, kind (0 ferry, 1 barge, 2 tug, 3 container ship)
export const VESSELS = [[-420, 6950, 0.3, 0], [350, 7300, 1.9, 1], [-1500, 7500, 2.6, 3], [-1380, 5400, 0.1, 1], [-640, 3800, 0.5, 2], [-350, 2600, -0.3, 1], [-560, 1650, 0.2, 0], [330, -900, 0.4, 2], [1150, -2300, 0.5, 1], [2080, -3800, 0.35, 2], [-1900, 8600, 0.8, 2], [-1350, 8250, 2.2, 0], [-100, 8900, 2.9, 3], [-1750, 6250, 1.1, 2]];
const fr = (v) => v - Math.floor(v), h21 = (x, y) => { let a = fr(x * .1031), b = fr(y * .1031), c = a; const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
/** Where the shader has drifted vessel `i` to at time t. */
export function vesselAt(i, t, amp, o) { const [x, z] = VESSELS[i], h = h21(x * 4 * .13 + 1.7, z * 4 * .13 + 1.7), k = 35 * Math.min(amp * .3, 1); o.x = x + Math.sin(t * .03 + h * 5) * k; o.z = z + Math.cos(t * .021 + h * 3) * k; return o; }
// ---------- tiny geometry helpers: every part carries a tint (rgb) and an id in `aTint.w` ----------
function merge(parts) {
  const pos = [], nor = [], tint = [];
  for (const { g, c, id = 0 } of parts) {
    const q = g.index ? g.toNonIndexed() : g; const p = q.attributes.position, n = q.attributes.normal;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); tint.push(...c, id); }
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('aTint', new THREE.Float32BufferAttribute(tint, 4));
  return g;
}
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const cyl = (a, b, h, n, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(a, b, h, n).translate(x, y, z);

const FRAG = /* glsl */`${ENV} varying vec3 vP,vN; varying vec4 vC; varying float vE;
  void main(){ float d=distance(uCam,vP); vec3 N=normalize(vN); vec3 V=(uCam-vP)/d; if(dot(N,V)<0.) N=-N;
    vec3 amb=mix(uHazeCold,uCloudLight*1.5,N.y*.5+.5)*1.7+uSunCol*uClear*max(dot(N,normalize(uSun+vec3(0.,.12,0.))),0.)*1.3+uHazeWarm*max(dot(N,normalize(vec3(uSun.x,.2,uSun.z))),0.)*.9;
    vec3 alb=mix(vC.rgb,vec3(.6,.64,.68),uSnow*smoothstep(.1,.6,N.y)*.85);
    vec3 col=alb*(amb+flashOn(vP,N)*2.2+vec3(1.,.58,.28)*cityGlow(vP.xz)*powerAt(vP.xz)*.16)+vC.rgb*vE;
    col+=skyFar(reflect(-V,N)*vec3(1.,sign(reflect(-V,N).y),1.))*(.03+.4*pow(1.-max(dot(N,V),0.),5.))*vC.a;
    gl_FragColor=safe(col,d); }`;

function material(env, body, extra = '', uniforms = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...env, ...uniforms }, side: THREE.DoubleSide,
    vertexShader: /* glsl */`${ENV}${WAVES}
      attribute vec4 aTint, aI; varying vec3 vP,vN; varying vec4 vC; varying float vE;
      mat3 rotAxis(vec3 a,float t){ float c=cos(t),s=sin(t); vec3 q=a*(1.-c); return mat3(q.x*a.x+c,q.x*a.y+s*a.z,q.x*a.z-s*a.y,q.y*a.x-s*a.z,q.y*a.y+c,q.y*a.z+s*a.x,q.z*a.x+s*a.y,q.z*a.y-s*a.x,q.z*a.z+c); }
      mat3 yaw(float t){ float c=cos(t),s=sin(t); return mat3(c,0.,s,0.,1.,0.,-s,0.,c); }
      vec3 windDir(){ return normalize(vec3(uWind.x,0.,uWind.y)+1e-4); }
      ${extra}
      void main(){ vec3 base=aI.xzy*.25, p=position, n=normal; float h=hash21(aI.xy*.13+1.7), dm=dmgAt(base.xz); vC=vec4(aTint.rgb,1.); vE=0.; float id=aTint.w;
        ${body}
        vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: FRAG,
  });
}

// Splits Int16 x,z,y,extra instances into tiles so only nearby ones are drawn.
function tiled(data, proto, mat, far, group, top = 30) {
  const tiles = new Map();
  for (let i = 0; i < data.length; i += 4) { const k = Math.floor(data[i] / 4 / TILE) + ',' + Math.floor(data[i + 1] / 4 / TILE); (tiles.get(k) ?? tiles.set(k, []).get(k)).push(data[i], data[i + 1], data[i + 2], data[i + 3]); }
  const list = [];
  for (const [k, a] of tiles) {
    const [tx, tz] = k.split(',').map((v) => (+v + .5) * TILE), g = new THREE.InstancedBufferGeometry();
    for (const n of ['position', 'normal', 'aTint']) g.setAttribute(n, proto.attributes[n]);
    g.setAttribute('aI', new THREE.InstancedBufferAttribute(new Int16Array(a), 4)); g.instanceCount = a.length / 4; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(tx, top, tz), TILE * .75 + 60);
    const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; group.add(m); list.push({ m, tx, tz, n: g.instanceCount });
  }
  return { list, far };
}

export function buildProps(city, env, quality) {
  const group = new THREE.Group(), sets = [], K = quality.props;

  // Trees: bend and thrash, then snap at the trunk.
  const blob = (r, y, x, z) => { const g = new THREE.IcosahedronGeometry(r, 0).scale(1, .85, 1).translate(x, y, z); return g; };
  const tree = merge([{ g: cyl(.012, .026, .5, 4, 0, .25, 0), c: [.05, .04, .03] }, { g: blob(.25, .55, .06, .04), c: [.028, .042, .018], id: 1 }, { g: blob(.21, .74, -.07, .02), c: [.034, .05, .021], id: 1 }, { g: blob(.17, .6, -.12, -.11), c: [.024, .036, .016], id: 1 }]);
  sets.push(tiled(city.trees, tree, material(env, /* glsl */`
    float H=aI.w*.25, s=length(uWind)/60.; p*=vec3(H*.95,H,H*.95); p=yaw(h*6.3)*p; n=yaw(h*6.3)*n;
    if(id>.5){ float strip=1.-.55*smoothstep(.35,.9,dm); vec3 c=vec3(0.,H*.62,0.); p=c+(p-c)*strip; }
    float snap=clamp((dm-.32-h*.6)*9.,0.,1.); vec3 ax=normalize(cross(vec3(0.,1.,0.),windDir()));
    float bend=(.1+.55*s)*(p.y/H)*(p.y/H)*(1.+.35*sin(uTime*(3.+h*2.)+h*40.)*s+.12*sin(uTime*11.+h*90.)*s)*(1.-snap);
    p+=windDir()*bend*H*.55; p.y-=bend*bend*H*.2;
    float cut=H*(.08+.14*h); if(p.y>cut&&snap>0.){ mat3 R=rotAxis(ax,snap*snap*1.5); p=vec3(0.,cut,0.)+R*(p-vec3(0.,cut,0.)); n=R*n; }
    vC.rgb*=.7+.7*h; vC.a=.15; p+=base;`), 2300 * K, group));

  // Cars: parked until the surge reaches them, then they float, drift and turn.
  const car = merge([{ g: box(1.85, .62, 4.5, 0, .62, 0), c: [1, 1, 1], id: 1 }, { g: box(1.6, .55, 2.3, 0, 1.18, -.15), c: [.02, .024, .028] }, { g: box(1.5, .14, .1, 0, .72, -2.27), c: [1, .93, .75], id: 2 }, { g: box(1.6, .12, .1, 0, .76, 2.27), c: [1, .05, .03], id: 3 }, { g: box(1.9, .3, 3.4, 0, .26, 0), c: [.01, .01, .01] }]);
  sets.push(tiled(city.cars, car, material(env, /* glsl */`
    float yw=aI.w*.001; float lvl=waterLevel(base.xz)+.35*sin(uTime*1.3+h*30.)*step(.1,uWave.y), dep=lvl-base.y, fl=smoothstep(.35,1.3,dep);
    vec3 off=windDir()*fl*(6.*sin(uTime*.11+h*9.)+9.*h); float spinA=fl*(uTime*(h-.5)*.35+h*3.);
    mat3 R=yaw(yw+spinA)*rotAxis(normalize(vec3(h-.5,0.,.4)),fl*(.22*sin(uTime*1.1+h*20.)+.16));
    if(id==1.){ float k=h*7.; vC.rgb=k<2.?vec3(.55,.42,.03):k<3.2?vec3(.02):k<4.4?vec3(.3,.31,.32):k<5.4?vec3(.55):k<6.2?vec3(.05,.07,.13):vec3(.2,.02,.02); }
    float haz=step(.5,fract(uTime*1.2+h*5.)); vE=id==2.?(h<.12?5.:.1):id==3.?(h<.12?2.2:h>.9?3.*haz:.1):0.;
    p=R*p; n=R*n; p+=base+off; p.y+=max(dep-.45,0.)*step(.35,dep)+.1;`), 1500 * K, group));

  // Rooftop water tanks: rock, tip and go over the edge.
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => ({ g: box(.16, 3, .16, a * 1.25, 1.5, b * 1.25), c: [.05, .05, .05] }));
  const tank = merge([...legs, { g: cyl(1.95, 1.95, 3.7, 12, 0, 4.85, 0), c: [.13, .085, .055] }, { g: new THREE.ConeGeometry(2.15, 1.3, 12).translate(0, 7.3, 0), c: [.07, .065, .06] }]);
  sets.push(tiled(city.tanks, tank, material(env, /* glsl */`
    float k=clamp((dm-.3-h*.62)*7.,0.,1.), rock=(1.-k)*smoothstep(.15,.6,dm)*.05*sin(uTime*2.6+h*50.); vec3 ax=normalize(cross(vec3(0.,1.,0.),windDir())), pv=windDir()*1.5;
    float a=rock+1.9*smoothstep(0.,.55,k); mat3 R=rotAxis(ax,a); p=pv+R*(p-pv); n=R*n; float g=smoothstep(.4,1.,k); p+=windDir()*26.*g; p.y-=95.*g*g; p*=k>=1.?0.:1.;
    p*=1.; vC.rgb*=.7+.6*h; vC.a=.3; p+=base;`), 2100 * K, group, 60));

  // Tower cranes on real construction sites: the jib buckles and folds back.
  const cr = city.meta.cranes, crane = [], lat = (w, h, x, y, z) => ({ g: box(w, h, w, x, y, z), c: [.42, .16, .03] });
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) crane.push({ g: box(.22, 1, .22, a * .95, .5, b * .95), c: [.42, .16, .03], id: 1 });
  crane.push(lat(2.2, 2.6, 0, 1.2, 0), { g: box(.3, 9, .3, 0, 6, 0), c: [.42, .16, .03] }, { g: box(1.6, .25, 14, 0, 2.6, 7), c: [.42, .16, .03], id: 3 }, { g: box(2.2, 2.4, 2.6, 0, 1.4, 13), c: [.2, .2, .2], id: 3 });
  for (let i = 0; i < 12; i++) crane.push({ g: box(.18, .18, 4.4, .75, 2.5, -2 - i * 4.2 - 2.1), c: [.42, .16, .03], id: 2 }, { g: box(.18, .18, 4.4, -.75, 2.5, -2 - i * 4.2 - 2.1), c: [.42, .16, .03], id: 2 }, { g: box(.18, .18, 4.4, 0, 3.9 - i * .06, -2 - i * 4.2 - 2.1), c: [.42, .16, .03], id: 2 }, { g: box(1.5, .14, .14, 0, 2.5, -2 - i * 4.2), c: [.42, .16, .03], id: 2 }, { g: new THREE.BoxGeometry(.13, 1.9, .13).rotateX(i % 2 ? .9 : -.9).translate(0, 3.2, -4 - i * 4.2), c: [.42, .16, .03], id: 2 });
  if (cr.length) {
    const g = merge(crane), n = cr.length; g.setAttribute('aI', new THREE.InstancedBufferAttribute(new Float32Array(cr.flatMap(([x, z, y, h]) => [x * 4, z * 4, y * 4, h * 4])), 4)); g.instanceCount = n;
    const m = new THREE.Mesh(g, material(env, /* glsl */`
      float H=aI.w*.25, k=clamp((dm-.35-h*.35)*4.,0.,1.), wv=atan(uWind.x,-uWind.y);
      if(id==1.) p.y*=H; else { p.y+=H; }
      float sway=sin(uTime*.7+h*9.)*.012*(1.+dm*3.); float yw=mix(h*6.3,wv,.75)+sin(uTime*.23+h*7.)*.35*(.3+dm);
      if(id!=1.){ vec3 q=p-vec3(0.,H,0.); if(id==2.){ float f=smoothstep(0.,1.,k); vec3 pv=vec3(0.,2.6,-2.); mat3 A=rotAxis(vec3(1.,0.,0.),f*(1.95+.16*sin(uTime*1.7))); vec3 r=q-pv; float b=smoothstep(16.,24.,-r.z); if(b>0.){ vec3 kn=vec3(0.,0.,-19.); r=kn+rotAxis(vec3(1.,0.,0.),-b*f*.95)*(r-kn); } q=pv+A*r; n=A*n; } q=yaw(yw)*q; n=yaw(yw)*n; p=q+vec3(0.,H,0.); }
      p+=windDir()*sway*p.y; vC.a=.3; p+=base;`)); m.frustumCulled = false; m.matrixAutoUpdate = false; group.add(m);
  }

  // Vessels torn loose, riding the real swell: x, z, heading, kind (0 ferry, 1 barge, 2 tug, 3 container ship)
  const S = VESSELS;
  const kinds = [
    merge([{ g: box(20, 5, 82, 0, 1.2, 0), c: [.62, .2, .025] }, { g: box(18, 4, 70, 0, 5.6, 0), c: [.62, .2, .025] }, { g: box(18.3, 1.2, 66, 0, 5.8, 0), c: [1, .8, .5], id: 2 }, { g: box(14, 3.4, 52, 0, 9.2, 0), c: [.55, .55, .5] }, { g: box(5, 3, 7, 0, 12, 27), c: [.5, .5, .48] }, { g: box(5, 3, 7, 0, 12, -27), c: [.5, .5, .48] }]),
    merge([{ g: box(16, 4.5, 60, 0, .8, 0), c: [.12, .05, .035] }, { g: box(12, 2.6, 13, 0, 4, 16), c: [.08, .13, .18] }, { g: box(12, 2.6, 13, 0, 4, -3), c: [.2, .09, .04] }, { g: box(12, 5.2, 12, 1, 5, -20), c: [.18, .17, .14] }]),
    merge([{ g: box(8, 3.6, 25, 0, .9, 0), c: [.1, .015, .012] }, { g: box(6, 3.4, 9, 0, 4.2, -2), c: [.5, .5, .48] }, { g: box(4.4, 2.6, 4.4, 0, 7, -4), c: [.4, .4, .4] }, { g: box(4.6, .8, 4.6, 0, 7.4, -4), c: [1, .85, .6], id: 2 }, { g: cyl(.7, .8, 4, 8, 0, 7, 3), c: [.03, .03, .03] }]),
    merge([{ g: box(32, 15, 220, 0, 3, 0), c: [.03, .05, .085] }, { g: box(28, 24, 12, 0, 20, 84), c: [.5, .5, .48] }, { g: box(28.4, 1.4, 12.4, 0, 29, 84), c: [1, .85, .6], id: 2 }, ...Array.from({ length: 33 }, (_, i) => ({ g: box(8.4, 3 + (i * 7 % 4) * 2.6, 12.4, -9.4 + (i % 3) * 9.4, 12 + (i * 7 % 4) * 1.3, 66 - Math.floor(i / 3) * 15), c: [[.24, .06, .03], [.04, .09, .17], [.28, .17, .03], [.07, .14, .07], [.3, .3, .3]][i * 5 % 5] }))]),
  ];
  kinds.forEach((g, k) => {
    const a = S.filter((s) => s[3] === k); g.setAttribute('aI', new THREE.InstancedBufferAttribute(new Float32Array(a.flatMap(([x, z, h]) => [x * 4, z * 4, 0, h * 1000])), 4)); g.instanceCount = a.length;
    const len = [38, 28, 11, 100][k];
    const m = new THREE.Mesh(g, material(env, /* glsl */`
      float yw=aI.w*.001+.25*sin(uTime*.05+h*9.); vec2 c=base.xz+vec2(sin(uTime*.03+h*5.),cos(uTime*.021+h*3.))*35.*min(uWave.x*.3,1.); vec3 fw=yaw(yw)*vec3(0.,0.,1.), sd=yaw(yw)*vec3(1.,0.,0.); vec2 sl;
      float am=waveScale(c); float y0=swell(c+fw.xz*${len}.,am,14.,sl).y, y1=swell(c-fw.xz*${len}.,am,14.,sl).y, yc=swell(c,am,14.,sl).y; float roll=clamp(dot(sl,sd.xz)*.9,-.5,.5);
      vec3 f=normalize(vec3(fw.x,(y0-y1)/${len * 2}.,fw.z)), s=normalize(sd+vec3(0.,roll,0.)), u=normalize(cross(f,s)); mat3 M=mat3(s,u,f); p=M*p; n=M*n; p+=vec3(c.x,(y0+y1+yc)/3.+waterLevel(c),c.y); vE=id==2.?1.7:0.;`)); m.frustumCulled = false; m.matrixAutoUpdate = false; group.add(m);
  });

  buildBridges(group, env); buildLiberty(group, env);
  return { group, update(cam, k = 1) { for (const s of sets) { const f = (s.far * k + TILE * .6) ** 2; for (const t of s.list) t.m.visible = (t.tx - cam.x) ** 2 + (t.tz - cam.z) ** 2 < f; } } };
}

// ---------- bridges ----------
const BRIDGES = [ // name, centre x/z, direction, main span, side span, tower height, deck height, style
  ['Brooklyn', 710, 5988, .685, .728, 486, 283, 84, 41, 'stone'], ['Manhattan', 1838, 5880, .39, .92, 448, 221, 98, 41, 'steel'], ['Williamsburg', 3365, 5157, .926, .378, 488, 205, 102, 41, 'steel'],
  ['Queensboro', 4891, 367, .864, .503, 360, 280, 107, 40, 'truss'], ['George Washington', 5043, -10190, .96, .277, 1067, 190, 184, 65, 'steel'],
];
function buildBridges(group, env) {
  const parts = [], lamps = [];
  for (const [, cx, cz, dx, dz, main, side, th, dh, style] of BRIDGES) {
    const ry = Math.atan2(dx, dz), L = main + 2 * side, col = style === 'stone' ? [.2, .165, .125] : style === 'truss' ? [.17, .15, .125] : [.085, .115, .15];
    const put = (g, c = col, id = 0) => parts.push({ g: g.rotateY(ry).translate(cx, 0, cz), c, id }); // local z runs along the span
    const NS = 40; for (let i = 0; i < NS; i++) put(box(26, 3.4, L / NS + .5, 0, dh, -L / 2 + (i + .5) * L / NS), [.09, .09, .095], 1);
    for (const s of [-1, 1]) {
      const z = s * main / 2;
      if (style === 'stone') { for (const x of [-13.5, 0, 13.5]) put(box(7, th + 6, 15, x, th / 2 - 3, z)); put(box(36, 9, 16, 0, th - 5, z)); put(box(38, 3, 18, 0, th + .5, z)); put(box(37, 5, 17, 0, dh - 5, z)); }
      else { for (const x of [-15, 15]) put(box(4.2, th + 6, 6, x, th / 2 - 3, z)); for (let y = dh + 14; y <= th; y += 17) put(box(30, 2.2, 4, 0, y, z)); put(box(34, 3, 7, 0, th, z)); }
    }
    for (const x of [-13, 13]) {
      const y = (z) => { const a = Math.abs(z); if (a <= main / 2) { const k = a / (main / 2); return dh + 5 + (th - dh - 5) * k * k; } const k = (a - main / 2) / side; return th - (th - dh) * (k * 1.25 - .25 * k * k); };
      const N = 72; for (let i = 0; i < N; i++) {
        const a = -L / 2 + i * L / N, b = a + L / N, ya = y(a), yb = y(b), l = Math.hypot(b - a, yb - ya);
        put(new THREE.BoxGeometry(style === 'truss' ? 1.6 : .9, style === 'truss' ? 1.6 : .9, l + .3).rotateX(-Math.atan2(yb - ya, b - a)).translate(x, (ya + yb) / 2, (a + b) / 2), col, 1);
        put(box(.22, Math.max(.2, ya - dh), .22, x, (ya + dh) / 2, a), col, 1);
        const c = Math.cos(ry), sn = Math.sin(ry); lamps.push(cx + x * c + a * sn, ya + 1, cz - x * sn + a * c); if (i % 2) lamps.push(cx + x * .8 * c + a * sn, dh + 7, cz - x * .8 * sn + a * c);
      }
    }
  }
  const src = merge(parts), g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'aTint']) g.setAttribute(n, src.attributes[n]);
  const mat = new THREE.ShaderMaterial({ uniforms: env, side: THREE.DoubleSide, fragmentShader: FRAG, vertexShader: /* glsl */`${ENV} attribute vec4 aTint; varying vec3 vP,vN; varying vec4 vC; varying float vE;
    void main(){ vP=position; vN=normal; vC=vec4(aTint.rgb,.6); vE=0.; if(aTint.w>.5){ float w=length(uWind)/60.; vP.y+=sin(uTime*1.7+(position.x+position.z)*.011)*1.5*w; vP.x+=sin(uTime*1.1+position.z*.008)*.8*w; } gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }` });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.matrixAutoUpdate = false; group.add(m);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3));
  group.userData.lampGeo = lg;
}

// ---------- the Statue: always standing, torch always lit ----------
function buildLiberty(group, env) {
  const V = (a) => a.map(([r, y]) => new THREE.Vector2(r, y)), lathe = (a, n = 14) => new THREE.LatheGeometry(V(a), n), G = [.12, .2, .165], P = [.24, .215, .175], parts = [];
  const star = new THREE.Shape(); for (let i = 0; i < 22; i++) { const r = i % 2 ? 33 : 52, a = i / 22 * Math.PI * 2; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  parts.push({ g: new THREE.ExtrudeGeometry(star, { depth: 11, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, 2, 0), c: P });
  parts.push({ g: new THREE.CylinderGeometry(9.5, 15, 34, 4).rotateY(Math.PI / 4).translate(0, 30, 0), c: P }, { g: box(16, 2.4, 16, 0, 47, 0), c: P });
  parts.push({ g: lathe([[5.6, 48], [5.2, 54], [4.7, 62], [4.3, 70], [4, 75], [3.4, 79], [1.5, 81.3], [1.35, 82.4]]), c: G }, { g: new THREE.SphereGeometry(1.9, 10, 8).scale(.9, 1.2, 1).translate(0, 84, 0), c: G });
  for (let i = 0; i < 7; i++) parts.push({ g: new THREE.ConeGeometry(.22, 3.4, 4).translate(0, 3.1, 0).rotateZ((i - 3) * .42).translate(0, 85, 0), c: G });
  parts.push({ g: new THREE.CylinderGeometry(.85, 1.25, 13, 8).rotateZ(-.16).translate(4.1, 85, 0), c: G }, { g: cyl(1.5, .5, 1.6, 8, 5.4, 92.2, 0), c: G }, { g: new THREE.ConeGeometry(.9, 3, 8).translate(5.4, 94.4, 0), c: [1, .72, .3], id: 2 }, { g: box(2.6, 5.4, .8, -3.6, 73, 3.2), c: G });
  const src = merge(parts), g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'aTint']) g.setAttribute(n, src.attributes[n]);
  g.rotateY(2.4); g.translate(-2702, 0, 7863);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: env, side: THREE.DoubleSide, fragmentShader: FRAG.replace('+vC.rgb*vE;', '+vC.rgb*vE+vC.rgb*vec3(1.,.95,.8)*.55*smoothstep(0.,40.,vP.y)*(1.-step(.1,vE));'), vertexShader: 'attribute vec4 aTint; varying vec3 vP,vN; varying vec4 vC; varying float vE; void main(){ vP=position; vN=normal; vC=vec4(aTint.rgb,.4); vE=aTint.w>1.5?9.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }' }));
  m.frustumCulled = false; m.matrixAutoUpdate = false; group.add(m);
}
