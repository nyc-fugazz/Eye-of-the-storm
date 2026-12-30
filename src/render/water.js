import * as THREE from 'three';
import { ENV, WAVES } from './env.js';

// A fan of vertices ahead of the camera, fine up close and coarse far off, displaced by real swell.
export function buildWater(env, shared, quality) {
  const [NA, NR] = quality.water, pos = new Float32Array((NA + 1) * (NR + 1) * 3), idx = new Uint32Array(NA * NR * 6);
  let o = 0;
  for (let j = 0; j <= NR; j++) { const r = 1.5 * Math.pow(32000, j / NR), cell = r * Math.max(Math.pow(32000, 1 / NR) - 1, 3.5 / NA); for (let i = 0; i <= NA; i++) { pos[o++] = (i / NA - .5) * 3.5; pos[o++] = r; pos[o++] = cell; } }
  o = 0;
  for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx[o++] = a; idx[o++] = a + 1; idx[o++] = b; idx[o++] = b; idx[o++] = a + 1; idx[o++] = b + 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
  const uYaw = { value: 0 };
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, defines: { CHOP: quality.chop },
    uniforms: { ...env, uMirror: shared.uMirror, uMirrorVP: shared.uPrevVP, uYaw },
    vertexShader: /* glsl */`${ENV}${WAVES} uniform float uYaw; varying vec3 vP; varying vec2 vQ; varying float vAmp;
      void main(){ float a=uYaw+position.x; vec2 p=uCam.xz+vec2(sin(a),-cos(a))*position.y; vQ=p; vAmp=waveScale(p); vec2 s; vec4 w=swell(p,vAmp,position.z,s);
        vP=vec3(p.x+w.x,w.y+waterLevel(p),p.y+w.z); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`${ENV}${WAVES}
      varying vec3 vP; varying vec2 vQ; varying float vAmp; uniform sampler2D uMirror; uniform mat4 uMirrorVP;
      // Wind chop: many small sharp-crested waves, each dragging the next, from house-sized down to a couple of metres.
      // xy slope, z height 0..1, w how much detail was too fine for this pixel (it becomes roughness instead of shimmer).
      vec4 chopSea(vec2 p,float px,vec2 wd){
        float k=.085, w=1., tm=1.5, it=0., sv=0., sw=0., lost=0.; vec2 g=vec2(0.), q=p*k; float f=1.;
        for(int i=0;i<CHOP;i++){ vec2 dir=normalize(vec2(sin(it),cos(it))+wd*.85); float x=dot(dir,q)*f-uTime*tm+it, e=exp(sin(x)-1.), dx=e*cos(x), fade=exp(-pow(f*k*px*1.6,2.));
          q-=dir*dx*w*.34/f*1.6; g+=dir*dx*w*f*k*fade; sv+=e*w*mix(.37,1.,fade); sw+=w; lost+=w*(1.-fade); w*=.80; f*=1.30; tm*=1.14; it+=1232.4; }
        return vec4(g*9./sw,sv/sw,lost/sw); }
      float ridge(vec2 p){ return 1.-abs(2.*texture2D(uNoise2,p).a-1.); }
      void main(){
        vec3 V=uCam-vP; float d=length(V); V/=d; vec2 p=vQ, w=uScroll*.12;
        vec2 sl; vec4 sw=swell(p,vAmp,d*.004,sl); float wild=clamp(vAmp/6.,0.,1.);
        vec4 a=texture2D(uNoise2,p/610.+w/610.*2.2), b=texture2D(uNoise2,mat2(.83,.55,-.55,.83)*p/171.+w/171.*1.5), c=texture2D(uNoise2,mat2(.6,-.8,.8,.6)*p/43.+w/43.);
        vec4 far=textureLod(uNoise2,p/3310.+.31,3.); vec2 wp=p+(textureLod(uNoise2,p/1700.,5.).ab-.5)*150.; b=texture2D(uNoise2,mat2(.83,.55,-.55,.83)*wp/171.+w/171.*1.5); c=mix(c,texture2D(uNoise2,mat2(.28,.96,-.96,.28)*wp/67.+w/67.),.5);
        float fb=1./(1.+d/2600.), fc=1./(1.+d/520.), chop=.8+.7*wild;
        vec2 wd=normalize(uWind+1e-4); float calm=smoothstep(4.,60.,shoreDist(p));
        float gusts=.45+1.1*smoothstep(.3,.7,texture2D(uNoise2,p/1300.+w/700.).a); vec4 ch=chopSea(wp+w*2.,d*.0011/max(abs(V.y),.06),wd); float force=(.35+1.25*wild)*gusts*mix(.35,1.,calm);
        vec2 s=((a.xy-.5)*.3+(b.xy-.5)*.34*fb+(c.xy-.5)*.34*fc)*chop+ch.xy*force*2.1+sl*1.25;
        vec3 N=normalize(vec3(-s.x,1.,-s.y));
        // faces turned away are hidden at grazing angles, so lean normals toward the eye
        float nv=dot(N,V); if(nv<.02) N=normalize(N+V*(.02-nv)*1.4); nv=max(dot(N,V),.02);
        float rough=mix(.10,.34,1.-fb)+ch.w*.12*force, fr=.02+.98*pow(1.-nv,5.)/(1.+rough*7.);
        vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; R=normalize(R);
        vec3 refl=skyFar(R);
        // city lights: look up where the mirrored ray lands in the last frame
        vec4 q=uMirrorVP*vec4(vP+R*1500.,1.); vec2 uv=q.xy/q.w*.5+.5;
        if(q.w>0.){ vec2 e=smoothstep(vec2(0.),vec2(.08),uv)*(1.-smoothstep(vec2(.92),vec2(1.),uv)); refl=mix(refl,texture2D(uMirror,uv).rgb,e.x*e.y); }
        float flood=1.-smoothstep(0.,30.,shoreDist(p));
        vec3 deep=mix(vec3(.0065,.0125,.0135),vec3(.022,.019,.014),flood*.8)*(1.+uCloudLight*5.);
        // light coming through the tops of tall waves
        float lift=smoothstep(.1,.9,sw.y/max(vAmp,.5)+.35); deep+=vec3(.012,.034,.032)*lift*wild*(uCloudLight*6.+uSunCol*uClear*.8)*(.4+pow(max(dot(-V,normalize(uSun)),0.),3.));
        deep+=vec3(.012,.021,.019)*smoothstep(.45,.9,b.b)*.6; deep*=.62+.95*ch.z*mix(.6,1.25,wild); deep+=vec3(.012,.029,.027)*smoothstep(.50,.80,ch.z)*force*(uCloudLight*5.+uSunCol*uClear*.6);
        vec3 col=deep*(1.-fr)+refl*fr;
        // breaking crests, trailing foam lace, and long streaks torn off by the wind
        vec2 wq=vec2(dot(wp,wd),dot(wp,vec2(-wd.y,wd.x))); float f1=smoothstep(620.,140.,d), f2=smoothstep(1500.,350.,d); // small tiles fade out before their repeat can be seen
        float streak=mix(texture2D(uNoise2,wq/vec2(1700.,410.)+w/900.).a,texture2D(uNoise2,wq/vec2(410.,83.)+w/300.).a,.55*f2); float lace=mix(.22+.3*(b.b-.5),texture2D(uNoise2,wp/47.+w/60.).a*texture2D(uNoise2,mat2(.31,.95,-.95,.31)*wp/29.).a,f1);
        float fn=mix(texture2D(uNoise2,wp/731.+w/500.).a,texture2D(uNoise2,wp/173.+w/140.).a,.6*f2)*.6+mix(b.b,texture2D(uNoise2,wp.yx/53.).a,f1)*.4; 
        float cap=smoothstep(.66,.86,b.b*.3+fn*.32+c.b*.3*fc+a.b*.18+(streak-.5)*.34+(far.a-.5)*.42)*mix(.75,.4,1.-fb);
        float brk=smoothstep(.5,.85,sw.w+(fn-.5)*1.5)*smoothstep(.8,3.5,vAmp+uBore.y*.4*exp(-abs(p.y-uBore.x)/300.));
        float wash=smoothstep(.16,.42,lace*(.55+wild)+streak*.18*wild)*wild*.38*smoothstep(.3,.62,far.a+(streak-.5)*.5);
        float near=smoothstep(46.,4.,shoreDist(p))*(1.-flood)*smoothstep(.5,3.,uWave.x)*(.35+.65*b.b);
        // Foam has a structure: bright broken tops, then a net of bubbles stretched downwind that opens up as it ages
        float web=mix(.5,max(ridge(wq/vec2(61.,37.)+b.xy*.12),ridge(mat2(.8,.6,-.6,.8)*wp/23.+c.xy*.1)*.94),f1), net=smoothstep(.74,.97,web), fine=mix(.5,texture2D(uNoise2,wp/9.).a*.6+texture2D(uNoise2,wp.yx/3.7).b*.4,smoothstep(420.,60.,d));
        float crest=smoothstep(.50,.64,ch.z+(fn-.5)*.42+(sw.w-.3)*.12+(gusts-1.)*.05)*smoothstep(.12,.7,wild*gusts); crest*=mix(.8,smoothstep(.30,.56,fine+.30*crest),f1);
        float trail=net*smoothstep(.36,.62,far.a*.45+(streak-.5)*.9+fn*.5)*smoothstep(.15,.7,wild)*.8;
        float solid=max(brk*smoothstep(.30,.62,fine*.8+brk*.42-(1.-web)*.55+ch.z*.35),crest*.95);
        float foamA=clamp(max(solid,trail)+cap*.12+wash*.12+near*.75*mix(.6,smoothstep(.3,.6,fine+.2),f1),0.,1.)*(1.-flood*.75);
        vec3 foam=vec3(.78,.83,.85)*(.62+.75*fine*f1+.3*(1.-f1))*(uCloudLight*1.5+uSunCol*uClear*.35+flashOn(vP,vec3(0.,1.,0.)))*(.35+1.1*texture2D(uNoise2,mat2(.8,.6,-.6,.8)*wp/mix(331.,71.,f2)).a*(.5+mix(.5,texture2D(uNoise2,wp/43.).a,f1)));
        if(uSnow>.01){ // pack ice: plates with dark leads between them, drifting with the wind
          // Two sizes of floe, the small ones packed into the gaps between the big ones, both bent out of regular shape.
          vec2 ip=p+uScroll*.05+(texture2D(uNoise2,p/190.).ab-.5)*34.+(texture2D(uNoise2,p/61.).ab-.5)*11.; float pack=smoothstep(.24,.60,far.a*.75+a.b*.38), ice=0., shade=0.;
          for(int L=0;L<2;L++){ float sz=L==0?17.:58.; vec2 q=ip/sz+float(L)*7.3, g=floor(q), fq=q-g, id=g; float d1=9., d2=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y), h=vec2(hash21(g+o),hash21(g+o+37.)); float v=length(o+h-fq); if(v<d1){ d2=d1; d1=v; id=g+o; } else d2=min(d2,v); }
            float r=hash21(id+5.+float(L)*11.), aa=d/(sz*420.)+.02, k=smoothstep(.04,.06+aa,(d2-d1)-.06-.14*c.b*(L==0?1.:.4)-.25*r*r)*step(L==0?.12:.58,r); k=mix(k,L==0?.62:.3,smoothstep(sz*26.,sz*110.,d)); float rim=1.-.35*smoothstep(.30,.08,d2-d1); shade=mix(shade,(.42+.5*r)*rim,k); ice=max(ice,k); }
          ice*=pack*uSnow; vec3 ic=mix(vec3(.30,.36,.42),vec3(.70,.74,.79),shade)*(.62+.6*b.a*(.5+c.a))*(uCloudLight*1.5+uHazeCold*.6+flashOn(vP,vec3(0.,1.,0.))*1.1)+refl*.05; col=mix(col,ic,ice); foamA*=1.-ice; }
        col=mix(col,foam,foamA);
        col+=flashOn(vP,N)*(vec3(.02,.03,.03)+fr*.12);
        for(int i=0;i<2;i++){ vec3 L=normalize(uFlash[i].xyz-vP), H=normalize(L+V); col+=uFlashCol[i]*uFlash[i].w*pow(max(dot(N,H),0.),90.)*.5; }
        vec3 Hs=normalize(normalize(uSun)+V); col+=uSunCol*uClear*(pow(max(dot(N,Hs),0.),240.)*5.+pow(max(dot(N,Hs),0.),40.)*.35);
        gl_FragColor=safe(col,d);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 2; m.userData.uYaw = uYaw;
  return m;
}
