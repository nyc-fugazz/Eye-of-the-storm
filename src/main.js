import * as THREE from 'three';
import './style.css';
import { loadPak, parseCity } from './core/pak.js';
import { Flight, SafetyMap } from './core/flight.js';
import { Input } from './core/input.js';
import { Audio } from './core/audio.js';
import { pickQuality, Governor } from './core/quality.js';
import { createEnv } from './render/env.js';
import { Pipeline } from './render/pipeline.js';
import { buildCity } from './render/city.js';
import { buildWater } from './render/water.js';
import { buildRain } from './render/rain.js';
import { Lightning } from './render/lightning.js';
import { buildOrion } from './planes/orion-model.js';
import plane from './planes/orion.js';
import nyc from './cities/nyc.js';
import storm from './storms/hudson-squall.js';

const $ = (s) => document.querySelector(s);
const stage = { el: $('#stage'), w: 0, h: 0, rotated: false };
const ui = {
  stick(x, y, dx, dy, on) { const s = $('#stick'); s.classList.toggle('on', on); if (on) { s.style.transform = `translate(${x}px,${y}px)`; $('#knob').style.transform = `translate(${dx}px,${dy}px)`; } },
  boost(on) { $('#boost').classList.toggle('on', on); },
};
const fail = (m) => { $('#msg').textContent = m; $('#start').classList.add('error'); };

async function boot() {
  const quality = pickQuality(), city = nyc;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch { return fail('This browser cannot run WebGL 2, which the game needs. Try Safari or Chrome.'); }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = false;
  const prog = [0, 0], show = () => { $('#bar').style.transform = `scaleX(${prog[0] * .65 + prog[1] * .35})`; };
  let packs;
  try { packs = await Promise.all([loadPak(city.pack, (p) => { prog[0] = p; show(); }), loadPak('data/noise.pak', (p) => { prog[1] = p; show(); })]); } catch (e) { console.error(e); return fail('The city did not download. Check your connection and reload.'); }
  prog[0] = prog[1] = 1; show();
  const data = parseCity(packs[0]), env = createEnv(storm, packs[1]), { meta } = data;
  const gw = meta.safeGrid, glow = new THREE.DataTexture(new Uint8Array(data.glow), gw.w, gw.h, THREE.RedFormat); glow.minFilter = glow.magFilter = THREE.LinearFilter; glow.unpackAlignment = 1; glow.needsUpdate = true;
  env.uGlow.value = glow; env.uGlowRect.value.set(meta.bounds[0], meta.bounds[2], gw.w * gw.cell, gw.h * gw.cell);

  const shared = { uMirror: { value: null }, uPrevVP: { value: new THREE.Matrix4() } };
  const camera = new THREE.PerspectiveCamera(plane.camera.fov, 2, 4, 42000);
  const pipe = new Pipeline(renderer, env, storm, quality, shared);
  const world = new THREE.Scene(), front = new THREE.Scene(); world.matrixWorldAutoUpdate = false;
  const town = buildCity(data, env, quality); world.add(town.group, buildWater(env, shared));
  const rain = buildRain(env, storm, quality), orion = buildOrion();
  const bolts = new Lightning(env, storm, city.area, city.strikePoints, pipe.world.texture, pipe.cam.uRes);
  front.add(orion.root, bolts.mesh, rain.group);

  // Plane lighting matches the storm: cold overhead, pale gap to the west, lightning.
  const C = (a, k = 1) => new THREE.Color(a[0] * k, a[1] * k, a[2] * k), S = storm.colors;
  const hemi = new THREE.HemisphereLight(C(S.cloudLight, 1.15), C(S.hazeCold, .8), 1), sun = new THREE.DirectionalLight(C(S.hazeWarm, 2.2), 1), bolt = new THREE.DirectionalLight(C(S.flash), 0);
  sun.position.set(...storm.lightDir).multiplyScalar(100).setY(26); front.add(hemi, sun, bolt, bolt.target);
  { const sc = new THREE.Scene(), sky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: env, vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: /* glsl */`uniform vec3 uSun,uHazeCold,uHazeWarm,uCloudLight; varying vec3 vD; void main(){ vec3 d=normalize(vD); float a=dot(normalize(d.xz),normalize(uSun.xz))*.5+.5; vec3 c=mix(uHazeCold*1.2,uHazeWarm*1.8,pow(a,6.)*exp(-abs(d.y-.03)*5.)); c=mix(c,uCloudLight*.95,smoothstep(.05,.7,d.y)); c*=d.y<0.?.45:1.; gl_FragColor=vec4(c,1.); }` })); sc.add(sky);
    const pm = new THREE.PMREMGenerator(renderer); front.environment = pm.fromScene(sc, .02).texture; pm.dispose(); }

  const resize = () => {
    const W = window.innerWidth, H = window.innerHeight; stage.rotated = H > W && matchMedia('(pointer: coarse)').matches;
    stage.w = stage.rotated ? H : W; stage.h = stage.rotated ? W : H;
    Object.assign(stage.el.style, { width: stage.w + 'px', height: stage.h + 'px', transform: stage.rotated ? `translateX(${W}px) rotate(90deg)` : 'none' });
    apply();
  };
  const apply = () => {
    renderer.setPixelRatio(quality.ratio); renderer.setSize(stage.w, stage.h, false); const v = renderer.getDrawingBufferSize(new THREE.Vector2()); pipe.setSize(v.x, v.y);
    camera.aspect = stage.w / stage.h; quality.h = v.y;
  };
  window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 250)); resize();

  const flight = new Flight(plane, city.area, new SafetyMap(meta, data.safe)), input = new Input(stage, ui), audio = new Audio(), gov = new Governor(quality, apply);
  bolts.onStrike = (d, b) => { audio.thunder(d, b); if (b && d < 2600) jolt = Math.max(jolt, 1 - d / 2600); };

  const pos = new THREE.Vector3(), prevCam = new THREE.Vector3(), fwd = new THREE.Vector3(), vel = new THREE.Vector3(), delta = new THREE.Vector3(), look = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  let t = 0, jolt = 0, camH = flight.heading, camP = 0, camR = 0, acc = 0, playing = false, fade = 0, hudT = 0, shake = 0;
  const wob = (s, o) => Math.sin(t * s + o) * .5 + Math.sin(t * s * 1.73 + o * 2.1) * .3 + Math.sin(t * s * 3.1 + o * .7) * .2;

  function frame(dt) {
    t += dt; input.update(dt);
    acc += dt; const H = 1 / 120; while (acc >= H) { flight.step(H, playing ? input : { x: 0, y: 0, boost: false }); acc -= H; }
    const inCloud = THREE.MathUtils.smoothstep(flight.y, storm.cloudBase - 130, storm.cloudBase + 120);
    jolt *= Math.exp(-dt * 2.4); shake = storm.turbulence * (.5 + .5 * wob(.31, 2)) + inCloud * .8 + flight.boost * .22 + jolt;
    const e = (r) => 1 - Math.exp(-dt * r);
    pos.set(flight.x, flight.y + wob(1.9, 1) * .55 * shake, flight.z);
    orion.root.position.copy(pos); orion.root.rotation.set(flight.pitch + wob(2.6, 4) * .012 * shake, -flight.heading, -flight.bank + wob(2.1, 7) * .032 * shake, 'YXZ'); orion.update(t, dt, flight, wob(3.7, 3) * shake);

    camH += (flight.heading - camH) * e(3.4); camP += (flight.pitch - camP) * e(3.2); camR += (flight.bank - camR) * e(3.0);
    const c = plane.camera, back = c.back + flight.boost * 7, cp = camP * .72;
    fwd.set(Math.sin(camH) * Math.cos(cp), Math.sin(cp), -Math.cos(camH) * Math.cos(cp));
    camera.position.copy(pos).addScaledVector(fwd, -back).addScaledVector(UP, c.up); camera.position.y = Math.max(camera.position.y, 7);
    camera.position.x += wob(5.3, 1) * .16 * shake; camera.position.y += wob(6.1, 5) * .2 * shake;
    look.copy(pos).addScaledVector(fwd, c.look); look.y += c.up * .55; camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-camR * .34 + wob(4.7, 9) * .004 * shake);
    camera.fov = c.fov + flight.boost * 13; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    quality.uPx.value = quality.h / (2 * Math.tan(camera.fov * Math.PI / 360));

    if (pipe.frame === 0) prevCam.copy(camera.position);
    delta.copy(camera.position).sub(prevCam); prevCam.copy(camera.position);
    vel.set(Math.sin(flight.heading) * Math.cos(flight.pitch), Math.sin(flight.pitch), -Math.cos(flight.heading) * Math.cos(flight.pitch)).multiplyScalar(flight.speed);
    rain.update(dt, delta, vel, 1 - inCloud * .35);
    env.uTime.value = t; env.uCam.value.copy(camera.position);
    bolts.update(dt, camera.position, fwd); town.update(camera.position);
    const f = env.uFlash.value, s = f[0].w > f[1].w ? f[0] : f[1]; bolt.intensity = s.w * 2.6; bolt.position.set(s.x - pos.x, s.y - pos.y, s.z - pos.z).normalize().multiplyScalar(80).add(pos); bolt.target.position.copy(pos);
    fade += ((playing ? 1 : .62) - fade) * e(1.6); pipe.mFinal.uniforms.uFade.value = fade; pipe.mFinal.uniforms.uSpeed.value = flight.boost;
    audio.update((flight.speed - plane.cruise) / (plane.boost - plane.cruise), flight.boost, flight.bank, inCloud);
    renderer.info.reset(); pipe.render(world, front, camera);

    if ((hudT -= dt) < 0) { hudT = .15; $('#alt').textContent = Math.round(flight.y * 3.281 / 10) * 10; $('#spd').textContent = Math.round(flight.speed * 1.944); $('#fps').textContent = `${gov.fps || '--'} fps · ${quality.name} · ${renderer.domElement.width}×${renderer.domElement.height}`; $('#note').textContent = flight.turnBack ? 'Edge of the storm: turning back' : flight.guard > .6 ? 'City guard: climbing clear' : ''; }
  }

  world.updateMatrixWorld(true);
  let last = 0, hidden = false;
  const loop = (now) => { requestAnimationFrame(loop); if (hidden) return; const ms = last ? now - last : 16; last = now; if (playing) gov.tick(ms); frame(Math.min(ms / 1000, .06)); };
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; last = 0; audio.pause(hidden); });
  window.addEventListener('pointerup', () => { if (playing && audio.ctx?.state === 'suspended') audio.ctx.resume(); });
  const go = () => { if (playing) return; playing = true; audio.start(); document.body.classList.add('playing'); setTimeout(() => document.body.classList.add('settled'), 6000); };
  $('#start').addEventListener('pointerup', go); window.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') go(); });
  $('#tip').textContent = matchMedia('(pointer: coarse)').matches ? 'Drag anywhere to steer. Let go to level out.' : 'Steer with the mouse or arrow keys. Hold space to boost.';
  document.body.classList.add('ready'); $('#msg').textContent = matchMedia('(pointer: coarse)').matches ? 'Tap to fly' : 'Click to fly';
  if (new URLSearchParams(location.search).has('manual')) window.game = { frame, flight, bolts, go, input, renderer, quality, env, pipe }; else requestAnimationFrame(loop);
  window.gameReady = true;
}
boot().catch((e) => { console.error(e); fail('Something broke while starting. Reload, and if it happens again send me a screenshot.'); });
