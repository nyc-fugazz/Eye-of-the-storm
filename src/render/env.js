import * as THREE from 'three';

// Uniforms shared by reference across every material, so weather and lightning stay in sync.
export function createEnv(storm, noise) {
  const c = (a) => new THREE.Vector3(...a);
  const vol = new THREE.Data3DTexture(new Uint8Array(noise, 0, 64 ** 3 * 2), 64, 64, 64);
  vol.format = THREE.RGFormat; vol.type = THREE.UnsignedByteType;
  vol.minFilter = vol.magFilter = THREE.LinearFilter;
  vol.wrapS = vol.wrapT = vol.wrapR = THREE.RepeatWrapping; vol.unpackAlignment = 1; vol.needsUpdate = true;
  const tex = new THREE.DataTexture(new Uint8Array(noise, 64 ** 3 * 2, 256 * 256 * 4), 256, 256);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8; tex.needsUpdate = true;
  return {
    uTime: { value: 0 },
    uCam: { value: new THREE.Vector3() },
    uSun: { value: c(storm.lightDir).normalize() },
    uHazeCold: { value: c(storm.colors.hazeCold) },
    uHazeWarm: { value: c(storm.colors.hazeWarm) },
    uZenith: { value: c(storm.colors.zenith) },
    uCloudLight: { value: c(storm.colors.cloudLight) },
    uFlashCol: { value: c(storm.colors.flash) },
    uFlash: { value: [new THREE.Vector4(), new THREE.Vector4()] },
    uSigma: { value: 1 / storm.visibility },
    uWind: { value: new THREE.Vector2(...storm.wind) },
    uNoise3: { value: vol },
    uNoise2: { value: tex },
    uGlow: { value: null },
    uGlowRect: { value: new THREE.Vector4() },
  };
}

export const ENV = /* glsl */`
uniform float uTime, uSigma;
uniform vec3 uCam, uSun, uHazeCold, uHazeWarm, uZenith, uCloudLight, uFlashCol;
uniform vec4 uFlash[2];
uniform vec2 uWind;
uniform sampler2D uNoise2, uGlow;
uniform vec4 uGlowRect;
float hash11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float hash31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
// Horizon haze: cold storm grey, with a pale break under the cloud to the west.
vec3 haze(vec3 d){
  float a=dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5;
  float w=pow(a,7.)*exp(-abs(d.y-.02)*5.);
  return mix(uHazeCold*(.8+.45*a),uHazeWarm,w);
}
vec3 skyFar(vec3 d){ return mix(haze(d),uZenith,smoothstep(.02,.42,d.y)); }
vec3 flashOn(vec3 p, vec3 n){
  vec3 s=vec3(0.);
  for(int i=0;i<2;i++){ vec3 L=uFlash[i].xyz-p; float r=length(L);
    s+=uFlashCol*uFlash[i].w*(max(dot(n,L/r),0.)*.8+.2)*2.6/(1.+r*r/2.2e6); }
  return s;
}
float cityGlow(vec2 xz){ return texture2D(uGlow,(xz-uGlowRect.xy)/uGlowRect.zw).r; }
`;

// World materials write distance from camera into alpha; the cloud pass reads it.
export const DIST_BLEND = {
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  transparent: true, depthWrite: false,
};
