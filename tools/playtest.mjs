// A simple bot flies every mission from start to finish without drawing, to prove each can be completed and is neither trivial nor hopeless.
// Usage: node tools/playtest.mjs [storm[,storm]] [mission]   (uses a server already on PORT if there is one, so several can share it; needs a build in dist/)
import { createRequire } from 'node:module'; import { spawn } from 'node:child_process';
const require = createRequire(import.meta.url); const { chromium } = require('playwright'); const [only, job] = process.argv.slice(2), PORT = process.env.PORT ?? '4198';
const up = () => fetch(`http://localhost:${PORT}/`).then((r) => r.ok, () => false), srv = await up() ? null : spawn('node_modules/.bin/vite', ['preview', '--port', PORT, '--strictPort'], { stdio: 'ignore', detached: true }); for (let i = 0; i < 60; i++) { await new Promise((r) => setTimeout(r, 300)); if (await fetch('http://localhost:' + PORT + '/').then((r) => r.ok, () => false)) break; }
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 640, height: 360 } }); let bad = 0;
p.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e.message, (e.stack ?? '').slice(0, 400)); });
await p.goto('http://localhost:' + PORT + '/?manual&q=mobile'); await p.waitForFunction('window.gameReady', null, { timeout: 90000 });
const list = await p.evaluate(() => window.game.catalog());
for (const [storm, m] of list) {
  if ((only && !only.split(',').includes(storm)) || (job && m !== job)) continue;
  for (const skill of ['good', 'idle']) {
    const r = await p.evaluate(({ storm, m, skill }) => {
      const g = window.game, f = g.flight, I = g.input, lines = []; g.dry = true; I.update = () => {}; g.begin(storm, m); const M = g.mission, say = M.ui.radio; M.ui.radio = (t, h) => { lines.push(`${M.t.toFixed(0)}s ${t}`); say(t, h); }; const low = { v: 1e9 }; let turn = 0, jump = 0, k = 0;
      for (; k < 30 * 420 && !['done', 'lost'].includes(M.phase); k++) {
        I.x = I.y = 0; I.boost = false;
        if (skill === 'good') { const q = M.job.bot?.(M) ?? M.job.target(M); if (q) { const w = Math.atan2(q.x - f.x, -(q.z - f.z)), d = Math.atan2(Math.sin(w - f.heading), Math.cos(w - f.heading)); I.x = Math.max(-1, Math.min(1, d * 1.8)); const alt = q.alt ?? Math.max(q.y, 240); I.y = Math.max(-1, Math.min(1, (alt - f.y) / 90)); I.boost = !!q.boost; } }
        const y = f.y; g.frame(1 / 30); jump = Math.max(jump, Math.abs(f.y - y) * 30); low.v = Math.min(low.v, f.y); if (f.turnBack) turn++;
      }
      M.ui.radio = say; return { end: M.phase, won: M.won, t: Math.round(M.t), hull: Math.round(M.hull), job: +M.job.score(M).toFixed(2), score: M.x.score, chain: M.x.top, balloons: M.x.got, dodged: M.x.dodged, bonus: M.bonus, grade: document.querySelector('#grade').textContent, pts: document.querySelector('#dpts').textContent, low: Math.round(low.v), maxClimb: Math.round(jump), turnBack: turn, stats: M.job.stats(M).join(' '), lines };
    }, { storm, m, skill });
    const { lines, ...q } = r; console.log(storm, m, skill, JSON.stringify(q)); if (skill === 'good') console.log('   ' + lines.join('\n   '));
  }
}
await b.close(); try { if (srv) process.kill(-srv.pid); } catch {} process.exit(bad ? 1 : 0);
