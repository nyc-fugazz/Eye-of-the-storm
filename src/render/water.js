import * as THREE from 'three';
import { ENV } from './env.js';

// The Hudson in a squall: layered wind chop, whitecaps, rain-roughened, mirroring sky and city lights.
export function buildWater(env, shared) {
  const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...env, uMirror: shared.uMirror, uMirrorVP: shared.uPrevVP },
    vertexShader: 'varying vec3 vP; uniform vec3 uCam; void main(){ vP=vec3(position.x*60000.+uCam.x,0.,position.z*60000.+uCam.z); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
    fragmentShader: /* glsl */`${ENV}
      varying vec3 vP; uniform sampler2D uMirror; uniform mat4 uMirrorVP;
      void main(){
        vec3 V=uCam-vP; float d=length(V); V/=d; vec2 p=vP.xz, w=uWind*.12*uTime;
        vec4 a=texture2D(uNoise2,p/610.+w/610.*2.2), b=texture2D(uNoise2,mat2(.83,.55,-.55,.83)*p/171.+w/171.*1.5), c=texture2D(uNoise2,mat2(.6,-.8,.8,.6)*p/43.+w/43.);
        float fb=1./(1.+d/2600.), fc=1./(1.+d/520.);
        vec2 s=(a.xy-.5)*.55+(b.xy-.5)*.62*fb+(c.xy-.5)*.42*fc;
        vec3 N=normalize(vec3(-s.x,1.,-s.y));
        // waves facing away are hidden at grazing angles, so lean normals toward the eye
        float nv=dot(N,V); if(nv<.02) N=normalize(N+V*(.02-nv)*1.4); nv=max(dot(N,V),.02);
        float rough=mix(.12,.34,1.-fb);
        float fr=.02+.98*pow(1.-nv,5.)/(1.+rough*7.);
        vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; R=normalize(R);
        vec3 refl=skyFar(R);
        // city lights: look up where the mirrored ray lands in the last frame
        vec4 q=uMirrorVP*vec4(vP+R*1500.,1.); vec2 uv=q.xy/q.w*.5+.5;
        if(q.w>0.){ vec2 e=smoothstep(vec2(0.),vec2(.08),uv)*(1.-smoothstep(vec2(.92),vec2(1.),uv)); refl=mix(refl,texture2D(uMirror,uv).rgb,e.x*e.y*step(.0,R.y)); }
        vec3 deep=vec3(.0065,.0125,.0135)*(1.+uCloudLight*5.);
        deep+=vec3(.012,.021,.019)*smoothstep(.45,.9,b.b)*.6;
        vec3 col=deep*(1.-fr)+refl*fr;
        // whitecaps torn into streaks by the wind
        vec2 wd=normalize(uWind); vec2 sp=vec2(dot(p,wd)/210.,dot(p,vec2(-wd.y,wd.x))/34.);
        float streak=texture2D(uNoise2,sp+w/300.).a;
        float cap=smoothstep(.66,.86,b.b*.55+c.b*.33*fc+a.b*.22+(streak-.5)*.28)*mix(.75,.4,1.-fb);
        float foamTex=.45+.9*texture2D(uNoise2,p/9.).a;
        vec3 foam=vec3(.75,.8,.82)*(uCloudLight*1.5+flashOn(vP,vec3(0.,1.,0.)));
        col=mix(col,foam*foamTex,cap*.8);
        col+=flashOn(vP,N)*(vec3(.02,.03,.03)+fr*.12);
        for(int i=0;i<2;i++){ vec3 L=normalize(uFlash[i].xyz-vP), H=normalize(L+V); col+=uFlashCol*uFlash[i].w*pow(max(dot(N,H),0.),140.)*.22; }
        gl_FragColor=vec4(col,d);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 2;
  return m;
}
