import * as THREE from 'three';
import { ENV } from './env.js';

// Streaks wrap in a box around the camera; their slant comes from true motion relative to the plane.
export function buildRain(env, storm, quality) {
  const group = new THREE.Group(), layers = [];
  for (const [box, count, width, gain] of [[46, quality.rain * .8, .006, .8], [120, quality.rain * 1.3, .012, .8]]) {
    const n = Math.floor(count), seed = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) seed[i] = Math.random();
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); g.instanceCount = n;
    const u = { ...env, uOff: { value: new THREE.Vector3() }, uRel: { value: new THREE.Vector3(0, -10, 0) }, uPx: quality.uPx, uAmt: { value: 1 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: /* glsl */`uniform vec3 uCam,uOff,uRel; uniform float uPx,uAmt; attribute vec4 aSeed; varying float vA; varying float vY; varying vec3 vD;
        const float B=${box.toFixed(1)};
        void main(){
          vec3 p=mod(aSeed.xyz*B+uOff,B)-B*.5; vec3 st=uRel*(.009+.008*aSeed.w*aSeed.w); float L=length(st);
          vec3 a=p-st*.5, q=a+st*position.y; vec3 side=normalize(cross(st,q)+1e-5); float d=length(q);
          float w=max(${width}*(.6+.8*aSeed.w),0.5*d/uPx); q+=side*w*position.x;
          float edge=smoothstep(B*.5,B*.33,length(p)); vA=edge*smoothstep(3.,8.,d)*clamp(${width}/w,.10,1.)*float(${gain})*uAmt/(1.+L*.22); vY=position.y; vD=normalize(q);
          gl_Position=projectionMatrix*viewMatrix*vec4(q+uCam,1.);
        }`,
      fragmentShader: /* glsl */`${ENV} varying float vA; varying float vY; varying vec3 vD;
        void main(){ vec3 c=haze(vD)*1.5+uCloudLight*.5+uFlashCol*(uFlash[0].w+uFlash[1].w)*.3; gl_FragColor=vec4(c*vA*1.25*smoothstep(0.,.25,vY)*smoothstep(1.,.75,vY),1.); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 20; group.add(m); layers.push({ u, box });
  }
  const off = new THREE.Vector3();
  return {
    group,
    update(dt, camDelta, relVel, amount) {
      const fall = storm.rain * 10.5;
      off.x += storm.wind[0] * dt - camDelta.x; off.y += -fall * dt - camDelta.y; off.z += storm.wind[1] * dt - camDelta.z;
      for (const l of layers) {
        l.u.uOff.value.set(...['x', 'y', 'z'].map((k) => ((off[k] % l.box) + l.box) % l.box));
        l.u.uRel.value.set(storm.wind[0] - relVel.x, -fall - relVel.y, storm.wind[1] - relVel.z);
        l.u.uAmt.value = amount;
      }
      const m = 46 * 150; off.x %= m; off.y %= m; off.z %= m;
    },
  };
}
