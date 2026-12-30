// All on-screen text and buttons. Kept nearly empty in flight so the storm has the screen.
const $ = (s) => document.querySelector(s);
const best = { key: (s, j) => `eots:${s}:${j}`, get(s, j) { try { return JSON.parse(localStorage.getItem(this.key(s, j))); } catch { return null; } }, put(s, j, v) { try { localStorage.setItem(this.key(s, j), JSON.stringify(v)); } catch { /* private browsing: play on without saving */ } } };
export function createUI(storms, missionsFor, on) {
  const B = document.body.classList; let radioT = 0, tipT = 0, styleT = 0, overT = 0, markOn = false, picked = null;
  const tap = (el, fn) => el.addEventListener('pointerup', (e) => { e.stopPropagation(); fn(); });
  const card = (box, name, line, grade, fn) => { const b = document.createElement('button'); b.type = 'button'; for (const [t, v] of [['b', name], ['span', line]]) { const e = document.createElement(t); e.textContent = v; b.append(e); } if (grade) { const e = document.createElement('em'); e.textContent = grade; b.append(e); } tap(b, fn); box.append(b); return b; };
  const pick = (s) => { picked = s; $('#jobs').replaceChildren(); $('#pname').textContent = s.name; $('#pline').textContent = s.tagline; for (const j of missionsFor(s)) card($('#jobs'), s.jobs?.[j.id]?.name ?? j.name, s.jobs?.[j.id]?.line ?? j.line, best.get(s.id, j.id)?.grade, () => on.fly(s.id, j.id)); B.add('picked'); on.pick(s.id); };
  for (const s of storms) card($('#storms'), s.name, s.tagline, null, () => B.contains('ready') && pick(s));
  tap($('#back'), () => { B.remove('picked'); picked = null; }); tap($('#again'), () => on.again()); tap($('#menu'), () => on.menu());
  let muted = on.muted; const sound = () => { $('#sound').textContent = muted ? 'Sound off' : 'Sound on'; $('#sound').setAttribute('aria-pressed', String(!muted)); }, flip = () => { muted = !muted; on.mute(muted); sound(); }; sound(); tap($('#sound'), flip); let band = on.music; const tune = () => { $('#music').textContent = band ? 'Music on' : 'Music off'; $('#music').setAttribute('aria-pressed', String(band)); }; tune(); tap($('#music'), () => { band = !band; on.tune(band); tune(); }); window.addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat) flip(); });
  window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && B.contains('picked') && !B.contains('playing')) { B.remove('picked'); picked = null; } if (e.code !== 'Enter') return; if (B.contains('over')) on.again(); else if (B.contains('ready') && !B.contains('playing')) { if (picked) on.fly(picked.id, missionsFor(picked)[0].id); else pick(storms[0]); } });
  return {
    stick(x, y, dx, dy, show) { const s = $('#stick'); s.classList.toggle('on', show); if (show) { s.style.transform = `translate(${x}px,${y}px)`; $('#knob').style.transform = `translate(${dx}px,${dy}px)`; } },
    boost(v) { $('#boost').classList.toggle('on', v); },
    ready(touch) { $('#tip').textContent = touch ? 'Drag anywhere to steer. Let go to level out.' : 'Steer with the mouse or arrow keys. Hold space to boost.'; $('#msg').textContent = ''; B.add('ready'); },
    playing(v) { B.toggle('playing', v); B.remove('over', 'settled'); clearTimeout(tipT); clearTimeout(overT); $('#radio').classList.remove('on'); $('#style').classList.remove('on'); if (v) tipT = setTimeout(() => B.add('settled'), 7000); else if (picked) pick(picked); },
    radio(text, hold) { const r = $('#radio'); r.textContent = text; r.classList.add('on'); clearTimeout(radioT); radioT = setTimeout(() => r.classList.remove('on'), hold * 1000); },
    style(text) { const r = $('#style'); r.textContent = text; r.classList.remove('on'); void r.offsetWidth; r.classList.add('on'); clearTimeout(styleT); styleT = setTimeout(() => r.classList.remove('on'), 2200); },
    marker(p, stage, q) {
      const m = $('#mark'), show = !!q && q.dist > 0; if (show !== markOn) { m.classList.toggle('on', show); markOn = show; } if (!show) return;
      const behind = p.z > 1, off = behind || Math.abs(p.x) > .86, x = behind ? -Math.sign(p.x || 1) * .86 : Math.max(-.86, Math.min(.86, p.x)), y = behind ? -.2 : Math.max(-.3, Math.min(.62, p.y));
      m.style.transform = `translate(${(x * .5 + .5) * stage.w}px,${(.5 - y * .5) * stage.h}px)`; m.classList.toggle('left', off && x < 0); m.classList.toggle('right', off && x > 0);
      $('#mark b').textContent = q.label; $('#mark span').textContent = q.dist < 800 ? `${Math.round(q.dist * 3.281 / 50) * 50} ft` : `${(q.dist / 1609).toFixed(1)} mi`;
    },
    hud(f, m, perf) {
      $('#alt').textContent = Math.round(f.y * 3.281 / 10) * 10; $('#spd').textContent = Math.round(f.speed * 1.944); $('#wind').textContent = Math.round(m.W.wind * 2.237); $('#fps').textContent = perf;
      const h = $('#hull'); h.style.setProperty('--h', m.hull / 100); h.classList.toggle('low', m.hull < 35); $('#hullv').textContent = Math.ceil(m.hull);
      $('#note').textContent = f.turnBack ? 'Edge of the storm: turning back' : f.guard > .6 ? 'City guard: climbing clear' : m.ice > .6 ? 'Icing up. Boost to break it off' : '';
      const q = m.phase === 'in' || m.phase === 'out' ? m.job.meter(m) : null, e = $('#meter'); e.classList.toggle('on', !!q); if (q) { $('#mtext').textContent = q.clock === undefined ? q.text : `${q.text}, ${Math.floor(q.clock / 60)}:${String(q.clock % 60).padStart(2, '0')} left`; e.style.setProperty('--m', q.v); e.classList.toggle('hot', q.hot); }
    },
    debrief(m, won, pts, grade, parts) {
      const s = Math.round(m.t), hull = Math.ceil(m.hull), old = best.get(m.storm.id, m.job.id), top = !old || pts > old.pts; if (top) best.put(m.storm.id, m.job.id, { pts, grade });
      $('#dtitle').textContent = won ? 'You made it out' : m.hull <= 0 ? 'Signal lost' : 'Mission over'; $('#grade').textContent = grade; $('#dpts').textContent = `${pts} of 100${top ? (old ? ', your best yet' : '') : `, your best is ${old.pts}`}. Mission ${parts[0]}/70, airframe ${parts[1]}/20, style ${parts[2]}/10`;
      $('#dline').textContent = m.job.debrief?.(m, won) ?? (hull > 75 ? 'Hardly a scratch. Good hands.' : hull > 40 ? 'She is beat up, but she is flying.' : 'Nobody knows how that thing is still in the air.');
      const rows = [...m.job.stats(m), ['Peak wind', `${Math.round(m.peakWind * 2.237)} mph`], ['Airframe left', `${hull}%`], ['Flight time', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`]];
      $('#dstats').replaceChildren(...rows.map(([k, v]) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
      overT = setTimeout(() => B.add('over'), won ? 3500 : 1900);
    },
  };
}
