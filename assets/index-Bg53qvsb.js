(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var To=1e3,ll=1001,ul=1002,gl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,P=33779,te=35840,F=35841,I=35842,ne=35843,L=36196,re=37492,R=37496,ie=37488,ae=37489,z=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,et=36286,tt=2300,nt=2301,rt=2302,it=2303,B=2400,at=2401,ot=2402,st=3200,ct=`srgb`,V=`srgb-linear`,lt=`linear`,H=`srgb`,U=7680,ut=35044,dt=2e3;function ft(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pt={};function mt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ht(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=ht(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=ht(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gt(...e){let t=e.join(` `);t in pt||(pt[t]=!0,W(...e))}var _t={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bt=1234567,xt=Math.PI/180,St=180/Math.PI;function Ct(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+`-`+yt[t&255]+yt[t>>8&255]+`-`+yt[t>>16&15|64]+yt[t>>24&255]+`-`+yt[n&63|128]+yt[n>>8&255]+`-`+yt[n>>16&255]+yt[n>>24&255]+yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n){return(1-n)*e+n*t}function Et(e){return 2**Math.floor(Math.log2(e))}function en(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var rn={DEG2RAD:xt,RAD2DEG:St,generateUUID:Ct,clamp:K,euclideanModulo:wt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tt,damp:function(e,t,n,r){return Tt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(bt=e);let t=bt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*xt},radToDeg:function(e){return e*St},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Et,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nn,denormalize:tn},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new J,sn=new an,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return gt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return gt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new Y,ln=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:t,whitePoint:r,transfer:H,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=ft(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ft(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=Ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new J,xn=class e extends vt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ll,i=ll,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Ct(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x-=Math.floor(e.x);break;case ll:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y-=Math.floor(e.y);break;case ll:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends vt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gl,this.minFilter=gl,this.wrapR=ll,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},En=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gl,this.minFilter=gl,this.wrapR=ll,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=dt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=dt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new J,nr=new er,rr=new J(0,0,0),ir=new J(1,1,1),ar=new J,or=new J,sr=new J,cr=new er,lr=new an,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new J,mr=new an,hr=new er,gr=new J,_r=new J,vr=new J,yr=new an,br=new J(1,0,0),xr=new J(0,1,0),Sr=new J(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=!0,ti=!0,ni=class e extends vt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=Ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new ur,r=new an,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new Y}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=ei,this.matrixWorldAutoUpdate=ti,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ei}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ei=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ti=e}};ni.DEFAULT_UP=new J(0,1,0);var ri=class extends ni{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ii={type:`move`},ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ii)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},si={h:0,s:0,l:0},ci={h:0,s:0,l:0};function li(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ui=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=wt(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=li(i,r,e+1/3),this.g=li(i,r,e),this.b=li(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=ct){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=oi[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return dn.workingToColorSpace(di.copy(this),e),Math.round(K(di.r*255,0,255))*65536+Math.round(K(di.g*255,0,255))*256+Math.round(K(di.b*255,0,255))}getHexString(e=ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=ct){dn.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ci),si.s===0&&(si.h=ci.h),ci.s===0&&(ci.h=si.h);let n=Tt(si.h,ci.h,t),r=Tt(si.s,ci.s,t),i=Tt(si.l,ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new ui;ui.NAMES=oi;var fi=class extends ni{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new J,mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=new J,bi=new J,xi=new J,Si=new J,Ci=new Sn,wi=new Sn,Ti=new Sn,Ei=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pi.subVectors(r,t),mi.subVectors(n,t),hi.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(mi),s=pi.dot(hi),c=mi.dot(mi),l=mi.dot(hi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)!==null&&gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gi.x),s.addScaledVector(a,gi.y),s.addScaledVector(o,gi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ci.setScalar(0),wi.setScalar(0),Ti.setScalar(0),Ci.fromBufferAttribute(e,t),wi.fromBufferAttribute(e,n),Ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ci,i.x),a.addScaledVector(wi,i.y),a.addScaledVector(Ti,i.z),a}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),mi.subVectors(e,t),pi.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),pi.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_i.subVectors(r,n),vi.subVectors(i,n),bi.subVectors(e,n);let s=_i.dot(bi),c=vi.dot(bi);if(s<=0&&c<=0)return t.copy(n);xi.subVectors(e,r);let l=_i.dot(xi),u=vi.dot(xi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_i,a);Si.subVectors(e,i);let f=_i.dot(Si),p=vi.dot(Si);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ea=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(na.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(na.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=na.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,na):na.fromBufferAttribute(r,t),na.applyMatrix4(e.matrixWorld),this.expandByPoint(na);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,na),na.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ua),da.subVectors(this.max,ua),ia.subVectors(e.a,ua),aa.subVectors(e.b,ua),oa.subVectors(e.c,ua),!ha(ma,ia,aa,oa,da)))return!1;sa.subVectors(aa,ia),ca.subVectors(oa,aa),la.subVectors(ia,oa);let t=[0,-sa.z,sa.y,0,-ca.z,ca.y,0,-la.z,la.y,sa.z,0,-sa.x,ca.z,0,-ca.x,la.z,0,-la.x,-sa.y,sa.x,0,-ca.y,ca.x,0,-la.y,la.x,0];return ha(t,ia,aa,oa,da)?(fa.crossVectors(sa,ca),t=[fa.x,fa.y,fa.z],ha(t,ia,aa,oa,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,na).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(na).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ta=[new J,new J,new J,new J,new J,new J,new J,new J],na=new J,ra=new ea,ia=new J,aa=new J,oa=new J,sa=new J,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=[1,0,0,0,1,0,0,0,1];function ha(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pa.fromArray(e,a);let o=i.x*Math.abs(pa.x)+i.y*Math.abs(pa.y)+i.z*Math.abs(pa.z),s=t.dot(pa),c=n.dot(pa),l=r.dot(pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ga=new J,_a=new q,va=0,ya=class extends vt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:va++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ut,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:en(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix4(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyNormalMatrix(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.transformDirection(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.array):Math.round(e*t)}},ba=class extends ya{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xa=class extends ya{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sa=class extends ya{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ca=new ea,wa=new J,Ta=new J,Ea=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ta)),this.expandByPoint(wa.copy(e.center).sub(Ta)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eo=0,to=new er,no=new ni,ro=new J,io=new ea,ao=new ea,oo=new J,so=new J,co=new J,lo=class e extends vt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=Ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xa:ba)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return to.makeRotationFromQuaternion(e),this.applyMatrix4(to),this}rotateX(e){return to.makeRotationX(e),this.applyMatrix4(to),this}rotateY(e){return to.makeRotationY(e),this.applyMatrix4(to),this}rotateZ(e){return to.makeRotationZ(e),this.applyMatrix4(to),this}translate(e,t,n){return to.makeTranslation(e,t,n),this.applyMatrix4(to),this}scale(e,t,n){return to.makeScale(e,t,n),this.applyMatrix4(to),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,io.min),co.addVectors(this.boundingBox.max,io.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(io.min),this.boundingBox.expandByPoint(io.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(io.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(io.min,ao.min),co.addVectors(io.max,ao.max),io.expandByPoint(so),io.expandByPoint(co)):(io.expandByPoint(ao.min),io.expandByPoint(ao.max))}io.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)oo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(oo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)oo.fromBufferAttribute(a,t),o&&(ro.fromBufferAttribute(e,t),oo.add(ro)),r=Math.max(r,n.distanceToSquared(oo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ya(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ya(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oo.fromBufferAttribute(e,t),oo.normalize(),e.setXYZ(t,oo.x,oo.y,oo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ya(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ut,this.updateRanges=[],this.version=0,this.uuid=Ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ct()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var po=new J,mo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:en(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix4(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyNormalMatrix(e),this.setXYZ(t,po.x,po.y,po.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.transformDirection(e),this.setXYZ(t,po.x,po.y,po.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){mt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ya(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.data.array):Math.round(e*t)}},ho=new J,go=new J,_o=new Y,vo=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends vt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=Ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ui(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=U,this.stencilZFail=U,this.stencilZPass=U,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ui().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new J,So=new J,Co=new J,wo=new J,e=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,I=E-P*D,ne=O-N*A,L=k-P*A,re=j-N*M,R=ee-P*M,ie=re*L-R*ne,ae=F*R-I*re,z=ne*I-L*F;if(r){if(ie<0||ae<0||z<0)return null}else if((ie<0||ae<0||z<0)&&(ie>0||ae>0||z>0))return null;let oe=ie+ae+z;if(oe===0)return null;let se=te*(ie*D+ae*A+z*M);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ui(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new er,ts=new e,ns=new Ea,rs=new J,is=new J,as=new J,os=new J,ss=new J,cs=new J,ls=new J,us=new q,ds=new q,fs=new q,ps=new Sn,ms=new Sn,hs=new J,gs=new J,X=class extends ni{constructor(e=new lo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_s(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_s(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_s(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_s(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _s(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new J;Ei.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new q().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new q().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new J().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};Ei.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var vs=class extends xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=gl,l=gl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ys=class extends ya{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new er,xs=new er,Ss=[],Cs=new ea,ws=new er,Ts=new X,Es=new Ea,ec=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ws)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ea),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Cs.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Cs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Es.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bs),xs.multiplyMatrices(n,bs),Ts.matrixWorld=xs,Ts.raycast(e,Ss);for(let e=0,n=Ss.length;e<n;e++){let n=Ss[e];n.instanceId=i,n.object=this,t.push(n)}Ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tc=new Ea,nc=new q(.5,.5),rc=new J,ic=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tc)}intersectsSprite(e){return tc.center.set(0,0,0),tc.radius=.7071067811865476+nc.distanceTo(e.center),tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ac=new er,oc=class e{constructor(){this.coordinateSystem=dt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ic),n[e].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ic),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sc=class extends bo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new ui(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new J,lc=new J,uc=new er,dc=new e,fc=new Ea,pc=new J,mc=new J,hc=class extends ni{constructor(e=new lo,t=new sc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cc.fromBufferAttribute(t,e-1),lc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cc.distanceTo(lc);e.setAttribute(`lineDistance`,new Sa(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),fc.radius+=i,e.ray.intersectsSphere(fc)===!1)return;uc.copy(r).invert(),dc.copy(e.ray).applyMatrix4(uc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gc(this,e,dc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gc(this,e,dc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gc(this,e,dc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gc(this,e,dc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cc.fromBufferAttribute(s,i),lc.fromBufferAttribute(s,a),n.distanceSqToSegment(cc,lc,pc,mc)>r)return;pc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pc);if(!(c<t.near||c>t.far))return{distance:c,point:mc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _c=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new ui(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vc=new er,yc=new e,bc=new Ea,xc=new J,Sc=class extends ni{constructor(e=new lo,t=new _c){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),bc.radius+=i,e.ray.intersectsSphere(bc)===!1)return;vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xc.fromBufferAttribute(l,n),Cc(xc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xc.fromBufferAttribute(l,a),Cc(xc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cc(e,t,n,r,i,a,o){let s=yc.distanceSqToPoint(e);if(s<n){let n=new J;yc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wc=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tc=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ec=class extends xn{constructor(e,t,n=m,r,i,a,o=gl,s=gl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends Ec{constructor(e,t=m,n=301,r,i,a=gl,o=gl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nl=class e extends lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rl=class e extends lo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sa(a,3)),this.setAttribute(`normal`,new Sa(o,3)),this.setAttribute(`uv`,new Sa(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},il=class e extends lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sa(u,3)),this.setAttribute(`normal`,new Sa(d,3)),this.setAttribute(`uv`,new Sa(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class e extends il{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends lo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Sa(i,3)),this.setAttribute(`normal`,new Sa(i.slice(),3)),this.setAttribute(`uv`,new Sa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cl=class extends sl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends cl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var dl=new J,fl=new J,pl=new n,ml=new n,hl=new n,r=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(fl.subVectors(n[0],n[1]).add(n[0]),s=fl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(dl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=dl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),pl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ml.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),hl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(pl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ml.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),hl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(pl.calc(o),ml.calc(o),hl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _l(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function vl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function yl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var bl=class extends sl{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yl(e,n.x,r.x,i.x,a.x),yl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends sl{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yl(e,n.x,r.x,i.x,a.x),yl(e,n.y,r.y,i.y,a.y),yl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends sl{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends sl{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends sl{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(vl(e,n.x,r.x,i.x),vl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends sl{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(vl(e,n.x,r.x,i.x),vl(e,n.y,r.y,i.y),vl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends sl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(_l(a,o.x,s.x,c.x,l.x),_l(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:bl,CubicBezierCurve3:xl,EllipseCurve:cl,LineCurve:Sl,LineCurve3:Cl,QuadraticBezierCurve:wl,QuadraticBezierCurve3:Tl,SplineCurve:El}),tu=class extends sl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new eu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},nu=class extends tu{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sl(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new wl(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bl(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new El([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new cl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ru=class extends nu{constructor(e){super(e),this.uuid=Ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new nu().fromJSON(n))}return this}};function iu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=au(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=au(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(gu(o))}i.sort(fu);for(let e=0;e<i.length;e++)n=pu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return su(a,o,n,s,c,l,0),o}function au(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ed(i/r|0,e[i],e[i+1],a);return a&&xu(a,a.next)&&(td(a),a=a.next),a}function ou(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xu(n,n.next)||bu(n.prev,n,n.next)===0)){if(td(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function su(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=hu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?lu(e,r,i,a):cu(e))t.push(c.i,e.i,l.i),td(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=uu(ou(e),t),su(e,t,n,r,i,a,2)):o===2&&du(e,t,n,r,i,a):su(ou(e),t,n,r,i,a,1);break}}}function cu(e){let t=e.prev,n=e.next;if(bu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&vu(r,o,i,s,a,c,p.x,p.y)&&bu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lu(e,t,n,r){let i=e.prev,a=e.next;if(bu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=hu(f,p,t,n,r),_=hu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&vu(o,l,s,u,c,d,v.x,v.y)&&bu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&vu(o,l,s,u,c,d,y.x,y.y)&&bu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&vu(o,l,s,u,c,d,v.x,v.y)&&bu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&vu(o,l,s,u,c,d,y.x,y.y)&&bu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!xu(r,i)&&Su(r,n,n.next,i)&&Tu(r,i)&&Tu(i,r)&&(t.push(r.i,n.i,i.i),td(n),td(n.next),n=e=i),n=n.next}while(n!==e);return ou(n)}function du(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yu(o,e)){let s=Eu(o,e);o=ou(o,o.next),s=ou(s,s.next),su(o,t,n,r,i,a,0),su(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(xu(e,n))return n;do{if(xu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&_u(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Tu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&mu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Eu(n,e);return ou(r,r.next),ou(n,n.next)}function mu(e,t){return bu(e.prev,e,t.prev)<0&&bu(t.next,e,e.next)<0}function hu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function gu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _u(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function vu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&_u(e,t,n,r,i,a,o,s)}function yu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Su(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Tu(e,t)&&Tu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(bu(e.prev,e,t.prev)||bu(e,t.prev,t))||xu(e,t)&&bu(e.prev,e,e.next)>0&&bu(t.prev,t,t.next)>0)}function bu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xu(e,t){return e.x===t.x&&e.y===t.y}function Su(e,t,n,r){let i=wu(bu(e,t,n)),a=wu(bu(e,t,r)),o=wu(bu(n,r,e)),s=wu(bu(n,r,t));return!!(i!==a&&o!==s||i===0&&Cu(e,n,t)||a===0&&Cu(e,r,t)||o===0&&Cu(n,e,r)||s===0&&Cu(n,t,r))}function Cu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wu(e){return e>0?1:e<0?-1:0}function Tu(e,t){return bu(e.prev,e,e.next)<0?bu(e,t,e.next)>=0&&bu(e,e.prev,t)>=0:bu(e,t,e.prev)<0||bu(e,e.next,t)<0}function Eu(e,t){let n=nd(e.i,e.x,e.y),r=nd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ed(e,t,n,r){let i=nd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function td(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var rd=class{static triangulate(e,t,n=2){return iu(e,t,n)}},id=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ad(e),od(n,e);let a=e.length;t.forEach(ad);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,od(n,t[e]);let o=rd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ad(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function od(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sd=class e extends lo{constructor(e=new ru([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sa(r,3)),this.setAttribute(`uv`,new Sa(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;id.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];id.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||G(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=id.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=id.triangulateShape(e,t)}let te=P.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];L(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];L(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];L(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];L(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function L(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function re(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new eu[i.type]().fromJSON(i)),new e(r,t.options)}},cd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},ld=class e extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ud=class e extends lo{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Sa(a,3)),this.setAttribute(`uv`,new Sa(o,2)),this.setAttribute(`normal`,new Sa(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},dd=class e extends lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fd=class e extends lo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pd=class e extends lo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function md(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gd(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hd(e){let t={};for(let n=0;n<e.length;n++){let r=md(e[n]);for(let e in r)t[e]=r[e]}return t}function gd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _d(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var vd={clone:md,merge:hd},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xd=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=md(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ui().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sd=class extends xd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cd=class extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ui(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ui(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wd=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=st,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Td=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ed(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var tf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},nf=class extends tf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:B,endingEnd:B}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case at:i=e,o=2*t-n;break;case ot:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case at:a=e,s=2*n-t;break;case ot:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},rf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},af=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},of=class extends tf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lf(n,t,g,y,r);i[p]=sf(x,o,_,b,m)}return i}};function sf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var uf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ed(t,this.TimeBufferType),this.values=Ed(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ed(e.times,Array),values:Ed(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ef(e.settings)&&(n.settings={inTangents:Ed(e.settings.inTangents,Array),outTangents:Ed(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tt:t=this.InterpolantFactoryMethodDiscrete;break;case nt:t=this.InterpolantFactoryMethodLinear;break;case rt:t=this.InterpolantFactoryMethodSmooth;break;case it:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tt;case this.InterpolantFactoryMethodLinear:return nt;case this.InterpolantFactoryMethodSmooth:return rt;case this.InterpolantFactoryMethodBezier:return it}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ef(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ef(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ef(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function df(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}uf.prototype.ValueTypeName=``,uf.prototype.TimeBufferType=Float32Array,uf.prototype.ValueBufferType=Float32Array,uf.prototype.DefaultInterpolation=nt;var pf=class extends uf{constructor(e,t,n){super(e,t,n)}};pf.prototype.ValueTypeName=`bool`,pf.prototype.ValueBufferType=Array,pf.prototype.DefaultInterpolation=tt,pf.prototype.InterpolantFactoryMethodLinear=void 0,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`color`;var hf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`number`;var gf=class extends tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},_f=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};_f.prototype.ValueTypeName=`quaternion`,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends uf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`string`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=tt,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends uf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`vector`;var bf=class extends ni{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ui(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xf=class extends bf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ui(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sf=new er,Cf=new J,wf=new J,Tf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ef=new J,ep=new an,tp=new J,np=class extends ni{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=dt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ef,ep,tp),tp.x===1&&tp.y===1&&tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,ep,tp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ef,ep,tp),tp.x===1&&tp.y===1&&tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,ep,tp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rp=new J,ip=new q,ap=new q,op=class extends np{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=St*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return St*2*Math.atan(Math.tan(xt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rp.x,rp.y).multiplyScalar(-e/rp.z),rp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rp.x,rp.y).multiplyScalar(-e/rp.z)}getViewSize(e,t){return this.getViewBounds(e,ip,ap),t.subVectors(ap,ip)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sp=class extends Tf{constructor(){super(new op(90,1,.5,500)),this.isPointLightShadow=!0}},cp=class extends bf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lp=class extends np{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},up=class extends Tf{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dp=class extends bf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new up}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fp=class extends lo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pp=class extends uo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},mp=-90,hp=1,gp=class extends ni{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new op(mp,hp,e,t);r.layers=this.layers,this.add(r);let i=new op(mp,hp,e,t);i.layers=this.layers,this.add(i);let a=new op(mp,hp,e,t);a.layers=this.layers,this.add(a);let o=new op(mp,hp,e,t);o.layers=this.layers,this.add(o);let s=new op(mp,hp,e,t);s.layers=this.layers,this.add(s);let c=new op(mp,hp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_p=class extends op{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vp=RegExp(`[\\[\\]\\.:\\/]`,`g`),yp=`[^\\[\\]\\.:\\/]`,bp=`((?:WC+[\\/:])*)`.replace(`WC`,yp),xp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yp),Sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yp),Cp=RegExp(`^`+bp+`([^\\[\\]:\\/]+)?`+xp+Sp+`$`),wp=[`material`,`materials`,`bones`,`map`],Tp=[`__proto__`,`constructor`,`prototype`],Ep=class{constructor(e,t,n){let r=n||em.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},em=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vp,``)}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tp.includes(r)||Tp.includes(n.objectIndex)||Tp.includes(i)||Tp.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function tm(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case L:case re:case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case R:case z:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}em.Composite=Ep,em.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},em.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},em.prototype.GetterByBindingType=[em.prototype._getValue_direct,em.prototype._getValue_array,em.prototype._getValue_arrayElement,em.prototype._getValue_toArray],em.prototype.SetterByBindingTypeAndVersioning=[[em.prototype._setValue_direct,em.prototype._setValue_direct_setNeedsUpdate,em.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[em.prototype._setValue_array,em.prototype._setValue_array_setNeedsUpdate,em.prototype._setValue_array_setMatrixWorldNeedsUpdate],[em.prototype._setValue_arrayElement,em.prototype._setValue_arrayElement_setNeedsUpdate,em.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[em.prototype._setValue_fromArray,em.prototype._setValue_fromArray_setNeedsUpdate,em.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function nm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var im={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},am=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new nl(5,5,5),i=new xd({name:`CubemapFromEquirect`,uniforms:md(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new gp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},om=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gp(1,10,null),this._boxMesh=new X(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=um(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sm(e,t,n){return new am(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:V,depthBuffer:n})}function cm(e,t,n){return new xd({name:e,uniforms:t,vertexShader:im.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lm(e){return cm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function um(e){return cm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dm=256,fm=256,pm=512,mm=class{constructor(e){this._cubeMapGenerator=new om(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Et(6/i),16),dm),s=Math.min(2*a,fm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Et(n),fm),pm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new ui(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ui(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ui(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new ui(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},hm={basic:{uniforms:hd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:im.meshbasic_vert,fragmentShader:im.meshbasic_frag},lambert:{uniforms:hd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ui(0)},envMapIntensity:{value:1}}]),vertexShader:im.meshlambert_vert,fragmentShader:im.meshlambert_frag},phong:{uniforms:hd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ui(0)},specular:{value:new ui(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:im.meshphong_vert,fragmentShader:im.meshphong_frag},standard:{uniforms:hd([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new ui(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:im.meshphysical_vert,fragmentShader:im.meshphysical_frag},toon:{uniforms:hd([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new ui(0)}}]),vertexShader:im.meshtoon_vert,fragmentShader:im.meshtoon_frag},matcap:{uniforms:hd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:im.meshmatcap_vert,fragmentShader:im.meshmatcap_frag},points:{uniforms:hd([Z.points,Z.fog]),vertexShader:im.points_vert,fragmentShader:im.points_frag},dashed:{uniforms:hd([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:im.linedashed_vert,fragmentShader:im.linedashed_frag},depth:{uniforms:hd([Z.common,Z.displacementmap]),vertexShader:im.depth_vert,fragmentShader:im.depth_frag},normal:{uniforms:hd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:im.meshnormal_vert,fragmentShader:im.meshnormal_frag},sprite:{uniforms:hd([Z.sprite,Z.fog]),vertexShader:im.sprite_vert,fragmentShader:im.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:im.background_vert,fragmentShader:im.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:im.backgroundCube_vert,fragmentShader:im.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:im.cube_vert,fragmentShader:im.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:im.equirect_vert,fragmentShader:im.equirect_frag},distance:{uniforms:hd([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:im.distance_vert,fragmentShader:im.distance_frag},shadow:{uniforms:hd([Z.lights,Z.fog,{color:{value:new ui(0)},opacity:{value:1}}]),vertexShader:im.shadow_vert,fragmentShader:im.shadow_frag}};hm.physical={uniforms:hd([hm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new ui(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new ui(0)},specularColor:{value:new ui(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:im.meshphysical_vert,fragmentShader:im.meshphysical_frag};var gm={r:0,b:0,g:0},_m=new er,vm=new Y;vm.set(-1,0,0,0,1,0,0,0,1);function ym(e,t,n,r,i,a){let o=new ui(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gm,_d(e)),n.buffers.color.setClear(gm.r,gm.g,gm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new nl(1,1,1),new xd({name:`BackgroundCubeMaterial`,uniforms:md(hm.backgroundCube.uniforms),vertexShader:hm.backgroundCube.vertexShader,fragmentShader:hm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vm),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==H,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new dd(2,2),new xd({name:`BackgroundMaterial`,uniforms:md(hm.background.uniforms),vertexShader:hm.background.vertexShader,fragmentShader:hm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==H,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function bm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Sm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Cm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var wm=256,Tm=3,Em=20,eh=256,th=16,nh=3,rh=new J,ih=new ui,ah=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new om(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ih));let h=new gp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wm,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sm(e,!1,!1),n=Math.log2(e)-Tm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=cm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:th}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/th);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(eh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Em}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function oh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ah(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ah(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new am(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ch(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xa:ba)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function uh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function dh(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ph={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mh(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lo;u.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2));let d=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new lp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ec(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ph[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hh=new xn,gh=new Ec(1,1),_h=new el(1),vh=new Tn,yh=new En,bh=new wc,xh=[],Sh=[],Ch=new Float32Array(16),wh=new Float32Array(9),Th=new Float32Array(4);function Eh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xh[i];if(a===void 0&&(a=new Float32Array(i),xh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ng(e,t){let n=Sh[t];n===void 0&&(n=new Int32Array(t),Sh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eg(n,t))return;e.uniform2fv(this.addr,t),tg(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eg(n,t))return;e.uniform3fv(this.addr,t),tg(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eg(n,t))return;e.uniform4fv(this.addr,t),tg(n,t)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tg(n,t)}else{if(eg(n,r))return;Th.set(r),e.uniformMatrix2fv(this.addr,!1,Th),tg(n,r)}}function cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tg(n,t)}else{if(eg(n,r))return;wh.set(r),e.uniformMatrix3fv(this.addr,!1,wh),tg(n,r)}}function lg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tg(n,t)}else{if(eg(n,r))return;Ch.set(r),e.uniformMatrix4fv(this.addr,!1,Ch),tg(n,r)}}function ug(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eg(n,t))return;e.uniform2iv(this.addr,t),tg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eg(n,t))return;e.uniform3iv(this.addr,t),tg(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eg(n,t))return;e.uniform4iv(this.addr,t),tg(n,t)}}function mg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eg(n,t))return;e.uniform2uiv(this.addr,t),tg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eg(n,t))return;e.uniform3uiv(this.addr,t),tg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eg(n,t))return;e.uniform4uiv(this.addr,t),tg(n,t)}}function vg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vg(gh):hh,n.setTexture2D(t||a,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yh,i)}function xg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vg(_h):bh,n.setTextureCube(t||a,i)}function Sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vh,i)}function Cg(e,t){e.uniform1fv(this.addr,t)}function wg(e,t){let n=Eh(t,this.size,2);e.uniform2fv(this.addr,n)}function Tg(e,t){let n=Eh(t,this.size,3);e.uniform3fv(this.addr,n)}function Eg(e,t){let n=Eh(t,this.size,4);e.uniform4fv(this.addr,n)}function e_(e,t){let n=Eh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t_(e,t){let n=Eh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n_(e,t){let n=Eh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r_(e,t){e.uniform1iv(this.addr,t)}function i_(e,t){e.uniform2iv(this.addr,t)}function a_(e,t){e.uniform3iv(this.addr,t)}function o_(e,t){e.uniform4iv(this.addr,t)}function s_(e,t){e.uniform1uiv(this.addr,t)}function c_(e,t){e.uniform2uiv(this.addr,t)}function l_(e,t){e.uniform3uiv(this.addr,t)}function u_(e,t){e.uniform4uiv(this.addr,t)}function d_(e,t,n){let r=this.cache,i=t.length,a=ng(n,i),o;eg(r,a)||(e.uniform1iv(this.addr,a),tg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vg(gh):hh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=ng(n,i);eg(r,a)||(e.uniform1iv(this.addr,a),tg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yh,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=ng(n,i),o;eg(r,a)||(e.uniform1iv(this.addr,a),tg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vg(_h):bh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m_(e,t,n){let r=this.cache,i=t.length,a=ng(n,i);eg(r,a)||(e.uniform1iv(this.addr,a),tg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vh,a[e])}var h_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rg;case 35664:return ig;case 35665:return ag;case 35666:return og;case 35674:return sg;case 35675:return cg;case 35676:return lg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return hg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Sg}}(t.type)}},g_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Cg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return r_;case 35667:case 35671:return i_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return s_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}(t.type)}},__=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v_=/(\w+)(\])?(\[|\.)?/g;function y_(e,t){e.seq.push(t),e.map[t.id]=t}function b_(e,t,n){let r=e.name,i=r.length;for(v_.lastIndex=0;;){let a=v_.exec(r),o=v_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y_(n,l===void 0?new h_(s,e,t):new g_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new __(s),y_(n,e)),n=e}}}var x_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C_=37297,w_=0,T_=new Y;function E_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t1=new J;function n1(e){return e!==``}function r1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function o1(e){return e.replace(a1,s1)}function s1(e,t){let n=im[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o1(n)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l1(e){return e.replace(c1,u1)}function u1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p1={302:`ENVMAP_MODE_REFRACTION`},m1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n1).join(`
`)).length>0&&(g+=`
`)):(h=[d1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n1).join(`
`),g=[d1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:im.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e1[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,im.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(T_,dn.workingColorSpace,e);let t=`mat3( ${T_.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case H:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(t1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t1.x.toFixed(4)}, ${t1.y.toFixed(4)}, ${t1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n1).join(`
`)),o=o1(o),o=r1(o,n),o=i1(o,n),s=o1(s),s=r1(s,n),s=i1(s,n),o=l1(o),s=l1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S_(i,i.VERTEX_SHADER,v),x=S_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E_(i,b,`vertex`),n=E_(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g1=0,_1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v1(e),t.set(e,n)),n}},v1=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function y1(e,t,n,r,i,a){let o=new dr,s=new _1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=hm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,z=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,B=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?st.length-1:null,envMapSize:I?st[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:R,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:z,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:B,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hm[t];n=vd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x1),r.length>1&&r.sort(t||S1),i.length>1&&i.sort(t||S1)}}}function w1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C1,e.set(t,[i])):n>=r.length?(i=new C1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new ui};break;case`SpotLight`:n={position:new J,direction:new J,color:new ui,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new ui,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new ui,groundColor:new ui};break;case`RectAreaLight`:n={color:new ui,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var E1=0;function e0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t0(e){let t=new T1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n0(e){let t=new t0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n0(e),t.set(n,[a])):r>=i.length?(a=new n0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o0=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],s0=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],c0=new er,l0=new J,u0=new J;function d0(e,t,n){let r=new ic,i=new q,a=new q,s=new Sn,c=new wd,l=new Td,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new xd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:i0,fragmentShader:a0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new lo;v.setAttribute(`position`,new ya(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new X(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){W(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new wn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new Ec(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gl,f.map.depthTexture.magFilter=gl}else u.isPointLight?(f.map=new am(i.x),f.map.depthTexture=new el(i.x,m)):(f.map=new wn(i.x,i.y),f.map.depthTexture=new Ec(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gl,f.map.depthTexture.magFilter=gl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l0.setFromMatrixPosition(u.matrixWorld),e.position.copy(l0),u0.copy(e.position),u0.add(o0[t]),e.up.copy(s0[t]),e.lookAt(u0),e.updateMatrixWorld(),n.makeTranslation(-l0.x,-l0.y,-l0.z),c0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(c0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f0(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_t[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ui(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new Sn().fromArray(P),I=new Sn().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),re(e.CULL_FACE),z(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function z(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?R(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:z,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?z(0):z(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?re(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ui(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new q,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):ft(`canvas`)}function C(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lt:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){P(e.target)}function N(e){te(e.target)}function P(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=z(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=he(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ae(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[To]:e.REPEAT,[ll]:e.CLAMP_TO_EDGE,[ul]:e.MIRRORED_REPEAT},R={[gl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=gl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:gl),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function z(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=z(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=he(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ae(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=tm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=tm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,pe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=pe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(l.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&me(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ae(l,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):P(t))}y.clear(),g.clear()}}function m0(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xd({vertexShader:h0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new dd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends vt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new _0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new q,k=null,A=null,j=new op;j.viewport=new Sn;let ee=new op;ee.viewport=new Sn;let M=[j,ee],N=new _p,P=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ai,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ec(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;L(N,i);for(let e=0;e<a.length;e++)L(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=St*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let re=null,R=new nm;R.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new op,o.layers.enable(n),o.viewport=new Sn,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},y0=new er,b0=new Y;b0.set(-1,0,0,0,1,0,0,0,1);function x0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_d(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w0=null,T0=class{constructor(e={}){let{canvas:t=function(){let e=ft(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,R=null,ie=null;this._outputColorSpace=ct;let ae=0,z=0,oe=null,se=-1,ce=null,le=new Sn,ue=new Sn,de=null,fe=new ui(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Sn(0,0,me,he),be=new Sn(0,0,me,he),xe=!1,Se=new ic,Ce=new oc,we=!1,Te=!1,Ee=new er,et=new J,tt=new Sn,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let B=n;function at(e,n){return t.getContext(e,n)}let ot,st,V,lt,H,U,ut,pt,ht,gt,_t,vt,yt,bt,xt,St,Ct,K,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,q,!1),t.addEventListener(`webglcontextrestored`,an,!1),t.addEventListener(`webglcontextcreationerror`,on,!1),B===null){let t=`webgl2`;if((B=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),G(`WebGLRenderer: `+e.message),e}function nn(){ot=new sh(B),ot.init(),Et=new m0(B,ot),st=new Sm(B,ot,e,Et),V=new f0(B,ot),st.reversedDepthBuffer&&b&&V.buffers.depth.setReversed(!0),re=B.createFramebuffer(),R=B.createFramebuffer(),ie=B.createFramebuffer(),lt=new uh(B),H=new b1,U=new p0(B,ot,V,H,st,Et,lt),ut=new oh(I),pt=new rm(B),en=new bm(B,pt),ht=new ch(B,pt,lt,en),gt=new fh(B,ht,pt,en,lt),K=new dh(B,st,U),xt=new Cm(H),_t=new y1(I,ut,ot,st,en,xt),vt=new x0(I,H),yt=new w1,bt=new r0(ot),Ct=new ym(I,ut,V,gt,S,u),St=new d0(I,gt,st),tn=new S0(B,lt,st,V),wt=new xm(B,ot,lt),Tt=new lh(B,ot,lt),lt.programs=_t.programs,I.capabilities=st,I.extensions=ot,I.properties=H,I.renderLists=yt,I.shadowMap=St,I.state=V,I.info=lt}C!==1009&&(F=new mh(C,t.width,t.height,s,r,i));let rn=new v0(I,B);function q(e){e.preventDefault(),mt(`WebGLRenderer: Context Lost.`),ne=!0}function an(){mt(`WebGLRenderer: Context Restored.`),ne=!1;let e=lt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;nn(),lt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function on(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),H.remove(e)}(t)}function Y(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),we===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=rn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){rn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),V.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),V.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){V.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=w.has(t)}if(e){let e=oe.texture.type,t=T.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferuiv(B.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),F!==null&&F.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),U.dispose(),H.dispose(),ut.dispose(),gt.dispose(),ht.dispose(),en.dispose(),tn.dispose(),_t.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,ln),rn.removeEventListener(`sessionend`,un),fn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=nt),U.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ut.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=H.get(r),x=N.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===vn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):yn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(V.useProgram(w.program)&&(D=E=T=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,x.state.sunShadowMap,U),x.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,x.state.directionalShadowMap,U),x.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,x.state.spotShadowMap,U),x.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,x.state.pointShadowMap,U)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,U),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,U),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&K.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(w0===null&&(w0=new vs(C0,16,16,k,g),w0.name=`DFG_LUT`,w0.minFilter=o,w0.magFilter=o,w0.wrapS=ll,w0.wrapT=ll,w0.generateMipmaps=!1,w0.needsUpdate=!0),w0)),E){if(O.setValue(B,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&vt.refreshFogUniforms(A,a),vt.refreshMaterialUniforms(A,r,ge,he,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}x_.upload(B,bn(b),A,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x_.upload(B,bn(b),A,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;en.setup(i,r,c,n,l);let _,v=wt;if(l!==null&&(_=pt.get(l),(v=Tt).setIndex(_)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*it()),v.setMode(B.LINES)):v.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*it()),i.isLineSegments?v.setMode(B.LINES):i.isLineLoop?v.setMode(B.LINE_LOOP):v.setMode(B.LINE_STRIP)}else i.isPoints?v.setMode(B.POINTS):i.isSprite&&v.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pt.get(l).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),N=bt.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),L!==null&&L.updateLights(N.state.lightsArray),Te=this.localClippingEnabled,(we=xt.init(this.clippingPlanes,Te))===!0&&xt.setGlobalState(this.clippingPlanes,t),L!==null&&St.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Y(o,n,t,e),r.add(o)}else Y(i,n,t,e),r.add(i)}}),N=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){fn.stop()}function un(){fn.start()}let fn=new nm;function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=gt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,tt.z,s,t)}}else a.visible&&M.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),we===!0&&xt.setGlobalState(I.clippingPlanes,n),r&&V.viewport(le.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(fe),(pe=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),rt&&Ct.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),we===!0&&xt.setGlobalState(I.clippingPlanes,r),gn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),I.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=nt);let r=H.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=_t.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}fn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){cn=e,rn.setAnimationLoop(e),e===null?fn.stop():fn.start()},rn.addEventListener(`sessionstart`,ln),rn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=F!==null&&(oe===null||n)&&F.begin(I,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,oe),N=bt.get(e,te.length),N.init(t),N.state.textureUnits=U.getTextureUnits(),te.push(N),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,dt,t.reversedDepth),Te=this.localClippingEnabled,we=xt.init(this.clippingPlanes,Te),M=yt.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,I.sortObjects)}pn(e,t,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(_e,ve),(rt=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&Ct.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&xt.beginShadows();let i=N.state.shadowsArray;if(St.render(i,e,t),we===!0&&xt.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);rt&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(M,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),rt&&Ct.render(e),mn(M,e,t)}oe!==null&&z===0&&(U.updateMultisampleRenderTarget(oe),U.updateRenderTargetMipmap(oe)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),en.resetDefaultState(),se=-1,ce=null,te.pop(),te.length>0?(N=te[te.length-1],U.setTextureUnits(N.state.textureUnits),we===!0&&xt.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ae=t,z=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,V.viewport(le),V.scissor(ue),V.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=re),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(le),V.scissor(ue),V.setScissorTest(de),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,R),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ae=0,z=0,oe=null,V.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}};async function E0(e,t){let n=await fetch(e);if(!n.ok)throw Error(`Could not load ${e} (${n.status})`);let r=+n.headers.get(`content-length`)||0,i=n.body.getReader(),a=[],o=0;for(;;){let{done:e,value:n}=await i.read();if(e)break;a.push(n),o+=n.length,r&&t?.(Math.min(1,o/r))}let s=new Blob(a),c=new Uint8Array(await s.slice(0,2).arrayBuffer());return c[0]!==31||c[1]!==139?s.arrayBuffer():new Response(s.stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}function ev(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r={int16:Int16Array,uint32:Uint32Array,uint8:Uint8Array},i={};for(let[a,o]of Object.entries(n.sections))i[a]=new r[o.type](e,4+t+o.offset,o.length);return{meta:n,...i}}var tv=(e,t,n)=>Math.min(n,Math.max(t,e)),nv=e=>Math.sign(e)*Math.abs(e)**1.12;function rv(e,t,n,r,i){let a=2/r,o=a*i,s=1/(1+o+.48*o*o+.235*o*o*o),c=e[t]-n,l=t+`V`,u=(e[l]+a*c)*i;e[l]=(e[l]-a*u)*s,e[t]=n+(c+u)*s}var iv={wx:0,wz:0,wy:0},av=class{constructor(e,t){let{w:n,h:r,cell:i,unit:a}=e.safeGrid;Object.assign(this,{w:n,h:r,cell:i,unit:a,x0:e.bounds[0],z0:e.bounds[2],raw:t}),this.wide=this.spread(t,5),this.tight=this.spread(t,2)}spread(e,t){let{w:n,h:r}=this,i=new Uint8Array(n*r),a=new Uint8Array(n*r);for(let a=0;a<r;a++)for(let r=0;r<n;r++){let o=0;for(let i=Math.max(0,r-t);i<=Math.min(n-1,r+t);i++)o=Math.max(o,e[a*n+i]);i[a*n+r]=o}for(let e=0;e<r;e++)for(let o=0;o<n;o++){let s=0;for(let a=Math.max(0,e-t);a<=Math.min(r-1,e+t);a++)s=Math.max(s,i[a*n+o]);a[e*n+o]=s}return a}at(e,t,n){let r=tv(Math.floor((t-this.x0)/this.cell),0,this.w-1);return e[tv(Math.floor((n-this.z0)/this.cell),0,this.h-1)*this.w+r]*this.unit}top(e,t){return this.at(this.raw,e,t)}near(e,t){return this.at(this.wide,e,t)}close(e,t){return this.at(this.tight,e,t)}},ov=class{constructor(e,t,n){this.p=e,this.area=t,this.safety=n,this.reset()}reset(){let e=this.start??this.area.start;Object.assign(this,{x:e.x,y:e.y,z:e.z,heading:e.heading,headingRate:0,bank:0,bankV:0,pitch:0,pitchV:0,speed:this.p.cruise,speedV:0,boost:0,guard:0,turnBack:!1,driftX:0,driftZ:0,lift:0,hurt:0,pull:0,sea:0,dodge:0,rise:0})}shortfall(e){let t=this.p.guardClimb,n=this.p.clearance,r=-1e9,i=this.x,a=this.z,o=this.heading,s=this.headingRate;for(let c=0;c<=30;c++)r=Math.max(r,this.safety.near(i,a)+n-(this.y+t*Math.max(0,c*.4-.8))),i+=(Math.sin(o)*this.speed+this.driftX)*.4,a+=(-Math.cos(o)*this.speed+this.driftZ)*.4,s+=(e-s)*.5,o+=s*.4;return r}turn(e){let t=this.p;return t.turnRate*Math.sin(tv(e/t.maxBank,-1,1)*1.3)/Math.sin(1.3)*(t.cruise/this.speed)**.4}step(e,t,n=iv){let r=1-Math.exp(-e*1.6);this.driftX+=(n.wx-this.driftX)*r,this.driftZ+=(n.wz-this.driftZ)*r,this.lift+=(n.wy-this.lift)*(1-Math.exp(-e*2.4));let i=this.p,a=this.area,o=tv(nv(tv(t.x,-1,1))+this.pull,-1,1),s=nv(tv(t.y,-1,1));this.busy=Math.max(0,(this.busy??0)-e),Math.hypot(t.x,t.y)>.12&&(this.busy=1.2),n.aim&&Math.hypot(t.x,t.y)>.03&&Math.abs(n.aim)<.5&&(o=tv(o+tv(n.aim*1.1,-.2,.2)*Math.max(0,1-Math.abs(o)*2.5),-1,1));let c=a.limits;if(this.turnBack=this.x<c[0]||this.x>c[1]||this.z<c[2]||this.z>c[3],this.turnBack){let e=Math.atan2(a.centre.x-this.x,-(a.centre.z-this.z));o=tv(Math.atan2(Math.sin(e-this.heading),Math.cos(e-this.heading))*1.6,-1,1)}let l=0,u=this.turn(i.maxBank),d=this.turn(o*i.maxBank),f=Math.max(this.shortfall(d),this.shortfall(this.headingRate));if(f>-40){if(l=tv((f+40)/40,0,1),f>-15){let e=0,t=1e9;for(let n of[0,-.5,.5,-1,1]){let r=this.shortfall(n*u)+Math.abs(n)*4-(this.dodge!==0&&Math.sign(n)===this.dodge?14:0);r<t&&(t=r,e=n)}this.dodge=Math.sign(e);let n=tv((f+15)/25,0,1);o=o*(1-n)+e*n}}else this.dodge=0;this.guard+=(l-this.guard)*(1-Math.exp(-e*6)),this.boost+=(+!!t.boost-this.boost)*(1-Math.exp(-e*2.2)),rv(this,`speed`,i.cruise+(i.boost-i.cruise)*(t.boost&&l<.3?1:0)+(this.super&&l<.3?38:0)-this.hurt*14-Math.abs(o*o*o)*12,.9,e),rv(this,`bank`,o*i.maxBank,Math.abs(o)>.02||l>0?i.rollTime:i.levelTime,e);let p=s>0?s*i.maxClimb:s*i.maxDive,m=tv((a.ceiling-this.y)/120,0,1);p>0&&(p*=m),p=p*(1-l)+Math.max(p,i.guardPitch*m)*l,rv(this,`pitch`,p,l>.5?.45:i.pitchTime,e),this.headingRate=this.turn(this.bank),this.heading+=this.headingRate*e;let h=Math.cos(this.pitch);this.x+=(Math.sin(this.heading)*h*this.speed+this.driftX)*e,this.z+=(-Math.cos(this.heading)*h*this.speed+this.driftZ)*e,this.y+=(Math.sin(this.pitch)*this.speed+this.lift*(1-l))*e;let g=this.safety.close(this.x,this.z),_=Math.max(a.floor+this.sea,g>60?g+10:0);this.y<_&&(this.y=Math.min(_,this.y+tv((_-this.y)*2.5,60,130)*e),this.pitch<0&&(this.pitch*=Math.exp(-e*6)))}},sv=[[.18,-.98,264,.33],[-.36,-.93,151,.25],[.55,-.83,83,.19],[-.1,-.99,57,.07],[.8,-.6,37,.03]],cv=class{constructor(e){let t=e.meta.shoreGrid;Object.assign(this,{g:t,d:e.shore,x0:e.meta.bounds[0],z0:e.meta.bounds[2],amp:1,level:0,bore:[9e4,0,160,0],t:0,core:[0,0]})}shore(e,t){let n=this.g,r=Math.floor((e-this.x0)/n.cell),i=Math.floor((t-this.z0)/n.cell);return r<0||i<0||r>=n.w||i>=n.h?255:this.d[i*n.w+r]}channel(e,t,n,r=100){let i=[],a=n;for(let n=e;n>t;n-=r){let e=null;for(let t=-3200,r=null;t<=3200;t+=25){let i=t<3200&&this.shore(t,n)>12;if(i&&r===null&&(r=t),!i&&r!==null){let n=(r+t)/2,i=t-r,o=Math.abs(n-a)-Math.min(i,900)*.5;i>250&&(!e||o<e.s)&&(e={mid:n,s:o,w:i}),r=null}}e&&n<6600&&(a+=Math.max(-60,Math.min(60,e.mid-a))),i.push(a)}for(let e=0;e<6;e++)for(let e=1;e<i.length-1;e++)i[e]=(i[e-1]+i[e]*2+i[e+1])/4;return t=>i[Math.max(0,Math.min(i.length-1,Math.round((e-t)/r)))]}height(e,t){let n=Math.min(1,Math.max(0,(this.shore(e,t)-8)/207)),r=this.amp*(.05+.95*n*n*(3-2*n)),i=this.level+(t>this.bore[0]?this.bore[3]:0);sv.forEach(([n,a,o,s],c)=>{let l=6.28318/o;i+=s*r*Math.sin(l*(n*e+a*t)-Math.sqrt(9.81*l)*this.t*1.15+c*1.7)});let a=Math.min(1,this.shore(e,t)/45);return i+this.bore[1]*(.3+.7*a*a*(3-2*a))/Math.cosh(Math.max(-6,Math.min(6,(t-this.bore[0])/this.bore[2])))**2}},lv=(e,t)=>{try{return JSON.parse(localStorage.getItem(`eots:`+e))??t}catch{return t}},uv=(e,t)=>{try{localStorage.setItem(`eots:`+e,JSON.stringify(t))}catch{}},dv={S:3,A:2,B:1,C:0,D:0},fv=[{id:`research`,name:`Storm research`,need:0},{id:`rescue`,name:`Coast rescue`,need:4},{id:`taxi`,name:`Yellow cab`,need:9},{id:`night`,name:`Night owl`,need:15},{id:`subway`,name:`Subway`,need:22},{id:`gold`,name:`Solid gold`,need:34},{id:`pigeon`,name:`Pigeon`,secret:`Catch the runaway parade balloon`}],pv=[{id:`debris`,name:`Twice the debris`,line:`Everything not bolted down is in the air.`},{id:`paper`,name:`Paper plane`,line:`You start with half an airframe.`},{id:`turbo`,name:`Overcharged`,line:`Boost is stuck on.`},{id:`dark`,name:`Total blackout`,line:`The whole grid is already down.`},{id:`zeus`,name:`Wrath`,line:`Four times the lightning.`}],mv=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,hv=e=>{let[t,n,r]=e.split(`-`).map(Number);return mv(new Date(t,n-1,r-1))};function gv(e,t=mv()){let n=0x811c9dc5;for(let e of t)n=Math.imul(n^e.charCodeAt(0),16777619);let r=()=>(n=Math.imul(n^n>>>15,0x85ebca6b),((n^=n>>>13)>>>0)/4294967296);r();let[i,a]=e[Math.floor(r()*e.length)];return{key:t,storm:i,job:a,twist:pv[Math.floor(r()*pv.length)]}}var _v={best:(e,t)=>lv(`${e}:${t}`,null),file(e,t,n){let r=this.best(e,t),i=!r||n.score>(r.score??0),a=!r||(dv[n.grade]??0)>(dv[r.grade]??0)||!r.grade?n.grade:r.grade;return uv(`${e}:${t}`,{pts:Math.max(n.pts,r?.pts??0),score:Math.max(n.score,r?.score??0),grade:a}),{top:i,old:r}},stars(e){return e.reduce((e,[t,n])=>e+(dv[this.best(t,n)?.grade]??0),0)+Math.floor(this.cards().length/2)},cards:()=>lv(`cards`,[]),hasCard(e){return this.cards().includes(e)},addCard(e,t){let n=this.cards();n.includes(e)||uv(`cards`,[...n,e]),t&&uv(`card:`+e,t)},picture:e=>lv(`card:`+e,null),found:e=>lv(`found`,[]).includes(e),find(e){let t=lv(`found`,[]);t.includes(e)||uv(`found`,[...t,e])},paint:()=>lv(`paint`,`research`),setPaint:e=>uv(`paint`,e),unlocked(e,t){return e.secret?this.found(e.id):t>=e.need},day:()=>lv(`daily`,{key:``,score:0,streak:0}),fileDay(e,t){let n=this.day(),r=n.key===e,i=r?n.streak:n.key===hv(e)?n.streak+1:1,a={key:e,score:Math.max(t,r?n.score:0),streak:i};return uv(`daily`,a),{...a,top:!r||t>n.score}},streak(e=mv()){let t=this.day();return t.key===e||t.key===hv(e)?t.streak:0}},vv=Math.random,yv=(e,t,n)=>Math.min(n,Math.max(t,e)),bv=[.35,1,.72],xv=[1,.62,.1],Sv=[1,.42,.12],Cv=[{id:`debris`,dur:9,fits:()=>!0,start(e,t){e.call(`Debris field! Weave through it!`)},step(e,t,n){e.throwT-=n*5},end(e){e.add(`Through the debris`,300)}},{id:`burst`,dur:5,fits:e=>e.flight.y>170&&!e.storm.wallMode,start(e){e.call(`Microburst! Climb, climb, climb!`)},step(e,t,n){let r=Math.sin(Math.PI*Math.min(1,e.evT/5));t.air.wy-=34*r,t.jolt=Math.max(t.jolt,.8*r),t.gush=r},end(e,t){t.gush=0,e.add(`Rode out the microburst`,300)}},{id:`barrage`,dur:6.5,fits:e=>e.storm.lightning&&!e.storm.wallMode,start(e){e.call(`Lightning walking toward you. Get through it!`),e.zapT=.3},step(e,t,n){if((e.zapT-=n)<0){e.zapT=.22+vv()*.5;let n=t.flight.heading;t.bolts?.strike({x:t.flight.x,y:t.flight.y,z:t.flight.z},{x:Math.sin(n+(vv()-.5)),y:0,z:-Math.cos(n+(vv()-.5))},`bolt`)}},end(e){e.add(`Walked through lightning`,350)}},{id:`spouts`,dur:26,fits:e=>!e.storm.wallMode&&e.storm.precip!==`snow`,start(e,t){let n=t.flight,r=0;for(let e=0;e<60&&r<3;e++){let e=n.heading+(vv()-.5)*1.1,i=900+vv()*1900,a=n.x+Math.sin(e)*i,o=n.z-Math.cos(e)*i;t.sea.shore(a,o)<90||t.fx2.spouts.some(e=>e.on&&Math.hypot(e.x-a,e.z-o)<420)||(Object.assign(t.fx2.spouts[r],{on:!0,x:a,z:o,t:0,vx:(vv()-.5)*16,vz:(vv()-.5)*16,done:!1}),r++)}if(!r)return!1;e.call(r>1?`Waterspouts on the river. Thread them!`:`Waterspout, dead ahead!`)},step(){},end(){}},{id:`pigeon`,dur:34,once:!0,fits:e=>e.t>25&&!e.storm.wallMode,start(e,t){let n=t.flight,r=n.heading+.15,i=e.bird={x:n.x+Math.sin(r)*1500,z:n.z-Math.cos(r)*1500,y:0,h:n.heading,got:!1};i.y=Math.max(260,n.y+30,n.safety.near(i.x,i.z)+130),e.call(`Is that... the pigeon from the parade? It got loose! Catch it!`)},step(e){e.bird?.got&&(e.evT=99)},end(e){e.bird=null}}],wv=class{constructor(e,t){this.m=e,this.landmarks=t,this.reset()}reset(){Object.assign(this,{score:0,combo:0,comboT:0,top:1,string:null,strings:0,wait:3,got:0,throwT:6,ev:null,evT:0,nextEv:20+vv()*10,last:null,seen:new Set,charge:0,dodged:0,bird:null,hitT:0,cardT:2,zapT:0}),this.m.fx2?.reset()}call(e){this.m.ui.radio(e,4),this.m.talkT=this.m.t+3.5,this.m.audio.squelch()}add(e,t,{quiet:n=!1,chain:r=1}={}){let i=this.m;if(i.phase===`done`||i.phase===`lost`)return;this.combo+=r,this.comboT=7;let a=(e=>Math.min(5,1+Math.floor(e/8)))(this.combo)*(this.charge>0?2:1),o=Math.round(t*a);this.top=Math.max(this.top,a),this.score+=o,i.bonus+=t/60,i.ui.score?.(this.score,a),n||(i.ui.style(`${e}  +${o.toLocaleString(`en-US`)}`),i.audio.chime(Math.min(6,this.combo/5)))}drop(){this.combo>=8&&this.m.ui.style(`Chain broken`),this.combo=0,this.m.ui.score?.(this.score,1)}overcharge(){this.charge=8,this.m.ui.style(`Overcharged. Nothing can touch you`),this.m.audio.surge?.()}update(e){let t=this.m,n=t.flight,r=t.phase===`in`||t.phase===`out`;t.fx2&&(this.charge=Math.max(0,this.charge-e),n.super=+(this.charge>0),this.combo&&r&&(this.comboT-=e)<0&&this.drop(),r&&(this.trail(e),this.hazards(e),this.events(e),(this.cardT-=e)<0&&(this.cardT=.25,this.postcards())),this.draw(e))}want(){let e=this.m,t=e.flight,n=e.job.target(e);return n&&n.dist>300?Math.atan2(n.x-t.x,-(n.z-t.z)):t.heading}trail(e){let t=this.m,n=t.flight,r=this.string;if(!r){if((this.wait-=e)>0)return;this.string=this.lay();return}let i=0;for(let a of r.b){if(a.got)continue;a.y+=Math.sin(t.t*1.3+a.k)*e*1.5;let o=a.x-n.x,s=a.y-n.y,c=a.z-n.z,l=Math.hypot(o,s,c);if(l<120){let t=Math.min(1,e*(l<60?9:4));a.x-=o*t,a.y-=s*t,a.z-=c*t}if(l<38){a.got=!0,this.got++,r.n++,this.add(``,a.gold?150:25,{quiet:!0}),t.audio.pluck?.(r.n+this.strings%3);for(let e=0,r=a.gold?14:8,i=n.speed;e<r;e++){let o=e/r*6.283+vv(),s=16+vv()*14;t.fx.puff({x:n.x+Math.sin(n.heading)*14,y:n.y+2,z:n.z-Math.cos(n.heading)*14},{x:Math.sin(n.heading)*i+Math.cos(n.heading)*Math.cos(o)*s,y:Math.sin(o)*s,z:-Math.cos(n.heading)*i+Math.sin(n.heading)*Math.cos(o)*s},.7+vv()*.8,.55,a.gold?[5,3,.6]:[1.2,4.2,3])}a.gold&&this.overcharge(),r.n===r.b.length&&this.add(`Whole string`,200,{chain:2})}else o*Math.sin(n.heading)-c*Math.cos(n.heading)<-90&&(a.past=!0),a.past||i++}r.t=(r.t??0)+e,(!i||r.t>15)&&(this.string=null,this.wait=2.2+vv()*2.5)}lay(){let e=this.m,t=e.flight,n=++this.strings%3==0,r=n?6:8,i=yv((e=>Math.atan2(Math.sin(e),Math.cos(e)))(this.want()-t.heading),-.8,.8),a=e.job.target(e),o=(vv()<.5?-1:1)*(60+vv()*70),s=(vv()-.5)*70,c=[],l=t.x,u=t.z,d=t.heading,f=yv(a?.y>60?(a.y+t.y)/2:t.y,90,640),p=78+t.boost*34;for(let a=-7;a<r;a++){if(d+=i/14,l+=Math.sin(d)*p,u-=Math.cos(d)*p,a<0)continue;let m=Math.sin((.18+a/(r-1)*1.1)*Math.PI)*o,h=l+Math.cos(d)*m,g=u+Math.sin(d)*m,_=Math.max(t.safety.near(h,g)>20?t.safety.near(h,g)+62:0,e.sea.level+48);c.push({x:h,z:g,y:Math.max(_,f+s*a/r),k:a,gold:n&&a===r-1})}for(let e=1;e<c.length;e++)c[e].y=Math.max(c[e].y,c[e-1].y-26);for(let e=c.length-2;e>=0;e--)c[e].y=Math.max(c[e].y,c[e+1].y-26);return{b:c,n:0}}hazards(e){let t=this.m,n=t.flight,r=t.W,i=t.fx2,a=(t.storm.flotsam??1)*(t.twist===`debris`?2.4:1),o=yv(r.turb*.7+(r.debris??r.damage)*.7+(r.wall??0)*.4,0,1.6);this.hitT-=e,(this.throwT-=e*a)<0&&o>.12&&(this.throwT=(2.9-1.5*Math.min(1,o))*(.5+vv()),this.hurl(vv()<.42));for(let r of i.pool){if(!r.on)continue;if(r.aim&&!r.hit){let t=Math.sin(n.heading),i=-Math.cos(n.heading),a=(r.x-n.x)*t+(r.z-n.z)*i;if(a>210){let o=a/n.speed,s=Math.min(1,e*2.2),c=n.x+t*n.speed*o-i*r.aim[0],l=n.z+i*n.speed*o+t*r.aim[0],u=n.y+Math.sin(n.pitch)*n.speed*o+r.aim[1];r.vx+=(yv((c-r.x)/o,-75,75)-r.vx)*s,r.vz+=(yv((l-r.z)/o,-75,75)-r.vz)*s,r.vy+=(yv((u-r.y)/o,-45,45)-r.vy)*s}else r.aim=null}r.x+=r.vx*e,r.y+=(r.vy+Math.sin(r.t*1.7)*4)*e,r.z+=r.vz*e,r.vy-=e*1.6;let i=r.x-n.x,a=r.y-n.y,o=r.z-n.z,s=Math.hypot(i,a*1.7,o),c=t.sea.level+2;if(r.y<c?(r.wet||t.fx.puff({x:r.x,y:c+1,z:r.z},{x:0,y:18,z:0},16,1.6,[.7,.75,.78]),r.wet=!0,r.vy=0,r.vx*=.9,r.vz*=.9,r.y=c):r.wet=!1,s<r.r*r.size+5&&!r.hit&&(r.hit=!0,r.vx+=Math.sin(n.heading)*60+(vv()-.5)*60,r.vz-=Math.cos(n.heading)*60,r.vy+=20,this.charge>0?this.add(`Smashed a ${r.name}`,120):this.hitT<0&&(this.hitT=1.2,t.hurt(4),t.audio.thump(1.8),t.ui.style(`Hit by a ${r.name}`),this.drop())),s<r.near)r.near=s;else if(!r.paid&&!r.hit&&r.near<58&&s>r.near+14){if(r.paid=!0,n.busy<=0)continue;this.dodged++,this.add(`Dodged a ${r.name}`,r.near<34?120:60),t.audio.whoosh?.()}let l=i*Math.sin(n.heading)-o*Math.cos(n.heading);(r.t>14||l<-260||s>2600)&&(r.gone=!0)}for(let r of i.spouts){if(!r.on)continue;r.x+=r.vx*e,r.z+=r.vz*e;let i=Math.hypot(r.x-n.x,r.z-n.z);if(n.y<560&&i<260){let e=(1-i/260)*22;t.air.wx+=(r.x-n.x)/i*e-(r.z-n.z)/i*e,t.air.wz+=(r.z-n.z)/i*e+(r.x-n.x)/i*e,t.jolt=Math.max(t.jolt,.5*(1-i/260))}i<34&&this.charge<=0&&this.hitT<0&&(this.hitT=1.4,t.hurt(8),t.air.wy+=40),i<150?r.close=!0:r.close&&!r.done&&(r.done=!0,this.add(`Skirted a waterspout`,300)),r.t>24&&(r.on=!1)}let s=this.bird;if(s&&!s.got){s.x+=Math.sin(s.h)*46*e,s.z-=Math.cos(s.h)*46*e,s.y+=Math.sin(t.t*.8)*7*e;let r=n.safety.near(s.x,s.z)+70;if(s.y<r&&(s.y+=(r-s.y)*e),Math.hypot(s.x-n.x,(s.y-n.y)*1.2,s.z-n.z)<74){s.got=!0,_v.find(`pigeon`),this.add(`You caught the pigeon`,1500,{chain:6}),this.overcharge(),t.ui.radio(`You got the pigeon! There is a new paint job waiting in the hangar.`,5);for(let e=0;e<26;e++)t.fx.puff({x:s.x+(vv()-.5)*22,y:s.y+(vv()-.5)*16,z:s.z+(vv()-.5)*22},{x:(vv()-.5)*26,y:8,z:(vv()-.5)*26},3+vv()*5,1.6+vv(),[[1.4,.4,.1],[.3,.8,1.3],[1.3,1,.3]][e%3])}}}hurl(e){let t=this.m,n=t.flight,r=t.W,i=Math.hypot(r.wx,r.wz)||1,a=yv(i*.8,26,62),o=r.wx/i*a,s=r.wz/i*a,c=(620+vv()*380)/n.speed,l=n.speed,u=Math.sin(n.heading),d=-Math.cos(n.heading),f=(vv()<.5?-1:1)*(e?8+vv()*44:80+vv()*260),p=e?(vv()-.45)*34:(vv()-.6)*130,m=n.x+u*l*c-d*f,h=n.z+d*l*c+u*f,g=Math.max(n.y+Math.sin(n.pitch)*l*c*.5+p,t.sea.level+14),_=5+vv()*5+.8*c,v=t.fx2.throwOne(null,m-o*c,g-_*c+.8*c*c,h-s*c,o,_,s,e?1.65:1.3+vv()*.7);v&&(v.aim=e?[f,p]:null,v.paid=!1)}events(e){let t=this.m;if(this.ev){this.evT+=e,this.ev.step(this,t,e),this.evT>this.ev.dur&&(this.ev.end(this,t),this.ev=null,this.nextEv=14+vv()*14);return}if((this.nextEv-=e)>0||t.t<t.talkT||t.job.calm)return;let n=Cv.filter(e=>e.id!==this.last&&e.fits(t)&&!(e.once&&this.seen.has(e.id))),r=n[vv()*n.length|0];r?(this.last=r.id,this.seen.add(r.id),this.evT=0,r.start(this,t)===!1?this.nextEv=3:this.ev=r):this.nextEv=8}postcards(){let e=this.m,t=e.flight;if(!(!e.view||e.t<3))for(let n of this.landmarks){if(this.seen.has(`card:`+n.id))continue;let r=Math.hypot(n.x-t.x,n.z-t.z);if(r>(n.far??1100)||r<260)continue;let i=e.view(n.x,n.y,n.z);if(i.z>1||Math.abs(i.x)>.62||Math.abs(i.y)>.7||Math.exp(-r*e.env.uSigma.value)<.42)continue;this.seen.add(`card:`+n.id);let a=!_v.hasCard(n.id);this.add(a?`New postcard: ${n.name}`:n.name,a?500:50,{quiet:!0,chain:a?3:1}),e.audio.shutter?.(),e.snap?.(n,a);break}}draw(e){let t=this.m,n=t.fx2,r=t.flight;if(this.string)for(let e of this.string.b){if(e.got)continue;let i=Math.hypot(e.x-r.x,e.y-r.y,e.z-r.z),a=yv(i/420,1,1.9),o=e.gold?xv:bv;n.balloon(e.x,e.y,e.z,o,a,Math.sin(t.t*1.7+e.k)*.22),i<1700&&t.fx.light(e.x,e.y,e.z,e.gold?34:20,o,e.gold?.5:.15)}let i=t.gates;if(i)for(let e=0;e<3;e++){let r=i[t.gate+e];r&&n.ring(r.x,r.y,r.z,r.h,66,e?[.6,.8,1]:Sv,e?.5-e*.16:1.9)}for(let r of n.spouts){if(!r.on&&!r.m.visible)continue;r.t+=e;let i=r.on?Math.min(1,r.t/4)*Math.min(1,(26-r.t)/3):0;if(r.m.visible=i>.01,r.u.uK.value=Math.max(0,i),r.u.uAt.value.set(r.x,t.sea.level,r.z,n.spouts.indexOf(r)/3),i>.3&&vv()<e*26){let e=vv()*6.28;t.fx.puff({x:r.x+Math.cos(e)*26,y:t.sea.level+3,z:r.z+Math.sin(e)*26},{x:Math.cos(e)*14,y:16,z:Math.sin(e)*14},17,1.5,[.7,.75,.78])}}let a=this.bird;n.pigeon.visible=!!a&&!a.got,a&&(n.pigeon.position.set(a.x,a.y,a.z),n.pigeon.rotation.set(Math.sin(t.t*.9)*.22,Math.PI-a.h+Math.sin(t.t*.37)*.5,Math.sin(t.t*1.1)*.3),n.pigeon.scale.setScalar(1.35)),n.settle(e)}},Tv=Math.random,Ev=rn.clamp,ey=rn.lerp,ty=class{constructor(e){Object.assign(this,e),this.x=new wv(this,e.landmarks??[]),this.air={wx:0,wz:0,wy:0},this.W={},this.reset(this.storm,this.job)}reset(e,t){return this.job?.end?.(this),Object.assign(this,{storm:e,job:t,closeT:-1,won:!1,t:0,phase:`in`,hull:100,engines:[1,1,1,1],said:new Set,peakWind:0,minP:1013,near:0,arcT:2,arcLife:9,burstT:1,hitT:0,zap:0,jolt:0,hurtFlash:0,dropT:0,lostT:0,smokeT:0,sprayT:0,lastEye:0,surf:0,bonus:0,skim:0,skims:0,wallT:0,wallB:0,ownBore:!1,talkT:0,ice:0,trail:[],offset:e.jobs?.[t.id]?.offset??0,core:e.core}),this.fx.probe.visible=!1,this.fx.reset(),this.x.reset(),this.gush=0,this.endT=0,this.twist===`paper`&&(this.hull=50),this.twist===`dark`&&(this.env.uOut.value=1),e.reset?.(),this.env.uBore.value.set(e.bore?e.bore.z:9e4,e.bore?e.bore.height:0,85,e.bore?1.1:0),t.start(this)??null}say(e,t,n=5){this.said.has(e)||this.t<this.talkT||this.phase===`done`||this.phase===`lost`||(this.said.add(e),this.talkT=this.t+n*.8,this.ui.radio(t,n),this.audio.squelch())}style(e,t){this.phase!==`done`&&this.phase!==`lost`&&(this.bonus+=t*.6,this.x.add(e,t*12))}finish(e){this.phase!==`done`&&this.phase!==`lost`&&(this.phase=e?`done`:`over`,this.won=e,this.audio.music?.sting(e),this.result(e),e||(this.phase=`done`))}result(e){let t=[Math.min(1,this.job.score(this))*70,e?this.hull*.2:0,Math.min(10,this.bonus/8)].map(Math.round),n=t[0]+t[1]+t[2],r=e?n>=90?`S`:n>=78?`A`:n>=62?`B`:`C`:`D`,i=!!this.job.free;this.ui.debrief(this,{won:e,pts:n,grade:i?``:r,parts:t,free:i,extra:this.x.score,score:(i?0:(t[0]+t[1])*100)+this.x.score})}radio(e,t=5.5){let n=this.storm.radio[e];n&&!this.said.has(e)&&(this.said.add(e),this.talkT=this.t+t*.8,this.ui.radio(n,t),this.audio.squelch())}hurt(e,t=!0){this.x.charge>0||this.phase!==`done`&&this.phase!==`lost`&&(this.hull=Math.max(0,this.hull-e),this.jolt=Math.max(this.jolt,Math.min(1.4,.35+e*.1)),this.hurtFlash=Math.min(1,this.hurtFlash+e*.05),t&&this.audio.thump(e/8))}update(e,t){let{storm:n,flight:r,env:i,fx:a,W:o}=this;this.t+=t?e:e*.15;let s=this.t;n.tick?.(e,s,this),n.sample(r.x,r.y,r.z,s,o),n.trail&&this.scar();let c=Math.sin(s*1.9)*.5+Math.sin(s*3.7+1)*.3+Math.sin(s*7.3+2)*.2;if(t&&this.phase!==`drop`){let t=this.ice,n=this.flight.boost;if(this.ice=Math.min(1,Math.max(0,this.ice+e*((o.ice??0)/52*(1-n)-n/2.4))),t>.45&&this.ice<=.45&&n>.5){this.audio.glass(300);for(let e=0;e<9;e++)a.puff({x:r.x+(Tv()-.5)*26,y:r.y+1,z:r.z+(Tv()-.5)*8},{x:0,y:-4,z:0},2+Tv()*3,.9,[.95,1,1.05])}this.ice>.72&&this.hurt((this.ice-.7)*e*3.4,!1)}let l=(n.push??.3)*.7;this.air.wx=o.wx*l,this.air.wz=o.wz*l,this.air.wy=c*6*o.turb+(o.up??0)-this.ice*4;{let e=t&&(this.phase===`in`||this.phase===`out`)?this.job.target(this):null;this.air.aim=e&&e.dist>250?Math.atan2(Math.sin(Math.atan2(e.x-r.x,-(e.z-r.z))-r.heading),Math.cos(Math.atan2(e.x-r.x,-(e.z-r.z))-r.heading)):0}this.near+=(Ev(o.damage*1.1-.05,0,1)-this.near)*(1-Math.exp(-e));let u=Ev(s/(n.build??130),0,1),d=i.uDmg.value;if(d.x=ey(.5,.95,u)*(n.damage??1),d.y=(.12+.42*this.near)*(n.damage??1),this.twist!==`dark`&&this.job.id!==`lights`&&(i.uOut.value=0),i.uDark.value=ey(.25,1,Ev(u*1.25,0,1))*(n.blackout??1),i.uWave.value.y=ey(.25,n.surge??0,u),i.uWave.value.x=n.waves??1.5,n.bore&&!this.ownBore){let a=i.uBore.value;a.x-=n.bore.speed*e*+!!t,a.y=n.bore.height*rn.smoothstep(a.x,n.bore.until,n.bore.until+2500),s>6&&Math.abs(a.x-r.z)<1100&&this.radio(`bore`)}if(this.peakWind=Math.max(this.peakWind,o.wind),this.minP=Math.min(this.minP,o.pressure),!t)return;this.script(e),this.x.update(e),this.heat=(this.x.ev?.2:0)+(this.x.charge>0?.3:0),this.wear(e),this.wreck(e),this.jolt*=Math.exp(-e*2.6),this.hurtFlash*=Math.exp(-e*1.8),this.zap*=Math.exp(-e*7),r.hurt=Math.min(1.4,1-this.hull/100+this.ice*.7);let[f,p,m,h]=this.engines;r.pull=(f+p-(m+h))*.07*(this.phase===`lost`?0:1)}script(e){let{W:t,t:n,flight:r}=this;if(this.phase===`done`||this.phase===`lost`)return;this.job.id===`core`&&(n>1.2&&this.radio(`start`),t.band>.5&&this.radio(`band`),n>34&&this.radio(`dark`)),this.job.step(this,e);let i=r.y-this.sea.height(r.x,r.z)<34&&this.sea.shore(r.x,r.z)>10;this.skim=i?this.skim+e:0,this.skim>2.5&&(this.skim=-4,this.skims++<5&&this.style(`Skimming the waves`,6)),t.wall>.5?(this.wallT+=e,this.wallB+=e*r.boost):(this.wallT>5&&this.wallB/this.wallT>.7&&this.style(`Flat out through the wall`,14),this.wallT=this.wallB=0)}scar(){let{storm:e}=this,t=this.trail,n=e.core,r=t.at(-2);t.length?(Object.assign(t.at(-1),{x:n.x,z:n.z}),Math.hypot(n.x-r.x,n.z-r.z)>(t.length<10?480:1e9)&&t.push({x:n.x,z:n.z})):t.push({x:n.x,z:n.z},{x:n.x,z:n.z})}near2(e){e<900&&this.t>(this.closeT??-1)&&(this.closeT=this.t+12,this.style(`Close strike`,5))}wear(e){let{W:t,flight:n,storm:r}=this;if(this.phase===`lost`){this.lostT+=e;return}if(this.phase===`done`||this.phase===`drop`)return;if(t.turb>1&&this.hurt((t.turb-.9)*e*.8*(r.wearRate??1.1)*(1+n.boost*.4),!1),(this.hitT-=e)<0){this.hitT=.8+Tv()*2.4;let e=1-rn.smoothstep(n.y,140,480),r=(t.debris??t.damage*e)*.15+(t.hail??0)*.6;Tv()<r&&this.hurt(2+Tv()*4.5)}t.wall>.6&&Tv()<e*.045&&(this.zap=1,this.hurt(6),this.audio.thunder(60,!0),this.radio(`struck`));let i=this.hull<18?2:+(this.hull<46);for(let e=0;e<i;e++){let t=[0,2][e];this.engines[t]&&(this.engines[t]=0,this.audio.thump(1.6),this.ui.radio(e?`Second engine gone. Nurse her out of there.`:`Engine one is out. She will pull left. Fly through it.`,5))}if(this.hull<=0&&(this.phase=`lost`,this.lostT=0,this.won=!1,this.result(!1)),(this.smokeT-=e)<0&&this.hull<72){this.smokeT=.045+this.hull*9e-4;let e=n.heading,t=-7.7*Math.cos(n.bank),r=Math.cos(e),i=Math.sin(e),a=!this.engines[0];this.fx.puff({x:n.x+t*r-4*i,y:n.y+.4-t*Math.sin(-n.bank)*-1,z:n.z+t*i+4*r},{x:i*20,y:1,z:-r*20},a?5:2.6,a?2.2:1.1,a?[.05,.05,.055]:[.3,.31,.32])}}wreck(e){let{W:t,flight:n,env:r,fx:i,city:a,storm:o}=this;r.uTime.value;let s=Math.sin(n.heading),c=-Math.cos(n.heading),l=(e,t,r)=>{let i=n.heading+(Tv()-.5)*r,a=e+Tv()*(t-e);return[n.x+Math.sin(i)*a,n.z-Math.cos(i)*a]};if((this.burstT-=e)<0){this.burstT=ey(1.1,.1,this.near)*(.5+Tv());let e=a.sites,t=null,r=1e9;for(let i=0;i<70;i++){let i=e[Tv()*e.length|0],a=i[0]-n.x,o=i[1]-n.z,l=Math.hypot(a,o),u=(a*s+o*c)/l,d=-(i[4]*a+i[5]*o)/l;if(l<180||l>1300||u<.72||d<.05)continue;let f=l*(1.6-u)-d*200;f<r&&(r=f,t=i)}if(t&&Tv()<.25+this.near){let e=ey(t[2],t[3],.3+Tv()*.7);i.burst(t[0]+t[4],e,t[1]+t[5],t[4],t[5],10+Tv()*22,8+Tv()*26),i.puff({x:t[0]+t[4]*4,y:e,z:t[1]+t[5]*4},{x:t[4]*10,y:2,z:t[5]*10},9+Tv()*10,3.5,[.32,.31,.29]),this.audio.glass(r)}}if(o.arcs!==0){let t=i.uArc.value,s=i.uArcC.value;if((this.arcT-=e)<0){this.arcT=(o.land>.5?.5:ey(5,1.3,this.near))*(.6+Tv()*.9);for(let e=0;e<14;e++){let e=o.land>.5&&Tv()<.8,r=Tv()*6.28,i=90+Tv()*420,[s,c]=e?[this.core.x+Math.cos(r)*i,this.core.z+Math.sin(r)*i]:l(450,3300,1.5);if(a.glowAt(s,c)>.2){t.set(s,a.groundAt(s,c)+14,c,0),this.arcLife=0,this.arcD=Math.hypot(s-n.x,c-n.z),this.audio.arc(this.arcD);break}}}this.arcLife+=e;let c=this.arcLife,u=0;c<.12?(u=.3,s.set(1,.3,.12)):c<1.9&&(u=Math.exp(-(c-.12)*1.5)*(.45+.55*Math.abs(Math.sin(c*47)*Math.sin(c*19))),s.set(.22,.72,1)),t.w=u,r.uFlash.value[2].set(t.x,t.y+30,t.z,u*3.2),r.uFlashCol.value[2].copy(s)}if((this.sprayT-=e)<0){this.sprayT=.07;let[e,t]=l(60,420,1.3),r=this.sea.shore(e,t);if(n.y<260&&r>25&&(o.waves??0)>3){let n=this.sea.height(e,t);n>1.5+this.sea.level&&i.puff({x:e,y:n+1,z:t},{x:0,y:5,z:0},6+Tv()*10,1.8,[.62,.66,.68])}}}},ny=class{constructor(e,t){Object.assign(this,{x:0,y:0,boost:!1,stage:e,ui:t,id:null,keys:new Set,mouse:null,boostIds:new Set});let n=this.R=50,r=t=>e.rotated?[t.clientY,window.innerWidth-t.clientX]:[t.clientX,t.clientY];e.el.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`){this.usingKeys=!1,e.button===0&&(this.mouseBoost=!0);return}if(e.target.closest?.(`button`))return;if(e.preventDefault(),e.target.closest?.(`#boost`)){this.boostIds.add(e.pointerId);return}if(this.id!==null)return;let[n,i]=r(e);Object.assign(this,{id:e.pointerId,ox:n,oy:i,px:n,py:i}),t.stick(n,i,0,0,!0)}),window.addEventListener(`pointermove`,e=>{let[t,i]=r(e);if(e.pointerType===`mouse`){this.mouse=[t,i],Math.hypot(e.movementX,e.movementY)>2&&(this.usingKeys=!1);return}if(e.pointerId!==this.id)return;this.px=t,this.py=i;let a=t-this.ox,o=i-this.oy,s=Math.hypot(a,o);s>n&&(this.ox=t-a/s*n,this.oy=i-o/s*n)});let i=e=>{e.pointerType===`mouse`&&(this.mouseBoost=!1),this.boostIds.delete(e.pointerId),e.pointerId===this.id&&(this.id=null,t.stick(0,0,0,0,!1))};window.addEventListener(`pointerup`,i,!0),window.addEventListener(`pointercancel`,i,!0),window.addEventListener(`blur`,()=>{this.keys.clear(),this.id=null,this.boostIds.clear(),this.mouseBoost=!1,t.stick(0,0,0,0,!1)}),document.addEventListener(`mouseleave`,()=>{this.mouse=null}),window.addEventListener(`keydown`,e=>{/^(Arrow|Space|Key[WASD])/.test(e.code)&&(e.preventDefault(),this.keys.add(e.code),e.code!==`Space`&&(this.usingKeys=!0))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code));for(let e of[`touchstart`,`touchmove`,`gesturestart`,`contextmenu`])document.addEventListener(e,e=>{e.target.closest?.(`a`)||e.preventDefault()},{passive:!1})}clear(){this.id=null,this.boostIds.clear(),this.mouseBoost=!1,this.ui.stick(0,0,0,0,!1)}update(e){let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n=(e,t)=>Math.abs(e)<t?0:(e-Math.sign(e)*t)/(1-t),r=0,i=0;if(this.id!==null)r=n((this.px-this.ox)/this.R,.04),i=n(-(this.py-this.oy)/this.R,.08),this.ui.stick(this.ox,this.oy,this.px-this.ox,this.py-this.oy,!0);else if(this.usingKeys)r=t(`ArrowRight`,`KeyD`)-t(`ArrowLeft`,`KeyA`),i=t(`ArrowUp`,`KeyW`)-t(`ArrowDown`,`KeyS`);else if(this.mouse){let e=this.stage.h*.42;r=n(Math.max(-1,Math.min(1,(this.mouse[0]-this.stage.w/2)/e)),.08),i=n(Math.max(-1,Math.min(1,-(this.mouse[1]-this.stage.h/2)/e)),.1)}let a=this.usingKeys?1-Math.exp(-e*9):1;this.x+=(r-this.x)*a,this.y+=(i-this.y)*a,this.boost=this.boostIds.size>0||!!this.mouseBoost||this.keys.has(`Space`),this.ui.boost(this.boost)}},ry=3.4,iy=e=>e*e*(3-2*e),ay=[`hero`,`orbit`,`flyby`,`wing`],oy=new J,sy=new J,cy=new J(0,1,0),ly=class{constructor(e,t){Object.assign(this,{flight:e,sea:t,intro:0,shot:-1,t:0,dur:0,fix:new J,seed:0})}open(e){this.intro=e?ry:0,this.shot=-1}get busy(){return this.intro>.25}at(e,t,n,r=oy){let i=this.flight,a=Math.sin(i.heading),o=Math.cos(i.heading);return r.set(i.x+o*e+a*n,i.y+t,i.z+a*e-o*n)}clear(e){let t=this.flight.safety.close(e.x,e.z);e.y=Math.max(e.y,this.sea.height(e.x,e.z)+5,t?t+8:0)}sweep(e,t,n,r,i){if(this.intro<=0)return;this.intro-=r*(i?2.6:1);let a=iy(Math.min(1,Math.max(0,1-this.intro/ry))),o=(1-a)*2.75,s=25+(n.back-25)*a;this.at(Math.sin(o)*s,2.4+(n.up-2.4)*a+Math.sin(a*Math.PI)*4,-Math.cos(o)*s),this.clear(oy);let c=iy(Math.min(1,a*1.05));e.position.lerpVectors(oy,e.position,c**3),sy.set(this.flight.x,this.flight.y+.6,this.flight.z).lerp(t,a*a),e.up.copy(cy),e.lookAt(sy),e.fov=44+(n.fov-44)*a}roll(e,t,n){let r=!1;this.t+=t;let i=this.flight;(this.shot<0||this.t>this.dur)&&(this.shot=(this.shot+1)%ay.length,this.t=0,this.seed=Math.random(),this.dur=[11,9,6.2,8][this.shot],r=!0,this.at(this.seed<.5?24:-24,-5,420,this.fix),this.clear(this.fix));let a=ay[this.shot],o=this.t/this.dur,s=this.seed<.5?1:-1;if(e.up.copy(cy),sy.set(i.x,i.y,i.z),a===`hero`){let t=i.x-n.x,r=i.z-n.z,a=Math.hypot(t,r)||1,c=Math.atan2(t,r)+s*(.34-.2*o),l=40+8*o;oy.set(i.x+Math.sin(c)*l,i.y-3.5+6*o,i.z+Math.cos(c)*l),sy.set(i.x-t/a*70,i.y+13,i.z-r/a*70),e.fov=52}else if(a===`orbit`){let t=this.seed*6.28+o*1.7*s;this.at(Math.sin(t)*31,5+5*Math.sin(o*3.1),Math.cos(t)*31),e.fov=50}else if(a===`flyby`){oy.copy(this.fix);let t=oy.distanceTo(sy);e.fov=rn.clamp(3e3/t,9,62)}else this.at(s*(15-2*o),1.7,9-6*o),this.at(s*-2,.5,-9,sy),e.fov=58;return this.clear(oy),e.position.copy(oy),e.lookAt(sy),e.rotateY(.0042*e.fov),r}},uy=[0,2,3,5,7,8,10],dy=e=>440*2**((e-69)/12),fy=(e,t)=>e+12*Math.floor(t/7)+uy[(t%7+7)%7],py={heroic:{chords:[0,5,2,6],lead:[[[4,6],[4,2],[7,4],[6,4]],[[5,6],[4,2],[2,8]],[[4,6],[4,2],[6,4],[8,4]],[[8,6],[6,2],[8,8]],[[7,6],[8,2],[9,4],[7,4]],[[9,6],[8,2],[7,8]],[[9,6],[11,2],[9,4],[8,4]],[[8,6],[6,2],[8,8]]]},soaring:{chords:[0,2,6,5],lead:[[[2,4],[4,4],[7,8]],[[6,6],[4,2],[4,8]],[[3,4],[6,4],[8,8]],[[7,6],[5,2],[5,8]],[[9,4],[7,4],[9,4],[11,4]],[[11,6],[9,2],[9,8]],[[8,6],[10,2],[8,4],[6,4]],[[7,6],[9,2],[12,8]]]},driving:{chords:[0,0,5,6],lead:[[[7,3],[7,3],[6,2],[7,4],[4,4]],[[7,3],[7,3],[9,2],[8,4],[7,4]],[[9,3],[9,3],[7,2],[5,8]],[[8,3],[8,3],[10,2],[8,8]],[[11,3],[9,3],[7,2],[9,4],[7,4]],[[11,3],[9,3],[7,2],[4,8]],[[12,3],[9,3],[7,2],[9,8]],[[10,3],[8,3],[6,2],[8,8]]]}},my={hurricane:{root:50,bpm:146,tune:`heroic`},tornado:{root:52,bpm:156,tune:`driving`},blizzard:{root:54,bpm:138,tune:`soaring`},dust:{root:48,bpm:148,tune:`driving`},derecho:{root:45,bpm:152,tune:`heroic`},supercell:{root:55,bpm:150,tune:`soaring`}},hy=`x.xxx.xxx.xxx.xx`,gy=[0,2,4,7,4,2,9,7,0,2,4,7,11,9,7,4],_y=`x...x...x...x...`,vy=`x..xx...x.x.x..x`,yy=class{constructor(e,t,n,r=!1){Object.assign(this,{c:e,noise:n,level:.3,bar:0,step:0,next:0,theme:my.hurricane,want:null,L:.3});let i=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.bus=e.createGain(),this.bus.gain.value=0;let a=e.createBiquadFilter(),o=e.createBiquadFilter();a.type=`highpass`,a.frequency.value=r?115:34,o.type=`highshelf`,o.frequency.value=2200,o.gain.value=4,this.bus.connect(a).connect(o).connect(t),this.pump=i(1,this.bus);let s=e.sampleRate*1.6|0,c=e.createBuffer(2,s,e.sampleRate);for(let e=0;e<2;e++){let t=c.getChannelData(e);for(let e=0;e<s;e++)t[e]=(Math.random()*2-1)*(1-e/s)**3.2}let l=e.createConvolver();l.buffer=c,l.connect(i(.32,this.bus)),this.send=i(.5,l),this.echo=e.createDelay(1),this.echo.delayTime.value=.3;let u=i(.34,this.echo);this.echo.connect(u),this.echo.connect(i(.5,this.pump)),this.echo.connect(this.send);let d=e.createWaveShaper(),f=new Float32Array(1024);for(let e=0;e<1024;e++)f[e]=Math.tanh((e/511.5-1)*7);d.curve=f;let p=e.createBiquadFilter(),m=e.createBiquadFilter();p.type=`lowpass`,p.frequency.value=3400,m.type=`highpass`,m.frequency.value=130,d.connect(p).connect(m).connect(i(.2,this.pump)),this.gtr=d}volume(e,t=.5){this.bus.gain.setTargetAtTime(e,this.c.currentTime,t)}play(e){let t=my[e]??my.hurricane;t!==this.theme&&(this.want=t)}restart(){this.bar=this.step=0,this.next=Math.max(this.next,this.c.currentTime+.05),this.want&&=(this.theme=this.want,null)}osc(e,t,n,r,i,a,{a:o=.005,r:s=.08,det:c=0,cut:l=0,cut2:u=0,q:d=1}={}){let f=this.c,p=f.createOscillator(),m=f.createGain();if(p.type=e,p.frequency.setValueAtTime(t,n),p.detune.value=c,m.gain.setValueAtTime(0,n),m.gain.linearRampToValueAtTime(i,n+o),m.gain.setValueAtTime(i,n+Math.max(o,r-s)),m.gain.linearRampToValueAtTime(0,n+r+s),l){let e=f.createBiquadFilter();e.type=`lowpass`,e.Q.value=d,e.frequency.setValueAtTime(l,n),e.frequency.exponentialRampToValueAtTime(u||l,n+r),p.connect(e).connect(m)}else p.connect(m);for(let e of[].concat(a))m.connect(e);return p.start(n),p.stop(n+r+s+.02),p}hiss(e,t,n,r,i,a=this.bus){let o=this.c,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();return s.buffer=this.noise,c.type=e,c.frequency.value=t,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(6e-4,n+r),s.connect(c).connect(l).connect(a),s.start(n,Math.random()),s.stop(n+r+.02),c}kick(e,t=1){this.osc(`sine`,170,e,.16,.36*t,this.bus,{a:.001,r:.1}).frequency.exponentialRampToValueAtTime(46,e+.11),this.hiss(`highpass`,2600,e,.03,.34*t),this.hiss(`bandpass`,1100,e,.03,.3*t);let n=this.pump.gain;n.setValueAtTime(.42,e),n.linearRampToValueAtTime(1,e+.2)}snare(e,t=1){this.hiss(`bandpass`,1900,e,.2,.8*t),this.hiss(`highpass`,5200,e,.14,.42*t),this.osc(`triangle`,210,e,.07,.26*t,this.bus,{a:.001}).frequency.exponentialRampToValueAtTime(140,e+.07),this.hiss(`bandpass`,1500,e,.1,.22*t,this.send)}tom(e,t,n){this.osc(`sine`,t,e,.2,.42*n,[this.bus,this.send],{a:.001,r:.1}).frequency.exponentialRampToValueAtTime(t*.55,e+.2)}update(e,t=.35){this.level=e;let n=this.c.currentTime;for(this.next<n&&(this.next=n+.06);this.next<n+t;)this.sixteenth(this.next),this.next+=15/this.theme.bpm,++this.step===16&&(this.step=0,this.bar++)}sixteenth(e){let t=this.step;t===0&&(this.was=this.L,this.L=this.level,this.want&&this.bar%2==0&&(this.theme=this.want,this.want=null,this.bar=0),this.echo.delayTime.setTargetAtTime(45/this.theme.bpm,e,.05));let n=this.L,{root:r,bpm:i,tune:a}=this.theme,o=py[a],s=15/i,c=this.bar,l=o.chords[c%4],u=(e,t=0)=>dy(fy(r,e)+t*12),d=this.pump,f=c%8==7&&n>.3;if(t===0&&n>.55&&this.was<.45&&(this.hiss(`highpass`,3500,e,2.4,.4,this.send),this.hiss(`highpass`,5e3,e,1.6,.22),this.osc(`sine`,90,e,.9,.5,this.bus,{a:.002,r:.5}).frequency.exponentialRampToValueAtTime(30,e+.9)),t===0)for(let t of[0,2,4,7])for(let r of[-9,9])this.osc(`sawtooth`,u(l+t),e,s*16,.034+.016*(1-n),[d,this.send],{a:.12,r:.25,det:r,cut:900+n*2200,cut2:1500+n*3e3});if(t%(n<.25?2:1)==0&&this.osc(`square`,u(l+gy[(t+c%2*3)%16],1),e,s*.7,.062+.03*n,[d,this.echo],{a:.003,r:.05,cut:2200+n*4200,cut2:500,q:5}),n>.22){let r=+(t%4==2);(t%2==0||n>.6)&&(this.osc(`sawtooth`,u(l-7+r*7),e,s*.85,.13,d,{a:.003,r:.03,cut:900+n*2200,cut2:300,q:4}),this.osc(`square`,u(l-7+r*7,-1),e,s*.8,.05,d,{a:.003,r:.03,cut:500,cut2:200}))}if(n>.3&&!(f&&t>11)&&(n>.72?vy:_y)[t]===`x`&&this.kick(e),n>.38&&(t===4||t===12)&&!(f&&t>7)&&this.snare(e),n>.34&&(t%4==2&&this.hiss(`highpass`,7500,e,.11,.3),n>.5&&this.hiss(`highpass`,9e3,e,.03,t%2?.11:.2)),f&&(t>=8&&this.snare(e,.4+(t-8)*.07),t>=12&&this.tom(e,[190,160,130,100][t-12],1)),t===0&&c%8==0&&n>.4&&this.hiss(`highpass`,4200,e,1.7,.26),c%8==6&&t===0&&n>.35&&(this.hiss(`bandpass`,500,e,s*32,.001).frequency.exponentialRampToValueAtTime(7e3,e+s*31),this.riser(e,s*32)),n>.58&&hy[t]===`x`)for(let n of[0,4,7])this.osc(`sawtooth`,u(l-7+n),e,s*(t%4==0?1.1:.6),.16,this.gtr,{a:.002,r:.02,det:n});if(n>.45&&(c%16>=8||n>.75)){let r=0;for(let[i,a]of o.lead[c%8]){if(r===t){for(let t of[-11,0,11])this.osc(`sawtooth`,u(i,1),e,s*a*.92,.125,[d,this.echo,this.send],{a:.012,r:.09,det:t,cut:6500,cut2:3600});n>.75&&this.osc(`square`,u(i),e,s*a*.9,.07,d,{a:.01,cut:2400})}r+=a}}if(n>.8&&(t===0||t===6||t===12))for(let t of[0,2,4])this.osc(`sawtooth`,u(l+t),e,s*1.8,.1,[d,this.send],{a:.01,r:.12,cut:3e3,cut2:900})}riser(e,t){let n=this.c,r=n.createBufferSource(),i=n.createBiquadFilter(),a=n.createGain();r.buffer=this.noise,r.loop=!0,i.type=`bandpass`,i.Q.value=2,i.frequency.setValueAtTime(400,e),i.frequency.exponentialRampToValueAtTime(8e3,e+t),a.gain.setValueAtTime(.001,e),a.gain.exponentialRampToValueAtTime(.16,e+t*.97),a.gain.linearRampToValueAtTime(0,e+t),r.connect(i).connect(a).connect(this.bus),r.start(e),r.stop(e+t+.02)}sting(e){let t=this.c.currentTime+.05,n=this.theme.root,r=15/this.theme.bpm;(e?[[0,0],[4,2],[7,4],[9,6],[11,8]]:[[4,0],[2,3],[0,6],[-3,10]]).forEach(([i,a],o,s)=>{for(let c of e?[0,1]:[0])for(let l of[-8,8])this.osc(`sawtooth`,dy(fy(n,i)+(e?0:-12)+c*12),t+a*r,o===s.length-1?1.6:r*2,.07,[this.bus,this.send,this.echo],{a:.008,r:.3,det:l,cut:e?4500:1400,cut2:1200})})}},by=class{constructor(e){this.phone=e;try{this.muted=localStorage.getItem(`eots:mute`)===`1`,this.tuneOff=localStorage.getItem(`eots:music`)===`0`}catch{this.muted=!1}}unlock(){try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}if(!this.track&&this.phone&&!navigator.audioSession){let e=new DataView(new ArrayBuffer(4044)),t=(t,n)=>[...n].forEach((n,r)=>e.setUint8(t+r,n.charCodeAt(0)));t(0,`RIFF`),e.setUint32(4,4036,!0),t(8,`WAVEfmt `),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),t(36,`data`),e.setUint32(40,4e3,!0);for(let t=0;t<4e3;t++)e.setUint8(44+t,128);let n=this.track=document.createElement(`audio`);n.loop=!0,n.setAttribute(`playsinline`,``),n.src=URL.createObjectURL(new Blob([e.buffer],{type:`audio/wav`}))}!this.muted&&this.track?.paused&&this.track.play().catch(()=>{}),this.start();let e=this.ctx;e&&e.state!==`running`&&e.resume().catch(()=>{})}mute(e){this.muted=e;try{localStorage.setItem(`eots:mute`,e?`1`:`0`)}catch{}e?this.track?.pause():this.unlock()}tune(e){this.tuneOff=!e;try{localStorage.setItem(`eots:music`,e?`1`:`0`)}catch{}e&&this.unlock()}start(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;t.resume?.();let n=this.out=t.createDynamicsCompressor();this.master=t.createGain(),this.master.gain.value=0,this.tone=t.createBiquadFilter(),this.tone.type=`lowpass`,this.tone.frequency.value=16e3;let r=this.mix=t.createDynamicsCompressor();if(r.threshold.value=-5,r.knee.value=2,r.ratio.value=20,r.attack.value=.002,r.release.value=.12,r.connect(this.master),this.phone){let e=t.createBiquadFilter(),n=t.createBiquadFilter();e.type=`highpass`,e.frequency.value=130,n.type=`highshelf`,n.frequency.value=420,n.gain.value=7,this.tone.connect(e).connect(n).connect(r)}else this.tone.connect(r);this.duck=t.createGain(),n.connect(this.duck).connect(this.tone),this.master.connect(t.destination);let i=t.sampleRate*3,a=this.noise=t.createBuffer(1,i,t.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=Math.random()*2-1;let s=(e,r,i,o)=>{let s=t.createBufferSource();s.buffer=a,s.loop=!0;let c=t.createBiquadFilter();c.type=e,c.frequency.value=r,c.Q.value=i;let l=t.createGain();return l.gain.value=o,s.connect(c).connect(l).connect(n),s.start(0,Math.random()*2),{F:c,G:l}};this.wind=s(`bandpass`,420,.6,.16),this.rain=s(`highpass`,3200,.4,.035),this.rumble=s(`lowpass`,95,.8,.5),this.howl=[s(`bandpass`,310,14,0),s(`bandpass`,470,18,0)],this.eng=[];let c=this.engGain=t.createGain(),l=this.engF=t.createBiquadFilter();l.type=`lowpass`,l.frequency.value=330,c.gain.value=.15,l.connect(c).connect(n);for(let[e,n]of[[68,`sawtooth`],[68.7,`sawtooth`],[136.4,`triangle`],[34.1,`sine`]]){let r=t.createOscillator();r.type=n,r.frequency.value=e;let i=t.createGain();i.gain.value=n===`sine`?.8:.33,r.connect(i).connect(l),r.start(),this.eng.push([r,e])}this.rasp=t.createBiquadFilter(),this.rasp.type=`bandpass`,this.rasp.frequency.value=720,this.rasp.Q.value=.7,this.raspG=t.createGain(),this.raspG.gain.value=0,this.rasp.connect(this.raspG).connect(n);for(let e of[204.3,206.1,273.2,409.7]){let n=t.createOscillator();n.type=`sawtooth`,n.frequency.value=e;let r=t.createGain();r.gain.value=.25,n.connect(r).connect(this.rasp),n.start(),this.eng.push([n,e])}this.music=new yy(t,r,this.noise,this.phone),this.alarm=t.createOscillator(),this.alarm.type=`square`,this.alarm.frequency.value=860,this.alarmG=t.createGain(),this.alarmG.gain.value=0,this.alarm.connect(this.alarmG).connect(n),this.alarm.start()}update(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=(e,n,r=.18)=>e.setTargetAtTime(n,t,r),r=Math.min(1,e.wind/78),i=(4-e.engines)*.06;for(let[t,r]of this.eng)n(t.frequency,r*(1+e.boost*.2-i));n(this.engF.frequency,420+e.boost*520),n(this.raspG.gain,(.1+e.boost*.12)*e.live),n(this.rasp.frequency,680+e.boost*520),n(this.engGain.gain,(.14+e.boost*.07)*e.live),n(this.wind.F.frequency,380+e.speed01*620+r*350),n(this.wind.G.gain,.15+e.speed01*.22+r*.32+Math.abs(e.turn)*.09),n(this.rain.G.gain,.008+e.rain*.075+(e.surf??0)*.06),n(this.rumble.G.gain,.3+r*.7+(e.surf??0)*1.1),this.howl.forEach((e,i)=>{n(e.G.gain,r*r*1.5*(.6+.4*Math.sin(t*(.7+i*.5)))),n(e.F.frequency,(i?470:310)*(1+.22*Math.sin(t*(.43+i*.3))+r*.3))}),n(this.tone.frequency,e.eye>.5?2600:16e3,.8),n(this.master.gain,this.muted?0:e.eye>.5?.42:.8,this.muted?.04:.8),n(this.duck.gain,this.tuneOff?1:.68,.5);let a=this.music;a.volume(this.tuneOff||this.muted?0:e.score??.8,.35),!this.tuneOff&&!this.muted&&this.ctx.state===`running`&&a.update(e.level??.3),n(this.alarmG.gain,e.hull<25&&e.live&&t%1.1<.16?.035:0,.01)}hit(e,t,n,r,i,a=0){let o=this.ctx;if(!o||o.state!==`running`)return;let s=o.currentTime+a,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=this.noise,c.loop=!0,l.type=e,l.frequency.setValueAtTime(t,s),l.frequency.exponentialRampToValueAtTime(n,s+r),u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(i,s+.008),u.gain.exponentialRampToValueAtTime(5e-4,s+r),c.connect(l).connect(u).connect(this.out),c.start(s,Math.random()*2),c.stop(s+r+.05)}thump(e){this.hit(`lowpass`,700,50,.5,.9*Math.min(1.5,e)),this.hit(`bandpass`,2400,900,.12,.25*e)}glass(e){let t=Math.max(0,1-e/1500)*.22;t>.02&&(this.hit(`highpass`,4200,6500,.5,t,e/900),this.hit(`lowpass`,300,60,.7,t*2,e/900))}arc(e){let t=Math.max(.08,1-e/3500);this.hit(`lowpass`,420,45,1.6,t*.9,e/700),this.hit(`bandpass`,1900,1200,.9,t*.12,e/700)}crash(e){let t=Math.max(0,1-e/1800);t>.05&&(this.ctx?.currentTime??0)>(this.crashT??0)&&(this.crashT=this.ctx.currentTime+.35,this.hit(`lowpass`,900,90,2.4,t*.8,e/700),this.hit(`highpass`,1800,900,1.8,t*.12,e/700+.1))}chime(e=0){let t=this.ctx;t&&t.state===`running`&&[0,1].forEach(n=>{let r=t.createOscillator(),i=t.createGain(),a=t.currentTime+n*.09;r.type=`sine`,r.frequency.value=(n?990:660)*(1+e*.12),i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.07,a+.01),i.gain.exponentialRampToValueAtTime(4e-4,a+.5),r.connect(i).connect(this.out),r.start(a),r.stop(a+.55)})}tone1(e,t,n,r,i,a){let o=this.ctx;if(!o||o.state!==`running`)return;let s=o.createOscillator(),c=o.createGain(),l=o.currentTime+n;s.type=e,s.frequency.setValueAtTime(t,l),a&&s.frequency.exponentialRampToValueAtTime(a,l+r),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(i,l+.006),c.gain.exponentialRampToValueAtTime(4e-4,l+r),s.connect(c).connect(this.mix),s.start(l),s.stop(l+r+.02)}key(e){return 440*2**((fy((this.music?.theme.root??50)+24,e)-69)/12)}pluck(e){let t=[0,2,4,6,7,9,11,13,14,16,18][Math.min(10,e)];this.tone1(`triangle`,this.key(t),0,.34,.2),this.tone1(`sine`,this.key(t)*2,0,.2,.09)}ring(e){for(let[t,n]of(e?[0,4,7,11]:[0,2]).entries())this.tone1(`triangle`,this.key(n),t*.055,.5,.17);this.hit(`highpass`,5e3,9e3,.5,.16)}surge(){this.tone1(`sawtooth`,this.key(-7),0,.9,.13,this.key(7)),this.hit(`bandpass`,400,6e3,.9,.4);for(let[e,t]of[0,4,7].entries())this.tone1(`square`,this.key(t),.5+e*.06,.5,.06)}whoosh(){this.hit(`bandpass`,1600,260,.5,.55)}shutter(){this.hit(`highpass`,3500,3e3,.035,.4),this.hit(`highpass`,2500,2200,.05,.35,.07)}squelch(){this.hit(`bandpass`,2100,2300,.09,.16),this.hit(`bandpass`,1500,1500,.05,.12,.13)}release(){this.hit(`bandpass`,900,300,.22,.5),this.hit(`highpass`,2500,1200,.9,.2,.15)}thunder(e,t){let n=this.ctx;if(!n||n.state!==`running`)return;let r=n.currentTime+Math.min(e/343,11),i=Math.max(0,1-e/4500),a=3+Math.random()*3.5,o=n.createBufferSource();o.buffer=this.noise,o.loop=!0;let s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.setValueAtTime(120+i*i*2600,r),s.frequency.exponentialRampToValueAtTime(65,r+.5+a*.5);let c=n.createGain(),l=(t?1.5:.85)*(.3+i*.9);c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(l,r+.03+(1-i)*.35);for(let e=.4;e<a;e+=.35+Math.random()*.4)c.gain.linearRampToValueAtTime(l*(.25+Math.random()*.7)*(1-e/a),r+e);c.gain.linearRampToValueAtTime(1e-4,r+a),o.connect(s).connect(c).connect(this.out),o.start(r,Math.random()*2),o.stop(r+a+.1)}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume().catch(()=>{})),e?this.track?.pause():this.muted||this.track?.play().catch(()=>{})}},xy={ultra:{name:`Ultra`,msaa:4,volScale:.5,cloudSteps:44,hazeSteps:14,rain:13e3,streetLights:1,cityFar:9500,chop:17,water:[220,150],props:1.5,reach:1,debris:520,bursts:22,puffs:260,funnelSteps:30,scale:[.6,1.5],start:1.15,budget:[17.6,21]},mobile:{name:`Mobile`,msaa:2,volScale:.34,cloudSteps:22,hazeSteps:9,rain:5200,streetLights:.7,cityFar:7e3,chop:11,water:[120,96],props:1,reach:1,debris:220,bursts:12,puffs:130,funnelSteps:18,scale:[.75,1.7],start:1.25,budget:[19,37]}},Sy=[[1,1,1],[.78,.75,.85],[.6,.5,.72],[.45,.35,.6]],Cy=class{constructor(e,t){Object.assign(this,{q:e,apply:t,sum:0,n:0,hold:2,fps:0})}tick(e){if(e>250||(this.sum+=e,this.n++,this.sum<900))return;let t=this.sum/this.n,[n,r]=this.q.budget,[i,a]=this.q.scale;if(this.fps=Math.round(1e3/t),this.sum=this.n=0,this.hold-->0)return;let o=Math.min(a,window.devicePixelRatio||1),s=this.q.ratio,c=this.q.strain??0;if(t>r&&s<=i+.01&&c<3)return this.load(c+1);if(t<n&&c>(this.floor??0))return this.load(c-1);t>r&&s>i?(s=Math.max(i,s*.87),this.ceil=s*1.05):t<n&&s<Math.min(o,this.ceil??9)&&(s=Math.min(o,s*1.06)),Math.abs(s-this.q.ratio)>.01&&(this.q.ratio=s,this.hold=2,this.apply())}load(e){e>this.q.strain&&(this.climbs=(this.climbs??0)+1),this.climbs>3&&(this.floor=Math.max(this.floor??0,e)),this.q.strain=e,[this.q.farK,this.q.reachK,this.q.volK]=Sy[e],this.hold=3,this.apply()}},Q=e=>document.querySelector(e),wy=e=>Math.round(e).toLocaleString(`en-US`),Ty=(e=[0,0,0])=>new J(...e),Ey=`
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
`,e2=`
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
`,t2={blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,transparent:!0,depthWrite:!1},n2=g,r2=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,i2=new X(new dd(2,2));i2.frustumCulled=!1;var a2=new fi().add(i2),o2=new np;function s2(e={}){return new wn(4,4,{type:n2,format:w,depthBuffer:!1,minFilter:o,magFilter:o,...e})}function c2(e,t,n={}){return new xd({uniforms:e,vertexShader:r2,fragmentShader:t,depthTest:!1,depthWrite:!1,...n})}var l2=class{constructor(e,t,n,r,i){Object.assign(this,{renderer:e,env:t,quality:r,shared:i,frame:0});let a=gl;this.world=s2({depthBuffer:!0,samples:r.msaa,minFilter:a,magFilter:a}),this.vol=s2({minFilter:a,magFilter:a}),this.hist=[s2(),s2()],this.hdr=s2({depthBuffer:!0,samples:r.msaa}),this.mirror=s2(),this.bloom=[s2(),s2(),s2(),s2()],this.up=[s2(),s2(),s2()],i.uMirror.value=this.mirror.texture;let o={uInvProj:{value:new er},uCamRot:{value:new er},uPrevVP:i.uPrevVP,uFrame:{value:0},uRes:{value:new q},uLow:{value:new q}};this.cam=o;let s=`uniform mat4 uInvProj,uCamRot; vec3 rayDir(vec2 uv){ vec4 v=uInvProj*vec4(uv*2.-1.,1.,1.); return normalize((uCamRot*vec4(v.xyz/v.w,0.)).xyz); }`;this.RAY=s,this.setStorm(n),this.mResolve=c2({...o,uCam:t.uCam,uNow:{value:this.vol.texture},uHist:{value:null},uWorld:{value:this.world.texture},uKeep:{value:0}},`
      ${s} varying vec2 vUv; uniform sampler2D uNow,uHist,uWorld; uniform mat4 uPrevVP; uniform vec3 uCam; uniform vec2 uLow; uniform float uKeep;
      void main(){
        vec4 c=texture2D(uNow,vUv), m=vec4(0.), s=vec4(0.);
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 q=texture2D(uNow,vUv+vec2(x,y)/uLow); m+=q; s+=q*q; }
        m/=9.; s=sqrt(max(s/9.-m*m,0.));
        float D=texture2D(uWorld,vUv).a; D=D<4500.?D:4500.; vec4 q=uPrevVP*vec4(uCam+rayDir(vUv)*D,1.); vec2 uv=q.xy/q.w*.5+.5;
        float ok=uKeep*step(0.,q.w)*step(abs(uv.x-.5),.5)*step(abs(uv.y-.5),.5);
        vec4 h=clamp(texture2D(uHist,uv),m-s*1.4-.002,m+s*1.4+.002);
        vec4 o=mix(mix(c,m,.6),h,ok); if(!(o.r+o.g+o.b+o.a<1e4)) o=c.r+c.g+c.b+c.a<1e4?c:vec4(0.,0.,0.,1.); gl_FragColor=o;
      }`),this.mComp=c2({...t,...o,uWorld:{value:this.world.texture},uVol:{value:null}},`
      ${Ey} ${s} varying vec2 vUv; uniform sampler2D uWorld,uVol; uniform vec2 uLow;
      void main(){
        vec4 w=texture2D(uWorld,vUv); vec3 rd=rayDir(vUv);
        vec3 bg=w.a>50000.?skyFar(rd):w.rgb; if(uClear>.01&&w.a<50000.) bg=mix(bg,skyFar(normalize(vec3(rd.x,.012,rd.z))),smoothstep(6500.,15500.,w.a)*smoothstep(0.,.3,uClear)); // clear air still swallows the far edge of the map
        // depth-aware upscale so haze does not bleed around towers
        vec2 g=vUv*uLow-.5, i=floor(g), f=g-i; vec4 s=vec4(0.); float k=0.;
        for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 o=vec2(x,y), uv=(i+o+.5)/uLow; float d=texture2D(uWorld,uv).a;
          float b=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)+.002, r=b/(.03+abs(d-w.a)/max(w.a,1.)); s+=texture2D(uVol,uv)*r; k+=r; }
        s/=k; vec3 o=bg*s.a+s.rgb; if(!(o.r+o.g+o.b<1e4)) o=haze(rd); gl_FragColor=vec4(max(o,0.),1.);
      }`),this.mDown=c2({uTex:{value:null},uPx:{value:new q},uFirst:{value:0}},`
      varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 t(vec2 o){ vec3 c=min(texture2D(uTex,vUv+o*uPx).rgb,vec3(30.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(l-.62,0.)/max(l,1e-4); c/=1.+l*.12; } return c; }
      void main(){ gl_FragColor=vec4(t(vec2(0.))*.25+(t(vec2(-1.5,-1.5))+t(vec2(1.5,-1.5))+t(vec2(-1.5,1.5))+t(vec2(1.5,1.5)))*.1875,1.); }`),this.mUp=c2({uTex:{value:null},uAdd:{value:null},uPx:{value:new q}},`
      varying vec2 vUv; uniform sampler2D uTex,uAdd; uniform vec2 uPx;
      void main(){ vec3 s=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=texture2D(uTex,vUv+vec2(x,y)*uPx).rgb*(2.-abs(float(x)))*(2.-abs(float(y)))/16.; gl_FragColor=vec4(s*1.15+texture2D(uAdd,vUv).rgb,1.); }`),this.mCopy=c2({uTex:{value:null}},`varying vec2 vUv; uniform sampler2D uTex; void main(){ gl_FragColor=min(texture2D(uTex,vUv),vec4(20.)); }`),this.mFinal=c2({uTex:{value:this.hdr.texture},uBloom:{value:this.up[0].texture},uTime:t.uTime,uAspect:{value:2},uWet:{value:1},uSpeed:{value:0},uFade:{value:0},uExpo:{value:1},uCrack:{value:0},uHurt:{value:0},uStatic:{value:0},uKind:{value:0},uFrost:{value:0},uNoise2:t.uNoise2},`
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
      }`),this.prevVP=new er}setStorm(e){let{env:t,cam:n,quality:r,RAY:i}=this,a=e=>e.toFixed(4);this.mVol?.dispose(),this.mVol=c2({...t,...n,uWorld:{value:this.world.texture}},`
      ${Ey} ${i}
      varying vec2 vUv; uniform sampler2D uWorld; uniform float uFrame;
      const float CB=${a(e.cloudBase)}, CT=${a(e.cloudTop)}, DEN=${a(e.cloudDensity)}, LO=${a(e.cloudFloor??e.cloudBase-280)};
      uniform sampler3D uNoise3;
      ${e.glsl}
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
      }`,{defines:{CLOUD_STEPS:r.cloudSteps,HAZE_STEPS:r.hazeSteps,RANGE:a(e.cloudRange??6500),...e.funnel?{FUNNEL:a(e.funnel),FUNNEL_STEPS:r.funnelSteps}:{},AIR:a(e.cloudAir??1),...e.shade?{SHADE:1}:{},...e.wallMode?{WALL:1}:{},...e.dustTint?{DUST:`vec3(${e.dustTint.map(a)})`}:{},...e.tint?{TINT:`vec3(${e.tint.map(a)})`}:{}}}),this.frame=0}setSize(e,t){this.w=e,this.h=t,this.world.setSize(e,t),this.hdr.setSize(e,t);let n=Math.max(8,Math.round(e*this.quality.volScale*(this.quality.volK??1))),r=Math.max(8,Math.round(t*this.quality.volScale*(this.quality.volK??1)));this.vol.setSize(n,r),this.hist.forEach(e=>e.setSize(n,r)),this.cam.uRes.value.set(e,t),this.cam.uLow.value.set(n,r),this.mirror.setSize(Math.max(8,e>>2),Math.max(8,t>>2)),this.bloom.forEach((n,r)=>n.setSize(Math.max(4,e>>r+1),Math.max(4,t>>r+1))),this.up.forEach((n,r)=>n.setSize(Math.max(4,e>>r+1),Math.max(4,t>>r+1))),this.mFinal.uniforms.uAspect.value=e/t,this.frame=0}blit(e,t){i2.material=e,this.renderer.setRenderTarget(t),this.renderer.render(a2,o2)}render(e,t,n){let r=this.renderer,i=this.cam;i.uInvProj.value.copy(n.projectionMatrixInverse),i.uCamRot.value.extractRotation(n.matrixWorld),i.uFrame.value=this.frame%64,r.autoClear=!1,r.setRenderTarget(this.world),r.setClearColor(0,1),r.clear(),this.mSky??=c2({},`void main(){ gl_FragColor=vec4(0.,0.,0.,60000.); }`),this.blit(this.mSky,this.world),r.render(e,n),this.blit(this.mVol,this.vol);let a=this.hist[this.frame&1],o=this.hist[this.frame+1&1];this.mResolve.uniforms.uHist.value=o.texture,this.mResolve.uniforms.uKeep.value=this.frame?.88:0,this.blit(this.mResolve,a),r.setRenderTarget(this.hdr),r.clear(),this.mComp.uniforms.uVol.value=a.texture,this.blit(this.mComp,this.hdr),this.mCopy.uniforms.uTex.value=this.hdr.texture,this.blit(this.mCopy,this.mirror),r.setRenderTarget(this.hdr),r.render(t,n);let s=this.hdr,c=this.mDown.uniforms;this.bloom.forEach((e,t)=>{c.uTex.value=s.texture,c.uPx.value.set(1/s.width,1/s.height),c.uFirst.value=+!t,this.blit(this.mDown,e),s=e});for(let e=2;e>=0;e--){let t=this.mUp.uniforms,n=e===2?this.bloom[3]:this.up[e+1];t.uTex.value=n.texture,t.uAdd.value=this.bloom[e].texture,t.uPx.value.set(1/n.width,1/n.height),this.blit(this.mUp,this.up[e])}this.blit(this.mFinal,null),this.shared.uPrevVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.frame++}},u2=`
${Ey}
varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; // vInfo: wall length, seed, style
varying float vTop;

// Windows that keep sparkling at any distance: pick a cell size close to one pixel and blend between two sizes.
vec3 litCells(vec2 cell, float seed, float style, vec2 px){
  float lod=max(0.,log2(max(px.x,px.y)*2.7)); float l0=floor(lod), k=lod-l0;
  vec3 sum=vec3(0.);
  for(int i=0;i<2;i++){
    float s=exp2(l0+float(i)); vec2 id=floor(cell/s);
    float r=hash31(vec3(id,seed+s)), q=hash31(vec3(id.yx+7.,seed*1.7+s));
    float fl=hash21(vec2(id.y,seed+3.1));
    float zone=hash31(vec3(floor(id/vec2(5.,4.)),seed+13.+s));
    float share=mix(.15*(.35+1.3*zone),.42*step(.68,fl)*step(.25,zone)+.03,step(.5,style))*mix(.35,1.35,hash11(seed*.37));
    float on=l0+float(i)<.5?step(1.-share,r):share*(.25+1.5*r*r*1.3);
    vec3 warm=mix(vec3(1.,.56,.25),vec3(1.,.74,.47),q), cool=mix(vec3(1.,.88,.70),vec3(.80,.89,1.),q*q);
    vec3 c=mix(warm,cool,step(mix(.86,.45,step(.5,style)),hash21(vec2(seed,id.y*.13+q))));
    sum+=c*on*(.25+1.1*q*q)*(i==0?1.-k:k);
  }
  return sum;
}
void main(){
  vec3 V=uCam-vP; float d=length(V); V/=d;
  vec3 N=normalize(vN);
  if(dot(N,V)<0.) N=-N;
  float seed=vInfo.y, style=vInfo.z;
  bool roof=vInfo.x<=0.;
  float h1=hash11(seed*.71), h2=hash11(seed*1.93+4.);
  vec3 brick=mix(vec3(.19,.115,.08),vec3(.27,.235,.19),h1); brick=mix(brick,vec3(.16,.155,.15),step(.7,h2));
  float h3=hash11(seed*3.31+1.), day=smoothstep(.36,.78,dot(uHazeWarm+uCloudLight,vec3(.3333))), day0=max(day,uClear);
  brick=mix(brick,vec3(.31,.285,.24),step(.62,h3)*step(h2,.7)); brick=mix(brick,vec3(.23,.10,.065),step(h3,.2)); brick=mix(brick,vec3(.36,.35,.33),step(.93,h3));
  vec3 curtain=h3<.3?vec3(.035,.055,.07):h3<.55?vec3(.04,.062,.058):h3<.8?vec3(.022,.022,.024):vec3(.075,.06,.045);
  vec3 alb=style>.5?curtain*(.7+.6*h1):brick;
  vec3 em=vec3(0.); float glass=style>.5?1.:0.;
  float street=exp(-max(vUV.y,0.)/20.), glow=cityGlow(vP.xz);
  if(roof){
    vec4 rn=texture2D(uNoise2,vP.xz/46.+seed*.13); alb=mix(vec3(.055,.056,.06),h1>.72?vec3(.21,.205,.19):vec3(.10,.095,.09),h2)*(.55+.9*rn.a);
    if(d<2600.&&N.y>.9){ vec2 rp=mat2(.8746,.4848,-.4848,.8746)*vP.xz, rc=rp/8.5, ri=floor(rc), rf=fract(rc)-.5; float r0=hash21(ri+seed), near=smoothstep(2600.,1200.,d);
      vec2 hs=vec2(.16+.2*fract(r0*17.),.14+.2*fract(r0*31.)), o=(vec2(fract(r0*57.),fract(r0*91.))-.5)*.25, e=abs(rf-o)-hs, sh=abs(rf-o-vec2(.14,.1))-hs; float aa=d*.0009/8.5+.01, on=step(.66,r0)*near;
      float box=(1.-smoothstep(-aa,aa,max(e.x,e.y)))*on, shade=(1.-smoothstep(-aa,aa+.05,max(sh.x,sh.y)))*on; alb*=1.-.62*shade*(1.-box); alb=mix(alb,mix(vec3(.20,.21,.215),vec3(.09,.095,.1),step(.5,fract(r0*7.)))*(.8+.4*step(.5,fract(rf.x*14.))),box);
      alb*=1.-.3*near*(1.-smoothstep(0.,.03+aa,abs(fract(rp.x/11.+seed)-.5)))*(1.-box); }
  } else {
    float ww=mix(2.6,1.55,glass)*(.9+.7*h2), fh=mix(3.3,4.05,glass);
    float n=max(1.,floor(vInfo.x/ww)); vec2 cell=vec2(vUV.x/vInfo.x*n,vUV.y/fh);
    vec2 px=fwidth(cell)+1e-4, f=fract(cell);
    vec2 lo=mix(vec2(.27,.24),vec2(.05,.13),glass), hi=mix(vec2(.73,.80),vec2(.95,.97),glass);
    vec2 m=smoothstep(lo-px,lo+px,f)*(1.-smoothstep(hi-px,hi+px,f));
    float fill=(hi.x-lo.x)*(hi.y-lo.y);
    float win=mix(m.x*m.y,fill,clamp(max(px.x,px.y)*1.7-.45,0.,1.));
    float inside=step(0.,vUV.y);
    float sc=scarAt(vP.xz), dm=max(dmgAt(vP.xz),sc)*step(6.,vUV.y), pw=powerAt(vP.xz)*(1.-sc);
    em=litCells(cell,seed,style,px)*win*inside*mix(1.4,.85,glass)*pw;
    // a few battery lamps and torches once the grid is gone
    em+=vec3(1.,.72,.4)*step(.9975,hash31(vec3(floor(cell),seed+9.)))*win*inside*(1.-pw)*.8*step(px.x,.8);
    alb=mix(alb,vec3(.02,.024,.028),win);
    // blown windows: empty dark holes, then whole panels peeled back to slab and insulation
    float sharp=1.-smoothstep(.22,.6,max(px.x,px.y)); float blown=mix(dm*.4,step(hash31(vec3(floor(cell),seed+21.)),dm*.5),sharp)*win; em*=1.-blown*.93; alb=mix(alb,vec3(.006),blown);
    vec2 pq=vec2(vUV.x/19.+seed*.37,vUV.y/26.); float tear=texture2D(uNoise2,pq).a*.6+texture2D(uNoise2,pq*3.3).b*.4;
    float rip=smoothstep(0.,.02,dm*.62-.12-tear*.72+.1*hash11(seed)+sc*.3)*step(24.,vTop);
    if(rip>0.){ float slab=1.-smoothstep(.10,.16+px.y,f.y), stud=1.-smoothstep(.04,.09+px.x,abs(f.x-.5)*.5); vec3 inner=mix(vec3(.012,.011,.01),vec3(.30,.27,.19),stud*.5*step(.3,hash21(floor(cell)+seed))); inner=mix(inner,vec3(.24,.23,.22),slab); alb=mix(alb,inner,rip); em*=1.-rip; blown=max(blown,rip); }
    // stone banding and grime so big walls are not flat
    alb*=.6+.5*texture2D(uNoise2,vec2(vUV.x/37.+seed,vUV.y/90.)).a;
    alb*=1.-.25*(1.-smoothstep(0.,.06+px.y,f.y))*(1.-glass);
    float bay=2.+floor(h1*3.), bf=abs(fract((cell.x+.0)/bay)-.5)*2., bp=px.x*2./bay, solid=1.-win; float pier=smoothstep(.80-bp,.88+bp,bf)*(1.-smoothstep(.25,.9,bp));
    alb*=mix(1.,mix(.80,1.24,pier),solid*(1.-.5*glass)); // piers stand proud and catch light, the bays between sit back
    alb*=mix(1.,.55+.45*smoothstep(0.,.09+px.y,1.-f.y),solid*step(px.y,.5)*(1.-rip)*.6);
    float top=vTop-vUV.y; if(vTop>12.){ alb*=1.+.45*(1.-smoothstep(.9,1.3+px.y*3.,top))*(1.-glass); alb*=1.-.45*smoothstep(1.2,1.5,top)*(1.-smoothstep(1.8,4.2,top))*(1.-glass); }
    float ex=min(vUV.x,vInfo.x-vUV.x); alb*=.78+.22*smoothstep(0.,2.2,ex);
    alb=mix(alb,alb*(.55+.9*hash31(vec3(floor(cell/vec2(1.,1.)),seed+3.))),glass*win*smoothstep(.7,.25,px.x)*.7);
    em*=mix(1.,.34,day); alb=mix(alb,vec3(.115,.092,.068)*(.4+1.2*tear),sc*(.4+.5*exp(-max(vUV.y,0.)/30.)));
    glass=max(glass*.75,win*.95)*(1.-blown);
    // floodlit crowns on some of the tall towers
    float crown=step(170.,vTop)*step(.55,h1)*smoothstep(vTop-26.,vTop-4.,vUV.y);
    em+=mix(vec3(1.,.93,.82),vec3(.6,.8,1.),step(.7,h2))*crown*.3*pw*(1.-.9*day);
    // street and shopfront spill on the lowest floors
    em+=vec3(1.,.60,.29)*street*glow*alb*1.7*pw;
  }
  if(roof){ float sr=scarAt(vP.xz); if(sr>0.){ vec4 k=texture2D(uNoise2,vP.xz/17.); float hole=smoothstep(.42,.55,k.a*.6+k.b*.4+sr*.25-.12)*sr; alb=mix(alb,mix(vec3(.17,.135,.10),vec3(.008),step(.52,k.b))*(.5+k.a),hole); } }
  float ao=roof?1.:mix(.42,1.,smoothstep(-5.,70.,vUV.y));
  vec3 amb=mix(uHazeCold*1.1,uCloudLight*1.25,N.y*.5+.5)*ao;
  vec3 sun=uHazeWarm*max(dot(N,normalize(vec3(uSun.x,.22,uSun.z))),0.)*1.15*ao;
  sun+=uSunCol*uClear*max(dot(N,normalize(uSun+vec3(0.,.12,0.))),0.)*1.5*smoothstep(-10.,120.,vP.y);
  if(uSnow>0.){ float cover=roof?1.:smoothstep(.45,.8,texture2D(uNoise2,vec2(vUV.x,vUV.y)/23.+seed).a)*.55; alb=mix(alb,vec3(.62,.66,.7),cover*uSnow); em*=1.-cover*uSnow*.5; }
  vec3 col=alb*(amb*1.5+sun+flashOn(vP,N)*2.4)+em;
  // wet surfaces mirror the sky
  vec3 R=reflect(-V,N); float fr=mix(.035,.17,glass)+(roof?.35:.75)*pow(1.-max(dot(N,V),0.),5.);
  vec3 sk=skyFar(vec3(R.x,abs(R.y)*.6+.02,R.z)); sk=mix(sk,vec3(dot(sk,vec3(.3,.5,.2))),.62*day0); col+=sk*fr*mix(.55,1.5,glass);
  col+=flashOn(vP,R)*fr*mix(.4,1.4,glass);
  gl_FragColor=safe(col,d);
}`,d2=[[-420,6950,.3,0],[350,7300,1.9,1],[-1500,7500,2.6,3],[-1380,5400,.1,1],[-640,3800,.5,2],[-350,2600,-.3,1],[-560,1650,.2,0],[330,-900,.4,2],[1150,-2300,.5,1],[2080,-3800,.35,2],[-1900,8600,.8,2],[-1350,8250,2.2,0],[-100,8900,2.9,3],[-1750,6250,1.1,2]],f2=e=>e-Math.floor(e),p2=(e,t)=>{let n=f2(e*.1031),r=f2(t*.1031),i=n,a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,f2((n+r)*i)};function m2(e,t,n,r){let[i,a]=d2[e],o=p2(i*4*.13+1.7,a*4*.13+1.7),s=35*Math.min(n*.3,1);return r.x=i+Math.sin(t*.03+o*5)*s,r.z=a+Math.cos(t*.021+o*3)*s,r}function h2(e){let t=[],n=[],r=[];for(let{g:i,c:a,id:o=0}of e){let e=i.index?i.toNonIndexed():i,s=e.attributes.position,c=e.attributes.normal;for(let e=0;e<s.count;e++)t.push(s.getX(e),s.getY(e),s.getZ(e)),n.push(c.getX(e),c.getY(e),c.getZ(e)),r.push(...a,o)}let i=new fp;return i.setAttribute(`position`,new Sa(t,3)),i.setAttribute(`normal`,new Sa(n,3)),i.setAttribute(`aTint`,new Sa(r,4)),i}var $=(e,t,n,r=0,i=0,a=0)=>new nl(e,t,n).translate(r,i,a),g2=(e,t,n,r,i=0,a=0,o=0)=>new il(e,t,n,r).translate(i,a,o),_2=`${Ey} varying vec3 vP,vN; varying vec4 vC; varying float vE;
  void main(){ float d=distance(uCam,vP); vec3 N=normalize(vN); vec3 V=(uCam-vP)/d; if(dot(N,V)<0.) N=-N;
    vec3 amb=mix(uHazeCold,uCloudLight*1.5,N.y*.5+.5)*1.7+uSunCol*uClear*max(dot(N,normalize(uSun+vec3(0.,.12,0.))),0.)*1.3+uHazeWarm*max(dot(N,normalize(vec3(uSun.x,.2,uSun.z))),0.)*.9;
    vec3 alb=mix(vC.rgb,vec3(.6,.64,.68),uSnow*smoothstep(.1,.6,N.y)*.85);
    vec3 col=alb*(amb+flashOn(vP,N)*2.2+vec3(1.,.58,.28)*cityGlow(vP.xz)*powerAt(vP.xz)*.16)+vC.rgb*vE;
    col+=skyFar(reflect(-V,N)*vec3(1.,sign(reflect(-V,N).y),1.))*(.03+.4*pow(1.-max(dot(N,V),0.),5.))*vC.a;
    gl_FragColor=safe(col,d); }`;function v2(e,t,n=``,r={}){return new xd({uniforms:{...e,...r},side:2,vertexShader:`${Ey}${e2}
      attribute vec4 aTint, aI; varying vec3 vP,vN; varying vec4 vC; varying float vE;
      mat3 rotAxis(vec3 a,float t){ float c=cos(t),s=sin(t); vec3 q=a*(1.-c); return mat3(q.x*a.x+c,q.x*a.y+s*a.z,q.x*a.z-s*a.y,q.y*a.x-s*a.z,q.y*a.y+c,q.y*a.z+s*a.x,q.z*a.x+s*a.y,q.z*a.y-s*a.x,q.z*a.z+c); }
      mat3 yaw(float t){ float c=cos(t),s=sin(t); return mat3(c,0.,s,0.,1.,0.,-s,0.,c); }
      vec3 windDir(){ return normalize(vec3(uWind.x,0.,uWind.y)+1e-4); }
      ${n}
      void main(){ vec3 base=aI.xzy*.25, p=position, n=normal; float h=hash21(aI.xy*.13+1.7), dm=dmgAt(base.xz); vC=vec4(aTint.rgb,1.); vE=0.; float id=aTint.w;
        ${t}
        vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:_2})}function y2(e,t,n,r,i,a=30){let o=new Map;for(let t=0;t<e.length;t+=4){let n=Math.floor(e[t]/4/900)+`,`+Math.floor(e[t+1]/4/900);(o.get(n)??o.set(n,[]).get(n)).push(e[t],e[t+1],e[t+2],e[t+3])}let s=[];for(let[e,r]of o){let[o,c]=e.split(`,`).map(e=>(+e+.5)*900),l=new fp;for(let e of[`position`,`normal`,`aTint`])l.setAttribute(e,t.attributes[e]);l.setAttribute(`aI`,new ys(new Int16Array(r),4)),l.instanceCount=r.length/4,l.boundingSphere=new Ea(new J(o,a,c),735);let u=new X(l,n);u.matrixAutoUpdate=!1,i.add(u),s.push({m:u,tx:o,tz:c,n:l.instanceCount})}return{list:s,far:r}}var b2=[[`Brooklyn`,710,5988,.685,.728,486,283,84,41,`stone`],[`Manhattan`,1838,5880,.39,.92,448,221,98,41,`steel`],[`Williamsburg`,3365,5157,.926,.378,488,205,102,41,`steel`],[`Queensboro`,4891,367,.864,.503,360,280,107,40,`truss`],[`George Washington`,5043,-10190,.96,.277,1067,190,184,65,`steel`]],x2=new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]);function S2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ya(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var w2=(e,t)=>{let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=n.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set(t,e*3);return n.setAttribute(`color`,new ya(i,3)),n},T2=(e,t,n,r,i,a,o)=>w2(new nl(e,t,n).translate(r,i,a),o),E2=(e,t,n,r,i,a,o,s)=>w2(new il(e,t,n,r).translate(i,a,o),s),e4=(e,t,n,r,i,a,o,s,c=14)=>w2(new fd(e,c,Math.max(5,c*.6|0)).scale(t,n,r).translate(i,a,o),s),t4=[.2,.12,.065],n4=[.16,.17,.18],r4=[.24,.1,.045],i4={tank:{name:`water tower`,r:8,n:4,make:()=>[E2(3.6,3.6,6,16,0,1.5,0,t4),E2(.15,4,2.4,16,0,5.7,0,n4),...[-1,1].flatMap(e=>[-1,1].map(t=>E2(.2,.2,5,5,e*2.3,-4,t*2.3,r4))),...[0,2,3.6].map(e=>E2(3.68,3.68,.16,16,0,e,0,n4)),T2(5.4,.2,.2,0,-4,2.3,r4),T2(5.4,.2,.2,0,-4,-2.3,r4)]},board:{name:`billboard`,r:11,n:4,make:()=>[T2(18,7.5,.5,0,0,0,[.62,.6,.55]),T2(17,2,.1,0,1.6,.31,[.75,.12,.04]),T2(9,.8,.1,-3.6,-.9,.31,[.05,.06,.08]),T2(6,.8,.1,-5.1,-2.2,.31,[.05,.06,.08]),...[-7,-2.4,2.4,7].map(e=>T2(.3,11,.3,e,-1.5,-.5,n4)),T2(18,.3,1.4,0,-4.1,.6,n4)]},tree:{name:`tree`,r:8,n:6,make:()=>[E2(.35,.7,9,7,0,-2,0,[.09,.06,.035]),...[[0,5,0,3.6],[2.4,3.5,.8,2.6],[-2.3,3.8,-.7,2.7],[.4,3.3,-2.5,2.4],[-.6,3.4,2.4,2.4]].map(([e,t,n,r])=>w2(new ld(r,1).scale(1,.8,1).translate(e,t,n),[.035,.07+r*.008,.02])),e4(1.9,1,.5,1,0,-6.6,0,[.07,.045,.03],9)]},cab:{name:`empty cab`,r:5,n:5,make:()=>[T2(2.4,1,6,0,0,0,[.72,.42,.02]),T2(2.1,.95,3.1,0,.95,-.2,[.03,.04,.05]),T2(2.15,.14,2.8,0,1.46,-.2,[.72,.42,.02]),T2(.7,.35,.4,0,1.7,-.2,[.9,.85,.7]),...[-1,1].flatMap(e=>[-1.9,1.9].map(t=>w2(new il(.5,.5,.35,10).rotateZ(Math.PI/2).translate(e*1.15,-.5,t),[.02,.02,.022]))),T2(2,.3,.05,0,.1,-3.02,[.9,.9,.8]),T2(2,.3,.05,0,.1,3.02,[.6,.02,.01])]},crate:{name:`shipping container`,r:9,n:4,make:()=>[T2(3.6,3.8,13,0,0,0,[.3,.07,.03]),...Array.from({length:12},(e,t)=>T2(3.72,3.5,.35,0,0,-5.9+t*1.07,[.22,.05,.022])),T2(3.3,3.4,.1,0,0,6.55,[.18,.19,.2])]},cart:{name:`hot dog cart`,r:4.5,n:4,make:()=>[T2(3,1.8,1.8,0,0,0,[.5,.52,.54]),E2(.06,.06,3,6,0,2,0,n4),w2(new al(2.5,1.1,8,1).translate(0,3.8,0),[.75,.1,.03]),w2(new al(2.52,.5,8,1,!1).translate(0,4.2,0),[.85,.62,.06]),...[-1,1].map(e=>w2(new il(.55,.55,.15,10).rotateX(Math.PI/2).translate(-.8,-.9,e),[.02,.02,.02]))]},roof:{name:`sheet of roofing`,r:8,n:8,make:()=>Array.from({length:7},(e,t)=>w2(new nl(1.7,.1,9,1,1,5).translate(-5.4+t*1.8,Math.sin(t*1.2)*.9,0),t%2?[.2,.215,.22]:[.15,.16,.165]))},scaffold:{name:`scaffolding`,r:9,n:4,make:()=>[...[-5,0,5].flatMap(e=>[-1.2,1.2].map(t=>E2(.14,.14,11,5,e,0,t,n4))),...[-4,0,4].map(e=>T2(10.6,.2,2.6,0,e,0,t4)),...[-2,2].map(e=>T2(10.6,.14,.14,0,e,1.2,n4)),T2(10.4,3.4,.06,0,2,-1.3,[.02,.13,.09])]}},a4=()=>{let e=[.4,.45,.52],t=[.05,.38,.24],n=[.42,.1,.44],r=[.13,.145,.175],i=[.95,.26,.1];return S2([e4(9,1,.95,1.55,0,0,0,e,26),e4(6.2,1,1.15,1,0,6.2,9.6,t,22),e4(5.8,1.05,.7,1.02,0,2.6,9,n,20),e4(4.6,1,.95,1.05,0,13.2,12.2,e,22),w2(new al(1.5,5,12).rotateX(Math.PI/2+.15).translate(0,12.6,18),[.05,.045,.05]),e4(1.1,1.1,.7,1.1,0,13.8,16.4,[.6,.6,.58],10),...[-1,1].flatMap(t=>[e4(1.25,.5,1,1,t*4.2,14.1,13.6,[.95,.28,.02],12),e4(.7,.5,1,1,t*4.75,14.1,13.7,[0,0,0],10),e4(7.5,.28,.8,1.5,t*8.6,.8,-2,r,18),e4(7,.29,.3,1.42,t*8.8,-1.6,-3.4,e,16),E2(.7,.7,6,8,t*3,-10.6,1,i),...[-1,0,1].map(e=>e4(1,.5,.4,2.2,t*3+e*1.2,-13.4,2.6-Math.abs(e)*.5,i,8))]),e4(5,1.25,.35,1.9,0,1.5,-16,r,16)].map(e=>e))};function o4(e,t,n){let r=new ri,i={...e,uWorld:{value:t},uRes2:n},a=e=>{let t=new Cd(e);return t.onBeforeCompile=e=>{for(let t of[`uWorld`,`uRes2`,`uHazeCold`,`uSigma`])e.uniforms[t]=i[t];e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vDist;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vDist=length(mvPosition.xyz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDist; uniform sampler2D uWorld; uniform vec2 uRes2; uniform vec3 uHazeCold; uniform float uSigma;`).replace(`void main() {`,`void main() { if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<vDist-5.) discard;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
gl_FragColor.rgb=mix(uHazeCold,gl_FragColor.rgb,exp(-vDist*uSigma*1.15));`)},t},o=a({vertexColors:!0,roughness:.62,metalness:.15,side:2}),s=[],c=new er,l=new an,u=new J,d=new J,f=new er().makeScale(0,0,0);for(let[e,t]of Object.entries(i4)){let n=new ec(S2(t.make()),o,t.n);n.frustumCulled=!1,n.renderOrder=8,r.add(n);for(let r=0;r<t.n;r++)n.setMatrixAt(r,f),s.push({id:e,name:t.name,r:t.r,m:n,i:r,on:!1,q:new an,ax:new J})}let p=(e,t,n,r,i,a,o,c=1.25)=>{let l=s.filter(t=>!t.on&&(!e||t.id===e)),u=l[Math.random()*l.length|0];return u?(u.q.setFromEuler(new ur(Math.random()*6,Math.random()*6,Math.random()*6)),u.ax.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Object.assign(u,{on:!0,x:t,y:n,z:r,vx:i,vy:a,vz:o,size:c,w:.8+Math.random()*2.4,t:0,near:1e9,aimed:!1,hit:!1})):null},m=new ec(S2([e4(3.6,1,1.12,1,0,0,0,[1,1,1],18),w2(new al(.8,1.4,8).rotateX(Math.PI).translate(0,-4.5,0),[.8,.8,.8]),E2(.06,.06,5,4,0,-7.4,0,[.25,.25,.25]),T2(1.3,1.1,1.3,0,-10.2,0,[.5,.5,.5])]),new xd({uniforms:i,vertexColors:!0,vertexShader:`${Ey} attribute vec3 tint; varying vec3 vN,vP,vC,vT; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vP=p.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=color; vT=tint; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ey} uniform sampler2D uWorld; uniform vec2 uRes2; varying vec3 vN,vP,vC,vT; void main(){ float d=distance(vP,uCam); if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<d-4.) discard; vec3 V=(uCam-vP)/d, N=normalize(vN); float f=1.-max(dot(N,V),0.), skin=step(.9,vC.r); vec3 L=uCloudLight*(.7+.8*N.y)+uHazeWarm*max(dot(N,normalize(uSun)),0.);
      vec3 c=mix(vC*L,vT*(.34+1.5*pow(1.-f,2.)+.7*pow(f,3.))+L*.35+pow(max(dot(reflect(-V,N),vec3(0.,1.,0.)),0.),20.)*.9,skin)+flashOn(vP,N)*.6; gl_FragColor=vec4(mix(uHazeCold,c,exp(-d*uSigma*.5)),1.); }`}),44);m.geometry.setAttribute(`tint`,new ys(new Float32Array(132),3)),m.frustumCulled=!1,m.renderOrder=9,r.add(m);let h=new ec(new pd(1,.017,8,72),new xd({uniforms:i,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`${Ey} attribute vec4 tint; varying vec3 vP; varying vec4 vT; varying float vA; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vP=p.xyz; vT=tint; vA=atan(position.y,position.x); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ey} uniform sampler2D uWorld; uniform vec2 uRes2; varying vec3 vP; varying vec4 vT; varying float vA; void main(){ float d=distance(vP,uCam); if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<d-6.) discard; float run=.45+.55*smoothstep(.35,.9,fract(vA*1.9099-uTime*1.4)); gl_FragColor=vec4(vT.rgb*vT.a*run*exp(-d*uSigma*.35),1.); }`}),4);h.geometry.setAttribute(`tint`,new ys(new Float32Array(16),4)),h.frustumCulled=!1,h.renderOrder=13,r.add(h);let g=new il(1,1,1,40,46,!0).translate(0,.5,0),_=[0,1,2].map(e=>{let t={uAt:{value:new Sn},uK:{value:0}},n=new X(g,new xd({uniforms:{...i,...t},transparent:!0,depthWrite:!1,side:0,vertexShader:`${Ey} uniform vec4 uAt; uniform float uK; varying vec3 vP,vN; varying vec2 vQ; void main(){ float h=position.y, y=h*(620.+40.*uAt.w), s=uAt.w*7.; vec2 c=vec2(sin(uTime*.5+h*4.+s),cos(uTime*.37+h*3.+s))*(8.+75.*h*h)+vec2(90.,-60.)*h*h; float R=mix(26.,11.,smoothstep(0.,.08,h))+75.*pow(h,3.2)+3.*sin(h*30.-uTime*9.); vec3 n=vec3(position.x,0.,position.z); vP=vec3(uAt.x+c.x,uAt.y+y,uAt.z+c.y)+n*R*(.35+.65*uK); vN=n; vQ=vec2(atan(position.z,position.x)/6.28318,h); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey} uniform sampler2D uWorld; uniform vec2 uRes2; uniform float uK; varying vec3 vP,vN; varying vec2 vQ; void main(){ float d=distance(vP,uCam), wd=texture2D(uWorld,gl_FragCoord.xy/uRes2).a; if(wd<d) discard; float e=abs(dot(normalize(vN),normalize(vec3(uCam.x-vP.x,0.,uCam.z-vP.z)))); vec2 q=vec2(vQ.x+vQ.y*1.3-uTime*.42,vQ.y*.55-uTime*.10); float n=texture2D(uNoise2,q*vec2(1.,.5)).a*.6+texture2D(uNoise2,q*vec2(2.,.8)+.3).a*.4;
      float a=smoothstep(.0,.85,e)*smoothstep(.18,.62,n+.22*(1.-vQ.y))*(1.-smoothstep(.72,1.,vQ.y))*uK*.72; vec3 c=mix(uHazeCold*1.7,vec3(.62,.68,.7)*(uCloudLight*2.2+uHazeWarm*.25),.35+.65*n)+flashOn(vP,normalize(vN))*.7; a*=exp(-d*uSigma*.5); gl_FragColor=vec4(c,a); }`}));return n.frustumCulled=!1,n.renderOrder=11,n.visible=!1,r.add(n),{on:!1,x:0,z:0,t:0,m:n,u:t}}),v=new X(a4(),a({vertexColors:!0,roughness:.2,metalness:0,emissive:2106410,side:2}));v.frustumCulled=!1,v.renderOrder=8,v.visible=!1,r.add(v);let y=0,b=0,x=m.geometry.attributes.tint,S=h.geometry.attributes.tint;return{group:r,throwOne:p,pool:s,spouts:_,pigeon:v,kinds:Object.keys(i4),airy:a,balloon(e,t,n,r,i,a){y>=44||(l.setFromEuler(new ur(a,0,a*.7)),c.compose(u.set(e,t,n),l,d.setScalar(i)),m.setMatrixAt(y,c),x.array.set(r,y*3),y++)},ring(e,t,n,r,i,a,o){b>=4||(l.setFromAxisAngle(u.set(0,1,0),-r),c.compose(u.set(e,t,n),l,d.setScalar(i)),h.setMatrixAt(b,c),S.array.set([...a,o],b*4),b++)},reset(){for(let e of s)e.on&&(e.on=!1,e.m.setMatrixAt(e.i,f),e.m.instanceMatrix.needsUpdate=!0);for(let e of _)e.on=!1,e.m.visible=!1;v.visible=!1},settle(e){for(let t of s){if(!t.on)continue;t.t+=e,t.q.premultiply(l.setFromAxisAngle(t.ax,t.w*e));let n=Math.min(1,t.t*1.6);c.compose(u.set(t.x,t.y,t.z),t.q,d.setScalar(t.size*n)),t.m.setMatrixAt(t.i,t.gone?f:c),t.m.instanceMatrix.needsUpdate=!0,t.gone&&=(t.on=!1,!1)}for(let e=y;e<44;e++)m.setMatrixAt(e,f);m.count=Math.max(y,1),m.instanceMatrix.needsUpdate=x.needsUpdate=!0,m.visible=y>0,y=0;for(let e=b;e<4;e++)h.setMatrixAt(e,f);h.instanceMatrix.needsUpdate=S.needsUpdate=!0,h.visible=b>0,b=0}}}var s4=new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),c4=(e,t)=>{let n=new fp;n.setAttribute(`position`,new ya(s4,3)),n.setIndex([0,1,2,0,2,3]);for(let[r,i]of Object.entries(t))n.setAttribute(r,new ys(new Float32Array(e*i),i));return n.instanceCount=e,n},l4=`uniform sampler2D uWorld; uniform vec2 uRes;
  void hide(float d){ if(texture2D(uWorld,gl_FragCoord.xy/uRes).a<d-3.) discard; }
  vec3 inAir(vec3 c,vec3 p,float d){ return mix(haze(normalize(p-uCam)),c,exp(-d*uSigma*1.1)); }`,u4=900,d4=class{constructor(e,t,n,r,i){Object.assign(this,{env:e,storm:t,points:n,scale:1,next:1.6,slot:0,onStrike:null,t:0}),this.flashes=[{age:99},{age:99}];let a=this.geo=new fp;a.setAttribute(`position`,new ya(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),this.a=new ys(new Float32Array(u4*4),4),this.b=new ys(new Float32Array(u4*3),3),a.setAttribute(`aA`,this.a),a.setAttribute(`aB`,this.b),a.instanceCount=0,this.uI={value:0},this.mesh=new X(a,new xd({uniforms:{...e,uI:this.uI,uWorld:{value:r},uRes:i,uPx:{value:800}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`uniform vec3 uCam; uniform vec2 uRes; attribute vec4 aA; attribute vec3 aB; varying float vX; varying float vD; varying float vW;
        void main(){ vec3 a=aA.xyz,b=aB,p=mix(a,b,position.y),v=p-uCam; vD=length(v); vec3 s=normalize(cross(b-a,v)); vW=aA.w;
          float w=max(1.1*aA.w,2.1*vD/uRes.y)*4.; p+=s*w*position.x+normalize(b-a)*(position.y-.5)*w*.25; vX=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`${Ey} uniform sampler2D uWorld; uniform vec2 uRes; uniform float uI; varying float vX; varying float vD; varying float vW;
        void main(){ if(texture2D(uWorld,gl_FragCoord.xy/uRes).a<vD-6.) discard; float r=abs(vX);
          float core=smoothstep(.3,.1,r), halo=exp(-r*r*7.)*.16; gl_FragColor=vec4((vec3(1.)*core*7.+uFlashCol[0]*halo*5.)*uI*vW*exp(-vD*uSigma*.75),1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}bolt(e,t){let n=0,r=this.a.array,i=this.b.array,a=(e,t,a)=>{n>=u4||(r.set([e.x,e.y,e.z,a],n*4),i.set([t.x,t.y,t.z],n*3),n++)},o=(e,t,n,r,i)=>{if(r===0)return a(e,t,i);let s=e.clone().lerp(t,.42+Math.random()*.16);if(s.x+=(Math.random()-.5)*n,s.y+=(Math.random()-.5)*n*.5,s.z+=(Math.random()-.5)*n,o(e,s,n*.53,r-1,i),o(s,t,n*.53,r-1,i),r>2&&i>.2&&Math.random()<.42){let n=e.distanceTo(t)*(.5+Math.random()*.7),a=t.clone().sub(e).normalize();a.x+=(Math.random()-.5)*1.5,a.z+=(Math.random()-.5)*1.5,a.y*=.75,o(s,s.clone().addScaledVector(a.normalize(),n),n*.32,r-2,i*.38)}};o(e,t,e.distanceTo(t)*.28,7,1),this.geo.instanceCount=n,this.a.needsUpdate=this.b.needsUpdate=!0}strike(e,t,n){let r=this.storm,i=this.flashes[this.slot],a=this.slot;this.slot^=1;let o=n?n!==`cloud`:Math.random()<r.lightning.boltShare,s=Math.atan2(t.x,-t.z)+(Math.random()-.5)*1.7,c=1300+Math.random()*4200,l=new J(e.x+Math.sin(s)*c,r.cloudBase+60+Math.random()*350,e.z-Math.cos(s)*c);if(o){let i=new J(l.x+(Math.random()-.5)*500,0,l.z+(Math.random()-.5)*500),o=this.points.filter(n=>Math.hypot(n.x-e.x,n.z-e.z)<6500&&(n.x-e.x)*t.x+(n.z-e.z)*t.z>0);if(o.length&&(n===`landmark`||Math.random()<r.lightning.landmarkShare)){let e=o[Math.floor(Math.random()*o.length)];i=new J(e.x,e.y,e.z),l=new J(e.x+(Math.random()-.5)*420,r.cloudBase+330,e.z+(Math.random()-.5)*420)}this.bolt(l,i),this.boltSlot=a,l=l.clone().lerp(i,.3)}Object.assign(i,{age:0,pos:l,power:(o?1.5:1)*(.7+Math.random()*.7),bolt:o,strokes:[0,.07+Math.random()*.06,.19+Math.random()*.12,.36+Math.random()*.2].slice(0,2+Math.floor(Math.random()*3))}),this.onStrike?.(l.distanceTo(e),o)}hit(e,t){let n=this.slot,r=this.flashes[n];this.slot^=1,this.bolt(e,t),this.boltSlot=n;let i=e.clone().lerp(t,.55);Object.assign(r,{age:0,pos:i,power:2.1,bolt:!0,strokes:[0,.08,.2,.37,.5]}),this.onStrike?.(i.distanceTo(this.env.uCam.value),!0),this.next=Math.max(this.next,.9)}update(e,t,n){if(this.next-=e,this.next<=0){let[e,r]=this.storm.lightning.every;this.next=(e+Math.random()*(r-e))/Math.max(this.scale,.05),this.strike(t,n)}this.uI.value*=Math.exp(-e*12),this.flashes.forEach((t,n)=>{t.age+=e;let r=0;if(t.strokes)for(let e of t.strokes)t.age>=e&&(r=Math.max(r,Math.exp(-(t.age-e)*(t.bolt?13:9))));let i=this.env.uFlash.value[n];i.w=r>.004?r*t.power:0,t.pos&&(i.x=t.pos.x,i.y=t.pos.y,i.z=t.pos.z),n===this.boltSlot&&t.bolt&&(this.uI.value=r)}),this.mesh.visible=this.uI.value>.01}},f4=1.75,p4=Math.PI*2,m4=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},h4=(e,t=!0)=>{let n=new Tc(e);return t&&(n.colorSpace=ct),n.anisotropy=8,n.wrapS=n.wrapT=To,n},g4=(()=>{let e=7;return()=>(e=e*16807%0x7fffffff)/0x7fffffff})();function _4(e,t,n,{px:r=74,py:i=46,soot:a=0}={}){e.lineWidth=1.3;for(let i=r*.6;i<t;i+=r*(.75+g4()*.5)){e.strokeStyle=`rgba(12,16,20,.42)`,e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke(),e.strokeStyle=`rgba(255,255,255,.12)`,e.beginPath(),e.moveTo(i+1.5,0),e.lineTo(i+1.5,n),e.stroke(),e.fillStyle=`rgba(15,18,22,.3)`;for(let t=0;t<n;t+=7)e.fillRect(i-5,t,1.4,1.4),e.fillRect(i+5,t,1.4,1.4)}for(let r=i;r<n;r+=i)e.strokeStyle=`rgba(12,16,20,.3)`,e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();for(let r=0;r<230;r++){let r=g4()*t,i=g4()*n,a=20+g4()*170,o=.03+g4()*.07,s=e.createLinearGradient(r,0,r+a,0);s.addColorStop(0,`rgba(20,18,14,${o})`),s.addColorStop(1,`rgba(20,18,14,0)`),e.fillStyle=s,e.fillRect(r,i,a,1+g4()*3.5)}for(let r=0;r<26;r++)e.fillStyle=`rgba(${g4()<.5?`40,44,48`:`215,220,222`},${.05+g4()*.09})`,e.fillRect(g4()*t,g4()*n,14+g4()*70,10+g4()*34);if(a){let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(10,10,10,0)`),r.addColorStop(1,`rgba(10,10,10,${a})`),e.fillStyle=r,e.fillRect(0,0,t,n)}}var v4={research:{a:`#aeb5b8`,b:`#1d2a35`,c:`#c94e17`,d:`#e6e9ea`,w:`#a3aaad`,m:`#7d8589`},rescue:{a:`#d9dcdb`,b:`#a81a12`,c:`#a81a12`,d:`#16325c`,w:`#d3d6d5`,m:`#9aa1a4`},taxi:{a:`#d99a06`,b:`#121212`,c:`#121212`,d:`#d99a06`,w:`#d99a06`,m:`#c48c08`,check:!0},night:{a:`#14171d`,b:`#07080b`,c:`#5b2bd6`,d:`#19c6d8`,w:`#14171d`,m:`#1b1f27`},subway:{a:`#8d9598`,b:`#4b5357`,c:`#1c4fa8`,d:`#f0b400`,w:`#8d9598`,m:`#868e91`,tags:!0},gold:{a:`#c98f22`,b:`#7a4c08`,c:`#f5e2a8`,d:`#fff6d8`,w:`#c98f22`,m:`#b98018`,metal:.85},pigeon:{a:`#7d858c`,b:`#3c4249`,c:`#1f7a55`,d:`#7b2f86`,w:`#868e95`,m:`#6d757c`,bars:!0}};function y4(e=v4.research){let[t,n]=m4(2048,1024),[r,i]=m4(1024,512);if(n.fillStyle=e.a,n.fillRect(0,0,2048,1024),n.fillStyle=e.b,n.fillRect(0,0,2048,236),n.fillRect(0,788,2048,236),n.fillStyle=e.c,n.fillRect(0,236,2048,20),n.fillRect(0,768,2048,20),n.fillStyle=e.d,n.fillRect(0,256,2048,5),n.fillRect(0,763,2048,5),e.check)for(let e of[262,722])for(let t=0;t<100;t++)for(let r=0;r<2;r++)n.fillStyle=(t+r)%2?`#0c0c0c`:`#e9e6da`,n.fillRect(t*20.5,e+r*20,20.5,20);if(e.tags)for(let e of[0,1])for(let t=0;t<26;t++)n.fillStyle=[`#c5281c`,`#f0b400`,`#1d8a4a`,`#d8447c`,`#2a7fd0`][t%5],n.beginPath(),n.ellipse(1300+g4()*560,(e?700:320)+(g4()-.5)*90,20+g4()*44,10+g4()*26,g4()*3,0,7),n.fill(),n.strokeStyle=`#0d0d0f`,n.lineWidth=5,n.stroke();if(e.bars){let e=n.createLinearGradient(180,0,620,0);e.addColorStop(0,`rgba(24,120,78,0)`),e.addColorStop(.35,`rgba(24,130,84,.95)`),e.addColorStop(.7,`rgba(128,40,140,.9)`),e.addColorStop(1,`rgba(128,40,140,0)`),n.fillStyle=e,n.fillRect(180,256,440,512)}_4(n,2048,1024,{px:70,py:64}),n.fillStyle=`rgba(25,30,34,.55)`,n.fillRect(0,492,2048,3),n.fillRect(0,529,2048,3),i.fillStyle=`#000`,i.fillRect(0,0,1024,512);for(let e of[326,698])for(let t=0;t<8;t++){let r=430+t*118;n.fillStyle=`#6e7679`,n.beginPath(),n.ellipse(r,e,15,19,0,0,7),n.fill(),n.fillStyle=`#0a0e12`,n.beginPath(),n.ellipse(r,e,11,15,0,0,7),n.fill(),t!==2&&t!==6&&(i.fillStyle=t%3?`#8a6a3c`:`#6f8a96`,i.beginPath(),i.ellipse(r/2,e/2,5,7,0,0,7),i.fill())}for(let[e,t]of[[300,0],[690,0]])n.strokeStyle=`rgba(15,20,24,.7)`,n.lineWidth=2.4,n.strokeRect(1190,e,62,100),n.strokeRect(330,e+4,56,92);for(let e of[1,-1]){n.save(),n.translate(0,512),n.scale(1,e),n.fillStyle=`#0b1014`;for(let[e,t,r,i]of[[112,5,30,52],[116,64,34,50],[128,121,44,40],[178,118,36,36]])n.beginPath(),n.roundRect(e,t,r,i,6),n.fill();i.save(),i.translate(0,256),i.scale(1,e),i.fillStyle=`#25343a`;for(let[e,t,n,r]of[[58,5,11,20],[60,35,13,20]])i.fillRect(e,t,n,r);i.restore(),n.restore()}return n.fillStyle=e.b,n.font=`700 58px Arial, sans-serif`,n.textAlign=`center`,n.save(),n.translate(880,370),n.scale(1,-1),n.fillText(`STORM RESEARCH`,0,0),n.restore(),n.save(),n.translate(880,654),n.rotate(Math.PI),n.scale(1,-1),n.fillText(`STORM RESEARCH`,0,0),n.restore(),[h4(t),h4(r)]}function b4(e,t){let[n,r]=m4(1024,512);if(r.fillStyle=e,r.fillRect(0,0,1024,512),_4(r,1024,512,{px:60,py:58,soot:0}),t)for(let e of t){let t=r.createLinearGradient(0,60,0,512);t.addColorStop(0,`rgba(8,8,8,0)`),t.addColorStop(.5,`rgba(8,8,8,.62)`),t.addColorStop(1,`rgba(8,8,8,.4)`),r.fillStyle=t,r.fillRect(e*1024-21,0,42,512)}return r.fillStyle=`rgba(10,13,16,.75)`,r.fillRect(0,372,1024,4),r.fillRect(560,376,4,136),r.fillRect(955,376,4,136),r.fillStyle=`rgba(15,17,20,.8)`,r.fillRect(0,0,1024,26),h4(n)}function x4(e,t,n=!1){let r=[[1,0],[.85,.03],[.7,.055],[.55,.075],[.4,.088],[.28,.089],[.18,.082],[.1,.065],[.05,.045],[.015,.024],[0,0],[.015,-.016],[.05,-.028],[.1,-.036],[.18,-.042],[.4,-.045],[.7,-.026],[1,0]],i=[],a=[],o=[],s=r.length,c=Math.abs(n?e.at(-1)[1]-e[0][1]:e.at(-1)[0]-e[0][0]);for(let[t,o,s,l,u]of e)for(let[d,f]of r){let r=f*l*u;i.push(...n?[r,o,s-d*l]:[t,o+r,s-d*l]),a.push(Math.abs(n?o-e[0][1]:t-e[0][0])/c,1-d)}let l=!n&&e[1][0]<e[0][0];for(let t=0;t<e.length-1;t++)for(let e=0;e<s-1;e++){let n=t*s+e,r=n+s;o.push(...l?[n,n+1,r,r,n+1,r+1]:[n,r,n+1,r,r+1,n+1])}let u=(e.length-1)*s;for(let e=1;e<s-2;e++)o.push(...l?[u,u+e,u+e+1]:[u,u+e+1,u+e]);let d=new lo;return d.setAttribute(`position`,new Sa(i,3)),d.setAttribute(`uv`,new Sa(a,2)),d.setIndex(o),d.computeVertexNormals(),new X(d,t)}var S4={id:`orion`,name:`Storm research turboprop`,cruise:98,boost:172,maxBank:1.08,maxClimb:.5,maxDive:.42,rollTime:.3,levelTime:.42,pitchTime:.34,turnRate:.72,clearance:45,guardClimb:42,guardPitch:.62,camera:{back:47,up:9.5,look:60,fov:58}},C4={id:`nyc`,name:`New York City`,pack:`data/nyc.pak`,area:{start:{x:-330,y:190,z:4300,heading:.12},centre:{x:0,z:-600},limits:[-5200,5600,-8600,11200],floor:22,ceiling:1300},landmarks:[{id:`liberty`,name:`Statue of Liberty`,x:-2699,y:90,z:7867},{id:`governors`,name:`Governors Island`,x:-362,y:20,z:7834},{id:`brooklyn`,name:`Brooklyn Bridge`,x:1317,y:60,z:5990},{id:`manhattan`,name:`Manhattan Bridge`,x:1832,y:60,z:5834},{id:`williamsburg`,name:`Williamsburg Bridge`,x:3384,y:60,z:5156},{id:`flatiron`,name:`Flatiron`,x:1925,y:70,z:2101},{id:`empire`,name:`Empire State Building`,x:2262,y:330,z:1290},{id:`chrysler`,name:`Chrysler Building`,x:3123,y:260,z:934},{id:`times`,name:`Times Square`,x:2279,y:120,z:223},{id:`yards`,name:`Hudson Yards`,x:971,y:260,z:690},{id:`intrepid`,name:`The Intrepid`,x:1089,y:15,z:-499},{id:`island`,name:`Little Island`,x:212,y:15,z:2001},{id:`un`,name:`United Nations`,x:3755,y:110,z:1234},{id:`queensboro`,name:`Queensboro Bridge`,x:4894,y:70,z:368},{id:`park`,name:`Central Park`,x:3924,y:20,z:-2499},{id:`riverside`,name:`Riverside`,x:4169,y:60,z:-5932}],strikePoints:[{name:`Empire State Building`,x:2262,y:455,z:1290},{name:`One World Trade Center`,x:-58,y:543,z:5223},{name:`30 Hudson Yards`,x:1003,y:398,z:678}]},w4=1750,T4=3700,E4=9500,e3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},t3={x:250,z:-350},n3={id:`hurricane`,name:`Hurricane`,tagline:`Punch through the eyewall. Reach the calm.`,category:`Category 4`,core:t3,start:{x:-950,y:230,z:9500,heading:.1},river:!0,coreRadius:520,escapeRadius:6200,cloudBase:560,cloudTop:2900,cloudDensity:.017,lightDir:[-.93,.15,-.36],spin:.017,colors:{hazeCold:[.058,.077,.09],hazeWarm:[.4,.29,.2],zenith:[.017,.023,.03],cloudLight:[.17,.205,.235],flash:[.72,.8,1],sun:[1.5,.82,.4]},lightning:{every:[1.1,5.5],boltShare:.45,landmarkShare:.35},arcs:1,waves:12,surge:3.1,bore:{z:8150,speed:27,height:24,until:-5200},precip:`rain`,sample(e,t,n,r,i){let a=e-t3.x,o=n-t3.z,s=Math.hypot(a,o)+1,c=Math.atan2(o,a),l=e3(w4*.93,w4*1.2,s)*(1-e3(T4*.8,T4*1.12,s)),u=e3(.05,.85,Math.sin(c*2+Math.log(s)*6.2+r*.035))*e3(w4,T4,s)*(1-e3(E4*.8,E4*1.25,s)),d=1-e3(w4*.78,w4*1.04,s),f=s<w4?74*(s/w4)**3:74*(w4/s)**.52,p=.24*(1-d);return i.wx=f*(o/s-p*a/s),i.wz=f*(-a/s-p*o/s),i.wall=l,i.band=u,i.eye=d,i.wind=f*(1+l*.12),i.rain=Math.min(1.6,.42+u*.55+l*1.15)*(1-d),i.turb=(.35+u*.45+l*1.5)*(1-d*.96),i.haze=1,i.light=1-l*.2-u*.14+d*.9,i.damage=e3(8800,2100,s),i.pressure=1004-72*(1-e3(0,9e3,s)*.55-e3(w4*.6,T4,s)*.45),i.core=s,i},glsl:`
    float stormBand(vec2 d,float r){ float a=atan(d.y,d.x); return smoothstep(.05,.85,sin(a*2.+log(r)*6.2+uTime*.035))*smoothstep(${w4}.,${T4}.,r)*(1.-smoothstep(${E4*.8}.,${E4*1.25}.,r)); }
    float stormWall(float r){ return smoothstep(${w4*.93},${w4*1.2}.,r)*(1.-smoothstep(${T4*.8}.,${T4*1.12}.,r)); }
    // Haze multiplier from rain at ground level.
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float r=length(d)+1.; return mix(.55+5.5*stormWall(r)+1.5*stormBand(d,r),.16,1.-smoothstep(${w4*.72}.,${w4*1.02}.,r)); }
    // x: density multiplier, y: coverage cut, z: cloud base height
    vec3 stormCloud(vec3 p,float h){
      vec2 d=p.xz-uCore.xy; float r=length(d)+1.; float w=stormWall(r), b=stormBand(d,r);
      float k=max(h,0.); float open=${w4}.*(1.+1.9*pow(k,1.05)+.055*sin(k*21.)); float hole=smoothstep(open*.97,open*1.06,r+(texture2D(uNoise2,p.xz/2600.+p.y/9000.).a-.5)*520.);
      return vec3(hole*(1.+w*1.3),mix(.34,.0,max(smoothstep(float(${T4*1.9}),float(${w4*1.1}),r),b*.75)),mix(560.,150.,w)+b*-90.);
    }
    // Skip the empty middle when looking out from inside the eye.
    float stormSkip(vec3 ro,vec3 rd){ vec2 o=ro.xz-uCore.xy; float R=float(${w4*.86}); float c=dot(o,o)-R*R; if(c>0.) return 0.; float a=dot(rd.xz,rd.xz)+1e-6, b=dot(o,rd.xz); return (-b+sqrt(b*b-a*c))/a; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,radio:{start:`Storm one, Kermit base. Eye is over midtown. Follow the Hudson in.`,bore:`Surge front in the harbor. That is a wall of water. Stay high.`,band:`First rain band. It gets worse from here.`,dark:`City is losing power, block by block. You can see where the core is.`,wall:`Eyewall ahead. Hold her steady and keep going.`,inwall:`You are in it. Do not stop now.`,eye:`You are through. That is the eye. Get to the center.`,probe:`Probe away. Good chute. Reading pressure all the way down.`,out:`That is the data. Now get out the far side.`,outwall:`Eyewall again. Same as before, worse airplane.`,done:`You are clear. Come on home.`}},r3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},i3={x:2700,z:-1500},a3={...i3},o3={id:`supercell`,name:`Supercell`,tagline:`A mothership over Manhattan, and the whole city laid out below it.`,category:`Rotating storm`,coreName:`Updraft`,core:a3,start:{x:-1500,y:250,z:8600,heading:.2},coreRadius:450,escapeRadius:4200,wallAt:2600,cloudBase:900,cloudTop:3600,cloudFloor:330,cloudDensity:.02,cloudAir:.3,cloudRange:9e3,shade:!0,visibility:9800,exposure:1.1,clearSky:.7,lightDir:[-.9,.085,.43],spin:.042,reach:[500,3600],damage:.8,build:60,blackout:.75,push:.3,wearRate:.8,surge:.3,waves:3.4,precip:`rain`,hunt:!0,clearCity:!0,colors:{hazeCold:[.1,.125,.165],hazeWarm:[.56,.31,.17],zenith:[.03,.045,.07],cloudLight:[.13,.16,.205],flash:[.78,.8,1],sun:[1.25,.56,.25]},lightning:{every:[.5,2.6],boltShare:.55,landmarkShare:.45},arcs:1,jobs:{core:{name:`Under the mothership`,line:`Fly in beneath the updraft, drop the probe dead centre, get out.`}},reset(){Object.assign(a3,i3)},tick(e,t){a3.x=i3.x+Math.sin(t*.013)*700,a3.z=i3.z+t*3.2-250},sample(e,t,n,r,i){let a=e-a3.x,o=n-a3.z,s=Math.hypot(a,o)+1,c=1-r3(1500,3300,s),l=Math.hypot(a-1e3,o+800),u=Math.exp(-((l/620)**2)),d=r3(1500,1050,s)*r3(250,620,s),f=14+46*c*Math.min(1,s/900);return i.wx=f*(o/s-.3*a/s),i.wz=f*(-a/s-.3*o/s),i.wall=d*.8,i.band=c*.5,i.eye=0,i.wind=f*(1+.5*u),i.up=11*(1-r3(200,1e3,s))-9*u,i.rain=Math.min(1.4,.02+c*.3+u*1.3),i.hail=u*.55,i.turb=.12+c*.55+d*.55+u*.7,i.debris=Math.min(1,.12+c*.75),i.haze=1+u*2.5,i.light=1.12-c*.3,i.clear=1-c*.72,i.damage=r3(3600,500,s),i.pressure=1006-38*r3(2600,100,s),i.core=s,i},glsl:`
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float h=length(d-vec2(1000.,-800.)); return .16+7.*exp(-h*h/380000.)*(.6+.8*texture2D(uNoise2,vec2(atan(d.y,d.x)*3.,p.y/2600.+uTime*.06)).a)+.35*(1.-smoothstep(1600.,3300.,length(d))); }
    // A stack of plates, each lower and narrower than the last, with a ragged lowering in the middle
    vec3 stormCloud(vec3 p,float h){ vec2 d=p.xz-uCore.xy; float r=length(d)+(texture2D(uNoise2,p.xz/3900.).a-.5)*620.*(.3+h), k=max(h,0.);
      float body=1.-smoothstep(${8750 .toFixed(1)},12500.,r), t=clamp(1.-r/5200.,0.,1.)*5., st=(floor(t)+smoothstep(.55,1.,fract(t)))/5.;
      float base=1240.-st*760.-230.*smoothstep(760.,260.,r);
      return vec3(body*1.6,mix(.34,-.42,body*smoothstep(9000.,4300.,r)),base); }
    float stormSkip(vec3 ro,vec3 rd){ vec2 o=ro.xz-uCore.xy; float C=dot(o,o)-1.6e8; if(C<0.) return 0.; float a=dot(rd.xz,rd.xz)+1e-6, b=dot(o,rd.xz), q=b*b-a*C; if(q<0.||b>0.) return 1e6; return (-b-sqrt(q))/a; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
    void stormShade(vec3 p,float d,inout vec3 L){ vec2 q=p.xz-uCore.xy; float r=length(q), a=atan(q.y,q.x)-uCore.z*1.6, y=p.y+r*.10;
      float st=texture2D(uNoise2,vec2(a*.95,y/520.)).a*.6+texture2D(uNoise2,vec2(a*2.9,y/170.)).b*.4; L*=.24+.78*smoothstep(.28,.72,st);
      L+=vec3(.010,.052,.043)*exp(-r*r/3.2e6)*(1.-smoothstep(600.,1300.,p.y))*.8;
      L=mix(vec3(dot(L,vec3(.3,.5,.2))),L,.35)*vec3(.80,.97,1.22); /* cold slate, never smoke-brown */ float rim=smoothstep(4200.,9000.,r)*max(dot(normalize(q),normalize(uSun.xz)),0.); L+=uSunCol*rim*(1.-smoothstep(1000.,1500.,p.y))*.10*st*st; }
  `,radio:{start:`That is the biggest supercell I have ever seen, and it is sitting on Midtown.`,band:`You are under the edge of it. Watch for hail.`,dark:`Grid is failing underneath it.`,wall:`Rotation is tightening. Hang on.`,inwall:`Right under the updraft now.`,probe:`Probe away, and it is going up, not down.`,out:`Beautiful. Now get out from under that thing.`,outwall:`Last of the rotation. Keep going.`,done:`Clear air. What a view.`,struck:`You just took a bolt. Still flying.`}},s3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},c3=[[-2500,5300],[-1700,5e3],[-1150,4400],[-860,3700],[-640,2700],[-360,1500],[-80,350],[620,-420],[1800,-1100],[3100,-2100],[4400,-3300]],l3=27,u3=120,d3=98,f3=(()=>{let e=[],t=c3.length,n=e=>c3[Math.max(0,Math.min(t-1,e))];for(let r=0;r<t-1;r++)for(let t=0;t<40;t++){let i=t/40,[a,o,s,c]=[n(r-1),n(r),n(r+1),n(r+2)];e.push([0,1].map(e=>.5*(2*o[e]+(s[e]-a[e])*i+(2*a[e]-5*o[e]+4*s[e]-c[e])*i*i+(3*o[e]-a[e]-3*s[e]+c[e])*i*i*i)))}let r=[e[0]],i=20;for(let t=1;t<e.length;t++){let[n,a]=e[t-1],[o,s]=e[t],c=Math.hypot(o-n,s-a);for(;c>=i;)n+=(o-n)*i/c,a+=(s-a)*i/c,r.push([n,a]),c-=i,i=20;i-=c}return r})(),p3=(e,t={})=>{let n=Math.min(f3.length-1.001,Math.max(0,e*l3/20)),r=Math.floor(n),i=n-r,a=f3[r],o=f3[r+1];return t.x=a[0]+(o[0]-a[0])*i,t.z=a[1]+(o[1]-a[1])*i,t},m3=p3(0),h3={id:`tornado`,name:`Tornado`,tagline:`A wedge is coming up the Hudson. Get in front of it.`,category:`EF4`,coreName:`Tornado`,core:m3,track:p3,start:{x:-900,y:230,z:8500,heading:-.12},coreRadius:330,escapeRadius:2900,wallAt:1900,dropShot:4.5,cloudBase:640,cloudTop:3300,cloudFloor:300,cloudDensity:.02,funnel:520,visibility:7600,exposure:1.12,lightDir:[-.62,.13,-.78],spin:-.055,reach:[170,640],trail:!0,build:60,blackout:.55,push:.27,wearRate:1.5,quake:1,colors:{hazeCold:[.062,.082,.078],hazeWarm:[.62,.47,.25],zenith:[.016,.026,.026],cloudLight:[.17,.215,.205],flash:[.78,.82,1]},lightning:{every:[1.4,5],boltShare:.5,landmarkShare:.3},arcs:1,waves:4.2,surge:.3,precip:`rain`,reset(){p3(0,m3),this.land=0},jobs:{core:{name:`Into the funnel`,line:`Chase it into Midtown and put a probe inside it.`,offset:128}},tick(e,t,n){t+=n.offset??0,p3(t,m3),m3.x+=Math.sin(t*.31)*42+Math.sin(t*.83)*16,m3.z+=Math.cos(t*.27)*30;let r=n.sea.shore(m3.x,m3.z)>6;this.land+=(+!r-this.land)*Math.min(1,e*1.2)},sample(e,t,n,r,i){let a=e-m3.x,o=n-m3.z,s=Math.hypot(a,o)+1,c=(s<u3?d3*s/u3:d3*(u3/s)**.74)+17*s3(5200,900,s)*.6,l=s3(1e3,170,s),u=s3(300,1500,a*.75-o*.66)*(1-s3(2600,4200,s)),d=s3(900,1700,a*.8-o*.6)*(1-s3(1900,2800,s));return i.wx=c*(o/s-.34*a/s)+7,i.wz=c*(-a/s-.34*o/s)-5,i.up=l*11,i.wall=l*.8,i.band=u,i.eye=0,i.wind=c+7,i.rain=.16+u*1.1+l*.35,i.turb=.3+u*.3+l*1.75,i.haze=1,i.light=1-u*.16-l*.12,i.damage=l,i.debris=s3(1500,260,s)*(1-s3(300,900,t)),i.hail=d*.5,i.roar=s3(2600,200,s),i.pressure=1001-12*s3(5e3,800,s)-88/(1+(s/u3)**2),i.core=s,i},glsl:`
    float rainy(vec2 d){ float r=length(d); return smoothstep(300.,1500.,dot(d,vec2(.75,-.66)))*(1.-smoothstep(2600.,4200.,r)); }
    float stormHaze(vec3 p){ vec2 d=p.xz-uCore.xy; float r=length(d); return .32+4.2*rainy(d)+2.6*exp(-r/330.)*exp(-max(p.y,0.)/120.); }
    vec3 stormCloud(vec3 p,float h){
      vec2 d=p.xz-uCore.xy; float r=length(d)+1., a=atan(d.y,d.x);
      // Rotating wall cloud: a lowered, ribbed collar around the funnel
      float w=exp(-r*r/6.2e5), rib=sin(r/64.+a*2.+uTime*.22)*.5+.5;
      float slot=smoothstep(.35,.95,sin(a+log(r)*1.7+.6))*smoothstep(520.,900.,r)*(1.-smoothstep(1900.,3000.,r)); // the clear slot wrapping in behind
      return vec3((1.+w*3.4)*(1.-.88*slot),mix(.30,0.,smoothstep(4200.,900.,r)),mix(690.,400.,w)-rib*(24.+34.*w)*smoothstep(3000.,500.,r));
    }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    // rgb: light leaving the funnel, a: density per metre
    vec4 stormFunnel(vec3 p){
      float y=max(p.y,0.), k=clamp(y/600.,0.,1.25); vec2 c=uCore.xy+vec2(sin(y/210.+uTime*.55),cos(y/250.+uTime*.41))*26.*k+vec2(70.,-85.)*k*k;
      vec2 d=p.xz-c; float r=length(d), a=atan(d.y,d.x)*.159155;
      float t1=texture2D(uNoise2,vec2(a*2.+uTime*.30+y/760.,y/640.-uTime*.03)).a, t2=texture2D(uNoise2,vec2(a*5.+uTime*.85+y/260.,y/230.-uTime*.11)).a;
      float R=mix(82.,370.,pow(k,2.1))+22.*exp(-k*10.), e=r-R*(.72+.42*t1+.2*t2), body=smoothstep(10.,-26.,e)*(1.-smoothstep(430.,640.,y+90.*(t2-.5)));
      // Debris cloud at the foot: spray over water, torn-up city over land
      float hb=y/(150.+70.*uCore.w), Rb=(215.+90.*uCore.w)*(.75+.6*t1); float deb=smoothstep(Rb,Rb*.3,r)*exp(-hb*hb*1.3)*(.25+1.3*t2);
      float lit=dot(d/max(r,1.),normalize(uSun.xz))*.5+.5, inn=smoothstep(0.,-55.,e);
      vec3 col=(uHazeCold*(.5+.35*k)+uCloudLight*.2*k*k+uHazeWarm*pow(lit,2.2)*.62)*(.55+.75*t2)*mix(1.,.5,inn);
      vec3 dust=mix(uCloudLight*1.25+uHazeWarm*.25,vec3(.105,.085,.062)*(1.+uCloudLight*2.)+uHazeWarm*.12*lit,uCore.w)*(.55+.8*t1);
      float A=.055*body, B=.024*deb; return vec4((col*A+dust*B)/(A+B+1e-6),A+B);
    }
  `,radio:{start:`Tornado on the ground in Jersey City. It is coming to the river.`,band:`You are in the rain. Hail in here too. Get out of it.`,dark:`It is on the water now. It is not slowing down.`,wall:`There it is. That is a big wedge. Do not let it get behind you.`,inwall:`Inflow has you! Fight it!`,probe:`Probe is in! It is going right up the funnel!`,out:`That is the first one ever from inside. Now go. Go!`,outwall:`It is pulling you round. Full power.`,done:`You are clear of it. Unbelievable flying.`,struck:`You took a strike. You still have me?`}},g3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},_3={x:560,z:-1500},v3={id:`blizzard`,name:`Blizzard`,tagline:`Whiteout, thundersnow, and ice on the wings.`,category:`Nor'easter`,coreName:`Storm center`,core:_3,start:{x:-500,y:250,z:7600,heading:.05},coreRadius:480,escapeRadius:5200,wallAt:4300,cloudBase:520,cloudTop:2600,cloudFloor:260,cloudDensity:.016,visibility:2500,exposure:1,lightDir:[-.8,.1,.35],spin:.006,reach:[700,6400],damage:.62,build:100,blackout:.62,push:.36,wearRate:.8,fall:3.2,snow:1,colors:{hazeCold:[.165,.19,.228],hazeWarm:[.33,.27,.25],zenith:[.075,.09,.115],cloudLight:[.2,.235,.29],flash:[.74,.7,1]},lightning:{every:[2.2,8],boltShare:.3,landmarkShare:.5},arcs:1,waves:1.5,surge:.9,precip:`snow`,jobs:{core:{name:`Into the whiteout`,line:`Cross the thundersnow, drop the probe at the center, get out before the ice wins.`}},sample(e,t,n,r,i){let a=e-_3.x,o=n-_3.z,s=Math.hypot(a,o)+1,c=(e*.72+n*.69)/1e3,l=g3(.35,.95,Math.sin(c*2.1-r*.085)*.5+.5+.22*Math.sin(c*5.3+r*.06)),u=g3(3300,2300,s)*g3(620,1150,s),d=g3(900,420,s),f=1+.22*Math.sin(r*.8+c*3)+.12*Math.sin(r*2.3),p=(25+9*l+17*u)*f*(1-d*.75);return i.wx=-.74*p,i.wz=.67*p,i.wall=u,i.band=l,i.eye=0,i.wind=p*1.25,i.rain=.45+l*.65+u*.75-d*.3,i.turb=.3+l*.35+u*1.15,i.haze=1,i.light=1-u*.12+d*.12,i.damage=g3(6400,900,s)*.7,i.debris=.1*u,i.pressure=1e3-36*g3(8e3,300,s),i.core=s,i.ice=(.5+l*.4+u*.75)*(1-d),i},glsl:`
    float bandAt(vec2 p){ float s=dot(p,vec2(.72,.69))/1000.; return smoothstep(.35,.95,sin(s*2.1-uTime*.085)*.5+.5+.22*sin(s*5.3+uTime*.06)); }
    float stormHaze(vec3 p){ float r=distance(p.xz,uCore.xy), w=smoothstep(3300.,2300.,r)*smoothstep(620.,1150.,r); return .45+3.0*bandAt(p.xz)+3.8*w+1.8*exp(-max(p.y,0.)/55.)-.3*smoothstep(900.,420.,r); }
    vec3 stormCloud(vec3 p,float h){ float r=distance(p.xz,uCore.xy), w=smoothstep(3500.,2300.,r)*smoothstep(500.,1200.,r); return vec3(1.+w,.16*(1.-w),mix(540.,330.,max(w,bandAt(p.xz)*.6))); }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,radio:{start:`You are cleared into the storm. Center is over the Upper West Side.`,band:`Whiteout. Trust the marker, not your eyes.`,dark:`Power is going. Snow is taking the lines down.`,wall:`Thundersnow ahead. If the wings ice up, hit the boost and shake it off.`,inwall:`Heaviest band. Keep her moving.`,probe:`Probe is away. Pressure is still falling.`,out:`Got it. Now get south before you are a snowball.`,outwall:`Back through the heavy stuff. Watch the ice.`,done:`You are out of it. Coffee is on.`,struck:`Lightning. In a snowstorm. Of course.`}},y3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},b3=[.94,.34],x3=-900,S3=15,C3={x:0,z:0},w3={id:`dust`,name:`Dust storm`,tagline:`A wall of dust a mile high is about to eat the skyline.`,category:`Haboob`,coreName:`Heart of the wall`,core:C3,normal:b3,front:x3,start:{x:-950,y:260,z:7900,heading:-.1},coreRadius:420,escapeRadius:3300,wallAt:2300,cloudBase:900,cloudTop:1500,cloudFloor:-60,cloudDensity:.013,cloudRange:1900,wallMode:!0,visibility:9e3,exposure:.92,clearSky:.9,lightDir:[.8,.24,.5],spin:0,reach:[0,420],damage:.42,build:60,blackout:.8,push:.3,wearRate:.6,fall:.8,surge:.1,waves:2.2,precip:`dust`,dustTint:[1.55,.92,.5],colors:{hazeCold:[.22,.2,.175],hazeWarm:[.62,.42,.22],zenith:[.05,.08,.13],cloudLight:[.25,.22,.19],flash:[1,.82,.66],sun:[1.75,1.12,.62]},lightning:{every:[3,9],boltShare:.25,landmarkShare:.2},arcs:1,jobs:{core:{name:`Into the wall`,line:`Fly blind to the heart of it, drop the probe, and find daylight again.`}},reset(){this.front=x3,this.tick(0,0,{})},tick(e,t,n){this.front=x3+S3*t;let r=this.front-1500;C3.z=-1900+r*b3[1]*.4,C3.x=(r-b3[1]*C3.z)/b3[0]},sample(e,t,n,r,i){let a=e*b3[0]+n*b3[1]-this.front,o=Math.hypot(e-C3.x,n-C3.z)+1,s=1-y3(1e3,1450,t),c=y3(90,-160,a)*s,l=y3(-250,-900,a)*s,u=1+.2*Math.sin(r*1.1+n*.002),d=y3(1500,0,a),f=(7+16*d+14*c+6*l)*u;return i.wx=b3[0]*f+Math.sin(n*.004+r*.4)*7*c,i.wz=b3[1]*f+Math.cos(e*.004+r*.3)*7*c,i.up=y3(260,0,Math.abs(a))*9,i.wall=c,i.band=0,i.eye=0,i.clear=1-c,i.wind=f*1.35,i.rain=c*1.25+y3(500,0,a)*.25,i.turb=.15+d*.2+c*.8+l*.35,i.haze=1,i.light=1-c*.28-l*.22,i.damage=c*.7,i.debris=c*.5,i.pressure=1008-9*c-6*y3(1500,200,o),i.core=o,i.roar=y3(900,0,Math.abs(a))*.5,i},glsl:`
    float ahead(vec2 p){ return dot(p,uFront.xy)-uFront.z; }
    float stormHaze(vec3 p){ return .35+1.6*smoothstep(700.,0.,ahead(p.xz))*exp(-max(p.y,0.)/90.); }
    // The face: billows that roll upward and outward, with a nose low down and a ragged top
    vec3 stormCloud(vec3 p,float h){
      float d=ahead(p.xz); if(d>520.) return vec3(0.); vec3 q=p; q.xz-=uFront.xy*uFront.z; q.y-=uTime*13.; q.xz-=uFront.xy*uTime*5.;
      float a=texture(uNoise3,q/vec3(1250.,900.,1250.)).r, b=texture(uNoise3,q/vec3(430.,360.,430.)+.37).g, c=texture(uNoise3,q/vec3(170.,150.,170.)).g; float y=max(p.y,0.), nose=150.*exp(-pow((y-170.)/210.,2.))-pow(y/1350.,2.)*330.;
      float e=d-nose-(a-.5)*560.-(b-.5)*210.-(c-.5)*60.; float top=1.-smoothstep(-150.,60.,y-1190.-(texture2D(uNoise2,vec2(dot(p.xz,vec2(-uFront.y,uFront.x))/5200.+uTime*.002,.2)).a-.5)*520.-(b-.5)*190.);
      return vec3(smoothstep(18.,-46.,e)*top*mix(1.7,.2,smoothstep(-120.,-620.,e))*(.55+.9*b),-1.6,-520.); }
    float stormSkip(vec3 ro,vec3 rd){ float s=ahead(ro.xz)-500.; if(s<=0.) return 0.; float k=-dot(rd.xz,uFront.xy); return k<1e-3?1e6:s/k; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,radio:{start:`That brown line over Jersey is not haze. That is the wall. It is moving at you.`,dark:`It is on the river. Midtown is next.`,wall:`Going in. You will lose sight of everything. Fly the marker.`,inwall:`Dust in the intakes. Get this done fast.`,probe:`Probe is away. Reading static charge off the scale.`,out:`Got it. Turn for daylight. East, go east.`,outwall:`Still in it. Keep going.`,done:`Blue sky. You are out.`,struck:`Static discharge! Instruments are jumping!`}},T3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},E3=[.8,.6],e6=-2300,t6=26,n6={x:0,z:0},r6=[n3,o3,h3,v3,w3,{id:`derecho`,name:`Derecho`,tagline:`A hundred-mile line of wind and lightning, one shelf cloud wide.`,category:`Bow echo`,coreName:`Bow apex`,core:n6,normal:E3,front:e6,start:{x:-900,y:240,z:7900,heading:-.05},coreRadius:450,escapeRadius:3e3,wallAt:2600,cloudBase:700,cloudTop:3e3,cloudFloor:170,cloudDensity:.021,cloudAir:.3,shade:!0,visibility:6200,exposure:1.05,lightDir:[.62,.12,.78],spin:0,reach:[0,900],damage:.9,build:40,blackout:.9,push:.3,wearRate:1.05,surge:.5,waves:5.5,precip:`rain`,hunt:!0,colors:{hazeCold:[.06,.088,.1],hazeWarm:[.4,.32,.23],zenith:[.022,.034,.045],cloudLight:[.16,.215,.235],flash:[.72,.84,1]},lightning:{every:[.35,1.7],boltShare:.5,landmarkShare:.4},arcs:1,jobs:{core:{name:`Break the line`,line:`Punch through the shelf, drop the probe at the apex, get out ahead of it.`}},reset(){this.front=e6,this.tick(0,0,{})},tick(e,t){this.front=e6+t6*t;let n=this.front-850;n6.z=1500,n6.x=(n-E3[1]*n6.z)/E3[0],n6.x>1800&&(n6.x=1800)},sample(e,t,n,r,i){let a=e*E3[0]+n*E3[1]-this.front,o=Math.hypot(e-n6.x,n-n6.z)+1,s=T3(120,-260,a),c=T3(-150,-700,a)*(1-T3(-2600,-4200,a)),l=1+.18*Math.sin(r*1.3+n*.002)+.1*Math.sin(r*3.1),u=T3(2600,300,o),d=T3(1300,0,a),f=(9+9*d+24*s+13*s*u)*l;return i.wx=E3[0]*f,i.wz=E3[1]*f,i.up=T3(420,0,Math.abs(a-120))*12-c*4,i.wall=c*(.6+.4*u),i.band=s,i.eye=0,i.wind=f*1.2,i.rain=.06+s*.45+c*.95,i.turb=.2+d*.3+s*.6+c*.65,i.haze=1,i.light=1-c*.15,i.damage=s*(.6+.4*u),i.debris=s*(1-T3(150,600,t))*.8,i.hail=0,i.pressure=1004-10*u-5*s,i.core=o,i.roar=T3(1200,-200,a)*.35,i},glsl:`
    float ahead(vec2 p){ return dot(p,uFront.xy)-uFront.z; }
    float stormHaze(vec3 p){ float d=ahead(p.xz), w=texture2D(uNoise2,vec2(dot(p.xz,vec2(-uFront.y,uFront.x))/2600.,uTime*.01)).a; return .24+3.2*smoothstep(-60.+260.*(w-.5),-900.,d)*(1.-.75*smoothstep(-2600.,-4400.,d)); }
    // Shelf: stacked plates on a steep face at the gust front, each one catching light on top and dark beneath,
    // with rain-lit turquoise under the lip and a torn ceiling running out ahead.
    vec4 plates(vec3 p){ // x: distance ahead of the bowed front, y: height within a plate 0..1, z: plate number, w: how crisp the layering is here
      float d=ahead(p.xz), al=dot(p.xz,vec2(-uFront.y,uFront.x)); vec4 n1=texture2D(uNoise2,vec2(al/9000.,.3)), n2=texture2D(uNoise2,vec2(al/2300.,p.y/2600.+.71)), n3=texture2D(uNoise2,vec2(al/760.,p.y/900.+uTime*.002));
      d+=(n1.a-.5)*800.+(n2.b-.5)*190.; float y=max(p.y-185.+d*.13+(n2.a-.5)*260.+(n3.a-.5)*60.,0.)/1250.; y=5.4*pow(y,.68); return vec4(d,fract(y),floor(y),smoothstep(.36,.66,n3.b*.5+n2.a*.5)); }
    vec3 stormCloud(vec3 p,float h){
      vec4 q=plates(p); float d=q.x, y=max(p.y-250.,0.);
      float lip=190.-y*.40+(110.*smoothstep(0.,.35,q.y)*smoothstep(1.,.7,q.y)+120.*hash11(q.z*3.7+2.))*(.35+.65*q.w);
      float shelf=smoothstep(lip+30.,lip-90.,d)*smoothstep(-1900.,-700.,d); float base=mix(1650.,mix(620.,225.,smoothstep(-1700.,-300.,d)),smoothstep(900.,60.,d));
      return vec3(mix(.45,1.,smoothstep(1300.,100.,d))+shelf*1.7,mix(.42,-.45,shelf),mix(base,215.,shelf)); }
    void stormShade(vec3 p,float dens,inout vec3 L){
      vec4 q=plates(p); float on=smoothstep(560.,260.,q.x)*smoothstep(1500.,800.,p.y), lo=smoothstep(400.,205.,p.y);
      float plate=smoothstep(.0,.8,q.y)*(1.-.6*smoothstep(.88,1.,q.y)), fine=.5+.5*sin(q.y*19.+q.z*2.); float s=mix(.58,mix(.24,.92,plate)*(.7+.45*hash11(q.z*1.3)),.3+.7*q.w)*(.94+.12*fine); L*=mix(1.,s,on);
      L+=on*(vec3(.006,.05,.046)*lo*(.5+.5*q.w)+vec3(.006,.015,.017)*plate); }
    float stormSkip(vec3 ro,vec3 rd){ return 0.; }
    vec4 stormFunnel(vec3 p){ return vec4(0.); }
  `,radio:{start:`Line of storms two hundred miles long, coming in off Jersey. You are looking at the front edge.`,band:`Gust front! That is ninety miles an hour, all one direction.`,dark:`Hoboken just went dark. The whole grid is rolling over.`,wall:`Shelf cloud dead ahead. Go under it.`,inwall:`You are behind the line. Trees are going down everywhere.`,probe:`Probe away at the apex.`,out:`Good. Now outrun it.`,outwall:`Keep going. It is chasing you.`,done:`You beat the line. Nice flying.`,struck:`Direct hit! You still have all your engines?`}}],i6={id:`core`,name:`Into the core`,line:`Reach the center, drop the probe, get out alive.`,fits:()=>!0,start(e){e.lane=e.storm.river?e.sea.channel(9500,-2500,-800):null},step(e){let{W:t,storm:n}=e;e.phase===`in`?(t.core<(n.wallAt??5200)&&e.radio(`wall`),t.wall>.7&&e.radio(`inwall`),t.eye>.6&&e.radio(`eye`),t.core<n.coreRadius&&(e.phase=`drop`,e.dropT=0,e.fx.probe.visible=!0,e.probeV=-4,e.probeP=new J(e.flight.x,e.flight.y-5,e.flight.z),e.radio(`probe`),e.audio.release(),e.onCut?.())):e.phase===`drop`?e.dropT>(n.dropShot??5)&&(e.phase=`out`,e.radio(`out`),e.onCut?.()):e.phase===`out`&&(t.wall>.5&&e.radio(`outwall`),t.core>n.escapeRadius&&(e.radio(`done`),e.finish(!0)))},target(e){let{storm:t,flight:n,W:r}=e,i=e.core;if(e.phase===`in`&&e.lane&&n.z>i.z+2700){let i=n.z-1500;return{x:e.lane(i)-40,y:170,z:i,label:t.coreName??`Core`,dist:r.core-t.coreRadius,alt:190}}if(e.phase===`in`)return{x:i.x,y:Math.max(n.y,150),z:i.z,label:t.coreName??`Core`,dist:r.core-t.coreRadius};let a=Math.atan2(n.x-i.x,-(n.z-i.z));return{x:i.x+Math.sin(a)*t.escapeRadius,y:n.y,z:i.z-Math.cos(a)*t.escapeRadius,label:`Clear air`,dist:t.escapeRadius-r.core}},bot(e){return{...this.target(e),boost:e.ice>.6}},meter:()=>null,score:e=>(e.said.has(`probe`)?.55:0)+(e.phase===`done`?.45:0),stats:e=>[[`Lowest pressure`,`${Math.round(e.minP)} mb`]],debrief:(e,t)=>t?null:e.said.has(`probe`)?`The probe got its data out before you went quiet.`:`You never reached the core. Climb out of the debris and try again.`},a6=-5400,o6=78,s6=Math.random,c6={id:`surge`,name:`Ride the surge`,line:`A wall of water is going up the Hudson. Ride its crest and scan it.`,fits:e=>!!e.bore,start(e){return Object.assign(e,{scan:0,lock:0,crestV:98,lostLock:0,foamT:0,hitT2:0,ownBore:!0}),e.env.uBore.value.set(8750,30,85,1.6),e.lane=e.sea.channel(9e3,-6e3,-800),{x:-760,y:92,z:8960,heading:0}},step(e,t){let n=e.flight,r=e.env.uBore.value,i=e.t,a=Math.max(0,Math.sin(i*.29-.9)),o=n.z-r.x;e.crestV+=(92+a*46+Math.max(-14,Math.min(10,(150-o)*.06))-e.crestV)*(1-Math.exp(-t*.9)),r.x-=e.crestV*t,r.y=30*Math.min(1,Math.max(0,(r.x-a6)/900));let s=e.sea.level+r.y,c=n.y<s+92,l=o>-120&&o<480,u=e.sea.shore(n.x,r.x)>6||e.sea.shore(n.x,n.z)>6,d=c&&l&&u;if(e.lock+=(+!!d-e.lock)*(1-Math.exp(-t*3)),d?(e.scan=Math.min(1,e.scan+t/o6),e.lostLock=0):e.lostLock+=t,e.surf=Math.max(0,1-Math.abs(o-40)/700)*Math.max(0,1-(n.y-s)/300),e.scan>.02&&e.say(`s1`,`Lock. That is the crest right under you. Stay with it.`),e.scan>.3&&e.say(`s2`,`Good picture. It is going to hit the Battery. Do not look away.`),a>.75&&e.say(`s3`,`It is accelerating. Boost, or you lose it.`),e.scan>.65&&e.say(`s4`,`We can see where it breaks now. Midtown has a warning because of you.`),e.lostLock>3&&e.say(`lost`+(i/14|0),o>480?`You are falling behind. Boost.`:o<-120?`You are out ahead of it. Weave and let it catch you.`:c?`You are over land. Get back on the river.`:`Too high. Get down on the crest.`,3),(e.foamT-=t)<0){e.foamT=.035;let t=n.x+(s6()-.5)*760,i=r.x-6-s6()*26;e.sea.shore(t,i)>12&&e.fx.puff({x:t,y:s*(.72+s6()*.3),z:i},{x:0,y:9+s6()*8,z:-26},10+s6()*17,1.9+s6(),[.7,.74,.76])}if((e.hitT2-=t)<0){e.hitT2=.05;let t=n.x+(s6()-.5)*2400,i=r.x-s6()*60,a=e.sea.shore(t,i);if(a>3&&a<34){for(let n=0;n<3;n++)e.fx.puff({x:t+(s6()-.5)*24,y:6+n*9,z:i-8},{x:(s6()-.5)*16,y:52+s6()*44,z:-18},24+s6()*22,3+s6()*1.3,[.68,.72,.74]);e.audio.crash(Math.hypot(t-n.x,i-n.z))}}(e.scan>=1||r.x<-5150)&&e.finish(e.scan>.4)},target(e){let t=e.flight,n=e.env.uBore.value,r=e.lane(n.x-600);return e.lock>.5&&Math.abs(t.x-e.lane(t.z))<260?null:{x:r,y:60,z:n.x-600,label:`Crest`,dist:Math.hypot(t.x-r,t.z-n.x)}},bot:e=>{let t=e.flight,n=e.env.uBore.value,r=t.z-n.x;return{x:e.lane(t.z-700),z:t.z-700,y:0,alt:95,boost:r>230}},meter:e=>({text:e.lock>.5?`Scanning the crest`:`Signal lost`,v:e.scan,hot:e.lock>.5}),score:e=>Math.min(1,e.scan*1.02),stats:e=>[[`Crest mapped`,`${Math.round(e.scan*100)}%`]],debrief:(e,t)=>t?e.scan>.95?`You surfed a hundred-foot surge past Manhattan and never lost it.`:`Enough of the crest to warn the city. Stay lower and closer for the rest.`:`The surge got away. Boost when it accelerates and stay low.`},l6=[11,0,3,4,6,7],u6=[`Ferry Molly B`,`Ferry Kill Van`,`Barge crew`,`Tug Marjorie`,`Ferry North River`,`Tug Little Red`],d6=210,f6=Math.random,p6=[1,.1,.05],m6={id:`mayday`,name:`Mayday`,line:`Six crews adrift, firing flares. Drop each one a raft, low and close.`,fits:e=>!e.wallMode,start(e){return e.left=d6,e.saved=0,e.crews=l6.map((e,t)=>({v:e,name:u6[t],done:!1,best:1e9,flareT:1+t*1.3,flare:null,p:{x:0,z:0}})),{x:-100,y:170,z:9700,heading:.06}},step(e,t){let n=e.flight,{fx:r,sea:i}=e;e.left-=t,e.say(`m1`,`Coast Guard cannot launch in this. You are all they have. Look for the red flares.`);for(let a of e.crews){m2(a.v,e.env.uTime.value,i.amp,a.p);let{x:o,z:s}=a.p,c=i.height(o,s),l=Math.hypot(n.x-o,n.z-s),u=n.y-c;a.done||r.light(o,c+13,s,34,p6,1.1+f6()*.7),(a.flareT-=t)<0&&!a.done&&l<7e3&&(a.flareT=9.5+f6()*4,a.flare={x:o,y:c+12,z:s,t:0});let d=a.flare;if(d){d.t+=t;let n=d.t<2.3;d.y+=(n?78*(1-d.t/2.9):-5.5)*t,d.x+=e.W.wx*.16*t,d.z+=e.W.wz*.16*t;let i=n?1:Math.max(0,1-(d.t-7.5)/1.6);d.t>9.2?a.flare=null:(r.light(d.x,d.y,d.z,n?40:95,p6,(n?1.6:3.4)*Math.min(1,i)*(.85+f6()*.3)),f6()<t*11&&l<3500&&r.puff(d,{x:0,y:1,z:0},4,3.4,[1.5,.3,.22]))}if(a.done)continue;let f=l<240&&u<175;f&&(l<60||l>a.best+.5)?(a.done=!0,e.saved++,r.drop(`raft`,n.x,n.y-5,n.z,Math.sin(n.heading)*n.speed*.55+(o-n.x)*.35,-Math.cos(n.heading)*n.speed*.55+(s-n.z)*.35),e.audio.release(),e.style(u<70?`Right on the deck`:`Raft away`,u<70?14:5),e.say(`r`+a.v,[`${a.name}: raft is in the water. We see it. God bless you.`,`${a.name}: we have it! We are getting them in now.`,`${a.name}: got the line. All hands accounted for.`][e.saved%3],4.5)):l<260&&u>=175&&e.say(`hi`+a.v,`Too high for a drop. Come back round, lower.`,3),a.best=f?Math.min(a.best,l):1e9}e.left<60&&e.say(`m2`,`One minute. After that there is nobody left to drop to.`),e.saved===5&&e.say(`m3`,`Five down. One more crew out there.`),(e.saved===6||e.left<=0)&&e.finish(e.saved>=3)},target(e){let t=e.flight,n=null,r=1e9,i=Math.sin(t.heading),a=-Math.cos(t.heading);for(let o of e.crews){if(o.done)continue;let e=o.p.x-t.x,s=o.p.z-t.z,c=Math.hypot(e,s),l=c*(1.35-.35*(e*i+s*a)/(c+1));l<r&&(r=l,n=o)}return n&&{x:n.p.x,y:14,z:n.p.z,label:n.name,dist:Math.hypot(n.p.x-t.x,n.p.z-t.z)}},bot(e){let t=this.target(e);return t&&{...t,alt:75,boost:t.dist>1400}},meter:e=>({text:`${e.saved} of 6 crews`,v:Math.max(0,e.left/d6),hot:e.left>45,clock:Math.max(0,Math.ceil(e.left))}),score:e=>e.saved/6*.88+(e.saved===6?.12*Math.min(1,e.left/60):0),stats:e=>[[`Crews reached`,`${e.saved} of 6`]],debrief:(e,t)=>t?e.saved===6?`Every crew has a raft. Nobody was left out there.`:`${e.saved} crews have a raft tonight because of you.`:`Most of them are still out there. Head for the nearest flare first.`},h6=23,g6=200,_6=3,v6={},y6={id:`intercept`,name:`Intercept`,line:`Get in front of it and drop pods in its path. Three have to go up the funnel.`,fits:e=>!!e.track,start(e){Object.assign(e,{pods:[],caught:0,left:8,wait:0})},zone(e){return e.storm.track(e.t+(e.offset??0)+h6,v6)},step(e,t){let n=e.flight,r=this.zone(e),i=e.core,a=Math.hypot(n.x-r.x,n.z-r.z),o=n.y-e.sea.level;e.wait-=t,e.say(`i1`,`It is heading up the river. Get in front of it and stay low. The pods do the rest.`);let s=1-Math.min(1,e.t*1.2%1);if(e.wait<0&&e.left)for(let t=0;t<4;t++){let n=t*1.571+e.t*.4;e.fx.light(r.x+Math.cos(n)*130,9+e.sea.height(r.x,r.z),r.z+Math.sin(n)*130,22,[1,.42,.12],.7+s*1.6)}e.wait<0&&e.left&&a<175&&o<230?(e.wait=7,e.left--,e.pods.push({x:n.x,z:n.z,best:1e9,drop:e.fx.drop(`pod`,n.x,n.y-5,n.z,Math.sin(n.heading)*34,-Math.cos(n.heading)*34)}),e.audio.release(),e.style(o<90?`Pod away, on the deck`:`Pod away`,o<90?10:4)):a<200&&o>=230&&e.say(`hi`+(e.t/9|0),`Too high. The pod will blow away. Lower.`,3);for(let t of e.pods){if(t.done)continue;t.x=t.drop.x,t.z=t.drop.z;let n=Math.hypot(i.x-t.x,i.z-t.z);n<165&&t.drop.wet?(t.done=!0,e.caught++,t.drop.lift={a:Math.atan2(t.z-i.z,t.x-i.x),r:n},t.drop.live=!0,e.audio.chime(3),e.style(`Pod in the funnel`,15),e.talkT=0,e.say(`c`+e.caught,[`One pod is in! Look at those numbers!`,`Second pod is up! Wind at the wall is two hundred and ten!`,`Third one! We have the whole funnel! Get out of there!`][e.caught-1]??`Another one in!`)):n>t.best+260&&(t.done=!0,e.say(`miss`+e.pods.indexOf(t),`That one missed. It wobbled off the line. Go again.`,4)),t.best=Math.min(t.best,n)}e.t>140&&e.say(`i2`,`It makes landfall in Midtown in about a minute. We need that data now.`),(e.caught>=_6||e.t>g6)&&e.finish(e.caught>=2)},target(e){let t=this.zone(e);return e.wait>0||!e.left?{x:e.core.x,y:200,z:e.core.z,label:`Tornado`,dist:Math.hypot(e.core.x-e.flight.x,e.core.z-e.flight.z)}:{x:t.x,y:20,z:t.z,label:`Drop zone`,dist:Math.hypot(t.x-e.flight.x,t.z-e.flight.z)}},bot(e){let t=this.zone(e),n=e.flight,r=Math.hypot(t.x-n.x,t.z-n.z);if(e.wait>0){let t=e.storm.track(e.t+60,{});return{x:t.x,y:0,z:t.z,alt:120}}return{x:t.x,y:0,z:t.z,alt:100,boost:r>1500}},meter:e=>({text:`${e.caught} of ${_6} pods in`,v:Math.max(0,1-e.t/g6),hot:e.t<150,clock:Math.max(0,Math.ceil(g6-e.t))}),score:e=>Math.min(1,e.caught/_6*.85+(e.caught>=_6?.15*Math.min(1,(g6-e.t)/70):0)),stats:e=>[[`Pods in the funnel`,`${e.caught} of ${_6}`]],debrief:(e,t)=>t?e.caught>=_6?`Nobody has ever seen inside one like that. The warning went out nine minutes early.`:`Some data is better than none. Get further ahead next time and drop in the middle of the zone.`:e.caught?`One pod is not enough to go on. Get in front of it again, low, and drop in the middle of the zone.`:`Nothing went up the funnel. Get in front of it, low, and fly through the drop zone.`},b6={x:-640,z:7120},x6=260,S6=520,C6={id:`escort`,name:`Lead them out`,line:`A rescue helicopter is lost in the whiteout. Find it and lead it home.`,fits:e=>e.precip===`snow`,start(e){e.heli??=function(e){let t=new ri,n=(t,n=.45,r=0)=>e.solid(t,n,r),r=n(0xc8260c),i=n(0xc9cdcd),a=n(1053978,.25),o=(e,n,r=0,i=0,a=0,o=t)=>{let s=new X(e,n);return s.position.set(r,i,a),o.add(s),s};o(new fd(1,20,14).scale(1.35,1.45,3.7),r),o(new fd(1,18,12).scale(1.2,1.12,1.9),a,0,.12,-2.05),o(new nl(2.74,.5,4.4),i,0,-.15,.4),o(new il(.75,.32,6.4,12).rotateX(Math.PI/2).translate(0,0,0),r,0,.55,5.6).rotation.y=Math.PI,o(new nl(.22,2.7,1.5),i,0,1.8,8.9),o(new nl(3.6,.14,.9),i,0,.7,7.8),o(new nl(1.4,.75,2.9),i,0,1.6,.5),o(new il(.13,.13,1,8),a,0,2.3,.3);for(let e of[1,-1]){o(new il(.09,.09,5.2,6).rotateX(Math.PI/2),a,e*1.35,-1.85,0);for(let t of[-1.2,1.3])o(new il(.06,.06,1,5),a,e*1.15,-1.4,t)}let s=new ri;s.position.set(0,2.8,.3),t.add(s);for(let e=0;e<4;e++){let t=o(new nl(6.6,.05,.4).translate(3.6,0,0),a,0,0,0,s);t.rotation.y=e*Math.PI/2}let c=o(new rl(6.9,40).rotateX(-Math.PI/2),new Eo({color:9082268,transparent:!0,opacity:.13,depthWrite:!1,side:2}),0,2.85,.3),l=new ri;l.position.set(.25,2.4,9.2),t.add(l),o(new nl(.04,2.6,.22),a,0,0,0,l),o(new nl(.04,.22,2.6),a,0,0,0,l);let u=o(new al(34,190,28,1,!0).translate(0,-95,0),new xd({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying float vZ,vF; void main(){ vZ=-position.y/190.; vec3 n=normalize(normalMatrix*normal), e=normalize((modelViewMatrix*vec4(position,1.)).xyz); vF=pow(abs(dot(n,e)),1.8); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float vZ,vF; void main(){ gl_FragColor=vec4(vec3(.93,.96,1.)*vF*.05*(1.-vZ)*(1.-vZ)/(.05+vZ),1.); }`}),0,-1.4,-2.4);return t.visible=!1,t.traverse(e=>{e.frustumCulled=!1}),e.group.add(t),{g:t,hide(){t.visible=!1},place(e,n,r){t.visible=!0,t.position.set(e.x,e.y,e.z),t.rotation.set(e.pitch,-e.a,-e.bank,`YXZ`),s.rotation.y+=r*31,l.rotation.x+=r*60,c.rotation.y+=r,u.rotation.set(.5+Math.sin(n*.7)*.3,0,Math.sin(n*.9)*.42)}}}(e.fx);let t=e.lane=e.sea.channel(9e3,-7e3,-800);return Object.assign(e,{left:x6,got:!1,lost:0,close:0,tot:0,safe:1,h:{x:t(-3300)+60,y:175,z:-3300,vx:0,vy:0,vz:0,a:0,bank:0,pitch:0}}),{x:t(1500),y:210,z:1500,heading:.3}},step(e,t){let n=e.flight,r=e.h,i=Math.hypot(n.x-r.x,n.z-r.z,n.y-r.y),a=e.t;e.left-=t,e.say(`e1`,`Angel Two is a medevac with a patient on board. She has lost all her instruments. Find her strobe.`),!e.got&&i<420&&(e.got=!0,e.style(`Contact`,10),e.talkT=0,e.say(`e2`,`Angel Two: I see your lights! I am on your wing. Take us home, slowly.`,6));let o=e.lane(-3300)+60+Math.sin(a*.2)*60,s=-3300+Math.cos(a*.17)*60,c=175,l=22;if(e.got){let u=i<S6;if(e.tot+=t,u){e.lost=0,e.close+=t;let i=Math.sin(n.heading),a=-Math.cos(n.heading),u=Math.hypot(b6.x-r.x,b6.z-r.z);u<700?(o=b6.x,s=b6.z,c=Math.max(26,u*.16),l=74,u<90&&e.finish(!0)):(o=n.x+i*135-a*58,s=n.z+a*135+i*58,c=Math.max(70,n.y+6),l=91)}else e.lost+=t,o=r.x,s=r.z,c=r.y,l=12,e.say(`far`+(a/12|0),`Angel Two: I lost you! Holding here. Come back!`,4);u&&a>95&&e.say(`e3`,`Angel Two: patient is stable. I can almost see the river now.`),u&&r.z>4200&&e.say(`e4`,`Kermit base to Angel Two: pad lights are on at Governors Island.`)}let u=o-r.x,d=s-r.z,f=Math.hypot(u,d)+.01,p=Math.min(l,f*.55),m=1-Math.exp(-t*1.7);r.vx,r.vz,r.vx+=(u/f*p-r.vx)*m,r.vz+=(d/f*p-r.vz)*m,r.vy+=(Math.max(-9,Math.min(9,(c-r.y)*.5))-r.vy)*m;let h=n.safety.close(r.x,r.z);r.x+=r.vx*t,r.z+=r.vz*t,r.y=Math.max(r.y+r.vy*t,r.z>6600&&!h?20:h+35);let g=Math.hypot(r.vx,r.vz),_=g>8?Math.atan2(r.vx,-r.vz):r.a,v=Math.atan2(Math.sin(_-r.a),Math.cos(_-r.a));if(r.a+=v*Math.min(1,t*2.2),r.bank+=(Math.max(-.5,Math.min(.5,v*.9))-r.bank)*m,r.pitch+=(-Math.min(.22,g*.0024)-r.pitch)*m,e.heli.place(r,a,t,e.env,i),e.fx.light(r.x,r.y+3,r.z,40,[1,.12,.06],a*1.4%1<.12?5:.25),e.fx.light(r.x,r.y-1.5,r.z,26,[1,.97,.9],1.1),e.got)for(let t=0;t<6;t++){let n=t/6*6.283;e.fx.light(b6.x+Math.cos(n)*26,12,b6.z+Math.sin(n)*26,26,[.25,1,.45],1.4+((a*2+t/6)%1<.3?2.4:0))}e.left<50&&e.say(`e5`,`Angel Two is low on fuel. She needs that pad now.`),e.left<=0&&e.finish(!1)},end(e){e.heli?.hide()},target(e){let t=e.flight,n=e.h,r=Math.hypot(t.x-n.x,t.z-n.z);return!e.got||r>S6*.8?{x:n.x,y:n.y,z:n.z,label:`Angel Two`,dist:r}:{x:b6.x,y:30,z:b6.z,label:`Landing pad`,dist:Math.hypot(b6.x-t.x,b6.z-t.z)}},bot(e){let t=e.flight,n=e.h,r=Math.hypot(t.x-n.x,t.z-n.z);if(!e.got)return{x:n.x,y:0,z:n.z,alt:190,boost:e.ice>.6};if(r>330)return{x:n.x,y:0,z:n.z,alt:190};let i=t.z<6400?t.z+700:b6.z;return{x:t.z<6400?e.lane(i):b6.x,y:0,z:i,alt:170,boost:e.ice>.7}},meter:e=>({text:e.got?e.lost>0?`She lost you`:`On your wing`:`Find Angel Two`,v:Math.max(0,e.left/x6),hot:e.got&&e.lost===0,clock:Math.max(0,Math.ceil(e.left))}),score:e=>e.won?.6+.25*Math.min(1,e.close/Math.max(e.tot,1))+.15*Math.min(1,e.left/70):e.got?.2:0,stats:e=>[[`Kept in formation`,`${e.tot?Math.round(e.close/e.tot*100):0}%`]],debrief:(e,t)=>t?`Angel Two is on the pad. The patient is on the way to surgery.`:e.got?`She ran out of fuel holding for you. Boost only when the ice makes you.`:`You never found her. Follow the marker north and look for the strobe.`},w6=62,T6=-6200,E6=30,eb=430,tb={id:`skim`,name:`Skim the wall`,line:`Fly the face of it, close enough to scan, without being swallowed.`,fits:e=>!!e.wallMode,start(e){return Object.assign(e,{scan:0,lock:0,off:0,gap:900}),{x:-1700,y:330,z:5900,heading:-.12}},step(e,t){let n=e.flight,r=e.storm,[i,a]=r.normal,o=e.gap=n.x*i+n.z*a-r.front,s=o>E6&&o<eb&&n.y<700;e.lock+=(+!!s-e.lock)*(1-Math.exp(-t*3)),s?(e.scan=Math.min(1,e.scan+t/w6*(o<200?1.35:1)),e.off=0):e.off+=t,e.say(`k1`,`Turn in and run along the face. Closer is better. Do not let it take you.`),e.scan>.25&&e.say(`k2`,`Beautiful. We can see it folding over on itself.`),e.scan>.6&&e.say(`k3`,`It just took the Jersey waterfront. Keep going.`),s&&o<130&&(e.tight=(e.tight??0)+t,e.tight>4&&(e.tight=-5,e.style(`Hand in the dust`,9))),e.off>3.5&&e.say(`w`+(e.t/13|0),o<=E6?`You are in it! Turn right, get back to daylight!`:n.y>=700?`Too high. Come down the face.`:`Too far out. Turn left, toward the wall.`,3),(e.scan>=1||n.z<T6)&&e.finish(e.scan>.4)},target(e){if(e.lock>.5)return null;let t=e.flight,[n,r]=e.storm.normal,i=e.gap-170;return{x:t.x-n*i+r*700,y:t.y,z:t.z-r*i-n*700,label:e.gap<E6?`Daylight`:`The wall`,dist:Math.max(30,Math.abs(i))}},bot(e){let t=e.flight,[n,r]=e.storm.normal,i=e.gap-170;return{x:t.x-n*i+r*520,z:t.z-r*i-n*520,y:0,alt:360}},meter:e=>({text:e.lock>.5?`Scanning the face`:e.gap<E6?`Swallowed`:`Get closer`,v:e.scan,hot:e.lock>.5}),score:e=>e.scan,stats:e=>[[`Face scanned`,`${Math.round(e.scan*100)}%`]],debrief:(e,t)=>t?e.scan>.95?`You ran the whole face with a wingtip in the dust.`:`Good scan. Get inside two hundred yards for the rest.`:`Turn left into the wall and hold just outside it.`},nb=12,rb=150,ib=Math.random,ab=[.34,.55,1],ob={id:`strikes`,name:`Strike hunter`,line:`Race to where lightning is about to hit. Be close when it does, but not under it.`,fits:e=>!!e.hunt,start(e){return Object.assign(e,{got:0,seen:0,left:rb,q:null,gapT:3}),e.lane=e.sea.channel(9e3,-7e3,-800),{x:-800,y:230,z:7800,heading:0}},step(e,t){let n=e.flight;if(e.left-=t,e.say(`h1`,`Our sensors see charge building before each strike. Blue glow. Get next to it and stay there.`),!e.q&&(e.gapT-=t)<0){let t=n.heading+(ib()<.5?-1:1)*(.5+ib()*.5),r=950+ib()*450,i=n.x+Math.sin(t)*r,a=n.z-Math.cos(t)*r,o=e.lane(a);e.sea.shore(i,a)<60&&(i+=(o-i)*.75),(a<-5200||a>9300)&&(a=n.z+(a<0?1:-1)*900);let s=Math.cos(n.heading),c=Math.sin(n.heading),l=(i-n.x)*s+(a-n.z)*c,u=Math.sign(l)||1;Math.abs(l)<480&&(i+=s*(480-Math.abs(l))*u,a+=c*(480-Math.abs(l))*u),e.q={x:i,z:a,t:0,life:9.5+r/420,y:640}}let r=e.q;if(r){r.t+=t;let i=r.t/r.life,a=Math.hypot(n.x-r.x,n.z-r.z),o=.6+ib()*.8;for(let t=0;t<26;t++){let n=t/25,a=Math.min(1,i*1.6),s=14+n*r.y;n<=a&&e.fx.light(r.x+Math.sin(n*9+e.t*3)*9*i,s,r.z+Math.cos(n*7+e.t*2.3)*9*i,24+26*i,ab,(.22+1.1*i*i)*o*(.35+1.1*ib()))}if(i>.8&&e.fx.light(r.x,16,r.z,90,[.7,.8,1],(i-.8)*14*ib()),r.t>=r.life){let t=new J(r.x+(ib()-.5)*200,e.storm.cloudBase+200,r.z+(ib()-.5)*200);e.bolts.hit(t,new J(r.x,2,r.z)),e.seen++,e.closeT=e.t+6;for(let t=0;t<6;t++)e.fx.puff({x:r.x,y:4,z:r.z},{x:(ib()-.5)*40,y:30+ib()*30,z:(ib()-.5)*40},14+ib()*12,1.8,[.8,.85,.95]);if(a<400){let t=a<210;e.got=Math.min(nb,e.got+(t?2:1)),e.jolt=1.3,e.zap=t?.8:.35,e.style(t?`Right on top of it`:`Reading`,t?10:4),a<95&&(e.hurt(11),e.say(`zap`+e.seen,`Too close! That one went through you.`,3))}else e.say(`sl`+e.seen,`Too far for a reading. Boost to the next one.`,2.5);e.q=null,e.gapT=1.1}}e.got>=6&&e.say(`h2`,`Half way. The line is almost on you. Keep hunting.`),(e.got>=nb||e.left<=0)&&e.finish(e.got>=7)},target(e){let t=e.q,n=e.flight;return t&&{x:t.x,y:120,z:t.z,label:`Strike in ${Math.max(0,Math.ceil(t.life-t.t))}`,dist:Math.hypot(t.x-n.x,t.z-n.z)}},bot(e){let t=e.q,n=e.flight;if(!t)return{x:e.lane(n.z-800),z:n.z-800,y:0,alt:200};let r=Math.hypot(t.x-n.x,t.z-n.z);return{x:t.x+130,z:t.z,y:0,alt:190,boost:r>(t.life-t.t)*95+150}},meter:e=>({text:`${e.got} of ${nb} readings`,v:Math.max(0,e.left/rb),hot:e.left>30,clock:Math.max(0,Math.ceil(e.left))}),score:e=>e.got/nb*.85+(e.got>=nb?.15*Math.min(1,e.left/50):0),stats:e=>[[`Readings`,`${e.got} of ${nb}`]],debrief:(e,t)=>t?e.got>=nb?`Twelve readings, all taken from the inside of the flash.`:`Good data. Boost early and circle tight to catch the rest.`:`Watch for the blue glow, boost straight at it, and circle until it goes.`},sb=[[-1700,7650,170],[-250,7300,150],[1250,6250,190],[2500,5250,230],[3900,3900,190],[4550,1900,190],[4500,-100,230],[3650,-1500,330],[4350,-3500,210],[4250,-5100,230],[3e3,-5300,170],[2250,-3700,130],[1150,-1750,120],[250,-100,110],[-150,1900,105],[-350,3700,110]],cb={id:`tour`,name:`City Dash`,line:`Race the rings from the harbor, up the East River, over the park and home. Every ring buys time.`,fits:e=>!!e.clearCity,ring:66,start(e){let t=e.flight.safety,n=(e,n)=>{let r=0;for(let i of[-120,0,120])for(let a of[-120,0,120])r=Math.max(r,t.near(e+i,n+a));return r>25?r+112:0};return e.gates=sb.map(([e,t,r],i)=>{let a=sb[i-1]??[-2900,8900],o=sb[i+1]??[e-100,t+900];return{x:e,z:t,y:Math.max(r,n(e,t)),h:Math.atan2(o[0]-a[0],-(o[1]-a[1]))}}),e.gate=0,e.left=24,e.lap=0,e.fast=0,{x:-3e3,y:210,z:8900,heading:.8}},end(e){e.gates=null},step(e,t){let n=e.flight,r=e.gates[e.gate];if(e.left-=t,e.lap+=t,e.say(`t1`,`Sixteen rings, one lap of the city. Boost the straights.`,4),!r)return;let i=n.x-r.x,a=n.z-r.z,o=i*Math.sin(r.h)-a*Math.cos(r.h),s=Math.hypot(i*Math.cos(r.h)+a*Math.sin(r.h),n.y-r.y);if(e.lastOn<0&&o>=0&&s<190){let t=s<this.ring,n=e.gates[e.gate+1],i=n?Math.hypot(n.x-r.x,n.z-r.z)/150+1.6:0;e.gate++,e.left=Math.min(e.left,22)+(t?i:i*.72),t&&e.fast++,e.x.add(t?`Clean ring`:`Wide`,t?300:80),e.audio.ring?.(t),e.lastOn=-1e4,e.gate===8&&e.say(`t2`,`Halfway. Park is below you, and so is the hail.`,4),e.gate===e.gates.length&&e.finish(!0)}else e.lastOn=o>260||s>900?-1:o,e.left<=0&&e.finish(!1)},target(e){let t=e.gates?.[e.gate],n=e.flight;return t&&{x:t.x,y:t.y,z:t.z,label:`Ring ${e.gate+1}`,dist:Math.hypot(t.x-n.x,t.z-n.z)}},bot(e){let t=this.target(e);return t&&{...t,alt:t.y,boost:t.dist>700}},meter:e=>({text:`Ring ${Math.min(e.gate+1,16)} of 16`,v:Math.max(0,Math.min(1,e.left/24)),hot:e.left>7,clock:Math.max(0,Math.ceil(e.left))}),score:e=>e.gate/16*.7+e.fast/16*.15+(e.gate===16?.15*Math.min(1,e.left/14):0),stats:e=>[[`Rings`,`${e.gate} of 16`],[`Clean`,`${e.fast}`],[`Lap`,`${Math.floor(e.lap/60)}:${String(Math.floor(e.lap%60)).padStart(2,`0`)}`]],debrief:(e,t)=>t?e.fast>13?`That was a clean lap. Nobody flies the city like that.`:`A full lap of New York with a supercell on your back.`:`Out of time. Boost the long straights, ease off for the rings.`},lb=[[`Battery`,350,5650],[`Lower East Side`,2650,4300],[`Chelsea`,1250,1850],[`Murray Hill`,3150,1750],[`Upper West Side`,2900,-2350],[`Yorkville`,4650,-1750],[`Harlem`,4500,-4900],[`Hoboken`,-1500,2500]],ub=200,db=5,fb=[cb,{id:`lights`,name:`Lights on`,night:!0,line:`The city is black. Drop a relay on each substation and bring it back, block by block.`,fits:e=>!!e.clearCity||e.id===`derecho`,start(e){e.left=ub,e.lit=0;let t=e.flight.safety;e.sites=lb.map(([e,n,r],i)=>({name:e,x:n,z:r,y:Math.max(150,t.near(n,r)+85),done:!1,r:0,i,best:1e9})),e.env.uOut.value=1;for(let t of e.env.uLit.value)t.set(0,0,0);return{x:-500,y:230,z:8e3,heading:.25}},end(e){e.env.uOut.value=0;for(let t of e.env.uLit.value)t.set(0,0,0);e.sites=null},step(e,t){let n=e.flight;e.left-=t,e.say(`l1`,`Con Ed is blind. Eight substations are down. Put a relay on each one.`,5),e.left<45&&e.say(`l3`,`Forty five seconds. Bring back what you can.`,4);for(let r of e.sites){if(r.done){r.r<1750&&(r.r=Math.min(1750,r.r+t*(260+r.r*.7)),e.env.uLit.value[r.slot].z=r.r);continue}let i=Math.hypot(r.x-n.x,r.z-n.z),a=n.y-r.y;e.fx.light(r.x,r.y-40,r.z,60,[.25,.6,1],1.1+.9*Math.sin(e.t*5+r.i));let o=i<260&&a<190;o&&(i<70||i>r.best+.5)?(r.done=!0,r.slot=e.lit++,e.env.uLit.value[r.slot].set(r.x,r.z,1),e.fx.drop(`pod`,n.x,n.y-5,n.z,Math.sin(n.heading)*n.speed*.5+(r.x-n.x)*.3,-Math.cos(n.heading)*n.speed*.5+(r.z-n.z)*.3),e.audio.release(),e.audio.surge?.(),e.fx.uArc.value.set(r.x,r.y-40,r.z,0),e.arcLife=0,e.x.add(`${r.name} is back`,500,{chain:3}),e.say(`g`+r.i,[`${r.name} has power!`,`Look at that. ${r.name} just lit up.`,`${r.name} is back. People are cheering on the roofs.`][e.lit%3],3.5)):i<260&&a>=190&&e.say(`h`+r.i,`Too high. Come around lower.`,3),r.best=o?Math.min(r.best,i):1e9}(e.lit===8||e.left<=0)&&(e.lit===8&&!e.endT&&(e.endT=e.t),e.left<=0||e.t>e.endT+2.5)&&e.finish(e.lit>=db)},target(e){let t=e.flight,n=Math.sin(t.heading),r=-Math.cos(t.heading),i=null,a=1e9;for(let o of e.sites??[]){if(o.done)continue;let e=o.x-t.x,s=o.z-t.z,c=Math.hypot(e,s),l=c*(1.35-.35*(e*n+s*r)/(c+1));l<a&&(a=l,i=o)}return i&&{x:i.x,y:i.y,z:i.z,label:i.name,dist:Math.hypot(i.x-t.x,i.z-t.z)}},bot(e){let t=this.target(e);return t&&{...t,alt:t.y+40,boost:t.dist>900}},meter:e=>({text:`${e.lit} of 8 lit`,v:Math.max(0,e.left/ub),hot:e.left>40,clock:Math.max(0,Math.ceil(e.left))}),score:e=>e.lit/8*.88+(e.lit===8?.12*Math.min(1,e.left/50):0),stats:e=>[[`Neighborhoods lit`,`${e.lit} of 8`]],debrief:(e,t)=>t?e.lit===8?`Every light in the city is on, and you did that.`:`${e.lit} neighborhoods have their lights back.`:`Most of the city is still dark. Line them up in one loop, south to north.`},y6,tb,ob,C6,i6,c6,m6,{id:`free`,name:`Free flight`,line:`No clock, no job. Chase balloons, collect postcards, go where you like.`,free:!0,fits:()=>!0,start:e=>({x:-450,y:230,z:7600,heading:.12}),step(e,t){e.hull=Math.min(100,e.hull+t*2.2),e.say(`f1`,`Sky is yours. Pause when you want to come home.`,4)},target:()=>null,meter:e=>null,bot:e=>({x:Math.sin(e.t*.05)*1500,z:7e3-e.t*60,y:260,alt:260}),score:()=>1,stats:()=>[],debrief:()=>`Good flight.`}],pb=e=>fb.filter(t=>t.fits(e)),mb=e=>document.querySelector(e),hb=new URLSearchParams(location.search),gb={el:mb(`#stage`),w:0,h:0,rotated:!1},_b=matchMedia(`(pointer: coarse)`).matches,vb=e=>{mb(`#msg`).textContent=e,document.body.classList.add(`error`)},yb={rain:0,snow:1,dust:2};(async function(){let e=function(){let e=new URLSearchParams(location.search).get(`q`),t=matchMedia(`(pointer: coarse)`).matches||/iPhone|iPad|Android/i.test(navigator.userAgent),n={...xy[e]??xy[t?`mobile`:`ultra`],uPx:{value:800}};return n.ratio=Math.min(n.start,Math.max(1,window.devicePixelRatio)),n.strain=0,[n.farK,n.reachK,n.volK]=Sy[0],n}(),t=C4,n=r6.find(e=>e.id===hb.get(`storm`))??r6[0],r;try{r=new T0({canvas:mb(`#view`),antialias:!1,alpha:!1,powerPreference:`high-performance`})}catch{return vb(`This browser cannot run WebGL 2, which the game needs. Try Safari or Chrome.`)}r.outputColorSpace=V,r.info.autoReset=!1;let i=[0,0],a=()=>{mb(`#bar`).style.transform=`scaleX(${i[0]*.7+i[1]*.3})`},s;try{s=await Promise.all([E0(t.pack,e=>{i[0]=e,a()}),E0(`data/noise.pak`,e=>{i[1]=e,a()}),E0(`data/roads.pak`)])}catch(e){return console.error(e),vb(`The city did not download. Check your connection and reload.`)}i[0]=i[1]=1,a();let u=ev(s[0]),d=function(e,t){let n=new En(new Uint8Array(e,0,64**3*2),64,64,64);n.format=k,n.type=l,n.minFilter=n.magFilter=o,n.wrapS=n.wrapT=n.wrapR=To,n.unpackAlignment=1,n.needsUpdate=!0;let r=new vs(new Uint8Array(e,64**3*2,262144),256,256);r.wrapS=r.wrapT=To,r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0;let i=(e,t)=>{let n=new vs(new Uint8Array(e),t.w,t.h,D);return n.minFilter=n.magFilter=o,n.unpackAlignment=1,n.needsUpdate=!0,n},{bounds:a,safeGrid:s,shoreGrid:u}=t.meta,d=e=>new Sn(a[0],a[2],e.w*e.cell,e.h*e.cell);return{uTime:{value:0},uCam:{value:Ty()},uPlane:{value:Ty()},uSun:{value:Ty()},uSunCol:{value:Ty()},uClear:{value:0},uHazeCold:{value:Ty()},uHazeWarm:{value:Ty()},uZenith:{value:Ty()},uCloudLight:{value:Ty()},uFlash:{value:[0,1,2].map(()=>new Sn)},uFlashCol:{value:[Ty([1,1,1]),Ty([1,1,1]),Ty([1,1,1])]},uFlashReach:{value:new J(1,1,.12)},uSigma:{value:25e-5},uWind:{value:new q(12,-5)},uScroll:{value:new q},uCore:{value:new Sn},uDmg:{value:new Sn(0,0,2100,8800)},uTrail:{value:Array.from({length:10},()=>new q)},uTrailN:{value:0},uFront:{value:new Sn},uDark:{value:0},uWave:{value:new Sn(1,0,0,0)},uBore:{value:new Sn(9e4,0,160,0)},uSnow:{value:0},uLit:{value:Array.from({length:8},()=>new J(0,0,0))},uOut:{value:0},uDusk:{value:1},uNoise3:{value:n},uNoise2:{value:r},uGlow:{value:i(t.glow,s)},uGlowRect:{value:d(s)},uShore:{value:i(t.shore,u)},uShoreRect:{value:d(u)}}}(s[1],u),{meta:f}=u,p={uMirror:{value:null},uPrevVP:{value:new er}},m=new op(S4.camera.fov,2,4,42e3),h=new l2(r,d,n,e,p),g=h.cam.uRes,_=h.world.texture,v=new fi,y=new fi;v.matrixWorldAutoUpdate=!1;let b=function(e,t,n){let{meta:r,buildings:i}=e,a=1/r.q,o=new ri,s=new Map,c=(e,t)=>{let n=Math.floor(e/900)+`,`+Math.floor(t/900),r=s.get(n);return r||s.set(n,r={walls:[],roof:[],x:(Math.floor(e/900)+.5)*900,z:(Math.floor(t/900)+.5)*900,top:0}),r},l=[],u=[],d=0;for(;d<i.length;){let e=i[d],t=i[d+1]&15,n=i[d+1]>>4,r=i[d+2],o=i[d+3],s=i[d+4],f=i[d+5];d+=6;let p=0,m=0;for(let t=0;t<e;t++)p+=i[d+2*t],m+=i[d+2*t+1];p/=e,m/=e;let h=c(p*a,m*a);if(h.top=Math.max(h.top,s*a),s*a>165&&l.push(p*a,s*a+3,m*a,f),o>r)for(let t=0;t<e;t++){let s=(t+1)%e;if((o-Math.max(r,0))*a>45&&(t+d)%3==0){let e=i[d+2*t],n=i[d+2*t+1],c=i[d+2*s],l=i[d+2*s+1],f=Math.hypot(c-e,l-n)||1;f*a>10&&u.push([(e+c)/2*a,(n+l)/2*a,Math.max(r,40)*a,o*a,(l-n)/f,-(c-e)/f])}h.walls.push(i[d+2*t],i[d+2*t+1],i[d+2*s],i[d+2*s+1],r,o,f,n)}if(t===1&&s>o)for(let t=0;t<e;t++){let n=(t+1)%e;h.roof.push(i[d+2*t],o,i[d+2*t+1],f,i[d+2*n],o,i[d+2*n+1],f,p,s,m,f)}else if(e===4){let e=e=>[i[d+2*e],o,i[d+2*e+1],f];h.roof.push(...e(0),...e(1),...e(2),...e(0),...e(2),...e(3))}else{let t=[];for(let n=0;n<e;n++)t.push(new q(i[d+2*n],i[d+2*n+1]));for(let e of id.triangulateShape(t,[]))for(let t of e)h.roof.push(i[d+2*t],o,i[d+2*t+1],f)}d+=2*e}let f=new xd({uniforms:t,side:2,vertexShader:`
      attribute vec4 aSeg; attribute vec4 aInf;
      varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop;
      void main(){
        vec2 a=aSeg.xy*${a}, b=aSeg.zw*${a}, e=b-a; float L=max(length(e),.01);
        float y=mix(aInf.x,aInf.y,position.y)*${a};
        vP=vec3(mix(a.x,b.x,position.x),y,mix(a.y,b.y,position.x));
        vN=vec3(e.y/L,0.,-e.x/L); vUV=vec2(position.x*L,y-max(aInf.x*${a},0.)+(aInf.x>120.?40.:0.));
        vInfo=vec3(L,aInf.z,aInf.w); vTop=aInf.y*${a}-max(aInf.x*${a},0.)+(aInf.x>120.?40.:0.);
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:u2}),p=new xd({uniforms:t,side:2,vertexShader:`
      attribute vec4 aPos; varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop;
      void main(){ vP=aPos.xyz*${a}; vN=vec3(0.,1.,0.); vUV=vec2(0.,vP.y); vInfo=vec3(0.,aPos.w,0.); vTop=0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:u2.replace(`vec3 N=normalize(vN);`,`vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); if(N.y<0.) N=-N;`)}),m=new ya(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3),h=[];for(let e of s.values()){let t=new Ea(new J(e.x,e.top/2,e.z),Math.hypot(675,e.top/2)+80),n=[];if(e.walls.length){let r=new fp;r.setAttribute(`position`,m),r.setIndex([0,1,2,0,2,3]);let i=new pp(new Int16Array(e.walls),8);r.setAttribute(`aSeg`,new mo(i,4,0)),r.setAttribute(`aInf`,new mo(i,4,4)),r.instanceCount=e.walls.length/8,r.boundingSphere=t,n.push(new X(r,f))}if(e.roof.length){let r=new lo;r.setAttribute(`aPos`,new ya(new Int16Array(e.roof),4)),r.setDrawRange(0,e.roof.length/4),r.boundingSphere=t,n.push(new X(r,p))}for(let e of n)e.matrixAutoUpdate=!1,o.add(e);h.push({x:e.x,z:e.z,meshes:n}),e.walls=e.roof=null}let g=r.special[`One World Trade Center`];if(g){let e=[],n=g.base+56,r=g.base+417,i=(e,t,n)=>[g.x+Math.cos(t+.5)*e,n,g.z+Math.sin(t+.5)*e],a=(...t)=>t.forEach(t=>e.push(...t));for(let e=0;e<4;e++){let t=e*Math.PI/2,o=t+Math.PI/4,s=t+Math.PI/2,c=31*Math.SQRT2;a(i(c,t,0),i(c,s,0),i(c,s,n)),a(i(c,t,0),i(c,s,n),i(c,t,n)),a(i(c,t,n),i(c,s,n),i(31,o,r)),a(i(c,s,n),i(31,s+Math.PI/4,r),i(31,o,r)),a(i(31,o,r),i(31,s+Math.PI/4,r),[g.x,r,g.z]),a(i(2.4,t,r),i(2.4,s,r),[g.x,r+124,g.z])}let s=new lo;s.setAttribute(`position`,new Sa(e,3));let c=new X(s,new xd({uniforms:t,side:2,vertexShader:`varying vec3 vP; varying vec3 vN; varying vec2 vUV; varying vec3 vInfo; varying float vTop; void main(){ vP=position; vN=vec3(0.,1.,0.); vUV=vec2(0.); vInfo=vec3(62.,417.,1.); vTop=0.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:u2.replace(`vec3 N=normalize(vN);`,`vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));`).replace(/vUV/g,`wUV`).replace(`varying vec2 wUV;`,``).replace(`void main(){`,`void main(){ vec2 wUV=vec2(dot(vP.xz-vec2(${g.x.toFixed(1)},${g.z.toFixed(1)}),vec2(.707,.707))+dot(vP.xz-vec2(${g.x.toFixed(1)},${g.z.toFixed(1)}),vec2(-.707,.707))*.6+60.,vP.y);`)}));c.matrixAutoUpdate=!1,o.add(c),l.push(g.x,r+126,g.z,5)}return o.add(function(e,t,n){let r=new lo,i=e.coast,a=i.length/4;r.setAttribute(`aPos`,new ya(e.landVerts,4)),r.setIndex(new ya(e.landIndex,1));let o=new xd({uniforms:t,vertexShader:`attribute vec4 aPos; varying vec3 vP; varying float vG;
    void main(){ vP=aPos.xyz*${n}; vP=vec3(vP.x,aPos.z*${n},aPos.y*${n}); vG=aPos.w/255.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey}
    varying vec3 vP; varying float vG;
    void main(){
      vec3 V=uCam-vP; float d=length(V); V/=d;
      vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); if(N.y<0.) N=-N;
      vec4 n1=texture2D(uNoise2,vP.xz/310.), n2=texture2D(uNoise2,vP.zx/57.);
      vec3 veg=mix(vec3(.012,.02,.011),vec3(.035,.042,.022),n1.a*n2.a*1.6), road=vec3(.035,.036,.038)*(.6+n2.a);
      float built=smoothstep(.03,.22,vG), pw=powerAt(vP.xz); vec3 alb=mix(veg,road,built);
      alb=mix(alb,vec3(.105,.084,.062)*(.35+1.3*n2.a),scarAt(vP.xz)*.9);
      if(N.y<.5) alb=vec3(.06,.056,.05)*(.5+n2.a);
      alb=mix(alb,vec3(.6,.64,.68)*(.7+.5*n2.a),uSnow*smoothstep(.2,.6,N.y));
      vec3 col=alb*(uCloudLight*2.2+uSunCol*uClear*.35+flashOn(vP,N)*2.4);
      col+=vec3(1.,.56,.25)*vG*vG*.13*(.35+1.3*n2.a*n1.a*2.)*(pw*.94+.06);
      float fr=.03+.5*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N);
      col+=skyFar(vec3(R.x,abs(R.y),R.z))*fr*built*.8;
      gl_FragColor=safe(col,d);
    }`,side:2}),s=new X(r,o),c=new Int16Array(a*6*4);for(let e=0;e<a;e++){let[t,n,r,a]=[i[4*e],i[4*e+1],i[4*e+2],i[4*e+3]];c.set([t,n,-12,40,r,a,-12,40,r,a,11,40,t,n,-12,40,r,a,11,40,t,n,11,40],e*24)}let l=new lo;l.setAttribute(`aPos`,new ya(c,4)),l.setDrawRange(0,a*6);let u=new X(l,o),d=new ri;for(let e of[s,u])e.frustumCulled=!1,e.matrixAutoUpdate=!1,d.add(e);return d}(e,t,a),function(e,t,n,r){let i=new lo;i.setAttribute(`aPos`,new ya(e.lights,4)),i.setDrawRange(0,Math.floor(e.lights.length/4*r.streetLights));let a=new Sc(i,new xd({uniforms:{...t,uPx:r.uPx},...t2,vertexShader:`${Ey} uniform float uPx; attribute vec4 aPos; varying vec3 vC;
      void main(){
        vec3 p=vec3(aPos.x,aPos.z,aPos.y)*${n}; float d=distance(p,uCam), r=fract(sin(dot(p.xz,vec2(12.9,78.2)))*43758.5);
        float s=uPx*2.6/d; gl_PointSize=clamp(s,1.6,26.); float k=min(1.,s/1.6);
        vC=mix(vec3(1.,.55,.22),vec3(.95,.93,.86),step(.55,r+aPos.w*.08))*(1.5+aPos.w*.5)*max(k*k,.12)*(d>${r.cityFar.toFixed(1)}?0.:1.)*powerAt(p.xz);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vC; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vC*exp(-r*3.2)*step(r,1.),0.); }`}));return a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=5,a}(e,t,a,n),function(e,t){let n=new lo;n.setAttribute(`position`,new ya(new Float32Array(e),4));let r=new Sc(n,new xd({uniforms:t,...t2,vertexShader:`uniform vec3 uCam; uniform float uTime; varying float vA;
      void main(){ vec4 a=vec4(position,1.); float d=distance(position,uCam); gl_PointSize=clamp(9000./d,2.5,22.);
        float ph=fract(sin(dot(position.xz,vec2(1.3,2.7)))*917.); vA=.25+1.0*pow(.5+.5*sin(uTime*2.4+ph*6.28),3.);
        gl_Position=projectionMatrix*viewMatrix*a; }`,fragmentShader:`varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vec3(3.4,.22,.12)*vA*exp(-r*4.)*step(r,1.),0.); }`}));return r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.renderOrder=6,r}(l,t)),{group:o,update(e){let t=(n.cityFar*(n.farK??1))**2;for(let n of h){let r=(n.x-e.x)**2+(n.z-e.z)**2<t;for(let e of n.meshes)e.visible=r}},sites:u}}(u,d,e),x=function(e,t,n){let r=new ri,i=[],a=n.props,o=(e,t,n,r)=>new ld(e,0).scale(1,.85,1).translate(n,t,r),s=h2([{g:g2(.012,.026,.5,4,0,.25,0),c:[.05,.04,.03]},{g:o(.25,.55,.06,.04),c:[.028,.042,.018],id:1},{g:o(.21,.74,-.07,.02),c:[.034,.05,.021],id:1},{g:o(.17,.6,-.12,-.11),c:[.024,.036,.016],id:1}]);i.push(y2(e.trees,s,v2(t,`
    float H=aI.w*.25, s=length(uWind)/60.; p*=vec3(H*.95,H,H*.95); p=yaw(h*6.3)*p; n=yaw(h*6.3)*n;
    if(id>.5){ float strip=1.-.55*smoothstep(.35,.9,dm); vec3 c=vec3(0.,H*.62,0.); p=c+(p-c)*strip; }
    float snap=clamp((dm-.32-h*.6)*9.,0.,1.); vec3 ax=normalize(cross(vec3(0.,1.,0.),windDir()));
    float bend=(.1+.55*s)*(p.y/H)*(p.y/H)*(1.+.35*sin(uTime*(3.+h*2.)+h*40.)*s+.12*sin(uTime*11.+h*90.)*s)*(1.-snap);
    p+=windDir()*bend*H*.55; p.y-=bend*bend*H*.2;
    float cut=H*(.08+.14*h); if(p.y>cut&&snap>0.){ mat3 R=rotAxis(ax,snap*snap*1.5); p=vec3(0.,cut,0.)+R*(p-vec3(0.,cut,0.)); n=R*n; }
    vC.rgb*=.7+.7*h; vC.a=.15; p+=base;`),2300*a,r));let c=h2([{g:$(1.85,.62,4.5,0,.62,0),c:[1,1,1],id:1},{g:$(1.6,.55,2.3,0,1.18,-.15),c:[.02,.024,.028]},{g:$(1.5,.14,.1,0,.72,-2.27),c:[1,.93,.75],id:2},{g:$(1.6,.12,.1,0,.76,2.27),c:[1,.05,.03],id:3},{g:$(1.9,.3,3.4,0,.26,0),c:[.01,.01,.01]}]);i.push(y2(e.cars,c,v2(t,`
    float yw=aI.w*.001; float lvl=waterLevel(base.xz)+.35*sin(uTime*1.3+h*30.)*step(.1,uWave.y), dep=lvl-base.y, fl=smoothstep(.35,1.3,dep);
    vec3 off=windDir()*fl*(6.*sin(uTime*.11+h*9.)+9.*h); float spinA=fl*(uTime*(h-.5)*.35+h*3.);
    mat3 R=yaw(yw+spinA)*rotAxis(normalize(vec3(h-.5,0.,.4)),fl*(.22*sin(uTime*1.1+h*20.)+.16));
    if(id==1.){ float k=h*7.; vC.rgb=k<2.?vec3(.55,.42,.03):k<3.2?vec3(.02):k<4.4?vec3(.3,.31,.32):k<5.4?vec3(.55):k<6.2?vec3(.05,.07,.13):vec3(.2,.02,.02); }
    float haz=step(.5,fract(uTime*1.2+h*5.)); vE=id==2.?(h<.12?5.:.1):id==3.?(h<.12?2.2:h>.9?3.*haz:.1):0.;
    p=R*p; n=R*n; p+=base+off; p.y+=max(dep-.45,0.)*step(.35,dep)+.1;`),1500*a,r));let l=h2([...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,t])=>({g:$(.16,3,.16,e*1.25,1.5,t*1.25),c:[.05,.05,.05]})),{g:g2(1.95,1.95,3.7,12,0,4.85,0),c:[.13,.085,.055]},{g:new al(2.15,1.3,12).translate(0,7.3,0),c:[.07,.065,.06]}]);i.push(y2(e.tanks,l,v2(t,`
    float k=clamp((dm-.3-h*.62)*7.,0.,1.), rock=(1.-k)*smoothstep(.15,.6,dm)*.05*sin(uTime*2.6+h*50.); vec3 ax=normalize(cross(vec3(0.,1.,0.),windDir())), pv=windDir()*1.5;
    float a=rock+1.9*smoothstep(0.,.55,k); mat3 R=rotAxis(ax,a); p=pv+R*(p-pv); n=R*n; float g=smoothstep(.4,1.,k); p+=windDir()*26.*g; p.y-=95.*g*g; p*=k>=1.?0.:1.;
    p*=1.; vC.rgb*=.7+.6*h; vC.a=.3; p+=base;`),2100*a,r,60));let u=e.meta.cranes,d=[];for(let[e,t]of[[1,1],[1,-1],[-1,1],[-1,-1]])d.push({g:$(.22,1,.22,e*.95,.5,t*.95),c:[.42,.16,.03],id:1});d.push(((e,t,n,r,i)=>({g:$(e,t,e,n,r,i),c:[.42,.16,.03]}))(2.2,2.6,0,1.2,0),{g:$(.3,9,.3,0,6,0),c:[.42,.16,.03]},{g:$(1.6,.25,14,0,2.6,7),c:[.42,.16,.03],id:3},{g:$(2.2,2.4,2.6,0,1.4,13),c:[.2,.2,.2],id:3});for(let e=0;e<12;e++)d.push({g:$(.18,.18,4.4,.75,2.5,-2-e*4.2-2.1),c:[.42,.16,.03],id:2},{g:$(.18,.18,4.4,-.75,2.5,-2-e*4.2-2.1),c:[.42,.16,.03],id:2},{g:$(.18,.18,4.4,0,3.9-e*.06,-2-e*4.2-2.1),c:[.42,.16,.03],id:2},{g:$(1.5,.14,.14,0,2.5,-2-e*4.2),c:[.42,.16,.03],id:2},{g:new nl(.13,1.9,.13).rotateX(e%2?.9:-.9).translate(0,3.2,-4-e*4.2),c:[.42,.16,.03],id:2});if(u.length){let e=h2(d),n=u.length;e.setAttribute(`aI`,new ys(new Float32Array(u.flatMap(([e,t,n,r])=>[e*4,t*4,n*4,r*4])),4)),e.instanceCount=n;let i=new X(e,v2(t,`
      float H=aI.w*.25, k=clamp((dm-.35-h*.35)*4.,0.,1.), wv=atan(uWind.x,-uWind.y);
      if(id==1.) p.y*=H; else { p.y+=H; }
      float sway=sin(uTime*.7+h*9.)*.012*(1.+dm*3.); float yw=mix(h*6.3,wv,.75)+sin(uTime*.23+h*7.)*.35*(.3+dm);
      if(id!=1.){ vec3 q=p-vec3(0.,H,0.); if(id==2.){ float f=smoothstep(0.,1.,k); vec3 pv=vec3(0.,2.6,-2.); mat3 A=rotAxis(vec3(1.,0.,0.),f*(1.95+.16*sin(uTime*1.7))); vec3 r=q-pv; float b=smoothstep(16.,24.,-r.z); if(b>0.){ vec3 kn=vec3(0.,0.,-19.); r=kn+rotAxis(vec3(1.,0.,0.),-b*f*.95)*(r-kn); } q=pv+A*r; n=A*n; } q=yaw(yw)*q; n=yaw(yw)*n; p=q+vec3(0.,H,0.); }
      p+=windDir()*sway*p.y; vC.a=.3; p+=base;`));i.frustumCulled=!1,i.matrixAutoUpdate=!1,r.add(i)}let f=d2;return[h2([{g:$(20,5,82,0,1.2,0),c:[.62,.2,.025]},{g:$(18,4,70,0,5.6,0),c:[.62,.2,.025]},{g:$(18.3,1.2,66,0,5.8,0),c:[1,.8,.5],id:2},{g:$(14,3.4,52,0,9.2,0),c:[.55,.55,.5]},{g:$(5,3,7,0,12,27),c:[.5,.5,.48]},{g:$(5,3,7,0,12,-27),c:[.5,.5,.48]}]),h2([{g:$(16,4.5,60,0,.8,0),c:[.12,.05,.035]},{g:$(12,2.6,13,0,4,16),c:[.08,.13,.18]},{g:$(12,2.6,13,0,4,-3),c:[.2,.09,.04]},{g:$(12,5.2,12,1,5,-20),c:[.18,.17,.14]}]),h2([{g:$(8,3.6,25,0,.9,0),c:[.1,.015,.012]},{g:$(6,3.4,9,0,4.2,-2),c:[.5,.5,.48]},{g:$(4.4,2.6,4.4,0,7,-4),c:[.4,.4,.4]},{g:$(4.6,.8,4.6,0,7.4,-4),c:[1,.85,.6],id:2},{g:g2(.7,.8,4,8,0,7,3),c:[.03,.03,.03]}]),h2([{g:$(32,15,220,0,3,0),c:[.03,.05,.085]},{g:$(28,24,12,0,20,84),c:[.5,.5,.48]},{g:$(28.4,1.4,12.4,0,29,84),c:[1,.85,.6],id:2},...Array.from({length:33},(e,t)=>({g:$(8.4,3+t*7%4*2.6,12.4,-9.4+t%3*9.4,12+t*7%4*1.3,66-Math.floor(t/3)*15),c:[[.24,.06,.03],[.04,.09,.17],[.28,.17,.03],[.07,.14,.07],[.3,.3,.3]][t*5%5]}))])].forEach((e,n)=>{let i=f.filter(e=>e[3]===n);e.setAttribute(`aI`,new ys(new Float32Array(i.flatMap(([e,t,n])=>[e*4,t*4,0,n*1e3])),4)),e.instanceCount=i.length;let a=[38,28,11,100][n],o=new X(e,v2(t,`
      float yw=aI.w*.001+.25*sin(uTime*.05+h*9.); vec2 c=base.xz+vec2(sin(uTime*.03+h*5.),cos(uTime*.021+h*3.))*35.*min(uWave.x*.3,1.); vec3 fw=yaw(yw)*vec3(0.,0.,1.), sd=yaw(yw)*vec3(1.,0.,0.); vec2 sl;
      float am=waveScale(c); float y0=swell(c+fw.xz*${a}.,am,14.,sl).y, y1=swell(c-fw.xz*${a}.,am,14.,sl).y, yc=swell(c,am,14.,sl).y; float roll=clamp(dot(sl,sd.xz)*.9,-.5,.5);
      vec3 f=normalize(vec3(fw.x,(y0-y1)/${a*2}.,fw.z)), s=normalize(sd+vec3(0.,roll,0.)), u=normalize(cross(f,s)); mat3 M=mat3(s,u,f); p=M*p; n=M*n; p+=vec3(c.x,(y0+y1+yc)/3.+waterLevel(c),c.y); vE=id==2.?1.7:0.;`));o.frustumCulled=!1,o.matrixAutoUpdate=!1,r.add(o)}),function(e,t){let n=[],r=[];for(let[,e,t,i,a,o,s,c,l,u]of b2){let d=Math.atan2(i,a),f=o+2*s,p=u===`stone`?[.2,.165,.125]:u===`truss`?[.17,.15,.125]:[.085,.115,.15],m=(r,i=p,a=0)=>n.push({g:r.rotateY(d).translate(e,0,t),c:i,id:a});for(let e=0;e<40;e++)m($(26,3.4,f/40+.5,0,l,-f/2+(e+.5)*f/40),[.09,.09,.095],1);for(let e of[-1,1]){let t=e*o/2;if(u===`stone`){for(let e of[-13.5,0,13.5])m($(7,c+6,15,e,c/2-3,t));m($(36,9,16,0,c-5,t)),m($(38,3,18,0,c+.5,t)),m($(37,5,17,0,l-5,t))}else{for(let e of[-15,15])m($(4.2,c+6,6,e,c/2-3,t));for(let e=l+14;e<=c;e+=17)m($(30,2.2,4,0,e,t));m($(34,3,7,0,c,t))}}for(let n of[-13,13]){let i=e=>{let t=Math.abs(e);if(t<=o/2){let e=t/(o/2);return l+5+(c-l-5)*e*e}let n=(t-o/2)/s;return c-(c-l)*(n*1.25-.25*n*n)};for(let a=0;a<72;a++){let o=-f/2+a*f/72,s=o+f/72,c=i(o),h=i(s),g=Math.hypot(s-o,h-c);m(new nl(u===`truss`?1.6:.9,u===`truss`?1.6:.9,g+.3).rotateX(-Math.atan2(h-c,s-o)).translate(n,(c+h)/2,(o+s)/2),p,1),m($(.22,Math.max(.2,c-l),.22,n,(c+l)/2,o),p,1);let _=Math.cos(d),v=Math.sin(d);r.push(e+n*_+o*v,c+1,t-n*v+o*_),a%2&&r.push(e+n*.8*_+o*v,l+7,t-n*.8*v+o*_)}}}let i=h2(n),a=new lo;for(let e of[`position`,`normal`,`aTint`])a.setAttribute(e,i.attributes[e]);let o=new X(a,new xd({uniforms:t,side:2,fragmentShader:_2,vertexShader:`${Ey} attribute vec4 aTint; varying vec3 vP,vN; varying vec4 vC; varying float vE;
    void main(){ vP=position; vN=normal; vC=vec4(aTint.rgb,.6); vE=0.; if(aTint.w>.5){ float w=length(uWind)/60.; vP.y+=sin(uTime*1.7+(position.x+position.z)*.011)*1.5*w; vP.x+=sin(uTime*1.1+position.z*.008)*.8*w; } gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`}));o.frustumCulled=!1,o.matrixAutoUpdate=!1,e.add(o);let s=new lo;s.setAttribute(`position`,new Sa(r,3)),e.userData.lampGeo=s}(r,t),function(e,t){let n=e=>e.map(([e,t])=>new q(e,t)),r=(e,t=14)=>new ud(n(e),t),i=[.12,.2,.165],a=[.24,.215,.175],o=[],s=new ru;for(let e=0;e<22;e++){let t=e%2?33:52,n=e/22*Math.PI*2;s[e?`lineTo`:`moveTo`](Math.cos(n)*t,Math.sin(n)*t)}o.push({g:new sd(s,{depth:11,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,2,0),c:a}),o.push({g:new il(9.5,15,34,4).rotateY(Math.PI/4).translate(0,30,0),c:a},{g:$(16,2.4,16,0,47,0),c:a}),o.push({g:r([[5.6,48],[5.2,54],[4.7,62],[4.3,70],[4,75],[3.4,79],[1.5,81.3],[1.35,82.4]]),c:i},{g:new fd(1.9,10,8).scale(.9,1.2,1).translate(0,84,0),c:i});for(let e=0;e<7;e++)o.push({g:new al(.22,3.4,4).translate(0,3.1,0).rotateZ((e-3)*.42).translate(0,85,0),c:i});o.push({g:new il(.85,1.25,13,8).rotateZ(-.16).translate(4.1,85,0),c:i},{g:g2(1.5,.5,1.6,8,5.4,92.2,0),c:i},{g:new al(.9,3,8).translate(5.4,94.4,0),c:[1,.72,.3],id:2},{g:$(2.6,5.4,.8,-3.6,73,3.2),c:i});let c=h2(o),l=new lo;for(let e of[`position`,`normal`,`aTint`])l.setAttribute(e,c.attributes[e]);l.rotateY(2.4),l.translate(-2702,0,7863);let u=new X(l,new xd({uniforms:t,side:2,fragmentShader:_2.replace(`+vC.rgb*vE;`,`+vC.rgb*vE+vC.rgb*vec3(1.,.95,.8)*.55*smoothstep(0.,40.,vP.y)*(1.-step(.1,vE));`),vertexShader:`attribute vec4 aTint; varying vec3 vP,vN; varying vec4 vC; varying float vE; void main(){ vP=position; vN=normal; vC=vec4(aTint.rgb,.4); vE=aTint.w>1.5?9.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`}));u.frustumCulled=!1,u.matrixAutoUpdate=!1,e.add(u)}(r,t),{group:r,update(e,t=1){for(let n of i){let r=(n.far*t+540)**2;for(let t of n.list)t.m.visible=(t.tx-e.x)**2+(t.tz-e.z)**2<r}}}}(u,d,e),S=function(e,t,n){let[r,i]=n.water,a=new Float32Array((r+1)*(i+1)*3),o=new Uint32Array(r*i*6),s=0;for(let e=0;e<=i;e++){let t=1.5*32e3**(e/i),n=t*Math.max(32e3**(1/i)-1,3.5/r);for(let e=0;e<=r;e++)a[s++]=(e/r-.5)*3.5,a[s++]=t,a[s++]=n}s=0;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+r+1;o[s++]=n,o[s++]=n+1,o[s++]=i,o[s++]=i,o[s++]=n+1,o[s++]=i+1}let c=new lo;c.setAttribute(`position`,new ya(a,3)),c.setIndex(new ya(o,1));let l={value:0},u=new X(c,new xd({side:2,defines:{CHOP:n.chop},uniforms:{...e,uMirror:t.uMirror,uMirrorVP:t.uPrevVP,uYaw:l},vertexShader:`${Ey}${e2} uniform float uYaw; varying vec3 vP; varying vec2 vQ; varying float vAmp;
      void main(){ float a=uYaw+position.x; vec2 p=uCam.xz+vec2(sin(a),-cos(a))*position.y; vQ=p; vAmp=waveScale(p); vec2 s; vec4 w=swell(p,vAmp,position.z,s);
        vP=vec3(p.x+w.x,w.y+waterLevel(p),p.y+w.z); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey}${e2}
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
      }`}));return u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=2,u.userData.uYaw=l,u}(d,p,e),C=function(e,t){let n=new ri,r=[],i={value:0};for(let[a,o,s,c]of[[46,t.rain*.8,.006,.8],[120,t.rain*1.3,.012,.8]]){let l=Math.floor(o),u=new Float32Array(l*4);for(let e=0;e<l*4;e++)u[e]=Math.random();let d=new fp;d.setAttribute(`position`,new ya(x2,3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute(`aSeed`,new ys(u,4)),d.instanceCount=l;let f={...e,uOff:{value:new J},uRel:{value:new J(0,-10,0)},uPx:t.uPx,uAmt:{value:1},uKind:i},p=new X(d,new xd({uniforms:f,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2,vertexShader:`uniform vec3 uCam,uOff,uRel; uniform float uPx,uAmt,uKind; attribute vec4 aSeed; varying float vA; varying vec2 vQ; varying vec3 vD;
        const float B=${a.toFixed(1)};
        void main(){
          float snow=step(.5,uKind), wide=${s}*mix(1.,snow>1.5?1.:${a>60?`2.5`:`3.0`},snow);
          vec3 p=mod(aSeed.xyz*B+uOff+snow*vec3(sin(aSeed.w*50.+uOff.y*.4),0.,cos(aSeed.w*70.+uOff.y*.3))*.7,B)-B*.5; vec3 st=uRel*mix(.009+.008*aSeed.w*aSeed.w,.0042,snow); float L=length(st);
          vec3 a=p-st*.5, q=a+st*position.y; vec3 side=normalize(cross(st,q)+1e-5); float d=length(q);
          float w=max(wide*(.6+.8*aSeed.w),.5*d/uPx); q+=side*w*position.x;
          float edge=smoothstep(B*.5,B*.33,length(p)); vA=edge*smoothstep(3.,8.,d)*clamp(wide/w,.1,1.)*float(${c})*min(uAmt,1.4)*step(aSeed.w,uAmt*.9+.15)/(1.+L*.22*(1.-snow)); vQ=vec2(position.x,position.y); vD=normalize(q);
          gl_Position=projectionMatrix*viewMatrix*vec4(q+uCam,1.);
        }`,fragmentShader:`${Ey} uniform float uKind; varying float vA; varying vec2 vQ; varying vec3 vD;
        void main(){ vec3 fl=uFlashCol[0]*uFlash[0].w+uFlashCol[1]*uFlash[1].w; vec3 c=haze(vD)*1.5+uCloudLight*.5+fl*.3; float e=smoothstep(0.,.25,vQ.y)*smoothstep(1.,.75,vQ.y);
          if(uKind<.5) gl_FragColor=vec4(c*vA*1.25*e,0.);
          else if(uKind<1.5){ float a=vA*e*smoothstep(1.,.2,abs(vQ.x))*.95; gl_FragColor=vec4((uCloudLight*2.6+haze(vD)*.8+fl*.5)*a,a*.75); }
          else { float a=vA*e*.8; gl_FragColor=vec4(vec3(.30,.17,.07)*(uCloudLight.g*3.+fl)*a,a*.8); } }`}));p.frustumCulled=!1,p.renderOrder=20,n.add(p),r.push({u:f,box:a})}let a=new J;return{group:n,uKind:i,update(e,t,n,i,o,s){a.x+=i.x*e-t.x,a.y+=-o*e-t.y,a.z+=i.y*e-t.z;for(let e of r)e.u.uOff.value.set((a.x%e.box+e.box)%e.box,(a.y%e.box+e.box)%e.box,(a.z%e.box+e.box)%e.box),e.u.uRel.value.set(i.x-n.x,-o-n.y,i.y-n.z),e.u.uAmt.value=s;a.x%=5520,a.y%=5520,a.z%=5520}}}(d,e),w=function(){let e=new ri,t=new ri;t.rotation.y=Math.PI,e.add(t);let n=[],r={value:0},i=e=>{let t=new Cd({envMapIntensity:.85,side:2,...e});return t.onBeforeCompile=e=>{e.uniforms.uWetT=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLoc;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLoc=(modelMatrix*vec4(position,0.)).xyz*0.+position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLoc; uniform float uWetT; float wh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float wn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
float stream=wn(vec2(vLoc.x*5.+vLoc.y*4.,vLoc.z*.55+uWetT*9.))*wn(vec2(vLoc.x*13.-vLoc.y*9.,vLoc.z*1.3+uWetT*17.)); roughnessFactor=clamp(roughnessFactor+.10-stream*.34,.06,1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+vec3(stream-.25,0.,stream-.25)*.07);`)},t},[a,o]=y4(),s=i({map:a,emissiveMap:o,emissive:0xffffff,emissiveIntensity:.8,roughness:.34,metalness:.22}),c=i({map:b4(`#7d8589`,[.17,.5]),roughness:.36,metalness:.5}),l=i({color:1581096,roughness:.4,metalness:.35}),u=i({map:b4(`#a3aaad`),roughness:.34,metalness:.28}),d=i({color:0xb8420f,roughness:.4,metalness:.1}),f=i({color:789774,roughness:.75,metalness:.3});t.add(function(e){let t=[[0,.02,-.38],[.12,.3,-.375],[.3,.5,-.37],[.8,.85,-.33],[1.7,1.2,-.24],[2.7,1.44,-.12],[3.8,1.66,-.02],[5.2,f4,0],[9,f4,0],[15,f4,0],[21,f4,0],[23.5,1.66,.09],[26,1.32,.36],[28.4,.86,.72],[30.2,.5,.95],[31,.33,1.02],[35,.24,1.05],[35.5,.13,1.05],[35.6,.01,1.05]],n=[],r=[],i=[];for(let e=0;e<=90;e++){let i=e/90*(t.length-1),a=Math.min(t.length-2,Math.floor(i)),o=i-a,[s,c,l]=t[a].map((e,n)=>e+(t[a+1][n]-e)*o);for(let e=0;e<=36;e++){let t=e/36*p4,i=s>3&&s<5.6?.16*Math.max(0,-Math.cos(t))*Math.sin((s-3)/2.6*Math.PI):0;n.push(-Math.sin(t)*c,l-Math.cos(t)*(c+i),35.6*.44-s),r.push(s/35.6,e/36)}}for(let e=0;e<90;e++)for(let t=0;t<36;t++){let n=e*37+t,r=n+36+1;i.push(n,n+1,r,r,n+1,r+1)}let a=new lo;return a.setAttribute(`position`,new Sa(n,3)),a.setAttribute(`uv`,new Sa(r,2)),a.setIndex(i),a.computeVertexNormals(),new X(a,e)}(s));let p=[];for(let e of[1,-1]){let r=new ri;r.position.set(e*1.1,-.95,0),r.add(x4([[0,0,3.6,5.9,1.25],[e*3.4,.35,3.33,5.1,1.2],[e*7,.72,3.05,4.3,1.15],[e*12.8,1.32,2.55,2.75,1],[e*14,1.45,2.3,2.2,.8]],c)),r.add(x4([[e*12.9,1.335,2.56,2.72,1.08],[e*14.05,1.456,2.31,2.2,.86]],d));let i=new X(new fd(1,18,12),u);i.scale.set(1.3,.75,4.1),i.position.set(-e*.2,.05,.7),r.add(i);for(let[t,i]of[[3.35,.62],[7.7,1.02]]){let a=new ri;a.position.set(e*t,i,3.4),r.add(a);let o=new X(new ud([[.3,3.05],[.46,2.8],[.56,2.4],[.64,1.6],[.67,.2],[.6,-1.8],[.43,-3.6],[.3,-4.3],[.26,-4.75]].map(([e,t])=>new q(e,t)),24).rotateX(Math.PI/2),u);o.scale.set(.95,1.25,1),a.add(o);let s=new X(new il(.34,.26,1.3,16,1,!0).rotateX(Math.PI/2),u);s.position.set(0,.62,2.35),a.add(s);let c=new X(new rl(.31,16),f);c.position.set(0,.62,2.9),a.add(c);let d=new X(new pd(.47,.045,6,24),l);d.scale.y=1.25,d.position.z=2.8,a.add(d);let p=new X(new il(.27,.33,1.2,14,1,!0).rotateX(Math.PI/2),f);p.position.set(0,.22,-4.7),a.add(p);let m=new X(new rl(.25,14),new Eo({color:new ui(.42,.07,.012)}));m.rotation.y=Math.PI,m.position.set(0,.22,-5.1),a.add(m);let h=new ri;h.position.z=3.2,a.add(h);let g=new X(new fd(.34,16,12).scale(1,1,1.9),l);h.add(g);let _=new ri;h.add(_);for(let e=0;e<4;e++){let t=new X(new nl(.3,1.75,.05).translate(0,1.12,0),l);t.rotation.set(0,.5,0);let n=new ri;n.rotation.z=e*Math.PI/2,n.add(t),_.add(n)}_.visible=!1;let v=new X(new rl(2.06,48),new xd({transparent:!0,depthWrite:!1,side:2,uniforms:{uA:{value:g4()*6},uL:{value:new J(.2,.2,.2)}},vertexShader:`varying vec2 vP; void main(){ vP=position.xy/2.06; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vP; uniform float uA; uniform vec3 uL; void main(){ float r=length(vP), a=atan(vP.y,vP.x); float b=pow(.5+.5*cos((a-uA)*4.),5.), b2=pow(.5+.5*cos((a+uA*.31)*4.),2.); float tip=smoothstep(.93,.96,r)*(1.-smoothstep(.985,1.,r)); vec3 c=mix(vec3(.12),vec3(.5,.38,.12),tip)*uL*2.; gl_FragColor=vec4(c,(.05+.17*b+.07*b2)*smoothstep(.12,.2,r)*(1.-smoothstep(.985,1.,r))+tip*.03); }`}));h.add(v),n.push({disc:v,blades:_})}t.add(r),p.push([r,e]),t.add(x4([[e*.4,1.02,-13.4,3.5,1.1],[e*6.4,1.62,-14.7,1.75,.9]],u));for(let n=0;n<5;n++){let r=new X(new il(.012,.012,.5,4).rotateX(Math.PI/2),f);r.position.set(e*(9.5+n*1.2),.12+n*.13,-.95+n*.23),t.add(r)}}t.add(x4([[0,.9,-9.4,7.2,.4],[0,1.9,-11.2,5.2,.85],[0,3.2,-12.6,3.9,.9],[0,6.6,-14.3,2.5,.8]],u,!0)),t.add(x4([[0,5.3,-13.6,3.08,.92],[0,6.62,-14.3,2.5,.86]],d,!0));let m=new X(new fd(1,28,16),l);m.scale.set(1.35,.8,2.1),m.position.set(0,-1.85,5.6),t.add(m);let h=new X(new il(.03,.055,3.4,8).rotateX(Math.PI/2),d);h.position.set(0,-.38,17.064),t.add(h);for(let[e,n]of[[6.5,.35],[4,.5],[-1,.75],[-5,.45]]){let r=new X(new nl(.05,n,.55),l);r.position.set(0,f4+n/2-.05,e),t.add(r)}let g=new X(new il(.012,.012,15.5,4).rotateX(Math.PI/2-.3),f);g.position.set(0,4.05,-5.8),t.add(g);let _=(e,n,r,i,a)=>{let o=new X(new dd(1,1),new xd({transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new ui(...e)},i:{value:1},s:{value:a}},vertexShader:`varying vec2 v; uniform float s; void main(){ v=position.xy*2.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*s; p.z+=.6; gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec2 v; uniform vec3 c; uniform float i; void main(){ float r=dot(v,v); gl_FragColor=vec4(c*i*(exp(-r*30.)*5.+exp(-r*6.)*.28)*step(r,1.),1.); }`}));return o.position.set(n,r,i),t.add(o),o.material.uniforms.i},v=[];for(let e of[1,-1]){let n=new X(new al(4.6,62,24,1,!0).translate(0,-31,0).rotateX(-Math.PI/2+.05),new xd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{k:{value:1}},vertexShader:`varying float vZ; varying float vF; void main(){ vZ=length(position)/62.; vec3 n=normalize(normalMatrix*normal), e=normalize((modelViewMatrix*vec4(position,1.)).xyz); vF=pow(abs(dot(n,e)),1.6); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float vZ; varying float vF; uniform float k; void main(){ gl_FragColor=vec4(vec3(1.,.95,.84)*vF*k*.085*(1.-vZ)*(1.-vZ)/(.08+vZ),1.); }`}));n.position.set(e*5.4,-.7,3.4),t.add(n),v.push(n.material.uniforms.k)}_([1,.06,.03],15.2,.5,1.3,2.2),_([.05,1,.25],-15.2,.5,1.3,2.2),_([1,.95,.85],0,1.05,-35.6*.56,1.2);let y=[_([.35,.45,1],15.3,.5,2.6,3.4),_([.35,.45,1],-15.3,.5,2.6,3.4),_([.35,.45,1],0,-.3,18.464000000000002,2.6)],b=[_([1,1,1],15.2,.52,.3,4.6),_([1,1,1],-15.2,.52,.3,4.6)],x=[_([1,.07,.03],0,6.75,-15.4,3.2),_([1,.07,.03],0,-2,0,3)];e.traverse(e=>{e.frustumCulled=!1});let S={};return{root:e,paint(e){let t=v4[e]??v4.research,n=S[e]??={h:e===`research`?s.map:y4(t)[0],w:e===`research`?u.map:b4(t.w),m:e===`research`?c.map:b4(t.m,[.17,.5])};s.map=n.h,u.map=n.w,c.map=n.m,d.color.set(e===`research`?0xb8420f:t.c),s.metalness=t.metal??.22,u.metalness=t.metal??.28,c.metalness=t.metal??.5},update(e,t,i,a,o=[1,1,1,1],s=0,c=null,l=1){r.value=e*(1+i.boost*.6)%1e3,n.forEach(({disc:e,blades:n},r)=>{let i=o[[1,0,2,3][r]];e.material.uniforms.uA.value+=t*47,e.visible=!!i,n.visible=!i,n.rotation.z+=t*.7,c&&e.material.uniforms.uL.value.set(c.x,c.y,c.z)}),y.forEach((t,n)=>{t.value=s*(.25+.75*Math.random())*(Math.sin(e*3+n*2)>-.3?.5:0)}),v.forEach(e=>{e.value=.35+l*.8});for(let[e,t]of p)e.rotation.z=t*(.02+a*.022+Math.abs(i.bank)*.018);let u=e%1.25,d=+(u<.05||u>.13&&u<.18);b.forEach(e=>{e.value=d*1.5});let f=Math.max(0,Math.sin(e*4.2))**8;x.forEach(e=>{e.value=f})}}}(),T=function(e,t,n,r){let i=new ri,a={...e,uWorld:{value:n},uRes:r},o=(e,t,n)=>{let r=new X(e,t);return r.frustumCulled=!1,r.renderOrder=n,i.add(r),r},s=t.debris,c=c4(s,{aSeed:4});for(let e=0;e<s*4;e++)c.attributes.aSeed.array[e]=Math.random();let l={value:new J},u={value:0};o(c,new xd({uniforms:{...a,uOff:l,uAmt:u},side:2,vertexShader:`uniform vec3 uCam,uOff; uniform float uTime,uAmt; attribute vec4 aSeed; varying vec3 vP,vN; varying vec3 vC; varying vec2 vQ;
      const float B=210.; mat3 rx(vec3 a,float t){ float c=cos(t),s=sin(t); vec3 q=a*(1.-c); return mat3(q.x*a.x+c,q.x*a.y+s*a.z,q.x*a.z-s*a.y,q.y*a.x-s*a.z,q.y*a.y+c,q.y*a.z+s*a.x,q.z*a.x+s*a.y,q.z*a.y-s*a.x,q.z*a.z+c); }
      void main(){ float k=aSeed.w, big=step(.9,k); vec3 p=mod(aSeed.xyz*B+uOff*(.8+.35*fract(k*7.))+vec3(0.,sin(uTime*(1.+k)+k*40.)*6.,0.),B)-B*.5;
        float on=step(fract(k*13.7),uAmt)*smoothstep(105.,80.,length(p))*smoothstep(9.,16.,length(p)); vec2 s=mix(vec2(.10,.14)+.35*fract(k*31.)*vec2(1.,.6),vec2(1.7,.75),big*step(.4,fract(k*57.)));
        mat3 R=rx(normalize(vec3(k-.5,fract(k*5.)-.5,.4)),uTime*(5.+9.*fract(k*17.))+k*60.); vN=R*vec3(0.,0.,1.); vQ=position.xy; vP=uCam+p+R*(vec3(position.xy*s*on,0.));
        float c=fract(k*91.); vC=c<.3?vec3(.35,.34,.31):c<.5?vec3(.05,.07,.03):c<.7?vec3(.16,.11,.06):c<.85?vec3(.09,.10,.11):vec3(.32,.09,.03); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey}${l4} varying vec3 vP,vN,vC; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); if(length(max(abs(vQ)-.55-.4*hash21(floor(vQ*3.)+vC.xy*9.),0.))>.12) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N;
      vec3 c=vC*(mix(uHazeCold,uCloudLight*1.6,N.y*.5+.5)*2.+flashOn(vP,N)*2.)+pow(max(dot(reflect(normalize(vP-uCam),N),vec3(0.,1.,0.)),0.),12.)*uCloudLight*.8; gl_FragColor=vec4(inAir(c,vP,d),1.); }`}),12);let d=t.debris,f=c4(d,{aSeed:4});for(let e=0;e<d*4;e++)f.attributes.aSeed.array[e]=Math.random();let p=o(f,new xd({uniforms:a,side:2,vertexShader:`uniform vec3 uCam; uniform vec4 uCore; uniform float uTime; attribute vec4 aSeed; varying vec3 vP,vN,vC; varying vec2 vQ;
      void main(){ float k=aSeed.w, h=fract(aSeed.y+uTime*(.012+.03*aSeed.x)), y=pow(h,1.7)*430.+4., R=mix(80.,330.,aSeed.x*aSeed.x)*(1.+h*.9)+30.*sin(uTime*.7+k*40.), a=aSeed.z*6.2832-uTime*(105./(R+45.))*(.85+.3*k); float g=y/600.;
        vec3 c=vec3(uCore.x+70.*g*g+cos(a)*R,y,uCore.y-85.*g*g+sin(a)*R); float t=uTime*(2.+5.*fract(k*17.))+k*60.; vec3 X=normalize(vec3(cos(t),sin(t*.7),sin(t))), Y=normalize(cross(X,vec3(sin(t*.6),.4,cos(t*.8)))); vN=cross(X,Y); vQ=position.xy;
        float big=step(.82,fract(k*57.)); vec2 s=mix(vec2(1.5,.7)+2.2*vec2(fract(k*31.),fract(k*77.)*.5),vec2(5.2,3.),big)*mix(.55,1.,uCore.w); s=max(s,vec2(.0017*distance(c,uCam))); s*=smoothstep(0.,.05,h)*smoothstep(1.,.8,h)*step(k,.35+.65*uCore.w); vP=c+X*position.x*s.x+Y*position.y*s.y;
        float q=fract(k*91.); vC=q<.35?vec3(.3,.3,.29):q<.55?vec3(.04,.055,.025):q<.75?vec3(.14,.1,.06):q<.9?vec3(.06,.065,.07):vec3(.4,.3,.03); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey}${l4} varying vec3 vP,vN,vC; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); if(length(max(abs(vQ)-.5-.45*hash21(floor(vQ*3.)+vC.xy*9.),0.))>.1) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N; float f=length(vP.xz-uCore.xy);
      vec3 c=vC*(mix(uHazeCold,uCloudLight*1.6,N.y*.5+.5)*1.6+flashOn(vP,N)*2.); c=inAir(c,vP,d); gl_FragColor=vec4(c,1.); }`}),12);p.visible=!1;let m=t.bursts,h=c4(m*70,{aO:4,aN:4,aS:4});{let e=h.attributes.aS.array,t=h.attributes.aO.array;for(let t=0;t<e.length;t++)e[t]=Math.random();for(let e=3;e<t.length;e+=4)t[e]=-99}o(h,new xd({uniforms:a,side:2,vertexShader:`uniform vec3 uCam; uniform float uTime; uniform vec2 uWind; attribute vec4 aO,aN,aS; varying vec3 vP,vN; varying float vK; varying vec2 vQ;
      void main(){ float t=uTime-aO.w; vec3 w=vec3(uWind.x,0.,uWind.y); float live=step(0.,t)*step(t,7.); vec3 n=vec3(aN.x,0.,aN.y), s=vec3(-n.z,0.,n.x);
        vec3 p=aO.xyz+s*(aS.x-.5)*aN.z+vec3(0.,(aS.y-.5)*aN.w,0.); float t0=max(t-aS.z*.9,0.), dr=1.-exp(-t0*.7); float big=step(.86,aS.w);
        p+=(n*(8.+16.*aS.x)+vec3(0.,(aS.y-.35)*12.,0.))*dr+w*(t0-dr/.7)*(.5+.5*aS.w)-vec3(0.,1.,0.)*(t0*t0*mix(1.8,1.,big)); p.x+=sin(t0*3.+aS.w*50.)*1.5*dr;
        float a=t0*(4.+9.*aS.z)+aS.w*30.; vec3 X=normalize(vec3(cos(a),sin(a*.7),sin(a))), Y=normalize(cross(X,vec3(sin(a*.6),.4,cos(a*.8)))); vN=cross(X,Y); vec2 z=mix(vec2(.35,.5)*(.5+aS.y),vec2(2.4,1.5)*(.6+aS.x),big);
        z=max(z,vec2(.0011*distance(p,uCam))); vP=p+(X*position.x*z.x+Y*position.y*z.y)*live*step(.001,t0); vK=big; vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ey}${l4} varying vec3 vP,vN; varying float vK; varying vec2 vQ; void main(){ float d=distance(vP,uCam); hide(d); vec3 N=normalize(vN), V=(uCam-vP)/d; vec3 R=reflect(-V,N); R.y=abs(R.y);
      vec3 gl=skyFar(R)*1.5+pow(max(R.y,0.),7.)*uCloudLight*3.+flashOn(vP,R)*1.6, pn=vec3(.2,.19,.17)*(uCloudLight*2.4+flashOn(vP,N)*2.); gl_FragColor=vec4(inAir(mix(gl,pn,vK),vP,d),1.); }`}),11);let g=0,_=(t,n,r,i,a,o=16,s=14)=>{let{aO:c,aN:l}=h.attributes;for(let u=g*70;u<(g+1)*70;u++)c.array.set([t,n,r,e.uTime.value],u*4),l.array.set([i,a,o,s],u*4);c.needsUpdate=l.needsUpdate=!0,g=(g+1)%m},v=t.puffs,y=c4(v,{aO:4,aV:4,aC:4});for(let e=3;e<v*4;e+=4)y.attributes.aO.array[e]=-99;o(y,new xd({uniforms:a,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`uniform vec3 uCam; uniform float uTime; uniform vec2 uWind; attribute vec4 aO,aV,aC; varying vec2 vQ; varying vec4 vC; varying vec3 vP; varying float vR;
      void main(){ float life=abs(aC.w), t=(uTime-aO.w)/life; float on=step(0.,t)*step(t,1.); float s=aV.w*(.35+1.5*sqrt(max(t,0.))); vec3 p=aO.xyz+aV.xyz*(1.-exp(-t*3.))*life*.33+vec3(uWind.x,1.2,uWind.y)*t*life*.55;
        float a=aO.w*7.+t*1.2; vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy; vQ=position.xy; vR=fract(aO.w*3.7); vC=vec4(aC.rgb,smoothstep(0.,.06,t)*(1.-t)*(1.-t)); vP=p; vec4 m=viewMatrix*vec4(p,1.); m.xy+=q*s*on; gl_Position=projectionMatrix*m; }`,fragmentShader:`${Ey}${l4} varying vec2 vQ; varying vec4 vC; varying vec3 vP; varying float vR; void main(){ float d=distance(vP,uCam); float wd=texture2D(uWorld,gl_FragCoord.xy/uRes).a; float n=texture2D(uNoise2,vQ*.17+vR).a; float r=length(vQ), a=smoothstep(1.,.1,r+(n-.5)*.9)*smoothstep(1.,.7,r)*vC.a*clamp((wd-d)/6.,0.,1.)*smoothstep(5.,20.,d);
      vec3 c=vC.rgb*(uCloudLight*2.+uHazeCold+uSunCol*uClear*.3+flashOn(vP,vec3(0.,1.,0.))*1.2); a*=.75; gl_FragColor=vec4(inAir(c,vP,d)*a,a); }`}),14);let b=0,x=(t,n,r,i,a)=>{let{aO:o,aV:s,aC:c}=y.attributes;o.array.set([t.x,t.y,t.z,e.uTime.value],b*4),s.array.set([n.x,n.y,n.z,r],b*4),c.array.set([...a,i],b*4),o.needsUpdate=s.needsUpdate=c.needsUpdate=!0,b=(b+1)%v},S={value:new Sn},C={value:new J(.25,.8,1)},w=o(c4(1,{}),new xd({uniforms:{...a,uArc:S,uArcC:C},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`uniform vec4 uArc; varying vec2 vQ; void main(){ vQ=position.xy; vec4 m=viewMatrix*vec4(uArc.xyz,1.); m.xy+=position.xy*260.; m.z+=30.; gl_Position=projectionMatrix*m; }`,fragmentShader:`${Ey}${l4} uniform vec4 uArc; uniform vec3 uArcC; varying vec2 vQ; void main(){ float d=distance(uArc.xyz,uCam), wd=texture2D(uWorld,gl_FragCoord.xy/uRes).a; float r=length(vQ), vis=smoothstep(-260.,40.,wd-d); float a=atan(vQ.y,vQ.x); float sp=pow(texture2D(uNoise2,vec2(a*.5,uTime*.7)).a,3.)*exp(-r*7.)*2.5;
      gl_FragColor=vec4((uArcC*(exp(-r*r*16.)*.8+exp(-r*4.)*.16*step(r,1.)*(1.-r)+sp*(1.-r))*2.6+vec3(1.)*exp(-r*r*420.)*14.)*uArc.w*vis*exp(-d*uSigma*.7)*step(r,1.),0.); }`}),13),T=new ri,E=(e,t=0)=>new Cd({color:e,roughness:.6,side:2,emissive:e,emissiveIntensity:t}),D=new X(new il(.16,.16,1.5,12),E(0xe8e8e4));T.add(D,new X(new il(.165,.165,.25,12).translate(0,-.3,0),E(0xff5a1c,.5)));let O=new X(new fd(1.7,16,6,0,Math.PI*2,0,Math.PI*.42).scale(1,.8,1).translate(0,3.6,0),E(0xff6a2b,.25));T.add(O);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;T.add(new hc(new lo().setFromPoints([new J(0,.7,0),new J(Math.cos(t)*1.62,3.95,Math.sin(t)*1.62)]),new sc({color:0x999999})))}let k=new cp(0xff4422,0,30);T.add(k),T.visible=!1,T.traverse(e=>{e.frustumCulled=!1}),i.add(T);let A=e=>(e.onBeforeCompile=e=>{e.uniforms.uWorld=a.uWorld,e.uniforms.uRes2=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vDist;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vDist=length(mvPosition.xyz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDist; uniform sampler2D uWorld; uniform vec2 uRes2;`).replace(`void main() {`,`void main() { if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<vDist-4.) discard;`)},e),j=Array.from({length:7},()=>{let e=new ri,t=new ri,n=new ri,r=(e,t)=>A(E(e,t));t.add(new X(new pd(2.6,.62,8,18).rotateX(Math.PI/2),r(0xff5a10,.35)),new X(new al(2.5,2.3,8,1,!0).translate(0,1.4,0),r(0xff7a1c,.4))),n.add(new X(new il(.8,1.3,2.6,10),r(0xd8dad6,0)),new X(new il(1.33,1.33,.5,10),r(0xff5a1c,.6)));let a=new X(new fd(4.2,14,6,0,Math.PI*2,0,Math.PI*.42).scale(1,.8,1).translate(0,7.4,0),r(0xff6a2b,.25));return e.add(t,n,a),e.visible=!1,e.traverse(e=>{e.frustumCulled=!1}),i.add(e),{g:e,raft:t,pod:n,ch:a,on:!1}}),ee=0,M=(e,t,n,r,i,a)=>{let o=j[ee];return ee=(ee+1)%j.length,Object.assign(o,{lift:null,live:!1,on:!0,kind:e,x:t,y:n,z:r,vx:i,vy:-6,vz:a,t:0,wet:!1}),o.raft.visible=e===`raft`,o.pod.visible=e!==`raft`,o.ch.visible=!0,o.g.visible=!0,o},N=c4(72,{aG:4,aK:4}),P=0,te=new X(N,new xd({uniforms:e,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${Ey} attribute vec4 aG,aK; varying vec2 vQ; varying vec3 vK; void main(){ vQ=position.xy; float d=distance(aG.xyz,uCam); vK=aK.rgb*aK.w*exp(-d*uSigma*.12)*mix(.22,1.,smoothstep(60.,700.,d)); vec4 m=viewMatrix*vec4(aG.xyz,1.); m.xy+=position.xy*max(aG.w,.011*d)*step(.001,aK.w); m.xyz*=1.-min(12./d,.5); gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 vQ; varying vec3 vK; void main(){ float r=dot(vQ,vQ); if(r>1.) discard; float f=1.-r; gl_FragColor=vec4(vK*(exp(-r*70.)*9.+exp(-r*14.)*.9+exp(-r*3.5)*.16*f)+vec3(1.)*max(vK.r,vK.b)*exp(-r*220.)*5.,0.); }`}));te.frustumCulled=!1,te.renderOrder=6;let F=te.material.clone();F.uniforms={...e,uWorld:a.uWorld,uRes2:r},F.fragmentShader=F.fragmentShader.replace(`void main(){`,`uniform sampler2D uWorld; uniform vec2 uRes2; void main(){ if(texture2D(uWorld,gl_FragCoord.xy/uRes2).a<50000.) discard; `);let I=new X(N,F);I.frustumCulled=!1,I.renderOrder=6,i.add(I);let ne=(e,t,n,r,i,a)=>{P>=72||(N.attributes.aG.array.set([e,t,n,r],P*4),N.attributes.aK.array.set([i[0],i[1],i[2],a],P*4),P++)},L=l.value;return{group:i,uniforms:a,burst:_,puff:x,probe:T,chute:O,uArc:S,uArcC:C,orbit:p,lights:te,light:ne,drop:M,drops:j,solid:(e,t,n)=>{let r=A(E(e,n));return r.roughness=t,r},reset(){for(let e of j)e.on=!1,e.g.visible=!1;P=0},settle(e,t,n,r){for(let i of j){if(!i.on)continue;if(i.t+=e,i.lift){let n=i.lift;n.a-=e*(2.6-Math.min(1.6,i.y/400)),n.r+=(70+i.y*.22-n.r)*e*.8,i.y+=e*34,i.x=r.x+Math.cos(n.a)*n.r+i.y*.1,i.z=r.z+Math.sin(n.a)*n.r-i.y*.12,ne(i.x,i.y,i.z,60,[.2,1,.5],(t*4+i.x)%1<.4?3.2:1),i.g.position.set(i.x,i.y,i.z),i.g.rotation.set(t*3,t*5,t*2),i.y>620&&(i.on=!1,i.g.visible=!1);continue}let a=Math.max(n.height(i.x,i.z),1);if(i.wet)i.y=a+.3;else{let t=Math.min(1,Math.max(0,(i.t-.5)*2));i.ch.scale.set(.1+t*.9,.3+t*.7,.1+t*.9),i.vy+=((t>0?-17:-60)-i.vy)*(1-Math.exp(-e*2));let n=Math.exp(-e*(.5+t));i.vx*=n,i.vz*=n,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y<a&&(i.wet=!0,i.ch.visible=!1,x({x:i.x,y:a,z:i.z},{x:0,y:14,z:0},9,1.6,[.7,.74,.76]))}i.g.position.set(i.x,i.y,i.z),i.g.rotation.set(Math.sin(t*1.3+i.x)*.22,i.t*.3,Math.sin(t*1.7+i.z)*.22);let o=(t*1.6+i.x)%1<.16;ne(i.x,i.y+3.5,i.z,o?46:12,i.kind===`raft`?[1,.9,.7]:i.live?[.2,1,.5]:[1,.45,.1],o?3:.25)}for(let e=P;e<72;e++)N.attributes.aK.array[e*4+3]=0;N.attributes.aG.needsUpdate=N.attributes.aK.needsUpdate=!0,P=0},update(e,t,n,r){L.x+=n.x*e*.9-t.x,L.y+=-t.y+e*1.5,L.z+=n.y*e*.9-t.z,u.value=r,w.visible=S.value.w>.003}}}(d,e,_,g),E=o4(d,_,g),O=function(e,t,n){let r=new ri,i=new Map,a=[];for(let t=0;t<e.length;t+=8){let n=Math.floor(e[t]/4/900)+`,`+Math.floor(e[t+1]/4/900),r=i.get(n);r||i.set(n,r=[]);for(let n=0;n<8;n++)r.push(e[t+n])}let o=new xd({uniforms:t,side:2,vertexShader:`attribute vec4 aSeg,aInf; varying vec3 vP; varying vec2 vR; varying vec4 vI; varying vec2 vDir;
      void main(){ vec2 a=aSeg.xy*.25,b=aSeg.zw*.25,e=b-a; float L=max(length(e),.1), cls=floor(aInf.w/256.), hw=(aInf.w-cls*256.)*.25+3.; vec2 d=e/L, n=vec2(-d.y,d.x);
        float u=position.y*2.-1.; vec2 q=mix(a-d*hw*.35,b+d*hw*.35,position.x)+n*u*hw; vP=vec3(q.x,mix(aInf.x,aInf.y,position.x)*.25+.35,q.y); vR=vec2(u*hw,aInf.z+position.x*L); vDir=d; vI=vec4(hw,cls,fract(sin(dot(aSeg.xy,vec2(.013,.071)))*917.3),L);
        // Same place on screen, but a few metres nearer in depth, so terrain never pokes through
        vec4 m=viewMatrix*vec4(vP,1.); m.xyz*=1.-min(9./max(length(m.xyz),1.),.4); gl_Position=projectionMatrix*m; }`,fragmentShader:`${Ey} varying vec3 vP; varying vec2 vR; varying vec4 vI; varying vec2 vDir;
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
        gl_FragColor=safe(col,d); }`}),s=new ya(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3);for(let[e,t]of i){let n=new fp,i=new pp(new Int16Array(t),8),[c,l]=e.split(`,`).map(Number),u=(c+.5)*900,d=(l+.5)*900;n.setAttribute(`position`,s),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`aSeg`,new mo(i,4,0)),n.setAttribute(`aInf`,new mo(i,4,4)),n.instanceCount=t.length/8,n.boundingSphere=new Ea(new J(u,40,d),855);let f=new X(n,o);f.matrixAutoUpdate=!1,f.renderOrder=1,r.add(f),a.push({x:u,z:d,m:f})}return{group:r,update(e){let t=(Math.min(n.cityFar,6500)*(n.farK??1))**2;for(let n of a)n.m.visible=(n.x-e.x)**2+(n.z-e.z)**2<t}}}(ev(s[2]).roads,d,e);v.add(O.group,b.group,x.group,S,function(e,t,n){let r=new Sc(e,new xd({uniforms:{...t,uPx:n.uPx},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`${Ey} uniform float uPx; varying float vA; void main(){ float d=distance(position,uCam), s=uPx*2./d; gl_PointSize=clamp(s,1.7,16.); vA=max(min(1.,s/1.7),.35)*powerAt(position.xz)*smoothstep(12000.,7000.,d); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(vec3(1.,.87,.66)*2.6*vA*exp(-r*3.5)*step(r,1.),0.); }`}));return r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.renderOrder=5,r}(x.group.userData.lampGeo,d,e),T.lights);let A=new d4(d,n,t.strikePoints,_,g);y.add(w.root,A.mesh,C.group,T.group,E.group),w.paint(_v.paint());let j=f.safeGrid,ee=(e,t)=>Math.min(t-1,Math.max(0,e));b.glowAt=(e,t)=>u.glow[ee(Math.floor((t-f.bounds[2])/j.cell),j.h)*j.w+ee(Math.floor((e-f.bounds[0])/j.cell),j.w)]/255,b.groundAt=()=>6;let M=new xf(0xffffff,0xffffff,1),N=new dp(0xffffff,1),P=new dp(0xffffff,0);y.add(M,N,P,P.target,N.target);{let e=new fi;e.add(new X(new fd(50,32,20),new xd({side:1,vertexShader:`varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vD; void main(){ vec3 d=normalize(vD); float a=dot(normalize(d.xz),normalize(vec2(-.93,-.36)))*.5+.5; vec3 c=mix(vec3(.07,.09,.11),vec3(.75,.55,.38),pow(a,6.)*exp(-abs(d.y-.03)*5.)); c=mix(c,vec3(.19,.22,.26),smoothstep(.05,.7,d.y)); gl_FragColor=vec4(c*(d.y<0.?.45:1.),1.); }`})));let t=new ah(r);y.environment=t.fromScene(e,.02).texture,t.dispose()}let te=()=>{r.setPixelRatio(e.ratio),r.setSize(gb.w,gb.h,!1);let t=r.getDrawingBufferSize(new q);h.setSize(t.x,t.y),m.aspect=gb.w/gb.h,e.h=t.y},F=()=>{let e=window.innerWidth,t=window.innerHeight;gb.rotated=t>e&&_b,gb.w=gb.rotated?t:e,gb.h=gb.rotated?e:t,Object.assign(gb.el.style,{width:gb.w+`px`,height:gb.h+`px`,transform:gb.rotated?`translateX(${e}px) rotate(90deg)`:`none`}),te()};window.addEventListener(`resize`,F),window.addEventListener(`orientationchange`,()=>setTimeout(F,250)),F();let I=new by(_b),ne=r6.flatMap(e=>pb(e).filter(e=>!e.free).map(t=>[e.id,t.id])),L=function(e,t,n){let r=document.body.classList,i=0,a=null,o=0,s=0,c=0,l=0,u=0,d=!1,f=null,p=(e,t)=>e.addEventListener(`pointerup`,e=>{e.stopPropagation(),t()}),m=(e,t,n,r,i)=>{let a=document.createElement(`button`);a.type=`button`;for(let[e,r]of[[`b`,t],[`span`,n]]){let t=document.createElement(e);t.textContent=r,a.append(t)}if(r){let e=document.createElement(`em`);e.textContent=r,a.append(e)}return p(a,i),e.append(a),a},h=e=>{f=e,Q(`#jobs`).replaceChildren(),Q(`#pname`).textContent=e.name,Q(`#pline`).textContent=e.tagline;for(let i of t(e))m(Q(`#jobs`),e.jobs?.[i.id]?.name??i.name,e.jobs?.[i.id]?.line??i.line,_v.best(e.id,i.id)?.grade||``,()=>{r.remove(`daily`),n.fly(e.id,i.id)});r.add(`picked`),n.pick(e.id)},g=t=>e.find(e=>e.id===t),_=(e,n)=>{let r=g(e);return r.jobs?.[n]?.name??t(r).find(e=>e.id===n).name},v=(e,t,n)=>{e.replaceChildren(...[[`b`,t],[`span`,n]].map(([e,t])=>{let n=document.createElement(e);return n.textContent=t,n}))};function y(){let e=n.today,t=_v.day(),r=_v.streak(e.key);v(Q(`#today`),`Today's storm: ${e.twist.name}`,`${g(e.storm).name}, ${_(e.storm,e.job)}. ${t.key===e.key?`Your best ${wy(t.score)}.`:e.twist.line}${r>1?` ${r} days in a row.`:``}`),n.dare&&v(Q(`#dare`),`You have been dared: beat ${wy(n.dare.score)}`,`${g(n.dare.storm).name}, ${_(n.dare.storm,n.dare.job)}`),Q(`#dare`).classList.toggle(`on`,!!n.dare),o=_v.stars(n.catalog),Q(`#album`).textContent=`Postcards ${_v.cards().length}/${n.landmarks.length}`,Q(`#hangar`).textContent=`Hangar ${o}★`}let b=(e,t,n)=>{Q(`#panel h2`).textContent=e,Q(`#psub`).textContent=t,Q(`#grid`).replaceChildren(...n),r.add(`panel`)},x=()=>b(`Hangar`,`You have ${o} stars. S earns 3, A earns 2, B earns 1, and every two postcards add one.`,fv.map(e=>{let t=_v.unlocked(e,o),r=document.createElement(`button`);return r.type=`button`,r.className=`coat ${e.id}${_v.paint()===e.id?` worn`:``}`,r.disabled=!t,v(r,e.name,t?_v.paint()===e.id?`On the plane`:`Tap to paint`:e.secret??`${e.need} stars`),t&&p(r,()=>{n.paint(e.id),x()}),r}));p(Q(`#today`),()=>{r.contains(`ready`)&&(f=g(n.today.storm),r.add(`picked`,`daily`),n.fly(n.today.storm,n.today.job,n.today.twist.id))}),p(Q(`#dare`),()=>{r.contains(`ready`)&&(h(g(n.dare.storm)),n.fly(n.dare.storm,n.dare.job))}),p(Q(`#hangar`),x),p(Q(`#album`),()=>b(`Postcards`,`Fly past a landmark with a clear view of it and the crew takes a picture. Free flight in the supercell is the easy way.`,n.landmarks.map(e=>{let t=document.createElement(`figure`),n=_v.hasCard(e.id),r=document.createElement(`figcaption`);if(n){let n=document.createElement(`img`);n.alt=``,n.src=_v.picture(e.id)??``,t.append(n)}else t.className=`blank`;return r.textContent=e.name,t.append(r),t}))),p(Q(`#shut`),()=>r.remove(`panel`)),p(Q(`#pause`),()=>n.pause(!0)),p(Q(`#resume`),()=>n.pause(!1)),p(Q(`#redo`),()=>n.again2()),p(Q(`#quit`),()=>n.quit()),p(Q(`#send`),async()=>{if(!a)return;let{m:e,score:t}=a,n=`${location.origin}${location.pathname}?dare=${e.storm.id}.${e.job.id}.${t}`,r=`I scored ${wy(t)} flying ${_(e.storm.id,e.job.id)} through a ${e.storm.name.toLowerCase()} over New York. Beat it.`;try{navigator.share?await navigator.share({title:`Eye of the Storm`,text:r,url:n}):(await navigator.clipboard.writeText(`${r} ${n}`),Q(`#send`).textContent=`Link copied`)}catch(e){e?.name!==`AbortError`&&(Q(`#send`).textContent=`Could not share from here`)}}),y();for(let t of e)m(Q(`#storms`),t.name,t.tagline,null,()=>r.contains(`ready`)&&h(t));p(Q(`#back`),()=>{r.remove(`picked`),f=null}),p(Q(`#again`),()=>n.again()),p(Q(`#menu`),()=>n.menu());let S=n.muted,C=()=>{Q(`#sound`).textContent=S?`Sound off`:`Sound on`,Q(`#sound`).setAttribute(`aria-pressed`,String(!S))},w=()=>{S=!S,n.mute(S),C()};C(),p(Q(`#sound`),w);let T=n.music,E=()=>{Q(`#music`).textContent=T?`Music on`:`Music off`,Q(`#music`).setAttribute(`aria-pressed`,String(T))};return E(),p(Q(`#music`),()=>{T=!T,n.tune(T),E()}),window.addEventListener(`keydown`,e=>{e.code===`KeyM`&&!e.repeat&&w()}),window.addEventListener(`keydown`,i=>{(i.code===`Escape`||i.code===`KeyP`)&&r.contains(`playing`)&&!r.contains(`over`)?n.pause(!r.contains(`held`)):i.code===`Escape`&&r.contains(`panel`)?r.remove(`panel`):(i.code===`Escape`&&r.contains(`picked`)&&!r.contains(`playing`)&&(r.remove(`picked`),f=null),i.code===`Enter`&&(r.contains(`held`)?n.pause(!1):r.contains(`over`)?n.again():r.contains(`ready`)&&!r.contains(`playing`)&&(f?n.fly(f.id,t(f)[0].id):h(e[0]))))}),{stick(e,t,n,r,i){let a=Q(`#stick`);a.classList.toggle(`on`,i),i&&(a.style.transform=`translate(${e}px,${t}px)`,Q(`#knob`).style.transform=`translate(${n}px,${r}px)`)},boost(e){Q(`#boost`).classList.toggle(`on`,e)},ready(e){Q(`#tip`).textContent=e?`Drag anywhere to steer. Let go to level out.`:`Steer with the mouse or arrow keys. Hold space to boost.`,Q(`#msg`).textContent=``,r.add(`ready`)},playing(e){r.toggle(`playing`,e),r.remove(`over`,`settled`,`panel`,`held`),this.score(0,1),Q(`#card`).classList.remove(`on`),e||r.remove(`daily`),clearTimeout(c),clearTimeout(u),Q(`#radio`).classList.remove(`on`),Q(`#style`).classList.remove(`on`),e?c=setTimeout(()=>r.add(`settled`),7e3):f&&h(f)},radio(e,t){let n=Q(`#radio`);n.textContent=e,n.classList.add(`on`),clearTimeout(s),s=setTimeout(()=>n.classList.remove(`on`),t*1e3)},style(e){let t=Q(`#style`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`),clearTimeout(l),l=setTimeout(()=>t.classList.remove(`on`),2200)},marker(e,t,n){let r=Q(`#mark`),i=!!n&&n.dist>0;if(i!==d&&(r.classList.toggle(`on`,i),d=i),!i)return;let a=e.z>1,o=a||Math.abs(e.x)>.86,s=a?-Math.sign(e.x||1)*.86:Math.max(-.86,Math.min(.86,e.x)),c=a?-.2:Math.max(-.3,Math.min(.62,e.y));r.style.transform=`translate(${(s*.5+.5)*t.w}px,${(.5-c*.5)*t.h}px)`,r.classList.toggle(`left`,o&&s<0),r.classList.toggle(`right`,o&&s>0),Q(`#mark b`).textContent=n.label,Q(`#mark span`).textContent=n.dist<800?`${Math.round(n.dist*3.281/50)*50} ft`:`${(n.dist/1609).toFixed(1)} mi`},hud(e,t,n){Q(`#alt`).textContent=Math.round(e.y*3.281/10)*10,Q(`#spd`).textContent=Math.round(e.speed*1.944),Q(`#wind`).textContent=Math.round(t.W.wind*2.237),Q(`#fps`).textContent=n;let r=Q(`#hull`);r.style.setProperty(`--h`,t.hull/100),r.classList.toggle(`low`,t.hull<35),Q(`#hullv`).textContent=Math.ceil(t.hull),Q(`#note`).textContent=e.turnBack?`Edge of the storm: turning back`:e.guard>.6?`City guard: climbing clear`:t.ice>.6?`Icing up. Boost to break it off`:``;let i=t.phase===`in`||t.phase===`out`?t.job.meter(t):null,a=Q(`#meter`);a.classList.toggle(`on`,!!i),i&&(Q(`#mtext`).textContent=i.clock===void 0?i.text:`${i.text}, ${Math.floor(i.clock/60)}:${String(i.clock%60).padStart(2,`0`)} left`,a.style.setProperty(`--m`,i.v),a.classList.toggle(`hot`,i.hot))},score(e,t){let n=Q(`#tally`);n.firstChild.textContent=wy(e),n.lastChild.textContent=t>1?`×${t}`:``,n.classList.toggle(`hot`,t>3),n.style.setProperty(`--k`,1+Math.min(t,10)*.05)},paused(e){r.toggle(`held`,e)},postcard(e,t,n,r,a){let o=Q(`#card`);o.querySelector(`img`).src=t,o.querySelector(`b`).textContent=e.name,o.querySelector(`span`).textContent=n?`New postcard, ${r} of ${a}`:`Already in your album`,o.classList.remove(`on`),o.offsetWidth,o.classList.add(`on`),clearTimeout(i),i=setTimeout(()=>o.classList.remove(`on`),3600),y()},debrief(e,t){let{won:i,pts:s,grade:c,parts:l,free:d,extra:f,score:p}=t,m=Math.round(e.t),h=Math.ceil(e.hull),g=r.contains(`daily`)&&e.twist,_=g?_v.fileDay(n.today.key,p):null,{top:v,old:b}=e.twist?{top:_?.top,old:null}:_v.file(e.storm.id,e.job.id,{pts:s,grade:c,score:p});Q(`#dtitle`).textContent=d?`Home safe`:i?`You made it out`:e.hull<=0?`Signal lost`:`Mission over`,Q(`#grade`).textContent=c;let x={D:[0,``],C:[62,`B`],B:[78,`A`],A:[90,`S`]}[c],S=n.dare,C=S&&S.storm===e.storm.id&&S.job===e.job.id&&!e.twist;a={m:e,score:p},Q(`#dpts`).innerHTML=``;let w=document.createElement(`b`),T=document.createElement(`span`);w.textContent=wy(p),T.textContent=C?p>S.score?`Dare beaten by ${wy(p-S.score)}`:`${wy(S.score-p+1)} short of the dare`:g?`${v?`Your best today`:`Your best today is ${wy(_.score)}`}. ${_.streak} day${_.streak>1?`s`:``} in a row`:v?b?`Your best yet`:`First one on the board`:`Your best is ${wy(b.score)}`,Q(`#dpts`).append(w,T),Q(`#dline`).textContent=`${e.job.debrief?.(e,i)??(h>75?`Hardly a scratch. Good hands.`:h>40?`She is beat up, but she is flying.`:`Nobody knows how that thing is still in the air.`)}${x?.[1]&&!d?` ${x[0]-s} more grade point${x[0]-s===1?``:`s`} makes it an ${x[1]}.`.replace(`an B`,`a B`):``}`;let E=[...e.job.stats(e),...d?[]:[[`Mission`,wy(l[0]*100)],[`Airframe`,wy(l[1]*100)]],[`Flying`,wy(f)],[`Best chain`,`×${e.x.top}`],[`Balloons`,`${e.x.got}`],[`Dodged`,`${e.x.dodged}`],[`Peak wind`,`${Math.round(e.peakWind*2.237)} mph`],[`Time`,`${Math.floor(m/60)}:${String(m%60).padStart(2,`0`)}`]];Q(`#dstats`).replaceChildren(...E.map(([e,t])=>{let n=document.createElement(`div`),r=document.createElement(`dt`),i=document.createElement(`dd`);return r.textContent=e,i.textContent=t,n.append(r,i),n}));let D=o;y();let O=fv.find(e=>!e.secret&&e.need>D&&e.need<=o);O&&(Q(`#dline`).textContent+=` New paint job in the hangar: ${O.name}.`),Q(`#send`).textContent=`Challenge a friend`,Q(`#send`).style.display=d||e.twist?`none`:``,u=setTimeout(()=>r.add(`over`),d?300:i?3500:1900)}}}(r6,pb,{catalog:ne,today:gv(ne),dare:function(e,t){let n=/^([a-z]+)\.([a-z]+)\.(\d{1,7})$/.exec(e??``);return!n||!t.some(([e,t])=>e===n[1]&&t===n[2])?null:{storm:n[1],job:n[2],score:Number(n[3])}}(hb.get(`dare`),ne),landmarks:t.landmarks,paint:e=>{_v.setPaint(e),w.paint(e)},pause:e=>we(e),again2:()=>{we(!1),tt(n.id,z.job.id,z.twist)},quit:()=>{we(!1),z.job.free?z.finish(!0):nt()},pick:e=>Se(e),fly:(e,t,n)=>tt(e,t,n),again:()=>tt(n.id,z.job.id,z.twist),menu:()=>nt(),mute:e=>I.mute(e),muted:I.muted,tune:e=>I.tune(e),music:!I.tuneOff}),re=new ny(gb,L),R=new ov(S4,t.area,new av(f,u.safe)),ie=new cv(u),ae=new Cy(e,te),z=new ty({bolts:A,storm:n,job:pb(n)[0],flight:R,env:d,fx:T,fx2:E,landmarks:t.landmarks,ui:L,audio:I,city:b,sea:ie,onCut:()=>{h.frame=0,ce=!0}}),oe=new ly(R,ie),se=!1,ce=!0,le=0,ue=0,de=0,fe=0,pe=0,me=0,he=0,ge=0,_e=0,ve=1;A.onStrike=(e,t)=>{I.thunder(e,t),t&&se&&z.near2(e),t&&e<2600&&(_e=Math.max(_e,1-e/2600)),z.twist===`zeus`&&(A.next*=.25)};function ye(e,t=pb(e)[0]){h.stormId!==e.id&&(h.setStorm(e),h.stormId=e.id),n=e,A.storm=e,A.next=1.5,d.uSun.value.set(...e.lightDir).normalize(),d.uSunCol.value.set(...e.colors.sun??[0,0,0]),d.uZenith.value.set(...e.colors.zenith);for(let t of[0,1])d.uFlashCol.value[t].set(...e.colors.flash);d.uCore.value.set(e.core.x,e.core.z,0,0),d.uDmg.value.z=e.reach?.[0]??2100,d.uDmg.value.w=e.reach?.[1]??8800,d.uSnow.value=e.snow??0,T.orbit.visible=!!e.funnel,d.uClear.value=0,C.uKind.value=yb[e.precip]??0,R.start=e.start,R.reset();{let n=z.reset(e,t);n&&(R.start=n,R.reset())}pe=R.heading,me=he=0,ce=!0,h.frame=0,ue=0}let be=.3,xe=(e,t)=>{let n=z,r=n.phase===`in`||n.phase===`out`||n.phase===`drop`,i=se?r?(e.eye??0)>.6?.16:Math.min(1,.42+(e.wall??0)*.4+n.near*.22+R.boost*.12+Math.min(.2,e.turb*.12)+(n.hull<35?.15:0)+(n.heat??0)):n.won?.5:.12:.3;return be+=(i-be)*Math.min(1,t*(i>be?.9:.5))},Se=e=>{I.music?.play(e);let t=r6.find(t=>t.id===e);t!==n&&(ye(t),oe.open(!1))},Ce=!1,we=e=>{(!e||se&&[`in`,`out`,`drop`].includes(z.phase))&&(Ce=e,ht=0,L.paused(e),I.pause(e))},Te=null,Ee=new J;z.view=(e,t,n)=>Ee.set(e,t,n).project(m),z.snap=(e,t)=>{Te=[e,t]};let et=()=>{let[e,n]=Te;Te=null;let i=document.createElement(`canvas`),a=r.domElement,o=Math.min(a.width/384,a.height/216)*.82;i.width=384,i.height=216,i.getContext(`2d`).drawImage(a,(a.width-384*o)/2,(a.height-216*o)*.32,384*o,216*o,0,0,384,216);let s=i.toDataURL(`image/jpeg`,.74);n&&_v.addCard(e.id,s),L.postcard(e,s,n,_v.cards().length,t.landmarks.length)};function tt(e,t,n=null){z.twist=n,I.unlock(),I.music?.play(e),I.music?.restart(),be=.4;let r=r6.find(t=>t.id===e);ye(r,pb(r).find(e=>e.id===t)??pb(r)[0]),se=!0,oe.open(!0),re.clear(),L.playing(!0)}function nt(){se=!1,z.twist=null,oe.open(!1),ye(n),L.playing(!1)}let rt=new J,it=new J,B=new J,at=new J,ot=new J,st=new J,ct=new J(0,1,0),lt=new q,H={},U=new J,ut=(e,t)=>Math.sin(le*e+t)*.5+Math.sin(le*e*1.73+t*2.1)*.3+Math.sin(le*e*3.1+t*.7)*.2,dt={x:0,y:0,boost:!1},ft=(e,t,n)=>e.value.set(t[0]*n,t[1]*n,t[2]*n);function pt(t){let i=z.phase===`drop`?.5:1;ve+=(i-ve)*Math.min(1,t*6);let a=t*ve;le+=a,re.update(t);let o=se&&(z.phase===`in`||z.phase===`out`),s=o?re:dt;o&&z.twist===`turbo`&&(re.boost=!0),z.update(a,se),z.phase===`drop`&&(z.dropT+=t);let c=z.W,l=d.uWave.value;Object.assign(ie,{amp:l.x,level:l.y,t:le});let u=d.uBore.value;ie.bore[0]=u.x,ie.bore[1]=u.y,ie.bore[3]=u.w,T.settle(a,le,ie,n.core),se||E.settle(a),R.sea+=(Math.max(ie.height(R.x,R.z),0)-R.sea)*Math.min(1,a*3),fe+=a;let f=1/120;for(;fe>=f;)R.step(f,s,z.air),fe-=f;let p=e=>1-Math.exp(-a*e),g=rn.smoothstep(R.y,n.cloudBase-130,n.cloudBase+120)*(1-c.eye);_e*=Math.exp(-a*2.4),ge=c.turb*(.55+.45*ut(.31,2))+g*.5+R.boost*.22+_e+z.jolt*1.6+(z.hull<30?.35:0)+z.surf*.5+(c.roar??0)*.35+(R.super?.2:0),rt.set(R.x,R.y+ut(1.9,1)*.6*ge,R.z),w.root.position.copy(rt),w.root.rotation.set(R.pitch+ut(2.6,4)*.015*ge,-R.heading,-R.bank+ut(2.1,7)*.042*ge,`YXZ`),w.update(le,a,R,ut(3.7,3)*ge,z.engines,Math.max(c.wall,R.super?1.6:0),d.uCloudLight.value,c.rain),d.uPlane.value.copy(rt),ce&&(pe=R.heading,me=R.pitch,he=R.bank),pe+=(R.heading-pe)*p(3.4),me+=(R.pitch-me)*p(3.2),he+=(R.bank-he)*p(3);let _=S4.camera,D=_.back+R.boost*7,k=me*.72,j=!se||z.phase===`done`;if(j)oe.roll(m,t,n.core)&&(ce=!0,h.frame=0);else if(z.phase===`drop`){let e=z.probeP,t=z.dropT,n=rn.smoothstep(t,.7,1.4);z.probeV+=((n?-9:-34)-z.probeV)*p(n?3:1),e.y+=z.probeV*a,e.x+=Math.sin(R.heading)*30*Math.exp(-t*1.4)*a,e.z-=Math.cos(R.heading)*30*Math.exp(-t*1.4)*a,T.probe.position.copy(e),T.probe.rotation.set(ut(1.7,1)*.16,le*.5,ut(1.3,4)*.16),T.chute.scale.set(n,.25+.75*n,n);let r=R.heading+2.75+t*.1;m.position.set(e.x+Math.sin(r)*12.5,e.y+1.2,e.z-Math.cos(r)*12.5),st.set(e.x,e.y+3.4,e.z),m.up.copy(ct),m.lookAt(st),m.fov=56}else B.set(Math.sin(pe)*Math.cos(k),Math.sin(k),-Math.cos(pe)*Math.cos(k)),m.position.copy(rt).addScaledVector(B,-D).addScaledVector(ct,_.up),m.position.y=Math.max(m.position.y,ie.height(m.position.x,m.position.z)+6),m.position.x+=ut(5.3,1)*.2*ge,m.position.y+=ut(6.1,5)*.26*ge,st.copy(rt).addScaledVector(B,_.look),st.y+=_.up*.55,m.up.copy(ct),m.lookAt(st),m.rotateZ(-he*.34+ut(4.7,9)*.006*ge),m.fov=_.fov+R.boost*13,oe.sweep(m,st,_,t,Math.hypot(s.x,s.y)>.15||s.boost),T.probe.visible&&(z.probeP.y-=9*a,T.probe.position.copy(z.probeP),z.probeP.y<20&&(T.probe.visible=!1));m.updateProjectionMatrix(),m.updateMatrixWorld(),e.uPx.value=e.h/(2*Math.tan(m.fov*Math.PI/360)),ce&&it.copy(m.position),ce=!1,ot.copy(m.position).sub(it),it.copy(m.position),at.copy(ot).divideScalar(Math.max(a,.001)),z.phase!==`drop`&&!j&&at.set(Math.sin(R.heading)*Math.cos(R.pitch),Math.sin(R.pitch),-Math.cos(R.heading)*Math.cos(R.pitch)).multiplyScalar(R.speed),n.sample(m.position.x,m.position.y,m.position.z,z.t,H);let ee=h.frame===0?1:p(1.8),te=n.colors;d.uClear.value+=((H.clear??H.eye)*(n.clearSky??1)-d.uClear.value)*ee;let F=d.uClear.value,ne=z.job.night&&se?1:0;d.uDusk.value=1-ne,d.uSunCol.value.set(...te.sun??[0,0,0]).multiplyScalar(ne?.05:1),mt+=(H.light*(ne?.42:1)-mt)*ee,ft(d.uHazeCold,te.hazeCold,mt*(1+F*.7)),ft(d.uHazeWarm,te.hazeWarm,(ne?.3:1)*Math.min(mt,1)*(1+F*.6)*(1-H.wall*.55)),ft(d.uCloudLight,te.cloudLight,mt),d.uSigma.value+=(H.haze/(n.visibility??4300)-d.uSigma.value)*ee,lt.set(H.wx,H.wz),d.uWind.value.lerp(lt,ee),d.uScroll.value.addScaledVector(d.uWind.value,a),d.uCore.value.z=(d.uCore.value.z+(n.spin??0)*a)%6.28318,C.update(a,ot,at,d.uWind.value,(n.fall??11)*(1+z.gush*4),Math.min(1.6,H.rain+z.gush*.9));let ye=1-rn.smoothstep(R.y,200,620);T.update(a,ot,d.uWind.value,Math.min(1,(H.debris??H.damage*ye*1.5)+(H.wall??0)*.35+(z.x.ev?.id===`debris`?.6:0))*(1-H.eye));{let e=d.uCore.value;e.x=n.core.x,e.y=n.core.z,e.w=n.land??0;let t=n.normal;t?d.uFront.value.set(t[0],t[1],n.front,1):d.uFront.value.w=0;let r=d.uTrail.value,i=z;if(n.trail&&i.trail.length)for(let e=0;e<10;e++){let t=i.trail[Math.min(e,i.trail.length-1)];r[e].set(t.x,t.z)}d.uTrailN.value=n.trail?Math.min(10,z.trail.length):0}d.uTime.value=le,d.uCam.value.copy(m.position),S.userData.uYaw.value=Math.atan2(-m.matrixWorld.elements[8]*-1,-m.matrixWorld.elements[10]*-1)+Math.PI;{let e=m.getWorldDirection(U);S.userData.uYaw.value=Math.atan2(e.x,-e.z),B.set(e.x,0,e.z).normalize()}A.scale=n.lightning.quietEye??!0?1-H.eye*.8:1,A.update(a,m.position,B),b.update(m.position),O.update(m.position),x.update(m.position,e.reach*e.reachK);let be=d.uFlash.value,Se=be[0].w>be[1].w?be[0]:be[1];P.color.setRGB(...te.flash),P.intensity=Se.w*2.6+z.zap*9,P.position.set(Se.x-rt.x,Se.y-rt.y,Se.z-rt.z).normalize().multiplyScalar(80).add(rt),P.target.position.copy(rt);let Ce=d.uCloudLight.value,we=d.uHazeCold.value,Ee=d.uHazeWarm.value,tt=d.uSunCol.value;M.color.setRGB(Ce.x,Ce.y,Ce.z).multiplyScalar(1.15),M.groundColor.setRGB(we.x,we.y,we.z).multiplyScalar(.8),N.color.setRGB(Ee.x+tt.x*F,Ee.y+tt.y*F,Ee.z+tt.z*F).multiplyScalar(2.1),N.position.copy(d.uSun.value).multiplyScalar(100).setY(26+F*14).add(rt),N.target.position.copy(rt),y.environmentIntensity=mt;let nt=h.mFinal.uniforms;if(ue+=((se?1:.8)-ue)*(1-Math.exp(-t*1.8)),nt.uFade.value=ue,nt.uSpeed.value=R.boost,nt.uExpo.value=(n.exposure??1)*(1+H.wall*.55-F*.12)+z.zap*2.5,nt.uWet.value=Math.min(1,H.rain*1.3)*(n.precip===`rain`?1:.25),nt.uCrack.value+=(rn.smoothstep(100-z.hull,62,96)-nt.uCrack.value)*Math.min(1,t*5),nt.uFrost.value=Math.min(1,z.ice*1.1),nt.uHurt.value=z.hurtFlash*.8,nt.uStatic.value=z.phase===`lost`?Math.min(1,z.lostT*.9):0,I.update({speed01:(R.speed-S4.cruise)/(S4.boost-S4.cruise),boost:R.boost,turn:R.bank,rain:H.rain,wind:H.wind,eye:H.eye,hull:z.hull,engines:z.engines.reduce((e,t)=>e+t),surf:Math.max(z.surf,c.roar??0),live:z.phase===`lost`?0:se?1:.4,level:xe(c,t),score:se?.62:.5}),r.info.reset(),window.game?.dry||h.render(v,y,m),Te&&!window.game?.dry&&et(),se){let e=z.phase===`in`||z.phase===`out`?z.job.target(z):null;e&&U.set(e.x,e.y,e.z).project(m),L.marker(U,gb,oe.busy?null:e)}(de-=t)<0&&(de=.12,L.hud(R,z,`${ae.fps||`--`} fps · ${e.name} · ${r.domElement.width}×${r.domElement.height}`))}let mt=1;v.updateMatrixWorld(!0),ye(n);let ht=0,W=!1,G=e=>{if(requestAnimationFrame(G),W||Ce)return;let t=ht?e-ht:16;ht=e,se&&ae.tick(t),pt(Math.min(t/1e3,.06))};document.addEventListener(`visibilitychange`,()=>{W=document.hidden,ht=0,W?(I.pause(!0),we(!0)):Ce||I.pause(!1)});for(let e of[`touchend`,`pointerup`,`click`,`keydown`])window.addEventListener(e,()=>{Ce||I.unlock()},!0);L.ready(_b),hb.has(`manual`)?window.game={audio:I,progress:_v,fx2:E,ui:L,orion:w,hold:we,catalog:()=>r6.flatMap(e=>pb(e).map(t=>[e.id,t.id])),frame:pt,flight:R,bolts:A,begin:tt,mission:z,input:re,renderer:r,quality:e,env:d,pipe:h,fx:T,camera:m,cine:oe,cut:()=>{ce=!0,h.frame=0,oe.intro=0}}:requestAnimationFrame(G),window.gameReady=!0})().catch(e=>{console.error(e),vb(`Something broke while starting. Reload, and if it happens again send me a screenshot.`)});