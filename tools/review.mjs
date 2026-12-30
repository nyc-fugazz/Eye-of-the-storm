// Renders fixed test scenes in a laptop and an iPhone landscape viewport, saves JPEGs, a contact sheet and frame times.
// Usage: node tools/review.mjs [storm] [scene,scene] [--laptop|--phone] [--quick] [--scratch dir]
// Frame times here come from a software renderer. They only compare one build with another; they are not device frame rates.
import { createRequire } from 'node:module'; import { spawn } from 'node:child_process'; import { mkdirSync, writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url); const { chromium, devices } = require('playwright');
const args = process.argv.slice(2), flag = (f) => args.includes(f), sc = args.indexOf('--scratch'), scratch = sc >= 0 ? args[sc + 1] : null, plain = args.filter((a, i) => !a.startsWith('--') && !(sc >= 0 && i === sc + 1));
// x, y, z, heading (rad), t (mission seconds), then optional extra JS run before the frames
const SCENES = {
  hurricane: {
    harbor: { x: -500, y: 150, z: 8900, h: .08, t: 8, js: 'g.env.uBore.value.x=7750' }, battery: { x: -250, y: 170, z: 7100, h: .12, t: 30, js: 'g.env.uBore.value.x=6500; g.boltAt=1' },
    midriver: { x: -150, y: 120, z: 3900, h: .2, t: 60, js: 'g.boltAt=2' }, wall: { x: 0, y: 260, z: 2700, h: .05, t: 75 }, eye: { x: 150, y: 420, z: 900, h: -.6, t: 95 }, probe: { x: 250, y: 620, z: 150, h: 0, t: 100, n: 44 }, streets: { x: 700, y: 330, z: 4300, h: .35, t: 110, js: 'g.boltAt=1' }, hurt: { x: 0, y: 300, z: -3500, h: .3, t: 140, js: 'g.mission.phase="out"; g.mission.hull=20', n: 34 },
    surge: { m: 'surge', x: -420, y: 88, z: 8960, h: .03, t: 10, n: 60 }, surge2: { m: 'surge', x: -780, y: 92, z: 6500, h: -.1, t: 34, js: 'g.env.uBore.value.x=6330', n: 60 }, surge3: { m: 'surge', x: -500, y: 100, z: 2300, h: .17, t: 80, js: 'g.env.uBore.value.x=2130', n: 60 }, mayday: { m: 'mayday', x: 60, y: 120, z: 8350, h: -.2, t: 12, n: 150 }, raft: { m: 'mayday', x: -470, y: 62, z: 7190, h: .12, t: 40, n: 82 },
  },
  supercell: {
    ring: { m: 'tour', x: 1500, y: 210, z: 6100, h: .62, t: 20, n: 40, js: 'g.mission.gate=3' }, dash: { m: 'tour', x: 4300, y: 330, z: -900, h: -.4, t: 60, n: 40, js: 'g.mission.gate=7' }, lights: { m: 'lights', x: 700, y: 330, z: 4700, h: .5, t: 40, n: 60, js: 'const q=g.mission.sites; for(const i of [0,1]){ q[i].done=true; q[i].slot=i; q[i].r=1750; g.mission.lit=2; g.env.uLit.value[i].set(q[i].x,q[i].z,1750);}' },
    pigeon: { m: 'free', x: -200, y: 300, z: 3900, h: .35, t: 30, n: 30, js: 'g.mission.x.nextEv=99; g.mission.x.bird={x:-105,y:318,z:3740,h:2.2,got:false}' }, debris: { m: 'free', x: 300, y: 360, z: 2600, h: .4, t: 30, n: 30, js: 'const f=g.flight,X=g.fx2; g.mission.x.nextEv=99; ["tank","board","tree","cab","crate","cart","roof","scaffold"].forEach((k,i)=>X.throwOne(k,f.x+Math.sin(.4)*(130+i*14)+(i%4-1.5)*34,f.y+4+(i>3?26:0)-8,f.z-Math.cos(.4)*(130+i*14)+(i%4-1.5)*14,20*0,0,-98*.9,1.35))' },
    spouts: { m: 'free', x: -300, y: 210, z: 5900, h: -.05, t: 30, n: 30, js: 'g.mission.x.nextEv=99; [[-420,4900],[-120,4300],[-560,3700]].forEach(([x,z],i)=>Object.assign(g.fx2.spouts[i],{on:true,x,z,t:9,vx:0,vz:0}))' }, edge: { m: 'free', x: -900, y: 240, z: 8300, h: -.1, t: 30, n: 30 }, string: { m: 'free', x: -250, y: 260, z: 3300, h: .05, t: 30, n: 90, js: 'g.mission.x.nextEv=99; g.mission.x.strings=2; g.mission.x.wait=0' },
    harbor: { m: 'core', x: -500, y: 260, z: 7600, h: .3, t: 12 }, river: { m: 'core', x: -250, y: 170, z: 3300, h: .55, t: 30, js: 'g.boltAt=1' }, under: { m: 'core', x: 1300, y: 430, z: 900, h: .5, t: 50 }, park: { m: 'core', x: 4300, y: 330, z: -4700, h: 3.4, t: 60, js: 'g.boltAt=2' },
  },
  tornado: {
    wreck: { m: 'core', x: 0, y: 330, z: 0, rel: [1500, 3.5], h: 0, t: 185, n: 24 }, low: { m: 'intercept', x: 60, y: 120, z: 2900, h: .42, t: 40, n: 24 },
    film: { m: 'core', x: 0, y: 260, z: 0, rel: [900, 2.4], h: 0, t: 90, n: 24, after: "g.mission.phase='done'; g.cine.open(false)" }, wing: { m: 'core', x: 0, y: 260, z: 0, rel: [900, 1.4], h: 0, t: 90, n: 24, after: "g.mission.phase='done'; g.cine.shot=2; g.cine.t=99" },
first: { m: 'intercept', rel: [3000, 2.7], y: 230, t: 20 }, river: { m: 'intercept', rel: [1300, 2.5], y: 130, t: 70, n: 60 }, close: { m: 'intercept', rel: [900, 1.9], y: 150, t: 118, n: 50 }, midtown: { m: 'core', rel: [1500, 3.7], y: 420, t: 118, n: 40 }, scar: { m: 'core', rel: [1250, 4.0], y: 440, t: 175, n: 40 }, landfall: { m: 'core', rel: [900, 3.3], y: 400, t: 158, n: 40 }, foot: { m: 'intercept', rel: [650, 2.2], y: 80, t: 120, n: 34 }, ahead: { m: 'intercept', rel: [1600, .1], y: 110, t: 150, n: 40 },
  },
  blizzard: {
    river: { m: 'core', x: -550, y: 190, z: 4600, h: .08, t: 20 }, white: { m: 'core', x: 200, y: 260, z: 900, h: .15, t: 60, js: 'g.mission.ice=.85; g.boltAt=1' }, heli: { m: 'escort', x: 1000, y: 180, z: -2300, h: 2.98, t: 60, n: 60, js: 'const h=g.mission.h; h.x=1060; h.z=-2180; h.y=186; h.a=2.98; h.vz=88; h.vx=14; g.mission.got=true' }, midtown: { m: 'core', x: 1500, y: 430, z: 3300, h: .15, t: 40 }, pad: { m: 'escort', x: -900, y: 150, z: 5700, h: 2.9, t: 180, n: 60, js: 'const h=g.mission.h; h.x=-900; h.z=5850; h.y=150; h.a=2.9; h.vz=85; h.vx=20; g.mission.got=true' }, ice: { m: 'mayday', x: -1150, y: 60, z: 5600, h: .1, t: 30 },
  },
  dust: {
    open: { m: 'skim', x: -1700, y: 330, z: 5900, h: -.12, t: 2, n: 24, after: 'g.cine.intro=3' }, film: { m: 'core', x: 300, y: 300, z: 4200, h: -.1, t: 60, n: 24, after: "g.mission.phase='done'; g.cine.open(false)" },
    face: { m: 'skim', x: -1500, y: 330, z: 5000, h: -.75, t: 12, n: 40 }, run: { m: 'skim', x: -620, y: 340, z: 1700, h: .22, t: 52, n: 60 }, city: { m: 'core', x: 1700, y: 420, z: 2300, h: -1.0, t: 60, n: 30 }, inside: { m: 'core', x: -900, y: 260, z: 1200, h: -1.2, t: 75, n: 40 }, eats: { m: 'mayday', x: 200, y: 160, z: -900, h: -2.6, t: 85, n: 30 },
  },
  derecho: {
    film: { m: 'core', x: -900, y: 230, z: 5200, h: -.2, t: 60, n: 24, after: "g.mission.phase='done'; g.cine.open(false)" },
    shelf: { m: 'strikes', x: -1000, y: 200, z: 6900, h: -.55, t: 45, n: 40, js: 'g.boltAt=1' }, under: { m: 'core', x: -900, y: 210, z: 4600, h: -.75, t: 95, n: 30 }, hunt: { m: 'strikes', x: -700, y: 180, z: 3600, h: .1, t: 60, n: 60, js: 'g.mission.q={x:-560,z:2700,t:8,life:12,y:640}' }, behind: { m: 'core', x: 300, y: 330, z: 3300, h: .5, t: 150, n: 30, js: 'g.boltAt=2' }, city: { m: 'core', x: 2100, y: 460, z: 3400, h: -.9, t: 95, n: 30 },
  },
};
export { SCENES };
const storms = plain[0] ? [plain[0]] : Object.keys(SCENES), only = plain[1]?.split(',');
const out = scratch ?? `reviews/${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}`; mkdirSync(out, { recursive: true });
const srv = spawn('node_modules/.bin/vite', ['preview', '--port', '4199', '--strictPort'], { stdio: 'ignore', detached: true }); for (let i = 0; i < 60; i++) { await new Promise((r) => setTimeout(r, 300)); if (await fetch('http://localhost:4199/').then((r) => r.ok, () => false)) break; }
const views = [['laptop', { viewport: flag('--quick') ? { width: 960, height: 540 } : { width: 1280, height: 720 } }, 'ultra'], ['phone', (({ defaultBrowserType, ...d }) => ({ ...d, deviceScaleFactor: 1, viewport: { width: 852, height: 393 } }))(devices['iPhone 15 Pro landscape']), 'mobile']].filter(([n]) => (flag('--laptop') ? n === 'laptop' : flag('--phone') ? n === 'phone' : true));
const report = {}, shots = []; let failed = false;
const jobs = []; for (const storm of storms) for (const [n, v, q] of views) for (const [name, s] of Object.entries(SCENES[storm])) if (!only || only.includes(name)) jobs.push({ storm, n, v, q, name, s });
async function worker() {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (let j; (j = jobs.shift());) {
    const c = await b.newContext(j.v), p = await c.newPage(), errs = new Set();
    p.on('console', (m) => { if (m.type() === 'error') { const t = m.text(), l = t.split('\n').filter((x) => /^(ERROR|>)/.test(x)).slice(0, 5).join('\n'); errs.add((l || t).slice(0, 700)); } }); p.on('pageerror', (e) => errs.add(e.message + (e.stack ?? '').slice(0, 300)));
    try {
      await p.goto(`http://localhost:4199/?manual&q=${j.q}&storm=${j.storm}`); await p.waitForFunction('window.gameReady', null, { timeout: 90000 });
      const r = await p.evaluate(({ storm, s, keep }) => {
        const g = window.game; g.quality.ratio = 1; dispatchEvent(new Event('resize')); g.begin(storm, s.m); g.bolts.next = 1e9; g.boltAt = 0; if (s.rel) { const w = {}, st = g.mission.storm, q = {}; for (let i = 0; i <= 60; i++) { g.mission.t = s.t * i / 60; st.tick(9, g.mission.t, g.mission); g.mission.scar?.(); } const [d, a] = s.rel; Object.assign(g.flight, { x: st.core.x + Math.sin(a) * d, z: st.core.z - Math.cos(a) * d, y: s.y, heading: a + Math.PI }); } if (s.x !== undefined) Object.assign(g.flight, { x: s.x, y: s.y, z: s.z, heading: s.h }); g.mission.t = s.t; g.mission.near = .7;
        new Function('g', s.js ?? '')(g); g.cut(); new Function('g', s.after ?? '')(g); const n = s.n ?? 24, T = []; for (let i = 0; i < n; i++) { if (g.boltAt && i === n - 3) { const k = g.camera.matrixWorld.elements; g.bolts.strike(g.camera.position, { x: -k[8], y: 0, z: -k[10] }, g.boltAt === 1 ? 'bolt' : 'landmark'); } g.dry = i < n - keep; const a = performance.now(); g.frame(1 / 30); T.push(performance.now() - a); }
        g.pipe.mFinal.uniforms.uFade.value = 1; g.pipe.blit(g.pipe.mFinal, null); const px = new Uint8Array(4); g.renderer.getContext().readPixels(0, 0, 1, 1, 6408, 5121, px); T.push(0); const a = performance.now(); g.frame(1e-4); g.renderer.getContext().readPixels(0, 0, 1, 1, 6408, 5121, px); g.pipe.mFinal.uniforms.uFade.value = 1; g.pipe.blit(g.pipe.mFinal, null);
        return { softwareMsPerFrame: Math.round(performance.now() - a), calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles, hull: +g.mission.hull.toFixed(0), y: Math.round(g.flight.y), phase: g.mission.phase };
      }, { ...j, keep: flag('--quick') ? 8 : 20 });
      await p.addStyleTag({ content: '#start{display:none!important}#hud{opacity:1!important;transition:none!important}#boost{display:' + (j.n === 'phone' ? 'grid' : 'none') + '!important}' }); await p.waitForTimeout(400);
      const f = `${j.storm}-${j.name}-${j.n}.jpg`; await p.screenshot({ path: `${out}/${f}`, type: 'jpeg', quality: 80 }); shots.push(f); report[f] = r; console.log(f, JSON.stringify(r));
    } catch (e) { errs.add(String(e).slice(0, 400)); }
    if (errs.size) { failed = true; console.log('ERRORS', j.name, j.n, [...errs].join('\n').slice(0, 2500)); } await c.close();
  }
  await b.close();
}
await Promise.all([worker(), worker()]);
writeFileSync(`${out}/frames.json`, JSON.stringify(report, null, 1)); try { process.kill(-srv.pid); } catch {} console.log(out, failed ? 'WITH ERRORS' : 'clean'); process.exit(failed ? 1 : 0);
