import * as THREE from 'three';

const v3 = (a = [0, 0, 0]) => new THREE.Vector3(...a);

// Uniforms shared by reference across every material, so weather, damage and lightning stay in sync.
export function createEnv(noise, city) {
  const vol = new THREE.Data3DTexture(new Uint8Array(noise, 0, 64 ** 3 * 2), 64, 64, 64);
  vol.format = THREE.RGFormat; vol.type = THREE.UnsignedByteType;
  vol.minFilter = vol.magFilter = THREE.LinearFilter;
  vol.wrapS = vol.wrapT = vol.wrapR = THREE.RepeatWrapping; vol.unpackAlignment = 1; vol.needsUpdate = true;
  const tex = new THREE.DataTexture(new Uint8Array(noise, 64 ** 3 * 2, 256 * 256 * 4), 256, 256);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8; tex.needsUpdate = true;
  const map = (a, g) => { const t = new THREE.DataTexture(new Uint8Array(a), g.w, g.h, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  const { bounds: b, safeGrid: sg, shoreGrid: hg } = city.meta;
  const rect = (g) => new THREE.Vector4(b[0], b[2], g.w * g.cell, g.h * g.cell);
  return {
    uTime: { value: 0 }, uCam: { value: v3() }, uPlane: { value: v3() },
    uSun: { value: v3() }, uSunCol: { value: v3() }, uClear: { value: 0 },
    uHazeCold: { value: v3() }, uHazeWarm: { value: v3() }, uZenith: { value: v3() }, uCloudLight: { value: v3() },
    uFlash: { value: [0, 1, 2].map(() => new THREE.Vector4()) },
    uFlashCol: { value: [v3([1, 1, 1]), v3([1, 1, 1]), v3([1, 1, 1])] },
    uFlashReach: { value: new THREE.Vector3(1, 1, 0.12) },
    uSigma: { value: 1 / 4000 }, uWind: { value: new THREE.Vector2(12, -5) }, uScroll: { value: new THREE.Vector2() },
    uCore: { value: new THREE.Vector4() },                 // x, z, spin angle, spare
    uDmg: { value: new THREE.Vector4(0, 0, 2100, 8800) },  // citywide, near-plane boost, inner radius, outer radius
    uTrail: { value: Array.from({ length: 10 }, () => new THREE.Vector2()) }, uTrailN: { value: 0 }, // where a moving storm has been
    uFront: { value: new THREE.Vector4() },                // line storms: direction of travel xz, how far along it, on
    uDark: { value: 0 },                                   // how far the blackout has spread
    uWave: { value: new THREE.Vector4(1, 0, 0, 0) },       // amplitude, surge height, spare, spare
    uBore: { value: new THREE.Vector4(9e4, 0, 160, 0) },   // z, height, width, surge behind it
    uSnow: { value: 0 },
    uLit: { value: Array.from({ length: 8 }, () => new THREE.Vector3(0, 0, 0)) }, uOut: { value: 0 }, uDusk: { value: 1 }, // districts brought back by hand (x, z, radius), and a grid-wide outage
    uNoise3: { value: vol }, uNoise2: { value: tex },
    uGlow: { value: map(city.glow, sg) }, uGlowRect: { value: rect(sg) },
    uShore: { value: map(city.shore, hg) }, uShoreRect: { value: rect(hg) },
  };
}

export const ENV = /* glsl */`
uniform float uTime, uSigma, uClear, uDark, uSnow;
uniform vec3 uCam, uPlane, uSun, uSunCol, uHazeCold, uHazeWarm, uZenith, uCloudLight, uFlashReach;
uniform vec3 uFlashCol[3];
uniform vec4 uFlash[3], uCore, uDmg, uGlowRect, uShoreRect, uWave, uBore, uFront;
uniform vec3 uLit[8]; uniform float uOut, uDusk; uniform vec2 uWind, uScroll, uTrail[10]; uniform int uTrailN;
uniform sampler2D uNoise2, uGlow, uShore;
float hash11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float hash21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float hash31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
// Horizon haze: cold storm grey, with a pale break under the cloud to the west.
vec3 haze(vec3 d){
  float a=dot(normalize(d.xz+1e-5),normalize(uSun.xz))*.5+.5;
  float w=pow(a,7.)*exp(-abs(d.y-.02)*5.);
  return mix(uHazeCold*(.8+.45*a),uHazeWarm,w);
}
vec3 skyFar(vec3 d){
  vec3 storm=mix(haze(d),uZenith,smoothstep(.02,.42,d.y));
  if(uClear<.01) return storm;
  float s=max(dot(d,normalize(uSun)),0.), y=max(d.y,0.);
  vec3 c=mix(vec3(.62,.36,.19),vec3(.13,.2,.33),smoothstep(0.,.34,y)); c=mix(c,vec3(.035,.07,.16),smoothstep(.25,1.,y));
  c=mix(c*vec3(.10,.15,.26),c,uDusk); c+=uSunCol*(pow(s,24.)*.5+pow(s,900.)*14.*uDusk);
  return mix(storm,c,uClear);
}
// Two lightning slots and one short-range slot for transformers blowing at street level.
vec3 flashOn(vec3 p, vec3 n){
  vec3 s=vec3(0.);
  for(int i=0;i<3;i++){ if(uFlash[i].w<.002) continue; vec3 L=uFlash[i].xyz-p; float r=length(L), k=uFlashReach[i];
    s+=uFlashCol[i]*uFlash[i].w*(max(dot(n,L/r),0.)*.8+.2)*2.6/(1.+r*r/(2.2e6*k*k)); }
  return s;
}
float cityGlow(vec2 xz){ return texture2D(uGlow,(xz-uGlowRect.xy)/uGlowRect.zw).r; }
// Distance to the storm core, or to anywhere a moving storm has already been.
float coreDist(vec2 p){ if(uFront.w>.5) return max(dot(p,uFront.xy)-uFront.z,0.); float d=distance(p,uCore.xy); for(int i=1;i<10;i++){ if(i>=uTrailN) break; vec2 a=uTrail[i-1], b=uTrail[i]-a, q=p-a; d=min(d,length(q-b*clamp(dot(q,b)/max(dot(b,b),1.),0.,1.))); } return d; }
// 0 = untouched, 1 = wrecked. Worse toward the core, and worse close to the plane so you see it happen.
float dmgAt(vec2 xz){
  float r=coreDist(xz);
  float d=uDmg.x*smoothstep(uDmg.w,uDmg.z,r)*(.65+.7*texture2D(uNoise2,xz/2900.).a);
  return clamp(d+uDmg.y*smoothstep(1500.,420.,distance(xz,uPlane.xz)),0.,1.);
}
// Where a tornado has crossed: a ragged strip of rubble.
float scarAt(vec2 xz){ if(uTrailN<1) return 0.; return smoothstep(230.,95.,coreDist(xz)+(texture2D(uNoise2,xz/330.).a-.5)*190.); }
// City power by district: 1 on, 0 out, stuttering as a district fails.
float powerAt(vec2 xz){
  if(uOut>0.){ for(int i=0;i<8;i++){ if(uLit[i].z<1.) break; if(distance(xz,uLit[i].xy)<uLit[i].z*(.8+.4*hash21(floor(xz/130.)))) return 1.; } }
  vec2 q=mat2(.874,.485,-.485,.874)*xz/vec2(390.,560.); float h=hash21(floor(q)+3.)*.94+.03;
  float r=coreDist(xz), dark=uDark*(.12+1.0*smoothstep(uDmg.w*(uTrailN>0?2.4:1.),uDmg.z,r)), e=h-max(dark,uOut*1.1);
  if(e>.05) return 1.; if(e<0.) return .0;
  return step(.45,hash21(vec2(floor(uTime*13.),h*91.)))*.8;
}
// A sliver of geometry can produce a broken number, which the later passes would smear into a black block.
vec4 safe(vec3 c,float d){ if(!(c.r+c.g+c.b<1e4)) c=uHazeCold; if(!(d<1e6)) d=9000.; return vec4(max(c,0.),d); }
float waterLevel(vec2 xz){ return uWave.y+uBore.w*smoothstep(-200.,500.,xz.y-uBore.x); }
`;

// Storm swell. Used by the river, ships and floating cars, and mirrored in core/sea.js for the plane.
export const WAVES = /* glsl */`
const int NW=5;
const vec4 WV[5]=vec4[5](vec4(.18,-.98,264.,.33),vec4(-.36,-.93,151.,.25),vec4(.55,-.83,83.,.19),vec4(-.1,-.99,57.,.07),vec4(.8,-.6,37.,.03));
float shoreDist(vec2 p){ vec2 uv=(p-uShoreRect.xy)/uShoreRect.zw; if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.) return 255.; return texture2D(uShore,uv).r*255.; }
float waveScale(vec2 p){ float s=shoreDist(p); float open=smoothstep(uDmg.w*1.3,uDmg.z,distance(p,uCore.xy)); return uWave.x*(.05+.95*smoothstep(8.,215.,s))*mix(.5,1.,open); }
// xyz: displacement, w: crest sharpness 0..1. 'cell' hides waves too small for the mesh.
vec4 swell(vec2 p,float amp,float cell,out vec2 slope){
  vec3 d=vec3(0.); slope=vec2(0.); float j=0.; vec4 pw=.5+.5*sin(vec4(p.x/310.+1.7*sin(p.y/530.),p.y/270.+1.9*sin(p.x/610.),(p.x+p.y)/390.+1.4*sin(p.x/440.),(p.x-p.y)/350.+1.3*sin(p.y/480.))+uTime*.05);
  for(int i=0;i<NW;i++){ vec4 w=WV[i]; float k=6.28318/w.z, f=smoothstep(w.z*.5,w.z*.22,cell), a=w.w*amp*f, ph=k*dot(w.xy,p)-sqrt(9.81*k)*uTime*1.15+float(i)*1.7+pw[i-i/4*4]*(2.2+float(i)), s=sin(ph), c=cos(ph); a*=.55+.9*pw[(i+2)-(i+2)/4*4];
    float q=min(.8,.75/(k*max(amp,.1)*2.2)); d.y+=a*s; d.xz+=w.xy*c*a*q; slope+=w.xy*k*a*c; if(i<3) j+=k*a*s*q*2.1; }
  float b=uBore.y*(.3+.7*smoothstep(0.,45.,shoreDist(p)))/pow(cosh(clamp((p.y-uBore.x)/uBore.z,-6.,6.)),2.); d.y+=b*(.82+.3*sin(p.x/70.+uTime)); slope.y+=-2.*b*tanh(clamp((p.y-uBore.x)/uBore.z,-6.,6.))/uBore.z; j+=b*.05*smoothstep(uBore.x+70.,uBore.x-10.,p.y)*smoothstep(uBore.x-190.,uBore.x-90.,p.y)*1.1+b*.02;
  return vec4(d,clamp(j,0.,1.5));
}
`;

// World materials write distance from camera into alpha; the cloud pass reads it.
export const DIST_BLEND = {
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  transparent: true, depthWrite: false,
};
