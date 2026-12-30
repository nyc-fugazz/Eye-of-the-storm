import * as THREE from 'three';
import { ENV } from './env.js';

const H = THREE.HalfFloatType;
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const qScene = new THREE.Scene().add(quad), qCam = new THREE.Camera();

function rt(opts = {}) {
  return new THREE.WebGLRenderTarget(4, 4, { type: H, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...opts });
}
function pass(uniforms, fragmentShader, extra = {}) {
  return new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader, depthTest: false, depthWrite: false, ...extra });
}

/**
 * Frame order: world (distance in alpha) -> volumetric clouds, haze and rain shafts at low resolution
 * -> temporal clean-up -> composite -> plane, bolts, rain -> bloom -> lens and grade.
 */
export class Pipeline {
  constructor(renderer, env, storm, quality, shared) {
    Object.assign(this, { renderer, env, quality, shared, frame: 0 });
    const N = THREE.NearestFilter;
    this.world = rt({ depthBuffer: true, samples: quality.msaa, minFilter: N, magFilter: N });
    this.vol = rt({ minFilter: N, magFilter: N });
    this.hist = [rt(), rt()];
    this.hdr = rt({ depthBuffer: true, samples: quality.msaa });
    this.mirror = rt();
    this.bloom = [rt(), rt(), rt(), rt()];
    this.up = [rt(), rt(), rt()];
    shared.uMirror.value = this.mirror.texture;

    const cam = {
      uInvProj: { value: new THREE.Matrix4() }, uCamRot: { value: new THREE.Matrix4() },
      uPrevVP: shared.uPrevVP, uFrame: { value: 0 }, uRes: { value: new THREE.Vector2() }, uLow: { value: new THREE.Vector2() },
    };
    this.cam = cam;
    const RAY = /* glsl */`uniform mat4 uInvProj,uCamRot; vec3 rayDir(vec2 uv){ vec4 v=uInvProj*vec4(uv*2.-1.,1.,1.); return normalize((uCamRot*vec4(v.xyz/v.w,0.)).xyz); }`;

    this.mVol = pass({ ...env, ...cam, uWorld: { value: this.world.texture } }, /* glsl */`
      ${ENV} ${RAY}
      varying vec2 vUv; uniform sampler2D uWorld; uniform float uFrame;
      const float CB=${storm.cloudBase.toFixed(1)}, CT=${storm.cloudTop.toFixed(1)}, DEN=${storm.cloudDensity.toFixed(4)};
      uniform sampler3D uNoise3;
      float cloud(vec3 p, bool fine){
        vec2 w=texture2D(uNoise2,(p.xz-uWind*uTime*.6)/11000.).ab;
        float base=CB+(w.y-.5)*330.; float h=(p.y-base)/(CT-base);
        if(h<=0.||h>=1.) return 0.;
        vec3 q=p-vec3(uWind.x,0.,uWind.y)*uTime;
        float n=texture(uNoise3,q/vec3(2700.,1900.,2700.)).r;
        float cov=mix(.38,.06,w.x)*mix(.75,1.5,smoothstep(.25,1.,h));
        float d=smoothstep(0.,.055,h)*(1.-smoothstep(.75,1.,h))*clamp((n-cov)/(1.-cov),0.,1.);
        if(fine&&d>0.){ vec2 e=texture(uNoise3,q/vec3(520.,430.,520.)+vec3(0.,-uTime*.006,0.)).rg; float er=(1.-e.g)*.42+(1.-e.r)*.2; d=clamp((d-er*(1.-d)*.75)/(1.-er*.6),0.,1.); }
        return d;
      }
      vec3 flashIn(vec3 p){ vec3 s=vec3(0.); for(int i=0;i<2;i++){ if(uFlash[i].w<=.001) continue; float r=distance(p,uFlash[i].xyz); s+=uFlashCol*uFlash[i].w*(5.*exp(-r/420.)+1.1*exp(-r/1700.)); } return s; }
      void main(){
        vec3 rd=rayDir(vUv), ro=uCam; float D=texture2D(uWorld,vUv).a; bool sky=D>50000.;
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uFrame*.61803399);
        float T=1.; vec3 S=vec3(0.); float maxD=min(D,16000.);
        float lo=CB-165.;
        // segment inside the cloud layer
        float c0=0.,c1=0.; 
        if(abs(rd.y)>1e-4){ float ta=(lo-ro.y)/rd.y, tb=(CT-ro.y)/rd.y; c0=max(min(ta,tb),0.); c1=max(ta,tb); } else if(ro.y>lo){ c1=maxD; }
        c1=min(c1,min(maxD,c0+5200.)); bool hasC=c1>c0;
        bool cloudFirst=ro.y>lo;
        float f0=cloudFirst?(rd.y<0.?c1:0.):0., f1=cloudFirst?(rd.y<0.?maxD:0.):min(hasC?c0:maxD,maxD);
        vec3 hz=haze(rd); float sunA=max(dot(rd,uSun),0.);
        for(int seg=0;seg<2;seg++){
          bool doCloud=(seg==0)==cloudFirst;
          if(doCloud){
            if(!hasC||T<.02) continue;
            float len=c1-c0, pt=0.;
            for(int i=0;i<CLOUD_STEPS;i++){
              float u=(float(i)+j)/float(CLOUD_STEPS); float t=len*mix(u,u*u,.6), dt=max(t-pt,1.); pt=t; t+=c0;
              vec3 p=ro+rd*t; float d=cloud(p,true); 
              if(d>.004){
                float h=clamp((p.y-CB)/(CT-CB),0.,1.);
                float up=cloud(p+vec3(0.,130.,0.),false)+cloud(p+vec3(0.,330.,0.),false)*1.4;
                float side=cloud(p+uSun*vec3(1.,.4,1.)*170.,false)+cloud(p+uSun*vec3(1.,.3,1.)*460.,false);
                vec3 L=uCloudLight*(.16+1.25*exp(-up*2.6)*(.35+h))+haze(vec3(rd.x,.05,rd.z))*.42*exp(-h*7.)*(1.-.45*d);
                L+=uHazeWarm*exp(-side*2.1)*(.22+1.1*pow(sunA,5.))*exp(-h*3.2);
                L+=vec3(1.,.55,.27)*cityGlow(p.xz)*.055*exp(-h*9.);
                L+=flashIn(p)*(.45+.55*exp(-d*2.));
                float far=exp(-(t-c0)*uSigma*.55); L=mix(hz*.8,L,far);
                float a=1.-exp(-d*DEN*dt); S+=T*a*L; T*=1.-a; if(T<.015) break;
              }
            }
          } else {
            float len=f1-f0; if(len<=0.) continue; float pt=0.;
            for(int i=0;i<HAZE_STEPS;i++){
              float u=(float(i)+j)/float(HAZE_STEPS); float t=len*u*u, nt=len*pow((float(i)+1.)/float(HAZE_STEPS),2.), dt=nt-pt; pt=nt; t+=f0;
              vec3 p=ro+rd*t; vec2 sp=p.xz-uWind*uTime*1.4+uWind*p.y*.055;
              float sh=smoothstep(.5,.83,texture2D(uNoise2,sp/7300.).a), wisp=texture2D(uNoise2,vec2(dot(sp,vec2(.7,.7))/700.,p.y/1900.+uTime*.03)).a;
              float sg=uSigma*(.42+2.7*sh*(.55+.9*wisp)+.75*exp(-max(p.y,0.)/45.));
              vec3 L=hz*(1.-.38*sh)+vec3(1.,.56,.27)*cityGlow(p.xz)*.17*exp(-max(p.y,0.)/170.)+flashIn(p)*.42;
              float a=1.-exp(-sg*dt); S+=T*a*L; T*=1.-a;
            }
          }
        }
        gl_FragColor=vec4(S,T);
      }`, { defines: { CLOUD_STEPS: quality.cloudSteps, HAZE_STEPS: quality.hazeSteps } });

    this.mResolve = pass({ ...cam, uCam: env.uCam, uNow: { value: this.vol.texture }, uHist: { value: null }, uWorld: { value: this.world.texture }, uKeep: { value: 0 } }, /* glsl */`
      ${RAY} varying vec2 vUv; uniform sampler2D uNow,uHist,uWorld; uniform mat4 uPrevVP; uniform vec3 uCam; uniform vec2 uLow; uniform float uKeep;
      void main(){
        vec4 c=texture2D(uNow,vUv), m=vec4(0.), s=vec4(0.);
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 q=texture2D(uNow,vUv+vec2(x,y)/uLow); m+=q; s+=q*q; }
        m/=9.; s=sqrt(max(s/9.-m*m,0.));
        float D=min(texture2D(uWorld,vUv).a,4500.); vec4 q=uPrevVP*vec4(uCam+rayDir(vUv)*D,1.); vec2 uv=q.xy/q.w*.5+.5;
        float ok=uKeep*step(0.,q.w)*step(abs(uv.x-.5),.5)*step(abs(uv.y-.5),.5);
        vec4 h=clamp(texture2D(uHist,uv),m-s*1.4-.002,m+s*1.4+.002);
        gl_FragColor=mix(mix(c,m,.6),h,ok);
      }`);

    this.mComp = pass({ ...env, ...cam, uWorld: { value: this.world.texture }, uVol: { value: null } }, /* glsl */`
      ${ENV} ${RAY} varying vec2 vUv; uniform sampler2D uWorld,uVol; uniform vec2 uLow;
      void main(){
        vec4 w=texture2D(uWorld,vUv); vec3 rd=rayDir(vUv);
        vec3 bg=w.a>50000.?skyFar(rd):w.rgb;
        // depth-aware upscale so haze does not bleed around towers
        vec2 g=vUv*uLow-.5, i=floor(g), f=g-i; vec4 s=vec4(0.); float k=0.;
        for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 o=vec2(x,y), uv=(i+o+.5)/uLow; float d=texture2D(uWorld,uv).a;
          float b=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)+.002, r=b/(.03+abs(d-w.a)/max(w.a,1.)); s+=texture2D(uVol,uv)*r; k+=r; }
        s/=k; gl_FragColor=vec4(bg*s.a+s.rgb,1.);
      }`);

    this.mDown = pass({ uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 t(vec2 o){ vec3 c=min(texture2D(uTex,vUv+o*uPx).rgb,vec3(30.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(l-.62,0.)/max(l,1e-4); c/=1.+l*.12; } return c; }
      void main(){ gl_FragColor=vec4(t(vec2(0.))*.25+(t(vec2(-1.5,-1.5))+t(vec2(1.5,-1.5))+t(vec2(-1.5,1.5))+t(vec2(1.5,1.5)))*.1875,1.); }`);
    this.mUp = pass({ uTex: { value: null }, uAdd: { value: null }, uPx: { value: new THREE.Vector2() } }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex,uAdd; uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=texture2D(uTex,vUv+vec2(x,y)*uPx).rgb*(2.-abs(float(x)))*(2.-abs(float(y)))/16.; gl_FragColor=vec4(s*1.15+texture2D(uAdd,vUv).rgb,1.); }`);
    this.mCopy = pass({ uTex: { value: null } }, 'varying vec2 vUv; uniform sampler2D uTex; void main(){ gl_FragColor=min(texture2D(uTex,vUv),vec4(20.)); }');

    this.mFinal = pass({ uTex: { value: this.hdr.texture }, uBloom: { value: this.up[0].texture }, uTime: env.uTime, uAspect: { value: 2 }, uWet: { value: 1 }, uSpeed: { value: 0 }, uFade: { value: 0 } }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex,uBloom; uniform float uTime,uAspect,uWet,uSpeed,uFade;
      vec3 h3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
      // Rain on the camera glass: beads that land, sit, then blow outward.
      vec3 beads(vec2 p,float n,float life){
        vec2 id=floor(p*n), f=fract(p*n)-.5; vec3 r=h3(id+n); float t=uTime/life+r.z, k=floor(t), a=fract(t); vec3 q=h3(id+k*7.7+n*3.);
        vec2 c=(q.xy-.5)*.62, d=f-c; float R=mix(.05,.17,q.z*q.z)*smoothstep(0.,.04,a)*(1.-smoothstep(.55,1.,a)); d.y*=.82;
        float l=length(d), m=smoothstep(R,R*.55,l)*step(.62,q.z*.5+r.x*.5); return vec3(d/max(R,.001)*m,m);
      }
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
        x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
      void main(){
        vec2 c=vUv-.5, p=vec2(c.x*uAspect,c.y); float r2=dot(p,p);
        vec3 b=beads(p,9.,5.5)+beads(p+3.7,17.,3.4); vec2 off=-b.xy*.03*uWet; off.x/=uAspect;
        vec2 uv=clamp(vUv+off,.001,.999); vec2 ca=c*r2*(.0014+.002*uSpeed);
        vec3 col=vec3(texture2D(uTex,uv+ca).r,texture2D(uTex,uv).g,texture2D(uTex,uv-ca).b);
        if(uSpeed>.02){ vec3 s=vec3(0.); float jt=h3(gl_FragCoord.xy+fract(uTime)*37.).y; for(int i=0;i<7;i++) s+=texture2D(uTex,uv-c*(float(i)+jt)*.0055*uSpeed*smoothstep(.05,.5,r2)).rgb; col=mix(col,s/7.,.8*smoothstep(.05,.3,r2)); }
        col+=texture2D(uBloom,uv).rgb*.16; col*=1.+b.z*.12;
        col*=1.62; col*=1.-.42*smoothstep(.12,1.15,r2);
        col=aces(col); float l=dot(col,vec3(.2126,.7152,.0722));
        col=mix(vec3(l),col,1.06); col=mix(col,col*vec3(.94,1.0,1.06),1.-smoothstep(0.,.5,l));
        col=pow(col,vec3(1./2.2)); col+=(h3(gl_FragCoord.xy+fract(uTime)*91.).x-.5)*.022;
        gl_FragColor=vec4(col*uFade,1.);
      }`);
    this.prevVP = new THREE.Matrix4();
  }

  setSize(w, h) {
    this.w = w; this.h = h;
    this.world.setSize(w, h); this.hdr.setSize(w, h);
    const lw = Math.max(8, Math.round(w * this.quality.volScale)), lh = Math.max(8, Math.round(h * this.quality.volScale));
    this.vol.setSize(lw, lh); this.hist.forEach((t) => t.setSize(lw, lh));
    this.cam.uRes.value.set(w, h); this.cam.uLow.value.set(lw, lh);
    this.mirror.setSize(Math.max(8, w >> 2), Math.max(8, h >> 2));
    this.bloom.forEach((t, i) => t.setSize(Math.max(4, w >> (i + 1)), Math.max(4, h >> (i + 1))));
    this.up.forEach((t, i) => t.setSize(Math.max(4, w >> (i + 1)), Math.max(4, h >> (i + 1))));
    this.mFinal.uniforms.uAspect.value = w / h;
    this.frame = 0;
  }
  blit(mat, target) { quad.material = mat; this.renderer.setRenderTarget(target); this.renderer.render(qScene, qCam); }

  render(world, front, camera) {
    const r = this.renderer, c = this.cam;
    c.uInvProj.value.copy(camera.projectionMatrixInverse);
    c.uCamRot.value.extractRotation(camera.matrixWorld);
    c.uFrame.value = this.frame % 64;
    r.autoClear = false;
    r.setRenderTarget(this.world); r.setClearColor(0x000000, 1); r.clear();
    // Sky distance lives in alpha, beyond what a clear colour can hold.
    this.mSky ??= pass({}, 'void main(){ gl_FragColor=vec4(0.,0.,0.,60000.); }');
    this.blit(this.mSky, this.world);
    r.render(world, camera);

    this.blit(this.mVol, this.vol);
    const now = this.hist[this.frame & 1], old = this.hist[(this.frame + 1) & 1];
    this.mResolve.uniforms.uHist.value = old.texture; this.mResolve.uniforms.uKeep.value = this.frame ? 0.88 : 0;
    this.blit(this.mResolve, now);

    r.setRenderTarget(this.hdr); r.clear();
    this.mComp.uniforms.uVol.value = now.texture;
    this.blit(this.mComp, this.hdr);
    this.mCopy.uniforms.uTex.value = this.hdr.texture;
    this.blit(this.mCopy, this.mirror);
    r.setRenderTarget(this.hdr);
    r.render(front, camera);

    let src = this.hdr; const D = this.mDown.uniforms;
    this.bloom.forEach((t, i) => { D.uTex.value = src.texture; D.uPx.value.set(1 / src.width, 1 / src.height); D.uFirst.value = i ? 0 : 1; this.blit(this.mDown, t); src = t; });
    for (let i = 2; i >= 0; i--) { const U = this.mUp.uniforms, s = i === 2 ? this.bloom[3] : this.up[i + 1]; U.uTex.value = s.texture; U.uAdd.value = this.bloom[i].texture; U.uPx.value.set(1 / s.width, 1 / s.height); this.blit(this.mUp, this.up[i]); }
    this.blit(this.mFinal, null);
    this.shared.uPrevVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frame++;
  }
}
