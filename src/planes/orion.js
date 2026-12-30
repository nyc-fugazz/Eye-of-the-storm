// Plane module: numbers only. The 3D body lives in orion-model.js.
export default {
  id: 'orion',
  name: 'Storm research turboprop',
  cruise: 98,          // m/s
  boost: 172,
  maxBank: 1.08,       // rad
  maxClimb: 0.5,
  maxDive: 0.42,
  rollTime: 0.3,      // seconds to settle; lower is twitchier
  levelTime: 0.42,
  pitchTime: 0.34,
  turnRate: 0.72,      // rad/s at full bank and cruise speed
  clearance: 45,       // m kept above rooftops
  guardClimb: 42,      // m/s
  guardPitch: 0.62,
  camera: { back: 47, up: 9.5, look: 60, fov: 58 },
};
