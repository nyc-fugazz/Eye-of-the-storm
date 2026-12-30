// Free flight: no clock, no job. Chase balloons, collect postcards, see the city. The airframe mends itself.
export default {
  id: 'free', name: 'Free flight', line: 'No clock, no job. Chase balloons, collect postcards, go where you like.', free: true,
  fits: () => true, start: (m) => ({ x: -450, y: 230, z: 7600, heading: .12 }),
  step(m, dt) { m.hull = Math.min(100, m.hull + dt * 2.2); m.say('f1', 'Sky is yours. Pause when you want to come home.', 4); },
  target: () => null, meter: (m) => null, bot: (m) => ({ x: Math.sin(m.t * .05) * 1500, z: 7000 - m.t * 60, y: 260, alt: 260 }), score: () => 1, stats: () => [],
  debrief: () => 'Good flight.',
};
