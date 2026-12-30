import * as THREE from 'three';
import { ENV } from './env.js';
// Every real street: wet asphalt, lane paint, pavements, and traffic drawn as moving lights in the shader.
const TILE = 900;
export function buildRoads(R, env, quality) {
  const group = new THREE.Group(), tiles = new Map(), list = [];
  for (let i = 0; i < R.length; i += 8) { const k = Math.floor(R[i] / 4 / TILE) + ',' + Math.floor(R[i + 1] / 4 / TILE); let t = tiles.get(k); if (!t) tiles.set(k, t = []); for (let j = 0; j < 8; j++) t.push(R[i + j]); }
  const mat = new THREE.ShaderMaterial({
    uniforms: env, side: THREE.DoubleSide,
    vertexShader: /* glsl */`attribute vec4 aSeg,aInf; varying vec3 vP; varying vec2 vR; varying vec4 vI; varying vec2 vDir;
      void main(){ vec2 a=aSeg.xy*.25,b=aSeg.zw*.25,e=b-a; float L=max(length(e),.1), cls=floor(aInf.w/256.), hw=(aInf.w-cls*256.)*.25+3.; vec2 d=e/L, n=vec2(-d.y,d.x);
        float u=position.y*2.-1.; vec2 q=mix(a-d*hw*.35,b+d*hw*.35,position.x)+n*u*hw; vP=vec3(q.x,mix(aInf.x,aInf.y,position.x)*.25+.35,q.y); vR=vec2(u*hw,aInf.z+position.x*L); vDir=d; vI=vec4(hw,cls,fract(sin(dot(aSeg.xy,vec2(.013,.071)))*917.3),L);
        // Same place on screen, but a few metres nearer in depth, so terrain never pokes through
        vec4 m=viewMatrix*vec4(vP,1.); m.xyz*=1.-min(9./max(length(m.xyz),1.),.4); gl_Position=projectionMatrix*m; }`,
    fragmentShader: /* glsl */`${ENV} varying vec3 vP; varying vec2 vR; varying vec4 vI; varying vec2 vDir;
      // One lane of cars. x: metres along the lane in the direction of travel. Returns head or tail lamps plus their streak on the wet road.
      float cars(float x,float side,float lane,float dens,float px,float len){
        float L=34., c=floor(x/L), r=hash21(vec2(c,lane*7.+vI.z*3.)); if(r>dens) return 0.; float w=max(.55,px*.8), dx=(fract(x/L)-.3-.4*fract(r*37.))*L, dy=abs(abs(side)-.75);
        float lamp=exp(-dx*dx/(w*w*1.6))*exp(-dy*dy/(w*w)); float streak=exp(-max(dx,0.)/len)*step(0.,dx)*exp(-side*side/(2.2+px*px))*.22; return (lamp*1.6+streak)*min(1.,1.1/(w*w)+.12); }
      void main(){
        if(vP.y<waterLevel(vP.xz)+.5) discard;
        vec3 V=uCam-vP; float d=length(V); V/=d; float px=max(fwidth(vR.x),fwidth(vR.y))+.01, hw=vI.x-3., cls=vI.y, ax=abs(vR.x);
        vec4 n1=texture2D(uNoise2,vP.xz/23.), n2=texture2D(uNoise2,vP.xz/140.); float walk=smoothstep(hw-.15-px,hw+.15+px,ax), pw=powerAt(vP.xz), dm=dmgAt(vP.xz), sc=scarAt(vP.xz);
        vec3 alb=mix(vec3(.026,.027,.029)*(.6+.8*n1.a),vec3(.085,.083,.078)*(.7+.6*n1.b),walk);
        // paint: centre line on small streets, dashed lanes on avenues
        float fade=1.-smoothstep(.35,1.6,px); if(fade>0.){ float lw=cls>1.5?3.4:20., la=abs(fract(ax/lw+.5)-.5)*lw, dash=step(.62,fract(vR.y/12.)); float line=(1.-smoothstep(.07,.13+px,cls>1.5?la:ax))*(cls>1.5?dash*step(1.,ax):1.)*step(ax,hw-1.2); alb=mix(alb,cls>1.5?vec3(.42):vec3(.40,.30,.06),line*.65*fade*(.5+.5*n1.b)); }
        float snow=uSnow*mix(.38+.5*smoothstep(.25,.6,abs(fract(ax/3.4)-.5)*2.*n1.a+.2),1.,walk); alb=mix(alb,vec3(.6,.64,.68),snow);
        alb=mix(alb,vec3(.10,.082,.062)*(.35+1.3*n1.a),sc);
        float wet=uSnow>.5?.25:smoothstep(.25,.65,n2.a*.6+n1.b*.4)*(1.-uClear*.8);
        vec3 col=alb*(uCloudLight*2.1+uHazeWarm*.35+uSunCol*uClear*.35+flashOn(vP,vec3(0.,1.,0.))*2.4);
        // puddled lamplight, cut into pools between the lamps
        float lamp=.45+.55*cos(vR.y/38.*6.2832); col+=vec3(1.,.57,.26)*(.035+.05*step(1.5,cls))*(lamp*lamp+.25)*pw*(1.+wet)*(alb.r*7.+.5);
        vec3 R=reflect(-V,normalize(vec3((n1.a-.5)*.10,1.,(n1.b-.5)*.10))); float fr=(.03+.75*pow(1.-max(V.y,0.),5.))*(.35+wet); col+=(skyFar(vec3(R.x,abs(R.y),R.z))+flashOn(vP,R)*.5)*fr;
        // traffic thins out as the storm gets worse; stalled cars keep their lights on
        float dens=(cls>2.5?.55:cls>1.5?.42:cls>.5?.22:.09)*(1.-.75*dm)*(1.-sc), go=(1.-smoothstep(.25,.6,dm));
        if(d<5200.&&dens>.01){ float tw=dot(vDir,V.xz)>0.?1.:-1., sp=(cls>2.5?19.:cls>1.5?9.:6.)*go*uTime; vec3 t=vec3(0.); float far=1.-smoothstep(3600.,5200.,d), len=5.+d*.004;
          for(int i=0;i<2;i++){ if(cls<1.5&&i>0) break; float o=cls>1.5?1.9+3.4*float(i):1.9, y=ax-o, s=sign(vR.x), x=vR.y*s-sp*(1.+.15*float(i))+vI.z*900.; float k=cars(x,y,float(i)+s*3.,dens,px,len); t+=(s*tw>0.?vec3(1.,.95,.82)*2.6:vec3(1.,.07,.03)*1.5)*k; }
          col+=t*far*(.6+.7*wet); }
        gl_FragColor=safe(col,d); }`,
  });
  const corner = new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3);
  for (const [k, a] of tiles) {
    const g = new THREE.InstancedBufferGeometry(), ib = new THREE.InstancedInterleavedBuffer(new Int16Array(a), 8), [i, j] = k.split(',').map(Number), x = (i + .5) * TILE, z = (j + .5) * TILE;
    g.setAttribute('position', corner); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aSeg', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('aInf', new THREE.InterleavedBufferAttribute(ib, 4, 4)); g.instanceCount = a.length / 8; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x, 40, z), TILE * .95);
    const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.renderOrder = 1; group.add(m); list.push({ x, z, m });
  }
  return { group, update(cam) { const far = (Math.min(quality.cityFar, 6500) * (quality.farK ?? 1)) ** 2; for (const t of list) t.m.visible = (t.x - cam.x) ** 2 + (t.z - cam.z) ** 2 < far; } };
}
