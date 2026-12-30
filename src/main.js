import * as THREE from 'three';
import './style.css';
import { loadPak, parseCity } from './core/pak.js';
import { Flight, SafetyMap } from './core/flight.js';
import { Sea } from './core/sea.js';
import { Mission } from './core/mission.js';
import { Input } from './core/input.js';
import { Cine } from './core/cine.js';
import { Audio } from './core/audio.js';
import { pickQuality, Governor } from './core/quality.js';
import { createUI } from './core/ui.js';
import { createEnv } from './render/env.js';
import { Pipeline } from './render/pipeline.js';
import { buildCity } from './render/city.js';
import { buildRoads } from './render/roads.js';
import { buildProps } from './render/props.js';
import { buildWater } from './render/water.js';
import { buildPrecip } from './render/rain.js';
import { buildFlotsam } from './render/flotsam.js';
import { progress, PAINTS, daily, dayKey, parseDare } from './core/progress.js';
import { buildEffects, buildLamps } from './render/effects.js';
import { Lightning } from './render/lightning.js';
import { buildOrion } from './planes/orion-model.js';
import plane from './planes/orion.js';
import nyc from './cities/nyc.js';
import { STORMS } from './storms/index.js';
import { MISSIONS, missionsFor } from './missions/index.js';

const $ = (s) => document.querySelector(s), Q = new URLSearchParams(location.search);
const stage = { el: $('#stage'), w: 0, h: 0, rotated: false }, touch = matchMedia('(pointer: coarse)').matches;
const fail = (m) => { $('#msg').textContent = m; document.body.classList.add('error'); };
const PRECIP = { rain: 0, snow: 1, dust: 2 };

async function boot() {
  const quality = pickQuality(), city = nyc; let storm = STORMS.find((s) => s.id === Q.get('storm')) ?? STORMS[0];
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch { return fail('This browser cannot run WebGL 2, which the game needs. Try Safari or Chrome.'); }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = false;
  const prog = [0, 0], show = () => { $('#bar').style.transform = `scaleX(${prog[0] * .7 + prog[1] * .3})`; };
  let packs;
  try { packs = await Promise.all([loadPak(city.pack, (p) => { prog[0] = p; show(); }), loadPak('data/noise.pak', (p) => { prog[1] = p; show(); }), loadPak('data/roads.pak')]); } catch (e) { console.error(e); return fail('The city did not download. Check your connection and reload.'); }
  prog[0] = prog[1] = 1; show();
  const data = parseCity(packs[0]), env = createEnv(packs[1], data), { meta } = data;

  const shared = { uMirror: { value: null }, uPrevVP: { value: new THREE.Matrix4() } };
  const camera = new THREE.PerspectiveCamera(plane.camera.fov, 2, 4, 42000);
  const pipe = new Pipeline(renderer, env, storm, quality, shared), res = pipe.cam.uRes, wtex = pipe.world.texture;
  const world = new THREE.Scene(), front = new THREE.Scene(); world.matrixWorldAutoUpdate = false;
  const town = buildCity(data, env, quality), props = buildProps(data, env, quality), water = buildWater(env, shared, quality);
  const precip = buildPrecip(env, quality), orion = buildOrion(), fx = buildEffects(env, quality, wtex, res), fx2 = buildFlotsam(env, wtex, res);
  const roads = buildRoads(parseCity(packs[2]).roads, env, quality);
  world.add(roads.group, town.group, props.group, water, buildLamps(props.group.userData.lampGeo, env, quality), fx.lights);
  const bolts = new Lightning(env, storm, city.strikePoints, wtex, res);
  front.add(orion.root, bolts.mesh, precip.group, fx.group, fx2.group); orion.paint(progress.paint());
  const sg = meta.safeGrid, cell = (x, z) => clampI(Math.floor((z - meta.bounds[2]) / sg.cell), sg.h) * sg.w + clampI(Math.floor((x - meta.bounds[0]) / sg.cell), sg.w), clampI = (v, n) => Math.min(n - 1, Math.max(0, v));
  town.glowAt = (x, z) => data.glow[cell(x, z)] / 255; town.groundAt = () => 6;

  // Plane lighting follows the weather.
  const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1), sun = new THREE.DirectionalLight(0xffffff, 1), bolt = new THREE.DirectionalLight(0xffffff, 0); front.add(hemi, sun, bolt, bolt.target, sun.target);
  { const sc = new THREE.Scene(); sc.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 vD; void main(){ vec3 d=normalize(vD); float a=dot(normalize(d.xz),normalize(vec2(-.93,-.36)))*.5+.5; vec3 c=mix(vec3(.07,.09,.11),vec3(.75,.55,.38),pow(a,6.)*exp(-abs(d.y-.03)*5.)); c=mix(c,vec3(.19,.22,.26),smoothstep(.05,.7,d.y)); gl_FragColor=vec4(c*(d.y<0.?.45:1.),1.); }' })));
    const pm = new THREE.PMREMGenerator(renderer); front.environment = pm.fromScene(sc, .02).texture; pm.dispose(); }

  const apply = () => { renderer.setPixelRatio(quality.ratio); renderer.setSize(stage.w, stage.h, false); const v = renderer.getDrawingBufferSize(new THREE.Vector2()); pipe.setSize(v.x, v.y); camera.aspect = stage.w / stage.h; quality.h = v.y; };
  const resize = () => {
    const W = window.innerWidth, H = window.innerHeight; stage.rotated = H > W && touch; stage.w = stage.rotated ? H : W; stage.h = stage.rotated ? W : H;
    Object.assign(stage.el.style, { width: stage.w + 'px', height: stage.h + 'px', transform: stage.rotated ? `translateX(${W}px) rotate(90deg)` : 'none' }); apply();
  };
  window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 250)); resize();

  const audio = new Audio(touch), catalog = STORMS.flatMap((s) => missionsFor(s).filter((j) => !j.free).map((j) => [s.id, j.id])), ui = createUI(STORMS, missionsFor, { catalog, today: daily(catalog), dare: parseDare(Q.get('dare'), catalog), landmarks: city.landmarks, paint: (id) => { progress.setPaint(id); orion.paint(id); }, pause: (v) => hold(v), again2: () => { hold(false); begin(storm.id, mission.job.id, mission.twist); }, quit: () => { hold(false); if (mission.job.free) mission.finish(true); else toMenu(); }, pick: (id) => preview(id), fly: (id, j, twist) => begin(id, j, twist), again: () => begin(storm.id, mission.job.id, mission.twist), menu: () => toMenu(), mute: (v) => audio.mute(v), muted: audio.muted, tune: (v) => audio.tune(v), music: !audio.tuneOff });
  const input = new Input(stage, ui), flight = new Flight(plane, city.area, new SafetyMap(meta, data.safe)), sea = new Sea(data), gov = new Governor(quality, apply);
  const mission = new Mission({ bolts, storm, job: missionsFor(storm)[0], flight, env, fx, fx2, landmarks: city.landmarks, ui, audio, city: town, sea, onCut: () => { pipe.frame = 0; cut = true; } });
  const cine = new Cine(flight, sea);
  let playing = false, cut = true, t = 0, fade = 0, hudT = 0, acc = 0, camH = 0, camP = 0, camR = 0, shake = 0, jolt = 0, slow = 1;
  bolts.onStrike = (d, b) => { audio.thunder(d, b); if (b && playing) mission.near2(d); if (b && d < 2600) jolt = Math.max(jolt, 1 - d / 2600); if (mission.twist === 'zeus') bolts.next *= .25; };

  function setStorm(s, job = missionsFor(s)[0]) {
    if (pipe.stormId !== s.id) { pipe.setStorm(s); pipe.stormId = s.id; } storm = s; bolts.storm = s; bolts.next = 1.5;
    env.uSun.value.set(...s.lightDir).normalize(); env.uSunCol.value.set(...(s.colors.sun ?? [0, 0, 0])); env.uZenith.value.set(...s.colors.zenith); for (const i of [0, 1]) env.uFlashCol.value[i].set(...s.colors.flash);
    env.uCore.value.set(s.core.x, s.core.z, 0, 0); env.uDmg.value.z = s.reach?.[0] ?? 2100; env.uDmg.value.w = s.reach?.[1] ?? 8800; env.uSnow.value = s.snow ?? 0; fx.orbit.visible = !!s.funnel; env.uClear.value = 0; precip.uKind.value = PRECIP[s.precip] ?? 0;
    flight.start = s.start; flight.reset(); { const at = mission.reset(s, job); if (at) { flight.start = at; flight.reset(); } } camH = flight.heading; camP = camR = 0; cut = true; pipe.frame = 0; fade = 0;
  }
  // How much of the band should be playing: calm in the eye and the menus, everything in the wall
  let heat = .3; const score = (W, dt) => { const m = mission, on = m.phase === 'in' || m.phase === 'out' || m.phase === 'drop'; const want = !playing ? .3 : !on ? (m.won ? .5 : .12) : (W.eye ?? 0) > .6 ? .16 : Math.min(1, .42 + (W.wall ?? 0) * .4 + m.near * .22 + flight.boost * .12 + Math.min(.2, W.turb * .12) + (m.hull < 35 ? .15 : 0) + (m.heat ?? 0)); heat += (want - heat) * Math.min(1, dt * (want > heat ? .9 : .5)); return heat; };
  const preview = (id) => { audio.music?.play(id); const s = STORMS.find((q) => q.id === id); if (s !== storm) { setStorm(s); cine.open(false); } };
  // Pausing freezes the picture where it is and silences everything
  let held = false; const hold = (v) => { if (v && !(playing && ['in', 'out', 'drop'].includes(mission.phase))) return; held = v; last = 0; ui.paused(v); audio.pause(v); };
  // The crew's camera: grabs the frame just drawn, straight off the canvas
  let snapFor = null; const V3 = new THREE.Vector3(); mission.view = (x, y, z) => V3.set(x, y, z).project(camera); mission.snap = (L, isNew) => { snapFor = [L, isNew]; };
  const develop = () => { const [L, isNew] = snapFor; snapFor = null; const c = document.createElement('canvas'), s = renderer.domElement, w = 384, h = 216, k = Math.min(s.width / w, s.height / h) * .82; c.width = w; c.height = h; c.getContext('2d').drawImage(s, (s.width - w * k) / 2, (s.height - h * k) * .32, w * k, h * k, 0, 0, w, h); const url = c.toDataURL('image/jpeg', .74); if (isNew) progress.addCard(L.id, url); ui.postcard(L, url, isNew, progress.cards().length, city.landmarks.length); };
  function begin(id, job, twist = null) { mission.twist = twist; audio.unlock(); audio.music?.play(id); audio.music?.restart(); heat = .4; const s = STORMS.find((q) => q.id === id); setStorm(s, missionsFor(s).find((j) => j.id === job) ?? missionsFor(s)[0]); playing = true; cine.open(true); input.clear(); ui.playing(true); }
  function toMenu() { playing = false; mission.twist = null; cine.open(false); setStorm(storm); ui.playing(false); }

  const pos = new THREE.Vector3(), prevCam = new THREE.Vector3(), fwd = new THREE.Vector3(), vel = new THREE.Vector3(), delta = new THREE.Vector3(), look = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), wind = new THREE.Vector2(), C = {}, mk = new THREE.Vector3();
  const wob = (s, o) => Math.sin(t * s + o) * .5 + Math.sin(t * s * 1.73 + o * 2.1) * .3 + Math.sin(t * s * 3.1 + o * .7) * .2, CALM = { x: 0, y: 0, boost: false };
  const set3 = (u, a, k) => u.value.set(a[0] * k, a[1] * k, a[2] * k);

  function frame(real) {
    const wantSlow = mission.phase === 'drop' ? .5 : 1; slow += (wantSlow - slow) * Math.min(1, real * 6); const dt = real * slow;
    t += dt; input.update(real);
    const live = playing && (mission.phase === 'in' || mission.phase === 'out'), stick = live ? input : CALM; if (live && mission.twist === 'turbo') input.boost = true;
    mission.update(dt, playing); if (mission.phase === 'drop') mission.dropT += real;
    const W = mission.W, w = env.uWave.value; Object.assign(sea, { amp: w.x, level: w.y, t }); const bv = env.uBore.value; sea.bore[0] = bv.x; sea.bore[1] = bv.y; sea.bore[3] = bv.w;
    fx.settle(dt, t, sea, storm.core); if (!playing) fx2.settle(dt);
    flight.sea += (Math.max(sea.height(flight.x, flight.z), 0) - flight.sea) * Math.min(1, dt * 3);
    acc += dt; const H = 1 / 120; while (acc >= H) { flight.step(H, stick, mission.air); acc -= H; }
    const e = (r) => 1 - Math.exp(-dt * r), inCloud = THREE.MathUtils.smoothstep(flight.y, storm.cloudBase - 130, storm.cloudBase + 120) * (1 - W.eye);
    jolt *= Math.exp(-dt * 2.4); shake = W.turb * (.55 + .45 * wob(.31, 2)) + inCloud * .5 + flight.boost * .22 + jolt + mission.jolt * 1.6 + (mission.hull < 30 ? .35 : 0) + mission.surf * .5 + (W.roar ?? 0) * .35 + (flight.super ? .2 : 0);
    pos.set(flight.x, flight.y + wob(1.9, 1) * .6 * shake, flight.z);
    orion.root.position.copy(pos); orion.root.rotation.set(flight.pitch + wob(2.6, 4) * .015 * shake, -flight.heading, -flight.bank + wob(2.1, 7) * .042 * shake, 'YXZ'); orion.update(t, dt, flight, wob(3.7, 3) * shake, mission.engines, Math.max(W.wall, flight.super ? 1.6 : 0), env.uCloudLight.value, W.rain);
    env.uPlane.value.copy(pos);

    if (cut) { camH = flight.heading; camP = flight.pitch; camR = flight.bank; }
    camH += (flight.heading - camH) * e(3.4); camP += (flight.pitch - camP) * e(3.2); camR += (flight.bank - camR) * e(3);
    const c = plane.camera, back = c.back + flight.boost * 7, cp = camP * .72;
    const film = !playing || mission.phase === 'done';
    if (film) { if (cine.roll(camera, real, storm.core)) { cut = true; pipe.frame = 0; } }
    else if (mission.phase === 'drop') {
      const p = mission.probeP, d = mission.dropT, open = THREE.MathUtils.smoothstep(d, .7, 1.4); mission.probeV += ((open ? -9 : -34) - mission.probeV) * e(open ? 3 : 1); p.y += mission.probeV * dt; p.x += Math.sin(flight.heading) * 30 * Math.exp(-d * 1.4) * dt; p.z -= Math.cos(flight.heading) * 30 * Math.exp(-d * 1.4) * dt;
      fx.probe.position.copy(p); fx.probe.rotation.set(wob(1.7, 1) * .16, t * .5, wob(1.3, 4) * .16); fx.chute.scale.set(open, .25 + .75 * open, open);
      const a = flight.heading + 2.75 + d * .1; camera.position.set(p.x + Math.sin(a) * 12.5, p.y + 1.2, p.z - Math.cos(a) * 12.5); look.set(p.x, p.y + 3.4, p.z); camera.up.copy(UP); camera.lookAt(look); camera.fov = 56;
    } else {
      fwd.set(Math.sin(camH) * Math.cos(cp), Math.sin(cp), -Math.cos(camH) * Math.cos(cp)); camera.position.copy(pos).addScaledVector(fwd, -back).addScaledVector(UP, c.up);
      camera.position.y = Math.max(camera.position.y, sea.height(camera.position.x, camera.position.z) + 6); camera.position.x += wob(5.3, 1) * .2 * shake; camera.position.y += wob(6.1, 5) * .26 * shake;
      look.copy(pos).addScaledVector(fwd, c.look); look.y += c.up * .55; camera.up.copy(UP); camera.lookAt(look); camera.rotateZ(-camR * .34 + wob(4.7, 9) * .006 * shake); camera.fov = c.fov + flight.boost * 13; cine.sweep(camera, look, c, real, Math.hypot(stick.x, stick.y) > .15 || stick.boost);
      if (fx.probe.visible) { mission.probeP.y -= 9 * dt; fx.probe.position.copy(mission.probeP); if (mission.probeP.y < 20) fx.probe.visible = false; }
    }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(); quality.uPx.value = quality.h / (2 * Math.tan(camera.fov * Math.PI / 360));
    if (cut) prevCam.copy(camera.position); cut = false; delta.copy(camera.position).sub(prevCam); prevCam.copy(camera.position);
    vel.copy(delta).divideScalar(Math.max(dt, 1e-3)); if (mission.phase !== 'drop' && !film) vel.set(Math.sin(flight.heading) * Math.cos(flight.pitch), Math.sin(flight.pitch), -Math.cos(flight.heading) * Math.cos(flight.pitch)).multiplyScalar(flight.speed);

    // Weather at the camera drives light, haze and precipitation.
    storm.sample(camera.position.x, camera.position.y, camera.position.z, mission.t, C); const k = pipe.frame === 0 ? 1 : e(1.8), L = storm.colors; env.uClear.value += ((C.clear ?? C.eye) * (storm.clearSky ?? 1) - env.uClear.value) * k; const cl = env.uClear.value;
    const night = mission.job.night && playing ? 1 : 0; env.uDusk.value = 1 - night; env.uSunCol.value.set(...(L.sun ?? [0, 0, 0])).multiplyScalar(night ? .05 : 1); lit += (C.light * (night ? .42 : 1) - lit) * k; set3(env.uHazeCold, L.hazeCold, lit * (1 + cl * .7)); set3(env.uHazeWarm, L.hazeWarm, (night ? .3 : 1) * Math.min(lit, 1) * (1 + cl * .6) * (1 - C.wall * .55)); set3(env.uCloudLight, L.cloudLight, lit);
    env.uSigma.value += (C.haze / (storm.visibility ?? 4300) - env.uSigma.value) * k; wind.set(C.wx, C.wz); env.uWind.value.lerp(wind, k); env.uScroll.value.addScaledVector(env.uWind.value, dt); env.uCore.value.z = (env.uCore.value.z + (storm.spin ?? 0) * dt) % 6.28318;
    precip.update(dt, delta, vel, env.uWind.value, (storm.fall ?? 11) * (1 + mission.gush * 4), Math.min(1.6, C.rain + mission.gush * .9)); const low = 1 - THREE.MathUtils.smoothstep(flight.y, 200, 620); fx.update(dt, delta, env.uWind.value, Math.min(1, (C.debris ?? C.damage * low * 1.5) + (C.wall ?? 0) * .35 + (mission.x.ev?.id === 'debris' ? .6 : 0)) * (1 - C.eye));
    { const c = env.uCore.value; c.x = storm.core.x; c.y = storm.core.z; c.w = storm.land ?? 0; const n = storm.normal; if (n) env.uFront.value.set(n[0], n[1], storm.front, 1); else env.uFront.value.w = 0; const T = env.uTrail.value, g = mission; if (storm.trail && g.trail.length) for (let i = 0; i < 10; i++) { const p = g.trail[Math.min(i, g.trail.length - 1)]; T[i].set(p.x, p.z); } env.uTrailN.value = storm.trail ? Math.min(10, mission.trail.length) : 0; }
    env.uTime.value = t; env.uCam.value.copy(camera.position); water.userData.uYaw.value = Math.atan2(-camera.matrixWorld.elements[8] * -1, -camera.matrixWorld.elements[10] * -1) + Math.PI; { const d = camera.getWorldDirection(mk); water.userData.uYaw.value = Math.atan2(d.x, -d.z); fwd.set(d.x, 0, d.z).normalize(); }
    bolts.scale = (storm.lightning.quietEye ?? true) ? 1 - C.eye * .8 : 1; bolts.update(dt, camera.position, fwd); town.update(camera.position); roads.update(camera.position); props.update(camera.position, quality.reach * quality.reachK);

    const f = env.uFlash.value, s = f[0].w > f[1].w ? f[0] : f[1]; bolt.color.setRGB(...L.flash); bolt.intensity = s.w * 2.6 + mission.zap * 9; bolt.position.set(s.x - pos.x, s.y - pos.y, s.z - pos.z).normalize().multiplyScalar(80).add(pos); bolt.target.position.copy(pos);
    const cv = env.uCloudLight.value, hv = env.uHazeCold.value, wv = env.uHazeWarm.value, sc = env.uSunCol.value; hemi.color.setRGB(cv.x, cv.y, cv.z).multiplyScalar(1.15); hemi.groundColor.setRGB(hv.x, hv.y, hv.z).multiplyScalar(.8); sun.color.setRGB(wv.x + sc.x * cl, wv.y + sc.y * cl, wv.z + sc.z * cl).multiplyScalar(2.1); sun.position.copy(env.uSun.value).multiplyScalar(100).setY(26 + cl * 14).add(pos); sun.target.position.copy(pos); front.environmentIntensity = lit;
    const F = pipe.mFinal.uniforms; fade += ((playing ? 1 : .8) - fade) * (1 - Math.exp(-real * 1.8)); F.uFade.value = fade; F.uSpeed.value = flight.boost; F.uExpo.value = (storm.exposure ?? 1) * (1 + C.wall * .55 - cl * .12) + mission.zap * 2.5; F.uWet.value = Math.min(1, C.rain * 1.3) * (storm.precip === 'rain' ? 1 : .25); F.uCrack.value += (THREE.MathUtils.smoothstep(100 - mission.hull, 62, 96) - F.uCrack.value) * Math.min(1, real * 5); F.uFrost.value = Math.min(1, mission.ice * 1.1); F.uHurt.value = mission.hurtFlash * .8; F.uStatic.value = mission.phase === 'lost' ? Math.min(1, mission.lostT * .9) : 0;
    audio.update({ speed01: (flight.speed - plane.cruise) / (plane.boost - plane.cruise), boost: flight.boost, turn: flight.bank, rain: C.rain, wind: C.wind, eye: C.eye, hull: mission.hull, engines: mission.engines.reduce((a, b) => a + b), surf: Math.max(mission.surf, W.roar ?? 0), live: mission.phase === 'lost' ? 0 : playing ? 1 : .4, level: score(W, real), score: playing ? .62 : .5 });
    renderer.info.reset(); if (!window.game?.dry) pipe.render(world, front, camera); if (snapFor && !window.game?.dry) develop();

    if (playing) { const on = mission.phase === 'in' || mission.phase === 'out', q = on ? mission.job.target(mission) : null; if (q) mk.set(q.x, q.y, q.z).project(camera); ui.marker(mk, stage, cine.busy ? null : q); }
    if ((hudT -= real) < 0) { hudT = .12; ui.hud(flight, mission, `${gov.fps || '--'} fps · ${quality.name} · ${renderer.domElement.width}×${renderer.domElement.height}`); }
  }
  let lit = 1;

  world.updateMatrixWorld(true); setStorm(storm);
  let last = 0, hidden = false;
  const loop = (now) => { requestAnimationFrame(loop); if (hidden || held) return; const ms = last ? now - last : 16; last = now; if (playing) gov.tick(ms); frame(Math.min(ms / 1000, .06)); };
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; last = 0; if (hidden) { audio.pause(true); hold(true); } else if (!held) audio.pause(false); }); // leaving the app pauses the flight
  for (const e of ['touchend', 'pointerup', 'click', 'keydown']) window.addEventListener(e, () => { if (!held) audio.unlock(); }, true); // capture: menu buttons stop the event going further
  ui.ready(touch);
  if (Q.has('manual')) window.game = { audio, progress, fx2, ui, orion, hold, catalog: () => STORMS.flatMap((s) => missionsFor(s).map((j) => [s.id, j.id])), frame, flight, bolts, begin, mission, input, renderer, quality, env, pipe, fx, camera, cine, cut: () => { cut = true; pipe.frame = 0; cine.intro = 0; } }; else requestAnimationFrame(loop);
  window.gameReady = true;
}
boot().catch((e) => { console.error(e); fail('Something broke while starting. Reload, and if it happens again send me a screenshot.'); });
