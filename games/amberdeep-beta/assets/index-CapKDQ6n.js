/*! AMBERDEEP BETA. Produced by Jack Orville Rose Jr. */
var ur=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ur(n,r,{get:e[r],enumerable:!0});return t&1||ur(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},ws=1e3,El=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,ee=1027,O=1028,k=1029,te=1030,ne=1031,re=1033,A=33776,ie=33777,ae=33778,oe=33779,j=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,ft=2301,M=2302,pt=2303,mt=2400,ht=2401,N=2402,gt=3200,_t=3201,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,P(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new L,vn=new gn,R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new R,bn=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=Tt(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new L,ar=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=El,i=El,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=ln(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x-=Math.floor(e.x);break;case El:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y-=Math.floor(e.y);break;case El:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=un(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=El,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=El,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*O+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*ee+s*ne+c*ae,i[1]=l*x+u*T+d*O+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*ee+d*ne+f*ae,i[2]=p*x+m*T+h*O+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*ee+h*ne+g*ae,i[3]=_*x+v*T+y*O+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*ee+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new L,pr=new dr,mr=new L(0,0,0),hr=new L(1,1,1),gr=new L,_r=new L,vr=new L,yr=new dr,br=new gn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new L,Tr=new gn,Er=new dr,ei=new L,ti=new L,ni=new L,ri=new gn,ii=new L(1,0,0),ai=new L(0,1,0),oi=new L(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new xr,r=new gn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new R}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?F(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new L(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=_i[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Sn.workingToColorSpace(xi.copy(this),e),Math.round(un(xi.r*255,0,255))*65536+Math.round(un(xi.g*255,0,255))*256+Math.round(un(xi.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=vt){Sn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=dn(vi.h,yi.h,t),r=dn(vi.s,yi.s,t),i=dn(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new z;z.NAMES=_i;var Si=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new L,Ti=new L,Ei=new L,ea=new L,ta=new L,na=new L,ra=new L,ia=new L,aa=new L,oa=new L,sa=new or,ca=new or,la=new or,ua=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new L,new L,new L,new L,new L,new L,new L,new L],pa=new L,ma=new da,ha=new L,ga=new L,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L,Ca=new L,wa=new L,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new L,to=new I,no=0,ro=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new da,so=new L,co=new L,lo=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new dr,po=new pi,mo=new L,ho=new da,go=new da,_o=new L,vo=new L,yo=new L,bo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new B(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ct,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function So(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Co=new L,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ro(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},To=new L,Eo=new L,es=new R,ts=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,os=new L,ss=new L,cs=new L,ls=new I,us=new I,ds=new dr,fs=new L,ps=new L,ms=new L,hs=new I,gs=new I,_s=new I,vs=class extends pi{constructor(e=new is){if(super(),this.isSprite=!0,this.type=`Sprite`,as===void 0){as=new bo;let e=new xo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);as.setIndex([0,1,2,0,2,3]),as.setAttribute(`position`,new wo(e,3,0,!1)),as.setAttribute(`uv`,new wo(e,2,3,!1))}this.geometry=as,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&F(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ss.setFromMatrixScale(this.matrixWorld),ds.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-cs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ys(fs.set(-.5,-.5,0),cs,a,ss,r,i),ys(ps.set(.5,-.5,0),cs,a,ss,r,i),ys(ms.set(.5,.5,0),cs,a,ss,r,i),hs.set(0,0),gs.set(1,0),_s.set(1,1);let o=e.ray.intersectTriangle(fs,ps,ms,!1,os);if(o===null&&(ys(ps.set(-.5,.5,0),cs,a,ss,r,i),gs.set(0,1),(o=e.ray.intersectTriangle(fs,ms,ps,!1,os))===null))return;let s=e.ray.origin.distanceTo(os);s<e.near||s>e.far||t.push({distance:s,point:os.clone(),uv:ua.getInterpolation(os,fs,ps,ms,hs,gs,_s,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ys(e,t,n,r,i,a){ls.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?us.copy(ls):(us.x=a*ls.x-i*ls.y,us.y=i*ls.x+a*ls.y),e.copy(t),e.x+=us.x,e.y+=us.y,e.applyMatrix4(ds)}var bs=new L,xs=new L,Ss=new L,Cs=new L,n=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,ne=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,ne=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,ne=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=ee-A*k,ce=O-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Es=new dr,ec=new n,tc=new lo,nc=new L,rc=new L,ic=new L,ac=new L,oc=new L,sc=new L,cc=new L,lc=new I,uc=new I,dc=new I,fc=new or,pc=new or,mc=new L,hc=new L,V=class extends pi{constructor(e=new bo,t=new Ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fc.fromBufferAttribute(a[e],t),o?pc.addScaledVector(fc,r):pc.addScaledVector(fc.sub(n),r))}n.add(pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),ec.copy(e.ray).recast(e.near),tc.containsPoint(ec.origin)===!1&&(ec.intersectSphere(tc,nc)===null||ec.origin.distanceToSquared(nc)>(e.far-e.near)**2)||(Es.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Es),(n.boundingBox===null||ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rc),e.getVertexAttribute(`position`,c,ic),e.getVertexAttribute(`position`,l,ac);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hc.copy(s),hc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hc);return c<n.near||c>n.far?null:{distance:c,point:hc.clone(),object:e}}(e,t,n,r,rc,ic,ac,mc);if(u){let t=new L;ua.getBarycoord(mc,rc,ic,ac,t),i&&(e.getVertexAttribute(`uv`,s,lc),e.getVertexAttribute(`uv`,c,uc),e.getVertexAttribute(`uv`,l,dc),u.uv=new I().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lc),e.getVertexAttribute(`uv1`,c,uc),e.getVertexAttribute(`uv1`,l,dc),u.uv1=new I().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),o&&(e.getVertexAttribute(`normal`,s,oc),e.getVertexAttribute(`normal`,c,sc),e.getVertexAttribute(`normal`,l,cc),u.normal=new L().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};ua.getNormal(rc,ic,ac,n.normal),u.face=n,u.barycoord=t}return u}var _c=class extends ar{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new dr,bc=new dr,xc=[],Sc=new da,Cc=new dr,wc=new V,Tc=new lo,Ec=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,O,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},el=new lo,tl=new I(.5,.5),nl=new L,rl=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new dr,al=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sl=new dr,cl=new n,ll=new lo,ul=new L,dl=class extends pi{constructor(e=new bo,t=new ol){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),ll.radius+=i,e.ray.intersectsSphere(ll)===!1)return;sl.copy(r).invert(),cl.copy(e.ray).applyMatrix4(sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ul.fromBufferAttribute(l,n),fl(ul,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ul.fromBufferAttribute(l,a),fl(ul,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=cl.distanceSqToPoint(e);if(s<n){let n=new L;cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pl=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends ar{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gl=class extends hl{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_l=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yl=class e extends bo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new B(o,3)),this.setAttribute(`normal`,new B(s,3)),this.setAttribute(`uv`,new B(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bl=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`normal`,new B(o,3)),this.setAttribute(`uv`,new B(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xl=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class e extends xl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class e extends bo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new B(i,3)),this.setAttribute(`normal`,new B(i.slice(),3)),this.setAttribute(`uv`,new B(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){P(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new I:new L);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(un(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(un(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tl=class extends wl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends Tl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function eu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var tu=new L,nu=new L,ru=new eu,iu=new eu,au=new eu,ou=class extends wl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(nu.subVectors(n[0],n[1]).add(n[0]),s=nu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(tu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=tu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ru.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),iu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),au.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ru.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),iu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),au.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ru.calc(o),iu.calc(o),au.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function cu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function lu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var uu=class extends wl{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(lu(e,n.x,r.x,i.x,a.x),lu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends wl{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(lu(e,n.x,r.x,i.x,a.x),lu(e,n.y,r.y,i.y,a.y),lu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends wl{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends wl{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends wl{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(cu(e,n.x,r.x,i.x),cu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends wl{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2;return t.set(cu(e,n.x,r.x,i.x),cu(e,n.y,r.y,i.y),cu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:ou,CubicBezierCurve:uu,CubicBezierCurve3:du,EllipseCurve:Tl,LineCurve:fu,LineCurve3:pu,QuadraticBezierCurve:mu,QuadraticBezierCurve3:hu,SplineCurve:class extends wl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(su(a,o.x,s.x,c.x,l.x),su(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}}}),_u=class e extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vu=class e extends bo{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=un(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},yu=class e extends Cl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bu=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xu=class e extends bo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new B(s,3)),this.setAttribute(`normal`,new B(c,3)),this.setAttribute(`uv`,new B(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Su=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cu=class e extends bo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wu=class e extends bo{constructor(e=new hu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new gu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ed(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ed(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Eu(e){let t={};for(let n=0;n<e.length;n++){let r=Tu(e[n]);for(let e in r)t[e]=r[e]}return t}function ed(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function td(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var nd={clone:Tu,merge:Eu},rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ad=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},od=class extends ad{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sd=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cd=class extends sd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new I(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ld=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ud=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},md=class extends pd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case N:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case N:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_d=class extends pd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bd(n,t,g,y,r);i[p]=vd(x,o,_,b,m)}return i}};function vd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dd(t,this.TimeBufferType),this.values=dd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dd(e.times,Array),values:dd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fd(e.settings)&&(n.settings={inTangents:dd(e.settings.inTangents,Array),outTangents:dd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _d(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case M:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return M;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fd(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fd(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===M,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xd.prototype.ValueTypeName=``,xd.prototype.TimeBufferType=Float32Array,xd.prototype.ValueBufferType=Float32Array,xd.prototype.DefaultInterpolation=ft;var wd=class extends xd{constructor(e,t,n){super(e,t,n)}};wd.prototype.ValueTypeName=`bool`,wd.prototype.ValueBufferType=Array,wd.prototype.DefaultInterpolation=dt,wd.prototype.InterpolantFactoryMethodLinear=void 0,wd.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};Td.prototype.ValueTypeName=`color`;var Ed=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};Ed.prototype.ValueTypeName=`number`;var ef=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},tf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}};tf.prototype.ValueTypeName=`quaternion`,tf.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends xd{constructor(e,t,n){super(e,t,n)}};nf.prototype.ValueTypeName=`string`,nf.prototype.ValueBufferType=Array,nf.prototype.DefaultInterpolation=dt,nf.prototype.InterpolantFactoryMethodLinear=void 0,nf.prototype.InterpolantFactoryMethodSmooth=void 0;var rf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`vector`;var af=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},of=class extends af{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sf=new dr,cf=new L,lf=new L,uf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},df=new L,ff=new gn,pf=new L,mf=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hf=new L,gf=new I,_f=new I,vf=class extends mf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hf.x,hf.y).multiplyScalar(-e/hf.z),hf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hf.x,hf.y).multiplyScalar(-e/hf.z)}getViewSize(e,t){return this.getViewBounds(e,gf,_f),t.subVectors(_f,gf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends uf{constructor(){super(new vf(90,1,.5,500)),this.isPointLightShadow=!0}},bf=class extends af{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xf=class extends mf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends uf{constructor(){super(new xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cf=class extends af{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wf=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Tf=-90,Ef=1,ep=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vf(Tf,Ef,e,t);r.layers=this.layers,this.add(r);let i=new vf(Tf,Ef,e,t);i.layers=this.layers,this.add(i);let a=new vf(Tf,Ef,e,t);a.layers=this.layers,this.add(a);let o=new vf(Tf,Ef,e,t);o.layers=this.layers,this.add(o);let s=new vf(Tf,Ef,e,t);s.layers=this.layers,this.add(s);let c=new vf(Tf,Ef,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tp=class extends vf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},np=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rp.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rp(){this._document.hidden===!1&&this.reset()}var ip=RegExp(`[\\[\\]\\.:\\/]`,`g`),ap=`[^\\[\\]\\.:\\/]`,op=`((?:WC+[\\/:])*)`.replace(`WC`,ap),sp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ap),cp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ap),lp=RegExp(`^`+op+`([^\\[\\]:\\/]+)?`+sp+cp+`$`),up=[`material`,`materials`,`bones`,`map`],dp=[`__proto__`,`constructor`,`prototype`],fp=class{constructor(e,t,n){let r=n||pp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ip,``)}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);up.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dp.includes(r)||dp.includes(n.objectIndex)||dp.includes(i)||dp.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function mp(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case O:case k:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case re:return e*t*4/i.components*i.byteLength;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case j:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}pp.Composite=fp,pp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pp.prototype.GetterByBindingType=[pp.prototype._getValue_direct,pp.prototype._getValue_array,pp.prototype._getValue_arrayElement,pp.prototype._getValue_toArray],pp.prototype.SetterByBindingTypeAndVersioning=[[pp.prototype._setValue_direct,pp.prototype._setValue_direct_setNeedsUpdate,pp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_array,pp.prototype._setValue_array_setNeedsUpdate,pp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_arrayElement,pp.prototype._setValue_arrayElement_setNeedsUpdate,pp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_fromArray,pp.prototype._setValue_fromArray_setNeedsUpdate,pp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _p={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},vp=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vl(5,5,5),i=new ad({name:`CubemapFromEquirect`,uniforms:Tu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new ep(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ep(1,10,null),this._boxMesh=new V(new vl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bp(e,t,n){return new vp(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:yt,depthBuffer:n})}function xp(e,t,n){return new ad({name:e,uniforms:t,vertexShader:_p.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sp(e){return xp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cp(e){return xp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wp=256,Tp=256,Ep=512,em=class{constructor(e){this._cubeMapGenerator=new yp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),wp),o=Math.min(2*a,Tp),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bp(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),Tp),Ep);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},tm={basic:{uniforms:Eu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:_p.meshbasic_vert,fragmentShader:_p.meshbasic_frag},lambert:{uniforms:Eu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:_p.meshlambert_vert,fragmentShader:_p.meshlambert_frag},phong:{uniforms:Eu([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_p.meshphong_vert,fragmentShader:_p.meshphong_frag},standard:{uniforms:Eu([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_p.meshphysical_vert,fragmentShader:_p.meshphysical_frag},toon:{uniforms:Eu([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new z(0)}}]),vertexShader:_p.meshtoon_vert,fragmentShader:_p.meshtoon_frag},matcap:{uniforms:Eu([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:_p.meshmatcap_vert,fragmentShader:_p.meshmatcap_frag},points:{uniforms:Eu([H.points,H.fog]),vertexShader:_p.points_vert,fragmentShader:_p.points_frag},dashed:{uniforms:Eu([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_p.linedashed_vert,fragmentShader:_p.linedashed_frag},depth:{uniforms:Eu([H.common,H.displacementmap]),vertexShader:_p.depth_vert,fragmentShader:_p.depth_frag},normal:{uniforms:Eu([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:_p.meshnormal_vert,fragmentShader:_p.meshnormal_frag},sprite:{uniforms:Eu([H.sprite,H.fog]),vertexShader:_p.sprite_vert,fragmentShader:_p.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_p.background_vert,fragmentShader:_p.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:_p.backgroundCube_vert,fragmentShader:_p.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_p.cube_vert,fragmentShader:_p.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_p.equirect_vert,fragmentShader:_p.equirect_frag},distance:{uniforms:Eu([H.common,H.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_p.distance_vert,fragmentShader:_p.distance_frag},shadow:{uniforms:Eu([H.lights,H.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:_p.shadow_vert,fragmentShader:_p.shadow_frag}};tm.physical={uniforms:Eu([tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:_p.meshphysical_vert,fragmentShader:_p.meshphysical_frag};var nm={r:0,b:0,g:0},rm=new dr,im=new R;im.set(-1,0,0,0,1,0,0,0,1);function am(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(nm,td(e)),n.buffers.color.setClear(nm.r,nm.g,nm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new vl(1,1,1),new ad({name:`BackgroundCubeMaterial`,uniforms:Tu(tm.backgroundCube.uniforms),vertexShader:tm.backgroundCube.vertexShader,fragmentShader:tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(im),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new bu(2,2),new ad({name:`BackgroundMaterial`,uniforms:Tu(tm.background.uniforms),vertexShader:tm.background.vertexShader,fragmentShader:tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function om(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var um=256,dm=3,fm=20,pm=256,mm=16,hm=3,gm=new L,_m=new z,vm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_m));let h=new ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bp(e,!1,!1),n=Math.log2(e)-dm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`),this._integrationMaterial=xp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ym(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function wm(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new I(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function eh(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new od({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new xf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hl(t,n),a===!0&&(l.format=ee,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var th=new ar,nh=new hl(1,1),rh=new gl(1),ih=new lr,ah=new t,oh=new pl,sh=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function fh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sh[i];if(a===void 0&&(a=new Float32Array(i),sh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ph(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hh(e,t){let n=ch[t];n===void 0&&(n=new Int32Array(t),ch[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2fv(this.addr,t),mh(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ph(n,t))return;e.uniform3fv(this.addr,t),mh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4fv(this.addr,t),mh(n,t)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;dh.set(r),e.uniformMatrix2fv(this.addr,!1,dh),mh(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;uh.set(r),e.uniformMatrix3fv(this.addr,!1,uh),mh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;lh.set(r),e.uniformMatrix4fv(this.addr,!1,lh),mh(n,r)}}function Ch(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2iv(this.addr,t),mh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3iv(this.addr,t),mh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4iv(this.addr,t),mh(n,t)}}function eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2uiv(this.addr,t),mh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3uiv(this.addr,t),mh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4uiv(this.addr,t),mh(n,t)}}function ig(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th,n.setTexture2D(t||a,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ah,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh,n.setTextureCube(t||a,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ih,i)}function lg(e,t){e.uniform1fv(this.addr,t)}function ug(e,t){let n=fh(t,this.size,2);e.uniform2fv(this.addr,n)}function dg(e,t){let n=fh(t,this.size,3);e.uniform3fv(this.addr,n)}function fg(e,t){let n=fh(t,this.size,4);e.uniform4fv(this.addr,n)}function pg(e,t){let n=fh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mg(e,t){let n=fh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hg(e,t){let n=fh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gg(e,t){e.uniform1iv(this.addr,t)}function _g(e,t){e.uniform2iv(this.addr,t)}function vg(e,t){e.uniform3iv(this.addr,t)}function yg(e,t){e.uniform4iv(this.addr,t)}function bg(e,t){e.uniform1uiv(this.addr,t)}function xg(e,t){e.uniform2uiv(this.addr,t)}function Sg(e,t){e.uniform3uiv(this.addr,t)}function Cg(e,t){e.uniform4uiv(this.addr,t)}function wg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ah,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ih,a[e])}var t_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return yh;case 35674:return bh;case 35675:return xh;case 35676:return Sh;case 5124:case 35670:return Ch;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return Eh;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return cg}}(t.type)}},n_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return hg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return xg;case 36295:return Sg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return e_}}(t.type)}},r_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i_=/(\w+)(\])?(\[|\.)?/g;function a_(e,t){e.seq.push(t),e.map[t.id]=t}function o_(e,t,n){let r=e.name,i=r.length;for(i_.lastIndex=0;;){let a=i_.exec(r),o=i_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a_(n,l===void 0?new t_(s,e,t):new n_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r_(s),a_(n,e)),n=e}}}var s_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l_=37297,u_=0,d_=new R;function f_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m_=new L;function h_(e){return e!==``}function g_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function __(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function y_(e){return e.replace(v_,b_)}function b_(e,t){let n=_p[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y_(n)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S_(e){return e.replace(x_,C_)}function C_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var T_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E_={302:`ENVMAP_MODE_REFRACTION`},e1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h_).join(`
`)).length>0&&(g+=`
`)):(h=[w_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h_).join(`
`),g=[w_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_p.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p_[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_p.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(d_,Sn.workingColorSpace,e);let t=`mat3( ${d_.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(m_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m_.x.toFixed(4)}, ${m_.y.toFixed(4)}, ${m_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h_).join(`
`)),o=y_(o),o=g_(o,n),o=__(o,n),s=y_(s),s=g_(s,n),s=__(s,n),o=S_(o),s=S_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c_(i,i.VERTEX_SHADER,v),x=c_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f_(i,b,`vertex`),n=f_(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n1=0,r1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i1(e),t.set(e,n)),n}},i1=class{constructor(e){this.id=n1++,this.code=e,this.usedTimes=0}};function a1(e,t,n,r,i,a){let o=new Sr,s=new r1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,N={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return N.vertexUv1s=c.has(1),N.vertexUv2s=c.has(2),N.vertexUv3s=c.has(3),c.clear(),N},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tm[t];n=nd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s1),r.length>1&&r.sort(t||c1),i.length>1&&i.sort(t||c1)}}}function u1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l1,e.set(t,[i])):n>=r.length?(i=new l1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new z};break;case`SpotLight`:n={position:new L,direction:new L,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var f1=0;function p1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m1(e){let t=new d1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h1(e){let t=new m1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h1(e),t.set(n,[a])):r>=i.length?(a=new h1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],b1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],x1=new dr,S1=new L,C1=new L;function w1(e,t,n){let r=new rl,i=new I,o=new I,s=new or,l=new ld,u=new ud,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ad({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:_1,fragmentShader:v1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){P(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(i.x,i.y,{format:te,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hl(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new vp(i.x),p.map.depthTexture=new gl(i.x,g)):(p.map=new cr(i.x,i.y),p.map.depthTexture=new hl(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S1.setFromMatrixPosition(d.matrixWorld),e.position.copy(S1),C1.copy(e.position),C1.add(y1[t]),e.up.copy(b1[t]),e.lookAt(C1),e.updateMatrixWorld(),n.makeTranslation(-S1.x,-S1.y,-S1.z),x1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(x1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:te,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T1(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new or().fromArray(ie),j=new or().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+O-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E1(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new I,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Tt(`canvas`)}function T(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function ie(e){oe(e.target)}function ae(e){j(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),A(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function j(t){t.removeEventListener(`dispose`,ae),A(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let ce=0;function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=he(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Te(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=ne(i,h),C;if(me(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=te(i.format===ee,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[ws]:e.REPEAT,[El]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},fe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=he(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,d.maxTextureSize);r=Te(i,r);let u=f.convert(i.format,i.colorSpace),p=f.convert(i.type),m=k(i.internalFormat,u,p,i.normalized,i.colorSpace,i.isVideoTexture);me(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=ne(i,r);if(i.isDepthTexture)m=te(i.format===ee,i.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,null));else if(i.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);i.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=mp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=mp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,p,r.data)}else if(i.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,p,r.data);else if(i.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),v.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);i.generateMipmaps=!1}else if(_){if(y){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,r);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=k(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,Ce(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);we(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let l=s.__webglTexture,u=Ce(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)we(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(d.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=ce;return e>=d.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ae),re(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&we(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),me(l,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):oe(t))}x.clear(),v.clear()}}function e0(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,r0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _l(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ad({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new bu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i0=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new r0,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new I,O=null,k=null,te=new vf;te.viewport=new or;let ne=new vf;ne.viewport=new or;let re=[te,ne],A=new tp,ie=null,ae=null;function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(T.width,T.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new hl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new hp;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new vf,o.layers.enable(n),o.viewport=new or,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _l,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},a0=new dr,o0=new R;o0.set(-1,0,0,0,1,0,0,0,1);function s0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,td(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u0=null,d0=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`high-performance`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([re,ne,k]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!1,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=vt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new or,ve=new or,ye=null,be=new z(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new or(0,0,Se,Ce),tt=new or(0,0,Se,Ce),nt=!1,rt=new rl,it=new al,at=!1,ot=!1,st=new dr,ct=new L,lt=new or,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,gt,_t,yt,bt,xt,St,Ct,Et,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,I,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,I,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),F(`WebGLRenderer: `+e.message),e}function mn(){mt=new bm(M),mt.init(),dn=new e0(M,mt),ht=new cm(M,mt,e,dn),N=new T1(M,mt),ht.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),gt=new Cm(M),_t=new o1,yt=new E1(M,mt,N,_t,ht,dn,gt),bt=new ym(j),xt=new gp(M),fn=new om(M,xt),St=new xm(M,xt,gt,fn),Ct=new Tm(M,St,xt,fn,gt),cn=new wm(M,ht,yt),an=new lm(_t),Et=new a1(j,bt,mt,ht,fn,an),tn=new s0(j,_t),nn=new u1,rn=new g1(mt),sn=new am(j,bt,N,Ct,S,s),on=new w1(j,Ct,ht),pn=new c0(M,gt,ht,N),ln=new sm(M,mt,gt),un=new Sm(M,mt,gt),gt.programs=Et.programs,j.capabilities=ht,j.extensions=mt,j.properties=_t,j.renderLists=nn,j.shadowMap=on,j.state=N,j.info=gt}C!==1009&&(oe=new eh(C,t.width,t.height,o,r,i));let hn=new i0(j,M);function I(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),se=!0}function gn(){en(`WebGLRenderer: Context Restored.`),se=!1;let e=gt.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;mn(),gt.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function _n(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function R(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=hn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){hn.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(sn.getClearColor())},this.setClearColor=function(){sn.setClearColor(...arguments)},this.getClearAlpha=function(){return sn.getClearAlpha()},this.setClearAlpha=function(){sn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=sn.getClearColor(),r=sn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,I,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),oe!==null&&oe.dispose(),sn.dispose(),nn.dispose(),rn.dispose(),yt.dispose(),_t.dispose(),bt.dispose(),Ct.dispose(),St.dispose(),fn.dispose(),pn.dispose(),Et.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,bn),hn.removeEventListener(`sessionend`,xn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=bt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(g=j.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=_t.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;an.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==an.numPlanes||b.numIntersection!==an.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===nr(A.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):rr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,yt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,yt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,yt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,yt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&cn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(u0===null&&(u0=new _c(l0,16,16,te,v),u0.name=`DFG_LUT`,u0.minFilter=c,u0.magFilter=c,u0.wrapS=El,u0.wrapT=El,u0.generateMipmaps=!1,u0.needsUpdate=!0),u0)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&tn.refreshFogUniforms(k,a),tn.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}s_.upload(M,ir(b),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s_.upload(M,ir(b),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;fn.setup(i,r,s,n,l);let g,_=ln;if(l!==null&&(g=xt.get(l),(_=un).setIndex(g)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),_.setMode(M.LINES)):_.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?_.setMode(M.LINES):i.isLineLoop?_.setMode(M.LINE_LOOP):_.setMode(M.LINE_STRIP)}else i.isPoints?_.setMode(M.POINTS):i.isSprite&&_.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){/*sp:once*/if(globalThis.__spTarget&&this.getRenderTarget()===null){const g=this.getRenderTarget;this.getRenderTarget=()=>({isXRRenderTarget:!1,isWebGLRenderTarget:!0,textures:[],texture:{}});try{return this.compile(e,t,n)}finally{this.getRenderTarget=g}}n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=rn.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=an.init(this.clippingPlanes,ot))===!0&&an.setGlobalState(this.clippingPlanes,t),ce!==null&&on.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];R(o,n,t,e),r.add(o)}else R(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Cn.stop()}function xn(){Cn.start()}let Cn=new hp;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Ct.update(e),a=e.material;a.visible&&O.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,lt.z,s,t)}}else a.visible&&O.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&an.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&sn.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&an.setGlobalState(j.clippingPlanes,r),er(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}/*sp:ahead*/function __spA(L,s){const r=__spR;if(!r||s.isScene&&s.overrideMaterial||r.localClippingEnabled||r.clippingPlanes.length||r.xr.isPresenting)return;const t=r.getRenderTarget()===null?8:0;let N=null;for(const l of L)for(let i=0;i<l.length;i++){const q=l[i],m=q.material,o=q.object;if(m.isNodeMaterial)continue;const k=1<<t+(o.isInstancedMesh?1:0)+(o.isSkinnedMesh?2:0)+(o.receiveShadow?4:0),w=m.__sk|0;if(!(w&k)){m.__sk=w|k;(N||(N=[])).push(q)}}if(N&&N.length>1)for(const q of N){const m=q.material,o=q.object;try{if(m.transparent===!0&&m.side===2&&m.forceSinglePass===!1){m.side=1;m.needsUpdate=!0;rr(m,s,o);m.side=0;m.needsUpdate=!0;rr(m,s,o);m.side=2}else rr(m,s,o)}catch(_){}}}var __spR;function er(e,t,n){__spA([e],t);let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ut);let r=_t.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Et.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){yn=e,hn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},hn.addEventListener(`sessionstart`,bn),hn.addEventListener(`sessionend`,xn),this.render=function(e,t){/*sp:warm*/if(e.isScene&&!e.__sp&&e.children.length>1){e.__sp=1;try{e.updateMatrixWorld();t.parent||t.updateMatrixWorld();const p=t.projectionMatrix.elements,v=t.matrixWorldInverse.elements,m=[],P=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)m[c*4+r]=p[r]*v[c*4]+p[r+4]*v[c*4+1]+p[r+8]*v[c*4+2]+p[r+12]*v[c*4+3];for(let i=0;i<6;i++){const k=i>>1,s=i&1?-1:1,a=m[3]+s*m[k],b=m[7]+s*m[k+4],c=m[11]+s*m[k+8],d=m[15]+s*m[k+12],l=Math.sqrt(a*a+b*b+c*c)||1;P.push([a/l,b/l,c/l,d/l])}const see=o=>{if(!o.layers.test(t.layers))return!1;if(!o.frustumCulled||o.isSprite)return!0;const g=o.geometry;if(!g)return!1;let s=o.boundingSphere;if(s===void 0){g.boundingSphere||g.computeBoundingSphere();s=g.boundingSphere}else if(s===null){o.computeBoundingSphere();s=o.boundingSphere}const e=o.matrixWorld.elements,q=s.center,x=e[0]*q.x+e[4]*q.y+e[8]*q.z+e[12],y=e[1]*q.x+e[5]*q.y+e[9]*q.z+e[13],z=e[2]*q.x+e[6]*q.y+e[10]*q.z+e[14],R=s.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]));for(const n of P)if(n[0]*x+n[1]*y+n[2]*z+n[3]<-R)return!1;return!0};e.traverse=f=>e.traverseVisible(o=>{o.material&&see(o)&&f(o)});this.compile(e,t)}catch(_){}delete e.traverse}if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=rn.get(e,ae.length),A.init(t),A.state.textureUnits=yt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,wt,t.reversedDepth),ot=this.localClippingEnabled,at=an.init(this.clippingPlanes,ot),O=nn.get(e,ie.length),O.init(),ie.push(O),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,j.sortObjects)}wn(e,t,0,j.sortObjects),O.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&O.sort(Te,Ee),(dt=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&sn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&an.beginShadows();let i=A.state.shadowsArray;if(on.render(i,e,t),at===!0&&an.endShadows(),(r&&oe.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),__spR=this,__spA([O.opaque,O.transmissive||[],O.transparent],e),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);dt&&sn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(O,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),dt&&sn.render(e),Tn(O,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],yt.setTextureUnits(A.state.textureUnits),at===!0&&an.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),O=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=_t.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},f0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},p0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},m0=new xf(-1,1,1,-1,0,1),h0=new class extends bo{constructor(){super(),this.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new B([0,2,0,0,2,0],2))}},g0=class{constructor(e){this._mesh=new V(h0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_0=class extends p0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ad?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nd.clone(e.uniforms),this.material=new ad({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new g0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},v0=class extends p0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},y0=class extends p0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},b0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new I);this._width=n.width,this._height=n.height,t=new cr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:v}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _0(f0),this.copyPass.material.blending=0,this.timer=new np}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}v0!==void 0&&(r instanceof v0?n=!0:r instanceof y0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new I);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},x0=class extends p0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},S0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},C0=class e extends p0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new I(256,256):new I(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cr(i,a,{type:v,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new cr(i,a,{type:v,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new cr(i,a,{type:v,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=S0;this.highPassUniforms=nd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ad({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nd.clone(f0.uniforms),this.blendMaterial=new ad({uniforms:this.copyUniforms,vertexShader:f0.vertexShader,fragmentShader:f0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new Ts,this._fsQuad=new g0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ad({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new I(.5,.5)},direction:{value:new I(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ad({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};C0.BlurDirectionX=new I(1,0),C0.BlurDirectionY=new I(0,1);var w0=class e extends p0{constructor(e,t,n,r){super(),this.renderScene=t,this.renderCamera=n,this.selectedObjects=r===void 0?[]:r,this.visibleEdgeColor=new z(1,1,1),this.hiddenEdgeColor=new z(.1,.04,.02),this.edgeGlow=0,this.usePatternTexture=!1,this.patternTexture=null,this.edgeThickness=1,this.edgeStrength=3,this.downSampleRatio=2,this.pulsePeriod=0,this._visibilityCache=new Map,this._selectionCache=new Set,this.resolution=e===void 0?new I(256,256):new I(e.x,e.y);let i=Math.round(this.resolution.x/this.downSampleRatio),a=Math.round(this.resolution.y/this.downSampleRatio);this.renderTargetMaskBuffer=new cr(this.resolution.x,this.resolution.y),this.renderTargetMaskBuffer.texture.name=`OutlinePass.mask`,this.renderTargetMaskBuffer.texture.generateMipmaps=!1,this.depthMaterial=new ld,this.depthMaterial.side=2,this.depthMaterial.depthPacking=_t,this.depthMaterial.blending=0,this.prepareMaskMaterial=this._getPrepareMaskMaterial(),this.prepareMaskMaterial.side=2,this.prepareMaskMaterial.fragmentShader=function(e,t){let n=t.isPerspectiveCamera?`perspective`:`orthographic`;return e.replace(/DEPTH_TO_VIEW_Z/g,n+`DepthToViewZ`)}(this.prepareMaskMaterial.fragmentShader,this.renderCamera),this.renderTargetDepthBuffer=new cr(this.resolution.x,this.resolution.y,{type:v}),this.renderTargetDepthBuffer.texture.name=`OutlinePass.depth`,this.renderTargetDepthBuffer.texture.generateMipmaps=!1,this.renderTargetMaskDownSampleBuffer=new cr(i,a,{type:v,depthBuffer:!1}),this.renderTargetMaskDownSampleBuffer.texture.name=`OutlinePass.depthDownSample`,this.renderTargetMaskDownSampleBuffer.texture.generateMipmaps=!1,this.renderTargetBlurBuffer1=new cr(i,a,{type:v,depthBuffer:!1}),this.renderTargetBlurBuffer1.texture.name=`OutlinePass.blur1`,this.renderTargetBlurBuffer1.texture.generateMipmaps=!1,this.renderTargetBlurBuffer2=new cr(Math.round(i/2),Math.round(a/2),{type:v,depthBuffer:!1}),this.renderTargetBlurBuffer2.texture.name=`OutlinePass.blur2`,this.renderTargetBlurBuffer2.texture.generateMipmaps=!1,this.edgeDetectionMaterial=this._getEdgeDetectionMaterial(),this.renderTargetEdgeBuffer1=new cr(i,a,{type:v,depthBuffer:!1}),this.renderTargetEdgeBuffer1.texture.name=`OutlinePass.edge1`,this.renderTargetEdgeBuffer1.texture.generateMipmaps=!1,this.renderTargetEdgeBuffer2=new cr(Math.round(i/2),Math.round(a/2),{type:v,depthBuffer:!1}),this.renderTargetEdgeBuffer2.texture.name=`OutlinePass.edge2`,this.renderTargetEdgeBuffer2.texture.generateMipmaps=!1,this.separableBlurMaterial1=this._getSeparableBlurMaterial(4),this.separableBlurMaterial1.uniforms.texSize.value.set(i,a),this.separableBlurMaterial1.uniforms.kernelRadius.value=1,this.separableBlurMaterial2=this._getSeparableBlurMaterial(4),this.separableBlurMaterial2.uniforms.texSize.value.set(Math.round(i/2),Math.round(a/2)),this.separableBlurMaterial2.uniforms.kernelRadius.value=4,this.overlayMaterial=this._getOverlayMaterial();let o=f0;this.copyUniforms=nd.clone(o.uniforms),this.materialCopy=new ad({uniforms:this.copyUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new z,this.oldClearAlpha=1,this._fsQuad=new g0(null),this.tempPulseColor1=new z,this.tempPulseColor2=new z,this.textureMatrix=new dr}dispose(){this.renderTargetMaskBuffer.dispose(),this.renderTargetDepthBuffer.dispose(),this.renderTargetMaskDownSampleBuffer.dispose(),this.renderTargetBlurBuffer1.dispose(),this.renderTargetBlurBuffer2.dispose(),this.renderTargetEdgeBuffer1.dispose(),this.renderTargetEdgeBuffer2.dispose(),this.depthMaterial.dispose(),this.prepareMaskMaterial.dispose(),this.edgeDetectionMaterial.dispose(),this.separableBlurMaterial1.dispose(),this.separableBlurMaterial2.dispose(),this.overlayMaterial.dispose(),this.materialCopy.dispose(),this._fsQuad.dispose()}setSize(e,t){this.renderTargetMaskBuffer.setSize(e,t),this.renderTargetDepthBuffer.setSize(e,t);let n=Math.round(e/this.downSampleRatio),r=Math.round(t/this.downSampleRatio);this.renderTargetMaskDownSampleBuffer.setSize(n,r),this.renderTargetBlurBuffer1.setSize(n,r),this.renderTargetEdgeBuffer1.setSize(n,r),this.separableBlurMaterial1.uniforms.texSize.value.set(n,r),n=Math.round(n/2),r=Math.round(r/2),this.renderTargetBlurBuffer2.setSize(n,r),this.renderTargetEdgeBuffer2.setSize(n,r),this.separableBlurMaterial2.uniforms.texSize.value.set(n,r)}render(t,n,r,i,a){if(this.selectedObjects.length>0){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let n=t.autoClear;t.autoClear=!1,a&&t.state.buffers.stencil.setTest(!1),t.setClearColor(0xffffff,1),this._updateSelectionCache(),this._changeVisibilityOfSelectedObjects(!1);let i=this.renderScene.background,o=this.renderScene.overrideMaterial;if(this.renderScene.background=null,this.renderScene.overrideMaterial=this.depthMaterial,t.setRenderTarget(this.renderTargetDepthBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this._changeVisibilityOfSelectedObjects(!0),this._visibilityCache.clear(),this._updateTextureMatrix(),this._changeVisibilityOfNonSelectedObjects(!1),this.renderScene.overrideMaterial=this.prepareMaskMaterial,this.prepareMaskMaterial.uniforms.cameraNearFar.value.set(this.renderCamera.near,this.renderCamera.far),this.prepareMaskMaterial.uniforms.depthTexture.value=this.renderTargetDepthBuffer.texture,this.prepareMaskMaterial.uniforms.textureMatrix.value=this.textureMatrix,t.setRenderTarget(this.renderTargetMaskBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this._changeVisibilityOfNonSelectedObjects(!0),this._visibilityCache.clear(),this._selectionCache.clear(),this.renderScene.background=i,this.renderScene.overrideMaterial=o,this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetMaskBuffer.texture,t.setRenderTarget(this.renderTargetMaskDownSampleBuffer),t.clear(),this._fsQuad.render(t),this.tempPulseColor1.copy(this.visibleEdgeColor),this.tempPulseColor2.copy(this.hiddenEdgeColor),this.pulsePeriod>0){let e=.625+Math.cos(performance.now()*.01/this.pulsePeriod)*.75/2;this.tempPulseColor1.multiplyScalar(e),this.tempPulseColor2.multiplyScalar(e)}this._fsQuad.material=this.edgeDetectionMaterial,this.edgeDetectionMaterial.uniforms.maskTexture.value=this.renderTargetMaskDownSampleBuffer.texture,this.edgeDetectionMaterial.uniforms.texSize.value.set(this.renderTargetMaskDownSampleBuffer.width,this.renderTargetMaskDownSampleBuffer.height),this.edgeDetectionMaterial.uniforms.visibleEdgeColor.value=this.tempPulseColor1,this.edgeDetectionMaterial.uniforms.hiddenEdgeColor.value=this.tempPulseColor2,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.separableBlurMaterial1,this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=e.BlurDirectionX,this.separableBlurMaterial1.uniforms.kernelRadius.value=this.edgeThickness,t.setRenderTarget(this.renderTargetBlurBuffer1),t.clear(),this._fsQuad.render(t),this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetBlurBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.separableBlurMaterial2,this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial2.uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetBlurBuffer2),t.clear(),this._fsQuad.render(t),this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetBlurBuffer2.texture,this.separableBlurMaterial2.uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer2),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.overlayMaterial,this.overlayMaterial.uniforms.maskTexture.value=this.renderTargetMaskBuffer.texture,this.overlayMaterial.uniforms.edgeTexture1.value=this.renderTargetEdgeBuffer1.texture,this.overlayMaterial.uniforms.edgeTexture2.value=this.renderTargetEdgeBuffer2.texture,this.overlayMaterial.uniforms.patternTexture.value=this.patternTexture,this.overlayMaterial.uniforms.edgeStrength.value=this.edgeStrength,this.overlayMaterial.uniforms.edgeGlow.value=this.edgeGlow,this.overlayMaterial.uniforms.usePatternTexture.value=this.usePatternTexture,a&&t.state.buffers.stencil.setTest(!0),t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}this.renderToScreen&&(this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=r.texture,t.setRenderTarget(null),this._fsQuad.render(t))}_updateSelectionCache(){let e=this._selectionCache;function t(t){t.isMesh&&e.add(t)}e.clear();for(let e=0;e<this.selectedObjects.length;e++)this.selectedObjects[e].traverse(t)}_changeVisibilityOfSelectedObjects(e){let t=this._visibilityCache;for(let n of this._selectionCache)e===!0?n.visible=t.get(n):(t.set(n,n.visible),n.visible=e)}_changeVisibilityOfNonSelectedObjects(e){let t=this._visibilityCache,n=this._selectionCache;this.renderScene.traverse(function(r){if(r.isPoints||r.isLine||r.isLine2)e===!0?r.visible=t.get(r):(t.set(r,r.visible),r.visible=e);else if((r.isMesh||r.isSprite)&&!n.has(r)){let n=r.visible;(e===!1||t.get(r)===!0)&&(r.visible=e),t.set(r,n)}})}_updateTextureMatrix(){this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.renderCamera.projectionMatrix),this.textureMatrix.multiply(this.renderCamera.matrixWorldInverse)}_getPrepareMaskMaterial(){return new ad({uniforms:{depthTexture:{value:null},cameraNearFar:{value:new I(.5,.5)},textureMatrix:{value:null}},vertexShader:`#include <batching_pars_vertex>
				#include <morphtarget_pars_vertex>
				#include <skinning_pars_vertex>

				varying vec4 projTexCoord;
				varying vec4 vPosition;
				uniform mat4 textureMatrix;

				void main() {

					#include <batching_vertex>
					#include <skinbase_vertex>
					#include <begin_vertex>
					#include <morphtarget_vertex>
					#include <skinning_vertex>
					#include <project_vertex>

					vPosition = mvPosition;

					vec4 worldPosition = vec4( transformed, 1.0 );

					#ifdef USE_INSTANCING

						worldPosition = instanceMatrix * worldPosition;

					#endif

					worldPosition = modelMatrix * worldPosition;

					projTexCoord = textureMatrix * worldPosition;

				}`,fragmentShader:`#include <packing>
				varying vec4 vPosition;
				varying vec4 projTexCoord;
				uniform sampler2D depthTexture;
				uniform vec2 cameraNearFar;

				void main() {

					float depth = unpackRGBAToDepth(texture2DProj( depthTexture, projTexCoord ));
					float viewZ = - DEPTH_TO_VIEW_Z( depth, cameraNearFar.x, cameraNearFar.y );
					float depthTest = (-vPosition.z > viewZ) ? 1.0 : 0.0;
					gl_FragColor = vec4(0.0, depthTest, 1.0, 1.0);

				}`})}_getEdgeDetectionMaterial(){return new ad({uniforms:{maskTexture:{value:null},texSize:{value:new I(.5,.5)},visibleEdgeColor:{value:new L(1,1,1)},hiddenEdgeColor:{value:new L(1,1,1)}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform vec2 texSize;
				uniform vec3 visibleEdgeColor;
				uniform vec3 hiddenEdgeColor;

				void main() {
					vec2 invSize = 1.0 / texSize;
					vec4 uvOffset = vec4(1.0, 0.0, 0.0, 1.0) * vec4(invSize, invSize);
					vec4 c1 = texture2D( maskTexture, vUv + uvOffset.xy);
					vec4 c2 = texture2D( maskTexture, vUv - uvOffset.xy);
					vec4 c3 = texture2D( maskTexture, vUv + uvOffset.yw);
					vec4 c4 = texture2D( maskTexture, vUv - uvOffset.yw);
					float diff1 = (c1.r - c2.r)*0.5;
					float diff2 = (c3.r - c4.r)*0.5;
					float d = length( vec2(diff1, diff2) );
					float a1 = min(c1.g, c2.g);
					float a2 = min(c3.g, c4.g);
					float visibilityFactor = min(a1, a2);
					vec3 edgeColor = 1.0 - visibilityFactor > 0.001 ? visibleEdgeColor : hiddenEdgeColor;
					gl_FragColor = vec4(edgeColor, 1.0) * vec4(d);
				}`})}_getSeparableBlurMaterial(e){return new ad({defines:{MAX_RADIUS:e},uniforms:{colorTexture:{value:null},texSize:{value:new I(.5,.5)},direction:{value:new I(.5,.5)},kernelRadius:{value:1}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;
				uniform float kernelRadius;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}

				void main() {
					vec2 invSize = 1.0 / texSize;
					float sigma = kernelRadius/2.0;
					float weightSum = gaussianPdf(0.0, sigma);
					vec4 diffuseSum = texture2D( colorTexture, vUv) * weightSum;
					vec2 delta = direction * invSize * kernelRadius/float(MAX_RADIUS);
					vec2 uvOffset = delta;
					for( int i = 1; i <= MAX_RADIUS; i ++ ) {
						float x = kernelRadius * float(i) / float(MAX_RADIUS);
						float w = gaussianPdf(x, sigma);
						vec4 sample1 = texture2D( colorTexture, vUv + uvOffset);
						vec4 sample2 = texture2D( colorTexture, vUv - uvOffset);
						diffuseSum += ((sample1 + sample2) * w);
						weightSum += (2.0 * w);
						uvOffset += delta;
					}
					gl_FragColor = diffuseSum/weightSum;
				}`})}_getOverlayMaterial(){return new ad({uniforms:{maskTexture:{value:null},edgeTexture1:{value:null},edgeTexture2:{value:null},patternTexture:{value:null},edgeStrength:{value:1},edgeGlow:{value:1},usePatternTexture:{value:0}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform sampler2D edgeTexture1;
				uniform sampler2D edgeTexture2;
				uniform sampler2D patternTexture;
				uniform float edgeStrength;
				uniform float edgeGlow;
				uniform bool usePatternTexture;

				void main() {
					vec4 edgeValue1 = texture2D(edgeTexture1, vUv);
					vec4 edgeValue2 = texture2D(edgeTexture2, vUv);
					vec4 maskColor = texture2D(maskTexture, vUv);
					vec4 patternColor = texture2D(patternTexture, 6.0 * vUv);
					float visibilityFactor = 1.0 - maskColor.g > 0.0 ? 1.0 : 0.5;
					vec4 edgeValue = edgeValue1 + edgeValue2 * edgeGlow;
					vec4 finalColor = edgeStrength * maskColor.r * edgeValue;
					if(usePatternTexture)
						finalColor += + visibilityFactor * (1.0 - maskColor.r) * (1.0 - patternColor.r);
					gl_FragColor = finalColor;
				}`,blending:2,depthTest:!1,depthWrite:!1,transparent:!0})}};w0.BlurDirectionX=new I(1,0),w0.BlurDirectionY=new I(0,1);var T0=globalThis.desk,E0={},ev=`amberdeep-beta.`;try{if(!T0&&!localStorage.getItem(ev+`copied`)){for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);t&&t.startsWith(`amberdeep.`)&&!t.endsWith(`.bak`)&&!localStorage.getItem(ev+t.slice(10))&&localStorage.setItem(ev+t.slice(10),localStorage.getItem(t))}localStorage.setItem(ev+`copied`,`1`)}}catch{}var tv={get(e){if(T0)return T0.load(e);for(let t of[ev+e,ev+e+`.bak`])try{let e=localStorage.getItem(t);if(e)return JSON.parse(e)}catch{}return E0[e]??null},set(e,t){if(T0)return T0.save(e,t);E0[e]=t;try{let n=localStorage.getItem(ev+e);n&&localStorage.setItem(ev+e+`.bak`,n),localStorage.setItem(ev+e,JSON.stringify(t))}catch{}}},nv={v:1,slot:1,diff:`normal`,music:.7,sfx:.85,air:.6,menu:.7,voice:.8,tier:-1,auto:1,ask:1,res:1,cap:0,aa:-1,texq:-1,aniso:-1,fur:-1,soilq:-1,view:1,grass:1,shadow:-1,soft:-1,ao:-1,refl:1,glow:1,fog:1,parts:1,wx:1,contrast:1,sat:1,vig:1,grain:1,sharpen:1,cvd:0,hivis:0,flash:0,master:1,steps:.8,warn:1,dig:.8,mute:0,bgmute:1,track:`new`,layers:1,pmusic:1,mono:0,bal:0,width:1,night:0,bass:0,treble:0,echo:1,fadeT:1,caps:0,cues:0,alarm:1,mode:`full`,uncap:0,bright:1,shake:1,bloom:1,marks:1,hints:1,close:0,walk:0,pad:0,buzz:1,hold:1,big:0,calm:0,ghost:1,scenes:1,fps:0,keys:{up:[`ArrowUp`,`KeyW`],down:[`ArrowDown`,`KeyS`],left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],pump:[`Space`,`Enter`],pause:[`Escape`,`KeyP`],again:[`KeyR`,``]},padmap:{pump:0,back:1,again:3,pause:9}},rv=(e,t)=>{let n=structuredClone(e);for(let e in t||{})n[e]=n[e]&&typeof n[e]==`object`&&!Array.isArray(n[e])?rv(n[e],t[e]):t[e];return n},U=rv(nv,tv.get(`settings`)),iv=()=>tv.set(`settings`,U),av=()=>({v:1,name:``,stars:{},best:{},seen:{},relics:[0,0,0,0,0],unlocked:1,loops:0,scores:{},goals:{},tot:{dug:0,crush:0,dbl:0,trip:0,pops:0,mazes:0,time:0,near:0,beads:0,chain:0,perfect:0},outfit:0,run:null,mine:[]}),W=av();function ov(e){return U.slot=e,W=rv(av(),tv.get(`book`+e))}var sv=()=>tv.set(`book`+U.slot,W),cv=e=>tv.get(`book`+e),lv=e=>{tv.set(`book`+e,null),e===U.slot&&ov(e)},uv={get:e=>tv.get(`ghost`+U.slot+e.replace(/\W/g,``).toLowerCase()),set:(e,t)=>tv.set(`ghost`+U.slot+e.replace(/\W/g,``).toLowerCase(),t)},dv=()=>{try{return T0?.mods?.()||[]}catch{return[]}};ov(U.slot);var fv={uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1},gold:{value:0},dim:{value:0},t:{value:0},vig:{value:.32},low:{value:0},con:{value:1},sat:{value:1},cvd:{value:0},grain:{value:1},sharp:{value:0},px:{value:new I(.001,.001)}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float gold,dim,t,vig,low,con,sat,cvd,grain,sharp;uniform vec2 px;varying vec2 u;
#define saturate(a) clamp(a,0.,1.)
uniform float toneMappingExposure;
vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 agx(vec3 c){const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 I=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);const mat3 O=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);c*=toneMappingExposure;c=I*c;c=A*c;c=max(c,1e-10);c=log2(c);c=clamp((c+12.47393)/(4.026069+12.47393),0.,1.);c=agxC(c);c=pow(max(c,0.),vec3(1.16));float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*1.28;c=B*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(O*c,0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(sharp>0.){vec3 nb=(texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb)*.25;c=max(vec3(0.),c+(c-nb)*sharp);}float l=dot(c,vec3(.3,.55,.15));vec2 q=u*2.-1.;float r=length(q);if(gold>0.){float w=smoothstep(0.,.25,gold*1.9-r);vec3 g=vec3(1.7,.84,.13)*pow(l,1.22)*1.7;c=mix(c,g,w*.74*(1.-smoothstep(.28,.5,(c.b-c.r)/(c.b+.03))));}c=mix(c,vec3(l)*vec3(.55,.6,.8)*.5,dim);c=agx(c*1.12);c*=1.-vig*smoothstep(.55,1.55,r);float cl=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),cl+(c-cl)*sat);c=clamp((c-.45)*con+.45,0.,1.);if(cvd>.5){vec3 s=c;if(cvd<1.5){float rg=(s.r+s.g)*.5;c=vec3(rg,rg,s.b)*.35+s*.65;c.b+=(s.r-s.g)*.55;}else{float by=(s.g+s.b)*.5;c=vec3(s.r,by,by)*.35+s*.65;c.r+=(s.b-s.g)*.5;}c=clamp(c,0.,1.);}c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23))+t)*43758.5)-.5)*.009*grain;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`},pv=[{name:`Quick`,soil:0,shadow:1024,shells:4,ms:0,tex:512,cap:144e4,bloom:1,aniso:2,soft:0,ao:1,fill:1},{name:`Medium`,soil:1,shadow:2048,shells:8,ms:4,tex:1024,cap:2073600,bloom:1,aniso:4,soft:0,ao:2,fill:1},{name:`High`,soil:2,shadow:3072,shells:10,ms:4,tex:1024,cap:3686400,bloom:1,aniso:8,soft:1,ao:2,fill:1},{name:`4K Ultra`,soil:2,shadow:4096,shells:12,ms:8,tex:1024,cap:8294400,bloom:1,aniso:16,soft:1,ao:3,fill:1}],mv=[0,1024,2048,3072,4096],hv=[0,2,4,8],gv=[1,2,4,8,16],_v=[256,512,1024],vv=[3,6,9,12],yv=(e,t)=>{let n=U[e];return n>=0?n:{aa:hv.indexOf(t.ms),texq:_v.indexOf(t.tex),aniso:gv.indexOf(t.aniso),fur:t.shells<=4?0:t.shells<=8?1:t.shells<=10?2:3,soilq:t.soil,shadow:mv.indexOf(t.shadow),soft:t.soft,ao:t.ao}[e]},bv=class{constructor(e,t){let n=this.r=new d0({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=yv(`soft`,pv[t])?2:1,n.toneMapping=0,n.info.autoReset=!1,this.q=pv[t],this.tierI=t,this.scale=1,this.avg=16,this.calm=0,this.auto=!0,this.maxPix=this.q.cap,this.scene=new Ci,this.cam=new vf(34,1,1,160),this.rt=new cr(4,4,{type:v,samples:hv[yv(`aa`,this.q)]}),this.comp=new b0(n,this.rt),this.rp=new x0(this.scene,this.cam),this.bloom=new C0(new I(4,4),.34,.55,.92),this.fin=new _0(fv),this.outline=new w0(new I(4,4),this.scene,this.cam),Object.assign(this.outline,{edgeStrength:4.5,edgeGlow:.4,edgeThickness:1.6,pulsePeriod:0}),this.outline.visibleEdgeColor.set(0xfff1b8),this.outline.hiddenEdgeColor.set(9067040),this.outline.enabled=!1,this.comp.addPass(this.rp),this.comp.addPass(this.outline),this.comp.addPass(this.bloom),this.comp.addPass(this.fin),this.F=this.fin.uniforms,this.pm=new vm(n),this.prefs(),this.size()}size(){let e=innerWidth,t=innerHeight;this.w=e,this.h=t;let n=window.devicePixelRatio||1;n=Math.min(n,Math.sqrt(this.maxPix/(e*t))),this.force&&(n=this.force),n*=this.scale*(U.res||1),this.pr=n,this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.comp.setPixelRatio(n),this.comp.setSize(e,t),this.bloom.setSize(e*n*.5,t*n*.5),this.outline.setSize(e*n,t*n),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.ph=t*n,this.F.px.value.set(1/(e*n),1/(t*n))}setTier(e){this.tierI=e,this.q=pv[e],this.maxPix=this.q.cap,this.scale=1,this.prefs(),this.size()}prefs(){let e=this.q,t=yv(`soft`,e)?2:1;this.r.shadowMap.type!==t&&(this.r.shadowMap.type=t,this.scene.traverse(e=>{e.material&&[].concat(e.material).forEach(e=>e.needsUpdate=!0)}));let n=hv[yv(`aa`,e)];this.rt.samples!==n&&(this.rt.samples=n,this.rt.dispose()),this.r.shadowMap.enabled=yv(`shadow`,e)>0,this.bloom.enabled=U.glow>0,this.bloom.strength=[0,.2,.34,.52][U.glow]??.34;let r=this.F;r.con.value=U.contrast,r.sat.value=U.sat,r.cvd.value=U.cvd,r.grain.value=+!!U.grain,r.sharp.value=[0,.12,.28,.4][this.tierI??1]*(U.sharpen??1),r.vig.value=U.vig?.32:0,this.outline.enabled=!!U.hivis,this.scene.environmentIntensity=(this.ambI??1)*[0,.6,1,1.4][U.refl??1]}tune(e){if(!this.auto||e>250)return;this.avg+=(e-this.avg)*.05;let t=this.scale;this.avg>18.4?t-=.05:this.avg<17.2&&++this.calm>600&&(t+=.05),t=Math.min(1,Math.max(.6,t)),Math.abs(t-this.scale)>.001&&(this.scale=t,this.calm=0,this.avg=16.7,this.size())}env(e){let t=new Ci,n=(e,t)=>new z(e).multiplyScalar(t),r=(e,n,r,i,a)=>{let o=new V(e,new Ts({color:n,side:2}));o.position.set(r,i,a),t.add(o)},i=new Su(20,24,16),a=[],o=i.attributes.position,s=new z(e.top),c=new z(e.low),l=new z;for(let e=0;e<o.count;e++){let t=o.getY(e)/20;l.copy(c).lerp(s,Math.max(0,t)).multiplyScalar(t<0?.25+.3*(1+t):1),t<0&&l.lerp(n(5914672,.35),.6),a.push(l.r,l.g,l.b)}i.setAttribute(`color`,new B(a,3)),t.add(new V(i,new Ts({vertexColors:!0,side:1})));let u=e.sunAt;r(new Su(2.6,12,8),n(e.sun,e.sunI*3),u[0]*14,u[1]*14,u[2]*14),r(new bu(9,4),n(e.sun,.8),6,8,12);let d=this.envT;this.envT=this.pm.fromScene(t,.03),this.scene.environment=this.envT.texture,this.ambI=e.ambI,this.scene.environmentIntensity=e.ambI*[0,.6,1,1.4][U.refl??1],d?.dispose()}draw(){this.r.info.reset(),this.comp.render()}},xv=[{n:`tunnel`},{n:`loam`,dig:4.3,mole:2,noise:4,pts:10},{n:`gravel`,dig:3.6,mole:2.6,noise:9,pts:15,pours:1},{n:`clay`,dig:2.5,mole:1.3,noise:2,pts:20,squeezes:1},{n:`shale`,dig:3.2,mole:1.7,noise:6,pts:20,grain:1},{n:`amber`,dig:3,mole:1.6,noise:5,pts:25,slick:1},{n:`basalt`,dig:2.1,mole:1.1,noise:7,pts:30},{n:`ash`,dig:5,mole:2.8,noise:0,pts:15},{n:`root`,dig:1.5,mole:0,noise:3,pts:40},{n:`bone`,dig:0,mole:0},{n:`magma`,dig:0,mole:0},{n:`stone`,dig:0,mole:0}],G=Object.fromEntries(xv.map((e,t)=>[e.n,t])),K={walk:6.3,slide:9.5,buffer:.3,late:.36,touch:.6,ready:1.3,chase:20,rest:7,think:.16,speedUp:.05,speedCap:1.38,power:6,powerMin:2.6,chain:[200,400,800,1600,3200,6400],crush:[0,800,2400,5e3,9e3,14e3,2e4],pop:[250,350,450,550,650],bead:50,beadWindow:1.6,keepsake:1500,near:100,pumpRange:3.3,pumpEvery:.27,deflate:.95,thump:11,thumpEvery:.9,lure:3.6,backAfter:11,wobble:.75,potWobble:.3,letGo:.26,fallMax:15,gravity:34,roll:9.5,squeeze:8,pour:.13,sap:9,sapStick:3,lavaStep:.2,lavaLife:4.5,nook:6,payout:6,extraLife:[2e4,7e4,15e4,3e5]},Sv={easy:{label:`Easy`,line:`Slower moles, five lanterns, longer sunstone.`,mole:.84,back:0,need:3,hold:5.5,power:1.4,sniff:9,lives:5,squeeze:1.4},normal:{label:`Normal`,line:`The game as it was tuned.`,mole:1,back:1,need:4,hold:3.6,power:1,sniff:6,lives:3,squeeze:1},hard:{label:`Hard`,line:`Quicker moles with better ears.`,mole:1.08,back:1,need:4,hold:2.6,power:.8,sniff:4.5,lives:3,squeeze:.8},brutal:{label:`Brutal`,line:`They dodge falling rocks, flank you and stop trusting your thumps.`,mole:1.06,back:2,need:5,hold:2.2,power:.7,sniff:3.5,lives:3,squeeze:.75,dodge:1,flank:1,wary:1,strict:1}},Cv={nettle:{name:`Nettle`,habit:`Runs straight at the last sound you made.`,speed:5.5,soil:1,mark:`chase`},bramble:{name:`Bramble`,habit:`Runs to where you will be, four cells ahead.`,speed:5.4,soil:1,mark:`ahead`},truffle:{name:`Truffle`,habit:`Guards one patch and chases only inside it.`,speed:5.9,soil:1,mark:`guard`},pip:{name:`Pip`,habit:`Wanders about, then sprints at any loud noise.`,speed:5.1,soil:1.1,mark:`wander`},cinder:{name:`Cinder`,habit:`Walks exactly where you walked, five seconds late.`,speed:6,soil:1.2,mark:`trail`},burdock:{name:`Old Burdock`,habit:`Ignores tunnels and digs a straight line to you.`,speed:4.1,soil:.5,dig:1.9,mark:`dig`}},wv=[{id:`garden`,name:`Garden Topsoil`,soil:`loam`,depth:0},{id:`clay`,name:`Clay Beds`,soil:`clay`,depth:40},{id:`fossil`,name:`Fossil Shelf`,soil:`shale`,depth:90},{id:`amber`,name:`Amber Vein`,soil:`amber`,depth:150},{id:`hot`,name:`Hot Rock`,soil:`basalt`,depth:220}],Tv=[`timber`,`loam`,`gravel`,`clay`,`shale`,`amber`,`basalt`,`ash`,`root`,`bone`,`magma`,`stone`,`grass`],Ev={value:null},ey={value:null},ty={value:0},ny={value:new or(0,0,0,0)},ry={value:0},iy=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`missing `+e)),r.src=e}),ay={v:4};async function oy(e,t){let n=Tv.length,r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=new Uint8Array(e*e*4*n),o=new Uint8Array(e*e*4*n);await Promise.all(Tv.flatMap((n,r)=>[[a,n+`_c`],[o,n+`_n`]].map(async([n,a])=>{let o=await iy(`./tex/`+(e<=512?`lo/`:``)+a+`.webp`);i.drawImage(o,0,0,e,e),n.set(i.getImageData(0,0,e,e).data,r*e*e*4),t?.()})));let s=(t,r)=>{let i=new lr(t,e,e,n);return i.format=E,i.type=d,i.colorSpace=r?vt:``,i.wrapS=i.wrapT=ws,i.minFilter=u,i.magFilter=c,i.generateMipmaps=!0,i.anisotropy=ay.v,i.needsUpdate=!0,i};Ev.value?.dispose(),ey.value?.dispose(),Ev.value=s(a,1),ey.value=s(o,0)}function sy(e){ay.v=e;for(let t of[Ev.value,ey.value])t&&(t.anisotropy=e,t.needsUpdate=!0)}var cy=async(e,t=1)=>{let n=new ar(await iy(e));return n.colorSpace=t?vt:``,n.anisotropy=4,n.needsUpdate=!0,n},ly=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.7)*.15+vn(p*8.3)*.08;}`,uy=`
precision highp sampler2DArray; uniform sampler2DArray uC,uN;
void triSample(vec3 p,vec3 n,float L,float sc,out vec3 col,out vec3 nn,out float ht){
  vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;p*=sc;col=vec3(0.);vec3 t=vec3(0.);ht=0.;vec4 s;
  if(w.z>.04){vec2 u=p.xy;col+=texture(uC,vec3(u,L)).rgb*w.z;s=texture(uN,vec3(u,L));t+=vec3(s.xy*2.-1.,0.)*w.z;ht+=s.z*w.z;}
  if(w.x>.04){vec2 u=p.zy;col+=texture(uC,vec3(u,L)).rgb*w.x;s=texture(uN,vec3(u,L));t+=vec3(0.,s.y*2.-1.,s.x*2.-1.)*w.x;ht+=s.z*w.x;}
  if(w.y>.04){vec2 u=p.xz;col+=texture(uC,vec3(u,L)).rgb*w.y;s=texture(uN,vec3(u,L));t+=vec3(s.x*2.-1.,0.,1.-s.y*2.)*w.y;ht+=s.z*w.y;}
  nn=t;}`;function dy(e,t={}){let n=new sd({color:t.color??0xffffff,roughness:t.rough??.85,metalness:t.metal??0,vertexColors:!!t.vc,side:t.side??0});t.emissive&&(n.emissive=new z(t.emissive),n.emissiveIntensity=t.ei??1);let r=Tv.indexOf(e),i=t.scale??.5,a=n.userData.u={uC:Ev,uN:ey,uTime:ty,uHeat:{value:t.heat??0},...t.uniforms||{}};return n.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vOP,vON;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOP=position;vON=normal;${t.world?`vOP=(modelMatrix*vec4(position,1.)).xyz;vON=mat3(modelMatrix)*normal;`:``}
#ifdef USE_INSTANCING
vOP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],0.)*1.7;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${ly}${uy}
uniform float uTime,uHeat;varying vec3 vOP,vON;${t.pars||``}vec3 tC,tN;float tH;`).replace(`#include <map_fragment>`,`${t.cut||``}triSample(vOP,normalize(vON),${r}.,${i.toFixed(3)},tC,tN,tH);diffuseColor.rgb*=tC;${t.extra||``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(roughness+(.5-tH)*.25,.05,1.);`).replace(`#include <normal_fragment_maps>`,`normal=normalize(normal+(viewMatrix*vec4(tN*${(t.bump??.9).toFixed(2)},0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${t.heat?`totalEmissiveRadiance+=vec3(1.,.28,.05)*uHeat*smoothstep(.45,.1,tH+.12*sin(uTime*2.+vOP.x*3.));`:``}${t.glow||``}`)},n.customProgramCacheKey=()=>`wrap`+e+JSON.stringify([i,t.world,t.bump,!!t.heat,t.extra,t.glow,t.cut]),n}var fy=16,py=(e,t,n)=>e<t?t:e>n?n:e,my=new Float32Array(4096);{let e=9;for(let t=0;t<4096;t++)e=e*16807%0x7fffffff,my[t]=e/0x7fffffff-.5}var hy=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>my[(e&63)+(t&63)*64];return(c(n,r)*(1-o)+c(n+1,r)*o)*(1-s)+(c(n,r+1)*(1-o)+c(n+1,r+1)*o)*s},gy=`uniform sampler2D uF,uSt;uniform float uH;vec2 fuv(vec2 p){return vec2((p.x+14.)/28.,(.5-p.y)/uH);}
float fld(vec2 p){float f=texture2D(uF,fuv(p)).r;return abs(p.x)>13.98?f*step(.5,texture2D(uSt,fuv(p)).a):f;}float hgt(vec2 p){float f=fld(p);vec4 s=texture2D(uSt,fuv(p));return -${1.12.toFixed(2)}*smoothstep(.08,.92,f)*(1.-.45*s.g);}`,_y=class{constructor(e,t=1){this.sim=e;let n=this.H=e.H,r=28*n;this.fw=28*fy,this.fh=n*fy,this.F=new Uint8Array(this.fw*this.fh),this.B=new Uint8Array(this.fw*this.fh),this.a=new Float32Array(r),this.want=new Float32Array(r),this.pocket=new Uint8Array(r),this.idA=new Uint8Array(r),this.stA=new Uint8Array(r*4);for(let t=0;t<r;t++)this.stA[t*4+3]=e.wrap.has(t/28|0)?255:0;this.live=new Set,this.dirtyF=!0,this.ver=-1,this.stT=0;let i=(e,t,n,r,i)=>{let o=new _c(e,t,n,r,d);return o.minFilter=i?a:i===0?u:c,o.magFilter=i?a:c,o.generateMipmaps=i===0,o.unpackAlignment=1,o.needsUpdate=!0,o};this.tF=i(this.F,this.fw,this.fh,O,0),this.tId=i(this.idA,28,n,O,1),this.tSt=i(this.stA,28,n,E);for(let t of e.rocks)t.y>0&&(this.pocket[t.cx+t.cy*28]=1);this.sync(!0);for(let e=0;e<r;e++)this.a[e]=this.want[e];for(let e=0;e<r;e++)this.paint(e);let o=t>1?12:t>0?9:6,s=[],l=[];for(let e=-74;e<-26;e+=4)s.push(e);for(let e=-26;e<-14;e+=.5)s.push(e);for(let e=0;e<=28*o;e++)s.push(-14+e/o);for(let e=14.5;e<=26;e+=.5)s.push(e);for(let e=30;e<=74;e+=4)s.push(e);for(let e=0;e<=(n-1)*o;e++)l.push(-.5-e/o);for(let e=1;e<9;e++)l.push(-n+.5-e);l.push(-n-30);let f=new Float32Array(s.length*l.length*3),p=new Uint32Array((s.length-1)*(l.length-1)*6),m=0,h=0;for(let e of l)for(let t of s)f[m++]=t,f[m++]=e,m++;let g=s.length;for(let e=0;e<l.length-1;e++)for(let t=0;t<g-1;t++){let n=e*g+t;p[h++]=n,p[h++]=n+g,p[h++]=n+1,p[h++]=n+1,p[h++]=n+g,p[h++]=n+g+1}let _=new bo;_.setAttribute(`position`,new ro(f,3)),_.setIndex(new ro(p,1)),_.setAttribute(`normal`,new ro(new Float32Array(f.length).map((e,t)=>+(t%3==2)),3)),_.boundingSphere=new lo(new L(0,-n/2,0),60);let v=this.u={uF:{value:this.tF},uId:{value:this.tId},uSt:{value:this.tSt},uH:{value:n},uC:Ev,uN:ey,uTime:ty,uLamp:ny,uGold:ry,uGlow:{value:.3},uWet:{value:.35},uAO:{value:1}},y=this.mat=new sd({roughness:.9,metalness:0});y.onBeforeCompile=e=>{Object.assign(e.uniforms,v),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${ly}${gy}
varying vec3 vW;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal;{float e=.07;objectNormal=normalize(vec3(hgt(position.xy-vec2(e,0.))-hgt(position.xy+vec2(e,0.)),hgt(position.xy-vec2(0.,e))-hgt(position.xy+vec2(0.,e)),2.*e));}`).replace(`#include <begin_vertex>`,`vec3 transformed=position;transformed.z=hgt(position.xy)+(vn(position.xy*1.3)-.5)*.1;vW=transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${ly}${uy}${gy}
uniform sampler2D uId;uniform float uTime,uGlow,uGold,uWet,uAO;uniform vec4 uLamp;varying vec3 vW;float gR=.9;vec3 gN,gE;`).replace(`#include <map_fragment>`,`
        vec2 q=vec2(vW.x+14.,.5-vW.y);vec2 wp=vec2(fbm(vW.xy*1.1),fbm(vW.xy*1.1+31.))-.5+.45*(vec2(vn(vW.xy*4.3),vn(vW.xy*4.3+9.))-.5);q+=wp*1.05;ivec2 ic=ivec2(clamp(floor(q),vec2(0.),vec2(27.,uH-1.)));int id=int(texelFetch(uId,ic,0).r*255.+.5);
        float e=.045;vec2 P=vW.xy;float f=fld(P);vec3 mN=normalize(vec3(hgt(P-vec2(e,0.))-hgt(P+vec2(e,0.)),hgt(P-vec2(0.,e))-hgt(P+vec2(0.,e)),2.*e));
        vec4 st=texture2D(uSt,fuv(P));float cav=textureLod(uF,fuv(P),4.6).r;vec3 c,tn,c2,t2;float h,h2;triSample(vW,mN,float(id),.27,c,tn,h);triSample(vW.zxy*vec3(1.,1.,1.)+3.1,mN.zxy,float(id),.115,c2,t2,h2);
        float lum=dot(c2,vec3(.33));c*=mix(1.,clamp(lum/max(.02,dot(textureLod(uC,vec3(.5,.5,float(id)),9.).rgb,vec3(.33))),.55,1.6),.45);c*=.82+.36*fbm(vW.xy*.31+9.);
        vec3 c4,t4;float h4;triSample(vW,mN,float(id),1.05,c4,t4,h4);float l4=dot(c4,vec3(.33))/max(.02,dot(textureLod(uC,vec3(.5,.5,float(id)),9.).rgb,vec3(.33)));c*=mix(1.,clamp(l4,.45,1.7),.42);tn+=t4*.55;h=mix(h,h4,.3);if(id!=5&&id!=10){float bd=vW.y*1.5+fbm(vW.xy*.6)*2.4;c*=.88+.24*vn(vec2(bd*2.3,3.))*(1.-.5*f);float hum=smoothstep(-1.9,-.5,vW.y+fbm(vW.xy*.9)*.9-.4);if(id==1)c*=mix(vec3(1.),vec3(.5,.47,.44),hum*(1.-f*.4));}gE=vec3(0.);if(id==3){float b=smoothstep(.5,.72,vn(vec2(vW.y*.85+fbm(vW.xy*.45)*1.7,1.)));c=mix(c,vec3(dot(c,vec3(.4)))*vec3(1.22,1.08,.9)*1.3,b*.6);float b2=smoothstep(.62,.8,vn(vec2(vW.y*1.3+fbm(vW.xy*.6+5.)*1.4,9.)));c=mix(c,vec3(dot(c,vec3(.36)))*vec3(.82,.95,1.05),b2*.55);}else if(id==1){float b=smoothstep(.55,.78,vn(vec2(vW.y*.7+fbm(vW.xy*.4)*1.6,4.)));c=mix(c,c*vec3(1.35,1.16,.86),b*.6);}else if(id==6){float v=pow(1.-abs(2.*fbm(vW.xy*.55+wp*1.5)-1.),18.);c=mix(c,vec3(.26,.13,.08),v*.28);gE+=vec3(1.,.2,.02)*pow(v,3.)*.22*(.7+.3*sin(uTime*1.3+vW.x));}float bn=1.15;float wet=smoothstep(.52,.72,fbm(vW.xy*.55+3.))*uWet;if(id==4)c=mix(vec3(dot(c,vec3(.33)))*vec3(.9,.97,1.06),c,.7)*.86+.012;gR=clamp(.96-h*.18-wet*.62,.12,1.);c*=1.-wet*.32;
        if(id==5){vec3 V=normalize(cameraPosition-vW);vec2 o=-V.xy/max(.35,V.z);vec3 d1=texture(uC,vec3((vW.xy+o*.35)*.21+.3,5.)).rgb,d2=texture(uC,vec3((vW.xy+o*.9)*.13+.7,5.)).rgb;vec3 d3=textureLod(uC,vec3((vW.xy+o*1.6)*.07+.1,5.),2.5).rgb;float aL=dot(d1*.3+d2*.4+d3*.5,vec3(.5,.4,.1));float sw=.5+.5*sin(vW.y*1.7+fbm(vW.xy*.35)*9.+o.x*2.);aL=aL*.75+sw*.16;vec3 deep=mix(vec3(.1,.02,.002),vec3(.78,.27,.03),smoothstep(.16,.6,aL));deep=mix(deep,vec3(1.,.55,.13),smoothstep(.5,.85,aL)*.7);vec2 bq=(vW.xy+o*.25)*3.1;vec2 bi=floor(bq);float br=h21(bi);vec2 bc=fract(bq)-.5-(vec2(br,h21(bi+7.))-.5)*.6;float bd2=length(bc);float bub=br>.72?smoothstep(.17*br,.13*br,bd2)*(.35+smoothstep(.02,.15,bd2)):0.;deep+=vec3(1.,.6,.2)*bub*.28;float ld=distance(vW,uLamp.xyz);c=mix(c*vec3(.6,.36,.16),deep,.82)*mix(1.,.38,f);gE=deep*mix(1.,.2,f)*(uGlow*(.35+.5*vn(vW.xy*.4+uTime*.05))+uLamp.w*1.1*exp(-ld*.42));gR=.1+.1*h;bn=.16;}
        else if(id==10){float cr=smoothstep(.55,.12,h+.16*sin(uTime*1.7+vW.x*2.+vW.y));gE=vec3(1.,.3,.05)*cr*3.2+vec3(.9,.12,.01)*.35;}
        else if(id==4){gR-=.22;}else if(id==6){gR-=.3;}else if(id==9){gR-=.12;}
        float amb=mix(1.,(id==4?.3:id==9?.4:.55)+.22*cav,f*min(1.,uAO));amb*=1.-max(0.,uAO-1.)*.5*smoothstep(.15,.6,cav)*(1.-f*.5);c*=amb;c*=1.+(id==4?.75:.34)*smoothstep(.02,.3,f)*smoothstep(.7,.3,f);
        float edge=smoothstep(0.,.35,cav)*(1.-f);c*=1.-edge*.16*uAO;
        if(st.r>.01){float k=st.r*f;c=mix(c,vec3(.85,.42,.06),k*.75);gE+=vec3(.5,.2,.02)*k*.35;gR=mix(gR,.07,k);bn*=1.-k*.8;}
        if(st.g>.01){float k=smoothstep(.1,.6,st.g)*smoothstep(.2,.6,f);float n=fbm(vW.xy*2.2+vec2(0.,uTime*.7)+fbm(vW.xy*3.-uTime*.4)*1.2);vec3 l=mix(vec3(1.6,.22,.02),vec3(3.6,1.7,.35),smoothstep(.35,.7,n));l=mix(vec3(.1,.03,.02),l,smoothstep(.22,.42,n+st.g*.25));c=mix(c,vec3(.05),k);gE=mix(gE,l,k);}
        float side=smoothstep(14.,17.5,abs(vW.x))+smoothstep(uH-.5,uH+2.,-vW.y);c*=1.-.72*clamp(side,0.,1.);gE*=1.-.6*clamp(side,0.,1.);
        gE+=vec3(1.,.62,.16)*uGold*(.05+.42*edge+.1*h*f);
        diffuseColor.rgb*=c;gN=normalize(mN+tn*bn);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_maps>`,`normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=gE;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectSpecular*=amb*amb;`)},y.customProgramCacheKey=()=>`soilb`;let b=new ld({depthPacking:_t});b.onBeforeCompile=e=>{Object.assign(e.uniforms,{uF:v.uF,uSt:v.uSt,uH:v.uH}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${gy}`).replace(`#include <begin_vertex>`,`vec3 transformed=position;transformed.z=hgt(position.xy);`)},b.customProgramCacheKey=()=>`soildepth`,this.mesh=new V(_,y),this.mesh.customDepthMaterial=b,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.flush()}sync(e){let t=this.sim;if(t.version===this.ver&&!e)return;this.ver=t.version;let n=0;for(let r=0;r<t.N;r++){let i=r<28?r+28:r,a=+(t.soil[i]===0),o=this.pocket[i]&&a?.82:a;o!==this.want[r]&&(this.want[r]=o,e||(this.live.add(r),o||this.wipe(r)));let s=t.soil[r]||t.under[r]||1;this.idA[r]!==s&&(this.idA[r]=s,n=1)}n&&(this.tId.needsUpdate=!0)}wipe(e){let t=e%28*fy,n=(e/28|0)*fy;for(let e=0;e<fy;e++)this.B.fill(0,(n+e)*this.fw+t,(n+e)*this.fw+t+fy)}carve(e,t,n=.47){let r=(e+.5)*fy,i=(t+.5)*fy,a=(n+.16)*fy,o=this.fw;for(let e=Math.max(0,i-a|0);e<=Math.min(this.fh-1,i+a);e++)for(let t=Math.max(0,r-a|0);t<=Math.min(o-1,r+a);t++){let a=Math.hypot(t+.5-r,e+.5-i)/fy-hy(t*.22,e*.22)*.13,s=py((n+.06-a)/.2,0,1)*255|0,c=e*o+t;s>this.B[c]&&(this.B[c]=s,s>this.F[c]&&(this.F[c]=s))}this.dirtyF=!0}paint(e){let t=e%28,n=e/28|0,r=this.a,i=this.fw,a=(e,t)=>t<0?1:t>=this.H?0:e<0||e>=28?r[n*28+py(e,0,27)]:r[e+t*28],o=r[e],s=Math.min(o,a(t+1,n)),c=Math.min(o,a(t-1,n)),l=Math.min(o,a(t,n+1)),u=Math.min(o,a(t,n-1)),d=[Math.min(c,u,a(t-1,n-1)),Math.min(s,u,a(t+1,n-1)),Math.min(c,l,a(t-1,n+1)),Math.min(s,l,a(t+1,n+1))];for(let e=0;e<fy;e++)for(let r=0;r<fy;r++){let a=(r+.5)/fy-.5,f=(e+.5)/fy-.5,p=(n*fy+e)*i+t*fy+r,m=0;if(o>.02){let i=hy((t*fy+r)*.22,(n*fy+e)*.22)*.13,p=Math.abs(a),h=Math.abs(f),g=(e,t)=>t<.02?0:py((.12+.4*t-e+i)/.2,0,1)*Math.min(1,t*1.6);m=g(Math.hypot(a,f),o),m=Math.max(m,a>0?g(h,s):g(h,c),f>0?g(p,l):g(p,u),g(0,d[+(a>0)+(f>0?2:0)]))}m=m*255|0,this.F[p]=Math.max(m,this.B[p])}this.dirtyF=!0}update(e){this.sync();let t=this.sim;for(let[e,n]of t.squeeze)n<1.8&&(this.want[e]=.55+n*.25,this.live.add(e),this.B[((e/28|0)+.5)*fy*this.fw+(e%28+.5)*fy|0]&&this.wipe(e));if(this.live.size){let n=new Set;for(let r of this.live){let i=this.want[r]-this.a[r],a=e*(i>0?7:6);this.a[r]+=py(i,-a,a);for(let e of[r,r-1,r+1,r-28,r+28,r-28-1,r-28+1,r+28-1,r+28+1])e>=0&&e<t.N&&n.add(e);Math.abs(this.want[r]-this.a[r])<.001&&this.live.delete(r)}for(let e of n)this.paint(e)}let n=0,r=this.stA;if(t.sap.size||t.lava.size||this.hadSt){this.hadSt=t.sap.size+t.lava.size;for(let e=0;e<t.N;e++){let i=t.sap.has(e)?Math.min(1,t.sap.get(e))*255:0,a=t.lava.has(e)?Math.min(1,t.lava.get(e)*.8)*255:0;Math.abs(r[e*4]-i)>1&&(r[e*4]+=(i-r[e*4])*.3,n=1),Math.abs(r[e*4+1]-a)>1&&(r[e*4+1]+=(a-r[e*4+1])*.2,n=1,this.hadSt=1)}n&&(this.tSt.needsUpdate=!0)}this.flush()}flush(){this.dirtyF&&(this.dirtyF=!1,this.tF.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.mesh.customDepthMaterial.dispose(),this.tF.dispose(),this.tId.dispose(),this.tSt.dispose()}},vy=(e,t,n)=>new L(e,t,n),yy=e=>new z(e),by=(e,t,n)=>e+(t-e)*n,xy=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),Sy={shells:10,density:46},Cy=new Map,wy={uDen:{value:64},uLift:{value:.12}};function Ty(e,t){let n=new sd({vertexColors:!0,roughness:.96});return n.userData.u={uLen:{value:t},uFlash:{value:0},uTint:{value:new z(1,1,1)},uGhost:{value:0}},n.onBeforeCompile=t=>{Object.assign(t.uniforms,n.userData.u,wy),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${e?`attribute float aS;`:``}varying float vS;varying vec3 vP;uniform float uLen;`).replace(`#include <begin_vertex>`,`vec3 transformed=position;vP=position;${e?`vS=aS;transformed+=normal*uLen*aS+vec3(0.,-uLen*.35*aS*aS,0.);`:`vS=0.;`}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vS;varying vec3 vP;uniform float uDen,uFlash,uGhost,uLift;uniform vec3 uTint;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}`).replace(`#include <map_fragment>`,`vec3 fc=vP*uDen;vec3 fi=floor(fc);float hr=h3(fi);${e?`vec3 fd=fract(fc)-.5;if(hr<vS*.86||dot(fd,fd)>.42*(1.05-vS*.75))discard;`:``}
        diffuseColor.rgb*=uTint*mix(.52,1.12,vS)*(.86+.28*hr);float seam=smoothstep(.014,.006,abs(vP.x))*step(.35,fract(vP.y*17.+vP.z*9.));diffuseColor.rgb*=1.-seam*.5*(1.-vS);`).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*uLift;float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*rim*(.25+uLift*2.+.9*dot(reflectedLight.indirectDiffuse,vec3(.33))/max(.02,dot(diffuseColor.rgb,vec3(.33))));outgoingLight=mix(outgoingLight,vec3(.2,.62,1.25)*(.35+dot(outgoingLight,vec3(.8))),uFlash);if(uGhost>0.){outgoingLight=mix(outgoingLight,vec3(.5,.9,1.)*(.35+rim*1.5),.8);if(fract(gl_FragCoord.x*.5+gl_FragCoord.y*.5)<.45)discard;}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`fur`+e,n}var q={};function Ey(){let e=(e,t,n=0,r={})=>new sd({color:e,roughness:t,metalness:n,...r});Object.assign(q,{iris:e(0xc07a26,.1,0,{emissive:5909510,emissiveIntensity:.5}),black:e(657415,.12),brass:e(0xd9a23c,.28,.95),steel:e(0xb9bec6,.32,.9),lens:e(1119255,.06,.4),pink:e(0xe59a92,.75),pinkD:e(0xc87a74,.8),cream:e(0xefe2c6,.9),wood:dy(`timber`,{scale:2.2,color:0xfffefd}),glow:e(0xffe2a0,.3,0,{emissive:0xffc766,emissiveIntensity:3}),leather:e(5911321,.6),red:e(0xb8321f,.92),honey:e(0xe5ac3f,.9),teal:e(3116166,.9),green:e(6126136,.9),blue:e(4479356,.9),white:e(0xf4efe4,.95),enamel:e(0xdfe6e4,.22),patch:e(8231856,.95),char:e(2499103,.95)})}var e2=(e,t=14)=>new Su(e,t,t*.7|0),t2=class{constructor(e,t){this.kind=e,this.root=new mi,this.body=new mi,this.root.add(this.body),this.root.scale.setScalar(t),this.scale=t,this.mats=[],this.n={},this.t=Math.random()*9,this.p={walk:0,dig:0,pump:0,climb:0,fear:0,puff:0,flat:0,joy:0,sad:0,look:0,sit:0,daze:0,sleep:0},this.want={...this.p},this.phase=0}node(e,t,n,r,i){let a=new mi;return a.position.set(n,r,i),a.userData.r=[n,r,i],(t?this.n[t]:this.body).add(a),this.n[e]=a,a}fur(e,t,n,r,i,a=.035,o=7){let s=function(e,t,n,r,i){if(Cy.has(e))return Cy.get(e);let a=new _u(1,i).toNonIndexed().attributes.position,o=new Map,s=[],c=[];for(let e=0;e<a.count;e++){let t=[a.getX(e),a.getY(e),a.getZ(e)].map(e=>Math.round(e*1e4)).join();o.has(t)||(o.set(t,s.length/3),s.push(a.getX(e),a.getY(e),a.getZ(e))),c.push(o.get(t))}let[l,u,d]=t[0],f=(e,r,i)=>{let a=1e9;for(let[o,s,c,l,u,d=l]of t){let t=(e-o)/l,f=(r-s)/u,p=(i-c)/d,m=(Math.hypot(t,f,p)-1)*Math.min(l,u,d),h=Math.max(0,n-Math.abs(a-m))/n;a=a>1e8?m:Math.min(a,m)-h*h*n*.25}return a},p=s.length/3,m=new Float32Array(p*3),h=new Float32Array(p*3),g=new z;for(let e=0;e<p;e++){let t=s[e*3],n=s[e*3+1],r=s[e*3+2],i=0;for(let e=1.6;e>0;e-=.03)if(f(l+t*e,u+n*e,d+r*e)<0){i=e;break}let a=i,o=i+.03;for(let e=0;e<10;e++){let e=(a+o)/2;f(l+t*e,u+n*e,d+r*e)<0?a=e:o=e}m[e*3]=l+t*a,m[e*3+1]=u+n*a,m[e*3+2]=d+r*a}let _=new bo;_.setAttribute(`position`,new ro(m,3)),_.setIndex(c),_.computeVertexNormals();let v=_.attributes.normal;for(let e=0;e<p;e++)r(g,m[e*3],m[e*3+1],m[e*3+2],v.getX(e),v.getY(e),v.getZ(e)),h[e*3]=g.r,h[e*3+1]=g.g,h[e*3+2]=g.b;return _.setAttribute(`color`,new ro(h,3)),Cy.set(e,_),_}(t,n,r,i,o),c=Ty(0,a),l=new V(s,c);if(l.castShadow=l.receiveShadow=!0,this.n[e].add(l),this.mats.push(c),Sy.shells>0){let t=new wf;t.index=s.index;for(let e of[`position`,`normal`,`color`])t.setAttribute(e,s.attributes[e]);let n=new Float32Array(Sy.shells).map((e,t)=>(t+1)/Sy.shells);t.setAttribute(`aS`,new vc(n,1)),t.instanceCount=Sy.shells;let r=Ty(1,a),i=new V(t,r);i.frustumCulled=!1,i.receiveShadow=!0,this.n[e].add(i),this.mats.push(r)}return this}hard(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0,l=1){let u=new V(t,n);return u.position.set(r,i,a),u.rotation.set(o,s,c),Array.isArray(l)?u.scale.set(...l):u.scale.setScalar(l),u.castShadow=!0,u.receiveShadow=!0,this.n[e].add(u),u}set(e,t){this.want[e]=t}ghost(){for(let e of this.mats)e.userData.u.uGhost.value=1;this.root.traverse(e=>{e.castShadow=!1})}flash(e){for(let t of this.mats)t.userData.u.uFlash.value=e}tint(e){for(let t of this.mats)t.userData.u.uTint.value.copy(e)}dispose(){for(let e of this.mats)e.dispose();this.root.removeFromParent()}update(e,t){this.t+=e;let n=this.p,r=this.want,i=1-Math.exp(-e/.055);for(let e in n)n[e]+=(r[e]-n[e])*i;this.phase+=t*7.4;let a=this.n,o=this.t,s=Math.sin(this.phase),c=Math.cos(this.phase),l=n.walk,u=(e,t,n=0,r=0)=>{let i=a[e];i&&i.rotation.set(t,n,r)},d=Math.sin(o*2.2)*.012,f=n.dig*Math.sin(o*17),p=n.joy,m=Math.abs(Math.sin(o*6))*p,h=1+d+Math.abs(s)*.05*l-n.flat*.8,g=1-d*.5+n.flat*.55,_=1+n.puff;this.body.scale.set(g*by(1,_,.9),h*by(1,_,.8),g*by(1,_,.9)),this.body.position.y=Math.abs(c)*.07*l+m*.3-n.sit*.1,this.body.rotation.set(n.climb*-.12+n.dig*.16+n.pump*.12-n.sad*-.18,0,s*.06*l+n.daze*Math.sin(o*7)*.16+n.puff*Math.sin(o*9)*.08),a.head&&a.head.rotation.set(-n.climb*.25-n.dig*.1+n.sad*.45+n.sleep*.4-p*.18+Math.sin(this.phase*2)*.04*l,n.look*.9+Math.sin(o*.7)*.1*(1-l),Math.sin(o*1.1)*.03+n.daze*Math.sin(o*5)*.3);let v=n.fear*Math.sin(o*40)*.06;if(u(`legL`,s*.95*l-n.sit*1.45,0,.06),u(`legR`,-s*.95*l-n.sit*1.45,0,-.06),u(`armL`,-s*.8*l*(1-n.dig)+f*.6-n.dig*1.3-n.climb*2.2*(.8+.2*s)-p*2.8-n.pump*1.35-n.fear*2.3+v,0,-.18-n.puff*.8-p*.3),u(`armR`,s*.8*l*(1-n.dig)-f*.9-n.dig*1.4-n.climb*2.2*(.8-.2*s)-p*2.8-n.pump*(1.35+.25*Math.sin(o*22))-n.fear*2.3-v,0,.18+n.puff*.8+p*.3),a.earL){let e=Math.max(0,Math.sin(o*1.7)-.93)*6;u(`earL`,e,0,.1+n.fear*.5),u(`earR`,-e*.6,0,-.1-n.fear*.5)}a.tail&&u(`tail`,.3+s*.2*l,Math.sin(o*3)*.25*(1+p*2),0),a.scarf&&u(`scarf`,-.3-l*.7+Math.sin(o*5)*.12,0,Math.sin(o*3)*.1),a.snout&&(a.snout.position.y=a.snout.userData.r[1]+Math.sin(o*13)*.008*(1-l*.5)),a.pick&&(a.pick.visible=n.pump<.4),a.bellow&&(a.bellow.visible=n.pump>=.4,a.bellow.scale.y=.8+.3*Math.sin(o*22))}};function n2(e={}){let t=new t2(`hob`,.84),n=yy(9144453),r=yy(2893862),i=yy(0xf3ecdd),a=yy(0xe2d3b4),o=yy(e.vest||7028514);t.node(`hips`,null,0,.42,0),t.fur(`hips`,`hobbody`,[[0,.18,0,.36,.42,.32],[0,-.05,0,.36,.28,.33],[0,.42,0,.24,.22,.22]],.2,(e,t,r,i)=>{e.copy(n).lerp(a,xy(.02,.2,i)*xy(.24,.1,Math.abs(t)))},.035,8),t.hard(`hips`,new Su(.452,28,18,0,Math.PI*1.55,.55,1.35),new sd({color:o,roughness:.9,side:2}),0,.17,0,0,Math.PI*.72+0,0,[.98,1.02,.93]);for(let e of[.02,.16,.3])t.hard(`hips`,e2(.03,8),q.brass,.15,e,.385);t.hard(`hips`,new Cu(.43,.024,8,30),q.leather,0,.2,0,1,.5,0),t.hard(`hips`,new vl(.22,.2,.1),q.leather,-.42,0,.1,0,-.9,0),t.node(`head`,`hips`,0,.62,.03),t.fur(`head`,`hobhead`,[[0,.16,0,.37,.33,.34],[0,.06,.28,.17,.14,.2],[.18,.05,.1,.16,.15,.16],[-.18,.05,.1,.16,.15,.16]],.16,(e,t,a,o)=>{let s=Math.abs(t),c=xy(.055,.085,s-o*.02)*xy(.235,.2,s+Math.max(0,.1-a)*.3)*xy(-.1,.02,o),l=xy(.02,-.12,o);e.copy(i).lerp(r,c).lerp(n,l),a<-.06&&e.lerp(r,xy(-.06,-.12,a))},.032,9),t.hard(`head`,e2(.065,14),q.black,0,.1,.475,0,0,0,[1.15,.85,.9]);for(let e of[-1,1])t.hard(`head`,e2(.074,16),q.iris,e*.15,.19,.325),t.hard(`head`,e2(.05,14),q.black,e*.148,.19,.358),t.hard(`head`,e2(.018,8),q.white,e*.15+.02,.218,.392),t.node(e<0?`earL`:`earR`,`head`,e*.29,.36,-.03),t.fur(e<0?`earL`:`earR`,`hobear`,[[0,.03,0,.09,.1,.05]],.03,(e,t,n)=>e.copy(r).lerp(i,xy(.06,.11,n)),.025,4);let s=t.node(`hat`,`head`,0,.3,-.03);s.rotation.x=-.12;let c=e.hat===`gold`?q.honey:q.brass;t.hard(`hat`,new Su(.34,28,14,0,6.3,0,1.5),c,0,.02,0,0,0,0,[1,.86,1.04]),t.hard(`hat`,new Cu(.35,.028,8,34),c,0,.03,.01,Math.PI/2,0,0,[1,1.08,.8]),t.hard(`hat`,new xl(.085,.1,.08,18),q.steel,0,.16,.33,Math.PI/2-.2,0,0),t.hard(`hat`,new xl(.07,.07,.02,18),q.glow,0,.165,.378,Math.PI/2-.2,0,0),t.lampNode=t.n.hat;for(let e of[-1,1]){let n=e<0?`armL`:`armR`,i=e<0?`legL`:`legR`;t.node(n,`hips`,e*.3,.4,.02),t.fur(n,`hobarm`,[[0,-.14,0,.1,.2,.1],[0,-.3,.02,.1,.1,.1]],.08,e=>e.copy(r),.03,5),t.node(i,null,e*.17,.3,0),t.fur(i,`hobleg`,[[0,-.12,0,.13,.18,.13],[0,-.24,.07,.13,.07,.18]],.08,e=>e.copy(r),.03,5)}t.node(`tail`,`hips`,0,-.1,-.3),t.fur(`tail`,`hobtail`,[[0,0,-.08,.08,.08,.14]],.03,e=>e.copy(n).lerp(i,.3),.05,4),t.node(`pick`,`armR`,0,-.34,.04),t.hard(`pick`,new xl(.022,.026,.62,8),q.wood,0,0,.1,1.3,0,0);{let e=new Cu(.36,.032,8,18,1.5);e.rotateZ(-.75),e.translate(-.36,0,0),e.rotateY(-Math.PI/2),e.rotateX(-.27),e.translate(0,.083,.41),t.hard(`pick`,e,q.steel)}return t.node(`bellow`,`armR`,-.24,-.36,.12),t.hard(`bellow`,new xl(.13,.16,.2,14),q.leather,0,0,0),t.hard(`bellow`,new xl(.17,.17,.03,14),q.wood,0,.11,0),t.hard(`bellow`,new xl(.17,.17,.03,14),q.wood,0,-.11,0),t.hard(`bellow`,new xl(.02,.05,.34,10),q.brass,0,0,.28,Math.PI/2,0,0),e.scarf&&r2(t,`hips`,.52,q[e.scarf]||q.red,.27),t}function r2(e,t,n,r,i){e.hard(t,new Cu(i,.065,10,26),r,0,n,0,Math.PI/2,0,0,[1,1,.9]),e.node(`scarf`,t,-.12,n,-i),e.hard(`scarf`,new vl(.13,.34,.035),r,0,-.17,0)}var i2={nettle:[3881536,5592156],bramble:[6965808,9135684],truffle:[0xd8c39a,0xefe0bf],pip:[0xb88a5a,0xd9b183],cinder:[0x9a3d1e,0xc65a2a],burdock:[8224900,0xa6a8aa]},a2=(e,t)=>e===`hob`?n2(t):e===`posy`?function(){let e=new t2(`posy`,.82),t=yy(8016435),n=yy(0xf0dcb8);e.node(`hips`,null,0,.34,0),e.fur(`hips`,`posybody`,[[0,.16,0,.36,.38,.33],[0,-.02,0,.36,.27,.33]],.18,(e,r,i,a)=>e.copy(t).lerp(n,xy(-.02,.14,a)),.035,8),e.node(`head`,`hips`,0,.55,.04),e.fur(`head`,`posyhead`,[[0,.12,0,.33,.3,.3],[0,.06,.28,.1,.09,.16],[.14,.04,.12,.14,.12,.13],[-.14,.04,.12,.14,.12,.13]],.14,(e,r,i,a)=>e.copy(t).lerp(n,xy(-.02,.1,a+(i<.1?.1:0))),.03,8),e.hard(`head`,e2(.05,12),q.black,0,.09,.44);for(let t of[-1,1]){e.hard(`head`,e2(.06,16),q.black,t*.135,.15,.3),e.hard(`head`,e2(.017,8),q.white,t*.135+.018,.176,.352),e.node(t<0?`earL`:`earR`,`head`,t*.22,.36,.06),e.hard(t<0?`earL`:`earR`,e2(.08,10),q.pink,0,0,0,0,0,0,[1,1,.4]);let r=t<0?`armL`:`armR`,i=t<0?`legL`:`legR`;e.node(r,`hips`,t*.3,.3,.05),e.fur(r,`posyarm`,[[0,-.12,0,.09,.16,.09]],.05,e=>e.copy(n),.028,4),e.node(i,null,t*.16,.22,0),e.fur(i,`posyleg`,[[0,-.1,.03,.11,.12,.15]],.05,e=>e.copy(n),.028,4)}let r=new Ec(new Sl(.045,.2,6),dy(`root`,{scale:3,color:0xd9b48a}),150),i=new pi,a=0;for(let e=0;e<400&&a<150;e++){let t=1-e/400*1.7,n=e*2.399,o=Math.sqrt(Math.max(0,1-t*t)),s=vy(Math.cos(n)*o,t,Math.sin(n)*o);if(s.z>.12-Math.max(0,t)*.25)continue;let c=e%2;i.position.set(s.x*(c?.34:.37),(c?.7:.14)+s.y*(c?.31:.38),s.z*(c?.31:.34)),i.quaternion.setFromUnitVectors(vy(0,1,0),s.clone().add(vy(0,-.15,-.35)).normalize()),i.scale.setScalar(.9+e%7*.05),i.updateMatrix(),r.setMatrixAt(a++,i.matrix)}return r.count=a,r.castShadow=!0,r.frustumCulled=!1,e.n.hips.add(r),e.hard(`head`,new Cu(.07,.03,8,14),q.teal,.1,.42,.08,0,.4,.3),e.hard(`head`,new Cu(.07,.03,8,14),q.teal,.22,.4,.06,0,.4,-.5),e}():function(e){let t=new t2(e,.88*({truffle:1.14,burdock:1.12,pip:.84}[e]||1)),n=yy(i2[e][0]),r=yy(i2[e][1]);t.node(`hips`,null,0,.3,0);let i=e===`truffle`||e===`burdock`?.06:0;t.fur(`hips`,`mole`+e,[[0,.24,0,.38+i,.4,.36+i],[0,.02,0,.4+i,.3,.38+i],[0,.5,.06,.3,.27,.29],[0,.43,.3,.15,.13,.17]],.2,(t,i,a,o)=>{t.copy(n).lerp(r,xy(.05,.3,o)*xy(.3,.12,Math.abs(i))*xy(.45,.2,a)),e===`cinder`&&t.lerp(yy(2365202),xy(.62,.72,a)*.8+xy(.55,.8,Math.sin(i*23)*Math.sin(a*19))*.4)},.045,9),t.node(`snout`,`hips`,0,.43,.46),t.fur(`snout`,`moleface`+e,[[0,0,0,.105,.09,.13]],.03,e=>e.copy(yy(0xe8a79c)),.012,5),t.hard(`snout`,e2(.055,12),q.pinkD,0,.01,.125,0,0,0,[1.1,.85,.7]);for(let e of[-1,1])for(let n of[0,1])t.hard(`snout`,new xl(.004,.003,.22,4),q.cream,e*.16,0-n*.04,.05,0,0,e*(1.35+n*.3));for(let e of[-1,1])t.hard(`hips`,new xl(.115,.115,.02,22),q.lens,e*.125,.56,.43+i,Math.PI/2-.16,0,-e*.22),t.hard(`hips`,new Cu(.117,.016,8,24),q.brass,e*.125,.56,.44+i,-.16,e*.22,0);t.hard(`hips`,new xl(.01,.01,.07,6),q.brass,0,.575,.45+i,0,0,Math.PI/2);for(let r of[-1,1]){let a=r<0?`armL`:`armR`,o=r<0?`legL`:`legR`;t.node(a,`hips`,r*(.35+i),.26,.1),t.fur(a,`molearm`+e,[[0,-.07,.02,.1,.12,.1]],.05,e=>e.copy(n),.03,4),t.hard(a,e2(.13,14),q.pink,0,-.2,.06,.2,0,0,[1,.8,.5]);for(let e of[-1,0,1])t.hard(a,new Sl(.028,.12,7),q.cream,e*.07,-.3,.08,Math.PI-.2,0,e*-.25);t.node(o,null,r*.19,.16,.02),t.hard(o,e2(.12,12),q.pink,0,-.1,.06,0,0,0,[1,.55,1.4]),t.fur(o,`moleleg`+e,[[0,-.02,0,.12,.11,.12]],.03,e=>e.copy(n),.03,4)}if(e===`nettle`&&r2(t,`hips`,.36,q.red,.37),t.node(`hat`,`hips`,0,.74,0),e===`bramble`&&(t.hard(`hat`,new Su(.29,22,10,0,6.3,0,1.5),q.green,0,-.03,0,-.1,0,0,[1.05,.5,1.12]),t.hard(`hat`,new xl(.24,.26,.025,20,1,!1,-1.2,2.4),q.green,0,-.02,.12,.12,0,0),t.hard(`hat`,e2(.035,8),q.brass,0,.12,0)),e===`truffle`&&(t.hard(`hat`,new xl(.27,.24,.24,24),q.enamel,0,.06,0,-.1,0,0),t.hard(`hat`,new Cu(.27,.015,8,26),q.blue,0,-.05,0,Math.PI/2-.1,0,0),t.hard(`hat`,new Cu(.07,.015,8,14),q.enamel,.3,.06,0)),e===`pip`&&(t.hard(`hat`,new Su(.29,22,12,0,6.3,0,1.55),q.honey,0,-.06,0,-.12,0,0,[1,1.05,1]),t.hard(`hat`,new Cu(.285,.045,10,26),q.white,0,-.05,0,Math.PI/2-.12,0,0),t.hard(`hat`,e2(.09,12),q.white,0,.27,-.03)),e===`cinder`){t.hard(`hips`,new Cu(.33,.03,8,26),q.char,0,.37,.03,Math.PI/2-.15,0,0),t.hard(`hips`,new xl(.06,.07,.12,10),q.brass,0,.23,.42),t.hard(`hips`,e2(.05,10),q.glow,0,.23,.45);for(let e of[-.09,0,.09])t.hard(`hat`,new Sl(.05,.2,8),q.char,e,.04,-.02,-.2,0,-e*4)}if(e===`burdock`){for(let e of[-1,1])t.hard(`snout`,new yl(.045,.16,4,10),q.white,e*.11,-.06,.06,0,e*.4,e*1.2),t.hard(`hips`,new yl(.025,.09,4,8),q.white,e*.12,.7,.3,0,0,e*1.35);t.hard(`hat`,new Su(.31,24,10,0,6.3,0,1.45),q.steel,0,-.05,-.02,-.12,0,0,[1,.8,1.05]),t.hard(`hat`,new Cu(.31,.025,8,28),q.steel,0,-.03,0,Math.PI/2-.12,0,0,[1.05,1.1,1])}let a=t.hard(`hips`,new vl(.17,.17,.03),q.patch,.2,.1,.37+i,0,.5,.3);return a.visible=!1,t.patch=a,t}(e);function o2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=s2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=s2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function s2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?_:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ro(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function c2(e){let t=e.rows,n=28*t,r=new Uint8Array(n),i=new Uint8Array(n),a=new Uint8Array(n),o=new Set,s=new Set,c=new Set,l=new Set,u=e=>typeof e==`number`?e:G[e],d=(e,n,o,s)=>{if(e=Math.round(e),n=Math.round(n),e<0||n<0||e>=28||n>=t)return;let c=e+n*28;o===0?(r[c]&&(i[c]=r[c]),r[c]=0,s&&(a[c]=1)):(r[c]=o,i[c]=o,a[c]=0)};if(e.grid)for(let n=0;n<t;n++)for(let t=0;t<28;t++){let r=e.grid[n*28+t];d(t,n,r||G.loam),r||d(t,n,0,1)}else{let n=1,r=e.strata;for(let e=0;e<t;e++){for(let[t,i]of r)e>=t&&(n=u(i));for(let t=0;t<28;t++)d(t,e,n)}}let f=(e,t)=>{for(let n=0;n+3<e.length;n+=2){let[r,i,a,o]=e.slice(n,n+4),s=Math.max(Math.abs(a-r),Math.abs(o-i))||1,c=null,l;for(let e=0;e<=s;e++){let n=Math.round(r+(a-r)*e/s),u=Math.round(i+(o-i)*e/s);c!==null&&n!==c&&u!==l&&t(n,l),t(n,u),c=n,l=u}}};for(let t of e.ops||[]){let[e,n,...r]=t,i=e===`t`?0:u(n);if(e===`r`)for(let e=0;e<r[3];e++)for(let t=0;t<r[2];t++)d(r[0]+t,r[1]+e,i,1);else if(e===`e`)for(let e=-r[3];e<=r[3];e++)for(let t=-r[2];t<=r[2];t++)(t/(r[2]+.4))**2+(e/(r[3]+.4))**2<=1&&d(r[0]+t,r[1]+e,i,1);else if(e===`l`)f(r,(e,t)=>d(e,t,i,1));else if(e===`t`)f([n,...r],(e,t)=>d(e,t,0,1));else if(e===`s`)f([n,...r],(e,t)=>{d(e,t,G.amber),d(e,t,0)});else if(e===`o`){let[e,t,i,a]=[n,...r];f([e,t,e+i,t,e+i,t+a,e,t+a,e,t],(e,t)=>d(e,t,0,1))}}for(let e=0;e<28;e++)d(e,0,0,1);for(let t of e.wrap||[]){o.add(t);for(let e of[0,1,26,27])d(e,t,0,1)}for(let[n,r]of e.nooks||[[1,2],[26,2],[1,t-2],[26,t-2]])d(n,r,0,1),s.add(n+r*28);let p=e.rocks||[];for(let[,e,t]of p)if(t>0){let n=e+t*28;r[n]=0,a[n]=1,i[n]=i[n]||G.loam}let m=new Set(p.map(e=>e[1]+e[2]*28)),h=(e,n)=>{let i=e+n*28;e>=0&&e<28&&n>0&&n<t&&!m.has(i)&&!s.has(i)&&r[i]!==G.bone&&r[i]!==G.magma&&r[i]!==G.stone&&c.add(i)};for(let t of e.beads||[]){let[e,n,r,i,a,o]=t;if(e===`h`)for(let e=0;e<i;e++)h(n+e*(a||1),r);else if(e===`v`)for(let e=0;e<i;e++)h(n,r+e*(a||1));else if(e===`d`)for(let e=0;e<i;e++)h(n+e*a,r+e*o);else if(e===`b`)for(let e=0;e<a;e++)for(let t=0;t<i;t++)h(n+t*(o||1),r+e*(o||1));else if(e===`c`)for(let[e,t]of[[0,-1],[1,0],[0,1],[-1,0],[0,0]])h(n+e,r+t);else h(e,n)}for(let[t,n]of e.suns||[])l.add(t+n*28),c.delete(t+n*28);for(let t of e.moles||[])d(t[1],t[2],0,1);d(e.start[0],e.start[1],0,1),c.delete(e.start[0]+e.start[1]*28);let g=e.relic?e.relic[0]+e.relic[1]*28:-1;c.delete(g);for(let e of[...c])r[e]===0&&!i[e]&&(i[e]=G.loam);let _=[];if(!e.friend&&!e.lap&&!e.noVein){let i=[...c,...p.map(e=>e[1]+e[2]*28),e.start[0]+e.start[1]*28],a=e=>r[e]!==G.bone&&r[e]!==G.magma&&r[e]!==G.stone&&r[e]!==G.root&&!m.has(e)&&!s.has(e)&&!l.has(e)&&!c.has(e)&&!m.has(e-28)&&e!==g,o=new Set([e.start[0]+e.start[1]*28]),u=[...o];for(;u.length;){let e=u.pop();for(let t of[1,-1,28,-28]){let r=e+t;r<28||r>=n||o.has(r)||Math.abs(t)===1&&(r/28|0)!=(e/28|0)||!a(r)&&!c.has(r)||(o.add(r),u.push(r))}}for(let r=0;r<(t>24?5:3);r++){let s=-1,c=0;for(let e=2;e<t-1;e++)for(let t=2;t<26;t++){let n=t+e*28;if(!o.has(n)||!a(n))continue;let l=1e9;for(let n of i)l=Math.min(l,Math.hypot(n%28-t,(n/28|0)-e));(l+=(t*7+e*13+r*5)%5*.12)>c&&(c=l,s=n)}if(s<0)break;i.push(s,s);let l=[[0,-1,1,-2,2],[0,28,-28,1,-1],[0,1,28,29,-1]][(r+e.id.charCodeAt(0)+e.id.charCodeAt(1))%3];for(let e of l){let t=s+e;t>28&&t<n&&o.has(t)&&a(t)&&!_.includes(t)&&(_.push(t),i.push(t))}}}return{vein2:_,H:t,soil:r,under:i,prop:a,wrap:o,nook:s,beads:c,suns:l,rocks:p,relic:g}}var l2=e=>{let t=e=>27-e,n=structuredClone(e);n.start=[t(e.start[0]),e.start[1]];for(let r of[`rocks`,`moles`])n[r]=(e[r]||[]).map(([e,n,r])=>[e,t(n),r]);return n.suns=(e.suns||[]).map(([e,n])=>[t(e),n]),e.relic&&(n.relic=null),n.gates=e.gates?.map(e=>({...e,a:e.a.map(([e,n])=>[t(e),n]),b:e.b.map(([e,n])=>[t(e),n])})),n.vents=e.vents?.map(e=>({...e,x:t(e.x),dx:-e.dx})),n.ops=e.ops.map(e=>{let[n,r,...i]=e;return n===`r`?[n,r,t(i[0])-i[2]+1,i[1],i[2],i[3]]:n===`e`?[n,r,t(i[0]),i[1],i[2],i[3]]:n===`l`?[n,r,...i.map((e,n)=>n%2?e:t(e))]:n===`o`?[n,t(r)-i[1],i[0],i[1],i[2]]:[n,...[r,...i].map((e,n)=>n%2?e:t(e))]}),n.beads=(e.beads||[]).map(e=>{let[n,r,i,a,o,s]=e;return typeof n==`number`?[t(n),r]:n===`h`?[`h`,t(r)-(a-1)*(o||1),i,a,o]:n===`d`?[`d`,t(r),i,a,-o,s]:n===`b`?[`b`,t(r)-(a-1)*(s||1),i,a,o,s]:[n,t(r),i,a,o,s]}),n},u2=[[1,0],[0,1],[-1,0],[0,-1]],d2=Math.hypot,f2=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},p2=class{constructor(e,t={}){this.level=e,this.D=Sv[t.diff||`normal`],this.o=t,this.rand=f2(t.seed??7),this.ev=[],this.t=0;let n=c2(e);this.H=n.H,this.soil=n.soil,this.under=n.under,this.prop=n.prop,this.wrap=n.wrap,this.nook=n.nook,this.N=28*this.H,this.beads=n.beads,this.beadsAll=n.beads.size+n.vein2.length,this.vein2=n.vein2,this.suns=n.suns,this.relic=n.relic,this.mul=Math.min(K.speedCap,1+K.speedUp*(t.tier||0)*.5),this.moleMul=Math.min(K.speedCap,this.mul*(.78+.22*Math.min(1,(t.tier||0)/14))),this.power=0,this.powerLen=Math.max(K.powerMin,(K.power-.11*(t.tier||0))*this.D.power),this.lives=t.lives??this.D.lives,this.score=t.score||0,this.state=`ready`,this.st=K.ready,this.chainN=0,this.beadChain=0,this.beadT=0,this.phase=`chase`,this.phaseT=K.chase,this.nookT=new Map([...this.nook].map(e=>[e,K.nook])),this.squeeze=new Map,this.sap=new Map,this.lava=new Map,this.pourT=0,this.lavaT=0,this.noiseSeen=[],this.pools=this.findPools(),this.gates=(e.gates||[]).map(e=>({...e,a:e.a.map(e=>e[0]+e[1]*28),b:e.b.map(e=>e[0]+e[1]*28),side:0,t:e.first??e.every,warned:0}));for(let e of this.gates){for(let t of e.b)this.open(t,G.bone);for(let t of e.a)this.fill(t,G.bone)}this.vents=(e.vents||[]).map(e=>({...e,t:e.off||0,on:0,cells:[]})),this.rocks=n.rocks.map((e,t)=>({id:t,kind:e[0],x:e[1],y:e[2],cx:e[1],cy:e[2],st:`rest`,t:0,vy:0,hit:0,from:e[2],held:0}));let[r,i]=e.start;this.P={x:r,y:i,cx:r,cy:i,tx:r,ty:i,dx:0,dy:0,face:1,fx:1,fy:0,want:null,wantT:0,dig:0,slide:0,pumping:0,pumpT:0,thumpT:0,inv:1.5,digSoil:0,just:-1,moving:0},this.moles=(e.moles||[]).map((e,t)=>this.mkMole(e,t)),this.trail=[],this.trailT=0,this.need=this.D.need,this.stats={dug:0,thumps:0,crush:0,best:0,pops:0,hits:0,t:0,near:0,chain:0},this.extra=K.extraLife.findIndex(e=>e>this.score),this.extra<0&&(this.extra=99),this.keep=null,this.friend=e.friend?{x:e.friend[0],y:e.friend[1],cx:e.friend[0],cy:e.friend[1],tx:e.friend[0],ty:e.friend[1],dx:0,dy:0,fx:1,fy:0,got:0}:null,this.clock=e.time||0,this.payT=0,this.version=0}mkMole([e,t,n],r){return{id:r,kind:e,k:Cv[e],x:t,y:n,hx:t,hy:n,cx:t,cy:n,tx:t,ty:n,dx:0,dy:0,fx:1,fy:0,st:`wait`,t:.4+r*.9,heard:null,heardT:0,sniffT:this.D.sniff*(.4+.15*r),think:r*.04,puff:0,puffT:0,stuck:0,wander:null,lure:null,wary:0,goal:null,digSoil:0,sprint:0,tag:0,line:-1,back:0,friend:!!this.level.lap}}emit(e,t){this.ev.push({type:e,...t})}drain(){let e=this.ev;return this.ev=[],e}idx(e,t){return this.wrap.has(t)&&(e=(e+28)%28),e<0||e>=28||t<0||t>=this.H?-1:e+t*28}at(e,t){let n=this.idx(e,t);return n<0?G.stone:this.soil[n]}isOpen(e){return e>=0&&this.soil[e]===0}open(e,t){t&&(this.under[e]=t),this.soil[e]=0,this.version++}fill(e,t){this.soil[e]=t,this.version++}rockAt(e,t=1){for(let n of this.rocks)if(n.st!==`gone`&&n.cx+n.cy*28===e&&(!t||n.st===`rest`||n.st===`wobble`||n.st===`held`))return n;return null}occupied(e){let t=t=>t&&Math.abs(t.x-e%28)<.8&&Math.abs(t.y-(e/28|0))<.8;return t(this.P)||t(this.friend)||this.moles.some(e=>e.st!==`gone`&&e.st!==`away`&&e.st!==`float`&&t(e))}findPools(){let e=new Set,t=[];for(let n=0;n<this.N;n++)if(this.soil[n]===G.magma&&!e.has(n)){let r={cells:[],vol:0,on:0},i=[n];for(e.add(n);i.length;){let t=i.pop();r.cells.push(t);for(let[n,r]of u2){let a=this.idx(t%28+n,(t/28|0)+r);a>=0&&this.soil[a]===G.magma&&!e.has(a)&&(e.add(a),i.push(a))}}r.vol=4+r.cells.length*2,t.push(r)}return t}noise(e,t,n,r=0){if(n){r&&this.emit(`ring`,{x:e,y:t,r:n,loud:r});for(let i of this.moles)i.st!==`gone`&&i.st!==`away`&&i.st!==`float`&&d2(i.x-e,i.y-t)<=n&&(i.heard=[Math.round(e),Math.round(t)],i.heardT=this.t,r&&n>=6&&i.kind===`pip`&&(i.sprint=2.6))}}thump(){let e=this.P;if(e.thumpT>0)return;e.thumpT=K.thumpEvery,this.stats.thumps++,this.emit(`thump`,{x:e.x,y:e.y}),this.noise(e.x,e.y,K.thump,1);let t=[e.cx,e.cy],n=0;for(let r of this.moles)if(this.awake(r)&&d2(r.x-e.x,r.y-e.y)<=K.thump){if(this.D.wary&&r.wary>0){this.emit(`wary`,{m:r});continue}r.lure={c:t,t:K.lure},r.wary=9,r.think=0,n++}n&&this.emit(`lured`,{n})}awake(e){return e.st===`hunt`||e.st===`flee`||e.st===`wait`}add(e,t,n,r){for(this.score+=e,e>=50&&this.emit(`points`,{n:e,x:t,y:n,kind:r});this.extra<K.extraLife.length&&this.score>=K.extraLife[this.extra];)this.extra++,this.lives++,this.emit(`life`,{x:t,y:n})}step(e,t){this.t+=e;let n=this.P;if(this.state===`ready`)this.st-=e,this.setWant(t,e),(this.st<=0||t.x||t.y)&&(this.state=`play`,this.emit(`go`));else if(this.state===`caught`)this.st-=e,this.rocksStep(e),this.st<=0&&this.respawn();else if(this.state!==`done`){this.stats.t+=e,n.inv>0&&(n.inv-=e),n.thumpT>0&&(n.thumpT-=e),this.beadT>0&&(this.beadT-=e)<=0&&(this.beadChain=0),this.playerStep(e,t),this.trailStep(e),!this.level.friend&&this.state===`play`&&this.phaseStep(e),this.friendStep(e);for(let t of this.moles)this.moleStep(t,e);this.rocksStep(e),this.groundStep(e),(this.state===`play`||this.state===`payout`)&&this.checks(e)}}setWant(e,t){let n=this.P;e.x||e.y?(n.want=[e.x,e.y],n.wantT=K.buffer):n.wantT>0&&(n.wantT-=t,n.wantT<=0&&(n.want=null))}canDig(e){return e>=0&&(this.soil[e]===0||xv[this.soil[e]].dig>0)&&!this.rockAt(e)&&!this.lava.has(e)}speedInto(e,t){let n=this.P,r=this.soil[e],i=K.walk;if(r){let e=xv[r];i=e.dig,e.grain&&(i=t?2.2:4.9)}else n.slide&&(i=K.slide);return(this.sap.has(n.cx+n.cy*28)||this.sap.has(e))&&(i*=.45),i*this.mul}playerStep(e,t){let n=this.P;this.setWant(t,e),n.pumpT>0&&(n.pumpT-=e);let r=this.pumpTarget(),i=t.hold&&r&&n.pumping;if(n.pumpOn=null,(t.hit||i)&&!n.slide){if(r){let e=r.x-n.x,t=r.y-n.y;Math.abs(e)>Math.abs(t)?(n.fx=Math.sign(e),n.fy=0,n.face=n.fx):(n.fx=0,n.fy=Math.sign(t)),n.pumping=.32,n.pumpOn=r,n.pumpT<=0&&(n.pumpT=K.pumpEvery,this.pump(r))}else t.hit&&this.thump()}if(n.pumping>0&&(n.pumping-=e,n.pumpOn=r,(t.x||t.y)&&!t.hold&&n.pumping<.2&&(n.pumping=0),n.pumping>0&&r)){n.moving=0;return}let a=1,o=0;for(n.moving=0,n.digSoil=0;a>1e-4&&o++<6;){let t=n.cx+n.cy*28,r=n.want;if(n.tx===n.cx&&n.ty===n.cy){let e=null;if(this.isSlick(t)&&n.just!==t&&(n.dx||n.dy)){let t=this.idx(n.cx+n.dx,n.cy+n.dy);t>=0&&this.soil[t]===0&&!this.rockAt(t)&&!this.lava.has(t)&&(e=[n.dx,n.dy],n.slide||this.emit(`slide`,{x:n.x,y:n.y}),n.slide=1)}if(e||(n.slide=0,r&&(e=r)),!e){n.dx=n.dy=0;break}n.fx=e[0],n.fy=e[1],e[0]&&(n.face=e[0]);let i=this.idx(n.cx+e[0],n.cy+e[1]);if(!this.canDig(i)){n.bumped||this.emit(`bump`,{x:n.x,y:n.y,c:i}),n.bumped=1,(n.dx||n.dy)&&(n.dx=n.dy=0);break}n.bumped=0,n.dx=e[0],n.dy=e[1],n.tx=n.cx+e[0],n.ty=n.cy+e[1]}else if(r&&!n.slide){let e=Math.abs(n.x-n.cx)+Math.abs(n.y-n.cy);if(r[0]===-n.dx&&r[1]===-n.dy)[n.cx,n.tx]=[n.tx,n.cx],[n.cy,n.ty]=[n.ty,n.cy],this.isOpen(this.idx(n.cx,n.cy))||(n.back=1),n.dx=-n.dx,n.dy=-n.dy,n.fx=n.dx,n.fy=n.dy,n.dx&&(n.face=n.dx);else if(e<K.late&&!n.back&&(r[0]!==n.dx||r[1]!==n.dy)&&this.isOpen(this.idx(n.cx+r[0],n.cy+r[1]))&&!this.rockAt(this.idx(n.cx+r[0],n.cy+r[1]))){let e=n.cx,t=n.cy;n.cx=n.tx,n.cy=n.ty,n.tx=e,n.ty=t,n.dx=-n.dx,n.dy=-n.dy,n.back=1}}let i=this.idx(n.tx,n.ty),o=this.soil[i];if(this.rockAt(i)&&!n.back){n.tx=n.cx,n.ty=n.cy,n.x=n.cx,n.y=n.cy;break}let s=this.speedInto(i,n.dy),c=Math.abs(n.tx-n.x)+Math.abs(n.ty-n.y),l=Math.min(c,s*e*a);n.x+=Math.sign(n.tx-n.x)*(n.dx?l:0),n.y+=Math.sign(n.ty-n.y)*(n.dy?l:0),n.moving=1,a-=s?l/(s*e):1,o&&(n.digSoil=o,c-l<.72&&(this.dug(i,o,n),n.just=i)),c-l<1e-6&&(n.back=0,n.x=n.tx,n.y=n.ty,n.x<0&&(n.x+=28),n.x>=28&&(n.x-=28),n.cx=n.tx=n.x,n.cy=n.ty=n.y,this.arrive(n))}}isSlick(e){return this.soil[e]===0&&this.under[e]===G.amber&&!this.prop[e]}dug(e,t,n){this.open(e,t);let r=xv[t],i=e%28,a=e/28|0;r.squeezes&&this.squeeze.set(e,K.squeeze*this.D.squeeze),this.emit(`dig`,{c:e,x:i,y:a,soil:t,who:n}),n===this.P&&(this.stats.dug++,this.add(r.pts,i,a),this.noise(i,a,r.noise,+(r.noise>=6)))}arrive(e){let t=e.cx+e.cy*28;this.emit(`step`,{x:e.x,y:e.y,soil:this.under[t]}),e.just!==t&&!this.inNook(t)&&this.noise(e.x,e.y,3.4),e.just!==t&&(e.just=-1),this.take(e,t,1)}inNook(e){return this.nook.has(e)&&this.nookT.get(e)>0}take(e,t,n){if(this.beads.has(t)){this.beads.delete(t),this.beadChain++,this.beadT=K.beadWindow;let r=K.bead+Math.min(20,this.beadChain-1)*10;n?this.add(r,e.x,e.y,`bead`):(this.score+=r,this.friend.got++),this.emit(`bead`,{c:t,x:e.x,y:e.y,n:this.beadChain,left:this.beads.size,mine:n}),this.vein2.length&&this.beads.size<=Math.max(3,this.vein2.length*.5|0)&&this.showVein()}if(n){if(this.suns.has(t)){this.suns.delete(t),this.power=this.powerLen,this.chainN=0,this.add(100,e.x,e.y),this.emit(`power`,{x:e.x,y:e.y,t:this.powerLen});for(let e of this.moles)this.awake(e)&&(e.st=`flee`,e.lure=null,e.think=0,this.turnBack(e))}this.keep&&this.keep.c===t&&(this.add(K.keepsake+500*(this.level.place||0),e.x,e.y,`keep`),this.emit(`keep`,{x:e.x,y:e.y}),this.keep=null),this.relic===t&&(this.relic=-1,this.add(3e3,e.x,e.y,`relic`),this.emit(`relic`,{x:e.x,y:e.y,place:this.level.place}),this.gotRelic=1)}}showVein(){let e=this.vein2.filter(e=>this.soil[e]!==G.bone&&!this.rockAt(e)&&!this.beads.has(e));this.vein2=[];for(let t of e)this.beads.add(t);this.emit(`vein`,{cells:e})}turnBack(e){if(e.tx!==e.cx||e.ty!==e.cy){if(!this.isOpen(this.idx(e.cx,e.cy)))return;[e.cx,e.tx]=[e.tx,e.cx],[e.cy,e.ty]=[e.ty,e.cy],e.dx=-e.dx,e.dy=-e.dy}}pumpTarget(){let e=this.P,t=this.aim(e.fx,e.fy);if(t||this.D.strict)return t;let n=null,r=1e9;for(let[t,i]of u2){let a=this.aim(t,i);if(a){let t=d2(a.x-e.x,a.y-e.y);t<r&&(r=t,n=a)}}return n}aim(e,t){let n={...this.P,fx:e,fy:t},r=null,i=1e9;for(let e of this.moles){if(e.st===`gone`||e.st===`away`||e.st===`float`||e.st===`flat`||e.friend)continue;let t=(e.x-n.x)*n.fx+(e.y-n.y)*n.fy,a=Math.abs((e.x-n.x)*n.fy)+Math.abs((e.y-n.y)*n.fx);if(t<-.25||t>K.pumpRange||a>.55||t>=i)continue;let o=1;for(let e=1;e<t-.4;e++){let t=this.idx(n.cx+n.fx*e,n.cy+n.fy*e);if(!this.isOpen(t)||this.rockAt(t)){o=0;break}}o&&(r=e,i=t)}return r}pump(e){if(e.puff++,e.puffT=K.deflate,e.st!==`puff`&&(e.prev=e.st,e.st=`puff`),this.emit(`puff`,{m:e,n:e.puff,need:this.need}),e.puff>=(this.power>0?1:this.need)){let t=this.power>0?K.chain[Math.min(5,this.chainN++)]:K.pop[Math.min(4,e.y/this.H*5|0)]*(this.P.fy?1:1.5);this.stats.pops++,this.send(e,`float`),this.add(Math.round(t/50)*50,e.x,e.y,`pop`)}}send(e,t){e.st=t,e.t=t===`float`?1.6:1.4,e.lure=null,this.emit(t,{m:e})}cost(e,t){let n=this.soil[t];if(this.inNook(t)||this.lava.has(t)||this.rockAt(t))return 1e9;if(n===0)return this.sap.has(t)?5:1;let r=xv[n];if(!r.mole)return 1e9;let i=e.k.speed/(r.mole*(e.k.dig||1))*e.k.soil,a=t-28;return a>=0&&this.rockAt(a)&&(i+=14),i}flow(e,t){let n=this.N,r=e.dist&&e.dist.length===n?e.dist:e.dist=new Float32Array(n);r.fill(1e9);let i=[],a=(e,t)=>{let n=i.length;for(i.push([t,e]);n;){let e=n-1>>1;if(i[e][0]<=i[n][0])break;[i[e],i[n]]=[i[n],i[e]],n=e}},o=()=>{let e=i[0],t=i.pop();if(i.length){i[0]=t;let e=0;for(;;){let t=e*2+1;if(t>=i.length||(t+1<i.length&&i[t+1][0]<i[t][0]&&t++,i[e][0]<=i[t][0]))break;[i[t],i[e]]=[i[e],i[t]],e=t}}return e};r[t]=0,a(t,0);let s=e.cx+e.cy*28,c=40;for(;i.length;){let[n,i]=o();if(n>r[i])continue;if(r[s]<1e8&&c--<0)break;let l=i===t?1:this.cost(e,i),u=i%28,d=i/28|0;if(!(l>=1e8))for(let[t,i]of u2){let o=this.idx(u+t,d+i);if(o<0)continue;let c=n+l;c<r[o]&&(this.cost(e,o)<1e8||o===s)&&(r[o]=c,a(o,c))}}return r}clampCell(e,t){return Math.max(0,Math.min(27,Math.round(e)))+Math.max(0,Math.min(this.H-1,Math.round(t)))*28}goalOf(e){let t=this.P;if(e.lure)return e.lure.c[0]+e.lure.c[1]*28;let n=e.heard;if(this.phase===`rest`&&!this.level.frantic)return e.hx+e.hy*28;let r=()=>{if(!e.wander||e.cx+e.cy*28===e.wander||this.rand()<.01){for(let t=0;t<30;t++){let t=this.rand()*this.N|0;if(this.soil[t]===0&&!this.nook.has(t)&&d2(t%28-e.x,(t/28|0)-e.y)>5){e.wander=t;break}}e.wander??=e.hx+e.hy*28}return e.wander},i=!n||this.t-e.heardT>7||e.cx===n[0]&&e.cy===n[1]&&this.t-e.heardT>.8;if(e.kind===`truffle`){if(n&&!i&&d2(n[0]-e.hx,n[1]-e.hy)<7.5)return n[0]+n[1]*28;if(e.cx===e.hx&&e.cy===e.hy||!e.wander){e.wander=null;for(let t=0;t<20;t++){let t=this.clampCell(e.hx+(this.rand()-.5)*9,e.hy+(this.rand()-.5)*9);if(this.soil[t]===0){e.wander=t;break}}}return e.wander&&e.cx+e.cy*28===e.wander?(e.wander=null,e.hx+e.hy*28):e.wander??e.hx+e.hy*28}if(e.kind===`pip`&&e.sprint<=0||i)return r();if(e.wander=null,e.kind===`bramble`||this.D.flank&&e.id%2){let r=e.kind===`bramble`?4:3;for(let i=r;i>0;i--){let r=this.idx(n[0]+t.fx*i,n[1]+t.fy*i);if(r>=0&&this.cost(e,r)<1e8){if(r===e.cx+e.cy*28)break;return r}}}if(e.kind===`cinder`){let t=this.trail;if(t.length){let n=t[0];for(let e of t)if(this.t-e[2]>=5)n=e;else break;let r=this.clampCell(n[0],n[1]);if(r!==e.cx+e.cy*28)return r}}return n[0]+n[1]*28}phaseStep(e){if(this.power>0){if(this.power-=e,this.power<=1.6&&!this.warned&&(this.warned=1,this.emit(`powerlow`)),this.power<=0){this.power=0,this.warned=0,this.emit(`powerend`);for(let e of this.moles)e.st===`flee`&&(e.st=`hunt`,e.think=0)}}else if(this.phaseT-=e,this.phaseT<=0){this.phase=this.phase===`chase`?`rest`:`chase`,this.phaseT=this.phase===`chase`?K.chase:K.rest,this.emit(`flip`,{phase:this.phase});for(let e of this.moles)e.st===`hunt`&&!e.lure&&(e.think=0,this.turnBack(e))}}moleStep(e,t){if(e.st===`gone`)return;let n=this.P;if(e.friend)return this.conga(e,t);if(e.st===`float`||e.st===`flat`){e.t-=t,e.st===`float`&&(e.y-=t*1.2*(1.6-e.t)),e.t<=0&&(e.st=e.st===`float`&&e.back<this.D.back&&this.state===`play`?`away`:`gone`,e.t=K.backAfter,this.emit(e.st,{m:e}));return}if(e.st===`away`){if(e.t-=t,e.t<=0&&this.state===`play`){let t=Math.abs(n.x-4)>Math.abs(n.x-23)?4:23;e.back++,Object.assign(e,{x:t,y:0,cx:t,cy:0,tx:t,ty:0,dx:0,dy:0,st:`wait`,t:.8,puff:0,stuck:0,lure:null,heard:[n.cx,n.cy],heardT:this.t}),this.emit(`back`,{m:e})}return}if(e.sprint>0&&(e.sprint-=t),e.wary>0&&(e.wary-=t),e.lure&&(e.lure.t-=t)<=0&&(e.lure=null),e.st===`puff`){e.puffT-=t,e.puffT<=0&&(e.puff--,e.puffT=K.deflate*.8,this.emit(`hiss`,{m:e}),e.puff<=0&&(e.st=this.power>0?`flee`:`hunt`,e.puff=0,e.think=0));return}if(e.st===`daze`){e.t-=t,e.t<=0&&(e.st=`hunt`);return}if(e.st===`wait`){e.t-=t,e.t<=0&&(e.st=`hunt`,this.emit(`wake`,{m:e}),e.heard=[Math.round(n.x),Math.round(n.y)],e.heardT=this.t);return}if(e.stuck>0){e.stuck-=t,e.stuck<=0&&(e.free=1.5);return}if(e.free>0&&(e.free-=t),e.sniffT-=t,e.sniffT<=0){e.sniffT=this.D.sniff;let t=n.cx+n.cy*28;this.inNook(t)||(e.heard=[n.cx,n.cy],e.heardT=this.t,this.emit(`sniff`,{m:e}))}e.think-=t;let r=e.st===`flee`,i=this.alive===1&&!this.away&&!r;if(e.think<=0||!e.dist){e.think=K.think;let t=r?n.cx+n.cy*28:this.goalOf(e);e.goal=t,this.flow(e,t)}let a=1,o=0;for(e.digSoil=0;a>1e-4&&o++<5;){let n=e.tx!==e.cx||e.ty!==e.cy,o=e.cx+e.cy*28;if(!n){if(this.sap.has(o)&&!(e.free>0)){e.stuck=K.sapStick,this.emit(`stuck`,{m:e});return}let t=1e9,n=null,i=this.isSlick(o)&&(e.dx||e.dy),a=e.dist;if(i){let t=this.idx(e.cx+e.dx,e.cy+e.dy);t>=0&&this.soil[t]===0&&this.cost(e,t)<1e8&&(n=[e.dx,e.dy])}if(!n)for(let i of u2){let o=this.idx(e.cx+i[0],e.cy+i[1]);if(o<0)continue;let s=this.cost(e,o),c;if(!(s>=1e8)){if(r){if(this.soil[o])continue;c=-Math.min(60,a[o]>1e8?60:a[o])+this.rand()*.5}else c=s+a[o];i[0]===-e.dx&&i[1]===-e.dy&&(c+=r?2:.8),this.D.dodge&&!r&&this.rocks.find(e=>(e.st===`wobble`||e.st===`fall`||e.st===`held`)&&e.cx===o%28&&(o/28|0)>e.cy&&(o/28|0)-e.cy<7)&&this.rand()<.8&&(c+=30),c<t&&(t=c,n=i)}}if(!n||!r&&e.goal===o&&!i){e.dx=e.dy=0,e.think=Math.min(e.think,.05);break}e.dx=n[0],e.dy=n[1],e.fx=n[0],e.fy=n[1],e.tx=e.cx+n[0],e.ty=e.cy+n[1]}let s=this.idx(e.tx,e.ty),c=this.soil[s];if(this.rockAt(s)||c&&!xv[c].mole||this.inNook(s)&&!this.inNook(o)){e.tx=e.cx,e.ty=e.cy,e.x=e.cx,e.y=e.cy,e.dx=e.dy=0,e.think=0;break}let l=c?xv[c].mole*(e.k.dig||1):e.k.speed;l*=this.D.mole*this.moleMul,r?l*=.62:(e.sprint>0&&(l*=1.32),i&&(l*=1.1),this.phase===`rest`&&!e.lure&&(l*=.82),this.moles.some(t=>t.id<e.id&&t.st===`hunt`&&Math.abs(t.x-e.x)+Math.abs(t.y-e.y)<.7)&&(l*=.84));let u=Math.abs(e.tx-e.x)+Math.abs(e.ty-e.y),d=Math.min(u,l*t*a);e.x+=Math.sign(e.tx-e.x)*(e.dx?d:0),e.y+=Math.sign(e.ty-e.y)*(e.dy?d:0),a-=d/(l*t),c&&(e.digSoil=c,u-d<.5&&this.dug(s,c,e)),u-d<1e-6&&(e.x=(e.tx+28)%28,e.y=e.ty,e.cx=e.tx=e.x,e.cy=e.ty=e.y)}}conga(e,t){if(e.line<0){d2(e.x-this.P.x,e.y-this.P.y)<.9&&(e.line=this.moles.filter(e=>e.line>=0).length,this.add(K.chain[Math.min(5,e.line)],e.x,e.y,`pop`),this.emit(`join`,{m:e,n:e.line}));return}let n=this.t-.28*(e.line+1),r=this.trail[0];for(let e of this.trail)if(e[2]<=n)r=e;else break;if(r){let n=r[0]-e.x,i=r[1]-e.y;Math.abs(n)>4?e.x=r[0]:e.x+=n*Math.min(1,t*14),e.y+=i*Math.min(1,t*14),Math.abs(n)+Math.abs(i)>.02?(e.fx=Math.abs(n)>Math.abs(i)?Math.sign(n):0,e.fy=e.fx?0:Math.sign(i),e.dx=e.fx,e.dy=e.fy):e.dx=e.dy=0}}trailStep(e){this.trailT-=e,this.trailT<=0&&(this.trailT=.05,this.trail.push([this.P.x,this.P.y,this.t]),this.trail.length>170&&this.trail.shift())}friendStep(e){let t=this.friend;if(!t)return;if(t.x===t.tx&&t.y===t.ty){if(t.cx+t.cy*28,!this.fq||this.fq.v!==this.version+`/`+this.beads.size){let e=new Int16Array(this.N).fill(-1),t=[...this.beads];for(let n of t)e[n]=0;for(let n=0;n<t.length;n++){let r=t[n];for(let[n,i]of u2){let a=this.idx(r%28+n,(r/28|0)+i);a>=0&&e[a]<0&&this.canDig(a)&&(e[a]=e[r]+1,t.push(a))}}this.fq={v:this.version+`/`+this.beads.size,D:e}}let e=1e9,n=null;for(let r of u2){let i=this.idx(t.cx+r[0],t.cy+r[1]);i>=0&&this.fq.D[i]>=0&&this.fq.D[i]<e&&this.canDig(i)&&(e=this.fq.D[i],n=r)}n&&this.beads.size?(t.dx=t.fx=n[0],t.dy=t.fy=n[1],t.tx=t.cx+n[0],t.ty=t.cy+n[1]):t.dx=t.dy=0}let n=this.idx(t.tx,t.ty),r=this.soil[n];if(this.rockAt(n)){t.tx=t.cx,t.ty=t.cy,t.x=t.cx,t.y=t.cy;return}let i=r?3.2:5,a=Math.abs(t.tx-t.x)+Math.abs(t.ty-t.y),o=Math.min(a,i*e);a>0&&(t.x+=Math.sign(t.tx-t.x)*o*Math.abs(t.dx),t.y+=Math.sign(t.ty-t.y)*o*Math.abs(t.dy),r&&a-o<.6&&this.dug(n,r,t),a-o<1e-6&&(t.x=(t.tx+28)%28,t.y=t.ty,t.cx=t.tx=t.x,t.cy=t.ty=t.y,this.take(t,t.cx+t.cy*28,0)))}rocksStep(e){let t=this.P;for(let n of this.rocks){if(n.st===`gone`)continue;let r=this.idx(n.cx,n.cy+1),i=r>=0&&this.soil[r]===0&&!this.rockAt(r);if(n.st===`rest`)i&&(n.st=`wobble`,n.t=n.kind===`pot`?K.potWobble:K.wobble,n.vy=0,this.emit(`wobble`,{r:n}));else if(n.st===`wobble`||n.st===`held`){if(!i){n.st=`rest`,n.held=0;continue}Math.abs(t.x-n.cx)<.55&&Math.abs(t.y-n.cy-1)<.55&&this.state!==`caught`&&n.held<this.D.hold?(n.st!==`held`&&(n.st=`held`,this.emit(`held`,{r:n})),n.held+=e,n.t=K.letGo,this.D.hold-n.held<1&&!n.warn&&(n.warn=1,this.emit(`strain`,{r:n}))):(n.st===`held`&&(n.st=`wobble`),n.t-=e,n.t<=0&&(n.st=`fall`,n.from=n.cy,this.emit(`fall`,{r:n})))}else if(n.st===`fall`){for(n.vy=Math.min(K.fallMax,n.vy+K.gravity*e),n.y+=n.vy*e,this.squash(n,.68,.8);n.y>=n.cy+1;)n.cy++;let t=this.idx(n.cx,n.cy+1);if((t<0||this.soil[t]!==0||this.rockAt(t))&&n.y>=n.cy){n.y=n.cy;let e=t>=0&&this.rockAt(t);this.land(n),e&&e.st===`rest`&&this.emit(`knock`,{r:e})}}else if(n.st===`roll`){n.x+=n.dir*K.roll*e,this.squash(n,.75,.7);let t=Math.round(n.x);if(t!==n.cx||(n.x-n.cx)*n.dir>0){n.cx=t;let e=this.idx(t,n.cy+1);if(Math.abs(n.x-t)<.2&&e>=0&&this.soil[e]===0&&!this.rockAt(e)){n.x=t,n.st=`fall`,n.vy=2;continue}let r=this.idx(t+n.dir,n.cy);if((n.x-t)*n.dir>=0&&(r<0||this.soil[r]!==0||this.rockAt(r))){if(n.x=t,n.bounced)this.burst(n);else{n.bounced=1,n.dir=-n.dir,this.emit(`clack`,{r:n});let e=this.idx(t+n.dir,n.cy);(e<0||this.soil[e])&&this.burst(n)}}}n.t+=e,n.t>6&&this.burst(n)}else n.st===`sit`&&(n.t-=e,n.t<=0&&this.burst(n))}}squash(e,t,n){let r=this.P;for(let r of this.moles)!r.friend&&r.st!==`gone`&&r.st!==`away`&&r.st!==`float`&&r.st!==`flat`&&Math.abs(r.x-e.x)<t&&Math.abs(r.y-e.y)<n&&(e.hit++,r.puff=0,this.send(r,`flat`),this.stats.crush++);this.state===`play`&&r.inv<=0&&!this.level.friend&&Math.abs(r.x-e.x)<t-.16&&r.y-e.y<n&&r.y-e.y>.1&&this.caught(`rock`)}land(e){this.emit(`land`,{r:e,n:e.cy-e.from}),this.noise(e.x,e.y,8,1);let t=e.cx,n=e.cy;if(e.kind===`ammonite`){let r=e=>{let r=0;for(let i=1;i<28;i++){let a=this.idx(t+e*i,n);if(a<0||this.soil[a])break;r++}return r},i=r(1),a=r(-1);if(i||a){e.st=`roll`,e.t=0,e.dir=i===a?this.P.x>t?-1:1:i>a?1:-1,this.emit(`roll`,{r:e});return}}if(e.kind===`sap`){for(let e=-1;e<=1;e++)for(let r=-2;r<=2;r++){let i=this.idx(t+r,n+e);this.isOpen(i)&&this.sap.set(i,K.sap)}this.emit(`splat`,{x:t,y:n})}if(e.kind===`ember`){this.emit(`boom`,{x:t,y:n});for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)if(i*i+r*r<6){let a=this.idx(t+i,n+r);a>=0&&this.soil[a]&&xv[this.soil[a]].dig&&this.dug(a,this.soil[a],e)}({...e});for(let r of this.moles)this.awake(r)&&d2(r.x-t,r.y-n)<2.6&&(e.hit++,this.send(r,`flat`),this.stats.crush++);this.P.inv<=0&&this.state===`play`&&d2(this.P.x-t,this.P.y-n)<2.1&&this.caught(`boom`)}e.st=`sit`,e.t=e.kind===`ember`?.05:.5}burst(e){e.st=`gone`,this.emit(`burst`,{r:e});let t=e.hit;if(t&&(this.add(K.crush[Math.min(6,t)],e.x,e.y,`crush`+t),this.stats.best=Math.max(this.stats.best,t),this.emit(`crush`,{n:t,x:e.x,y:e.y}),t>=2&&!this.keep&&(this.keep={c:this.freeNear(e.cx,e.cy),t:11},this.emit(`keepsake`,{c:this.keep.c}))),e.kind===`geode`){let t=0;for(let n=1;n<5&&t<5;n++)for(let r=-n;r<=n&&t<5;r++)for(let i=-n;i<=n&&t<5;i++){let a=this.idx(e.cx+r,e.cy+i);this.isOpen(a)&&!this.beads.has(a)&&Math.max(Math.abs(r),Math.abs(i))===n&&(this.beads.add(a),this.beadsAll++,t++,this.emit(`spill`,{c:a}))}}}freeNear(e,t){for(let n=0;n<6;n++)for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++){let n=this.idx(e+r,t+i);if(this.isOpen(n)&&!this.rockAt(n))return n}return e+t*28}groundStep(e){for(let[t,n]of this.squeeze){if(this.occupied(t)||this.rocks.some(e=>e.st===`fall`&&e.cx===t%28)){this.squeeze.set(t,Math.max(n,2.2));continue}let r=n-e;r<=0?(this.squeeze.delete(t),this.soil[t]===0&&(this.fill(t,G.clay),this.emit(`squeeze`,{c:t}))):(this.squeeze.set(t,r),n>1.8&&r<=1.8&&this.emit(`creak`,{c:t}))}if(this.pourT-=e,this.pourT<=0){this.pourT=K.pour;for(let e=this.N-28-1;e>=0;e--)if(this.soil[e]===G.gravel){let t=e+28;this.soil[t]!==0||this.prop[t]||this.nook.has(t)||this.occupied(t)||this.occupied(e)||this.rockAt(t,0)||this.beads.has(t)||this.suns.has(t)||(this.fill(t,G.gravel),this.open(e,G.gravel),this.beads.has(e)&&(this.beads.delete(e),this.beads.add(t)),this.emit(`pour`,{from:e,to:t}))}}for(let t of this.gates)if(t.t-=e,t.t<1.1&&!t.warned&&(t.warned=1,this.emit(`gatewarn`,{g:t})),t.t<=0){let e=t.side?t.a:t.b,n=t.side?t.b:t.a;if(e.some(e=>this.occupied(e)||this.rockAt(e,0))){t.t=.25;continue}t.side^=1,t.t=t.every,t.warned=0;for(let e of n)this.open(e,G.bone);for(let t of e)this.fill(t,G.bone);this.emit(`gate`,{g:t,open:n,shut:e})}for(let t of this.vents){t.t+=e;let n=t.t%t.every,r=t.on;if(t.on=n>t.every-1?2:+(n>t.every-1.9),t.on!==r&&this.emit(t.on===2?`steam`:t.on===1?`steamwarn`:`steamend`,{v:t}),t.on){t.cells=[];for(let e=1;e<=t.len;e++){let n=this.idx(t.x+t.dx*e,t.y+t.dy*e);if(!this.isOpen(n)||this.rockAt(n))break;t.cells.push(n)}if(t.on===2){let e=e=>t.cells.some(t=>Math.abs(e.x-t%28)<.5&&Math.abs(e.y-(t/28|0))<.5);this.P.inv<=0&&this.state===`play`&&e(this.P)&&this.caught(`steam`);for(let t of this.moles)this.awake(t)&&e(t)&&(t.st=`daze`,t.t=2.4,this.emit(`daze`,{m:t}))}}}for(let[t,n]of this.sap)n-e<=0?this.sap.delete(t):this.sap.set(t,n-e);if(this.lavaT-=e,this.lavaT<=0&&this.pools.length){this.lavaT=K.lavaStep;for(let e of this.pools){if(e.vol<=0)continue;let t=[...e.cells,...e.run||[]],n=0;for(let r of t){if(e.vol<=0)break;for(let[t,i]of[[0,1],[-1,0],[1,0]]){let a=this.idx(r%28+t,(r/28|0)+i);if(a>=0&&this.soil[a]===0&&!this.lava.has(a)&&!this.prop[a]&&!this.rockAt(a,0)&&e.vol>0&&(e.on||(e.on=1,this.emit(`breach`,{c:a})),this.lava.set(a,K.lavaLife),(e.run||=[]).push(a),e.vol--,n=1,this.beads.delete(a)&&this.emit(`melt`,{c:a}),this.emit(`lava`,{c:a}),i))break}if(n)break}}}for(let[t,n]of this.lava){let r=n-e;if(r<=0){this.lava.delete(t),this.occupied(t)||this.fill(t,G.basalt),this.emit(`cool`,{c:t});for(let e of this.pools)e.run&&=e.run.filter(e=>e!==t)}else{this.lava.set(t,r);let e=t%28,n=t/28|0;for(let t of this.moles)this.awake(t)&&Math.abs(t.x-e)<.6&&Math.abs(t.y-n)<.6&&(this.send(t,`float`),this.add(700,t.x,t.y,`pop`));this.P.inv<=0&&this.state===`play`&&Math.abs(this.P.x-e)<.55&&Math.abs(this.P.y-n)<.55&&this.caught(`lava`)}}let t=this.P.cx+this.P.cy*28;if(this.nook.has(t)&&this.state===`play`){let n=this.nookT.get(t);n>0&&(this.nookT.set(t,n-e),n-e<=0&&this.emit(`nookout`,{c:t}))}this.keep&&(this.keep.t-=e)<=0&&(this.keep=null,this.emit(`keepgone`))}checks(e){let t=this.P,n=0,r=0;for(let i of this.moles){if((i.st===`away`||i.st===`float`&&i.back<this.D.back)&&r++,i.st!==`gone`&&i.st!==`away`&&i.st!==`float`&&i.st!==`flat`&&!i.friend)n++;else continue;let a=d2(i.x-t.x,i.y-t.y);if(!(this.state!==`play`||t.inv>0)){if(a<K.touch&&!this.inNook(t.cx+t.cy*28)){if(i.st===`flee`)this.add(K.chain[Math.min(5,this.chainN++)],i.x,i.y,`pop`),this.stats.chain=Math.max(this.stats.chain,this.chainN),this.stats.pops++,this.send(i,`float`);else if(i.st===`hunt`){this.caught(`mole`,i);return}}i.st===`hunt`&&(a<1.15?i.tag=.5:i.tag>0&&(i.tag-=e,a>1.7&&(i.tag=0,this.nearT>this.t||(this.nearT=this.t+2.5,this.stats.near++,this.add(K.near,t.x,t.y,`near`),this.emit(`near`,{m:i})))))}}this.alive!==n&&(n===1&&!r&&this.alive>1&&this.emit(`last`),this.alive=n),this.away=r,this.level.friend||this.level.lap?(this.clock-=e,(this.clock<=0||!this.beads.size)&&this.finish(this.beads.size?`time`:`perfect`)):this.state===`play`?this.beads.size?n||r||this.moles.some(e=>e.st!==`gone`)||(this.state=`payout`,this.payT=K.payout,this.power=0,this.emit(`payout`)):this.finish(`beads`):(this.payT-=e,(this.payT<=0||!this.beads.size)&&this.finish(`moles`))}caught(e,t){this.state=`caught`,this.st=1.7,this.stats.hits++,this.lives--,this.power=0,this.emit(`caught`,{by:e,m:t,x:this.P.x,y:this.P.y,lives:this.lives})}respawn(){if(this.lives<=0){this.state=`done`,this.result=`lost`,this.emit(`over`);return}let e=this.P,[t,n]=this.level.start;Object.assign(e,{x:t,y:n,cx:t,cy:n,tx:t,ty:n,dx:0,dy:0,want:null,wantT:0,inv:2,slide:0,pumping:0,back:0}),this.trail=[];let r=0;for(let e of this.moles)if(e.st!==`gone`&&e.st!==`away`){Object.assign(e,{x:e.hx,y:e.hy,cx:e.hx,cy:e.hy,tx:e.hx,ty:e.hy,dx:0,dy:0,st:`wait`,t:1+r++*.8,puff:0,lure:null,stuck:0,heard:null});let t=e.hx+e.hy*28;this.soil[t]&&this.open(t,this.soil[t])}this.lava.clear();for(let e of this.pools)e.run=null;this.phase=`chase`,this.phaseT=K.chase,this.state=`ready`,this.st=K.ready,this.emit(`respawn`)}finish(e){this.state=`done`,this.result=`won`,this.how=e;let t=Math.max(0,Math.round((this.level.par||60)-this.stats.t))*20;this.timeBonus=this.level.friend||this.level.lap?0:t,this.beadBonus=this.beads.size?0:this.level.friend?1e4:2e3,this.score+=this.timeBonus+this.beadBonus,this.emit(`clear`,{how:e})}get stars(){return{clear:1,beads:+!this.beads.size,double:+(this.stats.best>=2),clean:+(this.stats.hits===0&&this.stats.t<=(this.level.par||60))}}},m2=(e,t,n)=>new L(e,t,n),h2={garden:{top:4161476,low:0xcfe3ea,sun:0xfff0d2,sunI:3.6,sunAt:[-.55,.75,.62],amb:0xbcd4ea,ambI:.55,ground:`grass`,haze:0xd6e6e4,cloud:.5,glow:.3,wet:.22,exp:1.02},clay:{top:5926816,low:0xffc98a,sun:0xffc98c,sunI:3.7,sunAt:[-.8,.42,.62],amb:0xd9a98a,ambI:.5,ground:`clay`,haze:0xf0b983,cloud:.55,glow:.3,wet:.5,exp:1},fossil:{top:8227993,low:0xc9d2d6,sun:0xe4ecf2,sunI:2.3,sunAt:[-.3,.85,.7],amb:0xb4c4d2,ambI:.85,ground:`shale`,haze:0xb9c4ca,cloud:.95,glow:.3,wet:.45,exp:1.06},amber:{top:2763834,low:4863008,sun:0x9db4e6,sunI:.85,sunAt:[-.4,.8,.7],amb:5921394,ambI:.7,ground:`shale`,haze:1708555,cloud:0,glow:.3,wet:.7,exp:1.12,dark:1},hot:{top:461336,low:3938840,sun:0xb9caff,sunI:2.7,sunAt:[.45,.7,.8],amb:6974614,ambI:1.1,ground:`ash`,haze:2759202,cloud:.35,glow:.3,wet:.3,exp:1.12,moon:1,fire:1}};function g2(e,t=.5,n=5){let r=new _u(t,n),i=r.attributes.position,a=f2(e),o=Array.from({length:9},()=>[m2(a()-.5,a()-.5,a()-.5).normalize(),t*(.74+a()*.2)]),s=m2(0,0,0);for(let t=0;t<i.count;t++){s.fromBufferAttribute(i,t);for(let[e,t]of o){let n=s.dot(e)-t;n>0&&s.addScaledVector(e,-n*.86)}let n=Math.sin(s.x*11+e)*Math.sin(s.y*9+e*2)*Math.sin(s.z*10);s.multiplyScalar(1+n*.035),i.setXYZ(t,s.x,s.y,s.z)}let c=function(e){let t=e.attributes.position,n=new Map,r=[],i=[];for(let e=0;e<t.count;e++){let a=`${Math.round(t.getX(e)*2e3)},${Math.round(t.getY(e)*2e3)},${Math.round(t.getZ(e)*2e3)}`;n.has(a)||(n.set(a,r.length/3),r.push(t.getX(e),t.getY(e),t.getZ(e))),i.push(n.get(a))}let a=new bo;return a.setAttribute(`position`,new B(r,3)),a.setIndex(i),a}(r);return c.computeVertexNormals(),c}var _2,v2=()=>_2||={boulder:dy(`bone`,{color:0x9c9a96,scale:.62,bump:1.3}),pot:dy(`clay`,{color:0xd98a5e,scale:.5,rough:.75,bump:.4}),geode:dy(`basalt`,{color:0xa79fb0,scale:.7,bump:1.2}),crystal:new cd({color:0xffb43a,roughness:.08,emissive:0xd9700c,emissiveIntensity:.8,clearcoat:1}),ammonite:dy(`bone`,{color:0xd9b98c,scale:1.1,rough:.5,bump:.5}),sap:new cd({color:0xffa21f,roughness:.05,emissive:0xc05c06,emissiveIntensity:.55,clearcoat:1,transparent:!0,opacity:.93}),ember:dy(`magma`,{color:0xb9a8a4,scale:.8,heat:5,bump:1.2})};function y2(e,t){let n=v2(),r=new mi,i=(e,t)=>{let n=new V(e,t);return n.castShadow=n.receiveShadow=!0,r.add(n),n};if(e===`boulder`)i(g2(t+3,.52),n.boulder);else if(e===`ember`)i(g2(t+40,.5),n.ember);else if(e===`pot`)i(new vu([[0,-.42],[.26,-.42],[.3,-.38],[.38,.2],[.46,.22],[.46,.42],[.39,.42],[.36,.26],[0,.22]].map(e=>new I(...e)),30),n.pot);else if(e===`geode`){i(g2(t+80,.49),n.geode);let e=[],r=f2(t);for(let t=0;t<9;t++){let t=new Sl(.05+r()*.05,.2+r()*.18,6);t.translate(0,.1,0),t.rotateX(Math.PI/2+(r()-.5)*1.3),t.rotateY((r()-.5)*1.4),t.translate((r()-.5)*.34,(r()-.5)*.34,.36),e.push(t)}i(o2(e),n.crystal)}else if(e===`ammonite`){class e extends wl{getPoint(e){let t=e*Math.PI*5.2,n=.06+.32*e**1.25;return m2(Math.cos(t)*n,Math.sin(t)*n,0)}}let t=new e,r=t.computeFrenetFrames(150,!1),a=[],o=[];for(let e=0;e<=150;e++){let n=e/150,i=t.getPoint(n),s=(.03+.135*n**1.1)*(1+.13*Math.abs(Math.sin(e*1.05)));for(let t=0;t<=12;t++){let n=t/12*Math.PI*2,c=Math.cos(n),l=Math.sin(n),u=r.normals[e],d=r.binormals[e];if(a.push(i.x+s*(c*u.x+l*d.x),i.y+s*(c*u.y+l*d.y),i.z+s*1.15*(c*u.z+l*d.z)),e<150&&t<12){let n=e*13+t;o.push(n,n+1,n+13,n+1,n+14,n+13)}}}let s=new bo;s.setAttribute(`position`,new B(a,3)),s.setIndex(o),s.computeVertexNormals();let c=i(s,n.ammonite);n.ammonite.side=2,c.scale.setScalar(1.02)}else if(e===`sap`){let e=[];for(let t=0;t<=20;t++){let n=t/20;e.push(new I(Math.max(.001,Math.sin(n*Math.PI)**.8*.42*(1-n*.55)),-.42+n*.92))}i(new vu(e,28),n.sap)}return r.userData.kind=e,r}var b2=class{constructor(e=180,t){this.max=e;let n=new cd({color:t?6279423:0xffae2e,roughness:.06,clearcoat:1,emissive:t?2068448:0xe07c10,emissiveIntensity:t?1:.75});this.mesh=new Ec(new _u(.2,4),n,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.halo=x2(e,t?5224703:0xffa838,1.15),this.g=new mi,this.g.add(this.mesh,this.halo),this.map=new Map,this.o=new pi}update(e,t,n,r,i,a){for(let t of e)this.map.has(t)||this.map.set(t,{s:0,z:n[t]?.02:-.45});let o=0,s=this.o,c=this.halo.geometry.attributes.aP;for(let[l,u]of this.map){let d=e.has(l);if(u.s+=(+!!d-u.s)*Math.min(1,i*(d?9:16)),!d&&u.s<.04){this.map.delete(l);continue}if(o>=this.max)break;let f=n[l]?.02:-.45;u.z+=(f-u.z)*Math.min(1,i*6);let p=l%t-13.5,m=-(l/t|0),h=u.s*(1+.07*Math.sin(r*3+l));s.position.set(p,m,u.z),s.rotation.set(r*.5+l,l*2.1,0),s.scale.set(h,h*.9,h),s.updateMatrix(),this.mesh.setMatrixAt(o,s.matrix),c.setXYZW(o,p,m,u.z+.28,h*a),o++}this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.halo.geometry.instanceCount=o,c.needsUpdate=!0}};function x2(e,t,n){let r=new wf,i=new bu(1,1);r.index=i.index,r.setAttribute(`position`,i.attributes.position),r.setAttribute(`uv`,i.attributes.uv),r.setAttribute(`aP`,new vc(new Float32Array(e*4),4)),r.instanceCount=0;let a=new V(r,new ad({transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new z(t)},z:{value:n}},vertexShader:`attribute vec4 aP;uniform float z;varying vec2 u;varying float k;void main(){u=uv*2.-1.;k=aP.w;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*z*aP.w;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 c;varying vec2 u;varying float k;void main(){float d=length(u);float a=pow(max(0.,1.-d),2.4)*.55;gl_FragColor=vec4(c*a*min(1.,k),1.);}`}));return a.frustumCulled=!1,a.renderOrder=5,a}var S2,C2;async function w2(){S2=await cy(`./tex/plants.webp`),C2=await(await fetch(`./tex/plants.json`)).json()}function T2(){let e=new mi,t=new V(new xl(.09,.11,.2,12),new sd({color:0xffd58a,emissive:0xffb040,emissiveIntensity:3})),n=new sd({color:0xc08a30,metalness:.9,roughness:.3});e.add(t);for(let t of[-.12,.12]){let r=new V(new xl(.13,.13,.04,12),n);r.position.y=t,e.add(r)}let r=new V(new Cu(.09,.012,6,16),n);return r.position.y=.2,e.add(r),e.userData.glass=t,e}function E2(){let e=new mi,t=new V(new yu(.32,1),new cd({color:0xffd24a,roughness:.04,emissive:0xff8c10,emissiveIntensity:.3,clearcoat:1,flatShading:!0}));return t.castShadow=!0,e.add(t),e.userData.gem=t,e}function e4(e){let t=new mi,n=new sd({color:0xffd27a,metalness:1,roughness:.22,emissive:7027973,emissiveIntensity:.6}),r=(e,r=0,i=0,a=0,o=0,s=0,c=0)=>{let l=new V(e,n);l.position.set(r,i,a),l.rotation.set(o,s,c),l.castShadow=!0,t.add(l)};if(e===0)r(new xl(.03,.03,.3,8),0,.14),r(new Sl(.11,.28,4),0,-.13,0,Math.PI,.78);else if(e===1)r(new yl(.09,.16,6,14),0,0,0,0,0,1.57),r(new xl(.03,.03,.12,8),.12,.1);else if(e===2)r(new Cu(.13,.06,10,20)),r(new Cu(.05,.035,8,14));else if(e===3){r(new Su(.13,14,10));for(let e of[-1,1])for(let t of[-1,0,1])r(new xl(.012,.012,.16,5),e*.15,t*.08,0,0,0,e*1.2+t*.3)}else{r(new xl(.17,.17,.06,22),0,0,0,1.57);for(let[e,t]of[[.05,.05],[-.05,.05],[.05,-.05],[-.05,-.05]])r(new Cu(.022,.01,6,10),e,t,.035)}return t}var t4=(e,t,n=0)=>new L(e,t,n),n4=new z,J=(e,t,n)=>{e.index&&(e=e.toNonIndexed()),e.deleteAttribute(`uv`);let r=e.attributes.position.count,i=new Float32Array(r*3),a=e.attributes.position;for(let e=0;e<r;e++)n4.set(t),n&&n(n4,a.getX(e),a.getY(e),a.getZ(e)),i[e*3]=n4.r,i[e*3+1]=n4.g,i[e*3+2]=n4.b;return e.setAttribute(`color`,new ro(i,3)),e},Y=(e,t,n,r,i=0,a=0,o=0,s=1,c=s,l=s)=>(e.scale(s,c,l),i&&e.rotateX(i),a&&e.rotateY(a),o&&e.rotateZ(o),e.translate(t,n,r),e),r4=e=>o2(e),i4=(e,t,n=14,r=6,i)=>{let a=new ou(e),o=new wu(a,n,t,r);if(i){let e=o.attributes.position;for(let t=0;t<=n;t++){let o=a.getPoint(t/n),s=1-i*t/n;for(let n=0;n<=r;n++){let i=t*(r+1)+n;e.setXYZ(i,o.x+(e.getX(i)-o.x)*s,o.y+(e.getY(i)-o.y)*s,o.z+(e.getZ(i)-o.z)*s)}}}return o},a4=(e,t=18)=>new vu(e.map(e=>new I(...e)),t),o4=(e,t,n,r,i)=>J(Y(new Su(1,7,5),0,0,0,0,0,0,t,n,.02).translate(0,n,0).rotateZ(r).translate(0,i,0),e),s4={cobble:()=>r4([[.2,3,0,0,1.2,.8],[.09,5,.3,.13,1,.7],[.06,8,-.27,-.17,1.3,.8],[.045,9,.1,-.27,1,1]].map(([e,t,n,r,i,a])=>J(Y(g2(t,e,2),n,r,0,0,0,t,i,a,.8),[8353648,7037788,9405818][t%3]))),slab:()=>J(Y(g2(12,.24,2),0,0,0,0,0,.2,1.25,.55,.8),7629924),carrot:()=>r4([J(Y(new Sl(.1,.52,12,6),0,-.05,0,Math.PI),0xe07a24,(e,t,n)=>e.multiplyScalar(.85+.3*Math.abs(Math.sin(n*40)))),...[-.5,-.2,.1,.4].map(e=>o4(6265396,.035,.16,e,.2))]),beet:()=>r4([J(Y(new Su(.17,14,10),0,0,0),9051973),J(Y(new Sl(.05,.24,8),0,-.24,0,Math.PI),8002621),...[-.4,0,.4].map(e=>o4(5209395,.05,.17,e,.14))]),potato:()=>r4([J(Y(g2(31,.17,3),0,0,0,0,0,.3,1.25,.85,.9),0xb88d56),J(Y(g2(33,.11,3),.22,-.1,0,0,0,0,1.2,.9,1),0xa87d4a)]),worm:()=>J(i4([t4(-.3,0),t4(-.14,.1,.04),t4(.02,-.05,.05),t4(.16,.08,.03),t4(.3,-.02)],.036,30,8),0xd98a86,(e,t)=>e.multiplyScalar(.85+.2*Math.abs(Math.sin(t*60)))),root:()=>r4([J(i4([t4(0,.5),t4(.08,.2,.03),t4(-.05,-.15,.02),t4(.1,-.55)],.05,16,6,.85),8215096),J(i4([t4(.06,.15),t4(.25,0,.03),t4(.32,-.25)],.028,10,5,.85),8215096),J(i4([t4(-.02,-.05),t4(-.22,-.18,.02),t4(-.26,-.42)],.024,10,5,.85),7163184)]),shard:()=>r4([J(Y(a4([[.12,-.16],[.2,0],[.17,.14],[.2,.18],[.18,.18],[.15,.12],[.18,0],[.1,-.15]],14),0,0,0,.3,0,.5),0xc9724a,(e,t,n)=>{Math.abs(n-.02)<.05&&e.set(0xf0dfc0)}),J(Y(new vl(.14,.12,.03),.26,-.14,0,0,0,.6),0xb8633e)]),brick:()=>r4([J(Y(new vl(.4,.17,.16),0,0,0,0,.2,.25),0xb5532f),J(Y(new vl(.16,.14,.14),.26,-.14,0,.4,0,.9),0x9d4527)]),jug:()=>r4([J(Y(a4([[0,-.26],[.13,-.25],[.21,-.05],[.16,.12],[.08,.2],[.1,.27],[.08,.27],[.06,.2]],18),0,0,0),6258566,(e,t,n)=>{(Math.abs(n-.02)<.03||Math.abs(n+.1)<.015)&&e.set(0xe9dcbc)}),J(Y(new Cu(.09,.022,6,14,4),.17,.1,0,0,0,-1.4),6258566)]),shoe:()=>J(Y(new Cu(.17,.04,6,22,4.6),0,0,0,0,0,-.72+Math.PI/2*0+2),8017480),shell:()=>J(i4(Array.from({length:26},(e,t)=>{let n=t/25,r=n*13,i=.02+.17*n;return t4(Math.cos(r)*i,Math.sin(r)*i,0)}),.052,60,7),9406328,(e,t,n)=>e.multiplyScalar(.75+.35*Math.abs(Math.sin(Math.atan2(n,t)*9)))),fish:()=>r4([J(i4([t4(-.36,0),t4(0,.03),t4(.3,0)],.018,14,5),0xe6d8ba),...Array.from({length:9},(e,t)=>J(i4([t4(-.24+t*.055,.14-Math.abs(t-3)*.012,0),t4(-.21+t*.055,0,.02),t4(-.24+t*.055,-.14+Math.abs(t-3)*.012,0)],.009,6,4),0xe6d8ba)),J(Y(new Su(.1,10,8),.36,0,0,0,0,0,1.2,.9,.4),0xdccca8),J(Y(new Sl(.12,.16,3),-.42,0,0,0,0,-Math.PI/2,1,1,.2),0xdccca8)]),femur:()=>r4([J(Y(new xl(.045,.05,.5,10),0,0,0,0,0,1.1),0xe9dcc0),...[[.24,.15],[.2,.06],[-.24,-.06],[-.2,-.15]].map(([e,t])=>J(Y(new Su(.075,10,8),e,t,0),0xe9dcc0))]),skull:()=>r4([J(Y(g2(17,.22,3),-.05,.03,0,0,0,.15,1.1,.9,.8),0xeadfc6),J(Y(new Sl(.12,.34,8),.24,-.03,0,0,0,-1.7,1,1,.7),0xe2d5b8),J(Y(new Su(.06,10,8),.02,.07,.15),2760986),...[0,1,2,3].map(e=>J(Y(new Sl(.018,.07,5),.14+e*.06,-.13,.04,Math.PI),0xfff6e0))]),pyrite:()=>r4([[0,0,.15,.3],[.15,.08,.1,.9],[-.13,-.09,.11,.6]].map(([e,t,n,r])=>J(Y(new vl(n,n,n),e,t,0,r,r*1.3,r),0xe0b84a))),crystal:()=>r4([0,1,2,3,4].map(e=>{let t=.22+e*37%5*.055,n=new xl(.035,.055,t,6,1),r=new Sl(.035,.07,6);return r.translate(0,t/2+.035,0),J(Y(r4([n,r].map(e=>e.toNonIndexed())),0,0,0).translate(0,t/2,0),0xffffff,(e,t,n)=>e.multiplyScalar(.18+Math.max(0,n)*3.2)).rotateZ((e-2)*.42).rotateX(.5)})),bug:()=>r4([J(Y(new yl(.025,.3,4,8),0,0,0,0,0,.5),2757640),J(Y(new Su(.045,8,6),-.09,.17,0),2757640),...[[.5,.18],[-.7,.18],[.75,.14],[-.95,.14]].map(([e,t])=>J(Y(new Su(1,8,5),0,0,0,0,0,0,.035,t,.008).translate(0,t,0).rotateZ(e+(e>0?1.3:-.3)).translate(-.03,.06,0),8012562))]),cone:()=>r4(Array.from({length:26},(e,t)=>{let n=t*2.4,r=t/26,i=Math.sin(Math.min(1,r*1.1+.1)*Math.PI)*.13;return J(Y(new Su(.05,5,4),Math.cos(n)*i,r*.4-.2,Math.sin(n)*i,0,0,0,1,.6,1),4860948)})),log:()=>r4([J(Y(new xl(.08,.1,.62,9),0,0,0,0,0,1.3),2366747),J(Y(new xl(.03,.04,.2,6),.1,.12,0,0,0,.3),2366747)]),button:()=>r4([J(Y(new xl(.13,.13,.035,18),0,0,0,Math.PI/2-.3),4161436),...[[.035,.035],[-.035,.035],[.035,-.035],[-.035,-.035]].map(([e,t])=>J(Y(new Su(.014,6,5),e,t,.035),1323068))]),spool:()=>r4([J(Y(new xl(.07,.07,.22,14),0,0,0,0,0,.5),0xc93f3a),J(Y(new xl(.12,.12,.03,14),-.056,.1,0,0,0,.5),0xd9b07a),J(Y(new xl(.12,.12,.03,14),.056,-.1,0,0,0,.5),0xd9b07a)]),shroom:()=>r4([0,1,2].map(e=>r4([J(Y(new xl(.025,.035,.22-e*.05,7),(e-1)*.13,0,0),0xe8dcc4),J(Y(new Su(.09-e*.014,12,6,0,6.3,0,1.6),(e-1)*.13,.1-e*.025,0,0,0,0,1,.8,1),0xffa53a)])))},c4={garden:[[`cobble`,G.loam,9,1],[`slab`,G.loam,4,1.1],[`potato`,G.loam,3,1],[`carrot`,G.loam,2.2,1.1,0,3],[`beet`,G.loam,2.2,1,0,4],[`worm`,G.loam,2.4,1],[`root`,G.loam,5,1.1,0,6],[`button`,G.loam,1,1],[`spool`,G.loam,.8,1],[`cobble`,G.gravel,14,1.25],[`slab`,G.gravel,9,1.2]],clay:[[`cobble`,G.clay,5,.95],[`shard`,G.clay,4.5,1.05],[`brick`,G.clay,3.5,1],[`jug`,G.clay,2.4,1.15],[`shoe`,G.clay,1.6,1],[`slab`,G.clay,5,1.1],[`cobble`,G.gravel,16,1.2],[`root`,G.loam,7,1],[`worm`,G.loam,4,1],[`button`,G.clay,.8,1]],fossil:[[`shell`,G.shale,5,.72],[`fish`,G.shale,4,1.15],[`femur`,G.shale,4,1.05],[`skull`,G.shale,2.4,1.15],[`pyrite`,G.shale,4,1,`gold`],[`slab`,G.shale,6,1.2],[`cobble`,G.gravel,16,1.2],[`shell`,G.gravel,5,.7],[`femur`,G.bone,0,1]],amber:[[`crystal`,G.amber,7,1.35,`amber`],[`bug`,G.amber,5,1.25],[`cone`,G.amber,3,1],[`crystal`,G.shale,6,1,`amber`],[`shell`,G.shale,4,.7],[`slab`,G.shale,6,1.1],[`cobble`,G.loam,7,1],[`shroom`,G.loam,5,1.1,`glow`],[`shroom`,G.shale,3.5,1.1,`glow`]],hot:[[`crystal`,G.basalt,5,1.1,`quartz`],[`slab`,G.basalt,6,1.15],[`cobble`,G.basalt,4,1],[`ember`,G.basalt,3,.9,`ember`],[`ember`,G.ash,3.5,.8,`ember`],[`log`,G.ash,6,1.15],[`femur`,G.ash,1.5,1],[`cobble`,G.ash,5,.9],[`ember`,G.clay,2,1,`ember`]]},l4=[0,9071176,0xaaa090,0xb06a44,8885408,0xf0a030,5723230,0xb5abae,8018488,14734e3,4206636,0xa08468],u4,d4=e=>(u4||={"":dy(`bone`,{vc:1,scale:.9,bump:.5,extra:`diffuseColor.rgb*=1.35;`}),gold:new sd({vertexColors:!0,metalness:1,roughness:.28}),amber:new cd({vertexColors:!0,color:0xffa52e,roughness:.07,clearcoat:1,flatShading:!0,emissive:0xa04404,emissiveIntensity:.1}),quartz:new cd({vertexColors:!0,color:0xc9dcff,roughness:.1,clearcoat:1,flatShading:!0,emissive:2771600,emissiveIntensity:.2}),glow:new sd({vertexColors:!0,roughness:.6,emissive:0xff8a20,emissiveIntensity:.2}),ember:dy(`magma`,{scale:1.1,heat:1.1,color:9071202,bump:1.1})})[e||``],f4={},p4=e=>f4[e]||=Object.assign(e===`ember`?g2(44,.17,3):s4[e](),{userData:{keep:1}}),m4=class{constructor(e,t,n,r){this.sim=e,this.G=new mi;let i=f2(n*31+7),a=e.N,o=new Set([...e.beads,...e.vein2,...e.suns,...e.nook,e.relic]);for(let t of e.rocks)for(let e of[0,1,-1,28,-28])o.add(t.cx+t.cy*28+e);this.o=new pi,this.at=new Map,this.open=new Uint8Array(a).fill(2),this.ver=-1;let s=this.o,c=r>0?1:.6,l=new Map;for(let n=28;n<a;n++){let r=e.soil[n];if(!r||o.has(n))continue;let a=i()*100,s=n/28|0;for(let[e,o,u,d,f,p]of c4[t]||[])if(!(o!==r||p&&s>p)&&(a-=u*c)<0){let t=e+`/`+(f||``);l.has(t)||l.set(t,[]),l.get(t).push([n,d*(.8+i()*.45),(i()-.5)*.3,(i()-.5)*.3,i()*6.28]);break}}for(let[e,t]of l){let[n,r]=e.split(`/`),i=new Ec(p4(n),d4(r),t.length);i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1;let a=/carrot|beet|root|shroom/.test(n);t.forEach(([e,t,r,o,c],l)=>{s.position.set(e%28-13.5+r,-(e/28|0)+o+(a?.1:0),n===`root`?-.01:0),s.rotation.set(c%.5-.25,a?c:c%.8-.4,a?c*7%.5-.25:c),s.scale.setScalar(t),s.updateMatrix(),i.setMatrixAt(l,s.matrix),this.at.set(e,[i,l,n])}),this.G.add(i)}this.fg=[g2(61,.085,1),g2(62,.055,1)],this.fm=new sd({roughness:t===`amber`?.2:.9}),this.fl=this.fg.map((e,t)=>{let n=new Ec(e,this.fm,a*2);n.frustumCulled=!1,n.receiveShadow=!0,n.castShadow=t===0;for(let e=0;e<a*2;e++)n.setMatrixAt(e,h4),n.setColorAt(e,n4.set(0xffffff));return this.G.add(n),n});let u=r4(t===`garden`||t===`clay`?[0,1,2].map(e=>J(i4([t4((e-1)*.1,0),t4((e-1)*.13+.03,-.12,.02),t4((e-1)*.1-.02,-.3+e*.06)],.013,7,4,.8),0x9a7850)):[0,1,2].map(e=>J(Y(new Sl(.045-e*.008,.22-e*.05,6),(e-1)*.12,-.1+e*.025,0,Math.PI),0xffffff)));this.hg=u,this.hm=t===`amber`?d4(`amber`):new sd({vertexColors:!0,roughness:.8,color:{fossil:9674924,hot:6972532}[t]||0xffffff}),this.hang=new Ec(u,this.hm,a),this.hang.frustumCulled=!1,this.hang.castShadow=!0;for(let e=0;e<a;e++)this.hang.setMatrixAt(e,h4);this.G.add(this.hang),this.update()}update(){let e=this.sim;if(e.version===this.ver)return null;this.ver=e.version;let t=this.o,n=[],r=0,i=0;for(let a=28;a<e.N;a++){let o=+(e.soil[a]===0),s=o&&(a+28>=e.N||e.soil[a+28]!==0),c=o&&e.soil[a-28]!==0,l=o+s*2+c*4;if(l===this.open[a])continue;let u=this.open[a];if(this.open[a]=l,o&&this.at.has(a)){let[e,t,r]=this.at.get(a);e.setMatrixAt(t,h4),e.instanceMatrix.needsUpdate=!0,this.at.delete(a),u!==2&&n.push([a,r])}let d=a%28-13.5,f=-(a/28|0),p=(a*0x9e3779b1>>>0)/4294967296,m=a*40503%997/997;r=1;for(let n=0;n<2;n++)for(let r=0;r<2;r++){let i=a*2+r;if(!s)this.fl[n].setMatrixAt(i,h4);else{let o=(p*7+r*.5+n*.3)%1,s=(m*5+r*.37+n*.61)%1;t.position.set(d+(o-.5)*.92,f-.42+n*.015,-.25-s*.7),t.rotation.set(o*6,s*6,0),t.scale.setScalar(.6+s*.9),t.updateMatrix(),this.fl[n].setMatrixAt(i,t.matrix),this.fl[n].setColorAt(i,n4.set(l4[e.under[a]]||9071176).multiplyScalar(.75+o*.5))}}i=1,!c||p<.35||e.nook.has(a)?this.hang.setMatrixAt(a,h4):(t.position.set(d+(m-.5)*.4,f+.47,-.35-p*.4),t.rotation.set(0,m*3,0),t.scale.setScalar(.7+m*.6),t.updateMatrix(),this.hang.setMatrixAt(a,t.matrix))}if(r)for(let e of this.fl)e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);return i&&(this.hang.instanceMatrix.needsUpdate=!0),n.length?n:null}dispose(){for(let e of[...this.fg,this.hg])e.dispose();this.fm.dispose(),this.hm!==u4?.amber&&this.hm.dispose()}},h4=new dr().makeScale(0,0,0),g4={k:1},_4=Math.random,v4={k:1},y4=class{constructor(e,t=1){this.k=(t>1?1:t>0?.7:.4)*v4.k;let n=this.n=700,r=new bo;this.p=new Float32Array(n*3),this.c=new Float32Array(n*4),this.s=new Float32Array(n),this.v=new Float32Array(n*3),this.l=new Float32Array(n),this.L=new Float32Array(n),this.g=new Float32Array(n),this.gr=new Float32Array(n),this.i=0,r.setAttribute(`position`,new ro(this.p,3)),r.setAttribute(`aC`,new ro(this.c,4)),r.setAttribute(`aS`,new ro(this.s,1)),this.pts=new dl(r,new ad({transparent:!0,depthWrite:!1,uniforms:{px:{value:900}},vertexShader:`attribute vec4 aC;attribute float aS;uniform float px;varying vec4 c;void main(){c=aC;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=aS*px/-p.z;}`,fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord*2.-1.);float a=smoothstep(1.,.15,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}`})),this.pts.frustumCulled=!1,this.pts.renderOrder=6,this.cn=150,this.cm=new Ec(g2(8,.5,1),new sd({roughness:.95}),this.cn),this.cm.castShadow=!0,this.cm.frustumCulled=!1,this.cl=Array.from({length:this.cn},()=>({t:0,p:new L,v:new L,r:new xr,s:0})),this.ci=0,this.o=new pi,this.col=new z;for(let e=0;e<this.cn;e++)this.cm.setMatrixAt(e,new dr().makeScale(0,0,0)),this.cm.setColorAt(e,this.col);this.rings=Array.from({length:10},()=>{let t=new V(new bu(2,2),new ad({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{t:{value:1},c:{value:new z}},vertexShader:`varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t;uniform vec3 c;varying vec2 u;void main(){float d=length(u);float r=smoothstep(.09,0.,abs(d-t*.97))+.45*smoothstep(.06,0.,abs(d-t*.78));gl_FragColor=vec4(c*r*(1.-t)*.24,1.);}`}));return t.visible=!1,t.renderOrder=7,t.userData={t:1,r:1},e.add(t),t}),this.ri=0,e.add(this.pts,this.cm)}puff(e,t,n,r={}){let i=this.i=(this.i+1)%this.n,a=this.col.set(r.c??0x9a8468),o=r.sp??1;r.glow&&a.multiplyScalar(r.glow),this.p.set([e,t,n],i*3),this.v.set([(_4()-.5)*2*o+(r.vx||0),(_4()-.5)*2*o+(r.vy||0),(_4()-.5)*o+(r.vz||0)],i*3),this.c.set([a.r,a.g,a.b,r.a??.5],i*4),this.s[i]=r.s??.3,this.l[i]=this.L[i]=(r.t??.7)*(.7+_4()*.6),this.g[i]=r.g??0,this.gr[i]=r.gr??.6}burst(e,t,n,r,i){e=Math.ceil(e*this.k);for(let a=0;a<e;a++)this.puff(t+(_4()-.5)*(i.w??.5),n+(_4()-.5)*(i.w??.5),r+(_4()-.5)*.4,i)}clods(e,t,n,r,i,a={}){e=Math.ceil(e*this.k);for(let o=0;o<e;o++){let e=this.ci=(this.ci+1)%this.cn,o=this.cl[e];o.t=.5+_4()*.5,o.p.set(t+(_4()-.5)*.6,n+(_4()-.5)*.6,r),o.v.set((_4()-.5)*(a.sp??4),_4()*(a.up??3),_4()*3+.5),o.r.set(_4()*6,_4()*6,0),o.s=(a.s??.09)*(.5+_4()),this.cm.setColorAt(e,this.col.set(i))}this.cm.instanceColor.needsUpdate=!0}ring(e,t,n,r,i=1.6){let a=this.rings[this.ri=(this.ri+1)%this.rings.length];a.position.set(e,t,.3),a.scale.setScalar(n),a.userData={t:0,sp:i},a.material.uniforms.c.value.set(r),a.visible=!0}update(e,t){this.pts.material.uniforms.px.value=t;let{p:n,v:r,c:i,s:a,l:o,L:s,g:c,gr:l}=this;for(let t=0;t<this.n;t++){if(o[t]<=0){a[t]&&(a[t]=0);continue}o[t]-=e;let s=t*3;r[s+1]-=c[t]*e;let u=Math.exp(-e*2.2);r[s]*=u,r[s+1]*=u,r[s+2]*=u,n[s]+=r[s]*e,n[s+1]+=r[s+1]*e,n[s+2]+=r[s+2]*e,a[t]+=l[t]*e,i[t*4+3]*=Math.max(0,1-e/Math.max(.05,o[t]+.15))}for(let e of[`position`,`aC`,`aS`])this.pts.geometry.attributes[e].needsUpdate=!0;let u=this.o;for(let t=0;t<this.cn;t++){let n=this.cl[t];n.t<=0?n.s&&(n.s=0,u.scale.setScalar(0),u.updateMatrix(),this.cm.setMatrixAt(t,u.matrix)):(n.t-=e,n.v.y-=16*e,n.p.addScaledVector(n.v,e),n.r.x+=e*7,u.position.copy(n.p),u.rotation.copy(n.r),u.scale.setScalar(n.s*Math.min(1,n.t*4)),u.updateMatrix(),this.cm.setMatrixAt(t,u.matrix))}this.cm.instanceMatrix.needsUpdate=!0;for(let t of this.rings)t.visible&&(t.userData.t+=e*t.userData.sp,t.material.uniforms.t.value=t.userData.t,t.userData.t>=1&&(t.visible=!1))}},b4={garden:[90,.05,0xfff2b0,.25,.1,.9],clay:[130,.045,0xffca80,.5,-.15,.8],fossil:[160,.05,0xdfe8ee,1.4,-.35,.4],amber:[70,.05,0xffb347,.05,-.25,.8],hot:[170,.055,0xff7a2a,.3,.9,1.9],rain:[900,.05,0xc8d8ea,1.2,-16,.55]};function x4(e,t){let[n,r,i,a,o,s]=b4[e],c=new bo,l=new Float32Array(n*3);for(let e=0;e<n;e++)l.set([_4(),_4(),_4()],e*3);c.setAttribute(`position`,new ro(l,3));let u=e===`rain`,d=new dl(c,new ad({transparent:!0,depthWrite:!1,blending:u?1:2,uniforms:{t:ty,c:{value:new z(i)},px:{value:900},H:{value:t}},vertexShader:`uniform float t,px,H;varying float k;void main(){vec3 q=position;float sp=.6+q.z*.8;q.x=fract(q.x+t*${(a/50).toFixed(4)}*sp${u?``:`+.01*sin(t*.8+position.y*30.)`});q.y=fract(q.y+t*${(o/(u?16:26)).toFixed(4)}*sp);k=smoothstep(0.,.1,q.y)*smoothstep(1.,.9,q.y)*(.5+.5*sin(t*1.7+position.x*50.)*${u?`0.`:`1.`});vec3 w=vec3((q.x-.5)*50.,${u?`-.4+q.y*16.`:`-H*.75+q.y*(H*.75+13.)`},${u?`-1.-q.z*8.`:`.6+q.z*2.5`});vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=${(r*(u?9:1)).toFixed(3)}*px/-v.z*(.6+position.z);}`,fragmentShader:u?`uniform vec3 c;varying float k;void main(){vec2 u=gl_PointCoord*2.-1.;float a=smoothstep(.06,0.,abs(u.x+u.y*.08))*smoothstep(1.,.2,abs(u.y));if(a<.02)discard;gl_FragColor=vec4(c,a*.62);}`:`uniform vec3 c;varying float k;void main(){float d=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(c*smoothstep(1.,0.,d)*k*${s.toFixed(2)},1.);}`}));return d.frustumCulled=!1,d.renderOrder=4,d}var S4=e=>e-13.5,C4=[0xa08870,8018494,0xa79a88,0xc07048,9148580,0xffb648,6973042,0xc2b8ba,0x9a7448,0xe8dcc0,0xff7a30,0xa88a70],w4=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),T4=(e,t,n,r)=>e+((t-e+Math.PI*3)%(Math.PI*2)-Math.PI)*(1-Math.exp(-n*r)),E4,e3,t3=new bu(1,1).rotateX(-Math.PI/2);t3.userData.keep=1;var n3={chase:0,ahead:1,guard:2,wander:3,trail:4,dig:5,lure:6,alarm:7},r3={nettle:0xd8422e,bramble:8367690,truffle:0xf0dcae,pip:0xe5ac3f,cinder:0xff7a2e,burdock:0xa9b7c6},i3=class{constructor(e,t,n={}){this.st=e,this.sim=t,this.o=n;let r=this.L=function(e,t,n){let r={...h2[e]};if(t&&!r.moon&&!r.dark&&Object.assign(r,{top:396060,low:2372686,sun:0x9db8f0,sunI:1.8,amb:4873864,ambI:.5,haze:1845824,moon:1,exp:1.12,cloud:.3}),n&&!r.dark){let e=new z(2831164);r.top=new z(r.top).lerp(e,.75).getHex(),r.low=new z(r.low).lerp(new z(5858412),.7).getHex(),r.sun=new z(r.sun).lerp(new z(0x9fb2c6),.75).getHex(),r.amb=8360872,r.sunI*=.42,r.ambI*=1.05,r.cloud=1,r.wet=.95,r.haze=4871260,r.storm=1}return r}(wv[t.level.place||0].id,n.night,n.storm),i=this.scene=e.scene,a=this.G=new mi;i.add(a),this.dark=t.level.dark||(n.night?8:0),this.place=wv[t.level.place||0].id,e.env(r),i.fog=new Si(r.haze,10,100),wy.uLift.value=this.dark?.34:r.moon?.24:r.storm?.16:.1,e.F.toneMappingExposure.value=r.exp*(n.bright||1);let o=yv(`soilq`,e.q);g4.k=[.35,1,1.6][U.grass]??1,v4.k=[.45,1,1.4][U.parts]??1,this.soil=new _y(t,o),this.soil.u.uAO.value=[.35,.75,1,1.35][yv(`ao`,e.q)]??1,this.soil.u.uGlow.value=r.glow*(this.dark?Math.min(1,(this.dark/7)**1.6):1),this.fade=this.dark?Math.min(1,.25+this.dark/9):1,this.soil.u.uWet.value=r.wet,a.add(this.soil.mesh),this.scenery=function(e,t,n,r,i){let a=new mi,o=f2(r),s=(e,t,n,r,i,o=0,s=0,c=0,l=1)=>{let u=new V(e,t);return u.position.set(n,r,i),u.rotation.set(o,s,c),u.scale.setScalar(l),u.castShadow=u.receiveShadow=!0,a.add(u),u},c=new V(new bu(260,90),new ad({depthWrite:!1,fog:!1,uniforms:{a:{value:new z(t.top)},b:{value:new z(t.low)},s:{value:new z(t.sun)},k:{value:t.cloud},moon:{value:+!!t.moon},fire:{value:+!!t.fire},dark:{value:+!!t.dark},t:ty,flash:{value:0},gold:ry},vertexShader:`varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${ly}uniform vec3 a,b,s;uniform float k,moon,fire,dark,t,flash,gold;varying vec2 p;void main(){float h=clamp((p.y+6.)/30.,0.,1.);vec3 c=mix(b,a,pow(h,.6));vec2 q=vec2(p.x*.035+t*.006,p.y*.09);float n=fbm(q*2.+fbm(q*3.)*.8);float cl=smoothstep(1.-k*.75,1.25-k*.55,n+.25);c=mix(c,mix(s,vec3(1.),.4)*(moon>0.?.12:.95)*(1.-.3*fbm(q*5.)),cl*.8*(1.-dark));vec2 m=vec2(p.x-22.,p.y-14.);float d=length(m);if(moon>0.){float st=step(.9975,h21(floor(p*3.)))*h;c+=st*(.4+.6*sin(t*2.+p.x*9.))*(1.-cl);float disc=smoothstep(3.3,3.2,d);c=mix(c,vec3(1.5,1.45,1.25)*(.72+.35*fbm(m*.7+4.)),disc);c+=vec3(.3,.36,.5)*exp(-d*.16)*.7;}else c+=s*exp(-length(p-vec2(-26.,17.))*.09)*.55*(1.-dark);if(fire>0.){float g=exp(-abs(p.x+30.)*.05)*exp(-max(0.,p.y+3.)*.12);c+=vec3(1.4,.35,.08)*g*(.8+.2*sin(t*1.3));}if(dark>0.){float w=fbm(p*.3);c=vec3(.075,.06,.05)*(.3+w)*(.6+.8*smoothstep(.45,.8,fbm(p*.13+3.)));}c+=flash*vec3(.7,.8,1.);c=mix(c,vec3(1.1,.72,.25)*dot(c,vec3(.45)),gold*.6);gl_FragColor=vec4(c,1.);}`}));c.position.set(0,14,-62),c.renderOrder=-5,a.add(c),a.userData.sky=c;let l=dy(t.ground,{world:1,scale:.2,rough:t.ground===`shale`?.7:.95,bump:.8,uniforms:{uF:n.u.uF,uH:n.u.uH},pars:`uniform sampler2D uF;uniform float uH;`,cut:`if(vOP.z>-1.15&&texture2D(uF,vec2((vOP.x+14.)/28.,1.08/uH)).r>.45)discard;`}),u=new bu(130,60,60,30);u.rotateX(-Math.PI/2),u.translate(0,-.5,-30);{let t=u.attributes.position;for(let n=0;n<t.count;n++){let i=t.getZ(n),a=t.getX(n);i<-3&&t.setY(n,-.5+(Math.sin(a*.21+r)*.35+Math.sin(i*.3+a*.1)*.35)*Math.min(1,(-i-3)/8)*(e===`hot`?2:1))}u.computeVertexNormals()}let d=new V(u,l);d.receiveShadow=!0,a.add(d);let f=[],p=(e,t)=>{for(let n=0;n<e;n++)t((o()-.5)*2,o,n)};if(e===`garden`){p(9,e=>f.push([[`jacaranda_tree_0_1`,`tree_small_02_0_1`,`island_tree_01_0_0`,`jacaranda_tree_0_0`,`fir_tree_01_0_0`][o()*5|0],e*40,-20-o()*16,9+o()*6,o()<.5])),p(20,e=>f.push([[`searsia_lucida_0_0`,`shrub_02_0_0`,`shrub_02_2_0`][o()*3|0],e*26,-6-o()*7,1.6+o()*1.6,o()<.5])),p(46,e=>f.push([[`S_flowP`,`S_flowY`,`S_flowO`,`S_green`,`S_nettle`,`fern_02_1_0`][o()*6|0],e*25,-1.35-o()*4,.5+o()*.45,o()<.5])),p(60,e=>f.push([[`S_green`,`S_green2`][o()*2|0],e*25,-.03,.2+o()*.1,o()<.5,-.55]));let e=[],t=(t,n,r,i,a,o)=>{let s=new vl(t,n,r);s.translate(i,a,o),e.push(s)};for(let e=-34;e<34;e+=.8)t(.34,1.7+e*7%3*.03,.08,e,.3,-5.4);t(70,.16,.1,0,.1,-5.5),t(70,.16,.1,0,.8,-5.5),s(o2(e),dy(`timber`,{color:0xf2eee4,scale:.7}),0,0,0);for(let[e,t]of[[-9,1.1],[-7.6,.8],[8.5,1.2]]){let n=y2(`pot`,1);n.position.set(e,-.5+.42*t,-2.6),n.scale.setScalar(t),a.add(n),f.push([`S_flowO`,e,-2.6,.55*t,0,-.5+.7*t])}}if(e===`clay`){p(9,e=>f.push([[`island_tree_01_0_1`,`island_tree_01_0_0`,`fir_sapling_medium_1_0`][o()*3|0],e*42,-18-o()*18,6+o()*4,o()<.5])),p(24,e=>f.push([[`S_dry2`,`S_dry`,`othonna_cerarioides_0_0`,`shrub_02_2_0`][o()*4|0],e*25,-2-o()*7,.7+o()*.7,o()<.5])),p(34,e=>f.push([`S_dry`,e*25,-.04,.22,o()<.5,-.55]));let e=dy(`stone`,{scale:.55,color:0xe39a72}),t=new Su(2.2,28,16,0,6.3,0,1.6);for(let[n,r,i]of[[-10,-7,1],[12,-9,1.35]]){s(t,e,n,-.6,r,0,0,0,i),s(new xl(.42,.55,3,18),e,n,1.9*i,r,0,0,0,i);let a=s(new bl(.75,24),new Ts({color:new z(1.5,.42,.07)}),n,-.1,r+2.24*i,-.15,0,0,i);a.castShadow=!1}let n=[];for(let e=0;e<60;e++){let t=new vl(.5,.2,.26);t.translate(4+e%6*.53+(e/6|0)%2*.2,-.38+(e/12|0)*.22,-3.2-(e/6|0)%2*.3),n.push(t)}s(o2(n),dy(`clay`,{scale:.9,color:0xe08a66}),0,0,0)}if(e===`fossil`){p(18,e=>f.push([[`S_dry2`,`S_dry`,`S_fern`][o()*3|0],e*25,-1.5-o()*8,.5+o()*.5,o()<.5])),p(30,e=>f.push([`S_dry`,e*25,-.04,.18,o()<.5,-.55]));let e=dy(`bone`,{scale:.5,rough:.7});for(let t=0;t<9;t++)for(let n of[-1,1]){let r=4.2-Math.abs(t-4)*.5;s(new wu(new ou([m2(0,-1,0),m2(.9*n,r*.45,0),m2(.55*n,r,0),m2(-.2*n,r*1.18,0)]),24,.15,9),e,-11+t*1.7,-.6,-8+n*1.1,0,Math.PI/2-.35,0,.52)}s(g2(5,2.4,6),e,11.8,.6,-8,.2,.5,0);let t=dy(`shale`,{scale:.16});for(let e=0;e<9;e++)s(g2(20+e,7+o()*5,5),t,(e-4)*12+o()*5,-2.5,-26-o()*14,0,o()*6).scale.set(1.5,.75,1);for(let e=0;e<12;e++)s(g2(50+e,.3+o()*.5,4),t,(o()-.5)*44,-.45,-2.2-o()*5)}if(e===`amber`){let e=dy(`shale`,{scale:.22,color:9273464}),t=dy(`amber`,{scale:.4,rough:.12,bump:.4,glow:`totalEmissiveRadiance+=tC*vec3(1.,.55,.14)*.22;`}),n=(e,t)=>{let n=new xl(.02,e,t,11,9),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getY(e);r.setX(e,r.getX(e)*(1+.22*Math.sin(t*5+e))+Math.sin(t*1.3)*.06)}return n.computeVertexNormals(),n};for(let t=0;t<26;t++){let r=(t-13)*3.4+o()*2,i=2+o()*4;s(n(.5+o()*.5,i),e,r,9.6-i/2+o(),-4-o()*9,Math.PI,0,0),t%2&&s(n(.4+o()*.5,i*.55),e,r+1,-.5+i*.27,-4-o()*8)}for(let e=0;e<15;e++){let e=.3+o()*.7;s(new xl(.12,.3,2,6),t,(o()-.5)*46,-.3+e*.5,-2-o()*6,(o()-.5)*.7,o()*6,(o()-.5)*.9,e)}s(new bu(130,30,30,10),e,0,8,-15)}if(e===`hot`){let e=dy(`basalt`,{scale:.4}),t=[];for(let e=0;e<70;e++){let e=.8+o()*4.5,n=new xl(.62,.66,e,6),r=(o()-.5)*2;n.translate(r*34,-.6+e/2*.8,-7-o()*7),t.push(n)}s(o2(t),e,0,0,0);let n=new Sl(22,20,40,12,!0),r=n.attributes.position;for(let e=0;e<r.count;e++)r.getY(e)>7.5&&r.setY(e,7.5);n.computeVertexNormals(),s(n,dy(`basalt`,{scale:.08,world:1,glow:`totalEmissiveRadiance+=vec3(2.2,.45,.05)*smoothstep(.62,.8,sin(vOP.x*.9+sin(vOP.y*.7)*2.))*smoothstep(-4.,11.,vOP.y)*.8;`}),-30,3,-48);let i=s(new bl(5,24),new Ts({color:new z(4,1,.2)}),-30,10.6,-47,-1.2);i.castShadow=!1;for(let e=0;e<14;e++)s(g2(60+e,.25+o()*.5,4),v2().ember,(o()-.5)*46,-.45,-2-o()*5)}return f.length&&a.add(function(e){let t=[],n=[],r=[],i=[],a=[];for(let[o,s,c,l,u,d=-.5]of e){let e=C2[o];if(!e)continue;let f=l*e[4]/e[5],p=t.length/3;for(let[i,o]of[[0,0],[1,0],[1,1],[0,1]])t.push(s+(i-.5)*f,d+o*l,c),n.push(e[0]+(u?1-i:i)*e[2],1-e[1]-(1-o)*e[3]),r.push(0,.75,.66),a.push(o*Math.min(.12,l*.03));i.push(p,p+1,p+2,p,p+2,p+3)}let o=new bo;o.setAttribute(`position`,new B(t,3)),o.setAttribute(`uv`,new B(n,2)),o.setAttribute(`normal`,new B(r,3)),o.setAttribute(`sw`,new B(a,1)),o.setIndex(i);let s=new sd({map:S2,alphaTest:.42,side:2,roughness:.85});s.onBeforeCompile=e=>{e.uniforms.uTime=ty,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float sw;uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.x+=sw*(sin(uTime*1.3+position.x*.7+position.z)+.5*sin(uTime*2.9+position.x*2.));`)};let c=new V(o,s);return c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,c}(f.sort((e,t)=>e[2]-t[2]))),a.add(function(e,t){let n=new mi;if(!e)return n;let r=[],i=[],a=[],o=(e,t,n)=>{let o=new xl(.025,.035,t,7);o.translate(e,-.5+t/2,-1.5),r.push(o);for(let r=0;r<9;r++){let a=r/9*Math.PI*2,o=new Su(n,9,6);o.scale(.5,1,.25),o.translate(0,n*1.25,0),o.rotateZ(a),o.translate(e,-.5+t,-1.44),i.push(o)}let s=new Su(n*.75,12,8);s.scale(1,1,.55),s.translate(e,-.5+t,-1.38),a.push(s)};for(let t=0;t<e[0];t++)o(-13+t*.95,1.7,.24);for(let t=0;t<e[1];t++)o(-13+e[0]*.95+.3+t*.72,1.05,.16);let s=(e,t)=>{if(!e.length)return;let r=new V(o2(e),t);r.castShadow=!0,n.add(r)};return s(r,new sd({color:5077548,roughness:.8})),s(i,new sd({color:0xe5ac3f,roughness:.7,emissive:0xe5ac3f,emissiveIntensity:t.dark||t.moon?.35:.06})),s(a,new sd({color:4861728,roughness:.9})),n}(i,t)),a}(this.place,r,this.soil,(n.seed||1)+(t.level.place||0)*7,n.flags),a.add(this.scenery);let s=(n.seed||1)+t.level.name.length*3+t.level.rows;this.decor=new m4(t,this.place,s,o),a.add(this.decor.G);{let e=function(e,t,n){let r={garden:[7313973,4155935],clay:[0xc9a35a,9071156],fossil:[0x9aa06a,6253128]}[e];if(!r)return null;let i=(n>1?5200:n>0?3200:1400)*(e===`garden`?1:.35)*g4.k|0,a=new wf;a.setAttribute(`position`,new B([-.5,0,0,.5,0,0,-.32,.5,0,.32,.5,0,0,1,0],3)),a.setIndex([0,1,2,1,3,2,2,3,4]);let o=new Float32Array(i*4),s=new Float32Array(i*2),c=f2(t);for(let e=0;e<i;e++){let t=c()<.4?.03-c()*.12:-1.15-c()*3.6;o.set([(c()-.5)*48,t,.13+c()*.24,c()*6.28],e*4),s.set([(c()-.5)*1.4,c()],e*2)}a.setAttribute(`aA`,new vc(o,4)),a.setAttribute(`aB`,new vc(s,2)),a.instanceCount=i;let l=new sd({side:2,roughness:.75});l.onBeforeCompile=e=>{e.uniforms.uTime=ty,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aA;attribute vec2 aB;uniform float uTime;varying float vK,vR;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=normalize(vec3(sin(aA.w)*.3,.8,.6));`).replace(`#include <begin_vertex>`,`float k=position.y;vK=k;vR=aB.y;float c=cos(aA.w),s=sin(aA.w);vec3 transformed=vec3(position.x*.028*c,k*aA.z,position.x*.028*s);transformed.x+=k*k*aA.z*(aB.x*.6+.35*sin(uTime*1.6+aA.x*.8+aA.y));transformed.z+=k*k*aA.z*.25*sin(aA.w);transformed+=vec3(aA.x,-.52,aA.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vK,vR;`).replace(`#include <map_fragment>`,`diffuseColor.rgb=mix(vec3(${new z(r[1]).toArray().map(e=>e.toFixed(3))}),vec3(${new z(r[0]).toArray().map(e=>e.toFixed(3))}),vK)*(.7+.6*vR);`)};let u=new V(a,l);return u.frustumCulled=!1,u.receiveShadow=!0,u}(this.place,s,o);e&&a.add(e),a.add(function(e,t,n){let r=new mi,i=f2(n+5),a=(e,t,n=1)=>{let i=new V(r4(e.map(e=>(e.index&&(e=e.toNonIndexed()),e))),t);return i.castShadow=!!n,i.receiveShadow=!0,r.add(i),i},o=(e,t,n,r,i,a,o,s=0,c=0)=>J(Y(new vl(e,t,n),r,i,a,0,c,s),o),s=(e,t,n,r,i,a,o,s=0,c=0,l=16)=>J(Y(new xl(e,t,n,l),r,i,a,s,0,c),o),c=dy(`timber`,{vc:1,scale:.9}),l=dy(`bone`,{vc:1,scale:.6,bump:.5,extra:`diffuseColor.rgb*=1.3;`}),u=new sd({color:0xffd58a,emissive:0xffa53a,emissiveIntensity:2.6}),d=(e,t,n)=>{let i=new V(new Su(.09,10,8),u);i.position.set(e,t,n),r.add(i)};if(e===`garden`){let e=[];for(let t=0;t<9;t++)e.push(o(.38,2.7,.1,8.8+t*.42,.85,-4.2,t%2?0xa9c4c0:0x9db9b5));for(let t of[-1,1])for(let n=0;n<5;n++)e.push(o(2.6,.09,.55,10.5+t*1.05,2.62-n*0,-4.6+n*.5,8014388,t*-.55));e.push(o(.9,1.9,.06,10.5,.45,-4.13,7028522),o(.08,.2,.06,10.8,.45,-4.07,0xe5ac3f)),a(e,c),a([o(1.2,.07,.8,-4.2,-.02,-2.2,5209962,.06),o(1.25,.45,.06,-4.2,.2,-1.8,5209962,.06),o(1.25,.45,.06,-4.2,.2,-2.6,5209962,.06),o(.06,.45,.8,-4.82,.17,-2.2,5209962,.3),o(1.1,.06,.06,-3.2,.1,-1.9,9067060,.1),o(1.1,.06,.06,-3.2,.1,-2.5,9067060,.1)],c),a([J(Y(new Cu(.24,.07,8,20),-4.95,-.25,-2.2),3090984),J(Y(g2(3,.45,3),-4.2,.22,-2.2,0,0,0,1.1,.6,.75),5913896)],l);let t=[];for(let e=0;e<7;e++){let n=1.6+e*.95;for(let e=0;e<7;e++){let r=e*.9;t.push(J(Y(new Su(.22,9,6),n+Math.cos(r)*.15,-.36+e%3*.04,-3.2+Math.sin(r)*.15,.5*Math.sin(r),0,-.5*Math.cos(r),1,.55,1),e%2?8367704:6197320))}t.push(J(Y(new Su(.2,12,8),n,-.26,-3.2),0xa8cc7a))}a(t,l);let n=[];for(let e=0;e<4;e++)for(let t of[-1,1])n.push(s(.025,.025,2.3,-10.6+e*.7+t*.22,.6,-3.9,0xb38a55,0,t*.2,6));n.push(s(.025,.025,2.6,-9.55,1.68,-3.9,0xb38a55,0,Math.PI/2,6));for(let e=0;e<46;e++)n.push(J(Y(new Su(.09,6,4),-10.9+i()*2.8,-.3+i()*2,-3.86+i()*.1,0,0,i()*3,1,1.4,.25),i()<.15?0xd8452e:6131514));a(n,l)}if(e===`clay`){let e=[];for(let t of[-3.6,1.6])e.push(o(.14,2.3,.14,t,.6,-3.4,8016948));for(let t of[.1,.85,1.6])e.push(o(5.4,.09,.6,-1,t,-3.4,9726015));a(e,c);let t=[];for(let e=0;e<3;e++)for(let n=0;n<9;n++){let r=[0xc9724a,0xb3593a,6258566,0xe0b98a,9390640][(n*3+e)%5],i=.7+(n*5+e*3)%4*.16;t.push(J(Y(a4(n%2?[[0,-.2],[.15,-.2],[.2,0],[.12,.16],[.14,.22],[.11,.22]]:[[0,-.2],[.12,-.2],[.21,.08],[.23,.18],[.2,.18],[.17,.06]]),-3.3+n*.58,.34+e*.75,-3.4,0,0,0,i),r,(t,n,r)=>{Math.abs((r-.34-e*.75)/i-.02)<.03&&t.set(0xf0dfc0)}))}a(t,l),a([o(1.7,.08,1,7.2,.15,-2.6,9068088),o(1.7,.4,.07,7.2,.36,-2.1,1012e4),o(1.7,.4,.07,7.2,.36,-3.1,1012e4)],c),a([...[6.7,7.7].map(e=>J(Y(new Cu(.28,.06,8,20),e,-.2,-2),3811872)),J(Y(g2(9,.6,3),7.2,.45,-2.6,0,0,0,1.2,.6,.75),0xb86a44)],l),a([-12.6,-11.9,9.6].map((e,t)=>s(.32,.28,.8,e,-.1,-2.4-t*.2,8016432)),c)}if(e===`fossil`){a([J(Y(new Sl(1.7,2.1,4,1),5.2,.5,-4.6,0,.78),0xd8c9a4),o(.06,2.5,.06,5.2,.7,-4.6,8018490)],l),a([o(.9,.55,.7,2.4,-.23,-2.6,0x9a7044),o(.7,.5,.6,3.1,-.25,-3.1,9069112,0,.4),o(.6,.4,.5,2.45,.24,-2.6,0xa67a4a,0,.3)],c);let e=[];for(let t=0;t<10;t++)e.push(s(.03,.035,.75,-8.5+t*1.5,-.15,-1.75,0xa8875a,0,0,6));a(e,c),a([J(i4(Array.from({length:40},(e,t)=>t4(-8.5+t*.346,.16-.09*Math.abs(Math.sin(t*.346/1.5*Math.PI)),-1.75)),.015,90,4),0xe8dcc0),...[-6.4,-4.8,8.4].map((e,t)=>J(Y(s4.skull(),e,-.1,-2.4,0,0,0,1.9+t*.3),0xe6d8ba,null))],l),a([J(Y(g2(17,1.2,4),10.6,.4,-5,0,.4,.1,1.3,.9,.9),0xe6dabf),J(Y(new Sl(.55,1.7,9),8.9,0,-4.4,0,0,1.75,1,1,.8),0xe0d2b4),...[0,1,2,3,4].map(e=>J(Y(new Sl(.06,.28,6),8.4+e*.28,-.35,-4,Math.PI),0xfff6e0))],l),d(5.2,.6,-3.3)}if(e===`amber`){let e=[];for(let t=0;t<46;t++)e.push(o(.12,.05,.8,-20+t*.9,-.5,-1.75,6965808));a(e,c),a([o(44,.05,.05,0,-.44,-1.5,9076856),o(44,.05,.05,0,-.44,-2,9076856)],new sd({vertexColors:!0,metalness:.8,roughness:.4})),a([o(1.5,.7,.8,5.2,.1,-1.75,7031344),o(1.6,.08,.9,5.2,.46,-1.75,4863268)],c),a([...[4.8,5.6].map(e=>J(Y(new Cu(.16,.05,7,16),e,-.3,-1.3),4868686))],l);let t=[];for(let e=0;e<12;e++)t.push(J(Y(g2(e+70,.2,2),4.7+i(),.5+i()*.15,-2+i()*.5),0xffffff));for(let e=0;e<26;e++){let e=(i()-.5)*40,n=-2.8-i()*6,r=1+i()*2.6;t.push(Y(s4.crystal(),e,-.55,n,0,i()*6,0,r))}a(t,d4(`amber`));let n=[];for(let e=0;e<26;e++)n.push(Y(s4.shroom(),(i()-.5)*40,-.4,-1-i()*4.5,0,i()*6,0,1+i()*1.4));a(n,d4(`glow`));let r=Array.from({length:41},(e,t)=>t4(-20+t,1.75+.4*Math.cos((t%5-2.5)/2.5*1.57)*-1,-2.6));a([J(i4(r,.02,160,4),5916208)],l);for(let e=2;e<41;e+=5)d(r[e].x,r[e].y-.12,-2.6)}if(e===`hot`){let e=new sd({color:1706502,roughness:.5});e.onBeforeCompile=e=>{e.uniforms.uTime=ty,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vQ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vQ=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;varying vec3 vQ;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <emissivemap_fragment>`,`float n=nn(vQ.xz*vec2(.9,2.2)+vec2(uTime*.25,0.))*.6+nn(vQ.xz*vec2(2.,5.)-vec2(uTime*.4,0.))*.4;totalEmissiveRadiance+=mix(vec3(.25,.02,.0),vec3(4.,1.3,.2),smoothstep(.35,.7,n));`)};let t=new bu(60,1.7,60,1);t.rotateX(-Math.PI/2);{let e=t.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,e.getZ(t)-4.6+Math.sin(e.getX(t)*.35)*.7)}t.translate(0,-.42,0);let n=new V(t,e);r.add(n);let o=[];for(let e=0;e<9;e++){let e=(i()-.5)*40,t=-2.2-i();o.push(s(.06,.13,1.8+i(),e,.4,t,2761248,0,(i()-.5)*.3,8),s(.03,.06,.8,e+.25,.9,t,2761248,0,-.9,6),s(.02,.05,.6,e-.2,1.15,t,2761248,0,.9,6))}a(o,c);let l=[];for(let e=0;e<16;e++)l.push(Y(s4.crystal(),(i()-.5)*40,-.55,-1.6-i()*2,0,i()*6,0,1+i()*1.6));a(l,d4(`quartz`))}return r}(this.place,r,s))}if(this.place===`clay`||t.level.timber){let e=function(e,t){let n=dy(`timber`,{scale:1.1}),r=[],i=(e,t,n,i,a,o,s=0)=>{let c=new vl(e,t,n);s&&c.rotateZ(s),c.translate(i,a,o),r.push(c)},a=(t,n)=>{let r=e.idx(t,n);return r>=0&&e.soil[r]===0&&e.prop[r]&&!e.rockAt(r)};for(let n=1;n<e.H;n++)for(let r=0;r<t;r++){let o=r+n*t;if(!a(r,n)||e.nook.has(o))continue;let s=r-13.5,c=-n,l=a(r-1,n)||a(r+1,n),u=a(r,n-1)||a(r,n+1);if(l&&!u&&(r+n)%2==0)i(.12,.9,.16,s,c,-.93),i(.98,.13,.2,s,c+.43,-.9),i(.13,.13,.9,s,c+.43,-.55);else if(u&&!l){for(let e of[-1,1])i(.08,1,.08,s+e*.28,c,-.98);for(let e of[-.33,0,.33])i(.6,.07,.07,s,c+e,-.94)}}if(!r.length)return null;let o=new V(o2(r),n);return o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o}(t,28);e&&a.add(e)}let c=this.sun=new Cf(r.sun,r.sunI),l=r.sunAt,u=yv(`shadow`,e.q);c.castShadow=u>0,c.shadow.mapSize.setScalar(mv[u]||512);let d=c.shadow.camera;d.left=-19,d.right=19,d.top=13,d.bottom=-13,d.near=1,d.far=90,c.shadow.bias=-6e-4,c.shadow.normalBias=.035,c.shadow.radius=3,this.sunDir=new L(...l).normalize(),a.add(c,c.target),this.hemi=new of(r.amb,7031347,r.ambI*.7),a.add(this.hemi),this.fill=new Cf(new z(r.amb).lerp(new z(0xffd7a8),.35),r.sunI*.3*(this.dark?0:r.moon?.5:1)),this.fill.position.set(-l[0]*30,18,26),a.add(this.fill),this.rim=new Cf(new z(r.sun).lerp(new z(0xffffff),.3),r.sunI*.55*(this.dark?0:r.moon?.5:1)),this.rim.position.set(l[0]*10,24,-30),a.add(this.rim);let f=this.dark||r.moon?1:0;this.lamp=new bf(0xffd9a0,f?14:2.4,this.dark?this.dark*1.7:5.2,1.55),this.key=new bf(0xffc98a,f?14:0,this.dark?this.dark*1.35:9,1.3),a.add(this.lamp,this.key),this.rocks=t.rocks.map(e=>{let n=y2(e.kind,e.id+1+(t.level.place||0)*11);return n.position.set(S4(e.x),-e.y,e.y>0?-.34:-.55),n.rotation.y=e.kind===`boulder`||e.kind===`ember`?e.id*1.7:0,a.add(n),n}),this.beads=new b2(200,this.place===`amber`),a.add(this.beads.g),this.suns=new Map;for(let e of t.suns){let t=E2();t.position.set(S4(e%28),-(e/28|0),.02),a.add(t),this.suns.set(e,t)}this.lamps=new Map;for(let e of t.nook){let t=T2();t.position.set(S4(e%28),-(e/28|0)+.12,-.75),a.add(t),this.lamps.set(e,t)}this.glows=x2(40,0xffb84a,2.6),a.add(this.glows),t.relic>=0&&(this.relic=e4(t.level.place),this.relic.position.set(S4(t.relic%28),-(t.relic/28|0),0),this.relic.scale.setScalar(.8),a.add(this.relic)),this.hob=a2(`hob`,n.outfit),this.actors=[[this.hob,t.P]],a.add(this.hob.root),t.friend&&(this.posy=a2(`posy`),a.add(this.posy.root),this.actors.push([this.posy,t.friend])),this.moles=t.moles.map(e=>{let t=a2(e.kind);return a.add(t.root),this.actors.push([t,e]),t});for(let[e,t]of this.actors)e.root.position.set(S4(t.x),-t.y-.46,-.5),e.px=t.x,e.py=t.y,e.yaw=.5;this.blobs=this.actors.map(([t])=>{let n=new V(t3,new Ts({map:function(){if(e3)return e3;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);return n.addColorStop(0,`rgba(0,0,0,.72)`),n.addColorStop(.55,`rgba(0,0,0,.32)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),e3=new ml(e)}(),transparent:!0,depthWrite:!1,opacity:.85}));return n.scale.set(.95,1,.7),n.renderOrder=2,n.visible=yv(`ao`,e.q)>0,a.add(n),n}),this.marks=t.moles.map(e=>{let t=function(){if(E4)return E4;let e=document.createElement(`canvas`);e.width=1024,e.height=128;let t=e.getContext(`2d`);t.lineCap=t.lineJoin=`round`;let n=(e,n)=>{t.save(),t.translate(e*128+64,64),t.fillStyle=`#4A2F20`,t.strokeStyle=`#FFF4DC`,t.lineWidth=7,t.beginPath(),t.arc(0,0,50,0,7),t.fill(),t.stroke(),t.lineWidth=11,t.fillStyle=`#FFF4DC`,n(),t.restore()},r=(...e)=>{t.beginPath(),t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);t.stroke()};return n(0,()=>{r(-24,0,24,0),r(6,-18,24,0,6,18)}),n(1,()=>{r(-26,0,-12,0),r(-2,-18,14,0,-2,18),r(14,-18,30,0,14,18)}),n(2,()=>{t.beginPath(),t.moveTo(0,-28),t.lineTo(24,-18),t.quadraticCurveTo(24,16,0,30),t.quadraticCurveTo(-24,16,-24,-18),t.closePath(),t.stroke()}),n(3,()=>{t.beginPath(),t.moveTo(-28,12),t.bezierCurveTo(-14,-34,6,34,28,-12),t.stroke()}),n(4,()=>{for(let[e,n]of[[-20,18],[0,2],[18,-16]])t.beginPath(),t.ellipse(e,n,8,12,.7,0,7),t.fill()}),n(5,()=>{r(-20,-20,6,6),t.beginPath(),t.moveTo(-2,14),t.lineTo(14,-2),t.lineTo(26,26),t.closePath(),t.fill()}),n(6,()=>{t.beginPath(),t.arc(-2,-4,20,2.4,6.6),t.stroke(),r(17,2,6,20,-6,24)}),n(7,()=>{r(0,-26,0,6),t.beginPath(),t.arc(0,24,7,0,7),t.fill()}),E4=new ml(e),E4.colorSpace=vt,E4.anisotropy=4,E4}().clone();t.repeat.set(1/8,1),t.needsUpdate=!0;let n=new vs(new is({map:t,transparent:!0,depthTest:!1}));n.scale.setScalar(.46),n.renderOrder=9,a.add(n);let r=new V(new xu(.2,.27,24),new Ts({color:r3[e.kind],transparent:!0,opacity:.8,depthTest:!1}));return r.renderOrder=8,a.add(r),[n,r]}),this.hose=new V(new xl(.035,.035,1,8),new sd({color:0xc9a24a,roughness:.5})),this.hose.visible=!1,a.add(this.hose),this.plumb=new V(new bu(.09,1),new ad({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:ty,n:{value:1},c:{value:new z(0xf0643c)}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t,n;uniform vec3 c;varying vec2 u;void main(){float d=step(.45,fract((u.y*n+t*1.4)*2.));gl_FragColor=vec4(c*1.5,d*.75);}`})),this.plumb.visible=!1,this.plumb.renderOrder=7,a.add(this.plumb),this.keep=e4(4),this.keep.visible=!1,a.add(this.keep),this.fx=new y4(a,o),this.wx=x4(this.place,t.H),a.add(this.wx),r.storm&&(this.rain=x4(`rain`,t.H),a.add(this.rain)),this.steam=0,n.ghost&&(this.ghost=a2(`hob`),this.ghost.ghost(),a.add(this.ghost.root),this.ghost.root.position.z=-.35),U.wx||(this.wx.visible=!1,this.rain&&(this.rain.visible=!1)),e.outline.selectedObjects=[this.hob.root,...this.moles.map(e=>e.root),...this.rocks],e.outline.visibleEdgeColor.set(this.dark?0xffe9a0:0xfff1b8),this.cx=0,this.cy=0,this.shake=0,this.freeze=0,this.slow=1,this.gold=0,this.t=0,this.flash=0,this.first=!0,ry.value=0,e.F.gold.value=0,e.F.dim.value=0,this.pops=[],this.zoom=1}dispose(){this.soil.dispose(),this.decor.dispose();for(let[e]of this.actors)e.dispose();this.scene.remove(this.G),this.G.traverse(e=>{(e.isMesh||e.isPoints)&&e.geometry&&!e.geometry.userData.keep&&!this.cached(e)&&e.geometry.dispose(),e.isLight&&e.dispose?.()}),ry.value=0}cached(e){return!!e.geometry.attributes.color}screen(e,t,n=0){let r=new L(S4(e),-t,n).project(this.st.cam);return[(r.x*.5+.5)*this.st.w,(-r.y*.5+.5)*this.st.h]}shakeBy(e){this.shake=Math.max(this.shake,e*(this.o.shake??1))}event(e){let t=this.fx,n=e=>S4(e),r=e=>{this.freeze=Math.max(this.freeze,e/1e3)};switch(e.type){case`dig`:{let r=C4[e.soil],i=e.soil===G.gravel?12:7;t.clods(i,n(e.x),-e.y,.1,r,{s:e.soil===G.amber?.06:.09}),t.burst(e.soil===G.ash?12:5,n(e.x),-e.y,.2,{c:r,a:.38,s:.4,gr:1.1,t:.6}),e.soil===G.amber&&t.burst(5,n(e.x),-e.y,.3,{c:0xffc860,glow:1.6,a:.8,s:.09,gr:-.1,g:5,sp:3,t:.4}),e.soil===G.basalt&&t.burst(4,n(e.x),-e.y,.3,{c:0xffd9a0,glow:2.5,a:1,s:.06,gr:0,g:8,sp:5,t:.3});break}case`step`:e.soil&&t.burst(1,n(e.x),-e.y-.4,-.2,{c:C4[e.soil]||0xa08870,a:.2,s:.18,t:.45});break;case`ring`:t.ring(n(e.x),-e.y,e.r,0xffe9bd,1.5);break;case`thump`:t.burst(10,n(e.x),-e.y-.42,.1,{c:0xcbb393,a:.4,s:.3,sp:2.2}),this.shakeBy(.08),this.hob.set(`dig`,1),this.thumpT=.18;break;case`bead`:t.burst(7,n(e.x),-e.y,.3,{c:0xffc04a,glow:1.8,a:.9,s:.12,gr:-.05,sp:2.4,t:.5});break;case`vein`:for(let r of e.cells)t.burst(3,n(r%28),-(r/28|0),.3,{c:0xffc04a,glow:1.6,a:.9,s:.15,sp:1.4,t:.8}),t.ring(n(r%28),-(r/28|0),.9,0xffb340,1.2);break;case`power`:t.ring(n(e.x),-e.y,16,0xffd27a,1.1),t.burst(30,n(e.x),-e.y,.4,{c:0xffd060,glow:2,a:1,s:.16,sp:6,gr:-.05,t:.9}),this.shakeBy(.2),this.slow=.35,r(60);break;case`puff`:t.burst(3,n(e.m.x),-e.m.y,.3,{c:0xffffff,a:.5,s:.22,sp:1.5,t:.4}),r(20);break;case`float`:t.burst(18,n(e.m.x),-e.m.y,.3,{c:0xfff6e6,a:.8,s:.2,sp:2.6,gr:.1,t:1.1}),r(60),this.shakeBy(.1);break;case`flat`:t.burst(14,n(e.m.x),-e.m.y,.3,{c:0xfff6e6,a:.8,s:.16,sp:4,gr:.05,t:.8}),r(70),this.shakeBy(.25);break;case`wobble`:t.burst(5,n(e.r.cx),-e.r.cy-.4,.1,{c:C4[1],a:.45,s:.2,g:6,t:.5});break;case`land`:this.shakeBy(.22),t.burst(14,n(e.r.cx),-e.r.cy-.4,.1,{c:0xb8a68e,a:.5,s:.42,sp:2.4,gr:1.4}),t.clods(8,n(e.r.cx),-e.r.cy,.2,0x9c948a);break;case`burst`:{let r=this.rocks[e.r.id];r.visible=!1,t.clods(20,n(e.r.x),-e.r.y,0,e.r.kind===`pot`?0xb8683e:e.r.kind===`sap`?0xffa62a:9341574,{s:.17,sp:6,up:5}),t.burst(10,n(e.r.x),-e.r.y,.2,{c:0xb0a290,a:.5,s:.45,gr:1.2});break}case`crush`:e.n>1&&(r(e.n>2?200:110),this.slow=.3,this.shakeBy(.45),t.ring(n(e.x),-e.y,5+e.n,0xffd27a,1.4),t.burst(30,n(e.x),-e.y,.4,{c:0xffd060,glow:2,a:1,s:.15,sp:7,gr:-.05,g:3,t:1}));break;case`boom`:this.shakeBy(.6),r(90),t.ring(n(e.x),-e.y,4,0xff8a3a,2.2),t.burst(40,n(e.x),-e.y,.3,{c:0xff7a26,glow:2.6,a:1,s:.4,sp:6,gr:.6,t:.5}),t.burst(20,n(e.x),-e.y,.3,{c:3813942,a:.6,s:.6,sp:3,gr:1.6,t:1.2,vy:1});break;case`splat`:t.burst(24,n(e.x),-e.y,.2,{c:0xffa62a,glow:1.2,a:.9,s:.2,sp:4,g:9,gr:0,t:.7});break;case`pour`:Math.random()<.5&&t.burst(1,n(e.to%28),-(e.to/28|0)+.4,.1,{c:C4[2],a:.3,s:.25,g:6,t:.4});break;case`creak`:t.burst(2,n(e.c%28),-(e.c/28|0)+.4,.1,{c:C4[3],a:.5,s:.14,g:9,gr:0,t:.5});break;case`gate`:this.shakeBy(.18);for(let r of[...e.open,...e.shut])t.burst(5,n(r%28),-(r/28|0),.1,{c:C4[9],a:.4,s:.3,sp:1.6});break;case`gatewarn`:for(let r of e.g.side?e.g.a:e.g.b)t.burst(3,n(r%28),-(r/28|0)+.4,.1,{c:0xfff0cf,a:.6,s:.12,g:7,gr:0,t:.7});break;case`melt`:case`breach`:t.burst(12,n(e.c%28),-(e.c/28|0),.2,{c:0xff7a26,glow:2.4,a:1,s:.16,sp:3,g:6,gr:0,t:.6});break;case`cool`:t.burst(4,n(e.c%28),-(e.c/28|0),.2,{c:0xcfcfd6,a:.4,s:.4,vy:1.6,gr:1});break;case`caught`:this.shakeBy(.35),r(120),t.burst(26,n(e.x),-e.y,.3,{c:0xfffaf0,a:.9,s:.2,sp:3.4,gr:.1,t:1.3});break;case`near`:t.ring(n(this.sim.P.x),-this.sim.P.y,1.6,9430783,3),this.slow=Math.min(this.slow,.55);break;case`keep`:case`relic`:t.burst(34,n(e.x),-e.y,.4,{c:0xffdf8a,glow:2,a:1,s:.14,sp:5,gr:-.04,t:1.1}),t.ring(n(e.x),-e.y,5,0xffdf8a,1.2),e.type===`relic`&&this.relic&&(this.relic.visible=!1);break;case`back`:{let r=this.moles[e.m.id];r.patch.visible=!0,r.px=e.m.x,r.py=e.m.y,t.ring(n(e.m.x),0,3,0xf0643c,1.6);break}case`join`:t.burst(12,n(e.m.x),-e.m.y,.4,{c:0xffc7d8,glow:1.2,a:.9,s:.18,sp:2.4,t:.8});break;case`spill`:t.ring(n(e.c%28),-(e.c/28|0),.8,0xffb340,2.2)}}update(e,t){let n=this.sim,r=this.st,i=n.P;this.t+=e,ty.value+=e,this.slow<1&&(this.slow=Math.min(1,this.slow+t*2.2));for(let[t,r]of this.actors)if(r===i&&i.digSoil||r!==i&&r.digSoil||r===n.friend&&n.soil[n.idx(r.tx,r.ty)]){this.soil.carve(r.x,r.y);let t=Math.min(1,e*9);Math.random()<t&&this.fx.burst(1,S4(r.x)+(r.fx||0)*.4,-r.y-(r.fy||0)*.4,.15,{c:C4[r.digSoil||1],a:.3,s:.3,g:2})}this.soil.update(e);let a=this.decor.update();if(a)for(let[e,t]of a)this.fx.clods(5,S4(e%28),-(e/28|0),.2,{carrot:0xe07a24,beet:9051973,crystal:0xffb040,brick:0xb5532f,shard:0xc9724a,ember:0xff7a2a,fish:0xe6d8ba,femur:0xe9dcc0,skull:0xe9dcc0}[t]||0x9b948b,{s:.11,up:6});this.thumpT>0&&(this.thumpT-=e);for(let[t,r]of this.actors){let a=r.rx??r.x,o=r.ry??r.y,s=r===i||r===n.friend,c=!s,l=a-t.px,u=o-t.py;Math.abs(l)>5&&(l=0);let d=Math.hypot(l,u),f=d>e*.8;t.px=a,t.py=o;let p=Math.abs(r.fy)>0&&(r.dx===0||r.fx===0),m=r.digSoil,h=r.fy?r.fy<0?.85*(t.side||1):.35*(t.side||1):r.fx>0?1.12:-1.12;if(r.fx&&(t.side=r.fx),!f&&s&&!n.D.x&&i.pumping<=0&&!p&&(h*=.6),t.set(`walk`,+!!f),t.set(`climb`,p&&f&&r.fy<0?1:0),t.set(`dig`,m&&f||r===i&&this.thumpT>0?1:0),r===i){t.set(`pump`,+(i.pumping>0));let e=n.state===`caught`;t.set(`flat`,e&&this.by===`rock`?1:0),t.set(`sad`,+!!e),t.set(`sit`,+!!e),t.set(`joy`,+(n.state===`done`&&n.result===`won`));let r=n.rocks.some(e=>e.st===`held`);t.set(`climb`,r?1:t.want.climb),n.state===`done`&&n.result===`won`&&(h=0),t.root.visible=!(i.inv>0&&n.state===`play`&&(this.t*12|0)%3==0)}if(c){let e=r.st===`flee`;t.set(`puff`,r.st===`puff`?r.puff*.17:r.st===`float`?.75:0),t.set(`fear`,e||r.st===`float`?1:0),t.set(`flat`,+(r.st===`flat`)),t.set(`daze`,+(r.st===`daze`||r.stuck>0)),t.set(`joy`,r.friend&&r.line>=0&&!f?1:(r.st,0)),t.set(`sleep`,+(r.st===`wait`)),(r.st===`wait`||r.st===`puff`||r.st===`daze`)&&(h=.3*(t.side||1)),t.root.visible=r.st!==`gone`&&r.st!==`away`,n.power>0&&e?t.flash(n.power<1.6&&(this.t*9|0)%2?.1:.8):t.flash(0)}t.yaw=T4(t.yaw,h,13,e),t.root.rotation.y=t.yaw;let g=r.st===`float`?.4:r.st===`flat`?-.1:r.y<.5?-.62:-.2;if(r.pose)for(let e in r.pose)t.set(e,r.pose[e]);r.turn!=null&&(t.yaw=T4(t.yaw,r.turn,9,e)),t.root.rotation.y=t.yaw,t.root.position.set(S4(a),-o-.46+(r.lift||0)+(r.st===`float`?.1:0),w4(t.root.position.z,g,10,e)),t.update(e,d)}this.actors.forEach(([e,t],n)=>{let r=this.blobs[n];if(r.visible=e.root.visible&&t.st!==`float`&&yv(`ao`,this.st.q)>0,!r.visible)return;r.position.set(e.root.position.x,-(t.ry??t.y)-.47,e.root.position.z+.02);let i=t.st===`flat`?1.25:1;r.scale.set(.95*i,1,.7*i)});for(let t of n.rocks){let n=this.rocks[t.id];if(t.st===`gone`){n.visible=!1;continue}let r=t.st===`wobble`||t.st===`held`;n.position.x=S4(t.rx??t.x)+(r?Math.sin(this.t*48)*(t.warn?.07:.04):0),n.position.y=-(t.ry??t.y)+(t.st===`held`?.06+Math.sin(this.t*30)*.02:0),t.st!==`rest`&&(n.position.z=w4(n.position.z,-.5,9,e)),t.st===`roll`?n.rotation.z-=t.dir*e*17:r&&(n.rotation.z=Math.sin(this.t*37)*.07)}let o=this.dark?1:.42;this.beads.update(n.beads,28,n.soil,this.t,e,o);let s=0,c=this.glows.geometry.attributes.aP,l=(e,t,n,r)=>{s<40&&c.setXYZW(s++,e,t,n,r)};for(let[e,t]of this.suns)n.suns.has(e)?(t.rotation.y=this.t*1.6,t.rotation.x=Math.sin(this.t)*.4,t.scale.setScalar(1+Math.sin(this.t*4)*.08),l(t.position.x,t.position.y,.35,.85+Math.sin(this.t*4)*.12)):t.visible=!1;for(let[e,t]of this.lamps){let r=Math.max(0,n.nookT.get(e))/6;t.userData.glass.material.emissiveIntensity=3.4*r*(.85+.15*Math.sin(this.t*13+e)),r>0&&l(t.position.x,t.position.y,-.4,.3+.45*r)}if(this.relic?.visible){this.relic.rotation.y=this.t;let e=Math.hypot(i.x-n.relic%28,i.y-(n.relic/28|0));l(this.relic.position.x,this.relic.position.y,.3,e<6?.5:.16+.12*Math.sin(this.t*2))}if(this.keep.visible=!!n.keep,n.keep){let e=n.keep.c;this.keep.position.set(S4(e%28),-(e/28|0)+Math.abs(Math.sin(this.t*4))*.14,-.35),this.keep.rotation.y=this.t*2,n.keep.t<3&&(this.keep.visible=(this.t*8|0)%2==0),l(this.keep.position.x,this.keep.position.y,0,.6)}i&&n.state!==`done`&&l(S4(i.x),-i.y,.15,this.dark?.12:.3),this.glows.geometry.instanceCount=s,c.needsUpdate=!0;for(let t of n.vents)if(t.on){let n=t.on===2?5:1;for(let r=0;r<n;r++)if(Math.random()<e*60){let e=Math.random()*(t.on===2?t.cells.length:1);this.fx.puff(S4(t.x+t.dx*(e+.3))+(Math.random()-.5)*.3,-(t.y+t.dy*(e+.3))+(Math.random()-.5)*.4,-.3+Math.random()*.4,{c:0xf2f4fb,a:t.on===2?.5:.3,s:t.on===2?.5:.16,vx:t.dx*(t.on===2?9:2),vy:-t.dy*(t.on===2?9:2),gr:1.4,t:.45})}}n.moles.forEach((t,r)=>{let[i,a]=this.marks[r],o=!!this.o.marks&&!t.friend&&(t.st===`hunt`||t.st===`wait`)&&n.state!==`done`;if(i.visible=o,a.visible=o&&t.goal!=null&&t.st===`hunt`&&Math.abs(t.goal%28-t.x)+Math.abs((t.goal/28|0)-t.y)>1.5,!o)return;let s=t.lure?6:t.kind===`pip`&&t.sprint>0?7:n3[t.k.mark];i.material.map.offset.x=s/8,i.position.set(S4(t.x),-t.y+.86+(t.lure?Math.abs(Math.sin(this.t*9))*.12:0),.4),i.material.opacity=n.phase===`rest`&&!t.lure?.5:.95,a.visible&&(a.position.x=w4(a.position.x,S4(t.goal%28),14,e),a.position.y=w4(a.position.y,-(t.goal/28|0),14,e),a.position.z=.25,a.material.opacity=.35+.25*Math.sin(this.t*6+r))});let u=i.pumping>0&&i.pumpOn;if(this.hose.visible=!!u,u){let e=S4(i.x),t=-i.y-.12,n=S4(u.x),r=-u.y-.05,a=Math.hypot(n-e,r-t);this.hose.position.set((e+n)/2,(t+r)/2+Math.sin(this.t*40)*.015,-.3),this.hose.scale.set(1,Math.max(.1,a),1),this.hose.rotation.z=Math.atan2(r-t,n-e)-Math.PI/2}{let e=null;if(this.o.marks){for(let t of n.rocks)if(t.st===`rest`&&t.cx===i.cx&&i.cy>t.cy&&i.cy-t.cy<4||t.st===`held`||t.st===`wobble`){e=t;break}}if(this.plumb.visible=!!e,e){let t=e.cy+1;for(;t<n.H&&(n.soil[e.cx+t*28]===0||t===e.cy+1);)t++;let r=t-e.cy-.5;this.plumb.position.set(S4(e.cx),-(e.cy+.5)-r/2+.25,.3),this.plumb.scale.y=r,this.plumb.material.uniforms.n.value=r}}if(this.ghost&&this.o.ghost){let t=this.o.ghost,r=Math.min(t.length-2,(n.stats.t*10|0)*2);this.ghost.root.visible=r<t.length-2;let i=n.stats.t*10%1,a=t[r]+(t[r+2]-t[r]||0)*(Math.abs(t[r+2]-t[r])>5?0:i),o=t[r+1]+(t[r+3]-t[r+1]||0)*i,s=Math.hypot(a-(this.gx||a),o-(this.gy||o));Math.abs(a-this.gx)>.01&&(this.ghost.root.rotation.y=a>this.gx?1.1:-1.1),this.gx=a,this.gy=o,this.ghost.root.position.set(S4(a),-o-.46,-.3),this.ghost.set(`walk`,+(s>0)),this.ghost.update(e,s)}this.gold=w4(this.gold,n.power>0?n.power<1.6?.75+.25*Math.sin(this.t*18):1:0,n.power>0?5:7,t),ry.value=this.gold<.004?0:this.gold,r.F.gold.value=ry.value*([1,.65,.35][U.flash]??1),r.F.t.value=this.t%10,r.F.dim.value=w4(r.F.dim.value,n.state===`done`&&n.result===`lost`?.8:0,3,t);let d=S4(i.rx??i.x),f=-(i.ry??i.y),p=.93+.07*Math.sin(this.t*17)*Math.sin(this.t*7.3);this.lamp.position.set(d+(i.fx||0)*.4,f+.6,1.05),this.key.position.set(d,f+.6,3),this.lamp.intensity=(this.dark?9:this.L.moon?10:2.4)*p,ny.value.set(d,f,0,this.dark?p:.12),this.L.storm&&(this.boltT=(this.boltT??5)-e,this.boltT<=0&&(this.boltT=6+Math.random()*8,this.flash=[1,.45,.12][U.flash]??1,this.onBolt?.())),this.flash=w4(this.flash,0,5,e),this.scenery.userData.sky.material.uniforms.flash.value=this.flash*.5,this.sun.intensity=this.L.sunI*this.fade*(1+this.gold*.5)+this.flash*1.6,this.fx.update(e,r.ph/(2*Math.tan(r.cam.fov*Math.PI/360)));let m=r.ph/(2*Math.tan(r.cam.fov*Math.PI/360));this.wx.material.uniforms.px.value=m,this.rain&&(this.rain.material.uniforms.px.value=m),this.camera(t)}camera(e){let t=this.sim,n=this.st,r=n.cam,i=t.P,a=15*Math.PI/180,o=r.aspect,s=Math.min(n.w,n.h)<520,c=this.o.pad||{l:0,t:0},l=this.o.close?58:s?23:15,u=Math.min(t.H+3.4,22.9),d=29.2/(1-c.l),f=Math.max(u/(1-c.t),d/o),p=Math.min(f,n.h/l)/this.zoom;this.o.fit&&(p=Math.max(p,f));let m=p*o,h=p/2/Math.tan(r.fov*Math.PI/360),g=m*(1-c.l),_=p*(1-c.t),v=Math.max(0,(29.2-g)/2),y=Math.max(-v,Math.min(v,S4(i.rx??i.x)+(i.fx||0)*Math.min(3,g*.16))),b=-(t.H-.5)-.5,x=2.9-_/2,S=b+_/2,C=-(i.ry??i.y)-(i.fy||0)*Math.min(3,_*.16);C=x<S?(x+S)/2+(2.9-b,0):Math.max(S,Math.min(x,C)),_>=2.9-b&&(C=(2.9+b)/2);let w=this.first?1e3:3.2;if(this.first=!1,this.cx=w4(this.cx,y,w,e),this.cy=w4(this.cy,C,w,e),this.camO){let e=this.camO;p=e[2],m=p*o,h=p/2/Math.tan(r.fov*Math.PI/360),this.cx=e[0],this.cy=e[1]}let T=this.cx-m*c.l/2,E=this.cy+p*c.t/2;this.shake=w4(this.shake,0,7,e);let D=this.shake*.35,ee=Math.sin(this.t*71)*D,O=Math.cos(this.t*83)*D;if(r.position.set(T+ee,E+Math.sin(a)*h+O,Math.cos(a)*h),r.lookAt(T+ee,E+O,0),r.near=h*.3,r.far=h+120,this.scene.fog){let e=[.6,1,1.5][U.view]??1,t=[0,1,.6][U.fog]??1;this.scene.fog.near=t?h+5*t:1e4,this.scene.fog.far=t?h+(this.L.storm?45:78)*e*t:2e4,r.far=h+120*e}r.updateProjectionMatrix(),function(e,t,n,r,i){let a=-.75*n*r/((r-n)*t*t)*16777216;for(let e of Object.values(q))e.polygonOffset=!0,e.polygonOffsetFactor=0,e.polygonOffsetUnits=a;for(let t of e)for(let e of t.mats)e.polygonOffset=!0,e.polygonOffsetFactor=0,e.polygonOffsetUnits=a}(this.rigs||=[...this.actors.map(e=>e[0]),...this.ghost?[this.ghost]:[]],h,r.near,r.far,.75),this.sun.target.position.set(this.cx*.5,this.cy,-1),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,40);let k=this.sun.shadow.camera,te=Math.min(22,Math.max(12,p*.62));k.top!==te&&(k.top=te,k.bottom=-te,k.updateProjectionMatrix())}},a3=(e,t={})=>({id:`s`,name:`scene`,place:e,rows:13,lap:1,time:999,start:[6,0],rocks:[],beads:[],nooks:[],strata:[[0,[`loam`,`clay`,`shale`,`amber`,`basalt`][e]]],ops:[[`t`,3,3,24,3],[`r`,`loam`,0,1,1,1]],...t}),o3=(e,t={})=>a3(e,{start:[5,6],ops:[[`r`,0,4,3,20,4]],...t}),s3={intro:{len:15,level:a3(0),cam:[[0,-9,-.2,6],[4.6,-4,.35,6.2],[6.4,-3.6,-1.5,6.8],[9.5,-1,-2.4,7.4]],cast:{hob:[2,0],nettle:[23,3],bramble:[24,3]},acts:[[0,`hob`,`go`,9,0,2.6],[2.8,`hob`,`icon`,`map`,1.5],[4.4,`hob`,`icon`,`lake`,1.6],[4.4,`hob`,`pose`,{joy:1}],[5.9,`hob`,`pose`,{}],[6,`hob`,`go`,9,3,2.1],[8.2,`hob`,`pose`,{joy:1}],[8.2,`fx`,`gem`,9.6,3],[8.2,`snd`,`vein`],[8.6,`nettle`,`go`,13,3,2.6],[8.9,`bramble`,`go`,14.4,3,2.6],[9.8,`hob`,`pose`,{}],[10,`hob`,`face`,1],[11,`nettle`,`icon`,`bang`,1.2],[11,`snd`,`alarm`],[11.3,`hob`,`icon`,`bang`,1],[11.9,`hob`,`go`,3,3,2.4],[12.3,`nettle`,`go`,6,3,2.6],[12.5,`bramble`,`go`,7.6,3,2.6]]},nap:{len:8.5,level:o3(0),cam:[[0,-1,-4.7,5],[4,1,-4.7,4.6]],cast:{hob:[6,6],pip:[16,6]},acts:[[0,`pip`,`pose`,{sleep:1,sit:1}],[0,`pip`,`icon`,`zzz`,3],[.2,`hob`,`go`,14,6,3.6],[4.1,`hob`,`pose`,{dig:1}],[4.3,`snd`,`thump`],[4.3,`fx`,`ring`,14,6],[4.6,`hob`,`pose`,{}],[4.7,`pip`,`pose`,{fear:1}],[4.7,`pip`,`icon`,`bang`,1.2],[5.3,`pip`,`pose`,{}],[5.3,`pip`,`go`,23,6,1.6],[6.4,`hob`,`icon`,`note`,1.6],[6.4,`hob`,`pose`,{joy:1}]]},theft:{len:12,level:o3(1),cam:[[0,-4,-4.6,5.4],[5,-1,-4.6,5.4],[8,4,-4.6,6]],cast:{hob:[7,6],nettle:[21,6],bramble:[22.5,6]},props:{map:[`map`,7.9,5.6]},acts:[[0,`hob`,`icon`,`lake`,2],[1,`nettle`,`go`,9.3,6,3],[1.2,`bramble`,`go`,10.8,6,3.1],[3.4,`hob`,`icon`,`q`,1],[4.4,`nettle`,`pose`,{dig:1}],[4.6,`map`,`follow`,`nettle`],[4.6,`snd`,`lured`],[4.9,`nettle`,`pose`,{}],[5,`nettle`,`go`,22,6,3],[5.1,`bramble`,`go`,23,6,2.9],[5.2,`hob`,`icon`,`bang`,1.2],[5.2,`hob`,`pose`,{fear:1}],[6,`hob`,`pose`,{}],[6.2,`hob`,`go`,18,6,3.4],[10,`hob`,`pose`,{sad:1}],[10,`hob`,`icon`,`broken`,1.8]]},tea:{len:8.5,level:o3(1),cam:[[0,-2,-4.7,4.6],[5,-1,-4.7,4]],cast:{hob:[5,6],posy:[12.6,6]},acts:[[0,`posy`,`face`,-1],[0,`hob`,`go`,11,6,2.6],[2.6,`posy`,`icon`,`tea`,2],[2.9,`hob`,`pose`,{sit:1}],[2.9,`posy`,`pose`,{sit:1}],[4.8,`hob`,`icon`,`heart`,2],[6,`hob`,`pose`,{joy:1}],[6,`posy`,`pose`,{joy:1}],[6,`snd`,`join`]]},torn:{len:12,level:o3(2,{rocks:[[`boulder`,15,1]],ops:[[`r`,0,4,3,20,4]]}),cam:[[0,1,-4.6,6],[5,2,-4.6,5.4],[8,0,-5,4.4]],cast:{hob:[5,6],nettle:[13,6]},props:{map:[`map`,13.5,5.6]},acts:[[0,`map`,`follow`,`nettle`],[.2,`nettle`,`go`,15.6,6,2],[.6,`hob`,`go`,11.6,6,2.6],[2.8,`nettle`,`icon`,`q`,1.2],[3.4,`snd`,`wobble`],[3.6,`map`,`stay`,15,6.1],[3.7,`nettle`,`pose`,{fear:1}],[3.8,`nettle`,`go`,20,6,1.1],[4.4,`rock`,`drop`,0,6],[5,`map`,`tear`],[5.4,`hob`,`icon`,`bang`,1],[6.4,`hob`,`go`,14,6,1.4],[8,`hob`,`pose`,{sad:1,sit:1}],[8.4,`hob`,`icon`,`broken`,2.4]]},bone:{len:8.5,level:o3(2),cam:[[0,0,-4.7,5],[5,1,-4.7,4.2]],cast:{hob:[6,6],truffle:[15.5,6]},props:{b:[`bone`,6.6,5.7]},acts:[[0,`truffle`,`icon`,`bone`,2],[0,`truffle`,`pose`,{sad:1}],[0,`b`,`follow`,`hob`],[.4,`hob`,`go`,13.6,6,3],[3.8,`b`,`follow`,`truffle`],[3.8,`snd`,`keep`],[4,`truffle`,`pose`,{joy:1}],[4.4,`truffle`,`icon`,`heart`,2],[5,`hob`,`pose`,{joy:1}]]},cold:{len:14,level:o3(2,{dark:5}),cam:[[0,4,-4.7,5.4],[6,2,-4.7,6.4],[10,2.6,-4.7,5]],cast:{hob:[6,6],nettle:[16,6],pip:[17.3,6],bramble:[18.7,6],truffle:[20.2,6]},props:{l:[`lamp`,6.8,6]},acts:[[0,`l`,`follow`,`hob`],[0,`all`,`pose`,{fear:.6,sit:1}],[.5,`nettle`,`icon`,`cold`,2],[2.6,`pip`,`icon`,`cold`,2],[.6,`hob`,`go`,12,6,3.6],[4.6,`bramble`,`icon`,`lake`,2.2],[5.4,`hob`,`icon`,`q`,1.4],[7.2,`hob`,`icon`,`heart`,1.6],[8,`hob`,`go`,14.4,6,1],[9.2,`l`,`stay`,15.1,6.1],[9.2,`snd`,`vein`],[9.8,`all`,`pose`,{}],[10.2,`all`,`pose`,{joy:1}],[10.6,`nettle`,`icon`,`heart`,2.4]]},warm:{len:8,level:o3(3,{dark:6}),cam:[[0,1,-4.7,4.8],[5,1,-4.7,4]],cast:{hob:[8,6],cinder:[15.6,6]},props:{l:[`lamp`,14.4,6.1]},acts:[[0,`cinder`,`pose`,{sit:1}],[0,`hob`,`go`,13,6,2],[2.4,`hob`,`pose`,{sit:1}],[2.8,`cinder`,`icon`,`note`,2.4],[4.8,`hob`,`icon`,`heart`,2]]},dark:{len:14,level:o3(3,{dark:3.4}),cam:[[0,0,-4.7,5],[7,1,-4.7,5],[10,.6,-4.8,3.9]],cast:{hob:[7,6],posy:[23,6]},props:{l:[`lamp`,23,6]},acts:[[0,`l`,`follow`,`posy`],[0,`hob`,`go`,12,6,3],[3,`lamp`,`flick`],[3,`snd`,`nookout`],[3.6,`lamp`,`off`],[4,`hob`,`icon`,`q`,1.2],[5.2,`hob`,`pose`,{sad:1,sit:1}],[6,`posy`,`go`,14.4,6,3.4],[9.4,`hob`,`pose`,{sad:0,sit:1}],[9.6,`posy`,`icon`,`heart`,2],[10.4,`l`,`stay`,13.3,6.1],[10.6,`lamp`,`on`],[10.6,`snd`,`powerend`],[11,`hob`,`pose`,{joy:1}],[11,`posy`,`pose`,{joy:1}]]},guide:{len:8,level:o3(4),cam:[[0,1,-4.7,5],[5,3,-4.7,5]],cast:{hob:[9,6],burdock:[14.6,6]},acts:[[0,`burdock`,`face`,-1],[.4,`hob`,`go`,12.6,6,1.5],[2,`burdock`,`icon`,`lake`,1.8],[4,`burdock`,`icon`,`arrow`,1.6],[4.4,`burdock`,`go`,22,6,2.6],[4.9,`hob`,`pose`,{joy:1}],[5.6,`hob`,`pose`,{}],[5.6,`hob`,`go`,20,6,2.4]]},lake:{len:24,level:o3(3,{rows:15,lake:1,ops:[[`r`,0,3,2,22,7],[`e`,`amber`,25,7,1,1]],start:[4,7],strata:[[0,`basalt`],[5,`amber`]]}),cam:[[0,-8,-5.8,4.6],[4,-5,-5.2,7],[9,1,-4.6,9.6],[16,0,-4.7,8],[21,0,-4.4,10.5]],cast:{hob:[3,7],posy:[2.4,7],nettle:[1.6,7],bramble:[1.2,7],truffle:[.8,7],pip:[.6,7],cinder:[.4,7],burdock:[.2,7]},acts:[[0,`lamp`,`on`],[.4,`hob`,`go`,7.4,7,3],[3.6,`hob`,`icon`,`bang`,1.2],[4.2,`snd`,`relic`],[4.2,`lake`,`rise`],[5.6,`hob`,`pose`,{joy:1}],[6,`hob`,`icon`,`lake`,2.4],[8.6,`hob`,`pose`,{}],[9,`hob`,`face`,-1],[9.4,`posy`,`go`,9,7,2.6],[9.6,`pip`,`go`,20.5,7,4.4],[10,`nettle`,`go`,18.6,7,4],[10.4,`bramble`,`go`,16.8,7,3.8],[10.8,`cinder`,`go`,14.9,7,3.6],[11.2,`truffle`,`go`,13,7,3.4],[11.8,`burdock`,`go`,11,7,3.4],[15,`all`,`pose`,{joy:1}],[15,`snd`,`clear`],[15.4,`nettle`,`icon`,`heart`,3],[15.8,`pip`,`icon`,`heart`,3],[16.2,`truffle`,`icon`,`heart`,3],[17,`hob`,`icon`,`heart`,3],[17,`hob`,`pose`,{joy:1}],[17.4,`posy`,`icon`,`heart`,3],[19,`all`,`pose`,{sit:1}],[19,`hob`,`pose`,{sit:1}]]}},c3={g1:`intro`,g5:`nap`,c1:`theft`,c5:`tea`,f1:`torn`,f5:`bone`,a1:`cold`,a5:`warm`,h1:`dark`,h5:`guide`,lap:`lake`},l3=e=>e-13.5,u3,d3=[`map`,`lake`,`heart`,`bang`,`q`,`cold`,`zzz`,`broken`,`arrow`,`tea`,`bone`,`note`],f3=class{constructor(e,t,n){let r=this.d=s3[t];this.id=t;let i=structuredClone(r.level),a=r.cast;i.start=[Math.round(a.hob[0]),a.hob[1]],i.moles=Object.keys(a).filter(e=>e!==`hob`&&e!==`posy`).map(e=>[e,5,3]),a.posy&&(i.friend=[6,3]);let o=this.s=new p2(i,{seed:3});o.state=`scene`,this.v=new i3(e,o,{...n,marks:0,flags:[0,0],fit:0,seed:4}),this.A={hob:o.P},o.P.inv=0;for(let e of o.moles)this.A[e.kind]=e,e.st=`hunt`,e.line=0;a.posy&&(this.A.posy=o.friend);for(let e in a){let t=this.A[e],[n,r]=a[e];Object.assign(t,{x:n,y:r,cx:n,cy:r,tx:Math.round(n),ty:r,fx:e===`hob`?1:-1,fy:0,dx:0,dy:0,pose:{}})}for(let[e,t]of this.v.actors)e.px=t.x,e.py=t.y;this.P={};for(let e in r.props||{}){let[t,n,i]=r.props[e],a;if(t===`lamp`){a=T2(),a.scale.setScalar(1.3);let e=new bf(0xffb85a,9,7,1.4);e.position.z=.7,a.add(e)}else if(t===`map`){a=new mi;for(let e of[-1,1]){let t=new V(new bu(.38,.52),new sd({color:0xe8d3a2,side:2,roughness:.9,emissive:0xe8d3a2,emissiveIntensity:.12}));t.position.x=e*.19,t.rotation.y=-e*.3,a.add(t);let n=new V(new bu(.2,.06),new Ts({color:e<0?9067052:0xf0643c}));n.position.set(e*.19,e*.06,.03),n.rotation.y=-e*.3,a.add(n)}}else a=new V(new yl(.07,.4,6,12),new sd({color:0xeadfc4})),a.rotation.z=1;this.v.G.add(a),this.P[e]={g:a,x:n,y:i,kind:t}}if(this.t=0,this.i=0,this.moves=[],this.ic=[],this.lampK=1,this.acts=[...r.acts].sort((e,t)=>e[0]-t[0]),this.lk=0,i.lake){let e=this.lake=new V(new bu(23,1.6,1,1),new ad({transparent:!0,uniforms:{t:ty,k:{value:0}},vertexShader:`varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${ly}uniform float t,k;varying vec2 p;void main(){float top=-7.26+.05*sin(p.x*2.+t*1.5)+.03*sin(p.x*5.-t*2.2);float d=top-p.y;if(d<0.)discard;float c=fbm(vec2(p.x*.7+fbm(p*1.3+t*.2)*1.5,p.y*1.6-t*.1));float ca=pow(1.-abs(2.*vn(vec2(p.x*1.6+t*.3,p.y*3.+t*.2))-1.),5.);vec3 q=mix(vec3(1.5,.62,.08),vec3(.55,.13,.01),smoothstep(0.,1.6,d));q*=.7+.7*c;q+=vec3(1.2,.6,.15)*ca*.16+vec3(1.5,.9,.35)*smoothstep(.06,0.,d);gl_FragColor=vec4(q*(.05+k)*.62,.93);}`}));e.position.set(0,-7.8,.16),e.renderOrder=3,this.v.G.add(e),this.warm=new bf(0xffa53a,0,26,1.1),this.warm.position.set(0,-6,1.4),this.v.G.add(this.warm)}this.camAt(0),this.onSound=null}icon(e,t,n){let r=function(){if(u3)return u3;let e=document.createElement(`canvas`);e.width=1920,e.height=160;let t=e.getContext(`2d`);t.lineCap=t.lineJoin=`round`;let n=(...e)=>{t.beginPath(),t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1])},r=(e,n=0,r=0)=>{t.beginPath(),t.moveTo(n,r+26*e),t.bezierCurveTo(n-46*e,r-6*e,n-22*e,r-38*e,n,r-14*e),t.bezierCurveTo(n+22*e,r-38*e,n+46*e,r-6*e,n,r+26*e),t.fill()};return[()=>{t.fillStyle=`#e8d3a2`,t.fillRect(-40,-30,80,60),t.strokeStyle=`#8a5a2c`,t.lineWidth=5,t.setLineDash([9,8]),n(-30,18,-12,-6,8,10,26,-14),t.stroke(),t.setLineDash([]),t.strokeStyle=`#F0643C`,t.lineWidth=8,n(18,-22,34,-6),t.stroke(),n(34,-22,18,-6),t.stroke()},()=>{t.fillStyle=`#E5AC3F`,t.beginPath(),t.ellipse(0,14,44,17,0,0,7),t.fill(),t.strokeStyle=`#FFF4DC`,t.lineWidth=5;for(let[e,r,i]of[[-14,9,14],[12,17,16],[-8,23,10]])n(e-i,r,e+i,r),t.stroke();t.strokeStyle=`#F0643C`,t.lineWidth=6;for(let e of[-22,0,22])t.beginPath(),t.moveTo(e,-8),t.bezierCurveTo(e-9,-18,e+9,-26,e,-38),t.stroke()},()=>{t.fillStyle=`#F0643C`,r(1.15)},()=>{t.strokeStyle=`#F0643C`,t.lineWidth=16,n(0,-34,0,8),t.stroke(),t.fillStyle=`#F0643C`,t.beginPath(),t.arc(0,32,9,0,7),t.fill()},()=>{t.strokeStyle=`#4A2F20`,t.lineWidth=12,t.beginPath(),t.arc(0,-16,18,Math.PI,.6),t.quadraticCurveTo(2,4,0,14),t.stroke(),t.fillStyle=`#4A2F20`,t.beginPath(),t.arc(0,34,8,0,7),t.fill()},()=>{t.strokeStyle=`#4f8fb8`,t.lineWidth=8;for(let e=0;e<3;e++)t.save(),t.rotate(e*Math.PI/3),n(0,-38,0,38),t.stroke(),n(-10,-30,0,-20,10,-30),t.stroke(),n(-10,30,0,20,10,30),t.stroke(),t.restore()},()=>{t.fillStyle=`#4A2F20`,t.font=`700 52px sans-serif`,t.textAlign=`center`,t.strokeStyle=`#4A2F20`,t.lineWidth=8;for(let[e,r,i]of[[-24,20,11],[2,-2,14],[28,-26,17]])n(e-i,r-i,e+i,r-i,e-i,r+i,e+i,r+i),t.stroke()},()=>{t.fillStyle=`#e8d3a2`,n(-42,-28,-4,-28,-12,-8,2,6,-8,28,-42,28),t.fill(),n(42,-28,8,-28,0,-8,14,6,4,28,42,28),t.fill(),t.strokeStyle=`#8a5a2c`,t.lineWidth=4,n(-34,14,-16,-10),t.stroke(),n(20,14,34,-12),t.stroke()},()=>{t.strokeStyle=`#4f8a3a`,t.lineWidth=14,n(-34,0,30,0),t.stroke(),n(8,-24,32,0,8,24),t.stroke()},()=>{t.fillStyle=`#c9724a`,t.beginPath(),t.moveTo(-28,-10),t.lineTo(22,-10),t.quadraticCurveTo(22,30,-3,30),t.quadraticCurveTo(-28,30,-28,-10),t.fill(),t.strokeStyle=`#c9724a`,t.lineWidth=8,t.beginPath(),t.arc(24,6,12,-1.4,1.6),t.stroke(),t.strokeStyle=`#8a7a6a`,t.lineWidth=5;for(let e of[-14,4])t.beginPath(),t.moveTo(e,-18),t.bezierCurveTo(e-8,-26,e+8,-32,e,-42),t.stroke()},()=>{t.fillStyle=`#d9c39a`,t.strokeStyle=`#8a6a40`,t.lineWidth=3,t.save(),t.rotate(.6),t.fillRect(-26,-7,52,14);for(let[e,n]of[[-30,-9],[-30,9],[30,-9],[30,9]])t.beginPath(),t.arc(e,n,11,0,7),t.fill();t.restore()},()=>{t.fillStyle=`#4A2F20`,t.strokeStyle=`#4A2F20`,t.lineWidth=7;for(let[e,n]of[[-18,24],[20,16]])t.beginPath(),t.ellipse(e,n,12,9,-.4,0,7),t.fill();n(-8,22,-8,-28,30,-36,30,14),t.stroke()}].forEach((e,n)=>{t.save(),t.translate(n*160+80,70),t.fillStyle=`#FFF4DC`,t.strokeStyle=`#4A2F20`,t.lineWidth=6,t.beginPath(),t.ellipse(0,0,70,62,0,0,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-10,58),t.lineTo(0,86),t.lineTo(16,56),t.fill(),t.stroke(),t.beginPath(),t.ellipse(0,0,66,58,0,0,7),t.fill(),t.scale(.92,.92),e(),t.restore()}),u3=new ml(e),u3.colorSpace=vt,u3.anisotropy=4,u3}().clone();r.repeat.set(1/d3.length,1),r.offset.x=d3.indexOf(t)/d3.length,r.needsUpdate=!0;let i=new vs(new is({map:r,transparent:!0,depthTest:!1}));i.renderOrder=20,this.v.G.add(i),this.ic.push({s:i,a:this.A[e],t:0,d:n})}camAt(e){let t=this.d.cam,n=0;for(;n<t.length-1&&t[n+1][0]<=e;)n++;let r=t[n],i=t[Math.min(t.length-1,n+1)];this.cam||r.slice(1);let a=i[0]-r[0],o=Math.max(0,a-2.6),s=a>0?(e=>e<0?0:e>1?1:e*e*(3-2*e))((e-r[0]-o)/Math.max(.01,a-o)):0,c=this.v.st.cam.aspect,l=c<1.2?1.2/c:1;this.v.camO=[1,2,3].map(e=>(r[e]+(i[e]-r[e])*s)*(e===3?Math.min(1.9,l):1))}update(e,t){this.t+=e;let n=this.s,r=this.v;for(;this.i<this.acts.length&&this.acts[this.i][0]<=this.t;){let[,e,t,i,a,o]=this.acts[this.i++],s=e===`all`?n.moles:[this.A[e]];if(e===`snd`)this.onSound?.(t);else if(e===`fx`)t===`gem`?r.event({type:`relic`,x:i,y:a}):r.event({type:`ring`,x:i,y:a,r:9});else if(e===`lamp`)this.lampM=t;else if(e===`lake`)this.rise=1;else if(e===`rock`){let e=n.rocks[i];e.st=`fall`,e.to=a,this.fall=e}else if(this.P[e]){let n=this.P[e];t===`follow`?n.f=this.A[i]:t===`stay`?(n.f=null,n.x=i,n.y=a):t===`tear`&&(n.torn=1)}else for(let n of s)t===`go`?this.moves.push({q:n,x0:n.x,y0:n.y,x:i,y:a,t:0,d:o}):t===`pose`?n.pose={joy:0,sad:0,sit:0,fear:0,sleep:0,dig:0,...i}:t===`face`?n.fx=i:t===`icon`&&this.icon(e,i,a)}for(let e of Object.values(this.A))e.dx=e.dy=0,e.digSoil=0;if(this.moves=this.moves.filter(t=>{t.t+=e;let i=Math.min(1,t.t/t.d),a=t.q;a.x=t.x0+(t.x-t.x0)*i,a.y=t.y0+(t.y-t.y0)*i;let o=t.x-t.x0,s=t.y-t.y0;Math.abs(o)>Math.abs(s)?(a.fx=a.dx=Math.sign(o),a.fy=0):a.fy=a.dy=Math.sign(s),a.cx=Math.round(a.x),a.cy=Math.round(a.y),a.tx=a.cx,a.ty=a.cy;let c=n.idx(Math.round(a.x),Math.round(a.y+Math.sign(s)*.4));if(c>=0&&n.soil[c]){let e=n.soil[c];r.event({type:`dig`,x:c%28,y:c/28|0,soil:e,c}),this.onSound?.([``,`loam`,`gravel`,`clay`,`shale`,`amber`,`basalt`][e]||`loam`),n.open(c,e)}return s&&a===n.P&&(a.digSoil=G.loam),i>=1?(a.fy=0,!1):!0}),this.fall){let t=this.fall;t.vy+=34*e,t.y+=t.vy*e,t.y>=t.to&&(t.y=t.to,t.st=`rest`,r.event({type:`land`,r:{cx:t.x,cy:t.to}}),this.onSound?.(`land`),this.fall=null)}r.dark=Math.max(r.dark,0),this.lampK+=((this.lampM===`off`?.06:this.lampM===`flick`?.3+.7*Math.random():1)-this.lampK)*Math.min(1,e*6),this.camAt(this.t),r.update(e,t),r.lamp.intensity*=this.lampK*.6,r.key.intensity=(r.dark?5:0)*this.lampK,this.lake&&(this.lk+=((this.rise?1:.04)-this.lk)*Math.min(1,e*.7),this.lake.material.uniforms.k.value=this.lk,this.warm.intensity=this.lk*13,r.soil.u.uGlow.value=.06+this.lk*.22,this.lk>.3&&Math.random()<e*9&&r.fx.puff((Math.random()-.5)*20,-7.2,.3,{c:0xffb84a,glow:1.6,a:.8,s:.1,vy:1.3,gr:0,g:-.4,t:2}));for(let t in this.P){let n=this.P[t],r=n.f;r&&(n.x+=(r.x+(r.fx||1)*.45-n.x)*Math.min(1,e*14),n.y=r.y-.02),n.g.position.set(l3(n.x),-n.y-(n.kind===`lamp`?.22:0),-.05),n.kind===`map`&&!n.torn&&(n.g.rotation.z=Math.sin(this.t*3)*.08),n.torn&&(n.g.rotation.x=-1.1,n.g.position.y=-n.y-.4,n.g.children.forEach((e,t)=>{e.position.x=(t<2?-1:1)*.36,e.rotation.z=t<2?.4:-.5}))}return this.ic=this.ic.filter(t=>{t.t+=e;let n=Math.min(1,t.t*7,(t.d-t.t)*7);if(t.t>=t.d)return t.s.removeFromParent(),t.s.material.dispose(),!1;let i=r.camO[2];return t.s.scale.setScalar(Math.max(.01,n)*Math.min(1.5,i*.24)),t.s.position.set(l3(t.a.x)+i*.07,-t.a.y+.62+i*.11+Math.sin(this.t*4)*.03,.6),!0}),this.t>=this.d.len}dispose(){this.v.dispose()}},X=(e,t,n,r)=>[`o`,e,t,n,r],p3=[{id:`g1`,place:0,name:`First Furrow`,rows:19,par:60,trick:`A stone sits over the busiest tunnel.`,safe:`Pick the rows near the grass.`,greedy:`Dig up under the stone and thump.`,strata:[[0,`loam`]],ops:[[`e`,`gravel`,22,13,3,1],X(9,6,9,4),X(2,13,6,3),X(20,6,5,3),[`t`,13,0,13,6]],start:[13,6],rocks:[[`boulder`,13,8],[`boulder`,5,5],[`boulder`,21,11]],moles:[[`nettle`,5,16],[`pip`,23,6]],beads:[[`h`,3,3,6],[`h`,17,3,6],[`d`,9,12,5,1,1],[`h`,15,15,6],[`v`,27,7,4],[`v`,2,6,4]],suns:[[24,15]]},{id:`g2`,place:0,name:`Root Cellar`,rows:19,par:70,trick:`Moles cannot chew roots, but you can.`,safe:`Slip behind the root walls and pick.`,greedy:`Hold the root gate and drop both stones.`,strata:[[0,`loam`]],ops:[[`l`,`root`,8,3,8,12],[`l`,`root`,19,5,19,14],[`l`,`root`,8,12,4,16],[`l`,`root`,19,5,24,3],X(10,5,7,3),X(2,5,4,5),X(21,7,4,6),X(10,13,7,3),[`t`,13,0,13,5],[`t`,13,8,13,13]],start:[13,5],rocks:[[`boulder`,11,11],[`boulder`,15,11],[`pot`,4,3],[`boulder`,23,15]],moles:[[`nettle`,13,16],[`pip`,2,8]],beads:[[`v`,7,4,7],[`v`,20,6,7],[`h`,11,6,5,1],[`h`,6,16,5],[`h`,16,17,6],[`d`,9,9,3,1,1]],suns:[[12,17]]},{id:`g3`,place:0,name:`Three in a Bed`,rows:19,par:75,trick:`Three stones hang over one long tunnel.`,safe:`Stay high and dig the short rows.`,greedy:`Line the moles up and drop all three.`,strata:[[0,`loam`],[14,`gravel`]],wrap:[12],ops:[[`t`,0,12,27,12],X(4,5,6,3),X(18,5,6,3),[`t`,7,8,7,12],[`t`,21,8,21,12],[`t`,13,0,13,3],X(11,3,5,2)],start:[13,3],rocks:[[`boulder`,10,10],[`boulder`,14,10],[`boulder`,18,10],[`pot`,2,4]],moles:[[`nettle`,4,6],[`bramble`,24,6]],beads:[[`h`,9,9,10],[`h`,2,10,4],[`h`,22,10,4],[`h`,8,15,11,1],[`v`,13,6,2]],suns:[[13,17]]},{id:`g4`,place:0,name:`Wheelbarrow Dip`,rows:19,par:70,rest:1,trick:`A slow valley with one sleepy guard.`,safe:`Walk the dip from side to side.`,greedy:`Tip the barrow stones on the guard.`,relic:[14,17],strata:[[0,`loam`]],ops:[[`t`,3,3,10,10,17,10,24,3],[`t`,3,3,3,0],[`t`,24,3,24,0],X(11,12,5,3),[`t`,13,10,13,12],[`l`,`root`,6,14,6,17],[`l`,`root`,21,14,21,17]],start:[3,3],rocks:[[`boulder`,13,8],[`boulder`,9,5],[`boulder`,18,5]],moles:[[`truffle`,13,15]],beads:[[`d`,4,6,5,1,1],[`d`,23,6,5,-1,1],[`h`,8,3,12,1],[`h`,3,15,3],[`h`,22,15,3]],suns:[[13,5]]},{id:`g5`,place:0,name:`Potting Shed`,rows:19,par:75,trick:`Pots drop the moment you undermine them.`,safe:`Leave the pots be and take the floor.`,greedy:`Run under the shelf with moles behind you.`,strata:[[0,`loam`]],ops:[[`t`,3,7,24,7,24,11,3,11,3,7],[`t`,13,0,13,7],X(6,14,5,2),X(17,14,5,2),[`t`,8,11,8,14],[`t`,19,11,19,14]],start:[13,4],rocks:[[`pot`,5,5],[`pot`,8,5],[`pot`,11,5],[`pot`,16,5],[`pot`,19,5],[`pot`,22,5],[`boulder`,13,9]],moles:[[`nettle`,8,16],[`bramble`,19,16],[`pip`,24,9]],beads:[[`h`,5,9,7],[`h`,15,9,7],[`h`,4,3,7],[`h`,17,3,7],[`v`,14,13,4]],suns:[[13,17]]},{id:`g6`,place:0,name:`Pebble Drain`,rows:19,par:80,trick:`Pebbles pour into any gap you leave.`,safe:`Go round through the quiet loam.`,greedy:`Undercut the drain and bury the way back.`,strata:[[0,`loam`]],ops:[[`r`,`gravel`,11,3,6,11],[`e`,`gravel`,4,13,2,2],[`e`,`gravel`,23,13,2,2],X(3,5,5,4),X(20,5,5,4),[`t`,5,16,22,16],X(5,15,17,2),[`t`,8,0,8,5]],start:[8,1],rocks:[[`boulder`,12,5],[`boulder`,15,5],[`boulder`,5,11],[`boulder`,22,11]],moles:[[`nettle`,3,7],[`bramble`,25,7],[`pip`,13,17]],beads:[[`v`,11,6,6],[`v`,16,6,6],[`b`,13,4,2,4],[`h`,9,10,2],[`h`,17,10,2],[`v`,9,11,4],[`v`,18,11,4]],suns:[[13,12]]},{id:`g7`,place:0,name:`The Old Well`,rows:31,par:130,final:1,trick:`The well shaft is a straight drop.`,safe:`Work down the outside in steps.`,greedy:`Pull everyone into the shaft, then let go.`,strata:[[0,`loam`],[12,`gravel`],[15,`loam`],[24,`gravel`],[26,`loam`]],wrap:[20],ops:[[`r`,`stone`,11,3,1,15],[`r`,`stone`,16,3,1,15],[`r`,`loam`,11,8,1,2],[`r`,`loam`,16,8,1,2],[`t`,13,0,13,2,14,2,14,0],[`t`,12,5,15,5,15,18,12,18,12,5],[`t`,0,20,27,20],[`t`,13,18,13,20],X(3,6,5,4),X(19,6,5,4),X(4,23,7,4),X(16,23,7,4),[`l`,`root`,9,11,3,15],[`l`,`root`,18,11,24,15]],start:[13,1],rocks:[[`boulder`,13,3],[`boulder`,14,3],[`boulder`,5,4],[`boulder`,21,4],[`boulder`,7,21],[`boulder`,19,21],[`pot`,3,17],[`pot`,24,17]],moles:[[`nettle`,13,18],[`bramble`,4,25],[`truffle`,23,25],[`pip`,3,8]],beads:[[`v`,9,5,5],[`v`,18,5,5],[`v`,13,7,4],[`h`,2,17,6],[`h`,20,17,6],[`h`,11,25,5],[`h`,6,29,5],[`h`,17,29,5],[`v`,13,27,3]],suns:[[13,11],[13,26]]},{id:`c1`,place:1,name:`Soft Walls`,rows:19,par:75,trick:`Clay tunnels close behind you.`,safe:`Keep to the timbered tunnels.`,greedy:`Let the clay shut them in under a stone.`,strata:[[0,`loam`],[4,`clay`]],ops:[X(4,6,19,8),[`t`,13,0,13,6],[`t`,13,6,13,14]],start:[13,4],rocks:[[`boulder`,8,8],[`boulder`,18,8],[`boulder`,8,12],[`boulder`,18,12]],moles:[[`nettle`,4,14],[`truffle`,23,13]],beads:[[`h`,6,10,6],[`h`,15,10,6],[`h`,3,4,7],[`h`,17,4,7],[`h`,8,16,11,2]],suns:[[13,17]]},{id:`c2`,place:1,name:`Kiln Door`,rows:19,par:80,trick:`The kiln has one door and a guard.`,safe:`Skirt the kiln and clear the outside.`,greedy:`Bait the guard out under the door stone.`,strata:[[0,`clay`]],ops:[[`r`,`stone`,9,6,10,8],[`r`,`clay`,10,7,8,6],X(11,8,5,3),[`r`,`clay`,9,10,1,1],[`t`,5,3,22,3,22,15,5,15,5,3],[`t`,13,0,13,3]],start:[13,2],rocks:[[`boulder`,8,9],[`boulder`,20,13],[`boulder`,3,6],[`boulder`,24,6],[`boulder`,18,5]],moles:[[`truffle`,13,11],[`nettle`,5,12],[`bramble`,22,12]],beads:[[`h`,12,9,4],[`h`,12,10,4],[`v`,7,7,6],[`v`,20,7,6],[`v`,2,8,5],[`v`,25,8,5],[`h`,9,17,8,1]],suns:[[17,9]]},{id:`c3`,place:1,name:`The Squeeze`,rows:19,par:80,trick:`One corridor, and it keeps getting tighter.`,safe:`Cross, wait for the clay, cross again.`,greedy:`Hold the middle stone with both behind you.`,strata:[[0,`clay`],[9,`loam`],[11,`clay`]],wrap:[9],ops:[[`t`,0,9,27,9],X(6,3,5,3),X(17,3,5,3),X(6,13,5,3),X(17,13,5,3),[`t`,8,6,8,13],[`t`,19,6,19,13]],start:[13,9],rocks:[[`boulder`,13,7],[`boulder`,4,7],[`boulder`,23,7],[`boulder`,13,12]],moles:[[`nettle`,6,4],[`bramble`,22,4],[`nettle`,22,15]],beads:[[`v`,13,2,4],[`v`,14,2,4],[`v`,13,14,4],[`v`,14,14,4],[`h`,2,11,5],[`h`,21,11,5],[`h`,10,11,7,1]],suns:[[2,14]]},{id:`c4`,place:1,name:`Tea Break`,rows:19,par:70,rest:1,trick:`Two geodes hide a handful of beads.`,safe:`Take your time. Only Pip is about.`,greedy:`Crack both geodes for the spill.`,relic:[25,16],strata:[[0,`loam`],[6,`clay`],[14,`loam`]],ops:[X(8,4,11,4),X(4,11,7,4),X(16,11,7,4),[`t`,13,0,13,4]],start:[13,4],rocks:[[`geode`,13,6],[`geode`,7,13],[`boulder`,19,13]],moles:[[`pip`,6,15]],beads:[[`c`,4,7],[`c`,23,7],[`h`,12,12,3],[`h`,12,14,3],[`h`,9,17,9]],suns:[[13,16]]},{id:`c5`,place:1,name:`Wet Feet`,rows:19,par:80,trick:`Old Burdock comes straight through the wall.`,safe:`Keep moving sideways; he is slow.`,greedy:`Make him undermine his own stone.`,strata:[[0,`clay`],[7,`gravel`],[10,`clay`]],ops:[X(3,3,8,3),X(16,3,8,3),[`t`,11,4,16,4],X(9,12,9,4),[`t`,13,0,13,4]],start:[13,4],rocks:[[`boulder`,6,9],[`boulder`,10,9],[`boulder`,16,9],[`boulder`,20,9],[`boulder`,13,14]],moles:[[`burdock`,13,16],[`nettle`,3,5]],beads:[[`h`,4,11,4],[`h`,19,11,4],[`h`,11,13,5],[`h`,4,8,6],[`h`,17,8,6],[`v`,24,12,4],[`v`,3,13,3]],suns:[[13,7]]},{id:`c6`,place:1,name:`Brickyard`,rows:19,par:85,trick:`Baked bricks make a grid of blind corners.`,safe:`Weave the grid with a corner always near.`,greedy:`Every crossing has a stone over it.`,strata:[[0,`clay`]],ops:[...[4,10,16,22].flatMap(e=>[6,11].map(t=>[`r`,`stone`,e,t,3,2])),[`t`,2,4,25,4,25,9,2,9,2,4],[`t`,2,9,2,14,25,14,25,9],[`t`,8,4,8,14],[`t`,14,4,14,14],[`t`,20,4,20,14],[`t`,13,0,13,4]],start:[13,4],rocks:[[`boulder`,8,2],[`boulder`,20,2],[`boulder`,14,15],[`pot`,5,16],[`pot`,23,16]],moles:[[`nettle`,2,14],[`bramble`,25,14],[`cinder`,20,14]],beads:[[`h`,3,5,5],[`h`,16,5,4],[`h`,3,10,5],[`h`,9,10,5],[`h`,15,10,5],[`h`,8,16,12,1]],suns:[[23,10]]},{id:`c7`,place:1,name:`The Long Slump`,rows:31,par:140,final:1,trick:`Clay on top, gravel under, stones between.`,safe:`Follow the timber zigzag all the way.`,greedy:`Undermine one shelf and the next follows.`,strata:[[0,`clay`],[6,`gravel`],[8,`clay`],[14,`gravel`],[16,`clay`],[22,`gravel`],[24,`clay`]],wrap:[28],ops:[[`t`,3,4,24,4],[`t`,24,4,24,12],[`t`,3,12,24,12],[`t`,3,4,3,12],[`t`,3,12,3,20],[`t`,3,20,24,20],[`t`,24,12,24,20],[`t`,0,28,27,28],[`t`,13,20,13,28],[`t`,16,20,16,28],[`t`,13,0,13,4]],start:[13,3],rocks:[[`boulder`,7,6],[`boulder`,12,6],[`boulder`,17,6],[`boulder`,9,14],[`boulder`,14,14],[`boulder`,19,14],[`boulder`,7,22],[`geode`,21,22],[`boulder`,10,25]],moles:[[`nettle`,24,12],[`bramble`,3,20],[`burdock`,14,28],[`cinder`,24,20]],beads:[[`h`,4,9,10,2],[`h`,5,17,9,2],[`h`,3,25,6],[`h`,19,25,6],[`h`,6,2,5],[`h`,17,2,5],[`h`,8,30,12]],suns:[[13,9],[22,30]]},{id:`f1`,place:2,name:`Ribcage`,rows:19,par:80,trick:`The ribs open and shut on a beat.`,safe:`Wait for the grind, then walk through.`,greedy:`Shut the moles inside with a stone.`,strata:[[0,`shale`]],ops:[X(5,5,17,9),[`t`,13,5,13,14],[`l`,`bone`,8,7,8,12],[`l`,`bone`,11,7,11,12],[`l`,`bone`,16,7,16,12],[`l`,`bone`,19,7,19,12],[`t`,13,0,13,5]],start:[13,3],gates:[{every:6,a:[[9,5],[9,14],[18,5],[18,14]],b:[[5,9],[22,9],[13,8],[13,11]]}],rocks:[[`boulder`,9,7],[`boulder`,17,7],[`ammonite`,13,16]],moles:[[`nettle`,5,14],[`bramble`,22,14]],beads:[[`v`,9,8,5],[`v`,10,8,5],[`v`,17,8,5],[`v`,18,8,5],[`h`,4,16,6],[`h`,18,16,6]],suns:[[13,17]]},{id:`f2`,place:2,name:`Rolling Ammonite`,rows:19,par:85,trick:`Ammonites land, then roll the long way.`,safe:`Use the short tunnels they cannot reach.`,greedy:`Bowl one down the whole gallery.`,strata:[[0,`shale`],[15,`gravel`]],wrap:[13],ops:[[`t`,0,13,27,13],[`t`,4,7,23,7],[`t`,4,7,4,13],[`t`,23,7,23,13],X(10,2,7,2),[`t`,13,4,13,7]],start:[13,4],rocks:[[`ammonite`,7,5],[`ammonite`,20,5],[`ammonite`,9,11],[`ammonite`,18,11],[`boulder`,13,11]],moles:[[`nettle`,4,11],[`cinder`,23,11],[`pip`,13,13]],beads:[[`h`,6,9,16,1],[`h`,2,3,5],[`h`,21,3,5],[`h`,5,16,9,2]],suns:[[13,17]]},{id:`f3`,place:2,name:`Jawbone`,rows:19,par:85,trick:`Teeth close on whoever is slow.`,safe:`Dig over the top jaw.`,greedy:`Lure them between the teeth, drop the skull.`,strata:[[0,`shale`]],ops:[[`l`,`bone`,4,6,23,6],[`l`,`bone`,4,12,23,12],[`t`,3,9,24,9],[`t`,3,9,3,4,24,4,24,9],[`t`,3,9,3,15,24,15,24,9],...[6,9,12,15,18,21].map(e=>[`l`,`shale`,e,6,e,6]),[`t`,13,0,13,4]],start:[13,2],gates:[{every:7,first:5,a:[[7,9],[13,9],[19,9]],b:[[10,9],[16,9]]}],rocks:[[`boulder`,9,7],[`boulder`,15,7],[`boulder`,21,7],[`ammonite`,6,13],[`ammonite`,20,13]],moles:[[`nettle`,3,12],[`bramble`,24,12],[`truffle`,12,15]],beads:[[`h`,5,8,18,1],[`h`,6,17,8,2]],suns:[[13,11]]},{id:`f4`,place:2,name:`Quiet Museum`,rows:19,par:75,rest:1,trick:`Nothing hunts here. Look at the bones.`,safe:`Walk the cases one at a time.`,greedy:`Crack three geodes inside the par time.`,relic:[2,9],strata:[[0,`shale`],[13,`loam`]],ops:[X(4,4,7,4),X(16,4,7,4),[`t`,11,6,16,6],X(8,11,11,4),[`t`,13,6,13,11],[`e`,`bone`,13,13,2,0],[`l`,`bone`,6,6,9,6],[`l`,`bone`,18,6,21,6],[`t`,13,0,13,6]],start:[13,3],rocks:[[`geode`,7,9],[`geode`,20,9],[`geode`,5,13]],moles:[[`pip`,8,15]],beads:[[`c`,24,11],[`h`,6,2,5],[`h`,17,2,5],[`h`,7,17,14,1],[`v`,2,11,4]],suns:[[22,14]]},{id:`f5`,place:2,name:`Spine Lift`,rows:19,par:85,trick:`The spine moves the ladders about.`,safe:`Take one ladder, wait, take the next.`,greedy:`Trap a queue of moles on a dead ladder.`,strata:[[0,`shale`]],ops:[[`t`,3,4,24,4],[`t`,3,9,24,9],[`t`,3,14,24,14],[`t`,3,4,3,14],[`t`,24,4,24,14],[`t`,8,4,8,14],[`t`,13,4,13,14],[`t`,18,4,18,14],[`t`,13,0,13,4]],start:[13,3],gates:[{every:5,a:[[8,6],[18,6],[13,11],[3,11],[24,11]],b:[[13,6],[3,6],[24,6],[8,11],[18,11]]}],rocks:[[`boulder`,10,7],[`boulder`,16,7],[`ammonite`,6,12],[`ammonite`,21,12],[`boulder`,13,16]],moles:[[`nettle`,3,14],[`bramble`,24,14],[`cinder`,13,14]],beads:[[`h`,5,6,3],[`h`,10,6,2],[`h`,15,6,2],[`h`,20,6,3],[`h`,5,11,2],[`h`,10,11,2],[`h`,15,11,2],[`h`,20,11,3],[`h`,4,16,8],[`h`,16,16,8]],suns:[[13,17]]},{id:`f6`,place:2,name:`Shell Game`,rows:19,par:90,trick:`Five shells, one slope, no promises.`,safe:`Collect from below, away from the slope.`,greedy:`Send one shell through three rooms.`,strata:[[0,`shale`],[10,`gravel`],[12,`shale`]],ops:[[`t`,2,4,9,4],[`t`,9,4,9,7],[`t`,9,7,17,7],[`t`,17,7,17,13],[`t`,17,13,25,13],[`t`,25,13,25,16],[`t`,25,16,2,16],[`t`,2,16,2,4],[`t`,13,0,13,7]],start:[13,3],rocks:[[`ammonite`,4,2],[`ammonite`,7,2],[`ammonite`,15,5],[`ammonite`,20,11],[`ammonite`,23,11],[`boulder`,8,14]],moles:[[`nettle`,2,16],[`bramble`,25,16],[`truffle`,13,16]],beads:[[`h`,4,6,4],[`h`,4,8,4],[`h`,4,10,10,1],[`h`,19,9,6],[`h`,19,7,6],[`h`,6,13,9,1]],suns:[[23,4]]},{id:`f7`,place:2,name:`The Sleeping Giant`,rows:31,par:150,final:1,trick:`You are digging through one huge skeleton.`,safe:`Go down the spine, rest in the skull.`,greedy:`Drop the shoulder stones when the ribs open.`,strata:[[0,`shale`],[26,`gravel`],[28,`shale`]],wrap:[24],ops:[[`e`,`bone`,13,6,5,3],[`e`,`shale`,13,6,3,1],[`r`,`shale`,13,3,1,2],[`r`,`shale`,13,8,1,2],X(5,3,17,8),[`t`,13,11,13,24],...[13,16,19,22].flatMap(e=>[[`l`,`bone`,6,e,11,e],[`l`,`bone`,15,e,20,e]]),[`t`,3,11,3,24],[`t`,24,11,24,24],[`t`,3,11,24,11],[`t`,0,24,27,24],X(9,27,9,2),[`t`,9,24,9,27],[`t`,18,24,18,27],[`t`,13,0,13,3]],start:[13,1],gates:[{every:6,a:[[13,14],[13,20],[3,17],[24,17]],b:[[13,17],[13,23],[3,14],[24,14]]}],rocks:[[`boulder`,5,13],[`boulder`,21,13],[`ammonite`,8,21],[`ammonite`,18,21],[`boulder`,12,9],[`boulder`,14,9],[`geode`,5,28]],moles:[[`nettle`,3,24],[`bramble`,24,24],[`truffle`,13,29],[`cinder`,13,24],[`pip`,5,3]],beads:[[`h`,11,6,5],[`h`,6,14,6],[`h`,15,14,6],[`h`,6,17,6],[`h`,15,17,6],[`h`,6,20,6],[`h`,15,20,6],[`h`,11,28,5]],suns:[[13,5],[23,28]]},{id:`a1`,place:3,name:`Slick`,rows:19,par:85,dark:7,trick:`Fresh amber is ice. You stop at walls.`,safe:`Dig stops for yourself first.`,greedy:`Slide past the moles and drop the stone.`,strata:[[0,`shale`],[3,`amber`],[15,`shale`]],ops:[[`s`,4,5,23,5,23,13,4,13,4,5],[`s`,13,5,13,13],[`s`,4,9,23,9],[`t`,13,0,13,5]],start:[13,3],rocks:[[`boulder`,9,7],[`boulder`,17,7],[`boulder`,9,11],[`boulder`,17,11]],moles:[[`nettle`,4,13],[`cinder`,23,13]],beads:[[`h`,6,7,3],[`h`,19,7,3],[`h`,6,11,3],[`h`,19,11,3],[`h`,11,7,5,1],[`h`,11,11,5,1],[`h`,6,16,16,1]],suns:[[2,9]]},{id:`a2`,place:3,name:`Lantern Low`,rows:19,par:90,dark:4.6,trick:`Your lamp shows six cells. Listen.`,safe:`Follow the bead glow from group to group.`,greedy:`Thump in the dark and count the footsteps.`,strata:[[0,`loam`],[5,`amber`],[8,`shale`],[12,`amber`],[15,`shale`]],ops:[X(3,4,7,5),X(17,4,7,5),X(9,11,9,5),[`t`,10,6,17,6],[`t`,13,6,13,11],[`t`,13,0,13,6]],start:[13,4],rocks:[[`boulder`,13,13],[`boulder`,6,6],[`boulder`,20,6],[`sap`,6,11],[`sap`,21,11]],moles:[[`nettle`,9,16],[`bramble`,18,16],[`pip`,24,7]],beads:[[`c`,6,14],[`c`,21,14],[`h`,11,14,5],[`h`,11,9,2],[`h`,15,9,2],[`h`,3,2,6],[`h`,18,2,6]],suns:[[2,11]]},{id:`a3`,place:3,name:`Sap Drip`,rows:19,par:90,dark:7,trick:`Sap holds a mole for three seconds.`,safe:`Drop the sap, then walk away.`,greedy:`Glue two under a stone, then dig it out.`,strata:[[0,`amber`],[9,`loam`],[11,`amber`]],ops:[[`t`,3,10,24,10],X(3,5,8,5),X(16,5,8,5),X(6,14,15,2),[`t`,9,10,9,14],[`t`,18,10,18,14],[`t`,13,0,13,3],[`t`,11,7,16,7],[`t`,13,3,13,7]],start:[13,3],rocks:[[`sap`,6,8],[`sap`,20,8],[`sap`,13,12],[`boulder`,7,3],[`boulder`,20,3],[`boulder`,13,8]],moles:[[`nettle`,6,16],[`bramble`,21,16],[`burdock`,13,16]],beads:[[`h`,5,7,4],[`h`,18,7,4],[`h`,4,12,4],[`h`,20,12,4],[`h`,11,11,5,1],[`h`,9,17,9]],suns:[[25,12]]},{id:`a4`,place:3,name:`Glow Room`,rows:19,par:75,rest:1,dark:9,trick:`The whole room is one bright lens.`,safe:`Slide loops and sweep the beads.`,greedy:`All four geodes without stopping.`,relic:[13,9],strata:[[0,`shale`],[2,`amber`],[17,`shale`]],ops:[[`s`,6,5,20,5,20,13,6,13,6,5],[`l`,`bone`,12,8,14,8],[`l`,`bone`,12,10,14,10],[`t`,13,0,13,5]],start:[13,3],rocks:[[`geode`,9,7],[`geode`,17,7],[`geode`,9,11],[`geode`,17,11]],moles:[[`truffle`,13,13]],beads:[[`v`,3,5,9],[`v`,23,5,9],[`h`,9,15,9,1],[`h`,11,7,5]],suns:[[13,16]]},{id:`a5`,place:3,name:`The Slide`,rows:19,par:95,dark:7,trick:`One long chute feeds every tunnel.`,safe:`Climb the shale side.`,greedy:`Ride the chute with four moles behind.`,strata:[[0,`shale`],[4,`amber`],[16,`shale`]],wrap:[15],ops:[[`s`,3,4,13,4],[`s`,13,4,13,8],[`s`,13,8,23,8],[`s`,23,8,23,12],[`s`,23,12,7,12],[`t`,7,12,7,15],[`t`,0,15,27,15],[`t`,3,4,3,15],[`t`,3,4,3,0]],start:[3,2],rocks:[[`boulder`,8,2],[`sap`,17,6],[`boulder`,20,6],[`boulder`,10,10],[`boulder`,16,10],[`sap`,12,13]],moles:[[`nettle`,12,15],[`bramble`,24,15],[`cinder`,3,12],[`pip`,23,10]],beads:[[`d`,5,6,5,1,1],[`h`,16,3,9],[`h`,12,10,3],[`h`,18,10,4],[`h`,9,13,2],[`h`,14,13,8],[`h`,5,17,9,2]],suns:[[25,10]]},{id:`a6`,place:3,name:`Blackout`,rows:19,par:95,dark:3.4,trick:`The lamp is nearly out. Sound rings remain.`,safe:`Creep. Quiet feet hide you.`,greedy:`One thump at the crossing calls all four.`,strata:[[0,`loam`],[6,`amber`],[9,`loam`],[13,`amber`]],ops:[[`t`,3,9,24,9],[`t`,13,3,13,15],[`t`,3,9,3,15,24,15,24,9],[`t`,3,9,3,3,24,3,24,9],[`t`,13,0,13,3]],start:[13,3],rocks:[[`boulder`,12,7],[`boulder`,14,7],[`boulder`,7,6],[`boulder`,20,6],[`sap`,8,12],[`sap`,19,12]],moles:[[`nettle`,3,15],[`bramble`,24,15],[`truffle`,13,15],[`cinder`,24,5]],beads:[[`c`,8,5],[`c`,19,5],[`h`,5,12,3],[`h`,20,12,3],[`h`,10,12,3],[`h`,15,12,3],[`h`,6,17,8,2]],suns:[[5,7],[22,17]]},{id:`a7`,place:3,name:`Heart of Resin`,rows:31,par:160,final:1,dark:6.5,trick:`A sunstone burns in the middle of the vein.`,safe:`Spiral in from the shale edge.`,greedy:`Slide straight to the heart with all five.`,strata:[[0,`shale`],[4,`amber`],[27,`shale`]],wrap:[28],ops:[[`s`,4,5,23,5,23,25,4,25,4,5],[`s`,8,9,19,9,19,21,8,21,8,9],[`t`,13,5,13,9],[`t`,13,21,13,28],[`t`,4,15,8,15],[`t`,19,15,23,15],X(11,13,5,4),[`t`,0,28,27,28],[`t`,13,0,13,5]],start:[13,2],rocks:[[`boulder`,6,7],[`boulder`,21,7],[`sap`,10,11],[`sap`,17,11],[`boulder`,10,19],[`boulder`,17,19],[`boulder`,6,23],[`boulder`,21,23],[`geode`,13,11]],moles:[[`nettle`,4,25],[`bramble`,23,25],[`cinder`,13,28],[`burdock`,8,21],[`truffle`,13,17]],beads:[[`v`,6,10,4],[`v`,21,10,4],[`v`,6,17,4],[`v`,21,17,4],[`h`,10,7,8,1],[`h`,10,23,8,1],[`h`,12,15,3],[`h`,3,30,10],[`h`,15,30,10]],suns:[[13,14],[2,15]]},{id:`h1`,place:4,name:`Steam Alley`,rows:19,par:90,trick:`Vents hiss before they blow.`,safe:`Cross right after a blast.`,greedy:`Daze two moles in one jet, then the stone.`,strata:[[0,`ash`],[3,`basalt`]],ops:[[`t`,3,6,24,6,24,13,3,13,3,6],[`t`,13,6,13,13],[`r`,`ash`,5,8,6,3],[`r`,`ash`,17,8,6,3],[`t`,13,0,13,6]],start:[13,3],vents:[{x:2,y:13,dx:1,dy:0,len:9,every:6},{x:25,y:6,dx:-1,dy:0,len:9,every:6,off:3}],rocks:[[`boulder`,7,4],[`boulder`,19,4],[`boulder`,8,11],[`boulder`,18,11]],moles:[[`nettle`,3,13],[`bramble`,24,13],[`pip`,13,13]],beads:[[`b`,5,8,6,2],[`b`,17,8,6,2],[`h`,7,15,14,1]],suns:[[13,16]]},{id:`h2`,place:4,name:`Ember Drop`,rows:19,par:90,trick:`Ember stones burst and open the rock.`,safe:`Drop them first, from two cells away.`,greedy:`One blast, three moles.`,strata:[[0,`ash`],[4,`basalt`],[14,`ash`]],ops:[X(4,5,7,4),X(16,5,7,4),X(8,12,11,4),[`t`,10,9,10,12],[`t`,17,9,17,12],[`t`,11,6,16,6],[`t`,13,0,13,6]],start:[13,4],rocks:[[`ember`,13,10],[`ember`,7,7],[`ember`,20,7],[`boulder`,13,14],[`ember`,4,12],[`ember`,23,12]],moles:[[`nettle`,8,16],[`cinder`,19,16],[`truffle`,13,16]],beads:[[`h`,6,6,4],[`h`,18,6,4],[`h`,2,10,5],[`h`,21,10,5],[`h`,10,14,3],[`h`,15,14,3],[`h`,4,3,6],[`h`,18,3,6]],suns:[[13,17]]},{id:`h3`,place:4,name:`Slow Pour`,rows:19,par:95,trick:`Magma runs to any gap, then sets.`,safe:`Never dig below the glow.`,greedy:`Open the pool and send it at them.`,strata:[[0,`basalt`],[8,`ash`],[10,`basalt`]],ops:[[`e`,`magma`,7,4,1,0],[`e`,`magma`,20,4,1,0],[`e`,`magma`,13,11,1,0],[`t`,3,7,24,7],[`t`,3,7,3,14,24,14,24,7],[`t`,13,0,13,7],[`t`,10,7,10,14],[`t`,17,7,17,14]],start:[13,4],rocks:[[`boulder`,6,11],[`boulder`,21,11],[`ember`,13,9]],moles:[[`nettle`,3,14],[`bramble`,24,14],[`burdock`,13,14]],beads:[[`h`,4,9,6],[`h`,18,9,6],[`h`,11,13,5],[`h`,5,16,18,2],[`v`,2,3,4],[`v`,25,3,4],[`h`,10,3,2],[`h`,15,3,2]],suns:[[13,17]]},{id:`h4`,place:4,name:`Cool Pocket`,rows:19,par:80,rest:1,trick:`Soft ash, two shells and a breeze.`,safe:`Ash is silent. Nobody hears you here.`,greedy:`Bowl both shells through the guard.`,relic:[23,3],strata:[[0,`basalt`],[4,`ash`],[15,`basalt`]],ops:[X(5,6,17,6),[`t`,13,0,13,6],[`t`,9,6,9,12],[`t`,18,6,18,12]],start:[13,4],rocks:[[`ammonite`,7,4],[`ammonite`,20,4],[`geode`,13,8]],moles:[[`truffle`,13,12]],beads:[[`v`,7,7,4],[`v`,20,7,4],[`h`,11,10,5],[`h`,6,14,15,1]],suns:[[3,16]]},{id:`h5`,place:4,name:`Chimney`,rows:19,par:100,trick:`Steam climbs the middle on a timer.`,safe:`Stay on the outer stairs.`,greedy:`Call them into the chimney before it blows.`,strata:[[0,`ash`],[3,`basalt`]],ops:[[`r`,`ash`,5,5,4,9],[`r`,`ash`,19,5,4,9],[`t`,13,2,13,16],[`t`,10,16,17,16,17,2,10,2,10,16],[`t`,10,6,17,6],[`t`,10,11,17,11],[`t`,3,9,10,9],[`t`,17,9,24,9],[`t`,3,9,3,14,10,14],[`t`,24,9,24,14,17,14],[`t`,13,0,13,2]],start:[13,1],vents:[{x:13,y:17,dx:0,dy:-1,len:15,every:7}],rocks:[[`boulder`,6,7],[`boulder`,21,7],[`ember`,12,9],[`ember`,15,9],[`boulder`,5,12],[`boulder`,22,12]],moles:[[`nettle`,10,16],[`bramble`,17,16],[`cinder`,24,14],[`burdock`,3,14]],beads:[[`v`,7,5,4],[`v`,20,5,4],[`h`,5,11,4],[`h`,19,11,4],[`v`,12,3,3],[`v`,15,3,3],[`v`,12,12,4],[`v`,15,12,4],[`h`,3,17,5],[`h`,20,17,5]],suns:[[2,5]]},{id:`h6`,place:4,name:`All Six`,rows:19,par:110,trick:`Every mole at once, each with its habit.`,safe:`Use the corners and keep them guessing.`,greedy:`One thump, one row of stones.`,strata:[[0,`ash`],[2,`basalt`],[11,`ash`],[13,`basalt`]],wrap:[9],ops:[[`t`,0,9,27,9],X(4,4,6,5),X(17,4,6,5),X(4,9,6,6),X(17,9,6,6),X(12,4,3,10),[`t`,10,12,17,12],[`t`,13,0,13,4]],start:[13,4],rocks:[[`boulder`,7,7],[`boulder`,20,7],[`boulder`,11,7],[`boulder`,16,7],[`ember`,7,12],[`ember`,20,12],[`ammonite`,13,15]],moles:[[`nettle`,4,6],[`bramble`,23,6],[`truffle`,4,13],[`pip`,23,13],[`cinder`,10,15],[`burdock`,17,15]],beads:[[`v`,2,11,4],[`v`,25,11,4],[`h`,6,6,3],[`h`,19,6,3],[`h`,6,11,3],[`h`,19,11,3],[`h`,6,17,7],[`h`,15,17,7]],suns:[[13,17],[2,6]]},{id:`h7`,place:4,name:`The Lake Door`,rows:31,par:180,final:1,end:1,trick:`Five layers, all six moles, one gold door.`,safe:`Take each layer the way it taught you.`,greedy:`Save the ember for the crowd at the door.`,strata:[[0,`loam`],[5,`clay`],[11,`shale`],[17,`amber`],[23,`basalt`]],wrap:[14],ops:[[`t`,4,3,23,3,23,8,4,8,4,3],[`t`,0,14,27,14],[`t`,8,8,8,14],[`t`,19,8,19,14],[`s`,5,20,22,20],[`t`,5,14,5,20],[`t`,22,14,22,20],[`t`,5,20,5,27,22,27,22,20],[`t`,13,20,13,27],[`e`,`magma`,9,24,1,0],[`e`,`magma`,18,24,1,0],[`l`,`bone`,11,12,16,12],[`t`,13,0,13,3]],start:[13,1],gates:[{every:6,a:[[8,11],[13,14]],b:[[19,11],[16,14],[10,14]]}],vents:[{x:4,y:27,dx:1,dy:0,len:10,every:7}],rocks:[[`boulder`,9,6],[`boulder`,18,6],[`boulder`,13,6],[`ammonite`,12,10],[`boulder`,3,11],[`boulder`,24,11],[`sap`,9,18],[`sap`,18,18],[`ember`,13,29],[`boulder`,7,25],[`ember`,16,25]],moles:[[`nettle`,4,8],[`bramble`,23,8],[`cinder`,5,17],[`burdock`,22,24],[`truffle`,13,27],[`pip`,13,20]],beads:[[`h`,6,5,6],[`h`,16,5,6],[`h`,10,9,8,1],[`h`,7,16,14,1],[`h`,11,18,5],[`h`,7,22,5],[`h`,15,22,5],[`h`,6,29,6],[`h`,16,29,6]],suns:[[13,17],[2,25],[25,5]]}],m3=[{id:`b1`,place:2,after:`f7`,name:`Posy Digs In`,rows:19,time:38,friend:[15,0],start:[12,0],strata:[[0,`loam`],[8,`shale`],[14,`gravel`]],ops:[[`t`,4,9,23,9],[`t`,13,0,13,9],X(4,9,19,4)],rocks:[[`geode`,7,6],[`geode`,20,6],[`ammonite`,10,7],[`ammonite`,17,7],[`geode`,13,11]],beads:[[`b`,3,2,8,2],[`b`,17,2,8,2],[`h`,6,11,5],[`h`,16,11,5],[`h`,5,15,18,1],[`h`,7,17,14,1]]},{id:`b2`,place:3,after:`a7`,name:`Amber Rink`,rows:19,time:38,friend:[15,0],start:[12,0],strata:[[0,`amber`]],ops:[[`s`,3,3,24,3,24,16,3,16,3,3],[`s`,8,3,8,16],[`s`,19,3,19,16],[`s`,3,9,24,9],[`t`,13,0,13,3]],rocks:[[`geode`,5,6],[`geode`,22,6],[`geode`,13,6],[`geode`,13,13]],beads:[[`h`,4,3,16,1],[`v`,3,4,12],[`v`,24,4,12],[`h`,4,16,20],[`h`,9,9,10],[`b`,11,11,5,2]]},{id:`b3`,place:4,after:`h7`,name:`Cinder Picnic`,rows:19,time:40,friend:[15,0],start:[12,0],strata:[[0,`ash`],[6,`basalt`],[8,`ash`]],ops:[X(6,4,15,10),[`t`,13,0,13,14]],rocks:[[`ember`,9,7],[`ember`,18,7],[`geode`,9,11],[`geode`,18,11],[`geode`,3,6],[`geode`,24,6]],beads:[[`b`,2,2,9,2],[`b`,16,2,9,2],[`b`,8,9,4,2],[`b`,15,9,4,2],[`h`,4,16,20],[`v`,24,8,6],[`v`,3,8,6]]}],h3={id:`lap`,place:4,name:`Victory Lap`,rows:19,time:70,lap:1,start:[13,3],strata:[[0,`loam`],[5,`clay`],[8,`shale`],[11,`amber`],[15,`loam`]],ops:[X(3,3,21,12),X(8,6,11,6),[`t`,13,0,13,6],[`t`,13,12,13,15],[`t`,3,9,8,9],[`t`,19,9,24,9]],rocks:[],moles:[[`nettle`,3,6],[`bramble`,24,6],[`truffle`,13,12],[`pip`,8,9],[`cinder`,19,9],[`burdock`,13,15]],beads:[[`h`,4,3,20],[`h`,4,15,20],[`v`,3,4,11],[`v`,24,4,11],[`b`,10,8,8,3]]},g3=(e,t)=>Object.values(e.stars).reduce((e,n)=>e+(t?+!!n[t]:(n.clear||0)+(n.beads||0)+(n.double||0)+(n.clean||0)),0),_3=e=>g3(e),v3=[[`two`,`Two for one`,`Crush two moles with one stone`,1,e=>e.tot.dbl],[`three`,`Three in a bed`,`Crush three moles with one stone`,1,e=>e.tot.trip],[`dbl25`,`Stone mason`,`Crush two or more at once, 25 times`,25,e=>e.tot.dbl],[`chain4`,`Turned tables`,`Chase off four moles on one sunstone`,4,e=>e.tot.chain],[`g`,`Out of the garden`,`Finish Garden Topsoil`,1,e=>+!!e.stars.g7],[`c`,`Fired and glazed`,`Finish Clay Beds`,1,e=>+!!e.stars.c7],[`f`,`Bone deep`,`Finish Fossil Shelf`,1,e=>+!!e.stars.f7],[`a`,`Through the vein`,`Finish Amber Vein`,1,e=>+!!e.stars.a7],[`h`,`The amber lake`,`Finish Hot Rock`,1,e=>+!!e.stars.h7],[`loop`,`Night shift`,`Finish the night loop`,2,e=>e.loops],[`loop3`,`Storm shift`,`Finish the storm loop`,3,e=>e.loops],[`dig1`,`Topsoil`,`Dig 1,000 cells`,1e3,e=>e.tot.dug],[`dig2`,`Landscaper`,`Dig 10,000 cells`,1e4,e=>e.tot.dug],[`dig3`,`Mountain mover`,`Dig 50,000 cells`,5e4,e=>e.tot.dug],[`near`,`Whisker close`,`100 near misses`,100,e=>e.tot.near],[`pops`,`Bellows hand`,`Puff 200 moles`,200,e=>e.tot.pops],[`beads`,`Collector`,`Pick 5,000 samples`,5e3,e=>e.tot.beads],[`perf`,`Best friends`,`Three perfect bonus stages`,3,e=>e.tot.perfect],[`relic`,`Lost property`,`Find all five buried relics`,5,e=>e.relics.reduce((e,t)=>e+ +!!t,0)],[`s50`,`Field notes`,`50 stars`,50,e=>g3(e)],[`s140`,`Full survey`,`140 stars`,140,e=>g3(e)],[`s300`,`Chief surveyor`,`300 stars`,300,e=>g3(e)],[`s420`,`Every last grain`,`All 420 stars`,420,e=>g3(e)],[`one`,`One lantern`,`Reach Fossil Shelf on one lantern`,3,e=>e.tot.one||0],[`end`,`Long haul`,`Clear 20 mazes in Endless Dig`,20,e=>e.tot.endless||0],[`made`,`Architect`,`Finish a maze you built`,1,e=>e.tot.made||0]],y3=[{n:`Walnut waistcoat`,s:0,o:{}},{n:`Red scarf`,s:15,o:{scarf:`red`}},{n:`Moss waistcoat`,s:35,o:{vest:5204532,scarf:`honey`}},{n:`Kiln blue`,s:60,o:{vest:3495290}},{n:`Honey scarf`,s:90,o:{vest:8010280,scarf:`honey`}},{n:`Teal explorer`,s:130,o:{vest:2319711,scarf:`teal`}},{n:`Night digger`,s:180,o:{vest:2105388,scarf:`red`}},{n:`Golden helmet`,s:0,relic:5,o:{hat:`gold`,vest:0xb07a1e,scarf:`white`}}],b3={x:0,y:0,hit:!1,hold:!1},x3=new Set,S3=[],C3=()=>{},w3=!1,T3=null,E3=!1,e6=!1,t6=null,n6=[],r6=null,i6=0,a6=matchMedia(`(pointer:coarse)`).matches&&!matchMedia(`(any-pointer:fine)`).matches?`touch`:`keys`,o6={get kind(){return a6}},s6=[],c6=e=>{a6!==e&&(a6=e,s6.forEach(t=>t(e)))},l6=e=>{w3=e,x3.clear(),S3.length=0,T3=null,E3=!1,b3.hit=!1},u6=e=>t6=e,d6={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},f6=e=>{for(let t in U.keys)if(U.keys[t].includes(e))return t;return null};addEventListener(`keydown`,e=>{if(e.target.tagName===`INPUT`&&e.code!==`Escape`&&e.code!==`Enter`)return;if(c6(`keys`),t6){e.preventDefault();let t=t6;t6=null,t({key:e.code});return}if(e.ctrlKey||e.metaKey||e.altKey)return;let t=f6(e.code);if(!w3){(e.code===`Enter`||e.code===`Space`)&&(t=`pump`),e.code===`Escape`&&(t=`pause`);for(let[n,r]of[[`ArrowUp`,`up`],[`ArrowDown`,`down`],[`ArrowLeft`,`left`],[`ArrowRight`,`right`],[`KeyQ`,`prev`],[`KeyE`,`next`],[`PageUp`,`prev`],[`PageDown`,`next`]])e.code===n&&(t=r)}if(t){if(e.preventDefault(),w3){if(e.repeat)return;d6[t]?(S3.unshift(t),T3=U.walk?t:null):t===`pump`?(b3.hit=!0,x3.add(`pump`)):C3(t),x3.add(t)}else C3(t===`pump`?`ok`:t===`pause`?`back`:t,e.repeat)}}),addEventListener(`keyup`,e=>{let t=f6(e.code);if(!t)return;x3.delete(t);let n=S3.indexOf(t);n>=0&&S3.splice(n,1)}),addEventListener(`blur`,()=>{x3.clear(),S3.length=0,w3&&C3(`pause`)});var p6=null,m6=(e,t)=>{T3=Math.abs(e)>Math.abs(t)?e>0?`right`:`left`:t>0?`down`:`up`};addEventListener(`pointerdown`,e=>c6(e.pointerType===`touch`?`touch`:a6===`pad`||a6===`touch`?`keys`:a6),!0);function h6(e,t=.4,n=.4){if(U.buzz)try{if(a6===`touch`)navigator.vibrate?.(e);else if(a6===`pad`)for(let r of navigator.getGamepads())r?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:e*2,weakMagnitude:t,strongMagnitude:n})}catch{}}var g6=e=>e?e.replace(/^Key|^Digit/,``).replace(`Arrow`,``).replace(`Escape`,`Esc`):`none`,_6=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`,`LS`,`RS`,`Up`,`Down`,`Left`,`Right`],v6=e=>a6===`touch`?{pump:`the big button`,pause:`the pause mark`}[e]||`swipe`:a6===`pad`?_6[U.padmap[e]]??`stick`:g6(U.keys[e]?.[0]),y6=e({CAPS:()=>db,air:()=>Tb,danger:()=>wb,duck:()=>t8,echo:()=>bb,hook:()=>fb,init:()=>pb,list:()=>n8,pauseAll:()=>gb,pausing:()=>_b,play:()=>Eb,playing:()=>i8,retune:()=>Cb,solo:()=>r8,tune:()=>Sb,ui:()=>e8,volumes:()=>hb}),b6,x6={},S6,C6,w6,T6=null,E6=null,eb,tb=!1,nb=null,rb=null,ib={},ab=!1,ob={},sb={},cb=(e,t)=>{let n=b6.createGain();return n.gain.value=e,t&&n.connect(t),n},lb=async e=>ob[e]||=(async()=>b6.decodeAudioData(await(await fetch(`./audio/${e}.mp3`)).arrayBuffer()))(),ub=e=>/^step/.test(e)?`steps`:/^(gatewarn|steamwarn|alarm|powerlow|wary|near|sniff|lured|nookout|hiss|strain)/.test(e)?`warn`:/^(loam|gravel|clay|shale|amber|basalt|ash|root|pour|creak|slide)/.test(e)?`dig`:`fx`,db={sniff:`A mole sniffs`,wary:`A mole turns your way`,near:`Close call`,alarm:`Alarm`,gatewarn:`A bone gate creaks`,steamwarn:`Steam builds`,powerlow:`The sunstone fades`,wobble:`A stone wobbles`,fall:`A stone falls`,thunder:`Thunder`,lured:`A mole follows the sound`,caught:`Hob is caught`,hiss:`A hiss`,boom:`A boom`,life:`A lantern lit`,relic:`A relic`},fb={cap:null};async function pb(){if(b6){ab||b6.resume();return}b6=new(window.AudioContext||window.webkitAudioContext)({latencyHint:`interactive`});let e=b6.createDynamicsCompressor();e.threshold.value=-3,e.ratio.value=14,e.attack.value=.003,e.release.value=.15,e.connect(b6.destination),ib.bal=b6.createStereoPanner(),ib.bal.connect(e);let t=b6.createChannelSplitter(2),n=b6.createChannelMerger(2);ib.ll=cb(1),ib.lr=cb(0),ib.rl=cb(0),ib.rr=cb(1),t.connect(ib.ll,0),t.connect(ib.lr,0),t.connect(ib.rl,1),t.connect(ib.rr,1),ib.ll.connect(n,0,0),ib.rl.connect(n,0,0),ib.rr.connect(n,0,1),ib.lr.connect(n,0,1),n.connect(ib.bal),ib.night=b6.createDynamicsCompressor(),ib.mk=cb(1),ib.night.connect(ib.mk),ib.mk.connect(t),ib.tre=b6.createBiquadFilter(),ib.tre.type=`highshelf`,ib.tre.frequency.value=3200,ib.tre.connect(ib.night),ib.bass=b6.createBiquadFilter(),ib.bass.type=`lowshelf`,ib.bass.frequency.value=180,ib.bass.connect(ib.tre),x6.master=cb(1,ib.bass);for(let e of[`music`,`sfx`,`air`,`menu`])x6[e]=cb(1,x6.master);for(let e of[`steps`,`warn`,`dig`,`fx`])x6[e]=cb(1,x6.sfx);x6.duck=cb(1,x6.music),x6.pause=cb(1,x6.duck),eb=b6.createConvolver();let r=b6.createBuffer(2,b6.sampleRate*1.6,b6.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),n=0;for(let e=0;e<t.length;e++)n+=.45*(Math.random()*2-1-n),t[e]=n*Math.exp(-e/b6.sampleRate*4.5)}eb.buffer=r,x6.wet=cb(.2,eb),eb.connect(x6.sfx),S6=await(await fetch(`./audio/audio.json`)).json();try{C6=await(await fetch(`./audio/beta/beta.json`)).json()}catch{C6=null}w6=await lb(`sfx`),tb=!0,hb(),bb(),nb&&Sb(...nb),rb&&Tb(rb)}var mb=(e,t)=>e.setTargetAtTime(t,b6.currentTime,.05);function hb(){if(!b6||!x6.master)return;let e=U;mb(x6.master.gain,e.mute?0:e.master??1),mb(x6.music.gain,e.music),mb(x6.sfx.gain,e.sfx),mb(x6.air.gain,e.air),mb(x6.menu.gain,e.menu),mb(x6.steps.gain,e.steps??.8),mb(x6.warn.gain,e.warn??1),mb(x6.dig.gain,e.dig??.8),mb(x6.pause.gain,ab&&!e.pmusic?0:1);let t=e.mono?0:e.width??1,n=(1+t)/2,r=(1-t)/2;mb(ib.ll.gain,n),mb(ib.rr.gain,n),mb(ib.lr.gain,r),mb(ib.rl.gain,r),mb(ib.bal.pan,e.bal||0),mb(ib.bass.gain,(e.bass||0)*3),mb(ib.tre.gain,(e.treble||0)*3);let i=e.night;ib.night.threshold.value=i?-34:0,ib.night.ratio.value=i?6:1,ib.night.knee.value=i?12:0,mb(ib.mk.gain,i?2.1:1),T6&&!e.layers&&wb(0,1),bb()}var gb=e=>{b6&&(!e||U.bgmute)&&(e?b6.suspend():b6.resume())},_b=e=>{ab=e,b6&&hb()},vb={garden:.14,clay:.2,fossil:.22,amber:.5,hot:.26},yb=null;function bb(e){e!==void 0&&(yb=e),x6.wet&&x6.wet.gain.setTargetAtTime((vb[yb]??.15)*([0,1,1.7][U.echo]??1),b6.currentTime,.3)}var xb=()=>U.track===`classic`||!C6?{m:S6,dir:``}:{m:C6,dir:`beta/`};async function Sb(e,t=1){if(nb=[e,t],!tb)return;let{m:n,dir:r}=xb(),i=r+e;if(T6?.id===i)return;let a=n.tunes[e];if(!a)return;let o=a.layers.map(t=>r+(t?e+`_`+t:e)),s=await Promise.all(o.map(lb));if(nb[0]!==e||xb().dir!==r)return;let c=[.12,.35,.9][U.fadeT??1]??.35,l=T6,u=b6.currentTime+.06;if(l){l.g.gain.setTargetAtTime(0,b6.currentTime,c);for(let e of l.src)e.stop(b6.currentTime+c*6)}let d=cb(0,x6.pause);d.gain.setTargetAtTime(1,u,c*.7);let f=[],p=[];s.forEach((e,t)=>{let r=b6.createBufferSource(),i=cb(+!t,d);r.buffer=e,r.loop=!0;let o=n.pre??.12;r.loopStart=o,r.loopEnd=o+a.len,r.connect(i),r.start(u,o),f.push(r),p.push(i)}),T6={id:i,name:e,g:d,src:f,gs:p,t:u,bar:240/a.bpm,lev:0}}var Cb=()=>{nb&&(T6&&(T6.id=``),Sb(...nb))};function wb(e,t=0){if(!T6||T6.gs.length<3)return;U.layers||(e=0);let n=e>.75?2:+(e>.35);if(n===T6.lev&&!t)return;T6.lev=n;let r=b6.currentTime,i=t?r:T6.t+Math.ceil((r-T6.t)/T6.bar*2)*T6.bar/2;T6.gs[1].gain.setTargetAtTime(+(n>0),i,.18),T6.gs[2].gain.setTargetAtTime(n>1?.9:0,i,.14)}async function Tb(e){if(rb=e,!tb)return;let t=e?await lb(`air_`+e):null;if(rb!==e||(E6&&=(E6.g.gain.setTargetAtTime(0,b6.currentTime,.4),E6.s.stop(b6.currentTime+2),null),!t))return;let n=cb(0,x6.air),r=b6.createBufferSource();r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=14.12,r.connect(n),r.start(),n.gain.setTargetAtTime(1,b6.currentTime,.6),E6={g:n,s:r}}function Eb(e,t=0,n=1,r=1,i=`sfx`){if(!tb||b6.state!==`running`)return;let a=e;if(!S6.sfx[a]){let t=Math.random()*4|0;if(sb[e]===t&&(t=(t+1)%4),sb[e]=t,a=e+t,!S6.sfx[a])return;r*=.94+Math.random()*.12}let[o,s]=S6.sfx[a],c=b6.createBufferSource();c.buffer=w6,c.playbackRate.value=r;let l=cb(n,i===`sfx`?x6[ub(e)]:x6[i]),u=b6.createStereoPanner();u.pan.value=Math.max(-1,Math.min(1,t)),c.connect(u),u.connect(l),i===`sfx`&&l.connect(x6.wet),c.start(0,o,s+.05),c.onended=()=>l.disconnect(),db[e]&&fb.cap&&i===`sfx`&&fb.cap(e,t)}var e8=(e,t=1)=>Eb(e,0,t,1,`menu`),t8=(e=.4,t=.6)=>{if(!tb)return;let n=b6.currentTime;x6.duck.gain.cancelScheduledValues(n),x6.duck.gain.setTargetAtTime(e,n,.04),x6.duck.gain.setTargetAtTime(1,n+t,.3)},n8=()=>({tunes:S6?Object.entries(xb().m.tunes).map(([e,t])=>[e,t.layers]):[],sfx:S6?[...new Set(Object.keys(S6.sfx).map(e=>e.replace(/\d_?$/,``)))]:[]});function r8(e,t=0){tb&&(T6&&(T6.id=``),Sb(e).then(()=>{T6&&T6.gs.length>1&&T6.gs.forEach((e,n)=>e.gain.setTargetAtTime(n<=t?n===2?.9:1:0,b6.currentTime,.1))}))}var i8=()=>T6?.name,Z=e=>document.querySelector(e),a8=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),o8=Z(`#ui`);o8.innerHTML=`<div id="touch" hidden><div id="padbtn" hidden><i style="top:-70%">&#9650;</i><i style="top:70%">&#9660;</i><i style="left:-70%">&#9664;</i><i style="left:70%">&#9654;</i></div><button id="pumpbtn" aria-label="Pump">PUMP</button></div><div id="hud" hidden><div id="score">0</div><div id="lives"></div><div id="clock" hidden></div><div id="core" class="tube"><div class="glass"></div></div><div id="pops"></div><div id="name" style="opacity:0"><h2></h2><p></p></div><div id="hint" style="opacity:0"></div><button id="pausebtn" aria-label="Pause">II</button></div><div id="screen" hidden></div><div id="skip" hidden><span></span><i></i></div><div id="toast" class="no"></div><div id="fps" hidden></div>`;var s8=`<svg viewBox="0 0 34 42"><path d="M11 9q6-9 12 0" fill="none" stroke="#f3dcae" stroke-width="2.6"/><rect x="9" y="9" width="16" height="5" rx="1.500" fill="#b77d2a"/><rect x="10.500" y="14" width="13" height="19" rx="3" fill="#ffcf62"/><path d="M17 18q5 6 0 12q-5-6 0-12" fill="#fff6d8"/><rect x="8" y="33" width="18" height="6" rx="2" fill="#8a5a1e"/></svg>`;{let e=document.createElement(`style`);e.textContent=[`loam`,`gravel`,`clay`,`shale`,`amber`,`basalt`,`ash`,`timber`].map(e=>`.${e}{background-image:url(./tex/${e}_c.webp)}`).join(``),document.head.append(e)}var c8=null,l8=null,u8={},d8=[`loam`,`gravel`,`clay`,`shale`,`amber`,`basalt`,`ash`,`timber`],f8=()=>[...Z(`#screen`).querySelectorAll(`.f`)].filter(e=>e.offsetParent!==null);function p8(e,t){e&&e!==l8&&(l8?.classList.remove(`focus`),l8=e,e.classList.add(`focus`),e.scrollIntoView({block:`nearest`}),t||e8(`move`),c8&&(u8[c8.id]=f8().indexOf(e)),c8?.onFocus?.(e))}function m8(){l8=c8=null,Z(`#screen`).hidden=!0,Z(`#screen`).innerHTML=``}var h8=()=>c8?.id;function g8(e){l8=c8=null;let t=Z(`#screen`);t.hidden=!1,t.className=e.dim===!1?``:`dim`,t.innerHTML=e.html,t.style.animation=`none`,t.offsetWidth,t.style.animation=``,c8=e,e.wire?.(t);for(let e of f8())e.addEventListener(`pointerenter`,t=>{t.pointerType===`mouse`&&p8(e)}),e.addEventListener(`click`,()=>{p8(e,1),_8(e)});let n=f8();p8(e.first&&t.querySelector(e.first)||n[u8[e.id]??0]||n[0],1)}var _8=e=>{if(e.classList.contains(`off`)){e8(`no`);return}e.classList.add(`press`),setTimeout(()=>e.classList.remove(`press`),90);let t=e._ok;t?(e8(`ok`),t(e)):e._adj&&(e._adj(1),e8(`tick`))};function v8(e){if(!c8)return!1;if(c8.keys?.(e))return!0;if(e===`ok`)return l8&&_8(l8),!0;if(e===`back`)return e8(`no`),c8.back?.(),!0;if((e===`left`||e===`right`)&&l8?._adj)return l8._adj(e===`right`?1:-1),e8(`tick`),!0;if(e===`prev`||e===`next`){let t=[...Z(`#screen`).querySelectorAll(`.tab`)],n=t.findIndex(e=>e.classList.contains(`chosen`));return t.length&&_8(t[(n+(e===`next`?1:-1)+t.length)%t.length]),!0}let t={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[e];if(!t||!l8)return!0;let n=l8.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height/2,a=null,o=1e9;for(let e of f8()){if(e===l8)continue;let n=e.getBoundingClientRect(),s=n.left+n.width/2-r,c=n.top+n.height/2-i,l=s*t[0]+c*t[1],u=Math.abs(s*t[1])+Math.abs(c*t[0]);if(l<4)continue;let d=l+u*2.2;d<o&&(o=d,a=e)}if(a)p8(a);else if(t[1]){let e=f8();p8(t[1]>0?e[0]:e[e.length-1])}return!0}function y8(e){g8({id:e.id,dim:e.dim,back:e.back,first:e.first,onFocus:t=>{let n=e.items[t.dataset.n],r=Z(`#screen .foot`);r&&!e.foot&&(r.textContent=n?.f||``),e.onFocus?.(n,t)},html:`<div class="left ${e.wide?`wide`:``}">${e.logo?`<h1 class="logo">AMBER<span>DEEP</span><b class="beta">BETA</b></h1><div class="sub">`+a8(e.logo)+`</div>`:`<h1 class="t">${a8(e.title)}</h1>`}${e.tabs||``}<div class="tube col"><div class="scroll">${e.items.map((e,t)=>e.head?`<div class="slab head">${a8(e.head)}</div>`:`<button class="slab f ${e.soil||d8[t%6]} ${e.off?`off`:``}" data-n="${t}"><span>${e.h||a8(e.t)}${e.d?`<span class="d">${a8(e.d)}</span>`:``}</span><span class="v"></span></button>`).join(``)}</div><div class="glass"></div></div><div class="foot">${e.foot||``}</div></div>${e.side?`<div class="side">${e.side}</div>`:``}`,wire:t=>{for(let n of t.querySelectorAll(`.slab.f`)){let t=e.items[n.dataset.n],r=()=>{t.v&&(n.querySelector(`.v`).innerHTML=t.v())};r(),n._ok=t.ok&&(()=>{t.ok(n),r()}),n._adj=t.adj&&(e=>{t.adj(e),r()})}e.wire?.(t)}})}var b8=e=>`<span class="bar"><i style="width:${Math.round(e*100)}%"></i></span>`,x8=-1,S8=0,C8=[],w8={show(e){Z(`#hud`).hidden=!e,Z(`#touch`).hidden=!e||!w8.touch},touch:!1,setTouch(e){w8.touch=e,Z(`#touch`).hidden=!e||Z(`#hud`).hidden,Z(`#padbtn`).hidden=!U.pad,Z(`#pausebtn`).hidden=!e},core(e,t,n,r,i){let a=Z(`#core`);a.querySelectorAll(`.seg,.fl,.dep`).forEach(e=>e.remove());let o=``;wv.forEach((n,r)=>{o+=`<div class="seg ${n.soil} ${r===e?`on`:r>e?`off`:``}" style="top:${r*20}%;height:20%"></div>`;for(let n=0;n<7;n++)o+=`<div class="fl ${r<e||r===e&&n<t?`done`:r===e&&n===t?`now`:``}" style="top:${r*20+1.6+n*2.8}%"></div>`});let s=e*20+1.6+Math.min(6,t)*2.8;o+=`<div class="dep" style="top:${Math.min(96,s)}%">${wv[e].depth+5+Math.round(t*6.5)} m<small>${a8(wv[e].name)}</small></div>`,a.insertAdjacentHTML(`beforeend`,o)},score(e,t){(x8<0||e<x8)&&(x8=e),x8!==e&&(x8=Math.min(e,x8+Math.max(7,Math.ceil((e-x8)*Math.min(1,t*9))))),S8!==x8&&(S8=x8,Z(`#score`).textContent=x8.toLocaleString(`en-US`))},lives(e){Z(`#lives`).innerHTML=e>6?s8+`x`+e:s8.repeat(Math.max(0,e))},clock(e){let t=Z(`#clock`);if(t.hidden=e==null,e!=null){let n=Math.ceil(e)+``;t.textContent!==n&&(t.textContent=n,t.style.color=e<6?`#F0643C`:``)}},pop(e,t,n,r=``){let i=C8.find(e=>e.t<=0);if(!i){if(C8.length>14)return;i={e:document.createElement(`div`),t:0},Z(`#pops`).append(i.e),C8.push(i)}i.e.className=`pop `+r,i.e.textContent=n,i.t=i.d=r?1.5:.9,i.x=e,i.y=t},pops(e){for(let t of C8)if(t.t>0){t.t-=e;let n=1-t.t/t.d;t.e.style.transform=`translate(${t.x}px,${t.y-n*46}px) translate(-50%,-50%) scale(${n<.12?.6+n*5:1.2-Math.min(.2,n)})`,t.e.style.opacity=t.t<=0?0:Math.min(1,t.t*3.5)}},clearPops(){for(let e of C8)e.t=0,e.e.style.opacity=0},title(e,t,n=2.2){let r=Z(`#name`);r.querySelector(`h2`).textContent=e,r.querySelector(`p`).textContent=t||``,r.style.opacity=1,clearTimeout(w8.tt),w8.tt=setTimeout(()=>r.style.opacity=0,n*1e3)},hint(e,t=5){let n=Z(`#hint`);e?(n.innerHTML=e,n.style.opacity=1,clearTimeout(w8.ht),w8.ht=setTimeout(()=>n.style.opacity=0,t*1e3)):n.style.opacity=0}};function T8(e){let t=Z(`#toast`);t.textContent=e,t.classList.remove(`no`),clearTimeout(T8.t),T8.t=setTimeout(()=>t.classList.add(`no`),3400)}var E8=19,ex=[`#1d130c`,`#7a5638`,`#a99c8c`,`#b4683f`,`#6f7d8a`,`#e39a22`,`#4a4854`,`#b3a9ad`,`#8a6a3c`,`#e4d8bc`,`#ff5a1e`,`#8c7a6c`],tx={boulder:`#cfcac2`,pot:`#e0703c`,geode:`#b06adf`,ammonite:`#e2b878`,sap:`#ffb52e`,ember:`#ff6a2a`,nettle:`#d8422e`,bramble:`#7fae4a`,truffle:`#f0dcae`,pip:`#e5ac3f`,cinder:`#ff7a2e`,burdock:`#a9b7c6`},nx=[[`tunnel`,`Tunnel`],[`loam`,`Loam`],[`gravel`,`Gravel`],[`clay`,`Clay`],[`shale`,`Shale`],[`amber`,`Amber`],[`basalt`,`Basalt`],[`ash`,`Ash`],[`root`,`Root`],[`bone`,`Bone`],[`magma`,`Magma`],[`bead`,`Sample`],[`sun`,`Sunstone`],[`start`,`Hob`],...[`boulder`,`pot`,`geode`,`ammonite`,`sap`,`ember`].map(e=>[e,e[0].toUpperCase()+e.slice(1)]),...[`nettle`,`bramble`,`truffle`,`pip`,`cinder`,`burdock`].map(e=>[e,e[0].toUpperCase()+e.slice(1)])],rx=e=>({id:`my`+Date.now().toString(36),name:`My maze `+e,place:0,rows:E8,par:90,start:[13,0],grid:Array.from({length:28*E8},(e,t)=>t<28?0:1),rocks:[],moles:[],beads:[],suns:[]});function ix(e,{back:t,play:n,save:r}){let i=`tunnel`,a=13,o=8,s=!1,c=()=>[...e.rocks.map(t=>[t,e.rocks,1,2]),...e.moles.map(t=>[t,e.moles,1,2]),...e.beads.map(t=>[t,e.beads,0,1]),...e.suns.map(t=>[t,e.suns,0,1])],l=(e,t)=>{for(let[n,r,i,a]of c())n[i]===e&&n[a]===t&&r.splice(r.indexOf(n),1)},u=(t,n)=>{if(t<0||n<0||t>=28||n>=E8)return;let r=t+n*28;if(i===`start`)e.start=[t,n],e.grid[r]=0;else if(i===`tunnel`||G[i]!==void 0){if(n===0&&i!==`tunnel`)return;l(t,n),e.grid[r]=i===`tunnel`?0:G[i]}else if(n>0){if(l(t,n),i===`bead`){if(e.grid[r]===G.bone||e.grid[r]===G.magma)return;e.beads.push([t,n])}else if(i===`sun`)e.suns.push([t,n]);else if(nx.findIndex(e=>e[0]===i)<20)e.rocks.push([i,t,n]);else{if(e.moles.length>=8)return;e.moles.push([i,t,n]),e.grid[r]=0}}d()},d=()=>{let t=Z(`.ed canvas`);if(!t)return;let n=t.getContext(`2d`);n.fillStyle=`#17100b`,n.fillRect(0,0,t.width,t.height);for(let t=0;t<E8;t++)for(let r=0;r<28;r++){let i=e.grid[r+t*28];n.fillStyle=t?ex[i]:`#5d7f9a`,n.fillRect(r*40,t*40,39,39),i&&t&&(n.fillStyle=`#00000022`,n.fillRect(r*40+(r*7+t*3)%26,t*40+(r*5+t*11)%26,8,6))}let r=(e,t,r,i,a)=>{n.fillStyle=r,n.beginPath(),n.arc(e*40+20,t*40+20,i,0,7),n.fill(),n.lineWidth=2.5,n.strokeStyle=`#24160e`,n.stroke(),a&&(n.fillStyle=`#24160e`,n.font=`700 17px Rubik`,n.textAlign=`center`,n.fillText(a,e*40+20,t*40+26))};for(let[t,n]of e.beads)r(t,n,`#ffc04a`,7);for(let[t,n]of e.suns)r(t,n,`#fff08a`,14,`*`);for(let[t,r,i]of e.rocks)n.fillStyle=tx[t],n.beginPath(),n.roundRect(r*40+4,i*40+4,32,32,9),n.fill(),n.fillStyle=`#24160e`,n.font=`700 17px Rubik`,n.textAlign=`center`,n.fillText(t[0].toUpperCase(),r*40+20,i*40+26);for(let[t,n,i]of e.moles)r(n,i,tx[t],17,t.slice(0,2));r(...e.start,`#fff`,17,`Hob`),n.strokeStyle=`#FFF4DC`,n.lineWidth=3,n.strokeRect(a*40+1,o*40+1,37,37)};g8({id:`editor`,back:()=>{r(e),t()},html:`<div class="ed"><div class="pal">${nx.map(([e,t])=>`<button class="f" data-t="${e}">${t}</button>`).join(``)}</div><canvas width="1120" height="760" class="f" aria-label="Maze"></canvas><div class="pal"><button class="f" data-a="play">Play it</button><button class="f" data-a="save">Save and leave</button><button class="f" data-a="clear">Start clean</button></div></div>`,keys:e=>{if(!Z(`.ed canvas`).classList.contains(`focus`))return!1;let t={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[e];if(t){let e=o+t[1];return e<0||e>=E8?!1:(a=Math.max(0,Math.min(27,a+t[0])),o=e,d(),!0)}return e===`ok`&&(u(a,o),e8(`tick`),!0)},wire:c=>{let l=()=>c.querySelectorAll(`[data-t]`).forEach(e=>e.classList.toggle(`chosen`,e.dataset.t===i));c.querySelectorAll(`[data-t]`).forEach(e=>e._ok=()=>{i=e.dataset.t,l()}),l(),c.querySelector(`[data-a=play]`)._ok=()=>{let t=function(e){let t=[],n=c2(e);e.moles.length||t.push(`Add at least one mole.`),e.beads.length<5&&t.push(`Add at least five samples.`),e.moles.length>8&&t.push(`Eight moles at most.`);for(let[r,i,a]of e.rocks)a+1<E8&&n.soil[i+(a+1)*28]===0&&t.push(`The ${r} at ${i},${a} has nothing under it.`);let r=new Set([e.start[0]+e.start[1]*28]),i=[...r],a=new Set(e.rocks.map(e=>e[1]+e[2]*28));for(;i.length;){let e=i.pop(),t=e%28,o=e/28|0;for(let[e,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=t+e,l=o+s,u=c+l*28;c<0||l<0||c>=28||l>=E8||r.has(u)||a.has(u)||n.soil[u]&&!xv[n.soil[u]].dig||(r.add(u),i.push(u))}}let o=[...n.beads].filter(e=>!r.has(e)).length;return o&&t.push(`Hob cannot reach ${o} of the samples.`),t}(e);t.length?(T8(t[0]),e8(`no`)):(r(e),n(e))},c.querySelector(`[data-a=save]`)._ok=()=>{r(e),t()},c.querySelector(`[data-a=clear]`)._ok=()=>{let t=rx(1);Object.assign(e,{grid:t.grid,rocks:[],moles:[],beads:[],suns:[],start:t.start}),d()};let f=c.querySelector(`canvas`),p=e=>{let t=f.getBoundingClientRect(),n=Math.min(t.width/f.width,t.height/f.height),r=(t.width-f.width*n)/2,i=(t.height-f.height*n)/2;return[Math.floor((e.clientX-t.left-r)/n/40),Math.floor((e.clientY-t.top-i)/n/40)]};f._ok=()=>0,f.onpointerdown=e=>{p8(f,1),s=!0,f.setPointerCapture(e.pointerId),[a,o]=p(e),a=Math.max(0,Math.min(27,a)),o=Math.max(0,Math.min(18,o)),u(...p(e))},f.onpointermove=e=>{s&&(i===`tunnel`||G[i]!==void 0||i===`bead`)&&u(...p(e))},f.onpointerup=()=>s=!1,d()}})}var ax=[[1,0],[0,1],[-1,0],[0,-1]],ox=class{constructor(e=1,t=Math.random){this.skill=e,this.rand=t,this.d=null,this.t=0}think(e,t){let n=this.plan(e,t);return this.lag?((this.q||=[]).push(n),this.q.length>this.lag?this.q.shift():{x:0,y:0,hit:!1,hold:!1}):n}plan(e,t){let n=e.P,r={x:0,y:0,hit:!1,hold:!1};this.t-=t;let i=e=>(e.st===`hunt`||e.st===`puff`||e.st===`daze`)&&!e.friend,a=1e9;for(let t of e.moles)if(i(t)){let e=Math.abs(t.x-n.x)+Math.abs(t.y-n.y);e<a&&(a=e)}let o=e.pumpTarget();if(o&&o.st!==`flee`&&Math.hypot(o.x-n.x,o.y-n.y)<4&&e.moles.filter(e=>i(e)&&e.st===`hunt`&&e!==o&&Math.abs(e.x-n.x)+Math.abs(e.y-n.y)<2.6).length===0)return r.hit=this.rand()<.25*this.skill,r.hold=!0,r;let s=n.tx!==n.cx||n.ty!==n.cy,c=Math.abs(n.x-n.cx)+Math.abs(n.y-n.cy),l=n.tx+`,`+n.ty+`,`+s;if(this.d&&a>2.6&&(s&&c<.45||l===this.key&&this.t>0))return r.x=this.d[0],r.y=this.d[1],r;this.key=l,this.t=s?.4:.1;let u=e.N,d=new Float32Array(u).fill(1e9),f=new Float32Array(u);for(let t of e.moles)if(i(t))for(let n=-5;n<=5;n++)for(let r=-5;r<=5;r++){let i=e.idx(t.cx+r,t.cy+n);if(i>=0){let e=Math.abs(r)+Math.abs(n);e<6&&(f[i]+=(6-e)**2*1.1*this.skill)}}for(let t of e.rocks)if(t.st===`wobble`||t.st===`fall`)for(let n=1;n<6;n++){let r=e.idx(t.cx,t.cy+n);r>=0&&(f[r]+=60)}for(let t of e.rocks)if(t.st===`rest`){let n=e.idx(t.cx,t.cy+1);n>=0&&(f[n]+=5)}for(let t of e.vents)if(t.on)for(let e of t.cells)f[e]+=200;for(let t of e.vents)if(t.t%t.every>t.every-3)for(let n=1;n<=t.len;n++){let r=e.idx(t.x+t.dx*n,t.y+t.dy*n);r>=0&&(f[r]+=25)}for(let t of e.pools)if(t.vol>0)for(let n of t.cells)for(let[t,r]of ax){let i=e.idx(n%28+t,(n/28|0)+r);i>=0&&(f[i]+=80)}for(let[t]of e.lava)for(let[n,r]of ax){let i=e.idx(t%28+n,(t/28|0)+r);i>=0&&(f[i]+=80)}let p=[],m=e.power>.8?e.moles.filter(e=>e.st===`flee`).map(e=>e.cx+e.cy*28):[];for(let t of[...e.beads,...e.suns,...m])d[t]=m.includes(t)?-6:0,p.push(t);e.keep&&(d[e.keep.c]=-3,p.push(e.keep.c));let h=t=>{let n=e.soil[t];return 1+(n?6.6/Math.max(.1,xv[n].dig)-.3:0)+f[t]},g=p.map(e=>[d[e],e]).sort((e,t)=>e[0]-t[0]),_=(e,t)=>{let n=g.length;for(g.push([e,t]);n;){let e=n-1>>1;if(g[e][0]<=g[n][0])break;[g[e],g[n]]=[g[n],g[e]],n=e}},v=()=>{let e=g[0],t=g.pop();if(g.length){g[0]=t;let e=0;for(;;){let t=e*2+1;if(t>=g.length||(t+1<g.length&&g[t+1][0]<g[t][0]&&t++,g[e][0]<=g[t][0]))break;[g[t],g[e]]=[g[e],g[t]],e=t}}return e};for(;g.length;){let[t,n]=v();if(t>d[n])continue;let r=h(n);for(let[i,a]of ax){let o=e.idx(n%28+i,(n/28|0)+a);o<0||!e.canDig(o)||t+r<d[o]&&(d[o]=t+r,_(d[o],o))}}let y=1e9,b=null,x=n.tx,S=n.ty;for(let t of ax){let r=e.idx(x+t[0],S+t[1]);if(r<0||!e.canDig(r))continue;let i=d[r]+h(r)+(s&&e.beads.has(n.tx+n.ty*28)&&a>1.6&&t[0]===-n.dx&&t[1]===-n.dy?30:0)+(this.d&&t[0]===-this.d[0]&&t[1]===-this.d[1]?.6:0);i<y&&(y=i,b=t)}return b&&(r.x=b[0],r.y=b[1],this.d=b),r}},sx=globalThis.desk,cx=new URLSearchParams(location.search).has(`test`),lx,ux,Q,$=null,dx=`boot`,fx=null,px=null,mx=0,hx=0,gx=0,_x=[],vx=0,yx=0,bx={},xx=null,Sx=0,Cx=60,wx=0,Tx=[`Day`,`Night`,`Storm`],Ex=(e,t)=>e+[``,`@n`,`@s`][t%3],e5=e=>Math.round(e).toLocaleString(`en-US`),t5=e=>`${e/60|0}:${String(Math.floor(e%60)).padStart(2,`0`)}`,n5=[];for(let e=0;e<5;e++){p3.filter(t=>t.place===e).forEach(e=>n5.push(e));let t=m3.find(t=>t.place===e);t&&n5.push(t)}n5.push(h3);for(let e of dv()){if(e.RULES&&Object.assign(K,e.RULES),e.MOLES)for(let t in e.MOLES)Object.assign(Cv[t]||{},e.MOLES[t]);if(e.SOILS)for(let t in e.SOILS)Object.assign(xv.find(e=>e.n===t)||{},e.SOILS[t])}var r5=dv().flatMap(e=>e.mazes||(e.rows&&e.start?[e]:[])),i5=e=>e.friend||e.lap?7:p3.filter(t=>t.place===e.place).indexOf(e),a5=()=>y3[W.outfit]?.o||{},o5=()=>U.tier>=0?U.tier:lx?.autoTier??1;function s5(){return 0;let e=innerWidth*innerHeight*devicePixelRatio**2,t=matchMedia(`(pointer:coarse)`).matches,n=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``}catch{}return t||/SwiftShader|llvmpipe|Intel.*(HD|UHD)|Mali|Adreno/i.test(n)?0:/RTX|RX (6[6-9]|7|9)|Arc|M[1-9] (Pro|Max|Ultra)|M[3-9]/i.test(n)?e>5e6?3:e>23e5?2:1:1}var c5=()=>{let e=innerWidth,t=innerHeight,n=parseFloat(getComputedStyle(document.documentElement).fontSize);return e<=900||t<=520?{l:0,t:0}:{l:Math.min(.2,12.4*n/e),t:0}},l5=e=>({marks:U.marks,shake:U.shake*(U.calm?.3:1),close:U.close,bright:U.bright,outfit:a5(),pad:c5(),...e});function u5(e,t){return ux?.dispose(),(ux=new i3(lx,e,l5(t))).update(0,0),ux.onBolt=()=>setTimeout(()=>Eb(`thunder`,Math.random()-.5,.8),400+Math.random()*700),ux}function d5(){let e=[p3[0],p3[8],p3[15],p3[22],p3[31]][d5.i=((d5.i??-1)+1)%5];Q=new p2(e,{seed:d5.i+5,tier:3}),Q.P.inv=0,fx=new ox(.9,f2(4)),fx.lag=14,u5(Q,{marks:0,flags:[e.place,i5(e)],pad:{l:innerWidth>900?.36:0,t:0}}),d5.t=0}function f5(){dx=`title`,$=null,w8.show(!1),l6(!1),fx||d5(),ux.o.marks=0,Sb(`menu`),Tb(null);let e=W.run,t=W.unlocked>1||_3(W)>0;y8({id:`title`,dim:!1,logo:`Produced by Jack Orville Rose Jr · Beta 0.9`,items:[{t:e?`Dig on`:`Dig`,d:e?`${p5(e)}, ${e5(e.score)} points`:`Start the expedition`,soil:`loam`,ok:()=>e?function(e){$={...e},pb(),a7(!1)}(e):r7({kind:`trip`,i:0,loop:0})},...e?[{t:`New expedition`,soil:`gravel`,ok:()=>m5(`Leave the current expedition?`,`Its score is lost. Stars, times and unlocks stay.`,()=>r7({kind:`trip`,i:0,loop:0}),f5)}]:[],{t:`Stage map`,soil:`clay`,ok:()=>b5()},{t:`More ways to dig`,soil:`shale`,ok:h5},{t:`High scores`,soil:`amber`,ok:()=>x5()},{t:`Goals and wardrobe`,soil:`basalt`,ok:S5},{t:`Settings`,soil:`ash`,ok:()=>C5(f5)},{t:`Help and credits`,soil:`timber`,ok:()=>t7(f5)},...sx?[{t:`Quit`,soil:`gravel`,ok:()=>sx.quit()}]:[]],back:()=>0,foot:t?``:`Press ${a8(o6.kind===`touch`?`Dig`:v6(`pump`))} to start`})}var p5=e=>{let t=e.kind===`endless`?{name:`Endless Dig, maze ${e.i+1}`}:n5[e.i];return t?t.name+(e.loop?`, ${Tx[e.loop%3].toLowerCase()} loop`:``):`Expedition`};function m5(e,t,n,r){y8({id:`ask`,title:e,items:[{t:`No, go back`,soil:`loam`,ok:r},{t:`Yes`,soil:`clay`,ok:n}],foot:t,back:r})}function h5(){y8({id:`modes`,title:`More ways to dig`,back:f5,items:[{t:`Endless Dig`,d:`Shuffled and mirrored mazes, faster each time`,ok:()=>r7({kind:`endless`,i:0,loop:0,seed:Date.now()%1e6})},{t:`One lantern`,d:`The expedition with a single life`,ok:()=>r7({kind:`one`,i:0,loop:0})},{t:`Maze editor`,d:`Build a maze and play it`,ok:_5},{t:`Field book`,d:`Book ${U.slot} of 3 is open`,ok:g5},{t:`Difficulty`,d:`For the next expedition`,v:()=>Sv[U.diff].label,adj:e=>{let t=Object.keys(Sv);U.diff=t[(t.indexOf(U.diff)+e+4)%4],iv(),Z(`#screen .foot`).textContent=Sv[U.diff].line},f:Sv[U.diff].line}]})}function g5(){let e=e=>{let t=e===U.slot?W:cv(e),n=t?_3({stars:t.stars||{}}):0;return{t:`Book ${e}`,d:t&&(t.unlocked>1||n)?`${n} stars, ${Math.min(35,t.unlocked)} of 35 mazes open`:`Empty`,v:()=>e===U.slot?`open`:``,ok:()=>{ov(e),iv(),T8(`Book ${e} is open`),g5()}}};y8({id:`slots`,title:`Field books`,back:h5,items:[e(1),e(2),e(3),{t:`Empty book ${U.slot}`,soil:`basalt`,ok:()=>m5(`Empty book ${U.slot}?`,`Stars, scores, ghosts and your mazes in this book are deleted for good.`,()=>{lv(U.slot),g5()},g5)}],foot:`Each book keeps its own stars, scores and mazes.`})}function _5(){let e=[...W.mine.map((e,t)=>[e,t]),...r5.map(e=>[e,-1])];y8({id:`mine`,title:`Maze editor`,back:h5,items:[{t:`New maze`,soil:`loam`,off:W.mine.length>=12,ok:()=>{let e=rx(W.mine.length+1);W.mine.push(e),y5(e)}},...e.flatMap(([e,t])=>[{t:e.name||e.id,d:t<0?`From the mods folder`:`${e.beads.length} samples, ${e.moles.length} moles`,soil:`shale`,ok:()=>t<0?r7({kind:`made`,i:0,loop:0,level:e}):v5(e)}])],foot:W.mine.length>=12?`Twelve mazes is the limit for one book.`:`Paint soil, tunnels, stones and moles, then play it.`})}function v5(e){y8({id:`mm`,title:e.name,back:_5,items:[{t:`Play`,ok:()=>r7({kind:`made`,i:0,loop:0,level:e})},{t:`Edit`,ok:()=>y5(e)},{t:`Place`,v:()=>wv[e.place].name,adj:t=>{e.place=(e.place+t+5)%5,sv()}},{t:`Copy as a mod file`,ok:()=>{navigator.clipboard?.writeText(JSON.stringify(e)).then(()=>T8(`Copied. Save it as a .json file in the mods folder.`),()=>T8(`Copying is blocked here`))}},{t:`Delete`,soil:`basalt`,ok:()=>m5(`Delete ${e.name}?`,`It cannot be brought back.`,()=>{W.mine.splice(W.mine.indexOf(e),1),sv(),_5()},()=>v5(e))}]})}var y5=e=>ix(e,{back:_5,save:()=>sv(),play:e=>r7({kind:`made`,i:0,loop:0,level:e,from:`edit`})});function b5(e=Math.min(W.loops,b5.l||0),t){b5.l=e;let n=Math.min(3,W.loops+1),r=t=>`<div class="layer ${wv[t].soil}"><div class="nm">${wv[t].name}<small>${wv[t].depth} m</small></div><div class="row">${p3.filter(e=>e.place===t).map((n,r)=>{let i=t*7+r,a=W.stars[Ex(n.id,e)];return`<button class="flag f ${e||i<W.unlocked?``:`lock off`}" data-m="${n.id}">${r+1}<small>${a?[`clear`,`beads`,`double`,`clean`].map(e=>a[e]?`&#9733;`:`&middot;`).join(``):``}</small></button>`}).join(``)}</div></div>`,i=t=>{let n=p3.find(e=>e.id===t);if(!n||!Z(`.side`))return;let r=Ex(t,e),i=W.stars[r]||{},a=W.best[r];Z(`.side`).innerHTML=`<h2>${a8(n.name)}</h2><p>${a8(n.trick)}</p><p><b>Safe</b> ${a8(n.safe)}</p><p><b>Greedy</b> ${a8(n.greedy)}</p><p>${[[`clear`,`Clear it`],[`beads`,`Take every sample`],[`double`,`Two moles, one stone`],[`clean`,`Under ${t5(n.par)}, no lantern lost`]].map(([e,t])=>`<span class="stars">${i[e]?`&#9733;`:`&#9734;`}</span> ${t}`).join(`<br>`)}</p>${a?`<p>Best <b>${e5(a.s)}</b> points, <b>${t5(a.t)}</b></p>`:``}`};g8({id:`map`,back:f5,first:t?`[data-m=${t}]`:null,onFocus:e=>e.dataset.m&&i(e.dataset.m),html:`<div class="left wide" style="width:min(44rem,100%)"><h1 class="t">Stage map</h1>${n>1?`<div class="tabs">${Tx.slice(0,n).map((t,n)=>`<button class="tab f ${n===e?`chosen`:``}" data-l="${n}">${t}</button>`).join(``)}</div>`:``}<div class="tube col"><div class="scroll">${[0,1,2,3,4].map(r).join(``)}</div><div class="glass"></div></div><div class="foot"><span class="stars">&#9733;</span> ${_3(W)} of 420</div></div><div class="side"></div>`,wire:t=>{t.querySelectorAll(`.flag`).forEach(t=>t._ok=()=>r7({kind:`trip`,i:n5.findIndex(e=>e.id===t.dataset.m),loop:e,picked:1})),t.querySelectorAll(`.tab`).forEach(e=>e._ok=()=>b5(+e.dataset.l))}})}function x5(e=`trip`){let t={trip:`Expedition`,endless:`Endless Dig`,one:`One lantern`},n=W.scores[e]||[];y8({id:`scores`+e,title:`High scores`,back:f5,tabs:`<div class="tabs">${Object.entries(t).map(([t,n])=>`<button class="tab f ${t===e?`chosen`:``}" data-t="${t}">${n}</button>`).join(``)}</div>`,items:Array.from({length:10},(e,t)=>{let r=n[t];return{soil:[`loam`,`loam`,`gravel`,`clay`,`clay`,`shale`,`shale`,`amber`,`basalt`,`basalt`][t],h:`<span class="tally" style="gap:1.4rem"><b class="b" style="width:2.4rem">${t+1}</b><b class="b">${r?a8(r.n):`...`}</b></span>`,v:()=>r?`<b class="b">${e5(r.s)}</b>`:``,d:r?`${r.p}, ${Sv[r.d]?.label||``}`:``,ok:()=>0}}),wire:e=>e.querySelectorAll(`.tab`).forEach(e=>e._ok=()=>x5(e.dataset.t)),foot:`Kept on this device, ten for each way to dig.`})}function S5(){let e=_3(W),t=W.relics.filter(Boolean).length,n=n=>n.relic?t>=n.relic:e>=n.s;y8({id:`goals`,title:`Goals and wardrobe`,wide:1,back:f5,items:[{head:`What Hob wears`},...y3.map((e,t)=>({t:e.n,d:n(e)?``:e.relic?`Find all five buried relics`:`${e.s} stars`,off:!n(e),v:()=>W.outfit===t?`worn`:n(e)?``:`locked`,ok:()=>{W.outfit=t,sv(),d5.i--,d5(),S5()}})),{head:`Goals, ${v3.filter(e=>W.goals[e[0]]).length} of ${v3.length}`},...v3.map(e=>{let t=Math.min(e[3],e[4](W));return{t:e[1],d:e[2],v:()=>W.goals[e[0]]?`<span class="stars">&#9733;</span>`:`${e5(t)} / ${e5(e[3])} ${b8(t/e[3])}`,ok:()=>0}})]})}function C5(e,t=C5.tab||`pic`){C5.tab=t;let n=()=>C5(e,t),r=(e,t,n,r,i,a,o)=>({t,d:n,v:()=>b8((U[e]-r)/(i-r)),adj:t=>{U[e]=Math.max(r,Math.min(i,Math.round((U[e]+t*a)/a)*a)),iv(),o?.()}}),i=(e,t,n,i)=>r(e,t,n,0,1,.1,()=>{hb(),i&&Eb(i)}),a=(e,t,n,r)=>({t,d:n,v:()=>U[e]?`On`:`Off`,adj:()=>{U[e]=+!U[e],iv(),r?.()}}),o=(e,t,n,r,i)=>({t,d:n,v:()=>r[U[e]]??r[0],adj:t=>{U[e]=(U[e]+t+r.length)%r.length,iv(),i?.()}}),s=(e,t,n,r,i)=>({t,d:n,v:()=>U[e]<0?`Level (${r[yv(e,lx.q)]??``})`:r[U[e]],adj:t=>{U[e]=(U[e]+1+t+r.length+1)%(r.length+1)-1,iv(),i?.()}}),c=()=>{lx.prefs(),lx.size(),ux?.st&&(ux.soil.u.uAO.value=[.35,.75,1,1.35][yv(`ao`,lx.q)]??1),ux?.blobs?.forEach(e=>e.visible=yv(`ao`,lx.q)>0)},l=`Changes when the next maze loads`,u={pic:`Display`,det:`Detail`,snd:`Sound`,mix:`Mixer`,ctl:`Controls`,acc:`Access`},d={pic:[{head:`Graphics level`},{t:`Graphics level`,d:`Sets every detail below together. Changing one by hand shows Custom.`,v:()=>(U.tier<0?`Auto (${pv[lx.autoTier].name})`:pv[U.tier].name)+([`aa`,`texq`,`aniso`,`fur`,`soilq`,`shadow`,`soft`,`ao`].some(e=>U[e]>=0)?`, Custom`:``),adj:e=>{U.tier=(U.tier+1+e+5)%5-1;for(let e of[`aa`,`texq`,`aniso`,`fur`,`soilq`,`shadow`,`soft`,`ao`])U[e]=-1;iv(),e7(!0)}},a(`ask`,`Ask at start`,`Shows the graphics choice each time the game opens`),{head:`Screen`},{t:`Resolution`,d:`How much of the screen’s full sharpness is drawn`,v:()=>Math.round(U.res*100)+`%`,adj:e=>{U.res=Math.max(.5,Math.min(1,Math.round((U.res+e*.1)*10)/10)),iv(),lx.size()}},a(`auto`,`Automatic resolution`,`Lowers the drawing size when frames run long, and raises it again`,()=>{lx.auto=!!U.auto,lx.auto||(lx.scale=1,lx.size())}),o(`cap`,`Frame rate limit`,`Saves battery and heat`,[`None`,`30`,`60`,`120`]),a(`fps`,`Show frame rate`),...sx?[{t:`Window`,v:()=>({full:`Full screen`,window:`Window`,borderless:`Borderless`})[U.mode],adj:e=>{let t=[`full`,`window`,`borderless`];U.mode=t[(t.indexOf(U.mode)+e+3)%3],iv(),sx.mode(U.mode)}},a(`uncap`,`Uncapped frame rate`,`Takes effect after a restart`)]:document.fullscreenEnabled?[{t:`Full screen`,v:()=>document.fullscreenElement?`On`:`Off`,adj:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}}]:[],s(`aa`,`Anti-aliasing`,`Smooths jagged edges`,[`Off`,`2x`,`4x`,`8x`],c),{head:`Picture`},{t:`Brightness`,d:`The middle is neutral`,v:()=>b8(U.bright-.6),adj:e=>{U.bright=Math.max(.6,Math.min(1.6,Math.round((U.bright+e*.1)*10)/10)),iv(),ux&&(lx.F.toneMappingExposure.value=ux.L.exp*U.bright)}},r(`contrast`,`Contrast`,``,.8,1.3,.05,c),r(`sat`,`Color strength`,``,0,1.6,.1,c),a(`vig`,`Darker corners`,`A soft frame around the picture`,c),a(`grain`,`Film grain`,``,c),a(`sharpen`,`Sharpening`,`Crisper soil and fur on High and 4K Ultra`,c)],det:[{head:`Surfaces`},s(`texq`,`Texture detail`,`Reloads the soil photographs`,[`Low`,`Medium`,`High`],()=>oy(_v[yv(`texq`,lx.q)])),s(`aniso`,`Texture sharpness at angles`,``,gv.map(e=>e+`x`),()=>sy(gv[yv(`aniso`,lx.q)])),s(`fur`,`Fur and model detail`,l,[`Low`,`Medium`,`High`,`Ultra`],()=>{Sy.shells=vv[yv(`fur`,lx.q)]}),s(`soilq`,`Soil detail`,l,[`Low`,`Medium`,`High`]),{head:`World`},o(`view`,`View distance`,`How far the haze starts`,[`Near`,`Normal`,`Far`]),o(`grass`,`Grass and clutter`,l,[`Sparse`,`Normal`,`Lush`]),o(`fog`,`Fog and haze`,``,[`Off`,`Normal`,`Thin`]),o(`parts`,`Particles`,`Dust, clods and sparks. `+l,[`Few`,`Normal`,`Many`]),a(`wx`,`Weather`,`Snowing ash, motes, pollen and rain`,()=>{ux?.wx&&(ux.wx.visible=!!U.wx),ux?.rain&&(ux.rain.visible=!!U.wx)}),{head:`Light`},s(`shadow`,`Shadows`,l,[`Off`,`Low`,`Medium`,`High`,`Ultra`],c),s(`soft`,`Soft shadow edges`,``,[`Off`,`On`],c),s(`ao`,`Ambient occlusion`,`Darkens tunnel corners and grounds the cast`,[`Off`,`Contact`,`Normal`,`Deep`],c),o(`refl`,`Reflections`,`Light caught by amber, brass and wet ground`,[`Off`,`Low`,`Normal`,`High`],c),o(`glow`,`Glow`,`Bloom around bright things`,[`Off`,`Soft`,`Normal`,`Strong`],c)],snd:[{head:`Volume`},i(`master`,`Master`,``,`bead`),i(`music`,`Music`),i(`sfx`,`Effects`,``,`bead`),i(`air`,`Surroundings`),i(`menu`,`Menus`,``,`tick`),i(`steps`,`Footsteps`,``,`step`),i(`warn`,`Warnings`,`Mole sniffs, creaks and alarms`,`sniff`),i(`dig`,`Digging`,``,`loam`),{head:`Muting`},a(`mute`,`Mute all`,``,hb),a(`bgmute`,`Mute when in the background`,`Off: keeps playing when you switch away`),{head:`Music`},{t:`Soundtrack`,d:`The new Beta band, or the first version’s music`,v:()=>U.track===`classic`?`Classic`:`New`,adj:()=>{U.track=U.track===`classic`?`new`:`classic`,iv(),Cb()}},a(`layers`,`Music follows the danger`,`Adds layers as moles close in`,hb),a(`pmusic`,`Music while paused`),o(`fadeT`,`Music crossfade`,``,[`Quick`,`Normal`,`Slow`]),a(`alarm`,`Last lantern alarm`,`A warning when only one lantern is left`)],mix:[{head:`Output`},a(`mono`,`Mono`,`Both ears hear everything`,hb),r(`width`,`Stereo width`,``,0,1.5,.25,hb),{t:`Balance`,v:()=>U.bal?(U.bal<0?`Left `:`Right `)+Math.round(Math.abs(U.bal)*100)+`%`:`Centre`,adj:e=>{U.bal=Math.max(-1,Math.min(1,Math.round((U.bal+e*.1)*10)/10)),iv(),hb(),Eb(`bead`,0)}},a(`night`,`Night mode`,`Evens out loud and quiet`,hb),r(`bass`,`Bass`,``,-2,2,.5,hb),r(`treble`,`Treble`,``,-2,2,.5,hb),o(`echo`,`Cave echo`,``,[`Off`,`Normal`,`Big`],hb),{head:`Try it`},{t:`Sound test`,d:`Play every tune and sound`,soil:`amber`,ok:()=>w5(n)}],ctl:[{head:`Controls`},a(`walk`,`Keep walking`,`One press sets Hob going, good for one hand`),a(`hold`,`Hold to pump`,`Off: tap for each puff`),a(`buzz`,`Vibration`),a(`pad`,`Corner pad on touch screens`),...[`up`,`down`,`left`,`right`,`pump`,`pause`,`again`].map(e=>({t:{pump:`Pump and thump`,pause:`Pause`,again:`Restart maze`}[e]||e[0].toUpperCase()+e.slice(1),v:()=>U.keys[e].filter(Boolean).map(e=>`<span class="key">${a8(g6(e))}</span>`).join(` `)+(U.padmap[e]==null?``:` <span class="key">${_6[U.padmap[e]]}</span>`),ok:t=>{t.querySelector(`.v`).textContent=`Press a key or button`,setTimeout(()=>u6(t=>{if(t.key&&t.key!==`Escape`){for(let e in U.keys)U.keys[e]=U.keys[e].map(e=>e===t.key?``:e);U.keys[e]=[t.key,U.keys[e][0]].slice(0,2),U.keys.pause.some(Boolean)||(U.keys.pause=[`Escape`,``])}t.pad!=null&&U.padmap[e]!=null&&(U.padmap[e]=t.pad),iv(),n()}),60)}})),{t:`Put the controls back`,soil:`basalt`,ok:()=>{U.keys=structuredClone(nv.keys),U.padmap=structuredClone(nv.padmap),iv(),n()}},{t:`Controller test`,d:`Shows every button and stick as the game reads them`,soil:`amber`,ok:()=>T5(n)}],acc:[{head:`Seeing`},o(`cvd`,`Color vision`,`Moves colors so nothing depends on red against green or blue against yellow`,[`Normal`,`Red-green`,`Blue-yellow`],c),a(`hivis`,`High visibility`,`A bright edge around Hob, the moles and the stones`,c),a(`big`,`Larger text`,``,E5),a(`close`,`Close camera`,`Follows Hob instead of showing the whole maze`),a(`marks`,`Mole signs`,`Shows what each mole wants, and where a stone will land`),{head:`Comfort`},{t:`Screen shake`,v:()=>b8(U.shake),adj:e=>{U.shake=Math.max(0,Math.min(1,Math.round((U.shake+e*.25)*4)/4)),iv()}},o(`flash`,`Flash softening`,`Softens lightning and the gold sunstone wash`,[`Off`,`Some`,`Strong`]),a(`calm`,`Gentle effects`,`Less shake, no slow motion or lightning`),{head:`Hearing`},a(`caps`,`Sound captions`,`Writes important sounds on screen`),a(`cues`,`On-screen sound cues`,`The screen edge glows on the side a warning comes from`),{head:`Help while you dig`},a(`hints`,`Hints`),a(`ghost`,`Ghost of your best run`),a(`scenes`,`Story scenes`),{t:`Difficulty`,d:`For the next expedition`,v:()=>Sv[U.diff].label,adj:e=>{let t=Object.keys(Sv);U.diff=t[(t.indexOf(U.diff)+e+4)%4],iv()}}]},f={pic:[`tier`,`ask`,`res`,`auto`,`cap`,`fps`,`aa`,`bright`,`contrast`,`sat`,`vig`,`grain`,`sharpen`],det:[`texq`,`aniso`,`fur`,`soilq`,`view`,`grass`,`fog`,`parts`,`wx`,`shadow`,`soft`,`ao`,`refl`,`glow`],snd:[`master`,`music`,`sfx`,`air`,`menu`,`steps`,`warn`,`dig`,`mute`,`bgmute`,`track`,`layers`,`pmusic`,`fadeT`,`alarm`],mix:[`mono`,`width`,`bal`,`night`,`bass`,`treble`,`echo`],ctl:[`walk`,`hold`,`buzz`,`pad`],acc:[`cvd`,`hivis`,`big`,`close`,`marks`,`shake`,`flash`,`calm`,`caps`,`cues`,`hints`,`ghost`,`scenes`]},p=e=>{for(let n of e?Object.values(f).flat():f[t])U[n]=structuredClone(nv[n]);e&&(U.keys=structuredClone(nv.keys),U.padmap=structuredClone(nv.padmap)),iv(),hb(),Cb(),e7(!0),E5(),n(),T8(e?`Every setting is back to its start`:`${u[t]} is back to its start`)},m=[...d[t],{head:`Reset`},{t:`Reset ${u[t].toLowerCase()}`,soil:`basalt`,ok:()=>m5(`Reset ${u[t].toLowerCase()}?`,`Only the settings on this page go back to their start.`,()=>p(0),n)},{t:`Reset everything`,soil:`basalt`,ok:()=>m5(`Reset every setting?`,`Saves, stars and scores are kept.`,()=>p(1),n)}];y8({id:`opts`+t,title:`Settings`,wide:1,back:e,first:`.slab.f`,tabs:`<div class="tabs">${Object.entries(u).map(([e,n])=>`<button class="tab f ${e===t?`chosen`:``}" data-t="${e}">${n}</button>`).join(``)}</div>`,wire:t=>t.querySelectorAll(`.tab`).forEach(t=>t._ok=()=>C5(e,t.dataset.t)),items:m,foot:`Amberdeep Beta 0.9. Use the shoulder buttons, Q and E, or tap a tab to change page.`})}function w5(e){pb();let t=n8();y8({id:`sndtest`,title:`Sound test`,wide:1,back:()=>{Sb(`menu`),e()},items:[{head:U.track===`classic`?`Classic soundtrack`:`New soundtrack`},...t.tunes.flatMap(([e,t])=>t.map((t,n)=>({t:e[0].toUpperCase()+e.slice(1)+(t?`, ${t}`:``),d:n?`Adds the ${t} layer`:``,soil:`clay`,ok:()=>r8(e,n)}))),{head:`Sounds`},...t.sfx.map(e=>({t:e,soil:`shale`,ok:()=>Eb(e.replace(/_$/,``)+(/^puff/.test(e)?`_`:``),0,1)}))],foot:`Judge these first: the five place tunes with all three layers, then the menu and victory tunes.`})}function T5(e){let t=!0;g8({id:`padtest`,back:()=>{t=!1,e()},html:`<div class="left wide"><h1 class="t">Controller test</h1><p class="sub" id="pdn">Press any button on the controller.</p><div class="padtest" id="pdb"></div><p class="sub" id="pda"></p><button class="tab f">Back</button><p class="foot">Hold Back on the controller, or press Escape, to leave.</p></div>`,wire:n=>n.querySelector(`.tab`)._ok=()=>{t=!1,e()}});let n=()=>{if(!t||h8()!==`padtest`)return;let e=[...navigator.getGamepads?.()||[]].find(Boolean);e&&(Z(`#pdn`).textContent=e.id.slice(0,60)+(e.mapping===`standard`?``:` (unusual layout: use Controls to remap)`),Z(`#pdb`).innerHTML=e.buttons.map((e,t)=>`<b class="${e.pressed?`on`:``}">${_6?.[t]??`B`+t}</b>`).join(``),Z(`#pda`).textContent=`Sticks: `+e.axes.map(e=>e.toFixed(2)).join(`  `)),requestAnimationFrame(n)};n()}var E5=()=>document.documentElement.classList.toggle(`big`,!!U.big);function e7(e){let t=o5(),n=pv[t],r=lx.texSize;Sy.shells=vv[yv(`fur`,n)],lx.q!==n||e?lx.setTier(t):lx.prefs();let i=_v[yv(`texq`,n)];i!==r&&(lx.texSize=i,oy(i)),sy(gv[yv(`aniso`,n)])}function t7(e){g8({id:`help`,back:e,html:`<div class="left wide"><h1 class="t">Help and credits</h1><p class="sub">Amberdeep Beta 0.9</p><div class="tube col"><div class="scroll page" id="pg"><h3>How to dig</h3><p>${o6.kind===`touch`?`Swipe`:o6.kind===`pad`?`Stick or D-pad`:`Arrow keys or WASD`}: walk and dig. <span class="key">${a8(v6(`pump`))}</span>: puff up the mole in front of you, or thump the ground when nobody is there.</p><p>Moles are blind. They run to sound, so a thump calls every mole within eleven cells.</p><p>Dig up under a stone and Hob holds it on his helmet for a few seconds. Thump, wait for company, step aside.</p><p>Take every sample, or send every mole home. A puffed mole drifts off and comes back once wearing a patch. A flattened one stays out.</p><p>A sunstone turns the hunt around: touch the moles while the maze is gold.</p><p>Moles cannot hear you in the four corner lamps, but each lamp burns for only six seconds.</p><h3>The soils</h3><table>${[[`Loam`,`quick and fairly quiet`],[`Gravel`,`loud, and pours down behind you`],[`Clay`,`slow and muffled, and closes again unless there is timber`],[`Shale`,`splits fast sideways and slowly up and down`],[`Amber`,`slippery once dug: you slide to the next wall`],[`Basalt`,`slow and loud`],[`Ash`,`fast and silent`],[`Root`,`only Hob can cut it`],[`Bone`,`nobody can dig it, and some of it moves`]].map(e=>`<tr><td><b>${e[0]}</b></td><td>${e[1]}</td></tr>`).join(``)}</table><h3>The moles</h3><table>${Object.values(Cv).map(e=>`<tr><td><b>${e.name}</b></td><td>${e.habit}</td></tr>`).join(``)}</table><h3>Credits</h3><p>Produced by Jack Orville Rose Jr</p><p>Game, story, mazes, plush cast, music and sounds made for Amberdeep. The Beta adds new light, a new soundtrack (the first one stays as Classic) and fuller settings.</p><p>Photographed surfaces and plants: Poly Haven, CC0. 3D engine: Three.js, MIT License. Typefaces: Bungee and Rubik, SIL Open Font License. App shell: Electron, MIT License.</p><p>${sx?`Mods: put .json files in the mods folder inside %APPDATA%\\Amberdeep.`:`Your saves stay in this browser.`}</p></div><div class="glass"></div></div><div class="foot"><button class="tab f">Back</button></div></div>`,wire:t=>t.querySelector(`.tab`)._ok=e,keys:e=>e===`up`||e===`down`?(Z(`#pg`).scrollBy({top:e===`up`?-110:110,behavior:`smooth`}),!0):!1})}function n7(e){if(e.kind===`made`)return e.level;if(e.kind===`endless`){if(e.i%6==5)return m3[(e.i/6|0)%3];let t=f2(e.seed+(e.i/35|0)*77),n=p3.map((e,t)=>t).sort((e,t)=>0);for(let e=n.length-1;e;e--){let r=t()*(e+1)|0;[n[e],n[r]]=[n[r],n[e]]}let r=p3[n[e.i%35]];return(e.seed+e.i*7)%2?l2(r):r}return n5[e.i%n5.length]}function r7(e){$={score:0,t:0,lives:e.kind===`one`?1:Sv[U.diff].lives,diff:U.diff,from0:e.i,...e},(e.kind===`trip`||e.kind===`endless`)&&(W.run=null),pb(),a7(!0)}var i7=()=>{$&&($.kind===`trip`||$.kind===`endless`)&&(W.run={kind:$.kind,i:$.i,loop:$.loop,seed:$.seed,score:$.score,lives:$.lives,diff:$.diff,t:$.t},sv())};function a7(e){let t=n7($),n=c3[t.id];e&&n&&U.scenes&&$.kind!==`endless`&&$.kind!==`made`&&!($.loop&&n!==`intro`&&n!==`lake`)&&!($.picked&&W.seen[n])?s7(n,()=>o7(t)):o7(t)}function o7(e){fx=null,px?.dispose(),px=null,$.picked=0;let[t,n]=function(e){if(e.kind===`endless`){let t=e.i%7;return[t===3||t===5,t===6||t===5]}let t=e.loop;return[t%3==1||t>3,t%3==2||t>4]}($),r=$.kind===`made`?6:$.kind===`endless`?$.i*1.2:p3.findIndex(t=>t.id===e.id),i=(r<0?(e.place||0)*7+6:r)+$.loop*14;i7(),e7(),Q=new p2(e,{diff:$.diff,tier:i,lives:$.lives,score:$.score,night:t,storm:n,seed:11+$.i});let a=U.ghost&&$.kind!==`made`?uv.get(Ex(e.id,$.loop)):null;u5(Q,{night:t,storm:n,flags:$.kind===`made`?[0,1]:[e.place,i5(e)+1],ghost:a?.p}),_x=[],gx=yx=vx=0,xx=e.id===`g1`&&U.hints&&!W.stars.g1?0:null,bx={},dx=`play`,Sx=0,m8(),w8.clearPops(),w8.show(!0),w8.setTouch(o6.kind===`touch`),w8.core(e.place||0,i5(e),7,e.name),w8.score(Q.score,1),w8.lives(Q.lives),w8.clock(e.friend||e.lap?Q.clock:null),w8.hint(``),l6(!0),Sb(e.friend?`bonus`:e.lap?`victory`:wv[e.place||0].id),Tb(wv[e.place||0].id),bb(wv[e.place||0].id),w8.title(e.name,e.friend?`Posy helps. Take everything!`:e.lap?`Everyone is a friend now. Lead them home.`:U.hints?e.trick:``,2.6),mx=0}function s7(e,t){dx=`scene`,m8(),w8.show(!1),l6(!1),ux?.dispose(),ux=null,e7(),px=new f3(lx,e,{outfit:a5(),bright:U.bright,shake:U.shake});let n=px.v,r=px;px.dispose=()=>{n.dispose(),ux===n&&(ux=null),px===r&&(px=null)},ux=n,px.then=t,px.onSound=e=>Eb(e,0,.8),Sb(e===`lake`?`victory`:`scene`),Tb(wv[px.d.level.place].id),wx=0,Z(`#skip`).hidden=!1,Z(`#skip span`).textContent=o6.kind===`touch`?`Hold to skip`:`Hold ${v6(`pump`)} to skip`}function c7(){dx===`play`&&Q.state!==`done`&&(dx=`pause`,l6(!1),t8(.5,.2),_b(!0),y8({id:`pause`,title:`Paused`,back:l7,items:[{t:`Keep digging`,soil:`loam`,ok:l7},{t:`Restart maze`,d:$.kind===`one`?`Not on one lantern`:`Score goes back to where this maze began`,soil:`clay`,off:$.kind===`one`,ok:u7},{t:`Settings`,soil:`shale`,ok:()=>C5(()=>{dx=`play`,ux.o.marks=U.marks,ux.o.close=U.close,c7()})},{t:`Help`,soil:`amber`,ok:()=>t7(()=>{dx=`play`,c7()})},{t:$.kind===`made`?`Leave`:`Save and leave`,d:$.kind===`trip`||$.kind===`endless`?`You come back to the start of this maze`:``,soil:`basalt`,ok:d7}],side:`<h2>${a8(Q.level.name)}</h2>${Q.level.trick?`<p>${a8(Q.level.trick)}</p><p><b>Safe</b> ${a8(Q.level.safe)}</p><p><b>Greedy</b> ${a8(Q.level.greedy)}</p>`:``}`}))}function l7(){m8(),_b(!1),dx=`play`,l6(!0),mx=0,ux.o.marks=U.marks,w8.setTouch(o6.kind===`touch`)}function u7(){$.kind!==`one`&&o7(n7($))}function d7(){_b(!1),i7();let e=$?.kind===`made`;fx=$=null,d5.i=(d5.i??0)-1,f5(),e&&_5()}function f7(){let e=Q.level,t=Q.stats,n=W.tot;if(n.dug+=t.dug,n.crush+=t.crush,n.dbl+=+(t.best>=2),n.trip+=+(t.best>=3),n.pops+=t.pops,n.near+=t.near,n.time+=t.t,n.beads+=Q.beadsAll-Q.beads.size,n.chain=Math.max(n.chain,t.chain),Q.gotRelic&&!W.relics[e.place]&&(W.relics[e.place]=1,T8(`A buried relic. `+(5-W.relics.filter(Boolean).length?`${5-W.relics.filter(Boolean).length} left to find.`:`That is all five!`))),Q.result===`won`&&($.score=Q.score,$.lives=Q.lives,$.t+=t.t,n.mazes++,e.friend&&Q.how===`perfect`&&n.perfect++,$.kind===`endless`&&(n.endless=Math.max(n.endless||0,$.i+1)),$.kind===`one`&&(n.one=Math.max(n.one||0,(e.place||0)+1)),$.kind===`made`&&(n.made=1),p3.some(t=>t.id===e.id)&&$.kind!==`made`)){let n=$.kind===`endless`?0:$.loop,r=Ex(e.id,n),i=W.stars[r]||{},a=Q.stars;if($.kind!==`endless`){W.stars[r]=Object.fromEntries([`clear`,`beads`,`double`,`clean`].map(e=>[e,i[e]||a[e]?1:0])),n||(W.unlocked=Math.max(W.unlocked,Math.min(35,p3.findIndex(t=>t.id===e.id)+2)));let o=W.best[r],s=Q.score-(Q.o.score||0);(!o||s>o.s)&&uv.set(r,{p:_x,s}),W.best[r]={s:Math.max(s,o?.s||0),t:Math.min(t.t,o?.t||1e9)}}}for(let e of v3)!W.goals[e[0]]&&e[4](W)>=e[3]&&(W.goals[e[0]]=1,T8(`Goal: `+e[1]),e8(`star`));sv(),Q.result===`won`?function(e){dx=`clear`,l6(!1);let t=Q,n=t.stars,r=(e,t,n=``)=>({h:`<span class="tally">${e}</span>`,v:()=>t,soil:n,ok:a}),i=e.lap;function a(){dx===`clear`&&(dx=`x`,function(e){$.kind===`made`?(fx=$=null,d5(),f5(),_5()):e.id===`lap`?(W.loops=Math.max(W.loops,$.loop+1),$.kind===`one`&&(W.loops=Math.max(W.loops,1)),sv(),$.i=0,$.loop++,w8.show(!1),T8($.loop<3?`${Tx[$.loop]} loop. Everyone is faster now.`:`Another loop, faster still.`),a7(!1)):($.i++,a7(!0))}(e))}let o=[[`clear`,`Clear`],[`beads`,`Every sample`],[`double`,`Two with one stone`],[`clean`,`Under ${t5(e.par||0)}, no lantern lost`]];y8({id:`clear`,title:i?`The lake is found`:e.friend?t.how===`perfect`?`Perfect!`:`Time!`:`Maze clear`,first:`.slab.f`,back:a,items:[{t:$.kind===`made`?`Done`:`Dig deeper`,soil:`amber`,ok:a},r(`Score`,e5(t.score),`loam`),...e.friend||i?[]:[r(`Time `+t5(t.stats.t),`+`+e5(t.timeBonus),`gravel`)],r(`Samples`,t.beadBonus?`+`+e5(t.beadBonus):`${t.beads.size} left`,`clay`),...e.friend||i||$.kind===`made`?[]:o.map(([e,t])=>r(`<span class="stars">${n[e]?`&#9733;`:`&#9734;`}</span> ${t}`,``,n[e]?`amber`:`basalt`)),...e.friend||$.kind===`made`||i?[]:[{t:`Play it again`,soil:`shale`,ok:()=>{$.score=Q.o.score||0,$.lives=Math.max(1,Q.o.lives),u7()}}]],foot:i?`Night falls. The moles want another round, and they are quicker in the dark.`:``})}(e):function(e){dx=`over`,l6(!1),W.run=null,sv(),Sb(`scene`);let t=$.kind===`endless`?`endless`:$.kind===`one`?`one`:`trip`,n=W.scores[t]||[],r=Q.score,i=$.kind!==`made`&&r>0&&(n.length<10||r>n[9].s),a=()=>y8({id:`over`,title:`Out of lanterns`,first:`.slab.f`,back:()=>{fx=$=null,d5(),f5()},items:[{t:`Dig again`,d:$.kind===`one`?`From the garden`:$.kind===`endless`?`A new shuffle`:`${e.name}, score from zero`,soil:`amber`,ok:()=>{let e=$;if(e.kind===`made`)return r7({...e});if(e.kind===`one`)return r7({kind:`one`,i:0,loop:0});if(e.kind===`endless`)return r7({kind:`endless`,i:0,loop:0,seed:Date.now()%1e6});r7({kind:`trip`,i:e.i,loop:e.loop,picked:1})}},{t:`Stage map`,soil:`clay`,ok:()=>{fx=$=null,d5(),dx=`title`,Sb(`menu`),b5()}},{t:`High scores`,soil:`shale`,ok:()=>{fx=$=null,d5(),dx=`title`,Sb(`menu`),x5(t)}},{t:`Title`,soil:`basalt`,ok:()=>{fx=$=null,d5(),f5()}}],side:`<h2>${e5(r)} points</h2><p>${a8(e.name)}</p>`});i?function(e,t){let n=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,r=[...(W.name||`HOB`).padEnd(3,`A`)].map(e=>Math.max(0,n.indexOf(e)));g8({id:`ini`,back:()=>t(r.map(e=>n[e]).join(``)),first:`[data-i="3"]`,html:`<div class="left"><h1 class="t">A new high score</h1><p class="sub">${e5(e)} points. Leave your initials.</p><div class="ini">${[0,1,2].map(e=>`<button class="f" data-i="${e}"></button>`).join(``)}</div><button class="tab f" data-i="3" style="align-self:flex-start">Write it in</button><p class="foot">Up and down change a letter.</p></div>`,keys:e=>{let t=Z(`#screen .focus`),i=+t?.dataset.i;return(e===`up`||e===`down`)&&i<3&&(r[i]=(r[i]+(e===`up`?1:-1)+36)%36,t.textContent=n[r[i]],e8(`tick`),!0)},wire:e=>{e.querySelectorAll(`.f`).forEach(e=>{let i=+e.dataset.i;i<3?(e.textContent=n[r[i]],e._ok=()=>{r[i]=(r[i]+1)%36,e.textContent=n[r[i]]}):e._ok=()=>{W.name=r.map(e=>n[e]).join(``),t(W.name)}})}})}(r,i=>{n.push({n:i,s:r,p:e.name,d:$.diff}),n.sort((e,t)=>t.s-e.s),W.scores[t]=n.slice(0,10),sv(),a()}):a()}(e)}var p7={bead:0,pop:``,keep:`big1`,relic:`big1`,near:``};function m7(e){let t=e=>Math.max(-1,Math.min(1,(e-13.5)/15)),n=Eb,r=e.m,i=e.r;switch(e.type){case`dig`:n(xv[e.soil].n===`bone`?`shale`:xv[e.soil].n,t(e.x),e.who===Q.P?.85:.3);break;case`step`:n(`step`,t(e.x),.5);break;case`bump`:n(`bump`,t(e.x),.5);break;case`slide`:n(`slide`,t(e.x),.7);break;case`bead`:n(`bead`,t(e.x),e.mine?.8:.4,2**(Math.min(14,e.n-1)/12));break;case`vein`:n(`vein`),U.hints&&!bx.vein&&!W.seen.vein&&(bx.vein=W.seen.vein=1,w8.hint(`A second vein has lit up.`));break;case`thump`:n(`thump`,t(e.x)),h6(18,.3,.2);break;case`lured`:n(`lured`,0,.8);break;case`wary`:n(`wary`,t(r.x),.6);break;case`puff`:n(`puff${Math.min(5,e.n)}_`,t(r.x)),h6(14,.5,.1);break;case`hiss`:n(`hiss`,t(r.x),.6);break;case`float`:n(`pop`,t(r.x));break;case`flat`:n(`squash`,t(r.x)),h6(40,.6,.8);break;case`back`:n(`back`,t(r.x));break;case`join`:n(`join`,t(r.x),1,1+e.n*.08);break;case`wobble`:n(`wobble`,t(i.x),.8,i.kind===`pot`?1.5:1);break;case`held`:n(`held`,t(i.x),.8);break;case`strain`:n(`strain`,t(i.x));break;case`fall`:n(`fall`,t(i.x),.7);break;case`land`:n(`land`,t(i.cx),.95),h6(30,.3,.7);break;case`burst`:n(`burst`,t(i.x),.8);break;case`roll`:n(`roll`,t(i.x));break;case`clack`:n(`clack`,t(i.x));break;case`boom`:n(`boom`,t(e.x)),h6(90,1,1);break;case`splat`:n(`splat`,t(e.x));break;case`stuck`:n(`stuck`,t(r.x));break;case`creak`:Math.random()<.5&&n(`creak`,t(e.c%28),.5);break;case`squeeze`:Math.random()<.5&&n(`squeeze`,t(e.c%28),.5);break;case`pour`:Math.random()<.35&&n(`pour`,t(e.to%28),.5);break;case`gatewarn`:n(`gatewarn`);break;case`gate`:n(`gate`);break;case`steamwarn`:n(`steamwarn`,t(e.v.x),.7);break;case`steam`:n(`steam`,t(e.v.x),.8);break;case`breach`:n(`breach`,t(e.c%28));break;case`cool`:n(`cool`,t(e.c%28),.4);break;case`melt`:n(`melt`,t(e.c%28),.5);break;case`power`:n(`power`),Sb(`power`),h6(60,.6,.6);break;case`powerlow`:n(`powerlow`);break;case`powerend`:n(`powerend`),Q.state===`play`&&Sb(wv[Q.level.place||0].id);break;case`caught`:n(`caught`),t8(.25,1.4),e.by,h6(120,.9,.9),w8.lives(Q.lives),U.alarm&&Q.lives===1&&setTimeout(()=>Eb(`alarm`,0,.55),900);break;case`over`:n(`over`);break;case`clear`:n(`clear`),t8(.35,1.6);break;case`life`:n(`life`),w8.lives(Q.lives);{let[t,n]=ux.screen(e.x,e.y);w8.pop(t,n-30,`Extra lantern`,`big1`)}break;case`near`:n(`near`,t(r.x),.9);break;case`last`:n(`alarm`);break;case`flip`:n(`flip`,0,.7);break;case`sniff`:n(`sniff`,t(r.x),.5);break;case`keepsake`:n(`payout`),U.hints&&!W.seen.keep&&(W.seen.keep=1,w8.hint(`Two at once! A keepsake dropped out of the rubble.`));break;case`keep`:n(`keep`);break;case`relic`:n(`relic`);break;case`crush`:e.n>1&&(n(`crush2`,t(e.x)),t8(.4,.5));break;case`nookout`:n(`nookout`);break;case`payout`:n(`payout`),w8.title(`All sent home`,`Grab what is left`,1.6);break;case`respawn`:Sb(Q.level.lap?`victory`:wv[Q.level.place||0].id);break;case`points`:{let[t,n]=ux.screen(e.x,e.y);if(e.kind===`bead`)e.n>=100&&e.n%50==0&&w8.pop(t,n-14,`+`+e.n);else if(/^crush/.test(e.kind||``)){let r=+e.kind.slice(5);w8.pop(t,n-20,(r>1?[``,``,`Two at once! `,`Three! `,`Four! `,`Five! `,`All six! `][r]:``)+e5(e.n),r>1?`big1`:``)}else w8.pop(t,n-20,e.kind===`near`?`Close! +100`:e5(e.n),p7[e.kind]||``)}}}function h7(e,t){for(let e of[Q.P,Q.friend,...Q.moles,...Q.rocks])e&&(e.ox=e.x,e.oy=e.y);Q.step(e,t);for(let e of Q.drain())e.type===`caught`&&(ux.by=e.by),U.calm&&e.type,ux.event(e),dx===`play`&&m7(e)}var g7=e=>{for(let t of[Q.P,Q.friend,...Q.moles,...Q.rocks])if(t){let n=Math.abs(t.x-t.ox)>2||Math.abs(t.y-t.oy)>2||t.ox==null;t.rx=n?t.x:t.ox+(t.x-t.ox)*e,t.ry=n?t.y:t.oy+(t.y-t.oy)*e}},_7=1/120;function v7(e){requestAnimationFrame(v7);let t=[0,30,60,120][U.cap]||0;if(t&&e-hx<1e3/t-1.5)return;let n=e-hx;hx=e,y7(Math.min(.1,n/1e3),n)}function y7(e,t=16){let n=function(e){let t=[...navigator.getGamepads?.()||[]].find(e=>e&&e.connected),n=null;if(t){let r=t.buttons.map(e=>e.pressed),i=e=>r[e]&&!n6[e],[a,o]=t.axes;r[12]?n=`up`:r[13]?n=`down`:r[14]?n=`left`:r[15]?n=`right`:Math.hypot(a,o)>.5&&(n=Math.abs(a)>Math.abs(o)?a>0?`right`:`left`:o>0?`down`:`up`),(n||r.some(Boolean))&&c6(`pad`);let s=U.padmap;if(t6&&r.some((e,t)=>e&&!n6[t])){let e=t6;t6=null,e({pad:r.findIndex((e,t)=>e&&!n6[t])})}else w3?(i(s.pump)&&(b3.hit=!0),i(s.pause)&&C3(`pause`),i(s.again)&&U.padAgain&&C3(`again`)):(i(0)&&C3(`ok`),(i(1)||i(9))&&C3(`back`),i(4)&&C3(`prev`),i(5)&&C3(`next`),n&&(i6-=e,n!==r6||i6<=0)&&(C3(n),i6=n===r6?.11:.34));b3.padHold=r[s.pump],n6=r}else b3.padHold=!1;r6=n;let r=n||S3[0]||T3,i=w3&&r?d6[r]:[0,0];b3.x=i[0],b3.y=i[1],e6&&=(b3.hit=!0,!1);let a=x3.has(`pump`)||E3||b3.padHold;b3.hold=(U.hold||b3.hold)&&a;let o={x:b3.x,y:b3.y,hit:b3.hit,hold:a&&!!U.hold};return b3.hit=!1,o}(e);if(dx!==`boot`){if((lx.w!==innerWidth||lx.h!==innerHeight)&&(lx.size(),ux&&(ux.o.pad=dx===`title`?{l:innerWidth>900?.36:0,t:0}:c5())),dx===`scene`){if(wx=Z(`#skip`).on?Math.min(1,wx+e/.7):Math.max(0,wx-e*2),Z(`#skip`).style.setProperty(`--p`,wx),px.update(e,e)||wx>=1){(function(){let e=px;if(Z(`#skip`).hidden=!0,!e)return;W.seen[e.id]=1,sv();let t=e.then;e.dispose(),ux=px=null,t()})();return}}else if(ux&&Q){let t=e;ux.freeze>0&&dx===`play`?(ux.freeze-=e,t=0):dx===`play`&&!U.calm&&(t*=ux.slow);let r=dx===`play`||dx===`title`||dx===`clear`||dx===`over`;if(r||(t=0),dx===`title`){d5.t+=e;let n=t/_7;for(let e=0;e<Math.min(8,Math.round(n));e++)h7(_7,fx.think(Q,_7));Q.P.rx=Q.P.ry=null;for(let e of[...Q.moles,...Q.rocks])e.rx=e.ry=null;(Q.state===`done`||d5.t>40)&&d5()}else if(dx===`play`){for(mx+=t,n.hit&&(Sx=1);mx>=_7;){let e=Q.stats.t;h7(_7,{x:n.x,y:n.y,hit:!!Sx,hold:n.hold}),Sx=0,mx-=_7,Q.state!==`done`&&Q.stats.t>e&&(vx+=_7)>=.1&&(vx-=.1,_x.length<7200&&_x.push(Math.round(Q.P.x*10)/10,Math.round(Q.P.y*10)/10))}g7(mx/_7),w8.score(Q.score,e),(Q.level.friend||Q.level.lap)&&w8.clock(Math.max(0,Q.clock)),function(){if(xx==null||Q.state!==`play`)return;let e=Q,t=e.P,n=e=>`<b>${a8(v6(e))}</b>`,r=o6.kind===`touch`?`Swipe`:o6.kind===`pad`?`Use the stick`:`Use the arrow keys`;xx===0?(w8.hint(`${r} to walk and dig. Pick up the glowing samples.`,6),xx=1):xx===1&&e.stats.t>7?(w8.hint(`Dig up under a stone and hold it. ${n(`pump`)} thumps the ground to call the moles.`,7),xx=2):xx===2&&e.rocks.some(e=>e.st===`held`)?(w8.hint(`Hob is holding it. Thump, then step aside when they come.`,5),xx=3):(xx===2||xx===3)&&!bx.pump&&e.moles.some(e=>e.st===`hunt`&&Math.hypot(e.x-t.x,e.y-t.y)<4)&&e.stats.t>15&&(bx.pump=1,w8.hint(`Hold ${n(`pump`)} to puff up a mole that is in line with you.`,5))}();let r=0;for(let e of Q.moles)if(e.st===`hunt`){let t=Math.hypot(e.x-Q.P.x,e.y-Q.P.y);r=Math.max(r,t<4.5?1:t<9?.55:.1)}Q.alive===1&&!Q.away&&Q.level.moles.length>1&&(r=Math.max(r,.8)),gx=r>gx?r:gx+(r-gx)*Math.min(1,e*.5),wb(gx),Q.state===`done`&&(yx+=e)>(Q.result===`won`?1.5:1.8)&&f7()}ux?.update(r?t:0,e)}if(w8.pops(e),U.fps){Cx+=(1e3/Math.max(1,t)-Cx)*.05;let e=Z(`#fps`);e.hidden=!1,e.textContent=Math.round(Cx)+` fps`}else Z(`#fps`).hidden=!0;ux&&!y7.nodraw&&lx.draw(),t>0&&lx.tune(t)}}(e=>C3=e)((e,t)=>{pb(),dx===`scene`?((e===`ok`||e===`back`)&&(Z(`#skip`).on=!0),e===`back`&&(wx=1)):dx===`play`?e===`pause`?c7():e===`again`&&Q.state!==`done`&&u7():t&&e===`ok`||v8(e)}),addEventListener(`keyup`,()=>Z(`#skip`).on=!1),addEventListener(`pointerdown`,()=>{pb(),dx===`scene`&&(Z(`#skip`).on=!0)}),addEventListener(`pointerup`,()=>Z(`#skip`).on=!1),setInterval(()=>{if(dx===`scene`){let e=[...navigator.getGamepads?.()||[]].find(Boolean);e&&!e.buttons[0].pressed&&o6.kind===`pad`&&(Z(`#skip`).on=!1)}},100),(e=>s6.push(e))(e=>{if(w8.setTouch(e===`touch`),dx===`title`&&h8()===`title`){let t=Z(`#screen .foot`);t?.textContent.startsWith(`Press`)&&(t.textContent=`Press ${e===`touch`?`Dig`:v6(`pump`)} to start`)}}),Z(`#pausebtn`).addEventListener(`click`,c7),Z(`#pausebtn`).addEventListener(`touchend`,e=>{e.preventDefault(),c7()}),function(e,t,n){e.addEventListener(`touchstart`,e=>{if(c6(`touch`),!w3)return;let t=e.changedTouches[0];p6={id:t.identifier,x:t.clientX,y:t.clientY,t:performance.now(),moved:0},e.preventDefault()},{passive:!1}),e.addEventListener(`touchmove`,e=>{if(p6){for(let t of e.changedTouches)if(t.identifier===p6.id){let e=t.clientX-p6.x,n=t.clientY-p6.y;Math.hypot(e,n)>22&&(m6(e,n),p6.x=t.clientX,p6.y=t.clientY,p6.moved=1)}e.preventDefault()}},{passive:!1}),e.addEventListener(`touchend`,e=>{p6&&!p6.moved&&performance.now()-p6.t<250&&(T3=null),p6=null}),t.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),E3=e6=!0});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])t.addEventListener(e,()=>E3=!1);let r=e=>{let t=n.getBoundingClientRect(),r=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2;Math.hypot(r,i)>t.width*.12&&m6(r,i)};n.addEventListener(`pointerdown`,e=>{c6(`touch`),e.preventDefault(),e.stopPropagation(),n.setPointerCapture(e.pointerId),r(e)}),n.addEventListener(`pointermove`,e=>{e.buttons&&r(e)})}(Z(`#touch`),Z(`#pumpbtn`),Z(`#padbtn`)),document.addEventListener(`visibilitychange`,()=>{document.hidden?(dx===`play`&&c7(),gb(!0)):gb(!1)}),history.pushState?.(null,``),addEventListener(`popstate`,()=>{history.pushState(null,``),dx===`play`?c7():v8(`back`)}),document.addEventListener(`contextmenu`,e=>e.preventDefault()),window.__ad=1;{let e=document.createElement(`div`);e.id=`caps`,document.body.append(e);for(let e of[`L`,`R`]){let t=document.createElement(`div`);t.className=`cue`,t.id=`cue`+e,document.body.append(t)}let t={};fb.cap=(n,r)=>{let i=performance.now();if(!(t[n]>i-900)){if(t[n]=i,U.caps){let t=document.createElement(`div`);for(t.textContent=(r<-.3?`← `:``)+db[n]+(r>.3?` →`:``),e.append(t);e.children.length>3;)e.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),350)},1800)}if(U.cues&&/sniff|wary|near|alarm|gatewarn|steamwarn|powerlow|wobble|fall|lured|hiss/.test(n)){let e=r<-.15?[`L`]:r>.15?[`R`]:[`L`,`R`];for(let t of e){let e=Z(`#cue`+t);e.style.opacity=1,clearTimeout(e._t),e._t=setTimeout(()=>e.style.opacity=0,450)}}}}}(async()=>{let e=document.createElement(`div`);e.id=`boot`,e.innerHTML=`<h1 class="logo">AMBER<span>DEEP</span><b class="beta">BETA</b></h1><div class="tube"><div class="fill amber"></div><div class="glass"></div></div>`,document.body.append(e);let t=0,n=()=>e.querySelector(`.fill`).style.height=Math.min(100,++t/30*100)+`%`;E5(),ov(U.slot);{let e=tv.get(`pick`);if(e){U.tier=e.tier,U.ask=e.ask;for(let t of[`aa`,`texq`,`aniso`,`fur`,`soilq`,`shadow`,`soft`,`ao`])e.reset&&(U[t]=-1);iv(),tv.set(`pick`,null)}}let r=t=>{console.error(t),e.innerHTML=`<h1 class="logo">AMBER<span>DEEP</span></h1><p style="max-width:32rem;text-align:center">This computer could not start 3D graphics. Update the graphics driver or try another browser, then start again.</p>`};try{let t=s5(),r=U.tier>=0?U.tier:t;Sy.shells=vv[yv(`fur`,pv[r])],lx=new bv(Z(`#view`),r),lx.autoTier=t,lx.auto=!!U.auto&&!cx,lx.texSize=_v[yv(`texq`,pv[r])],sy(gv[yv(`aniso`,pv[r])]),await Promise.all([oy(lx.texSize,n),w2().then(n),document.fonts.load(`20px Bungee`).then(n),document.fonts.load(`600 20px Rubik`).then(n)]),Ey(),f5(),dx=`title`,lx.draw(),e.style.opacity=0,setTimeout(()=>e.remove(),450),hx=performance.now();try{localStorage.removeItem(`amberdeep-beta.booting`)}catch{}cx?window.T={get sim(){return Q},get view(){return ux},get mode(){return dx},get run(){return $},get scene(){return px},get book(){return W},settings:U,stage:lx,tick:(e=1,t=1/60)=>{y7.nodraw=1;for(let n=0;n<e;n++)y7(t);y7.nodraw=0},draw:()=>(lx.draw(),lx.r.info.render.triangles),start:r7,dig:o7,title:f5,map:b5,scores:x5,goals:S5,options:C5,help:t7,modes:h5,mine:_5,pause:c7,nav:v8,playScene:s7,ROUTE:n5,cur:h8,bot:(e,t=14)=>{let n=new ox(1,f2(e));return n.lag=t,n},begin:a7,finished:f7,saveBook:sv,raw:tv,AU:y6,soundTest:w5,padTest:T5,applyTier:e7}:requestAnimationFrame(v7),window.READY=1}catch(e){r(e)}})();