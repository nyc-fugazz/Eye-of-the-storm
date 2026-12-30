import * as THREE from 'three';
// Rescue helicopter with a sweeping searchlight. Hidden correctly behind buildings through the shared drop material.
export function buildHeli(fx) {
  const g = new THREE.Group(), M = (c, r = .45, e = 0) => fx.solid(c, r, e), red = M(0xc8260c), white = M(0xc9cdcd), dark = M(0x10151a, .25);
  const add = (geo, m, x = 0, y = 0, z = 0, p = g) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); p.add(q); return q; };
  add(new THREE.SphereGeometry(1, 20, 14).scale(1.35, 1.45, 3.7), red); add(new THREE.SphereGeometry(1, 18, 12).scale(1.2, 1.12, 1.9), dark, 0, .12, -2.05); add(new THREE.BoxGeometry(2.74, .5, 4.4), white, 0, -.15, .4);
  add(new THREE.CylinderGeometry(.75, .32, 6.4, 12).rotateX(Math.PI / 2).translate(0, 0, 0), red, 0, .55, 5.6).rotation.y = Math.PI; add(new THREE.BoxGeometry(.22, 2.7, 1.5), white, 0, 1.8, 8.9); add(new THREE.BoxGeometry(3.6, .14, .9), white, 0, .7, 7.8); add(new THREE.BoxGeometry(1.4, .75, 2.9), white, 0, 1.6, .5); add(new THREE.CylinderGeometry(.13, .13, 1, 8), dark, 0, 2.3, .3);
  for (const s of [1, -1]) { add(new THREE.CylinderGeometry(.09, .09, 5.2, 6).rotateX(Math.PI / 2), dark, s * 1.35, -1.85, 0); for (const z of [-1.2, 1.3]) add(new THREE.CylinderGeometry(.06, .06, 1, 5), dark, s * 1.15, -1.4, z); }
  const rotor = new THREE.Group(); rotor.position.set(0, 2.8, .3); g.add(rotor); for (let i = 0; i < 4; i++) { const b = add(new THREE.BoxGeometry(6.6, .05, .4).translate(3.6, 0, 0), dark, 0, 0, 0, rotor); b.rotation.y = i * Math.PI / 2; }
  const disc = add(new THREE.CircleGeometry(6.9, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x8a959c, transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide }), 0, 2.85, .3);
  const tail = new THREE.Group(); tail.position.set(.25, 2.4, 9.2); g.add(tail); add(new THREE.BoxGeometry(.04, 2.6, .22), dark, 0, 0, 0, tail); add(new THREE.BoxGeometry(.04, .22, 2.6), dark, 0, 0, 0, tail);
  const cone = add(new THREE.ConeGeometry(34, 190, 28, 1, true).translate(0, -95, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float vZ,vF; void main(){ vZ=-position.y/190.; vec3 n=normalize(normalMatrix*normal), e=normalize((modelViewMatrix*vec4(position,1.)).xyz); vF=pow(abs(dot(n,e)),1.8); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float vZ,vF; void main(){ gl_FragColor=vec4(vec3(.93,.96,1.)*vF*.05*(1.-vZ)*(1.-vZ)/(.05+vZ),1.); }' }), 0, -1.4, -2.4);
  g.visible = false; g.traverse((o) => { o.frustumCulled = false; }); fx.group.add(g);
  return {
    g, hide() { g.visible = false; },
    place(h, t, dt) { g.visible = true; g.position.set(h.x, h.y, h.z); g.rotation.set(h.pitch, -h.a, -h.bank, 'YXZ'); rotor.rotation.y += dt * 31; tail.rotation.x += dt * 60; disc.rotation.y += dt; cone.rotation.set(.5 + Math.sin(t * .7) * .3, 0, Math.sin(t * .9) * .42); },
  };
}
