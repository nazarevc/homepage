(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=`attached`,_i=1e3,vi=1001,gs=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,te=33776,M=33777,ne=33778,re=33779,N=35840,P=35841,ie=35842,F=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,I=2303,lt=2400,ut=2401,dt=2402,L=3200,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:an,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new V,hn=new pn,gn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new gn,vn=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=yt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new V,rr=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=vi,i=vi,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=rn(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x-=Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y-=Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,ur=new H,dr=new V(0,0,0),fr=new V(1,1,1),pr=new V,mr=new V,hr=new V,gr=new H,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new V,Sr=new pn,Cr=new H,wr=new V,Tr=new V,Er=new V,ei=new pn,ti=new V(1,0,0),ni=new V(0,1,0),ri=new V(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new vr,r=new pn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new gn}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ci.DEFAULT_UP=new V(0,1,0),ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=on(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=fi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return bn.workingToColorSpace(gi.copy(this),e),Math.round(an(gi.r*255,0,255))*65536+Math.round(an(gi.g*255,0,255))*256+Math.round(an(gi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=ft){bn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi);let n=sn(pi.h,mi.h,t),r=sn(pi.s,mi.s,t),i=sn(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new U;U.NAMES=fi;var t=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},n=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new ir,ra=new ir,ia=new ir,aa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return!ba(t,ua,da,fa,_a)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,ua,da,fa,_a))?!1:(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],ba(t,ua,da,fa,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new V,new V,new V,new V,new V,new V,new V,new V],ca=new V,la=new oa,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V;function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new V,Sa=new B,Ca=0,wa=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new oa,to=new V,no=new V,ro=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new H,oo=new ci,so=new V,co=new oa,lo=new oa,uo=new V,fo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,co.min),this.boundingBox.expandByPoint(uo),uo.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(co.min,lo.min),co.expandByPoint(uo),uo.addVectors(co.max,lo.max),co.expandByPoint(uo)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ho=new V,go=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix4(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyNormalMatrix(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.transformDirection(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.round(e*t)}},_o=new V,vo=new V,yo=new gn,bo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=class extends So{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wo,To=new V,Eo=new V,es=new V,ts=new B,ns=new B,rs=new H,is=new V,as=new V,os=new V,ss=new B,cs=new B,ls=new B,us=class extends ci{constructor(e=new Co){if(super(),this.isSprite=!0,this.type=`Sprite`,wo===void 0){wo=new fo;let e=new po(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute(`position`,new go(e,3,0,!1)),wo.setAttribute(`uv`,new go(e,2,3,!1))}this.geometry=wo,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Eo.setFromMatrixScale(this.matrixWorld),rs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-es.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ds(is.set(-.5,-.5,0),es,a,Eo,r,i),ds(as.set(.5,-.5,0),es,a,Eo,r,i),ds(os.set(.5,.5,0),es,a,Eo,r,i),ss.set(0,0),cs.set(1,0),ls.set(1,1);let o=e.ray.intersectTriangle(is,as,os,!1,To);if(o===null&&(ds(as.set(-.5,.5,0),es,a,Eo,r,i),cs.set(0,1),(o=e.ray.intersectTriangle(is,os,as,!1,To))===null))return;let s=e.ray.origin.distanceTo(To);s<e.near||s>e.far||t.push({distance:s,point:To.clone(),uv:aa.getInterpolation(To,is,as,os,ss,cs,ls,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ds(e,t,n,r,i,a){ts.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ns.copy(ts):(ns.x=a*ts.x-i*ts.y,ns.y=i*ts.x+a*ts.y),e.copy(t),e.x+=ns.x,e.y+=ns.y,e.applyMatrix4(rs)}var fs=new V,ps=new V,ms=new V,hs=new V,r=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ps.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(ps);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ms),o=hs.dot(this.direction),s=-hs.dot(ms),c=hs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ps).addScaledVector(ms,d),f}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);let n=fs.dot(this.direction),r=fs.dot(fs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,N=T-M*D,P=E-ne*D,ie=O-M*A,F=k-ne*A,ae=j-M*te,oe=ee-ne*te,se=ae*F-oe*ie,ce=N*oe-P*ae,le=ie*P-F*N;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=re*(se*D+ce*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vs=new H,ys=new r,bs=new ro,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=new V,Es=new V,ec=new V,tc=new V,G=class extends ci{constructor(e=new fo,t=new _s){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Es.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ts.fromBufferAttribute(s,e),a?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(t),r))}t.add(Es)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(i),ys.copy(e.ray).recast(e.near),bs.containsPoint(ys.origin)===!1&&(ys.intersectSphere(bs,xs)===null||ys.origin.distanceToSquared(xs)>(e.far-e.near)**2)||(vs.copy(i).invert(),ys.copy(e.ray).applyMatrix4(vs),(n.boundingBox===null||ys.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ss),e.getVertexPosition(c,Cs),e.getVertexPosition(l,ws);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,Ss,Cs,ws,ec);if(u){let e=new V;aa.getBarycoord(ec,Ss,Cs,ws,e),i&&(u.uv=aa.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=aa.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=aa.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};aa.getNormal(Ss,Cs,ws,t.normal),u.face=t,u.barycoord=e}return u}var rc=new ir,ic=new ir,ac=new ir,oc=new ir,sc=new H,cc=new V,lc=new ro,uc=new H,dc=new r,fc=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=cr,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(r),e.ray.intersectsSphere(lc)!==!1&&(uc.copy(r).invert(),dc.copy(e.ray).applyMatrix4(uc),this.boundingBox===null||dc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,dc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ic.fromBufferAttribute(r.attributes.skinIndex,e),ac.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(rc.copy(t),t.set(0,0,0,0)):(rc.set(t.x,t.y,t.z,1),t.set(0,0,0)),rc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ac.getComponent(e);if(r!==0){let i=ic.getComponent(e);sc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(oc.copy(rc).applyMatrix4(sc),r)}}return t.isVector4&&(t.w=rc.w),t.applyMatrix4(this.bindMatrixInverse)}},pc=class extends ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mc=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hc=new H,gc=new H,_c=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gc;hc.multiplyMatrices(i,t[r]),hc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new pc),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new H,bc=new H,xc=[],Sc=new oa,Cc=new H,wc=new G,Tc=new ro,Ec=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},el=new ro,tl=new B(.5,.5),nl=new V,rl=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new H,al=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends So{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new V,cl=new V,ll=new H,ul=new r,dl=new ro,fl=new V,pl=new V,ml=class extends ci{constructor(e=new fo,t=new ol){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)sl.fromBufferAttribute(t,e-1),cl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=sl.distanceTo(cl);e.setAttribute(`lineDistance`,new W(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),dl.radius+=i,e.ray.intersectsSphere(dl)===!1)return;ll.copy(r).invert(),ul.copy(e.ray).applyMatrix4(ll);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=hl(this,e,ul,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=hl(this,e,ul,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=hl(this,e,ul,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=hl(this,e,ul,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(sl.fromBufferAttribute(s,i),cl.fromBufferAttribute(s,a),n.distanceSqToSegment(sl,cl,fl,pl)>r)return;fl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(fl);if(!(c<t.near||c>t.far))return{distance:c,point:pl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var gl=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_l=new H,vl=new r,yl=new ro,bl=new V,xl=class extends ci{constructor(e=new fo,t=new gl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bl.fromBufferAttribute(l,n),Sl(bl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bl.fromBufferAttribute(l,a),Sl(bl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sl(e,t,n,r,i,a,o){let s=vl.distanceSqToPoint(e);if(s<n){let n=new V;vl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cl=class extends rr{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},wl=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends fo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends fo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},iu=class e extends fo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},au=class e extends fo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends au{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},su=class e extends fo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(an(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(an(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lu=class extends cu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uu=class extends lu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function du(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fu=new V,pu=new V,mu=new du,hu=new du,gu=new du,_u=class extends cu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pu.subVectors(n[0],n[1]).add(n[0]),s=pu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mu.calc(o),hu.calc(o),gu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xu=class extends cu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends cu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y),bu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cu=class extends cu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends cu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends cu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends cu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y),yu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends cu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vu(a,o.x,s.x,c.x,l.x),vu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},td=Object.freeze({__proto__:null,ArcCurve:uu,CatmullRomCurve3:_u,CubicBezierCurve:xu,CubicBezierCurve3:Su,EllipseCurve:lu,LineCurve:Cu,LineCurve3:wu,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Eu,SplineCurve:ed}),nd=class extends cu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},rd=class extends nd{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tu(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xu(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ed([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},id=class extends rd{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new rd().fromJSON(n))}return this}};function ad(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=od(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=od(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_d(o))}i.sort(pd);for(let e=0;e<i.length;e++)n=md(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cd(a,o,n,s,c,l,0),o}function od(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tf(i/r|0,e[i],e[i+1],a);return a&&Sd(a,a.next)&&(nf(a),a=a.next),a}function sd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sd(n,n.next)||xd(n.prev,n,n.next)===0)){if(nf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ud(e,r,i,a):ld(e))t.push(c.i,e.i,l.i),nf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=dd(sd(e),t),cd(e,t,n,r,i,a,2)):o===2&&fd(e,t,n,r,i,a):cd(sd(e),t,n,r,i,a,1);break}}}function ld(e){let t=e.prev,n=e.next;if(xd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yd(r,o,i,s,a,c,p.x,p.y)&&xd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ud(e,t,n,r){let i=e.prev,a=e.next;if(xd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gd(f,p,t,n,r),_=gd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sd(r,i)&&Cd(r,n,n.next,i)&&Ed(r,i)&&Ed(i,r)&&(t.push(r.i,n.i,i.i),nf(n),nf(n.next),n=e=i),n=n.next}while(n!==e);return sd(n)}function fd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bd(o,e)){let s=ef(o,e);o=sd(o,o.next),s=sd(s,s.next),cd(o,t,n,r,i,a,0),cd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function md(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sd(e,n))return n;do{if(Sd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ed(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ef(n,e);return sd(r,r.next),sd(n,n.next)}function hd(e,t){return xd(e.prev,e,t.prev)<0&&xd(t.next,e,e.next)<0}function gd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _d(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vd(e,t,n,r,i,a,o,s)}function bd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Ed(e,t)&&Ed(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xd(e.prev,e,t.prev)||xd(e,t.prev,t))||Sd(e,t)&&xd(e.prev,e,e.next)>0&&xd(t.prev,t,t.next)>0)}function xd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sd(e,t){return e.x===t.x&&e.y===t.y}function Cd(e,t,n,r){let i=Td(xd(e,t,n)),a=Td(xd(e,t,r)),o=Td(xd(n,r,e)),s=Td(xd(n,r,t));return!!(i!==a&&o!==s||i===0&&wd(e,n,t)||a===0&&wd(e,r,t)||o===0&&wd(n,e,r)||s===0&&wd(n,t,r))}function wd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Td(e){return e>0?1:e<0?-1:0}function Ed(e,t){return xd(e.prev,e,e.next)<0?xd(e,t,e.next)>=0&&xd(e,e.prev,t)>=0:xd(e,t,e.prev)<0||xd(e,e.next,t)<0}function ef(e,t){let n=rf(e.i,e.x,e.y),r=rf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tf(e,t,n,r){let i=rf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var af=class{static triangulate(e,t,n=2){return ad(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends fo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=an(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},uf=class e extends su{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends fo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends fo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pf=class e extends fo{constructor(e=new id([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;of.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];of.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=of.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mf=class e extends fo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends fo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _f(e){let t={};for(let n=0;n<e.length;n++){let r=gf(e[n]);for(let e in r)t[e]=r[e]}return t}function vf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var bf={clone:gf,merge:_f},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends So{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=L,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case I:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return I}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=st;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=ot,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=ot,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep=new WeakMap,em=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ep.get(a);e===void 0&&(e=[],Ep.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ep.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},tm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new H,am=new V,om=new V,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new V,lm=new pn,um=new V,dm=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fm=new V,pm=new B,mm=new B,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends sm{constructor(){super(new hm(90,1,.5,500)),this.isPointLightShadow=!0}},_m=class extends nm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ym=class extends sm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xm=-90,Sm=1,Cm=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(xm,Sm,e,t);r.layers=this.layers,this.add(r);let i=new hm(xm,Sm,e,t);i.layers=this.layers,this.add(i);let a=new hm(xm,Sm,e,t);a.layers=this.layers,this.add(a);let o=new hm(xm,Sm,e,t);o.layers=this.layers,this.add(o);let s=new hm(xm,Sm,e,t);s.layers=this.layers,this.add(s);let c=new hm(xm,Sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=class{constructor(e,t,n){let r=n||ch.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ch=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function lh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case te:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case F:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ch.Composite=sh,ch.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ch.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ch.prototype.GetterByBindingType=[ch.prototype._getValue_direct,ch.prototype._getValue_array,ch.prototype._getValue_arrayElement,ch.prototype._getValue_toArray],ch.prototype.SetterByBindingTypeAndVersioning=[[ch.prototype._setValue_direct,ch.prototype._setValue_direct_setNeedsUpdate,ch.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_array,ch.prototype._setValue_array_setNeedsUpdate,ch.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_arrayElement,ch.prototype._setValue_arrayElement_setNeedsUpdate,ch.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_fromArray,ch.prototype._setValue_fromArray_setNeedsUpdate,ch.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},ph={basic:{uniforms:_f([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:_f([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:_f([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:_f([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:_f([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:_f([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:_f([K.points,K.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:_f([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:_f([K.common,K.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:_f([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:_f([K.sprite,K.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:_f([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:_f([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};ph.physical={uniforms:_f([ph.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};var mh={r:0,b:0,g:0},hh=new H,gh=new gn;gh.set(-1,0,0,0,1,0,0,0,1);function _h(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(mh,yf(e)),n.buffers.color.setClear(mh.r,mh.g,mh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new nu(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:gf(ph.backgroundCube.uniforms),vertexShader:ph.backgroundCube.vertexShader,fragmentShader:ph.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gh),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new df(2,2),new Cf({name:`BackgroundMaterial`,uniforms:gf(ph.background.uniforms),vertexShader:ph.background.vertexShader,fragmentShader:ph.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function vh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function yh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sh=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:gf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Cm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ch=256,wh=3,Th=20,Eh=256,eg=16,tg=3,ng=new V,rg=new U,ig=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cm(1,10,null),this._boxMesh=new G(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ng}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rg));let h=new Cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ch,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ag(e,!1,!1),n=Math.log2(e)-wh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ag(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=og(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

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
	`),this._integrationMaterial=og(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Eh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=og(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Th}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ag(e,t,n){return new Sh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:pt,depthBuffer:n})}function og(e,t,n){return new Cf({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sg(){return og(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cg(){return og(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ig(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ig(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ug(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function mg(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _g(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fo;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new vm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var vg=new rr,yg=new El(1,1),bg=new eu(1),xg=new sr,Sg=new e,Cg=new wl,wg=[],Tg=[],Eg=new Float32Array(16),e_=new Float32Array(9),t_=new Float32Array(4);function n_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wg[i];if(a===void 0&&(a=new Float32Array(i),wg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function r_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function i_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function a_(e,t){let n=Tg[t];n===void 0&&(n=new Int32Array(t),Tg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function o_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2fv(this.addr,t),i_(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(r_(n,t))return;e.uniform3fv(this.addr,t),i_(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4fv(this.addr,t),i_(n,t)}}function u_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;t_.set(r),e.uniformMatrix2fv(this.addr,!1,t_),i_(n,r)}}function d_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;e_.set(r),e.uniformMatrix3fv(this.addr,!1,e_),i_(n,r)}}function f_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;Eg.set(r),e.uniformMatrix4fv(this.addr,!1,Eg),i_(n,r)}}function p_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2iv(this.addr,t),i_(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r_(n,t))return;e.uniform3iv(this.addr,t),i_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4iv(this.addr,t),i_(n,t)}}function __(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2uiv(this.addr,t),i_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r_(n,t))return;e.uniform3uiv(this.addr,t),i_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4uiv(this.addr,t),i_(n,t)}}function x_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?x_(yg):vg,n.setTexture2D(t||a,i)}function C_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sg,i)}function w_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?x_(bg):Cg,n.setTextureCube(t||a,i)}function T_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xg,i)}function E_(e,t){e.uniform1fv(this.addr,t)}function e1(e,t){let n=n_(t,this.size,2);e.uniform2fv(this.addr,n)}function t1(e,t){let n=n_(t,this.size,3);e.uniform3fv(this.addr,n)}function n1(e,t){let n=n_(t,this.size,4);e.uniform4fv(this.addr,n)}function r1(e,t){let n=n_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i1(e,t){let n=n_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a1(e,t){let n=n_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o1(e,t){e.uniform1iv(this.addr,t)}function s1(e,t){e.uniform2iv(this.addr,t)}function c1(e,t){e.uniform3iv(this.addr,t)}function l1(e,t){e.uniform4iv(this.addr,t)}function u1(e,t){e.uniform1uiv(this.addr,t)}function d1(e,t){e.uniform2uiv(this.addr,t)}function f1(e,t){e.uniform3uiv(this.addr,t)}function p1(e,t){e.uniform4uiv(this.addr,t)}function m1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i),o;r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x_(yg):vg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i);r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sg,a[e])}function g1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i),o;r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?x_(bg):Cg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i);r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xg,a[e])}var v1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}(t.type)}},y1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return E_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return r1;case 35675:return i1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return s1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}(t.type)}},b1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x1=/(\w+)(\])?(\[|\.)?/g;function S1(e,t){e.seq.push(t),e.map[t.id]=t}function C1(e,t,n){let r=e.name,i=r.length;for(x1.lastIndex=0;;){let a=x1.exec(r),o=x1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S1(n,l===void 0?new v1(s,e,t):new y1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b1(s),S1(n,e)),n=e}}}var w1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E1=37297,e0=0,t0=new gn;function n0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i0=new V;function a0(e){return e!==``}function o0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function l0(e){return e.replace(c0,u0)}function u0(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l0(n)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(e){return e.replace(d0,p0)}function p0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var h0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g0={302:`ENVMAP_MODE_REFRACTION`},_0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(g+=`
`)):(h=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a0).join(`
`),g=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(t0,bn.workingColorSpace,e);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(i0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i0.x.toFixed(4)}, ${i0.y.toFixed(4)}, ${i0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a0).join(`
`)),o=l0(o),o=o0(o,n),o=s0(o,n),s=l0(s),s=o0(s,n),s=s0(s,n),o=f0(o),s=f0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T1(i,i.VERTEX_SHADER,v),x=T1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n0(i,b,`vertex`),n=n0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y0=0,b0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x0(e),t.set(e,n)),n}},x0=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function S0(e,t,n,r,i,a){let o=new yr,s=new b0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ph[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?dt.length-1:null,envMapSize:P?dt[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ph[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w0),r.length>1&&r.sort(t||T0),i.length>1&&i.sort(t||T0)}}}function ev(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E0,e.set(t,[i])):n>=r.length?(i=new E0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var nv=0;function rv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function iv(e){let t=new tv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=nv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function av(e){let t=new iv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ov(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new av(e),t.set(n,[a])):r>=i.length?(a=new av(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],uv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],dv=new H,fv=new V,pv=new V;function mv(e,t,n){let r=new rl,a=new B,o=new B,c=new ir,l=new ep,u=new tp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:sv,fragmentShader:cv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new fo;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Sh(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fv.setFromMatrixPosition(d.matrixWorld),e.position.copy(fv),pv.copy(e.position),pv.add(lv[t]),e.up.copy(uv[t]),e.lookAt(pv),e.updateMatrixWorld(),n.makeTranslation(-fv.x,-fv.y,-fv.z),dv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(dv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hv(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new ir().fromArray(ne),P=new ir().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){N(e.target)}function re(e){e.removeEventListener(`dispose`,M),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function N(t){t.removeEventListener(`dispose`,ne),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ie=0;function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[_i]:e.REPEAT,[vi]:e.CLAMP_TO_EDGE,[gs]:e.MIRRORED_REPEAT},se={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,u.maxTextureSize);t=be(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=k(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=j(i,t);if(i.isDepthTexture)p=A(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=lh(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=lh(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=xe(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):F(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(u.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):re(t))}b.clear(),_.clear()}}function _v(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xv=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new bv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new B,k=null,A=null,j=new hm;j.viewport=new ir;let ee=new hm;ee.viewport=new ir;let te=[j,ee],M=new wm,ne=null,re=null;function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=j.near=t,M.far=ee.far=j.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,j.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;F(M,i);for(let e=0;e<a.length;e++)F(a[e],i);M.projectionMatrix.copy(j.projectionMatrix),M.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new uh;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new ir,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Sv=new H,Cv=new gn;Cv.set(-1,0,0,0,1,0,0,0,1);function wv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Tv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ey=null,ty=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},te=null,M=null,ne=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,F=null,ae=null,oe=null,se=null;this._outputColorSpace=ft;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new ir,me=new ir,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ir(0,0,ve,ye),we=new ir(0,0,ve,ye),Te=!1,Ee=new rl,et=new al,tt=!1,nt=!1,rt=new H,it=new V,at=new ir,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,pt,mt,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,B,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function un(){ut=new ug(I),ut.init(),sn=new _v(I,ut),dt=new bh(I,ut,e,sn),L=new hv(I,ut),dt.reversedDepthBuffer&&g&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),pt=new pg(I),mt=new C0,ht=new gv(I,ut,L,mt,dt,sn,pt),gt=new lg(P),_t=new dh(I),cn=new vh(I,_t),bt=new dg(I,_t,pt,cn),St=new hg(I,bt,_t,cn,pt),rn=new mg(I,dt,ht),en=new xh(mt),Ct=new S0(P,gt,ut,dt,cn,en),wt=new wv(P,mt),Tt=new ev,Et=new ov(ut),nn=new _h(P,gt,L,St,S,c),tn=new mv(P,St,dt),ln=new Tv(I,pt,dt,L),an=new yh(I,ut,pt),on=new fg(I,ut,pt),pt.programs=Ct.programs,P.capabilities=dt,P.extensions=ut,P.properties=mt,P.renderLists=Tt,P.shadowMap=tn,P.state=L,P.info=pt}C!==1009&&(N=new _g(C,t.width,t.height,o,r,i));let dn=new xv(P,I);function fn(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ie=!0}function B(){xt(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;un(),pt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial&&Ct.releaseShaderCache(e))})(e),mt.remove(e)}(t)}function hn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),tt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=dn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),St.dispose(),bt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?P.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(g=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=M.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):er(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,ht),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ey===null&&(ey=new mc(Ev,16,16,A,_),ey.name=`DFG_LUT`,ey.minFilter=s,ey.magFilter=s,ey.wrapS=vi,ey.wrapT=vi,ey.generateMipmaps=!1,ey.needsUpdate=!0),ey)),E){if(k.setValue(I,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&wt.refreshFogUniforms(j,a),wt.refreshMaterialUniforms(j,r,be,ye,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}w1.upload(I,tr(b),j,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w1.upload(I,tr(b),j,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=an;if(l!==null&&(g=_t.get(l),(v=on).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),nt=this.localClippingEnabled,(tt=en.init(this.clippingPlanes,nt))===!0&&en.setGlobalState(this.clippingPlanes,t),F!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new uh;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=St.update(e),a=e.material;a.visible&&te.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&te.push(e,i,c,n,at.z,s,t)}}else a.visible&&te.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),tt===!0&&en.setGlobalState(P.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ge),(_e=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),st&&nn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),tt===!0&&en.setGlobalState(P.clippingPlanes,r),wn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),P.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=mt.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=Ct.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;F!==null&&F.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=N!==null&&(ue===null||n)&&N.begin(P,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,ue),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=en.init(this.clippingPlanes,nt),te=Tt.get(e,ne.length),te.init(),ne.push(te),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,P.sortObjects)}xn(e,t,0,P.sortObjects),te.finish(),F!==null&&F.updateLights(M.state.lightsArray),P.sortObjects===!0&&te.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(te,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),tt===!0&&en.endShadows(),(r&&N.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(te,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),st&&nn.render(e),Sn(te,e,t)}ue!==null&&le===0&&(ht.updateMultisampleRenderTarget(ue),ht.updateRenderTargetMipmap(ue)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),cn.resetDefaultState(),de=-1,fe=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),tt===!0&&en.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ne.pop(),te=ne.length>0?ne[ne.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{let e=ue===null?null:mt.get(ue).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=rr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ue===null?null:mt.get(ue).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},ny={TERRACE:{sector:`0,0`,lot:0},BATHS:{sector:`0,0`,lot:1},RAMEN:{sector:`0,0`,lot:2},VINYL:{sector:`0,0`,lot:3},GUOTAI:{sector:`0,-1`,lot:0},CLUB:{sector:`0,-1`,lot:1},PAST_FURIOUS:{sector:`0,-1`,lot:2},SALOON:{sector:`0,-1`,lot:3},PLUMB:{sector:`0,-3`,lot:0},MODEL_SHOP:{sector:`0,-3`,lot:1},LATCHKEY:{sector:`0,-7`,lot:0},COOLING_PLANT:{sector:`0,-7`,lot:1},POWER_YARD:{sector:`0,-7`,lot:2},COURTYARD:{sector:`-1,0`,lot:0},NEON:{sector:`-1,0`,lot:1},TAPES:{sector:`-1,0`,lot:2},FACTORY:{sector:`-1,0`,lot:3},VAULT:{sector:`1,0`,lot:0},LUNA_DROP:{sector:`1,0`,lot:1},TEMPLE:{sector:`1,0`,lot:2},CASINO:{sector:`1,0`,lot:3},ATHENA:{sector:`1,1`,lot:2},ANSIBLE:{sector:`1,1`,lot:0},PACHINKO:{sector:`0,1`,lot:1},ARCADE:{sector:`0,1`,lot:2},NOVER:{sector:`0,1`,lot:0},HOTEL:{sector:`-1,-1`,lot:1},COURT:{sector:`-1,1`,lot:0},AEGEAN:{sector:`2,0`,lot:0},ROSEWIRE:{sector:`2,0`,lot:2},THALASSA:{sector:`5,1`,lot:2},CAMPUS:{sector:`2,1`,lot:0},OBSERVATORY:{sector:`2,1`,lot:1},RSI_LAB:{sector:`2,1`,lot:3},GEAR:{sector:`1,1`,lot:1},LOST:{sector:`-1,-3`,lot:3},IREKO:{sector:`0,-3`,lot:2},POOKIE:{sector:`1,-3`,lot:2},TOKONATSU:{sector:`1,-3`,lot:1},YUZUYU:{sector:`1,-3`,lot:0},ORBITAL:{sector:`0,-8`,lot:1},STATION:{sector:`-8,0`,lot:1},LANE:{sector:`0,-2`,lot:1},HIGHPORT:{sector:`7,0`,lot:1},DEMOSCENE:{sector:`1,-2`,lot:2},FREIGHT:{sector:`7,1`,lot:1},MARITIME:{sector:`7,1`,lot:3},SLIPSTREAM:{sector:`7,1`,lot:0},BERKELEY:{sector:`-6,0`,lot:1},PORT:{sector:`8,0`,lot:1},PIZZA:{sector:`2,-1`,lot:3},NO_CENTER:{sector:`2,2`,lot:0},SUNWARD:{sector:`2,2`,lot:1},WIGGLE:{sector:`2,2`,lot:3},STILLPOINT:{sector:`8,0`,lot:3},WRONG_MAP:{sector:`0,8`,lot:2},HIVE:{sector:`0,-2`,lot:2},POOL:{sector:`0,-2`,lot:3},BALLOON:{sector:`-1,2`,lot:1},OPERA:{sector:`-2,-1`,lot:0},REPLAY:{sector:`-2,-1`,lot:1},BANK:{sector:`-1,-1`,lot:0},EXCHANGE:{sector:`-1,-1`,lot:2},MALUS:{sector:`3,0`,lot:1},HINATA:{sector:`3,0`,lot:0},KARAMIZU:{sector:`2,0`,lot:1},COLOSSEUM_I:{sector:`2,3`,lot:3},COLOSSEUM_II:{sector:`3,3`,lot:2},COLOSSEUM_III:{sector:`2,4`,lot:1},COLOSSEUM_IV:{sector:`3,4`,lot:0},WOOD_TREE:{sector:`0,2`,lot:3},WOOD_LINE:{sector:`1,2`,lot:2},WOOD_HOMES:{sector:`0,3`,lot:1},WOOD_POND:{sector:`1,3`,lot:0},FAR_MOUNTAIN:{sector:`1,4`,lot:3},FAR_FALLS:{sector:`1,5`,lot:1},FAR_STADIUM:{sector:`1,4`,lot:1},FAR_GARDEN:{sector:`1,5`,lot:2},FAR_BAR:{sector:`1,5`,lot:0},CITADEL_NW:{sector:`-1,5`,lot:3},CITADEL_GATE:{sector:`0,5`,lot:0},CITADEL_ARCHIVE:{sector:`-1,5`,lot:0},CITADEL_NE:{sector:`0,5`,lot:2},CITADEL_SW:{sector:`-1,6`,lot:1},CITADEL_UNDERCROFT:{sector:`-1,6`,lot:2},CITADEL_SE:{sector:`0,6`,lot:0},MCFLY:{sector:`1,-1`,lot:2},QUIET:{sector:`1,-1`,lot:1},READING_ROOM:{sector:`-2,0`,lot:0},EIDOLON:{sector:`-2,0`,lot:3},REWIND:{sector:`-2,0`,lot:2},KESTREL:{sector:`4,0`,lot:0},DRIFT:{sector:`-3,3`,lot:2},AFTERLIFE:{sector:`-1,-2`,lot:2},EMPEROR:{sector:`-1,-2`,lot:1},CHESS_HOUSE:{sector:`-1,-2`,lot:3},CONTACT:{sector:`-2,0`,lot:1},ENKI:{sector:`3,0`,lot:3},WHITEOUT:{sector:`-2,-3`,lot:1},SILVERING:{sector:`1,-1`,lot:3},HIGHWATER_MARKET:{sector:`-3,-1`,lot:0},HIGHWATER_QUAY:{sector:`-3,-1`,lot:1},HIGHWATER_YARD:{sector:`-5,0`,lot:3},KORO:{sector:`2,0`,lot:3},ANARKIS:{sector:`-3,0`,lot:1},KUNVEC:{sector:`0,-2`,lot:0},APARTMENT:{sector:`-2,1`,lot:1},VERTICAL_FARM:{sector:`-2,-2`,lot:3},GROCERY:{sector:`-3,3`,lot:1},SIXTH_LIMB:{sector:`4,0`,lot:3},HALF_TOWER:{sector:`1,-4`,lot:0},TALL_ORDER:{sector:`1,-4`,lot:2},STEEL_HALL:{sector:`7,-1`,lot:0},STEEL_YARD:{sector:`7,-1`,lot:1},STEEL_MILL:{sector:`7,-1`,lot:2},STEEL_CANTEEN:{sector:`7,-1`,lot:3}};ny.WRONG_MAP,ny.WIGGLE;var ry=[`ASI`,`TRICKY`];{let[e,t]=ny.WHITEOUT.sector.split(`,`).map(Number)}var iy={x:16,z:-5},ay=(e,t)=>({x:iy.x+e,z:iy.z-t});ay(0,-6),ay(0,6.1);var oy={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},sy=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},cy=new vm(-1,1,1,-1,0,1),ly=new class extends fo{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},uy=class{constructor(e){this._mesh=new G(ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},dy=class extends sy{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bf.clone(e.uniforms),this.material=new Cf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new uy(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},fy=class extends sy{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},py=class extends sy{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},my=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dy(oy),this.copyPass.material.blending=0,this.timer=new Tm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}fy!==void 0&&(r instanceof fy?n=!0:r instanceof py&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},hy={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},gy=class extends sy{constructor(){super(),this.isOutputPass=!0,this.uniforms=bf.clone(hy.uniforms),this.material=new wf({name:hy.name,uniforms:this.uniforms,vertexShader:hy.vertexShader,fragmentShader:hy.fragmentShader}),this._fsQuad=new uy(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_y=class extends sy{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},vy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},yy=class e extends sy{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new or(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new or(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=vy;this.highPassUniforms=bf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bf.clone(oy.uniforms),this.blendMaterial=new Cf({uniforms:this.copyUniforms,vertexShader:oy.vertexShader,fragmentShader:oy.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new _s,this._fsQuad=new uy(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Cf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};yy.BlurDirectionX=new B(1,0),yy.BlurDirectionY=new B(0,1);var by=[{id:0,slug:`mote`,label:`Current Mote`,kind:`mote`,height:1.72,radius:.34},{id:1,slug:`courier`,label:`Night Courier`,kind:`human`,body:`courier`,height:1.76,radius:.34},{id:2,slug:`neon-bender`,label:`Neon Artisan`,kind:`human`,body:`neon-bender`,height:1.75,radius:.34},{id:3,slug:`musician`,label:`Street Musician`,kind:`human`,body:`musician`,height:1.74,radius:.34},{id:4,slug:`traveller`,label:`Wayfarer`,kind:`human`,body:`traveller`,height:1.77,radius:.35},{id:5,slug:`projectionist`,label:`Kino Projectionist`,kind:`human`,body:`projectionist`,height:1.75,radius:.34},{id:6,slug:`tea-master`,label:`Tea Master`,kind:`human`,body:`tea-master`,height:1.71,radius:.33},{id:7,slug:`service-robot`,label:`Line-07 Android`,kind:`nonhuman`,body:`service-robot`,height:1.82,radius:.36},{id:8,slug:`cyber-fox`,label:`Kitsune Construct`,kind:`nonhuman`,height:.92,radius:.41},{id:9,slug:`astrolabe-owl`,label:`Orrery Sentinel`,kind:`nonhuman`,height:1.48,radius:.42}],xy=by.length-1,Sy=[{id:0,slug:`none`,label:`Unadorned`},{id:1,slug:`astrolabe-halo`,label:`Astrolabe Crown`},{id:2,slug:`signal-visor`,label:`Horizon Signal Visor`},{id:3,slug:`prism-beacon`,label:`Shoulder Prism Lantern`},{id:4,slug:`cartographer-mantle`,label:`Wayfinder Collar`}],Cy=Sy.length-1,wy=[{id:0,slug:`none`,label:`Idle`,seconds:0},{id:1,slug:`wave`,label:`Wave`,seconds:2.6},{id:2,slug:`nod`,label:`Bow & Nod`,seconds:2.2},{id:3,slug:`point`,label:`Point Ahead`,seconds:2.5},{id:4,slug:`dance`,label:`Celebrate`,seconds:3.8}],Ty=wy.length-1,Ey=[{id:0,slug:`calm`,label:`Calm`},{id:1,slug:`smile`,label:`Warm Smile`},{id:2,slug:`focused`,label:`Focused`},{id:3,slug:`surprised`,label:`Surprised`}],e2=Ey.length-1,t2=[{id:0,slug:`none`,label:`Unbadged`,tag:``,kind:`none`,accent:`#8fa3bf`,howToEarn:`No title crest displayed.`},{id:1,slug:`atelier-fitted`,label:`Eidolon Fitted`,tag:`✓ EIDOLON FITTED`,kind:`achievement`,accent:`#6cf2ff`,howToEarn:`Fit any persona or accessory at the Eidolon West Dais.`},{id:2,slug:`orrery-cartographer`,label:`Orrery Cartographer`,tag:`✓ ORRERY CARTOGRAPHER`,kind:`achievement`,accent:`#58e8ff`,howToEarn:`Survey districts on the central Radix 3DGS City Orrery.`},{id:3,slug:`archive-scholar`,label:`Archive Scholar`,tag:`✓ ARCHIVE SCHOLAR`,kind:`achievement`,accent:`#72f5b8`,howToEarn:`Verify primary city records with Archivist Sora.`},{id:4,slug:`skyline-ascendant`,label:`Skyline Ascendant`,tag:`✓ SKYLINE ASCENDANT`,kind:`achievement`,accent:`#ffbe64`,howToEarn:`Ascend above 65 m to a rooftop observatory or penthouse.`},{id:5,slug:`bankier-atelier`,label:`Maker · Bankier Atelier`,tag:`★ MAKER · BANKIER ATELIER`,kind:`maker`,accent:`#ffd478`,howToEarn:`Inspect the Founder & Maker Ledger at Eidolon (-2,0 SE, #380).`},{id:6,slug:`terminus-builder`,label:`Maker · City Architect`,tag:`★ MAKER · CITY ARCHITECT`,kind:`maker`,accent:`#f5b95f`,howToEarn:`Verify a builder claim in the Terminus Maker Registry (shared/claims.ts).`}],n2=t2.length-1,r2=.85,i2=[`-5,1`,`-4,0`,`-3,0`,`-4,1`,`-3,1`],a2=[{issue:20,name:`Neon Crossing`,block:`0,0`},{issue:20,name:`FOVEA`,bay:`0,0/0`,front:`06 Freight`,granted:`https://github.com/61cygni/terminus/issues/20#issuecomment-8150854183`},{issue:416,name:`The Wrong Map`,bay:`0,8/2`,front:`The Wrong Map`,granted:`https://github.com/61cygni/terminus/issues/416#issuecomment-8243407939`},{issue:98,name:`The Court`,block:`-1,1`},{issue:65,name:`Nenrin Court`,lot:`-1,0/0`},{issue:61,name:`Shiguang`,lot:`-1,0/2`},{issue:55,name:`Shinonome Dispatch`,lot:`1,-1/0`},{issue:368,name:`The Silvering`,lot:`1,-1/3`},{issue:64,name:`Midnight Mini Golf`,lot:`0,1/3`},{issue:117,name:`Temple of Athena`,lot:`1,1/2`},{issue:117,name:`Temple of Athena`,lot:`1,1/3`},{issue:162,name:`Data center`,lot:`0,-7/0`},{issue:162,name:`Data center`,lot:`0,-7/1`},{issue:162,name:`Data center`,lot:`0,-7/2`},{issue:189,name:`Lamplight Lane`,lot:`0,-2/1`},{issue:195,name:`Tsukuyomi Simulations`,lot:`0,-2/2`},{issue:347,name:`Out of Pocket`,lot:`0,-2/3`},{issue:196,name:`Secret gear store`,lot:`1,1/1`},{issue:200,name:`Pier 9`,lot:`8,0/1`},{issue:584,name:`Temple of No Center`,lot:`2,2/0`},{issue:369,name:`Sunward Bay`,lot:`2,2/1`},{issue:585,name:`Wigglebutt · Aussie Puppy Café`,bay:`2,2/3`,front:`Wigglebutt`,granted:`https://github.com/61cygni/terminus/issues/585`},{issue:306,name:`The Ansible Rooms`,lot:`1,1/0`},{issue:201,name:`Luna Drop`,lot:`1,0/1`},{issue:214,name:`MALUS`,lot:`3,0/1`},{issue:226,name:`Central Bank`,lot:`-1,-1/0`},{issue:226,name:`Stock Exchange`,lot:`-1,-1/2`},{issue:231,name:`Low Cloud`,tower:`2,-2/2`,floors:[24,24],lift:`lobby`},...[`-1,-1/3`,`0,-2/0`,`0,-3/3`,`-2,-4/0`,`-2,-1/2`,`0,-4/1`].map(e=>({issue:221,name:`LINE 05`,pass:e,from:18,to:32})),{issue:456,name:`Chess House`,lot:`-1,-2/3`},{issue:247,name:`Golden Gate Casino`,lot:`1,0/3`},{issue:276,name:`East Freight`,lot:`7,1/1`},{issue:325,name:`Maritime Operations Tower`,lot:`7,1/3`},{issue:234,name:`Balloon House`,lot:`-1,2/1`},{issue:448,name:`Maison Opéra`,lot:`-2,-1/0`},{issue:290,name:`Hinata Terrace`,lot:`3,0/0`},{issue:301,name:`Grand Central Orbital`,block:`0,-8`},{issue:281,name:`Apartment block`,block:`-2,1`},...[`-4,4`,`-4,3`,`-4,2`].map(e=>({issue:334,name:`Drift Stack`,block:e})),{issue:442,name:`Drift Residences`,lot:`-3,3/2`},{issue:327,name:`Karamizu`,lot:`2,0/1`},...[`-2,3/1`,`-2,3/2`,`-2,3/3`,`-1,3/0`,`-1,3/2`,`-1,3/3`,`-2,4/0`,`-2,4/1`,`-2,4/3`,`-1,4/0`,`-1,4/1`,`-1,4/2`,`-2,2/1`,`-2,2/3`,`-1,2/0`,`-1,2/2`].map(e=>({issue:432,name:`Kaidan Steps`,lot:e})),{issue:404,name:`Rosewire`,lot:`2,0/2`},{issue:555,name:`Thalassa Deep`,lot:`5,1/2`},...[`0,2`,`1,2`,`0,3`,`1,3`].map(e=>({issue:349,name:`Lantern Wood`,block:e})),...[`2,3`,`3,3`,`2,4`,`3,4`].map(e=>({issue:481,name:`The Colosseum`,block:e})),...[`1,4`,`1,5`].map(e=>({issue:508,name:`FAR Mountain`,block:e})),{issue:523,name:`The Black Nave`,block:`3,2`},{issue:303,name:`Stillpoint`,lot:`8,0/3`},{issue:326,name:`EMPEROR`,lot:`-1,-2/1`},{issue:461,name:`Afterlife`,lot:`-1,-2/2`},{issue:374,name:`The Quiet Room`,lot:`1,-1/1`},{issue:380,name:`Eidolon`,lot:`-2,0/3`},{issue:445,name:`Tsukimi Wall`,pass:`3,-1/1`,from:63,to:125},{issue:370,name:`Aranrúth Enterprises`,lot:`4,0/0`},{issue:542,name:`Vertical farm`,lot:`-2,-2/3`},{issue:543,name:`Corner grocery`,lot:`-3,3/1`},{issue:544,name:`Pizza shop`,lot:`2,-1/3`},{issue:564,name:`Steel works`,block:`7,-1`},{issue:565,name:`Construction site`,block:`1,-4`},{issue:394,name:`The Contact Sheet`,bay:`-2,0/1`,front:`16 West Avenue`,granted:`https://github.com/61cygni/terminus/issues/394`},{issue:287,name:`Temple of Enki`,lot:`3,0/3`},{issue:408,name:`RSI Lab`,lot:`2,1/3`},{issue:392,name:`KunVec`,bay:`0,-2/0`,front:`KunVec`,granted:`https://github.com/61cygni/terminus/issues/392`},{issue:392,name:`KunVec`,tower:`0,-2/0`,floors:[1,5],lift:`lobby`},{issue:431,name:`The Reading Room`,bay:`-2,0/0`,front:`The Reading Room`,granted:`https://github.com/61cygni/terminus/issues/431#issuecomment-8244604265`},{issue:425,name:`The Rewind`,lot:`-2,0/2`},{issue:450,name:`Lost Property`,lot:`-1,-3/3`},{issue:628,name:`Ireko`,lot:`0,-3/2`},{issue:633,name:`Pookie`,lot:`1,-3/2`},{issue:634,name:`Tokonatsu`,lot:`1,-3/1`},{issue:635,name:`Yuzu-yu`,lot:`1,-3/0`},...[`-4,-2`,`-3,-2`,`-4,-1`,`-3,-1`].map(e=>({issue:480,name:`Highwater`,block:e})),{issue:480,name:`Safewaterline Tower`,block:`-5,0`},{issue:412,name:`DemoScene`,lot:`1,-2/2`},{issue:412,name:`Museum of algorithmic art`,lot:`1,-2/0`},{issue:496,name:`Kissa Kōrō`,lot:`2,0/3`},{issue:586,name:`Sixth Limb`,lot:`4,0/3`},...[`-1,5`,`0,5`,`-1,6`,`0,6`,`0,4`].map(e=>({issue:624,name:`The Citadel`,block:e})),...i2.map(e=>({issue:509,name:`The Redline`,block:e}))];new Map(a2.flatMap(e=>`pass`in e?[[e.pass,e]]:[]));var o2=`terminus.reputation.v1`,s2=(()=>{let e=new Set,t=[];t.push({issue:380,venue:`Eidolon · 影身堂`,address:`-2,0 SE (Lot 3, Street & 71 m Observatory)`,credit:`Philip Bankier · Maker of Eidolon & Embodied Presence`}),e.add(`380:Eidolon`);for(let n of a2){let r=`${n.issue}:${n.name}`;if(e.has(r))continue;e.add(r);let i=`block`in n?`block ${n.block}`:`lot`in n?`lot ${n.lot}`:`tower`in n?`tower ${n.tower}`:`pass`in n?`pass ${n.pass}`:`bay ${n.bay}`;t.push({issue:n.issue,venue:n.name,address:i,credit:`Builder Claim #${n.issue} · ${n.name}`})}return t})();function c2(e){if(typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=n2)return e;if(typeof e!=`string`)return 0;let t=e.trim().toLowerCase();if(!t)return 0;let n=Number(t);if(Number.isInteger(n)&&n>=0&&n<=n2)return n;let r=t2.find(e=>e.slug===t||e.label.toLowerCase()===t);return r?r.id:0}var l2=function(e=[]){let t=new Map;for(let n of e)n.badgeId>0&&n.badgeId<=n2&&t.set(n.badgeId,n);try{let e=globalThis.localStorage?.getItem(o2);if(e){let n=JSON.parse(e);if(Array.isArray(n))for(let e of n)e&&typeof e.badgeId==`number`&&e.badgeId>0&&e.badgeId<=n2&&typeof e.proof==`string`&&t.set(e.badgeId,e)}}catch{}if(typeof location<`u`&&location.search){let e=new URLSearchParams(location.search);if(e.has(`badge`)){let n=c2(e.get(`badge`));n>0&&!t.has(n)&&t.set(n,{badgeId:n,proof:`url-deep-link:${t2[n].slug}`,unlockedAt:Date.now()})}}return{isUnlocked(e){let n=c2(e);return n===0||t.has(n)},receipt(e){return t.get(c2(e))},unlockedBadges(){return t2.filter(e=>e.id===0||t.has(e.id))},unlock(e,n,r=!0){let i=c2(e);if(i<=0||!n.trim())return;let a=t.get(i);if(a)return a;let o={badgeId:i,proof:n.trim(),unlockedAt:Date.now()};return t.set(i,o),r&&function(){try{t.size===0?globalThis.localStorage?.removeItem(o2):globalThis.localStorage?.setItem(o2,JSON.stringify([...t.values()]))}catch{}}(),o},verifyMakerClaim(e,t=!0){let n=typeof e==`number`?s2.find(t=>t.issue===e):s2.find(t=>t.venue.toLowerCase().includes(e.trim().toLowerCase())||t.credit.toLowerCase().includes(e.trim().toLowerCase()));if(!n)return;let r=n.issue===380?`bankier-atelier`:`terminus-builder`;return this.unlock(r,`verified-claim:#${n.issue}:${n.venue}`,t),n}}}(),u2=`terminus.persona.v1`;function d2(e){if(typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=xy)return e;if(typeof e!=`string`)return 0;let t=e.trim().toLowerCase();if(!t)return 0;let n=Number(t);if(Number.isInteger(n)&&n>=0&&n<=xy)return n;let r=by.find(e=>e.slug===t||e.label.toLowerCase()===t);return r?r.id:0}function f2(e){if(typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=Cy)return e;if(typeof e!=`string`)return 0;let t=e.trim().toLowerCase();if(!t)return 0;let n=Number(t);if(Number.isInteger(n)&&n>=0&&n<=Cy)return n;let r=Sy.find(e=>e.slug===t||e.label.toLowerCase()===t);return r?r.id:0}function p2(e){if(typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=e2)return e;if(typeof e!=`string`)return 0;let t=e.trim().toLowerCase();if(!t)return 0;let n=Number(t);if(Number.isInteger(n)&&n>=0&&n<=e2)return n;let r=Ey.find(e=>e.slug===t||e.label.toLowerCase()===t);return r?r.id:0}function m2(e){try{e.avatar===0&&e.gear===0&&e.expr===0&&e.badge===0?globalThis.localStorage?.removeItem(u2):globalThis.localStorage?.setItem(u2,JSON.stringify(e))}catch{}}var h2=function(e,t=l2){let n=function(){let e={avatar:0,gear:0,expr:0,badge:0};try{let t=globalThis.localStorage?.getItem(u2);if(t){let n=JSON.parse(t),r=c2(n.badge);e={avatar:d2(n.avatar),gear:f2(n.gear),expr:p2(n.expr),badge:l2.isUnlocked(r)?r:0}}}catch{}if(typeof location<`u`&&location.search){let t=new URLSearchParams(location.search);if(t.has(`avatar`)&&(e.avatar=d2(t.get(`avatar`))),t.has(`gear`)&&(e.gear=f2(t.get(`gear`))),t.has(`expr`)&&(e.expr=p2(t.get(`expr`))),t.has(`badge`)){let n=c2(t.get(`badge`));l2.isUnlocked(n)&&(e.badge=n)}}return e}(),r=e?.badge===void 0?n.badge:c2(e.badge),i={avatar:e?.avatar===void 0?n.avatar:d2(e.avatar),gear:e?.gear===void 0?n.gear:f2(e.gear),expr:e?.expr===void 0?n.expr:p2(e.expr),badge:t.isUnlocked(r)?r:0},a=0,o=-1,s=-1,c=new Set;function l(){for(let e of c)e(i)}return{get state(){return i},form(){return by[i.avatar]??by[0]},gear(){return Sy[i.gear]??Sy[0]},expr(){return Ey[i.expr]??Ey[0]},badge(){return t2[i.badge]??t2[0]},setAvatar(e,t=!0){let n=d2(e);return n===i.avatar||(i={...i,avatar:n},t&&m2(i),l()),i},cycleAvatar(e=!0){let t=+!e,n=i.avatar+1>xy?t:Math.max(t,i.avatar+1);return this.setAvatar(n)},setGear(e,t=!0){let n=f2(e);return n===i.gear||(i={...i,gear:n},t&&m2(i),l()),i},cycleGear(){let e=(i.gear+1)%(Cy+1);return this.setGear(e)},setExpr(e,t=!0){let n=p2(e);return n===i.expr||(i={...i,expr:n},t&&m2(i),l()),i},cycleExpr(){let e=(i.expr+1)%(e2+1);return this.setExpr(e)},setBadge(e,n=!0){let r=c2(e);return t.isUnlocked(r)?(r===i.badge||(i={...i,badge:r},n&&m2(i),l()),{applied:!0,state:i}):{applied:!1,state:i}},cycleBadge(e=!0){let n=t.unlockedBadges(),r=n[(n.findIndex(e=>e.id===i.badge)+1)%n.length]?.id??0;return this.setBadge(r,e),i},triggerEmote(e,t=performance.now()){let n=function(e){if(typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=Ty)return e;if(typeof e!=`string`)return 0;let t=e.trim().toLowerCase(),n=wy.find(e=>e.slug===t||e.label.toLowerCase()===t);return n?n.id:0}(e);if(n<=0)return a=0,o=s=-1,l(),0;let r=wy[n];return a=n,o=t,s=t+r.seconds*1e3,l(),n},activeEmote(e=performance.now()){return a<=0?0:e>=s?(a=0,o=s=-1,0):a},emoteAge(e=performance.now()){if(!(this.activeEmote(e)<=0||o<0))return Math.max(0,(e-o)/1e3)},listen(e){return c.add(e),()=>{c.delete(e)}}}}(),q=(e,t,n)=>e<t?t:e>n?n:e,g2=(e,t,n)=>e+(t-e)*n,_2=e=>(e=q(e,0,1))*e*(3-2*e);function v2(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var y2=2200,b2=2040,x2=9.81,S2=7.4,C2=2,w2=1101,T2=[{s:0,name:`Loading Dock`,tip:`The city is at the bottom`,a:0xff8a3c,b:5232895},{s:130,name:`The Racks`,tip:`Everything here is still frozen`,a:0xffa040,b:3721471},{s:540,name:`Sign Row`,tip:`Rails on both sides`,a:0xff3d9a,b:3137791},{s:980,name:`Fan Shaft`,tip:`Under the ridge. Narrow and fast`,a:0xff5a28,b:0xffc27a},{s:1450,name:`Whale Road`,tip:`Pump the rollers`,a:2787071,b:5570512},{s:1850,name:`The Bowl`,tip:`They came to see you fly`,a:0xb04dff,b:0xff3d9a}],E2=[[0,.3],[110,.4],[396,.74],[505,.36],[846,.74],[950,.43],[1296,.78],[1425,.34],[1706,.74],[1815,.3],[1940,.14],[2040,0]],e4=[[0,13],[130,16],[396,18],[540,21],[846,17],[980,9.5],[1290,17],[1450,22],[1850,24]],t4=[[0,15],[120,28],[380,40],[540,32],[830,42],[980,28],[1270,46],[1450,46],[1690,50],[1850,52]],n4=(e,t)=>{let n=e[0][1];for(let[r,i]of e)t>=r&&(n=i);return n},r4=new Float32Array(w2),i4=new Float32Array(w2),a4=new Float32Array(w2),o4=new Float32Array(w2),s4=new Float32Array(w2),c4=(e,t,n)=>{let r=0;for(let i=-9;i<=9;i++)r+=n4(e,q(t+i*n,0,1100)*C2);return r/19};for(let e=0,t=0;e<w2;e++){let n=e*C2,r=_2((n-110)/160)*(1-_2((n-1800)/160));o4[e]=c4(E2,e,1),a4[e]=c4(e4,e,2),s4[e]=c4(t4,e,2),r4[e]=t,t-=o4[e]*C2,i4[e]=r*(19*Math.sin(n/190)+8*Math.sin(n/83+1.3))}var l4=(e,t)=>{let n=q(t/C2,0,1099.999),r=n|0;return e[r]+(e[r+1]-e[r])*(n-r)},u4=e=>l4(i4,e),d4=e=>l4(o4,e),f4=e=>l4(a4,e),p4=e=>l4(r4,e),m4=[{name:`Conveyor`,tip:`Rails all the way`,s0:165,s1:385,D:33,w:6.5},{name:`Back Alley`,tip:`One long rail`,s0:552,s1:835,D:-37,w:6.5},{name:`Low Road`,tip:`No rollers. Flat out`,s0:1462,s1:1700,D:40,w:7},{name:`Meltwater`,tip:`Shortcut. Blue ice, no brakes`,s0:556,s1:838,D:34,w:4.2,ice:!0},{name:`Frozen Drain`,tip:`Shortcut. Blue ice, no brakes`,s0:1420,s1:1694,D:-32,w:5,ice:!0}],h4=(e,t)=>{let n=m4[e];return t<=n.s0||t>=n.s1?0:n.D*_2((t-n.s0)/85)*_2((n.s1-t)/85)},g4={out:0,mid:0,lane:-1};function _4(e,t){let n=u4(t);g4.out=Math.abs(e-n)-f4(t),g4.mid=n,g4.lane=-1;for(let r=0;r<m4.length;r++){if(t<=m4[r].s0||t>=m4[r].s1)continue;let i=h4(r,t),a=Math.abs(e-n-i)-m4[r].w;a<g4.out&&(g4.out=a,g4.mid=n+i,g4.lane=r)}return g4}function v4(e,t,n=_4(e,t).lane){let r=(u4(t+1)-u4(t-1))/2;return n<0?r:r+(h4(n,t+1)-h4(n,t-1))/2}var y4=new Float32Array(w2),b4=new Float32Array(w2);{let e=new Float32Array(w2),t=new Float32Array(w2);for(let n=0;n<w2;n++)e[n]=t[n]=a4[n],m4.forEach((r,i)=>{let a=h4(i,n*C2);a>0&&(t[n]=Math.max(t[n],a+r.w)),a<0&&(e[n]=Math.max(e[n],-a+r.w))});for(let n=0;n<w2;n++){let r=0,i=0;for(let a=-10;a<=10;a++){let o=q(n+a,0,1100);r+=e[o],i+=t[o]}let a=20*_2((n*C2-1830)/60);y4[n]=r/21+9+a,b4[n]=i/21+9+a}}var x4=e=>({left:u4(e)-l4(y4,e),right:u4(e)+l4(b4,e),top:p4(e)+l4(s4,e)}),S4=[[0,399],[992,1299]],C4=e=>S4.some(([t,n])=>e>=t&&e<=n),w4=[],T4=[],E4=[],e3=[],t3=[],n3=[],r3=[],i3=(e,t,n,r,i,a=``)=>{w4.push({s0:e-r,s1:e,off:t,w:n,len:r,h:a?i:i*.5,name:a})},a3=(e,t,n,r=n,i=0)=>{e3.push({s0:e,s1:t,off0:n,off1:r,lift:i})},o3=(e,t,n,r,i)=>{for(let a=0;a<t;a++)t3.push({s:e+a*r,off:n(a),up:i(a)})},s3=(e,t,n,r)=>{T4.push({kind:e,s:t,off:n,r,x:0,y:0})},c3=(e,t,n,r=.95)=>{r3.push({s1:e,off:t,n,f:r,len:0})},l3=[[396,16,2.5,`Out the Door`],[846,16,2.6,`Neon Gap`],[1296,17,2.7,`Fan Drop`],[1706,17,2.9,`City Drop`]];for(let[e,t,n,r]of l3)i3(e,0,70,t,n,r),c3(e,0,9);i3(196,-6,9,9,1.7),i3(262,6,9,9,1.8),i3(330,-3,10,10,2),c3(196,-6,4),c3(262,6,4),c3(330,-3,4),a3(214,262,-9,-9,1),a3(284,340,9,6,1.4),s3(`crate`,236,3,1.5),s3(`crate`,300,-10,1.5),s3(`crate`,356,11,1.5),s3(`barrier`,172,7,1.4),n3.push({s:366,off:-2,w:9}),a3(572,632,-13,-13,.8),a3(580,668,0,0,2.6),a3(572,626,13,11,.8),i3(612,-7,7,9,2),i3(616,7,7,9,2),c3(612,-7,3),c3(616,7,3),a3(690,772,-8,-4,2.4),a3(700,760,10,10,1.2),i3(722,1,9,10,2.2),c3(722,1,4),i3(792,-13,8,9,2),i3(796,13,8,9,2),c3(792,-13,3),c3(796,13,3),o3(586,9,()=>0,9,e=>2.6+2*Math.sin(e/8*Math.PI)),o3(696,7,e=>-8+e*.5,11,e=>2.4+2*Math.sin(e/6*Math.PI)),s3(`barrier`,654,-15,1.4),s3(`barrier`,660,15,1.4),s3(`barrier`,780,3,1.4),n3.push({s:684,off:0,w:8},{s:826,off:0,w:10});for(let[e,t]of[[1052,5],[1086,-5.5],[1160,5.5],[1196,-5],[1252,5]])s3(`barrier`,e,t,1.3);i3(1030,0,8,9,1.8),i3(1132,0,8,9,2),c3(1030,0,4),c3(1132,0,4),a3(1068,1118,0,0,1.2),a3(1168,1262,0,0,2.4),o3(1176,8,()=>0,11,e=>2.4+2*Math.sin(e/7*Math.PI)),n3.push({s:1275,off:0,w:9});for(let e=1478,t=0;e<1670;e+=44,t++){E4.push({s0:e,len:27,h:2.5});let n=(t%3-1)*7;o3(e+18,3,()=>n,6,e=>2.5-(e-1)**2*.7)}a3(1500,1546,-14,-14,1.5),a3(1590,1642,13,13,1.5);for(let[e,t]of[[1512,12],[1512,-20],[1556,-11],[1556,19],[1600,-19],[1644,-10],[1644,20]])s3(`pillar`,e,t,1.7);a3(1866,1922,-10,-10,1.6),a3(1866,1922,10,10,1.6),i3(1900,0,10,11,2.7),c3(1900,0,5),i3(1978,0,60,13,3,`Last Call`),c3(1978,0,6),n3.push({s:1950,off:-11,w:9},{s:1950,off:11,w:9});var u3=(e,t,n,r)=>{a3(t,n,h4(e,t),h4(e,n),r);let i=Math.floor((n-t-6)/11);o3(t+6,i,n=>h4(e,t+6+n*11),11,e=>1.6+r*Math.sin(e/Math.max(1,i-1)*Math.PI))},d3=(e,t,n)=>{let r=h4(e,t);i3(t,r,6.5,8,n),c3(t,r,3)};u3(0,232,276,1.2),d3(0,222,1.5),u3(0,288,326,1.4),n3.push({s:284,off:h4(0,284),w:7}),d3(1,630,1.6),u3(1,648,762,3),n3.push({s:772,off:h4(1,772),w:7}),o3(1540,10,e=>h4(2,1540+e*9),9,()=>1.1),n3.push({s:1636,off:h4(2,1636),w:7});for(let e of[3,4]){let t=m4[e],n=t.s0+62,r=t.s1-50;n3.push({s:n,off:h4(e,n),w:8},{s:r,off:h4(e,r),w:8}),o3(n+14,12,t=>h4(e,n+14+t*11),11,()=>1.1)}function f3(e,t){let n=_4(e,t).out,r=p4(t)+(n>0?Math.min(.09*n*n,2.4+n*.3):0);for(let n of E4)t>n.s0&&t<n.s0+n.len&&(r+=n.h*Math.sin(Math.PI*(t-n.s0)/n.len)**2*_2((f4(t)+5-Math.abs(e-u4(t)))/4));return r}var p3=(e,t)=>f3(e,t)+function(e,t){let n=0;for(let r of w4){if(t<r.s0||t>r.s1)continue;let i=Math.abs(e-u4(t)-r.off)-r.w/2;if(i>0)continue;let a=(t-r.s0)/r.len;n=Math.max(n,r.h*a*a*_2(-i/1.2))}return n}(e,t),m3=e3.map(e=>{let t=u4(e.s0)+e.off0,n=u4(e.s1)+e.off1;return{s0:e.s0,s1:e.s1,x0:t,x1:n,y0:f3(t,e.s0)+.1,y1:f3(n,e.s1)+1,lift:e.lift}}),h3=(e,t)=>g2(e.x0,e.x1,(t-e.s0)/(e.s1-e.s0)),g3=(e,t)=>{let n=(t-e.s0)/(e.s1-e.s0);return Math.max(f3(h3(e,t),t)+.1+.9*_2((t-e.s0)/9),g2(e.y0,e.y1,n)+e.lift*Math.sin(Math.PI*n))};for(let e of T4)e.x=u4(e.s)+e.off,e.y=f3(e.x,e.s);var _3=new Float32Array(w2);for(let e=0,t=6;e<w2;e++){_3[e]=t;let n=o4[e];t=Math.max(5,t+(x2*n/Math.hypot(1,n)-.045*x2-.0048*t*t)*C2/t)}var v3=e=>l4(_3,e);function y3(e,t,n=.95){let r=v3(e)*n,i=u4(e)+t,a=1/60,o=e-.01,s=p3(i,o),c=(s-p3(i,o-.5))/.5*r+3.4,l=[];for(let e=0;e<600&&(o+=r*a,c-=S2*a,s+=c*a,!(e>5&&s<f3(i,o)+.3));e++)l.push({s:o,y:s});return{x:i,path:l,seconds:l.length*a}}for(let e of r3){let{x:t,path:n}=y3(e.s1,e.off,e.f);for(let r=0;r<e.n;r++){let i=n[Math.round((r+.7)/(e.n+.4)*(n.length-1))];t3.push({s:i.s,off:t-u4(i.s),y:i.y-.5})}e.len=n[n.length-1].s-e.s1}var b3=t3.map(e=>{let t=u4(e.s)+e.off;return{s:e.s,x:t,y:e.y??f3(t,e.s)+(e.up??1.1)}}).sort((e,t)=>e.s-t.s),x3=[...l3.map(([e,,,t])=>({s:e,name:t})),{s:1978,name:`Last Call`}].map(e=>({...e,far:e.s+r3.find(t=>t.s1===e.s).len*.9})),S3=n3.map(e=>{let t=u4(e.s)+e.off;return{s:e.s,x:t,y:f3(t,e.s),w:e.w,h:4.4}}),C3={"-3,4/0":19,"-3,4/1":14,"-3,4/2":16,"-3,4/3":23,"-3,3/0":24,"-3,3/1":17,"-3,3/2":21,"-3,3/3":14,"-3,2/0":22,"-3,2/2":26,"-2,4/0":15,"-2,4/1":22,"-2,4/2":13,"-2,4/3":18},w3={"3,1/0":14,"3,0/2":14,"3,0/0":14,"3,-1/2":14,"3,-1/0":14,"3,-2/2":14,"3,-2/0":14,"2,-2/3":14,"2,-2/1":14,"2,-2/0":14,"1,-1/3":21,"2,-1/2":21,"2,-1/3":21,"3,-1/3":21,"2,-1/1":14,"2,-1/0":14},T3={"3,1/2":46,"1,-2/1":46,"1,-1/2":52,"4,-1/2":52},E3={x:0,z:4},e6=({x:e,z:t})=>(e===-1||e===0)&&(t===5||t===6),t6=({x:e,z:t})=>e===E3.x&&t===E3.z,n6=e=>e6(e)||t6(e),r6=({x:e,z:t})=>e===1&&(t===4||t===5),i6={x:3,z:2},a6=({x:e,z:t})=>e===i6.x&&t===i6.z,o6=({x:e,z:t})=>(e===2||e===3)&&(t===3||t===4),s6=({x:e,z:t})=>(e===0||e===1)&&(t===2||t===3),c6=e=>Math.floor(e/64+.5),l6={rose:`#ff357e`,ice:`#45edff`,amber:`#ff9249`,iris:`#aa79ff`,jade:`#4fffc1`,pearl:`#ffdec0`};function u6(e,t,n){let r=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791);return()=>{r=r+0x6d2b79f5|0;let e=Math.imul(r^r>>>15,1|r);return(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/4294967296}}var d6=[`Halcyon`,`Neon`,`Orchid`,`Vector`,`Rain`,`Ember`,`Jade`,`Ion`,`Solar`,`Echo`],f6=[`Ward`,`Gardens`,`Exchange`,`Heights`,`Basin`,`Quay`,`Market`,`Point`,`Arcade`],p6=[`HOTEL`,`未来`,`ORA`,`電気`,`NOVA`,`24H`,`光`,`KAI`,`夜市`,`N°9`];function m6(e,t){return function(e,t){if(e===0&&t===0)return{version:1,name:`Neon Crossing`,lots:[{form:`relay`,height:74,light:`rose`,sign:`電脳街`},{form:`terrace`,height:63,light:`ice`,sign:`KAI`},{form:`block`,height:41,light:`amber`,sign:`EAST`},{form:`spire`,height:38,light:`iris`,sign:`HOTEL`}]};let n=u6(e,t,1),r=e=>e[Math.floor(n()*e.length)],i=`${r(d6)} ${r(f6)}`;function a(){return{height:Math.floor(13+n()**1.7*(e===0&&t<0?49:108)),form:r([`block`,`terrace`,`relay`,`spire`]),light:r(Object.keys(l6)),sign:n()<.54?r(p6):``}}return{version:1,name:s6({x:e,z:t})?`Lantern Wood`:o6({x:e,z:t})?`The Colosseum`:a6({x:e,z:t})?`The Black Nave`:r6({x:e,z:t})?`FAR Mountain`:n6({x:e,z:t})?`The Citadel`:i,lots:[a(),a(),a(),a()].map((n,r)=>function(e,t,n,r){let i=C3[`${e},${t}/${n}`];return i!==void 0&&r.height>i?{...r,height:i}:r}(e,t,r,function(e,t,n,r){let i=`${e},${t}/${n}`,a=w3[i];if(a!==void 0)return{...r,height:Math.min(r.height,a),form:`block`};let o=T3[i];return o!==void 0&&r.height<o?{...r,height:o}:r}(e,t,r,n)))}}(e,t)}var h6={x:-8,z:4},g6=[[-99,33,93,75,181,3357268,2],[-125,-54,91,74,155,3552844,4],[-45,117,130,94,167,4866651,4],[-205,230,245,150,223,5587809,1],[-380,120,122,130,181,5916782,3],[-470,-115,141,151,216,6508148,1],[-285,-265,162,122,188,6837370,4]],_6=[[0,0,205,190],...g6],v6=Math.min(..._6.map(([e,,t])=>e-t))-32,y6=Math.max(..._6.map(([e,,t])=>e+t))+32,b6=Math.min(..._6.map(([,e,,t])=>e-t))-32,x6=Math.max(..._6.map(([,e,,t])=>e+t))+32;function S6(e){let t=(e.x-h6.x)*64,n=(e.z-h6.z)*64;return t<v6||t>y6||n<b6||n>x6?!1:_6.some(([e,r,i,a])=>{let o=Math.max(0,Math.abs(t-e)-32)/i,s=Math.max(0,Math.abs(n-r)-32)/a;return o*o+s*s<=1})}var C6=19,w6=new Uint8Array(361);for(let e=-9;e<=9;e++)for(let t=-9;t<=9;t++){if(S6({x:e,z:t}))continue;let n=Math.abs(e)+Math.abs(t),r=u6(e,t,911)();((e===0||t===0)&&n<=8||e===7&&t===-1||n<7||n===7&&r>.22||n===8&&r>.74)&&(w6[(e+9)*C6+t+9]=1)}var T6=(e,t)=>Number.isInteger(e)&&Number.isInteger(t)&&Math.abs(e)<=9&&Math.abs(t)<=9&&w6[(e+9)*C6+t+9]===1;for(let e=7;e<=8;e++)for(let t=-e;t<=e;t++)for(let n of[e-Math.abs(t),Math.abs(t)-e])[[t-Math.sign(t),n],[t,n-Math.sign(n)]].some(([e,r])=>(e!==t||r!==n)&&w6[(e+9)*C6+r+9])||(w6[(t+9)*C6+n+9]=0);var E6=Array.from({length:361},(e,t)=>[Math.floor(t/C6)-9,t%C6-9]).filter(([e,t])=>T6(e,t)),eb=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),tb=e=>{let t=eb(e);return t*t*(3-2*t)},nb={left:-148,right:-39,north:-47,south:45,baseHeight:141,rise:48,base:{x:-43,z:23},liftBase:{x:-58,z:-19},liftTop:{x:-137,z:-19},lodge:{x:-47,z:34,w:14,d:14,doorHalf:1.25},rental:{x:-48,z:1,w:9.5,d:9,doorHalf:1.12},cafe:{x:-47,z:-32,w:10,d:10,doorHalf:1.12},hut:{x:-141,z:36,w:9.5,d:9,doorHalf:1.05},summit:{x:-136,z:4},gate:{x:-15,z:15},terrace:{x:-48,z:18},park:{x:-85,z:34}};nb.lodge,nb.rental,nb.cafe,nb.hut;var rb={sofaLong:{x:-4.3,z:.55,w:1.02,d:2.8},sofaShort:{x:-2.55,z:-1.82,w:2.8,d:1.02},coffee:{x:-2.1,z:.64,w:1.05,d:.69},bar:{x:2.55,z:3.1,w:4.95,d:1},hearth:{x:-3.7,z:nb.lodge.d/2-1.25,w:2.55,d:1.15},backbar:{x:2.55,z:4.72,w:5.06,d:.56}};[...Object.values(rb).map(({x:e,z:t,w:n,d:r})=>[nb.lodge,e,t,n,r]),nb.lodge,nb.lodge,nb.lodge,nb.rental,nb.rental,nb.cafe,nb.cafe,nb.cafe,nb.hut,nb.hut,nb.hut];var ib=(e,t,n,r,i)=>{let a=[{x:-134,z:r},{x:-116,z:r+i},{x:-98,z:r-i*.65},{x:-81,z:r+i*.42},{x:-65,z:r},{x:-58,z:r}];return{name:e,colour:t,difficulty:n,start:a[0],finish:a.at(-1),line:a}},ab=[ib(`Lantern Glade`,`#76e0ae`,`GREEN`,23,3.5),ib(`Aurora Run`,`#50ccef`,`BLUE`,1,-4),ib(`Black Diamond`,`#e99cfa`,`BLACK`,-33,3)],ob=[nb.gate,{x:-19,z:22},{x:-25,z:23},{x:-35,z:23},nb.base];function sb(e,t){let n=1/0;for(let r=1;r<ob.length;r++){let i=ob[r-1],a=ob[r],o=a.x-i.x,s=a.z-i.z,c=eb(((e-i.x)*o+(t-i.z)*s)/(o*o+s*s));n=Math.min(n,Math.hypot(e-i.x-o*c,t-i.z-s*c))}return n}var cb=(e,t)=>e>=nb.right-2&&e<=nb.gate.x+2&&t>=13&&t<=26&&sb(e,t)<2;function lb(e,t,n=0){let r=nb;return e>=r.left-n&&e<=r.right+n&&t>=r.north-n&&t<=r.south+n}function ub(e,t){let n=nb;if(e>n.right)return n.baseHeight-2*tb((e-n.right)/(n.gate.x-n.right));let r=eb((-e-62)/70),i=Math.sin(Math.PI*r),a=eb(-t/36,-1,1);return n.baseHeight+n.rise*(r+.12*a*i*i)+i*i*(2.6*Math.sin(t*.105)+1.25*Math.sin(t*.21+r*7))}var db={left:-30.9,right:-22,north:-3.2,south:20.3,base:4.4,gateZ:1,gateHalf:.95,goalWidth:3.1,goalHeight:2.05},fb={x:(db.left+db.right)/2,z:(db.north+db.south)/2,w:db.right-db.left,d:db.south-db.north,base:db.base},pb={x:fb.x,z:9.1},mb={x:db.right+.65,z:db.gateZ+.12},hb={x:db.right+.78,z:5.8,w:1.32,d:2.9,base:db.base};function gb(e,t=0){return e.x>db.left-t&&e.x<db.right+t&&e.z>db.north-t&&e.z<db.south+t}var _b=[];function vb(e,t,n,r){let i=Math.ceil((n-t)/2.2),a=(n-t)/i,o=e===`west`||e===`east`?`z`:`x`;for(let n=0;n<i;n++){let i=t+(n+.5)*a;_b.push({side:e,axis:o,kind:`fence`,length:a,x:o===`z`?r:i,z:o===`z`?i:r})}}vb(`west`,db.north,db.south,db.left),vb(`east`,db.north,db.gateZ-db.gateHalf,db.right),vb(`east`,db.gateZ+db.gateHalf,db.south,db.right),vb(`north`,db.left,db.right,db.north),vb(`south`,db.left,db.right,db.south);var yb={north:db.north+.85,south:db.south-.85};for(let e of[`north`,`south`]){for(let t of[-1,1])_b.push({side:e,axis:`z`,kind:`post`,length:db.goalHeight,x:fb.x+t*db.goalWidth/2,z:yb[e]});_b.push({side:e,axis:`x`,kind:`bar`,length:db.goalWidth,x:fb.x,z:yb[e]})}var bb={left:-31,right:-20.3,north:-24.6,south:-4.4,base:4.4,doorZ:-5.56,doorHalf:.83,divisionX:-25.25,divisionZ:-14.5,wall:5.25},xb=bb,Sb={x:(xb.left+xb.right)/2,z:(xb.north+xb.south)/2,w:xb.right-xb.left,d:xb.south-xb.north,base:xb.base},Cb={hockey:{stand:{x:-28,z:-6.85},target:{x:-28,z:-13.82},roomDoorZ:-6.35,range:1.05},baseball:{stand:{x:-28,z:-16.55},target:{x:-28,z:-23.76},roomDoorZ:-16.2,range:1.05},basketball:{stand:{x:-22.75,z:-19.85},target:{x:-22.75,z:-23.66},range:1.05}};Cb.hockey.stand.x,Cb.hockey.stand.z-1.7,Cb.basketball.stand.x,Cb.basketball.stand.z-1.25;var wb={hockey:{x:xb.left+1.04,z:-12.12,low:-13.02,high:-8.52,heading:-Math.PI/2,scale:1},baseball:{x:Cb.baseball.target.x+.218,z:Cb.baseball.target.z-.04,low:Cb.baseball.target.z-.04,high:Cb.baseball.target.z-.04,heading:Math.PI,scale:1},basketball:{x:xb.right-.74,z:-22.4,low:-23.39,high:-18.8,heading:Math.PI/2,scale:1}};wb.hockey,wb.basketball,wb.baseball;function Tb(e,t=0){return e.x>xb.left-t&&e.x<xb.right+t&&e.z>xb.north-t&&e.z<xb.south+t}var Eb=[[-2.9,-13.2,1.6],[.1,-12.9,1.2],[3.3,-11.65,.5],[6.9,-9.8,-.68],[10.2,-7.2,-1.75],[12.9,-2.8,-2.8]],e8=[[3.1,-15.5,.92],[3.9,-14.2,-.65],[4.1,-13,-1.1],[4.7,-12.25,-1.15],[5.8,-11.45,-1.2],[6.9,-9.8,-1.35],[7.8,-7.2,-2.25],[8.7,-5.55,-2.95],[10.55,-2.65,-3.45]],t8=e8.slice(1).map(([e,t,n],r)=>{let i=e8[r],a=e-i[0],o=t-i[1];return{x:i[0],z:i[1],y:i[2],dy:n-i[2],dx:a,dz:o,inv:1/(a*a+o*o)}});function n8(e,t){let n=1/0,r=0,i=0,a=0;for(let o of t8){let s=Math.max(0,Math.min(1,((e-o.x)*o.dx+(t-o.z)*o.dz)*o.inv)),c=o.x+o.dx*s,l=o.z+o.dz*s,u=(e-c)**2+(t-l)**2;u<n&&(n=u,r=c,i=l,a=o.y+o.dy*s)}return{distance:Math.sqrt(n),x:r,z:i,y:a}}var r8={x:6.9,z:-9.8,dx:.87,dz:.493,halfLength:2.1,halfWidth:1.04};function i8(e,t,n=0){let{u:r,v:i}=function(e,t){let n=e-r8.x,r=t-r8.z;return{u:n*r8.dx+r*r8.dz,v:-n*r8.dz+r*r8.dx}}(e,t);return Math.abs(r)<r8.halfLength+n&&Math.abs(i)<r8.halfWidth+n}var a8={x:3.3,z:-11.65},o8={name:`Pineglass Ridge`,sector:h6,rise:137,terrace:{left:-29,right:29,north:-27,south:26},cabin:{left:-9.6,right:-.8,north:-5.8,south:2.4,door:-3.35,opening:.74,southWindows:[{x:-7.95,w:1.4,low:1.08,high:2.16},{x:-1.69,w:1.08,low:1.08,high:2.16}]},lower:{x:-4.65,z:-19.95},upper:{x:-12.6,z:7.4},tea:{x:-3.4,z:-5.23},lookout:{x:18.3,z:-5.8},journal:{x:-5.97,z:-.8},hearth:{x:-8.9,z:-3.4},rug:{x:-5.4,z:-1.5},seat:{at:{x:-8.12,z:.14},stand:{x:-6.94,z:.4},eye:1.49,range:1.85},dining:{table:{x:-1.95,z:-1.15,w:1.62,d:1.02},at:{x:-1.95,z:-.19},northChair:{x:-1.95,z:-2.11},northStand:{x:-2.85,z:-2.17},stand:{x:-2.85,z:.12},eye:1.42,range:1.2},foyer:{x:-6.15,z:1.94,w:1.58,d:.55}};function s8(e){if(e.id===`spa`)return{at:e.z-1.54,w:2.2,low:.8,high:2.38};if(e.id===`lantern`)return{at:e.z+.02,w:Math.min(e.d-.66,6.22),low:.62,high:2.76};let t={wind:2.6,mail:2.25,lantern:3,cloud:2.5,library:1.95}[e.id];return{at:e.z+.12,w:Math.min(e.d-1.1,t),low:.78,high:Math.min(2.42,e.wall-.28)}}var c8={x:23.3,z:-2.4,base:-4.7},l8={...c8,rx:2.25,rz:1.95,lantern:{x:c8.x+.85,z:c8.z-.8,footprint:.46},stand:{x:c8.x-.6,z:c8.z+.55}},u8={houses:[{id:`wind`,x:-16,z:-11.6,w:6.4,d:5.6,base:4.4,door:-16,opening:.8,wall:3.3,roofRise:1.25,name:`Athletic Club`,caption:`Training & tactics`,color:`#80d6d9`},{id:`mail`,x:17.4,z:2,w:5.2,d:4.6,base:-3.35,door:17.22,opening:.85,wall:3,roofRise:1.15,name:`Mail & Wire`,caption:`Last train 02:15`,color:`#f0bd8c`},{id:`lantern`,x:-8.3,z:-20.5,w:19.4,d:7,base:1.6,door:-2,opening:.83,wall:3.35,roofRise:.34,name:`Lantern House`,caption:`Prairie sanctuary`,color:`#eac38c`},{id:`cloud`,x:15.7,z:-12.1,w:6,d:5.6,base:-4.25,door:15.7,opening:.8,wall:3.2,roofRise:.95,name:`Cloud Works`,caption:`Ridge weather station`,color:`#8de5f0`},{id:`library`,x:-4.4,z:16,w:10.4,d:8.4,base:-.55,door:-4.4,opening:1.02,wall:4.6,roofRise:2.05,name:`Latticework Library`,caption:`The Latticework`,color:`#efcc8b`},{id:`spa`,x:10.5,z:14.3,w:6.6,d:6.3,base:-4.2,door:10.5,opening:.86,wall:3.25,roofRise:1.15,name:`Aster Baths`,caption:`Night springs`,color:`#8adbd5`}],square:{x:4.6,z:4.85,rx:6,rz:4.05,base:-1.05},spaDeck:{x:17.4,z:13.25,w:8,d:10.9,base:-4.2},garden:l8,dispatch:{x:15.4,z:7},spring:{x:4.55,z:4.9,radius:.92},benches:[{x:3.7,z:8.45,angle:0,w:1.85},{x:2,z:1.65,angle:0,w:1.65},{x:9.75,z:5.85,angle:Math.PI/2,w:1.6},{x:17.5,z:-3.65,angle:.16,w:1.75},{x:l8.x-1.8,z:l8.z-.7,angle:Math.PI/2,w:1.85},{x:1.15,z:-15.85,angle:0,w:1.75}],planters:[{x:.1,z:7.6,r:.28},{x:7.3,z:8.5,r:.26},{x:9.6,z:1.25,r:.29},{x:-5.98,z:20.53,r:.24},{x:-2.82,z:20.53,r:.24},{x:18.65,z:5.38,r:.22},{x:l8.x-1.55,z:l8.z+1.5,r:.24},{x:-4.02,z:-16.25,r:.24},{x:-.22,z:-16.25,r:.24}],lamps:[]},d8=e=>({left:e.x-e.w/2,right:e.x+e.w/2,north:e.z-e.d/2,south:e.z+e.d/2}),f8=u8.houses.find(e=>e.id===`wind`),p8=(e,t)=>({x:f8.x+e,z:f8.z+t}),m8={...f8,...d8(f8),treadmill:{...p8(1.64,.1),w:2.06,d:.86,stand:p8(.38,.1),range:1.53},weights:{...p8(-2.16,-.76),w:1.4,d:1.75,stand:p8(-.97,-.76),range:1.45},bag:{...p8(-2.18,1.55),r:.38,stand:p8(-1.25,1.55),range:1.26}},h8=u8.houses.find(e=>e.id===`mail`);({...h8,...d8(h8)}),h8.x+.42,h8.z-1.34,h8.x-1.78,h8.z+.65;var g8=u8.houses.find(e=>e.id===`lantern`),_8={x:g8.door-.65,z:g8.z+g8.d/2+.63,w:4.5,d:1.58,pierX:[g8.door-2.74,g8.door+1.22],pierZ:g8.z+g8.d/2+.63},v8={x:-15.45,z:-16.2,w:3.8,d:1.5,base:1.6};g8.door-1.8,g8.z+g8.d/2+.38;var y8=e=>Math.abs(e.x-_8.x)<_8.w/2&&Math.abs(e.z-_8.z)<_8.d/2,b8={...g8,...d8(g8),hearth:{x:g8.door+.48,z:g8.z-g8.d/2+.65},windows:{eastDivisions:4,west:{at:-22.3,w:2.65,low:.96,high:2.65},north:[{at:-10.5,w:3.4,low:1.32,high:2.76}],south:[{at:-15.45,w:2.75,low:.7,high:2.76},{at:-11.3,w:2.1,low:2.38,high:2.77},{at:-8.35,w:2.2,low:2.38,high:2.77},{at:-.05,w:2.1,low:.62,high:2.76}]},suite:{wallX:-4.15,entryZ:-18.55,entryHalf:.65,galleryX:-5.1,roomWallX:-6.1,bedroomDoorZ:-22.05,closetDoorZ:-18.55,roomHalf:.68,divisionZ:-20.55,studyWallX:-13.32,studyDoorZ:-21.2,studyHalf:.75},bedroom:{bed:{x:-10.25,z:-22.57,w:1.8,d:2.18},nightWest:{x:-11.66,z:-23.17,w:.62,d:.52},nightEast:{x:-8.82,z:-23.17,w:.62,d:.52}},closet:{island:{x:-10.3,z:-18.8,w:1.85,d:.8},west:{x:-12.76,z:-18.8,w:.74,d:2.7},north:{x:-10.17,z:-20.17,w:4.6,d:.64},south:{x:-10.17,z:-17.42,w:4.6,d:.64}},kitchen:{x:-3.77,z:-21.69,w:.72,d:3.7},study:{desk:{x:-15.7,z:-22.5,w:2.42,d:.9},shelf:{x:-17.46,z:-19.15,w:.56,d:2.85},chair:{x:-15.8,z:-20.82,w:.9,d:.9},lounge:{x:-16.1,z:-18.65,w:1.12,d:1.15},ottoman:{x:-16.1,z:-17.72,w:.7,d:.57},reading:{x:-14.84,z:-18.12,w:.48,d:.48}},furniture:{chaise:{x:g8.x+g8.w/2-.7,z:g8.z-.43,w:.88,d:1.45},sofa:{x:g8.door+1.91,z:g8.z+1.89,w:1.85,d:1.02},coffee:{x:g8.door+1.47,z:g8.z+.45,w:.96,d:.49},side:{x:g8.x+g8.w/2-.47,z:g8.z-1.51,w:.52,d:.46}},seat:{at:{x:g8.x+g8.w/2-.7,z:g8.z-.52},stand:{x:g8.x+g8.w/2-1.48,z:g8.z-.52},eye:1.42,range:1.4}},x8={x:b8.suite.wallX+.22,z:b8.south-.45,stand:{x:b8.suite.wallX+.9,z:b8.south-.45}};[...Object.values(b8.bedroom),...Object.values(b8.closet),...Object.values(b8.study),b8.kitchen,...Object.values(b8.furniture)];var S8=u8.houses.find(e=>e.id===`spa`),C8={...S8,...d8(S8),sideDoor:{z:15.75,opening:.91},partition:{z:14,door:10.1,opening:.86},heater:{x:12.68,z:12.16,range:1.8},rest:{at:{x:12.85,z:16.53},stand:{x:11.73,z:16.53},eye:1.42,range:1.45},warm:{x:17.2,z:12.1,rx:2.25,rz:1.76,at:{x:16.13,z:12.1},stand:{x:14.4,z:12.1},eye:1.03,range:2.1},cold:{x:17.05,z:16.6,rx:1.25,rz:1.13,at:{x:16.72,z:16.6},stand:{x:15.35,z:16.6},eye:.95,range:1.9}};function w8(e,t=0){let n=u8.spaDeck;return Math.abs(e.x-n.x)<n.w/2+t&&Math.abs(e.z-n.z)<n.d/2+t}var T8=u8.houses.find(e=>e.id===`library`),E8={...T8,...d8(T8),catalog:{x:T8.x-3.65,z:T8.z+2.55},keepsakes:{x:T8.x-3.65,z:T8.z+1.15},desk:{x:T8.x,z:T8.z-.85,w:3.6,d:1.38},seat:{at:{x:T8.x,z:T8.z-2.1},stand:{x:T8.x+.88,z:T8.z-2.1},eye:1.44,range:1.2},tribute:{x:T8.x-1.02,z:T8.z-T8.d/2+.45},frame:{x:T8.x+.55,z:T8.z-T8.d/2+.45},openings:{south:[{at:-3.3,w:1.7,low:.68,high:3.45},{at:0,w:2*T8.opening,low:0,high:2.76},{at:3.3,w:1.7,low:.68,high:3.45}],east:[-2.65,0,2.65].map(e=>({at:e,w:1.95,low:.85,high:3.98}))}};function ex(e,t,n){let r=o8.cabin;return e>r.left-n&&e<r.right+n&&t>r.north-n&&t<r.south+n?!1:!(Math.abs(e-hb.x)<hb.w/2+n&&Math.abs(t-hb.z)<hb.d/2+n)&&!gb({x:e,z:t},n)&&!Tb({x:e,z:t},n)&&!w8({x:e,z:t},n)&&!y8({x:e,z:t})&&!(Math.abs(e-v8.x)<v8.w/2+n&&Math.abs(t-v8.z)<v8.d/2+n)&&!u8.houses.some(r=>Math.abs(e-r.x)<r.w/2+n&&Math.abs(t-r.z)<r.d/2+n)}var tx={x:o8.upper.x,z:o8.upper.z-3.55},nx=[[[tx.x,tx.z,0],[-12.6,5.75,0],[-10.7,4.6,0],[-3.35,3.3,0],[-.1,3.55,-.45],[1.5,3.7,-1.05],[2.3,2.9,-1.05],[4,2.7,-1.05],[6.1,2.7,-1.05]],[[1.5,3.7,-1.05],[1.4,5.9,-1.05],[2.4,7.1,-1.05],[5,7.5,-1.05],[8.2,6.7,-1.05],[9.1,4.2,-1.05],[7.2,2.7,-1.05],[6.1,2.7,-1.05]],[[2.4,7.1,-1.05],[1.8,9,-1],[1.9,12.1,-.8],[1.9,20.5,-.65],[.8,21.2,-.55],[-4.4,21.2,-.55],[-4.4,20.25,-.55]],[[9.1,4.2,-1.05],[11.1,4.6,-1.6],[13.5,5.6,-2.5],[17.22,5.4,-3.35],[17.22,4.75,-3.35]],[[9.1,4.2,-1.05],[11.1,2.8,-1.7],[12.3,.7,-2.15],[12.9,-2.8,-2.8],[14,-5,-3.5],[15.9,-5.45,-4.7],[17.4,-5.8,-4.7]],[[14,-5,-3.5],[15.7,-7.5,-4],[15.7,-8.85,-4.25]],[[-12.6,5.75,0],[-14.15,5.1,0],[-14.55,6.5,0],[-14.55,9.1,0],[-14.55,13.55,1.7],[-16.1,14.1,2]],[[17.22,5.4,-3.35],[17.8,6.22,-3.35],[20.8,6.22,-3.7],[21.55,2.15,-4.15],[22.1,.25,-4.6],[l8.stand.x,l8.stand.z,l8.base]],[[-14.15,5.1,0],[-14.79,3.35,0],[-15.1,2.3,1.1],[-15.2,-2.9,2.2],[-15.2,-6.2,3.35],[-16,-7.9,4.4],[-16,-8.58,4.4]],[[-10.7,4.6,0],[-11,3.35,0],[-11.15,1.5,1],[-11.15,-3.5,1.6],[-11.1,-7.5,2.7],[-13.6,-7.8,3.9],[-16,-7.9,4.4]],[[1.9,20.5,-.65],[4.7,20.2,-1.35],[7.25,19.5,-2.6],[10.5,18.7,-4.2],[10.5,18.1,-4.2]],[[10.5,18.7,-4.2],[14.25,18.7,-4.2],[14.25,15.5,-4.2],[14.2,13.9,-4.2],[14.2,11.15,-4.2]],[[-16,-7.9,4.4],[-17.3,-7.15,4.4],[-18.65,-6.15,4.4],[-19.45,-5.56,4.4],[-20.3,-5.56,4.4]],[[-18.65,-6.15,4.4],[-20,-3.9,4.4],[-20.85,-1.2,4.4],[-21.1,1,4.4],[-22,1,4.4]],[[-11.1,-7.5,2.7],[-8.5,-9.7,2.2],[-5.8,-11.4,1.85],[-2.9,-13.2,1.6],[-1.2,-14.7,1.6],[-2,-15.7,1.6],[-2,-16.5,1.6]],Eb.map(([e,t,n])=>[e,t,n])],rx=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},ix=[{x:-5.2,z:-1.7,w:8.8,d:8.2,base:0},{x:-12.6,z:6.2,w:4.3,d:4.6,base:0},{x:18.3,z:-5.8,w:3.4,d:3.8,base:-4.7},Sb,fb,hb,{x:1.15,z:-15.85,w:2.15,d:1,base:1.6},v8,...u8.houses,u8.spaDeck],ax=nx.flatMap(e=>e.slice(1).map((t,n)=>{let r=e[n],i=t[0]-r[0],a=t[1]-r[1];return{x:r[0],z:r[1],y:r[2],dx:i,dz:a,dy:t[2]-r[2],inv:1/(i*i+a*a)}}));function ox(e,t){let n=1/0,r=0,i=0,a=0,o=0,s=0;for(let c of ax){let l=Math.max(0,Math.min(1,((e-c.x)*c.dx+(t-c.z)*c.dz)*c.inv)),u=e-c.x-l*c.dx,d=t-c.z-l*c.dz,f=u*u+d*d;f<n&&(n=f,r=c.y+l*c.dy,i=c.x+l*c.dx,a=c.z+l*c.dz,o=c.dx,s=c.dz)}return{distance:Math.sqrt(n),y:r,nx:i,nz:a,tx:o,tz:s}}function sx(e,t){let n=-.235*(e+5)-.078*(t+2)+.6*Math.sin(e*.21+t*.12)+.37*Math.cos(t*.31-e*.09),r=ox(e,t),i=u8.square,a=Math.hypot((e-i.x)/i.rx,(t-i.z)/i.rz);a<1.28&&(n+=(i.base-n)*(1-rx((a-.92)/.36)));let o=u8.garden,s=Math.hypot((e-o.x)/o.rx,(t-o.z)/o.rz),c=0,l=0,u=1;for(let n of ix){let r=Math.max(0,Math.abs(e-n.x)-n.w/2-.55),i=Math.max(0,Math.abs(t-n.z)-n.d/2-.55),a=Math.hypot(r,i);if(a<1e-5)return n.base;if(a>=2.35)continue;let o=1-rx(a/2.35),s=o/(1-o);c+=s*n.base,l+=s,u*=1-o}return l>0&&(n=n*u+c/l*(1-u)),r.distance<2.2&&(n+=(r.y-n)*(1-rx((r.distance-.73)/1.47))),s<1.34&&(n+=(o.base-n)*(1-rx((s-1)/.34))),n}var cx=[],lx=(()=>{let e=36127;return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296})();for(let e=0;e<340&&cx.length<39;e++){let e=-1.8+lx()*14,t=-17.8+lx()*11.7,n=2.85+lx()*2.9;!ex(e,t,1)||ox(e,t).distance<1.6||n8(e,t).distance<1.2||i8(e,t,1)||cx.some(n=>Math.hypot(n.x-e,n.z-t)<1.75)||[{x:(o8.cabin.left+o8.cabin.right)/2,z:(o8.cabin.north+o8.cabin.south)/2,w:o8.cabin.right-o8.cabin.left,d:o8.cabin.south-o8.cabin.north,base:0},...u8.houses].some(r=>{let i=e-(r.x+r.w/2);if(i<-.2)return!1;let a=r.z+(-o8.sector.z*64-r.z)/(-o8.sector.x*64-r.x)*i;return(Math.abs(t-r.z)<Math.min(r.d/2,1.6)+.82||Math.abs(t-a)<Math.min(r.d/2,1.6)+.82)&&sx(e,t)+n>r.base+1.2})||cx.push({x:e,z:t,size:n,turn:lx()*Math.PI*2})}(function(){let e=u8.lamps,t=(e,t,n,r)=>Math.hypot(e-n.x,t-n.z)<r;function n(n,r,i){return function(n,r,i){if(Math.hypot(n/28.8,r/26.4)>.925||!ex(n,r,.57)||n8(n,r).distance<1.18||i8(n,r,.9))return!1;let a=ox(n,r).distance;if(a<.82+.42*i||a>2.03||t(n,r,o8.upper,2.75)||t(n,r,o8.lookout,2.35)||t(n,r,u8.spring,2)||t(n,r,u8.dispatch,.87)||t(n,r,{x:o8.cabin.door,z:o8.cabin.south},1.5))return!1;for(let e of u8.houses){let i=s8(e);if(t(n,r,{x:e.door,z:e.z+e.d/2},1.75)||n>e.x+e.w/2-.15&&n<e.x+e.w/2+2.9&&Math.abs(r-i.at)<i.w/2+.35)return!1}return u8.benches.some(e=>t(n,r,e,e.w/2+.48))||u8.planters.some(e=>t(n,r,e,e.r+.45))||e.some(e=>t(n,r,e,2.48))?!1:Math.max(...[-1,1].flatMap(e=>[-1,1].map(t=>sx(n+e*.2*i,r+t*.2*i))))-Math.min(...[-1,1].flatMap(e=>[-1,1].map(t=>sx(n+e*.2*i,r+t*.2*i))))<.44}(n,r,i)?(e.push({x:n,z:r,s:i}),!0):!1}for(let[e,t,r]of[[-5.9,21.9,.88],[-3.4,-17.5,.9],[3.05,10.2,.7],[3.05,15.3,.7],[3.05,18.6,.7],[-12.1,3.4,.7]])n(e,t,r);for(let[e,t]of nx.entries()){let r=1.65,i=0,a=0;for(let o=1;o<t.length;o++){let[s,c]=t[o-1],[l,u]=t[o],d=l-s,f=u-c,p=Math.hypot(d,f);for(;r<=i+p;){let t=(r-i)/p,o=s+d*t,l=c+f*t,u=(e+a)%2?1:-1,m=.78+.1*((e+a)%3);for(let e of[1.46*u,-1.46*u,1.7*u,-1.7*u,1.16*u,-1.16*u])if(n(o+f/p*e,l-d/p*e,Math.abs(e)<1.3?.7:m))break;r+=3.85,a++}i+=p}}return e})();var ux=u8.benches[0];ux.x,ux.z,ux.x,ux.z-.82,function(e){let t=Math.cos(e.angle),n=Math.sin(e.angle),r=[-1,1].flatMap(r=>[-.18,.19].map(i=>{let a=r*(e.w/2-.19),o=e.x+a*t-i*n,s=e.z+a*n+i*t;return{x:o,z:s,bottom:sx(o,s)-.115}})),i=Math.max(...r.map(e=>e.bottom+.115))+.43;return{seat:i,feet:r.map(e=>({...e,top:i-.035}))}}(ux).seat+.92;var dx={x:-o8.sector.x*64,z:-o8.sector.z*64},fx=o8.lower;o8.cabin,o8.upper;var px=(e,t,n,r=0)=>({name:e,level:0,sector:o8.sector,height:o8.rise+sx(t.x,t.z),at:t,yaw:n,pitch:r});px(o8.name,tx,-1.28,.015),fx.x+4.15,fx.z,px(`Pineglass · Cottage`,{x:-3.3,z:-.4},.98,-.025),px(`Pineglass · Kitchen table`,{x:-3.3,z:.4},-1.07,-.09),px(`Pineglass · City lookout`,{x:16.5,z:-5.8},(e=>Math.atan2(e.x-dx.x,e.z-dx.z))({x:16.5,z:-5.8}),-.18),px(`Pineglass · Hillside view`,{x:-18.7,z:-4.25},-1.91,-.065);var mx=(e,t,n,r=0)=>({name:`Pineglass · `+e,level:0,sector:o8.sector,height:ub(t.x,t.z),at:t,yaw:n,pitch:r});mx(`Aurora Ski Village`,nb.base,1.73,-.02),mx(`Aurora Gondola · Base`,{x:nb.liftBase.x+1.3,z:nb.liftBase.z},Math.PI/2,-.04),mx(`Aurora Gondola · Summit`,{x:nb.liftTop.x-1.3,z:nb.liftTop.z},-Math.PI/2,-.1),mx(`Aurora · Hearth Lodge`,{x:nb.lodge.x,z:nb.lodge.z-3.8},Math.PI,.02),mx(`Aurora · Edge Works`,{x:nb.rental.x,z:nb.rental.z-2.3},Math.PI,.02),mx(`Aurora · Cloudbreak Chalet`,{x:nb.hut.x,z:nb.hut.z-2.5},Math.PI,.02),[mx(`Aurora · First Tracks Café`,{x:nb.cafe.x,z:nb.cafe.z-2.5},Math.PI,.02),...ab.map(e=>mx(e.name,e.start,-1.13,-.11))],[px(`Pineglass · Ridge terminal`,tx,Math.PI,.14),px(`Pineglass · Spring Square`,{x:.95,z:7.55},-.52,.035),px(`Pineglass · Last Light Garden`,u8.garden.stand,Math.atan2(u8.garden.stand.x-u8.garden.lantern.x,u8.garden.stand.z-u8.garden.lantern.z),-.06),...u8.houses.map(e=>px(`Pineglass · `+e.name,{x:e.door,z:e.z+e.d/2+1},0,-.035)),px(`Pineglass · Lanternwood trail`,a8,-2.05,-.19),px(`Pineglass · Snowmelt bridge`,{x:r8.x,z:r8.z},.59,-.26),px(`Pineglass · Ridge Gym`,{x:m8.x,z:m8.z+1.7},-.83,-.04),px(`Pineglass · Gym treadmill`,m8.treadmill.stand,-Math.PI/2,-.08),px(`Pineglass · Gym weights`,m8.weights.stand,Math.PI/2,-.14),px(`Pineglass · Gym punching bag`,m8.bag.stand,Math.PI/2,-.08),px(`Pineglass · Lantern study`,{x:-14.23,z:-19.88},.42,-.14),px(`Pineglass · Lantern lighting selector`,x8.stand,Math.PI/2,-.04),px(`Pineglass · Sports Annex`,{x:bb.right+.8,z:bb.doorZ},Math.PI/2,-.05),px(`Pineglass · Hockey shooting lane`,Cb.hockey.stand,0,-.29),px(`Pineglass · Batting cage`,Cb.baseball.stand,0,-.025),px(`Pineglass · Basketball court`,Cb.basketball.stand,0,.025),px(`Pineglass · Neon football field`,mb,Math.PI/2,-.04),px(`Pineglass · Football kickoff`,{x:pb.x,z:pb.z+1.25},0,-.12),px(`Pineglass · Aster thermal terrace`,{x:14.2,z:14},-1.15,-.08),px(`Pineglass · Aster city veranda`,{x:19.86,z:12.9},-1.57,-.09),px(`Pineglass · Aster sauna`,{x:10.5,z:12.7},-1.32,-.05),px(`Pineglass · Aster tea rest`,C8.rest.stand,-Math.PI/2,-.08),px(`Pineglass · Aster warm spring`,C8.warm.stand,-Math.PI/2,-.16),px(`Pineglass · Aster cold plunge`,C8.cold.stand,-Math.PI/2,-.16)],px(`Pineglass · Library Grand Desk`,{x:E8.x+.25,z:E8.z+2.3},0,.035),px(`Pineglass · Library Glass Roof`,{x:E8.x+2.7,z:E8.z+1.7},.34,.8),px(`Pineglass · Library card catalog`,{x:E8.catalog.x+1.36,z:E8.catalog.z},Math.PI/2,-.14),px(`Pineglass · Library memory shelf`,{x:E8.keepsakes.x+1.36,z:E8.keepsakes.z},Math.PI/2,-.12),px(`Pineglass · Library reading alcove`,{x:E8.x-1.05,z:E8.z-2.9},0,-.12);var hx=(e,t,n)=>e+(t-e)*n,gx=e=>{let t=(e=>Math.max(0,Math.min(1,e)))(e);return t*t*(3-2*t)},_x=e=>e*e;function vx(e,t){let n=Math.imul(e,374761393)^Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/0xffffffff}function yx(e,t){let n=Math.floor(e),r=Math.floor(t),i=gx(e-n),a=gx(t-r);return hx(hx(vx(n,r),vx(n+1,r),i),hx(vx(n,r+1),vx(n+1,r+1),i),a)}var bx=g6.map(([e,t,n,r,i,,a])=>{let o=a*.83;return{x:e,z:t,w:n,d:r,h:i*(1.06+.68*gx((Math.hypot(e,t)-120)/370)),phase:a,c:Math.cos(o),s:Math.sin(o)}});function xx(e,t){let n=e<-18?function(e,t){let n=nb;return lb(e,t,8)?1-tb(Math.max(n.left-e,e-n.right,n.north-t,t-n.south,0)/8):cb(e,t)?1-tb((sb(e,t)-.8)/1.2):0}(e,t):0;if(n===1)return ub(e,t)-.035;let r=function(e,t){let n=Math.hypot(e*.94,t*1.06);if(n<=31||function(e){return Tb(e,.57)}({x:e,z:t})||gb({x:e,z:t},.57))return o8.rise+function(e,t,n){if(e<1.8||e>11.85||t<-16.8||t>-1.35)return n;let r=n8(e,t),i=Math.max(0,Math.min(1,(1.28-r.distance)/.48));return n+(r.y-.31-n)*i*i*(3-2*i)}(e,t,sx(e,t))-.035;let r=1-gx((n-31)/125),i=r>0?Math.max(0,(o8.rise+sx(e,t))*r-.035):0,a=r>0?(yx(e*.055,t*.055)-.5)*14+(yx(e*.15,t*.15)-.5)*4:0,o=Math.max(0,i+a*gx((n-31)/20)*r);return hx(o,Math.max(o,function(e,t){let n=0,r=0;for(let i of bx){let a=(e-i.x)/i.w,o=(t-i.z)/i.d,s=1-a*a-o*o;if(s<=0)continue;let c=a*i.c-o*i.s,l=a*i.s+o*i.c,u=yx(a*4+i.phase,o*4-i.phase),d=yx(a*11+18.1,o*11+i.phase),f=yx(a*24+8.3,o*24-i.phase),p=Math.max(Math.exp(-_x((l-.15*Math.sin(c*4.1+i.phase)+.16*(u-.5))/.46)),.84*Math.exp(-_x((l+.56*c-.3+.09*Math.sin(c*7+i.phase))/.34)),.76*Math.exp(-_x((l-.72*c+.28+.12*Math.cos(c*6-i.phase))/.38))),m=1-Math.abs(2*yx(c*8+i.phase,l*9)-1),h=i.h*s**.83*(.68+.31*p+.17*(u-.5)+.13*(d-.5)+.05*(f-.5)-.095*m);n=Math.max(n,h),r+=h}return n+Math.min(22,(r-n)*.13)}(e,t)),gx((n-34)/60))}(e,t);return n>0?hx(r,ub(e,t)-.035,n):r}var Sx=[0,0,166,147];function Cx(e,t){let n=(Math.hypot(e/Sx[2],t/Sx[3])-1)*Sx[3];for(let[r,i,a,o]of g6)n=Math.min(n,(Math.hypot((e-r)/a,(t-i)/o)-1)*Math.min(a,o));return n}var wx={nx:640,nz:1024,cell:12,summit:1180,step:.1};function Tx(e,t,n){let r=t%n?e[t-1]:0,i=t>=n?e[t-n]:0;return t%n?t<n?r:r+i-e[t-n-1]:i}var Ex={x:-192,z:976,floor:.56},e5=8.5,t5={x:-31,z:868,radius:29,door:.1};{let e=u6(0,9,981),t=[];for(let n=0;n<4;n++)for(let r=0;r<9;r++){let i=-150+r*58+n*19+(e()-.5)*16,a=Math.abs(i)<19?Math.sign(i)*19:i,o=1130+n*96+(e()-.5)*22,s=e(),c=19+e()**1.6*30,l=(e()-.5)*.05,u=e()<.16?(e()-.5)*.3:(e()-.5)*.03;s<.2||Math.abs(a+160+(o-1100)*.1)<30||t.push({x:a,z:o,w:15+e()*8,d:10+e()*3,h:c,yaw:(e()-.5)*.14,tilt:l,lean:u,giant:!1})}for(let[e,n,r,i,a,o,s,c]of[[236,1560,128,84,430,.16,.02,-.105],[-392,1690,150,92,520,-.22,.03,.085],[36,2060,170,110,640,.05,0,.02],[560,1330,118,80,380,.3,-.02,.06],[-700,1240,130,96,410,-.1,.02,-.05],[700,2080,190,120,560,.2,0,-.03]])t.push({x:e,z:n,w:r,d:i,h:a,yaw:o,tilt:s,lean:c,giant:!0});for(let[e,n,r,i]of[[150,1910,62,760],[-190,2210,70,820],[330,2140,54,690]])t.push({x:e,z:n,w:r,d:r*.8,h:i,yaw:.4,tilt:0,lean:0,giant:!0})}var n5=new Uint8Array(512),r5=new Float32Array(256);{let e=0x51ed270b,t=()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296};for(let e=0;e<256;e++)n5[e]=e,r5[e]=t()*2-1;for(let e=255;e>0;e--){let n=Math.floor(t()*(e+1)),r=n5[e];n5[e]=n5[n],n5[n]=r}n5.copyWithin(256,0,256)}function i5(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=n&255,l=n+1&255,u=r&255,d=r+1&255,f=r5[n5[n5[c]+u]],p=r5[n5[n5[l]+u]],m=r5[n5[n5[c]+d]],h=r5[n5[n5[l]+d]],g=f+(p-f)*o;return g+(m+(h-m)*o-g)*s}var a5={x:254,z:704,floor:.42,field:22,flat:50,out:66},o5=[[14,557],[70,591],[130,631],[176,659],[204,676],[227,692]],s5={x:1,z:36,high:.85,wide:6},c5=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};o5.slice(1).reduce((e,[t,n],r)=>e+Math.hypot(t-o5[r][0],n-o5[r][1]),0);var l5={x:848,z:-40,base:5},u5={left:-13,right:11.5,front:-20.4,gate:1.5},d5=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},f5=e=>Math.min(0,(e+7.2)*.085),p5=(e,t)=>e-.55*d5(-8,-13,t)*Math.sin((t+8)*.33);function m5(e,t){let n=p5(e,t),r=.04*i5(e*.9,t*.9);return t<-20.45||t<-7&&n>-1.75&&n<2.12?f5(t)+r*.5:t>=-7&&t<1&&Math.abs(e)<1.6?Math.min(.7*(t+7.15)-.2,.9)+r*.5:n<0?r+(t>-6.45?.95+1.2*d5(-4.6,-1.6,t):t>-11.1?.42:-.5):r+(t<-6.2?.3:.3+1.9*d5(-6.2,-1.8,t))}function h5(e,t){let n=t+(1.7*i5(e*.1+3,2.2)+.8*i5(e*.31,t*.2+7)+.35*i5(e*.9,t*.7))-.12*Math.max(0,-9-e),r=.9+5.3*d5(1.6,3.5,n)+1.3*d5(3.5,8,n)+4.9*d5(8,10.2,n)+1.4*d5(10.2,15,n)+4.6*d5(15,17.6,n)+1.5*d5(17.6,23,n),i=2.8+.55*Math.max(0,n-1)+1.5*d5(.15,.5,i5(e*.16+9,t*.2))*d5(3,8,t)-.012*Math.max(0,n-12)**2,a=d5(-5.5,-9.5,e);return r*a+i*(1-a)}var g5=(e,t)=>Math.min(Math.max(-7.2-e,e+1,.9-t,t-13.6),Math.max(-2.4-e,e-6.6,.9-t,t-14.2),Math.max(-7.4-e,e+2.7,-.9-t,t-6),Math.max(3.2-e,e-7.2,-.5-t,t-6));function _5(e,t,n,r=!0){let i=Math.min(e-u5.left,u5.right-e),a=t<1.6?Math.max(d5(e>0?-.5:-2.6,1.6,t),d5(0,-2.4,i)*d5(-9,-2,t)):1,o=a<1?m5(e,t)+(h5(e,t)-m5(e,t))*a:h5(e,t),s=d5(-28,-19,e)*d5(24,15.5,e)*d5(36,24,t)*Math.max(d5(-3,3,t),d5(-25.4,-20.7,t)*d5(-3.2,-.2,i)),c=n+(o-n)*s;if(!r)return c;let l=g5(e,t);return l<.5?Math.min(c,c+(Math.min(c,t<.9?-.4:1.2)-c)*d5(.5,0,l)):c}var v5=Math.cos(t5.door),y5=Math.sin(t5.door),b5={x:t5.x,z:t5.z,radius:t5.radius,floor:1.62,half:1.5,high:2.62,room:{z:-15,r:6.6,high:3.05},solid:[[1.7,-15.4,.92],[3.15,-15.3,.32],[.35,-16.2,.32],[-4.3,-16.6,.6],[-5,-15.65,.4],[-4.5,-12.4,.72],[-3.9,-11.6,.72],[-3.3,-10.8,.72],[5,-12.8,.62],[4.95,-14,.55],[4.8,-11.7,.55],[3.5,-19,.62],[4.6,-18.2,.62],[-2.7,-19.8,.58],[-2.25,-9.75,.3]]},x5={x:720,z:-4220,floor:.62,half:1.5,high:4.2,room:{z:-37,r:11,high:9},model:2.5,solid:[[0,-37,2.75],[0,-42.4,.42],[1.9,-43.1,.45]]};Array.from({length:14},(e,t)=>({x:x5.x+(t%2?3.4:-3.4),z:x5.z+9+Math.floor(t/2)*11,size:.34}));var S5=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},C5=-1100,w5,T5=e=>{let t=95,n=275;for(let r=0;r<14;r++){let r=(t+n)/2;r+80*i5(e/170+3,r/170)<185?t=r:n=r}return(t+n)/2};function E5(e){if(!w5){w5=new Float32Array(952);for(let e=0;e<w5.length;e++)w5[e]=T5(C5+e*4)}let t=Math.max(0,Math.min(w5.length-1.001,(e-C5)/4)),n=Math.floor(t);return w5[n]+(w5[n+1]-w5[n])*(t-n)}var e7={from:425,to:850,level:.36,bed:.12},t7=e=>E5(e)-24+7*Math.sin(e/31)+3*Math.sin(e/11.7+1),n7=e=>Math.max(0,Math.min(1,Math.min(e-e7.from,e7.to-e)/45))*(2+.6*Math.sin(e/23+2)+.3*Math.sin(e/9)+.7*Math.exp(-(((e-619)/11)**2)));{let e=u6(3,3,971),t=[];for(let n=455;n<860;n+=17+e()*15){let r=E5(n)-12+e()*13,i=(E5(n+6)-E5(n-6))/12,a=e();t.push({x:n,z:r,yaw:-Math.atan(i)+(e()-.5)*.7,w:5+8*a,h:1.5+2.9*a**1.5,tone:e()})}}var r7=(()=>{let e=t7(620),t=e-4.5,n=[];for(let e=0;e<6;e++)n.push({x:553+e*12.6,z:20+e*29,tied:!1});for(let e=0;e<11;e++)n.push({x:620+.16*Math.sin(e*2.1),z:t+e*8,tied:!0});return{x:620,posts:n,tag:{x:620,z:t},plank:{x:619.05,z:e,half:.52,long:3.2,top:e7.level+.17}}})(),i7=(()=>{let e=r7.posts.at(-1),t={x:t5.x+4.1,z:t5.z-t5.radius-13},n={x:190,z:440};return Array.from({length:17},(r,i)=>{let a=(i+1)/17,o=(1-a)**2,s=2*a*(1-a),c=a*a;return{x:e.x*o+n.x*s+t.x*c+(i<16?3*Math.sin(i*2.4):0),z:e.z*o+n.z*s+t.z*c}})})();(()=>{let e=t7(608.5)+n7(608.5)+2.3;return[{x:608.04,z:e+.06,turn:-.16},{x:608.96,z:e,turn:.2}]})(),[...r7.posts,...i7];var a7=(e,t,n)=>{let r=n<=e?0:n>=t?1:(n-e)/(t-e);return r*r*(3-2*r)},o7=e=>e*e/(e+42),s7={x:o8.sector.x*64,z:o8.sector.z*64,margin:280};function c7(e){let{nx:t,nz:n,cell:r}=wx,i=(e,t)=>Math.floor((e-900)/r+t/2),a=(e,t)=>Math.ceil((e+900)/r+t/2);for(let o=i(s7.z,n);o<=a(s7.z,n);o++)for(let s=i(s7.x,t);s<=a(s7.x,t);s++){let i=(s-t/2)*r-s7.x,a=(o-n/2)*r-s7.z,c=Cx(i,a);if(c>=s7.margin)continue;let l=u7(s,t)+u7(o,n)*t;e[l]=e[l]*a7(0,s7.margin,c)+(c<0?Math.max(0,xx(i,a)):0)}return e}var l7=class{heights;outposts=[];keys=new Set;constructor(e=c7(new Float32Array(wx.nx*wx.nz))){this.heights=e}publish(e){let t=new Set;for(let n of e){let[e,r]=n.split(`,`).map(Number);!T6(e,r)&&!S6({x:e,z:r})&&t.add(n)}return t.size===this.keys.size&&[...t].every(e=>this.keys.has(e))?!1:(this.keys=t,this.outposts=[...t].map(e=>e.split(`,`).map(Number)),!0)}get published(){return[...this.keys]}built(e,t){return T6(e,t)||this.keys.has(`${e},${t}`)}clearance(e,t){let n=1/0,r=(r,i)=>{let a=Math.max(0,Math.abs(e-r*64)-32),o=Math.max(0,Math.abs(t-i*64)-32),s=a*a+o*o;s<n&&(n=s)};for(let[e,t]of this.outposts)r(e,t);if(Math.abs(e)<860&&Math.abs(t)<860){let n=c6(e),i=c6(t);if(T6(n,i))return 0;for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++)T6(n+e,i+t)&&r(n+e,i+t)}return Math.sqrt(n)}mass(e,t){let{nx:n,nz:r,cell:i}=wx,a=this.heights,o=e/i+n/2,s=t/i+r/2,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=u*(u*(2-u)-1)/2,p=(u*u*(3*u-5)+2)/2,m=u*(u*(4-3*u)+1)/2,h=u*u*(u-1)/2,g=d*(d*(2-d)-1)/2,_=(d*d*(3*d-5)+2)/2,v=d*(d*(4-3*d)+1)/2,y=d*d*(d-1)/2,b=u7(c-1,n),x=u7(c,n),S=u7(c+1,n),C=u7(c+2,n),w=e=>{let t=u7(e,r)*n;return a[b+t]*f+a[x+t]*p+a[S+t]*m+a[C+t]*h};return Math.max(0,w(l-1)*g+w(l)*_+w(l+1)*v+w(l+2)*y)}height(e,t,n=this.clearance(e,t)){if(n<=0)return-.6;let r=this.mass(e,t),i=a7(6,90,r),a=e*.82+t*.57,o=t*.82-e*.57,s=t<-60?0:t>420?1:a7(40,330,t+80*i5(e/170+3,t/170)),c=0;if(s<1){c=.62+.5*i5(e/190,t/190)+.34*i5(a/74,o/31);let n=i5(a/17,o/4.6);c+=(1-i)*(.13*(1-Math.abs(n))+.05*i5(a/6,o/1.9))}if(s>0){let n=a7(5,30,Math.abs(e)),r=a7(.1,.66,i5(e/36+51,t/36-17))*(.35+.65*n),i=i5(e/9.5,t/9.5+40),l=1-2*Math.abs(i5(e/6.3+20,t/6.3)),u=.46+.3*i5(e/150+7,t/150)+r*(2.9+1.3*i+.85*l)+(.09+.34*r)*i5(e/3.1,t/3.1)+.05*(1-Math.abs(i5(a/12,o/2.7)));c+=(u+function(e,t){let n=e-t5.x,r=t-t5.z,i=Math.hypot(n,r);if(i>t5.radius+34)return 0;let a=Math.max(0,i-t5.radius+1.5),o=Math.atan2(n,-r)-t5.door,s=Math.exp(-((Math.atan2(Math.sin(o),Math.cos(o))/.24)**2));return 2.7*Math.exp(-((a/11)**2))*(1-s)}(e,t)-c)*s}if(i>0){let n=1-Math.abs(i5(e/47+9,t/47)),r=1-Math.abs(i5(e/19,t/19+5)),a=i5(e/7.7,t/7.7);c+=i*(6.5*n*n+2.6*r*r*n+.7*a-3)}c=Math.max(.12,c+r),c=function(e,t,n){if(Math.abs(e-b5.x)<36&&Math.abs(t-b5.z)<36){let r=((e,t)=>({x:(e-b5.x)*v5+(t-b5.z)*y5,z:-(e-b5.x)*y5+(t-b5.z)*v5}))(e,t),i=S5(28.6,26.4,Math.hypot(r.x,r.z)),a=S5(3.6,2,Math.abs(r.x))*S5(-33,-30.6,r.z)*+(r.z<0);return(n+=(b5.floor-.03-n)*a)+(b5.floor-.35-n)*i}let r=Math.abs(e-x5.x),i=t-x5.z;return r<30&&i<24&&i>-64?(n+=(x5.floor-.03-n)*S5(9,3.2,r)*S5(16,5,i))+(x5.floor-.35-n)*S5(26,16,r)*S5(-1.4,-3.2,i)*S5(-62,-54,i):n}(e,t,function(e,t,n){if(e<=e7.from||e>=e7.to||t<60||t>290)return n;let r=n7(e);if(r<=.05)return n;let i=(t7(e+2)-t7(e-2))/4,a=Math.abs(t-t7(e))/Math.hypot(1,i);if(a>r+14)return n;let o=Math.max(0,a-r);return Math.max(Math.min(n,e7.bed+o*.34),Math.min(e7.level+.09,e7.bed+o*.34)-Math.max(0,o-5)*.1)}(e,t,c)),e>0&&e<a5.x+a5.out&&t>545&&t<a5.z+a5.out&&!this.built(c6(a5.x),c6(a5.z))&&(c=function(e,t,n){let r=e-a5.x,i=t-a5.z,a=Math.hypot(r,i);if(a<a5.out+180){let{off:r}=function(e,t){let n=1/0,r=0,i=0;for(let a=1;a<o5.length;a++){let[o,s]=o5[a-1],[c,l]=o5[a],u=c-o,d=l-s,f=Math.hypot(u,d),p=Math.max(0,Math.min(1,((e-o)*u+(t-s)*d)/(f*f))),m=Math.hypot(e-o-u*p,t-s-d*p);m<n&&(n=m,r=i+p*f),i+=f}return{off:n,along:r}}(e,t);if(r<9){let i=.4+.05*i5(e/21,t/21);n+=(Math.min(n,i)-n)*c5(9,2.6,r)}}n+=(a5.floor-n)*c5(a5.out,a5.flat,a);let o=Math.hypot(r-s5.x,i-s5.z);return o<s5.wide*1.6?n+s5.high*c5(s5.wide*1.6,1.8,o):n}(e,t,c)),e>l5.x-27&&e<l5.x+37&&t>l5.z-29&&t<l5.z+25&&!this.built(c6(l5.x),c6(l5.z))&&(c=((e,t,n)=>l5.base+_5(t-l5.z,e-l5.x,n-l5.base))(e,t,c));let l=Math.max(Math.abs(e-Ex.x),Math.abs(t-Ex.z));return l<14.5&&!this.built(c6(Ex.x),c6(Ex.z))&&(c+=(Ex.floor-c)*a7(0,4,e5+6-l)),n<2e3&&!(Cx(e-s7.x,t-s7.z)<0)&&(c=Math.min(c,.5+Math.max(0,n-9)*.62)),n<5?-.05+(c+.05)*a7(0,5,n):c}slope(e,t){return Math.hypot(this.height(e+.6,t)-this.height(e-.6,t),this.height(e,t+.6)-this.height(e,t-.6))/1.2}},u7=(e,t)=>{let n=e%t;return n<0?n+t:n};async function d7(e){let t=await fetch(e+`valley/relief.bin.gz`);if(!t.ok||!t.body)throw Error(`HTTP ${t.status}`);let n=new Uint8Array(await t.arrayBuffer());return function(e){let t=function(e){let{nx:t,nz:n,step:r}=wx,i=t*n;if(e.length!==i*2)throw Error(`Unexpected relief size`);let a=new Int32Array(i),o=new Float32Array(i);for(let n=0;n<i;n++)a[n]=Tx(a,n,t)+(e[n]|e[n+i]<<8)&65535,o[n]=a[n]*r;return o}(e);for(let e=0;e<t.length;e++)t[e]=o7(t[e]);return c7(t)}(n[0]===31&&n[1]===139?new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()):n)}var f7=24,p7=new Map,m7=new U;function h7(e,t,n,r,i=1,a=9){m7.set(r);let o={x:e,y:t,s:n,r:m7.r*i,g:m7.g*i,b:m7.b*i,reach:a},s=Math.floor(n/f7);p7.has(s)||p7.set(s,[]),p7.get(s).push(o)}function g7(e,t,n,r,i,a,o){let s=0,c=0,l=0,u=Math.floor(n/f7);for(let o=u-2;o<=u+2;o++)for(let u of p7.get(o)??[]){let o=u.x-e,d=u.y-t,f=n-u.s,p=o*o+d*d+f*f,m=Math.sqrt(p)||1,h=(.3+.7*Math.max(0,(o*r+d*i+f*a)/m))/(1+p/(u.reach*u.reach))*_2((46-m)/20);s+=u.r*h,c+=u.g*h,l+=u.b*h}return o[0]=s,o[1]=c,o[2]=l,o}var _7=e=>{let t=0;for(;t+1<T2.length&&e>=T2[t+1].s;)t++;return T2[t]};function v7(e={}){let t=new Ef({vertexColors:!0,...e});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 bake;varying vec3 vBake;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBake=bake;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBake;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=vBake*diffuseColor.rgb;`)},t}var y7={value:0},b7={value:0};function x7(){return new Cf({uniforms:{...bf.clone(K.fog),uTime:y7,uHeat:b7},fog:!0,side:2,vertexShader:`attribute vec3 color;attribute float along;varying vec3 vColor;varying float vAlong;
#include <fog_pars_vertex>
void main(){vColor=color;vAlong=along;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uTime;uniform float uHeat;varying vec3 vColor;varying float vAlong;
#include <fog_pars_fragment>
void main(){float w=fract((vAlong-uTime*95.)/170.);float p=smoothstep(.86,.99,w);
gl_FragColor=vec4(vColor*(1.15+p*1.9+uHeat*.9)+vec3(p*.35),1.);
#include <fog_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}var S7=110,C7=new V,w7=new V,T7=new gn,E7=[0,0,0],e9=class{buckets=new Map;kind;constructor(e=`solid`){this.kind=e}bucket(e){let t=Math.floor(e/S7),n=this.buckets.get(t);return n||this.buckets.set(t,n={p:[],n:[],c:[],b:[],u:[],a:[],i:[]}),n}add(e,t,n,r,i=1){let a=this.bucket(r),o=a.p.length/3,s=e.attributes.position,c=e.attributes.normal,l=e.attributes.uv;T7.getNormalMatrix(t),m7.set(n);for(let e=0;e<s.count;e++)C7.fromBufferAttribute(s,e).applyMatrix4(t),w7.fromBufferAttribute(c,e).applyMatrix3(T7).normalize(),a.p.push(C7.x,C7.y,C7.z),a.c.push(m7.r*i,m7.g*i,m7.b*i),this.kind===`tube`?a.a.push(-C7.z):(a.n.push(w7.x,w7.y,w7.z),a.u.push(l?l.getX(e):0,l?l.getY(e):0),g7(C7.x,C7.y,-C7.z,w7.x,w7.y,w7.z,E7),a.b.push(E7[0],E7[1],E7[2]));if(e.index)for(let t=0;t<e.index.count;t++)a.i.push(o+e.index.getX(t));else for(let e=0;e<s.count;e++)a.i.push(o+e)}build(e,t=!1){return[...this.buckets].map(([n,r])=>{let i=new fo;i.setAttribute(`position`,new W(r.p,3)),i.setAttribute(`color`,new W(r.c,3)),this.kind===`tube`?i.setAttribute(`along`,new W(r.a,1)):(i.setAttribute(`normal`,new W(r.n,3)),i.setAttribute(`uv`,new W(r.u,2)),i.setAttribute(`bake`,new W(r.b,3))),i.setIndex(r.i);let a=new G(i,e);return a.castShadow=t,a.receiveShadow=!1,{from:n*S7-20,to:(n+1)*S7+20,mesh:a}})}};function t9(e,t,n=0){let r=x4(e),i=(r.right-r.left)/2-n,a=(r.left+r.right)/2,o=p4(e)-1.5,s=r.top-o-n,c=.3+.42*_2((e-960)/50)*_2((1330-e)/60)+.12*_2((e-1830)/60),l=Math.PI*(1-t),u=Math.cos(l),d=Math.sin(l);return{x:a+i*Math.sign(u)*Math.abs(u)**c,y:o+s*Math.max(0,d)**c}}function n9(e,t,n,r=!1){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new Tl(i);return a.colorSpace=ft,a.anisotropy=8,r&&(a.wrapS=a.wrapT=_i),a}var r9=`"Arial Black",Impact,"Helvetica Neue",system-ui,sans-serif`,i9=`"Hiragino Sans","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",sans-serif`,a9=(e,t,n,r,i,a=26)=>{e.shadowColor=t,e.shadowBlur=a,e.fillStyle=t,e.fillText(n,r,i),e.shadowBlur=a/4,e.fillStyle=`#fff`,e.globalAlpha=.72,e.fillText(n,r,i),e.globalAlpha=1,e.shadowBlur=0},o9=(e,t,n,r,i)=>{e.font=`italic 900 ${n}px ${i}`;let a=e.measureText(t).width;a>r&&(e.font=`italic 900 ${n*r/a}px ${i}`)},s9=(e,t,n=``,r=1024,i=256)=>n9(r,i,a=>{a.fillStyle=`#07080f`,a.fillRect(0,0,r,i),a.strokeStyle=t,a.lineWidth=8,a.shadowColor=t,a.shadowBlur=20,a.strokeRect(14,14,r-28,i-28),a.shadowBlur=0,a.textAlign=`center`,a.textBaseline=`middle`,o9(a,e,i*(n?.5:.62),r*.86,r9),a9(a,t,e,r/2,i*(n?.42:.53)),n&&(o9(a,n,i*.17,r*.8,i9),a.fillStyle=`#dff4ff`,a.fillText(n,r/2,i*.79))}),c9={x:-1880,z:-1672},l9=Math.hypot(c9.x,c9.z),u9={x:-c9.x/l9,z:-c9.z/l9},d9=l9/2960,f9=p4(y2)-1.2,p9=`vec3(.105,.085,.21)`,m9=new H,h9=new pn,g9=new vr,_9=new V,v9=new V,y9=(e,t,n,r=1,i=1,a=1,o=0,s=0,c=0)=>m9.compose(_9.set(e,t,-n),h9.setFromEuler(g9.set(o,s,c)),v9.set(r,i,a)),b9=new nu(1,1,1),x9=new au(1,1,1,10),S9=new au(1,1,1,18);function C9(e,t,n,r,i,a){let o=new fo;return o.setAttribute(`position`,new W(e,3)),o.setAttribute(`normal`,new W(t,3)),o.setAttribute(`color`,new W(n,3)),o.setAttribute(`bake`,new W(r,3)),o.setAttribute(`uv`,new W(i,2)),o.setIndex(a),o}var w9={courier:`Special Delivery`,"neon-bender":`Open All Night`,musician:`Feedback Solo`,traveller:`Last Bus Home`,projectionist:`Final Reel`,"tea-master":`The Long Pour`,"service-robot":`Hard Reset`,"cyber-fox":`Nine Tails`},T9=`TERMINUS`,E9=1.15,eS=(e,t)=>Math.round(e/t)*t,tS={"":[`Frostbite`,250],l:[`Cold Shoulder`,300],r:[`Freight Elevator`,300],u:[`Nosebleed`,350],d:[`Tailpipe`,350]},nS={"":[`Power Cut`,1600],l:[`Dead Channel`,1800],r:[`Dead Channel`,1800],u:[`Absolute Zero`,2e3],d:[`Black Ice`,2e3]},rS=(e,t)=>(t?nS:tS)[e][0],iS=[{name:`Street Musician`,color:8257370,skill:1.1,off:-5},{name:`Neon Artisan`,color:0xffb02e,skill:1.06,off:5},{name:`Line-07 Android`,color:0xff4fa8,skill:1.01,off:-2}];function aS(e,t=-1){let n={sx:0,sy:0,jump:!1,grab:!1,boost:e.meter>.5||e.over>0};if(e.grounded){let r=e.lane>=0?_4(e.x,e.s).mid:u4(e.s+14);t>=0&&e.s>m4[t].s0&&e.s<m4[t].s1-20&&(r=u4(e.s+14)+h4(t,e.s+14));for(let t of T4)t.s>e.s&&t.s<e.s+45&&Math.abs(t.x-r)<t.r+1.8&&(r=t.x+(e.x<t.x?-1:1)*(t.r+2.6));n.sx=q((r-e.x)*.14-e.hd*1.6,-1,1);let i=w4.find(t=>t.s1>e.s&&Math.abs(e.x-u4(t.s1)-t.off)<t.w/2-.6);if(i){let t=(i.s1-e.s)/Math.max(1,e.v);n.jump=t<.6&&t>.03}}else if(!e.rail){let t=0,r=e.y,i=e.vy,a=e.s;for(;t<6&&r>p3(e.x,a);)t+=.05,i-=S2*.05,r+=i*.05,a+=e.v*.05;n.sy=e.pitch%360>12?1:+(t>1.2&&e.pitch<700),n.grab=t>.5&&e.air>.3,n.sign=t>.4&&(e.grab===`S`||t>1.5)}return n}var oS={defaultBudgetMiB:300,phoneStart:`stillpond`,venues:{"mikazuki-store":{budgetMiB:300,note:`West street bay of Luna Drop, Solar Gardens.`},"e1-luna-drop-1-0":{budgetMiB:300,note:`Line 04 arrival at Luna Drop in Solar Gardens.`}}};oS.phoneStart,oS.venues;var sS=function(){let e=new URLSearchParams(globalThis.location?.search).get(`phone`);if(e===`1`||e===`0`)return{on:e===`1`,reason:`url`};let t=e===`auto`?null:function(){try{return localStorage.getItem(`terminus.phoneTier`)}catch{return null}}();if(t===`1`||t===`0`)return{on:t===`1`,reason:`saved`};let n=globalThis.navigator,r=n?.userAgent??``;return/android|iphone|ipad|ipod|mobile|tablet/i.test(r)||/macintosh/i.test(r)&&(n?.maxTouchPoints??0)>1?{on:!0,reason:`mobile`}:globalThis.matchMedia?.(`(pointer: coarse)`).matches?{on:!0,reason:`coarse`}:n?.deviceMemory!==void 0&&n.deviceMemory<=4?{on:!0,reason:`low-memory`}:{on:!1,reason:`desktop`}}();function cS(){return sS.on}var lS=new class{limit;available=1/0;bytes=0;idle=new Map;constructor(e){this.limit=e}get size(){return this.bytes}allow(e){this.available=Math.max(0,e),this.trim()}pin(e){let t=this.idle.get(e);t!==void 0&&(this.bytes-=t,this.idle.delete(e))}retain(e,t){if(t>this.limit)return e();this.idle.set(e,t),this.bytes+=t,this.trim()}trim(){for(;this.bytes>Math.min(this.available,this.limit);){let e=this.idle.keys().next().value;this.pin(e),e()}}}((cS()?8:48)*1024*1024),uS=class{entries=new Map;budget;constructor(e=lS){this.budget=e}acquire(e,t,n){let r=this.entries.get(e);if(!r){let i=t();r={value:i,users:0,evict:()=>{this.entries.delete(e),n?.(i)}},this.entries.set(e,r)}this.budget.pin(r.evict),r.users++;let i=!1;return{value:r.value,release:e=>{i||(i=!0,--r.users||(e===void 0?r.evict():this.budget.retain(r.evict,e)))}}}},dS=class{free;waiting=[];constructor(e){this.free=e}async run(e,t){t?.throwIfAborted(),this.free?this.free--:await new Promise((e,n)=>{let r=()=>{this.waiting.splice(this.waiting.indexOf(i),1),n(t?.reason)},i=()=>{t?.removeEventListener(`abort`,r),e()};this.waiting.push(i),t?.addEventListener(`abort`,r,{once:!0})});try{return t?.throwIfAborted(),await e()}finally{let e=this.waiting.shift();e?e():this.free++}}};cS()&&new dS(1);var fS=new WeakMap,pS=[`map`,`normalMap`,`roughnessMap`,`bumpMap`,`emissiveMap`,`alphaMap`,`metalnessMap`],mS=new class{sources=new WeakMap;materials=new WeakMap;owners=new WeakMap;cache;limit;pending=0;active=0;pressured=!1;constructor(e,t){this.limit=e,this.cache=t}adjust(){let e=this.active+this.pending;this.cache.allow(this.limit-e),this.pressured=e>=this.limit*(this.pressured?.8:.95)}async reserve(e,t){this.pending+=e,this.adjust();try{return await t()}finally{this.pending-=e,this.adjust()}}hold(e){let t=[];for(let n of e)this.pin(t,n,n.byteLength);return this.adjust(),()=>{this.release(t),this.adjust()}}track(e){let t=[];this.readTexture(e,t);let n=()=>{e.removeEventListener(`dispose`,n),this.release(t),this.adjust()};e.addEventListener(`dispose`,n),this.adjust()}add=({child:e})=>this.watch(e);remove=({child:e})=>this.unwatch(e);pin(e,t,n){if(!n)return;let r=this.sources.get(t);r||(r={bytes:n,users:0},this.sources.set(t,r)),r.users++||(r.bytes=n,this.active+=n),e.push(r)}release(e){for(let t of e)--t.users||(`maps`in t?this.release(t.maps):this.active-=t.bytes);e.length=0}readMaps(e,t){for(let n of pS){let r=e[n];r&&!r.isRenderTargetTexture&&this.readTexture(r,t)}}readTexture(e,t){if(e instanceof Cl)for(let n of e.mipmaps??[])this.pin(t,n.data.buffer,n.data.buffer.byteLength);else{let n=e.image;if(Array.isArray(n))for(let e of n)e?.width&&e.height&&this.pin(t,e,e.width*e.height*4);else n?.data?.buffer?this.pin(t,n.data.buffer,n.data.buffer.byteLength):n?.width&&n.height&&this.pin(t,n,n.width*n.height*4)}}refresh(e){let t=fS.get(e)??e,n=this.materials.get(t);n?.users&&(this.release(n.maps),this.readMaps(t,n.maps),this.adjust())}watch(e){e.traverse(e=>{if(e.addEventListener(`childadded`,this.add),e.addEventListener(`childremoved`,this.remove),!(e instanceof G||e instanceof us||e instanceof ml||e instanceof xl)||this.owners.has(e))return;let t=[];this.owners.set(e,t);let n=e=>this.pin(t,e.array.buffer,e.array.buffer.byteLength),r=e.geometry;r.index&&n(r.index);for(let e in r.attributes)n(r.attributes[e]);e instanceof Ec&&(n(e.instanceMatrix),e.instanceColor&&n(e.instanceColor));let i=Array.isArray(e.material)?e.material:[e.material];for(let e of i){let n=fS.get(e)??e,r=this.materials.get(n);r||(r={users:0,maps:[]},this.materials.set(n,r)),r.users++||this.readMaps(n,r.maps),t.push(r)}}),this.adjust()}unwatch(e){e.traverse(e=>{e.removeEventListener(`childadded`,this.add),e.removeEventListener(`childremoved`,this.remove);let t=this.owners.get(e);t&&(this.release(t),this.owners.delete(e))}),this.adjust()}get stats(){return{activeBytes:this.active,pendingBytes:this.pending,idleBytes:this.cache.size,budgetBytes:this.limit,pressure:this.pressured}}}((cS()?128:192)*1024*1024,lS),hS=typeof location<`u`&&new URLSearchParams(location.search).has(`after`);typeof location<`u`&&(hS||function(e,t){let n=e.get(`look`);return n===null?t===`real`?`real`:`classic`:n===`real`?`real`:`classic`}(new URLSearchParams(location.search),function(){try{return localStorage.getItem(`terminus.look`)}catch{return null}}()));var gS=[.55,1.2,2.2,3.8,6.2,9.8,15.5,25,42,72],_S={low:{pixelRatio:1,pixelBudget:1e6,minScale:.5,enhanced:!1,bloom:!0,ssrSteps:gS,wet:1,shadowScale:1,effects:{detail:.5,lights:0,reflections:`env`}},mid:{pixelRatio:1.5,pixelBudget:175e4,minScale:.6,enhanced:!0,bloom:!0,ssrSteps:gS,wet:1,shadowScale:1,effects:{detail:1,lights:2,reflections:`ssr`}},max:{pixelRatio:2,pixelBudget:6e6,minScale:.7,enhanced:!0,bloom:!0,ssrSteps:[.4,.8,1.3,1.9,2.7,3.8,5.2,7,9.4,12.6,16.8,22.5,30,40,54,72],wet:1,shadowScale:2,effects:{detail:2,lights:6,reflections:`ssr-fine`}}},vS={tier:`mid`,source:`auto`,gpu:``,targetScale:cS()?.5:1,...structuredClone(_S.mid),pick(e,t,n=e){return this.tier===`max`?t:this.tier===`low`?n:e}},yS=[26,17,10,0];{let e=vS.tier,t=e===`max`?0:e===`mid`?1:2;yS[Math.min(yS.length-1,t+0)]}var bS=()=>`/asi-tricky-terminus/people/`,xS=new uS;async function SS(e){let t=function(e,t,n,r,i){n?.throwIfAborted();let a=new AbortController,o=e.acquire(t,()=>r(a.signal),e=>{a.abort()});return n?{value:new Promise((e,t)=>{let r=()=>{o.release(),t(n.reason)};n.addEventListener(`abort`,r,{once:!0}),o.value.then(t=>{n.removeEventListener(`abort`,r),e(t)},e=>{n.removeEventListener(`abort`,r),t(e)})}),release:o.release}:o}(xS,`bodies`,e,async e=>{let t=await fetch(bS()+`bodies.bin`,{signal:e});if(!t.ok)throw Error(`HTTP ${t.status}`);return function(e){let t=new DataView(e);if(t.getUint32(0,!1)!==0x43525744)throw Error(`Unexpected people file.`);let n=t.getUint32(4,!0),r=8+n,i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),a=t=>{let n=i.lods[t],a=n.vertices,o=new Int16Array(e,r+n.normal,a*2),s=new Float32Array(a*3),c=new Int16Array(e,r+n.position,a*3),l=new Float32Array(a*3),u=new Uint16Array(e,r+n.uv,a*2),d=new Float32Array(a*2);for(let e=0;e<a;e++){let t=o[e*2]/32767,n=o[e*2+1]/32767,r=1-Math.abs(t)-Math.abs(n);r<0&&([t,n]=[(1-Math.abs(n))*(t<0?-1:1),(1-Math.abs(t))*(n<0?-1:1)]);let i=Math.hypot(t,n,r),a=e*3,f=e*2;s[a]=t/i,s[a+1]=n/i,s[a+2]=r/i,l[a]=c[a]/16e3,l[a+1]=c[a+1]/16e3,l[a+2]=c[a+2]/16e3,d[f]=u[f]/65535,d[f+1]=u[f+1]/65535}return{triangles:n.triangles,bases:n.bases,normal:s,position:l,uv:d,skin:new Uint8Array(e,r+n.skin,a*4),color:n.color===void 0?void 0:new Uint8Array(e,r+n.color,a*4),index:new Uint16Array(e,r+n.index,n.triangles*3*i.people.length)}};return{people:i.people,near:a(`near`),mid:a(`mid`)}}(await t.arrayBuffer())});try{let e=await t.value,n=new Set;for(let t of[e.near,e.mid])for(let e of Object.values(t))ArrayBuffer.isView(e)&&n.add(e.buffer);let r=0;for(let e of n)r+=e.byteLength;let i=mS.hold(n);return{bodies:e,release(){i(),t.release(r)}}}catch(e){throw t.release(),e}}async function CS(e,t){let{bodies:{people:n,near:r},release:i}=await SS(t);try{let t=n.indexOf(e);if(t<0)throw Error(`Unknown character: ${e}`);let i=r.bases[t],a=r.bases[t+1]??r.position.length/3,o=a-i,s=new Uint16Array(o*4),c=new Float32Array(o*4);for(let e=0;e<o;e++){let t=(i+e)*4,n=r.skin[t+2]/255;s.set([r.skin[t],r.skin[t+1],0,0],e*4),c.set([1-n,n,0,0],e*4)}return new fo().setAttribute(`position`,new wa(r.position.slice(i*3,a*3),3)).setAttribute(`normal`,new wa(r.normal.slice(i*3,a*3),3)).setAttribute(`uv`,new wa(r.uv.slice(i*2,a*2),2)).setAttribute(`skinIndex`,new wa(s,4)).setAttribute(`skinWeight`,new wa(c,4)).setIndex(new wa(r.index.slice(t*r.triangles*3,(t+1)*r.triangles*3),1))}finally{i()}}var wS={x:1.89,z:10,broth:1.509,rim:1.558},TS=.36,ES={x:1.22,z:9.875,yaw:Math.PI/2},eC={x:-2.53,z:9.98},tC={x:-2.53,z:9.48},nC={hips:0,chest:1,head:2,armL:3,foreL:4,armR:5,foreR:6,thighL:7,shinL:8,footL:9,thighR:10,shinR:11,footR:12,right:13,left:14,phone:15,umbrella:16,ground:17,cup:18,sticks:19},rC=new V(0,.93,0),iC=new V(0,1.08,0),aC=new V(0,1.47,0),oC=e=>new V(e*.185,1.4,0),sC=e=>new V(e*.215,1.13,0),cC=e=>new V(e*.225,.87,.015),lC=e=>new V(e*.09,.9,0),uC=e=>new V(e*.095,.49,.008),dC=e=>new V(e*.095,.09,0),fC=Math.PI*2,J=(e,t=0)=>Math.sin((e+t)*fC),pC=new vr,mC=(e,t=0)=>new H().makeRotationFromEuler(pC.set(e[t],e[t+1],e[t+2],`YXZ`)),hC=e=>e*e*(3-2*e);function Y(e,t,n,r,i){return e<t||e>=i?0:e<n?hC((e-t)/(n-t)):e<r?1:1-hC((e-r)/(i-r))}function gC(e,t){let n=e.clone().normalize().negate(),r=n.clone().cross(t);return r.lengthSq()<1e-6&&r.set(1,0,0),r.normalize(),new H().makeBasis(r,n,r.clone().cross(n))}var _C=new V(0,0,1),vC=new H().makeBasis(new V(0,-.61,-.79),new V(0,-.79,.61),new V(-1,0,0)).setPosition(.187,.775,.04);function yC(e,t,n,r,i,a,o,s){let c=o[0].distanceTo(o[1]),l=o[1].distanceTo(o[2]),u=i.clone().sub(r),d=fn.clamp(u.length(),Math.abs(c-l)+.02,(c+l)*s);u.normalize();let f=a.clone().addScaledVector(u,-a.dot(u)).normalize(),p=fn.clamp((c*c+d*d-l*l)/(2*c*d),-1,1),m=r.clone().addScaledVector(u,c*p).addScaledVector(f,c*Math.sqrt(1-p*p)),h=r.clone().addScaledVector(u,d),g=a.z>0?f:f.clone().negate(),_=gC(m.clone().sub(r),g).multiply(gC(o[1].clone().sub(o[0]),_C).transpose()),v=gC(h.clone().sub(m),g).multiply(gC(o[2].clone().sub(o[1]),_C).transpose());return e[t]=new H().makeTranslation(r).multiply(_).multiply(new H().makeTranslation(o[0].clone().negate())),e[n]=new H().makeTranslation(m).multiply(v).multiply(new H().makeTranslation(o[1].clone().negate())),h}var bC=(e,t)=>e.multiply(new H().makeTranslation(t.clone().negate()));function xC(e,t,n){let r=(e%1+1)%1;if(r<.6){let e=r/.6;return{z:t*(1-2*e),y:e>.72?(e-.72)*.2:0,pitch:e<.12?-.3*(1-e/.12):e>.7?(e-.7)*2.1:0}}let i=(r-.6)/.4;return{z:-t+2*t*hC(i),y:.056*(1-i)+n*Math.sin(Math.PI*i),pitch:.63*(1-i)**2-.3*i**2}}function SC({reach:e=.4,lift:t=.09,lean:n=.05,swing:r=.2,stoop:i=0}={},a=()=>({})){return{frames:24,stride:2*e/.6,pose(o){let s=xC(o,e,t),c=xC(o+.5,e,t),l=Math.cos((o-.02)*fC);return{hips:[.018*J(o,.02),-.028-e*.035+.016*Math.cos(o*2*fC+2.2),0,n,-.1*l,.025*J(o)],chest:[i+.02,.17*l,0],head:[-n*.6-i*.7,-.07*l,0],handL:[.24,.9+.02*Math.abs(l),.05-r*l],handR:[-.24,.9+.02*Math.abs(l),.05+r*l],footL:[.075,.09+s.y,s.z,s.pitch,.08],footR:[-.075,.09+c.y,c.z,c.pitch,-.08],umbrella:`down`,...a(o)}}}}var CC={handR:[-.13,1.17,.23],elbowR:[-.5,-1,-.35],umbrella:`up`},wC=(e,t=.012)=>({hips:[t*J(e),-.012+.003*J(e*2),0,0,0,.012*J(e)],chest:[.025+.012*J(e*2),.03*J(e,.1),0]}),TC={footL:[.1,.09,.03,0,.22],footR:[-.1,.09,-.01,0,-.2]},EC=(e,t)=>({frames:32,seconds:e,pose:e=>({...wC(e),...TC,umbrella:`down`,...t(e)})}),ew=(e,t,n,r)=>({frames:32,seconds:e,pose:e=>({hips:[0,t+.1-.93+.003*J(e*2),-.02,-.04,0,.01*J(e)],chest:[.13+.015*J(e*2),.02*J(e),0],footL:[.13,.09+n,.3,0,.16],footR:[-.12,.09+n,.26,0,-.18],kneeL:[.25,.4,1],kneeR:[-.25,.4,1],umbrella:`none`,bags:`down`,ground:[.5,0,-.2],...r(e)})}),tw=(e,t)=>({frames:32,seconds:e,pose:e=>({hips:[0,-.4+.003*J(e*2),-.02,-.14,0,.008*J(e)],chest:[-.02+.015*J(e*2),.02*J(e),0],footL:[.13,.09,.52,0,.2],footR:[-.12,.09,.47,0,-.22],kneeL:[.2,.6,1],kneeR:[-.2,.6,1],umbrella:`none`,bags:`down`,ground:[.44,0,.72],handL:[.17,1.05,.29],elbowL:[.8,-1,-.5],handR:[-.17,1.05,.28],elbowR:[-.8,-1,-.5],...t(e)})}),nw=e=>{let t=.035+.075*Math.abs(J(e*4));return{handL:[t,1.24,.3],elbowL:[.9,-.8,-.3],rollL:-.6,handR:[-t,1.25,.3],elbowR:[-.9,-.8,-.3]}},rw={walk:SC(),walkUmbrella:SC({swing:.15},e=>({...CC,handR:[-.13,1.17+.008*J(e*2),.23]})),panic:SC({reach:.5,lift:.15,lean:.13,swing:.24},e=>{let t=J(e*2);return{chest:[.1,.16*Math.cos(e*fC),.06*t],head:[-.12,.26*J(e,.15),.08*t],handL:[.27+.07*t,1.67+.08*Math.cos(e*2*fC),.17+.05*t],handR:[-.27-.07*t,1.67-.08*Math.cos(e*2*fC),.17-.05*t],elbowL:[.65,-.2,-.45],elbowR:[-.65,-.2,-.45],umbrella:`none`}}),shuffle:SC({reach:.24,lift:.05,lean:.09,swing:.09,stoop:.14}),shuffleUmbrella:SC({reach:.24,lift:.05,lean:.09,swing:.07,stoop:.14},()=>CC),haul:SC({reach:.37,lean:.09},()=>({handL:[.3,.89,-.22],elbowL:[.4,0,-1],ground:[.36,0,-.5]})),haulUmbrella:SC({reach:.37,lean:.09},()=>({...CC,handL:[.3,.89,-.22],elbowL:[.4,0,-1],ground:[.36,0,-.5]})),wait:EC(7,e=>({head:[.02,.3*J(e)**3,0],ground:[.36,0,-.12]})),waitUmbrella:EC(7,e=>({...CC,head:[.02,.3*J(e)**3,0],ground:[.36,0,-.12]})),phone:EC(6,e=>({chest:[.07,.02*J(e),0],head:[.36,.1+.04*J(e),0],phone:!0,bags:`down`,handL:[.1,1.19+.006*J(e*3),.27],elbowL:[.5,-1,-.4],rollL:-1.1,ground:[.36,0,-.12],footL:[.12,.09,.06,0,.35]})),photo:EC(8,e=>({hips:[0,-.01,-.02,-.04,0,0],chest:[-.1+.015*J(e),.05*J(e,.2),0],head:[-.16+.02*J(e),.04*J(e,.2),0],phone:!0,bags:`down`,umbrella:`none`,handL:[.1,1.5+.006*J(e*2),.3],elbowL:[.7,-1,-.1],rollL:-1.2,handR:[-.11,1.49+.006*J(e*2),.3],elbowR:[-.7,-1,-.1],ground:[.36,0,-.12],footL:[.13,.09,.1,0,.15],footR:[-.12,.09,-.08,0,-.25]})),talk:EC(5,e=>({head:[.05*J(e*2),.08*J(e),.05*J(e,.3)],handL:[.2,1.08+.1*Y(e,.1,.2,.42,.55),.16+.16*Y(e,.1,.2,.42,.55)],elbowL:[.8,-1,-.6],handR:[-.23,.9+.22*Y(e,.55,.65,.8,.92),.05+.22*Y(e,.55,.65,.8,.92)],ground:[.36,0,-.12]})),eat:ew(6,.74,.28,e=>{let t=(e=>Y(e,.18,.43,.55,.82))(e),n=Math.sin(t*Math.PI);return{chest:[.33+.08*t,0,0],head:[.22-.12*t,0,0],palmL:[.204,1.06,.55],elbowL:[.85,-.7,-.4],palmR:[-.157-.012*t,1.225+.14*t+.057*n,.49-.135*t],elbowR:[-1,-.8,-.3]}}),counterSip:ew(8,.74,.28,e=>{let t=(e=>Y(e,.19,.42,.57,.78))(e),n=Math.sin(t*Math.PI),r=1.078+.306*t+.051*n,i=.57-.303*t;return{chest:[.32-.04*t,0,0],head:[.18-.24*t,0,0],palmR:[-.063,r,i],palmL:[.063,r,i],elbowL:[.8,-.8,-.4],elbowR:[-.8,-.8,-.4]}}),sip:ew(8,.74,.28,e=>{let t=Y(e,.3,.42,.52,.64);return{head:[.08-.16*t,.22*J(e,.4)*(1-t),0],cup:!0,right:[-.75*t,0,0],handL:[.17,1.15,.28],elbowL:[.8,-1,-.3],handR:[-.15+.1*t,1.17+.22*t,.31-.1*t],elbowR:[-.9,-.9,-.3]}}),unwind:tw(9,e=>{let t=Y(e,.34,.45,.54,.66);return{head:[.12-.1*t,.2*J(e,.45)*(1-t),0],cup:!0,right:[-.75*t,0,0],handR:[-.17+.1*t,1.1+.28*t,.3-.06*t],elbowR:[-.9,-.9,-.3]}}),chat:tw(7,e=>{let t=Y(e,.08,.18,.4,.52),n=Y(e,.5,.6,.78,.9);return{head:[.12+.06*J(e*2),.1*J(e),.05*J(e,.3)],chest:[.04,.05*J(e),0],handL:[.2+.05*t,1.05+.16*t,.29+.06*t],handR:[-.2-.04*n,1.05+.2*n,.28+.07*n]}}),vigil:tw(1.8,e=>{let t=Y(e,.12,.34,.41,.77);return{chest:[.115,.02*J(e),0],head:[.44-.06*t,.09,0],phone:!0,handL:[.056,1.165+.016*t,.32],elbowL:[.6,-1,-.4],rollL:-1.5,handR:[-.06,1.13+.11*t,.31],elbowR:[-.55,-1,-.4]}}),listen:tw(5,e=>({chest:[-.05,0,0],head:[-.19+.018*J(e),0,0],phone:!0,handL:[.09,1.01,.28],elbowL:[.6,-1,-.4],rollL:-1.06})),scroll:tw(6,e=>({chest:[.05,.02*J(e),0],head:[.42,.08+.04*J(e),0],phone:!0,handL:[.08,1.14+.006*J(e*3),.29],elbowL:[.6,-1,-.4],rollL:-1.5})),pachinko:ew(7,.643,.2,e=>{let t=Y(e,.56,.63,.7,.78),n=Y(e,.84,.89,.93,.99);return{chest:[.1-.07*n,.02*J(e),0],head:[.04+.34*t-.1*n,-.1*t+.03*J(e*2),0],handL:[.295,.985+.006*J(e*5),.2],elbowL:[1,-.6,-.5],handR:[-.12+.05*t,1.15+.02*t,.29+.02*t],elbowR:[-1,-.7,-.3]}}),arcade:EC(5,e=>{let t=Y(e,.3,.38,.62,.7),n=Math.max(0,J(e*11))*(.5+.5*t);return{hips:[.02*J(e)+.015*t*J(e*4),-.02-.02*t,0,.03+.03*t,0,.02*J(e*2)],chest:[.1+.07*t,.05*J(e*2),.03*t*J(e*4)],head:[.24-.04*t,.03*J(e*2),0],handL:[.17+.018*J(e*6),1.09,.31+.014*J(e*5,.25)],elbowL:[.9,-1,-.5],handR:[-.09+.012*J(e*3),1.055+.016*n,.32],elbowR:[-.9,-1,-.5],footL:[.13,.09,.06,0,.2],footR:[-.13,.09,-.05,0,-.25],umbrella:`none`,bags:`down`,ground:[.5,0,-.35]}}),drink:EC(8,e=>{let t=Y(e,.3,.4,.5,.62);return{head:[-.12*t,.25*J(e,.4)*(1-t),0],cup:!0,bags:`down`,umbrella:`none`,right:[-.75*t,0,0],handR:[-.16+.08*t,1.13+.26*t,.27-.05*t],elbowR:[-.6,-1,-.4],ground:[.45,0,-.2]}}),rail:EC(11,e=>({hips:[.03+.008*J(e),-.035+.003*J(e*2),-.05,.08,0,.03],chest:[.24+.012*J(e*2),.03*J(e),0],head:[-.12+.1*Y(e,.55,.65,.8,.92),.24*J(e)**3,.03],umbrella:`none`,bags:`down`,palmL:[.13,1.15,.62],elbowL:[1,-.7,.1],palmR:[-.1,1.15,.64],elbowR:[-1,-.7,.1],footL:[.09,.09,-.02,0,.12],footR:[-.13,.09,.16,0,-.3],ground:[-.46,0,-.2]})),watch:EC(7,e=>({head:[-.04,.16*J(e),.04],bags:`down`,umbrella:`none`,handL:[-.11,1.17,.2],elbowL:[.9,-.8,.1],handR:[.12,1.12,.19],elbowR:[-.9,-.8,.1],ground:[.45,0,-.2]})),dance:{frames:32,seconds:1.9,pose:e=>({hips:[.055*J(e),-.05-.03*Math.cos(e*2*fC),0,.03,.2*J(e,.1),.06*J(e)],chest:[.05,-.16*J(e,.1),-.07*J(e)],head:[.1*Math.cos(e*2*fC),.1*J(e),.08*J(e)],handL:[.27,1.24+.1*J(e),.23],elbowL:[1,-.5,-.3],handR:[-.27,1.24-.1*J(e),.23],elbowR:[-1,-.5,-.3],footL:[.13,.09+.03*Math.max(0,J(e)),.03,0,.2],footR:[-.13,.09+.03*Math.max(0,-J(e)),0,0,-.2],umbrella:`none`,bags:`down`,ground:[.5,0,-.3]})},throw:EC(6,e=>{let t=Y(e,.3,.42,.46,.5),n=Y(e,.46,.5,.56,.7);return{hips:[0,-.02,.05*n,.05*n,-.35,0],chest:[.04+.1*n,0,0],head:[0,.3,0],bags:`down`,umbrella:`none`,handR:[-.2,1.28+.16*t+.1*n,.24-.1*t+.3*n],elbowR:[-.6,-.7,.1],footL:[.1,.09,-.14,0,.3],footR:[-.08,.09,.16,0,0],ground:[.5,0,-.3]}}),greet:EC(5,e=>{let t=Y(e,.06,.16,.4,.54);return{head:[.16*Y(e,.1,.18,.24,.34),0,0],handR:[-.27,.9+.42*t,.05+.2*t],elbowR:[-.8,-1,-.4],right:[-.2,0,0],umbrella:`none`}}),sign:EC(7,e=>{let t=Y(e,.08,.18,.62,.74),n=Y(e,.78,.85,.9,.97);return{chest:[.12,0,0],head:[.3,.1*n,0],umbrella:`none`,bags:`down`,handR:[-.1+.05*t*J(e*9)+.06*t,1.13,.31+.01*t*J(e*18)],elbowR:[-1,-.8,-.4],handL:[.17-.1*n,1.12+.03*n,.31],elbowL:[.9,-.9,-.4]}}),tokens:EC(6,e=>{let t=Y(e*4%1,.1,.45,.6,.95);return{chest:[.12,0,0],head:[.36-.3*Y(e,.8,.86,.92,.98),.08*t,0],umbrella:`none`,bags:`down`,handR:[-.17+.15*t,1.135+.02*(1-t),.32],elbowR:[-1,-.8,-.4],handL:[.17,1.13,.3],elbowL:[.9,-.9,-.4]}}),ladle:EC(7,e=>{let t=(e=>Y(e,.48,.64,.75,.94))(e),n=1-t,r=ES.z-wS.z+.081*n*J(e),i=wS.broth-.2-.023+.176*t,a=wS.x-ES.x-.044+.046*n*J(e,.25);return{chest:[.12,-.08,0],head:[.27-.13*t,-.1,0],umbrella:`none`,right:[-.8,0,0],palmR:[r,i+TS*Math.cos(-.8)+.02*Math.sin(-.8),a+TS*Math.sin(-.8)-.02*Math.cos(-.8)],elbowR:[-1,-.6,-.3],palmL:[.204,1.12,.153],elbowL:[.8,-1,-.4]}}),pour:EC(8,e=>{let t=(e=>Y(e,.19,.32,.52,.65))(e),n=Y(e,.67,.79,.86,.99);return{chest:[.16,0,0],head:[.31-.1*t,-.06,0],umbrella:`none`,right:[.72*t,.91,0],palmR:[-.189,1.18+.21*t,.29+.064*t],elbowR:[-1,-.7,-.3],palmL:[eC.x-tC.x+.127+.15*n,1.013,eC.z-tC.z-.034],elbowL:[.94,-.75,-.3]}}),flip:EC(4,e=>{let t=Math.abs(J(e*2));return{chest:[.13,0,0],head:[.26+.09*t,.05*J(e),0],umbrella:`none`,handL:[.15,1.04,.33],elbowL:[.8,-1,-.4],handR:[-.13,1.07+.06*t,.3+.09*J(e*4)],elbowR:[-.8,-1,-.4]}}),fold:EC(6,e=>{let t=Y(e,.1,.3,.4,.6),n=Y(e,.66,.72,.76,.82)+Y(e,.82,.88,.92,.98);return{chest:[.12,0,0],head:[.3,.04*J(e),0],umbrella:`none`,handL:[.17,1.06,.3],elbowL:[.9,-.9,-.3],handR:[-.17+.2*t,1.12+.12*t+.05*n,.31],elbowR:[-.9,-.9,-.3]}}),shake:EC(6,e=>{let t=Y(e,.04,.1,.55,.62),n=Y(e,.68,.76,.9,.97),r=J(e*18)*t;return{chest:[.03,.08*t,0],head:[.1*n,-.12*t,0],umbrella:`none`,right:[.4*t+1.7*n,0,.3*t],handR:[-.13,1.16+.16*t+.1*n+.035*r,.27+.05*r],elbowR:[-1,-.6,-.3],handL:[.05+.12*(1-t),1.08+.24*t,.27+.05*r],elbowL:[1,-.6,-.3]}}),polish:EC(5,e=>({chest:[.05,0,0],head:[.22*Y(e,0,.1,.5,.6),.35*Y(e,.55,.65,.9,.99),0],umbrella:`none`,cup:!0,handR:[-.08,1.15,.26],elbowR:[-1,-.7,-.3],handL:[.04+.025*J(e*5),1.19+.02*J(e*5,.25),.27],elbowL:[1,-.7,-.3]})),thread:EC(8,e=>{let t=Y(e,.15,.3,.4,.55)+Y(e,.55,.68,.76,.9);return{chest:[.12,.1,0],head:[.22,.16,0],umbrella:`none`,left:[0,.3,0],handL:[.21,1.16,.26],elbowL:[1,-.7,-.3],handR:[-.1+.14*t,1.18+.08*t,.33],elbowR:[-1,-.7,-.3]}}),bend:EC(8,e=>{let t=Y(e,.5,.6,.82,.92);return{chest:[.14-.14*t,0,0],head:[.3-.36*t,-.12*t,0],umbrella:`none`,right:[.12*J(e*2)*(1-t),.5*J(e)*t,-.3*(1-t)],handR:[-.14-.06*t,1.14+.2*t,.33],elbowR:[-1,-.8,-.3],handL:[.09+.09*t,1.14-.06*t,.33],elbowL:[1,-.8,-.3]}}),browse:EC(6,e=>({head:[.1+.12*J(e),.2*J(e,.2),0],handR:[-.2,.9+.3*Y(e,.3,.42,.6,.75),.05+.3*Y(e,.3,.42,.6,.75)],ground:[.36,0,-.12]})),knead:EC(5,e=>{let t=Math.max(0,J(e*4))*(1-Y(e,.72,.78,.94,.99)),n=Y(e,.74,.8,.92,.98),r=n*J(e*14);return{hips:[.01*J(e*4),-.03-.02*t,.03*t,.06+.05*t,0,0],chest:[.2+.1*t,.1*n,0],head:[.3-.06*n,.12*n,0],umbrella:`none`,bags:`down`,palmL:[.075,1.06-.025*t,.36+.11*t],elbowL:[.9,-.5,-.4],palmR:[-.07-.16*n+.03*r,1.06-.02*t+.17*n,.37+.11*t*(1-n)+.05*n],elbowR:[-.9,-.5,-.4]}}),oven:EC(6,e=>{let t=Y(e,.16,.34,.56,.8),n=.78-.16*t;return{hips:[0,-.04-.05*t,.02,.1+.1*t,0,0],chest:[.38+.1*t,.04*J(e,.3),0],head:[.26-.14*t,.06*J(e,.2),0],umbrella:`none`,bags:`down`,palmL:[.08,n,.34+.17*t],elbowL:[.6,-.35,-.35],palmR:[-.08,n,.34+.17*t],elbowR:[-.6,-.35,-.35]}}),applaud:EC(2.4,e=>({...nw(e),head:[-.06,.1*J(e),.03*J(e*2)],umbrella:`none`,bags:`down`,ground:[.36,0,-.12]})),applaudSeated:tw(2.4,e=>({...nw(e),head:[-.04,.1*J(e),.03*J(e*2)]})),scan:EC(6,e=>{let t=J(e);return{chest:[.06,.08*t,0],head:[.14,.22*t,0],umbrella:`none`,bags:`down`,handL:[.18,1.14,.28],elbowL:[.8,-1,-.4],handR:[-.16+.1*t,1.18+.04*J(e*2),.34],elbowR:[-.9,-.8,-.4]}}),calibrate:EC(7,e=>{let t=Y(e,.12,.24,.58,.72),n=Math.max(0,J(e*7))*t;return{chest:[.1,.04*J(e),0],head:[.22-.08*t,.1*J(e,.25),0],umbrella:`none`,bags:`down`,handL:[.16-.03*t,1.12+.03*t,.31],elbowL:[.9,-.9,-.4],handR:[-.14+.06*t,1.12+.04*n,.32],elbowR:[-.9,-.9,-.4]}}),sweep:EC(3.2,e=>{let t=J(e);return{hips:[.02*t,-.03,0,.05,.1*t,0],chest:[.2,.16*t,0],head:[.22,-.08*t,0],umbrella:`none`,right:[-.42-.1*t,.5*t,.12+.3*t],handR:[-.12+.08*t,.98,.32],elbowR:[-1,-.7,-.4],handL:[.04+.1*t,1.2,.3],elbowL:[1,-.6,-.3],footL:[.13,.09,.12,0,.2],footR:[-.12,.09,-.08,0,-.25]}}),direct:EC(4.4,e=>{let t=J(e*2),n=Y(e,.52,.6,.86,.95);return{chest:[.02,.06*t,0],head:[-.02,.28*J(e),0],umbrella:`none`,bags:`down`,right:[.1,0,.5*t],handR:[-.34+.13*t*(1-n),1.3-.3*n,.26-.12*n],elbowR:[-1,-.8,-.4],handL:[.22,.92+.5*n,.06+.34*n],elbowL:[.7,-1,-.4]}}),note:EC(6,e=>{let t=Y(e,.1,.2,.66,.76);return{chest:[.08,0,0],head:[.12+.22*t,.05*J(e),0],umbrella:`none`,left:[.75,.2,-1.45],handL:[.13,1.12,.27],elbowL:[.8,-1,-.4],handR:[-.02+.03*t*J(e*9),1+.17*t,.2+.14*t],elbowR:[-1,-.8,-.4]}}),type:ew(6,.5,0,e=>{let t=Y(e,.62,.7,.84,.93),n=t=>.012*Math.abs(J(e*9,t));return{chest:[.17-.13*t,.03*J(e),0],head:[.1-.16*t,.05*J(e,.3),.05*t],handL:[.11,.99+n(0),.36],elbowL:[.8,-1,-.6],handR:[-.11-.06*t,.99+n(.3)+.2*t,.36-.1*t],elbowR:[-.8,-1,-.6]}}),rave:{frames:64,seconds:3.84,pose:e=>{let t=Math.abs(J(e*4)),n=Y(e,.02,.1,.4,.48),r=Y(e,.3,.38,.9,.98),i=Math.cos(e*8*fC);return{hips:[.07*J(e*2),-.11+.1*t,.02,.05,.28*J(e),.07*J(e*2)],chest:[.12+.09*i,-.22*J(e),-.09*J(e*2)],head:[.16*i,.2*J(e),.1*J(e*2)],handL:[.3+.1*n,1.1+.72*n+.05*i,.34-.22*n],elbowL:[1,-.5+n*.4,-.3],handR:[-.3-.1*r,1.1+.74*r-.05*i,.34-.22*r],elbowR:[-1,-.5+r*.4,-.3],footL:[.19,.09+.09*Math.max(0,J(e*2)),.06,0,.3],footR:[-.19,.09+.09*Math.max(0,-J(e*2)),0,0,-.3],umbrella:`none`,bags:`down`,ground:[.5,0,-.3]}}}},iw={},aw=0;for(let e of Object.keys(rw)){let t=rw[e];iw[e]={row:aw,frames:t.frames,seconds:t.seconds??1,stride:t.stride??0},aw+=t.frames+1}aw+8,[0xb63847,0xc06437,0xc2954a,0x99a03a,6661191,3512651,3975830,3705721,0x98a7b1,4289448,4675772,7694747,9195698,9913758,0xc3548b,0xad385d].map(e=>new U(e));function ow(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function sw(e,t=`|`){return e.map(e=>tT(e)).join(t)}function cw(e,t){return typeof t==`bigint`?t.toString():t}var lw=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function uw(e){return new lw(e)}function dw(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function fw(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function pw(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function mw(e){return pw(e._zod.def)??e._zod.def.shape}function hw(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return fw(this,t,e),e},enumerable:!0,configurable:!0})}function gw(e,t,n){t in e?fw(e,t,n):e[t]=n}function _w(e,t,n,r){let i=mw(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?hw(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):gw(e,a,r?r(n.value,a):n.value))}}function vw(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function yw(e){return JSON.stringify(e)}var bw=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function xw(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var Sw=uw(()=>{if(oE.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function Cw(e){if(xw(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return xw(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function ww(e){return Cw(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var Tw=new Set([`string`,`number`,`symbol`]);function Ew(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function eT(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function X(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function tT(e){return typeof e==`bigint`?e.toString()+`n`:typeof e==`string`?`"${e}"`:`${e}`}var nT={safeint:[-(2**53-1),2**53-1],int32:[-0x80000000,0x7fffffff],uint32:[0,0xffffffff],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},rT={int64:[BigInt(`-9223372036854775808`),BigInt(`9223372036854775807`)],uint64:[BigInt(0),BigInt(`18446744073709551615`)]};function iT(e,t){let n=mw(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function aT(e,t){let n={};return _w(n,e,Reflect.ownKeys(mw(e))),function(e,t){for(let n of Reflect.ownKeys(t)){let r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?hw(e,n,()=>t[n]):gw(e,n,r.value))}}(n,t),n}function oT(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(iT(t,n)):void 0,o={};return _w(o,t,Reflect.ownKeys(mw(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),eT(t,vw(t._zod.def,{shape:o,checks:[]}))}function sT(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function cT(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function lT(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function uT(e){return typeof e==`string`?e:e?.message}function dT(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function fT(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function pT(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:uT(e.inst?._zod.def?.error?.(e))??uT(a?.(e))??uT(t?.error?.(e))??uT(n.customError?.(e))??uT(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}var mT=/[\uD800-\uDBFF]/;function hT(e){let t=e.length;if(!mT.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function gT(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function _T(e){let t=typeof e;switch(t){case`number`:return Number.isNaN(e)?`nan`:`number`;case`object`:if(e===null)return`null`;if(Array.isArray(e))return`array`;if(e&&Object.getPrototypeOf(e)!==Object.prototype&&`constructor`in e&&e.constructor)return e.constructor.name}return t}function vT(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function yT(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function bT(e,t,n){return yT(e,t,n,!1)}function xT(e,t){for(let n in e){let r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return yT(this,n,r(this))},set(e){yT(this,n,e)}})}return t}function ST(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:yT(this,t,n.bind(this))},set(e){yT(this,t,e)}})}var CT,wT=!1,TT={configurable:!0,get(){wT=!0}};function ET(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&CT!==e._zod?CT=void 0:(CT=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,TT);let e=wT;wT=!1;try{let r=n(this);return wT?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),wT||=e,r}catch(n){throw delete this[t],wT||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}var eE=`~constantCatch`,tE,nE={value:void 0,enumerable:!1},rE=`captureStackTrace`in Error?Error:null;function Z(e,t,n,r){function i(e){this.def=e,this.constr=u,this.traits=new Set}i.prototype={};let a=n,o=a&&new WeakSet;function s(n,r){if(!n._zod){nE.value=new i(r);try{Object.defineProperty(n,"_zod",nE)}finally{nE.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),o){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;o.has(i)||(o.add(i),function(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):ST(e,n,r.value)}}(i,a))}let s=u.prototype;for(let e in s)Object.prototype.hasOwnProperty.call(s,e)&&(e in n||(n[e]=s[e].bind(n)))}let c=r?.Parent??Object;class l extends c{}function u(e){let t=r?.Parent?function(e){let t=rE;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return rE=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}(l):this;s(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(l,"name",{value:e}),Object.defineProperty(u,"init",{value:s}),Object.defineProperty(u,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(u,"name",{value:e}),u}var iE=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},aE=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(tE=globalThis).__zod_globalConfig??(tE.__zod_globalConfig={});var oE=globalThis.__zod_globalConfig;function sE(e){return e&&Object.assign(oE,e),oE}var cE={get:function(){let e=this._zod;return e.message??=JSON.stringify(e.def,cw,2),e.message},set:function(e){this._zod.message=e},enumerable:!0,configurable:!0},lE={value:void 0,enumerable:!1},uE=new WeakSet([Object.prototype,Error.prototype]),dE=Z(`$ZodError`,(e,t)=>{e.name=`$ZodError`,lE.value=t,Object.defineProperty(e,"issues",lE),lE.value=void 0,Object.defineProperty(e,"message",cE);let n=Object.getPrototypeOf(e);uE.has(n)||(uE.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))});function fE(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t===`__proto__`?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function pE(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?fE(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function mE(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i],o=i===e.length-1;if(n===`_errors`){o&&r._errors.push(t(a)),i++;continue}Object.prototype.hasOwnProperty.call(r,n)||Object.defineProperty(r,n,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let s=r[n];o&&s._errors.push(t(a)),r=s,i++}}}};return r(e),n}function hE(e,t){return{callee:t?.callee??e,Err:t?.Err}}var gE=e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new iE;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>pT(e,o,sE())));throw bw(n,a?.callee??t),n}return s.value};return t},_E=e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>pT(e,o,sE())));throw bw(n,a?.callee??t),n}return s.value};return t},vE=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new iE;return a.issues.length?yE(e,a.issues,i):{success:!0,data:a.value}};function yE(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>pT(e,n,sE()))),n=t=void 0),r},set error(e){r=e,n=t=void 0}}}var bE=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?yE(e,a.issues,i):{success:!0,data:a.value}},xE=Symbol.for(`zod.compile.invalid`),SE=Symbol.for(`zod.compile.fallback`),CE=((e,t,n)=>{let r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==xE)return!0;if(r.definite===!0&&n===void 0)return!1}return function(e,t,n){let r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun,a;if(i?(r[SE]=!0,a=i({value:t,issues:[]},r)):a=e._zod.run({value:t,issues:[]},r),a instanceof Promise)throw new iE;return a.issues.length===0}(e,t,n)}),wE=async(e,t,n)=>{let r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},TE=e=>{let t=gE(e),n=(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return t(e,r,o,hE(n,a))};return n},EE=e=>{let t=gE(e),n=(e,r,i,a)=>t(e,r,i,hE(n,a));return n},eD=e=>{let t=_E(e),n=async(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return await t(e,r,o,hE(n,a))};return n},tD=e=>{let t=_E(e),n=async(e,r,i,a)=>await t(e,r,i,hE(n,a));return n},nD=/^[cC][0-9a-z]{6,}$/,rD=/^[0-9a-z]+$/,iD=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,aD=/^[0-9a-vA-V]{20}$/,oD=/^[A-Za-z0-9]{27}$/,sD=/^[a-zA-Z0-9_-]{21}$/,cD=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,lD=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,uD=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,dD=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,fD=`^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`,pD=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,mD=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,hD=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,gD=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,_D=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,vD=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,yD=/^https?$/,bD=/^\+[1-9]\d{6,14}$/,xD=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,SD=function(e){return RegExp(`^${e}$`)}(xD);function CD(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}var wD=/^[\s\S]{0,}$/,TD=/^-?\d+(?:\.\d+)?$/,ED=/^[^A-Z]*$/,eO=/^[^a-z]*$/,tO=Z(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),nO=e=>{let t=e.value;return t!=null&&t.length!==void 0},rO={number:`number`,bigint:`bigint`,object:`date`},iO=Z(`$ZodCheckLessThan`,(e,t)=>{tO.init(e,t);let n=rO[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:rO[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),aO=Z(`$ZodCheckGreaterThan`,(e,t)=>{tO.init(e,t);let n=rO[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:rO[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),oO=Z(`$ZodCheckMultipleOf`,(e,t)=>{tO.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):function(e,t){let n=e/t,r=Math.round(n),i=4*2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),sO=Z(`$ZodCheckNumberFormat`,(e,t)=>{tO.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=nT[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),cO=Z(`$ZodCheckMaxLength`,(e,t)=>{var n;tO.init(e,t),(n=e._zod.def).when??(n.when=nO),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>t.maximum?hT(r):i)<=t.maximum)return;let a=gT(r);n.issues.push({origin:a,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),lO=Z(`$ZodCheckMinLength`,(e,t)=>{var n;tO.init(e,t),(n=e._zod.def).when??(n.when=nO),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?hT(r):i)>=t.minimum)return;let a=gT(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),uO=Z(`$ZodCheckLengthEquals`,(e,t)=>{var n;tO.init(e,t),(n=e._zod.def).when??(n.when=nO),e._zod.check=n=>{let r=n.value,i=r.length,a=typeof r==`string`&&i>=t.length&&i<=t.length*2?hT(r):i;if(a===t.length)return;let o=gT(r),s=a>t.length;n.issues.push({origin:o,...s?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),dO=Z(`$ZodCheckStringFormat`,(e,t)=>{var n,r;tO.init(e,t),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),fO=Z(`$ZodCheckRegex`,(e,t)=>{dO.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),pO=Z(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=ED,dO.init(e,t)}),mO=Z(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=eO,dO.init(e,t)}),hO=Z(`$ZodCheckIncludes`,(e,t)=>{tO.init(e,t);let n=Ew(t.includes);t.pattern=new RegExp(typeof t.position==`number`?`^.{${t.position},}${n}`:n),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),gO=Z(`$ZodCheckStartsWith`,(e,t)=>{tO.init(e,t);let n=RegExp(`^${Ew(t.prefix)}.*`);t.pattern??=n,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),_O=Z(`$ZodCheckEndsWith`,(e,t)=>{tO.init(e,t);let n=RegExp(`.*${Ew(t.suffix)}$`);t.pattern??=n,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),vO=Z(`$ZodCheckOverwrite`,(e,t)=>{tO.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}}),yO=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.content??[``];return new e(...Object.keys(this.closed),`return function (${this.args.join(`, `)}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}},bO={major:4,minor:6,patch:7},xO=Z(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=bO;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=sT(t),a;for(let o of n){if(o._zod.def.when){if(cT(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new iE;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(fT(t.issues,n,e),i||=sT(t,n))});else{if(t.issues.length===n)continue;fT(t.issues,n,e),i||=sT(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(sT(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new iE;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new iE;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return bT(this,`~standard`,wO(this))},set"~standard"(e){yT(this,`~standard`,e)}}),SO=(e,t)=>e.issues.length?{issues:e.issues.map(e=>pT(e,t,sE()))}:{value:e.value};async function CO(e,t){let n={async:!0};return SO(await e._zod.run({value:t,issues:[]},n),n)}function wO(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return SO(r,n)}catch{}return CO(e,t)},vendor:`zod`,version:1}}var TO=Z(`$ZodString`,(e,t)=>{xO.init(e,t),e._zod.pattern=t.pattern??wD,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),EO=Z(`$ZodStringFormat`,(e,t)=>{dO.init(e,t),TO.init(e,t)}),ek=Z(`$ZodGUID`,(e,t)=>{t.pattern??=lD,EO.init(e,t)}),tk=Z(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=uD(e)}else t.pattern??=uD();EO.init(e,t)}),nk=Z(`$ZodEmail`,(e,t)=>{t.pattern??=dD,EO.init(e,t)});function rk(e){try{return typeof URL<`u`&&typeof URL.canParse==`function`?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function ik(e,t){return!(`normalize`in t)&&!(`hostname`in t)&&!(`protocol`in t)?rk(e)||2:function(e,t){if(!t.normalize&&t.protocol?.source===yD.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<`u`){let t=URL;if(typeof t.parse==`function`)return t.parse(e)??2}return new URL(e)}catch{return 2}}(e,t)}var ak=/[\t\n\r]/g;function ok(e){return e.replace(ak,``)}function sk(e,t){return t.lastIndex=0,t.test(e.hostname)}function ck(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(`:`)?e.protocol.slice(0,-1):e.protocol)}var lk=Z(`$ZodURL`,(e,t)=>{EO.init(e,t),e._zod.check=n=>{try{let r=n.value.trim(),i=ik(r,t);if(i===1){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}if(i===2){n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=ok(r);return}t.hostname&&!sk(i,t.hostname)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!ck(i,t.protocol)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:ok(r)}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),uk=Z(`$ZodEmoji`,(e,t)=>{t.pattern??=new RegExp(fD,`u`),EO.init(e,t)}),dk=Z(`$ZodNanoID`,(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?sD:function(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}(t.length),EO.init(e,t)}),fk=Z(`$ZodCUID`,(e,t)=>{t.pattern??=nD,EO.init(e,t)}),pk=Z(`$ZodCUID2`,(e,t)=>{t.pattern??=rD,EO.init(e,t)}),mk=Z(`$ZodULID`,(e,t)=>{t.pattern??=iD,EO.init(e,t)}),hk=Z(`$ZodXID`,(e,t)=>{t.pattern??=aD,EO.init(e,t)}),gk=Z(`$ZodKSUID`,(e,t)=>{t.pattern??=oD,EO.init(e,t)}),_k=Z(`$ZodISODateTime`,(e,t)=>{t.pattern??=function(e){let t=[`Z`];e.offset&&t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let n=`${CD({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,r=e.local?`${n}|${CD({precision:e.precision})}`:n;return RegExp(`^${xD}T(?:${r})$`)}(t),EO.init(e,t)}),vk=Z(`$ZodISODate`,(e,t)=>{t.pattern??=SD,EO.init(e,t)}),yk=Z(`$ZodISOTime`,(e,t)=>{t.pattern??=function(e){return RegExp(`^${CD(e)}$`)}(t),EO.init(e,t)}),bk=Z(`$ZodISODuration`,(e,t)=>{t.pattern??=cD,EO.init(e,t)}),xk=Z(`$ZodIPv4`,(e,t)=>{t.pattern??=pD,EO.init(e,t)}),Sk=/^[0-9a-fA-F:.]+$/;function Ck(e){return Sk.test(e)?rk(`http://[${e}]`):!1}var wk=Z(`$ZodIPv6`,(e,t)=>{t.pattern??=mD,EO.init(e,t),e._zod.check=n=>{Ck(n.value)||n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}),Tk=Z(`$ZodCIDRv4`,(e,t)=>{t.pattern??=hD,EO.init(e,t)}),Ek=Z(`$ZodCIDRv6`,(e,t)=>{t.pattern??=gD,EO.init(e,t),e._zod.check=n=>{(function(e){let t=e.split(`/`);if(t.length!==2)return!1;let[n,r]=t;if(!r)return!1;let i=Number(r);return`${i}`!==r||i<0||i>128?!1:Ck(n)})(n.value)||n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}});function eA(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}var tA=/^[0-9a-zA-Z+/]*={0,2}$/,nA=Z(`$ZodBase64`,(e,t)=>{t.pattern??=tA,EO.init(e,t),e._zod.check=n=>{eA(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}}),rA=/^[A-Za-z0-9_-]*$/,iA=Z(`$ZodBase64URL`,(e,t)=>{t.pattern??=rA,EO.init(e,t),e._zod.check=n=>{(function(e){if(!rA.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return eA(t.padEnd(Math.ceil(t.length/4)*4,`=`))})(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),aA=Z(`$ZodE164`,(e,t)=>{t.pattern??=bD,EO.init(e,t)});function oA(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}var sA=Z(`$ZodJWT`,(e,t)=>{EO.init(e,t),e._zod.check=n=>{oA(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),cA=Z(`$ZodNumber`,(e,t)=>{xO.init(e,t),e._zod.pattern=TD,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),lA=Z(`$ZodNumberFormat`,(e,t)=>{sO.init(e,t),cA.init(e,t)}),uA=Z(`$ZodUnknown`,(e,t)=>{xO.init(e,t),e._zod.parse=e=>e}),dA=Z(`$ZodNever`,(e,t)=>{xO.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)}),fA=e=>Array.isArray(e)?e.length:-1;function pA(e,t,n){e.issues.length&&t.issues.push(...lT(n,e.issues)),t.value[n]=e.value}var mA=Z(`$ZodArray`,(e,t)=>{xO.init(e,t);let n=oE.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>pA(t,r,e)));else if(pA(c,r,e),s&&c.issues.length!==0&&sT(c))break}return o.length?Promise.all(o).then(()=>r):r},function(e,t){let n=dT(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of dT(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,fT(n.issues,t,e),n}}return i(n,a)}}(e,fA)});function hA(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...lT(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}var gA=[];function _A(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:gA,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=function(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function vA(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(sT(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>hA(e,n,i,t,d,f))):hA(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var yA=Z(`$ZodObject`,(e,t)=>{xO.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let i=uw(()=>_A(t));ET(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||fw(n,e,new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let a=xw,o=t.catchall,s,c=oE.memoizer;c?.attach(e),e._zod.parse=(t,n)=>{s??=i.value;let r=t.value;if(!a(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=c?c.alloc(e,t,{},n):{};let l=[],u=s.shape,d=n?.abortEarly,f=t.issues.length;for(let e of s.allKeys){if(d&&t.issues.length!==f){if(sT(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let i=u[e],a=i._zod.optin,o=i._zod.optout,s=i._zod.run({value:r[e],issues:[]},n);s instanceof Promise?l.push(s.then(n=>hA(n,t,e,r,a,o))):hA(s,t,e,r,a,o)}return o?vA(l,r,t,n,i.value,e,d===!0):l.length?Promise.all(l).then(()=>t):t}}),bA=Z(`$ZodObjectJIT`,(e,t)=>{yA.init(e,t);let n=e._zod.parse,r=uw(()=>_A(t)),i=oE.memoizer,a=t=>{let n=r.value,a=n.symbolKeys,o=new yO([`payload`,`ctx`],{shape:t,inst:e,memo:i,syms:a}),s=e=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,c=(e,t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;o.write(`const input = payload.value;`);let l=Object.create(null),u=0;for(let e of n.allKeys)l[e]=`key_${u++}`;o.write(i?`const newResult = memo.alloc(inst, payload, {}, ctx);`:`const newResult = {};`);for(let e of n.allKeys){if(e===`__proto__`)continue;let n=l[e],r=typeof e==`symbol`?`syms[${a.indexOf(e)}]`:yw(e),i=`${r} in input`,u=t[e],d=u?._zod?.optin,f=d!==void 0,p=u?._zod?.optout===`optional`;if(o.write(`const ${n} = ${s(r)};`),f&&p){let e=d===`optional`?`${n}_present`:`${n}.value !== undefined || ${n}_present`;o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)}else f?(o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `),d===`defaulted`?o.write(`newResult[${r}] = ${n}.value;`):o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)):o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)}return o.write(`payload.value = newResult;`),o.write(`return payload;`),o.compile()},o,s=xw,c=!oE.jitless,l=c&&Sw.value,u=t.catchall,d;e._zod.parse=(i,f)=>{d??=r.value;let p=i.value;return s(p)?c&&l&&f?.async===!1&&f.jitless!==!0?(o||=a(t.shape),i=o(i,f),u?vA([],p,i,f,d,e,f?.abortEarly===!0):i):n(i,f):(i.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),i)}});function xA(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!sT(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>pT(e,r,sE())))}),t)}var SA=Z(`$ZodUnion`,(e,t)=>{xO.init(e,t),ET(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),ET(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),ET(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),ET(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>dw(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>xA(t,r,e,i)):xA(o,r,e,i)}}),CA=Z(`$ZodDiscriminatedUnion`,(e,t)=>{t.inclusive=!1,SA.init(e,t);let n=e._zod.parse;ET(e,`propValues`,e=>{let t={},n=0;for(let r of e.def.options){let i=r._zod.propValues;if(!i||Object.keys(i).length===0)throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);i[e.def.discriminator]?.has(void 0)&&n++;for(let[e,n]of Object.entries(i)){Object.prototype.hasOwnProperty.call(t,e)||fw(t,e,new Set);for(let r of n)t[e].add(r)}}return!e.def.unionFallback&&n>1&&t[e.def.discriminator]?.delete(void 0),t}),t.options.forEach((e,n)=>{let r=pw(e._zod.def);if(r&&!Object.prototype.hasOwnProperty.call(r,t.discriminator))throw Error(`Invalid discriminated union option at index "${n}"`)});let r=uw(()=>function(e){let t=new Map;for(let n of e.options){let r=n._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);for(let e of r)if(t.has(e)){if(e!==void 0)throw Error(`Duplicate discriminator value "${String(e)}"`);t.set(e,null)}else t.set(e,n)}return t}(t));e._zod.parse=(i,a)=>{let o=i.value;if(!xw(o))return i.issues.push({code:`invalid_type`,expected:`object`,input:o,inst:e}),i;let s=o?.[t.discriminator],c=r.value.get(s);return c&&(s!==void 0||a.direction!==`backward`)?c._zod.run(i,a):t.unionFallback||a.direction===`backward`?n(i,a):(i.issues.push({code:`invalid_union`,errors:[],note:`No matching discriminator`,discriminator:t.discriminator,options:Array.from(r.value.keys()).filter(e=>r.value.get(e)!==null),input:o,path:[t.discriminator],inst:e}),i)}}),wA=Z(`$ZodIntersection`,(e,t)=>{xO.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>EA(e,t,n)):EA(e,i,a)}});function TA(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(Cw(e)&&Cw(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,`__proto__`)&&delete i.__proto__;for(let n of r){if(n===`__proto__`)continue;let r=TA(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=TA(e[r],t[r]);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};n.push(i.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function EA(e,t,n){let r=new Map,i,a=new Map,o=(e,t)=>{let n;if(e.code===`unrecognized_keys`&&!e.path?.length)i??=e,n=e.keys;else if(e.code===`invalid_key`&&e.origin===`record`&&e.path?.length===1){let t=String(e.path[0]);a.has(t)||a.set(t,e),n=[t]}else return!1;for(let e of n)r.has(e)||r.set(e,{}),r.get(e)[t]=!0;return!0};for(let n of t.issues)o(n,`l`)||e.issues.push(n);for(let t of n.issues)o(t,`r`)||e.issues.push(t);let s=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(s.length){let t=i?s.filter(e=>i.keys.includes(e)):[];t.length&&e.issues.push({...i,keys:t});for(let n of s)!t.includes(n)&&a.has(n)&&e.issues.push(a.get(n))}let c=TA(t.value,n.value);if(!c.valid){if(sT(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var ej=Z(`$ZodTuple`,(e,t)=>{xO.init(e,t);let n=t.items,r=oE.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=tj(n,`optin`),l=tj(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=sT(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(sT(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>nj(t,i,e))):nj(r,i,e)}}return s.length?Promise.all(s).then(()=>rj(u,i,n,o,l)):rj(u,i,n,o,l)}});function tj(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function nj(e,t,n){e.issues.length&&t.issues.push(...lT(n,e.issues)),t.value[n]=e.value}function rj(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...lT(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}var ij=Z(`$ZodEnum`,(e,t)=>{xO.init(e,t);let n=ow(t.entries),r=new Set(n);e._zod.values=r,ET(e,`pattern`,e=>{let t=ow(e.def.entries).filter(e=>Tw.has(typeof e));return RegExp(t.length?`^(${t.map(e=>Ew(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}}),aj=Z(`$ZodLiteral`,(e,t)=>{xO.init(e,t);let n=new Set(t.values);e._zod.values=n,ET(e,`pattern`,e=>{let t=e.def.values;return RegExp(t.length?`^(${t.map(e=>typeof e==`string`?Ew(e):e?Ew(e.toString()):String(e)).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),oj=Z(`$ZodTransform`,(e,t)=>{xO.init(e,t),e._zod.optin=`optional`,oE.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new aE(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n));if(i instanceof Promise)throw new iE;return n.value=i,n}});function sj(e,t){return e.value=t.issues.length?void 0:t.value,e}var cj=Z(`$ZodOptional`,(e,t)=>{xO.init(e,t),ET(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,ET(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t,void 0]):void 0}),ET(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${dw(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>sj(e,t)):sj(e,r)}return t.innerType._zod.run(e,n)}}),lj=Z(`$ZodExactOptional`,(e,t)=>{cj.init(e,t),ET(e,`values`,e=>e.def.innerType._zod.values),ET(e,`pattern`,e=>e.def.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),uj=Z(`$ZodNullable`,(e,t)=>{xO.init(e,t),ET(e,`optin`,e=>e.def.innerType._zod.optin),ET(e,`optout`,e=>e.def.innerType._zod.optout),ET(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${dw(t.source)}|null)$`):void 0}),ET(e,`values`,e=>e.def.innerType._zod.values?new Set([...e.def.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),dj=Z(`$ZodDefault`,(e,t)=>{xO.init(e,t),e._zod.optin=`defaulted`,ET(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>fj(e,t)):fj(r,t)}});function fj(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var pj=Z(`$ZodPrefault`,(e,t)=>{xO.init(e,t),e._zod.optin=`defaulted`,ET(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),mj=Z(`$ZodNonOptional`,(e,t)=>{xO.init(e,t),ET(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>hj(t,e)):hj(i,e)}});function hj(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}function gj(e,t,n,r){return t.issues.length?e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(e=>pT(e,r,sE()))},input:e.value}):(e.value=t.value,t.memo&&(e.memo=!0)),e}var _j=Z(`$ZodCatch`,(e,t)=>{xO.init(e,t),ET(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),ET(e,`optout`,e=>e.def.innerType._zod.optout),ET(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(r=>gj(e,r,t,n)):gj(e,r,t,n)}}),vj=Z(`$ZodPipe`,(e,t)=>{xO.init(e,t),ET(e,`values`,e=>e.def.in._zod.values),ET(e,`optin`,e=>e.def.in._zod.optin),ET(e,`optout`,e=>e.def.out._zod.optout),ET(e,`propValues`,e=>e.def.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>yj(e,t.in,n)):yj(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>yj(e,t.out,n)):yj(r,t.out,n)}});function yj(e,t,n){return e.issues.some(e=>e.code!==`unrecognized_keys`)?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}var bj=Z(`$ZodReadonly`,(e,t)=>{xO.init(e,t),ET(e,`propValues`,e=>e.def.innerType._zod.propValues),ET(e,`values`,e=>e.def.innerType._zod.values),ET(e,`optin`,e=>e.def.innerType?._zod?.optin),ET(e,`optout`,e=>e.def.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(xj):xj(r)}});function xj(e){return e.memo||(e.value=Object.freeze(e.value)),e}var Sj=Z(`$ZodCustom`,(e,t)=>{tO.init(e,t),xO.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>Cj(t,n,r,e));Cj(i,n,r,e)}});function Cj(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(vT(e))}}var wj=class extends Error{constructor(){super(`Cannot parse a reference cycle that closes through a transform`),this.name=`ZodCyclicError`}},Tj=`~memo`,Ej=[];function eM(e){return typeof e==`object`&&!!e}function tM(e){return e.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}var nM=new WeakMap,rM=0,iM=1,aM=2;function oM(e,t,n){let r=nM.get(e);if(r!==void 0)return r?aM:rM;if(t.has(e))return aM;t.add(e);let i=rM,a=e=>{if(i!==aM&&e?._zod){let r=oM(e,t,n);r>i&&(i=r)}},o=(e,r)=>{let i=rM;for(let a of Reflect.ownKeys(e)){let o=Object.getOwnPropertyDescriptor(e,a);if(r&&!o.enumerable)continue;let s=o.get?iM:o.value?._zod?oM(o.value,t,n):rM;s>i&&(i=s)}return i},s=e=>{e>i&&(i=e)},c=e._zod.def;switch(c.type){case`object`:{let e=pw(c);s(e?o(e,!0):iM),a(c.catchall);break}case`array`:a(c.element);break;case`tuple`:for(let e of c.items)a(e);a(c.rest);break;case`record`:case`map`:a(c.keyType),a(c.valueType);break;case`set`:a(c.valueType);break;case`union`:for(let e of c.options)a(e);break;case`intersection`:a(c.left),a(c.right);break;case`optional`:case`nullable`:case`default`:case`prefault`:case`catch`:case`readonly`:case`nonoptional`:case`promise`:case`success`:a(c.innerType);break;case`pipe`:a(c.in),a(c.out);break;case`function`:a(c.input),a(c.output);break;case`lazy`:{let r=c._cachedInner??(n?e._zod.innerType:void 0);s(r?oM(r,t,!1):iM);break}case`template_literal`:case`string`:case`number`:case`int`:case`boolean`:case`bigint`:case`symbol`:case`undefined`:case`null`:case`void`:case`never`:case`any`:case`unknown`:case`date`:case`nan`:case`enum`:case`literal`:case`file`:case`transform`:case`custom`:break;default:for(let e in c){let t=Object.getOwnPropertyDescriptor(c,e);if(!t||t.get)continue;let n=t.value;if(n&&typeof n==`object`){if(n._zod)a(n);else if(Array.isArray(n))for(let e of n)a(e)}}}return t.delete(e),function(e,t){return t!==iM&&nM.set(e,t===aM),t}(e,i)}var sM,cM=[],lM={alloc(e,t,n){let r=sM;if(!r)return n;sM=void 0;let i={value:n,issues:null};return r.set(t.value,i),cM.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,n=(e,n)=>{if(n.direction!==`backward`&&function(e,t){let n=e[Tj]?.backEdges;return n!==void 0&&eM(t)&&n.has(t)}(n,e.value))throw new wj;return t(e,n)};e._zod.parse=n,e._zod.run===t&&(e._zod.run=n)})},attach(e){var t;let n,r=!1,i,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,o=(s,c)=>{if(n===void 0){let i=oM(e,new Set,!1);if(i===rM)return e._zod.parse=t,e._zod.run===o&&(e._zod.run=t),t(s,c);i===aM||r?n=!0:r=!0}let l=s.value;if(!eM(l))return t(s,c);let u=c[Tj],d;u||(u={buckets:new WeakMap,backEdges:void 0},c[Tj]=u),i===c?d=a:(d=function(e,t){let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}(u,e),i=c,a=d);let f=d.get(l);if(f)return s.value=f.value,f.issues?f.issues.length&&s.issues.push(...tM(f.issues)):(s.memo=!0,u.backEdges??(u.backEdges=new WeakSet),u.backEdges.add(f.value)),s;sM=d;let p=cM.length,m=t(s,c);sM=void 0;let h=cM.length>p?cM.pop():void 0;return m instanceof Promise?m.then(e=>(h&&(h.issues=e.issues.length?tM(e.issues):Ej),e)):(h&&(h.issues=m.issues.length?tM(m.issues):Ej),m)};e._zod.parse=o,e._zod.run===t&&(e._zod.run=o)})}},uM=()=>{let e={string:{unit:`characters`,verb:`to have`},file:{unit:`bytes`,verb:`to have`},array:{unit:`items`,verb:`to have`},set:{unit:`items`,verb:`to have`},map:{unit:`entries`,verb:`to have`}};function t(t){return e[t]??null}let n={regex:`input`,email:`email address`,url:`URL`,emoji:`emoji`,uuid:`UUID`,uuidv4:`UUIDv4`,uuidv6:`UUIDv6`,nanoid:`nanoid`,guid:`GUID`,cuid:`cuid`,cuid2:`cuid2`,ulid:`ULID`,xid:`XID`,ksuid:`KSUID`,datetime:`ISO datetime`,date:`ISO date`,time:`ISO time`,duration:`ISO duration`,ipv4:`IPv4 address`,ipv6:`IPv6 address`,mac:`MAC address`,cidrv4:`IPv4 range`,cidrv6:`IPv6 range`,base64:`base64-encoded string`,base64url:`base64url-encoded string`,json_string:`JSON string`,e164:`E.164 number`,currency_code:`currency code`,credit_card:`credit card number`,iban:`IBAN`,jwt:`JWT`,template_literal:`input`},r={nan:`NaN`};function i(e,t){return e===`number`&&typeof t==`number`&&!Number.isFinite(t)?String(t):r[e]??e}return e=>{switch(e.code){case`invalid_type`:return`Invalid input: expected ${i(e.expected)}, received ${i(_T(e.input),e.input)}`;case`invalid_value`:return e.values.length===1?`Invalid input: expected ${tT(e.values[0])}`:`Invalid option: expected one of ${sw(e.values,`|`)}`;case`too_big`:{let n=e.exact?`exactly `:e.inclusive?`<=`:`<`,r=t(e.origin);return r?`Too big: expected ${e.origin??`value`} to have ${n}${e.maximum.toString()} ${r.unit??`elements`}`:`Too big: expected ${e.origin??`value`} to be ${n}${e.maximum.toString()}`}case`too_small`:{let n=e.exact?`exactly `:e.inclusive?`>=`:`>`,r=t(e.origin);return r?`Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`:`Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`}case`invalid_format`:return e.format===`starts_with`?`Invalid string: must start with "${e.prefix}"`:e.format===`ends_with`?`Invalid string: must end with "${e.suffix}"`:e.format===`includes`?`Invalid string: must include "${e.includes}"`:e.format===`regex`?`Invalid string: must match pattern ${e.pattern}`:`Invalid ${n[e.format]??e.format}`;case`not_multiple_of`:return`Invalid number: must be a multiple of ${e.divisor}`;case`unrecognized_keys`:return`Unrecognized key${e.keys.length>1?`s`:``}: ${sw(e.keys,`, `)}`;case`invalid_key`:return`Invalid key in ${e.origin}`;case`invalid_union`:return e.options&&Array.isArray(e.options)&&e.options.length>0?`Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}`:e.inclusive===!1?`Invalid input: more than one option matched`:`Invalid input`;case`invalid_element`:return`Invalid value in ${e.origin}`;default:return`Invalid input`}}},dM,fM=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};(dM=globalThis).__zod_globalRegistry??(dM.__zod_globalRegistry=new fM);var pM=globalThis.__zod_globalRegistry;function mM(e){return e.checks&&=[...e.checks],e}function hM(e,t){return new iO({check:`less_than`,...X(t),value:e,inclusive:!1})}function gM(e,t){return new iO({check:`less_than`,...X(t),value:e,inclusive:!0})}function _M(e,t){return new aO({check:`greater_than`,...X(t),value:e,inclusive:!1})}function vM(e,t){return new aO({check:`greater_than`,...X(t),value:e,inclusive:!0})}function yM(e,t){return new oO({check:`multiple_of`,...X(t),value:e})}function bM(e,t){return new cO({check:`max_length`,...X(t),maximum:e})}function xM(e,t){return new lO({check:`min_length`,...X(t),minimum:e})}function SM(e,t){return new uO({check:`length_equals`,...X(t),length:e})}function CM(e){return new vO({check:`overwrite`,tx:e})}function wM(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&fw(e,t,n[t]);return e}function TM(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??pM,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function EM(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function eN(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,eN(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&wM(o.schema,c),t.io===`input`&&uN(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function tN(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function nN(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${tN(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+tN(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function rN(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;rN(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var iN=new Set([`type`,`properties`,`required`,`additionalProperties`]),aN=[`oneOf`,`anyOf`];function oN(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function sN(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!iN.has(e))return null;t.push(n)}let n={},r=new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??oN(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}fw(n,r,e.length===1?e[0]:sN(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=oN(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function cN(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of iN)if(t in e)return;let n=t.filter(e=>aN.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=sN(t);else{let e=n[0],i=aN.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>sN([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,wM(e,r))}function lN(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):wM(i,s),wM(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())rN(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])cN(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}wM(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,fw(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:fN(t,`input`,e.processors),output:fN(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function uN(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return uN(r.element,n);if(r.type===`set`)return uN(r.valueType,n);if(r.type===`lazy`)return uN(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return uN(r.innerType,n);if(r.type===`intersection`)return uN(r.left,n)||uN(r.right,n);if(r.type===`record`||r.type===`map`)return uN(r.keyType,n)||uN(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:uN(r.in,n)||uN(r.out,n);if(r.type===`object`){for(let e in r.shape)if(uN(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(uN(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(uN(e,n))return!0;return!!(r.rest&&uN(r.rest,n))}return!1}var dN=(e,t={})=>n=>{let r=TM({...n,processors:t});return eN(e,r),nN(r,e),lN(r,e)},fN=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=TM({...i??{},target:a,io:t,processors:n});return eN(e,o),nN(o,e),lN(o,e)},pN=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},mN=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},hN=(e,t)=>{pN(e,`minimum`,t),mN(e,`maximum`,t)},gN=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},_N=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},vN=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},yN=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},bN=(e,t)=>pN(e,`minimum`,t.minimum),xN=(e,t)=>mN(e,`maximum`,t.maximum),SN=e=>(t,n)=>{yN(t,n.format);let[r,i]=e[n.format];pN(t,`minimum`,r),mN(t,`maximum`,i)},CN={greater_than:(e,t)=>pN(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>mN(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>gN(e,t.value),number_format:SN(nT),bigint_format:SN(rT),min_length:bN,max_length:xN,length_equals:(e,t)=>hN(e,t.length),min_size:bN,max_size:xN,size_equals:(e,t)=>hN(e,t.size),string_format:(e,t)=>{yN(e,t.format),t.pattern&&_N(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>vN(e,t.mime)};function wN(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)CN[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&pN(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&pN(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&mN(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&mN(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&gN(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&vN(t,i.mime);for(let e of i.patterns??[])_N(t,e);return t}var TN={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},EN=new Map([[tA,_D],[rA,vD]]),eP=e=>EN.get(e)??e,tP=(e,t,n,r)=>{n.type=`string`;let{minimum:i,maximum:a,format:o,patterns:s,contentEncoding:c,laxFormat:l}=wN(e);if(typeof i==`number`&&(n.minLength=i),typeof a==`number`&&(n.maxLength=a),o&&(n.format=TN[o]??o,n.format===``&&delete n.format,o===`time`||l)&&delete n.format,c&&(n.contentEncoding=c),s&&s.size>0){let e=[...s].map(eP);e.length===1?n.pattern=e[0].source:e.length>1&&(n.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},nP=(e,t,n,r)=>{let{minimum:i,maximum:a,multipleOf:o,exclusiveMaximum:s,exclusiveMinimum:c,isInt:l}=wN(e);n.type=l?`integer`:`number`;let u=typeof c==`number`&&c>=(i??-1/0),d=typeof s==`number`&&s<=(a??1/0),f=t.target===`draft-04`||t.target===`openapi-3.0`;if(u?f?(n.minimum=c,n.exclusiveMinimum=!0):n.exclusiveMinimum=c:typeof i==`number`&&(n.minimum=i),d?f?(n.maximum=s,n.exclusiveMaximum=!0):n.exclusiveMaximum=s:typeof a==`number`&&(n.maximum=a),o){let i=new Set;for(let a of o)Number.isFinite(a)&&a!==0?i.add(Math.abs(a)):EM(e,t,n,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...s]=i;a!==void 0&&(n.multipleOf=a),s.length&&(n.allOf=[...n.allOf??[],...s.map(e=>({multipleOf:e}))])}},rP=(e,t,n,r)=>{n.not={}},iP=(e,t,n,r)=>{let i=ow(e._zod.def.entries);i.length===0?n.not={}:(i.every(e=>typeof e==`number`)&&(n.type=`number`),i.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=i)},aP=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(EM(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(EM(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},oP=(e,t,n,r)=>{EM(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},sP=(e,t,n,r)=>{EM(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},cP=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=wN(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=eN(a.element,t,{...r,path:[...r.path,`items`]})};function lP(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?lP(t.out):t.type===`catch`?lP(t.innerType):e._zod.optin}var uP=(e,t,n,r)=>{let i=e._zod.def,a=i.shape;if(Object.getOwnPropertySymbols(a).length&&EM(e,t,n,r,`Symbol keys cannot be represented in JSON Schema`))return;n.type=`object`,n.properties={};for(let e in a)fw(n.properties,e,eN(a[e],t,{...r,path:[...r.path,`properties`,e]}));let o=[];for(let e of Object.keys(a)){let n=i.shape[e];(t.io===`input`?lP(n)===void 0:n._zod.optout===void 0)&&o.push(e)}o.length>0&&(n.required=o),i.catchall?._zod.def.type===`never`?n.additionalProperties=!1:i.catchall?i.catchall&&(n.additionalProperties=eN(i.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(n.additionalProperties=!1)},dP=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>eN(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},fP=(e,t,n,r)=>{let i=e._zod.def,a=eN(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=eN(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},pP=(e,t,n,r)=>{let i=e._zod.def;n.type=`array`;let a=t.target===`draft-2020-12`?`prefixItems`:`items`,o=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,s=i.items.map((e,n)=>eN(e,t,{...r,path:[...r.path,a,n]})),c=i.rest?eN(i.rest,t,{...r,path:[...r.path,o,...t.target===`openapi-3.0`?[i.items.length]:[]]}):null,l=i.items.length;for(;l>0;){let e=i.items[l-1];if(!(t.io===`input`?lP(e)!==void 0:e._zod.optout===`optional`))break;l--}let u=i.items.length,d=!i.rest;t.target===`draft-2020-12`?(n.prefixItems=s,d?n.items=!1:c&&(n.items=c)):t.target===`openapi-3.0`?(n.items={anyOf:s},c&&n.items.anyOf.push(c)):(n.items=s,d?n.additionalItems=!1:c&&(n.additionalItems=c)),l>0&&(n.minItems=l),d&&(n.maxItems=u);let{minimum:f,maximum:p}=wN(e);typeof f==`number`&&(n.minItems=f),typeof p==`number`&&(n.maxItems=p)},mP=(e,t,n,r)=>{let i=e._zod.def,a=eN(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},hP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},gP=Symbol();function _P(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(EM(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),gP):JSON.parse(o)}var vP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=_P(i.defaultValue,e,t,n,r);o!==gP&&(n.default=o)},yP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=_P(i.defaultValue,e,t,n,r);o!==gP&&(n._prefault=o)},bP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e),o;a.ref=i.innerType;try{o=i.catchValue(void 0)}catch{EM(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},xP=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;eN(o,t,r);let s=t.seen.get(e);s.ref=o},SP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},CP=(e,t,n,r)=>{let i=e._zod.def;eN(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},wP=new WeakSet([Object.prototype,Error.prototype]);function TP(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let e=n(this);return Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0})}})}var EP=Z(`ZodError`,(e,t)=>{dE.init(e,t),e.name=`ZodError`;let n=Object.getPrototypeOf(e);wP.has(n)||(wP.add(n),TP(n,`format`,e=>t=>mE(e,t)),TP(n,`flatten`,e=>t=>pE(e,t)),TP(n,`addIssue`,e=>t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,cw,2)}),TP(n,`addIssues`,e=>t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,cw,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),eF=gE(EP),tF=_E(EP),nF=vE(EP),rF=bE(EP),iF=TE(EP),aF=EE(EP),oF=eD(EP),sF=tD(EP),cF=(e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return vE(e)(t,n,i)})(EP),lF=(e=>(t,n,r)=>vE(e)(t,n,r))(EP),uF=(e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return bE(e)(t,n,i)})(EP),dF=(e=>async(t,n,r)=>bE(e)(t,n,r))(EP);function fF(){oE.memoizer||sE({memoizer:lM})}var pF=Z(`ZodType`,(e,t)=>(oE.localeError||sE({localeError:uM()}),xO.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(vw(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return eT(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(yL(e,t))},superRefine(e,t){return this.check(function(e,t){let n=function(e,t){let n=new tO({check:`custom`,...X(t)});return n._zod.check=e,n}(t=>(t.addIssue=e=>{typeof e==`string`?t.issues.push(vT(e,t.value,n._zod.def)):(e.fatal&&(e.continue=!1),e.code??=`custom`,`input`in e||(e.input=t.value),e.inst??=n,e.continue??=!n._zod.def.abort,t.issues.push(vT(e)))},e(t.value,t)),t);return n}(e,t))},overwrite(e){return this.check(CM(e))},optional(){return sL(this)},exactOptional(){return function(e){return new cL({type:`optional`,innerType:e})}(this)},nullable(){return uL(this)},nullish(){return sL(uL(this))},nonoptional(e){return function(e,t){return new pL({type:`nonoptional`,innerType:e,...X(t)})}(this,e)},array(){return xI(this)},or(e){return function(e,t){return new wI({type:`union`,options:e,...X(t)})}([this,e])},and(e){return function(e,t){return new EI({type:`intersection`,left:e,right:t})}(this,e)},transform(e){return gL(this,function(e){return new aL({type:`transform`,transform:e})}(e))},default(e){return function(e,t){return new dL({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():ww(t)}})}(this,e)},prefault(e){return function(e,t){return new fL({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():ww(t)}})}(this,e)},catch(e){return function(e,t){return new mL({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:function(e){let t=()=>e;return t[eE]=!0,t}(t)})}(this,e)},pipe(e){return gL(this,e)},readonly(){return function(e){return new _L({type:`readonly`,innerType:e})}(this)},describe(e){let t=this.clone();return pM.add(t,{description:e}),t},meta(...e){if(e.length===0)return pM.get(this);let t=this.clone();return pM.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return bT(this,`~standard`,{...wO(this),jsonSchema:{input:fN(this,`input`),output:fN(this,`output`)}})},set"~standard"(e){yT(this,`~standard`,e)},parse:function e(t,n){return eF(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await tF(this,t,n,{callee:e})},safeParse(e,t){return nF(this,e,t)},async safeParseAsync(e,t){return rF(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){yT(this,`spa`,e)},validate(e,t){return CE(this,e,t)},validateAsync(e,t){return wE(this,e,t)},encode:function e(t,n){return iF(this,t,n,{callee:e})},decode:function e(t,n){return aF(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await oF(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await sF(this,t,n,{callee:e})},safeEncode(e,t){return cF(this,e,t)},safeDecode(e,t){return lF(this,e,t)},async safeEncodeAsync(e,t){return uF(this,e,t)},async safeDecodeAsync(e,t){return dF(this,e,t)},toJSONSchema(e){return dN(this,{})(e)},get description(){return pM.get(this)?.description},get _def(){return this._zod.def}}),mF=Z(`_ZodString`,(e,t)=>{TO.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>tP(e,t,n,r)},xT({format:e=>wN(e).format??null,minLength:e=>wN(e).minimum??null,maxLength:e=>wN(e).maximum??null},{regex(...e){return this.check(function(e,t){return new fO({check:`string_format`,format:`regex`,...X(t),pattern:e})}(...e))},includes(...e){return this.check(function(e,t){return new hO({check:`string_format`,format:`includes`,...X(t),includes:e})}(...e))},startsWith(...e){return this.check(function(e,t){return new gO({check:`string_format`,format:`starts_with`,...X(t),prefix:e})}(...e))},endsWith(...e){return this.check(function(e,t){return new _O({check:`string_format`,format:`ends_with`,...X(t),suffix:e})}(...e))},min(...e){return this.check(xM(...e))},max(...e){return this.check(bM(...e))},length(...e){return this.check(SM(...e))},nonempty(...e){return this.check(xM(1,...e))},lowercase(e){return this.check(function(e){return new pO({check:`string_format`,format:`lowercase`,...X(e)})}(e))},uppercase(e){return this.check(function(e){return new mO({check:`string_format`,format:`uppercase`,...X(e)})}(e))},trim(){return this.check(CM(e=>e.trim()))},normalize(...e){return this.check(function(e){return CM(t=>t.normalize(e))}(...e))},toLowerCase(){return this.check(CM(e=>e.toLowerCase()))},toUpperCase(){return this.check(CM(e=>e.toUpperCase()))},slugify(){return this.check(CM(e=>e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)))}})),hF=Z(`ZodString`,(e,t)=>{TO.init(e,t),mF.init(e,t)},{email(e){return this.check(function(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...X(t)})}(SF,e))},url(e){return this.check(function(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...X(t)})}(TF,e))},jwt(e){return this.check(function(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...X(t)})}(pI,e))},emoji(e){return this.check(function(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...X(t)})}(EF,e))},guid(e){return this.check(function(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...X(t)})}(CF,e))},uuid(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...X(t)})}(wF,e))},uuidv4(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...X(t)})}(wF,e))},uuidv6(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...X(t)})}(wF,e))},uuidv7(e){return this.check(function(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...X(t)})}(wF,e))},nanoid(e){return this.check(function(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...X(t)})}(eI,e))},cuid(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...X(t)})}(tI,e))},cuid2(e){return this.check(function(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...X(t)})}(nI,e))},ulid(e){return this.check(function(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...X(t)})}(rI,e))},base64(e){return this.check(function(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...X(t)})}(uI,e))},base64url(e){return this.check(function(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...X(t)})}(dI,e))},xid(e){return this.check(function(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...X(t)})}(iI,e))},ksuid(e){return this.check(function(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...X(t)})}(aI,e))},ipv4(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...X(t)})}(oI,e))},ipv6(e){return this.check(function(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...X(t)})}(sI,e))},cidrv4(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...X(t)})}(cI,e))},cidrv6(e){return this.check(function(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...X(t)})}(lI,e))},e164(e){return this.check(function(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...X(t)})}(fI,e))},datetime(e){return this.check(function(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...X(t)})}(vF,e))},date(e){return this.check(function(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...X(t)})}(yF,e))},time(e){return this.check(function(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...X(t)})}(bF,e))},duration(e){return this.check(function(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...X(t)})}(xF,e))}});function gF(e){return function(e,t){return new e(mM({type:`string`,...X(t)}))}(hF,e)}var _F=Z(`ZodStringFormat`,(e,t)=>{EO.init(e,t),mF.init(e,t)}),vF=Z(`ZodISODateTime`,(e,t)=>{_k.init(e,t),_F.init(e,t)}),yF=Z(`ZodISODate`,(e,t)=>{vk.init(e,t),_F.init(e,t)}),bF=Z(`ZodISOTime`,(e,t)=>{yk.init(e,t),_F.init(e,t)}),xF=Z(`ZodISODuration`,(e,t)=>{bk.init(e,t),_F.init(e,t)}),SF=Z(`ZodEmail`,(e,t)=>{nk.init(e,t),_F.init(e,t)}),CF=Z(`ZodGUID`,(e,t)=>{ek.init(e,t),_F.init(e,t)}),wF=Z(`ZodUUID`,(e,t)=>{tk.init(e,t),_F.init(e,t)}),TF=Z(`ZodURL`,(e,t)=>{lk.init(e,t),_F.init(e,t)}),EF=Z(`ZodEmoji`,(e,t)=>{uk.init(e,t),_F.init(e,t)}),eI=Z(`ZodNanoID`,(e,t)=>{dk.init(e,t),_F.init(e,t)}),tI=Z(`ZodCUID`,(e,t)=>{fk.init(e,t),_F.init(e,t)}),nI=Z(`ZodCUID2`,(e,t)=>{pk.init(e,t),_F.init(e,t)}),rI=Z(`ZodULID`,(e,t)=>{mk.init(e,t),_F.init(e,t)}),iI=Z(`ZodXID`,(e,t)=>{hk.init(e,t),_F.init(e,t)}),aI=Z(`ZodKSUID`,(e,t)=>{gk.init(e,t),_F.init(e,t)}),oI=Z(`ZodIPv4`,(e,t)=>{xk.init(e,t),_F.init(e,t)}),sI=Z(`ZodIPv6`,(e,t)=>{wk.init(e,t),_F.init(e,t)}),cI=Z(`ZodCIDRv4`,(e,t)=>{Tk.init(e,t),_F.init(e,t)}),lI=Z(`ZodCIDRv6`,(e,t)=>{Ek.init(e,t),_F.init(e,t)}),uI=Z(`ZodBase64`,(e,t)=>{nA.init(e,t),_F.init(e,t)}),dI=Z(`ZodBase64URL`,(e,t)=>{iA.init(e,t),_F.init(e,t)}),fI=Z(`ZodE164`,(e,t)=>{aA.init(e,t),_F.init(e,t)}),pI=Z(`ZodJWT`,(e,t)=>{sA.init(e,t),_F.init(e,t)}),mI=Z(`ZodNumber`,(e,t)=>{cA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>nP(e,t,n,r),e.isFinite=!0},xT({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=wN(e);return Math.max(t??-1/0,n??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=wN(e);return Math.min(t??1/0,n??1/0)},isInt:e=>{let{isInt:t,multipleOf:n}=wN(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>wN(e).format??null},{gt(e,t){return this.check(_M(e,t))},gte(e,t){return this.check(vM(e,t))},min(e,t){return this.check(vM(e,t))},lt(e,t){return this.check(hM(e,t))},lte(e,t){return this.check(gM(e,t))},max(e,t){return this.check(gM(e,t))},int(e){return this.check(gI(e))},safe(e){return this.check(gI(e))},positive(e){return this.check(_M(0,e))},nonnegative(e){return this.check(vM(0,e))},negative(e){return this.check(hM(0,e))},nonpositive(e){return this.check(gM(0,e))},multipleOf(e,t){return this.check(yM(e,t))},step(e,t){return this.check(yM(e,t))},finite(){return this}})),hI=Z(`ZodNumberFormat`,(e,t)=>{lA.init(e,t),mI.init(e,t)});function gI(e){return function(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...X(t)})}(hI,e)}var _I=Z(`ZodUnknown`,(e,t)=>{uA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function vI(){return function(e){return new e({type:`unknown`})}(_I)}var yI=Z(`ZodNever`,(e,t)=>{dA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>rP(e,t,n,r)}),bI=Z(`ZodArray`,(e,t)=>{fF(),mA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>cP(e,t,n,r),e.element=t.element},{min(e,t){return this.check(xM(e,t))},nonempty(e){return this.check(xM(1,e))},max(e,t){return this.check(bM(e,t))},length(e,t){return this.check(SM(e,t))},unwrap(){return this.element}});function xI(e,t){return function(e,t,n){return new e({type:`array`,element:t,...X(n)})}(bI,e,t)}var SI=Z(`ZodObject`,(e,t)=>{fF(),bA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>uP(e,t,n,r),function(e,t,n,r){let i=function(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}(e,`shape`,e=>e._zod.def.shape,!1)},{keyof(){return nL(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(vw(this._zod.def,{catchall:e}))},passthrough(){return this.clone(vw(this._zod.def,{catchall:vI()}))},loose(){return this.clone(vw(this._zod.def,{catchall:vI()}))},strict(){return this.clone(vw(this._zod.def,{catchall:function(e){return function(e,t){return new e({type:`never`,...X(t)})}(yI,e)}()}))},strip(){return this.clone(vw(this._zod.def,{catchall:void 0}))},extend(e){return function(e,t){if(!Cw(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=mw(e);for(let e of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return eT(e,vw(e._zod.def,{shape:aT(e,t)}))}(this,e)},safeExtend(e){return function(e,t){if(!Cw(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return eT(e,vw(e._zod.def,{shape:aT(e,t)}))}(this,e)},merge(e){return function(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);let n={};return _w(n,e,Reflect.ownKeys(mw(e))),_w(n,t,Reflect.ownKeys(mw(t))),eT(e,vw(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}(this,e)},pick(e){return function(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);let i={};return _w(i,e,iT(e,t)),eT(e,vw(n,{shape:i,checks:[]}))}(this,e)},omit(e){return function(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);let i=new Set(iT(e,t)),a={};return _w(a,e,Reflect.ownKeys(mw(e)).filter(e=>!i.has(e))),eT(e,vw(n,{shape:a,checks:[]}))}(this,e)},partial(...e){return oT(oL,this,e[0])},exactPartial(...e){return oT(cL,this,e[0],`exactPartial`)},required(...e){return function(e,t,n){let r=n?new Set(iT(t,n)):void 0,i={};return _w(i,t,Reflect.ownKeys(mw(t)),(t,n)=>r&&!r.has(n)?t:new e({type:`nonoptional`,innerType:t})),eT(t,vw(t._zod.def,{shape:i}))}(pL,this,e[0])}});function CI(e,t){return new SI({type:`object`,shape:e??{},...X(t)})}var wI=Z(`ZodUnion`,(e,t)=>{SA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>dP(e,t,n,r),e.options=t.options}),TI=Z(`ZodDiscriminatedUnion`,(e,t)=>{wI.init(e,t),CA.init(e,t)}),EI=Z(`ZodIntersection`,(e,t)=>{wA.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>fP(e,t,n,r)}),eL=Z(`ZodTuple`,(e,t)=>{fF(),ej.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>pP(e,t,n,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){let e=this._zod.def;if(e.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return this.clone({...e,items:e.items.map(e=>new oL({type:`optional`,innerType:e}))})}}),tL=Z(`ZodEnum`,(e,t)=>{ij.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>iP(e,t,n,r),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new tL({...t,checks:[],...X(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new tL({...t,checks:[],...X(r),entries:i})}});function nL(e,t){return new tL({type:`enum`,entries:Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e,...X(t)})}var rL=Z(`ZodLiteral`,(e,t)=>{aj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>aP(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function iL(e,t){return new rL({type:`literal`,values:Array.isArray(e)?e:[e],...X(t)})}var aL=Z(`ZodTransform`,(e,t)=>{fF(),oj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>sP(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new aE(e.constructor.name);n.addIssue=r=>{typeof r==`string`?n.issues.push(vT(r,n.value,t)):(r.fatal&&(r.continue=!1),r.code??=`custom`,`input`in r||(r.input=n.value),r.inst??=e,n.issues.push(vT(r)))};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n)):(n.value=i,n)}}),oL=Z(`ZodOptional`,(e,t)=>{cj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>CP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function sL(e){return new oL({type:`optional`,innerType:e})}var cL=Z(`ZodExactOptional`,(e,t)=>{lj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>CP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),lL=Z(`ZodNullable`,(e,t)=>{uj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>mP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function uL(e){return new lL({type:`nullable`,innerType:e})}var dL=Z(`ZodDefault`,(e,t)=>{dj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>vP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap}),fL=Z(`ZodPrefault`,(e,t)=>{pj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>yP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),pL=Z(`ZodNonOptional`,(e,t)=>{mj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>hP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),mL=Z(`ZodCatch`,(e,t)=>{_j.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>bP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap}),hL=Z(`ZodPipe`,(e,t)=>{vj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>xP(e,t,n,r),e.in=t.in,e.out=t.out});function gL(e,t){return new hL({type:`pipe`,in:e,out:t})}var _L=Z(`ZodReadonly`,(e,t)=>{bj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>SP(e,t,n,r),e.unwrap=()=>e._zod.def.innerType}),vL=Z(`ZodCustom`,(e,t)=>{Sj.init(e,t),pF.init(e,t),e._zod.processJSONSchema=(t,n,r)=>oP(e,t,n,r)});function yL(e,t={}){return function(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...X(n)})}(vL,e,t)}var bL=4624;bL*7;var xL=(e,t)=>e+bL*t;function SL(e){let t=e%bL,n=Math.floor(t/289),r=t%289;return{sx:(r%17-8)/8,sy:(Math.floor(r/17)-8)/8,jump:!!(n&1),grab:!!(n&2),boost:!!(n&4),sign:!!(n&8),shove:Math.floor(e/bL)}}var CL=`cyber-fox`,wL=e=>by[e]?.slug===`cyber-fox`?CL:by[e]?.body,TL=nL([`race`,`tricks`]),EL=/ASS|CUM|FAG|FUC|FUK|FUX|KKK|NAZ|NIG|SEX|TIT|JEW|KYS|CNT|DIK|DIC|COK|WTF|SHT|GAY|JAP|SS$/,eR=gF().regex(/^[A-Z0-9]{3}$/).refine(e=>!EL.test(e)),tR=[``,`N`,`Nl`,`Nr`,`Nu`,`Nd`,`U`,`Ul`,`Ur`,`Uu`,`Ud`,`S`],nR={grounded:1,rail:2,side:4,brake:8,tuck:16,wind:32,tumble:64,boost:128,over:256,done:512},rR=(e,t)=>function(e){return function(e,t){return new e(mM({type:`number`,checks:[],...X(t)}))}(mI,e)}().min(e).max(t),iR=function(e,t,n){let r=t instanceof xO;return new eL({type:`tuple`,items:e,rest:r?t:null,...X(r?n:t)})}([rR(0,3600),rR(-400,400),rR(-2e3,200),rR(0,y2),rR(-2e4,2e4),rR(-2e4,2e4),rR(-4,4),rR(-60,60),rR(0,90),gI().min(0).max(1023),gI().min(0).max(tR.length-1),gI().min(0).max(1e8)]);(function(e,t,n){return new TI({type:`union`,options:t,discriminator:e,...X(n)})})(`type`,[CI({type:iL(`gate`),avatar:gI().min(1).max(xy).refine(e=>!!wL(e)),mode:TL,name:eR.optional()}).strict(),CI({type:iL(`ready`)}).strict(),CI({type:iL(`again`)}).strict(),CI({type:iL(`push`),at:rR(0,3600),to:gF().max(6).optional(),seen:rR(0,3600).optional()}).strict(),CI({type:iL(`pose`),p:iR}).strict()]),CI({rules:gI(),mode:TL,slot:gI().min(0).max(11),name:eR,avatar:gI().min(1).max(xy),runs:xI(gI().min(0).max(1e5)).min(2).max(18e3).refine(e=>e.length%2==0&&e.every((e,t)=>t%2?e>0:e<32368))}).strict();var aR=.85,oR=()=>({turn:new vr(0,0,0,`YXZ`),deck:new V,lie:new vr(0,0,0,`YXZ`),hands:[new V,new V],feet:[new V,new V],knees:[new V,new V],nod:0,look:0,bend:0}),sR=aR,{sin:cR,cos:lR,PI:uR,floor:dR,min:fR}=Math,pR=(e,t,n,r)=>{e[0].set(t,n,r),e[1].set(-t,n,r)},mR=(e,t=1.15,n=.95)=>new _s({color:new U(e).multiplyScalar(t),transparent:!0,opacity:n,depthWrite:!1,side:2,fog:!1}),hR={courier:{color:4649215,go(e,t){let n=t*13;e.turn.set(.12,.35,0),e.bend=.1,e.hands[0].set(.2,1.88,.06),e.deck.set(.16,1.9899999999999998,.06),e.lie.set(0,t*7,cR(t*7)*.06),e.hands[1].set(-.24,1.5499999999999998,.17),e.feet[0].set(.1,.16999999999999993+.16*lR(n),.36*cR(n)),e.feet[1].set(-.1,.16999999999999993-.16*lR(n),-.36*cR(n))}},"neon-bender":{color:0xff4fa8,light(){let e=new li,t=[[1.22,0xff4fa8],[1.08,4649215]].map(([t,n])=>{let r=new G(new hf(t,.024,6,64),mR(n,1.15));return r.position.y=.9299999999999999,e.add(r),r});return{root:e,tick(e){t.forEach((t,n)=>{t.scale.setScalar(fR(1,.3+e*2)),t.visible=e>.55||dR(e*24+n)%2==0})}}},go(e,t){let n=uR/2+t*7;e.turn.set(0,0,cR(t*3)*.12),pR(e.hands,.5,1.67,.05),pR(e.feet,.44,.16999999999999993,0),e.deck.set(lR(n)*1.22,.9299999999999999+cR(n)*1.22,0),e.lie.set(0,0,n+uR/2)}},musician:{color:8257370,light(){let e=new li,t=[0,1,2].map(()=>{let t=new G(new ff(.96,1,40),mR(8257370));return t.position.set(0,.9,.2),e.add(t),t});return{root:e,tick(e){t.forEach((t,n)=>{let r=(e*1.5+n/3)%1;t.scale.setScalar(.35+r*1.7),t.material.opacity=.8*(1-r)})}}},go(e,t){e.turn.set(-.38,.25+cR(t*2.6)*.25,0),e.nod=.25+cR(t*15)*.4,e.bend=.05,e.deck.set(.1,.9099999999999999,.3),e.lie.set(1.35,0,.5),e.hands[0].set(.47,1.15,.36),e.hands[1].set(-.12,.88+cR(t*26)*.13,.4),e.feet[0].set(.34,.13,.12),e.feet[1].set(-.24,.39999999999999997,-.42)}},traveller:{color:0xffc04a,light(){let e=new li,t=[-1,0,1].map(t=>{let n=new G(new df(.34,.16),mR(0xffc04a,1.15));return n.position.set(t*.5,0,0),e.add(n),n});return{root:e,tick(e){t.forEach((t,n)=>{let r=(e*.9+n/3)%1;t.position.set(-.5,2.15-r*2.6,.35),t.material.opacity=cR(r*uR)*.9})}}},go(e,t){e.turn.set(-1.38,1.15+cR(t*1.3)*.1,0),e.nod=.35,e.deck.set(0,.87,-.2),e.lie.set(0,uR/2,uR/2),pR(e.hands,.2,1.53,-.14),e.feet[0].set(.1,.04999999999999993,-.02),e.feet[1].set(.1,.43+cR(t*5)*.04,.34),e.knees[1].set(-.5,.2,1)}},projectionist:{color:0xfff0c8,light(){let e=new li,t=new G(new ou(1.15,4.6,28,1,!0).translate(0,-2.3,0),mR(0xffe9b0,1,.3));return t.position.set(.66,1.47,.2),t.rotation.set(0,0,1.95),e.add(t),{root:e,tick(e){t.material.opacity=.2+.12*(dR(e*24)%3)/2}}},go(e,t){e.turn.set(0,-.15,.1),e.look=.7;let n=t*12;e.hands[0].set(.55,1.43,.12),e.deck.set(.66,1.47,.2),e.lie.set(uR/2,t*15,0,`XYZ`),e.hands[1].set(-.3,1.05+lR(n)*.13,.34+cR(n)*.1),e.feet[0].set(.12,.010000000000000009,.02),e.feet[1].set(-.14,.10999999999999999,.12)}},"tea-master":{color:8257480,light(){let e=new li,t=new G(new au(.014,.024,1,8),mR(0xffb45a,1.15)),n=new G(new mf(.09,14,10),mR(8257480,1.15)),r=new G(new au(.07,.045,.07,14),mR(0xffffff,1.15));n.position.set(-.42,1.83,.3),r.position.set(-.34,.9099999999999999,.42),t.position.set(-.34,1.35,.38),t.scale.y=.9;let i=new G(new ou(.03,.13,8).rotateZ(-1.9).translate(.11,0,.05),n.material),a=new G(new hf(.06,.013,6,16).translate(-.1,0,0),n.material);return n.add(i,a),e.add(t,n,r),{root:e,tick(e){t.visible=e>.3,t.scale.x=t.scale.z=1+cR(e*40)*.2}}},go(e,t){e.turn.set(0,cR(t*1.5)*.3,0),e.nod=.3,e.deck.set(0,.49,.1),e.lie.set(0,t*2.2,0),e.hands[0].set(-.24,.87,.42),e.hands[1].set(-.42,1.75,.26),e.feet[0].set(-.14,.63,.3),e.feet[1].set(.14,.6499999999999999,.26),e.knees[0].set(1,-.1,.5),e.knees[1].set(-1,-.1,.5)}},"service-robot":{color:0xff5a5a,light(){let e=new li,t=[0,1].map(t=>{let n=new G(new hf(.95,.018,6,48).rotateX(uR/2),mR(t?0xffffff:0xff5a5a,1.15));return e.add(n),n});return{root:e,tick(e){t.forEach((t,n)=>{t.position.y=sR+cR(e*4+n*uR)*.8})}}},go(e,t){let n=t*9,r=-t*10;e.turn.set(0,(dR(n)+fR(1,n%1*4))*uR/4,0),e.look=t*14,pR(e.hands,.74,1.35,0),pR(e.feet,.1,.010000000000000009,0),e.deck.set(+lR(r),.7999999999999999,+cR(r)),e.lie.set(0,uR/2-r,0)}},"cyber-fox":{color:0xb18bff,light(){let e=new li,t=new ou(.1,1.25,10,1).translate(0,.62,0),n=Array.from({length:9},(n,r)=>{let i=new G(t,mR(r%2?0xff4fa8:4649215,1.15,.7));return i.position.set(0,sR,-.12),e.add(i),i});return{root:e,tick(e){n.forEach((t,n)=>{let r=fR(1,e*2.5);t.rotation.set(-.35,0,((n-4)*.33+cR(e*6+n)*.07)*r),t.scale.set(1,.4+.6*r,1)})}}},go(e,t){e.turn.set(.75,cR(t*2.4)*.3,0),e.nod=-.75,e.bend=.2,e.hands[0].set(.24,1.47,.52),e.hands[1].set(-.24,1.47,.52),e.deck.set(0,1.45,.62),e.lie.set(.5,0,cR(t*18)*.1),e.feet[0].set(.2,.18999999999999995,-.3+cR(t*9)*.1),e.feet[1].set(-.2,.18999999999999995,-.3-cR(t*9)*.1)}}},gR=new V(0,1,0),_R=new V(1,.25,0),vR=new V(-.5,-1,0),yR=Math.PI/180,bR=new au(1,.92,1,10),xR=new mf(1,14,10),SR=new nu(1,1,1),CR=new V,wR=new V,TR=new V,ER=new V;function ez(e,t,n){let r=new li,i=new li,a=new li,o=new li;r.add(i),i.add(a,o),i.rotation.order=`YXZ`,i.scale.setScalar(1.18);let s=(e,t=.12)=>new Ef({color:e,emissive:e,emissiveIntensity:t}),c=s(e,.22),l=s(t,.08),u=s(1316381,.02),d=new _s({color:new U(n).multiplyScalar(1.8)}),f=s(0xeef4fa,.1),p=`#`+new U(n).getHexString(),m=new Ef({map:n9(64,256,e=>{e.fillStyle=`#10121a`,e.fillRect(0,0,64,256),e.fillStyle=p,e.beginPath(),e.moveTo(0,30),e.lineTo(64,90),e.lineTo(64,128),e.lineTo(0,68),e.moveTo(0,150),e.lineTo(64,210),e.lineTo(64,226),e.lineTo(0,166),e.fill(),e.fillStyle=`#fff`,e.fillRect(0,124,64,5)}),emissive:2236962}),h=(e,t,n,r,i,a,o,s,c)=>{let l=new G(e,t);return l.position.set(n,r,i),l.scale.set(a,o,s),l.castShadow=!0,c.add(l),l};h(SR,m,0,.03,0,.3,.035,1.28,o);for(let e of[-1,1]){let t=h(new au(.15,.15,.035,16),m,0,.055,e*.65,1,1,1.15,o);t.rotation.x=-e*.22,h(SR,u,0,.075,e*.27,.27,.07,.16,o)}for(let e of[-1,1])h(SR,d,e*.152,.03,0,.012,.03,1.2,o);let g=(e,t)=>h(bR,e,0,0,0,t,1,t,a),_=[-1,1].map(e=>({sd:e,thigh:g(l,.115),shin:g(l,.1),knee:h(xR,l,0,0,0,.112,.112,.112,a),boot:h(xR,u,0,0,0,.13,.1,.115,a),foot:new V,hip:new V,k:new V})),v=[-1,1].map(e=>({sd:e,up:g(c,.085),fore:g(c,.075),elbow:h(xR,c,0,0,0,.08,.08,.08,a),cuff:h(xR,d,0,0,0,.062,.062,.062,a),hand:h(xR,u,0,0,0,.082,.082,.082,a),sh:new V,to:new V,now:new V(.1,1,e*.4),k:new V})),y=new li;a.add(y),h(xR,l,0,.02,0,.19,.17,.22,y),h(xR,c,.02,.3,0,.235,.34,.28,y),h(xR,c,.02,.12,0,.24,.2,.27,y),h(SR,d,.245,.33,0,.02,.05,.3,y),h(SR,d,-.2,.33,0,.03,.28,.05,y);let b=new li;b.position.set(.03,.72,0),y.add(b),h(xR,u,0,0,0,.165,.175,.16,b),h(xR,f,.03,-.05,0,.13,.12,.13,b),h(SR,d,.13,.025,0,.07,.085,.24,b),h(xR,c,-.03,-.17,0,.15,.08,.16,b);let x=Array.from({length:7},(e,t)=>h(SR,t%2?d:c,0,0,0,.03,.13-t*.008,.2,r)),S=x.map(()=>new V),C=new V,w=new V,T=.8,E=0,D=0,O=0,k=oR(),A=new V(0,aR,0),j=new pn,ee=new pn,te=new pn().setFromAxisAngle(gR,Math.PI/2),M=te.clone().invert(),ne=new vr,re=new V,N=0,P=0,ie=``,F,ae=()=>{F?.root.removeFromParent(),F?.root.traverse(e=>{e instanceof G&&(e.geometry.dispose(),e.material.dispose())}),F=void 0},oe=new li,se=new li,ce=new H;oe.rotation.y=Math.PI/2,oe.visible=!1,a.add(oe),h(SR,d,0,0,0,.19,.062,.03,se),h(SR,u,0,0,-.012,.21,.085,.035,se),h(SR,u,0,0,-.095,.19,.035,.17,se),se.matrixAutoUpdate=!1,oe.add(se);let le,ue,de=0,fe,pe=e=>[-e.z,e.y,e.x],me=(e,t,n)=>{ER.subVectors(n,t);let r=ER.length()||.001;e.position.addVectors(t,n).multiplyScalar(.5),e.scale.y=r,e.quaternion.setFromUnitVectors(gR,ER.multiplyScalar(1/r))};function he(e,t,n,r,i,a,o,s){CR.subVectors(r,n);let c=Math.max(.05,CR.length()),l=i+a-.004;CR.multiplyScalar(1/c),c=Math.min(c,l);let u=(i*i-a*a+c*c)/(2*c),d=Math.sqrt(Math.max(0,i*i-u*u));return wR.copy(o).addScaledVector(CR,-o.dot(CR)).normalize(),s.copy(n).addScaledVector(CR,u).addScaledVector(wR,d),TR.copy(n).addScaledVector(CR,c),me(e,n,s),me(t,s,TR),TR}return{root:r,spin:i,eye:w,get showing(){return N},tail:x,pose:function(e,t){D+=e;let n=t.shove??0,s=t.grounded||t.rail,c=t.grab.slice(1),l=!!t.grab&&t.grab[0]===`U`,u=!s,d=t=>Math.min(1,e*t);O+=((t.grounded?q(Math.atan(t.side/x2)*.85,-.75,.75):0)-O)*d(10);let f=t.rail&&t.roll?90:0;if(i.rotation.set(u?t.pitch*yR:Math.atan(t.tilt),-t.lean-(t.yaw+f)*yR-t.brake*1.25,-O),t.tumble>0&&i.rotation.set(D*9,D*5,0),i.position.y=0,a.position.y=0,u){let e=t.pitch*yR;i.position.set(0,1.003-1.003*Math.cos(e),0),i.position.z=-1.003*Math.sin(e)*Math.cos(i.rotation.y),i.position.x=-1.003*Math.sin(e)*Math.sin(i.rotation.y)}else i.position.set(0,0,0);t.tumble>0&&i.position.set(0,.8,0).sub(ER.set(0,1,0).applyEuler(i.rotation));let p=0,m=0,h=0,g=0;t.grab&&u&&(l?(g=1.72,m=D*15,(c===`u`||c===`d`)&&(p=1.2)):c===`l`?m=.65:c===`r`?m=-.65:c===`u`?p=-.55:c===`d`?h=.5:p=.3),o.rotation.set(p,m,h),ne.copy(o.rotation),E+=(g-E)*d(14),o.position.y=E;let oe=hR[ie],ue=u&&t.grab===`S`&&t.tumble<=0&&!!oe;ue&&N<.02&&(P=0),N+=(+!!ue-N)*d(ue?11:17),(!ue&&N<.02||t.tumble>0||!oe)&&(N=0),P+=e,N&&(k.nod=k.look=k.bend=0,k.knees[0].set(.35,.1,1),k.knees[1].set(-.35,.1,1),k.lie.order=`YXZ`,oe.go(k,P));let de=.8-Math.abs(O)*.2-Math.min(.12,t.speed*.003);t.stand?de=.9:t.tumble>0?de=.6:t.wind?de=.5:u?de=t.grab?.5:.66:t.tuck>.3&&(de=.5),de-=Math.max(0,t.landed)*.34,T+=(q(de,.42,1)-T)*d(de>T?9:16);let me=(e,t)=>e+(t-e)*N,ge=Math.max(0,-O),_e=me(.13+.76*T,aR),ve=me(.03-(1-T)*.2-ge*.1+Math.max(0,O)*.06,0),ye=me(.12+(1-T)*1.25*(1-Math.max(0,O)*.8)+t.tuck*.35+ge*.2+n*.3,k.bend),be=me(s?.35-t.tuck*.2:.15,0);if(a.quaternion.identity(),a.position.set(0,0,0),N){if(j.setFromEuler(k.turn),a.quaternion.slerp(ee.copy(j).multiply(M),N),a.position.copy(A).sub(re.copy(A).applyQuaternion(a.quaternion)),o.position.x=0,o.position.z=0,o.position.lerp(re.copy(k.deck).sub(A).applyQuaternion(j).add(A),N),o.quaternion.slerp(ee.setFromEuler(k.lie).premultiply(j).multiply(te),N),F?.of!==ie){ae();let e=oe.light?.();e&&(F={...e,of:ie},i.add(e.root))}F&&(F.tick?.(P),F.root.visible=!0,F.root.quaternion.copy(j),F.root.position.copy(A).sub(re.copy(A).applyQuaternion(j)).multiplyScalar(N),F.root.scale.setScalar(N))}else o.position.x=o.position.z=0,F&&(F.root.visible=!1);y.position.set(ve,_e,0),y.rotation.set(0,be,-ye),b.rotation.set(0,1.15-be,ye*.75);for(let e of _){if(l&&u?e.foot.set(.12+.2*Math.sin(D*9+e.sd),_e-.62,e.sd*.3):e.foot.set(0,.11,e.sd*.27).applyEuler(ne),N){let t=k.feet[e.sd<0?0:1];e.foot.lerp(re.set(t.z,t.y,-t.x),N)}e.hip.set(ve,_e,e.sd*.1);let t=he(e.thigh,e.shin,e.hip,e.foot,.44,.44,_R,e.k);e.knee.position.copy(e.k),e.boot.position.copy(t),e.boot.position.x+=.03}for(let e of v){let r=e.sd;if(e.sh.set(.02,.5,r*.23).applyEuler(y.rotation).add(y.position),t.tumble>0?e.to.set(.2,_e+.6+Math.sin(D*20+r)*.2,r*.55):n?e.to.set(n*.62,_e+.42,r*.16):l&&u?e.to.set(.05,E-.08,r*.2):t.grab&&u&&(c===`l`||c===`u`?r<0:r>0)?(c===`l`?e.to.set(0,.1,-.62):c===`r`?e.to.set(0,.1,.62):c===`u`?e.to.set(-.17,.08,-.05):c===`d`?e.to.set(.17,.08,.42):e.to.set(.17,.08,.05),e.to.applyEuler(ne)):t.grab&&u?e.to.set(.05,_e+.78,r*.52):t.tuck>.3&&s?e.to.set(.34,_e+.02,r*.1):u?e.to.set(.16,_e+.34+Math.sin(D*9+r)*.05,r*.6):e.to.set(.2+O*.14+t.brake*.1,_e+.16-r*.05-Math.abs(O)*(O*r>0?.05:.4)+t.brake*.2,r*(.54-t.tuck*.2)),N){let t=k.hands[r<0?0:1];e.to.lerp(re.set(t.z,t.y,-t.x),N)}e.now.lerp(e.to,d(N?34:12));let i=he(e.up,e.fore,e.sh,e.now,.3,.29,vR,e.k);e.hand.position.copy(i),e.elbow.position.copy(e.k),e.cuff.position.copy(i).lerp(e.k,.22)}if(le){let[e,n]=_,r=e=>{let[t,n,r]=pe(e.foot);return[t,n+.01,r-.04,l&&u?.3:0,0]},i=function(e){let t=Array.from({length:20},()=>new H),n=e.hips??[0,0,0,0,0,0],r=new H().makeTranslation(n[0],rC.y+n[1],n[2]).multiply(mC(n,3)),i=r.clone().multiply(new H().makeTranslation(0,iC.y-rC.y,0)).multiply(mC(e.chest??[0,0,0])),a=i.clone().multiply(new H().makeTranslation(0,aC.y-iC.y,0)).multiply(mC(e.head??[0,0,0]));t[nC.hips]=bC(r.clone(),rC),t[nC.chest]=bC(i.clone(),iC),t[nC.head]=bC(a.clone(),aC);let o=[];for(let n of[1,-1]){let r=n>0,i=t[nC.chest],a=new V(...(r?e.handL:e.handR)??[n*.245,.885,.03]).applyMatrix4(i);r&&e.wristL&&a.set(...e.wristL);let s=new V(...(r?e.elbowL:e.elbowR)??[n*.35,-.1,-1]).transformDirection(i),c=[oC(n),sC(n),cC(n)],l=c[0].clone().applyMatrix4(i),u=r?nC.foreL:nC.foreR;if(yC(t,r?nC.armL:nC.armR,u,l,a,s.z>0?s.setZ(-.01):s,c,.995),r&&e.rollL){let n=c[2].clone().sub(c[1]).normalize();bC(t[u].multiply(new H().makeTranslation(c[1])).multiply(new H().makeRotationAxis(n,e.rollL)),c[1])}let d=()=>new V(n*.228,.81,.03).applyMatrix4(t[u]),f=r?e.palmL:e.palmR;if(f){let e=new V;for(let n=0;n<5;n++)a.add(e.set(...f).sub(d())),yC(t,r?nC.armL:nC.armR,u,l,a,s,c,.995)}o.push(d());let p=(r?e.footL:e.footR)??[n*.1,.09,0,0,n*.14],m=[lC(n),uC(n),dC(n)],h=new V(...(r?e.kneeL:e.kneeR)??[n*.12,0,1]),g=yC(t,r?nC.thighL:nC.thighR,r?nC.shinL:nC.shinR,m[0].clone().applyMatrix4(t[nC.hips]),new V(p[0],p[1],p[2]),h,m,.998);t[r?nC.footL:nC.footR]=bC(new H().makeTranslation(g).multiply(mC([p[3]??0,p[4]??0,0])),m[2])}let s=(e,t)=>new H().makeTranslation(e).multiply(mC(t));t[nC.left]=s(e.bags===`down`?new V(.34,.3,.02):o[0],e.left??[0,0,0]),t[nC.right]=s(o[1],e.right??[0,0,0]),t[nC.phone]=t[nC.foreL].clone().multiply(vC).scale(new V().setScalar(+!!e.phone));let c=e=>new V().setScalar(+!!e);t[nC.cup]=s(o[1],e.right??[0,0,0]).scale(c(e.cup)),t[nC.sticks]=s(o[1],e.right??[0,0,0]).scale(c(e.sticks)),t[nC.umbrella]=e.umbrella===`up`?s(o[1],[.05,0,.06]):s(o[1],[Math.PI-.12,0,0]).scale(new V().setScalar(e.umbrella===`none`?0:1));let l=e.ground??[0,0,0];return t[nC.ground]=new H().makeTranslation(l[0],l[1],l[2]),t}({hips:[0,_e-.9,ve-.03,ye*.45,0,0],chest:[ye*.55,be,0],head:[me(-ye*.8,k.nod),me(1-be*.5,k.look),0],footL:r(e),footR:r(n),kneeL:N?k.knees[0].toArray():[.35,.1,1],kneeR:N?k.knees[1].toArray():[-.35,.1,1],palmL:pe(v[0].now),palmR:pe(v[1].now),elbowL:[.8,-.6,-.7],elbowR:[-.8,-.6,-.7]});le.forEach((e,t)=>{e.matrix.copy(i[t]),e.matrixWorldNeedsUpdate=!0}),se.matrix.copy(i[nC.head]).multiply(ce.makeTranslation(0,1.625,.105)),se.matrixWorldNeedsUpdate=!0,fe&&(fe.step(D,u?3:Math.min(3,t.speed*.1)),fe.head.matrix.copy(i[nC.head]).multiply(ce.makeTranslation(0,1.6,.01)).scale(ER.setScalar(1.5)),fe.hips.matrix.copy(i[nC.hips]).multiply(ce.makeTranslation(0,.93,.24)).scale(ER.setScalar(1.6)),fe.head.matrixWorldNeedsUpdate=fe.hips.matrixWorldNeedsUpdate=!0),se.updateWorldMatrix(!0,!1),w.setFromMatrixPosition(se.matrixWorld)}i.updateWorldMatrix(!0,!0),le||w.setFromMatrixPosition(b.matrixWorld),C.copy(w),C.y-=.2,S.forEach((t,n)=>{let i=n?S[n-1]:C;t.y-=e*1.4,t.x+=Math.sin(D*17+n*.9)*e*.5,ER.subVectors(t,i);let a=ER.length()||1;a>6?t.copy(i):a>.13&&t.copy(i).addScaledVector(ER,.13/a),x[n].position.copy(t).sub(r.position),x[n].lookAt(i.x,i.y,i.z),x[n].rotateY(0),x[n].scale.set(.16-n*.008,.025,.16)})},become:async function(e){let t=e===CL,r=t?`service-robot`:e,i=r===`service-robot`,a=++de,[o,s]=await Promise.all([CS(r,new AbortController().signal),new tm().loadAsync(`/asi-tricky-terminus/people/${r}.webp`)]);if(a!==de){o.dispose(),s.dispose();return}ue&&(oe.remove(ue),ue.geometry.dispose(),ue.material.map?.dispose(),ue.material.dispose(),ue.skeleton.dispose()),fe?.dispose(),fe=void 0,ie=e,ae(),t&&(function(e){let t=e.getAttribute(`skinIndex`),n=e.getAttribute(`skinWeight`),r=e.getIndex(),i=[],a=e=>(t.getX(e)===nC.head?n.getX(e):0)+(t.getY(e)===nC.head?n.getY(e):0)>.5;for(let e=0;e<r.count;e+=3){let t=[r.getX(e),r.getX(e+1),r.getX(e+2)];t.every(a)||i.push(...t)}e.setIndex(i)}(o),fe=function(e){let t=[],n=[],r=function(e,t,n,r){let i=new li;i.name=`avatar-cyber-fox`;let a=e=>(n.push(e),e),o=e=>(r.push(e),e),s=o(new Tf({color:`#232b40`,roughness:.32,metalness:.62,emissive:`#1d263b`,emissiveIntensity:.68})),c=o(new Tf({color:`#dfb05c`,roughness:.26,metalness:.82,emissive:`#523915`,emissiveIntensity:.48})),l=o(new _s({color:e.clone().multiplyScalar(1.35)})),u=o(new _s({color:t.clone().multiplyScalar(1.35)})),d=o(new _s({color:`#74f7ff`})),f=new li;f.position.set(0,.44,0),i.add(f);let p=new G(a(new nu(.22,.21,.36)),s),m=new G(a(new nu(.232,.03,.28)),l);m.position.y=.04;let h=new G(a(new nu(.046,.042,.3)),c);h.position.y=.12,f.add(p,m,h);let g=new li;g.position.set(0,.15,.16),f.add(g);let _=new G(a(new nu(.18,.16,.17)),s),v=new G(a(new ou(.065,.14,4)),s);v.rotation.x=Math.PI/2,v.rotation.z=Math.PI/4,v.position.set(0,-.02,.115);let y=new G(a(new uf(.019,0)),u);y.position.set(0,-.01,.19);let b=new G(a(new hf(.034,.0055,6,16,Math.PI*.85)),o(new _s({color:`#ffd97a`})));b.position.set(0,-.038,.142),b.rotation.z=Math.PI*1.075,b.visible=!1,g.add(_,v,y,b);let x=new U(`#ffe08a`),S=new U(`#3cf0ff`),C=new U(`#ffffff`),w=new U(`#74f7ff`),T=[],E=[];for(let e of[-1,1]){let t=new li;t.position.set(e*.068,.088,-.015);let n=new G(a(new ou(.044,.16,4)),s);n.position.y=.078;let r=new G(a(new ou(.024,.115,4)),e>0?l:u);r.position.set(0,.074,.012),t.add(n,r),t.rotation.z=-e*.18,g.add(t),T.push(t);let i=new G(a(new nu(.038,.021,.016)),d);i.position.set(e*.056,.022,.088),i.rotation.z=-e*.16,g.add(i),E.push(i)}let D=new G(a(new au(.005,.012,.16,6)),u);D.rotation.x=Math.PI/2,D.position.set(0,-.01,.15),D.visible=!1,g.add(D);let O=[];for(let[e,t]of[[.08,.105],[-.08,.105],[.08,-.115],[-.08,-.115]]){let n=new li;n.position.set(e,-.08,t);let r=new G(a(new nu(.052,.19,.054)),s);r.position.y=-.085;let i=new G(a(new nu(.054,.15,.06)),c);i.position.set(0,-.23,.006),n.add(r,i),f.add(n),O.push(n)}let k=[];for(let e of[-1,1]){let t=new li;t.position.set(e*.044,.06,-.16);let n=new G(a(new ou(.058,.26,5)),s);n.rotation.x=-Math.PI*.18,n.position.set(e*.028,.11,-.065);let r=new G(a(new uf(.045,0)),e>0?l:u);r.position.set(e*.042,.23,-.125),t.add(n,r),f.add(t),k.push(t)}let A=new li;return A.position.set(0,.06,0),g.add(A),{root:i,head:g,tails:k,gearAnchor:A,step(e,t){let{speed:n,pitch:r,emote:i,seated:a}=e,o=fn.clamp(e.gazeYaw??0,-r2,r2),s=Math.max(0,Math.min(e2,e.expr??0)),c=Math.min(1,n/3.2),l=t*(4.5+n*2.2),u=a?-.14:0,p=i===4?Math.abs(Math.sin(t*7.2))*.12:c*Math.abs(Math.sin(l*2))*.035;f.position.y=.44+u+p,f.rotation.x=i===2?.26*Math.sin(t*4.2)+.14:i===1?-.18:a?-.2:0,f.rotation.y=i===4?Math.sin(t*5.4)*.36:0,g.rotation.y=o*.88,g.rotation.x=-r*.82+(i===2?.32*Math.abs(Math.sin(t*4.2)):0),g.rotation.z=i===1?Math.sin(t*8)*.16:s===1?.06:0,D.visible=i===3,b.visible=s===1,d.color.copy(s===1?x:s===2?S:s===3||e.eyeContact?C:w);let m=fn.clamp(o*.016,-.012,.012);T.forEach((e,n)=>{let r=n===0?-1:1,a=s===3?-.22:s===2?-.14:s===1?-.06:0;e.rotation.x=i===2?.32:i===3?-.18:a+Math.sin(t*2.3+n)*.05,e.rotation.z=-r*(s===3?.05:i===1||i===4||s===1?.09:.2)}),E.forEach((e,t)=>{let n=t===0?-1:1;e.position.x=n*.056+m;let r=s===3?1.65:s===2?.48:s===1?1.25:1,a=i===1||i===4?1.3:i===2?.55:1;e.scale.y=s>0?r:a,e.rotation.z=s===2?n*.24:-n*.16}),O.forEach((e,n)=>{if(i===1&&n===1)e.rotation.x=-.82+Math.sin(t*10)*.22,e.rotation.z=-.16*Math.sin(t*10);else{let t=n===0||n===3?0:Math.PI;e.rotation.x=c*Math.sin(l+t)*.55+(a&&n>=2?.48:0),e.rotation.z=0}}),k.forEach((e,n)=>{let r=n===0?-1:1,a=i===1||i===4?3:1.1+c*1.4;e.rotation.y=r*.14+Math.sin(t*3.4*a+n*1.1)*.2,e.rotation.x=Math.cos(t*2.2+n)*.06})}}}(new U(e),new U(0xff4fa8),t,n),i=new li,a=new li;r.head.position.set(0,0,0),i.add(r.head),a.add(...r.tails);for(let e of n)e instanceof Tf&&(e.metalness=.15,e.color.multiplyScalar(2.1),e.emissiveIntensity=1.1);for(let e of[i,a])e.matrixAutoUpdate=!1,e.traverse(e=>{e.castShadow=!0});return{head:i,hips:a,step:(e,t)=>r.step({speed:t,pitch:0,emote:0,seated:!1},e),dispose(){for(let e of[...t,...n])e.dispose();i.removeFromParent(),a.removeFromParent()}}}(n),oe.add(fe.head,fe.hips)),s.flipY=!1,s.colorSpace=ft,s.anisotropy=4,le=Array.from({length:20},()=>{let e=new pc;return e.matrixAutoUpdate=!1,e});let c=ue=new fc(o,new Ef({map:s,color:t?5925532:0xffffff,emissive:t?6583464:0xffffff,emissiveMap:s,emissiveIntensity:.34}));c.add(...le),c.bind(new _c(le,le.map(()=>new H)),new H),c.frustumCulled=!1,c.castShadow=!0,oe.add(c),oe.visible=!0,se.visible=!i,y.visible=!1;for(let e of[..._.flatMap(e=>[e.thigh,e.shin,e.knee,e.boot]),...v.flatMap(e=>[e.up,e.fore,e.elbow,e.cuff,e.hand])])e.visible=!1},dispose:function(){de++,ae(),fe?.dispose(),ue?.geometry.dispose(),ue?.skeleton.dispose(),r.traverse(e=>{if(e instanceof G)for(let t of[e.material].flat())t.map?.dispose(),t.dispose()})},hide(e){oe.visible=!e&&!!le;for(let t of x)t.visible=!e;le||(a.visible=!e)}}}var tz=[{id:`neon`,title:`Neon`,by:`Scott Buckley`,file:`neon.mp3`},{id:`pursuit`,title:`Pursuit`,by:`Scott Buckley`,file:`pursuit.mp3`},{id:`terminus`,title:`Terminus`,by:`Scott Buckley`,file:`terminus.mp3`},{id:`electric`,title:`Electric Dreams`,by:`Scott Buckley`,file:`electric-dreams.mp3`},{id:`beat`,title:`House beat`,by:``}],nz={gate:`neon`,hill:`pursuit`},rz=e=>tz.find(t=>t.id===e),iz=[`mix`,...tz.map(e=>e.id),`off`],az=.3;function oz(e,t,n=!1){let r=Math.abs(t.s-e.s),i=Math.abs(t.x-e.x),a=Math.abs(t.y-e.y);if(r>3||i>3.4||a>2)return`miss`;let o=r<=1.4&&i<=2.5&&a<=1.2;return n?o?`soft`:`braced`:o?`hard`:`soft`}function sz(e,t){let n,r=1;for(let i of t){let t=Math.hypot((i.s-e.s)/7,(i.x-e.x)/5.5,(i.y-e.y)/5);t<r&&(r=t,n=i)}return n}var cz=[4649215,0xff4fa8,0xffc02e,8257370,0xb18bff,0xff7a3c],lz=(e,t)=>e<0||e>.6?0:e<.3-.08?-t*.35*Math.min(1,e/.12):t*Math.min(1,1-(e-az-.08)/.22),uz=(e,t,n)=>e+(t-e)*n,dz=[0,1,0],fz=.6,pz=[99,13,9,6],mz=[0,.8,1.2,1.5];function hz(){let e=new AudioContext,t=e.createGain(),n=e.createDynamicsCompressor();t.connect(n),n.connect(e.destination);let r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=(n,i,a)=>{let o=e.createBufferSource(),s=e.createBiquadFilter(),c=e.createGain();return o.buffer=r,o.loop=!0,s.type=n,s.frequency.value=i,s.Q.value=a,c.gain.value=0,o.connect(s),s.connect(c),c.connect(t),o.start(),{f:s,g:c}},o=a(`bandpass`,500,.6),s=a(`highpass`,2600,.7),c=a(`bandpass`,3400,7),l=a(`bandpass`,900,.5),u=e.createOscillator(),d=e.createBiquadFilter(),f=e.createGain();u.type=`sawtooth`,d.type=`lowpass`,d.frequency.value=300,f.gain.value=0,u.connect(d),d.connect(f),f.connect(t),u.start();let p=e.createGain(),m=e.createBiquadFilter();p.gain.value=.5,m.type=`lowpass`,m.frequency.value=900,m.Q.value=1.4,p.connect(m),m.connect(t);let h=e.createBiquadFilter();h.type=`lowshelf`,h.frequency.value=130,h.gain.value=0,h.connect(p);let g=new Map,_=`beat`;function v(n,r,i,a,o=0,s=0,c=t){let l=s||e.currentTime,u=e.createOscillator(),d=e.createGain();u.type=i,u.frequency.setValueAtTime(n,l),o&&u.frequency.exponentialRampToValueAtTime(o,l+r),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(a,l+.006),d.gain.exponentialRampToValueAtTime(1e-4,l+r),u.connect(d),d.connect(c),u.start(l),u.stop(l+r+.02)}function y(n,i,a,o=0,s=t,c=`highpass`){let l=o||e.currentTime,u=e.createBufferSource(),d=e.createBiquadFilter(),f=e.createGain();u.buffer=r,d.type=c,d.frequency.value=i,f.gain.setValueAtTime(a,l),f.gain.exponentialRampToValueAtTime(1e-4,l+n),u.connect(d),d.connect(f),f.connect(s),u.start(l,Math.random()),u.stop(l+n+.02)}let b=(t,n,r,i)=>t.forEach((t,a)=>v(t,.28,r,i,0,e.currentTime+a*n)),x=60/156/4,S=e=>440*2**((e-69)/12),C=[[52,59,62,67],[52,59,62,67],[48,55,59,64],[50,57,62,66],[52,59,62,67],[52,59,64,67],[45,52,60,64],[47,54,57,63]],w=[0,7,3,10,7,12,10,7],T=0,E=0,D=0;function O(t,n){for(T<e.currentTime-.3&&(T=e.currentTime+.05);T<e.currentTime+.14;){let e=E%16,r=(E>>4)%8,i=C[r],a=T;if(`x.....x...x.....`[e]===`x`&&v(155,.16,`sine`,.62,40,a,p),`....x..x.x..x..x`[e]===`x`){let t=e===4||e===12?1:.32;y(.12,1400,.34*t,a,p),v(210,.08,`triangle`,.2*t,130,a,p)}if(y(.025,8e3,e%4==2?.13:.05,a,p),`x..x..x.x..x.xx.`[e]===`x`&&v(S(i[0]-12),x*1.8,`sawtooth`,.2,e===13?S(i[0]):0,a,p),t&&`...x......x..x..`[e]===`x`)for(let e of i.slice(1))v(S(e+12),.11,`square`,.035,0,a,p);t&&(n||r>3)&&e%2==0&&v(S(i[0]+24+w[(e/2+r)%8]),x*1.7,`square`,n?.055:.034,0,a,p),T+=x,E++}}return{context:e,out:t,play:function(t){if(t===_)return;_=t;for(let[n,r]of g)n!==t&&(r.g.gain.setTargetAtTime(0,e.currentTime,.25),setTimeout(()=>{_!==n&&r.el.pause()},1200));let n=rz(t);if(!n?.file)return;let r=g.get(t);if(!r){let i=new Audio(`/asi-tricky-terminus/whiteout/music/${n.file}`),a=e.createGain();i.loop=!0,a.gain.value=0,e.createMediaElementSource(i).connect(a),a.connect(h),g.set(t,r={el:i,g:a})}r.g.gain.setTargetAtTime(1,e.currentTime,.25),r.el.play().catch(()=>{_===t&&(_=``)})},players:g,sleep(t){let n=g.get(_);t?(n?.el.pause(),e.suspend()):(e.resume(),n?.el.play().catch(()=>{}))},hear(n){switch(n.type){case`jump`:v(180,.2,`triangle`,.2,560),y(.14,1800,.13);break;case`land`:v(115,.22,`sine`,.32+n.hard*.2,42),y(.28,800,.16+n.hard*.14),D=Math.max(D,.3+n.hard*.3);break;case`trick`:{let t=440*2**(Math.min(n.count,14)/12);v(t,.1,`square`,.06),v(t*1.5,.2,`square`,.05,0,e.currentTime+.06);break}case`bank`:b([392,494,587,784],.055,`triangle`,.14),D=1;break;case`over`:b([294,392,494,587,784,988],.06,`sawtooth`,.07),y(1.2,400,.2,0,t,`bandpass`),D=1;break;case`sign`:b([294,440,587,880,1175],.045,`sawtooth`,.07),y(.5,700,.2,0,t,`bandpass`),D=1;break;case`letter`:b([784,988,1175],.05,`square`,.06);break;case`cell`:v(1480,.08,`sine`,.1,2100);break;case`rail`:v(2100,.14,`square`,.05,1500),y(.1,5e3,.16);break;case`glass`:for(let t=0;t<9;t++)v(2200+Math.random()*4200,.12+Math.random()*.3,`sine`,.05,0,e.currentTime+Math.random()*.16);y(.4,4200,.34);break;case`knock`:v(n.hard?120:170,.18,`sine`,.4,46),y(.16,900,.3),n.hard&&(b([523,659,784],.05,`square`,.06),D=1);break;case`crash`:y(.55,300,.42,0,t,`lowpass`),v(150,.4,`sawtooth`,.15,38);break;case`finish`:b([392,494,587,784,587,784,988],.11,`triangle`,.16),D=1.4}},tick(t,n,r){let i=e.currentTime,a=r?1:.2,d=(e,t,n=.06)=>e.setTargetAtTime(t,i,n),g=r&&!n.grounded&&!n.rail&&n.air>.35;D=Math.max(0,D-t*.35),d(o.g.gain,a*q(n.sp/36,0,1)*(n.grounded?.13:.3)),d(o.f.frequency,350+n.sp*20),d(s.g.gain,r&&n.grounded&&n.tumble<=0?.018+q(n.sp/32,0,1)*.03+Math.min(1.2,Math.abs(n.side)/x2)*.13+n.brake*.22:0),d(s.f.frequency,2600-n.brake*1500),d(c.g.gain,n.rail?.22:0,.03),d(f.gain,n.boosting?.17:0),d(u.frequency,n.boosting?74+n.v*1.4:56,.2),d(l.g.gain,.5*D*(.1+.3*q((n.s-1750)/120,0,1))+.05*q((n.s-1750)/120,0,1),.15);let v=_===`beat`,y=r&&n.over>0;d(m.frequency,r&&n.tumble>0?380:g?620:!r&&v?1e3:16e3,g?.12:.05),d(p.gain,(g?.62:.5)*(v?1:r?y?1.5:1.15:.9),.1),d(h.gain,y?6:0,.2),v&&O(r,n.over>0)}}}var gz=new URLSearchParams(location.search),Q=e=>document.getElementById(e),_z=matchMedia(`(pointer:coarse)`).matches,vz=gz.get(`quality`)===`low`||_z,yz=matchMedia(`(prefers-reduced-motion: reduce)`).matches,bz=(e,t)=>{try{if(t===void 0)return localStorage.getItem(`terminus.whiteout.`+e);localStorage.setItem(`terminus.whiteout.`+e,t)}catch{}return null},xz=new ty({canvas:Q(`view`),antialias:vz,powerPreference:`high-performance`});xz.toneMapping=4,xz.toneMappingExposure=1.12,xz.shadowMap.enabled=!vz,xz.shadowMap.type=1,xz.info.autoReset=!1;var Sz=new n,Cz=new hm(66,1,.12,9e3),wz=new t(1183270,60,420);Sz.fog=wz,Sz.background=new U(460303);var Tz=new rm(0xb8c8ff,2761792,.95),Ez=new bm(0xcfdcff,1.7),eB=new V(-.5,.82,.28);Ez.castShadow=!vz,Ez.shadow.mapSize.set(2048,2048),Ez.shadow.bias=-9e-4,Ez.shadow.normalBias=.25,Object.assign(Ez.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:10,far:260}),Ez.shadow.camera.updateProjectionMatrix();var tB=new _m(0xffffff,0,16,1.6);Sz.add(Tz,Ez,Ez.target,tB),await new Promise(e=>setTimeout(e,30));var nB=function(e){let t=new li,n=[],r=v2(77),i=(e,t)=>e+r()*(t-e),a=(e,r,i)=>(t.add(e),n.push({from:r,to:i,mesh:e}),e),o=new e9,s=new e9(`tube`),c=new e9,l=(e,t,n,r,i,a,s,c=0,l=0)=>o.add(b9,y9(e,t,n,r,i,a,0,c,l),s,n),u=[];for(let e=4,t=0;e<y2-10;e+=19,t++){let n=_7(e),r=x4(e),i=p4(e),a=e>1e3&&e<1290?7:6+t%3*3;C4(e)?(h7(r.left+2.2,i+a,e,t%2?n.a:n.b,1.5,12),h7(r.right-2.2,i+a,e+9,t%2?n.b:n.a,1.5,12),t%3==0&&h7(u4(e),i+17,e,0xcfe6ff,.75,18)):u.push([r.left+3.2,e,t%2?n.a:n.b],[r.right-3.2,e+9,t%2?n.b:n.a])}for(let e of w4)e.name&&(h7(u4(e.s1)-9,p4(e.s1)+3,e.s1-3,0xff2f8e,1.6,8),h7(u4(e.s1)+9,p4(e.s1)+3,e.s1-3,1624319,1.6,8));for(let[e,t,n]of u)h7(e,f3(e,t)+6,t,n,1.5,11);let d=(e,t,n,r)=>{for(let i=t;i<n;i+=5){let t=e(i),n=e(i+4),a=f3(t,i)+.55,o=f3(n,i+4)+.55;_4(t,i).out<.2||s.add(b9,y9((t+n)/2,(a+o)/2,i+2,.13,.16,Math.hypot(4,n-t,o-a),Math.atan2(o-a,4),Math.atan2(-(n-t),4),0),r(i),i)}};for(let e of[-1,1])d(t=>u4(t)+e*(f4(t)+1.2),20,b2,t=>e<0?_7(t).a:_7(t).b),m4.forEach((t,n)=>d(r=>u4(r)+h4(n,r)+e*(t.w+1),t.s0+30,t.s1-30,()=>t.ice?3726591:0xffd23c));let f=v7({map:n9(256,256,e=>{let t=e.createImageData(256,256),n=v2(11);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let i=Math.sin(r/256*6.2832*20),a=Math.sin(r/256*12.566+Math.sin(e/256*6.2832)*1.3)*Math.sin(e/256*18.85+1),o=n(),s=226+i*9+a*6+(o-.5)*18+(o>.985?26:0),c=(e*256+r)*4;t.data[c]=s-6,t.data[c+1]=s-1,t.data[c+2]=s+6,t.data[c+3]=255}e.putImageData(t,0,0)},!0)}),p=[0,0,0],m=e?34:52;for(let e=0;e<y2-2;e+=100){let t=[],n=[],r=[],i=[],o=[],s=[],c=Math.min(50,(y2-2-e)/2);for(let a=0;a<=c;a++){let s=e+a*2,c=x4(s);for(let e=0;e<=m;e++){let a=g2(c.left-.6,c.right+.6,e/m),l=f3(a,s),u=(f3(a+.6,s)-f3(a-.6,s))/1.2,d=(f3(a,s+.6)-f3(a,s-.6))/1.2,f=Math.hypot(u,1,d);t.push(a,l,-s),n.push(-u/f,1/f,d/f),o.push(a/7,s/7);let h=_4(a,s),g=h.out,_=g>0?Math.max(.6,1-g*.035):1,v=h.lane>=0&&m4[h.lane].ice?Math.min(1,Math.max(0,.5-g)):0;r.push(g2(.83*_,.16,v),g2(.9*_,.55,v),g2(_,.95,v)),g7(a,l,s,-u/f,1/f,d/f,p),i.push(p[0]*.8,p[1]*.8,p[2]*.8)}}for(let e=0;e<c;e++)for(let t=0;t<m;t++){let n=e*(m+1)+t,r=n+m+1;s.push(n,n+1,r,n+1,r+1,r)}let l=new G(C9(t,n,r,i,o,s),f);l.receiveShadow=!0,a(l,e-10,e+110)}for(let[e,t,n]of u){let r=f3(e,t);l(e,r+2.9,t,.16,6.4,.16,3818062),s.add(b9,y9(e,r+6.1,t,.34,.9,.34),n,t)}{let e=x4(0),t=p4(0),n=e.right-e.left+4,r=(e.left+e.right)/2,i=n/12;h7(r-11,t+5,3,0xff2f8e,2.2,10),h7(r+11,t+5,3,1624319,2.2,10),h7(r,t+13,4,0xcfe6ff,.8,14);for(let e=0;e<12;e++)for(let n=0;n<12;n++)l(r+(e-5.5)*i,t-1+n*3,-2-(e+n)%2*.12,i-.12,2.88,.5,(e*5+n*3)%7?7832730:9398872);l(r,t+1.6,-1.6,12,5.6,.5,1843760);for(let e=0;e<5;e++)l(r,t-.4+e*1.05,-1.3,11.4,.85,.2,4608874);for(let e of[-1,1])s.add(b9,y9(r+e*6.3,t+1.6,-1.2,.2,5.6,.2),e<0?0xff2f8e:1624319,0);let o=new G(new df(14,2.8),new _s({map:s9(ry.join(` `),`#ff4fa0`,`山頂冷凍倉庫`,1280,256),fog:!1}));o.position.set(r,t+6.2,1.1),o.rotation.y=Math.PI,a(o,-20,60)}let h=v7({map:n9(512,512,e=>{let t=v2(4);e.fillStyle=`#8b939c`,e.fillRect(0,0,512,512);for(let n=0;n<4;n++)for(let r=0;r<2;r++){let i=126+t()*34;e.fillStyle=`rgb(${i},${i+5},${i+12})`,e.fillRect(r*256+3,n*128+3,250,122),e.fillStyle=`rgba(20,24,32,.55)`;for(let[t,i]of[[10,10],[240,10],[10,112],[240,112]])e.fillRect(r*256+t,n*128+i,5,5);let a=e.createLinearGradient(0,n*128+126,0,n*128+70);a.addColorStop(0,`rgba(230,242,255,.5)`),a.addColorStop(1,`rgba(230,242,255,0)`),e.fillStyle=a,e.fillRect(r*256,n*128+70,256,56)}for(let n=0;n<26;n++){let n=t()*512,r=t()*512,i=30+t()*120,a=e.createLinearGradient(0,r,0,r+i);a.addColorStop(0,`rgba(92,48,26,.5)`),a.addColorStop(1,`rgba(92,48,26,0)`),e.fillStyle=a,e.fillRect(n,r,2+t()*7,i)}for(let n=0;n<900;n++)e.fillStyle=`rgba(${t()<.5?`10,14,20`:`240,248,255`},${t()*.13})`,e.fillRect(t()*512,t()*512,1+t()*9,1+t()*3)},!0),side:2}),g=e?26:44;for(let[e,t]of S4)for(let n=e;n<t;n+=100){let e=[],r=[],i=[],o=[],s=[],c=[],l=Math.ceil(Math.min(25,(t-n)/4));for(let t=0;t<=l;t++){let a=n+t*4,c=0,l=t9(a,0);for(let t=0;t<=g;t++){let n=t/g,u=t9(a,n),d=t9(a,Math.min(1,n+.01)),f=t9(a,Math.max(0,n-.01)),m=d.x-f.x,h=d.y-f.y,_=Math.hypot(m,h)||1,v=h/_,y=-m/_;c+=Math.hypot(u.x-l.x,u.y-l.y),l=u,e.push(u.x,u.y,-a),r.push(v,y,0),s.push(c/13,a/13),i.push(.3,.33,.4),g7(u.x,u.y,a,v,y,0,p),o.push(p[0],p[1],p[2])}}for(let e=0;e<l;e++)for(let t=0;t<g;t++){let n=e*(g+1)+t,r=n+g+1;c.push(n,n+1,r,n+1,r+1,r)}a(new G(C9(e,r,i,o,s,c),h),n-10,n+110)}let _=(t,n,r,i,a,o)=>{let s=e?16:26;for(let e=0;e<s;e++){let c=t9(n,e/s,r),l=t9(n,(e+1)/s,r),u=l.x-c.x,d=l.y-c.y;t.add(b9,y9((c.x+l.x)/2,(c.y+l.y)/2,n,Math.hypot(u,d)+i*.6,i,a,0,0,Math.atan2(d,u)),o,n)}};for(let e=10,t=0;e<y2-10;e+=15,t++)if(C4(e)&&_(o,e,.45,.9,.8,5857902),C4(e)?t%4==1:t%7==1&&e<1840){let n=_7(e);_(s,e,1.1,.16,.3,t%8==1?n.a:n.b)}for(let[e,t,n]of[[.07,.5,8226964],[.1,.28,0xb0662e],[.93,.5,8226964],[.35,.35,9410724],[.65,.35,9410724]])for(let r=12;r<y2-26;r+=12){if(!C4(r)||!C4(r+12))continue;let i=t9(r,e,1.5),a=t9(r+12,e,1.5),s=a.y-i.y,c=a.x-i.x;o.add(x9,y9((i.x+a.x)/2,(i.y+a.y)/2,r+6,t,Math.hypot(12,c,s)+.3,t,-Math.PI/2+Math.atan2(s,12)*1,0,0),n,r)}for(let e of[398,993,1298])_(o,e,-1.2,3.4,3.2,4542042),_(s,e+(e===993?-1.8:1.8),.7,.3,.3,e===993?0xff5a28:5232895);let v=v7({map:n9(256,256,e=>{e.fillStyle=`#eaf4ff`,e.fillRect(0,0,256,256),e.lineWidth=20,e.lineJoin=`miter`;for(let t=0;t<4;t++)e.strokeStyle=t%2?`#ff2f8e`:`#12a8e8`,e.beginPath(),e.moveTo(34,78+t*62),e.lineTo(128,24+t*62),e.lineTo(222,78+t*62),e.stroke();e.fillStyle=`#ff2f8e`,e.fillRect(0,0,256,13)})});for(let e of w4){let t=Math.min(e.w/2,f4(e.s1)+1.5),n=Math.max(4,Math.round(t)),r=[],i=[],o=[],c=[],u=[],d=[];for(let a=0;a<=10;a++)for(let s=0;s<=n;s++){let l=e.s0+e.len*a/10-(a===10?.001:0),d=u4(l)+e.off+g2(-t,t,s/n),f=p3(d,l)+.06,m=(p3(d,l)-p3(d,l-.3))/.3,h=Math.hypot(1,m);r.push(d,f,-l),i.push(0,1/h,m/h),u.push(s/n*Math.max(1,Math.round(t/6)),a/10),o.push(.95,.95,1),g7(d,f,l,0,1,0,p),c.push(p[0]+.1,p[1]+.1,p[2]+.1)}for(let e=0;e<10;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;d.push(r,r+1,i,r+1,i+1,i)}let f=new G(C9(r,i,o,c,u,d),v);f.receiveShadow=!0,a(f,e.s0-5,e.s1+5);let m=u4(e.s1)+e.off,h=p3(m,e.s1-.01),g=h-f3(m,e.s1+.3)+.8;l(m,h-g/2-.02,e.s1+.16,t*2,g,.22,3752526),s.add(b9,y9(m,h-.12,e.s1+.3,t*2,.13,.1),e.name?0xff2f8e:2148607,e.s1)}v.map.wrapS=_i;for(let e of m3){let t=Math.max(2,Math.round((e.s1-e.s0)/4)),n=_7(e.s0+20);for(let r=0;r<t;r++){let i=g2(e.s0,e.s1,r/t),a=g2(e.s0,e.s1,(r+1)/t),c=h3(e,i),u=h3(e,a),d=g3(e,i)-.1,f=g3(e,a)-.1,p=Math.hypot(a-i,f-d,u-c)+.08,m=Math.atan2(f-d,a-i),h=-Math.atan2(u-c,a-i);if(s.add(b9,y9((c+u)/2,(d+f)/2,(i+a)/2,.2,.13,p,m,h),r%2?n.b:n.a,i),o.add(b9,y9((c+u)/2,(d+f)/2-.16,(i+a)/2,.3,.16,p,m,h),0xaab6c4,i),r%2==0){let e=f3(c,i),t=d-e;t>.3&&l(c,e+t/2-.15,i,.14,t,.14,7174277)}}}let y=v7({map:n9(128,64,e=>{e.fillStyle=`#f2c230`,e.fillRect(0,0,128,64),e.fillStyle=`#14161c`;for(let t=-64;t<160;t+=40)e.beginPath(),e.moveTo(t,64),e.lineTo(t+20,64),e.lineTo(t+60,0),e.lineTo(t+40,0),e.fill()},!0)}),b=new e9;for(let e of T4){if(e.kind===`crate`){l(e.x,e.y+1.2,e.s,2.7,2.5,2.7,0x9a4e2a,.3);for(let t of[.15,1.2,2.3])l(e.x,e.y+t,e.s,2.85,.16,2.85,3358796,.3)}e.kind===`barrier`&&(b.add(b9,y9(e.x,e.y+.6,e.s,2.7,1.3,.7),0xffffff,e.s),l(e.x,e.y+.1,e.s,2.9,.4,1.2,5989230),s.add(b9,y9(e.x,e.y+1.45,e.s,.5,.3,.3),0xff3b1f,e.s)),e.kind===`pillar`&&x(e.x,e.s,1.7)}function x(e,t,n){let r=f3(e,t),i=r+15+17*Math.abs(Math.sin(t*1.7+e));o.add(S9,y9(e,(r+i)/2-1,t,n,i-r+2,n),9082790,t),o.add(S9,y9(e,r+.4,t,n*1.5,1.4,n*1.5),7108742,t),o.add(b9,y9(e,i-.4,t,n*3.4,1.7,n*2.6,0,.1,Math.sin(t+e)*.09),7108742,t),o.add(b9,y9(e,i+.6,t,n*3.1,.35,n*2.3,0,.1,Math.sin(t+e)*.09),0xe8f2ff,t),s.add(S9,y9(e,r+3.4,t,n+.05,.2,n+.05),5570512,t),s.add(S9,y9(e,r+9,t,n+.05,.12,n+.05),2787071,t)}let S=[0xb0532a,3108751,0xc9a23a,8095892,9056074,4029020];for(let e=34;e<385;e+=7.4)for(let t of[-1,1]){let n=x4(e),a=t<0?n.left+3.4:n.right-3.4,o=f3(a,e)-.5,s=e<130?3:5;if(!(_4(a-t*3,e).out<1.4)){for(let t of[-1.6,1.6])l(a+t,o+s*1.7,e,.22,s*3.4,.22,0xc0602a);for(let t=0;t<s;t++){if(l(a,o+t*3.4+.3,e+3.7,3.5,.18,7.4,4608092),r()<.2)continue;let n=i(1.4,2.7);c.add(b9,y9(a+i(-.2,.2),o+t*3.4+.4+n/2,e+3.7,2.7,n,i(3.4,6.2),0,i(-.05,.05)),S[r()*6|0],e),r()<.6&&c.add(b9,y9(a,o+t*3.4+.45+n,e+3.7,2.8,.13,4),0xe8f2ff,e)}}}for(let e of[-1,1])l(u4(8)+e*8,p4(8)+3.5,8,1,9,1.4,0xd0702a);l(u4(8),p4(8)+8,8,17,1.4,1.6,0xd0702a);let C=v7({map:n9(256,256,e=>{let t=v2(8);e.fillStyle=`#0b0d14`,e.fillRect(0,0,256,256);for(let n=0;n<8;n++)for(let r=0;r<6;r++)t()<.42||(e.fillStyle=[`#ffd38a`,`#ff9d5c`,`#9fe8ff`,`#ff86c0`][t()*4|0],e.globalAlpha=.35+t()*.65,e.fillRect(r*42+8,n*32+7,27,17),e.globalAlpha=.8,e.fillStyle=`#0b0d14`,t()<.5&&e.fillRect(r*42+8,n*32+7,27,17*t()),e.fillRect(r*42+21,n*32+7,2,17),e.globalAlpha=1)},!0)}),w=new e9;for(let e=548;e<970;e+=13)for(let t of[-1,1]){let n=x4(e),a=i(3,6),o=i(9,19),c=t<0?n.left+a/2:n.right-a/2,u=f3(c,e);_4(c-t*a/2,e).out<1.6||(w.add(b9,y9(c,u+o/2,e,a,o,11.4),0xffffff,e),l(c-t*.4,u+o+.3,e,a+1.2,.5,12,3818062),l(c-t*(a/2+.5),u+3.4,e,1.3,.16,10,[0xc23a5e,2787996,0xc98a2a][r()*3|0],0,t*.22),s.add(b9,y9(c-t*(a/2+.1),u+3.1,e,.1,.12,9.4),r()<.5?0xff9a4a:5234943,e))}let T=[[`氷点下`,`#5ce6ff`],[`ラーメン`,`#ff9a3c`],[`WAX`,`#ff4fa0`],[`質屋`,`#ffd84a`],[`HOTEL`,`#a77bff`],[`凍る街`,`#4fffd2`],[`24H`,`#ff5a4a`],[`カラオケ`,`#ff6ad5`],[`NOODLE`,`#ffb347`],[`薬`,`#5aff8c`]].map(([e,t])=>((e,t)=>n9(128,640,n=>{n.fillStyle=`#08090f`,n.fillRect(0,0,128,640),n.strokeStyle=t,n.lineWidth=6,n.strokeRect(8,8,112,624),n.textAlign=`center`,n.textBaseline=`middle`;let r=[...e],i=Math.min(108,590/r.length);n.font=`900 ${Math.min(88,i*.86)}px ${i9}`,r.forEach((e,a)=>a9(n,t,e,64,320+(a-(r.length-1)/2)*i,16))}))(e,t)).map(D),E=[[`EDGE CLINIC`,`#45e0ff`,`刃 研ぎます`],[`SECOND LUNG`,`#ff4f9a`,`酸素バー`],[`COLD CALL`,`#ffb03a`,`電話修理`],[`MITTEN BANK`,`#8dff6a`,`手袋 銀行`],[`LAST CHAIR`,`#b18bff`,`最終リフト`],[`BIG AIR BETS`,`#ff5a3c`,`配当 十二倍`]].map(([e,t,n])=>s9(e,t,n,1024,300)).map(D);function D(e){return new _s({map:e,color:new U(1.7,1.7,1.7),side:2})}for(let e=556,t=0;e<965;e+=17,t++)for(let n of[-1,1]){let r=x4(e),o=i(6,9.5),s=n<0?r.left+7.6:r.right-7.6,c=p4(e)+i(9,13),l=new G(new df(o/5,o),T[(t*2+(n>0?5:0))%T.length]);if(l.position.set(s,c,-e),a(l,e-260,e+10),t%3==1){let i=new G(new df(12,3.5),E[(t+(n>0?3:0))%E.length]);i.position.set(n<0?r.left+6.6:r.right-6.6,p4(e)+7,-e),i.rotation.y=-n*Math.PI/2*.78,a(i,e-300,e+20)}}for(let e=566,t=0;e<840;e+=23,t++){let n=x4(e);for(let r=1;r<14;r++){let i=r/14,a=g2(n.left+5,n.right-5,i),o=p4(e)+21-5*Math.sin(Math.PI*i);s.add(x9,y9(a,o,e,.42,.75,.42),(t+r)%3?0xff5a2a:0xffc04a,e)}}for(let e=1468;e<1840;e+=44)for(let t of[-29,-41,27,52]){let n=u4(e)+t,r=x4(e);n>r.left+3&&n<r.right-3&&_4(n,e).out>3&&x(n,e,1.9)}for(let e=1842;e<y2-40;e+=8)for(let t of[-1,1])for(let n=0;n<8;n++)l(u4(e)+t*(f4(e)+6+n*2.5),p4(e)+1.2+n*1.3,e+4,2.5,2.6+n*.3,8.1,n%2?3488842:4344668);for(let e of[-1,1])for(let t=1846;t<y2-40;t+=8){let n=u4(t)+e*(f4(t)+4.5);s.add(b9,y9(n,p4(t)+1.5,t+4,.12,.5,7.6,+Math.atan2(p4(t+8)-p4(t),8)),e<0?0xff2f8e:8019199,t)}let O=(e,t,n,r)=>{let i=f4(e)+1.6,o=u4(e),c=p4(e),u=10.5;for(let t of[-1,1])l(o+t*i,c+u/2,e,1,13.5,1.2,4937059),s.add(b9,y9(o+t*(i-.56),c+u/2,e,.1,u,.5),n,e);l(o,c+u+1.5,e,i*2+1,4.4,.8,2830909);let d=new G(new df(Math.min(17,i*1.8),Math.min(17,i*1.8)/4),D(s9(t,`#`+n.toString(16).padStart(6,`0`),r)));d.position.set(o,c+u+1.5,-e+.45),a(d,e-420,e+5)},k=[`搬入口`,`冷凍倉庫`,`看板通り`,`送風塔`,`鯨道`,`競技場`];T2.forEach((e,t)=>O(e.s?e.s+8:62,e.name.toUpperCase(),t%2?e.b:e.a,k[t])),m4.forEach((e,t)=>{let n=e.s0+74,r=u4(n)+h4(t,n),i=f3(r,n);for(let t of[-1,1])l(r+t*(e.w+1.6),i+3.4,n,.4,7.6,.4,4937059);let o=new G(new df(e.w*2+3,(e.w*2+3)/4.6),D(s9(e.name.toUpperCase(),e.ice?`#38dcff`:`#ffd23c`,e.ice?`近道   SHORTCUT`:``)));o.position.set(r,i+7.6,-n),a(o,n-380,n+5)}),O(b2,`FINISH`,0xff2f8e,`終点`);for(let[r,i,a]of[[o,v7(),!0],[c,v7(),!0],[b,y,!0],[w,C,!1],[s,x7(),!1]])for(let o of r.build(i,a&&!e))t.add(o.mesh),n.push(o);return{root:t,pieces:n}}(vz),rB=function(e){let t=new li,n=[],r=v2(31),i=new ci,a=new U,o=(e,r,i)=>(t.add(e),n.push({from:r,to:i,mesh:e}),e),s=new Ef({color:3818319,side:2}),c=[],l=new nu(1,1,.12),u=new hf(1,.07,8,40);function d(e,t,n,r,i,a,d){let f=new li,p=new li;f.position.set(e,t,-n),i===`wall`?f.rotation.y=e<u4(n)?Math.PI/2:-Math.PI/2:f.rotation.x=Math.PI/2;let m=new G(new iu(r*.98,40),new _s({color:new U(a).multiplyScalar(1.5),side:2,map:n9(128,128,e=>{let t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.5,`#888`),t.addColorStop(1,`#181818`),e.fillStyle=t,e.fillRect(0,0,128,128)})}));m.position.z=i===`wall`?-.8:.8;let h=new G(u,s);h.scale.set(r,r,5);for(let e=0;e<6;e++){let t=new G(l,s),n=e/6*Math.PI*2;t.scale.set(r*.3,r*.86,1),t.position.set(-Math.sin(n)*r*.5,Math.cos(n)*r*.5,0),t.rotation.set(0,.5,n,`ZXY`),p.add(t)}let g=new G(new mf(r*.17,16,10),s);f.add(m,h,p,g),c.push({o:p,rate:d}),o(f,n-330,n+30)}for(let e=1012,t=0;e<1290;e+=34,t++){let n=x4(e);d((t%2?1:-1)<0?n.left+2.6:n.right-2.6,p4(e)+12,e,6.2,`wall`,t%3?0xff6a28:0xffb060,1.1+t%3*.5)}d(u4(1350),x4(1240).top-4,1240,12,`roof`,0xff5a28,.7),d(u4(1120),x4(1120).top-4,1120,8,`roof`,0xffb060,1.2);let f=new Ef({emissive:0xffffff,emissiveIntensity:0}),p=new ru(.3,.7,2,6),m=new mf(.21,7,5),h=new nu(.12,.75,.12),g=[],_=[[],[],[],[]],v=[0xff3d9a,3137791,0xffb03a,9305962,0xb18bff,0xf4f6fa,3752271,3752271];for(let t=1846;t<y2-44;t+=e?2.4:1.35)for(let e of[-1,1])for(let n=0;n<8;n++){if(r()<.3)continue;let i=u4(t)+e*(f4(t)+6+n*2.5+r()*.9);_[r()*4|0].push({p:new V(i,p4(t)+3.2+n*1.42,-t),c:new U(v[r()*8|0])})}for(let[e,t]of[[398,440],[600,740],[1298,1340],[1708,1760]])for(let n=e;n<t;n+=1.7)for(let e of[-1,1]){let t=u4(n)+e*(f4(n)+3+r()*2.4);r()<.35||_4(t,n).out<2.4||_[r()*4|0].push({p:new V(t,f3(t,n)+.75,-n),c:new U(v[r()*8|0])})}_.forEach(e=>{for(let[n,r,o]of[[p,0,0],[m,.72,1],[h,.75,0]]){let s=new Ec(n,f,e.length);e.forEach((e,t)=>{i.position.copy(e.p),i.position.y+=r,i.position.x+=n===h?.3:0,i.rotation.set(0,0,n===h?-.3:0),i.scale.setScalar(1),i.updateMatrix(),s.setMatrixAt(t,i.matrix),s.setColorAt(t,o?a.set([0xd9a37c,9067068,0xf0c8a4][t%3]):e.c)}),s.frustumCulled=!1,t.add(s),g.push(s)}});let y=document.createElement(`canvas`);y.width=1024,y.height=384;let b=y.getContext(`2d`),x=new Tl(y);x.colorSpace=ft;let S=new _s({map:x,color:new U(1.5,1.5,1.5)});for(let[e,t]of[[1905,-1],[1905,1],[2010,-1],[2010,1]]){let n=new G(new df(24,9),S);n.position.set(u4(e)+t*23,p4(e)+27,-e),n.rotation.y=-t*.35,o(n,e-420,e+10)}let C=-1,w=new ou(4.2,60,20,1,!0).rotateX(Math.PI).translate(0,30,0),T=[],E=e=>new Cf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new U(e)}},vertexShader:`varying float d;varying vec3 n,e;void main(){d=position.y/60.;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 c;varying float d;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);gl_FragColor=vec4(c*f*(1.-d)*.32,1.);}`});for(let e=0;e<10;e++){let t=1868+e*26,n=new G(w,E([0xff3d9a,3137791,0xb18bff][e%3]));n.position.set(u4(t)+(e%2?1:-1)*34,p4(t)+2,-t),T.push(o(n,t-420,t+20))}let D=new li,O=new Cf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:y7},vertexShader:`uniform float t;varying vec3 w,n,e;void main(){vec3 p=position;float k=smoothstep(-6.,16.,p.z);p.y+=sin(t*1.1-p.z*.16)*k*2.1;vec4 m=modelViewMatrix*vec4(p,1.);w=position;n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform float t;varying vec3 w,n,e;void main(){float f=1.-abs(dot(normalize(n),normalize(e)));float l=smoothstep(.55,1.,sin(w.y*9.+t*2.));float g=smoothstep(.94,1.,sin(w.z*2.4));vec3 c=mix(vec3(.05,.4,1.),vec3(.4,1.,.86),f);gl_FragColor=vec4(c*(pow(f,1.7)*.85+l*.13+g*.22+.035),1.);}`});{let e=new lf(new ed([[0,-15],[1.3,-14.2],[2.7,-11.5],[3.7,-7],[3.9,-2],[3.3,3],[2.1,8],[1,12.5],[.45,15.5],[0,16]].map(([e,t])=>new B(e,t))).getPoints(60),40).rotateX(Math.PI/2);e.scale(1.08,.86,1),D.add(new G(e,O));let t=(e,t)=>{let n=new pf(new id(e.map(([e,t])=>new B(e,t))),8).rotateX(Math.PI/2);t(n),D.add(new G(n,O))};for(let e of[-1,1])t([[0,0],[3,.6],[6.4,4],[6.8,5.4],[3.4,3.4],[0,2.6]],t=>{t.scale(e,1,1),t.translate(0,.1,13.6)}),t([[0,0],[2.6,1.4],[6,6.4],[5.4,7.6],[2.2,4.6],[0,2.8]],t=>{t.rotateZ(-.35),t.scale(e,1,1),t.translate(e*3,-1.4,-8)})}o(D,1330,1860);let k=new Ec(new uf(.52),new _s,b3.length);k.frustumCulled=!1,t.add(k),b3.forEach((e,t)=>k.setColorAt(t,a.set(e.y-f3(e.x,e.s)>2.2?0xffd23c:4649215).multiplyScalar(2)));let A=new _s({map:n9(512,256,e=>{e.clearRect(0,0,512,256),e.fillStyle=`rgba(120,230,255,.28)`,e.fillRect(0,0,512,256),e.strokeStyle=`#8df4ff`,e.lineWidth=12,e.strokeRect(6,6,500,244),e.fillStyle=`#ff4fa0`,e.font=`italic 900 104px ${r9}`,e.textAlign=`center`,e.fillText(`SMASH`,256,166),e.fillStyle=`rgba(255,255,255,.35)`,e.beginPath(),e.moveTo(60,250),e.lineTo(170,6),e.lineTo(220,6),e.lineTo(110,250),e.fill()}),transparent:!0,side:2,depthWrite:!1,color:new U(1.4,1.4,1.4)}),j=S3.map(e=>{let n=new G(new df(e.w,e.h),A);return n.position.set(e.x,e.y+e.h/2,-e.s),t.add(n),n});f.emissiveIntensity=.22;let ee=0;return{root:t,pieces:n,tick(e,t,n){let r=y7.value;for(let n of c)n.o.rotation.z+=n.rate*e*(1+t.over*.1);g.forEach((e,t)=>{let i=t/3|0;e.position.y=Math.abs(Math.sin(r*(6+n*3)+i*.9))*(.1+n*.35)}),t.s>1500&&Math.floor(r*3)!==C&&(C=Math.floor(r*3),function(e){b.fillStyle=`#0a0618`,b.fillRect(0,0,1024,384),b.fillStyle=`rgba(255,61,154,.25)`;for(let e=0;e<384;e+=8)b.fillRect(0,e,1024,3);b.textAlign=`center`,b.fillStyle=`#ff4fa0`,b.font=`italic 900 92px ${r9}`,b.fillText(ry.join(` `),512,120),b.fillStyle=`#fff`,b.font=`900 128px ${r9}`,b.fillText(e.score.toLocaleString(`en-US`),512,268),b.fillStyle=`#5ce6ff`,b.font=`900 52px ${r9}`,b.fillText(`${[`1ST`,`2ND`,`3RD`,`4TH`][e.place-1]} OF 4`,512,346),x.needsUpdate=!0}(t)),T.forEach((e,t)=>{e.rotation.set(Math.sin(r*.7+t*1.7)*.5,0,Math.sin(r*.9+t)*.6)});let a=1700-r*9%260,o=9*Math.sin(r*.13);for(D.position.set(u4(a)+o,p4(a)+25+Math.sin(r*.4)*1.5,-a),D.rotation.set(-.36,Math.PI+Math.sin(r*.13)*.1,Math.sin(r*.5)*.08),D.scale.setScalar(1.15*(.6+.4*_2(r*9%260/30)));ee>0&&b3[ee].s>t.s-20;)ee--;for(;ee<b3.length-1&&b3[ee].s<t.s-20;)ee++;for(let e=ee;e<b3.length&&b3[e].s<t.s+330;e++){let n=b3[e];i.position.set(n.x,n.y+Math.sin(r*2+e)*.14,-n.s),i.rotation.set(0,r*2.4+e,0),i.scale.setScalar(t.cells[e]?1e-4:1),i.updateMatrix(),k.setMatrixAt(e,i.matrix)}k.instanceMatrix.needsUpdate=!0,j.forEach((e,n)=>{e.visible=!t.panes[n]&&S3[n].s>t.s-10&&S3[n].s<t.s+300})}}}(vz),iB=await async function(e,t){let n=new li,r=new l7;try{r.heights.set((await d7(t)).subarray())}catch(e){console.warn(`The range could not be loaded`,e)}let i=(e,t)=>{let n={x:c9.x+(u9.x*t-u9.z*e)*d9,z:c9.z+(u9.z*t+u9.x*e)*d9};return f9+r.mass(n.x,n.z)*1.7},a=(e,t)=>15*i5(e/90,t/90)+7*i5(e/31+4,t/31),o=(e,t,n,r)=>{let o=r-2-.1*n-.52*Math.max(0,n-14)+a(e,t)*_2(n/60),s=f9-.6+2*i5(e/160,t/160);return Math.max(s,g2(r-.1,Math.max(o,g2(o,i(e,t)+a(e,t)*.5,_2((n-60)/200))),_2(n/8)))},s=new Ef({vertexColors:!0,side:2,fog:!1});s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,${p9},1.-exp(-max(0.,length(vViewPosition)-60.)/3000.));
#include <opaque_fragment>`)};let c=[];for(let t=-900;t<5200;t+=t>-30&&t<2200?e?14:9:60)c.push(t);for(let[e,t]of S4.slice(1))c.push(e-.5,e,t,t+.5);c.sort((e,t)=>e-t);let l=Array.from({length:e?34:52},(t,n)=>n/(e?33:51)).map(e=>3*e+90*e**2+2700*e**4),u=new U,d=new U(0xc3d2f2),f=new U(3816022),p=new U(1380394),m=(e,t)=>1-_2((Math.hypot(e,t-2960)-560)/420);for(let e of[-1,1]){let t=[],r=[],i=[];for(let n of c){let r=q(n,0,y2-2),i=x4(r),a=C4(r)&&r>900,s=e<0?i.left-(a?5:-.4):i.right+(a?5:-.4),c=a?i.top+6:f3(s,r);for(let r of l){let i=s+e*r;t.push(i,o(i,n,r,n<0?n*.5:c),-n)}}let a=l.length;for(let t=0;t+1<c.length;t++)for(let n=0;n+1<a;n++){let r=t*a+n,o=r+a;e>0?i.push(r,r+1,o,r+1,o+1,o):i.push(r,o,r+1,r+1,o,o+1)}let h=new fo;h.setAttribute(`position`,new W(t,3)),h.setIndex(i),h.computeVertexNormals();let g=h.attributes.normal;for(let e=0;e<g.count;e++){let n=_2((Math.abs(g.getY(e))-.62)/.2);u.copy(f).lerp(d,n).lerp(p,m(t[e*3],-t[e*3+2])).multiplyScalar(.9+.1*i5(t[e*3]/23,t[e*3+2]/23)),r.push(u.r,u.g,u.b)}h.setAttribute(`color`,new W(r,3));let _=new G(h,s);_.frustumCulled=!1,n.add(_)}{let e=[],t=[],r=[],[i,a]=S4[1],o=(n,r,i,a)=>{u.copy(f).lerp(d,a),e.push(n,r,-i),t.push(u.r,u.g,u.b)};for(let t of[i,a]){let n=e.length/3;for(let e=0;e<=40;e++){let n=t9(t,e/40,-1.4),r=x4(t),i=e/40,a=g2(r.left-8,r.right+8,_2(i)),s=i<.06||i>.94?n.y-4:r.top+6+5*Math.sin(i*14);o(n.x,n.y,t,.12),o(i<.5?Math.min(a,n.x-1):Math.max(a,n.x+1),s,t,.5)}for(let e=0;e<40;e++){let t=n+e*2;r.push(t,t+1,t+2,t+1,t+3,t+2)}}let c=e.length/3;for(let e=0;e<=24;e++)for(let t=0;t<=8;t++){let n=g2(i,a,e/24),r=x4(n);o(g2(r.left-6,r.right+6,t/8),r.top+6+5*Math.sin(t/8*Math.PI)+i5(t*3.1,n/20)*3,n,.95)}for(let e=0;e<24;e++)for(let t=0;t<8;t++){let n=c+e*9+t,i=n+8+1;r.push(n,n+1,i,n+1,i+1,i)}let l=new fo;l.setAttribute(`position`,new W(e,3)),l.setAttribute(`color`,new W(t,3)),l.setIndex(r),l.computeVertexNormals(),n.add(new G(l,s))}let h=[];for(let[e,t]of E6)m6(e,t).lots.forEach((n,r)=>{if(n.form===`park`)return;let i=e*64+(r%2?16:-16)-c9.x,a=t*64+(r<2?-16:16)-c9.z,o=i*u9.x+a*u9.z,s=-i*u9.z+a*u9.x,c=n.height*1.7,l={x:s,s:2960+(o-l9),light:n.light};h.push({...l,y:0,w:21,h:c});let[u,d]=n.form===`spire`?[8,13]:n.form===`terrace`?[15,7]:n.form===`block`?[11,3]:[11,5];h.push({...l,y:c,w:u,h:d*1.7})});let g=Math.atan2(u9.x,u9.z),_=new ci,v=new U,y=new Cf({fog:!1,uniforms:{t:y7},vertexShader:`varying vec3 p,n,c;varying float d,id;void main(){vec4 w=instanceMatrix*vec4(position,1.);vec3 s=vec3(length(instanceMatrix[0]),length(instanceMatrix[1]),length(instanceMatrix[2]));p=(position+vec3(.5,.5,.5))*s;n=normal;c=instanceColor;id=dot(instanceMatrix[3].xz,vec2(.71,.37));vec4 m=modelViewMatrix*w;d=length(m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform float t;varying vec3 p,n,c;varying float d,id;
float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 o=vec3(.018,.02,.05);if(n.y<.5){vec2 q=vec2(abs(n.x)>.5?p.z:p.x,p.y)/vec2(2.6,5.4);vec2 k=floor(q);float r=h(k+id);vec2 f=fract(q);float w=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.78);float far=smoothstep(500.,1900.,d);
vec3 lamp=mix(vec3(1.,.66,.32),r>.86?c:vec3(.62,.85,1.),step(.74,r));float on=step(.52,h(k*1.7+id));o+=lamp*on*mix(w*.95,.3,far);
o+=c*smoothstep(.985,1.,1.-abs(p.y-6.)/160.)*.5;o+=c*exp(-p.y/14.)*.5;}else o+=c*.05;
o=mix(o,${p9},(1.-exp(-d/5200.))*.8);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),b=new Ec(new nu,y,h.length);b.frustumCulled=!1,h.forEach((e,t)=>{_.position.set(e.x,f9+e.y+e.h/2,-e.s),_.rotation.set(0,g,0),_.scale.set(e.w,e.h,e.w),_.updateMatrix(),b.setMatrixAt(t,_.matrix);let n=l6[e.light];b.setColorAt(t,v.set(Array.isArray(n)?n[0]:n))}),n.add(b);let x=new G(new iu(900,64).rotateX(-Math.PI/2),new _s({fog:!1,transparent:!0,depthWrite:!1,map:n9(256,256,e=>{let t=e.createRadialGradient(128,128,70,128,128,127);t.addColorStop(0,`rgba(12,10,28,1)`),t.addColorStop(.35,`rgba(26,18,48,.96)`),t.addColorStop(1,`rgba(60,48,96,0)`),e.fillStyle=t,e.fillRect(0,0,256,256)})}));x.position.set(0,f9+5,-2960),x.renderOrder=-2,n.add(x);let S=new G(new iu(700,48).rotateX(-Math.PI/2),new _s({fog:!1,transparent:!0,depthWrite:!1,blending:2,map:n9(1024,1024,e=>{e.fillStyle=`#000`,e.fillRect(0,0,1024,1024);let t=v2(3);e.lineWidth=5;for(let t=-12;t<=12;t++)for(let n of[0,1]){let r=512+t*46.81142857142857,i=e.createLinearGradient(n?0:r,n?r:0,n?1024:r,n?r:1024);i.addColorStop(.1,`#000`),i.addColorStop(.5,t?`#a85a34`:`#ffb070`),i.addColorStop(.9,`#000`),e.strokeStyle=i,e.beginPath(),n?(e.moveTo(0,r),e.lineTo(1024,r)):(e.moveTo(r,0),e.lineTo(r,1024)),e.stroke()}for(let n=0;n<900;n++){let r=t()*6.28,i=Math.sqrt(t())*400;e.fillStyle=[`#ff8a4a`,`#4fd8ff`,`#ff5aa8`][n%3],e.fillRect(512+Math.cos(r)*i,512+Math.sin(r)*i,2,2)}let n=e.createRadialGradient(512,512,250,512,512,505);n.addColorStop(0,`rgba(0,0,0,0)`),n.addColorStop(1,`#000`),e.fillStyle=n,e.fillRect(0,0,1024,1024)})}));S.rotation.y=g,S.renderOrder=-1,S.position.set(0,f9+7,-2960),n.add(S);let C=new G(new df(4200,900),new _s({fog:!1,transparent:!0,depthWrite:!1,blending:2,map:n9(256,128,e=>{e.scale(1,.5);let t=e.createRadialGradient(128,128,4,128,128,126);t.addColorStop(0,`#a04a86`),t.addColorStop(.35,`#55286a`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,256,256)})}));C.position.set(0,f9+210,-3660),n.add(C);let w=new G(new df(400,3400,1,60).rotateX(-Math.PI/2),s);{let e=new Float32Array(w.geometry.attributes.position.count*3).fill(0).map((e,t)=>[d.r,d.g,d.b][t%3]*.9);w.geometry.setAttribute(`color`,new wa(e,3))}{let e=w.geometry.attributes.color,t=w.geometry.attributes.position;for(let n=0;n<e.count;n++)u.setRGB(e.getX(n),e.getY(n),e.getZ(n)).lerp(p,m(t.getX(n),y2-4+1700-t.getZ(n))),e.setXYZ(n,u.r,u.g,u.b)}w.position.set(0,f9+.4,-(y2-4+1700)),n.add(w);let T=new li;n.add(T),T.add(new G(new mf(7e3,32,20),new Cf({side:1,depthWrite:!1,fog:!1,uniforms:{t:y7},vertexShader:`varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t;varying vec3 v;void main(){vec3 n=normalize(v);float y=n.y;vec3 c=mix(vec3(.24,.10,.27),vec3(.055,.05,.19),smoothstep(-.02,.2,y));c=mix(c,vec3(.008,.012,.05),smoothstep(.12,.75,y));
float a=atan(n.x,-n.z);float w=.5+.5*sin(a*7.+sin(a*3.+t*.12)*2.+t*.1);float b=.33+.07*sin(a*2.3+t*.07)+.03*sin(a*9.);float r=smoothstep(b-.012,b+.02,y)*exp(-max(0.,y-b)*8.);c+=mix(vec3(.05,.9,.55),vec3(.5,.2,.9),smoothstep(b,b+.24,y))*r*w*.34;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})));{let e=v2(12),t=[];for(let n=0;n<1400;n++){let n=e()*6.283,r=Math.asin(e()*.96+.03);t.push(6500*Math.cos(r)*Math.cos(n),6500*Math.sin(r),6500*Math.cos(r)*Math.sin(n))}let n=new fo;n.setAttribute(`position`,new W(t,3)),T.add(new xl(n,new gl({color:0xdfe8ff,size:1.8,sizeAttenuation:!1,fog:!1,depthWrite:!1})))}let E=(e,t,n,r,i,a)=>{let o=new G(new mf(r,40,24),new Cf({fog:!1,uniforms:{a:{value:new U(i)},b:{value:new U(a)}},vertexShader:`varying vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 a,b;varying vec3 n,p;void main(){float l=smoothstep(-.15,.8,dot(normalize(n),normalize(vec3(-.75,.45,.55))));vec3 c=mix(a,b,.5+.5*sin(p.y*${(38/r).toFixed(4)}+sin(p.x*${(9/r).toFixed(4)})));gl_FragColor=vec4(c*l*1.05+vec3(.03,.03,.09),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));o.position.set(e,t,n),o.rotation.z=.4,T.add(o)};return E(-2500,2050,-5300,620,`#c98a6a`,`#7a4a6a`),E(1700,2700,-5400,170,`#9fd0e8`,`#5a7ab0`),{root:n,tick(e){T.position.copy(e)}}}(vz,`/asi-tricky-terminus/`);Sz.add(nB.root,rB.root,iB.root);var aB=[...nB.pieces,...rB.pieces],oB=by.filter(e=>wL(e.id)),sB=oB.find(e=>e.id===h2.state.avatar),cB=sB??oB.find(e=>e.slug===bz(`rider`))??oB[0],lB=ez(2064284,2370104,4649215),uB=[`musician`,`neon-bender`,`service-robot`],dB=uB.map(()=>``),fB=async e=>{let t=uB[e]===cB.body?`courier`:uB[e];dB[e]!==t&&(dB[e]=t,await pB[e].become(t))},pB=uB.map((e,t)=>ez([5017402,0xc07a20,0xb03a74][t],[2764856,3352863,2892852][t],[8257370,0xffb02e,0xff4fa8][t]));Sz.add(lB.root,...pB.map(e=>e.root));var mB=[1,2,3].map(e=>n9(96,72,t=>{t.font=`italic 900 62px "Arial Black", Impact, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=12,t.lineJoin=`round`,t.strokeStyle=`#0a0818`,t.strokeText(`!`.repeat(e),46,38,84),t.fillStyle=[`#ffb02e`,`#ff7a3c`,`#ff3b4e`][e-1],t.fillText(`!`.repeat(e),46,38,84)})),hB=uB.map(()=>{let e=new us(new Co({map:mB[0],transparent:!0,depthWrite:!1,fog:!1,sizeAttenuation:!1}));return e.visible=!1,Sz.add(e),e}),gB=()=>Promise.allSettled([lB.become(wL(cB.id)),...uB.map((e,t)=>fB(t))]);await gB();var _B=(()=>{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,`#fff`),n.addColorStop(.5,`rgba(255,255,255,.75)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),new Tl(e)})();function vB(e,t,n,r=!0){let i=new Float32Array(e*3).fill(-9999),a=new Float32Array(e*4),o=new Float32Array(e*3).fill(1),s=new fo,c=0;s.setAttribute(`position`,new wa(i,3)),s.setAttribute(`color`,new wa(o,3));let l=new xl(s,new gl({size:t,map:_B,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,fog:r,blending:n?2:1}));return l.frustumCulled=!1,Sz.add(l),{p:i,g:s,m:l,add(t,n,r,s,l,u,d,f=1,p=1,m=1){let h=c=(c+1)%e;i.set([t,n,r],h*3),a.set([s,l,u,d],h*4),o.set([f,p,m],h*3)},tick(t,n,r=0){for(let o=0;o<e;o++){if(a[o*4+3]<=0)continue;let e=1-r*t;a[o*4]*=e,a[o*4+2]*=e,a[o*4+1]=a[o*4+1]*e-n*t;for(let e=0;e<3;e++)i[o*3+e]+=a[o*4+e]*t;(a[o*4+3]-=t)<=0&&(i[o*3+1]=-9999)}s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var yB=vB(700,.42,!1),bB=vB(400,.3,!0),xB=vB(1400,5.5,!0,!1),SB=vB(vz?350:800,.2,!1);SB.p.forEach((e,t)=>{SB.p[t]=t%3==1?Math.random()*30-8:(Math.random()-.5)*80});var CB=Math.random,wB=e=>(CB()-.5)*e,TB=new U;function EB(e,t,n,r){TB.set(r);for(let r=0;r<110;r++){let r=CB()*6.283,i=Math.asin(CB()*2-1),a=30+CB()*9;xB.add(e,t,n,Math.cos(r)*Math.cos(i)*a,Math.sin(i)*a,Math.sin(r)*Math.cos(i)*a,1.3+CB()*.9,TB.r*1.7,TB.g*1.7,TB.b*1.7)}}var eV=420,tV=new Float32Array(eV*6),nV=new fo,rV={x:0,s:-99};{let e=[];for(let t=0;t<419;t++){let n=t*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}nV.setAttribute(`position`,new wa(tV,3)),nV.setIndex(e)}var iV=new G(nV,new _s({color:6061240,transparent:!0,opacity:.5,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));iV.frustumCulled=!1,Sz.add(iV);var aV=new G(new df(.9,8).rotateX(-Math.PI/2).translate(0,0,4),new Cf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new U}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 c;varying vec2 u;void main(){float a=pow(u.y,1.6)*(1.-abs(u.x*2.-1.));gl_FragColor=vec4(c*a*2.2,1.);}`}));Sz.add(aV);var oV=new G(new iu(1,24).rotateX(-Math.PI/2),new _s({color:197644,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Sz.add(oV);var sV,cV=1;function lV(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,vz?1.25:1.6)*cV;xz.setPixelRatio(n),xz.setSize(e,t,!1),Cz.aspect=e/t,Cz.updateProjectionMatrix(),sV?.dispose(),sV=void 0,vz||((sV=new my(xz,new or(e*n,t*n,{type:_,samples:4}))).addPass(new _y(Sz,Cz)),sV.addPass(new yy(new B(e/2,t/2),.42,.6,.92)),sV.addPass(new gy))}lV(),addEventListener(`resize`,lV);var $=function(){let e=[],t={signature:`Signature`,events:e,x:0,s:0,y:0,v:0,vx:0,vy:0,sp:0,hd:0,steer:0,side:0,brake:0,tuck:0,landed:0,grounded:!0,rail:null,railSide:!1,yaw:0,pitch:0,air:0,tumble:0,safe:0,meter:0,over:0,letters:0,boosting:!1,charging:!1,charge:0,grab:``,grabbed:0,chain:[],hot:[],chainLeft:0,grind:0,score:0,time:0,wipes:0,best:0,tricks:0,topAir:0,done:!1,place:4,section:0,cells:new Uint8Array(b3.length),panes:new Uint8Array(S3.length),got:0,broken:0,rivals:[],mode:`race`,others:[],fast:0,sent:!1,slip:0,sway:0,lane:-1,reset:u,step:function(e,r){if(t.done)return function(e){t.v+=-t.v*Math.min(1,e*.9),t.sp=t.v,t.vx=t.side=t.tuck=0,t.hd*=.95,t.steer*=.95,t.brake=t.grounded?Math.min(1,t.v/8):0,t.s+=t.v*e;let n=p3(t.x,t.s);t.grounded?t.y=n:(t.vy-=S2*e,t.y+=t.vy*e,t.y<=n&&(t.y=n,t.grounded=!0,t.yaw=t.pitch=0));for(let n of t.rivals)n.s<2054+n.off&&(n.s+=Math.min(n.v,1+(b2+15+n.off-n.s)*.8)*e,n.y=p3(n.x,n.s),n.air=n.spin=0)}(e);t.time+=e,t.tumble>0&&(t.tumble-=e),t.safe>0&&(t.safe-=e),t.landed>0&&(t.landed-=e*2.2),t.over&&t.letters<8&&(t.over=Math.max(0,t.over-e),t.over||(t.meter=.2)),r.shove&&function(e){if(e>4)return function(e){t.mode!==`race`||t.time-n<2||(n=t.time,s({type:`knock`,hard:e}),t.over?e&&(t.over=Math.min(14,t.over+3)):(t.meter=Math.min(1,t.meter+(e?.3:.08)),g()))}(e===5);if(t.tumble>0||t.safe>0)return;let r=e<3?1:-1;e%2?(_(`Knocked down`),t.slip=r*7):(t.rail&&(t.rail=null,t.grind=0),t.slip=r*5,t.sway=1,t.sp*=.8,t.v*=.8,t.charging=!1,c(`Shoved`,void 0,`bad`))}(r.shove),t.sway>0&&(t.sway=Math.max(0,t.sway-e*1.4));let i=t.tumble<=0;t.steer+=((i?r.sx:0)-t.steer)*Math.min(1,e*8),t.boosting=i&&r.boost&&(t.meter>0||t.over>0),t.boosting&&!t.over&&(t.meter=Math.max(0,t.meter-.2*e)),r.jump&&i?(t.charging||(t.charging=!0,t.charge=0),t.charge+=e):t.charging&&(i?function(e){let n=3.2+2.6*q(t.charge/.5,0,1);t.charge=0,t.charging=!1,t.rail?(t.vy+=5,t.vx+=e*4,C(),T(),s({type:`jump`})):(t.grounded||t.air<.12)&&(t.vy+=n,C(),s({type:`jump`}))}(r.sx):t.charging=!1);let u=_4(t.x,t.s),d=u.out,f=u.mid,p=u.lane,m=v4(t.x,t.s,p);p!==t.lane&&(t.grounded&&(t.hd=q(t.hd+v4(t.x,t.s,t.lane)-m,-1.15,E9)),t.lane=p,p>=0&&Math.abs(h4(p,t.s))>8&&!a.has(p)&&(a.add(p),c(m4[p].name,m4[p].tip,`good`)));let v=t.grounded&&i;t.brake+=((v&&r.sy>.6?1:0)-t.brake)*Math.min(1,e*7),t.tuck+=((v&&r.sy<-.6?1:0)-t.tuck)*Math.min(1,e*6),t.rail?function(e,n){let r=t.rail,i=d4(t.s);t.sp=Math.max(11,t.sp+(x2*i/Math.hypot(1,i)-.25-.0048*t.sp*t.sp+(t.boosting?6:0))*e),t.hd=t.side=0,t.v=t.sp,t.vx=n*t.v;let a=t.s+t.v*e;if(a>=r.s1){t.s=a,t.vy+=2.4,C(),T();return}let o=g3(r,a);t.vy=(o-t.y)/e,t.y=o,t.s=a,t.x+=(h3(r,a)-t.x)*Math.min(1,e*14),t.grind+=e,t.over||(t.meter=Math.min(1,t.meter+e*.06))}(e,m):t.grounded?function(e,n,r,i,a){let o=Math.cos(t.hd),c=Math.sin(t.hd),u=(p3(t.x,t.s+.6)-p3(t.x,t.s-.6))/1.2,d=(f3(t.x+.7,t.s)-f3(t.x-.7,t.s))/1.4,f=u*o+d*(c+a*o),p=-f/Math.hypot(1,f),m=n?t.steer*Math.min(t.sp/7,15/Math.max(t.sp,4)):0,g=(x2*u*c-x2*d*o)*(1-.6*Math.abs(t.steer)),_=t.hd;t.hd=q(t.hd+(m+g/Math.max(t.sp,5))*e,-1.15,E9),t.hd===_?m=0:Math.abs(t.steer)<.15&&(t.hd-=t.hd*Math.min(1,e*.9)),t.side+=(t.sp*m-t.side)*Math.min(1,e*10);let v=x2*p-(t.lane>=0&&m4[t.lane].ice?-3:t.sp>.3?.045*x2:0)-.0048*(t.lane>=0&&m4[t.lane].ice?.4:1)*g2(1,.7,t.tuck)*t.sp*t.sp-.06*Math.abs(t.sp*m)-t.brake*(4.5+.12*t.sp)+(t.boosting?5.5:0);n||(v-=5),r>1&&(v-=Math.min(9,r*.9)*Math.min(1,t.sp/8),t.hd=q(t.hd-(t.x>i?1:-1)*Math.min(1.8,r*.35)*e,-1.15,E9)),t.sp=Math.max(0,t.sp+v*e),t.sp<5&&t.brake<.3&&(t.sp+=(5-t.sp)*Math.min(1,e*2.5)),t.v=t.sp*o,t.vx=t.sp*(c+a*o),t.x+=t.vx*e;let y=t.s+t.v*e,b=p3(t.x,y),x=t.y+t.vy*e-.5*S2*e*e;if(x>b+.004?(r>.5&&(t.vy=Math.min(t.vy,d4(t.s)*-t.v+2.5),x=t.y+t.vy*e),t.y=x,t.vy-=S2*e,t.s=y,x>b?C():t.y=b):(t.vy=q((b-t.y)/e,-60,60),t.y=b,t.s=y),!t.grounded||!n)return;let S=Math.abs(t.side)/x2;S>.25&&l(S*1.6,1.5+t.sp*.1,-Math.sign(t.side)*(1.5+t.sp*.14),1),t.brake>.3&&l(t.brake*3,2+t.sp*.12,0,-(2+t.sp*.3));for(let e of m3)if(t.s>=e.s0&&t.s<=e.s0+9&&Math.abs(t.x-h3(e,t.s))<1.4){t.rail=e,t.grounded=!1,t.railSide=!1,t.grind=t.air=t.yaw=t.pitch=0,s({type:`rail`});return}t.chain.length&&(t.chainLeft-=e,t.chainLeft<=0&&h())}(e,i,d,f,m):function(e,n,r){t.air+=e,t.side=0,n&&(t.vx+=r.sx*(t.grab?0:2.2)*e),t.x+=t.vx*e,t.s+=t.v*e,t.vy-=S2*e,t.y+=t.vy*e,C4(t.s)&&t.y>x4(t.s).top-3&&(t.vy=Math.min(t.vy,0)),t.boosting&&(t.v=Math.min(38,t.v+3*e));let i=p3(t.x,t.s);if(n&&(t.air>.14||t.y-i>.5)){let n=t.over?1.15:1;if(Math.abs(r.sx)>.2?t.yaw+=r.sx*440*n*e:t.yaw+=q(eS(t.yaw,180)-t.yaw,-270*e,270*e),Math.abs(r.sy)>.45)t.pitch+=Math.sign(r.sy)*395*n*e;else{let n=eS(t.pitch,360);Math.abs(t.pitch-n)>150&&(n+=t.pitch>n?360:-360),t.pitch+=q(n-t.pitch,-430*e,430*e)}t.grab===`S`?r.sign?t.grabbed+=e:b():r.sign&&t.over>0&&!o?(b(),t.grab=`S`,t.grabbed=0,o=!0,s({type:`sign`})):r.grab&&!t.grab?(t.grabbed=0,t.grab=(t.over?`U`:`N`)+(Math.abs(r.sy)>.5?r.sy<0?`u`:`d`:Math.abs(r.sx)>.5?r.sx<0?`l`:`r`:``)):t.grab&&(r.grab?t.grabbed+=e:b())}if(t.vy<14&&n)for(let n of m3){if(t.s<n.s0||t.s>n.s1-3)continue;let r=g3(n,t.s),i=h3(n,t.s)-t.x;if(Math.abs(i)<3.4&&t.y>r-1&&t.y<r+7&&(t.x+=q(i,-8*e,8*e)),Math.abs(h3(n,t.s)-t.x)<1.5&&t.y<=r+.5&&t.y>=r-1&&t.vy*e<=g3(n,t.s+t.v*e)-r+.6){if(t.air>.25&&Math.abs(t.pitch-eS(t.pitch,360))>80)return _();if(y())return _(`Let go sooner`);t.railSide=Math.abs(Math.round(t.yaw/90))%2==1,t.yaw=eS(t.yaw,180),w(),t.rail=n,t.grind=0,t.y=r,t.sp=Math.hypot(t.v,t.vx),s({type:`rail`});return}}if(!(t.y>i)){if(n)return function(){let e=p3(t.x,t.s+.5)-p3(t.x,t.s-.5),n=q((-(t.vy-e*t.v)/Math.hypot(1,e)-7)/14,0,1),r=t.vx-v4(t.x,t.s)*t.v;if(t.grounded=!0,t.y=p3(t.x,t.s),t.sp=Math.hypot(t.v,r),t.hd=q(Math.atan2(r,t.v),-1.15,E9),t.air>.25){if(y())return _(`Let go sooner`);if(!S())return _();let e=Math.abs(t.yaw-eS(t.yaw,180))/60;t.sp*=1-.12*n*n-.12*e,t.landed=Math.max(t.landed,.35+n*.65),s({type:`land`,hard:n}),l(10+n*26,4+n*5)}w()}();t.y=i,t.grounded=!0,t.hot=[],t.yaw=t.pitch=0,t.sp=Math.min(t.sp,t.v),t.hd=0}}(e,i,r),t.slip&&(t.rail||(t.x+=t.slip*e),t.slip*=1-Math.min(1,e*3.5),Math.abs(t.slip)<.05&&(t.slip=0),t.grounded&&(t.y=p3(t.x,t.s)));let O=_4(t.x,t.s);for(O.out>7&&(t.x+=(t.x>O.mid?-1:1)*(O.out-7),t.vx=0,t.grounded&&(t.hd*=.5,t.sp*=1-Math.min(1,e*2))),E(e),D(e);t.section+1<T2.length&&t.s>T2[t.section+1].s;)t.section++,c(T2[t.section].name,T2[t.section].tip,`good`);t.s>=2040&&(t.rail?T():t.grounded||(b(),S()&&(x(),t.chain.push(...t.hot)),t.hot=[]),h(),t.done=!0,t.boosting=!1,s({type:`finish`}))},sum:f,multiplier:p,strike:function(e,n,r){let i=t.rivals[e];!i||i.down>0||(i.slip=r*(n?6:4),i.v*=n?.4:.8,n&&(i.down=1.5))}},n=-9,r={},i,a=new Set,o=!1,s=t=>{e.length<200&&e.push(t)},c=(e,t,n)=>s({type:`toast`,big:e,small:t,tone:n}),l=(e,n,r=0,i=0)=>s({type:`spray`,x:t.x,y:t.y+.1,s:t.s,n:e,power:n,side:r,back:i});function u(s=t.mode,c=s===`race`?3:0,l=0){Object.assign(t,{x:u4(12)+Math.ceil(l/2)*(l%2?-1.8:1.8),s:12,v:7,vx:0,vy:0,sp:7,hd:0,steer:0,side:0,brake:0,tuck:0,landed:0,grounded:!0,rail:null,yaw:0,pitch:0,air:0,tumble:0,safe:0,meter:.25,over:0,letters:0,boosting:!1,charging:!1,charge:0,grab:``,grabbed:0,chain:[],hot:[],chainLeft:0,grind:0,score:0,time:0,wipes:0,best:0,tricks:0,topAir:0,done:!1,place:4,section:0,got:0,broken:0,lane:-1,mode:s,others:[],fast:0,sent:!1,slip:0,sway:0}),t.y=p3(t.x,t.s),t.vy=-d4(t.s)*t.v,t.cells.fill(0),t.panes.fill(0),e.length=0,n=-9,o=!1,r={},i=void 0,a=new Set,t.rivals=iS.slice(0,c).map((e,t)=>({...e,s:17+t*3,x:u4(17)+e.off,y:0,v:7,vy:0,air:0,hang:0,turns:0,spin:0,lean:0,done:0,down:0,slip:0}));for(let e of t.rivals)e.y=p3(e.x,e.s)}let d=()=>t.mode===`tricks`?2.6:1.6;function f(){let e=0;for(let n of t.chain)e+=n.points;for(let n of t.hot)e+=n.points;return e}function p(){return Math.min(12,t.chain.length+t.hot.length)}function m(e,n,i,a){let o=r[n]??0;r[n]=o+1,a=Math.round(a*Math.max(.35,.82**o)),e===t.hot&&(a=Math.round(a*(1+t.fast*.6))),e.push({key:n,name:i,points:a}),t.over||(t.meter=Math.min(1,t.meter+a/9e3)),t.tricks++,s({type:`trick`,count:t.chain.length+t.hot.length})}function h(){if(!t.chain.length)return;let e=Math.round(f()*p()*(t.over?2:1));t.score+=e,t.best=Math.max(t.best,e),t.chain=[],t.over||(t.meter=Math.min(1,t.meter+e/16e3)),s({type:`bank`,points:e}),g()}function g(){t.meter>=1&&!t.over&&(t.over=14,s({type:`over`}),c(`Overdrive`,`Free boost, double points. Grabs come off the board.`,`good`))}function _(e=`Wipeout`){let n=f();t.chain=[],t.hot=[],s({type:`lost`,points:n}),s({type:`crash`}),t.tumble=1,t.safe=2.3,t.sp=Math.min(t.sp,Math.hypot(t.v,t.vx))*.4,t.v*=.4,t.vx*=.4,t.hd=t.brake=t.yaw=t.pitch=0,t.grab=``,t.rail=null,t.charging=!1,t.wipes++,t.meter=Math.max(0,t.meter-.12),c(e,void 0,`bad`)}function v(e){t.letters>=8||(t.letters=Math.min(8,t.letters+e),s({type:`letter`,count:t.letters}),t.letters===8&&c(`Terminus`,`Overdrive to the finish`,`good`))}let y=()=>t.grab===`S`||t.grab[0]===`U`;function b(){if(!t.grab)return;if(t.grab===`S`){if(t.grab=``,t.grabbed<.8){c(`Hold it longer`,t.signature,`hint`);return}m(t.hot,`sign`,t.signature,2500+t.grabbed*1400),v(t.grabbed>1.6?2:1);return}let e=t.grab[0]===`U`,n=t.grab.slice(1);if(t.grabbed>=.25){let[r,i]=(e?nS:tS)[n];m(t.hot,t.grab,r,i+t.grabbed*(e?1400:600)),e&&t.grabbed>.45&&v(t.grabbed>1.3?2:1)}t.grab=``}function x(){let e=Math.round(Math.abs(t.yaw)/180),n=Math.round(Math.abs(t.pitch)/360);n&&m(t.hot,(t.pitch>0?`B`:`F`)+n,[``,``,`Double `,`Triple `,`Quad `][Math.min(n,4)]+(t.pitch>0?`Backflip`:`Frontflip`),500*n*(n+1)/2),e&&m(t.hot,`S`+e,String(e*180),100*e*(e+1)/2),t.yaw=t.pitch=0}let S=()=>Math.abs(t.yaw-eS(t.yaw,180))<60&&Math.abs(t.pitch-eS(t.pitch,360))<80;function C(){t.grounded=o=!1,t.air=t.yaw=t.pitch=0,t.fast=q((Math.hypot(t.v,t.vx)-23)/13,0,1),t.sent=t.boosting,i=x3.find(e=>Math.abs(t.s-e.s)<6)}function w(){b(),x(),t.topAir=Math.max(t.topAir,t.air),t.sent&&t.air>1.2&&m(t.hot,`sent`,`Full Send`,400),t.sent=!1,t.air>2.6&&m(t.hot,`air`,`Big Air`,t.air*220),i&&t.s>i.far&&m(t.hot,`gap`+i.s,i.name,900),i=void 0,t.chain.push(...t.hot),t.hot=[],t.chainLeft=d()}function T(){t.rail=null,t.grind>.2&&m(t.chain,t.railSide?`GB`:`G`,t.railSide?`Boardslide`:`Fifty-Fifty`,100+t.grind*320),t.grind=0,t.chainLeft=d()}function E(e){let n=t.v*e;if(t.safe<=0){for(let e of T4)if(Math.abs(e.s-t.s)<n+e.r*.8&&Math.abs(e.x-t.x)<e.r+.35&&t.y-e.y<(e.kind===`pillar`?60:2.2)){_();break}}for(let e=0;e<b3.length;e++){let r=b3[e];if(!(r.s<t.s-4)){if(r.s>t.s+4)break;!t.cells[e]&&Math.abs(r.s-t.s)<n+1.6&&Math.abs(r.x-t.x)<2.1&&Math.abs(r.y-t.y-1)<2.6&&(t.cells[e]=1,t.got++,t.score+=t.over?200:100,t.over||(t.meter=Math.min(1,t.meter+.022)),s({type:`cell`}))}}for(let e=0;e<S3.length;e++){let r=S3[e];t.panes[e]||Math.abs(r.s-t.s)>n+.4||Math.abs(r.x-t.x)>r.w/2+.3||t.y-r.y>r.h||(t.panes[e]=1,t.broken++,t.chainLeft=Math.max(t.chainLeft,1.6),m(t.grounded||t.rail?t.chain:t.hot,`glass`,`Breaking Glass`,500),s({type:`glass`,index:e}))}}function D(e){let n=0;for(let r of t.rivals){if(r.done){n++;continue}let i=q((t.s-r.s)/260,-.12,.2),a=v3(r.s)*(r.skill+i)*(r.down>0?.3:1);r.down=Math.max(0,r.down-e),r.slip*=1-Math.min(1,e*3.5),r.after===void 0?r.v+=(a-r.v)*Math.min(1,e*.8):r.v+=(q(t.v+q((t.s-r.s)*.9,-5,6),5,v3(r.s)*1.35)-r.v)*Math.min(1,e*2.5),r.s+=r.v*e;let o=r.off+3*Math.sin(r.s/47+r.off);r.after!==void 0&&(o=r.after-u4(r.s));for(let e of T4)e.s>r.s&&e.s<r.s+42&&Math.abs(e.off-o)<e.r+1.6&&(o=e.off+(o<e.off?-1:1)*(e.r+2.2));let s=r.x+q(u4(r.s)+q(o,-O(r.s),O(r.s))-r.x,-7*e,7*e)*(r.down>0?.2:1)+r.slip*e;r.lean+=(q((s-r.x)/e/9,-1,1)-r.lean)*Math.min(1,e*5),r.x=s;let c=p3(r.x,r.s),l=r.y+r.vy*e-.5*S2*e*e;l>c+.004?(r.air||(r.vy+=2.6,r.hang=1.6+v3(r.s)*.05,r.turns=Math.floor(r.s/31)%3-1||2),r.air+=e,r.y=Math.max(c,l),r.vy-=S2*e,r.spin=360*r.turns*Math.min(1,r.air/r.hang)):(r.vy=q((c-r.y)/e,-60,60),r.air&&(r.vy=-d4(r.s)*r.v),r.y=c,r.air=r.spin=0),r.s>=2040&&(r.done=t.time),r.s>t.s&&n++}if(t.mode===`tricks`){n=0;for(let e of t.others)e.score>t.score&&n++}else for(let e of t.others)(e.done?!t.done||e.time<t.time:e.s>t.s)&&n++;t.place=n+1}let O=e=>Math.min(11,Math.max(6,11-Math.max(0,9-Math.abs(e-1120)/40)));return u(),t}(),uV=new Set,dV={sx:0,sy:0,jump:!1,grab:!1,boost:!1,sign:!1},fV=`ready`,pV=bz(`mute`)===`1`,mV=bz(`eyes`)===`1`,hV=q(Number(bz(`zoom`))||1,.6,2.2),gV=hV,_V,vV=gz.has(`bot`),yV=0,bV=0,xV=66,SV=0,CV=0,wV=.2,TV=0,EV=0,eH=0,tH=gz.get(`mode`)===`tricks`?`tricks`:`race`,nH=bz(`name`)??``,rH={waiting:0,ready:0,riding:0},iH=!1,aH=0,oH=0,sH=!0,cH=!1,lH=-9,uH=1,dH=-1,fH=0,pH=[],mH=function(e=``){let t=e.split(`,`).map(Number),n=dz.map((n,r)=>Number.isInteger(t[r])&&e?Math.min(3,Math.max(n,t[r])):n),r=()=>dz.map((e,t)=>({rest:3+t*2,hunt:0,wind:0,way:1,beat:0,hit:!1})),i=r(),a=0;return{mood:n,save:()=>n.join(),winding:e=>i[e].wind>0?fz-i[e].wind:-1,start(){i=r(),a=0},struck(e,t){if(t===`miss`)return;let r=i[e];r.hit=!0,r.hunt=r.wind=0,r.rest=Math.min(r.rest,2.5),n[e]=t===`hard`?Math.min(3,n[e]+1):Math.max(1,n[e])},end(){i.forEach((e,t)=>{e.hit||(n[t]=Math.max(dz[t],n[t]-1))})},think(e,t){let r=[];a=Math.max(0,a-e);let o=!t.done&&t.tumble<=0&&t.safe<=0;return t.rivals.forEach((s,c)=>{let l=i[c],u=n[c],d=Math.abs(s.s-t.s),f=Math.abs(s.x-t.x);if(l.rest-=e,s.after=void 0,s.brace=!1,!u||t.done||s.done||s.down>0||s.s<45||s.s>1980){l.hunt=l.wind=0;return}let p=()=>t.x+(s.x<t.x?-1.5:1.5);if(l.wind>0){if(s.after=p(),l.wind-=e,l.wind>0)return;let n=o?oz(s,t,t.charging&&t.charge<=.9):`miss`;l.hunt=0,l.rest=pz[u],a=n===`hard`?5:2.5,n===`braced`&&t.strike(c,!1,-l.way),r.push({type:`push`,who:c,way:l.way,how:n})}else d<5&&f<5.5?(l.beat+=e,s.brace=l.beat%3<mz[u]):l.beat=0,l.rest>0||a>0||!o||t.s<45||t.lane>=0||d>24||i.some(e=>e!==l&&(e.wind>0||e.hunt>0))?l.hunt=0:(l.hunt+=e,s.after=p(),l.hunt>5?(l.hunt=0,l.rest=pz[u]*.5):d<1.8&&f<2.6&&Math.abs(s.y-t.y)<1&&t.grounded&&!s.air&&(l.wind=fz,l.way=t.x>s.x?1:-1,s.brace=!1,r.push({type:`warn`,who:c,way:l.way})))}),r}}}(bz(`grudge`)??``),hH=function(){let e=[];return{runs:e,add(t){e[e.length-2]===t?e[e.length-1]++:e.push(t,1)},clear(){e.length=0}}}(),gH=()=>tH===`race`?`best`:`best.tricks`,_H=()=>Number(bz(gH()))||0,vH=[[6e4,`BRONZE`],[15e4,`SILVER`],[3e5,`GOLD`]],yH=e=>e+(e%10==1&&e!==11?`ST`:e%10==2&&e!==12?`ND`:e%10==3&&e!==13?`RD`:`TH`),bH=bz(`seen`)===`1`,xH=new Set,SH=e=>`${e/60|0}:${(e%60).toFixed(1).padStart(4,`0`)}`,CH=e=>Math.round(e).toLocaleString(`en-US`);Q(`word`).innerHTML=[...T9].map(e=>`<i>${e}</i>`).join(``),Q(`keys`).innerHTML=(_z?[[`Left thumb`,`Carve, tuck, brake. In the air: spin and flip`],[`Jump`,`Hold, let go at the lip`],[`Grab`,`Hold in the air, or slide it: up, down, left, right`],[`Boost`,`Spend the meter. In the air, slide it to grab`],[`Push`,`Side by side they go down and you get boost. In the air in overdrive, hold it for your own trick`],[`Cam`,`Close, normal, far, your own eyes`]]:[[`Arrows / WASD`,`Carve, tuck, brake. In the air: spin and flip`],[`Space`,`Hold, let go at the lip. Held, it braces you for a push`],[`Z or J`,`Grab. Add an arrow for another grab`],[`Shift`,`Boost`],[`X or L`,`Push. In the air in overdrive, hold it for your own trick`],[`C`,`Camera: close, normal, far, your own eyes. Or scroll`],[`N`,`Next music`],[`R / M`,`Restart / sound`]]).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``),document.title=`${ry.join(` `)} · Terminus`;var wH=`${ry[0]}<br /><b>${ry[1]}</b>`;Q(`title`).innerHTML=wH;var TH=oB.map(e=>{let t=document.createElement(`button`);if(t.type=`button`,t.role=`radio`,t.textContent=e.label,e===sB){let e=document.createElement(`small`);e.textContent=`you`,t.append(` `,e)}return t.onclick=()=>EH(e),Q(`riders`).append(t),t});function EH(e){let t=e!==cB;cB=e,$.signature=w9[wL(e.id)],TH.forEach((t,n)=>{t.ariaChecked=String(oB[n]===e),t.tabIndex=oB[n]===e?0:-1}),t&&(bz(`rider`,e.slug),gB(),lU())}var eU=[[`race`,`Race`,`First to the city`],[`tricks`,`Tricks`,`No rivals. Only points`]].map(([e,t,n])=>{let r=document.createElement(`button`);return r.type=`button`,r.role=`radio`,r.textContent=t,r.title=n,r.onclick=()=>tU(e),Q(`modes`).append(r),{m:e,b:r}});function tU(e){let t=e!==tH;tH=e;for(let t of eU)t.b.ariaChecked=String(t.m===e);t&&(iH=!1,$.reset(tH),pU()),lU()}var nU=function(e,t){let n=new Map,r,i=``,a,o=0,s=0,c=0,l=0,u=!1,d=0,f=.13,p=new Map,m={time:-1,at:0},h=e=>r?.readyState===WebSocket.OPEN&&(r.send(JSON.stringify(e)),!0);function g(){if(u||document.hidden)return;let e=r=new WebSocket(new URL(`/asi-tricky-terminus/slope`,location.origin).href.replace(/^http/,`ws`));r.onopen=()=>{c=0,a&&h(a)},r.onmessage=e=>{try{_(JSON.parse(e.data))}catch(e){console.warn(`The slope said something odd`,e)}},r.onclose=()=>{r===e&&(r=void 0,i=``,v([]),t.gate({waiting:0,ready:0,riding:0}),setTimeout(g,Math.min(3e4,1500*2**c++)))}}function _(e){if(e.type===`hello`)i=e.id;else if(e.type===`gate`)t.gate(e);else if(e.type===`go`)a=void 0,p.clear(),t.go(e);else if(e.type===`riders`)v(e.riders);else if(e.type===`push`){let r=n.get(e.from);r&&(r.shoved=performance.now()/1e3,r.way=e.way),e.to===i&&t.warn(e.way)}else if(e.type===`hit`){let r=e.from===i;(r||e.to===i)&&t.hit({how:e.how,way:e.way,mine:r,name:y(n.get(r?e.to:e.from))})}else{let t=performance.now()/1e3;for(let[r,...i]of e.p){let e=n.get(r);if(!e)continue;let a=e.log[e.log.length-1];a&&i[0]<a.t-.5&&(e.log.length=0,e.heard=0);let o=t-i[0];e.offset=e.heard?Math.min(e.offset+.002,o):o,e.heard=t,d=Math.max(d*.985,Math.min(.3,o-e.offset));let s=e.at&&e.log.length>1?S(e,t):void 0;if((!e.log.length||i[0]>=e.log[e.log.length-1].t)&&e.log.push({t:i[0],p:i}),e.log.length>12&&e.log.shift(),s){let n=S(e,t);e.dx=q(e.dx+s.x-n.x,-4,4),e.dy=q(e.dy+s.y-n.y,-3,3),e.ds=q(e.ds+s.s-n.s,-8,8)}}}}function v(e){let t=new Set(e.map(e=>e.id)),r=n.get(i)?.who.heat||l;for(let[t,a]of n){let n=a.log[a.log.length-1]?.p;t!==i&&n&&r&&a.who.heat===r&&n[9]&nR.done&&e.find(e=>e.id===t)?.heat!==r&&p.set(t,E(n))}l=r;for(let[e,r]of n)t.has(e)||(C(r),n.delete(e));for(let t of e){let e=n.get(t.id);e?(e.who.heat!==t.heat&&(e.log.length=0,e.heard=0,e.dx=e.dy=e.ds=0,e.at=void 0),e.who=t):n.set(t.id,{who:t,avatar:0,log:[],offset:0,heard:0,dx:0,dy:0,ds:0,shoved:-9,way:1})}}let y=e=>e?e.who.name??by[e.who.avatar].label:`Somebody`,b=(e,t)=>{let r=n.get(i)?.who.heat;return r&&e.who.heat===r&&m.time>=0?m.time+Math.min(.1,t-m.at):t-e.offset-f};function x(e,t){let n=e.log,r=b(e,t),i=n.length-1;for(;i>0&&n[i-1].t>r;)i--;let a=n[i],o=n[Math.max(0,i-1)],s=a.t-o.t;return{p:a.p,q:o.p,u:s>0?q((r-o.t)/s,0,1+.75/s):1}}function S(e,t){let{p:n,q:r,u:i}=x(e,t),a=Math.max(0,i-1)*(n[0]-r[0]),o=n[9]&(nR.grounded|nR.rail)?0:.5*S2*a*(a+n[0]-r[0]);return{x:uz(r[1],n[1],i),y:uz(r[2],n[2],i)-o,s:uz(r[3],n[3],i)}}function C(t){t.body&&(e.remove(t.body.root),t.body.dispose()),t.tag&&(e.remove(t.tag),t.tag.material.map?.dispose(),t.tag.material.dispose()),t.body=void 0,t.tag=void 0}function w(t){let n=cz[parseInt(t.who.id.slice(0,4),16)%cz.length],r=t.who.name;if(t.body||(t.body=ez(2834012,2106415,n),e.add(t.body.root)),t.avatar!==t.who.avatar&&(t.avatar=t.who.avatar,t.body.become(wL(t.avatar)).catch(()=>{})),!t.tag||t.name!==r){t.tag&&(e.remove(t.tag),t.tag.material.map?.dispose(),t.tag.material.dispose()),t.name=r;let i=`#`+new U(n).getHexString();t.tag=new us(new Co({map:n9(384,72,e=>{e.font=`italic 900 42px ${r9}`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=10,e.lineJoin=`round`,e.strokeStyle=`#0a0818`;let n=r??by[t.who.avatar].label.toUpperCase();e.strokeText(n,192,38,370),e.fillStyle=i,e.fillText(n,192,38,370)}),transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,sizeAttenuation:!1})),t.tag.scale.set(.2,.0375,1),e.add(t.tag)}}let T=e=>{e.at=void 0,e.body&&(e.body.root.visible=!1),e.tag&&(e.tag.visible=!1)},E=e=>({s:e[3],score:e[11],time:e[0],done:!!(e[9]&nR.done)});g();let D=setInterval(()=>{a&&h(a)},2500),O=()=>{!document.hidden&&!r&&(c=0,g())};return document.addEventListener(`visibilitychange`,O),{others:function(e){let t=n.get(i)?.who.heat;return t?[...p.values(),...[...n].filter(([e,n])=>e!==i&&n.who.heat===t&&n.log.length).map(([,t])=>{let n=t.log[t.log.length-1].p,r=E(n);return r.done?r:{...r,s:r.s+n[8]*q(e-r.time,-.3,.6)}})]:[...p.values()]},shown:()=>[...n].filter(([e,t])=>e!==i&&t.at).map(([,e])=>({...e.at})),get online(){return r?.readyState===WebSocket.OPEN&&!!i},get count(){return Math.max(0,n.size-+!!n.has(i))},gate(e,t,n){a={type:`gate`,avatar:e,mode:t,...n?{name:n}:{}},h(a)},ready:()=>h({type:`ready`}),again:()=>(p.clear(),h({type:`again`})),push(e){let t=performance.now()/1e3,r=n.get(i)?.who.heat,a=sz(e,[...n].filter(([e,t])=>e!==i&&t.at&&r&&t.who.heat===r&&!((t.log[t.log.length-1]?.p[9]??1024)&(nR.tumble|nR.done))).map(([e,t])=>({k:e,o:t,...t.at})));return h({type:`push`,at:e.time,...a?{to:a.k,seen:Math.max(0,Math.min(b(a.o,t),a.o.log[a.o.log.length-1].t+.75))}:{}}),a?{way:a.x<e.x?-1:1}:void 0},tell(e){let t=performance.now(),n=e[9]&nR.wind;t-o<72&&(!n||s)||(o=t,s=n,h({type:`pose`,p:e.map((e,t)=>t<9?Math.round(e*1e3)/1e3:e)}))},tick(e,t,r,a){let o=performance.now()/1e3;m.time=t.atGate?-1:t.time,m.at=o;let s=0;d*=1-Math.min(1,e*.15),f+=(q(.13+d*.9,.13,.36)-f)*Math.min(1,e*1.5);for(let[c,l]of n){if(c===i)continue;if(!l.who.heat){if(s++,!t.atGate||s>5){T(l);continue}w(l);let n=l.body,r=t.x+(s%2?-1:1)*(1.9+(s>>1)*1.5),i=t.s-1.4-s%3*.8,a=p3(r,i);n.root.visible=l.tag.visible=!0,n.root.position.set(r,a,-i),l.tag.position.set(r,a+2.55,-i),n.pose(e,{grounded:!0,rail:!1,yaw:0,pitch:0,roll:0,tilt:-d4(i),lean:0,side:0,brake:0,tuck:0,speed:0,wind:!1,landed:0,grab:``,tumble:0,stand:!0});continue}if(!l.log.length||o-l.heard>3||t.atGate){T(l);continue}let{p:n,q:u,u:d}=x(l,o),f=Math.exp(-e*7),p=d<.5?u[9]:n[9],m=!!(p&nR.grounded);l.dx*=f,l.dy*=f,l.ds*=f;let h=S(l,o),g=h.x+l.dx,_=h.s+l.ds;if(Math.abs(_-t.s)>420){T(l);continue}w(l);let v=p3(g,_),y=m?v:Math.max(v,h.y+l.dy);l.at={x:g,y,s:_};let b=e=>Math.abs(n[e]-u[e])>170||!!(u[9]&1)!=!!(n[9]&1)?d<.5?u[e]:n[e]:uz(u[e],n[e],d),C=l.body;C.root.visible=l.tag.visible=!0,C.root.position.set(g,y,-_),C.pose(e,{grounded:m,rail:!!(p&nR.rail),yaw:b(4),pitch:b(5),roll:p&nR.side?1:0,tilt:p&nR.rail?-d4(_):(p3(g,_+.6)-p3(g,_-.6))/1.2,lean:uz(u[6],n[6],d),side:uz(u[7],n[7],d),brake:p&nR.brake?1:0,tuck:p&nR.tuck?1:0,speed:uz(u[8],n[8],d),wind:!!(p&nR.wind),landed:0,grab:tR[n[10]],tumble:p&nR.tumble?1:0,stand:!!(p&nR.done),shove:lz(o-l.shoved,l.way)}),l.tag.position.set(g,y+2.9,-_),l.tag.material.opacity=Math.min(1,r.position.distanceTo(l.tag.position)/9),p&nR.boost&&a(g,y,-_,!!(p&nR.over))}},close(){u=!0,clearInterval(D),document.removeEventListener(`visibilitychange`,O),r?.close(),v([])}}}(Sz,{gate(e){rH=e,aH=e.opens===void 0?0:performance.now()+e.opens,fV!==`live`&&uU()},go(e){iH&&(oH=e.slot,SU(e.with),e.with&&hU(`Go`,e.with===1?`You and one other`:`You and ${e.with} others`,`good`))},warn(e){fV===`live`&&hU(e>0?`From the left`:`From the right`,_z?`Hold JUMP to brace`:`Hold Space to brace`,`bad`)},hit({how:e,way:t,mine:n,name:r}){fV===`live`&&(n?rU(e,t,r):iU(e,t,r))}});function rU(e,t,n,r=``){e!==`miss`&&(hU(e===`hard`?`Down they go`:e===`soft`?`Shoved`:`They held`,n+r,e===`braced`?`bad`:`good`),e===`braced`?pH.push(t>0?4:2):(pH.push(e===`hard`?5:6),SV=Math.max(SV,.3),e===`hard`&&fH++))}function iU(e,t,n){e!==`miss`&&(e===`braced`?hU(`Braced`,`${n} bounced off`,`good`):pH.push((e===`hard`?1:2)+(t>0?0:2)))}var aU=e=>uB[e]===cB.body?`Night Courier`:$.rivals[e]?.name??[`Street Musician`,`Neon Artisan`,`Line-07 Android`][e],oU=()=>bz(`grudge`,mH.save()),sU=()=>fV===`live`&&$.over>0&&!$.grounded&&!$.rail&&$.tumble<=0;function cU(){if(fV!==`live`||sU()||tH!==`race`||$.tumble>0||$.done||eH-lH<2.5)return;lH=eH,dH=-1;let e=nU.push({x:$.x,y:$.y,s:$.s,time:$.time});if(e){uH=e.way;return}let t=sz($,$.rivals.filter(e=>!e.done&&e.down<=0));t?(dH=$.rivals.indexOf(t),uH=t.x<$.x?-1:1):uH=$.steer<0?-1:1}var lU=()=>{nU.gate(cB.id,tH,nH||void 0)};function uU(){let e=rH,t=aH?Math.max(0,Math.ceil((aH-performance.now())/1e3)):0,n=e=>e===1?`1 other rider`:`${e} other riders`,r=Math.max(0,e.ready-+!!iH);Q(`crowd`).textContent=nU.online?t?`${r?`${n(r)} ready. `:``}The gate opens in ${t}.`:e.waiting?`${n(e.waiting)} at this gate. Drop in and you leave together.`:e.riding?`${n(e.riding)} on the mountain now.`:`Nobody else is here yet.`:`Riding alone: the live slope is not answering.`;let i=tH===`race`?mH.mood.flatMap((e,t)=>e>0?[`${aU(t)} ${[``,`is a little sore at you`,`has it in for you`,`wants you off this hill`][e]}.`]:[]):[];Q(`grudge`).textContent=i.join(` `),Q(`go`).textContent=iH?`WAIT ${t||``}`:fV===`done`?`AGAIN`:`DROP IN`}function dU(){if(iH)return;if(fV===`done`&&lU(),!nU.online||!nU.ready())return SU(0);iH=!0,uU();let e=performance.now();setTimeout(()=>{iH&&!aH&&performance.now()-e>1400&&SU(0)},1500)}var fU;async function pU(e,t=0){try{fU=e??await(await fetch(`/asi-tricky-terminus/slope/board`)).json()}catch{return}let n=fU[tH],r=n.today.length?n.today:n.ever,i=Q(`board`);i.replaceChildren();let a=document.createElement(`h2`);if(a.textContent=`${n.today.length?`TODAY`:`BEST EVER`}, ${tH===`race`?`FASTEST`:`MOST POINTS`}`,i.append(a),!r.length){let e=document.createElement(`p`);e.textContent=`Nobody has posted a run. The first one leads.`,i.append(e);return}let o=document.createElement(`ol`);r.forEach((e,n)=>{let r=document.createElement(`li`),i=document.createElement(`b`),a=document.createElement(`span`);i.textContent=e.name,a.textContent=tH===`race`?SH(e.time):CH(e.score),n+1===t&&(r.className=`mine`),r.append(i,a),o.append(r)}),i.append(o)}async function mU(){Q(`said`).textContent=`The judges are watching it again`;try{let e=await fetch(`/asi-tricky-terminus/slope/run`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({rules:3,mode:tH,slot:oH,name:nH,avatar:cB.id,runs:hH.runs})}),t=await e.json();if(!e.ok)throw Error(t.error??`That did not work.`);Q(`said`).textContent=t.rank?`${yH(t.rank)} today`:`Posted. Your better run stands.`,pU(t.board,t.rank)}catch(e){Q(`said`).textContent=e instanceof Error?e.message:`That did not work.`}}Q(`post`).onsubmit=e=>{e.preventDefault();let t=Q(`name`).value.toUpperCase();eR.safeParse(t).success?(nH=t,bz(`name`,nH),Q(`send`).hidden=!0,Q(`name`).blur(),lU(),mU()):Q(`said`).textContent=`Three letters or numbers. Not those.`},EH(cB);function hU(e,t=``,n=``){let r=Q(`toast`);if(r.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,r.append(e)}r.className=`on `+n,TV=t?2.3:1.5}function gU(e,t,n,r){bH||xH.has(e)||$.s<t||(xH.add(e),hU(n,r,`hint`))}var _U=iz.includes(bz(`music`)??``)?bz(`music`):`mix`,vU=()=>_U===`mix`?fV===`ready`?nz.gate:nz.hill:_U;function yU(){if(!gz.has(`mute`))try{(_V??=hz()).context.resume(),_V.out.gain.value=pV?0:.8,_V.play(vU())}catch{}}function bU(){Q(`music`).textContent=_U===`off`?`MUSIC OFF`:`MUSIC  ${_U===`mix`?`The mix`:rz(_U).title}`,Q(`by`).textContent=_U===`off`?``:_U===`mix`?`${rz(nz.gate).title} here, ${rz(nz.hill).title} on the hill. Scott Buckley, CC BY 4.0`:rz(_U).by?`${rz(_U).by}, CC BY 4.0`:`Made by the game`}function xU(){_U=iz[(iz.indexOf(_U)+1)%iz.length],bz(`music`,_U),bU(),yU(),fV===`live`&&hU(_U===`off`?`Music off`:_U===`mix`?`The mix`:rz(_U).title,_U===`off`?`Only the hill`:rz(vU())?.by||`House beat`,`hint`)}Q(`music`).onclick=xU,Q(`tune`).onpointerdown=e=>{e.preventDefault(),xU()},bU();for(let e of[`pointerup`,`keydown`])addEventListener(e,()=>{_V&&fV!==`ready`||yU()});function SU(e=0){iH=!1,aH=0,lH=-9,fH=0,pH.length=0,mH.start(),dH=-1,hH.clear(),sH=!vV,e||(oH=0),yU(),$.reset(tH,tH===`race`?Math.max(0,3-e):0,oH),fV=`live`,_V?.play(vU()),Q(`board`).hidden=!0,CV=0,xH.clear(),yV=$.x,bV=$.y,rV.s=-99,Q(`card`).hidden=!0,Q(`hud`).hidden=!1,Q(`pads`).hidden=!_z,uV.clear(),hU(tH===`race`?`Drop in`:`Show off`,tH===`race`?`Two kilometers to the city`:`${CH(vH[0][0])} points for bronze`,`good`)}var CU=()=>{};Q(`leave`).hidden=!0;var wU={grab:{x0:0,y0:0,x:0,y:0},boost:{x0:0,y0:0,x:0,y:0}},TU=!1,EU=``;function eW(e){let{x0:t,y0:n,x:r,y:i}=wU[e],a=r-t,o=i-n;return!dV[e]||Math.hypot(a,o)<20?``:Math.abs(o)>Math.abs(a)?o<0?`u`:`d`:a<0?`l`:`r`}var tW=0,nW=[-9,-9,-9],rW=[1,1,1];function iW(e){var t;eH+=e,y7.value=eH;let n=!!navigator.getGamepads?.().find(e=>e?.connected)?.buttons[1]?.pressed;if(n&&!cH&&cU(),cH=n,fV===`ready`)return;tW=Math.min(.1,tW+e);let r=(t=function(){if(vV)return aS($);let e=(...e)=>e.some(e=>uV.has(e)),t=navigator.getGamepads?.().find(e=>e?.connected),n=e=>!!t?.buttons[e]?.pressed,r=e=>{let n=t?.axes[e]??0;return Math.abs(n)<.2?0:n};return function(e){let t=fV===`live`&&!$.grounded&&!$.rail&&$.tumble<=0&&$.air>.14;t&&!TU&&Object.assign(wU.boost,{x0:wU.boost.x,y0:wU.boost.y}),TU=t;let n=t?eW(`boost`):``,r=n||eW(`grab`);if(_z){let e=`${t}${n}/${r}${$.over>0}${cB.id}`;if(e!==EU){EU=e,Q(`pads`).className=t?`air`:``;for(let[e,t]of[[`boost`,n],[`grab`,n?``:r]]){let n=Q(e);n.textContent=t?rS(t,$.over>0):e.toUpperCase(),n.classList.toggle(`slid`,!!t)}let i=t&&$.over>0;Q(`push`).textContent=i?$.signature:`PUSH`,Q(`push`).classList.toggle(`own`,i)}}return!t||!r?e:(n&&(e.boost=!1),$.grab?{...e,grab:$.grab.slice(1)===r}:{...e,grab:!0,sx:r===`l`?-1:+(r===`r`),sy:r===`u`?-1:+(r===`d`)})}({sx:q(+!!e(`ArrowRight`,`KeyD`)-!!e(`ArrowLeft`,`KeyA`)+dV.sx+r(0)+ +!!n(15)-+!!n(14),-1,1),sy:q(+!!e(`ArrowDown`,`KeyS`)-!!e(`ArrowUp`,`KeyW`)+dV.sy+r(1)+ +!!n(13)-+!!n(12),-1,1),jump:e(`Space`)||dV.jump||n(0),grab:e(`KeyZ`,`KeyJ`,`KeyE`)||dV.grab||n(2)||n(3),boost:e(`ShiftLeft`,`ShiftRight`,`KeyK`)||dV.boost||n(7)||n(5),sign:e(`KeyX`,`KeyL`)||dV.sign||n(1)})}(),Math.round(t.sx*8)+8+17*(Math.round(t.sy*8)+8)+289*(Number(t.jump)+2*Number(t.grab)+4*Number(t.boost)+8*Number(!!t.sign))),i=SL(r);for(vV&&(sH=!1),$.others=nU.others($.time);tW>=1/120;){if(pH.length&&!$.done){let e=xL(r,pH.shift());hH.add(e),$.step(1/120,SL(e))}else $.done||hH.add(r),$.step(1/120,i);tW-=1/120}if(dH>=0&&eH-lH>=.3){let e=$.rivals[dH];dH=-1;let t=e&&$.tumble<=0?oz($,e,e.brace):`miss`;if(t!==`miss`){let n=$.rivals.indexOf(e),r=mH.mood[n];t!==`braced`&&$.strike(n,t===`hard`,uH),mH.struck(n,t),oU(),rU(t,uH,aU(n),t===`braced`?` saw you coming`:mH.mood[n]>r?mH.mood[n]===3?` wants you off this hill`:` will remember that`:``)}}if(fV===`live`)for(let t of mH.think(e,$))t.type===`warn`?hU(t.way>0?`From the left`:`From the right`,`${aU(t.who)}. ${_z?`Hold JUMP`:`Hold Space`} to brace`,`bad`):(iU(t.how,t.way,aU(t.who)),nW[t.who]=eH,rW[t.who]=t.way);if(function(){for(let e of $.events)switch(_V?.hear(e),e.type){case`toast`:e.big===`Overdrive`?hU(e.big,`In the air, hold ${_z?`PUSH`:`X`} for your own trick: ${$.signature}`,e.tone):hU(e.big,e.small,e.tone);break;case`sign`:hU($.signature,``,`sign`);break;case`land`:SV=Math.max(SV,e.hard*.55),wV=Math.max(wV,.5+e.hard*.5);break;case`crash`:SV=.9;break;case`bank`:Q(`names`).textContent=``,Q(`sum`).textContent=`+`+CH(e.points),Q(`chain`).className=`bank`,EV=1.6,wV=1;break;case`lost`:e.points&&(Q(`names`).textContent=``,Q(`sum`).textContent=CH(e.points),Q(`chain`).className=`lost`,EV=1.4);break;case`spray`:for(let t=0;t<e.n;t++)(t+1<=e.n||CB()<e.n%1)&&yB.add(e.x+wB(.5),e.y,-e.s+wB(1),wB(e.power)+e.side,CB()*e.power*.75,wB(e.power)+e.back,.4+CB()*.5,.86,.93,1);break;case`glass`:{let t=S3[e.index];SV=Math.max(SV,.3);for(let e=0;e<130;e++)bB.add(t.x+wB(t.w),t.y+CB()*t.h,-t.s,wB(9),CB()*6,-$.v*(.5+CB()*.8),.7+CB()*.8,.5,1.3,1.6);break}case`over`:case`finish`:for(let e=0;e<4;e++)EB($.x+wB(60),$.y+32+CB()*24,-$.s-90-CB()*60,[0xff3d9a,3137791,0xffc04a,0xb18bff][e])}$.events.length=0}(),fV===`live`&&$.done&&(fV=`done`,tH===`race`&&!vV&&(mH.end(),oU())),fV===`done`){let t=CV;(CV+=e)<14&&Math.floor(CV*2.2)!==Math.floor(t*2.2)&&EB($.x+wB(170),$.y+45+CB()*60,-$.s-130-CB()*160,[0xff3d9a,3137791,0xffc04a,0xb18bff,8257434][CB()*5|0]),t<2.6&&CV>=2.6&&function(){let e=tH===`tricks`?0:Math.max(0,Math.round((105-$.time)*400)),t=$.score+e,n=t>_H();n&&bz(gH(),String(t)),bz(`seen`,`1`),Q(`over`).textContent=n?`A NEW BEST`:`YOUR BEST  ${CH(_H())}`,Q(`title`).textContent=tH===`race`||$.others.length?yH($.place):[...vH].reverse().find(e=>$.score>=e[0])?.[1]??`NICE`,Q(`modes`).hidden=!0,Q(`pitch`).hidden=Q(`keys`).hidden=Q(`riders`).hidden=!0,Q(`sheet`).hidden=!1,Q(`sheet`).innerHTML=[[`Tricks`,CH($.score)],[`Time`,`${SH($.time)}  +${CH(e)}`.replace(`  +0`,``)],[`Best chain`,CH($.best)],[`Longest air`,`${$.topAir.toFixed(1)} s`],[`Letters`,`${$.letters} of ${T9.length}`],...tH===`race`?[[`Knockdowns`,String(fH)]]:[],[`Wipeouts`,String($.wipes)],[`Total`,CH(t)]].map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``),Q(`post`).hidden=!sH,Q(`send`).hidden=!!nH,Q(`name`).value=nH,Q(`said`).textContent=``,sH&&nH?mU():pU(),Q(`board`).hidden=!1,uU(),Q(`card`).hidden=!1,setTimeout(()=>{fV===`done`&&lU()},1500),Q(`hud`).hidden=Q(`pads`).hidden=!0}()}else gU(`a`,60,`Wind up`,`Hold ${_z?`JUMP`:`Space`}, let go at the lip`),gU(`b`,205,`In the air`,_z?`Stick spins. Slide BOOST or GRAB any way for a grab.`:`Arrows spin and flip. Hold Z to grab.`),gU(`c`,470,`Keep it going`,`Jump again before the chain banks. It multiplies.`),gU(`d`,700,`Boost`,_z?`Hold BOOST`:`Hold Shift. Boost off a lip and the trick pays more`),gU(`e`,1062,`Overdrive`,`Fill the meter. Then grab, and let go before you land.`)}var aW=new V,oW=new U,sW=new U,cW=new pn,lW=0,uW=1,dW=0,fW=0,pW=0,mW=new V;function hW(e){let t=p3($.x,$.s),n=(p3($.x,$.s+.6)-p3($.x,$.s-.6))/1.2,r=Math.max(0,$.y-t),i=t=>1-Math.exp(-e*t);lB.root.position.set($.x,$.y,-$.s);let a=v4($.x,$.s,$.lane);lB.pose(e,{grounded:$.grounded,rail:!!$.rail,yaw:$.yaw,pitch:$.pitch,roll:$.rail&&$.railSide?1:0,tilt:$.rail?-d4($.s):n,lean:$.grounded?$.hd+Math.atan(a):Math.atan2($.vx,$.v),side:$.side+Math.sin(eH*19)*$.sway*9,shove:lz(eH-lH,uH),brake:$.brake,tuck:$.tuck,speed:$.sp,wind:$.charging,landed:$.landed,grab:$.grab,tumble:$.tumble,stand:fV!==`live`});let o=mV&&fV===`live`&&$.tumble<=0;lB.hide(o),lB.root.visible=!($.safe>0&&$.safe<1.3&&Math.floor($.safe*12)%2),fV!==`ready`&&nU.tell([$.time,$.x,$.y,q($.s,0,y2),$.yaw,$.pitch,$.grounded?$.hd+Math.atan(a):Math.atan2($.vx,$.v),q($.side+Math.sin(eH*19)*$.sway*9,-60,60),q($.sp,0,90),($.grounded?nR.grounded:0)|($.rail?nR.rail:0)|($.rail&&$.railSide?nR.side:0)|($.brake>.4?nR.brake:0)|($.tuck>.4?nR.tuck:0)|($.charging?nR.wind:0)|($.tumble>0?nR.tumble:0)|($.boosting?nR.boost:0)|($.over?nR.over:0)|($.done?nR.done:0),Math.max(0,tR.indexOf($.grab)),$.score]),nU.tick(e,{x:$.x,y:$.y,s:$.s,time:$.time+($.done?CV:0),atGate:fV===`ready`},Cz,(e,t,n,r)=>bB.add(e+wB(.4),t+.2,n+.7,wB(3),CB()*2,6+CB()*7,.4,r?1.8:.3,r?.4:1.4,1.6)),fV!==`live`&&(iH||aH)&&!Q(`card`).hidden&&uU(),pB.forEach((t,n)=>{let r=$.rivals[n];if(hB[n].visible=!1,!r){t.root.visible=!1;return}if(t.root.visible=Math.abs(r.s-$.s)<260,!t.root.visible)return;t.root.position.set(r.x,r.y,-r.s);let i=mH.winding(n),a=hB[n],o=mH.mood[n];if(a.visible=fV===`live`&&o>0&&Math.abs(r.s-$.s)<90,a.visible){a.material.map=mB[o-1],a.position.set(r.x,r.y+2.75,-r.s);let e=i>=0?1.5+Math.sin(eH*40)*.2:1;a.scale.set(.06*e,.045*e,1)}t.pose(e,{grounded:!r.air,rail:!1,yaw:r.spin,pitch:0,roll:0,tilt:(p3(r.x,r.s+.6)-p3(r.x,r.s-.6))/1.2,lean:Math.atan(r.lean*.5),side:r.lean*x2,brake:0,tuck:0,speed:r.v,wind:!!r.brace,shove:i>=0?lz(i/fz*az,$.x>r.x?1:-1):lz(eH-nW[n]+az,rW[n]),landed:0,grab:r.hang>2.4&&r.air>.5&&r.air<r.hang*.72?`S`:r.air>.4&&r.air<r.hang*.75?`N`+[``,`l`,`d`][n]:``,tumble:+(r.down>.5)}),!r.air&&CB()<Math.abs(r.lean)*.8&&yB.add(r.x,r.y+.1,-r.s,-r.lean*4,1+CB(),1,.5,.86,.93,1)});let s=Math.max(.3,1-r*.045);if(oV.position.set($.x,t+.05,-$.s),oV.rotation.set(Math.atan(n),0,0),oV.scale.set(.65*s,1,1.05*s),oV.material.opacity=(vz?.45:r>2?.42:.16)*s,aV.visible=$.boosting,aV.visible){aV.position.set($.x,$.y+.35,-$.s+.3),aV.rotation.x=Math.atan($.grounded?n:$.vy/Math.max(8,$.v)),aV.scale.x=1+Math.sin(eH*40)*.25,aV.material.uniforms.c.value.set($.over?0xff3d9a:3135743);for(let e=0;e<2;e++)bB.add($.x+wB(.4),$.y+.2,-$.s+.7,wB(3),CB()*2,6+CB()*7,.3+CB()*.3,$.over?1.8:.3,$.over?.4:1.4,1.6)}if(lB.showing>.4&&(TB.set(hR[wL(cB.id)].color),CB()<.6)){let e=CB()*6.283;bB.add($.x+Math.cos(e)*1.5,$.y+1+Math.sin(e)*1.5,-$.s,Math.cos(e)*3,Math.sin(e)*3,-$.v,.4+CB()*.4,TB.r,TB.g,TB.b)}if($.rail)for(let e=0;e<3;e++)bB.add($.x+wB(.2),$.y,-$.s,wB(5),CB()*5,wB(4)-$.v*.5,.25+CB()*.3,1.8,1.2,.5);if($.over&&lB.tail.forEach(e=>{CB()<.15&&bB.add(e.position.x+$.x,e.position.y+$.y,e.position.z-$.s,wB(1),CB(),2,.5,1.6,.5,1.2)}),fV===`live`){if(Math.abs($.s-rV.s)+Math.abs($.x-rV.x)>.6){if(rV.s<0)for(let e=0;e<eV*2;e++)tV.set([$.x,t-.5,-$.s],e*3);tV.copyWithin(0,6),rV.x=$.x,rV.s=$.s}let e=$.grounded&&$.tumble<=0?.08+$.brake*.6+Math.max(0,$.landed)*.22:0;for(let[t,n]of[[0,-1],[3,1]]){let r=$.x+n*e;tV[2514+t]=r,tV[2514+t+1]=p3(r,$.s)+.05,tV[2514+t+2]=-$.s}nV.attributes.position.needsUpdate=!0}gV+=(hV-gV)*i(7),pW+=(+(lB.showing>.5)-pW)*i(6);let c=Cz.aspect<.8,l=((c?7.6:6.1)*gV+Math.min(5.5,r*.3)+$.sp*.035+($.boosting?1.1:0))*(1-.45*pW),u=d4($.s);if(yV+=($.x-($.grounded?Math.sin($.hd)*1.5:0)-yV)*i(5.5),bV+=($.y-bV)*i($.grounded?13:8),fV===`ready`){let e=Math.sin(eH*.22)*.3+.3,t=c?0:1.5,n=c?6:4.6;Cz.position.set($.x+Math.sin(e)*n,$.y+1.3,-$.s-Math.cos(e)*n),aW.set($.x+Math.cos(e)*t,$.y+(c?.1:1.2),-$.s+Math.sin(e)*t)}else if(fV===`done`){let e=Math.min(1,CV/3)*2.4+CV*.03;Cz.position.set($.x+Math.sin(e)*5.4,$.y+1.7,-$.s+Math.cos(e)*5.4),aW.set($.x,$.y+1.5,-$.s)}else if(o)Cz.position.copy(lB.eye),mW.set($.vx*.4,$.grounded||$.rail?$.vy*.8:$.vy*.35-3,-Math.max(6,$.v)).normalize(),aW.copy(lB.eye).add(mW);else{let e=Math.max(bV+(c?3:2.35)*(.45+gV*.55)+r*.16*(1-.6*pW)+u*l*.52,p3(yV,Math.max(0,$.s-l))+1.5);Cz.position.set(yV+wB(SV),e+wB(SV),-$.s+l),aW.set(yV*.35+$.x*.65+$.vx*.22,g2(bV+1.5-u*9+r*.06,$.y+.9,pW*.8),-$.s-12)}Cz.up.set(0,1,0),Cz.lookAt(aW),fV===`live`&&!o&&Cz.rotateZ(-q(Math.atan($.side/x2),-.7,.7)*.09),o&&(Cz.rotateZ(-q(Math.atan($.side/x2),-.7,.7)*.35),!$.grounded&&!yz&&(cW.setFromEuler(new vr($.pitch*Math.PI/180,-$.yaw*Math.PI/180,0,`YXZ`)),Cz.quaternion.multiply(cW))),SV*=Math.exp(-e*4);let d=(c?78:o?82:66)+q(($.sp-16)*.6,0,13)+($.boosting?9:0);xV+=((fV===`live`?d:48)-xV)*i(fV===`live`?4:9);let f=o?.12:.6;(Math.abs(Cz.fov-xV)>.03||Cz.near!==f)&&(Cz.fov=xV,Cz.near=f,Cz.updateProjectionMatrix()),iB.tick(Cz.position);let p=$.s,m=_7(p);uW+=(+!!C4(q(-Cz.position.z,0,2200))-uW)*i(3.5),oW.set(m.a),sW.set(m.b),tB.color.copy(oW).lerp(sW,.5+.5*Math.sin(p/19)),tB.intensity=g2(5,8,uW),tB.position.set($.x+Math.sin(p/19)*3,$.y+4.2,-$.s+1),wz.color.setRGB(g2(.105,.03+tB.color.r*.05,uW),g2(.085,.03+tB.color.g*.04,uW),g2(.21,.06+tB.color.b*.06,uW)),wz.near=g2(160,60,uW),wz.far=g2(2600,620,uW),Tz.intensity=g2(.72,.5,uW),Ez.intensity=g2(1.7,.6,uW);let h=Math.round($.x/4)*4,g=Math.round((p+18)/4)*4;Ez.target.position.set(h,p4(g),-g),Ez.position.copy(Ez.target.position).addScaledVector(eB,130),b7.value=.5*!!$.over+.35*Math.max(0,Math.sin(eH*2*Math.PI*156/60/2))**8,wV+=(.2+.5*_2((p-1780)/80)-wV)*i(.6),rB.tick(e,$,wV);let _=-Cz.position.z-40;for(let e of aB)e.mesh.visible=e.to>_&&e.from<_+760;let v=SB.p;for(let t=0;t<v.length;t+=3)v[t+1]-=(1.6+t%5*.5)*e,v[t]+=Math.sin(t+eH)*e*.8,v[t+2]+=.4*e,mW.set(v[t],v[t+1],v[t+2]).sub(Cz.position),mW.x<-40&&(v[t]+=80),mW.x>40&&(v[t]-=80),mW.y<-14&&(v[t+1]+=30),mW.y>16&&(v[t+1]-=30),mW.z<-76&&(v[t+2]+=80),mW.z>4&&(v[t+2]-=80);if(SB.g.attributes.position.needsUpdate=!0,fV!==`live`||eH<1)for(let e=0;e<1;e++)for(let e=0;e<v.length;e+=3)for(let t=0;t<3;t++){let n=Cz.position.getComponent(t),r=v[e+t]-n;Math.abs(r)>90&&(v[e+t]=n+(CB()-.5)*(t===1?28:76)-(t===2?36:0))}if(yB.tick(e,10,.8),bB.tick(e,9,.6),xB.tick(e,9,1.1),_V?.tick(e,$,fV===`live`),(TV-=e)<=0&&(Q(`toast`).className=``),(EV-=e)<=0&&!$.chain.length&&!$.hot.length&&(Q(`names`).textContent=Q(`sum`).textContent=``,Q(`chain`).className=``),(lW-=e)>0)return;if(lW=.07,$.chain.length||$.hot.length){EV=0,Q(`chain`).className=``;let e=[...$.chain,...$.hot];Q(`names`).textContent=e.slice(-5).map(e=>e.name).join(`  +  `),Q(`sum`).innerHTML=CH($.sum())+(e.length>1?` <em>x${$.multiplier()}</em>`:``)}Q(`score`).textContent=CH($.score),Q(`clock`).textContent=SH($.time),Q(`speed`).textContent=String(Math.round(($.grounded||$.rail?$.sp:Math.hypot($.v,$.vx))*3.6));{let e=vH.find(e=>$.score<e[0]);Q(`place`).innerHTML=tH===`race`||$.others.length?yH($.place).replace(/\D+/,`<sup>$&</sup>`):e?`${e[0]/1e3}K<sup>${e[1]}</sup>`:`GOLD`}let y=$.letters===T9.length;Q(`meter`).firstElementChild.style.height=`${(y?1:$.over?$.over/14:$.meter)*100}%`,$.meter>fW+.015&&!$.over&&(dW=.35),fW=$.meter,dW-=.07,Q(`meter`).className=$.over?`over`:dW>0?`fed`:``,Q(`word`).className=$.over?`over`:``,[...Q(`word`).children].forEach((e,t)=>e.className=t<$.letters?`lit`:``),Q(`line`).firstElementChild.style.width=`${q($.s/b2,0,1)*100}%`}var gW=[[.65,`Close`],[1,`Normal`],[1.7,`Far`]];function _W(e,t=!1){mV=t,hV=q(e,.6,2.2),bz(`zoom`,String(Math.round(hV*100)/100)),bz(`eyes`,t?`1`:`0`)}function vW(){let e=mV?0:gW.findIndex(e=>e[0]>hV+.05);e<0?(_W(1,!0),hU(`Your own eyes`,`Camera`,`hint`)):(_W(gW[e][0]),hU(gW[e][1],`Camera`,`hint`))}addEventListener(`wheel`,e=>{fV===`live`&&!e.ctrlKey&&_W((mV?.6:hV)*Math.exp(q(e.deltaY,-60,60)*.002))},{passive:!0}),Q(`cam`).onpointerdown=e=>{e.preventDefault(),vW()},addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey||e.target instanceof HTMLInputElement)&&(/Space|Arrow/.test(e.code)&&e.preventDefault(),!e.repeat)){if(fV!==`live`&&!Q(`card`).hidden&&(e.code===`Space`||e.code===`Enter`))return e.preventDefault(),dU();if(fV===`ready`&&!Q(`riders`).hidden&&!Q(`card`).hidden&&/Arrow(Left|Right)|Key[AD]$/.test(e.code)){let t=(oB.indexOf(cB)+(/Right|D$/.test(e.code)?1:oB.length-1))%oB.length;EH(oB[t]),TH[t].focus()}uV.add(e.code),e.code===`Escape`&&fV!==`ready`&&(fV=`ready`,_V?.play(vU()),$.reset(tH),uV.clear(),Q(`post`).hidden=!0,Q(`modes`).hidden=Q(`board`).hidden=!1,lU(),pU(),Q(`over`).textContent=`COLD STORAGE  /  SUMMIT DEPOT`,Q(`title`).innerHTML=wH,Q(`pitch`).hidden=Q(`keys`).hidden=Q(`riders`).hidden=!1,Q(`sheet`).hidden=!0,Q(`go`).textContent=`DROP IN`,Q(`card`).hidden=!1,Q(`hud`).hidden=Q(`pads`).hidden=!0),(e.code===`KeyX`||e.code===`KeyL`)&&cU(),e.code===`KeyR`&&fV===`live`&&(nU.again(),SU()),e.code===`KeyC`&&fV===`live`&&vW(),fV===`live`&&/^(Minus|NumpadSubtract)$/.test(e.code)&&_W(hV*1.15),fV===`live`&&/^(Equal|NumpadAdd)$/.test(e.code)&&_W(hV/1.15),e.code===`KeyV`&&(mV=!mV,bz(`eyes`,mV?`1`:`0`)),e.code===`KeyN`&&xU(),e.code===`KeyM`&&(pV=!pV,bz(`mute`,pV?`1`:`0`),_V&&(_V.out.gain.value=pV?0:.8))}}),addEventListener(`keyup`,e=>uV.delete(e.code)),addEventListener(`blur`,()=>uV.clear()),Q(`go`).onclick=()=>{Q(`go`).blur(),dU()},Q(`leave`).onclick=CU;{let e=Q(`push`);e.onpointerdown=t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),dV.sign=!0,e.classList.add(`on`),cU()},e.onlostpointercapture=e.onpointerup=e.onpointercancel=()=>{dV.sign=!1,e.classList.remove(`on`)}}for(let e of[`jump`,`grab`,`boost`]){let t=Q(e);t.onpointerdown=n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),dV[e]=!0,t.classList.add(`on`),e!==`jump`&&(wU[e]={x0:n.clientX,y0:n.clientY,x:n.clientX,y:n.clientY})},e!==`jump`&&(t.onpointermove=t=>{wU[e].x=t.clientX,wU[e].y=t.clientY}),t.onlostpointercapture=t.onpointerup=t.onpointercancel=()=>{dV[e]=!1,t.classList.remove(`on`)}}{let e=Q(`view`),t=Q(`stick`).firstElementChild,n;e.addEventListener(`pointerdown`,t=>{t.pointerType===`mouse`||n||t.clientX>innerWidth*.55||(n={id:t.pointerId,x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId),Q(`stick`).style.cssText=`left:${t.clientX-60}px;top:${t.clientY-60}px;bottom:auto`)}),e.addEventListener(`pointermove`,e=>{if(n?.id!==e.pointerId)return;let r=q((e.clientX-n.x)/46,-1,1),i=q((e.clientY-n.y)/46,-1,1);dV.sx=Math.abs(r)<.12?0:r,dV.sy=Math.abs(i)<.3?0:i,t.style.transform=`translate(${r*34}px,${i*34}px)`});for(let r of[`pointerup`,`pointercancel`])e.addEventListener(r,e=>{n?.id===e.pointerId&&(n=void 0,dV.sx=dV.sy=0,t.style.transform=``)})}document.addEventListener(`visibilitychange`,()=>{_V&&_V.sleep(document.hidden)});var yW=0,bW=0,xW=[];function SW(){xz.info.reset(),sV?sV.render():xz.render(Sz,Cz)}function CW(e){requestAnimationFrame(CW);let t=yW?(e-yW)/1e3:.016,n=Math.min(.05,t);if(yW=e,iW(n),hW(n),SW(),wW.frames++,++bW===3&&(Q(`loading`).hidden=!0),fV===`live`&&t<.3&&!gz.has(`fix`)&&(xW.push(t),xW.length===100)){let e=xW.sort((e,t)=>e-t)[50];xW.length=0,e>.024&&(cV>.6?(cV-=.15,lV()):Ez.castShadow&&=!1)}}tU(tH),pU(),uU(),$.y=p3($.x,$.s),bV=$.y,yV=$.x;var wW={r:$,frames:0,start:()=>SU(),drop:dU,net:nU,tape:hH,get mode(){return tH},get snd(){return _V},choose:tU,push:cU,mad:mH,setZoom:_W,info:xz.info,camera:Cz,scene:Sz,set bot(e){vV=e},set eyes(e){mV=e},get state(){return fV},run0(e){for(let t=0;t<e*60;t++)iW(1/60),hW(1/60)},run(e,t=!0){for(let t=0;t<e*60;t++)iW(1/60),t>e*60-90&&hW(1/60);t&&SW()},pose:hW,draw:SW};window.whiteout=wW,gz.has(`hold`)?(hW(.016),SW(),Q(`loading`).hidden=!0,wW.frames=1):requestAnimationFrame(CW);