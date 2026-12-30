// Storm module: numbers only. The renderer reads these, so a new storm is a new file.
export default {
  id: 'hudson-squall',
  name: 'Hudson squall line, dusk',
  wind: [13, -6],                 // m/s, x/z
  visibility: 3900,               // m, distance at which haze removes ~63% of light
  cloudBase: 560,
  cloudTop: 2300,
  cloudDensity: 0.016,
  rain: 1.0,
  lightDir: [-0.93, 0.13, -0.36], // the pale gap under the cloud, west-north-west
  colors: {
    hazeCold: [0.066, 0.086, 0.106],
    hazeWarm: [0.46, 0.34, 0.235],
    zenith: [0.02, 0.027, 0.036],
    cloudLight: [0.2, 0.235, 0.27],
    flash: [0.72, 0.8, 1.0],
  },
  lightning: { every: [2.2, 7.5], boltShare: 0.45, landmarkShare: 0.4 },
  turbulence: 0.55,
};
