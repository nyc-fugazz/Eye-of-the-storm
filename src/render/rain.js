import * as THREE from 'three';
import { ENV } from './env.js';

const QUAD = new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]);

// Rain, snow, dust and hail share one system: particles wrap in a box around the camera and
// streak along their true motion relative to the plane.
export function buildPrecip(env, quality) {
  const group = new THREE.Group(), layers = [], uKind = { value: 0 };
  for (const [box, count, width, gain] of [[46, quality.rain * .8, .006, .8], [120, quality.rain * 1.3, .012, .8]]) {
    const n = Math.floor(count), seed = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) seed[i] = Math.random();
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(QUAD, 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); g.instanceCount = n;
    const u = { ...env, uOff: { value: new THREE.Vector3() }, uRel: { value: new THREE.Vector3(0, -10, 0) }, uPx: quality.uPx, uAmt: { value: 1 }, uKind };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
      vertexShader: /* glsl */`uniform vec3 uCam,uOff,uRel; uniform float uPx,uAmt,uKind; attribute vec4 aSeed; varying float vA; varying vec2 vQ; varying vec3 vD;
        const float B=${box.toFixed(1)};
        void main(){
          float snow=step(.5,uKind), wide=${width}*mix(1.,snow>1.5?1.:${box > 60 ? '4.5' : '5.6'},snow);
          vec3 p=mod(aSeed.xyz*B+uOff+snow*vec3(sin(aSeed.w*50.+uOff.y*.4),0.,cos(aSeed.w*70.+uOff.y*.3))*.7,B)-B*.5; vec3 st=uRel*mix(.009+.008*aSeed.w*aSeed.w,.0042,snow); float L=length(st);
          vec3 a=p-st*.5, q=a+st*position.y; vec3 side=normalize(cross(st,q)+1e-5); float d=length(q);
          float w=max(wide*(.6+.8*aSeed.w),.5*d/uPx); q+=side*w*position.x;
          float edge=smoothstep(B*.5,B*.33,length(p)); vA=edge*smoothstep(3.,8.,d)*clamp(wide/w,.1,1.)*float(${gain})*min(uAmt,1.4)*step(aSeed.w,uAmt*.9+.15)/(1.+L*.22*(1.-snow)); vQ=vec2(position.x,position.y); vD=normalize(q);
          gl_Position=projectionMatrix*viewMatrix*vec4(q+uCam,1.);
        }`,
      fragmentShader: /* glsl */`${ENV} uniform float uKind; varying float vA; varying vec2 vQ; varying vec3 vD;
        void main(){ vec3 fl=uFlashCol[0]*uFlash[0].w+uFlashCol[1]*uFlash[1].w; vec3 c=haze(vD)*1.5+uCloudLight*.5+fl*.3; float e=smoothstep(0.,.25,vQ.y)*smoothstep(1.,.75,vQ.y);
          if(uKind<.5) gl_FragColor=vec4(c*vA*1.25*e,0.);
          else if(uKind<1.5){ float a=vA*e*smoothstep(1.,.2,abs(vQ.x))*.95; gl_FragColor=vec4((uCloudLight*2.6+haze(vD)*.8+fl*.5)*a,a*.75); }
          else { float a=vA*e*.8; gl_FragColor=vec4(vec3(.30,.17,.07)*(uCloudLight.g*3.+fl)*a,a*.8); } }`,
    }));
    m.frustumCulled = false; m.renderOrder = 20; group.add(m); layers.push({ u, box });
  }
  const off = new THREE.Vector3(), M = 46 * 120;
  return {
    group, uKind,
    update(dt, camDelta, vel, wind, fall, amount) {
      off.x += wind.x * dt - camDelta.x; off.y += -fall * dt - camDelta.y; off.z += wind.y * dt - camDelta.z;
      for (const l of layers) {
        l.u.uOff.value.set(((off.x % l.box) + l.box) % l.box, ((off.y % l.box) + l.box) % l.box, ((off.z % l.box) + l.box) % l.box);
        l.u.uRel.value.set(wind.x - vel.x, -fall - vel.y, wind.y - vel.z); l.u.uAmt.value = amount;
      }
      off.x %= M; off.y %= M; off.z %= M;
    },
  };
}
