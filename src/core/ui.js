import { progress, PAINTS } from './progress.js';
// All on-screen text and buttons. Kept nearly empty in flight so the storm has the screen.
const $ = (s) => document.querySelector(s);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
export function createUI(storms, missionsFor, on) {
  const B = document.body.classList; let cardT = 0, last = null, seenStars = 0, radioT = 0, tipT = 0, styleT = 0, overT = 0, markOn = false, picked = null;
  const tap = (el, fn) => el.addEventListener('pointerup', (e) => { e.stopPropagation(); fn(); });
  const card = (box, name, line, grade, fn) => { const b = document.createElement('button'); b.type = 'button'; for (const [t, v] of [['b', name], ['span', line]]) { const e = document.createElement(t); e.textContent = v; b.append(e); } if (grade) { const e = document.createElement('em'); e.textContent = grade; b.append(e); } tap(b, fn); box.append(b); return b; };
  const pick = (s) => { picked = s; $('#jobs').replaceChildren(); $('#pname').textContent = s.name; $('#pline').textContent = s.tagline; for (const j of missionsFor(s)) card($('#jobs'), s.jobs?.[j.id]?.name ?? j.name, s.jobs?.[j.id]?.line ?? j.line, progress.best(s.id, j.id)?.grade || '', () => { B.remove('daily'); on.fly(s.id, j.id); }); B.add('picked'); on.pick(s.id); };
  const storm = (id) => storms.find((s) => s.id === id), jobName = (sid, jid) => { const s = storm(sid); return s.jobs?.[jid]?.name ?? missionsFor(s).find((j) => j.id === jid).name; };
  // Today's storm, dares, stars and postcards on the menu
  const two = (el, a, b) => { el.replaceChildren(...[['b', a], ['span', b]].map(([t, v]) => { const e = document.createElement(t); e.textContent = v; return e; })); };
  function refresh() {
    const T = on.today, d = progress.day(), n = progress.streak(T.key); two($('#today'), `Today's storm: ${T.twist.name}`, `${storm(T.storm).name}, ${jobName(T.storm, T.job)}. ${d.key === T.key ? `Your best ${fmt(d.score)}.` : T.twist.line}${n > 1 ? ` ${n} days in a row.` : ''}`);
    if (on.dare) two($('#dare'), `You have been dared: beat ${fmt(on.dare.score)}`, `${storm(on.dare.storm).name}, ${jobName(on.dare.storm, on.dare.job)}`); $('#dare').classList.toggle('on', !!on.dare);
    seenStars = progress.stars(on.catalog); $('#album').textContent = `Postcards ${progress.cards().length}/${on.landmarks.length}`; $('#hangar').textContent = `Hangar ${seenStars}★`;
  }
  const open = (title, sub, cells) => { $('#panel h2').textContent = title; $('#psub').textContent = sub; $('#grid').replaceChildren(...cells); B.add('panel'); };
  const hangar = () => open('Hangar', `You have ${seenStars} stars. S earns 3, A earns 2, B earns 1, and every two postcards add one.`, PAINTS.map((p) => { const ok = progress.unlocked(p, seenStars), b = document.createElement('button'); b.type = 'button'; b.className = `coat ${p.id}${progress.paint() === p.id ? ' worn' : ''}`; b.disabled = !ok; two(b, p.name, ok ? (progress.paint() === p.id ? 'On the plane' : 'Tap to paint') : p.secret ?? `${p.need} stars`); if (ok) tap(b, () => { on.paint(p.id); hangar(); }); return b; }));
  const album = () => open('Postcards', 'Fly past a landmark with a clear view of it and the crew takes a picture. Free flight in the supercell is the easy way.', on.landmarks.map((L) => { const d = document.createElement('figure'), has = progress.hasCard(L.id), c = document.createElement('figcaption'); if (has) { const i = document.createElement('img'); i.alt = ''; i.src = progress.picture(L.id) ?? ''; d.append(i); } else d.className = 'blank'; c.textContent = L.name; d.append(c); return d; }));
  tap($('#today'), () => { if (!B.contains('ready')) return; picked = storm(on.today.storm); B.add('picked', 'daily'); on.fly(on.today.storm, on.today.job, on.today.twist.id); }); tap($('#dare'), () => { if (!B.contains('ready')) return; pick(storm(on.dare.storm)); on.fly(on.dare.storm, on.dare.job); });
  tap($('#hangar'), hangar); tap($('#album'), album); tap($('#shut'), () => B.remove('panel')); tap($('#pause'), () => on.pause(true)); tap($('#resume'), () => on.pause(false)); tap($('#redo'), () => on.again2()); tap($('#quit'), () => on.quit());
  // Sends a link that opens the same mission with a score to beat. The link holds the mission and the number, nothing about the player.
  tap($('#send'), async () => { if (!last) return; const { m, score } = last, url = `${location.origin}${location.pathname}?dare=${m.storm.id}.${m.job.id}.${score}`, text = `I scored ${fmt(score)} flying ${jobName(m.storm.id, m.job.id)} through a ${m.storm.name.toLowerCase()} over New York. Beat it.`; try { if (navigator.share) await navigator.share({ title: 'Eye of the Storm', text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); $('#send').textContent = 'Link copied'; } } catch (e) { if (e?.name !== 'AbortError') $('#send').textContent = 'Could not share from here'; } });
  refresh();
  for (const s of storms) card($('#storms'), s.name, s.tagline, null, () => B.contains('ready') && pick(s));
  tap($('#back'), () => { B.remove('picked'); picked = null; }); tap($('#again'), () => on.again()); tap($('#menu'), () => on.menu());
  let muted = on.muted; const sound = () => { $('#sound').textContent = muted ? 'Sound off' : 'Sound on'; $('#sound').setAttribute('aria-pressed', String(!muted)); }, flip = () => { muted = !muted; on.mute(muted); sound(); }; sound(); tap($('#sound'), flip); let band = on.music; const tune = () => { $('#music').textContent = band ? 'Music on' : 'Music off'; $('#music').setAttribute('aria-pressed', String(band)); }; tune(); tap($('#music'), () => { band = !band; on.tune(band); tune(); }); window.addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat) flip(); });
  window.addEventListener('keydown', (e) => { if ((e.code === 'Escape' || e.code === 'KeyP') && B.contains('playing') && !B.contains('over')) { on.pause(!B.contains('held')); return; } if (e.code === 'Escape' && B.contains('panel')) { B.remove('panel'); return; } if (e.code === 'Escape' && B.contains('picked') && !B.contains('playing')) { B.remove('picked'); picked = null; } if (e.code !== 'Enter') return; if (B.contains('held')) on.pause(false); else if (B.contains('over')) on.again(); else if (B.contains('ready') && !B.contains('playing')) { if (picked) on.fly(picked.id, missionsFor(picked)[0].id); else pick(storms[0]); } });
  return {
    stick(x, y, dx, dy, show) { const s = $('#stick'); s.classList.toggle('on', show); if (show) { s.style.transform = `translate(${x}px,${y}px)`; $('#knob').style.transform = `translate(${dx}px,${dy}px)`; } },
    boost(v) { $('#boost').classList.toggle('on', v); },
    ready(touch) { $('#tip').textContent = touch ? 'Drag anywhere to steer. Let go to level out.' : 'Steer with the mouse or arrow keys. Hold space to boost.'; $('#msg').textContent = ''; B.add('ready'); },
    playing(v) { B.toggle('playing', v); B.remove('over', 'settled', 'panel', 'held'); this.score(0, 1); $('#card').classList.remove('on'); if (!v) B.remove('daily'); clearTimeout(tipT); clearTimeout(overT); $('#radio').classList.remove('on'); $('#style').classList.remove('on'); if (v) tipT = setTimeout(() => B.add('settled'), 7000); else if (picked) pick(picked); },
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
    score(n, k) { const t = $('#tally'); t.firstChild.textContent = fmt(n); t.lastChild.textContent = k > 1 ? `×${k}` : ''; t.classList.toggle('hot', k > 3); t.style.setProperty('--k', 1 + Math.min(k, 10) * .05); },
    paused(v) { B.toggle('held', v); },
    /** The picture the crew just took, dropped on the screen like a print. */
    postcard(L, url, isNew, n, of) { const c = $('#card'); c.querySelector('img').src = url; c.querySelector('b').textContent = L.name; c.querySelector('span').textContent = isNew ? `New postcard, ${n} of ${of}` : 'Already in your album'; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); clearTimeout(cardT); cardT = setTimeout(() => c.classList.remove('on'), 3600); refresh(); },
    debrief(m, r) {
      const { won, pts, grade, parts, free, extra, score } = r, s = Math.round(m.t), hull = Math.ceil(m.hull), today = B.contains('daily') && m.twist, day = today ? progress.fileDay(on.today.key, score) : null; const { top, old } = m.twist ? { top: day?.top, old: null } : progress.file(m.storm.id, m.job.id, { pts, grade, score });
      $('#dtitle').textContent = free ? 'Home safe' : won ? 'You made it out' : m.hull <= 0 ? 'Signal lost' : 'Mission over'; $('#grade').textContent = grade;
      const next = { D: [0, ''], C: [62, 'B'], B: [78, 'A'], A: [90, 'S'] }[grade], D = on.dare, dared = D && D.storm === m.storm.id && D.job === m.job.id && !m.twist; last = { m, score };
      $('#dpts').innerHTML = ''; const big = document.createElement('b'), more = document.createElement('span'); big.textContent = fmt(score); more.textContent = dared ? (score > D.score ? `Dare beaten by ${fmt(score - D.score)}` : `${fmt(D.score - score + 1)} short of the dare`) : today ? `${top ? 'Your best today' : `Your best today is ${fmt(day.score)}`}. ${day.streak} day${day.streak > 1 ? 's' : ''} in a row` : top ? (old ? 'Your best yet' : 'First one on the board') : `Your best is ${fmt(old.score)}`; $('#dpts').append(big, more);
      $('#dline').textContent = `${m.job.debrief?.(m, won) ?? (hull > 75 ? 'Hardly a scratch. Good hands.' : hull > 40 ? 'She is beat up, but she is flying.' : 'Nobody knows how that thing is still in the air.')}${next?.[1] && !free ? ` ${next[0] - pts} more grade point${next[0] - pts === 1 ? '' : 's'} makes it an ${next[1]}.`.replace('an B', 'a B') : ''}`;
      const rows = [...m.job.stats(m), ...(free ? [] : [['Mission', fmt((parts[0]) * 100)], ['Airframe', fmt(parts[1] * 100)]]), ['Flying', fmt(extra)], ['Best chain', `×${m.x.top}`], ['Balloons', `${m.x.got}`], ['Dodged', `${m.x.dodged}`], ['Peak wind', `${Math.round(m.peakWind * 2.237)} mph`], ['Time', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`]];
      $('#dstats').replaceChildren(...rows.map(([k, v]) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
      const was = seenStars; refresh(); const fresh = PAINTS.find((p) => !p.secret && p.need > was && p.need <= seenStars); if (fresh) $('#dline').textContent += ` New paint job in the hangar: ${fresh.name}.`;
      $('#send').textContent = 'Challenge a friend'; $('#send').style.display = free || m.twist ? 'none' : ''; overT = setTimeout(() => B.add('over'), free ? 300 : won ? 3500 : 1900);
    },
  };
}
