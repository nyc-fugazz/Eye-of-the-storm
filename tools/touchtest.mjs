// Drives the whole game with emulated iPhone touches: menus, steering, boost, debrief, both orientations. Saves screenshots.
// Usage: node tools/touchtest.mjs <out dir>   (needs a build in dist/)
import { createRequire } from 'node:module'; import { spawn } from 'node:child_process'; import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url); const { chromium, devices } = require('playwright'); const out = process.argv[2] ?? '/tmp/touch'; mkdirSync(out, { recursive: true });
const srv = spawn('node_modules/.bin/vite', ['preview', '--port', '4197', '--strictPort'], { stdio: 'ignore', detached: true }); for (let i = 0; i < 60; i++) { await new Promise((r) => setTimeout(r, 300)); if (await fetch('http://localhost:4197/').then((r) => r.ok, () => false)) break; }
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let bad = 0; const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n); };
await Promise.all(['landscape', 'portrait'].map(async (o) => { // independent, so both at once
  const { defaultBrowserType, ...d } = devices[o === 'landscape' ? 'iPhone 15 Pro landscape' : 'iPhone 15 Pro']; const size = o === 'landscape' ? { width: 852, height: 393 } : { width: 393, height: 852 };
  const c = await b.newContext({ ...d, viewport: size, deviceScaleFactor: 1 }), p = await c.newPage(), cdp = await c.newCDPSession(p); p.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { bad++; console.log('CONSOLE', m.text().slice(0, 300)); } });
  await p.goto('http://localhost:4197/?manual'); await p.waitForFunction('window.gameReady', null, { timeout: 90000 });
  const step = (n = 1, dt = 1 / 30, dry = true) => p.evaluate(({ n, dt, dry }) => { const g = window.game; g.dry = dry; for (let i = 0; i < n; i++) g.frame(dt); g.dry = false; const f = g.flight; return { bank: f.bank, pitch: f.pitch, boost: f.boost, phase: g.mission.phase, job: g.mission.job.id }; }, { n, dt, dry });
  const shot = async (n) => { await p.waitForTimeout(1100); await p.evaluate(() => { const g = window.game; g.dry = false; for (let i = 0; i < 3; i++) g.frame(1 / 60); g.pipe.blit(g.pipe.mFinal, null); }); await p.screenshot({ path: `${out}/${o}-${n}.jpg`, type: 'jpeg', quality: 82 }); };
  const tap = async (sel) => { const h = p.locator(sel).first(), r = await h.boundingBox(); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width / 2, y: r.y + r.height / 2 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(60); };
  const inside = (sel) => p.evaluate((s) => [...document.querySelectorAll(s)].every((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; }), sel);
  await step(30); await shot('1-storms'); ok(`${o}: storm cards fit`, await inside('#storms button, h1'));
  const snd = () => p.evaluate(() => { const a = window.game.audio; return { state: a.ctx?.state, muted: a.muted, text: document.querySelector('#sound').textContent }; });
  ok(`${o}: sound button fits`, await inside('#sound')); await tap('#sound'); await p.waitForTimeout(150); let a = await snd(); ok(`${o}: sound turns off (${a.text})`, a.muted && a.text === 'Sound off'); await tap('#sound'); await p.waitForTimeout(150); a = await snd(); ok(`${o}: sound turns on and is running (${a.state})`, !a.muted && a.state === 'running');
  await p.evaluate(() => window.game.audio.ctx.suspend()); await tap('#storms button'); await p.waitForTimeout(150); a = await snd(); ok(`${o}: any tap brings interrupted sound back (${a.state})`, a.state === 'running'); ok(`${o}: missions open`, await p.evaluate(() => document.body.classList.contains('picked'))); await shot('2-missions'); ok(`${o}: mission cards fit`, await inside('#jobs button, #back, h1'));
  await tap('#back'); ok(`${o}: back works`, !(await p.evaluate(() => document.body.classList.contains('picked')))); await tap('#storms button'); await tap('#jobs button:nth-child(3)');
  let s = await step(30); ok(`${o}: third mission started (${s.job})`, s.job === 'mayday');
  const land = o === 'landscape', P = (x, y) => land ? { x, y } : { x: 393 - y, y: x }; // the game draws itself sideways in portrait
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, id) => ({ ...P(...q), id })) });
  await touch('touchStart', [[250, 220]]); await touch('touchMove', [[320, 220]]); s = await step(30); ok(`${o}: drag right banks right (${s.bank.toFixed(2)})`, s.bank > .5);
  await touch('touchMove', [[250, 150]]); s = await step(30); ok(`${o}: drag up climbs (${s.pitch.toFixed(2)})`, s.pitch > .15);
  await touch('touchEnd', []); s = await step(45); ok(`${o}: release levels out (${s.bank.toFixed(2)}, ${s.pitch.toFixed(2)})`, Math.abs(s.bank) < .12 && Math.abs(s.pitch) < .12);
  const r = await p.locator('#boost').boundingBox(); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width / 2, y: r.y + r.height / 2 }] }); s = await step(40); ok(`${o}: boost button (${s.boost.toFixed(2)})`, s.boost > .6); await shot('3-flight'); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await p.evaluate(() => { const m = window.game.mission; m.saved = 5; m.left = .01; }); await step(3); await p.waitForTimeout(4600); await shot('4-debrief'); ok(`${o}: debrief fits`, await inside('#acts button, #grade, #dstats div'));
  await tap('#menu'); await p.waitForTimeout(100); ok(`${o}: back to missions`, await p.evaluate(() => !document.body.classList.contains('playing') && document.body.classList.contains('picked'))); await shot('5-graded');
  await tap('#jobs button'); s = await step(5); ok(`${o}: flies again (${s.job})`, s.job === 'core' && s.phase === 'in'); await c.close();
}));
await b.close(); try { process.kill(-srv.pid); } catch {} console.log(bad ? `${bad} FAILED` : 'all good'); process.exit(bad ? 1 : 0);
