import * as THREE from 'three';

// A four-engine turboprop built in code. +z is the nose here; the group is turned to face -z.
const L = 35.6, R = 1.75;

function livery() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const g = c.getContext('2d');
  // x runs nose to tail, y wraps round the hull (0 and 512 = belly, 256 = top)
  g.fillStyle = '#b4babc'; g.fillRect(0, 0, 2048, 512);
  g.fillStyle = '#27343f'; g.fillRect(0, 0, 2048, 112); g.fillRect(0, 400, 2048, 112);
  g.fillStyle = '#d4551c'; g.fillRect(0, 112, 2048, 11); g.fillRect(0, 389, 2048, 11);
  const im = g.getImageData(0, 0, 2048, 512), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 9; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
  g.strokeStyle = 'rgba(30,36,40,.26)'; g.lineWidth = 1.2;
  for (let x = 60; x < 2048; x += 74) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (const y of [64, 172, 214, 298, 340, 448]) { g.beginPath(); g.moveTo(0, y); g.lineTo(2048, y); g.stroke(); }
  g.fillStyle = 'rgba(20,20,20,.10)'; for (let i = 0; i < 60; i++) g.fillRect(Math.random() * 2048, Math.random() * 512, 40 + Math.random() * 190, 1 + Math.random() * 2);
  g.fillStyle = '#10161b';
  for (const y of [160, 344]) for (let x = 420; x < 1300; x += 118) { g.beginPath(); g.ellipse(x, y, 9, 12, 0, 0, 7); g.fill(); }
  // cockpit glazing
  for (const s of [1, -1]) { g.save(); g.translate(0, 256); g.scale(1, s); for (const [x, y, w, h] of [[118, 6, 26, 30], [122, 40, 30, 30], [134, 73, 34, 20]]) g.fillRect(x, y, w, h); g.restore(); }
  g.fillStyle = '#27343f'; g.font = '600 34px Arial'; g.textAlign = 'center';
  g.save(); g.translate(860, 190); g.fillText('STORM RESEARCH', 0, 0); g.restore();
  g.save(); g.translate(860, 322); g.rotate(Math.PI); g.fillText('STORM RESEARCH', 0, 0); g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; return t;
}

function hull(mat) {
  // [distance from nose, radius, vertical offset]
  const P = [[0, .02, -.38], [.25, .42, -.37], [.8, .82, -.33], [1.7, 1.2, -.24], [2.7, 1.44, -.12], [3.8, 1.66, -.02], [5.2, R, 0], [9, R, 0], [15, R, 0], [21, R, 0], [23.5, 1.66, .09], [26, 1.32, .36], [28.4, .86, .72], [30.2, .5, .95], [31, .33, 1.02], [35, .24, 1.05], [35.5, .13, 1.05], [L, .01, 1.05]];
  const curve = (k) => { const f = k * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), t = f - i; return P[i].map((v, a) => v + (P[i + 1][a] - v) * t); };
  const NU = 68, NV = 28, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) { const [z, r, y] = curve(i / NU); for (let j = 0; j <= NV; j++) { const a = j / NV * Math.PI * 2; pos.push(-Math.sin(a) * r, y - Math.cos(a) * r, L * .44 - z); uv.push(z / L, j / NV); } }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

// Lofted aerofoil between stations [x, y, leading-edge z, chord, thickness]; `up` stands it on end for the fin.
function wing(stations, mat, up = false) {
  const F = [[1, 0], [.7, .055], [.4, .088], [.18, .082], [.05, .045], [0, 0], [.05, -.028], [.18, -.042], [.4, -.045], [.7, -.026], [1, 0]], pos = [], idx = [], n = F.length;
  for (const [x, y, z, c, t] of stations) for (const [u, v] of F) { const h = v * c * t; pos.push(...(up ? [h, y, z - u * c] : [x, y + h, z - u * c])); }
  const flip = !up && stations[1][0] < stations[0][0];
  for (let s = 0; s < stations.length - 1; s++) for (let i = 0; i < n - 1; i++) { const a = s * n + i, b = a + n; idx.push(...(flip ? [a, a + 1, b, b, a + 1, b + 1] : [a, b, a + 1, b, b + 1, a + 1])); }
  const e = (stations.length - 1) * n; for (let i = 1; i < n - 2; i++) idx.push(...(flip ? [e, e + i, e + i + 1] : [e, e + i + 1, e + i]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); return m;
}

export function buildOrion() {
  const root = new THREE.Group(), body = new THREE.Group(); body.rotation.y = Math.PI; root.add(body);
  const M = (o) => new THREE.MeshStandardMaterial({ envMapIntensity: .8, side: THREE.DoubleSide, ...o });
  const skin = M({ map: livery(), roughness: .22, metalness: .3 }), metal = M({ color: 0x868e92, roughness: .27, metalness: .6 }), dark = M({ color: 0x20282e, roughness: .4, metalness: .4 }), white = M({ color: 0xa9afb1, roughness: .24, metalness: .3 }), orange = M({ color: 0xc84a14, roughness: .4, metalness: .1 }), soot = M({ color: 0x16181a, roughness: .7, metalness: .3 });
  body.add(hull(skin));
  const flex = [];
  for (const s of [1, -1]) {
    const w = new THREE.Group(); w.position.set(s * 1.1, -.95, 0);
    w.add(wing([[0, 0, 3.6, 5.9, 1.25], [s * 7, .72, 3.05, 4.3, 1.15], [s * 12.8, 1.32, 2.55, 2.75, 1.0], [s * 14.0, 1.45, 2.3, 2.2, .8]], metal));
    w.add(wing([[s * 12.9, 1.335, 2.56, 2.72, 1.08], [s * 14.05, 1.456, 2.31, 2.2, .86]], orange));
    for (const [x, y] of [[3.35, .62], [7.7, 1.02]]) {
      const n = new THREE.Group(); n.position.set(s * x, y, 3.4); w.add(n);
      const pts = [[0, 3.15], [.3, 3.05], [.52, 2.6], [.62, 1.6], [.66, .2], [.6, -1.8], [.42, -3.6], [.2, -4.6], [0, -4.8]].map(([r, z]) => new THREE.Vector2(r, z));
      const pod = new THREE.Mesh(new THREE.LatheGeometry(pts, 18).rotateX(Math.PI / 2), white); pod.scale.set(.95, 1.22, 1); n.add(pod);
      const intake = new THREE.Mesh(new THREE.TorusGeometry(.3, .09, 8, 16), soot); intake.position.set(0, .46, 2.72); n.add(intake);
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(.24, .3, .9, 12).rotateX(Math.PI / 2), soot); ex.position.set(0, .18, -4.5); n.add(ex);
      const prop = new THREE.Group(); prop.position.z = 3.2; n.add(prop);
      prop.add(new THREE.Mesh(new THREE.SphereGeometry(.34, 14, 10).scale(1, 1, 1.7), dark));
      const disc = new THREE.Mesh(new THREE.CircleGeometry(2.06, 40), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uA: { value: Math.random() * 6 } },
        vertexShader: 'varying vec2 vP; void main(){ vP=position.xy/2.06; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'varying vec2 vP; uniform float uA; void main(){ float r=length(vP), a=atan(vP.y,vP.x); float b=pow(.5+.5*cos((a-uA)*4.),3.); float tip=smoothstep(.9,.94,r)*(1.-smoothstep(.985,1.,r)); vec3 c=mix(vec3(.05),vec3(.3,.25,.12),tip); gl_FragColor=vec4(c,(.10+.24*b)*smoothstep(.12,.2,r)*(1.-smoothstep(.985,1.,r))+tip*.05); }',
      })); prop.add(disc); prop.userData.disc = disc; root.userData.props = [...(root.userData.props || []), prop];
    }
    body.add(w); flex.push([w, s]);
    body.add(wing([[s * .4, 1.02, -13.4, 3.5, 1.1], [s * 6.4, 1.62, -14.7, 1.75, .9]], white));
    // trailing static wicks and tip light
    const tip = new THREE.PointLight(s > 0 ? 0xff2211 : 0x22ff66, 0); tip.position.set(s * 15.1, .5, 1.4); body.add(tip);
  }
  body.add(wing([[0, .9, -10.6, 6.0, .95], [0, 3.2, -12.6, 3.9, .9], [0, 6.6, -14.3, 2.5, .8]], white, true));
  body.add(wing([[0, 5.3, -13.6, 3.08, .92], [0, 6.62, -14.3, 2.5, .86]], orange, true));
  const radome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), dark); radome.scale.set(1.35, .78, 2.1); radome.position.set(0, -1.85, 5.6); body.add(radome);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(.035, .05, 3.2, 8).rotateX(Math.PI / 2), orange); probe.position.set(0, -.38, L * .44 + 1.3); body.add(probe);
  for (const [z, h] of [[4, .5], [-1, .7], [-5, .45]]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.05, h, .5), dark); a.position.set(0, R + h / 2 - .05, z); body.add(a); }

  // Navigation lights, strobes and landing beams
  const glow = (color, x, y, z, size) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(...color) }, i: { value: 1 }, s: { value: size } },
      vertexShader: 'varying vec2 v; uniform float s; void main(){ v=position.xy*2.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*s; p.z+=.6; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float i; void main(){ float r=dot(v,v); gl_FragColor=vec4(c*i*(exp(-r*26.)*6.+exp(-r*5.)*.35)*step(r,1.),1.); }',
    })); m.position.set(x, y, z); body.add(m); return m.material.uniforms.i;
  };
  glow([1, .06, .03], 15.2, .5, 1.3, 2.6); glow([.05, 1, .25], -15.2, .5, 1.3, 2.6); glow([1, .95, .85], 0, 1.05, -L * .56, 2);
  const elmo = [glow([.35, .45, 1], 15.3, .5, 2.6, 3.4), glow([.35, .45, 1], -15.3, .5, 2.6, 3.4), glow([.35, .45, 1], 0, -.3, L * .44 + 2.8, 2.6)];
  const strobes = [glow([1, 1, 1], 15.2, .52, .3, 7), glow([1, 1, 1], -15.2, .52, .3, 7)], beacon = [glow([1, .07, .03], 0, 6.75, -15.4, 4), glow([1, .07, .03], 0, -2.0, 0, 3)];

  root.traverse((o) => { o.frustumCulled = false; });
  return {
    root,
    update(t, dt, flight, shake, engines = [1, 1, 1, 1], charge = 0) {
      root.userData.props.forEach((p, i) => { p.userData.disc.material.uniforms.uA.value += dt * (engines[[1, 0, 2, 3][i]] ? 47 : .8); });
      elmo.forEach((u, i) => { u.value = charge * (.25 + .75 * Math.random()) * (Math.sin(t * 3 + i * 2) > -.3 ? .5 : 0); });
      for (const [w, s] of flex) w.rotation.z = s * (.02 + shake * .022 + Math.abs(flight.bank) * .018);
      const k = t % 1.25, st = k < .05 || (k > .13 && k < .18) ? 1 : 0; strobes.forEach((u) => { u.value = st * 1.5; });
      const b = Math.pow(Math.max(0, Math.sin(t * 4.2)), 8); beacon.forEach((u) => { u.value = b; });
    },
  };
}
