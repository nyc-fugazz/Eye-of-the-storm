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

    this.RAY = RAY; this.setStorm(storm);

    this.mResolve = pass({ ...cam, uCam: env.uCam, uNow: { value: this.vol.texture }, uHist: { value: null }, uWorld: { value: this.world.texture }, uKeep: { value: 0 } }, /* glsl */`
      ${RAY} varying vec2 vUv; uniform sampler2D uNow,uHist,uWorld; uniform mat4 uPrevVP; uniform vec3 uCam; uniform vec2 uLow; uniform float uKeep;
      void main(){
        vec4 c=texture2D(uNow,vUv), m=vec4(0.), s=vec4(0.);
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 q=texture2D(uNow,vUv+vec2(x,y)/uLow); m+=q; s+=q*q; }
        m/=9.; s=sqrt(max(s/9.-m*m,0.));
        float D=texture2D(uWorld,vUv).a; D=D<4500.?D:4500.; vec4 q=uPrevVP*vec4(uCam+rayDir(vUv)*D,1.); vec2 uv=q.xy/q.w*.5+.5;
        float ok=uKeep*step(0.,q.w)*step(abs(uv.x-.5),.5)*step(abs(uv.y-.5),.5);
        vec4 h=clamp(texture2D(uHist,uv),m-s*1.4-.002,m+s*1.4+.002);
        vec4 o=mix(mix(c,m,.6),h,ok); if(!(o.r+o.g+o.b+o.a<1e4)) o=c.r+c.g+c.b+c.a<1e4?c:vec4(0.,0.,0.,1.); gl_FragColor=o;
      }`);

    this.mComp = pass({ ...env, ...cam, uWorld: { value: this.world.texture }, uVol: { value: null } }, /* glsl */`
      ${ENV} ${RAY} varying vec2 vUv; uniform sampler2D uWorld,uVol; uniform vec2 uLow;
      void main(){
        vec4 w=texture2D(uWorld,vUv); vec3 rd=rayDir(vUv);
        vec3 bg=w.a>50000.?skyFar(rd):w.rgb; if(uClear>.01&&w.a<50000.) bg=mix(bg,skyFar(normalize(vec3(rd.x,.012,rd.z))),smoothstep(6500.,15500.,w.a)*smoothstep(0.,.3,uClear)); // clear air still swallows the far edge of the map
        // depth-aware upscale so haze does not bleed around towers
        vec2 g=vUv*uLow-.5, i=floor(g), f=g-i; vec4 s=vec4(0.); float k=0.;
        for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 o=vec2(x,y), uv=(i+o+.5)/uLow; float d=texture2D(uWorld,uv).a;
          float b=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)+.002, r=b/(.03+abs(d-w.a)/max(w.a,1.)); s+=texture2D(uVol,uv)*r; k+=r; }
        s/=k; vec3 o=bg*s.a+s.rgb; if(!(o.r+o.g+o.b<1e4)) o=haze(rd); gl_FragColor=vec4(max(o,0.),1.);
      }`);

    this.mDown = pass({ uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 t(vec2 o){ vec3 c=min(texture2D(uTex,vUv+o*uPx).rgb,vec3(30.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(l-.62,0.)/max(l,1e-4); c/=1.+l*.12; } return c; }
      void main(){ gl_FragColor=vec4(t(vec2(0.))*.25+(t(vec2(-1.5,-1.5))+t(vec2(1.5,-1.5))+t(vec2(-1.5,1.5))+t(vec2(1.5,1.5)))*.1875,1.); }`);
    this.mUp = pass({ uTex: { value: null }, uAdd: { value: null }, uPx: { value: new THREE.Vector2() } }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex,uAdd; uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=texture2D(uTex,vUv+vec2(x,y)*uPx).rgb*(2.-abs(float(x)))*(2.-abs(float(y)))/16.; gl_FragColor=vec4(s*1.15+texture2D(uAdd,vUv).rgb,1.); }`);
    this.mCopy = pass({ uTex: { value: null } }, 'varying vec2 vUv; uniform sampler2D uTex; void main(){ gl_FragColor=min(texture2D(uTex,vUv),vec4(20.)); }');

    this.mFinal = pass({ uTex: { value: this.hdr.texture }, uBloom: { value: this.up[0].texture }, uTime: env.uTime, uAspect: { value: 2 }, uWet: { value: 1 }, uSpeed: { value: 0 }, uFade: { value: 0 }, uExpo: { value: 1 }, uCrack: { value: 0 }, uHurt: { value: 0 }, uStatic: { value: 0 }, uKind: { value: 0 }, uFrost: { value: 0 }, uNoise2: env.uNoise2 }, /* glsl */`
      varying vec2 vUv; uniform sampler2D uTex,uBloom,uNoise2; uniform float uFrost; uniform float uTime,uAspect,uWet,uSpeed,uFade,uExpo,uCrack,uHurt,uStatic,uKind;
      vec3 h3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
      float R0(int i){ return .36; }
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
        // camera glass cracks once the airframe is badly hurt
        float ck=0.; if(uCrack>.01){ for(int i=0;i<3;i++){ vec2 o=vec2(i==0?.62:i==1?-.7:.15,i==0?.3:i==1?-.25:.46), q=p-o; float r=length(q), a=atan(q.y,q.x), n=7.+float(i)*2.; float w=abs(fract(a/6.2832*n+.045*abs(fract(r*4.7+float(i)*.37)-.5)*4.+.02*abs(fract(r*17.)-.5)*4.)-.5)*r; w*=1.+4.*step(.62,fract(floor(a/6.2832*n)*.618+float(i)*.3))*step(R0(i)*.4,r); float R=clamp(uCrack*3.-float(i),0.,1.)*.36; ck+=smoothstep(.0024,.0004,w)*.8*smoothstep(R,R*.4,r)*smoothstep(0.,.02,r); ck+=smoothstep(.0022,.0,abs(r-R*(.2+.12*fract(floor(a/6.2832*n)*.37))))*step(.01,R)*.5; } off+=vec2(.006)*ck; }
        if(uStatic>.0){ off.x+=(h3(vec2(floor(vUv.y*90.),floor(uTime*24.))).x-.5)*.09*uStatic*uStatic; }
        float fz=0.; if(uFrost>.01){ float n1=texture2D(uNoise2,p*.9).a, n2=texture2D(uNoise2,p*3.7+.3).a, n3=texture2D(uNoise2,mat2(.6,.8,-.8,.6)*p*11.).b; float e=max(abs(c.x)*1.9,abs(c.y)*1.75)+(n1-.5)*.42+(n2-.5)*.22; fz=smoothstep(1.24-uFrost*.62,1.36-uFrost*.42,e)*(.45+.75*n3); off+=(vec2(n2,n3)-.5)*.03*fz; }
        vec2 uv=clamp(vUv+off,.001,.999); vec2 ca=c*r2*(.0014+.002*uSpeed);
        vec3 col=vec3(texture2D(uTex,uv+ca).r,texture2D(uTex,uv).g,texture2D(uTex,uv-ca).b);
        if(uSpeed>.02){ vec3 s=vec3(0.); float jt=h3(gl_FragCoord.xy+fract(uTime)*37.).y; for(int i=0;i<7;i++) s+=texture2D(uTex,uv-c*(float(i)+jt)*.0055*uSpeed*smoothstep(.05,.5,r2)).rgb; col=mix(col,s/7.,.8*smoothstep(.05,.3,r2)); }
        col+=texture2D(uBloom,uv).rgb*.16; col*=1.+b.z*.12;
        col+=ck*vec3(.16,.18,.2); col=mix(col,col*.55+vec3(.17,.2,.245)*(.5+dot(texture2D(uBloom,uv).rgb,vec3(.5))),min(fz,.85)); col*=1.62*uExpo; col*=1.-.42*smoothstep(.12,1.15,r2);
        col=aces(col); float l=dot(col,vec3(.2126,.7152,.0722));
        col=mix(vec3(l),col,1.06); col=mix(col,col*vec3(.94,1.0,1.06),1.-smoothstep(0.,.5,l));
        col=mix(col,vec3(l*.55+.02,l*.2,l*.16),uHurt*smoothstep(.08,.6,r2)); col=pow(col,vec3(1./2.2)); if(uStatic>0.) col=mix(col,vec3(h3(floor(gl_FragCoord.xy/2.)+fract(uTime)*71.).x*.5),uStatic*.8); col+=(h3(gl_FragCoord.xy+fract(uTime)*91.).x-.5)*.022;
        gl_FragColor=vec4(col*uFade,1.);
      }`);
    this.prevVP = new THREE.Matrix4();
  }

  /** Compiles the cloud march for one storm. Each storm module supplies its own shape functions. */
  setStorm(storm) {
    const { env, cam, quality, RAY } = this, f = (v) => v.toFixed(4);
    this.mVol?.dispose();
    this.mVol = pass({ ...env, ...cam, uWorld: { value: this.world.texture } }, /* glsl */`
      ${ENV} ${RAY}
      varying vec2 vUv; uniform sampler2D uWorld; uniform float uFrame;
      const float CB=${f(storm.cloudBase)}, CT=${f(storm.cloudTop)}, DEN=${f(storm.cloudDensity)}, LO=${f(storm.cloudFloor ?? storm.cloudBase - 280)};
      uniform sampler3D uNoise3;
      ${storm.glsl}
      vec2 spin(vec2 p){ p-=uCore.xy; float c=cos(uCore.z), s=sin(uCore.z); return mat2(c,-s,s,c)*p; }
      float cloud(vec3 p, vec3 sc, bool fine){
        vec3 q=vec3(spin(p.xz),p.y).xzy; q.xz-=uScroll*.6;
        float wb=texture2D(uNoise2,q.xz/6900.).b, wa=texture2D(uNoise2,q.xz/11000.).a;
        float base=sc.z+(wb-.5)*330., h=(p.y-base)/(CT-base);
        if(h<=0.||h>=1.||sc.x<=.01) return 0.;
        float n=texture(uNoise3,q/vec3(2700.,2100.,2700.)).r;
        float cov=sc.y*mix(1.35,.4,wa)*mix(.75,1.4,smoothstep(.35,1.,h));
        float d=smoothstep(0.,.035,h)*(1.-smoothstep(.82,1.,h))*clamp((n-cov)/(1.-cov),0.,1.);
        if(fine&&d>0.){ vec2 e=texture(uNoise3,q/vec3(520.,430.,520.)+vec3(0.,-uTime*.006,0.)).rg; float er=((1.-e.g)*.42+(1.-e.r)*.2)*(1.-clamp(-sc.y*1.6,0.,1.)); /* solid masses are never eaten through */ d=clamp((d-er*(1.-d)*.75)/(1.-er*.6),0.,1.); }
        return d*sc.x;
      }
      vec3 flashIn(vec3 p){ vec3 s=vec3(0.); for(int i=0;i<3;i++){ if(uFlash[i].w<=.002) continue; float r=distance(p,uFlash[i].xyz)/uFlashReach[i]; s+=uFlashCol[i]*uFlash[i].w*(5.*exp(-r/420.)+1.1*exp(-r/1700.)); } return s; }
      vec2 cyl(vec3 ro,vec3 rd,vec2 c,float R){ vec2 o=ro.xz-c; float a=dot(rd.xz,rd.xz)+1e-7,b=dot(o,rd.xz),q=b*b-a*(dot(o,o)-R*R); if(q<0.) return vec2(1e9,-1e9); q=sqrt(q); return vec2(-b-q,-b+q)/a; }
      #ifdef FUNNEL
      // The funnel is marched once, at the moment the ray passes it, whether that happens in clear air or in cloud.
      void march(vec3 ro,vec3 rd,float j,inout vec2 fu,inout vec3 S,inout float T){
        if(fu.y<=fu.x) return; float fs=(fu.y-fu.x)/float(FUNNEL_STEPS), FT=1.; vec3 FS=vec3(0.); vec3 hz=haze(rd)*.85; float air=exp(-fu.x*uSigma*1.15);
        for(int k=0;k<FUNNEL_STEPS;k++){ vec3 fp=ro+rd*(fu.x+fs*(float(k)+j)); vec4 fd=stormFunnel(fp); if(fd.a>.0002){ float fa=1.-exp(-fd.a*fs); FS+=FT*fa*(mix(hz,fd.rgb,air)+flashIn(fp)*.35); FT*=1.-fa; if(FT<.02) break; } }
        S+=T*FS; T*=FT; fu=vec2(1e9,-1e9); }
      #endif
      void main(){
        vec3 rd=rayDir(vUv), ro=uCam; float D=texture2D(uWorld,vUv).a;
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uFrame*.61803399);
        float T=1.; vec3 S=vec3(0.); float maxD=min(D,16000.);
        float c0=0.,c1=0.;
        if(abs(rd.y)>1e-4){ float ta=(LO-ro.y)/rd.y, tb=(CT-ro.y)/rd.y; c0=max(min(ta,tb),0.); c1=max(ta,tb); } else if(ro.y>LO){ c1=maxD; }
        c1=min(c1,maxD); float exit=c1, entry=c0; bool above=ro.y>LO;
        c0=max(c0,stormSkip(ro,rd)); c1=min(c1,c0+RANGE); bool hasC=c1>c0;
        float f0=above?(rd.y<0.?max(exit,0.):0.):0., f1=above?(rd.y<0.?maxD:0.):min(exit>entry?entry:maxD,maxD);
        float murk=clamp(stormHaze(ro)-.8,0.,3.); vec3 hz=haze(rd), air=hz*mix(.8,.95,min(murk,1.))+flashIn(ro)*.4*min(murk,1.); float sunA=max(dot(rd,normalize(uSun)),0.);
        vec2 fu=vec2(1e9,-1e9);
        #ifdef FUNNEL
        fu=cyl(ro,rd,uCore.xy,FUNNEL); fu.x=max(fu.x,0.); fu.y=min(fu.y,maxD); if(rd.y>0.) fu.y=min(fu.y,(CB+260.-ro.y)/rd.y); if(rd.y<0.&&ro.y>CB+260.) fu.x=max(fu.x,(CB+260.-ro.y)/rd.y);
        #endif
        #ifdef WALL
        f0=0.; f1=min(c0,maxD); above=false; // a wall that stands on the ground: clear air first, then the wall
        #endif
        for(int seg=0;seg<2;seg++){
          bool doCloud=(seg==0)==above;
          if(doCloud){
            if(!hasC||T<.02) continue;
            float len=c1-c0, pt=0.;
            for(int i=0;i<CLOUD_STEPS;i++){
              float u=(float(i)+j)/float(CLOUD_STEPS); float t=len*mix(u,u*u,.65), dt=max(t-pt,1.); pt=t; t+=c0;
              vec3 p=ro+rd*t; float h=clamp((p.y-CB)/(CT-CB),0.,1.); vec3 sc=stormCloud(p,h); float d=cloud(p,sc,true);
              #ifdef FUNNEL
              if(t>fu.x) march(ro,rd,j,fu,S,T);
              #endif
              if(d>.004){
                float up=cloud(p+vec3(0.,130.,0.),sc,false)+cloud(p+vec3(0.,330.,0.),sc,false)*1.4;
                vec3 q1=p+normalize(uSun)*vec3(1.,.6,1.)*300.; float side=cloud(q1,stormCloud(q1,h),false)*2.;
                #if CLOUD_STEPS>30
                vec3 q2=p+normalize(uSun)*vec3(1.,.6,1.)*900.; side+=cloud(q2,stormCloud(q2,h),false)*1.6;
                #endif
                vec3 L=uCloudLight*(.16+1.25*exp(-up*2.6)*(.35+h))+haze(vec3(rd.x,.05,rd.z))*.42*exp(-h*14.)*(1.-.45*min(d,1.));
                L+=uHazeWarm*exp(-side*2.1)*(.22+1.1*pow(sunA,5.))*exp(-h*6.);
                L+=uSunCol*uClear*exp(-side*1.5)*(.16+.9*smoothstep(.06,.42,h))*(.75+1.2*pow(sunA,6.))*(1.-.35*exp(-d*5.));
                L+=uClear*vec3(.10,.15,.22)*exp(-up*1.4)*(.25+.75*smoothstep(.0,.5,h));
                L+=vec3(1.,.55,.27)*cityGlow(p.xz)*.055*exp(-h*18.)*(1.-uDark*.9);
                L+=flashIn(p)*(.45+.55*exp(-d*2.));
                #ifdef DUST
                L=(max(L+uSunCol*uClear*exp(-side*1.1-up*.35)*.42,uHazeWarm*(.26+.5*uClear)))*DUST*(.55+.45*exp(-up*.5));
                vec3 bp=p-vec3(uFront.x,0.,uFront.y)*uTime*9.; L*=mix(.55,1.3,texture(uNoise3,bp/vec3(1100.,820.,1100.)).g); L*=mix(1.,.5+texture(uNoise3,bp/vec3(310.,190.,310.)).g,smoothstep(1400.,300.,t)); L=mix(L,hz,1.-exp(-t*uSigma*.8));
                #else
                #ifdef SHADE
                stormShade(p,d,L);
                #endif
                L=mix(air,L,exp(-(t-c0)*uSigma*AIR*(.55-.4*uClear)*(1.+murk)));
                #endif
                float a=1.-exp(-d*DEN*dt); S+=T*a*L; T*=1.-a; if(T<.015) break;
              }
            }
            // whatever shows between the clouds still sits behind the same air
            if(rd.y>0.){ float k=exp(-min(len,7000.)*uSigma*AIR*(.55-.4*uClear)*murk); S+=T*(1.-k)*air; T*=k; }
          } else {
            float len=f1-f0; if(len<=0.) continue; float pt=0.;
            for(int i=0;i<HAZE_STEPS;i++){
              float u=(float(i)+j)/float(HAZE_STEPS); float t=len*u*u, nt=len*pow((float(i)+1.)/float(HAZE_STEPS),2.), dt=nt-pt; pt=nt; t+=f0;
              vec3 p=ro+rd*t; vec2 sp=p.xz-uScroll*1.4+uWind*p.y*.055;
              float sh=smoothstep(.5,.83,texture2D(uNoise2,sp/7300.).a), wisp=texture2D(uNoise2,vec2(dot(sp,vec2(.7,.7))/700.,p.y/1900.+uTime*.03)).a, sheet=stormHaze(p);
              float sg=uSigma*((.42+1.6*sh*(.55+.9*wisp))*mix(1.,sheet*(.6+.8*wisp),.85)+.75*exp(-max(p.y,0.)/45.)*(1.-.7*uClear));
              vec3 L=hz*(1.-.3*sh)*(1.-.12*min(sheet,4.))+vec3(1.,.56,.27)*cityGlow(p.xz)*.17*exp(-max(p.y,0.)/170.)*powerAt(p.xz)+flashIn(p)*.42;
              #ifdef TINT
              L=mix(L,TINT,clamp(sheet*.16,0.,.9));
              #endif
              #ifdef FUNNEL
              if(t>fu.x) march(ro,rd,j,fu,S,T);
              #endif
              float a=1.-exp(-sg*dt); S+=T*a*L; T*=1.-a;
            }
          }
        }
        #ifdef WALL
        { float k=exp(-max(maxD-(hasC?c1:f1),0.)*uSigma*.2); S+=T*(1.-k)*hz; T*=k; } // clear air beyond the wall
        #endif
        #ifdef FUNNEL
        if(T>.02) march(ro,rd,j,fu,S,T);
        #endif
        if(!(S.r+S.g+S.b+T<1e4)) { S=vec3(0.); T=1.; } gl_FragColor=vec4(S,T);
      }`, { defines: { CLOUD_STEPS: quality.cloudSteps, HAZE_STEPS: quality.hazeSteps, RANGE: f(storm.cloudRange ?? 6500), ...(storm.funnel ? { FUNNEL: f(storm.funnel), FUNNEL_STEPS: quality.funnelSteps } : {}), AIR: f(storm.cloudAir ?? 1), ...(storm.shade ? { SHADE: 1 } : {}), ...(storm.wallMode ? { WALL: 1 } : {}), ...(storm.dustTint ? { DUST: `vec3(${storm.dustTint.map(f)})` } : {}), ...(storm.tint ? { TINT: `vec3(${storm.tint.map(f)})` } : {}) } });
    this.frame = 0;
  }

  setSize(w, h) {
    this.w = w; this.h = h;
    this.world.setSize(w, h); this.hdr.setSize(w, h);
    const lw = Math.max(8, Math.round(w * this.quality.volScale * (this.quality.volK ?? 1))), lh = Math.max(8, Math.round(h * this.quality.volScale * (this.quality.volK ?? 1)));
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
