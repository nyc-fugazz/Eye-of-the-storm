import * as THREE from 'three';
// Reach the core, drop the probe, get out.
export default {
  id: 'core', name: 'Into the core', line: 'Reach the center, drop the probe, get out alive.',
  fits: () => true,
  start(m) { m.lane = m.storm.river ? m.sea.channel(9500, -2500, -800) : null; },
  step(m) {
    const { W, storm } = m;
    if (m.phase === 'in') {
      if (W.core < (storm.wallAt ?? 5200)) m.radio('wall'); if (W.wall > .7) m.radio('inwall'); if (W.eye > .6) m.radio('eye');
      if (W.core < storm.coreRadius) { m.phase = 'drop'; m.dropT = 0; m.fx.probe.visible = true; m.probeV = -4; m.probeP = new THREE.Vector3(m.flight.x, m.flight.y - 5, m.flight.z); m.radio('probe'); m.audio.release(); m.onCut?.(); }
    } else if (m.phase === 'drop') {
      if (m.dropT > (storm.dropShot ?? 5)) { m.phase = 'out'; m.radio('out'); m.onCut?.(); }
    } else if (m.phase === 'out') {
      if (W.wall > .5) m.radio('outwall');
      if (W.core > storm.escapeRadius) { m.radio('done'); m.finish(true); }
    }
  },
  target(m) {
    const { storm, flight: f, W } = m, c = m.core;
    // Lead the pilot up the river, low, with the skyline alongside, until the core is close
    if (m.phase === 'in' && m.lane && f.z > c.z + 2700) { const z = f.z - 1500; return { x: m.lane(z) - 40, y: 170, z, label: storm.coreName ?? 'Core', dist: W.core - storm.coreRadius, alt: 190 }; }
    if (m.phase === 'in') return { x: c.x, y: Math.max(f.y, 150), z: c.z, label: storm.coreName ?? 'Core', dist: W.core - storm.coreRadius };
    const a = Math.atan2(f.x - c.x, -(f.z - c.z)); return { x: c.x + Math.sin(a) * storm.escapeRadius, y: f.y, z: c.z - Math.cos(a) * storm.escapeRadius, label: 'Clear air', dist: storm.escapeRadius - W.core };
  },
  bot(m) { const q = this.target(m); return { ...q, boost: m.ice > .6 }; },
  meter: () => null,
  score: (m) => (m.said.has('probe') ? .55 : 0) + (m.phase === 'done' ? .45 : 0),
  stats: (m) => [['Lowest pressure', `${Math.round(m.minP)} mb`]],
  debrief: (m, won) => won ? null : m.said.has('probe') ? 'The probe got its data out before you went quiet.' : 'You never reached the core. Climb out of the debris and try again.',
};
