// All on-screen text and buttons. Kept nearly empty in flight so the storm has the screen.
const $ = (s) => document.querySelector(s);
export function createUI(storms, on) {
  const B = document.body.classList; let radioT = 0, tipT = 0, markOn = false;
  const list = $('#storms');
  for (const s of storms) { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = s.id; b.innerHTML = `<b></b><span></span>`; b.firstChild.textContent = s.name; b.lastChild.textContent = s.tagline; b.addEventListener('pointerup', (e) => { e.stopPropagation(); if (B.contains('ready')) on.fly(s.id); }); list.append(b); }
  $('#again').addEventListener('pointerup', (e) => { e.stopPropagation(); on.again(); }); $('#menu').addEventListener('pointerup', (e) => { e.stopPropagation(); on.menu(); });
  window.addEventListener('keydown', (e) => { if (e.code !== 'Enter' && e.code !== 'Space') return; if (B.contains('over')) { if (e.code === 'Enter') on.again(); } else if (B.contains('ready') && !B.contains('playing')) on.fly(storms[0].id); });
  return {
    stick(x, y, dx, dy, show) { const s = $('#stick'); s.classList.toggle('on', show); if (show) { s.style.transform = `translate(${x}px,${y}px)`; $('#knob').style.transform = `translate(${dx}px,${dy}px)`; } },
    boost(v) { $('#boost').classList.toggle('on', v); },
    ready(touch) { $('#tip').textContent = touch ? 'Drag anywhere to steer. Let go to level out.' : 'Steer with the mouse or arrow keys. Hold space to boost.'; $('#msg').textContent = ''; B.add('ready'); },
    playing(v) { B.toggle('playing', v); B.remove('over', 'settled'); clearTimeout(tipT); $('#radio').classList.remove('on'); if (v) tipT = setTimeout(() => B.add('settled'), 7000); },
    radio(text, hold) { const r = $('#radio'); r.textContent = text; r.classList.add('on'); clearTimeout(radioT); radioT = setTimeout(() => r.classList.remove('on'), hold * 1000); },
    marker(p, stage, dist, phase) {
      const m = $('#mark'), show = (phase === 'in' || phase === 'out') && dist > 0; if (show !== markOn) { m.classList.toggle('on', show); markOn = show; } if (!show) return;
      let x = p.x, y = p.y; if (p.z > 1) { x = -x; y = -.2; } const off = p.z > 1 || Math.abs(x) > .86; x = Math.max(-.86, Math.min(.86, p.z > 1 ? Math.sign(x || 1) * .86 : x)); y = Math.max(-.3, Math.min(.62, y));
      m.style.transform = `translate(${(x * .5 + .5) * stage.w}px,${(.5 - y * .5) * stage.h}px)`; m.classList.toggle('left', off && x < 0); m.classList.toggle('right', off && x > 0);
      $('#mark b').textContent = phase === 'in' ? 'Core' : 'Clear air'; $('#mark span').textContent = `${(dist / 1609).toFixed(1)} mi`;
    },
    hud(f, m, perf) {
      $('#alt').textContent = Math.round(f.y * 3.281 / 10) * 10; $('#spd').textContent = Math.round(f.speed * 1.944); $('#wind').textContent = Math.round(m.W.wind * 2.237); $('#fps').textContent = perf;
      const h = $('#hull'); h.style.setProperty('--h', m.hull / 100); h.classList.toggle('low', m.hull < 35); $('#hullv').textContent = Math.ceil(m.hull);
      $('#note').textContent = f.turnBack ? 'Edge of the storm: turning back' : f.guard > .6 ? 'City guard: climbing clear' : '';
    },
    debrief(m, won) {
      const s = Math.round(m.t), hull = Math.ceil(m.hull); $('#dtitle').textContent = won ? 'You made it out' : 'Signal lost';
      $('#dline').textContent = won ? (hull > 75 ? 'Hardly a scratch. Good hands.' : hull > 40 ? 'She is beat up, but she is flying.' : 'Nobody knows how that thing is still in the air.') : m.said.has('probe') ? 'The probe got its data out before you went quiet.' : 'You never reached the core. Climb out of the debris and try again.';
      $('#dwind').textContent = Math.round(m.peakWind * 2.237); $('#dpres').textContent = Math.round(m.minP); $('#dhull').textContent = hull + '%'; $('#dtime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      setTimeout(() => B.add('over'), won ? 3500 : 1900);
    },
  };
}
