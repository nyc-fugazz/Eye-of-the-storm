// Plane module: numbers only. The 3D body lives in orion-model.js.
export default {
  id: 'orion',
  name: 'Storm research turboprop',
  cruise: 98,          // m/s
  boost: 172,
  maxBank: 1.02,       // rad
  maxClimb: 0.44,
  maxDive: 0.38,
  rollTime: 0.42,      // seconds to settle; lower is twitchier
  levelTime: 0.62,
  pitchTime: 0.5,
  turnGain: 2.3,       // 1 = real physics, higher turns tighter
  clearance: 45,       // m kept above rooftops
  guardClimb: 42,      // m/s
  guardPitch: 0.62,
  camera: { back: 47, up: 9.5, look: 60, fov: 58 },
};
