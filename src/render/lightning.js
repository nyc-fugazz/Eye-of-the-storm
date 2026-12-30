import * as THREE from 'three';
import { ENV } from './env.js';

const MAX = 900;

export class Lightning {
  constructor(env, storm, points, worldTex, resolution) {
    Object.assign(this, { env, storm, points, scale: 1, next: 1.6, slot: 0, onStrike: null, t: 0 });
    this.flashes = [{ age: 99 }, { age: 99 }];
    const g = this.geo = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    g.setAttribute('aA', this.a); g.setAttribute('aB', this.b); g.instanceCount = 0;
    this.uI = { value: 0 };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...env, uI: this.uI, uWorld: { value: worldTex }, uRes: resolution, uPx: { value: 800 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: /* glsl */`uniform vec3 uCam; uniform vec2 uRes; attribute vec4 aA; attribute vec3 aB; varying float vX; varying float vD; varying float vW;
        void main(){ vec3 a=aA.xyz,b=aB,p=mix(a,b,position.y),v=p-uCam; vD=length(v); vec3 s=normalize(cross(b-a,v)); vW=aA.w;
          float w=max(1.1*aA.w,2.1*vD/uRes.y)*4.; p+=s*w*position.x+normalize(b-a)*(position.y-.5)*w*.25; vX=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: /* glsl */`${ENV} uniform sampler2D uWorld; uniform vec2 uRes; uniform float uI; varying float vX; varying float vD; varying float vW;
        void main(){ if(texture2D(uWorld,gl_FragCoord.xy/uRes).a<vD-6.) discard; float r=abs(vX);
          float core=smoothstep(.3,.1,r), halo=exp(-r*r*7.)*.16; gl_FragColor=vec4((vec3(1.)*core*7.+uFlashCol[0]*halo*5.)*uI*vW*exp(-vD*uSigma*.75),1.); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 10;
  }
  bolt(from, to) {
    let n = 0; const A = this.a.array, B = this.b.array;
    const seg = (p, q, w) => { if (n >= MAX) return; A.set([p.x, p.y, p.z, w], n * 4); B.set([q.x, q.y, q.z], n * 3); n++; };
    const rec = (p, q, dev, depth, w) => {
      if (depth === 0) return seg(p, q, w);
      const m = p.clone().lerp(q, .42 + Math.random() * .16); m.x += (Math.random() - .5) * dev; m.y += (Math.random() - .5) * dev * .5; m.z += (Math.random() - .5) * dev;
      rec(p, m, dev * .53, depth - 1, w); rec(m, q, dev * .53, depth - 1, w);
      if (depth > 2 && w > .2 && Math.random() < .42) {
        const L = p.distanceTo(q) * (.5 + Math.random() * .7), d = q.clone().sub(p).normalize();
        d.x += (Math.random() - .5) * 1.5; d.z += (Math.random() - .5) * 1.5; d.y *= .75;
        rec(m, m.clone().addScaledVector(d.normalize(), L), L * .32, depth - 2, w * .38);
      }
    };
    rec(from, to, from.distanceTo(to) * .28, 7, 1);
    this.geo.instanceCount = n; this.a.needsUpdate = this.b.needsUpdate = true;
  }
  strike(cam, fwd, kind) {
    const S = this.storm, f = this.flashes[this.slot], k = this.slot; this.slot ^= 1;
    const isBolt = kind ? kind !== 'cloud' : Math.random() < S.lightning.boltShare;
    const ang = Math.atan2(fwd.x, -fwd.z) + (Math.random() - .5) * 1.7, r = 1300 + Math.random() * 4200;
    let p = new THREE.Vector3(cam.x + Math.sin(ang) * r, S.cloudBase + 60 + Math.random() * 350, cam.z - Math.cos(ang) * r);
    if (isBolt) {
      let end = new THREE.Vector3(p.x + (Math.random() - .5) * 500, 0, p.z + (Math.random() - .5) * 500);
      const near = this.points.filter((q) => Math.hypot(q.x - cam.x, q.z - cam.z) < 6500 && (q.x - cam.x) * fwd.x + (q.z - cam.z) * fwd.z > 0);
      if (near.length && (kind === 'landmark' || Math.random() < S.lightning.landmarkShare)) {
        const q = near[Math.floor(Math.random() * near.length)]; end = new THREE.Vector3(q.x, q.y, q.z);
        p = new THREE.Vector3(q.x + (Math.random() - .5) * 420, S.cloudBase + 330, q.z + (Math.random() - .5) * 420);
      }
      this.bolt(p, end); this.boltSlot = k; p = p.clone().lerp(end, .3);
    }
    Object.assign(f, { age: 0, pos: p, power: (isBolt ? 1.5 : 1) * (.7 + Math.random() * .7), bolt: isBolt, strokes: [0, .07 + Math.random() * .06, .19 + Math.random() * .12, .36 + Math.random() * .2].slice(0, 2 + Math.floor(Math.random() * 3)) });
    this.onStrike?.(p.distanceTo(cam), isBolt);
  }
  /** A bolt between two exact points, for missions. */
  hit(from, to) {
    const k = this.slot, f = this.flashes[k]; this.slot ^= 1; this.bolt(from, to); this.boltSlot = k; const p = from.clone().lerp(to, .55);
    Object.assign(f, { age: 0, pos: p, power: 2.1, bolt: true, strokes: [0, .08, .2, .37, .5] }); this.onStrike?.(p.distanceTo(this.env.uCam.value), true); this.next = Math.max(this.next, .9);
  }
  update(dt, cam, fwd) {
    this.next -= dt;
    if (this.next <= 0) { const [a, b] = this.storm.lightning.every; this.next = (a + Math.random() * (b - a)) / Math.max(this.scale, .05); this.strike(cam, fwd); }
    this.uI.value *= Math.exp(-dt * 12);
    this.flashes.forEach((f, i) => {
      f.age += dt; let v = 0;
      if (f.strokes) for (const s of f.strokes) if (f.age >= s) v = Math.max(v, Math.exp(-(f.age - s) * (f.bolt ? 13 : 9)));
      const u = this.env.uFlash.value[i]; u.w = v > .004 ? v * f.power : 0; if (f.pos) { u.x = f.pos.x; u.y = f.pos.y; u.z = f.pos.z; }
      if (i === this.boltSlot && f.bolt) this.uI.value = v;
    });
    this.mesh.visible = this.uI.value > .01;
  }
}
