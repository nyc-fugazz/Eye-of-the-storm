import * as THREE from 'three';

// Four-engine storm-research turboprop, built in code. +z is the nose here; the group is turned to face -z.
const L = 35.6, R = 1.75, TAU = Math.PI * 2;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

// Weathering shared by every painted surface: panel seams, rivets, soot, oil, chips.
function weather(g, w, h, { px = 74, py = 46, soot = 0 } = {}) {
  g.lineWidth = 1.3; for (let x = px * .6; x < w; x += px * (.75 + rnd() * .5)) { g.strokeStyle = 'rgba(12,16,20,.42)'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(x + 1.5, 0); g.lineTo(x + 1.5, h); g.stroke(); g.fillStyle = 'rgba(15,18,22,.3)'; for (let y = 0; y < h; y += 7) { g.fillRect(x - 5, y, 1.4, 1.4); g.fillRect(x + 5, y, 1.4, 1.4); } }
  for (let y = py; y < h; y += py) { g.strokeStyle = 'rgba(12,16,20,.3)'; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  for (let i = 0; i < 230; i++) { const x = rnd() * w, y = rnd() * h, l = 20 + rnd() * 170, a = .03 + rnd() * .07; const q = g.createLinearGradient(x, 0, x + l, 0); q.addColorStop(0, `rgba(20,18,14,${a})`); q.addColorStop(1, 'rgba(20,18,14,0)'); g.fillStyle = q; g.fillRect(x, y, l, 1 + rnd() * 3.5); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '40,44,48' : '215,220,222'},${.05 + rnd() * .09})`; g.fillRect(rnd() * w, rnd() * h, 14 + rnd() * 70, 10 + rnd() * 34); }
  if (soot) { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(10,10,10,0)'); q.addColorStop(1, `rgba(10,10,10,${soot})`); g.fillStyle = q; g.fillRect(0, 0, w, h); }
}
// Paint schemes. a: upper skin, b: belly and lettering, c: stripe and tips, d: thin line, w: wings and tail
export const SCHEMES = {
  research: { a: '#aeb5b8', b: '#1d2a35', c: '#c94e17', d: '#e6e9ea', w: '#a3aaad', m: '#7d8589' },
  rescue: { a: '#d9dcdb', b: '#a81a12', c: '#a81a12', d: '#16325c', w: '#d3d6d5', m: '#9aa1a4' },
  taxi: { a: '#d99a06', b: '#121212', c: '#121212', d: '#d99a06', w: '#d99a06', m: '#c48c08', check: true },
  night: { a: '#14171d', b: '#07080b', c: '#5b2bd6', d: '#19c6d8', w: '#14171d', m: '#1b1f27' },
  subway: { a: '#8d9598', b: '#4b5357', c: '#1c4fa8', d: '#f0b400', w: '#8d9598', m: '#868e91', tags: true },
  gold: { a: '#c98f22', b: '#7a4c08', c: '#f5e2a8', d: '#fff6d8', w: '#c98f22', m: '#b98018', metal: .85 },
  pigeon: { a: '#7d858c', b: '#3c4249', c: '#1f7a55', d: '#7b2f86', w: '#868e95', m: '#6d757c', bars: true },
};
function hullPaint(P = SCHEMES.research) {
  const [c, g] = canvas(2048, 1024), [e, x] = canvas(1024, 512); // x: nose to tail, y wraps the hull (0 and 1024 belly, 512 top)
  g.fillStyle = P.a; g.fillRect(0, 0, 2048, 1024); g.fillStyle = P.b; g.fillRect(0, 0, 2048, 236); g.fillRect(0, 788, 2048, 236);
  g.fillStyle = P.c; g.fillRect(0, 236, 2048, 20); g.fillRect(0, 768, 2048, 20); g.fillStyle = P.d; g.fillRect(0, 256, 2048, 5); g.fillRect(0, 763, 2048, 5);
  if (P.check) for (const y of [262, 722]) for (let i = 0; i < 100; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#0c0c0c' : '#e9e6da'; g.fillRect(i * 20.5, y + j * 20, 20.5, 20); }
  if (P.tags) for (const s of [0, 1]) for (let i = 0; i < 26; i++) { g.fillStyle = ['#c5281c', '#f0b400', '#1d8a4a', '#d8447c', '#2a7fd0'][i % 5]; g.beginPath(); g.ellipse(1300 + rnd() * 560, (s ? 700 : 320) + (rnd() - .5) * 90, 20 + rnd() * 44, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); g.strokeStyle = '#0d0d0f'; g.lineWidth = 5; g.stroke(); }
  if (P.bars) { const q = g.createLinearGradient(180, 0, 620, 0); q.addColorStop(0, 'rgba(24,120,78,0)'); q.addColorStop(.35, 'rgba(24,130,84,.95)'); q.addColorStop(.7, 'rgba(128,40,140,.9)'); q.addColorStop(1, 'rgba(128,40,140,0)'); g.fillStyle = q; g.fillRect(180, 256, 440, 512); }
  weather(g, 2048, 1024, { px: 70, py: 64 });
  g.fillStyle = 'rgba(25,30,34,.55)'; g.fillRect(0, 492, 2048, 3); g.fillRect(0, 529, 2048, 3);
  x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512);
  for (const y of [326, 698]) for (let k = 0; k < 8; k++) { const px = 430 + k * 118; g.fillStyle = '#6e7679'; g.beginPath(); g.ellipse(px, y, 15, 19, 0, 0, 7); g.fill(); g.fillStyle = '#0a0e12'; g.beginPath(); g.ellipse(px, y, 11, 15, 0, 0, 7); g.fill(); if (k !== 2 && k !== 6) { x.fillStyle = k % 3 ? '#8a6a3c' : '#6f8a96'; x.beginPath(); x.ellipse(px / 2, y / 2, 5, 7, 0, 0, 7); x.fill(); } }
  for (const [y, k] of [[300, 0], [690, 0]]) { g.strokeStyle = 'rgba(15,20,24,.7)'; g.lineWidth = 2.4; g.strokeRect(1190, y, 62, 100); g.strokeRect(330, y + 4, 56, 92); }
  for (const s of [1, -1]) { g.save(); g.translate(0, 512); g.scale(1, s); g.fillStyle = '#0b1014'; for (const [a, b, w, h] of [[112, 5, 30, 52], [116, 64, 34, 50], [128, 121, 44, 40], [178, 118, 36, 36]]) { g.beginPath(); g.roundRect(a, b, w, h, 6); g.fill(); } x.save(); x.translate(0, 256); x.scale(1, s); x.fillStyle = '#25343a'; for (const [a, b, w, h] of [[58, 5, 11, 20], [60, 35, 13, 20]]) x.fillRect(a, b, w, h); x.restore(); g.restore(); }
  g.fillStyle = P.b; g.font = '700 58px Arial, sans-serif'; g.textAlign = 'center'; g.save(); g.translate(880, 370); g.scale(1, -1); g.fillText('STORM RESEARCH', 0, 0); g.restore(); g.save(); g.translate(880, 654); g.rotate(Math.PI); g.scale(1, -1); g.fillText('STORM RESEARCH', 0, 0); g.restore();
  return [tex(c), tex(e)];
}
function wingPaint(base, soot) { const [c, g] = canvas(1024, 512); g.fillStyle = base; g.fillRect(0, 0, 1024, 512); weather(g, 1024, 512, { px: 60, py: 58, soot: 0 }); if (soot) for (const x of soot) { const q = g.createLinearGradient(0, 60, 0, 512); q.addColorStop(0, 'rgba(8,8,8,0)'); q.addColorStop(.5, 'rgba(8,8,8,.62)'); q.addColorStop(1, 'rgba(8,8,8,.4)'); g.fillStyle = q; g.fillRect(x * 1024 - 21, 0, 42, 512); }
  g.fillStyle = 'rgba(10,13,16,.75)'; g.fillRect(0, 372, 1024, 4); g.fillRect(560, 376, 4, 136); g.fillRect(955, 376, 4, 136); g.fillStyle = 'rgba(15,17,20,.8)'; g.fillRect(0, 0, 1024, 26); return tex(c); }

function hull(mat) {
  const P = [[0, .02, -.38], [.12, .3, -.375], [.3, .5, -.37], [.8, .85, -.33], [1.7, 1.2, -.24], [2.7, 1.44, -.12], [3.8, 1.66, -.02], [5.2, R, 0], [9, R, 0], [15, R, 0], [21, R, 0], [23.5, 1.66, .09], [26, 1.32, .36], [28.4, .86, .72], [30.2, .5, .95], [31, .33, 1.02], [35, .24, 1.05], [35.5, .13, 1.05], [L, .01, 1.05]];
  const NU = 90, NV = 36, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) { const f = i / NU * (P.length - 1), k = Math.min(P.length - 2, Math.floor(f)), t = f - k, [z, r, y] = P[k].map((v, a) => v + (P[k + 1][a] - v) * t); for (let j = 0; j <= NV; j++) { const a = j / NV * TAU, bump = z > 3 && z < 5.6 ? .16 * Math.max(0, -Math.cos(a)) * Math.sin((z - 3) / 2.6 * Math.PI) : 0; pos.push(-Math.sin(a) * r, y - Math.cos(a) * (r + bump), L * .44 - z); uv.push(z / L, j / NV); } }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}
// Lofted aerofoil between stations [x, y, leading-edge z, chord, thickness]; `up` stands it on end for the fin.
function wing(st, mat, up = false) {
  const F = [[1, 0], [.85, .03], [.7, .055], [.55, .075], [.4, .088], [.28, .089], [.18, .082], [.1, .065], [.05, .045], [.015, .024], [0, 0], [.015, -.016], [.05, -.028], [.1, -.036], [.18, -.042], [.4, -.045], [.7, -.026], [1, 0]], pos = [], uv = [], idx = [], n = F.length, S = Math.abs((up ? st.at(-1)[1] - st[0][1] : st.at(-1)[0] - st[0][0]));
  for (const [x, y, z, c, t] of st) for (const [u, v] of F) { const h = v * c * t; pos.push(...(up ? [h, y, z - u * c] : [x, y + h, z - u * c])); uv.push(Math.abs(up ? y - st[0][1] : x - st[0][0]) / S, 1 - u); }
  const flip = !up && st[1][0] < st[0][0];
  for (let s = 0; s < st.length - 1; s++) for (let i = 0; i < n - 1; i++) { const a = s * n + i, b = a + n; idx.push(...(flip ? [a, a + 1, b, b, a + 1, b + 1] : [a, b, a + 1, b, b + 1, a + 1])); }
  const e = (st.length - 1) * n; for (let i = 1; i < n - 2; i++) idx.push(...(flip ? [e, e + i, e + i + 1] : [e, e + i + 1, e + i]));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return new THREE.Mesh(g, mat);
}

export function buildOrion() {
  const root = new THREE.Group(), body = new THREE.Group(); body.rotation.y = Math.PI; root.add(body); const props = [];
  // Wet metal: streaming water breaks up the reflections and the hull darkens underneath.
  const wet = { value: 0 }, M = (o) => { const m = new THREE.MeshStandardMaterial({ envMapIntensity: .85, side: THREE.DoubleSide, ...o }); m.onBeforeCompile = (s) => { s.uniforms.uWetT = wet; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc=(modelMatrix*vec4(position,0.)).xyz*0.+position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc; uniform float uWetT; float wh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float wn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y); }')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat stream=wn(vec2(vLoc.x*5.+vLoc.y*4.,vLoc.z*.55+uWetT*9.))*wn(vec2(vLoc.x*13.-vLoc.y*9.,vLoc.z*1.3+uWetT*17.)); roughnessFactor=clamp(roughnessFactor+.10-stream*.34,.06,1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(stream-.25,0.,stream-.25)*.07);'); }; return m; };
  const [hp, he] = hullPaint(), skin = M({ map: hp, emissiveMap: he, emissive: 0xffffff, emissiveIntensity: .8, roughness: .34, metalness: .22 }), metal = M({ map: wingPaint('#7d8589', [.17, .5]), roughness: .36, metalness: .5 }), dark = M({ color: 0x182028, roughness: .4, metalness: .35 }), white = M({ map: wingPaint('#a3aaad'), roughness: .34, metalness: .28 }), orange = M({ color: 0xb8420f, roughness: .4, metalness: .1 }), soot = M({ color: 0x0c0d0e, roughness: .75, metalness: .3 });
  body.add(hull(skin)); const flex = [];
  for (const s of [1, -1]) {
    const w = new THREE.Group(); w.position.set(s * 1.1, -.95, 0);
    w.add(wing([[0, 0, 3.6, 5.9, 1.25], [s * 3.4, .35, 3.33, 5.1, 1.2], [s * 7, .72, 3.05, 4.3, 1.15], [s * 12.8, 1.32, 2.55, 2.75, 1.0], [s * 14.0, 1.45, 2.3, 2.2, .8]], metal));
    w.add(wing([[s * 12.9, 1.335, 2.56, 2.72, 1.08], [s * 14.05, 1.456, 2.31, 2.2, .86]], orange));
    const fair = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), white); fair.scale.set(1.3, .75, 4.1); fair.position.set(-s * .2, .05, .7); w.add(fair);
    for (const [x, y] of [[3.35, .62], [7.7, 1.02]]) {
      const n = new THREE.Group(); n.position.set(s * x, y, 3.4); w.add(n);
      const pts = [[.3, 3.05], [.46, 2.8], [.56, 2.4], [.64, 1.6], [.67, .2], [.6, -1.8], [.43, -3.6], [.3, -4.3], [.26, -4.75]].map(([r, z]) => new THREE.Vector2(r, z));
      const pod = new THREE.Mesh(new THREE.LatheGeometry(pts, 24).rotateX(Math.PI / 2), white); pod.scale.set(.95, 1.25, 1); n.add(pod);
      const scoop = new THREE.Mesh(new THREE.CylinderGeometry(.34, .26, 1.3, 16, 1, true).rotateX(Math.PI / 2), white); scoop.position.set(0, .62, 2.35); n.add(scoop); const throat = new THREE.Mesh(new THREE.CircleGeometry(.31, 16), soot); throat.position.set(0, .62, 2.9); n.add(throat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.47, .045, 6, 24), dark); ring.scale.y = 1.25; ring.position.z = 2.8; n.add(ring);
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(.27, .33, 1.2, 14, 1, true).rotateX(Math.PI / 2), soot); ex.position.set(0, .22, -4.7); n.add(ex); const hot = new THREE.Mesh(new THREE.CircleGeometry(.25, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(.42, .07, .012) })); hot.rotation.y = Math.PI; hot.position.set(0, .22, -5.1); n.add(hot);
      const prop = new THREE.Group(); prop.position.z = 3.2; n.add(prop); const spin = new THREE.Mesh(new THREE.SphereGeometry(.34, 16, 12).scale(1, 1, 1.9), dark); prop.add(spin);
      const blades = new THREE.Group(); prop.add(blades); for (let b = 0; b < 4; b++) { const q = new THREE.Mesh(new THREE.BoxGeometry(.3, 1.75, .05).translate(0, 1.12, 0), dark); q.rotation.set(0, .5, 0); const h = new THREE.Group(); h.rotation.z = b * Math.PI / 2; h.add(q); blades.add(h); } blades.visible = false;
      const disc = new THREE.Mesh(new THREE.CircleGeometry(2.06, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uA: { value: rnd() * 6 }, uL: { value: new THREE.Vector3(.2, .2, .2) } },
        vertexShader: 'varying vec2 vP; void main(){ vP=position.xy/2.06; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'varying vec2 vP; uniform float uA; uniform vec3 uL; void main(){ float r=length(vP), a=atan(vP.y,vP.x); float b=pow(.5+.5*cos((a-uA)*4.),5.), b2=pow(.5+.5*cos((a+uA*.31)*4.),2.); float tip=smoothstep(.93,.96,r)*(1.-smoothstep(.985,1.,r)); vec3 c=mix(vec3(.12),vec3(.5,.38,.12),tip)*uL*2.; gl_FragColor=vec4(c,(.05+.17*b+.07*b2)*smoothstep(.12,.2,r)*(1.-smoothstep(.985,1.,r))+tip*.03); }' })); prop.add(disc);
      props.push({ disc, blades });
    }
    body.add(w); flex.push([w, s]); body.add(wing([[s * .4, 1.02, -13.4, 3.5, 1.1], [s * 6.4, 1.62, -14.7, 1.75, .9]], white));
    for (let i = 0; i < 5; i++) { const k = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .5, 4).rotateX(Math.PI / 2), soot); k.position.set(s * (9.5 + i * 1.2), .12 + i * .13, -.95 + i * .23); body.add(k); }
  }
  body.add(wing([[0, .9, -9.4, 7.2, .4], [0, 1.9, -11.2, 5.2, .85], [0, 3.2, -12.6, 3.9, .9], [0, 6.6, -14.3, 2.5, .8]], white, true)); body.add(wing([[0, 5.3, -13.6, 3.08, .92], [0, 6.62, -14.3, 2.5, .86]], orange, true));
  const radome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), dark); radome.scale.set(1.35, .8, 2.1); radome.position.set(0, -1.85, 5.6); body.add(radome);
  const probe = new THREE.Mesh(new THREE.CylinderGeometry(.03, .055, 3.4, 8).rotateX(Math.PI / 2), orange); probe.position.set(0, -.38, L * .44 + 1.4); body.add(probe);
  for (const [z, h] of [[6.5, .35], [4, .5], [-1, .75], [-5, .45]]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.05, h, .55), dark); a.position.set(0, R + h / 2 - .05, z); body.add(a); }
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 15.5, 4).rotateX(Math.PI / 2 - .3), soot); wire.position.set(0, 4.05, -5.8); body.add(wire);

  const glow = (color, x, y, z, size) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(...color) }, i: { value: 1 }, s: { value: size } },
      vertexShader: 'varying vec2 v; uniform float s; void main(){ v=position.xy*2.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*s; p.z+=.6; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float i; void main(){ float r=dot(v,v); gl_FragColor=vec4(c*i*(exp(-r*30.)*5.+exp(-r*6.)*.28)*step(r,1.),1.); }' })); m.position.set(x, y, z); body.add(m); return m.material.uniforms.i;
  };
  // Landing beams: light scattering off the rain ahead of the wings
  const beams = []; for (const s of [1, -1]) { const g = new THREE.ConeGeometry(4.6, 62, 24, 1, true).translate(0, -31, 0).rotateX(-Math.PI / 2 + .05); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } }, vertexShader: 'varying float vZ; varying float vF; void main(){ vZ=length(position)/62.; vec3 n=normalize(normalMatrix*normal), e=normalize((modelViewMatrix*vec4(position,1.)).xyz); vF=pow(abs(dot(n,e)),1.6); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float vZ; varying float vF; uniform float k; void main(){ gl_FragColor=vec4(vec3(1.,.95,.84)*vF*k*.085*(1.-vZ)*(1.-vZ)/(.08+vZ),1.); }' })); m.position.set(s * 5.4, -.7, 3.4); body.add(m); beams.push(m.material.uniforms.k); }
  glow([1, .06, .03], 15.2, .5, 1.3, 2.2); glow([.05, 1, .25], -15.2, .5, 1.3, 2.2); glow([1, .95, .85], 0, 1.05, -L * .56, 1.2);
  const elmo = [glow([.35, .45, 1], 15.3, .5, 2.6, 3.4), glow([.35, .45, 1], -15.3, .5, 2.6, 3.4), glow([.35, .45, 1], 0, -.3, L * .44 + 2.8, 2.6)];
  const strobes = [glow([1, 1, 1], 15.2, .52, .3, 4.6), glow([1, 1, 1], -15.2, .52, .3, 4.6)], beacon = [glow([1, .07, .03], 0, 6.75, -15.4, 3.2), glow([1, .07, .03], 0, -2.0, 0, 3)];
  root.traverse((o) => { o.frustumCulled = false; });
  const coats = {}; // each paint job is baked the first time it is worn
  return {
    root,
    paint(id) { const P = SCHEMES[id] ?? SCHEMES.research, c = coats[id] ??= { h: id === 'research' ? skin.map : hullPaint(P)[0], w: id === 'research' ? white.map : wingPaint(P.w), m: id === 'research' ? metal.map : wingPaint(P.m, [.17, .5]) }; skin.map = c.h; white.map = c.w; metal.map = c.m; orange.color.set(id === 'research' ? 0xb8420f : P.c); skin.metalness = P.metal ?? .22; white.metalness = P.metal ?? .28; metal.metalness = P.metal ?? .5; },
    update(t, dt, flight, shake, engines = [1, 1, 1, 1], charge = 0, light = null, rain = 1) {
      wet.value = (t * (1 + flight.boost * .6)) % 1000;
      props.forEach(({ disc, blades }, i) => { const on = engines[[1, 0, 2, 3][i]]; disc.material.uniforms.uA.value += dt * 47; disc.visible = !!on; blades.visible = !on; blades.rotation.z += dt * .7; if (light) disc.material.uniforms.uL.value.set(light.x, light.y, light.z); });
      elmo.forEach((u, i) => { u.value = charge * (.25 + .75 * Math.random()) * (Math.sin(t * 3 + i * 2) > -.3 ? .5 : 0); }); beams.forEach((k) => { k.value = .35 + rain * .8; });
      for (const [w, s] of flex) w.rotation.z = s * (.02 + shake * .022 + Math.abs(flight.bank) * .018);
      const k = t % 1.25, st = k < .05 || (k > .13 && k < .18) ? 1 : 0; strobes.forEach((u) => { u.value = st * 1.5; });
      const b = Math.pow(Math.max(0, Math.sin(t * 4.2)), 8); beacon.forEach((u) => { u.value = b; });
    },
  };
}
