import * as THREE from 'three';
import { ENV } from './env.js';

const QUAD = new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]);
const quadGeo = (n, attrs) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(QUAD, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, s] of Object.entries(attrs)) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * s), s)); g.instanceCount = n; return g; };
const LIT = /* glsl */`uniform sampler2D uWorld; uniform vec2 uRes;
  void hide(float d){ if(texture2D(uWorld,gl_FragCoord.xy/uRes).a<d-3.) discard; }
  vec3 inAir(vec3 c,vec3 p,float d){ return mix(haze(normalize(p-uCam)),c,exp(-d*uSigma*1.1)); }`;

/** Everything torn loose: flying debris, blowouts, smoke, transformer flashes, spray, the probe. */
export function buildEffects(env, quality, worldTex, res) {
  const group = new THREE.Group(), U = { ...env, uWorld: { value: worldTex }, uRes: res };
  const add = (g, mat, order) => { const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = order; group.add(m); return m; };

  // ---------- debris tumbling past on the wind ----------
  const nD = quality.debris, dg = quadGeo(nD, { aSeed: 4 }); for (let i = 0; i < nD * 4; i++) dg.attributes.aSeed.array[i] = Math.random();
  const uOff = { value: new THREE.Vector3() }, uAmt = { value: 0 };
  add(dg, new THREE.ShaderMaterial({ uniforms: { ...U, uOff, uAmt }, side: THREE.DoubleSide,
    vertexShader: /* glsl */`uniform vec3 uCam,uOff; uniform float uTime,uAmt; attribute vec4 aSeed; varying vec3 vP,vN; varying vec3 vC; varying vec2 vQ;
      const float B=210.; mat3 rx(vec3 a,float t){ float c=cos(t),s=sin(t); vec3 q=a*(1.-c); return mat3(q.x*a.x+c,q.x*a.y+s*a.z,q.x*a.z-s*a.y,q.y*a.x-s*a.z,q.y*a.y+c,q.y*a.z+s*a.x,q.z*a.x+s*a.y,q.z*a.y-s*a.x,q.z*a.z+c); }
      void main(){ float k=aSeed.w, big=step(.9,k); vec3 p=mod(aSeed.xyz*B+uOff*(.8+.35*fract(k*7.))+vec3(0.,sin(uTime*(1.+k)+k*40.)*6.,0.),B)-B*.5;
        float on=step(fract(k*13.7),uAmt)*smoothstep(105.,80.,length(p))*smoothstep(9.,16.,length(p)); vec2 s=mix(vec2(.10,.14)+.35*fract(k*31.)*vec2(1.,.6),vec2(1.7,.75),big*step(.4,fract(k*57.)));
        mat3 R=rx(normalize(vec3(k-.5,fract(k*5.)-.5,.4)),uTime*(5.+9.*fract(k*17.))+k*60.); vN=R*vec3(0.,0.,1.); vQ=position.xy; vP=uCam+p+R*(vec3(position.xy*s*on,0.));
        float c=fract(k*91.); vC=c<.3?vec3(.35,.34,.31):c<.5?vec3(.05,.07,.03):c<.7?vec3(.16,.11,.06):c<.85?vec3(.09,.10,.11):vec3(.32,.09,.03); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`${ENV}${LIT} varying vec3 vP,vN,vC; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); if(length(max(abs(vQ)-.55-.4*hash21(floor(vQ*3.)+vC.xy*9.),0.))>.12) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N;
      vec3 c=vC*(mix(uHazeCold,uCloudLight*1.6,N.y*.5+.5)*2.+flashOn(vP,N)*2.)+pow(max(dot(reflect(normalize(vP-uCam),N),vec3(0.,1.,0.)),0.),12.)*uCloudLight*.8; gl_FragColor=vec4(inAir(c,vP,d),1.); }` }), 12);

  // ---------- the tornado's own debris field: sheet metal, timber, trees and cars in orbit ----------
  const nO = quality.debris, og = quadGeo(nO, { aSeed: 4 }); for (let i = 0; i < nO * 4; i++) og.attributes.aSeed.array[i] = Math.random();
  const orbit = add(og, new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: /* glsl */`uniform vec3 uCam; uniform vec4 uCore; uniform float uTime; attribute vec4 aSeed; varying vec3 vP,vN,vC; varying vec2 vQ;
      void main(){ float k=aSeed.w, h=fract(aSeed.y+uTime*(.012+.03*aSeed.x)), y=pow(h,1.7)*430.+4., R=mix(80.,330.,aSeed.x*aSeed.x)*(1.+h*.9)+30.*sin(uTime*.7+k*40.), a=aSeed.z*6.2832-uTime*(105./(R+45.))*(.85+.3*k); float g=y/600.;
        vec3 c=vec3(uCore.x+70.*g*g+cos(a)*R,y,uCore.y-85.*g*g+sin(a)*R); float t=uTime*(2.+5.*fract(k*17.))+k*60.; vec3 X=normalize(vec3(cos(t),sin(t*.7),sin(t))), Y=normalize(cross(X,vec3(sin(t*.6),.4,cos(t*.8)))); vN=cross(X,Y); vQ=position.xy;
        float big=step(.82,fract(k*57.)); vec2 s=mix(vec2(1.5,.7)+2.2*vec2(fract(k*31.),fract(k*77.)*.5),vec2(5.2,3.),big)*mix(.55,1.,uCore.w); s=max(s,vec2(.0017*distance(c,uCam))); s*=smoothstep(0.,.05,h)*smoothstep(1.,.8,h)*step(k,.35+.65*uCore.w); vP=c+X*position.x*s.x+Y*position.y*s.y;
        float q=fract(k*91.); vC=q<.35?vec3(.3,.3,.29):q<.55?vec3(.04,.055,.025):q<.75?vec3(.14,.1,.06):q<.9?vec3(.06,.065,.07):vec3(.4,.3,.03); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`${ENV}${LIT} varying vec3 vP,vN,vC; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); if(length(max(abs(vQ)-.5-.45*hash21(floor(vQ*3.)+vC.xy*9.),0.))>.1) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N; float f=length(vP.xz-uCore.xy);
      vec3 c=vC*(mix(uHazeCold,uCloudLight*1.6,N.y*.5+.5)*1.6+flashOn(vP,N)*2.); c=inAir(c,vP,d); gl_FragColor=vec4(c,1.); }` }), 12); orbit.visible = false;

  // ---------- blowouts: glass and cladding bursting off a facade ----------
  const NB = quality.bursts, PER = 70, bg = quadGeo(NB * PER, { aO: 4, aN: 4, aS: 4 }); { const s = bg.attributes.aS.array, o = bg.attributes.aO.array; for (let i = 0; i < s.length; i++) s[i] = Math.random(); for (let i = 3; i < o.length; i += 4) o[i] = -99; }
  add(bg, new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: /* glsl */`uniform vec3 uCam; uniform float uTime; uniform vec2 uWind; attribute vec4 aO,aN,aS; varying vec3 vP,vN; varying float vK; varying vec2 vQ;
      void main(){ float t=uTime-aO.w; vec3 w=vec3(uWind.x,0.,uWind.y); float live=step(0.,t)*step(t,7.); vec3 n=vec3(aN.x,0.,aN.y), s=vec3(-n.z,0.,n.x);
        vec3 p=aO.xyz+s*(aS.x-.5)*aN.z+vec3(0.,(aS.y-.5)*aN.w,0.); float t0=max(t-aS.z*.9,0.), dr=1.-exp(-t0*.7); float big=step(.86,aS.w);
        p+=(n*(8.+16.*aS.x)+vec3(0.,(aS.y-.35)*12.,0.))*dr+w*(t0-dr/.7)*(.5+.5*aS.w)-vec3(0.,1.,0.)*(t0*t0*mix(1.8,1.,big)); p.x+=sin(t0*3.+aS.w*50.)*1.5*dr;
        float a=t0*(4.+9.*aS.z)+aS.w*30.; vec3 X=normalize(vec3(cos(a),sin(a*.7),sin(a))), Y=normalize(cross(X,vec3(sin(a*.6),.4,cos(a*.8)))); vN=cross(X,Y); vec2 z=mix(vec2(.35,.5)*(.5+aS.y),vec2(2.4,1.5)*(.6+aS.x),big);
        z=max(z,vec2(.0011*distance(p,uCam))); vP=p+(X*position.x*z.x+Y*position.y*z.y)*live*step(.001,t0); vK=big; vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`${ENV}${LIT} varying vec3 vP,vN; varying float vK; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); vec3 N=normalize(vN), V=(uCam-vP)/d; vec3 R=reflect(-V,N); R.y=abs(R.y);
      vec3 gl=skyFar(R)*1.5+pow(max(R.y,0.),7.)*uCloudLight*3.+flashOn(vP,R)*1.6, pn=vec3(.2,.19,.17)*(uCloudLight*2.4+flashOn(vP,N)*2.); gl_FragColor=vec4(inAir(mix(gl,pn,vK),vP,d),1.); }` }), 11);
  let bi = 0;
  const burst = (x, y, z, nx, nz, w = 16, h = 14) => { const { aO, aN } = bg.attributes; for (let i = bi * PER; i < (bi + 1) * PER; i++) { aO.array.set([x, y, z, env.uTime.value], i * 4); aN.array.set([nx, nz, w, h], i * 4); } aO.needsUpdate = aN.needsUpdate = true; bi = (bi + 1) % NB; };

  // ---------- soft puffs: engine smoke, facade dust, sea spray, steam ----------
  const NP = quality.puffs, pg = quadGeo(NP, { aO: 4, aV: 4, aC: 4 }); for (let i = 3; i < NP * 4; i += 4) pg.attributes.aO.array[i] = -99;
  add(pg, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: /* glsl */`uniform vec3 uCam; uniform float uTime; uniform vec2 uWind; attribute vec4 aO,aV,aC; varying vec2 vQ; varying vec4 vC; varying vec3 vP; varying float vR;
      void main(){ float life=abs(aC.w), t=(uTime-aO.w)/life; float on=step(0.,t)*step(t,1.); float s=aV.w*(.35+1.5*sqrt(max(t,0.))); vec3 p=aO.xyz+aV.xyz*(1.-exp(-t*3.))*life*.33+vec3(uWind.x,1.2,uWind.y)*t*life*.55;
        float a=aO.w*7.+t*1.2; vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy; vQ=position.xy; vR=fract(aO.w*3.7); vC=vec4(aC.rgb,smoothstep(0.,.06,t)*(1.-t)*(1.-t)); vP=p; vec4 m=viewMatrix*vec4(p,1.); m.xy+=q*s*on; gl_Position=projectionMatrix*m; }`,
    fragmentShader: /* glsl */`${ENV}${LIT} varying vec2 vQ; varying vec4 vC; varying vec3 vP; varying float vR; void main(){ float d=distance(vP,uCam); float wd=texture2D(uWorld,gl_FragCoord.xy/uRes).a; float n=texture2D(uNoise2,vQ*.17+vR).a; float r=length(vQ), a=smoothstep(1.,.1,r+(n-.5)*.9)*smoothstep(1.,.7,r)*vC.a*clamp((wd-d)/6.,0.,1.)*smoothstep(5.,20.,d);
      vec3 c=vC.rgb*(uCloudLight*2.+uHazeCold+uSunCol*uClear*.3+flashOn(vP,vec3(0.,1.,0.))*1.2); a*=.75; gl_FragColor=vec4(inAir(c,vP,d)*a,a); }` }), 14);
  let pi = 0;
  const puff = (p, v, size, life, c) => { const { aO, aV, aC } = pg.attributes; aO.array.set([p.x, p.y, p.z, env.uTime.value], pi * 4); aV.array.set([v.x, v.y, v.z, size], pi * 4); aC.array.set([...c, life], pi * 4); aO.needsUpdate = aV.needsUpdate = aC.needsUpdate = true; pi = (pi + 1) % NP; };

  // ---------- transformer flashes ----------
  const uArc = { value: new THREE.Vector4() }, uArcC = { value: new THREE.Vector3(.25, .8, 1) }, ag = quadGeo(1, {});
  const arcMesh = add(ag, new THREE.ShaderMaterial({ uniforms: { ...U, uArc, uArcC }, transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
    vertexShader: 'uniform vec4 uArc; varying vec2 vQ; void main(){ vQ=position.xy; vec4 m=viewMatrix*vec4(uArc.xyz,1.); m.xy+=position.xy*260.; m.z+=30.; gl_Position=projectionMatrix*m; }',
    fragmentShader: /* glsl */`${ENV}${LIT} uniform vec4 uArc; uniform vec3 uArcC; varying vec2 vQ; void main(){ float d=distance(uArc.xyz,uCam), wd=texture2D(uWorld,gl_FragCoord.xy/uRes).a; float r=length(vQ), vis=smoothstep(-260.,40.,wd-d); float a=atan(vQ.y,vQ.x); float sp=pow(texture2D(uNoise2,vec2(a*.5,uTime*.7)).a,3.)*exp(-r*7.)*2.5;
      gl_FragColor=vec4((uArcC*(exp(-r*r*16.)*.8+exp(-r*4.)*.16*step(r,1.)*(1.-r)+sp*(1.-r))*2.6+vec3(1.)*exp(-r*r*420.)*14.)*uArc.w*vis*exp(-d*uSigma*.7)*step(r,1.),0.); }` }), 13);

  // ---------- bridge lamps and emergency lights share one point cloud ----------
  // ---------- dropsonde under a small chute ----------
  const probe = new THREE.Group(), lm = (c, e = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, side: THREE.DoubleSide, emissive: c, emissiveIntensity: e });
  const can = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.5, 12), lm(0xe8e8e4)); probe.add(can, new THREE.Mesh(new THREE.CylinderGeometry(.165, .165, .25, 12).translate(0, -.3, 0), lm(0xff5a1c, .5)));
  const chute = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 6, 0, Math.PI * 2, 0, Math.PI * .42).scale(1, .8, 1).translate(0, 3.6, 0), lm(0xff6a2b, .25)); probe.add(chute);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; probe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, .7, 0), new THREE.Vector3(Math.cos(a) * 1.62, 3.95, Math.sin(a) * 1.62)]), new THREE.LineBasicMaterial({ color: 0x999999 }))); }
  const lamp = new THREE.PointLight(0xff4422, 0, 30); probe.add(lamp); probe.visible = false; probe.traverse((o) => { o.frustumCulled = false; }); group.add(probe);

  // ---------- things dropped by parachute: rafts and sensor pods, which then ride the sea ----------
  const hideFar = (m) => { m.onBeforeCompile = (s) => { s.uniforms.uWorld = U.uWorld; s.uniforms.uRes2 = res; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vDist;').replace('#include <project_vertex>', '#include <project_vertex>\nvDist=length(mvPosition.xyz);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDist; uniform sampler2D uWorld; uniform vec2 uRes2;').replace('void main() {', 'void main() { if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<vDist-4.) discard;'); }; return m; };
  const drops = Array.from({ length: 7 }, () => {
    const g = new THREE.Group(), raft = new THREE.Group(), pod = new THREE.Group(), M = (c, e) => hideFar(lm(c, e));
    raft.add(new THREE.Mesh(new THREE.TorusGeometry(2.6, .62, 8, 18).rotateX(Math.PI / 2), M(0xff5a10, .35)), new THREE.Mesh(new THREE.ConeGeometry(2.5, 2.3, 8, 1, true).translate(0, 1.4, 0), M(0xff7a1c, .4)));
    pod.add(new THREE.Mesh(new THREE.CylinderGeometry(.8, 1.3, 2.6, 10), M(0xd8dad6, 0)), new THREE.Mesh(new THREE.CylinderGeometry(1.33, 1.33, .5, 10), M(0xff5a1c, .6)));
    const ch = new THREE.Mesh(new THREE.SphereGeometry(4.2, 14, 6, 0, Math.PI * 2, 0, Math.PI * .42).scale(1, .8, 1).translate(0, 7.4, 0), M(0xff6a2b, .25)); g.add(raft, pod, ch); g.visible = false; g.traverse((o) => { o.frustumCulled = false; }); group.add(g); return { g, raft, pod, ch, on: false };
  });
  let di = 0;
  const drop = (kind, x, y, z, vx, vz) => { const d = drops[di]; di = (di + 1) % drops.length; Object.assign(d, { lift: null, live: false, on: true, kind, x, y, z, vx, vy: -6, vz, t: 0, wet: false }); d.raft.visible = kind === 'raft'; d.pod.visible = kind !== 'raft'; d.ch.visible = true; d.g.visible = true; return d; };
  // ---------- flares, strobes and searchlights: drawn with the world, so the water reflects them ----------
  const NL = 72, lg = quadGeo(NL, { aG: 4, aK: 4 }); let ln = 0;
  const lights = new THREE.Mesh(lg, new THREE.ShaderMaterial({ uniforms: env, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `${ENV} attribute vec4 aG,aK; varying vec2 vQ; varying vec3 vK; void main(){ vQ=position.xy; float d=distance(aG.xyz,uCam); vK=aK.rgb*aK.w*exp(-d*uSigma*.12)*mix(.22,1.,smoothstep(60.,700.,d)); vec4 m=viewMatrix*vec4(aG.xyz,1.); m.xy+=position.xy*max(aG.w,.011*d)*step(.001,aK.w); m.xyz*=1.-min(12./d,.5); gl_Position=projectionMatrix*m; }`,
    fragmentShader: 'varying vec2 vQ; varying vec3 vK; void main(){ float r=dot(vQ,vQ); if(r>1.) discard; float f=1.-r; gl_FragColor=vec4(vK*(exp(-r*70.)*9.+exp(-r*14.)*.9+exp(-r*3.5)*.16*f)+vec3(1.)*max(vK.r,vK.b)*exp(-r*220.)*5.,0.); }' }));
  lights.frustumCulled = false; lights.renderOrder = 6;
  // The same lights again where only sky is behind them. Drawn after the clouds, or the whole cloud would fog them out.
  const lm2 = lights.material.clone(); lm2.uniforms = { ...env, uWorld: U.uWorld, uRes2: res }; lm2.fragmentShader = lm2.fragmentShader.replace('void main(){', 'uniform sampler2D uWorld; uniform vec2 uRes2; void main(){ if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<50000.) discard; ');
  const skyLights = new THREE.Mesh(lg, lm2); skyLights.frustumCulled = false; skyLights.renderOrder = 6; group.add(skyLights);
  const light = (x, y, z, size, c, i) => { if (ln >= NL) return; lg.attributes.aG.array.set([x, y, z, size], ln * 4); lg.attributes.aK.array.set([c[0], c[1], c[2], i], ln * 4); ln++; };

  const off = uOff.value;
  return {
    group, uniforms: U, burst, puff, probe, chute, uArc, uArcC, orbit, lights, light, drop, drops,
    solid: (c, rough, e) => { const m = hideFar(lm(c, e)); m.roughness = rough; return m; },
    reset() { for (const d of drops) { d.on = false; d.g.visible = false; } ln = 0; },
    /** Moves drops and sends this frame's lights to the GPU. Call after the mission has run. */
    settle(dt, t, sea, core) {
      for (const d of drops) { if (!d.on) continue; d.t += dt; if (d.lift) { const l = d.lift; l.a -= dt * (2.6 - Math.min(1.6, d.y / 400)); l.r += (70 + d.y * .22 - l.r) * dt * .8; d.y += dt * 34; d.x = core.x + Math.cos(l.a) * l.r + d.y * .1; d.z = core.z + Math.sin(l.a) * l.r - d.y * .12; light(d.x, d.y, d.z, 60, [.2, 1, .5], (t * 4 + d.x) % 1 < .4 ? 3.2 : 1); d.g.position.set(d.x, d.y, d.z); d.g.rotation.set(t * 3, t * 5, t * 2); if (d.y > 620) { d.on = false; d.g.visible = false; } continue; } const lv = Math.max(sea.height(d.x, d.z), 1); if (!d.wet) { const k = Math.min(1, Math.max(0, (d.t - .5) * 2)); d.ch.scale.set(.1 + k * .9, .3 + k * .7, .1 + k * .9); d.vy += ((k > 0 ? -17 : -60) - d.vy) * (1 - Math.exp(-dt * 2)); const e = Math.exp(-dt * (.5 + k)); d.vx *= e; d.vz *= e; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < lv) { d.wet = true; d.ch.visible = false; puff({ x: d.x, y: lv, z: d.z }, { x: 0, y: 14, z: 0 }, 9, 1.6, [.7, .74, .76]); } } else d.y = lv + .3; d.g.position.set(d.x, d.y, d.z); d.g.rotation.set(Math.sin(t * 1.3 + d.x) * .22, d.t * .3, Math.sin(t * 1.7 + d.z) * .22); const on = (t * 1.6 + d.x) % 1 < .16; light(d.x, d.y + 3.5, d.z, on ? 46 : 12, d.kind === 'raft' ? [1, .9, .7] : d.live ? [.2, 1, .5] : [1, .45, .1], on ? 3 : .25); }
      for (let i = ln; i < NL; i++) lg.attributes.aK.array[i * 4 + 3] = 0; lg.attributes.aG.needsUpdate = lg.attributes.aK.needsUpdate = true; ln = 0;
    },
    update(dt, camDelta, wind, debris) {
      off.x += wind.x * dt * .9 - camDelta.x; off.y += -camDelta.y + dt * 1.5; off.z += wind.y * dt * .9 - camDelta.z; uAmt.value = debris; arcMesh.visible = uArc.value.w > .003;
    },
  };
}

/** Bridge cable lamps, lit until their district fails. World pass. */
export function buildLamps(geo, env, quality) {
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { ...env, uPx: quality.uPx }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `${ENV} uniform float uPx; varying float vA; void main(){ float d=distance(position,uCam), s=uPx*2./d; gl_PointSize=clamp(s,1.7,16.); vA=max(min(1.,s/1.7),.35)*powerAt(position.xz)*smoothstep(12000.,7000.,d); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fragmentShader: 'varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vec3(1.,.87,.66)*2.6*vA*exp(-r*3.5)*step(r,1.),0.); }' }));
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 5; return m;
}
