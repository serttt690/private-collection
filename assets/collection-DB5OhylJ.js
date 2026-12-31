import{i as zn,w as kp,n as nl,s as Hn,p as Vg,r as Gg,g as ca,c as Tf,a as Hg,b as wf,d as Wg,e as Xg,f as qg,v as Yg,h as jg,j as Ef}from"./index-L-acpqYl.js";const dh="183",Kg=0,Af=1,Zg=2,Da=1,$g=2,Aa=3,di=0,rn=1,Xt=2,Tn=0,Rs=1,fl=2,Cf=3,Rf=4,Jg=5,zr=100,Qg=101,e0=102,t0=103,n0=104,i0=200,r0=201,s0=202,a0=203,qc=204,Yc=205,o0=206,l0=207,c0=208,u0=209,h0=210,f0=211,d0=212,p0=213,m0=214,jc=0,Kc=1,Zc=2,Us=3,$c=4,Jc=5,Qc=6,eu=7,zp=0,g0=1,_0=2,Ei=0,ph=1,mh=2,gh=3,_h=4,vh=5,Cl=6,xh=7,Pf="attached",v0="detached",Vp=300,Kr=301,Fs=302,Xl=303,ql=304,Rl=306,Yi=1e3,Si=1001,dl=1002,jt=1003,Gp=1004,Ca=1005,Kt=1006,il=1007,hi=1008,Dn=1009,Hp=1010,Wp=1011,qa=1012,yh=1013,Ci=1014,Yn=1015,Nt=1016,Mh=1017,Sh=1018,Ya=1020,Xp=35902,qp=35899,Yp=1021,jp=1022,jn=1023,ji=1026,Gr=1027,bh=1028,Th=1029,Os=1030,wh=1031,Eh=1033,rl=33776,sl=33777,al=33778,ol=33779,tu=35840,nu=35841,iu=35842,ru=35843,su=36196,au=37492,ou=37496,lu=37488,cu=37489,uu=37490,hu=37491,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,_u=37813,vu=37814,xu=37815,yu=37816,Mu=37817,Su=37818,bu=37819,Tu=37820,wu=37821,Eu=36492,Au=36494,Cu=36495,Ru=36283,Pu=36284,Lu=36285,Iu=36286,ja=2300,Ka=2301,Yl=2302,Lf=2303,If=2400,Df=2401,Nf=2402,x0=2500,y0=0,Kp=1,Du=2,M0=3200,Zp=3201,$p=0,S0=1,ur="",wt="srgb",xn="srgb-linear",pl="linear",ft="srgb",rs=7680,Uf=519,b0=512,T0=513,w0=514,Ah=515,E0=516,A0=517,Ch=518,C0=519,Nu=35044,Ff="300 es",bi=2e3,Za=2001;function R0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function P0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function $a(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function L0(){const r=$a("canvas");return r.style.display="block",r}const Of={};function ml(...r){const e="THREE."+r.shift();console.log(e,...r)}function Jp(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=Jp(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function je(...r){r=Jp(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function gl(...r){const e=r.join(" ");e in Of||(Of[e]=!0,We(...r))}function I0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const D0={[jc]:Kc,[Zc]:Qc,[$c]:eu,[Us]:Jc,[Kc]:jc,[Qc]:Zc,[eu]:$c,[Jc]:Us};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bf=1234567;const Na=Math.PI/180,Bs=180/Math.PI;function Jn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function it(r,e,t){return Math.max(e,Math.min(t,r))}function Rh(r,e){return(r%e+e)%e}function N0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function U0(r,e,t){return r!==e?(t-r)/(e-r):0}function Ua(r,e,t){return(1-t)*r+t*e}function F0(r,e,t,n){return Ua(r,e,1-Math.exp(-t*n))}function O0(r,e=1){return e-Math.abs(Rh(r,e*2)-e)}function B0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function k0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function z0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function V0(r,e){return r+Math.random()*(e-r)}function G0(r){return r*(.5-Math.random())}function H0(r){r!==void 0&&(Bf=r);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W0(r){return r*Na}function X0(r){return r*Bs}function q0(r){return(r&r-1)===0&&r!==0}function Y0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function j0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function K0(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*u,l*h,l*f,o*c);break;case"YZY":r.set(l*f,o*u,l*h,o*c);break;case"ZXZ":r.set(l*h,l*f,o*u,o*c);break;case"XZX":r.set(o*u,l*m,l*d,o*c);break;case"YXY":r.set(l*d,o*u,l*m,o*c);break;case"ZYZ":r.set(l*m,l*d,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ye={DEG2RAD:Na,RAD2DEG:Bs,generateUUID:Jn,clamp:it,euclideanModulo:Rh,mapLinear:N0,inverseLerp:U0,lerp:Ua,damp:F0,pingpong:O0,smoothstep:B0,smootherstep:k0,randInt:z0,randFloat:V0,randFloatSpread:G0,seededRandom:H0,degToRad:W0,radToDeg:X0,isPowerOfTwo:q0,ceilPowerOfTwo:Y0,floorPowerOfTwo:j0,setQuaternionFromProperEuler:K0,normalize:mt,denormalize:ci};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[a+0],d=s[a+1],m=s[a+2],_=s[a+3];if(h!==_||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),x=Math.sin(v);g=Math.sin(g*v)/x,o=Math.sin(o*v)/x,l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=i+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jl=new N,kf=new vn;class tt{constructor(e,t,n,i,s,a,o,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=i[0],p=i[3],g=i[6],v=i[1],x=i[4],y=i[7],w=i[2],T=i[5],A=i[8];return s[0]=a*_+o*v+l*w,s[3]=a*p+o*x+l*T,s[6]=a*g+o*y+l*A,s[1]=c*_+u*v+h*w,s[4]=c*p+u*x+h*T,s[7]=c*g+u*y+h*A,s[2]=f*_+d*v+m*w,s[5]=f*p+d*x+m*T,s[8]=f*g+d*y+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kl=new tt,zf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){const r={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ur?pl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return gl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return gl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xn]:{primaries:e,whitePoint:n,transfer:pl,toXYZ:zf,fromXYZ:Vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:zf,fromXYZ:Vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),r}const ot=Z0();function qi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ps(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ss;class $0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=$a("canvas")),ss.width=e.width,ss.height=e.height;const i=ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=qi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let J0=0;class Ph{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Zl(i[a].image)):s.push(Zl(i[a]))}else s=Zl(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Zl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$0.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Q0=0;const $l=new N;class qt extends Js{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=Si,i=Si,s=Kt,a=hi,o=jn,l=Dn,c=qt.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Jn(),this.name="",this.source=new Ph(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Vp;qt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(d+1)/2,w=(g+1)/2,T=(u+f)/4,A=(h+_)/4,M=(m+p)/4;return x>y&&x>w?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=T/n,s=A/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=M/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=M/s),this.set(n,i,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class e_ extends Js{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},s=new qt(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ph(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dt extends e_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qp extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class t_ extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ze{constructor(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,p){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,p)}set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,d=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f+_*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,n){const i=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),er.crossVectors(n,Pn),er.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),er.crossVectors(n,Pn)),er.normalize(),go.crossVectors(Pn,er),i[0]=er.x,i[4]=go.x,i[8]=Pn.x,i[1]=er.y,i[5]=go.y,i[9]=Pn.y,i[2]=er.z,i[6]=go.z,i[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],x=n[7],y=n[11],w=n[15],T=i[0],A=i[4],M=i[8],b=i[12],U=i[1],R=i[5],F=i[9],z=i[13],q=i[2],V=i[6],O=i[10],k=i[14],J=i[3],X=i[7],Q=i[11],se=i[15];return s[0]=a*T+o*U+l*q+c*J,s[4]=a*A+o*R+l*V+c*X,s[8]=a*M+o*F+l*O+c*Q,s[12]=a*b+o*z+l*k+c*se,s[1]=u*T+h*U+f*q+d*J,s[5]=u*A+h*R+f*V+d*X,s[9]=u*M+h*F+f*O+d*Q,s[13]=u*b+h*z+f*k+d*se,s[2]=m*T+_*U+p*q+g*J,s[6]=m*A+_*R+p*V+g*X,s[10]=m*M+_*F+p*O+g*Q,s[14]=m*b+_*z+p*k+g*se,s[3]=v*T+x*U+y*q+w*J,s[7]=v*A+x*R+y*V+w*X,s[11]=v*M+x*F+y*O+w*Q,s[15]=v*b+x*z+y*k+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*d-c*f,x=o*d-c*h,y=o*f-l*h,w=a*d-c*u,T=a*f-l*u,A=a*h-o*u;return t*(_*v-p*x+g*y)-n*(m*v-p*w+g*T)+i*(m*x-_*w+g*A)-s*(m*y-_*T+p*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*o-n*a,x=t*l-i*a,y=t*c-s*a,w=n*l-i*o,T=n*c-s*o,A=i*c-s*l,M=u*_-h*m,b=u*p-f*m,U=u*g-d*m,R=h*p-f*_,F=h*g-d*_,z=f*g-d*p,q=v*z-x*F+y*R+w*U-T*b+A*M;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/q;return e[0]=(o*z-l*F+c*R)*V,e[1]=(i*F-n*z-s*R)*V,e[2]=(_*A-p*T+g*w)*V,e[3]=(f*T-h*A-d*w)*V,e[4]=(l*U-a*z-c*b)*V,e[5]=(t*z-i*U+s*b)*V,e[6]=(p*y-m*A-g*x)*V,e[7]=(u*A-f*y+d*x)*V,e[8]=(a*F-o*U+c*M)*V,e[9]=(n*U-t*F-s*M)*V,e[10]=(m*T-_*y+g*v)*V,e[11]=(h*y-u*T-d*v)*V,e[12]=(o*b-a*R-l*M)*V,e[13]=(t*R-n*b+i*M)*V,e[14]=(_*x-m*w-p*v)*V,e[15]=(u*w-h*x+f*v)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,m=s*h,_=a*u,p=a*h,g=o*h,v=l*c,x=l*u,y=l*h,w=n.x,T=n.y,A=n.z;return i[0]=(1-(_+g))*w,i[1]=(d+y)*w,i[2]=(m-x)*w,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+g))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(m+x)*A,i[9]=(p-v)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=as.set(i[0],i[1],i[2]).length();const o=as.set(i[4],i[5],i[6]).length(),l=as.set(i[8],i[9],i[10]).length();s<0&&(a=-a),ii.copy(this);const c=1/a,u=1/o,h=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=bi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===bi)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Za)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=bi,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===bi)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===Za)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const as=new N,ii=new Ze,n_=new N(0,0,0),i_=new N(1,1,1),er=new N,go=new N,Pn=new N,Gf=new Ze,Hf=new vn;class Ri{constructor(e=0,t=0,n=0,i=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r_=0;const Wf=new N,os=new vn,Ui=new Ze,_o=new N,ua=new N,s_=new N,a_=new vn,Xf=new N(1,0,0),qf=new N(0,1,0),Yf=new N(0,0,1),jf={type:"added"},o_={type:"removed"},ls={type:"childadded",child:null},Jl={type:"childremoved",child:null};class Ot extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new N,t=new Ri,n=new vn,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new tt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_o.copy(e):_o.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ua,_o,this.up):Ui.lookAt(_o,ua,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Ui),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),ls.child=e,this.dispatchEvent(ls),ls.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o_),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ot.DEFAULT_UP=new N(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kn extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const l_={type:"move"};class Ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},vo={h:0,s:0,l:0};function ec(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Rh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ec(a,s,e+1/3),this.g=ec(a,s,e),this.b=ec(a,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const n=em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ot.workingToColorSpace(on.copy(this),e),Math.round(it(on.r*255,0,255))*65536+Math.round(it(on.g*255,0,255))*256+Math.round(it(on.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(on.copy(this),t);const n=on.r,i=on.g,s=on.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=wt){ot.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,i=on.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(vo);const n=Ua(tr.h,vo.h,t),i=Ua(tr.s,vo.s,t),s=Ua(tr.l,vo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new qe;qe.NAMES=em;class tm extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new N,Fi=new N,tc=new N,Oi=new N,cs=new N,us=new N,Kf=new N,nc=new N,ic=new N,rc=new N,sc=new dt,ac=new dt,oc=new dt;class ui{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ri.subVectors(i,t),Fi.subVectors(n,t),tc.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(Fi),l=ri.dot(tc),c=Fi.dot(Fi),u=Fi.dot(tc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return sc.setScalar(0),ac.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(sc,s.x),a.addScaledVector(ac,s.y),a.addScaledVector(oc,s.z),a}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Fi.subVectors(e,t),ri.cross(Fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ui.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;cs.subVectors(i,n),us.subVectors(s,n),nc.subVectors(e,n);const l=cs.dot(nc),c=us.dot(nc);if(l<=0&&c<=0)return t.copy(n);ic.subVectors(e,i);const u=cs.dot(ic),h=us.dot(ic);if(u>=0&&h<=u)return t.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(cs,a);rc.subVectors(e,s);const d=cs.dot(rc),m=us.dot(rc);if(m>=0&&d<=m)return t.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(us,o);const p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return Kf.subVectors(s,i),o=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(Kf,o);const g=1/(p+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(cs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ei{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(s,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),yo.subVectors(this.max,ha),hs.subVectors(e.a,ha),fs.subVectors(e.b,ha),ds.subVectors(e.c,ha),nr.subVectors(fs,hs),ir.subVectors(ds,fs),Ar.subVectors(hs,ds);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ar.z,Ar.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ar.z,0,-Ar.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ar.y,Ar.x,0];return!lc(t,hs,fs,ds,yo)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,hs,fs,ds,yo))?!1:(Mo.crossVectors(nr,ir),t=[Mo.x,Mo.y,Mo.z],lc(t,hs,fs,ds,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new N,new N,new N,new N,new N,new N,new N,new N],si=new N,xo=new ei,hs=new N,fs=new N,ds=new N,nr=new N,ir=new N,Ar=new N,ha=new N,yo=new N,Mo=new N,Cr=new N;function lc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Cr.fromArray(r,s);const o=i.x*Math.abs(Cr.x)+i.y*Math.abs(Cr.y)+i.z*Math.abs(Cr.z),l=e.dot(Cr),c=t.dot(Cr),u=n.dot(Cr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ht=new N,So=new de;let c_=0;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}}class nm extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class im extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}const u_=new ei,fa=new N,cc=new N;class Li{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):u_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);const t=fa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(cc)),this.expandByPoint(fa.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let h_=0;const Vn=new Ze,uc=new Ot,ps=new N,Ln=new ei,da=new ei,Jt=new N;class Gt extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R0(e)?im:nm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Ln.min,da.min),Ln.expandByPoint(Jt),Jt.addVectors(Ln.max,da.max),Ln.expandByPoint(Jt)):(Ln.expandByPoint(da.min),Ln.expandByPoint(da.max))}Ln.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(e,c),Jt.add(ps)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new N,l[M]=new N;const c=new N,u=new N,h=new N,f=new de,d=new de,m=new de,_=new N,p=new N;function g(M,b,U){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,U),f.fromBufferAttribute(s,M),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,U),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),o[M].add(_),o[b].add(_),o[U].add(_),l[M].add(p),l[b].add(p),l[U].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let M=0,b=v.length;M<b;++M){const U=v[M],R=U.start,F=U.count;for(let z=R,q=R+F;z<q;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new N,y=new N,w=new N,T=new N;function A(M){w.fromBufferAttribute(i,M),T.copy(w);const b=o[M];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);const R=y.dot(l[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,R)}for(let M=0,b=v.length;M<b;++M){const U=v[M],R=U.start,F=U.count;for(let z=R,q=R+F;z<q;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new un(f,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new N;class Ih{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ih(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let d_=0;class Ai extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Rs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yc&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new N,hc=new N,bo=new N,rr=new N,fc=new N,To=new N,dc=new N;class co{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(hc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=rr.dot(this.direction),l=-rr.dot(bo),c=rr.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(hc).addScaledVector(bo,f),d}intersectSphere(e,t){ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),i=ki.dot(ki)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,i,s){fc.subVectors(t,e),To.subVectors(n,e),dc.crossVectors(fc,To);let a=this.direction.dot(dc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rr.subVectors(this.origin,e);const l=o*this.direction.dot(To.crossVectors(rr,To));if(l<0)return null;const c=o*this.direction.dot(fc.cross(rr));if(c<0||l+c>a)return null;const u=-o*rr.dot(dc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ti extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zf=new Ze,Rr=new co,wo=new Li,$f=new N,Eo=new N,Ao=new N,Co=new N,pc=new N,Ro=new N,Jf=new N,Po=new N;class Je extends Ot{constructor(e=new Gt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(pc.fromBufferAttribute(h,e),a?Ro.addScaledVector(pc,u):Ro.addScaledVector(pc.sub(t),u))}t.add(Ro)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),Rr.copy(e.ray).recast(e.near),!(wo.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(wo,$f)===null||Rr.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Zf.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,w=x;y<w;y+=3){const T=o.getX(y),A=o.getX(y+1),M=o.getX(y+2);i=Lo(this,g,e,n,c,u,h,T,A,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){const v=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);i=Lo(this,a,e,n,c,u,h,v,x,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,w=x;y<w;y+=3){const T=y,A=y+1,M=y+2;i=Lo(this,g,e,n,c,u,h,T,A,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){const v=p,x=p+1,y=p+2;i=Lo(this,a,e,n,c,u,h,v,x,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function p_(r,e,t,n,i,s,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===di,o),l===null)return null;Po.copy(o),Po.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:r}}function Lo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Eo),r.getVertexPosition(l,Ao),r.getVertexPosition(c,Co);const u=p_(r,e,t,n,Eo,Ao,Co,Jf);if(u){const h=new N;ui.getBarycoord(Jf,Eo,Ao,Co,h),i&&(u.uv=ui.getInterpolatedAttribute(i,o,l,c,h,new de)),s&&(u.uv1=ui.getInterpolatedAttribute(s,o,l,c,h,new de)),a&&(u.normal=ui.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};ui.getNormal(Eo,Ao,Co,f.normal),u.face=f,u.barycoord=h}return u}const Qf=new N,ed=new dt,td=new dt,m_=new N,nd=new Ze,Io=new N,mc=new Li,id=new Ze,gc=new co;class g_ extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingBox.expandByPoint(Io)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Io),this.boundingSphere.expandByPoint(Io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(i),e.ray.intersectsSphere(mc)!==!1&&(id.copy(i).invert(),gc.copy(e.ray).applyMatrix4(id),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===v0?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ed.fromBufferAttribute(i.attributes.skinIndex,e),td.fromBufferAttribute(i.attributes.skinWeight,e),Qf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=td.getComponent(s);if(a!==0){const o=ed.getComponent(s);nd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(m_.copy(Qf).applyMatrix4(nd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class rm extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Dh extends qt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=jt,u=jt,h,f){super(null,a,o,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rd=new Ze,__=new Ze;class Nh{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:__;rd.multiplyMatrices(o,t[s]),rd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Nh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Dh(t,e,e,jn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(We("Skeleton: No bone found with UUID:",s),a=new rm),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Uu extends un{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new Ze,sd=new Ze,Do=[],ad=new ei,v_=new Ze,pa=new Je,ma=new Li;class x_ extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,v_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),ad.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(ad)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),ma.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ms),sd.multiplyMatrices(n,ms),pa.matrixWorld=sd,pa.raycast(e,Do);for(let a=0,o=Do.length;a<o;a++){const l=Do[a];l.instanceId=s,l.object=this,t.push(l)}Do.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dh(new Float32Array(i*this.count),i,this.count,bh,Yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _c=new N,y_=new N,M_=new tt;class Gi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=_c.subVectors(n,t).cross(y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_c),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||M_.getNormalMatrix(e),i=this.coplanarPoint(_c).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new Li,S_=new de(.5,.5),No=new N;class Uh{constructor(e=new Gi,t=new Gi,n=new Gi,i=new Gi,s=new Gi,a=new Gi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],_=s[9],p=s[10],g=s[11],v=s[12],x=s[13],y=s[14],w=s[15];if(i[0].setComponents(c-a,d-u,g-m,w-v).normalize(),i[1].setComponents(c+a,d+u,g+m,w+v).normalize(),i[2].setComponents(c+o,d+h,g+_,w+x).normalize(),i[3].setComponents(c-o,d-h,g-_,w-x).normalize(),n)i[4].setComponents(l,f,p,y).normalize(),i[5].setComponents(c-l,d-f,g-p,w-y).normalize();else if(i[4].setComponents(c-l,d-f,g-p,w-y).normalize(),t===bi)i[5].setComponents(c+l,d+f,g+p,w+y).normalize();else if(t===Za)i[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);const t=S_.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(No.x=i.normal.x>0?e.max.x:e.min.x,No.y=i.normal.y>0?e.max.y:e.min.y,No.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sm extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _l=new N,vl=new N,od=new Ze,ga=new co,Uo=new Li,vc=new N,ld=new N;class Fh extends Ot{constructor(e=new Gt,t=new sm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)_l.fromBufferAttribute(t,i-1),vl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_l.distanceTo(vl);e.setAttribute("lineDistance",new ut(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=s,e.ray.intersectsSphere(Uo)===!1)return;od.copy(i).invert(),ga.copy(e.ray).applyMatrix4(od);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){const g=u.getX(_),v=u.getX(_+1),x=Fo(this,e,ga,l,g,v,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(m-1),p=u.getX(d),g=Fo(this,e,ga,l,_,p,m-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){const g=Fo(this,e,ga,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Fo(this,e,ga,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fo(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(_l.fromBufferAttribute(o,i),vl.fromBufferAttribute(o,s),t.distanceSqToSegment(_l,vl,vc,ld)>n)return;vc.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(vc);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const cd=new N,ud=new N;class b_ extends Fh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)cd.fromBufferAttribute(t,i),ud.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cd.distanceTo(ud);e.setAttribute("lineDistance",new ut(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class T_ extends Fh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class am extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hd=new Ze,Fu=new co,Oo=new Li,Bo=new N;class w_ extends Ot{constructor(e=new Gt,t=new am){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=s,e.ray.intersectsSphere(Oo)===!1)return;hd.copy(i).invert(),Fu.copy(e.ray).applyMatrix4(hd);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const p=c.getX(m);Bo.fromBufferAttribute(h,p),fd(Bo,p,l,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Bo.fromBufferAttribute(h,m),fd(Bo,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function fd(r,e,t,n,i,s,a){const o=Fu.distanceSqToPoint(r);if(o<t){const l=new N;Fu.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class om extends qt{constructor(e=[],t=Kr,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tr extends qt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ja extends qt{constructor(e,t,n=Ci,i,s,a,o=jt,l=jt,c,u=ji,h=1){if(u!==ji&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ph(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class E_ extends Ja{constructor(e,t=Ci,n=Kr,i,s,a=jt,o=jt,l,c=ji){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lm extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wr extends Gt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function m(_,p,g,v,x,y,w,T,A,M,b){const U=y/A,R=w/M,F=y/2,z=w/2,q=T/2,V=A+1,O=M+1;let k=0,J=0;const X=new N;for(let Q=0;Q<O;Q++){const se=Q*R-z;for(let D=0;D<V;D++){const K=D*U-F;X[_]=K*v,X[p]=se*x,X[g]=q,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=T>0?1:-1,u.push(X.x,X.y,X.z),h.push(D/A),h.push(1-Q/M),k+=1}}for(let Q=0;Q<M;Q++)for(let se=0;se<A;se++){const D=f+se+V*Q,K=f+se+V*(Q+1),re=f+(se+1)+V*(Q+1),le=f+(se+1)+V*Q;l.push(D,K,le),l.push(K,re,le),J+=6}o.addGroup(d,J,b),d+=J,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Oh extends Gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new N,u=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pl extends Gt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const _=[],p=n/2;let g=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){const y=new N,w=new N;let T=0;const A=(t-e)/n;for(let M=0;M<=s;M++){const b=[],U=M/s,R=U*(t-e)+e;for(let F=0;F<=i;F++){const z=F/i,q=z*l+o,V=Math.sin(q),O=Math.cos(q);w.x=R*V,w.y=-U*n+p,w.z=R*O,h.push(w.x,w.y,w.z),y.set(V,A,O).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-U),b.push(m++)}_.push(b)}for(let M=0;M<i;M++)for(let b=0;b<s;b++){const U=_[b][M],R=_[b+1][M],F=_[b+1][M+1],z=_[b][M+1];(e>0||b!==0)&&(u.push(U,R,z),T+=3),(t>0||b!==s-1)&&(u.push(R,F,z),T+=3)}c.addGroup(g,T,0),g+=T}function x(y){const w=m,T=new de,A=new N;let M=0;const b=y===!0?e:t,U=y===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*U,0),f.push(0,U,0),d.push(.5,.5),m++;const R=m;for(let F=0;F<=i;F++){const q=F/i*l+o,V=Math.cos(q),O=Math.sin(q);A.x=b*O,A.y=p*U,A.z=b*V,h.push(A.x,A.y,A.z),f.push(0,U,0),T.x=V*.5+.5,T.y=O*.5*U+.5,d.push(T.x,T.y),m++}for(let F=0;F<i;F++){const z=w+F,q=R+F;y===!0?u.push(q,q+1,z):u.push(q+1,q,z),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bh extends Gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new N,y=new N,w=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],x),d(t[T+1],y),d(t[T+2],w),l(x,y,w,v)}function l(v,x,y,w){const T=w+1,A=[];for(let M=0;M<=T;M++){A[M]=[];const b=v.clone().lerp(y,M/T),U=x.clone().lerp(y,M/T),R=T-M;for(let F=0;F<=R;F++)F===0&&M===T?A[M][F]=b:A[M][F]=b.clone().lerp(U,F/R)}for(let M=0;M<T;M++)for(let b=0;b<2*(T-M)-1;b++){const U=Math.floor(b/2);b%2===0?(f(A[M][U+1]),f(A[M+1][U]),f(A[M][U])):(f(A[M][U+1]),f(A[M+1][U+1]),f(A[M+1][U]))}}function c(v){const x=new N;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(v),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const v=new N;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const y=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){const x=a[v+0],y=a[v+2],w=a[v+4],T=Math.max(x,y,w),A=Math.min(x,y,w);T>.9&&A<.1&&(x<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,x){const y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const v=new N,x=new N,y=new N,w=new N,T=new de,A=new de,M=new de;for(let b=0,U=0;b<s.length;b+=9,U+=6){v.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),T.set(a[U+0],a[U+1]),A.set(a[U+2],a[U+3]),M.set(a[U+4],a[U+5]),w.copy(v).add(x).add(y).divideScalar(3);const R=p(w);_(T,U+0,v,R),_(A,U+2,x,R),_(M,U+4,y,R)}}function _(v,x,y,w){w<0&&v.x===1&&(a[x]=v.x-1),y.x===0&&y.z===0&&(a[x]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bh(e.vertices,e.indices,e.radius,e.detail)}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new de:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,i=[],s=[],a=[],o=new N,l=new Ze;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(it(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class kh extends Ii{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class A_ extends kh{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const ko=new N,xc=new zh,yc=new zh,Mc=new zh;class cm extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(ko.subVectors(i[0],i[1]).add(i[0]),c=ko);const h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(ko.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ko),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),xc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,p),yc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,p),Mc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),yc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Mc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(xc.calc(l),yc.calc(l),Mc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dd(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function C_(r,e){const t=1-r;return t*t*e}function R_(r,e){return 2*(1-r)*r*e}function P_(r,e){return r*r*e}function Fa(r,e,t,n){return C_(r,e)+R_(r,t)+P_(r,n)}function L_(r,e){const t=1-r;return t*t*t*e}function I_(r,e){const t=1-r;return 3*t*t*r*e}function D_(r,e){return 3*(1-r)*r*r*e}function N_(r,e){return r*r*r*e}function Oa(r,e,t,n,i){return L_(r,e)+I_(r,t)+D_(r,n)+N_(r,i)}class um extends Ii{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,i.x,s.x,a.x,o.x),Oa(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class U_ extends Ii{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,i.x,s.x,a.x,o.x),Oa(e,i.y,s.y,a.y,o.y),Oa(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hm extends Ii{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F_ extends Ii{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fm extends Ii{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class O_ extends Ii{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y),Fa(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(dd(o,l.x,c.x,u.x,h.x),dd(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var Ou=Object.freeze({__proto__:null,ArcCurve:A_,CatmullRomCurve3:cm,CubicBezierCurve:um,CubicBezierCurve3:U_,EllipseCurve:kh,LineCurve:hm,LineCurve3:F_,QuadraticBezierCurve:fm,QuadraticBezierCurve3:O_,SplineCurve:dm});class B_ extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ou[i.type]().fromJSON(i))}return this}}class pd extends B_{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new hm(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new fm(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new um(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new dm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const c=new kh(e,t,n,i,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pm extends pd{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new pd().fromJSON(i))}return this}}function k_(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=mm(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=W_(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let u=o,h=l;for(let f=t;f<i;f+=t){const d=r[f],m=r[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Qa(s,a,t,o,l,c,0),a}function mm(r,e,t,n,i){let s;if(i===tv(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=md(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=md(a/n|0,r[a],r[a+1],s);return s&&ks(s,s.next)&&(to(s),s=s.next),s}function Zr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ks(t,t.next)||Ut(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qa(r,e,t,n,i,s,a){if(!r)return;!a&&s&&K_(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?V_(r,n,i,s):z_(r)){e.push(l.i,r.i,c.i),to(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=G_(Zr(r),e),Qa(r,e,t,n,i,s,2)):a===2&&H_(r,e,t,n,i,s):Qa(Zr(r),e,t,n,i,s,1);break}}}function z_(r){const e=r.prev,t=r,n=r.next;if(Ut(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,s,a),h=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Ra(i,o,s,l,a,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function V_(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Ut(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,u=i.y,h=s.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),_=Math.max(o,l,c),p=Math.max(u,h,f),g=Bu(d,m,e,t,n),v=Bu(_,p,e,t,n);let x=r.prevZ,y=r.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&Ra(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&Ra(o,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&Ra(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&Ra(o,u,l,h,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G_(r,e){let t=r;do{const n=t.prev,i=t.next.next;!ks(n,i)&&_m(n,t,t.next,i)&&eo(n,i)&&eo(i,n)&&(e.push(n.i,t.i,i.i),to(t),to(t.next),t=r=i),t=t.next}while(t!==r);return Zr(t)}function H_(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J_(a,o)){let l=vm(a,o);a=Zr(a,a.next),l=Zr(l,l.next),Qa(a,e,t,n,i,s,0),Qa(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function W_(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=mm(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push($_(c))}i.sort(X_);for(let s=0;s<i.length;s++)t=q_(i[s],t);return t}function X_(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function q_(r,e){const t=Y_(r,e);if(!t)return e;const n=vm(t,r);return Zr(n,n.next),Zr(t,t.next)}function Y_(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(ks(r,t))return t;do{if(ks(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);eo(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&j_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function j_(r,e){return Ut(r.prev,r,e.prev)<0&&Ut(e.next,r,r.next)<0}function K_(r,e,t,n){let i=r;do i.z===0&&(i.z=Bu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Z_(i)}function Z_(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Bu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function $_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function gm(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ra(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&gm(r,e,t,n,i,s,a,o)}function J_(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Q_(r,e)&&(eo(r,e)&&eo(e,r)&&ev(r,e)&&(Ut(r.prev,r,e.prev)||Ut(r,e.prev,e))||ks(r,e)&&Ut(r.prev,r,r.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ks(r,e){return r.x===e.x&&r.y===e.y}function _m(r,e,t,n){const i=Vo(Ut(r,e,t)),s=Vo(Ut(r,e,n)),a=Vo(Ut(t,n,r)),o=Vo(Ut(t,n,e));return!!(i!==s&&a!==o||i===0&&zo(r,t,e)||s===0&&zo(r,n,e)||a===0&&zo(t,r,n)||o===0&&zo(t,e,n))}function zo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Vo(r){return r>0?1:r<0?-1:0}function Q_(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&_m(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function eo(r,e){return Ut(r.prev,r,r.next)<0?Ut(r,e,r.next)>=0&&Ut(r,r.prev,e)>=0:Ut(r,e,r.prev)<0||Ut(r,r.next,e)<0}function ev(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function vm(r,e){const t=ku(r.i,r.x,r.y),n=ku(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function md(r,e,t,n){const i=ku(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ku(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tv(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class nv{static triangulate(e,t,n=2){return k_(e,t,n)}}class Es{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Es.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];gd(e),_d(n,e);let a=e.length;t.forEach(gd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,_d(n,t[l]);const o=nv.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function gd(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function _d(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Vh extends Gt{constructor(e=new pm([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:iv;let x,y=!1,w,T,A,M;if(g){x=g.getSpacedPoints(u),y=!0,f=!1;const ue=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,ue),T=new N,A=new N,M=new N}f||(p=0,d=0,m=0,_=0);const b=o.extractPoints(c);let U=b.shape;const R=b.holes;if(!Es.isClockWise(U)){U=U.reverse();for(let ue=0,he=R.length;ue<he;ue++){const fe=R[ue];Es.isClockWise(fe)&&(R[ue]=fe.reverse())}}function z(ue){const fe=10000000000000001e-36;let xe=ue[0];for(let E=1;E<=ue.length;E++){const ae=E%ue.length,ie=ue[ae],ee=ie.x-xe.x,ce=ie.y-xe.y,P=ee*ee+ce*ce,S=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(xe.x),Math.abs(xe.y)),B=fe*S*S;if(P<=B){ue.splice(ae,1),E--;continue}xe=ie}}z(U),R.forEach(z);const q=R.length,V=U;for(let ue=0;ue<q;ue++){const he=R[ue];U=U.concat(he)}function O(ue,he,fe){return he||je("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(he,fe)}const k=U.length;function J(ue,he,fe){let xe,E,ae;const ie=ue.x-he.x,ee=ue.y-he.y,ce=fe.x-ue.x,P=fe.y-ue.y,S=ie*ie+ee*ee,B=ie*P-ee*ce;if(Math.abs(B)>Number.EPSILON){const j=Math.sqrt(S),te=Math.sqrt(ce*ce+P*P),Z=he.x-ee/j,De=he.y+ie/j,me=fe.x-P/te,Be=fe.y+ce/te,Ve=((me-Z)*P-(Be-De)*ce)/(ie*P-ee*ce);xe=Z+ie*Ve-ue.x,E=De+ee*Ve-ue.y;const _e=xe*xe+E*E;if(_e<=2)return new de(xe,E);ae=Math.sqrt(_e/2)}else{let j=!1;ie>Number.EPSILON?ce>Number.EPSILON&&(j=!0):ie<-Number.EPSILON?ce<-Number.EPSILON&&(j=!0):Math.sign(ee)===Math.sign(P)&&(j=!0),j?(xe=-ee,E=ie,ae=Math.sqrt(S)):(xe=ie,E=ee,ae=Math.sqrt(S/2))}return new de(xe/ae,E/ae)}const X=[];for(let ue=0,he=V.length,fe=he-1,xe=ue+1;ue<he;ue++,fe++,xe++)fe===he&&(fe=0),xe===he&&(xe=0),X[ue]=J(V[ue],V[fe],V[xe]);const Q=[];let se,D=X.concat();for(let ue=0,he=q;ue<he;ue++){const fe=R[ue];se=[];for(let xe=0,E=fe.length,ae=E-1,ie=xe+1;xe<E;xe++,ae++,ie++)ae===E&&(ae=0),ie===E&&(ie=0),se[xe]=J(fe[xe],fe[ae],fe[ie]);Q.push(se),D=D.concat(se)}let K;if(p===0)K=Es.triangulateShape(V,R);else{const ue=[],he=[];for(let fe=0;fe<p;fe++){const xe=fe/p,E=d*Math.cos(xe*Math.PI/2),ae=m*Math.sin(xe*Math.PI/2)+_;for(let ie=0,ee=V.length;ie<ee;ie++){const ce=O(V[ie],X[ie],ae);ge(ce.x,ce.y,-E),xe===0&&ue.push(ce)}for(let ie=0,ee=q;ie<ee;ie++){const ce=R[ie];se=Q[ie];const P=[];for(let S=0,B=ce.length;S<B;S++){const j=O(ce[S],se[S],ae);ge(j.x,j.y,-E),xe===0&&P.push(j)}xe===0&&he.push(P)}}K=Es.triangulateShape(ue,he)}const re=K.length,le=m+_;for(let ue=0;ue<k;ue++){const he=f?O(U[ue],D[ue],le):U[ue];y?(A.copy(w.normals[0]).multiplyScalar(he.x),T.copy(w.binormals[0]).multiplyScalar(he.y),M.copy(x[0]).add(A).add(T),ge(M.x,M.y,M.z)):ge(he.x,he.y,0)}for(let ue=1;ue<=u;ue++)for(let he=0;he<k;he++){const fe=f?O(U[he],D[he],le):U[he];y?(A.copy(w.normals[ue]).multiplyScalar(fe.x),T.copy(w.binormals[ue]).multiplyScalar(fe.y),M.copy(x[ue]).add(A).add(T),ge(M.x,M.y,M.z)):ge(fe.x,fe.y,h/u*ue)}for(let ue=p-1;ue>=0;ue--){const he=ue/p,fe=d*Math.cos(he*Math.PI/2),xe=m*Math.sin(he*Math.PI/2)+_;for(let E=0,ae=V.length;E<ae;E++){const ie=O(V[E],X[E],xe);ge(ie.x,ie.y,h+fe)}for(let E=0,ae=R.length;E<ae;E++){const ie=R[E];se=Q[E];for(let ee=0,ce=ie.length;ee<ce;ee++){const P=O(ie[ee],se[ee],xe);y?ge(P.x,P.y+x[u-1].y,x[u-1].x+fe):ge(P.x,P.y,h+fe)}}}H(),ne();function H(){const ue=i.length/3;if(f){let he=0,fe=k*he;for(let xe=0;xe<re;xe++){const E=K[xe];Se(E[2]+fe,E[1]+fe,E[0]+fe)}he=u+p*2,fe=k*he;for(let xe=0;xe<re;xe++){const E=K[xe];Se(E[0]+fe,E[1]+fe,E[2]+fe)}}else{for(let he=0;he<re;he++){const fe=K[he];Se(fe[2],fe[1],fe[0])}for(let he=0;he<re;he++){const fe=K[he];Se(fe[0]+k*u,fe[1]+k*u,fe[2]+k*u)}}n.addGroup(ue,i.length/3-ue,0)}function ne(){const ue=i.length/3;let he=0;$(V,he),he+=V.length;for(let fe=0,xe=R.length;fe<xe;fe++){const E=R[fe];$(E,he),he+=E.length}n.addGroup(ue,i.length/3-ue,1)}function $(ue,he){let fe=ue.length;for(;--fe>=0;){const xe=fe;let E=fe-1;E<0&&(E=ue.length-1);for(let ae=0,ie=u+p*2;ae<ie;ae++){const ee=k*ae,ce=k*(ae+1),P=he+xe+ee,S=he+E+ee,B=he+E+ce,j=he+xe+ce;Me(P,S,B,j)}}}function ge(ue,he,fe){l.push(ue),l.push(he),l.push(fe)}function Se(ue,he,fe){ye(ue),ye(he),ye(fe);const xe=i.length/3,E=v.generateTopUV(n,i,xe-3,xe-2,xe-1);Le(E[0]),Le(E[1]),Le(E[2])}function Me(ue,he,fe,xe){ye(ue),ye(he),ye(xe),ye(he),ye(fe),ye(xe);const E=i.length/3,ae=v.generateSideWallUV(n,i,E-6,E-3,E-2,E-1);Le(ae[0]),Le(ae[1]),Le(ae[3]),Le(ae[1]),Le(ae[2]),Le(ae[3])}function ye(ue){i.push(l[ue*3+0]),i.push(l[ue*3+1]),i.push(l[ue*3+2])}function Le(ue){s.push(ue.x),s.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rv(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ou[i.type]().fromJSON(i)),new Vh(n,e.options)}}const iv={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new de(s,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-h),new de(f,1-m),new de(_,1-g)]:[new de(o,1-l),new de(u,1-h),new de(d,1-m),new de(p,1-g)]}};function rv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gh extends Bh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gh(e.radius,e.detail)}}class Qn extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const v=g*f-a;for(let x=0;x<c;x++){const y=x*h-s;m.push(y,-v,0),_.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const x=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),T=v+1+c*g;d.push(x,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hh extends Gt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],u=[],h=[],f=new N,d=new N,m=new N;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let g=0;g<=i;g++){const v=g/i*s;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){const g=(i+1)*_+p-1,v=(i+1)*(_-1)+p-1,x=(i+1)*(_-1)+p,y=(i+1)*_+p;l.push(g,v,y),l.push(v,x,y)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function zs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(r){const e={};for(let t=0;t<r.length;t++){const n=zs(r[t]);for(const i in n)e[i]=n[i]}return e}function sv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function xm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Vs={clone:zs,merge:pn};var av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=av,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ym extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Et extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$p,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yn extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wh extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lv extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Go(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function cv(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vd(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Mm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Qs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class uv extends Qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Df:s=e,o=2*t-n;break;case Nf:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:a=e,l=2*n-t;break;case Nf:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,x=(-1-d)*p+(1.5+d)*_+.5*m,y=d*p-d*_;for(let w=0;w!==o;++w)s[w]=g*a[u+w]+v*a[c+w]+x*a[l+w]+y*a[h+w];return s}}class hv extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}}class fv extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dv extends Qs{interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){const _=(n-t)/(i-t),p=1-_;for(let g=0;g!==o;++g)s[g]=a[c+g]*p+a[l+g]*_;return s}const d=o*2,m=e-1;for(let _=0;_!==o;++_){const p=a[c+_],g=a[l+_],v=m*d+_*2,x=f[v],y=f[v+1],w=e*d+_*2,T=h[w],A=h[w+1];let M=(n-t)/(i-t),b,U,R,F,z;for(let q=0;q<8;q++){b=M*M,U=b*M,R=1-M,F=R*R,z=F*R;const O=z*t+3*F*M*x+3*R*b*T+U*i-n;if(Math.abs(O)<1e-10)break;const k=3*F*(x-t)+6*R*M*(T-x)+3*b*(i-T);if(Math.abs(k)<1e-10)break;M=M-O/k,M=Math.max(0,Math.min(1,M))}s[_]=z*p+3*F*M*y+3*R*b*A+U*g}return s}}class pi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Go(t,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Go(e.times,Array),values:Go(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new dv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break;case Lf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return Lf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&P0(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yl,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ka;class ea extends pi{constructor(e,t,n){super(e,t,n)}}ea.prototype.ValueTypeName="bool";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=ja;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;class Sm extends pi{constructor(e,t,n,i){super(e,t,n,i)}}Sm.prototype.ValueTypeName="color";class Gs extends pi{constructor(e,t,n,i){super(e,t,n,i)}}Gs.prototype.ValueTypeName="number";class pv extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let u=c+o;c!==u;c+=4)vn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Hs extends pi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pv(this.times,this.values,this.getValueSize(),e)}}Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class ta extends pi{constructor(e,t,n){super(e,t,n)}}ta.prototype.ValueTypeName="string";ta.prototype.ValueBufferType=Array;ta.prototype.DefaultInterpolation=ja;ta.prototype.InterpolantFactoryMethodLinear=void 0;ta.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends pi{constructor(e,t,n,i){super(e,t,n,i)}}Ws.prototype.ValueTypeName="vector";class mv{constructor(e="",t=-1,n=[],i=x0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(_v(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(pi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=cv(l);l=vd(l,1,u),c=vd(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Gs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return je("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,_){if(d.length!==0){const p=[],g=[];Mm(d,p,g,m),p.length!==0&&_.push(new h(f,p,g))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const p=[],g=[];for(let v=0;v!==f[m].morphTargets.length;++v){const x=f[m];p.push(x.time),g.push(x.morphTarget===_?1:0)}i.push(new Gs(".morphTargetInfluence["+_+"]",p,g))}l=d.length*a}else{const d=".bones["+t[h].name+"]";n(Ws,d+".position",f,"pos",i),n(Hs,d+".quaternion",f,"rot",i),n(Ws,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function gv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return Sm;case"quaternion":return Hs;case"bool":case"boolean":return ea;case"string":return ta}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function _v(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=gv(r.type);if(r.times===void 0){const t=[],n=[];Mm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Xi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(xd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!xd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function xd(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class vv{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xv=new vv;class na{constructor(e){this.manager=e!==void 0?e:xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}na.DEFAULT_MATERIAL_NAME="__DEFAULT";const zi={};class yv extends Error{constructor(e,t){super(e),this.response=t}}class bm extends na{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Xi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=zi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const p=new ReadableStream({start(g){v();function v(){h.read().then(({done:x,value:y})=>{if(x)g.close();else{_+=y.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let T=0,A=u.length;T<A;T++){const M=u[T];M.onProgress&&M.onProgress(w)}g.enqueue(y),v()}},x=>{g.error(x)})}}});return new Response(p)}else throw new yv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Xi.add(`file:${e}`,c);const u=zi[e];delete zi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gs=new WeakMap;class Mv extends na{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=gs.get(a);h===void 0&&(h=[],gs.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=$a("img");function l(){u(),t&&t(this);const h=gs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}gs.delete(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),Xi.remove(`image:${e}`);const f=gs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}gs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Sv extends na{constructor(e){super(e)}load(e,t,n,i){const s=new qt,a=new Mv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Xh extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Sc=new Ze,yd=new N,Md=new N;class qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Za||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ho=new N,Wo=new vn,gi=new N;class Yh extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Wo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ho,Wo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Wo,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const sr=new N,Sd=new de,bd=new de;class gn extends Yh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,bd),t.subVectors(bd,Sd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Na*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bv extends qh{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Tm extends Xh{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new bv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tv extends qh{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}}class wv extends Xh{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class uo extends Yh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ev extends qh{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Av extends Xh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Ev}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ba{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const bc=new WeakMap;class Cv extends na{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Xi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(bc.has(a)===!0)i&&i(bc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),bc.set(l,c),Xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _s=-90,vs=1;class jh extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(_s,vs,e,t);i.layers=this.layers,this.add(i);const s=new gn(_s,vs,e,t);s.layers=this.layers,this.add(s);const a=new gn(_s,vs,e,t);a.layers=this.layers,this.add(a);const o=new gn(_s,vs,e,t);o.layers=this.layers,this.add(o);const l=new gn(_s,vs,e,t);l.layers=this.layers,this.add(l);const c=new gn(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Rv extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Pv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Lv(){this._document.hidden===!1&&this.reset()}const Kh="\\[\\]\\.:\\/",Iv=new RegExp("["+Kh+"]","g"),Zh="[^"+Kh+"]",Dv="[^"+Kh.replace("\\.","")+"]",Nv=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Uv=/(WCOD+)?/.source.replace("WCOD",Dv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Bv=new RegExp("^"+Nv+Uv+Fv+Ov+"$"),kv=["material","materials","bones","map"];class zv{constructor(e,t,n){const i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iv,"")}static parseTrackName(e){const t=Bv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);kv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=zv;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Td=new Ze;class $h{constructor(e,t,n=0,i=1/0){this.ray=new co(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(wd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)zu(e[i],this,n,t);return n.sort(wd),n}}function wd(r,e){return r.distance-e.distance}function zu(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)zu(s[a],e,t,!0)}}class Vv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ed(r,e,t,n){const i=Gv(n);switch(t){case Yp:return r*e;case bh:return r*e/i.components*i.byteLength;case Th:return r*e/i.components*i.byteLength;case Os:return r*e*2/i.components*i.byteLength;case wh:return r*e*2/i.components*i.byteLength;case jp:return r*e*3/i.components*i.byteLength;case jn:return r*e*4/i.components*i.byteLength;case Eh:return r*e*4/i.components*i.byteLength;case rl:case sl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case al:case ol:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nu:case ru:return Math.max(r,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(r,8)*Math.max(e,8)/2;case su:case au:case lu:case cu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ou:case uu:case hu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Eu:case Au:case Cu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ru:case Pu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Lu:case Iu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gv(r){switch(r){case Dn:case Hp:return{byteLength:1,components:1};case qa:case Wp:case Nt:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case Ci:case yh:case Yn:return{byteLength:4,components:1};case Xp:case qp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh);function wm(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Hv(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Fx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Hx=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,my=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,by=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Cy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,$y=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
void main () {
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,rM=`uniform vec3 diffuse;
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
}`,sM=`#define LAMBERT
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
}`,aM=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,oM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
}`,cM=`#define NORMAL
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
}`,uM=`#define NORMAL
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
}`,hM=`#define PHONG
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
}`,fM=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,dM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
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
}`,_M=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,yM=`uniform vec3 color;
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
}`,MM=`uniform float rotation;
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
}`,SM=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:qv,alphamap_pars_fragment:Yv,alphatest_fragment:jv,alphatest_pars_fragment:Kv,aomap_fragment:Zv,aomap_pars_fragment:$v,batching_pars_vertex:Jv,batching_vertex:Qv,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:rx,clipping_planes_fragment:sx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:ux,color_pars_vertex:hx,color_vertex:fx,common:dx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:_x,emissivemap_fragment:vx,emissivemap_pars_fragment:xx,colorspace_fragment:yx,colorspace_pars_fragment:Mx,envmap_fragment:Sx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Tx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ex,fog_vertex:Ax,fog_pars_vertex:Cx,fog_fragment:Rx,fog_pars_fragment:Px,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Ix,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ux,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:kx,lights_phong_pars_fragment:zx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Hx,lights_fragment_maps:Wx,lights_fragment_end:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Kx,map_fragment:Zx,map_pars_fragment:$x,map_particle_fragment:Jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ty,morphinstance_vertex:ny,morphcolor_vertex:iy,morphnormal_vertex:ry,morphtarget_pars_vertex:sy,morphtarget_vertex:ay,normal_fragment_begin:oy,normal_fragment_maps:ly,normal_pars_fragment:cy,normal_pars_vertex:uy,normal_vertex:hy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:dy,clearcoat_normal_fragment_maps:py,clearcoat_pars_fragment:my,iridescence_pars_fragment:gy,opaque_fragment:_y,packing:vy,premultiplied_alpha_fragment:xy,project_vertex:yy,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:by,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ey,shadowmap_vertex:Ay,shadowmask_pars_fragment:Cy,skinbase_vertex:Ry,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Iy,specularmap_fragment:Dy,specularmap_pars_fragment:Ny,tonemapping_fragment:Uy,tonemapping_pars_fragment:Fy,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:ky,uv_pars_vertex:zy,uv_vertex:Vy,worldpos_vertex:Gy,background_vert:Hy,background_frag:Wy,backgroundCube_vert:Xy,backgroundCube_frag:qy,cube_vert:Yy,cube_frag:jy,depth_vert:Ky,depth_frag:Zy,distance_vert:$y,distance_frag:Jy,equirect_vert:Qy,equirect_frag:eM,linedashed_vert:tM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:rM,meshlambert_vert:sM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:uM,meshphong_vert:hM,meshphong_frag:fM,meshphysical_vert:dM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:_M,points_frag:vM,shadow_vert:xM,shadow_frag:yM,sprite_vert:MM,sprite_frag:SM},Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},yi={basic:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([Ie.points,Ie.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([Ie.common,Ie.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([Ie.sprite,Ie.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:pn([Ie.common,Ie.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:pn([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};yi.physical={uniforms:pn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Xo={r:0,b:0,g:0},Lr=new Ri,bM=new Ze;function TM(r,e,t,n,i,s){const a=new qe(0);let o=i===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const y=v.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(v){let x=!1;const y=d(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),x=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,x){const y=d(x);y&&(y.isCubeTexture||y.mapping===Rl)?(c===void 0&&(c=new Je(new wr(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:zs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Lr.copy(x.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Lr)),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==ft,(u!==y||h!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Je(new Qn(2,2),new Pt({name:"BackgroundMaterial",uniforms:zs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(Xo,xm(r)),t.buffers.color.setClear(Xo.r,Xo.g,Xo.b,x,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:_,dispose:g}}function wM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(R,F,z,q,V){let O=!1;const k=h(R,q,z,F);s!==k&&(s=k,c(s.object)),O=d(R,q,z,V),O&&m(R,q,z,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(R,F,z,q),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(R){return r.bindVertexArray(R)}function u(R){return r.deleteVertexArray(R)}function h(R,F,z,q){const V=q.wireframe===!0;let O=n[F.id];O===void 0&&(O={},n[F.id]=O);const k=R.isInstancedMesh===!0?R.id:0;let J=O[k];J===void 0&&(J={},O[k]=J);let X=J[z.id];X===void 0&&(X={},J[z.id]=X);let Q=X[V];return Q===void 0&&(Q=f(l()),X[V]=Q),Q}function f(R){const F=[],z=[],q=[];for(let V=0;V<t;V++)F[V]=0,z[V]=0,q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:q,object:R,attributes:{},index:null}}function d(R,F,z,q){const V=s.attributes,O=F.attributes;let k=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){const se=V[X];let D=O[X];if(D===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(D=R.instanceColor)),se===void 0||se.attribute!==D||D&&se.data!==D.data)return!0;k++}return s.attributesNum!==k||s.index!==q}function m(R,F,z,q){const V={},O=F.attributes;let k=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){let se=O[X];se===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(se=R.instanceColor));const D={};D.attribute=se,se&&se.data&&(D.data=se.data),V[X]=D,k++}s.attributes=V,s.attributesNum=k,s.index=q}function _(){const R=s.newAttributes;for(let F=0,z=R.length;F<z;F++)R[F]=0}function p(R){g(R,0)}function g(R,F){const z=s.newAttributes,q=s.enabledAttributes,V=s.attributeDivisors;z[R]=1,q[R]===0&&(r.enableVertexAttribArray(R),q[R]=1),V[R]!==F&&(r.vertexAttribDivisor(R,F),V[R]=F)}function v(){const R=s.newAttributes,F=s.enabledAttributes;for(let z=0,q=F.length;z<q;z++)F[z]!==R[z]&&(r.disableVertexAttribArray(z),F[z]=0)}function x(R,F,z,q,V,O,k){k===!0?r.vertexAttribIPointer(R,F,z,V,O):r.vertexAttribPointer(R,F,z,q,V,O)}function y(R,F,z,q){_();const V=q.attributes,O=z.getAttributes(),k=F.defaultAttributeValues;for(const J in O){const X=O[J];if(X.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){const se=Q.normalized,D=Q.itemSize,K=e.get(Q);if(K===void 0)continue;const re=K.buffer,le=K.type,H=K.bytesPerElement,ne=le===r.INT||le===r.UNSIGNED_INT||Q.gpuType===yh;if(Q.isInterleavedBufferAttribute){const $=Q.data,ge=$.stride,Se=Q.offset;if($.isInstancedInterleavedBuffer){for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me,$.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<X.locationSize;Me++)p(X.location+Me);r.bindBuffer(r.ARRAY_BUFFER,re);for(let Me=0;Me<X.locationSize;Me++)x(X.location+Me,D/X.locationSize,le,se,ge*H,(Se+D/X.locationSize*Me)*H,ne)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)g(X.location+$,Q.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<X.locationSize;$++)p(X.location+$);r.bindBuffer(r.ARRAY_BUFFER,re);for(let $=0;$<X.locationSize;$++)x(X.location+$,D/X.locationSize,le,se,D*H,D/X.locationSize*$*H,ne)}}else if(k!==void 0){const se=k[J];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(X.location,se);break;case 3:r.vertexAttrib3fv(X.location,se);break;case 4:r.vertexAttrib4fv(X.location,se);break;default:r.vertexAttrib1fv(X.location,se)}}}}v()}function w(){b();for(const R in n){const F=n[R];for(const z in F){const q=F[z];for(const V in q){const O=q[V];for(const k in O)u(O[k].object),delete O[k];delete q[V]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;const F=n[R.id];for(const z in F){const q=F[z];for(const V in q){const O=q[V];for(const k in O)u(O[k].object),delete O[k];delete q[V]}}delete n[R.id]}function A(R){for(const F in n){const z=n[F];for(const q in z){const V=z[q];if(V[R.id]===void 0)continue;const O=V[R.id];for(const k in O)u(O[k].object),delete O[k];delete V[R.id]}}}function M(R){for(const F in n){const z=n[F],q=R.isInstancedMesh===!0?R.id:0,V=z[q];if(V!==void 0){for(const O in V){const k=V[O];for(const J in k)u(k[J].object),delete k[J];delete V[O]}delete z[q],Object.keys(z).length===0&&delete n[F]}}}function b(){U(),a=!0,s!==i&&(s=i,c(s.object))}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function EM(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function AM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==jn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const M=A===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Yn&&!M)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:T}}function CM(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Gi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=r.get(h);if(!i||m===null||m.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,x=v*4;let y=g.clippingState||null;l.value=y,y=u(m,f,x,d);for(let w=0;w!==x;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,y=d;x!==_;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}const hr=4,Ad=[.125,.215,.35,.446,.526,.582],Vr=20,RM=256,_a=new uo,Cd=new qe;let Tc=null,wc=0,Ec=0,Ac=!1;const PM=new N;class Rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=PM}=s;Tc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,wc,Ec),this._renderer.xr.enabled=Ac,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Nt,format:jn,colorSpace:xn,depthBuffer:!1},i=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=LM(s)),this._blurMaterial=DM(s,e,t),this._ggxMaterial=IM(s,e,t)}return i}_compileMaterial(e){const t=new Je(new Gt,e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,n,i,s){const l=new gn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Cd),h.toneMapping=Ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Je(new wr,new Ti({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(Cd),g=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[x]));const w=this._cubeSize;xs(i,y*w,x>2?w:0,w,w),h.setRenderTarget(i),g&&h.render(_,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Kr||e.mapping===Fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());const s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;xs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_a)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:m}=this,_=this._sizeLods[n],p=3*_*(n>m-hr?n-m+hr:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,xs(s,p,g,3*_,2*_),i.setRenderTarget(s),i.render(o,_a),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-n,xs(e,p,g,3*_,2*_),i.setRenderTarget(e),i.render(o,_a)}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[i];h.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Vr-1),_=s/m,p=isFinite(s)?1+Math.floor(u*_):Vr;p>Vr&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vr}`);const g=[];let v=0;for(let A=0;A<Vr;++A){const M=A/_,b=Math.exp(-M*M/2);g.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<g.length;A++)g[A]=g[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const y=this._sizeLods[i],w=3*y*(i>x-hr?i-x+hr:0),T=4*(this._cubeSize-y);xs(t,w,T,3*y,2*y),l.setRenderTarget(t),l.render(h,_a)}}function LM(r){const e=[],t=[],n=[];let i=r;const s=r-hr+1+Ad.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-hr?l=Ad[a-r+hr-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,p=2,g=1,v=new Float32Array(_*m*d),x=new Float32Array(p*m*d),y=new Float32Array(g*m*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,M=T>2?0:-1,b=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];v.set(b,_*m*T),x.set(f,p*m*T);const U=[T,T,T,T,T,T];y.set(U,g*m*T)}const w=new Gt;w.setAttribute("position",new un(v,_)),w.setAttribute("uv",new un(x,p)),w.setAttribute("faceIndex",new un(y,g)),n.push(new Je(w,null)),i>hr&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Pd(r,e,t){const n=new Dt(r,e,t);return n.texture.mapping=Rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function IM(r,e,t){return new Pt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:RM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ll(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function DM(r,e,t){const n=new Float32Array(Vr),i=new N(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ld(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Id(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ll(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Il extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new om(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wr(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Tn});s.uniforms.tEquirect.value=t;const a=new Je(i,s),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=Kt),new jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}function NM(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Xl||d===ql)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new Il(m.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const d=f.mapping,m=d===Xl||d===ql,_=d===Kr||d===Fs;if(m||_){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Rd(r)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Rd(r)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===Xl?f.mapping=Kr:d===ql&&(f.mapping=Fs),f}function l(f){let d=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function UM(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&gl("WebGLRenderer: "+n+" extension not supported."),i}}}function FM(r,e,t,n){const i={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],r.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(d!==null){const v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){const w=v[x+0],T=v[x+1],A=v[x+2];f.push(w,T,T,A,A,w)}}else{const v=m.array;_=m.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const w=x+0,T=x+1,A=x+2;f.push(w,T,T,A,A,w)}}const p=new(m.count>=65535?im:nm)(f,1);p.version=_;const g=s.get(h);g&&e.remove(g),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function OM(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];t.update(p,n,1)}function h(f,d,m,_){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],_[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,m);let g=0;for(let v=0;v<m;v++)g+=d[v]*_[v];t.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function BM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kM(r,e,t){const n=new WeakMap,i=new dt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*w*4*h),A=new Qp(T,y,w,h);A.type=Yn,A.needsUpdate=!0;const M=x*4;for(let U=0;U<h;U++){const R=p[U],F=g[U],z=v[U],q=y*w*4*U;for(let V=0;V<R.count;V++){const O=V*M;d===!0&&(i.fromBufferAttribute(R,V),T[q+O+0]=i.x,T[q+O+1]=i.y,T[q+O+2]=i.z,T[q+O+3]=0),m===!0&&(i.fromBufferAttribute(F,V),T[q+O+4]=i.x,T[q+O+5]=i.y,T[q+O+6]=i.z,T[q+O+7]=0),_===!0&&(i.fromBufferAttribute(z,V),T[q+O+8]=i.x,T[q+O+9]=i.y,T[q+O+10]=i.z,T[q+O+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new de(y,w)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function zM(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const VM={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[Cl]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function GM(r,e,t,n,i){const s=new Dt(e,t,{type:r,depthBuffer:n,stencilBuffer:i}),a=new Dt(e,t,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),o=new Gt;o.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ut([0,2,0,0,2,0],2));const l=new ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Je(o,l),u=new uo(-1,1,1,-1,0,1);let h=null,f=null,d=!1,m,_=null,p=[],g=!1;this.setSize=function(v,x){s.setSize(v,x),a.setSize(v,x);for(let y=0;y<p.length;y++){const w=p[y];w.setSize&&w.setSize(v,x)}},this.setEffects=function(v){p=v,g=p.length>0&&p[0].isRenderPass===!0;const x=s.width,y=s.height;for(let w=0;w<p.length;w++){const T=p[w];T.setSize&&T.setSize(x,y)}},this.begin=function(v,x){if(d||v.toneMapping===Ei&&p.length===0)return!1;if(_=x,x!==null){const y=x.width,w=x.height;(s.width!==y||s.height!==w)&&this.setSize(y,w)}return g===!1&&v.setRenderTarget(s),m=v.toneMapping,v.toneMapping=Ei,!0},this.hasRenderPass=function(){return g},this.end=function(v,x){v.toneMapping=m,d=!0;let y=s,w=a;for(let T=0;T<p.length;T++){const A=p[T];if(A.enabled!==!1&&(A.render(v,w,y,x),A.needsSwap!==!1)){const M=y;y=w,w=M}}if(h!==v.outputColorSpace||f!==v.toneMapping){h=v.outputColorSpace,f=v.toneMapping,l.defines={},ot.getTransfer(h)===ft&&(l.defines.SRGB_TRANSFER="");const T=VM[f];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(_),v.render(c,u),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Em=new qt,Vu=new Ja(1,1),Am=new Qp,Cm=new t_,Rm=new om,Dd=[],Nd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function ia(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Dd[i];if(s===void 0&&(s=new Float32Array(i),Dd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Zt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function $t(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Dl(r,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function HM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function WM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2fv(this.addr,e),$t(t,e)}}function XM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;r.uniform3fv(this.addr,e),$t(t,e)}}function qM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4fv(this.addr,e),$t(t,e)}}function YM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Od.set(n),r.uniformMatrix2fv(this.addr,!1,Od),$t(t,n)}}function jM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Fd.set(n),r.uniformMatrix3fv(this.addr,!1,Fd),$t(t,n)}}function KM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Ud.set(n),r.uniformMatrix4fv(this.addr,!1,Ud),$t(t,n)}}function ZM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function $M(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2iv(this.addr,e),$t(t,e)}}function JM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;r.uniform3iv(this.addr,e),$t(t,e)}}function QM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4iv(this.addr,e),$t(t,e)}}function eS(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function tS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;r.uniform2uiv(this.addr,e),$t(t,e)}}function nS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;r.uniform3uiv(this.addr,e),$t(t,e)}}function iS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;r.uniform4uiv(this.addr,e),$t(t,e)}}function rS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Vu.compareFunction=t.isReversedDepthBuffer()?Ch:Ah,s=Vu):s=Em,t.setTexture2D(e||s,i)}function sS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cm,i)}function aS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Rm,i)}function oS(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Am,i)}function lS(r){switch(r){case 5126:return HM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return jM;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return $M;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return oS}}function cS(r,e){r.uniform1fv(this.addr,e)}function uS(r,e){const t=ia(e,this.size,2);r.uniform2fv(this.addr,t)}function hS(r,e){const t=ia(e,this.size,3);r.uniform3fv(this.addr,t)}function fS(r,e){const t=ia(e,this.size,4);r.uniform4fv(this.addr,t)}function dS(r,e){const t=ia(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function pS(r,e){const t=ia(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function mS(r,e){const t=ia(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function gS(r,e){r.uniform1iv(this.addr,e)}function _S(r,e){r.uniform2iv(this.addr,e)}function vS(r,e){r.uniform3iv(this.addr,e)}function xS(r,e){r.uniform4iv(this.addr,e)}function yS(r,e){r.uniform1uiv(this.addr,e)}function MS(r,e){r.uniform2uiv(this.addr,e)}function SS(r,e){r.uniform3uiv(this.addr,e)}function bS(r,e){r.uniform4uiv(this.addr,e)}function TS(r,e,t){const n=this.cache,i=e.length,s=Dl(t,i);Zt(n,s)||(r.uniform1iv(this.addr,s),$t(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Vu:a=Em;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function wS(r,e,t){const n=this.cache,i=e.length,s=Dl(t,i);Zt(n,s)||(r.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Cm,s[a])}function ES(r,e,t){const n=this.cache,i=e.length,s=Dl(t,i);Zt(n,s)||(r.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Rm,s[a])}function AS(r,e,t){const n=this.cache,i=e.length,s=Dl(t,i);Zt(n,s)||(r.uniform1iv(this.addr,s),$t(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Am,s[a])}function CS(r){switch(r){case 5126:return cS;case 35664:return uS;case 35665:return hS;case 35666:return fS;case 35674:return dS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return _S;case 35668:case 35672:return vS;case 35669:case 35673:return xS;case 5125:return yS;case 36294:return MS;case 36295:return SS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return ES;case 36289:case 36303:case 36311:case 36292:return AS}}class RS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lS(t.type)}}class PS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CS(t.type)}}class LS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Cc=/(\w+)(\])?(\[|\.)?/g;function Bd(r,e){r.seq.push(e),r.map[e.id]=e}function IS(r,e,t){const n=r.name,i=n.length;for(Cc.lastIndex=0;;){const s=Cc.exec(n),a=Cc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bd(t,c===void 0?new RS(o,r,e):new PS(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new LS(o),Bd(t,h)),t=h}}}class ll{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);IS(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function kd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const DS=37297;let NS=0;function US(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zd=new tt;function FS(r){ot._getMatrix(zd,ot.workingColorSpace,r);const e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case pl:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Vd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+US(r.getShaderSource(e),o)}else return s}function OS(r,e){const t=FS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const BS={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[_h]:"ACESFilmic",[Cl]:"AgX",[xh]:"Neutral",[vh]:"Custom"};function kS(r,e){const t=BS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new N;function zS(){ot.getLuminanceCoefficients(qo);const r=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function GS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function HS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Pa(r){return r!==""}function Gd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(r){return r.replace(WS,qS)}const XS=new Map;function qS(r,e){let t=et[e];if(t===void 0){const n=XS.get(e);if(n!==void 0)t=et[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}const YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(r){return r.replace(YS,jS)}function jS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Xd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const KS={[Da]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function ZS(r){return KS[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $S={[Kr]:"ENVMAP_TYPE_CUBE",[Fs]:"ENVMAP_TYPE_CUBE",[Rl]:"ENVMAP_TYPE_CUBE_UV"};function JS(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":$S[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const QS={[Fs]:"ENVMAP_MODE_REFRACTION"};function e1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":QS[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t1={[zp]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[_0]:"ENVMAP_BLENDING_ADD"};function n1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":t1[r.combine]||"ENVMAP_BLENDING_NONE"}function i1(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r1(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ZS(t),c=JS(t),u=e1(t),h=n1(t),f=i1(t),d=VS(t),m=GS(s),_=i.createProgram();let p,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),g.length>0&&(g+=`
`)):(p=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),g=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?et.tonemapping_pars_fragment:"",t.toneMapping!==Ei?kS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,OS("linearToOutputTexel",t.outputColorSpace),zS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Gu(a),a=Gd(a,t),a=Hd(a,t),o=Gu(o),o=Gd(o,t),o=Hd(o,t),a=Wd(a),o=Wd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=v+p+a,y=v+g+o,w=kd(i,i.VERTEX_SHADER,x),T=kd(i,i.FRAGMENT_SHADER,y);i.attachShader(_,w),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(r.debug.checkShaderErrors){const F=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(w)||"",q=i.getShaderInfoLog(T)||"",V=F.trim(),O=z.trim(),k=q.trim();let J=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,w,T);else{const Q=Vd(i,w,"vertex"),se=Vd(i,T,"fragment");je("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Q+`
`+se)}else V!==""?We("WebGLProgram: Program Info Log:",V):(O===""||k==="")&&(X=!1);X&&(R.diagnostics={runnable:J,programLog:V,vertexShader:{log:O,prefix:p},fragmentShader:{log:k,prefix:g}})}i.deleteShader(w),i.deleteShader(T),M=new ll(i,_),b=HS(i,_)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(_,DS)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}let s1=0;class a1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new o1(e),t.set(e,n)),n}}class o1{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}}function l1(r,e,t,n,i,s){const a=new Lh,o=new a1,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,b,U,R,F){const z=R.fog,q=F.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||V,O),J=k&&k.mapping===Rl?k.image.height:null,X=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&We("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,se=Q!==void 0?Q.length:0;let D=0;q.morphAttributes.position!==void 0&&(D=1),q.morphAttributes.normal!==void 0&&(D=2),q.morphAttributes.color!==void 0&&(D=3);let K,re,le,H;if(X){const at=yi[X];K=at.vertexShader,re=at.fragmentShader}else K=M.vertexShader,re=M.fragmentShader,o.update(M),le=o.getVertexShaderID(M),H=o.getFragmentShaderID(M);const ne=r.getRenderTarget(),$=r.state.buffers.depth.getReversed(),ge=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,Me=!!M.map,ye=!!M.matcap,Le=!!k,ue=!!M.aoMap,he=!!M.lightMap,fe=!!M.bumpMap,xe=!!M.normalMap,E=!!M.displacementMap,ae=!!M.emissiveMap,ie=!!M.metalnessMap,ee=!!M.roughnessMap,ce=M.anisotropy>0,P=M.clearcoat>0,S=M.dispersion>0,B=M.iridescence>0,j=M.sheen>0,te=M.transmission>0,Z=ce&&!!M.anisotropyMap,De=P&&!!M.clearcoatMap,me=P&&!!M.clearcoatNormalMap,Be=P&&!!M.clearcoatRoughnessMap,Ve=B&&!!M.iridescenceMap,_e=B&&!!M.iridescenceThicknessMap,Te=j&&!!M.sheenColorMap,Oe=j&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ue=!!M.specularColorMap,Qe=!!M.specularIntensityMap,G=te&&!!M.transmissionMap,be=te&&!!M.thicknessMap,Ee=!!M.gradientMap,Fe=!!M.alphaMap,ve=M.alphaTest>0,oe=!!M.alphaHash,Ae=!!M.extensions;let Ke=Ei;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ke=r.toneMapping);const ht={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:re,defines:M.defines,customVertexShaderID:le,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:ge,instancingColor:ge&&F.instanceColor!==null,instancingMorph:ge&&F.morphTexture!==null,outputColorSpace:ne===null?r.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xn,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:ye,envMap:Le,envMapMode:Le&&k.mapping,envMapCubeUVHeight:J,aoMap:ue,lightMap:he,bumpMap:fe,normalMap:xe,displacementMap:E,emissiveMap:ae,normalMapObjectSpace:xe&&M.normalMapType===S0,normalMapTangentSpace:xe&&M.normalMapType===$p,metalnessMap:ie,roughnessMap:ee,anisotropy:ce,anisotropyMap:Z,clearcoat:P,clearcoatMap:De,clearcoatNormalMap:me,clearcoatRoughnessMap:Be,dispersion:S,iridescence:B,iridescenceMap:Ve,iridescenceThicknessMap:_e,sheen:j,sheenColorMap:Te,sheenRoughnessMap:Oe,specularMap:ze,specularColorMap:Ue,specularIntensityMap:Qe,transmission:te,transmissionMap:G,thicknessMap:be,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ve,alphaHash:oe,combine:M.combine,mapUv:Me&&m(M.map.channel),aoMapUv:ue&&m(M.aoMap.channel),lightMapUv:he&&m(M.lightMap.channel),bumpMapUv:fe&&m(M.bumpMap.channel),normalMapUv:xe&&m(M.normalMap.channel),displacementMapUv:E&&m(M.displacementMap.channel),emissiveMapUv:ae&&m(M.emissiveMap.channel),metalnessMapUv:ie&&m(M.metalnessMap.channel),roughnessMapUv:ee&&m(M.roughnessMap.channel),anisotropyMapUv:Z&&m(M.anisotropyMap.channel),clearcoatMapUv:De&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:me&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&m(M.sheenRoughnessMap.channel),specularMapUv:ze&&m(M.specularMap.channel),specularColorMapUv:Ue&&m(M.specularColorMap.channel),specularIntensityMapUv:Qe&&m(M.specularIntensityMap.channel),transmissionMapUv:G&&m(M.transmissionMap.channel),thicknessMapUv:be&&m(M.thicknessMap.channel),alphaMapUv:Fe&&m(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(xe||ce),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Me||Fe),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||q.attributes.normal===void 0&&xe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:D,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&U.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:ae&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(g(b,M),v(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function g(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=d[M.type];let U;if(b){const R=yi[b];U=Vs.clone(R.uniforms)}else U=M.uniforms;return U}function y(M,b){let U=u.get(b);return U!==void 0?++U.usedTimes:(U=new r1(r,b,M,i),c.push(U),u.set(b,U)),U}function w(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:x,acquireProgram:y,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:A}}function c1(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function u1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function qd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Yd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,_,p,g){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},r[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function l(f,d,m,_,p,g){const v=o(f,d,m,_,p,g);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function c(f,d,m,_,p,g){const v=o(f,d,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||u1),n.length>1&&n.sort(d||qd),i.length>1&&i.sort(d||qd)}function h(){for(let f=e,d=r.length;f<d;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function h1(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Yd,r.set(n,[a])):i>=s.length?(a=new Yd,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function f1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function d1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let p1=0;function m1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function g1(r){const e=new f1,t=d1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,s=new Ze,a=new Ze;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,v=0,x=0,y=0,w=0,T=0,A=0;c.sort(m1);for(let b=0,U=c.length;b<U;b++){const R=c[b],F=R.color,z=R.intensity,q=R.distance;let V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Os?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=F.r*z,h+=F.g*z,f+=F.b*z;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],z);A++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,J=t.get(R);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=O,d++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(F).multiplyScalar(z),O.distance=q,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[_]=O;const k=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,k.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=k.matrix,R.castShadow){const J=t.get(R);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=V,y++}_++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(F).multiplyScalar(z),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=O,p++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const k=R.shadow,J=t.get(R);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,J.shadowCameraNear=k.camera.near,J.shadowCameraFar=k.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=O,m++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(z),O.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[g]=O,g++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const M=n.hash;(M.directionalLength!==d||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==p||M.hemiLength!==g||M.numDirectionalShadows!==v||M.numPointShadows!==x||M.numSpotShadows!==y||M.numSpotMaps!==w||M.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,M.directionalLength=d,M.pointLength=m,M.spotLength=_,M.rectAreaLength=p,M.hemiLength=g,M.numDirectionalShadows=v,M.numPointShadows=x,M.numSpotShadows=y,M.numSpotMaps=w,M.numLightProbes=A,n.version=p1++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0;const p=u.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){const x=c[g];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(x.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function jd(r){const e=new g1(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _1(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new jd(r),e.set(i,[o])):s>=a.length?(o=new jd(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,y1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],M1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kd=new Ze,va=new N,Rc=new N;function S1(r,e,t){let n=new Uh;const i=new de,s=new de,a=new dt,o=new Wh,l=new lv,c={},u=t.maxTextureSize,h={[di]:rn,[rn]:di,[Xt]:Xt},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:v1,fragmentShader:x1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Gt;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let g=this.type;this.render=function(T,A,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===$g&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Da);const b=r.getRenderTarget(),U=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Tn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=g!==this.type;z&&A.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(V=>V.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,V=T.length;q<V;q++){const O=T[q],k=O.shadow;if(k===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const J=k.getFrameExtents();i.multiply(J),s.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,k.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,k.mapSize.y=s.y));const X=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Aa){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Dt(i.x,i.y,{format:Os,type:Nt,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Ja(i.x,i.y,Yn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else O.isPointLight?(k.map=new Il(i.x),k.map.depthTexture=new E_(i.x,Ci)):(k.map=new Dt(i.x,i.y),k.map.depthTexture=new Ja(i.x,i.y,Ci)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=ji,this.type===Da?(k.map.depthTexture.compareFunction=X?Ch:Ah,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}const Q=k.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<Q;se++){if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,se),r.clear();else{se===0&&(r.setRenderTarget(k.map),r.clear());const D=k.getViewport(se);a.set(s.x*D.x,s.y*D.y,s.x*D.z,s.y*D.w),F.viewport(a)}if(O.isPointLight){const D=k.camera,K=k.matrix,re=O.distance||D.far;re!==D.far&&(D.far=re,D.updateProjectionMatrix()),va.setFromMatrixPosition(O.matrixWorld),D.position.copy(va),Rc.copy(D.position),Rc.add(y1[se]),D.up.copy(M1[se]),D.lookAt(Rc),D.updateMatrixWorld(),K.makeTranslation(-va.x,-va.y,-va.z),Kd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Kd,D.coordinateSystem,D.reversedDepth)}else k.updateMatrices(O);n=k.getFrustum(),y(A,M,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Aa&&v(k,M),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(b,U,R)};function v(T,A){const M=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dt(i.x,i.y,{format:Os,type:Nt})),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,M,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,M,d,_,null)}function x(T,A,M,b){let U=null;const R=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)U=R;else if(U=M.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=U.uuid,z=A.uuid;let q=c[F];q===void 0&&(q={},c[F]=q);let V=q[z];V===void 0&&(V=U.clone(),q[z]=V,A.addEventListener("dispose",w)),U=V}if(U.visible=A.visible,U.wireframe=A.wireframe,b===Aa?U.side=A.shadowSide!==null?A.shadowSide:A.side:U.side=A.shadowSide!==null?A.shadowSide:h[A.side],U.alphaMap=A.alphaMap,U.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,U.map=A.map,U.clipShadows=A.clipShadows,U.clippingPlanes=A.clippingPlanes,U.clipIntersection=A.clipIntersection,U.displacementMap=A.displacementMap,U.displacementScale=A.displacementScale,U.displacementBias=A.displacementBias,U.wireframeLinewidth=A.wireframeLinewidth,U.linewidth=A.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const F=r.properties.get(U);F.light=M}return U}function y(T,A,M,b,U){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Aa)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const z=e.update(T),q=T.material;if(Array.isArray(q)){const V=z.groups;for(let O=0,k=V.length;O<k;O++){const J=V[O],X=q[J.materialIndex];if(X&&X.visible){const Q=x(T,X,b,U);T.onBeforeShadow(r,T,A,M,z,Q,J),r.renderBufferDirect(M,null,z,Q,T,J),T.onAfterShadow(r,T,A,M,z,Q,J)}}}else if(q.visible){const V=x(T,q,b,U);T.onBeforeShadow(r,T,A,M,z,V,null),r.renderBufferDirect(M,null,z,V,T,null),T.onAfterShadow(r,T,A,M,z,V,null)}}const F=T.children;for(let z=0,q=F.length;z<q;z++)y(F[z],A,M,b,U)}function w(T){T.target.removeEventListener("dispose",w);for(const M in c){const b=c[M],U=T.target.uuid;U in b&&(b[U].dispose(),delete b[U])}}}function b1(r,e){function t(){let G=!1;const be=new dt;let Ee=null;const Fe=new dt(0,0,0,0);return{setMask:function(ve){Ee!==ve&&!G&&(r.colorMask(ve,ve,ve,ve),Ee=ve)},setLocked:function(ve){G=ve},setClear:function(ve,oe,Ae,Ke,ht){ht===!0&&(ve*=Ke,oe*=Ke,Ae*=Ke),be.set(ve,oe,Ae,Ke),Fe.equals(be)===!1&&(r.clearColor(ve,oe,Ae,Ke),Fe.copy(be))},reset:function(){G=!1,Ee=null,Fe.set(-1,0,0,0)}}}function n(){let G=!1,be=!1,Ee=null,Fe=null,ve=null;return{setReversed:function(oe){if(be!==oe){const Ae=e.get("EXT_clip_control");oe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),be=oe;const Ke=ve;ve=null,this.setClear(Ke)}},getReversed:function(){return be},setTest:function(oe){oe?ne(r.DEPTH_TEST):$(r.DEPTH_TEST)},setMask:function(oe){Ee!==oe&&!G&&(r.depthMask(oe),Ee=oe)},setFunc:function(oe){if(be&&(oe=D0[oe]),Fe!==oe){switch(oe){case jc:r.depthFunc(r.NEVER);break;case Kc:r.depthFunc(r.ALWAYS);break;case Zc:r.depthFunc(r.LESS);break;case Us:r.depthFunc(r.LEQUAL);break;case $c:r.depthFunc(r.EQUAL);break;case Jc:r.depthFunc(r.GEQUAL);break;case Qc:r.depthFunc(r.GREATER);break;case eu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Fe=oe}},setLocked:function(oe){G=oe},setClear:function(oe){ve!==oe&&(ve=oe,be&&(oe=1-oe),r.clearDepth(oe))},reset:function(){G=!1,Ee=null,Fe=null,ve=null,be=!1}}}function i(){let G=!1,be=null,Ee=null,Fe=null,ve=null,oe=null,Ae=null,Ke=null,ht=null;return{setTest:function(at){G||(at?ne(r.STENCIL_TEST):$(r.STENCIL_TEST))},setMask:function(at){be!==at&&!G&&(r.stencilMask(at),be=at)},setFunc:function(at,Mn,fn){(Ee!==at||Fe!==Mn||ve!==fn)&&(r.stencilFunc(at,Mn,fn),Ee=at,Fe=Mn,ve=fn)},setOp:function(at,Mn,fn){(oe!==at||Ae!==Mn||Ke!==fn)&&(r.stencilOp(at,Mn,fn),oe=at,Ae=Mn,Ke=fn)},setLocked:function(at){G=at},setClear:function(at){ht!==at&&(r.clearStencil(at),ht=at)},reset:function(){G=!1,be=null,Ee=null,Fe=null,ve=null,oe=null,Ae=null,Ke=null,ht=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,p=null,g=null,v=null,x=null,y=null,w=null,T=null,A=new qe(0,0,0),M=0,b=!1,U=null,R=null,F=null,z=null,q=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),O=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),O=k>=2);let X=null,Q={};const se=r.getParameter(r.SCISSOR_BOX),D=r.getParameter(r.VIEWPORT),K=new dt().fromArray(se),re=new dt().fromArray(D);function le(G,be,Ee,Fe){const ve=new Uint8Array(4),oe=r.createTexture();r.bindTexture(G,oe),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ae=0;Ae<Ee;Ae++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(be,0,r.RGBA,1,1,Fe,0,r.RGBA,r.UNSIGNED_BYTE,ve):r.texImage2D(be+Ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ve);return oe}const H={};H[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),H[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),H[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(r.DEPTH_TEST),a.setFunc(Us),fe(!1),xe(Af),ne(r.CULL_FACE),ue(Tn);function ne(G){u[G]!==!0&&(r.enable(G),u[G]=!0)}function $(G){u[G]!==!1&&(r.disable(G),u[G]=!1)}function ge(G,be){return h[G]!==be?(r.bindFramebuffer(G,be),h[G]=be,G===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=be),G===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=be),!0):!1}function Se(G,be){let Ee=d,Fe=!1;if(G){Ee=f.get(be),Ee===void 0&&(Ee=[],f.set(be,Ee));const ve=G.textures;if(Ee.length!==ve.length||Ee[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,Ae=ve.length;oe<Ae;oe++)Ee[oe]=r.COLOR_ATTACHMENT0+oe;Ee.length=ve.length,Fe=!0}}else Ee[0]!==r.BACK&&(Ee[0]=r.BACK,Fe=!0);Fe&&r.drawBuffers(Ee)}function Me(G){return m!==G?(r.useProgram(G),m=G,!0):!1}const ye={[zr]:r.FUNC_ADD,[Qg]:r.FUNC_SUBTRACT,[e0]:r.FUNC_REVERSE_SUBTRACT};ye[t0]=r.MIN,ye[n0]=r.MAX;const Le={[i0]:r.ZERO,[r0]:r.ONE,[s0]:r.SRC_COLOR,[qc]:r.SRC_ALPHA,[h0]:r.SRC_ALPHA_SATURATE,[c0]:r.DST_COLOR,[o0]:r.DST_ALPHA,[a0]:r.ONE_MINUS_SRC_COLOR,[Yc]:r.ONE_MINUS_SRC_ALPHA,[u0]:r.ONE_MINUS_DST_COLOR,[l0]:r.ONE_MINUS_DST_ALPHA,[f0]:r.CONSTANT_COLOR,[d0]:r.ONE_MINUS_CONSTANT_COLOR,[p0]:r.CONSTANT_ALPHA,[m0]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(G,be,Ee,Fe,ve,oe,Ae,Ke,ht,at){if(G===Tn){_===!0&&($(r.BLEND),_=!1);return}if(_===!1&&(ne(r.BLEND),_=!0),G!==Jg){if(G!==p||at!==b){if((g!==zr||y!==zr)&&(r.blendEquation(r.FUNC_ADD),g=zr,y=zr),at)switch(G){case Rs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fl:r.blendFunc(r.ONE,r.ONE);break;case Cf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:je("WebGLState: Invalid blending: ",G);break}else switch(G){case Rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Cf:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",G);break}v=null,x=null,w=null,T=null,A.set(0,0,0),M=0,p=G,b=at}return}ve=ve||be,oe=oe||Ee,Ae=Ae||Fe,(be!==g||ve!==y)&&(r.blendEquationSeparate(ye[be],ye[ve]),g=be,y=ve),(Ee!==v||Fe!==x||oe!==w||Ae!==T)&&(r.blendFuncSeparate(Le[Ee],Le[Fe],Le[oe],Le[Ae]),v=Ee,x=Fe,w=oe,T=Ae),(Ke.equals(A)===!1||ht!==M)&&(r.blendColor(Ke.r,Ke.g,Ke.b,ht),A.copy(Ke),M=ht),p=G,b=!1}function he(G,be){G.side===Xt?$(r.CULL_FACE):ne(r.CULL_FACE);let Ee=G.side===rn;be&&(Ee=!Ee),fe(Ee),G.blending===Rs&&G.transparent===!1?ue(Tn):ue(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const Fe=G.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(r.SAMPLE_ALPHA_TO_COVERAGE):$(r.SAMPLE_ALPHA_TO_COVERAGE)}function fe(G){U!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),U=G)}function xe(G){G!==Kg?(ne(r.CULL_FACE),G!==R&&(G===Af?r.cullFace(r.BACK):G===Zg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):$(r.CULL_FACE),R=G}function E(G){G!==F&&(O&&r.lineWidth(G),F=G)}function ae(G,be,Ee){G?(ne(r.POLYGON_OFFSET_FILL),(z!==be||q!==Ee)&&(z=be,q=Ee,a.getReversed()&&(be=-be),r.polygonOffset(be,Ee))):$(r.POLYGON_OFFSET_FILL)}function ie(G){G?ne(r.SCISSOR_TEST):$(r.SCISSOR_TEST)}function ee(G){G===void 0&&(G=r.TEXTURE0+V-1),X!==G&&(r.activeTexture(G),X=G)}function ce(G,be,Ee){Ee===void 0&&(X===null?Ee=r.TEXTURE0+V-1:Ee=X);let Fe=Q[Ee];Fe===void 0&&(Fe={type:void 0,texture:void 0},Q[Ee]=Fe),(Fe.type!==G||Fe.texture!==be)&&(X!==Ee&&(r.activeTexture(Ee),X=Ee),r.bindTexture(G,be||H[G]),Fe.type=G,Fe.texture=be)}function P(){const G=Q[X];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function S(){try{r.compressedTexImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function j(){try{r.texSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function te(){try{r.texSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function De(){try{r.compressedTexSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function me(){try{r.texStorage2D(...arguments)}catch(G){je("WebGLState:",G)}}function Be(){try{r.texStorage3D(...arguments)}catch(G){je("WebGLState:",G)}}function Ve(){try{r.texImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function _e(){try{r.texImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function Te(G){K.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),K.copy(G))}function Oe(G){re.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),re.copy(G))}function ze(G,be){let Ee=c.get(be);Ee===void 0&&(Ee=new WeakMap,c.set(be,Ee));let Fe=Ee.get(G);Fe===void 0&&(Fe=r.getUniformBlockIndex(be,G.name),Ee.set(G,Fe))}function Ue(G,be){const Fe=c.get(be).get(G);l.get(be)!==Fe&&(r.uniformBlockBinding(be,Fe,G.__bindingPointIndex),l.set(be,Fe))}function Qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},X=null,Q={},h={},f=new WeakMap,d=[],m=null,_=!1,p=null,g=null,v=null,x=null,y=null,w=null,T=null,A=new qe(0,0,0),M=0,b=!1,U=null,R=null,F=null,z=null,q=null,K.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:$,bindFramebuffer:ge,drawBuffers:Se,useProgram:Me,setBlending:ue,setMaterial:he,setFlipSided:fe,setCullFace:xe,setLineWidth:E,setPolygonOffset:ae,setScissorTest:ie,activeTexture:ee,bindTexture:ce,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Ve,texImage3D:_e,updateUBOMapping:ze,uniformBlockBinding:Ue,texStorage2D:me,texStorage3D:Be,texSubImage2D:j,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:Te,viewport:Oe,reset:Qe}}function T1(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return d?new OffscreenCanvas(P,S):$a("canvas")}function _(P,S,B){let j=1;const te=ce(P);if((te.width>B||te.height>B)&&(j=B/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(j*te.width),De=Math.floor(j*te.height);h===void 0&&(h=m(Z,De));const me=S?m(Z,De):h;return me.width=Z,me.height=De,me.getContext("2d").drawImage(P,0,0,Z,De),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+De+")."),me}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(P,S,B,j,te=!1){if(P!==null){if(r[P]!==void 0)return r[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===r.RED&&(B===r.FLOAT&&(Z=r.R32F),B===r.HALF_FLOAT&&(Z=r.R16F),B===r.UNSIGNED_BYTE&&(Z=r.R8)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.R8UI),B===r.UNSIGNED_SHORT&&(Z=r.R16UI),B===r.UNSIGNED_INT&&(Z=r.R32UI),B===r.BYTE&&(Z=r.R8I),B===r.SHORT&&(Z=r.R16I),B===r.INT&&(Z=r.R32I)),S===r.RG&&(B===r.FLOAT&&(Z=r.RG32F),B===r.HALF_FLOAT&&(Z=r.RG16F),B===r.UNSIGNED_BYTE&&(Z=r.RG8)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RG8UI),B===r.UNSIGNED_SHORT&&(Z=r.RG16UI),B===r.UNSIGNED_INT&&(Z=r.RG32UI),B===r.BYTE&&(Z=r.RG8I),B===r.SHORT&&(Z=r.RG16I),B===r.INT&&(Z=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),B===r.UNSIGNED_INT&&(Z=r.RGB32UI),B===r.BYTE&&(Z=r.RGB8I),B===r.SHORT&&(Z=r.RGB16I),B===r.INT&&(Z=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),B===r.UNSIGNED_INT&&(Z=r.RGBA32UI),B===r.BYTE&&(Z=r.RGBA8I),B===r.SHORT&&(Z=r.RGBA16I),B===r.INT&&(Z=r.RGBA32I)),S===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),S===r.RGBA){const De=te?pl:ot.getTransfer(j);B===r.FLOAT&&(Z=r.RGBA32F),B===r.HALF_FLOAT&&(Z=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Z=De===ft?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(P,S){let B;return P?S===null||S===Ci||S===Ya?B=r.DEPTH24_STENCIL8:S===Yn?B=r.DEPTH32F_STENCIL8:S===qa&&(B=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===Ya?B=r.DEPTH_COMPONENT24:S===Yn?B=r.DEPTH_COMPONENT32F:S===qa&&(B=r.DEPTH_COMPONENT16),B}function w(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){const S=P.target;S.removeEventListener("dispose",T),M(S),S.isVideoTexture&&u.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),U(S)}function M(P){const S=n.get(P);if(S.__webglInit===void 0)return;const B=P.source,j=f.get(B);if(j){const te=j[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(P),Object.keys(j).length===0&&f.delete(B)}n.remove(P)}function b(P){const S=n.get(P);r.deleteTexture(S.__webglTexture);const B=P.source,j=f.get(B);delete j[S.__cacheKey],a.memory.textures--}function U(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let te=0;te<S.__webglFramebuffer[j].length;te++)r.deleteFramebuffer(S.__webglFramebuffer[j][te]);else r.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)r.deleteFramebuffer(S.__webglFramebuffer[j]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=P.textures;for(let j=0,te=B.length;j<te;j++){const Z=n.get(B[j]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(P)}let R=0;function F(){R=0}function z(){const P=R;return P>=i.maxTextures&&We("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function q(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){const B=n.get(P);if(P.isVideoTexture&&ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const j=P.image;if(j===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{H(B,P,S);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}function O(P,S){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){H(B,P,S);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)}function k(P,S){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){H(B,P,S);return}t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)}function J(P,S){const B=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&B.__version!==P.version){ne(B,P,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)}const X={[Yi]:r.REPEAT,[Si]:r.CLAMP_TO_EDGE,[dl]:r.MIRRORED_REPEAT},Q={[jt]:r.NEAREST,[Gp]:r.NEAREST_MIPMAP_NEAREST,[Ca]:r.NEAREST_MIPMAP_LINEAR,[Kt]:r.LINEAR,[il]:r.LINEAR_MIPMAP_NEAREST,[hi]:r.LINEAR_MIPMAP_LINEAR},se={[b0]:r.NEVER,[C0]:r.ALWAYS,[T0]:r.LESS,[Ah]:r.LEQUAL,[w0]:r.EQUAL,[Ch]:r.GEQUAL,[E0]:r.GREATER,[A0]:r.NOTEQUAL};function D(P,S){if(S.type===Yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kt||S.magFilter===il||S.magFilter===Ca||S.magFilter===hi||S.minFilter===Kt||S.minFilter===il||S.minFilter===Ca||S.minFilter===hi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,X[S.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,X[S.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,X[S.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Q[S.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==Ca&&S.minFilter!==hi||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function K(P,S){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));const j=S.source;let te=f.get(j);te===void 0&&(te={},f.set(j,te));const Z=q(S);if(Z!==P.__cacheKey){te[Z]===void 0&&(te[Z]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),te[Z].usedTimes++;const De=te[P.__cacheKey];De!==void 0&&(te[P.__cacheKey].usedTimes--,De.usedTimes===0&&b(S)),P.__cacheKey=Z,P.__webglTexture=te[Z].texture}return B}function re(P,S,B){return Math.floor(Math.floor(P/B)/S)}function le(P,S,B,j){const Z=P.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,B,j,S.data);else{Z.sort((_e,Te)=>_e.start-Te.start);let De=0;for(let _e=1;_e<Z.length;_e++){const Te=Z[De],Oe=Z[_e],ze=Te.start+Te.count,Ue=re(Oe.start,S.width,4),Qe=re(Te.start,S.width,4);Oe.start<=ze+1&&Ue===Qe&&re(Oe.start+Oe.count-1,S.width,4)===Ue?Te.count=Math.max(Te.count,Oe.start+Oe.count-Te.start):(++De,Z[De]=Oe)}Z.length=De+1;const me=r.getParameter(r.UNPACK_ROW_LENGTH),Be=r.getParameter(r.UNPACK_SKIP_PIXELS),Ve=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let _e=0,Te=Z.length;_e<Te;_e++){const Oe=Z[_e],ze=Math.floor(Oe.start/4),Ue=Math.ceil(Oe.count/4),Qe=ze%S.width,G=Math.floor(ze/S.width),be=Ue,Ee=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,Qe,G,be,Ee,B,j,S.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,me),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Be),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ve)}}function H(P,S,B){let j=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=r.TEXTURE_3D);const te=K(P,S),Z=S.source;t.bindTexture(j,P.__webglTexture,r.TEXTURE0+B);const De=n.get(Z);if(Z.version!==De.__version||te===!0){t.activeTexture(r.TEXTURE0+B);const me=ot.getPrimaries(ot.workingColorSpace),Be=S.colorSpace===ur?null:ot.getPrimaries(S.colorSpace),Ve=S.colorSpace===ur||me===Be?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let _e=_(S.image,!1,i.maxTextureSize);_e=ee(S,_e);const Te=s.convert(S.format,S.colorSpace),Oe=s.convert(S.type);let ze=x(S.internalFormat,Te,Oe,S.colorSpace,S.isVideoTexture);D(j,S);let Ue;const Qe=S.mipmaps,G=S.isVideoTexture!==!0,be=De.__version===void 0||te===!0,Ee=Z.dataReady,Fe=w(S,_e);if(S.isDepthTexture)ze=y(S.format===Gr,S.type),be&&(G?t.texStorage2D(r.TEXTURE_2D,1,ze,_e.width,_e.height):t.texImage2D(r.TEXTURE_2D,0,ze,_e.width,_e.height,0,Te,Oe,null));else if(S.isDataTexture)if(Qe.length>0){G&&be&&t.texStorage2D(r.TEXTURE_2D,Fe,ze,Qe[0].width,Qe[0].height);for(let ve=0,oe=Qe.length;ve<oe;ve++)Ue=Qe[ve],G?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,Te,Oe,Ue.data):t.texImage2D(r.TEXTURE_2D,ve,ze,Ue.width,Ue.height,0,Te,Oe,Ue.data);S.generateMipmaps=!1}else G?(be&&t.texStorage2D(r.TEXTURE_2D,Fe,ze,_e.width,_e.height),Ee&&le(S,_e,Te,Oe)):t.texImage2D(r.TEXTURE_2D,0,ze,_e.width,_e.height,0,Te,Oe,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){G&&be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ze,Qe[0].width,Qe[0].height,_e.depth);for(let ve=0,oe=Qe.length;ve<oe;ve++)if(Ue=Qe[ve],S.format!==jn)if(Te!==null)if(G){if(Ee)if(S.layerUpdates.size>0){const Ae=Ed(Ue.width,Ue.height,S.format,S.type);for(const Ke of S.layerUpdates){const ht=Ue.data.subarray(Ke*Ae/Ue.data.BYTES_PER_ELEMENT,(Ke+1)*Ae/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,Ke,Ue.width,Ue.height,1,Te,ht)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,Ue.width,Ue.height,_e.depth,Te,Ue.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,ze,Ue.width,Ue.height,_e.depth,0,Ue.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ee&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,Ue.width,Ue.height,_e.depth,Te,Oe,Ue.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,ze,Ue.width,Ue.height,_e.depth,0,Te,Oe,Ue.data)}else{G&&be&&t.texStorage2D(r.TEXTURE_2D,Fe,ze,Qe[0].width,Qe[0].height);for(let ve=0,oe=Qe.length;ve<oe;ve++)Ue=Qe[ve],S.format!==jn?Te!==null?G?Ee&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,Te,Ue.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,ze,Ue.width,Ue.height,0,Ue.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,Te,Oe,Ue.data):t.texImage2D(r.TEXTURE_2D,ve,ze,Ue.width,Ue.height,0,Te,Oe,Ue.data)}else if(S.isDataArrayTexture)if(G){if(be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ze,_e.width,_e.height,_e.depth),Ee)if(S.layerUpdates.size>0){const ve=Ed(_e.width,_e.height,S.format,S.type);for(const oe of S.layerUpdates){const Ae=_e.data.subarray(oe*ve/_e.data.BYTES_PER_ELEMENT,(oe+1)*ve/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,oe,_e.width,_e.height,1,Te,Oe,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Te,Oe,_e.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ze,_e.width,_e.height,_e.depth,0,Te,Oe,_e.data);else if(S.isData3DTexture)G?(be&&t.texStorage3D(r.TEXTURE_3D,Fe,ze,_e.width,_e.height,_e.depth),Ee&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Te,Oe,_e.data)):t.texImage3D(r.TEXTURE_3D,0,ze,_e.width,_e.height,_e.depth,0,Te,Oe,_e.data);else if(S.isFramebufferTexture){if(be)if(G)t.texStorage2D(r.TEXTURE_2D,Fe,ze,_e.width,_e.height);else{let ve=_e.width,oe=_e.height;for(let Ae=0;Ae<Fe;Ae++)t.texImage2D(r.TEXTURE_2D,Ae,ze,ve,oe,0,Te,Oe,null),ve>>=1,oe>>=1}}else if(Qe.length>0){if(G&&be){const ve=ce(Qe[0]);t.texStorage2D(r.TEXTURE_2D,Fe,ze,ve.width,ve.height)}for(let ve=0,oe=Qe.length;ve<oe;ve++)Ue=Qe[ve],G?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Te,Oe,Ue):t.texImage2D(r.TEXTURE_2D,ve,ze,Te,Oe,Ue);S.generateMipmaps=!1}else if(G){if(be){const ve=ce(_e);t.texStorage2D(r.TEXTURE_2D,Fe,ze,ve.width,ve.height)}Ee&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te,Oe,_e)}else t.texImage2D(r.TEXTURE_2D,0,ze,Te,Oe,_e);p(S)&&g(j),De.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ne(P,S,B){if(S.image.length!==6)return;const j=K(P,S),te=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+B);const Z=n.get(te);if(te.version!==Z.__version||j===!0){t.activeTexture(r.TEXTURE0+B);const De=ot.getPrimaries(ot.workingColorSpace),me=S.colorSpace===ur?null:ot.getPrimaries(S.colorSpace),Be=S.colorSpace===ur||De===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let oe=0;oe<6;oe++)!Ve&&!_e?Te[oe]=_(S.image[oe],!0,i.maxCubemapSize):Te[oe]=_e?S.image[oe].image:S.image[oe],Te[oe]=ee(S,Te[oe]);const Oe=Te[0],ze=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),Qe=x(S.internalFormat,ze,Ue,S.colorSpace),G=S.isVideoTexture!==!0,be=Z.__version===void 0||j===!0,Ee=te.dataReady;let Fe=w(S,Oe);D(r.TEXTURE_CUBE_MAP,S);let ve;if(Ve){G&&be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,Qe,Oe.width,Oe.height);for(let oe=0;oe<6;oe++){ve=Te[oe].mipmaps;for(let Ae=0;Ae<ve.length;Ae++){const Ke=ve[Ae];S.format!==jn?ze!==null?G?Ee&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,Ke.width,Ke.height,ze,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,Qe,Ke.width,Ke.height,0,Ke.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,Ke.width,Ke.height,ze,Ue,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,Qe,Ke.width,Ke.height,0,ze,Ue,Ke.data)}}}else{if(ve=S.mipmaps,G&&be){ve.length>0&&Fe++;const oe=ce(Te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,Qe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(_e){G?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te[oe].width,Te[oe].height,ze,Ue,Te[oe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qe,Te[oe].width,Te[oe].height,0,ze,Ue,Te[oe].data);for(let Ae=0;Ae<ve.length;Ae++){const ht=ve[Ae].image[oe].image;G?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,ht.width,ht.height,ze,Ue,ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,Qe,ht.width,ht.height,0,ze,Ue,ht.data)}}else{G?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Ue,Te[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qe,ze,Ue,Te[oe]);for(let Ae=0;Ae<ve.length;Ae++){const Ke=ve[Ae];G?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,ze,Ue,Ke.image[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,Qe,ze,Ue,Ke.image[oe])}}}p(S)&&g(r.TEXTURE_CUBE_MAP),Z.__version=te.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function $(P,S,B,j,te,Z){const De=s.convert(B.format,B.colorSpace),me=s.convert(B.type),Be=x(B.internalFormat,De,me,B.colorSpace),Ve=n.get(S),_e=n.get(B);if(_e.__renderTarget=S,!Ve.__hasExternalTextures){const Te=Math.max(1,S.width>>Z),Oe=Math.max(1,S.height>>Z);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,Be,Te,Oe,S.depth,0,De,me,null):t.texImage2D(te,Z,Be,Te,Oe,0,De,me,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,te,_e.__webglTexture,0,E(S)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,te,_e.__webglTexture,Z),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(P,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,P),S.depthBuffer){const j=S.depthTexture,te=j&&j.isDepthTexture?j.type:null,Z=y(S.stencilBuffer,te),De=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ae(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,E(S),Z,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,E(S),Z,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Z,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,P)}else{const j=S.textures;for(let te=0;te<j.length;te++){const Z=j[te],De=s.convert(Z.format,Z.colorSpace),me=s.convert(Z.type),Be=x(Z.internalFormat,De,me,Z.colorSpace);ae(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,E(S),Be,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,E(S),Be,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Be,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(P,S,B){const j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(S.depthTexture);if(te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j){if(te.__webglInit===void 0&&(te.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),te.__webglTexture===void 0){te.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),D(r.TEXTURE_CUBE_MAP,S.depthTexture);const Ve=s.convert(S.depthTexture.format),_e=s.convert(S.depthTexture.type);let Te;S.depthTexture.format===ji?Te=r.DEPTH_COMPONENT24:S.depthTexture.format===Gr&&(Te=r.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Te,S.width,S.height,0,Ve,_e,null)}}else V(S.depthTexture,0);const Z=te.__webglTexture,De=E(S),me=j?r.TEXTURE_CUBE_MAP_POSITIVE_X+B:r.TEXTURE_2D,Be=S.depthTexture.format===Gr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===ji)ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Be,me,Z,0,De):r.framebufferTexture2D(r.FRAMEBUFFER,Be,me,Z,0);else if(S.depthTexture.format===Gr)ae(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Be,me,Z,0,De):r.framebufferTexture2D(r.FRAMEBUFFER,Be,me,Z,0);else throw new Error("Unknown depthTexture format")}function Me(P){const S=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=j}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let j=0;j<6;j++)Se(S.__webglFramebuffer[j],P,j);else{const j=P.texture.mipmaps;j&&j.length>0?Se(S.__webglFramebuffer[0],P,0):Se(S.__webglFramebuffer,P,0)}else if(B){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=r.createRenderbuffer(),ge(S.__webglDepthbuffer[j],P,!1);else{const te=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,Z)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ge(S.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,Z)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ye(P,S,B){const j=n.get(P);S!==void 0&&$(j.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Me(P)}function Le(P){const S=P.texture,B=n.get(P),j=n.get(S);P.addEventListener("dispose",A);const te=P.textures,Z=P.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=S.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[me]=[];for(let Be=0;Be<S.mipmaps.length;Be++)B.__webglFramebuffer[me][Be]=r.createFramebuffer()}else B.__webglFramebuffer[me]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)B.__webglFramebuffer[me]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(De)for(let me=0,Be=te.length;me<Be;me++){const Ve=n.get(te[me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&ae(P)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let me=0;me<te.length;me++){const Be=te[me];B.__webglColorRenderbuffer[me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[me]);const Ve=s.convert(Be.format,Be.colorSpace),_e=s.convert(Be.type),Te=x(Be.internalFormat,Ve,_e,Be.colorSpace,P.isXRRenderTarget===!0),Oe=E(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,Te,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,B.__webglColorRenderbuffer[me])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),ge(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),D(r.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)$(B.__webglFramebuffer[me][Be],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be);else $(B.__webglFramebuffer[me],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(S)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,Be=te.length;me<Be;me++){const Ve=te[me],_e=n.get(Ve);let Te=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,_e.__webglTexture),D(Te,Ve),$(B.__webglFramebuffer,P,Ve,r.COLOR_ATTACHMENT0+me,Te,0),p(Ve)&&g(Te)}t.unbindTexture()}else{let me=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,j.__webglTexture),D(me,S),S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)$(B.__webglFramebuffer[Be],P,S,r.COLOR_ATTACHMENT0,me,Be);else $(B.__webglFramebuffer,P,S,r.COLOR_ATTACHMENT0,me,0);p(S)&&g(me),t.unbindTexture()}P.depthBuffer&&Me(P)}function ue(P){const S=P.textures;for(let B=0,j=S.length;B<j;B++){const te=S[B];if(p(te)){const Z=v(P),De=n.get(te).__webglTexture;t.bindTexture(Z,De),g(Z),t.unbindTexture()}}}const he=[],fe=[];function xe(P){if(P.samples>0){if(ae(P)===!1){const S=P.textures,B=P.width,j=P.height;let te=r.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=n.get(P),me=S.length>1;if(me)for(let Ve=0;Ve<S.length;Ve++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Be=P.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ve=0;Ve<S.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[Ve]);const _e=n.get(S[Ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0)}r.blitFramebuffer(0,0,B,j,0,0,B,j,te,r.NEAREST),l===!0&&(he.length=0,fe.length=0,he.push(r.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(he.push(Z),fe.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,fe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),me)for(let Ve=0;Ve<S.length;Ve++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.RENDERBUFFER,De.__webglColorRenderbuffer[Ve]);const _e=n.get(S[Ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.TEXTURE_2D,_e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function E(P){return Math.min(i.maxSamples,P.samples)}function ae(P){const S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ie(P){const S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function ee(P,S){const B=P.colorSpace,j=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==xn&&B!==ur&&(ot.getTransfer(B)===ft?(j!==jn||te!==Dn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",B)),S}function ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=J,this.rebindTextures=ye,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function w1(r,e){function t(n,i=ur){let s;const a=ot.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===Mh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Xp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===qp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hp)return r.BYTE;if(n===Wp)return r.SHORT;if(n===qa)return r.UNSIGNED_SHORT;if(n===yh)return r.INT;if(n===Ci)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===Nt)return r.HALF_FLOAT;if(n===Yp)return r.ALPHA;if(n===jp)return r.RGB;if(n===jn)return r.RGBA;if(n===ji)return r.DEPTH_COMPONENT;if(n===Gr)return r.DEPTH_STENCIL;if(n===bh)return r.RED;if(n===Th)return r.RED_INTEGER;if(n===Os)return r.RG;if(n===wh)return r.RG_INTEGER;if(n===Eh)return r.RGBA_INTEGER;if(n===rl||n===sl||n===al||n===ol)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tu||n===nu||n===iu||n===ru)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===su||n===au||n===ou||n===lu||n===cu||n===uu||n===hu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===su||n===au)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ou)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===lu)return s.COMPRESSED_R11_EAC;if(n===cu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===uu)return s.COMPRESSED_RG11_EAC;if(n===hu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fu||n===du||n===pu||n===mu||n===gu||n===_u||n===vu||n===xu||n===yu||n===Mu||n===Su||n===bu||n===Tu||n===wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Su)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eu||n===Au||n===Cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Eu)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===Pu||n===Lu||n===Iu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ru)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ya?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`;class C1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pt({vertexShader:E1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R1 extends Js{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",p=new C1,g={},v=t.getContextAttributes();let x=null,y=null;const w=[],T=[],A=new de;let M=null;const b=new gn;b.viewport=new dt;const U=new gn;U.viewport=new dt;const R=[b,U],F=new Rv;let z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ne=w[H];return ne===void 0&&(ne=new Ql,w[H]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(H){let ne=w[H];return ne===void 0&&(ne=new Ql,w[H]=ne),ne.getGripSpace()},this.getHand=function(H){let ne=w[H];return ne===void 0&&(ne=new Ql,w[H]=ne),ne.getHandSpace()};function V(H){const ne=T.indexOf(H.inputSource);if(ne===-1)return;const $=w[ne];$!==void 0&&($.update(H.inputSource,H.frame,c||a),$.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",k);for(let H=0;H<w.length;H++){const ne=T[H];ne!==null&&(T[H]=null,w[H].disconnect(ne))}z=null,q=null,p.reset();for(const H in g)delete g[H];e.setRenderTarget(x),d=null,f=null,h=null,i=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",O),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ge=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?Gr:ji,ge=v.stencil?Ya:Ci);const Me={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Me),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Dt(f.textureWidth,f.textureHeight,{format:jn,type:Dn,depthTexture:new Ja(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Dt(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(H){for(let ne=0;ne<H.removed.length;ne++){const $=H.removed[ne],ge=T.indexOf($);ge>=0&&(T[ge]=null,w[ge].disconnect($))}for(let ne=0;ne<H.added.length;ne++){const $=H.added[ne];let ge=T.indexOf($);if(ge===-1){for(let Me=0;Me<w.length;Me++)if(Me>=T.length){T.push($),ge=Me;break}else if(T[Me]===null){T[Me]=$,ge=Me;break}if(ge===-1)break}const Se=w[ge];Se&&Se.connect($)}}const J=new N,X=new N;function Q(H,ne,$){J.setFromMatrixPosition(ne.matrixWorld),X.setFromMatrixPosition($.matrixWorld);const ge=J.distanceTo(X),Se=ne.projectionMatrix.elements,Me=$.projectionMatrix.elements,ye=Se[14]/(Se[10]-1),Le=Se[14]/(Se[10]+1),ue=(Se[9]+1)/Se[5],he=(Se[9]-1)/Se[5],fe=(Se[8]-1)/Se[0],xe=(Me[8]+1)/Me[0],E=ye*fe,ae=ye*xe,ie=ge/(-fe+xe),ee=ie*-fe;if(ne.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ee),H.translateZ(ie),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(ne.projectionMatrix),H.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ce=ye+ie,P=Le+ie,S=E-ee,B=ae+(ge-ee),j=ue*Le/P*ce,te=he*Le/P*ce;H.projectionMatrix.makePerspective(S,B,j,te,ce,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function se(H,ne){ne===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ne.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let ne=H.near,$=H.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&($=p.depthFar)),F.near=U.near=b.near=ne,F.far=U.far=b.far=$,(z!==F.near||q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,q=F.far),F.layers.mask=H.layers.mask|6,b.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;const ge=H.parent,Se=F.cameras;se(F,ge);for(let Me=0;Me<Se.length;Me++)se(Se[Me],ge);Se.length===2?Q(F,b,U):F.projectionMatrix.copy(b.projectionMatrix),D(H,F,ge)};function D(H,ne,$){$===null?H.matrix.copy(ne.matrixWorld):(H.matrix.copy($.matrixWorld),H.matrix.invert(),H.matrix.multiply(ne.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ne.projectionMatrix),H.projectionMatrixInverse.copy(ne.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Bs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(H){return g[H]};let K=null;function re(H,ne){if(u=ne.getViewerPose(c||a),m=ne,u!==null){const $=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;$.length!==F.cameras.length&&(F.cameras.length=0,ge=!0);for(let Le=0;Le<$.length;Le++){const ue=$[Le];let he=null;if(d!==null)he=d.getViewport(ue);else{const xe=h.getViewSubImage(f,ue);he=xe.viewport,Le===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let fe=R[Le];fe===void 0&&(fe=new gn,fe.layers.enable(Le),fe.viewport=new dt,R[Le]=fe),fe.matrix.fromArray(ue.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ue.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(he.x,he.y,he.width,he.height),Le===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ge===!0&&F.cameras.push(fe)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Le=h.getDepthInformation($[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,i.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<$.length;Le++){const ue=$[Le].camera;if(ue){let he=g[ue];he||(he=new lm,g[ue]=he);const fe=h.getCameraImage(ue);he.sourceTexture=fe}}}}for(let $=0;$<w.length;$++){const ge=T[$],Se=w[$];ge!==null&&Se!==void 0&&Se.update(ge,ne,c||a)}K&&K(H,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}const le=new wm;le.setAnimationLoop(re),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}}const Ir=new Ri,P1=new Ze;function L1(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,xm(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,x,y){g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),x=v.envMap,y=v.envMapRotation;x&&(p.envMap.value=x,Ir.copy(y),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),p.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Ir)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=x*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I1(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=i[v.id];y===void 0&&(m(v),y=u(v),i[v.id]=y,v.addEventListener("dispose",p));const w=x.program;n.updateUBOMapping(v,w);const T=e.render.frame;s[v.id]!==T&&(f(v),s[v.id]=T)}function u(v){const x=h();v.__bindingPointIndex=x;const y=r.createBuffer(),w=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=i[v.id],y=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let T=0,A=y.length;T<A;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,U=M.length;b<U;b++){const R=M[b];if(d(R,T,b,w)===!0){const F=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let q=0;for(let V=0;V<z.length;V++){const O=z[V],k=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,F+q,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,q),q+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,x,y,w){const T=v.value,A=x+"_"+y;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const M=w[A];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return w[A]=T,!0}else if(M.equals(T)===!1)return M.copy(T),!0}return!1}function m(v){const x=v.uniforms;let y=0;const w=16;for(let A=0,M=x.length;A<M;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let U=0,R=b.length;U<R;U++){const F=b[U],z=Array.isArray(F.value)?F.value:[F.value];for(let q=0,V=z.length;q<V;q++){const O=z[q],k=_(O),J=y%w,X=J%k.boundary,Q=J+X;y+=X,Q!==0&&w-Q<k.storage&&(y+=w-Q),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=k.storage}}}const T=y%w;return T>0&&(y+=w-T),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function g(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:g}}const D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function N1(){return _i===null&&(_i=new Dh(D1,16,16,Os,Nt),_i.name="DFG_LUT",_i.minFilter=Kt,_i.magFilter=Kt,_i.wrapS=Si,_i.wrapT=Si,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class Pm{constructor(e={}){const{canvas:t=L0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=d,p=new Set([Eh,wh,Th]),g=new Set([Dn,Ci,qa,Ya,Mh,Sh]),v=new Uint32Array(4),x=new Int32Array(4);let y=null,w=null;const T=[],A=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1;this._outputColorSpace=wt;let R=0,F=0,z=null,q=-1,V=null;const O=new dt,k=new dt;let J=null;const X=new qe(0);let Q=0,se=t.width,D=t.height,K=1,re=null,le=null;const H=new dt(0,0,se,D),ne=new dt(0,0,se,D);let $=!1;const ge=new Uh;let Se=!1,Me=!1;const ye=new Ze,Le=new N,ue=new dt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function xe(){return z===null?K:1}let E=n;function ae(C,Y){return t.getContext(C,Y)}try{const C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ht,!1),E===null){const Y="webgl2";if(E=ae(Y,C),E===null)throw ae(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw je("WebGLRenderer: "+C.message),C}let ie,ee,ce,P,S,B,j,te,Z,De,me,Be,Ve,_e,Te,Oe,ze,Ue,Qe,G,be,Ee,Fe;function ve(){ie=new UM(E),ie.init(),be=new w1(E,ie),ee=new AM(E,ie,e,be),ce=new b1(E,ie),ee.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),P=new BM(E),S=new c1,B=new T1(E,ie,ce,S,ee,be,P),j=new NM(b),te=new Hv(E),Ee=new wM(E,te),Z=new FM(E,te,P,Ee),De=new zM(E,Z,te,Ee,P),Ue=new kM(E,ee,B),Te=new CM(S),me=new l1(b,j,ie,ee,Ee,Te),Be=new L1(b,S),Ve=new h1,_e=new _1(ie),ze=new TM(b,j,ce,De,m,l),Oe=new S1(b,De,ee),Fe=new I1(E,P,ee,ce),Qe=new EM(E,ie,P),G=new OM(E,ie,P),P.programs=me.programs,b.capabilities=ee,b.extensions=ie,b.properties=S,b.renderLists=Ve,b.shadowMap=Oe,b.state=ce,b.info=P}ve(),_!==Dn&&(M=new GM(_,t.width,t.height,i,s));const oe=new R1(b,E);this.xr=oe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(se,D,!1))},this.getSize=function(C){return C.set(se,D)},this.setSize=function(C,Y,L=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,D=Y,t.width=Math.floor(C*K),t.height=Math.floor(Y*K),L===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(se*K,D*K).floor()},this.setDrawingBufferSize=function(C,Y,L){se=C,D=Y,K=L,t.width=Math.floor(C*L),t.height=Math.floor(Y*L),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(_===Dn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,Y,L,I){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,Y,L,I),ce.viewport(O.copy(H).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,Y,L,I){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,Y,L,I),ce.scissor(k.copy(ne).multiplyScalar(K).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){ce.setScissorTest($=C)},this.setOpaqueSort=function(C){re=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,L=!0){let I=0;if(C){let W=!1;if(z!==null){const pe=z.texture.format;W=p.has(pe)}if(W){const pe=z.texture.type,Pe=g.has(pe),Ce=ze.getClearColor(),we=ze.getClearAlpha(),Re=Ce.r,Ge=Ce.g,He=Ce.b;Pe?(v[0]=Re,v[1]=Ge,v[2]=He,v[3]=we,E.clearBufferuiv(E.COLOR,0,v)):(x[0]=Re,x[1]=Ge,x[2]=He,x[3]=we,E.clearBufferiv(E.COLOR,0,x))}else I|=E.COLOR_BUFFER_BIT}Y&&(I|=E.DEPTH_BUFFER_BIT),L&&(I|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&E.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),ze.dispose(),Ve.dispose(),_e.dispose(),S.dispose(),j.dispose(),De.dispose(),Ee.dispose(),Fe.dispose(),me.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ra),oe.removeEventListener("sessionend",Sn),ti.stop()};function Ae(C){C.preventDefault(),ml("WebGLRenderer: Context Lost."),U=!0}function Ke(){ml("WebGLRenderer: Context Restored."),U=!1;const C=P.autoReset,Y=Oe.enabled,L=Oe.autoUpdate,I=Oe.needsUpdate,W=Oe.type;ve(),P.autoReset=C,Oe.enabled=Y,Oe.autoUpdate=L,Oe.needsUpdate=I,Oe.type=W}function ht(C){je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){const Y=C.target;Y.removeEventListener("dispose",at),Mn(Y)}function Mn(C){fn(C),S.remove(C)}function fn(C){const Y=S.get(C).programs;Y!==void 0&&(Y.forEach(function(L){me.releaseProgram(L)}),C.isShaderMaterial&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,L,I,W,pe){Y===null&&(Y=he);const Pe=W.isMesh&&W.matrixWorld.determinant()<0,Ce=mo(C,Y,L,I,W);ce.setMaterial(I,Pe);let we=L.index,Re=1;if(I.wireframe===!0){if(we=Z.getWireframeAttribute(L),we===void 0)return;Re=2}const Ge=L.drawRange,He=L.attributes.position;let Ne=Ge.start*Re,rt=(Ge.start+Ge.count)*Re;pe!==null&&(Ne=Math.max(Ne,pe.start*Re),rt=Math.min(rt,(pe.start+pe.count)*Re)),we!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,we.count)):He!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,He.count));const xt=rt-Ne;if(xt<0||xt===1/0)return;Ee.setup(W,I,Ce,L,we);let At,lt=Qe;if(we!==null&&(At=te.get(we),lt=G,lt.setIndex(At)),W.isMesh)I.wireframe===!0?(ce.setLineWidth(I.wireframeLinewidth*xe()),lt.setMode(E.LINES)):lt.setMode(E.TRIANGLES);else if(W.isLine){let vt=I.linewidth;vt===void 0&&(vt=1),ce.setLineWidth(vt*xe()),W.isLineSegments?lt.setMode(E.LINES):W.isLineLoop?lt.setMode(E.LINE_LOOP):lt.setMode(E.LINE_STRIP)}else W.isPoints?lt.setMode(E.POINTS):W.isSprite&&lt.setMode(E.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)gl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const vt=W._multiDrawStarts,ke=W._multiDrawCounts,yt=W._multiDrawCount,nt=we?te.get(we).bytesPerElement:1,en=S.get(I).currentProgram.getUniforms();for(let tn=0;tn<yt;tn++)en.setValue(E,"_gl_DrawID",tn),lt.render(vt[tn]/nt,ke[tn])}else if(W.isInstancedMesh)lt.renderInstances(Ne,xt,W.count);else if(L.isInstancedBufferGeometry){const vt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,ke=Math.min(L.instanceCount,vt);lt.renderInstances(Ne,xt,ke)}else lt.render(Ne,xt)};function ts(C,Y,L){C.transparent===!0&&C.side===Xt&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,mi(C,Y,L),C.side=di,C.needsUpdate=!0,mi(C,Y,L),C.side=Xt):mi(C,Y,L)}this.compile=function(C,Y,L=null){L===null&&(L=C),w=_e.get(L),w.init(Y),A.push(w),L.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),C!==L&&C.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights();const I=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pe=W.material;if(pe)if(Array.isArray(pe))for(let Pe=0;Pe<pe.length;Pe++){const Ce=pe[Pe];ts(Ce,L,W),I.add(Ce)}else ts(pe,L,W),I.add(pe)}),w=A.pop(),I},this.compileAsync=function(C,Y,L=null){const I=this.compile(C,Y,L);return new Promise(W=>{function pe(){if(I.forEach(function(Pe){S.get(Pe).currentProgram.isReady()&&I.delete(Pe)}),I.size===0){W(C);return}setTimeout(pe,10)}ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ns=null;function fo(C){ns&&ns(C)}function ra(){ti.stop()}function Sn(){ti.start()}const ti=new wm;ti.setAnimationLoop(fo),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(C){ns=C,oe.setAnimationLoop(C),C===null?ti.stop():ti.start()},oe.addEventListener("sessionstart",ra),oe.addEventListener("sessionend",Sn),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;const L=oe.enabled===!0&&oe.isPresenting===!0,I=M!==null&&(z===null||L)&&M.begin(b,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Y,z),w=_e.get(C,A.length),w.init(Y),A.push(w),ye.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ge.setFromProjectionMatrix(ye,bi,Y.reversedDepth),Me=this.localClippingEnabled,Se=Te.init(this.clippingPlanes,Me),y=Ve.get(C,T.length),y.init(),T.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Pe=b.xr.getDepthSensingMesh();Pe!==null&&sa(Pe,Y,-1/0,b.sortObjects)}sa(C,Y,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(re,le),fe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,fe&&ze.addToRenderList(y,C),this.info.render.frame++,Se===!0&&Te.beginShadows();const W=w.state.shadowsArray;if(Oe.render(W,C,Y),Se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(I&&M.hasRenderPass())===!1){const Pe=y.opaque,Ce=y.transmissive;if(w.setupLights(),Y.isArrayCamera){const we=Y.cameras;if(Ce.length>0)for(let Re=0,Ge=we.length;Re<Ge;Re++){const He=we[Re];po(Pe,Ce,C,He)}fe&&ze.render(C);for(let Re=0,Ge=we.length;Re<Ge;Re++){const He=we[Re];aa(y,C,He,He.viewport)}}else Ce.length>0&&po(Pe,Ce,C,Y),fe&&ze.render(C),aa(y,C,Y)}z!==null&&F===0&&(B.updateMultisampleRenderTarget(z),B.updateRenderTargetMipmap(z)),I&&M.end(b),C.isScene===!0&&C.onAfterRender(b,C,Y),Ee.resetDefaultState(),q=-1,V=null,A.pop(),A.length>0?(w=A[A.length-1],Se===!0&&Te.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?y=T[T.length-1]:y=null};function sa(C,Y,L,I){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)L=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ge.intersectsSprite(C)){I&&ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ye);const Pe=De.update(C),Ce=C.material;Ce.visible&&y.push(C,Pe,Ce,L,ue.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ge.intersectsObject(C))){const Pe=De.update(C),Ce=C.material;if(I&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ue.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ue.copy(Pe.boundingSphere.center)),ue.applyMatrix4(C.matrixWorld).applyMatrix4(ye)),Array.isArray(Ce)){const we=Pe.groups;for(let Re=0,Ge=we.length;Re<Ge;Re++){const He=we[Re],Ne=Ce[He.materialIndex];Ne&&Ne.visible&&y.push(C,Pe,Ne,L,ue.z,He)}}else Ce.visible&&y.push(C,Pe,Ce,L,ue.z,null)}}const pe=C.children;for(let Pe=0,Ce=pe.length;Pe<Ce;Pe++)sa(pe[Pe],Y,L,I)}function aa(C,Y,L,I){const{opaque:W,transmissive:pe,transparent:Pe}=C;w.setupLightsView(L),Se===!0&&Te.setGlobalState(b.clippingPlanes,L),I&&ce.viewport(O.copy(I)),W.length>0&&Di(W,Y,L),pe.length>0&&Di(pe,Y,L),Pe.length>0&&Di(Pe,Y,L),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function po(C,Y,L,I){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[I.id]===void 0){const Ne=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[I.id]=new Dt(1,1,{generateMipmaps:!0,type:Ne?Nt:Dn,minFilter:hi,samples:Math.max(4,ee.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const pe=w.state.transmissionRenderTarget[I.id],Pe=I.viewport||O;pe.setSize(Pe.z*b.transmissionResolutionScale,Pe.w*b.transmissionResolutionScale);const Ce=b.getRenderTarget(),we=b.getActiveCubeFace(),Re=b.getActiveMipmapLevel();b.setRenderTarget(pe),b.getClearColor(X),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),fe&&ze.render(L);const Ge=b.toneMapping;b.toneMapping=Ei;const He=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),w.setupLightsView(I),Se===!0&&Te.setGlobalState(b.clippingPlanes,I),Di(C,L,I),B.updateMultisampleRenderTarget(pe),B.updateRenderTargetMipmap(pe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,xt=Y.length;rt<xt;rt++){const At=Y[rt],{object:lt,geometry:vt,material:ke,group:yt}=At;if(ke.side===Xt&&lt.layers.test(I.layers)){const nt=ke.side;ke.side=rn,ke.needsUpdate=!0,$i(lt,L,I,vt,ke,yt),ke.side=nt,ke.needsUpdate=!0,Ne=!0}}Ne===!0&&(B.updateMultisampleRenderTarget(pe),B.updateRenderTargetMipmap(pe))}b.setRenderTarget(Ce,we,Re),b.setClearColor(X,Q),He!==void 0&&(I.viewport=He),b.toneMapping=Ge}function Di(C,Y,L){const I=Y.isScene===!0?Y.overrideMaterial:null;for(let W=0,pe=C.length;W<pe;W++){const Pe=C[W],{object:Ce,geometry:we,group:Re}=Pe;let Ge=Pe.material;Ge.allowOverride===!0&&I!==null&&(Ge=I),Ce.layers.test(L.layers)&&$i(Ce,Y,L,we,Ge,Re)}}function $i(C,Y,L,I,W,pe){C.onBeforeRender(b,Y,L,I,W,pe),C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(b,Y,L,I,C,pe),W.transparent===!0&&W.side===Xt&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,b.renderBufferDirect(L,Y,I,W,C,pe),W.side=di,W.needsUpdate=!0,b.renderBufferDirect(L,Y,I,W,C,pe),W.side=Xt):b.renderBufferDirect(L,Y,I,W,C,pe),C.onAfterRender(b,Y,L,I,W,pe)}function mi(C,Y,L){Y.isScene!==!0&&(Y=he);const I=S.get(C),W=w.state.lights,pe=w.state.shadowsArray,Pe=W.state.version,Ce=me.getParameters(C,W.state,pe,Y,L),we=me.getProgramCacheKey(Ce);let Re=I.programs;I.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,I.fog=Y.fog;const Ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;I.envMap=j.get(C.envMap||I.environment,Ge),I.envMapRotation=I.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Re===void 0&&(C.addEventListener("dispose",at),Re=new Map,I.programs=Re);let He=Re.get(we);if(He!==void 0){if(I.currentProgram===He&&I.lightsStateVersion===Pe)return Ji(C,Ce),He}else Ce.uniforms=me.getUniforms(C),C.onBeforeCompile(Ce,b),He=me.acquireProgram(Ce,we),Re.set(we,He),I.uniforms=Ce.uniforms;const Ne=I.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=Te.uniform),Ji(C,Ce),I.needsLights=la(C),I.lightsStateVersion=Pe,I.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),I.currentProgram=He,I.uniformsList=null,He}function oa(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=ll.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ji(C,Y){const L=S.get(C);L.outputColorSpace=Y.outputColorSpace,L.batching=Y.batching,L.batchingColor=Y.batchingColor,L.instancing=Y.instancing,L.instancingColor=Y.instancingColor,L.instancingMorph=Y.instancingMorph,L.skinning=Y.skinning,L.morphTargets=Y.morphTargets,L.morphNormals=Y.morphNormals,L.morphColors=Y.morphColors,L.morphTargetsCount=Y.morphTargetsCount,L.numClippingPlanes=Y.numClippingPlanes,L.numIntersection=Y.numClipIntersection,L.vertexAlphas=Y.vertexAlphas,L.vertexTangents=Y.vertexTangents,L.toneMapping=Y.toneMapping}function mo(C,Y,L,I,W){Y.isScene!==!0&&(Y=he),B.resetTextureUnits();const pe=Y.fog,Pe=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,Ce=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xn,we=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Re=j.get(I.envMap||Pe,we),Ge=I.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,He=!!L.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ne=!!L.morphAttributes.position,rt=!!L.morphAttributes.normal,xt=!!L.morphAttributes.color;let At=Ei;I.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(At=b.toneMapping);const lt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,vt=lt!==void 0?lt.length:0,ke=S.get(I),yt=w.state.lights;if(Se===!0&&(Me===!0||C!==V)){const Bt=C===V&&I.id===q;Te.setState(I,C,Bt)}let nt=!1;I.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==yt.state.version||ke.outputColorSpace!==Ce||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Re||I.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Te.numPlanes||ke.numIntersection!==Te.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==He||ke.morphTargets!==Ne||ke.morphNormals!==rt||ke.morphColors!==xt||ke.toneMapping!==At||ke.morphTargetsCount!==vt)&&(nt=!0):(nt=!0,ke.__version=I.version);let en=ke.currentProgram;nt===!0&&(en=mi(I,Y,W));let tn=!1,bn=!1,Ni=!1;const pt=en.getUniforms(),Yt=ke.uniforms;if(ce.useProgram(en.program)&&(tn=!0,bn=!0,Ni=!0),I.id!==q&&(q=I.id,bn=!0),tn||V!==C){ce.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(E,"projectionMatrix",C.projectionMatrix),pt.setValue(E,"viewMatrix",C.matrixWorldInverse);const Qi=pt.map.cameraPosition;Qi!==void 0&&Qi.setValue(E,Le.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&pt.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&pt.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,bn=!0,Ni=!0)}if(ke.needsLights&&(yt.state.directionalShadowMap.length>0&&pt.setValue(E,"directionalShadowMap",yt.state.directionalShadowMap,B),yt.state.spotShadowMap.length>0&&pt.setValue(E,"spotShadowMap",yt.state.spotShadowMap,B),yt.state.pointShadowMap.length>0&&pt.setValue(E,"pointShadowMap",yt.state.pointShadowMap,B)),W.isSkinnedMesh){pt.setOptional(E,W,"bindMatrix"),pt.setOptional(E,W,"bindMatrixInverse");const Bt=W.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),pt.setValue(E,"boneTexture",Bt.boneTexture,B))}W.isBatchedMesh&&(pt.setOptional(E,W,"batchingTexture"),pt.setValue(E,"batchingTexture",W._matricesTexture,B),pt.setOptional(E,W,"batchingIdTexture"),pt.setValue(E,"batchingIdTexture",W._indirectTexture,B),pt.setOptional(E,W,"batchingColorTexture"),W._colorsTexture!==null&&pt.setValue(E,"batchingColorTexture",W._colorsTexture,B));const ni=L.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&Ue.update(W,L,en),(bn||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,pt.setValue(E,"receiveShadow",W.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&Y.environment!==null&&(Yt.envMapIntensity.value=Y.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=N1()),bn&&(pt.setValue(E,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&Vl(Yt,Ni),pe&&I.fog===!0&&Be.refreshFogUniforms(Yt,pe),Be.refreshMaterialUniforms(Yt,I,K,D,w.state.transmissionRenderTarget[C.id]),ll.upload(E,oa(ke),Yt,B)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(ll.upload(E,oa(ke),Yt,B),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&pt.setValue(E,"center",W.center),pt.setValue(E,"modelViewMatrix",W.modelViewMatrix),pt.setValue(E,"normalMatrix",W.normalMatrix),pt.setValue(E,"modelMatrix",W.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const Bt=I.uniformsGroups;for(let Qi=0,is=Bt.length;Qi<is;Qi++){const bf=Bt[Qi];Fe.update(bf,en),Fe.bind(bf,en)}}return en}function Vl(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function la(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,Y,L){const I=S.get(C);I.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),S.get(C.texture).__webglTexture=Y,S.get(C.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:L,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const L=S.get(C);L.__webglFramebuffer=Y,L.__useDefaultFramebuffer=Y===void 0};const Gl=E.createFramebuffer();this.setRenderTarget=function(C,Y=0,L=0){z=C,R=Y,F=L;let I=null,W=!1,pe=!1;if(C){const Ce=S.get(C);if(Ce.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(E.FRAMEBUFFER,Ce.__webglFramebuffer),O.copy(C.viewport),k.copy(C.scissor),J=C.scissorTest,ce.viewport(O),ce.scissor(k),ce.setScissorTest(J),q=-1;return}else if(Ce.__webglFramebuffer===void 0)B.setupRenderTarget(C);else if(Ce.__hasExternalTextures)B.rebindTextures(C,S.get(C.texture).__webglTexture,S.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(Ce.__boundDepthTexture!==Ge){if(Ge!==null&&S.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(C)}}const we=C.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);const Re=S.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Re[Y])?I=Re[Y][L]:I=Re[Y],W=!0):C.samples>0&&B.useMultisampledRTT(C)===!1?I=S.get(C).__webglMultisampledFramebuffer:Array.isArray(Re)?I=Re[L]:I=Re,O.copy(C.viewport),k.copy(C.scissor),J=C.scissorTest}else O.copy(H).multiplyScalar(K).floor(),k.copy(ne).multiplyScalar(K).floor(),J=$;if(L!==0&&(I=Gl),ce.bindFramebuffer(E.FRAMEBUFFER,I)&&ce.drawBuffers(C,I),ce.viewport(O),ce.scissor(k),ce.setScissorTest(J),W){const Ce=S.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,L)}else if(pe){const Ce=Y;for(let we=0;we<C.textures.length;we++){const Re=S.get(C.textures[we]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+we,Re.__webglTexture,L,Ce)}}else if(C!==null&&L!==0){const Ce=S.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,L)}q=-1},this.readRenderTargetPixels=function(C,Y,L,I,W,pe,Pe,Ce=0){if(!(C&&C.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),we){ce.bindFramebuffer(E.FRAMEBUFFER,we);try{const Re=C.textures[Ce],Ge=Re.format,He=Re.type;if(C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ce),!ee.textureFormatReadable(Ge)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(He)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-I&&L>=0&&L<=C.height-W&&E.readPixels(Y,L,I,W,be.convert(Ge),be.convert(He),pe)}finally{const Re=z!==null?S.get(z).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,Y,L,I,W,pe,Pe,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),we)if(Y>=0&&Y<=C.width-I&&L>=0&&L<=C.height-W){ce.bindFramebuffer(E.FRAMEBUFFER,we);const Re=C.textures[Ce],Ge=Re.format,He=Re.type;if(C.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ce),!ee.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.bufferData(E.PIXEL_PACK_BUFFER,pe.byteLength,E.STREAM_READ),E.readPixels(Y,L,I,W,be.convert(Ge),be.convert(He),0);const rt=z!==null?S.get(z).__webglFramebuffer:null;ce.bindFramebuffer(E.FRAMEBUFFER,rt);const xt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await I0(E,xt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ne),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,pe),E.deleteBuffer(Ne),E.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,L=0){const I=Math.pow(2,-L),W=Math.floor(C.image.width*I),pe=Math.floor(C.image.height*I),Pe=Y!==null?Y.x:0,Ce=Y!==null?Y.y:0;B.setTexture2D(C,0),E.copyTexSubImage2D(E.TEXTURE_2D,L,0,0,Pe,Ce,W,pe),ce.unbindTexture()};const Hl=E.createFramebuffer(),Wl=E.createFramebuffer();this.copyTextureToTexture=function(C,Y,L=null,I=null,W=0,pe=0){let Pe,Ce,we,Re,Ge,He,Ne,rt,xt;const At=C.isCompressedTexture?C.mipmaps[pe]:C.image;if(L!==null)Pe=L.max.x-L.min.x,Ce=L.max.y-L.min.y,we=L.isBox3?L.max.z-L.min.z:1,Re=L.min.x,Ge=L.min.y,He=L.isBox3?L.min.z:0;else{const Yt=Math.pow(2,-W);Pe=Math.floor(At.width*Yt),Ce=Math.floor(At.height*Yt),C.isDataArrayTexture?we=At.depth:C.isData3DTexture?we=Math.floor(At.depth*Yt):we=1,Re=0,Ge=0,He=0}I!==null?(Ne=I.x,rt=I.y,xt=I.z):(Ne=0,rt=0,xt=0);const lt=be.convert(Y.format),vt=be.convert(Y.type);let ke;Y.isData3DTexture?(B.setTexture3D(Y,0),ke=E.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(B.setTexture2DArray(Y,0),ke=E.TEXTURE_2D_ARRAY):(B.setTexture2D(Y,0),ke=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,Y.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,Y.unpackAlignment);const yt=E.getParameter(E.UNPACK_ROW_LENGTH),nt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),en=E.getParameter(E.UNPACK_SKIP_PIXELS),tn=E.getParameter(E.UNPACK_SKIP_ROWS),bn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,At.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,At.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Re),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ge),E.pixelStorei(E.UNPACK_SKIP_IMAGES,He);const Ni=C.isDataArrayTexture||C.isData3DTexture,pt=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const Yt=S.get(C),ni=S.get(Y),Bt=S.get(Yt.__renderTarget),Qi=S.get(ni.__renderTarget);ce.bindFramebuffer(E.READ_FRAMEBUFFER,Bt.__webglFramebuffer),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let is=0;is<we;is++)Ni&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,S.get(C).__webglTexture,W,He+is),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,S.get(Y).__webglTexture,pe,xt+is)),E.blitFramebuffer(Re,Ge,Pe,Ce,Ne,rt,Pe,Ce,E.DEPTH_BUFFER_BIT,E.NEAREST);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||S.has(C)){const Yt=S.get(C),ni=S.get(Y);ce.bindFramebuffer(E.READ_FRAMEBUFFER,Hl),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,Wl);for(let Bt=0;Bt<we;Bt++)Ni?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Yt.__webglTexture,W,He+Bt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Yt.__webglTexture,W),pt?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ni.__webglTexture,pe,xt+Bt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ni.__webglTexture,pe),W!==0?E.blitFramebuffer(Re,Ge,Pe,Ce,Ne,rt,Pe,Ce,E.COLOR_BUFFER_BIT,E.NEAREST):pt?E.copyTexSubImage3D(ke,pe,Ne,rt,xt+Bt,Re,Ge,Pe,Ce):E.copyTexSubImage2D(ke,pe,Ne,rt,Re,Ge,Pe,Ce);ce.bindFramebuffer(E.READ_FRAMEBUFFER,null),ce.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else pt?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(ke,pe,Ne,rt,xt,Pe,Ce,we,lt,vt,At.data):Y.isCompressedArrayTexture?E.compressedTexSubImage3D(ke,pe,Ne,rt,xt,Pe,Ce,we,lt,At.data):E.texSubImage3D(ke,pe,Ne,rt,xt,Pe,Ce,we,lt,vt,At):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,pe,Ne,rt,Pe,Ce,lt,vt,At.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,pe,Ne,rt,At.width,At.height,lt,At.data):E.texSubImage2D(E.TEXTURE_2D,pe,Ne,rt,Pe,Ce,lt,vt,At);E.pixelStorei(E.UNPACK_ROW_LENGTH,yt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,nt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,en),E.pixelStorei(E.UNPACK_SKIP_ROWS,tn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,bn),pe===0&&Y.generateMipmaps&&E.generateMipmap(ke),ce.unbindTexture()},this.initRenderTarget=function(C){S.get(C).__webglFramebuffer===void 0&&B.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?B.setTextureCube(C,0):C.isData3DTexture?B.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?B.setTexture2DArray(C,0):B.setTexture2D(C,0),ce.unbindTexture()},this.resetState=function(){R=0,F=0,z=null,ce.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Lm=.067,Zd=.00145,U1=Math.sqrt((5+2*Math.sqrt(5))/15),Yo=N,xl=36;function $d(r){const e=new Gh(Lm-Zd/U1,0),t=m=>new Yo().fromBufferAttribute(e.getAttribute("position"),m),n=m=>new Yo().fromBufferAttribute(e.getAttribute("normal"),m);e.applyQuaternion(new vn().setFromUnitVectors(n(0),new Yo(0,-1,0))).rotateY(1.05);const i=[],s=[],a=[],o=[],l=[];function c(m,_,p,g,v,x){return i.push(...m.clone().addScaledVector(_,Zd).toArray()),s.push(..._.toArray()),a.push(p,g),o.push(v,x),i.length/3-1}const u=new Map,h=(m,_)=>m.toArray().join(",")+"/"+_.toArray().join(","),f=r===1?1:xl;for(let m=0;m<20;m++){const _=[t(m*3),t(m*3+1),t(m*3+2)],p=n(m*3),g=new Yo().add(_[0]).add(_[1]).add(_[2]).divideScalar(3);for(let v=0;v<3;v++){const x=_[v],y=_[(v+1)%3],w=u.get(h(y,x));if(!w)u.set(h(x,y),p);else{const T=b=>c(b,b.clone().normalize(),.5,0,0,-1),A=T(x),M=T(y);for(let b=0;b<=6;b++){const U=p.clone().lerp(w,b/6).normalize(),R=c(x,U,0,b/6,0,-1);c(y,U,1,b/6,0,-1),b&&l.push(R-2,R,R-1,R-1,R,R+1,A,R,R-2,M,R-1,R+1)}}for(let T=0;T<f;T++)for(let A=0;A<=r;A++){const M=A/r;for(let b=0;b<2;b++){const U=(T+b)/f,R=x.clone().lerp(y,M).lerp(g,U),F=c(R,p,M,U,b-.5,3*m+v);!b&&A<r&&l.push(F,F+2,F+1,F+1,F+2,F+3)}}}}e.dispose();const d=new Gt;return d.setAttribute("position",new ut(i,3)),d.setAttribute("normal",new ut(s,3)),d.setAttribute("uv",new ut(a,2)),d.setAttribute("lane",new ut(o,2)),d.setIndex(l),d}const F1=`
attribute vec2 lane;
uniform float release;
varying vec3 cut;
varying vec3 stock;
vec3 unwind(vec3 p,vec3 n){
  float u=uv.x;
  float level=uv.y-lane.x/${xl}.;
  float j=lane.y;
  cut=vec3(uv.y,j,0.);
  stock=p;
  if(j<0.)return p*(1.-smoothstep(.26,.35,release));
  if(release<=.12)return p;
  float i=floor(level*${xl}.);
  float bundle=floor(i/12.);
  float v=6.283185*level;
  float vein=sin(bundle*4.+j*.91);
  float wave=.044*sin(j*2.39)+.016*sin(v*3.)+.026*vein;
  float open=smoothstep(.23,.39,release+wave-.055*(1.-u));
  float peel=smoothstep(.32,.61,release+wave-.071*(1.-u));
  float free=smoothstep(.42,.91,release+wave-.05*(1.-u));
  float arch=sin(u*3.14159265);
  cut.z=max(peel,open*.24);
  vec3 inward=normalize(n*0.05324-p+vec3(.000001));
  p-=inward*lane.x*open*.00029;
  p+=n*(.0011*open+.016*peel)*(.17+.83*arch)*(.77+.23*sin(v+3.*u+j));
  p+=inward*.004*peel*sin(v+4.*u+j);
  float dir=6.283185*mod(j,11.)/11.+.13*j;
  float wander=sin(j*3.4+.3);
  float q=u*(.98+.028*vein);
  float spin=dir+.25*sin(2.*dir)+.19+(1.59+.37*wander)*q*q+.3*wander*arch;
  float fold=v+sign(wander)*4.6*q+.75*j;
  float band=.24+.45*arch+.05*u;
  float r=.031+.093*q+.009*vein+.022*band*(.68*cos(fold)+.29*cos(v));
  spin+=.11*sin(fold)*arch+.09*cos(v)+.042*vein+.82*release;
  float slip=1.-smoothstep(.0,.8,u);
  vec2 axis=vec2(cos(spin),sin(spin));
  vec2 ring=axis*r+slip*.012*vec2(cos(1.7*j),sin(2.7*j));
  ring*=vec2(1.37,.91);
  float z=.015+.196*q+.024*sin(dir*2.+q*4.)+.016*sin(fold)*arch;
  // Width is in metres. The two sides of each strip travel together.
  vec2 width=axis*lane.x*.00032*(.72+.28*arch);
  vec3 tail=transpose(mat3(modelViewMatrix))*vec3(ring+width,z);
  float bow=sin(3.14159*free);
  tail+=n*bow*.019*arch;
  return mix(p,tail,free);
}`;function O1(r){const e=new Et({color:7830140,metalness:.82,roughness:.415,side:Xt,envMapIntensity:0});return e.onBeforeCompile=t=>{t.uniforms.release=r,t.vertexShader=F1+`
`+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed=unwind(position,normal);"),t.fragmentShader=`
      varying vec3 cut;
      varying vec3 stock;
      uniform float release;
      float tooth(float v){
        float i=floor(v);
        float a=fract(sin(i*12.137)*1738.19);
        float b=fract(sin((i+1.)*12.137)*1738.19);
        return mix(a,b,smoothstep(0.,1.,fract(v)))-.5;
      }
    `+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float row=cut.x*${xl}.;
      float x=dot(stock,vec3(143.,81.,69.));
      float toothPos=dot(stock,vec3(1270.,4231.,2317.))+.07*sin(x);
      float grain=tooth(toothPos)*(1.-smoothstep(.6,2.,fwidth(toothPos)))+.32*tooth(toothPos*.33);
      float groove=1.-smoothstep(.015,.05+fwidth(row)*.6,abs(fract(row+.5)-.5));
      float split=smoothstep(.105,.32,release-.07*cut.x)*groove;
      if(cut.y<0.){grain=0.;split=0.;roughnessFactor=.22;}
      roughnessFactor+=.054*grain+.15*split;
      diffuseColor.rgb*=1.+grain*.065-.72*split;
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 thread=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))+vec3(1e-14));
      normal=normalize(mix(normal,thread,cut.z)+normalize(cross(normal,vec3(.23,.41,.88))+vec3(.0001))*grain*.038);
    `).replace("#include <opaque_fragment>",`
      #ifdef ENVMAP_TYPE_CUBE_UV
        // Approximate light returned by the room from the blurred desk
        // reflection. Only compensate the dark end of the steel response.
        float level=dot(outgoingLight,vec3(.2126,.7152,.0722));
        float shade=1.-smoothstep(.004,.065,level);
        vec3 desk=getIBLIrradiance(-normal)*RECIPROCAL_PI;
        vec3 bounce=mix(vec3(dot(desk,vec3(.2126,.7152,.0722))),desk,.14);
        outgoingLight+=bounce*diffuseColor.rgb*shade*(.68+.21*grain)*(1.-cut.z);
      #endif
      #include <opaque_fragment>
    `)},e}function B1(r,e){const t=r.getObjectByName("ART_Unform");t.position.z+=.028;const n=Lm*Math.sqrt((5+2*Math.sqrt(5))/15);t.getObjectByName("UNFORM_CameraFocus").position.set(0,n,0),t.getObjectByName("UNFORM_AnnotationAnchor").position.set(.045,n*2,-.045);const i=$d(1),s=$d(e?24:48),a={value:0},o=new Il(e?128:256,{type:Nt,generateMipmaps:!0,minFilter:hi}),l=new jh(.005,4,o),c=O1(a),u=new Je(i,c),h=new Wh({depthPacking:Zp}),f={value:1};h.onBeforeCompile=g=>{g.uniforms.archiveScale=f,g.uniforms.release=a,g.vertexShader=`uniform float release,archiveScale;
`+g.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position*(1.-smoothstep(.32,.79,release)); transformed.y=(transformed.y+0.05324)*archiveScale-0.05324;")},u.customDepthMaterial=h;let d=0;u.name="UNFORM_Casting",u.position.y=n,u.frustumCulled=!1,t.add(u);const m=new Je(new Qn(.17,.17),new Pt({transparent:!0,depthWrite:!1,uniforms:{amount:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float amount;void main(){gl_FragColor=vec4(.008,.003,.001,amount*(.68*(1.-smoothstep(.15,.48,length(v)))+.27*(1.-smoothstep(.16,.29,length(v)))));}"}));m.rotation.x=-Math.PI/2,m.position.y=35e-5,t.add(m);const _={value:0},p=new Je(new Oh(1,96),new Pt({uniforms:{windowSize:_},blending:Tn,side:Xt,vertexShader:`uniform float windowSize;
      void main(){
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        float a=atan(position.y,position.x+.00001);
        center.xy+=position.xy*vec2(1.48,1.)*windowSize*(1.+.085*sin(a*5.+windowSize*17.));
        center.z+=.044;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}));return p.frustumCulled=!1,p.position.copy(u.position),p.visible=!1,t.add(p),{mesh:u,capture(g,v){t.visible=!1,u.getWorldPosition(l.position);try{g.shadowMap.needsUpdate=!0,l.update(g,v),c.envMap=o.texture,c.needsUpdate=!0}finally{t.visible=!0,g.shadowMap.needsUpdate=!0}},archiveView(g){f.value=1-.72*Ye.smoothstep(g,.58,.96)},warmup(g){c.envMapIntensity=1.36*g},set(g,v){a.value=g,p.castShadow=!1,p.visible=g>.64,_.value=.155*Ye.smootherstep(g,.64,.975),u.geometry=g>.12?s:i,m.material.uniforms.amount.value=1-Ye.smoothstep(g,.24,.71);const x=g<.79;d!==g&&x&&(v.shadowMap.needsUpdate=!0),d=g,u.castShadow!==x&&(u.castShadow=x,v.shadowMap.needsUpdate=!0)},dispose(){p.geometry.dispose(),p.material.dispose(),h.dispose(),o.dispose(),i.dispose(),s.dispose(),c.dispose(),m.geometry.dispose(),m.material.dispose()}}}function Im(r,e,t){const i=document.createElement("canvas");i.width=i.height=128;const s=i.getContext("2d"),a=s.createImageData(128,128);for(let u=0;u<128;u++)for(let h=0;h<128;h++){const f=Math.abs((h+.5)/128*2-1),d=Math.abs((u+.5)/128*2-1),m=Math.hypot(Math.max(0,f-.77),Math.max(0,d-.77)),_=1-Ye.smoothstep(m,.015,.22);a.data[(u*128+h)*4+3]=Math.round(255*_)}s.putImageData(a,0,0);const o=new Tr(i),l=new Ti({map:o,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c=new Je(new Qn(r,e),l);return c.name="Ground contact occlusion",c.rotation.x=-Math.PI/2,c.position.y=8e-5,c.renderOrder=1,c.raycast=()=>{},c}function k1(r){const e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d");let i=1939;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,a=f=>{const d=Float32Array.from({length:f*f},()=>s()-.5);return(m,_)=>{const p=m*f/t,g=_*f/t,v=Math.floor(p),x=Math.floor(g),y=p-v,w=g-x,T=(v+1)%f,A=(x+1)%f;return(d[x*f+v]*(1-y)+d[x*f+T]*y)*(1-w)+(d[A*f+v]*(1-y)+d[A*f+T]*y)*w}},o=a(6),l=a(47),c=a(128),u=n.createImageData(t,t);for(let f=0,d=0;f<t;f++)for(let m=0;m<t;m++,d+=4)u.data[d]=128+o(m,f)*79+l(m,f)*65+c(m,f)*79+(s()-.5)*95,u.data[d+1]=125+100*c(m,f)+100*s()-50,u.data[d+2]=125+100*c(f,m)+100*s()-50,u.data[d+3]=255;n.putImageData(u,0,0);for(let f=0;f<680;f++){const d=s()*t,m=s()*t,_=s()*Math.PI*2,p=2+s()**5*68;n.strokeStyle="rgba(255,230,65,"+(.18+s()*.53)+")",n.lineWidth=.4+s()*.9,n.beginPath(),n.moveTo(d,m),n.quadraticCurveTo(d+.5*p*Math.cos(_),m+.5*p*Math.sin(_),d+p*Math.cos(_+.045),m+p*Math.sin(_+.045)),n.stroke()}const h=new Tr(e);return h.wrapS=h.wrapT=Yi,h.anisotropy=Math.min(4,r),h}function z1(r,e){const t=r.getObjectByName("PROP_Telephone"),n=Im(.18,.205,.28);t.add(n),r.attach(n);const i=k1(e),s=new yn({name:"Polished black bakelite",color:2169366,roughness:.36,clearcoat:.24,clearcoatRoughness:.31,envMapIntensity:.48,side:Xt});function a(d,m,_,p,g,v){d.customProgramCacheKey=()=>m,d.onBeforeCompile=x=>{x.uniforms.finishTile={value:i},x.vertexShader=`varying vec3 resinPoint, resinAxis;
`+x.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        resinPoint=position; resinAxis=normalize(objectNormal);
      `),x.fragmentShader=`uniform sampler2D finishTile; varying vec3 resinPoint, resinAxis;
`+x.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 axis=normalize(resinAxis);
          vec3 w=axis*axis; w*=w; w/=dot(w,vec3(1.));
          vec3 p=resinPoint*${_.toFixed(2)};
          vec3 finish=texture2D(finishTile,p.yz).rgb*w.x
            +texture2D(finishTile,p.xz).rgb*w.y+texture2D(finishTile,p.xy).rgb*w.z-.5;
          float wear=finish.r;
          roughnessFactor=clamp(roughnessFactor+${p.toFixed(3)}*wear,.18,.95);
          diffuseColor.rgb*=1.+${g.toFixed(3)}*wear;
          normal=normalize(normal+vec3(finish.g,wear,finish.b)*${v.toFixed(3)});
        `)}}a(s,"polished-phenolic-v2",10.64,.42,.46,.025);const o=new Et({name:"Worn nickel",color:11969676,metalness:.78,roughness:.39,envMapIntensity:.72,side:Xt}),l=new Et({color:1775381,roughness:.78,envMapIntensity:.25}),c=new Et({color:15127725,roughness:.72}),u=new Et({color:5324850,metalness:.08,roughness:.38,envMapIntensity:.45}),h=new Et({color:986379,roughness:.65}),f=new Et({name:"Printed dial stock",color:14272422,roughness:.88});a(o,"aged-nickel-v2",21,.28,.13,.025),a(l,"hard-rubber-v2",34,.16,.17,.014),a(f,"dial-paper-v2",29,.08,.19,.012),t.traverse(d=>{if(!(d instanceof Je))return;const m=d.material.name;m==="Bakelite"&&(/^(Cord|Line|Rubber foot)/.test(d.name)?d.material=l:/^Finger/.test(d.name)?d.material=h:d.material=s),m==="Nickel"&&(d.material=o),m==="Smoked acetate"&&(d.material=u),m==="Bone"&&(d.material=d.name==="Dial.004"?f:c),m==="Graphite"&&d.name.startsWith("Rubber foot")&&(d.material=l)});for(const d of t.getObjectByName("Receiver").children.filter(m=>m.name.startsWith("Earpiece"))){const m=new Je(new Hh(.03678,64e-5,8,80),h);m.position.y=.011,m.rotation.x=Math.PI/2,d.add(m)}}function V1(r){const e=r.getObjectByName("Receiver"),t=r.getObjectByName("Cord"),n=e.position.clone(),i=e.quaternion.clone(),s=new vn,a=new N(0,1,0),o=t.geometry.getAttribute("position"),l=Float32Array.from(o.array),c=new N(-.095,0,0),u=new N,h=new N,f=new N;let d=-1;return m=>{if(!(Math.abs(d-m)<1e-5)){d=m,s.setFromAxisAngle(a,m*.065),e.quaternion.copy(i).multiply(s),f.copy(c).applyQuaternion(i).sub(u.copy(c).applyQuaternion(e.quaternion)),e.position.copy(n).add(f),e.position.y+=m*.013,e.position.x-=m*.002;for(let _=0;_<o.count;_++){u.fromArray(l,_*3);const p=Ye.smoothstep(u.y,.018,.088);h.copy(u).sub(n).applyQuaternion(s).add(e.position),u.lerp(h,p),o.setXYZ(_,u.x,u.y,u.z)}o.needsUpdate=!0,t.geometry.computeVertexNormals(),t.geometry.computeBoundingSphere()}}}function G1(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Gt;let c=0;for(let u=0;u<r.length;++u){const h=r[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const h=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Jd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);const m=Jd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Jd(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){const u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new un(a,t,n);let l=0;for(let c=0;c<r.length;++c){const u=r[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const _=u.getComponent(f,m);o.setComponent(f+h,m,_)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function Qd(r,e){if(e===y0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Du||e===Kp){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Du)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function H1(r){const e=new Map,t=new Map,n=r.clone();return Dm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Dm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Dm(r.children[n],e.children[n],t)}class W1 extends na{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new K1(t)}),this.register(function(t){return new Z1(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new eb(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new nb(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new q1(t)}),this.register(function(t){return new ep(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ep(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new lb(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ba.extractUrlBase(e);a=Ba.resolveURL(c,this.path)}else a=Ba.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new bm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nm){try{a[st.KHR_BINARY_GLTF]=new cb(e)}catch(h){i&&i(h);return}s=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Sb(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:a[h]=new Y1;break;case st.KHR_DRACO_MESH_COMPRESSION:a[h]=new ub(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[h]=new hb;break;case st.KHR_MESH_QUANTIZATION:a[h]=new fb;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function X1(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Vt(r,e,t){const n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class q1{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new qe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],xn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Av(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wv(u),c.distance=h;break;case"spot":c=new Tm(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Y1{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Ti}extendParams(e,t,n){const i=[];e.color=new qe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,wt))}return Promise.all(i)}}class j1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class K1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(s,s)}return Promise.all(i)}}class Z1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class $1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class J1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,wt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Q1{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class eb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(s[0],s[1],s[2],xn),Promise.all(i)}}class tb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}}class nb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,wt)),Promise.all(i)}}class ib{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class rb{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?yn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class sb{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class ab{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ob{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ep{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class lb{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const m of h){const _=new Ze,p=new N,g=new vn,v=new N(1,1,1),x=new x_(m.geometry,m.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(p,g,v));for(const y in l)if(y==="_COLOR_0"){const w=l[y];x.instanceColor=new Uu(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);Ot.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Nm="glTF",xa=12,tp={JSON:1313821514,BIN:5130562};class cb{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-xa,s=new DataView(e,xa);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===tp.JSON){const c=new Uint8Array(e,xa+a,o);this.content=n.decode(c)}else if(l===tp.BIN){const c=xa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ub{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Hu[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Hu[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Ls[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const _=d.attributes[m],p=l[m];p!==void 0&&(_.normalized=p)}h(d)},o,c,xn,f)})})}}class hb{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fb{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class Um extends Qs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,_=m-c,p=-2*d+3*f,g=d-f,v=1-p,x=g-f+h;for(let y=0;y!==o;y++){const w=a[_+y+o],T=a[_+y+l]*u,A=a[m+y+o],M=a[m+y]*u;s[y]=v*w+x*T+p*A+g*M}return s}}const db=new vn;class pb extends Um{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return db.fromArray(s).normalize().toArray(s),s}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},np={9728:jt,9729:Kt,9984:Gp,9985:il,9986:Ca,9987:hi},ip={33071:Si,33648:dl,10497:Yi},Pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mb={CUBICSPLINE:void 0,LINEAR:Ka,STEP:ja},Lc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gb(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),r.DefaultMaterial}function Dr(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _b(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function vb(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xb(r){let e;const t=r.extensions&&r.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ic(t.attributes):e=r.indices+":"+Ic(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ic(r.targets[n]);return e}function Ic(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Wu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yb(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Mb=new Ze;class Sb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Sv(this.options.manager):this.textureLoader=new Cv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Dr(s,o,i),vi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ba.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Pc[i.type],o=Ls[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new un(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Pc[i.type],c=Ls[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,p;if(d&&d!==h){const g=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let x=t.cache.get(v);x||(_=new c(o,g*d,i.count*d/u),x=new f_(_,d/u),t.cache.add(v,x)),p=new Ih(x,l,f%d/u,m)}else o===null?_=new c(i.count*l):_=new c(o,f,i.count*l),p=new un(_,l,m);if(i.sparse!==void 0){const g=Pc.SCALAR,v=Ls[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new v(a[1],x,i.sparse.count*g),T=new c(a[2],y,i.sparse.count*l);o!==null&&(p=new un(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,M=w.length;A<M;A++){const b=w[A];if(p.setX(b,T[A*l]),l>=2&&p.setY(b,T[A*l+1]),l>=3&&p.setZ(b,T[A*l+2]),l>=4&&p.setW(b,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return u.magFilter=np[f.magFilter]||Kt,u.minFilter=np[f.minFilter]||hi,u.wrapS=ip[f.wrapS]||Yi,u.wrapT=ip[f.wrapT]||Yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Kt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){const p=new qt(_);p.needsUpdate=!0,f(p)}),t.load(Ba.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),vi(h,a),h.userData.mimeType=a.mimeType||yb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new am,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new sm,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){const h=i[st.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],xn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,wt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Xt);const u=s.alphaMode||Lc.OPAQUE;if(u===Lc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Lc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ti&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new de(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Ti&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ti){const h=s.emissiveFactor;o.emissive=new qe().setRGB(h[0],h[1],h[2],xn)}return s.emissiveTexture!==void 0&&a!==Ti&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,wt)),Promise.all(c).then(function(){const h=new a(o);return s.name&&(h.name=s.name),vi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Dr(i,h,s),h})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rp(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=xb(c),h=i[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=rp(new Gt,c,t),i[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?gb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const _=u[d],p=a[d];let g;const v=c[d];if(p.mode===Xn.TRIANGLES||p.mode===Xn.TRIANGLE_STRIP||p.mode===Xn.TRIANGLE_FAN||p.mode===void 0)g=s.isSkinnedMesh===!0?new g_(_,v):new Je(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Xn.TRIANGLE_STRIP?g.geometry=Qd(g.geometry,Kp):p.mode===Xn.TRIANGLE_FAN&&(g.geometry=Qd(g.geometry,Du));else if(p.mode===Xn.LINES)g=new b_(_,v);else if(p.mode===Xn.LINE_STRIP)g=new Fh(_,v);else if(p.mode===Xn.LINE_LOOP)g=new T_(_,v);else if(p.mode===Xn.POINTS)g=new w_(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&vb(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),vi(g,s),p.extensions&&Dr(i,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Dr(i,h[0],s),h[0];const f=new Kn;s.extensions&&Dr(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(Ye.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new uo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new Ze;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nh(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],_=d.target,p=_.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],_=h[3],p=h[4],g=[];for(let x=0,y=f.length;x<y;x++){const w=f[x],T=d[x],A=m[x],M=_[x],b=p[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const U=n._createAnimationTracks(w,T,A,M,b);if(U)for(let R=0;R<U.length;R++)g.push(U[R])}const v=new mv(s,void 0,g);return vi(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Mb)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,m=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new rm:c.length>1?u=new Kn:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),vi(u,s),s.extensions&&Dr(n,u,s),s.matrix!==void 0){const h=new Ze;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Kn;n.name&&(s.name=i.createUniqueName(n.name)),vi(s,n),n.extensions&&Dr(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?s.add(H1(f)):s.add(f)}const c=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Ai||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];ar[s.path]===ar.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ar[s.path]){case ar.weights:c=Gs;break;case ar.rotation:c=Hs;break;case ar.translation:case ar.scale:c=Ws;break;default:n.itemSize===1?c=Gs:c=Ws;break}const u=i.interpolation!==void 0?mb[i.interpolation]:Ka,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+ar[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Wu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Hs?pb:Um;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function bb(r,e,t){const n=e.attributes,i=new ei;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){const u=Wu(Ls[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new N,l=new N;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=Wu(Ls[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Li;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function rp(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Hu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ot.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),vi(r,e),bb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_b(r,e.targets,t):r})}const ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Jr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tb=new uo(-1,1,1,-1,0,1);class wb extends Gt{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}}const Eb=new wb;class Nl{constructor(e){this._mesh=new Je(Eb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Tb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Xu extends Jr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vs.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sp extends Jr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Ab extends Jr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xu(ka),this.copyPass.material.blending=Tn,this.timer=new Pv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}sp!==void 0&&(a instanceof sp?n=!0:a instanceof Ab&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rb extends Jr{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}class fr extends Jr{constructor(e,t,n,i){super(),this.renderScene=t,this.renderCamera=n,this.selectedObjects=i!==void 0?i:[],this.visibleEdgeColor=new qe(1,1,1),this.hiddenEdgeColor=new qe(.1,.04,.02),this.edgeGlow=0,this.usePatternTexture=!1,this.patternTexture=null,this.edgeThickness=1,this.edgeStrength=3,this.downSampleRatio=2,this.pulsePeriod=0,this._visibilityCache=new Map,this._selectionCache=new Set,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256);const s=Math.round(this.resolution.x/this.downSampleRatio),a=Math.round(this.resolution.y/this.downSampleRatio);this.renderTargetMaskBuffer=new Dt(this.resolution.x,this.resolution.y),this.renderTargetMaskBuffer.texture.name="OutlinePass.mask",this.renderTargetMaskBuffer.texture.generateMipmaps=!1,this.depthMaterial=new Wh,this.depthMaterial.side=Xt,this.depthMaterial.depthPacking=Zp,this.depthMaterial.blending=Tn,this.prepareMaskMaterial=this._getPrepareMaskMaterial(),this.prepareMaskMaterial.side=Xt,this.prepareMaskMaterial.fragmentShader=u(this.prepareMaskMaterial.fragmentShader,this.renderCamera),this.renderTargetDepthBuffer=new Dt(this.resolution.x,this.resolution.y,{type:Nt}),this.renderTargetDepthBuffer.texture.name="OutlinePass.depth",this.renderTargetDepthBuffer.texture.generateMipmaps=!1,this.renderTargetMaskDownSampleBuffer=new Dt(s,a,{type:Nt}),this.renderTargetMaskDownSampleBuffer.texture.name="OutlinePass.depthDownSample",this.renderTargetMaskDownSampleBuffer.texture.generateMipmaps=!1,this.renderTargetBlurBuffer1=new Dt(s,a,{type:Nt}),this.renderTargetBlurBuffer1.texture.name="OutlinePass.blur1",this.renderTargetBlurBuffer1.texture.generateMipmaps=!1,this.renderTargetBlurBuffer2=new Dt(Math.round(s/2),Math.round(a/2),{type:Nt}),this.renderTargetBlurBuffer2.texture.name="OutlinePass.blur2",this.renderTargetBlurBuffer2.texture.generateMipmaps=!1,this.edgeDetectionMaterial=this._getEdgeDetectionMaterial(),this.renderTargetEdgeBuffer1=new Dt(s,a,{type:Nt}),this.renderTargetEdgeBuffer1.texture.name="OutlinePass.edge1",this.renderTargetEdgeBuffer1.texture.generateMipmaps=!1,this.renderTargetEdgeBuffer2=new Dt(Math.round(s/2),Math.round(a/2),{type:Nt}),this.renderTargetEdgeBuffer2.texture.name="OutlinePass.edge2",this.renderTargetEdgeBuffer2.texture.generateMipmaps=!1;const o=4,l=4;this.separableBlurMaterial1=this._getSeparableBlurMaterial(o),this.separableBlurMaterial1.uniforms.texSize.value.set(s,a),this.separableBlurMaterial1.uniforms.kernelRadius.value=1,this.separableBlurMaterial2=this._getSeparableBlurMaterial(l),this.separableBlurMaterial2.uniforms.texSize.value.set(Math.round(s/2),Math.round(a/2)),this.separableBlurMaterial2.uniforms.kernelRadius.value=l,this.overlayMaterial=this._getOverlayMaterial();const c=ka;this.copyUniforms=Vs.clone(c.uniforms),this.materialCopy=new Pt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qe,this.oldClearAlpha=1,this._fsQuad=new Nl(null),this.tempPulseColor1=new qe,this.tempPulseColor2=new qe,this.textureMatrix=new Ze;function u(h,f){const d=f.isPerspectiveCamera?"perspective":"orthographic";return h.replace(/DEPTH_TO_VIEW_Z/g,d+"DepthToViewZ")}}dispose(){this.renderTargetMaskBuffer.dispose(),this.renderTargetDepthBuffer.dispose(),this.renderTargetMaskDownSampleBuffer.dispose(),this.renderTargetBlurBuffer1.dispose(),this.renderTargetBlurBuffer2.dispose(),this.renderTargetEdgeBuffer1.dispose(),this.renderTargetEdgeBuffer2.dispose(),this.depthMaterial.dispose(),this.prepareMaskMaterial.dispose(),this.edgeDetectionMaterial.dispose(),this.separableBlurMaterial1.dispose(),this.separableBlurMaterial2.dispose(),this.overlayMaterial.dispose(),this.materialCopy.dispose(),this._fsQuad.dispose()}setSize(e,t){this.renderTargetMaskBuffer.setSize(e,t),this.renderTargetDepthBuffer.setSize(e,t);let n=Math.round(e/this.downSampleRatio),i=Math.round(t/this.downSampleRatio);this.renderTargetMaskDownSampleBuffer.setSize(n,i),this.renderTargetBlurBuffer1.setSize(n,i),this.renderTargetEdgeBuffer1.setSize(n,i),this.separableBlurMaterial1.uniforms.texSize.value.set(n,i),n=Math.round(n/2),i=Math.round(i/2),this.renderTargetBlurBuffer2.setSize(n,i),this.renderTargetEdgeBuffer2.setSize(n,i),this.separableBlurMaterial2.uniforms.texSize.value.set(n,i)}render(e,t,n,i,s){if(this.selectedObjects.length>0){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,s&&e.state.buffers.stencil.setTest(!1),e.setClearColor(16777215,1),this._updateSelectionCache(),this._changeVisibilityOfSelectedObjects(!1);const o=this.renderScene.background,l=this.renderScene.overrideMaterial;if(this.renderScene.background=null,this.renderScene.overrideMaterial=this.depthMaterial,e.setRenderTarget(this.renderTargetDepthBuffer),e.clear(),e.render(this.renderScene,this.renderCamera),this._changeVisibilityOfSelectedObjects(!0),this._visibilityCache.clear(),this._updateTextureMatrix(),this._changeVisibilityOfNonSelectedObjects(!1),this.renderScene.overrideMaterial=this.prepareMaskMaterial,this.prepareMaskMaterial.uniforms.cameraNearFar.value.set(this.renderCamera.near,this.renderCamera.far),this.prepareMaskMaterial.uniforms.depthTexture.value=this.renderTargetDepthBuffer.texture,this.prepareMaskMaterial.uniforms.textureMatrix.value=this.textureMatrix,e.setRenderTarget(this.renderTargetMaskBuffer),e.clear(),e.render(this.renderScene,this.renderCamera),this._changeVisibilityOfNonSelectedObjects(!0),this._visibilityCache.clear(),this._selectionCache.clear(),this.renderScene.background=o,this.renderScene.overrideMaterial=l,this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetMaskBuffer.texture,e.setRenderTarget(this.renderTargetMaskDownSampleBuffer),e.clear(),this._fsQuad.render(e),this.tempPulseColor1.copy(this.visibleEdgeColor),this.tempPulseColor2.copy(this.hiddenEdgeColor),this.pulsePeriod>0){const c=.625+Math.cos(performance.now()*.01/this.pulsePeriod)*.75/2;this.tempPulseColor1.multiplyScalar(c),this.tempPulseColor2.multiplyScalar(c)}this._fsQuad.material=this.edgeDetectionMaterial,this.edgeDetectionMaterial.uniforms.maskTexture.value=this.renderTargetMaskDownSampleBuffer.texture,this.edgeDetectionMaterial.uniforms.texSize.value.set(this.renderTargetMaskDownSampleBuffer.width,this.renderTargetMaskDownSampleBuffer.height),this.edgeDetectionMaterial.uniforms.visibleEdgeColor.value=this.tempPulseColor1,this.edgeDetectionMaterial.uniforms.hiddenEdgeColor.value=this.tempPulseColor2,e.setRenderTarget(this.renderTargetEdgeBuffer1),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.separableBlurMaterial1,this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=fr.BlurDirectionX,this.separableBlurMaterial1.uniforms.kernelRadius.value=this.edgeThickness,e.setRenderTarget(this.renderTargetBlurBuffer1),e.clear(),this._fsQuad.render(e),this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetBlurBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=fr.BlurDirectionY,e.setRenderTarget(this.renderTargetEdgeBuffer1),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.separableBlurMaterial2,this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial2.uniforms.direction.value=fr.BlurDirectionX,e.setRenderTarget(this.renderTargetBlurBuffer2),e.clear(),this._fsQuad.render(e),this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetBlurBuffer2.texture,this.separableBlurMaterial2.uniforms.direction.value=fr.BlurDirectionY,e.setRenderTarget(this.renderTargetEdgeBuffer2),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.overlayMaterial,this.overlayMaterial.uniforms.maskTexture.value=this.renderTargetMaskBuffer.texture,this.overlayMaterial.uniforms.edgeTexture1.value=this.renderTargetEdgeBuffer1.texture,this.overlayMaterial.uniforms.edgeTexture2.value=this.renderTargetEdgeBuffer2.texture,this.overlayMaterial.uniforms.patternTexture.value=this.patternTexture,this.overlayMaterial.uniforms.edgeStrength.value=this.edgeStrength,this.overlayMaterial.uniforms.edgeGlow.value=this.edgeGlow,this.overlayMaterial.uniforms.usePatternTexture.value=this.usePatternTexture,s&&e.state.buffers.stencil.setTest(!0),e.setRenderTarget(n),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}this.renderToScreen&&(this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=n.texture,e.setRenderTarget(null),this._fsQuad.render(e))}_updateSelectionCache(){const e=this._selectionCache;function t(n){n.isMesh&&e.add(n)}e.clear();for(let n=0;n<this.selectedObjects.length;n++)this.selectedObjects[n].traverse(t)}_changeVisibilityOfSelectedObjects(e){const t=this._visibilityCache;for(const n of this._selectionCache)e===!0?n.visible=t.get(n):(t.set(n,n.visible),n.visible=e)}_changeVisibilityOfNonSelectedObjects(e){const t=this._visibilityCache,n=this._selectionCache;function i(s){if(s.isPoints||s.isLine||s.isLine2)e===!0?s.visible=t.get(s):(t.set(s,s.visible),s.visible=e);else if((s.isMesh||s.isSprite)&&!n.has(s)){const a=s.visible;(e===!1||t.get(s)===!0)&&(s.visible=e),t.set(s,a)}}this.renderScene.traverse(i)}_updateTextureMatrix(){this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.renderCamera.projectionMatrix),this.textureMatrix.multiply(this.renderCamera.matrixWorldInverse)}_getPrepareMaskMaterial(){return new Pt({uniforms:{depthTexture:{value:null},cameraNearFar:{value:new de(.5,.5)},textureMatrix:{value:null}},vertexShader:`#include <batching_pars_vertex>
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

				}`})}_getEdgeDetectionMaterial(){return new Pt({uniforms:{maskTexture:{value:null},texSize:{value:new de(.5,.5)},visibleEdgeColor:{value:new N(1,1,1)},hiddenEdgeColor:{value:new N(1,1,1)}},vertexShader:`varying vec2 vUv;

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
				}`})}_getSeparableBlurMaterial(e){return new Pt({defines:{MAX_RADIUS:e},uniforms:{colorTexture:{value:null},texSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},kernelRadius:{value:1}},vertexShader:`varying vec2 vUv;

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
				}`})}_getOverlayMaterial(){return new Pt({uniforms:{maskTexture:{value:null},edgeTexture1:{value:null},edgeTexture2:{value:null},patternTexture:{value:null},edgeStrength:{value:1},edgeGlow:{value:1},usePatternTexture:{value:0}},vertexShader:`varying vec2 vUv;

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
				}`,blending:fl,depthTest:!1,depthWrite:!1,transparent:!0})}}fr.BlurDirectionX=new de(1,0);fr.BlurDirectionY=new de(0,1);const jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Pb extends Jr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vs.clone(jo.uniforms),this.material=new ym({name:jo.name,uniforms:this.uniforms,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader}),this._fsQuad=new Nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ph?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Vi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Fm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var On={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Xs={duration:.5,overwrite:!1,delay:0},Jh,sn,Rt,Zn=1e8,St=1/Zn,qu=Math.PI*2,Lb=qu/4,Ib=0,Om=Math.sqrt,Db=Math.cos,Nb=Math.sin,Qt=function(e){return typeof e=="string"},kt=function(e){return typeof e=="function"},Ki=function(e){return typeof e=="number"},Qh=function(e){return typeof e>"u"},Pi=function(e){return typeof e=="object"},wn=function(e){return e!==!1},ef=function(){return typeof window<"u"},Ko=function(e){return kt(e)||Qt(e)},Bm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,Ub=/random\([^)]+\)/g,Fb=/,\s*/g,ap=/(?:-?\.?\d|\.)+/gi,km=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,As=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zm=/[+-]=-?[.\d]+/,Ob=/[^,'"\[\]\s]+/gi,Bb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,It,xi,Yu,tf,Bn={},yl={},Vm,Gm=function(e){return(yl=qs(e,Bn))&&Rn},nf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},no=function(e,t){return!t&&console.warn(e)},Hm=function(e,t){return e&&(Bn[e]=t)&&yl&&(yl[e]=t)||Bn},io=function(){return 0},kb={suppressEvents:!0,isStart:!0,kill:!1},cl={suppressEvents:!0,kill:!1},zb={suppressEvents:!0},rf={},xr=[],ju={},Wm,In={},Nc={},op=30,ul=[],sf="",af=function(e){var t=e[0],n,i;if(Pi(t)||kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ul.length;i--&&!ul[i].targetTest(t););n=ul[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new pg(e[i],n)))||e.splice(i,1);return e},Xr=function(e){return e._gsap||af($n(e))[0]._gsap},Xm=function(e,t,n){return(n=e[t])&&kt(n)?e[t]():Qh(n)&&e.getAttribute&&e.getAttribute(t)||n},En=function(e,t){return(e=e.split(",")).forEach(t)||e},zt=function(e){return Math.round(e*1e5)/1e5||0},Lt=function(e){return Math.round(e*1e7)/1e7||0},Is=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Vb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ml=function(){var e=xr.length,t=xr.slice(0),n,i;for(ju={},xr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},of=function(e){return!!(e._initted||e._startAt||e.add)},qm=function(e,t,n,i){xr.length&&!sn&&Ml(),e.render(t,n,!!(sn&&t<0&&of(e))),xr.length&&!sn&&Ml()},Ym=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Ob).length<2?t:Qt(e)?e.trim():e},jm=function(e){return e},kn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Gb=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},qs=function(e,t){for(var n in t)e[n]=t[n];return e},lp=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Pi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Sl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},za=function(e){var t=e.parent||It,n=e.keyframes?Gb(hn(e.keyframes)):kn;if(wn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Hb=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Km=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Ul=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Mr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Wb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ku=function(e,t,n,i){return e._startAt&&(sn?e._startAt.revert(cl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Xb=function r(e){return!e||e._ts&&r(e.parent)},cp=function(e){return e._repeat?Ys(e._tTime,e=e.duration()+e._rDelay)*e:0},Ys=function(e,t){var n=Math.floor(e=Lt(e/t));return e&&n===e?n-1:n},bl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Fl=function(e){return e._end=Lt(e._start+(e._tDur/Math.abs(e._ts||e._rts||St)||0))},Ol=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Lt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Fl(e),n._dirty||qr(n,e)),e},Zm=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=bl(e.rawTime(),t),(!t._dur||ho(0,t.totalDuration(),n)-t._tTime>St)&&t.render(n,!0)),qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-St}},Mi=function(e,t,n,i){return t.parent&&Mr(t),t._start=Lt((Ki(n)?n:n||e!==It?Wn(e,n,t):e._time)+t._delay),t._end=Lt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Km(e,t,"_first","_last",e._sort?"_start":0),Zu(t)||(e._recent=t),i||Zm(e,t),e._ts<0&&Ol(e,e._tTime),e},$m=function(e,t){return(Bn.ScrollTrigger||nf("scrollTrigger",t))&&Bn.ScrollTrigger.create(t,e)},Jm=function(e,t,n,i,s){if(cf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!sn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Wm!==Nn.frame)return xr.push(e),e._lazy=[s,i],1},qb=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Zu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Yb=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&qb(e)&&!(!e._initted&&Zu(e))||(e._ts<0||e._dp._ts<0)&&!Zu(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=ho(0,e._tDur,t),u=Ys(l,o),e._yoyo&&u&1&&(a=1-a),u!==Ys(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||sn||i||e._zTime===St||!t&&e._zTime){if(!e._initted&&Jm(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?St:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Ku(e,t,n,!0),e._onUpdate&&!n&&Un(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Un(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Mr(e,1),!n&&!sn&&(Un(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},jb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},js=function(e,t,n,i){var s=e._repeat,a=Lt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Lt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&Ol(e,e._tTime=e._tDur*o),e.parent&&Fl(e),n||qr(e.parent,e),e},up=function(e){return e instanceof _n?qr(e):js(e,e._dur)},Kb={_start:0,endTime:io,totalDuration:io},Wn=function r(e,t,n){var i=e.labels,s=e._recent||Kb,a=e.duration()>=Zn?s.endTime(!1):e._dur,o,l,c;return Qt(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(hn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Va=function(e,t,n){var i=Ki(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=wn(l.vars.inherit)&&l.parent;a.immediateRender=wn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Wt(t[0],a,t[s+1])},Er=function(e,t){return e||e===0?t(e):t},ho=function(e,t,n){return n<e?e:n>t?t:n},ln=function(e,t){return!Qt(e)||!(t=Bb.exec(e))?"":t[1]},Zb=function(e,t,n){return Er(n,function(i){return ho(e,t,i)})},$u=[].slice,Qm=function(e,t){return e&&Pi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Pi(e[0]))&&!e.nodeType&&e!==xi},$b=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return Qt(i)&&!t||Qm(i,1)?(s=n).push.apply(s,$n(i)):n.push(i)})||n},$n=function(e,t,n){return Rt&&!t&&Rt.selector?Rt.selector(e):Qt(e)&&!n&&(Yu||!Ks())?$u.call((t||tf).querySelectorAll(e),0):hn(e)?$b(e,n):Qm(e)?$u.call(e,0):e?[e]:[]},Ju=function(e){return e=$n(e)[0]||no("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return $n(t,n.querySelectorAll?n:n===e?no("Invalid scope")||tf.createElement("div"):e)}},eg=function(e){return e.sort(function(){return .5-Math.random()})},tg=function(e){if(kt(e))return e;var t=Pi(e)?e:{each:e},n=Yr(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,h=i;return Qt(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],h=i[1]),function(f,d,m){var _=(m||t).length,p=a[_],g,v,x,y,w,T,A,M,b;if(!p){if(b=t.grid==="auto"?0:(t.grid||[1,Zn])[1],!b){for(A=-Zn;A<(A=m[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(p=a[_]=[],g=l?Math.min(b,_)*u-.5:i%b,v=b===Zn?0:l?_*h/b-.5:i/b|0,A=0,M=Zn,T=0;T<_;T++)x=T%b-g,y=v-(T/b|0),p[T]=w=c?Math.abs(c==="y"?y:x):Om(x*x+y*y),w>A&&(A=w),w<M&&(M=w);i==="random"&&eg(p),p.max=A-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=ln(t.amount||t.each)||0,n=n&&_<0?hg(n):n}return _=(p[f]-p.min)/p.max||0,Lt(p.b+(n?n(_):_)*p.v)+p.u}},Qu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Lt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ki(n)?0:ln(n))}},ng=function(e,t){var n=hn(e),i,s;return!n&&Pi(e)&&(i=n=e.radius||Zn,e.values?(e=$n(e.values),(s=!Ki(e[0]))&&(i*=i)):e=Qu(e.increment)),Er(t,n?kt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Zn,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-o,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-o),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:a,s||u===a||Ki(a)?u:u+ln(a)}:Qu(e))},ig=function(e,t,n,i){return Er(hn(e)?!t:n===!0?!!(n=0):!i,function(){return hn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Jb=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},Qb=function(e,t){return function(n){return e(parseFloat(n))+(t||ln(n))}},eT=function(e,t,n){return sg(e,t,0,1,n)},rg=function(e,t,n){return Er(n,function(i){return e[~~t(i)]})},tT=function r(e,t,n){var i=t-e;return hn(e)?rg(e,r(0,e.length),t):Er(n,function(s){return(i+(s-e)%i)%i+e})},nT=function r(e,t,n){var i=t-e,s=i*2;return hn(e)?rg(e,r(0,e.length-1),t):Er(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},ro=function(e){return e.replace(Ub,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Fb);return ig(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},sg=function(e,t,n,i,s){var a=t-e,o=i-n;return Er(s,function(l){return n+((l-e)/a*o||0)})},iT=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var a=Qt(e),o={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(hn(e)&&!hn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(m){m*=h;var _=Math.min(f,~~m);return u[_](m-_)},n=t}else i||(e=qs(hn(e)?[]:{},e));if(!u){for(l in t)lf.call(o,e,l,"get",t[l]);s=function(m){return ff(m,o)||(a?e.p:e)}}}return Er(n,s)},hp=function(e,t,n){var i=e.labels,s=Zn,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Un=function(e,t,n){var i=e.vars,s=i[t],a=Rt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&xr.length&&Ml(),o&&(Rt=o),u=l?s.apply(c,l):s.call(c),Rt=a,u},La=function(e){return Mr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!sn),e.progress()<1&&Un(e,"onInterrupt"),e},Cs,ag=[],og=function(e){if(e)if(e=!e.name&&e.default||e,ef()||e.headless){var t=e.name,n=kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:io,render:ff,add:lf,kill:xT,modifier:vT,rawVars:0},a={targetTest:0,get:0,getSetter:hf,aliases:{},register:0};if(Ks(),e!==i){if(In[t])return;kn(i,kn(Sl(e,s),a)),qs(i.prototype,qs(s,Sl(e,a))),In[i.prop=t]=i,e.targetTest&&(ul.push(i),rf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Hm(t,i),e.register&&e.register(Rn,i,An)}else ag.push(e)},Mt=255,Ia={aqua:[0,Mt,Mt],lime:[0,Mt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Mt],navy:[0,0,128],white:[Mt,Mt,Mt],olive:[128,128,0],yellow:[Mt,Mt,0],orange:[Mt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Mt,0,0],pink:[Mt,192,203],cyan:[0,Mt,Mt],transparent:[Mt,Mt,Mt,0]},Uc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Mt+.5|0},lg=function(e,t,n){var i=e?Ki(e)?[e>>16,e>>8&Mt,e&Mt]:0:Ia.black,s,a,o,l,c,u,h,f,d,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ia[e])i=Ia[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Mt,i&Mt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Mt,e&Mt]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(ap),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=Uc(l+1/3,s,a),i[1]=Uc(l,s,a),i[2]=Uc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(km),n&&i.length<4&&(i[3]=1),i}else i=e.match(ap)||Ia.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/Mt,a=i[1]/Mt,o=i[2]/Mt,h=Math.max(s,a,o),f=Math.min(s,a,o),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(a-o)/d+(a<o?6:0):h===a?(o-s)/d+2:(s-a)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},cg=function(e){var t=[],n=[],i=-1;return e.split(yr).forEach(function(s){var a=s.match(As)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},fp=function(e,t,n){var i="",s=(e+i).match(yr),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=lg(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=cg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(yr,"1").split(As),h=c.length-1;o<h;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(yr),h=c.length-1;o<h;o++)i+=c[o]+s[o];return i+c[h]},yr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ia)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),rT=/hsl[a]?\(/,ug=function(e){var t=e.join(" "),n;if(yr.lastIndex=0,yr.test(t))return n=rT.test(t),e[1]=fp(e[1],n),e[0]=fp(e[0],n,cg(e[1])),!0},so,Nn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,h,f,d,m=function _(p){var g=r()-i,v=p===!0,x,y,w,T;if((g>e||g<0)&&(n+=g-t),i+=g,w=i-n,x=w-a,(x>0||v)&&(T=++h.frame,f=w-h.time*1e3,h.time=w=w/1e3,a+=x+(x>=s?4:s-x),y=1),v||(l=c(_)),y)for(d=0;d<o.length;d++)o[d](w,f,T,p)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Vm&&(!Yu&&ef()&&(xi=Yu=window,tf=xi.document||{},Bn.gsap=Rn,(xi.gsapVersions||(xi.gsapVersions=[])).push(Rn.version),Gm(yl||xi.GreenSockGlobals||!xi.gsap&&xi||{}),ag.forEach(og)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,a-h.time*1e3+1|0)},so=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),so=0,c=io},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),a=h.time*1e3+s},add:function(p,g,v){var x=g?function(y,w,T,A){p(y,w,T,A),h.remove(x)}:p;return h.remove(p),o[v?"unshift":"push"](x),Ks(),x},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&d>=g&&d--},_listeners:o},h})(),Ks=function(){return!so&&Nn.wake()},ct={},sT=/^[\d.\-M][\d.\-,\s]/,aT=/["']/g,oT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(aT,"").trim():+c,i=l.substr(o+1).trim();return t},lT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},cT=function(e){var t=(e+"").split("("),n=ct[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[oT(t[1])]:lT(e).split(",").map(Ym)):ct._CE&&sT.test(e)?ct._CE("",e):n},hg=function(e){return function(t){return 1-e(1-t)}},fg=function r(e,t){for(var n=e._first,i;n;)n instanceof _n?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Yr=function(e,t){return e&&(kt(e)?e:ct[e]||cT(e))||t},Qr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return En(e,function(o){ct[o]=Bn[o]=s,ct[a=o.toLowerCase()]=n;for(var l in s)ct[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ct[o+"."+l]=s[l]}),s},dg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Fc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/qu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Nb((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:dg(o);return s=qu/s,l.config=function(c,u){return r(e,c,u)},l},Oc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:dg(n);return i.config=function(s){return r(e,s)},i};En("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Qr(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ct.Linear.easeNone=ct.none=ct.Linear.easeIn;Qr("Elastic",Fc("in"),Fc("out"),Fc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Qr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Qr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Qr("Circ",function(r){return-(Om(1-r*r)-1)});Qr("Sine",function(r){return r===1?1:-Db(r*Lb)+1});Qr("Back",Oc("in"),Oc("out"),Oc());ct.SteppedEase=ct.steps=Bn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-St;return function(o){return((i*ho(0,a,o)|0)+s)*n}}};Xs.ease=ct["quad.out"];En("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return sf+=r+","+r+"Params,"});var pg=function(e,t){this.id=Ib++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xm,this.set=t?t.getSetter:hf},ao=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,js(this,+t.duration,1,1),this.data=t.data,Rt&&(this._ctx=Rt,Rt.data.push(this)),so||Nn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,js(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ks(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Ol(this,n),!s._dp||s.parent||Zm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Mi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===St||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),qm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+cp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+cp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ys(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-St?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?bl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-St?0:this._rts,this.totalTime(ho(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Fl(this),Wb(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ks(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==St&&(this._tTime-=St)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Lt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Mi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(wn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=zb);var i=sn;return sn=n,of(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),sn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,up(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,up(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Wn(this,n),wn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,wn(i)),this._dur||(this._zTime=-St),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-St:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-St,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-St)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=kt(n)?n:jm,l=function(){var u=i.then;i.then=null,s&&s(),kt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){La(this)},r})();kn(ao.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-St,_prom:0,_ps:!1,_rts:1});var _n=(function(r){Fm(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=wn(n.sortChildren),It&&Mi(n.parent||It,Vi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&$m(Vi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Va(0,arguments,this),this},t.from=function(i,s,a){return Va(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Va(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,za(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Wt(i,s,Wn(this,a),1),this},t.call=function(i,s,a){return Mi(this,Wt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Wt(i,a,Wn(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,za(a).immediateRender=wn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,h){return o.startAt=a,za(o).immediateRender=wn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,h)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Lt(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,m,_,p,g,v,x,y,w,T,A;if(this!==It&&u>l&&i>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,y=this._start,x=this._ts,g=!x,h&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(f=Lt(u%p),u===l?(_=this._repeat,f=c):(w=Lt(u/p),_=~~w,_&&_===w&&(f=c,_--),f>c&&(f=c)),w=Ys(this._tTime,p),!o&&this._tTime&&w!==_&&this._tTime-w*p-this._dur<=0&&(w=_),T&&_&1&&(f=c-f,A=1),_!==w&&!this._lock){var M=T&&w&1,b=M===(T&&_&1);if(_<w&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(A?0:Lt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Un(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,w=_),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!g)return this;fg(this,A)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=jb(this,Lt(o),Lt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!w&&(Un(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,a),f!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-St);break}}d=m}else{d=this._last;for(var U=i<0?i:f;d;){if(m=d._prev,(d._act||U<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(U-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(U-d._start)*d._ts,s,a||sn&&of(d)),f!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=U?-St:St);break}}d=m}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-St)._zTime=f>=o?1:-1,this._ts))return this._start=y,Fl(this),this.render(i,s,a);this._onUpdate&&!s&&Un(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Mr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(Un(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(Ki(s)||(s=Wn(this,s,i)),!(i instanceof ao)){if(hn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(Qt(i))return this.addLabel(i,s);if(kt(i))i=Wt.delayedCall(0,i);else return this}return this!==i?Mi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Zn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Wt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return Qt(i)?this.removeLabel(i):kt(i)?this.killTweensOf(i):(i.parent===this&&Ul(this,i),i===this._recent&&(this._recent=this._last),qr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Lt(Nn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Wn(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=Wt.delayedCall(0,s||io,a);return o.data="isPause",this._hasPause=1,Mi(this,o,Wn(this,i))},t.removePause=function(i){var s=this._first;for(i=Wn(this,i);s;)s._start===i&&s.data==="isPause"&&Mr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)dr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=$n(i),l=this._first,c=Ki(s),u;l;)l instanceof Wt?Vb(l._targets,o)&&(c?(!dr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=Wn(a,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,m=Wt.to(a,kn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||St,onStart:function(){if(a.pause(),!d){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&js(m,p,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,h||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,kn({startAt:{time:Wn(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),hp(this,Wn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),hp(this,Wn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+St)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Lt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return qr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),qr(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=Zn,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Mi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Lt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;js(a,a===It&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(It._ts&&(qm(It,bl(i,It)),Wm=Nn.frame),Nn.frame>=op){op+=On.autoSleep||120;var s=It._first;if((!s||!s._ts)&&On.autoSleep&&Nn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Nn.sleep()}}},e})(ao);kn(_n.prototype,{_lock:0,_hasPause:0,_forcing:0});var uT=function(e,t,n,i,s,a,o){var l=new An(this._pt,e,t,0,1,yg,null,s),c=0,u=0,h,f,d,m,_,p,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=ro(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),f=n.match(Dc)||[];h=Dc.exec(i);)m=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),m!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?Is(p,m)-p:parseFloat(m)-p,m:d&&d<4?Math.round:0},c=Dc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(zm.test(i)||g)&&(l.e=0),this._pt=l,l},lf=function(e,t,n,i,s,a,o,l,c,u){kt(i)&&(i=i(s||0,e,a));var h=e[t],f=n!=="get"?n:kt(h)?c?e[t.indexOf("set")||!kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=kt(h)?c?mT:vg:uf,m;if(Qt(i)&&(~i.indexOf("random(")&&(i=ro(i)),i.charAt(1)==="="&&(m=Is(f,i)+(ln(f)||0),(m||m===0)&&(i=m))),!u||f!==i||eh)return!isNaN(f*i)&&i!==""?(m=new An(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?_T:xg,0,d),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!h&&!(t in e)&&nf(t,i),uT.call(this,e,t,f,i,d,l||On.stringFilter,c))},hT=function(e,t,n,i,s){if(kt(e)&&(e=Ga(e,s,t,n,i)),!Pi(e)||e.style&&e.nodeType||hn(e)||Bm(e))return Qt(e)?Ga(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Ga(e[o],s,t,n,i);return a},mg=function(e,t,n,i,s,a){var o,l,c,u;if(In[e]&&(o=new In[e]).init(s,o.rawVars?t[e]:hT(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new An(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Cs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},dr,eh,cf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,x=e._overwrite==="auto"&&!Jh,y=e.timeline,w,T,A,M,b,U,R,F,z,q,V,O,k;if(y&&(!f||!s)&&(s="none"),e._ease=Yr(s,Xs.ease),e._yEase=h?hg(Yr(h===!0?s:h,Xs.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(F=p[0]?Xr(p[0]).harness:0,O=F&&i[F.prop],w=Sl(i,rf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!d?_.render(-1,!0):_.revert(u&&m?cl:kb),_._lazy=0),a){if(Mr(e._startAt=Wt.set(p,kn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&wn(l),startAt:null,delay:0,onUpdate:c&&function(){return Un(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(sn||!o&&!d)&&e._startAt.revert(cl),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(o=!1),A=kn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&wn(l),immediateRender:o,stagger:0,parent:g},w),O&&(A[F.prop]=O),Mr(e._startAt=Wt.set(p,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(sn?e._startAt.revert(cl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,St,St);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&wn(l)||l&&!m,T=0;T<p.length;T++){if(b=p[T],R=b._gsap||af(p)[T]._gsap,e._ptLookup[T]=q={},ju[R.id]&&xr.length&&Ml(),V=v===p?T:v.indexOf(b),F&&(z=new F).init(b,O||w,e,V,v)!==!1&&(e._pt=M=new An(e._pt,b,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(J){q[J]=M}),z.priority&&(U=1)),!F||O)for(A in w)In[A]&&(z=mg(A,w,e,V,b,v))?z.priority&&(U=1):q[A]=M=lf.call(e,b,A,"get",w[A],V,v,0,i.stringFilter);e._op&&e._op[T]&&e.kill(b,e._op[T]),x&&e._pt&&(dr=e,It.killTweensOf(b,q,e.globalTime(t)),k=!e.parent,dr=0),e._pt&&l&&(ju[R.id]=1)}U&&Mg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!k,f&&t<=0&&y.render(Zn,!0,!0)},fT=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return eh=1,e.vars[t]="+=0",cf(e,o),eh=0,l?no(t+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=zt(n)+ln(h.e)),h.b&&(h.b=u.s+ln(h.b))},dT=function(e,t){var n=e[0]?Xr(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=qs({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},pT=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(hn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Ga=function(e,t,n,i,s){return kt(e)?e.call(t,n,i,s):Qt(e)&&~e.indexOf("random(")?ro(e):e},gg=sf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",_g={};En(gg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return _g[r]=1});var Wt=(function(r){Fm(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:za(i))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=l.yoyoEase,v=i.parent||It,x=(hn(n)||Bm(n)?Ki(n[0]):"length"in i)?[n]:$n(n),y,w,T,A,M,b,U,R;if(o._targets=x.length?af(x):no("GSAP target "+n+" not found. https://gsap.com",!On.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,m||f||Ko(c)||Ko(u)){if(i=o.vars,y=o.timeline=new _n({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:x}),y.kill(),y.parent=y._dp=Vi(o),y._start=0,f||Ko(c)||Ko(u)){if(A=x.length,U=f&&tg(f),Pi(f))for(M in f)~gg.indexOf(M)&&(R||(R={}),R[M]=f[M]);for(w=0;w<A;w++)T=Sl(i,_g),T.stagger=0,g&&(T.yoyoEase=g),R&&qs(T,R),b=x[w],T.duration=+Ga(c,Vi(o),w,b,x),T.delay=(+Ga(u,Vi(o),w,b,x)||0)-o._delay,!f&&A===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),y.to(b,T,U?U(w,b,x):0),y._ease=ct.none;y.duration()?c=u=0:o.timeline=0}else if(m){za(kn(y.vars.defaults,{ease:"none"})),y._ease=Yr(m.ease||i.ease||"none");var F=0,z,q,V;if(hn(m))m.forEach(function(O){return y.to(x,O,">")}),y.duration();else{T={};for(M in m)M==="ease"||M==="easeEach"||pT(M,m[M],T,m.easeEach);for(M in T)for(z=T[M].sort(function(O,k){return O.t-k.t}),F=0,w=0;w<z.length;w++)q=z[w],V={ease:q.e,duration:(q.t-(w?z[w-1].t:0))/100*c},V[M]=q.v,y.to(x,V,F),F+=V.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return d===!0&&!Jh&&(dr=Vi(o),It.killTweensOf(x),dr=0),Mi(v,Vi(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(h||!c&&!m&&o._start===Lt(v._time)&&wn(h)&&Xb(Vi(o))&&v.data!=="nested")&&(o._tTime=-St,o.render(Math.max(0,-u)||0)),p&&$m(Vi(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-St&&!u?l:i<St?0:i,f,d,m,_,p,g,v,x,y;if(!c)Yb(this,i,s,a);else if(h!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(f=Lt(h%_),h===l?(m=this._repeat,f=c):(p=Lt(h/_),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(y=this._yEase,f=c-f),p=Ys(this._tTime,_),f===o&&!a&&this._initted&&m===p)return this._tTime=h,this;m!==p&&(x&&this._yEase&&fg(x,g),this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=a=1,this.render(Lt(_*m),!0).invalidate()._lock=0))}if(!this._initted){if(Jm(this,u?i:f,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(y||this._ease)(f/c),this._from&&(this.ratio=v=1-v),!o&&h&&!s&&!p&&(Un(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;x&&x.render(i<0?i:x._dur*x._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Ku(this,i,s,a),Un(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&Un(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Ku(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Mr(this,1),!s&&!(u&&!o)&&(h||o||g)&&(Un(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){so||Nn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||cf(this,c),u=this._ease(c/this._dur),fT(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(Ol(this,0),this.parent||Km(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?La(this):this.scrollTrigger&&this.scrollTrigger.kill(!!sn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,dr&&dr.vars.overwrite!==!0)._first||La(this),this.parent&&a!==this.timeline.totalDuration()&&js(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?$n(i):o,c=this._ptLookup,u=this._pt,h,f,d,m,_,p,g;if((!s||s==="all")&&Hb(o,l))return s==="all"&&(this._pt=0),La(this);for(h=this._op=this._op||[],s!=="all"&&(Qt(s)&&(_={},En(s,function(v){return _[v]=1}),s=_),s=dT(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],s==="all"?(h[g]=s,m=f,d={}):(d=h[g]=h[g]||{},m=s);for(_ in m)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Ul(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&La(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Va(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Va(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return It.killTweensOf(i,s,a)},e})(ao);kn(Wt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});En("staggerTo,staggerFrom,staggerFromTo",function(r){Wt[r]=function(){var e=new _n,t=$u.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var uf=function(e,t,n){return e[t]=n},vg=function(e,t,n){return e[t](n)},mT=function(e,t,n,i){return e[t](i.fp,n)},gT=function(e,t,n){return e.setAttribute(t,n)},hf=function(e,t){return kt(e[t])?vg:Qh(e[t])&&e.setAttribute?gT:uf},xg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_T=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},yg=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ff=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},vT=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},xT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Ul(this,t,"_pt"):t.dep||(n=1),t=i;return!n},yT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Mg=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},An=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||xg,this.d=l||this,this.set=c||uf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=yT,this.m=n,this.mt=s,this.tween=i},r})();En(sf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return rf[r]=1});Bn.TweenMax=Bn.TweenLite=Wt;Bn.TimelineLite=Bn.TimelineMax=_n;It=new _n({sortChildren:!1,defaults:Xs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});On.stringFilter=ug;var jr=[],hl={},MT=[],dp=0,ST=0,Bc=function(e){return(hl[e]||MT).map(function(t){return t()})},th=function(){var e=Date.now(),t=[];e-dp>2&&(Bc("matchMediaInit"),jr.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=xi.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Bc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),dp=e,Bc("matchMedia"))},Sg=(function(){function r(t,n){this.selector=n&&Ju(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ST++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){kt(n)&&(s=i,i=n,n=kt);var a=this,o=function(){var c=Rt,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ju(s)),Rt=a,h=i.apply(a,arguments),kt(h)&&a._r.push(h),Rt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,n===kt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Rt;Rt=null,n(this),Rt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Wt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof _n?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Wt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var a=jr.length;a--;)jr[a].id===this.id&&jr.splice(a,1)},e.revert=function(n){this.kill(n||{})},r})(),bT=(function(){function r(t){this.contexts=[],this.scope=t,Rt&&Rt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Pi(n)||(n={matches:n});var a=new Sg(0,s||this.scope),o=a.conditions={},l,c,u;Rt&&!a.selector&&(a.selector=Rt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=xi.matchMedia(n[c]),l&&(jr.indexOf(a)<0&&jr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(th):l.addEventListener("change",th)));return u&&i(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Tl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return og(i)})},timeline:function(e){return new _n(e)},getTweensOf:function(e,t){return It.getTweensOf(e,t)},getProperty:function(e,t,n,i){Qt(e)&&(e=$n(e)[0]);var s=Xr(e||{}).get,a=n?jm:Ym;return n==="native"&&(n=""),e&&(t?a((In[t]&&In[t].get||s)(e,t,n,i)):function(o,l,c){return a((In[o]&&In[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=$n(e),e.length>1){var i=e.map(function(u){return Rn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var a=In[t],o=Xr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Cs._pt=0,h.init(e,n?u+n:u,Cs,0,[e]),h.render(1,h),Cs._pt&&ff(1,Cs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Rn.to(e,kn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return It.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yr(e.ease,Xs.ease)),lp(Xs,e||{})},config:function(e){return lp(On,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!In[o]&&!Bn[o]&&no(t+" effect requires "+o+" plugin.")}),Nc[t]=function(o,l,c){return n($n(o),kn(l||{},s),c)},a&&(_n.prototype[t]=function(o,l,c){return this.add(Nc[t](o,Pi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ct[e]=Yr(t)},parseEase:function(e,t){return arguments.length?Yr(e,t):ct},getById:function(e){return It.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new _n(e),i,s;for(n.smoothChildTiming=wn(e.smoothChildTiming),It.remove(n),n._dp=0,n._time=n._tTime=It._time,i=It._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Wt&&i.vars.onComplete===i._targets[0]))&&Mi(n,i,i._start-i._delay),i=s;return Mi(It,n,0),n},context:function(e,t){return e?new Sg(e,t):Rt},matchMedia:function(e){return new bT(e)},matchMediaRefresh:function(){return jr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||th()},addEventListener:function(e,t){var n=hl[e]||(hl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=hl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:tT,wrapYoyo:nT,distribute:tg,random:ig,snap:ng,normalize:eT,getUnit:ln,clamp:Zb,splitColor:lg,toArray:$n,selector:Ju,mapRange:sg,pipe:Jb,unitize:Qb,interpolate:iT,shuffle:eg},install:Gm,effects:Nc,ticker:Nn,updateRoot:_n.updateRoot,plugins:In,globalTimeline:It,core:{PropTween:An,globals:Hm,Tween:Wt,Timeline:_n,Animation:ao,getCache:Xr,_removeLinkedListItem:Ul,reverting:function(){return sn},context:function(e){return e&&Rt&&(Rt.data.push(e),e._ctx=Rt),Rt},suppressOverwrites:function(e){return Jh=e}}};En("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Tl[r]=Wt[r]});Nn.add(_n.updateRoot);Cs=Tl.to({},{duration:0});var TT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},wT=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=TT(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},kc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(Qt(s)&&(l={},En(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}wT(o,s)}}}},Rn=Tl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)sn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},kc("roundProps",Qu),kc("modifiers"),kc("snap",ng))||Tl;Wt.version=_n.version=Rn.version="3.14.2";Vm=1;ef()&&Ks();ct.Power0;ct.Power1;ct.Power2;ct.Power3;ct.Power4;ct.Linear;ct.Quad;ct.Cubic;ct.Quart;ct.Quint;ct.Strong;ct.Elastic;ct.Back;ct.SteppedEase;ct.Bounce;ct.Sine;ct.Expo;ct.Circ;var pp,pr,Ds,df,Hr,mp,pf,ET=function(){return typeof window<"u"},Zi={},Br=180/Math.PI,Ns=Math.PI/180,ys=Math.atan2,gp=1e8,mf=/([A-Z])/g,AT=/(left|right|width|margin|padding|x)/i,CT=/[\s,\(]\S/,wi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},RT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},PT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},LT=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},IT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},bg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Tg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},DT=function(e,t,n){return e.style[t]=n},NT=function(e,t,n){return e.style.setProperty(t,n)},UT=function(e,t,n){return e._gsap[t]=n},FT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},OT=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},BT=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Ft="transform",Cn=Ft+"Origin",kT=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in Zi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=wi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Hi(i,o)}):this.tfm[e]=a.x?a[e]:Hi(i,e),e===Cn&&(this.tfm.zOrigin=a.zOrigin);else return wi.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Ft)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Cn,t,"")),e=Ft}(s||t)&&this.props.push(e,t,s[e])},wg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},zT=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(mf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=pf(),(!s||!s.isStart)&&!n[Ft]&&(wg(n),i.zOrigin&&n[Cn]&&(n[Cn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Eg=function(e,t){var n={target:e,props:[],revert:zT,save:kT};return e._gsap||Rn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Ag,ih=function(e,t){var n=pr.createElementNS?pr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):pr.createElement(e);return n&&n.style?n:pr.createElement(e)},Fn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(mf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Zs(t)||t,1)||""},_p="O,Moz,ms,Ms,Webkit".split(","),Zs=function(e,t,n){var i=t||Hr,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(_p[a]+e in s););return a<0?null:(a===3?"ms":a>=0?_p[a]:"")+e},rh=function(){ET()&&window.document&&(pp=window,pr=pp.document,Ds=pr.documentElement,Hr=ih("div")||{style:{}},ih("div"),Ft=Zs(Ft),Cn=Ft+"Origin",Hr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ag=!!Zs("perspective"),pf=Rn.core.reverting,df=1)},vp=function(e){var t=e.ownerSVGElement,n=ih("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ds.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ds.removeChild(n),s},xp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Cg=function(e){var t,n;try{t=e.getBBox()}catch{t=vp(e),n=1}return t&&(t.width||t.height)||n||(t=vp(e)),t&&!t.width&&!t.x&&!t.y?{x:+xp(e,["x","cx","x1"])||0,y:+xp(e,["y","cy","y1"])||0,width:0,height:0}:t},Rg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Cg(e))},Sr=function(e,t){if(t){var n=e.style,i;t in Zi&&t!==Cn&&(t=Ft),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(mf,"-$1").toLowerCase())):n.removeAttribute(t)}},mr=function(e,t,n,i,s,a){var o=new An(e._pt,t,n,0,1,a?Tg:bg);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},yp={deg:1,rad:1,turn:1},VT={grid:1,flex:1},br=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Hr.style,l=AT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",m,_,p,g;if(i===a||!s||yp[i]||yp[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),g=e.getCTM&&Rg(e),(d||a==="%")&&(Zi[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],zt(d?s/m*h:s/100*m);if(o[l?"width":"height"]=h+(f?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===pr||!_.appendChild)&&(_=pr.body),p=_._gsap,p&&d&&p.width&&l&&p.time===Nn.time&&!p.uncache)return zt(s/p.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,m=e[u],v?e.style[t]=v:Sr(e,t)}else(d||a==="%")&&!VT[Fn(_,"display")]&&(o.position=Fn(e,"position")),_===e&&(o.position="static"),_.appendChild(Hr),m=Hr[u],_.removeChild(Hr),o.position="absolute";return l&&d&&(p=Xr(_),p.time=Nn.time,p.width=_[u]),zt(f?m*s/h:m&&s?h/m*s:0)},Hi=function(e,t,n,i){var s;return df||rh(),t in wi&&t!=="transform"&&(t=wi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Zi[t]&&t!=="transform"?(s=lo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:El(Fn(e,Cn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=wl[t]&&wl[t](e,t,n)||Fn(e,t)||Xm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?br(e,t,s,n)+n:s},GT=function(e,t,n,i){if(!n||n==="none"){var s=Zs(t,e,1),a=s&&Fn(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=Fn(e,"borderTopColor"))}var o=new An(this._pt,e.style,t,0,1,yg),l=0,c=0,u,h,f,d,m,_,p,g,v,x,y,w;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Fn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Fn(e,t)||i,_?e.style[t]=_:Sr(e,t)),u=[n,i],ug(u),n=u[0],i=u[1],f=n.match(As)||[],w=i.match(As)||[],w.length){for(;h=As.exec(i);)p=h[0],v=i.substring(l,h.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,y=_.substr((d+"").length),p.charAt(1)==="="&&(p=Is(d,p)+y),g=parseFloat(p),x=p.substr((g+"").length),l=As.lastIndex-x.length,x||(x=x||On.units[t]||y,l===i.length&&(i+=x,o.e+=x)),y!==x&&(d=br(e,t,_,x)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:g-d,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Tg:bg;return zm.test(i)&&(o.e=0),this._pt=o,o},Mp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},HT=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Mp[n]||n,t[1]=Mp[i]||i,t.join(" ")},WT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Zi[o]&&(l=1,o=o==="transformOrigin"?Cn:Ft),Sr(n,o);l&&(Sr(n,Ft),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",lo(n,1),a.uncache=1,wg(i)))}},wl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new An(e._pt,t,n,0,0,WT);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},oo=[1,0,0,1,0,0],Pg={},Lg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Sp=function(e){var t=Fn(e,Ft);return Lg(t)?oo:t.substr(7).match(km).map(zt)},gf=function(e,t){var n=e._gsap||Xr(e),i=e.style,s=Sp(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?oo:s):(s===oo&&!e.offsetParent&&e!==Ds&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ds.appendChild(e)),s=Sp(e),l?i.display=l:Sr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ds.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},sh=function(e,t,n,i,s,a){var o=e._gsap,l=s||gf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,d=l[0],m=l[1],_=l[2],p=l[3],g=l[4],v=l[5],x=t.split(" "),y=parseFloat(x[0])||0,w=parseFloat(x[1])||0,T,A,M,b;n?l!==oo&&(A=d*p-m*_)&&(M=y*(p/A)+w*(-_/A)+(_*v-p*g)/A,b=y*(-m/A)+w*(d/A)-(d*v-m*g)/A,y=M,w=b):(T=Cg(e),y=T.x+(~x[0].indexOf("%")?y/100*T.width:y),w=T.y+(~(x[1]||x[0]).indexOf("%")?w/100*T.height:w)),i||i!==!1&&o.smooth?(g=y-c,v=w-u,o.xOffset=h+(g*d+v*_)-g,o.yOffset=f+(g*m+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=w,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Cn]="0px 0px",a&&(mr(a,o,"xOrigin",c,y),mr(a,o,"yOrigin",u,w),mr(a,o,"xOffset",h,o.xOffset),mr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+w)},lo=function(e,t){var n=e._gsap||new pg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Fn(e,Cn)||"0",u,h,f,d,m,_,p,g,v,x,y,w,T,A,M,b,U,R,F,z,q,V,O,k,J,X,Q,se,D,K,re,le;return u=h=f=_=p=g=v=x=y=0,d=m=1,n.svg=!!(e.getCTM&&Rg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ft]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ft]!=="none"?l[Ft]:"")),i.scale=i.rotate=i.translate="none"),A=gf(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),sh(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,A)),w=n.xOrigin||0,T=n.yOrigin||0,A!==oo&&(R=A[0],F=A[1],z=A[2],q=A[3],u=V=A[4],h=O=A[5],A.length===6?(d=Math.sqrt(R*R+F*F),m=Math.sqrt(q*q+z*z),_=R||F?ys(F,R)*Br:0,v=z||q?ys(z,q)*Br+_:0,v&&(m*=Math.abs(Math.cos(v*Ns))),n.svg&&(u-=w-(w*R+T*z),h-=T-(w*F+T*q))):(le=A[6],K=A[7],Q=A[8],se=A[9],D=A[10],re=A[11],u=A[12],h=A[13],f=A[14],M=ys(le,D),p=M*Br,M&&(b=Math.cos(-M),U=Math.sin(-M),k=V*b+Q*U,J=O*b+se*U,X=le*b+D*U,Q=V*-U+Q*b,se=O*-U+se*b,D=le*-U+D*b,re=K*-U+re*b,V=k,O=J,le=X),M=ys(-z,D),g=M*Br,M&&(b=Math.cos(-M),U=Math.sin(-M),k=R*b-Q*U,J=F*b-se*U,X=z*b-D*U,re=q*U+re*b,R=k,F=J,z=X),M=ys(F,R),_=M*Br,M&&(b=Math.cos(M),U=Math.sin(M),k=R*b+F*U,J=V*b+O*U,F=F*b-R*U,O=O*b-V*U,R=k,V=J),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),d=zt(Math.sqrt(R*R+F*F+z*z)),m=zt(Math.sqrt(O*O+le*le)),M=ys(V,O),v=Math.abs(M)>2e-4?M*Br:0,y=re?1/(re<0?-re:re):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Lg(Fn(e,Ft)),k&&e.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=zt(d),n.scaleY=zt(m),n.rotation=zt(_)+o,n.rotationX=zt(p)+o,n.rotationY=zt(g)+o,n.skewX=v+o,n.skewY=x+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Cn]=El(c)),n.xOffset=n.yOffset=0,n.force3D=On.force3D,n.renderTransform=n.svg?qT:Ag?Ig:XT,n.uncache=0,n},El=function(e){return(e=e.split(" "))[0]+" "+e[1]},zc=function(e,t,n){var i=ln(t);return zt(parseFloat(t)+parseFloat(br(e,"x",n+"px",i)))+i},XT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Ig(e,t)},Nr="0deg",ya="0px",Ur=") ",Ig=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,x=n.zOrigin,y="",w=g==="auto"&&e&&e!==1||g===!0;if(x&&(h!==Nr||u!==Nr)){var T=parseFloat(u)*Ns,A=Math.sin(T),M=Math.cos(T),b;T=parseFloat(h)*Ns,b=Math.cos(T),a=zc(v,a,A*b*-x),o=zc(v,o,-Math.sin(T)*-x),l=zc(v,l,M*b*-x+x)}p!==ya&&(y+="perspective("+p+Ur),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(w||a!==ya||o!==ya||l!==ya)&&(y+=l!==ya||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Ur),c!==Nr&&(y+="rotate("+c+Ur),u!==Nr&&(y+="rotateY("+u+Ur),h!==Nr&&(y+="rotateX("+h+Ur),(f!==Nr||d!==Nr)&&(y+="skew("+f+", "+d+Ur),(m!==1||_!==1)&&(y+="scale("+m+", "+_+Ur),v.style[Ft]=y||"translate(0, 0)"},qT=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,x=parseFloat(a),y=parseFloat(o),w,T,A,M,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ns,c*=Ns,w=Math.cos(l)*h,T=Math.sin(l)*h,A=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Ns,b=Math.tan(c-u),b=Math.sqrt(1+b*b),A*=b,M*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),w*=b,T*=b)),w=zt(w),T=zt(T),A=zt(A),M=zt(M)):(w=h,M=f,T=A=0),(x&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(x=br(d,"x",a,"px"),y=br(d,"y",o,"px")),(m||_||p||g)&&(x=zt(x+m-(m*w+_*A)+p),y=zt(y+_-(m*T+_*M)+g)),(i||s)&&(b=d.getBBox(),x=zt(x+i/100*b.width),y=zt(y+s/100*b.height)),b="matrix("+w+","+T+","+A+","+M+","+x+","+y+")",d.setAttribute("transform",b),v&&(d.style[Ft]=b)},YT=function(e,t,n,i,s){var a=360,o=Qt(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Br:1),c=l-i,u=i+c+"deg",h,f;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*gp)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*gp)%a-~~(c/a)*a)),e._pt=f=new An(e._pt,t,n,i,c,RT),f.e=u,f.u="deg",e._props.push(n),f},bp=function(e,t){for(var n in t)e[n]=t[n];return e},jT=function(e,t,n){var i=bp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,h,f,d,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ft]=t,o=lo(n,1),Sr(n,Ft),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ft],a[Ft]=t,o=lo(n,1),a[Ft]=c);for(l in Zi)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(d=ln(c),m=ln(u),h=d!==m?br(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new An(e._pt,o,l,h,f-h,nh),e._pt.u=m||0,e._props.push(l));bp(o,i)};En("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});wl[e>1?"border"+r:r]=function(o,l,c,u,h){var f,d;if(arguments.length<4)return f=a.map(function(m){return Hi(o,m,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},a.forEach(function(m,_){return d[m]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,d,h)}});var Dg={name:"css",register:rh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,h,f,d,m,_,p,g,v,x,y,w,T,A,M,b;df||rh(),this.styles=this.styles||Eg(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(In[_]&&mg(_,t,n,i,e,s)))){if(d=typeof u,m=wl[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ro(u)),m)m(this,e,_,u,n)&&(A=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",yr.lastIndex=0,yr.test(c)||(p=ln(c),g=ln(u),g?p!==g&&(c=br(e,_,c,g)+g):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),M.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],Qt(c)&&~c.indexOf("random(")&&(c=ro(c)),ln(c+"")||c==="auto"||(c+=On.units[_]||ln(Hi(e,_))||""),(c+"").charAt(1)==="="&&(c=Hi(e,_))):c=Hi(e,_),f=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),_ in wi&&(_==="autoAlpha"&&(f===1&&Hi(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,o.visibility),mr(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=wi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in Zi,x){if(this.styles.save(_),b=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Fn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var U=e.style.perspective;e.style.perspective=u,u=Fn(e,"perspective"),U?e.style.perspective=U:Sr(e,"perspective")}h=parseFloat(u)}if(y||(w=e._gsap,w.renderTransform&&!t.parseTransform||lo(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,y=this._pt=new An(this._pt,o,Ft,0,1,w.renderTransform,w,0,-1),y.dep=1),_==="scale")this._pt=new An(this._pt,w,"scaleY",w.scaleY,(v?Is(w.scaleY,v+h):h)-w.scaleY||0,nh),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(Cn,0,o[Cn]),u=HT(u),w.svg?sh(e,u,0,T,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==w.zOrigin&&mr(this,w,"zOrigin",w.zOrigin,g),mr(this,o,_,El(c),El(u)));continue}else if(_==="svgOrigin"){sh(e,u,1,T,0,this);continue}else if(_ in Pg){YT(this,w,_,f,v?Is(f,v+u):u);continue}else if(_==="smoothOrigin"){mr(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){jT(this,u,e);continue}}else _ in o||(_=Zs(_)||_);if(x||(h||h===0)&&(f||f===0)&&!CT.test(u)&&_ in o)p=(c+"").substr((f+"").length),h||(h=0),g=ln(u)||(_ in On.units?On.units[_]:p),p!==g&&(f=br(e,_,c,g)),this._pt=new An(this._pt,x?w:o,_,f,(v?Is(f,v+h):h)-f,!x&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?IT:nh),this._pt.u=g||0,x&&b!==u?(this._pt.b=c,this._pt.e=b,this._pt.r=LT):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=PT);else if(_ in o)GT.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,s);else if(_!=="parseTransform"){nf(_,u);continue}x||(_ in o?M.push(_,0,o[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),a.push(_)}}A&&Mg(this)},render:function(e,t){if(t.tween._time||!pf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Hi,aliases:wi,getSetter:function(e,t,n){var i=wi[t];return i&&i.indexOf(",")<0&&(t=i),t in Zi&&t!==Cn&&(e._gsap.x||Hi(e,"x"))?n&&mp===n?t==="scale"?FT:UT:(mp=n||{})&&(t==="scale"?OT:BT):e.style&&!Qh(e.style[t])?DT:~t.indexOf("-")?NT:hf(e,t)},core:{_removeProperty:Sr,_getMatrix:gf}};Rn.utils.checkPrefix=Zs;Rn.core.getStyleSaver=Eg;(function(r,e,t,n){var i=En(r+","+e+","+t,function(s){Zi[s]=1});En(e,function(s){On.units[s]="deg",Pg[s]=1}),wi[i[13]]=r+","+e,En(n,function(s){var a=s.split(":");wi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");En("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){On.units[r]="px"});Rn.registerPlugin(Dg);var qn=Rn.registerPlugin(Dg)||Rn;qn.core.Tween;const KT={id:"LUMEN",group:"ART_Lumen",label:"LUMEN",description:"Light inside black ice",silhouette:"LUMEN_Shell",core:"LUMEN_Core",route:"/lumen",idle:0,hover:0,transition:{duration:2.45,peak:6.5}},ZT=[KT,{id:"BAD_SIGNAL",group:"ART_BadSignal",label:"BAD SIGNAL",description:"Typography laboratory",route:"/bad-signal",idle:0,hover:0,transition:{duration:1.82,peak:0}},{id:"UNFORM",group:"ART_Unform",label:"UNFORM",description:"The Nature of Form",silhouette:"UNFORM_Casting",route:"/unform",idle:0,hover:0,transition:{duration:4.15,peak:0}},{id:"NAMEPLATE",group:"PROP_Nameplate",label:"ABOUT",description:"About",route:"/about",action:"file",idle:0,hover:0,transition:{duration:.85,peak:0}},{id:"TELEPHONE",group:"PROP_Telephone",label:"CONTACT",description:"Contacts",action:"contact",idle:0,hover:0,transition:{duration:.72,peak:0}},{id:"RECORDER",group:"PROP_Recorder",label:"PLAY",description:"Recorder",action:"recorder",idle:0,hover:0,transition:{duration:.24,peak:0}}];function $T(r,e){function t(o,l=r){const c=l.getObjectByName(o);if(!c)throw new Error(`Missing node ${o}`);return c}const n=t(e.group),i=e.core?t(e.core,n):void 0,s=i?i.material.clone():void 0;i&&s&&(i.material=s);const a=t(e.id+"_CameraFocus",n);return{spec:e,group:n,shell:e.silhouette?t(e.silhouette,n):n,anchor:t(e.id+"_AnnotationAnchor",n),focus:a,target:i?t(e.id+"_CoreTarget",n):a,material:s,world(o){return o.getWorldPosition(new N)}}}const JT={uniforms:{tDiffuse:{value:null},amount:{value:0},cut:{value:0},time:{value:0},mode:{value:0},quiet:{value:0},center:{value:new de(.5,.5)},aspect:{value:16/9},ice:{value:new qe("#aebec6")}},vertexShader:`
    varying vec2 uvScreen;
    void main(){ uvScreen=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
  `,fragmentShader:`
    varying vec2 uvScreen;
    uniform sampler2D tDiffuse;
    uniform float amount,time,aspect,cut,mode,quiet;
    uniform vec2 center;
    uniform vec3 ice;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      if(cut>.001){
        float cover=1.-smoothstep(.52,1.,cut);
        float pulse=sin(cut*3.14159)*(1.-quiet);
        if(mode<1.5) {
          // A single tracking error rolls through the frame in either direction.
          // Video noise is correlated along a scan line. The head switching
          // region has greater horizontal skew and shorter dropouts.
          float field=floor(time*50.);
          float line=floor(uvScreen.y*486.);
          float d=uvScreen.y-mix(-.14,1.14,smoothstep(.04,.93,cut));
          float band=exp(-d*d*280.);
          float jitter=(noise(vec2(line*.24,field))-.5);
          float drift=pulse*(jitter*(.0024+.034*band)+.009*band*sin(88.*d));
          vec2 uv=uvScreen+vec2(drift,.0018*band*pulse);
          float delay=pulse*(.0012+.006*band);
          vec3 frame=texture2D(tDiffuse,uv).rgb;
          vec3 weights=vec3(.299,.587,.114);
          float y=dot(frame,weights);
          vec3 chroma=texture2D(tDiffuse,uv-vec2(delay,0.)).rgb;
          chroma-=dot(chroma,weights);
          vec2 pos=vec2(uv.x*468.+field*97.,line+field*31.);
          float grain=noise(pos)-.5;
          float hiss=hash(gl_FragCoord.xy+field)-.5;
          float dropout=smoothstep(.958,1.,hash(vec2(line,field)))*smoothstep(.59,.9,noise(pos*vec2(.035,1.)));
          float level=y*(1.-pulse*(.055+.045*cos(uv.y*1526.8)));
          level+=pulse*((.045+.125*band)*grain+(.018+.13*band)*hiss)*(.22+sqrt(max(y,0.)));
          level+=pulse*dropout*(.08+.39*band);
          vec3 signal=mix(frame,vec3(level)+chroma*(.85-.54*band),pulse);
          // The last sweep opens the next image from the centre out.
          float aperture=smoothstep(.30,1.,cut);
          float wipe=smoothstep(aperture-.20,aperture+.20,abs(uvScreen.y-.5)*1.12+.21);
          float alpha=mix(cover,wipe,1.-quiet);
          gl_FragColor=vec4(max(signal,vec3(0.)),alpha);
        } else {
          vec3 frame=texture2D(tDiffuse,uvScreen).rgb;
          gl_FragColor=vec4(mix(frame,vec3(.17,.145,.11),pulse*.20),cover);
        }
        return;
      }
      if(amount<.001){gl_FragColor=texture2D(tDiffuse,uvScreen);return;}
      vec2 p=uvScreen-center; p.x*=aspect;
      float r=length(p), n=noise(p*19.+time*.13);
      float bend=sin(amount*3.14159)*mix(.033,0.,quiet);
      vec2 lens=uvScreen-(uvScreen-center)*bend/(r+.16);
      vec3 desk=texture2D(tDiffuse,lens+vec2(n-.5,noise(p*23.)-.5)*bend).rgb;
      float radius=mix(.018,1.55,smoothstep(.03,.94,amount));
      float flood=1.-smoothstep(radius-.13,radius+.23,r+(n-.5)*.11);
      flood*=smoothstep(.015,.39,amount);
      float a=atan(p.y,p.x);
      float striation=noise(vec2(a*9.,r*9.-time*.23));
      float layers=noise(p*5.+vec2(0,time*.033))*.6+noise(p*17.)*.4;
      vec3 interior=mix(vec3(.015,.024,.031),ice*.58,layers*layers);
      interior+=ice*pow(max(0.,1.-r*.77),4.)*(.25+.57*striation);
      float veil=sin(smoothstep(.08,.98,amount)*3.14159)*.14;
      float fault=pow(1.-abs(noise(p*13.+n*1.3)*2.-1.),18.);
      vec3 transmitted=mix(interior+ice*fault*.14,vec3(.72,.80,.83),veil);
      float reveal=smoothstep(.32,1.,amount);
      gl_FragColor=vec4(mix(desk,transmitted,flood*.50*(1.-quiet)),1.-reveal);
    }
  `},QT=["ENV_Blotter","PROP_Lamp","PROP_Nameplate","PROP_Telephone","PROP_Recorder","ART_BadSignal"],ew=/^(PLAY|STOP|REW|FF|Reel|Hub|Snap|Weld|Pull|Drop|Socket|Cord|Line)/;function tw(r){let e=0;for(const t of QT){const n=r.getObjectByName(t);if(!n)continue;const i=new Map;for(const s of n.children){if(!(s instanceof Je)||!s.visible||s.children.length||ew.test(s.name)||Array.isArray(s.material)||s.material.transparent||s.material instanceof yn&&s.material.transmission>0||s.name==="Calfskin")continue;const a=s.geometry,o=Object.keys(a.attributes).sort().join(","),l=[s.material.uuid,o,!!a.index].join(":"),c=i.get(l)||[];c.push(s),i.set(l,c)}for(const s of i.values()){if(s.length<2)continue;const a=s.map(c=>c.geometry.clone().applyMatrix4(c.matrix)),o=G1(a);if(a.forEach(c=>c.dispose()),!o)continue;const l=new Je(o,s[0].material);l.name=n.name+"_StaticDetails",l.castShadow=s[0].castShadow,l.receiveShadow=s[0].receiveShadow,n.add(l),n.remove(...s),e+=s.length-1}}return e}const Ma=["PRIVATE COLLECTION","FILE PC–001","SUBJECT / LOBZIK","FIELD / CREATIVE DEVELOPMENT & DIGITAL ART","RECORD STATUS / ACTIVE"],nw={road:{x:0,y:0,alt:"A car on a rain-slick road through foggy woods"},record:{x:1,y:0,alt:"A record spinning in afternoon sunlight"},fabric:{x:0,y:1,alt:"Black pleated cloth lifting in the wind"},tree:{x:1,y:1,alt:"A solitary tree on a misty hillside"}},cn=[{code:"01",title:"About",headline:"LOBZIK",paragraphs:["I’m LOBZIK, a creative developer, designer and digital artist. I build websites you can explore like a room."],groups:[{heading:"In the studio",items:[],paragraphs:["I start with a concept and collect references from films, games, music, painting and fashion. Then I build small tests in the browser to see how the idea feels in motion.","I work on experimental pieces and commercial websites. I like projects where a technical challenge is part of the idea, and the result can stand on its own as a work of art."]}]},{code:"02",title:"Records",headline:"On repeat",paragraphs:["I usually start with French Exit. Where I end up depends on whether I want a piano, a tape loop or a wall of guitars."],groups:[{heading:"MUSIC & SOUND",items:["Akira Yamaoka","Yu-Peng Chen","SAN-Z","Radiohead","TV Girl","Deftones","Fleetwood Mac","Videoclub","The Beatles","Elvis Presley","The first three albums of Kanye West"],paragraphs:["Flip a sleeve to listen on Spotify. Turn it back to stop."]}]},{code:"03",title:"Cinema",headline:"After dark",paragraphs:["In Twin Peaks, a stretch of road can feel like a warning. Take away the sound and the same shot tells a different story."],groups:[{heading:"CINEMA & VISUAL NARRATIVES",items:["Twin Peaks","Stay (2005)","The Backrooms","Blade Runner 2049","American Psycho","Fight Club","Drive"],paragraphs:[]}]},{code:"04",title:"Games",headline:"Game worlds",paragraphs:["In Control and Alan Wake 2, even an empty hallway can make you hesitate. I want to put that feeling into a browser."],groups:[{heading:"INTERACTIVE MEDIA",items:["Alan Wake 2","Control","Death Stranding","Prey (2017)","The Talos Principle","Zenless Zone Zero","Honkai: Star Rail","Genshin Impact","Ori"],paragraphs:[]}]},{code:"05",title:"Studio notes",headline:"Studio notes",paragraphs:["A couple of runway photos, a building and two pictures I keep looking at.","I also write poems. When I get stuck on a line, I often go back to Mayakovsky, Yesenin or Brodsky."],groups:[{heading:"On these pages",items:["Vivienne Westwood — Anglomania, FW 1993–94, Paris","The Barbican, London","Katsushika Hokusai — The Great Wave","Claude Monet — Water Lilies"],paragraphs:[]},{heading:"Other people I follow",items:["Hideo Kojima","Sam Lake","Akira Yamaoka","Hayao Miyazaki","Chilla's Art"],paragraphs:[]},{heading:"FINE ART & LITERATURE",items:["Hieronymus Bosch","Claude Monet","Ivan Aivazovsky","Vladimir Mayakovsky","Sergei Yesenin","Joseph Brodsky"],paragraphs:[]},{heading:"ARTISTIC MOVEMENTS",items:["Decadence","Modernism","Brutalism","Neo-Romanticism","Renaissance"],paragraphs:[]},{heading:"In the studio",items:["Creative development","Art direction","Interactive experiences","Three-dimensional environments","Experimental typography","Digital materials","Motion design","Commercial web experiences"],paragraphs:["I’m also interested in composing music."]}]},{code:"06",title:"Selected works",headline:"Selected works",paragraphs:["A tree, a tape, a metal sculpture and a desk. Pick a print to explore the work."],groups:[]},{code:"07",title:"Contact",headline:"Get in touch",paragraphs:["I’m open to commercial projects and experimental collaborations. Tell me what you’re trying to make."],groups:[{heading:"Personal principle",items:[],paragraphs:["The execution of an idea must live up to its ambition."]}]}],gr="/private-collection/assets/dossier/";function _r(r,e,t,n,i){return{title:e,maker:t,date:n,note:i,src:gr+"covers/"+r}}function Zo(r,e,t,n,i,s){return{src:gr+"covers/"+r,title:t,note:"",record:{key:e,ink:s},artist:n,year:i}}const bs=[Zo("french.jpg","french-exit","French Exit","TV Girl",2014,"#e35f51"),Zo("revolver.jpg","revolver","Revolver","The Beatles",1966,"#ede7d7"),Zo("graduation.jpg","graduation","Graduation","Kanye West",2007,"#ca86ce"),Zo("diamond-eyes.jpg","diamond-eyes","Diamond Eyes","Deftones",2010,"#adc5d1")],Sa=[_r("drive.jpg","Drive","Nicolas Winding Refn","2011","Neon-lit isolation, restrained dialogue and sudden violence. A study in atmosphere, rhythm and visual storytelling."),_r("blade.jpg","Blade Runner 2049","Denis Villeneuve","2017","An advertisement leans down to speak to K. At the scale of a building, a private gesture becomes part of the city’s architecture."),_r("stay.jpg","Stay","Marc Forster","2005","A hand reaches across one room and completes the gesture in another. The smoother the cut, the harder it becomes to trust the space."),_r("fight.jpg","Fight Club","David Fincher","1999","Prices and product names float over the furniture in the narrator’s apartment. For a moment, the camera turns his home into a page from a catalogue.")],ba=[_r("control.jpg","Control","Remedy Entertainment","2019","A corridor folds into a cavern of concrete. Desks, filing cabinets and fluorescent lights give the player a familiar scale against which to measure the impossible."),_r("alan.jpg","Alan Wake 2","Remedy Entertainment","2023","Alan rewrites a scene and the set changes around him. Live footage slips into the rendered world, making the act of revision visible."),_r("death.jpg","Death Stranding","Kojima Productions","2019","Cargo shifts the body’s centre of gravity. A shallow stream becomes a route to plan, and a ladder left by another player can change the whole journey."),_r("prey.jpg","Prey","Arkane Studios","2017","On Talos I, a second coffee cup can betray a disguised alien. Spotting a threat means remembering how an ordinary room was arranged.")];function $o(r,e,t,n){return{src:gr+r+".jpg",title:e,link:t,maker:"LOBZIK",date:"2026",note:n}}const Jo=[$o("lumen","LUMEN","/#lumen","Thousands of points of light trace seven threatened tree species. A WebGL sculpture reveals how each crown branches into a distinct shape."),$o("bad-signal","BAD SIGNAL","/#bad-signal","A study of analogue video in motion. Shifting colour channels and unstable scan lines pull the edges of each letter out of alignment."),$o("unform","UNFORM","/#unform","The Nature of Form follows a single material through three states. Liquid metal splits into fine strands, then draws tight across the twenty faces of an icosahedron."),$o("collection","Private Collection","/","A 3D desk serves as the index to a body of work. Camera movement and simulated paper folds link each object to the project it holds.")],Qo=[{src:gr+"westwood-06.jpg",title:"Silhouette",work:"Anglomania, FW 1993–94",maker:"Vivienne Westwood",date:"1993",note:"A fine gold chain gathers the heavy coat at the waist. As the hem swings open, the lining picks up the colour of the bag.",credit:"Photo: Condé Nast Archive"},{src:gr+"barbican.jpg",title:"Architecture",work:"Barbican Centre",maker:"Chamberlin, Powell and Bon",date:"1982",note:"From below, the projecting concrete terraces overlap. The sky appears in the gaps as a series of narrow, sharply angled planes.",credit:"The Barbican · Rich · CC BY 2.0 · Cropped"},{src:gr+"monet.jpg",title:"Colour",work:"Water Lilies",maker:"Claude Monet",date:"1906",note:"Short strokes of pink and green hold the lilies on the surface. Longer strokes carry the reflection of the sky down into the pond."},{src:gr+"hokusai.jpg",title:"Scale",work:"The Great Wave",maker:"Katsushika Hokusai",date:"c. 1830–32",note:"Mount Fuji fits beneath the curl of the wave. Its snowy slope echoes the smaller wave in front, confusing distance and scale."}],iw={src:gr+"phone.jpg",title:"Contact",note:"",link:"/#contact"};function Ct(r,e,t,n,i,s){return{print:r,x:e,y:t,width:n,height:i,angle:s*Math.PI/180}}const fi=[[Ct({...ba[0]},291,811,356,507,-11),Ct({...Sa[0]},823,777,360,516,8),Ct({...bs[0]},534,940,498,538,-5)],[Ct(bs[0],320,548,455,494,-5),Ct(bs[1],799,542,416,455,3),Ct(bs[2],317,1055,392,431,2),Ct(bs[3],790,1040,460,499,-3)],[Ct(Sa[0],325,572,406,610,-5),Ct(Sa[1],810,485,292,440,4),Ct(Sa[2],351,1090,283,434,2),Ct(Sa[3],788,1026,361,551,-7)],[Ct(ba[0],303,582,334,493,-5),Ct(ba[1],780,588,304,452,4),Ct(ba[2],364,1084,301,464,5),Ct(ba[3],754,1072,311,481,-4)],[Ct(Qo[1],795,481,517,391,6),Ct(Qo[0],298,581,382,604,-6),Ct(Qo[3],328,1108,495,377,5),Ct(Qo[2],778,975,456,470,-5)],[Ct(Jo[0],320,551,501,407,-4),Ct(Jo[1],818,535,437,367,5),Ct(Jo[2],308,1030,446,373,3),Ct(Jo[3],789,1013,503,380,-4)],[Ct(iw,553,675,866,718,-4)]],ai={hologram:{optics:[1,1,560,.86],coat:.34,rough:.29,base:.52,bump:46e-6,ior:1.48},silver:{optics:[9,.94,580,.91],coat:.36,rough:.27,base:.51,bump:48e-6,ior:1.48},sleeve:{optics:[1,.74,605,.74],coat:.38,rough:.33,base:.56,bump:58e-6,ior:1.47},pearl:{optics:[2,.3,560,.85],coat:.19,rough:.47,base:.64,bump:89e-6,ior:1.42},foil:{optics:[3,.83,570,.97],coat:.27,rough:.3,base:.51,bump:85e-6,ior:1.52},photo:{optics:[4,.58,547,.92],coat:.49,rough:.23,base:.47,bump:42e-6,ior:1.5},stock:{optics:[6,0,0,.45],coat:.02,rough:.75,base:.91,bump:22e-5,ior:1.37},varnish:{optics:[7,.39,574,.89],coat:.36,rough:.26,base:.69,bump:73e-6,ior:1.49},deboss:{optics:[8,0,0,.66],coat:.08,rough:.56,base:.83,bump:15e-5,ior:1.39},heavy:{optics:[4,.45,585,.58],coat:.24,rough:.39,base:.61,bump:95e-6,ior:1.45}};function _f(r){switch(r.src.split("/").pop()){case"french.jpg":case"graduation.jpg":return ai.hologram;case"diamond-eyes.jpg":case"revolver.jpg":return ai.silver;case"alan.jpg":case"prey.jpg":return ai.sleeve;case"monet.jpg":case"stay.jpg":case"lumen.jpg":return ai.pearl;case"control.jpg":case"bad-signal.jpg":return ai.foil;case"fight.jpg":case"unform.jpg":return ai.varnish;case"collection.jpg":return ai.heavy;case"westwood-06.jpg":return ai.pearl;case"barbican.jpg":case"hokusai.jpg":return ai.stock;case"phone.jpg":return ai.deboss;default:return ai.photo}}const rw={"french-exit":{title:"Her and Her Friend",id:"4YhMaKfdp5MgcECm2YC7ve",share:"2a9006ec8cad4fc2"},revolver:{title:"Eleanor Rigby",id:"5GjPQ0eI7AgmOnADn1EO6Q",share:"259b8d84ca2a4ba5"},graduation:{title:"I Wonder",id:"7rbECVPkY5UODxoOUVKZnA",share:"aa2ca133879c4f36"},"diamond-eyes":{title:"Diamond Eyes",id:"6nmDEbjMZru5j55HIkX2yZ",share:"15e907d07d2547f8"}},sw={},Tp=sw?.VITE_SPOTIFY_WIDGET,wp=Tp==="personal"||!Tp&&["localhost","127.0.0.1","[::1]"].includes(location.hostname);let Ta;function aw(){return Ta||(Ta=new Promise((r,e)=>{const t=document.createElement("script"),n=window.setTimeout(s,1e4);function i(){window.clearTimeout(n),t.onerror=null,delete window.onSpotifyIframeApiReady}function s(){i(),t.remove(),Ta=void 0,e(new Error("Spotify Embed unavailable"))}window.onSpotifyIframeApiReady=a=>{i(),r(a)},t.src="https://open.spotify.com/embed/iframe-api/v1",t.async=!0,t.onerror=s,document.head.append(t)}),Ta)}function Ep(r){try{r.pause()}catch{}try{r.destroy()}catch{}}function ow(r,e){let t,n,i=0,s=0;function a(d=!1){const m=d?r.offsetHeight:0;i++,e(!1),window.clearTimeout(s),n&&Ep(n),n=void 0,r.replaceChildren(),r.style.height=m?m+"px":"",r.hidden=!m,delete r.dataset.mode}function o(d=!1){t=void 0,a(d)}function l(d){o(),d&&(t=rw[d.key],c())}function c(){if(!wp)return;const d=document.createElement("a");d.href="/private-collection/listening.html",d.textContent="Cookies & terms",r.append("Flip to play on Spotify. ",d),r.dataset.mode="notice",r.hidden=!1}function u(d){a();const m=document.createElement("a");m.href=d,m.textContent="Listen on Spotify",r.append(m),r.dataset.mode="link",r.hidden=!1}async function h(d,m){if(!t)return;if(a(),!d){c();return}const{id:_,share:p,title:g}=t,v="https://open.spotify.com/track/"+_;if(!wp){u(v);return}const x=i,y=()=>x===i&&r.isConnected;function w(){y()&&u(v)}r.dataset.mode="loading",r.hidden=!1;const T=document.createElement("span");T.setAttribute("role","status"),T.textContent="Loading Spotify…",r.append(T);const A=performance.now();try{const M=await aw();if(!y())return;const b=document.createElement("div");r.replaceChildren(b),s=window.setTimeout(w,12e3),M.createController(b,{url:v+"?utm_source=generator&theme=0&si="+p,width:"100%",height:152},U=>{if(!y()){Ep(U);return}n=U;const R=r.querySelector("iframe");R&&(R.title=g+" on Spotify",R.addEventListener("error",w,{once:!0})),U.addListener("playback_started",()=>{y()&&e(!0)}),U.addListener("playback_update",({data:F})=>{!y()||!F||(F.isPaused||F.duration>0&&F.position>=F.duration?e(!1):F.isPaused===!1&&!F.isBuffering&&e(!0))}),U.addListener("ready",()=>{if(!(!y()||r.dataset.mode!=="loading")&&(clearTimeout(s),r.dataset.mode="ready",!(!m||document.hidden||performance.now()-A>4500||navigator.userActivation?.isActive===!1)))try{Promise.resolve(U.play()).catch(()=>{})}catch{}})})}catch{w()}}const f=()=>{t&&u("https://open.spotify.com/track/"+t.id)};return window.addEventListener("pagehide",f),{select:l,setSide:h,stop:o,dispose(){window.removeEventListener("pagehide",f),o()}}}class Ap{phase=0;last=0;speed=0;brake=320;advance(e,t){const n=this.spinning?Math.max(0,e-this.last):0;this.last=e;const i=t?n:Math.min(n,this.speed*this.brake),s=t?1:Math.max(0,this.speed-i/this.brake);return this.phase=(this.phase+i*(this.speed+s)/3600)%1,this.speed=s,this.phase}get spinning(){return this.speed>0}}const lw=`
  uniform float discAngle;
  // A circular groove reflects most strongly along the radius facing
  // the source. Its tangent rejects light outside that narrow fan.
  float fan(vec3 halfRay,vec2 tangent){
    vec2 h=normalize(halfRay.xy+vec2(.0001));
    float t=dot(h,tangent);
    float weight=smoothstep(.01,.14,length(halfRay.xy));
    return weight*(.46*exp(-13.*t*t)+.54*exp(-114.*t*t));
  }
  vec4 vinyl(vec2 uv,vec3 key,vec3 eye){
    float c=cos(discAngle),s=sin(discAngle);
    // Back of the card is mirrored. The small eccentricity rotates with the spindle.
    vec2 axis=vec2(-c,-s);
    vec2 point=uv-.0019*axis;
    float radius=length(point);
    float px=max(fwidth(radius),.0001);
    vec2 radial=point/max(radius,.00001);
    vec2 tangent=vec2(-radial.y,radial.x);
    float az=dot(axis,radial);
    float skew=dot(axis,tangent);
    float warp=.029*skew+.013*az*skew;
    vec2 rake=normalize(tangent+radial*warp);
    float a=fan(normalize(key+eye),rake);
    // Filter the fine spiral before it falls below a screen pixel.
    float spacing=76.;
    float groove=cos(6.283185*spacing*radius+atan(skew,az));
    groove*=1.-smoothstep(.29,.64,spacing*px);
    float cut=.5+.5*cos(radius*174.+.55*sin(radius*53.));
    float bands=min(abs(radius-.58),min(abs(radius-.748),abs(radius-.893)));
    float land=1.-smoothstep(.003,.004+px,bands);
    float audio=smoothstep(.425,.434,radius)*(1.-smoothstep(.968,.979,radius));
    float textureGain=.91+.09*cut+.18*groove;
    vec3 shine=(vec3(.39,.36,.33)*a)*(.88+.12*az);
    vec3 pvc=vec3(.052,.049,.054)+shine*(.68+.32*audio);
    pvc*=mix(.78,textureGain,audio)*(1.-.4*land);
    pvc+=.025*audio*(.5+.5*groove)+.055*land*a;
    float lip=1.-smoothstep(.001,.002+px,abs(radius-.988));
    pvc+=lip*(.06+.29*a);
    float mask=smoothstep(.34,.34+px,radius)*(1.-smoothstep(.994,1.,length(uv)));
    return vec4(pvc*mask,mask);
  }
`,vf=`
#ifdef PC_SHEET
vec4 pcFinish,pcWindow;
#else
uniform vec4 pcFinish; // stock, diffraction efficiency, period in nm, reflectance
uniform vec4 pcWindow;
#endif
uniform sampler2D pcFibre;
float pcImage(vec2 uv) {
  vec2 inside = min(uv-pcWindow.xy,pcWindow.zw-uv);
  return smoothstep(-.001,.002,min(inside.x,inside.y));
}
float pcMask(vec3 ink,vec2 uv){
  float lum=dot(ink,vec3(.21,.72,.07));
  float area=pcImage(uv);
  if(pcFinish.x==3.)return area*(1.-smoothstep(.06,.38,lum));
  if(pcFinish.x==7.)return area*smoothstep(.075,.51,lum);
  if(pcFinish.x==9.)return area*(.34+.66*smoothstep(.04,.65,lum));
  if(pcFinish.x==8.)return (1.-area)*smoothstep(.39,.8,lum);
  return area;
}
float pcLobe(vec3 h,float roughness){
  float a=roughness*roughness;
  float nv=max(0.,h.z);
  float q=a/(1.+(a-1.)*nv*nv);
  return q*q;
}
// Integrate the groove response below pixel scale. Only the irregular
// grain of the paper perturbs the local pitch and orientation.
float pcFootprint;
float pcTilt;
vec3 pcSpectrum(vec3 l,vec3 v,vec2 uv,float pitch,vec3 fibre){
  vec2 path=l.xy+v.xy;
  vec2 q=uv-.5;
  float roll=2.24+.43*q.y+.23*q.x+.017*(fibre.r-.5);
  vec2 g=vec2(cos(roll),sin(roll));
  float along=dot(path,g);
  float crosswise=dot(path,vec2(-g.y,g.x));
  float localPitch=pitch+8.*(fibre.b-.5);
  float lambda=localPitch*abs(along);
  vec3 wave=vec3(617.,536.,454.);
  vec3 bandwidth=vec3(48.,41.,45.)+vec3(5.)*smoothstep(.003,.018,pcFootprint);
  vec3 delta=(lambda-wave)/bandwidth;
  vec3 satellite=(localPitch*abs(.96*along+.28*crosswise)-wave)/bandwidth;
  vec3 field=exp(-delta*delta)*exp(-15.*crosswise*crosswise);
  float offAxis=crosswise-.29*along;
  field+=.56*exp(-satellite*satellite)*exp(-27.*offAxis*offAxis);
  // A second facet catches the opposite sweep of the lamp.
  float second=crosswise+.29*along;
  vec3 reflected=(localPitch*abs(.96*along-.28*crosswise)-wave)/bandwidth;
  field+=.6*exp(-reflected*reflected)*exp(-29.*second*second);
  // Two-beam interference in the clear laminate around the half vector.
  float n=1.48;
  float vh=clamp(dot(v,normalize(l+v)),0.,1.);
  float cosFilm=sqrt(1.-(1.-vh*vh)/(n*n));
  float nm=412.+46.*q.y+17.*(fibre.r-.5);
  vec3 film=.5+.5*cos((12.56637*n*nm*cosFilm)/wave);
  // Finite width of the lamp softens the spectral lines into silver.
  float peak=max(field.r,max(field.g,field.b));
  field=mix(field,vec3(.97,.96,1.)*peak,.20);
  const float efficiency=.71;
  return field*(.79+.21*film)*efficiency+.013*film;
}
vec3 pcReflection(vec3 l,vec3 v,vec2 uv,vec3 ink,float area,vec3 fibre){
  float family=pcFinish.x;
  vec3 h=normalize(l+v);
  vec3 warm=vec3(1.,.844,.666);
  float scatter=fibre.g-.8;
  float incidence=.24+.76*smoothstep(-.10,.48,l.z);
  float fresnel=pow(1.-clamp(v.z,0.,1.),4.);
  float strength=pcFinish.w*(.76+.24*incidence)*(1.+fresnel*.42);
  vec3 soft=warm*(.038*pcLobe(h,.52));
  vec3 gloss=warm*(.18*pcLobe(h,.205));
  vec3 light=soft*.2;
  // As the face tips towards the viewer the narrow diffracted reflection
  // travels through the darker ink. Keep saturated dyes and whites clear.
  float bright=max(ink.r,max(ink.g,ink.b));
  float chroma=bright-min(ink.r,min(ink.g,ink.b));
  float saturation=chroma/(bright+.025);
  float plate=(1.-.73*smoothstep(.18,.84,saturation))*(1.-.66*smoothstep(.09,.8,bright));
  float glint=smoothstep(.025,.275,pcTilt);
  strength*=.38+.72*glint;
  float tooth=clamp(.98+.23*(fibre.r-.5),.84,1.08);
  vec3 diffracted=vec3(0.);
  if(pcFinish.y>0.){
    vec3 band=pcSpectrum(l,v,uv,pcFinish.z,fibre);

    float span=pcLobe(h,.61);
    float angular=smoothstep(.03,.46,l.z);
    diffracted=(.075+.43*span)*band*pcFinish.y*(.46+.54*angular)*(.31+2.46*glint);
    #ifndef PC_INSPECT
      diffracted*=.12;
    #endif
  }
  if(family==1. || family==3.){
    float span=pcLobe(h,.61);
    if(family==1.){
      // More silver at the cut border and less over dense saturated ink.
      vec2 inset=min(uv-pcWindow.xy,pcWindow.zw-uv);
      float rim=1.-smoothstep(.002,.011+pcFootprint,min(inset.x,inset.y));

      vec3 silver=vec3(.86,.95,1.)*rim*pcFinish.y*(.018+.12*span);
      light=mix(light,soft*.36+gloss+silver+diffracted*(plate+.51*rim),area);
    }else{
      // Silver ink follows the printed lettering, with a brushed lobe
      // whose long axis runs parallel to the foil grain.
      float grain=sin(uv.y*1180.+4.*fibre.g)*(1.-smoothstep(.001,.005,pcFootprint));
      float brushed=exp(-39.*h.x*h.x-3.1*h.y*h.y)*(.93+.12*fibre.b+.09*grain);
      vec3 silver=vec3(.89,.94,1.)*(.014+.27*brushed+.075*pcLobe(h,.43));
      light=mix(soft*.32,silver+diffracted*(.55+.45*plate)+gloss*.43,area);
    }
  }else if(family==9.){
    float stripe=exp(-19.*pow(abs(dot(h.xy,vec2(.86,.51))),2.));
    float spec=max(diffracted.r,max(diffracted.g,diffracted.b));
    vec3 metal=vec3(.90,.95,1.)*(stripe*.086+.59*spec)*tooth;
    light+=area*(mix(diffracted,metal,.69)+gloss*.43);
  }else if(family==2.){
    vec3 pearl=mix(vec3(.65,.82,1.),vec3(1.,.93,.84),smoothstep(.65,1.,v.z));
    float flakes=(.058*pcLobe(h,.72)+.115*pcLobe(h,.42))*(1.+scatter*.75);
    float path=abs(dot(v,h));
    vec3 nacre=.5+.5*cos((4.*3.141593*1.49*385.)*sqrt(.55+.45*path*path)/vec3(630.,540.,455.));
    pearl=mix(pearl,.58+.48*nacre,.58);
    light+=area*(pearl*flakes*1.55+gloss*.27)*(.52+.48*smoothstep(.01,.34,ink.g));
  }else if(family==4.){
    light+=area*(gloss*1.35+soft*.39);
  }else if(family==5.){
    light+=area*soft*(.82+scatter*.35);
  }else if(family==7.){
    light+=soft*.24+area*(gloss*1.63+soft+vec3(.16)*pcLobe(h,.105));
  }else if(family==8.){
    light+=area*(warm*.045+gloss*.64);
  }
  if(family!=1. && family!=3. && family!=9.)light+=diffracted*plate*area;
  return light*strength;
}
`;function Ng(r){return r.replace("#include <shadowmap_vertex>",et.shadowmap_vertex.replace("shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias","shadowWorldNormal * (spotLightShadows[ i ].shadowNormalBias + .0055)"))}function cw(r,e){const t=new de,n=new dt,i=new dt,s=new yn({roughnessMap:r,bumpMap:r,clearcoat:.1,shadowSide:Xt});return s.customProgramCacheKey=()=>"pc001-press",s.onBeforeCompile=a=>{Object.assign(a.uniforms,{pcFlex:{value:t},pcFinish:{value:n},pcWindow:{value:i},pcFibre:{value:r},pcLamp:{value:e}}),a.vertexShader=`varying vec3 pcAxis;
`+Ng(a.vertexShader).replace("#include <project_vertex>",`
      #include <project_vertex>
      pcAxis=normalize(modelViewMatrix[0].xyz);
    `),a.fragmentShader=vf+`
varying vec3 pcAxis; uniform vec3 pcLamp; uniform vec2 pcFlex;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        pcFootprint=length(fwidth(vMapUv));
        float pcArea=pcMask(diffuseColor.rgb,vMapUv);
        roughnessFactor=mix(.82,roughnessFactor,pcArea);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        if(pcFinish.x==3.)metalnessFactor=.46*pcArea;
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        if(pcFinish.x==3. || pcFinish.x==7. || pcFinish.x==8.){
          float press=pcFinish.x==8.?-.19:.084;
          normal=normalize(normal-press*vec3(dFdx(pcArea),dFdy(pcArea),0.));
        }
      `).replace("#include <lights_physical_fragment>",`
        #include <lights_physical_fragment>
        material.clearcoat*=mix(.045,1.,pcArea);
      `).replace("#include <opaque_fragment>",`
        vec3 pcB=normalize(cross(normal,pcAxis));
        mat3 basis=mat3(cross(pcB,normal),pcB,normal);
        vec3 pcL=normalize((viewMatrix*vec4(pcLamp,1.)).xyz+vViewPosition)*basis;
        // Local foil slope follows the hand without displacing the print
        // or changing its hit area, saved layout or stacking order.
        vec3 pcV=normalize(vViewPosition)*basis;
        pcTilt=length(pcV.xy)*.24+length(pcFlex)*1.95;
        vec3 slope=vec3(pcFlex,0.);
        vec3 reflection=pcReflection(normalize(pcL+slope*pcL.z),normalize(pcV+slope*pcV.z),
          vMapUv,
          diffuseColor.rgb,pcArea,texture2D(pcFibre,vMapUv).rgb);
        outgoingLight+=reflection*.39;
        #include <opaque_fragment>
      `)},{material:s,flex:t,load(a,o){const l=_f(a);n.fromArray(l.optics),i.fromArray(o.userData.window),s.map=o,s.roughness=l.base,s.ior=l.ior,s.clearcoat=l.coat,s.clearcoatRoughness=l.rough,s.bumpScale=l.bump}}}const Ug=Math.max(...fi.map(r=>r.length));class ah{count=0;data=Array.from({length:Ug*4},()=>new dt);add(e,t,n){const i=e.getTransform().inverse(),{width:s,height:a}=e.canvas,o=this.count++*4;this.data[o].set(i.a*s/t.width,-i.c*a/t.width,.5+(i.e+i.c*a)/t.width,Math.cos(Math.atan2(i.c,i.a))),this.data[o+1].set(-i.b*s/t.height,i.d*a/t.height,.5-(i.f+i.d*a)/t.height,Math.sin(Math.atan2(i.c,i.a))),this.data[o+2].fromArray(n),this.data[o+3].fromArray(_f(t.print).optics)}}function uw(r,e,t){const n={value:0},i={value:new ah().data};r.onBeforeRender=()=>{const a=r.map?.userData.press;n.value=a?.count??0,a&&(i.value=a.data)};const s=r.onBeforeCompile;r.onBeforeCompile=(a,o)=>{s.call(r,a,o),a.vertexShader=Ng(a.vertexShader),Object.assign(a.uniforms,{pcCount:n,pcSlots:i,pcFibre:{value:e},pcLamp:{value:t}}),a.vertexShader=`varying vec3 pcUp;
`+a.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      pcUp=normalize(-modelViewMatrix[2].xyz);
    `),a.fragmentShader=`#define PC_SHEET
`+vf+`
      varying vec3 pcUp;
      uniform int pcCount;
      uniform vec4 pcSlots[${Ug*4}];
      uniform vec3 pcLamp;
    `+a.fragmentShader.replace("#include <opaque_fragment>",`
      pcFootprint=length(fwidth(vMapUv))*2.7;
      for(int i=pcCount-1;i>=0;i--){
        vec4 rowX=pcSlots[i*4],rowY=pcSlots[i*4+1];
        vec3 p=vec3(vMapUv,1.);
        vec2 st=vec2(dot(rowX.xyz,p),dot(rowY.xyz,p));
        if(any(greaterThan(abs(st-.5),vec2(.5))))continue;
        pcWindow=pcSlots[i*4+2];
        pcFinish=pcSlots[i*4+3];
        vec3 tangent=normalize(cross(pcUp,normal));
        vec3 axis=normalize(rowX.w*tangent-rowY.w*cross(normal,tangent));
        mat3 basis=mat3(axis,cross(normal,axis),normal);
        vec3 l=normalize((viewMatrix*vec4(pcLamp,1.)).xyz+vViewPosition)*basis;
        float area=pcMask(diffuseColor.rgb,st);
        pcTilt=length((normalize(vViewPosition)*basis).xy)*.24;
        outgoingLight+=pcReflection(l,normalize(vViewPosition)*basis,st,
          diffuseColor.rgb,area,textureLod(pcFibre,st,2.).rgb)*.39;
        break;
      }
      #include <opaque_fragment>
    `)}}function hw(r,e){const t=r.querySelector("canvas"),n=r.querySelector("img"),i=matchMedia("(prefers-reduced-motion: reduce)"),s=new tm,a=new Yh,o=e.fibre.clone(),l=new qt;l.colorSpace=wt;let c=new Ap,u=null;const h={discAngle:{value:-1},pcFinish:{value:new dt},pcFibre:{value:o},pcWindow:{value:new dt},artwork:{value:l},orientation:{value:new tt},pcLamp:{value:new N},dimensions:{value:new de},reverseSide:{value:!1}},f=new Pt({uniforms:h,depthTest:!1,depthWrite:!1,blending:Tn,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`#define PC_INSPECT
`+vf+`
      varying vec2 coord;
      uniform sampler2D artwork;
      uniform mat3 orientation;
      uniform vec3 pcLamp;
      uniform vec2 dimensions;
      uniform bool reverseSide;
      ${lw}
      void main(){
        pcTilt=length(orientation[2].xy);
        pcFootprint=length(fwidth(coord));
        vec3 n=texture2D(pcFibre,coord).rgb;
        vec3 p=orientation*vec3((coord-.5)*vec2(1.,dimensions.x),0.);
        vec3 v=normalize(vec3(0.,0.,dimensions.y)-p)*orientation;
        vec3 l=normalize(pcLamp*1.72-p)*orientation;
        if(reverseSide){
          // Diffuse paper on the reverse, with no spectral or specular layer.
          float diffuse=max(0.,-l.z);
          float shade=.019+.098*(1.-diffuse)+.033*(n.r-.5);
          gl_FragColor=vec4(vec3(.32,.23,.11)*shade,shade);
          if(discAngle>=0.){
            vec4 record=vinyl((coord-.5)*vec2(1.,dimensions.x)/.48,l,v);
            gl_FragColor=record+gl_FragColor*(1.-record.a);
          }

          return;
        }
        vec2 st=(coord-pcWindow.xy)/(pcWindow.zw-pcWindow.xy);
        vec3 base=texture2D(artwork,st).rgb;
        float area=pcMask(base,coord);
        vec2 slope=vec2(dFdx(n.r),dFdy(n.r))*.046;
        // A pressed bevel catches grazing light on the cut perimeter.
        vec2 rim=coord-.5;
        slope+=sign(rim)*smoothstep(vec2(.5-1.6*pcFootprint),vec2(.5),abs(rim))*.13;
        if(pcFinish.x==3. || pcFinish.x==7.)slope+=vec2(dFdx(area),dFdy(area))*.074;
        vec3 refl=pcReflection(normalize(l+vec3(slope,0.)),v,coord,base,area,n);
        // Premultiplied reflection and absorption in the paper base.
        float peak=max(refl.r,max(refl.g,refl.b));
        vec3 coat=2.38*refl/(1.+4.8*peak);
        float sheen=max(coat.r,max(coat.g,coat.b));
        float textureAmount=pcFinish.x==6.?.105:.043;
        float shade=.031+textureAmount*(n.r-.5)+.06*(1.-smoothstep(-.55,.55,l.z));
        gl_FragColor=vec4(coat+shade*vec3(.17,.117,.068),min(.57,shade+sheen));
      }
    `}),d=new Qn(2,2),m=new Je(d,f);m.frustumCulled=!1,s.add(m);let _,p=0,g="",v=!1,x=0;const y={angle:0,velocity:0,target:0},w={...y},T={...y};function A(O,k,J){const X=O.angle-O.target,Q=O.velocity+J*X,se=Math.exp(-J*k);return O.angle=O.target+(X+Q*k)*se,O.velocity=(O.velocity-J*Q*k)*se,(i.matches||Math.abs(O.angle-O.target)<.014&&Math.abs(O.velocity)<.65)&&(O.angle=O.target,O.velocity=0),O.angle!==O.target||O.velocity!==0}function M(O){p=0;const k=x?Math.min(.12,(O-x)/1e3):1/60;x=O;const J=r.closest(".returning")!==null;(J||i.matches)&&(y.target=w.target=0);const X=r.classList.contains("flipped");if(u){const E=c.advance(O,X&&!J&&!i.matches);u.style.transform="rotate("+E+"turn)",h.discAngle.value=E*2*Math.PI}const Q=u&&!X&&c.spinning&&!J&&!i.matches;T.target=X||Q?180:0;const se=A(y,k,J?38:19),D=A(w,k,J?38:19),K=A(T,k,J?33:19),re=y.angle,le=w.angle,H=r.style;H.setProperty("--tilt-x",re+"deg"),H.setProperty("--tilt-y",le+T.angle+"deg"),H.setProperty("--roll",-1.3+1.95*T.angle/180+"deg"),H.setProperty("--dx",le*.36+"px"),H.setProperty("--dy",-re*.33+"px");const ne=u&&K?r.offsetWidth*.53*Math.sin(T.angle*Math.PI/180):0;H.setProperty("--dz",Math.hypot(re,le)*.42-ne+"px"),H.setProperty("--shadow-x",5-le*.68+"px"),H.setProperty("--shadow-y",19+re*.61+"px"),se||D||K||c.spinning?p=requestAnimationFrame(M):x=0;const $=r.offsetWidth,ge=r.offsetHeight+46;if(!$||!n.complete||!n.naturalWidth||v)return;if(!_){const E=t.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0});if(!E){v=!0;return}_=new Pm({canvas:t,context:E,alpha:!0}),_.setClearColor(0,0)}const Se=Math.min(1.5,devicePixelRatio,880/Math.max($,ge)),Me=Math.round($*Se),ye=Math.round(ge*Se);(t.width!==Me||t.height!==ye)&&_.setSize(Me,ye,!1),g!==n.currentSrc&&(l.dispose(),l.image=n,l.needsUpdate=!0,g=n.currentSrc);const Le=new DOMMatrix(getComputedStyle(r).transform);h.orientation.value.set(Le.m11,-Le.m21,Le.m31,-Le.m12,Le.m22,-Le.m32,Le.m13,-Le.m23,Le.m33);const{lamp:ue}=e.directions();h.pcLamp.value.copy(ue),h.dimensions.value.set(ge/$,1500/$),h.reverseSide.value=Le.m33<0;const he=Math.min(n.clientWidth/n.naturalWidth,n.clientHeight/n.naturalHeight),fe=($-n.naturalWidth*he)/2,xe=(n.clientHeight-n.naturalHeight*he)/2;h.pcWindow.value.set(fe/$,(36+xe)/ge,1-fe/$,1-(10+xe)/ge),t.style.transform="translateZ("+(Le.m33<0?"-1.72":"1.72")+"px)",_.render(s,a)}function b(){p||(p=requestAnimationFrame(M))}function U(O,k){y.target=O,w.target=k,b()}const R=r.closest("dialog");function F(O){if(i.matches||O.pointerType!=="mouse"||!R.open||R.classList.contains("returning"))return;const k=O.clientX-r.offsetLeft-r.offsetWidth/2,J=O.clientY-r.offsetTop-(r.offsetHeight+46)/2;U(-15*Math.tanh(J/(innerHeight*.28)),19*Math.tanh(k/(innerWidth*.24)))}const z=()=>{R.open&&U(0,0)};window.addEventListener("pointermove",F,{passive:!0}),window.addEventListener("blur",z),document.documentElement.addEventListener("pointerleave",z);const q=new ResizeObserver(()=>{r.offsetWidth&&b()});q.observe(r);function V(){cancelAnimationFrame(p),p=x=0;for(const O of[y,w,T])O.angle=O.target=O.velocity=0}return{select(O){u=r.querySelector(".vinyl"),c=new Ap,h.discAngle.value=u?0:-1,T.angle=T.target=T.velocity=0,h.pcFinish.value.fromArray(_f(O).optics),U(0,0)},refresh:b,stop:V,dispose(){V(),window.removeEventListener("pointermove",F),window.removeEventListener("blur",z),document.documentElement.removeEventListener("pointerleave",z),q.disconnect(),d.dispose(),f.dispose(),o.dispose(),l.dispose(),_?.dispose()}}}function fw(r,e,t,n,i,s,a,o,l,c){const u=document.createElement("section");u.className="archive-controls",u.id="archive",u.hidden=!0,u.setAttribute("role","dialog"),u.setAttribute("aria-label","About"),u.innerHTML=`
    <article class="archive-transcript" id="archive-transcript" tabindex="-1"></article>
    <nav class="archive-navigation" aria-label="Dossier navigation">
      <div class="archive-folio">
        <button type="button" class="archive-prev" aria-label="Previous document">${zn("left")}</button>
        <output class="archive-page" aria-live="polite"></output>
        <button type="button" class="archive-next" aria-label="Next document">${zn("right")}</button>
      </div>
      <button type="button" class="archive-reset" aria-label="Reset print layout" title="Reset print layout">${zn("reset")}</button>
      <button type="button" class="archive-read" aria-controls="archive-transcript" aria-expanded="false">${zn("read")}<span>Reading view</span></button>
      <button type="button" class="archive-close">${zn("close")}<span>Close file</span></button>
    </nav>
    <dialog class="print-view" aria-labelledby="print-name">
      <button class="print-object" aria-label="Flip print">
        <span class="print-face"><img alt=""><span id="print-name"></span><span class="print-artist"></span></span>
        <span class="print-back"></span>
        <span class="print-edge" aria-hidden="true"></span>
        <canvas aria-hidden="true"></canvas>
      </button>
      <div class="record-player" hidden></div>
      <nav aria-label="Print controls">
        <button class="print-prev" aria-label="Previous print">${zn("left")}</button>
        <button class="print-flip">Flip</button>
        <span class="print-actions"></span>
        <button class="print-return">${zn("return")}<span>Put back</span></button>
        <button class="print-next" aria-label="Next print">${zn("right")}</button>
      </nav>
    </dialog>`,r.append(u);const h=u.querySelector("article"),f=u.querySelector(".archive-prev"),d=u.querySelector(".archive-next"),m=u.querySelector(".archive-read"),_=u.querySelector(".archive-close"),p=u.querySelector("output"),g=u.querySelector("dialog"),v=g.querySelector(".print-object"),x=v.querySelector(".print-back"),y=v.querySelector("img"),w=g.querySelector(".print-actions"),T=g.querySelector(".print-flip"),A=hw(v,s),M=ow(g.querySelector(".record-player"),c);u.querySelector(".archive-reset").onclick=i;let b=0,U=0;const R=(D,K)=>{const re=document.createElement(D);return re.textContent=K,re};function F(D){h.tabIndex=D?0:-1;for(const K of h.querySelectorAll("button,a"))K.tabIndex=D?0:-1}function z(D){u.classList.toggle("is-reading",D),m.setAttribute("aria-expanded",String(D)),m.innerHTML=D?zn("folder")+"<span>Back to dossier</span>":zn("read")+"<span>Reading view</span>",F(D),D?h.focus({preventScroll:!0}):h.contains(document.activeElement)&&m.focus({preventScroll:!0})}function q(D){v.classList.toggle("flipped",D),A.refresh(),T.innerHTML=zn("flip")+(D?"Front":"Flip"),T.setAttribute("aria-pressed",String(D))}function V(D){if(g.classList.contains("returning"))return;const K=!v.classList.contains("flipped");q(K),M.setSide(K,D.isTrusted),n()}const O=matchMedia("(prefers-reduced-motion: reduce)");let k;function J(D){const K=k?.playState==="running"?getComputedStyle(v):null,re=K?{translate:K.translate,scale:K.scale,rotate:K.rotate}:null;if(k?.cancel(),k=void 0,O.matches||u.classList.contains("is-reading"))return;const le=a(U);if(!le||le.x<0||le.x>innerWidth)return;const H=le.x-(v.offsetLeft+v.offsetWidth/2),ne=le.y-(v.offsetTop+v.offsetHeight/2+23),$=le.width/v.offsetWidth,ge={translate:H+"px "+ne+"px",scale:$+" "+le.height/(v.offsetHeight+46),rotate:le.angle+1.3*Math.PI/180+"rad"},Se={translate:"0px 0px",scale:"1",rotate:"0rad"};return k=v.animate(D?[re??Se,ge]:[ge,Se],{fill:D?"forwards":"none",duration:D?315:340,easing:D?"cubic-bezier(.45,0,.3,1)":"cubic-bezier(.2,.72,.24,1)"}),k}function X(){if(!g.open||g.classList.contains("returning"))return;g.classList.add("returning"),v.classList.remove("flipped"),A.refresh(),M.stop(!0);const D=J(!0);D?D.onfinish=()=>g.close():g.close()}function Q(D){if(g.open&&g.classList.contains("returning"))return;const K=fi[b];U=(D+K.length)%K.length;const{print:re,width:le,height:H}=K[U];if(re.link==="/#contact"){l();return}const ne=!g.open;if(g.classList.remove("returning"),v.classList.remove("flipped"),T.setAttribute("aria-pressed","false"),v.style.setProperty("--ratio",String((le-18)/(H-57))),y.onload=()=>{const $=y.naturalWidth/y.naturalHeight;v.style.setProperty("--ratio",String(Math.max(.61,Math.min(1.6,$)))),A.refresh()},T.innerHTML=zn("flip")+"Flip",y.src=re.src,y.alt=re.artist?re.title+" by "+re.artist:[re.title,re.credit].filter(Boolean).join(". "),v.querySelector(".print-artist").textContent=re.artist??"",v.querySelector("#print-name").textContent=re.title,g.classList.toggle("record-open",!!re.record),x.replaceChildren(),re.record){const $=document.createElement("span");$.className="vinyl",$.setAttribute("aria-hidden","true"),$.style.setProperty("--label-ink",re.record.ink),$.style.setProperty("--label-art",'url("'+re.src+'")'),$.dataset.album=re.record.key,x.append($)}else{const ge=[["category",["","MUSIC","CINEMA","GAMES","STUDIO NOTES","SELECTED WORKS"][b]||(re.src.endsWith("/drive.jpg")?"CINEMA":"GAMES")],["heading",re.work??re.title],["reference",[re.maker,re.date].filter(Boolean).join(" — ")],["note",re.note]];for(const[Me,ye]of ge){if(!ye)continue;const Le=R("span",ye);Le.className="print-"+Me,x.append(Le)}const Se=document.createElement("span");Se.className="print-footer",Se.append(R("span","PRIVATE COLLECTION"),R("span","LOBZIK")),x.append(Se)}if(g.classList.toggle("single",K.length===1),w.replaceChildren(),re.link?.startsWith("/")){const $=re.link.replace("/#","/"),ge=document.createElement("a");ge.href=re.link,ge.textContent=$==="/"?"Back to desk":"Open project",$!=="/"&&kp($),ge.onclick=Se=>{Se.preventDefault(),$==="/"?e():nl($)},w.append(ge)}re.note?g.setAttribute("aria-description",re.note):g.removeAttribute("aria-description"),M.select(re.record),g.open||g.showModal(),u.classList.contains("is-reading")||o(U),A.select(re),ne&&J(!1),n()}f.onclick=()=>t(-1),d.onclick=()=>t(1),_.onclick=e,m.onclick=()=>z(!u.classList.contains("is-reading")),T.onclick=V,v.onclick=V,g.querySelector(".print-prev").onclick=()=>Q(U-1),g.querySelector(".print-next").onclick=()=>Q(U+1),g.querySelector(".print-return").onclick=X,g.oncancel=D=>{D.preventDefault(),X()},g.onclick=D=>{D.target===g&&X()},g.onclose=()=>{g.open||(o(-1),k?.cancel(),g.classList.remove("returning"),M.stop(),A.stop(),n("drop"))},g.onkeydown=D=>{if(D.stopPropagation(),D.key==="ArrowRight"||D.key==="ArrowLeft"){D.preventDefault();const K=D.key==="ArrowRight"?1:-1;g.classList.contains("returning")?(k?.cancel(),g.close(),t(K)):Q(U+K)}};let se=0;return v.ontouchstart=D=>{se=D.touches[0].clientX},v.ontouchend=D=>{const K=D.changedTouches[0].clientX-se;Math.abs(K)>45&&fi[b].length>1&&(D.cancelable&&D.preventDefault(),Q(U+(K<0?1:-1)))},u.addEventListener("keydown",D=>{if(D.key!=="Tab"||g.open)return;const K=[...u.querySelectorAll("article,article a,article button,.archive-navigation button:enabled")].filter(H=>H.tabIndex>=0),re=K[0],le=K.at(-1);D.shiftKey&&document.activeElement===re?(D.preventDefault(),le?.focus()):!D.shiftKey&&document.activeElement===le&&(D.preventDefault(),re?.focus())}),{inspect:Q,snapshot(){if(!g.open||v.classList.contains("flipped")||O.matches)return;const D=y.getBoundingClientRect(),K=y.cloneNode();return K.className="project-print",K.alt="",r.append(K),{photo:K,bounds:D}},dispose(){M.dispose(),A.dispose()},get busy(){return g.open||u.classList.contains("is-reading")},show(){z(!1),u.hidden=!1,_.focus({preventScroll:!0})},hide(){M.stop(),k?.cancel(),o(-1),g.close(),u.hidden=!0,z(!1)},document(D){b=D;const K=cn[b],re=R("h1",K.headline),le=R("p","PC–001 / "+K.code+"  ·  "+K.title);le.className="archive-transcript-code",h.replaceChildren(le,re,...K.paragraphs.map(ne=>R("p",ne)));const H=document.createElement("div");H.className="archive-gallery",fi[b].forEach(({print:ne},$)=>{const ge=document.createElement("button"),Se=document.createElement("img");Se.src=ne.src,Se.alt="",ge.append(Se,ne.title),ne.artist&&ge.append(R("small",ne.artist+" · "+ne.year)),ge.onclick=()=>Q($),H.append(ge)}),h.append(H),H.classList.toggle("contact-print",b===6);for(const ne of K.groups){const $=document.createElement("section");if($.append(R("h2",ne.heading)),ne.items.length){const ge=document.createElement("ul");ge.append(...ne.items.map(Se=>R("li",Se))),$.append(ge)}$.append(...ne.paragraphs.map(ge=>R("p",ge))),h.append($)}F(u.classList.contains("is-reading")),h.scrollTop=0,p.value=K.code+" / "+String(cn.length).padStart(2,"0"),p.setAttribute("aria-label",K.title),(b===0&&document.activeElement===f||b===cn.length-1&&document.activeElement===d)&&m.focus({preventScroll:!0}),f.disabled=b===0,d.disabled=b===cn.length-1}}}const Ha=52e-5,es=Math.PI+.06,Al=Math.cos(es),xf=Math.sin(es),$r=r=>.00275+Ha*r,dw=(r,e)=>Ha+$r(r)*(1-1/Al)+e*xf/Al,oh=r=>es*$r(r),pw=(r,e)=>Al*(e-$r(r)*es)+$r(r)*xf,mw=(r,e)=>$r(r)*es+(e-$r(r)*xf)/Al;function gw(r,e,t){return Float64Array.from({length:e+t+1},(n,i)=>i<=e?.02*i/e:.02+(r-.02)*(i-e)/t)}function _w(r,e,t,n,i,s,a=0){const o=e.length,l=e[o-1],c=$r(i),u=Math.sin(s*Math.PI),h=es*s,f=.18+.64*(1-s);for(let d=0;d<=t;d++){const m=d/t,_=(m-.5)*n;let p=0,g=0;for(let v=0;v<o;v++){if(v){const y=e[v]-e[v-1],w=e[v]-y*.5,T=w/l,A=.32*Math.tanh((T-f)*4.3),M=(.5-s)*.64*T*T,b=(m-.5)*.135*T,U=a*(.35+.65*T)*Math.sin(3.8*T+.7*m),R=Math.min(w/c,h+u*(A+M+b+U));p+=y*Math.cos(R),g+=y*Math.sin(R)}const x=3*(d*o+v);r[x]=p,r[x+1]=g,r[x+2]=_}}}function Bl(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d",{alpha:!1})}function kl(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function vw(){const r=Bl(512,512),e=kl(36),t=r.createImageData(512,512);for(let n=0;n<512;n++){const i=(e()-.5)*122;for(let s=0;s<512;s++){const a=(n*512+s)*4,o=e()-.5;t.data[a]=128+o*74,t.data[a+1]=222+o*41+(e()-.5)*27,t.data[a+2]=128+i+o*41,t.data[a+3]=255}}r.putImageData(t,0,0);for(let n=0;n<6300;n++){const i=e()*512,s=e()*512,a=e()*6.28,o=1+e()*7;r.lineWidth=.4+e()*.9,r.strokeStyle=e()<.5?"#e7f58870":"#407c6360",r.beginPath(),r.moveTo(i,s),r.quadraticCurveTo(i+Math.cos(a+.36)*o*.48,s+Math.sin(a+.36)*o*.48,i+o*Math.cos(a),s+o*Math.sin(a)),r.stroke()}return r.canvas}function xw(r){const e=r.getContext("2d"),t=r.width,n=r.height,i=kl(45);e.imageSmoothingQuality="high";for(const s of[13,43,186]){const a=Bl(s,Math.round(s*1.31));for(let o=0;o<a.canvas.height;o++)for(let l=0;l<s;l++)a.fillStyle=i()<.52?"#4d351e":"#d7c498",a.fillRect(l,o,1,1);e.globalAlpha=.039,e.drawImage(a.canvas,0,0,t,n)}e.globalAlpha=1;for(let s=0;s<21e3;s++){const a=i()*t,o=i()*n,l=i()*Math.PI,c=1+i()**2*14;e.lineWidth=.45+i()*.9,e.strokeStyle=i()<.56?"#5c412a36":"#e2cb9e48",e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l-.4)*c*.6,o+Math.sin(l-.4)*c*.6,a+Math.cos(l)*c,o+Math.sin(l)*c),e.stroke()}for(let s=0;s<3e3;s++){const a=i()**3*12;e.fillStyle=i()<.82?"#dfc99e4a":"#5b40262a",s%2?e.fillRect(s%4===1?a:t-a,i()*n,1.3,1+i()*6):e.fillRect(i()*t,s%4===0?a:n-a,1+i()*6,1.3)}return r}function yw(){const r=Bl(192,1024),e=kl(53);r.fillStyle="#75543c",r.fillRect(0,0,192,1024);for(let t=0;t<192;t+=4){r.fillStyle=e()<.5?"#62422f":"#835f43",r.fillRect(t,0,2,1024);for(let n=0;n<1024;n+=4){const i=(t+n)%8===0;r.fillStyle=e()<.45?"#a5805d":"#967152",r.fillRect(t,n,i?2:4,i?4:2),r.fillStyle="#3e291e99",r.fillRect(t+2,n+2,2,2)}}for(const t of[8,17,172,181])r.fillStyle="#38251dc0",r.fillRect(t,0,3,1024),r.fillStyle="#c19b6888",r.fillRect(t+3,0,2,1024);return r.canvas}function Mw(){const r=Bl(256,128),e=kl(98);r.fillStyle="#80cd91",r.fillRect(0,0,256,128);for(let t=0;t<1200;t++){const n=e()*256,i=e()*128;r.strokeStyle=e()<.53?"#38576273":"#dbfcee8c",r.lineWidth=.2+e()*.9,r.beginPath(),r.moveTo(n,i),r.lineTo(n+1+45*e(),i+(e()-.5)*3),r.stroke()}return r.canvas}function Sw(r,e){const t=[];function n(m,_=!1){const p=new Tr(m);return _&&(p.colorSpace=wt),p.anisotropy=Math.min(e,8),t.push(p),p}const i=n(vw()),s=n(i.image);s.wrapS=s.wrapT=Yi,s.repeat.set(2,2.7);const a=n(Mw()),o=n(yw(),!0),l=n(xw(r),!0),c=new Et({map:l,roughness:.99,roughnessMap:s,bumpMap:s,bumpScale:.00125,envMapIntensity:.12});c.customProgramCacheKey=()=>"pressed-board",c.onBeforeCompile=m=>{m.vertexShader=`varying float pcLining;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      pcLining=step(normal.y,0.);
    `),m.fragmentShader=`varying float pcLining;
`+m.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 pcEdge=min(vMapUv,1.-vMapUv);
      float worn=1.-smoothstep(.0,.017,min(pcEdge.x,pcEdge.y));
      float rebate=exp(-abs(vMapUv.x-.094)*175.);
      diffuseColor.rgb*=1.+worn*.12-rebate*.14;
      diffuseColor.rgb*=1.+pcLining*vec3(.09,.11,.12);
    `)};const u=new Et({color:11966832,roughness:.94,bumpMap:i,bumpScale:43e-5});u.customProgramCacheKey=()=>"board-plies",u.onBeforeCompile=m=>{m.vertexShader=`varying float pcPly;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      pcPly=position.y;
    `),m.fragmentShader=`varying float pcPly;
`+m.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float lines=pcPly*1900.;
      float layers=cos(6.283*lines)*(1.-smoothstep(.27,.75,fwidth(lines)));
      diffuseColor.rgb*=.87+.15*layers;
    `)};const h=new Et({map:o,roughness:.91,bumpMap:o,bumpScale:.0013,side:Xt,envMapIntensity:.11}),f=new yn({color:12761509,metalness:.82,roughness:.5,roughnessMap:a,bumpMap:a,bumpScale:36e-6,envMapIntensity:.39}),d=new Et({color:14273966,roughness:.92,bumpMap:i,bumpScale:18e-5,side:Xt});return{maps:t,grain:s,fibre:i,cardboard:c,edge:u,bookcloth:h,nickel:f,stock:d}}function bw(r,e,t,n){const s=new Qn(1,1,34,1),a=new Je(s,e);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,r.add(a);let o=-1;return l=>{if(o===l)return;o=l;const c=Math.cos(l),u=Math.sin(l),h=s.attributes.position;for(let f=0;f<=34;f++){const d=f/34,m=1-d,_=m*m*m*-7e-4+3*m*m*d*-.002+3*m*d*d*(-.004*c+.001*u)+d*d*d*(.018*c+.001*u),p=39e-5*(Math.exp(-((d-.12)**2)*1350)+Math.exp(-((d-.88)**2)*1350)),g=m*m*m*.0108+3*m*m*d*(t-.001)+3*m*d*d*(t-.004*u-.001*c)+d*d*d*(t+.018*u-.001*c)-p;h.setXYZ(f,_,g,-n/2),h.setXYZ(f+34+1,_,g,n/2)}h.needsUpdate=!0,s.computeVertexNormals()}}function Tw(r,e,t,n){const i=new Et({map:r,side:t,roughness:.96,roughnessMap:e,bumpMap:e,bumpScale:25e-5});return i.customProgramCacheKey=()=>"letterpress-"+n+"-"+t,i.onBeforeCompile=s=>{n==="leaf"&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed+=normal*${t===rn?"-0.000115":"0.000115"};
    `)),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float pcInk=${n==="cover"?"1.-smoothstep(.045,.28,diffuseColor.g)":n==="slip"?"smoothstep(.46,.79,diffuseColor.g)*step(.61,vMapUv.y)*step(vMapUv.y,.73)":"smoothstep(.11,.33,diffuseColor.r-diffuseColor.g)"};
      roughnessFactor=mix(roughnessFactor,.41,pcInk);
      float seam=1.-smoothstep(0.,.068,${t===rn?"1.-vMapUv.x":"vMapUv.x"});
      diffuseColor.rgb*=1.-seam*${n==="leaf"?".16":".0"};
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(dFdx(pcInk),dFdy(pcInk),0.)*${n==="cover"?".18":".095"});
    `)},i}function Cp(r){return fi[r].map(({x:e,y:t,angle:n},i)=>({slot:i,x:e/1120,y:t/1470,angle:n}))}function ww(){const r=fi.map((e,t)=>Cp(t));return{entries(e){return r[e]},update(e,t){r[e]=t},reset(e){r[e]=Cp(e)}}}const _t="#1c1c19",Tt="#b32d1d",mn="#f3efdf",Fg="#777369",Rp='"Helvetica Neue",Arial,sans-serif',Ew='Georgia,"Times New Roman",serif',Aw='"Collection Mono",monospace',Cw={title:Rp,body:Rp,book:Ew,index:Aw};function nn(r,e,t,n,i,s=_t){r.fillStyle=s,r.fillRect(e,t,n,i)}function $e(r,e,t,n,i,s="body",a=_t,o=1/0,l=!1){r.save(),r.font=(s==="title"?"700 ":s==="index"?"600 ":"400 ")+i+"px "+Cw[s],r.letterSpacing=i*{title:-.053,body:-.022,book:-.025,index:0}[s]+"px",r.fontKerning="normal",r.fillStyle=a,r.translate(t,n);const c=r.measureText(e).width;c>o&&r.scale(o/c,1),r.fillText(e,l?-c:0,0),r.restore()}function Wa(r,e,t,n,i,s,a="body",o=_t,l=1/0){e.forEach((c,u)=>$e(r,c,t,n+s*u,i,a,o,l))}function yf(r,e,t,n,i,s=Tt){r.save(),r.translate(e,t),r.scale(n/1e3,i/240),r.fillStyle=s;const a=["M0 3H62V185H145V237H0Z","M141 120Q141 0 236 0Q331 0 331 120Q331 240 236 240Q141 240 141 120Z M205 120C205 175 209 193 236 193C262 193 267 175 267 120C267 65 262 47 236 47C209 47 205 65 205 120Z","M340 3H438Q516 3 516 63Q516 101 482 113Q524 124 524 168Q524 237 445 237H340Z M402 48V94H427Q455 94 455 71Q455 48 428 48Z M402 138V192H431Q461 192 461 165Q461 138 431 138Z","M532 3H707V48L605 186H707V237H526V192L628 54H532Z","M717 3H779V237H717Z","M793 3H855V96L921 3H994L912 109L1000 237H923L872 157L855 179V237H793Z"];for(const o of a)r.fill(new Path2D(o),"evenodd");r.restore()}function kr(r,e,t,n,i,s,a,o=.5,l=.5,c=1){const u=nw[t],h=e.get(u?"studies":t)??e.get("/private-collection/assets/dossier/"+t+".jpg");if(!h)return;const f=h.naturalWidth/(u?2:1),d=h.naturalHeight/(u?2:1),m=Math.min((f-6)/s,(d-6)/a)/c,_=(u?.x??0)*f+3+(f-6-s*m)*o,p=(u?.y??0)*d+3+(d-6-a*m)*l;r.drawImage(h,_,p,s*m,a*m,n,i,s,a)}const lh=461,ch=89;function Rw(r,e){if(r<.05||r>.95)return-1;const t=1+Math.floor((e*1050-lh)/ch);return t>0&&t<cn.length?t:-1}function Pw(r,e){nn(r,0,0,800,412,_t),kr(r,e,"lumen",0,0,800,283,.5,.38,1.17),nn(r,0,398,800,14,Tt),$e(r,"Private Collection",41,371,77,"title",mn,676),$e(r,"Index",749,363,29,"body",mn,81,!0);for(let t=1;t<cn.length;t++){const n=lh+(t-1)*ch;nn(r,48,n,704,t===1?3:1.6,t===1?_t:Fg),$e(r,cn[t].code,48,n+56,29,"index",Tt),$e(r,cn[t].title,166,n+60,50,"body",t===cn.length-1?Tt:_t),$e(r,"→",751,n+58,51,"body",Tt,76,!0)}nn(r,48,lh+6*ch,704,3)}function Lw(r,e,t){switch(t+1){case 0:Pw(r,e);break;case 1:{kr(r,e,"record",0,0,800,1050,.43,.48,1.08),r.save(),r.translate(314,712),r.rotate(-.085);const n=(i,s,a=0)=>{r.beginPath(),r.arc(0,0,i,0,Math.PI*2),a?(r.lineWidth=a,r.strokeStyle=s,r.stroke()):(r.fillStyle=s,r.fill())};n(257,"#110e0c65"),n(251,mn),n(239,Tt,2.4),n(232,Tt,1.3),$e(r,"On repeat",-163,-69,76,"title",_t,326),nn(r,-192,-41,384,2,_t),$e(r,"33⅓",-190,10,26,"index",Tt),$e(r,"RPM",191,10,26,"index",Tt,76,!0),n(21,_t,1.4),n(12,_t),nn(r,-192,38,384,2,_t),bs.forEach(({artist:i,year:s},a)=>{const o=77+35*a;$e(r,i,-128,o,32,"body",_t,177),$e(r,String(s),128,o,25,"index",Tt,70,!0)}),r.restore();break}case 2:{nn(r,0,0,800,1050,_t),$e(r,"Cinema",52,69,34,"body",mn),$e(r,"03",748,69,29,"index",mn,60,!0),kr(r,e,"road",49,109,702,314,.65,.73,1.12),kr(r,e,"road",49,440,702,241,.7,.68,2.1),$e(r,"Twin Peaks",45,792,97,"book",mn),Wa(r,["A stretch of road can feel like a warning.","Take away the sound and the same shot","tells a different story."],52,872,35,44,"body",mn,692);break}case 3:{kr(r,e,"tree",0,0,800,775,.54,.56),nn(r,0,775,800,11,Tt),$e(r,"Distance",42,893,97,"title"),Wa(r,["How far would you walk","to see what’s over the hill?"],317,951,37,41,"book",_t,435);break}case 4:{kr(r,e,"runway",0,0,532,793,.5,.5),r.save(),r.translate(567,48),r.rotate(Math.PI/2),$e(r,"Vivienne Westwood",0,0,96,"book",Tt,683),$e(r,"ANGLOMANIA    /    FW 1993–94",4,-134,31,"index",_t,665),r.restore(),nn(r,43,842,711,3),$e(r,"Paris",44,927,67,"title"),$e(r,"Runway  /  Look 04",748,923,32,"index",Tt,427,!0),$e(r,"Photo: Condé Nast Archive",47,994,30,"body",_t,695);break}case 5:{$e(r,"UNFORM",37,177,177,"title",_t,718),kr(r,e,"casting",0,229,800,625,.5,.5),$e(r,"The Nature of Form",45,936,47,"book"),$e(r,"2026",750,936,31,"body",Tt,227,!0);break}case 6:nn(r,0,0,800,1050,Tt),$e(r,"Private Collection",50,85,40,"title",mn),nn(r,50,113,700,2,mn),Wa(r,["The execution","of an idea must","live up to its","ambition."],44,334,101,105,"book",mn,705),yf(r,50,887,323,89,mn),$e(r,"07",747,975,34,"index",mn,80,!0)}}function Fr(r,e,t){const n=cn[e].code;nn(r,1063,40+e*195,57,104,Tt),r.save(),r.translate(1079,62+e*195),r.rotate(Math.PI/2),$e(r,n,0,0,34,"index",mn),r.restore(),nn(r,60,1349,984,2,Fg),$e(r,t,60,1415,36,"body",_t,712),e>0&&e<6&&yf(r,910,1380,134,37,_t)}function Iw(r,e){switch(e){case 0:{yf(r,55,61,980,301),nn(r,60,399,976,3),$e(r,"Creative Developer, Designer & Digital Artist",59,468,49,"body",_t,977),Wa(r,["I build websites you can explore like a room."],60,1302,52,55,"book",_t,978),Fr(r,e,"Move a print or tap to explore");break}case 1:{$e(r,"Records",53,206,191,"title",_t,742),r.save(),r.lineWidth=7,r.strokeStyle=Tt;for(const t of[870,952])r.beginPath(),r.arc(t,139,67,0,Math.PI*2),r.stroke();r.restore(),nn(r,60,246,984,4),Fr(r,e,"Tap a sleeve · Flip for Spotify");break}case 2:{$e(r,"After dark",50,211,198,"book",_t,787),$e(r,"Cinema",1040,206,39,"body",Tt,175,!0),Fr(r,e,"Film posters");break}case 3:{$e(r,"Game",53,172,174,"title"),$e(r,"worlds",324,303,174,"title",Tt),Fr(r,e,"Spaces you can play through");break}case 4:{$e(r,"Studio",55,186,159,"title"),$e(r,"notes",541,183,166,"book",Tt,450),Fr(r,e,"Silhouette, architecture, scale and colour");break}case 5:{$e(r,"Selected works",51,195,153,"title",_t,985),nn(r,60,243,984,4),Fr(r,e,"Choose a print to visit the work");break}case 6:$e(r,"Get in touch",49,205,186,"title",_t,987),Wa(r,["I’m open to commercial projects","and experimental collaborations."],62,1197,56,65,"book",_t,975),Fr(r,e,"GitHub, Gmail & Telegram")}}function Dw(r,e){const{width:t,height:n,print:i}=e,s=i.title;if(i.link==="/#contact"){nn(r,0,n-127,t,127,Tt),$e(r,"Contact",29,n-32,78,"title",mn),$e(r,"→",t-26,n-28,96,"body",mn,132,!0);return}const a={LUMEN:"Interactive atlas","BAD SIGNAL":"Type lab",UNFORM:"The Nature of Form","Private Collection":"Spatial portfolio"};a[s]?($e(r,s,15,n-48,37,"title",_t,t-85),$e(r,a[s],15,n-14,29,"body",Tt,t-70),$e(r,"↗",t-18,n-36,47,"body",Tt,52,!0)):i.record?($e(r,s,13,n-14,29,"title",_t,t*.47),$e(r,i.artist,t-45,n-14,26,"body",Tt,t*.35,!0),$e(r,"▶",t-13,n-14,22,"body",Tt,30,!0)):$e(r,s,13,n-14,27,"body",_t,t-26)}const Nw="#191916",Uw="#8b8374",Fw="#7d382d",uh=1120,hh=1470;function Ow(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Mf(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d",{alpha:!1})}function zl(r,e,t,n,i=!1){const s=Mf(r,e),a=Ow(n),o=s.createImageData(r,e);for(let l=0;l<e;l++)for(let c=0;c<r;c++){const u=Math.min(c,l,r-c-1,e-l-1),h=Math.max(0,1-u/(i?15:7))*(i?14:-14),f=(a()-.5)*(i?21:10)+Math.sin(c*.024+l*.08)*1.4,d=(l*r+c)*4;for(let m=0;m<3;m++)o.data[d+m]=t[m]+f+h;o.data[d+3]=255}s.putImageData(o,0,0),s.strokeStyle=i?"#392c201d":"#54463011",s.lineWidth=.75,s.beginPath();for(let l=0;l<(i?6e3:1600);l++){const c=a()*r,u=a()*e;s.moveTo(c,u),s.lineTo(c+(a()-.5)*8,u+1+a()*4)}return s.stroke(),s}function Vc(r,e,t,n,i=Uw){r.fillStyle=i,r.fillRect(e,t,n,1.4)}function wa(r,e,t,n,i,s="mono",a=Nw){r.fillStyle=a,r.font=s==="mono"?"600 "+i+'px "Collection Mono", monospace':s==="serif"?i+"px Georgia, serif":(s==="display"?"600 ":"400 ")+i+'px "Helvetica Neue",Arial,sans-serif',r.fontKerning="normal",r.letterSpacing=s==="display"?-i*.036+"px":"0px",r.fillText(e,t,n)}function Bw(r,e){const t=Mf(r.width*2,r.height*2);t.scale(2,2),t.fillStyle="#fffbef",t.fillRect(0,0,r.width,r.height);const n=e.get(r.print.src),i=r.width-18,s=r.print.link,o=s?.startsWith("/")&&s!=="/#contact"&&n?Math.round(i*n.height/n.width):r.height-(s==="/#contact"?136:57);if(n){const l=Math.min(n.width/i,n.height/o);r.print.src.includes("/dossier/")&&!r.print.src.includes("covers/")&&!r.print.src.includes("monet")&&(t.filter="brightness(1.05)"),t.drawImage(n,(n.width-i*l)/2,(n.height-o*l)/2,i*l,o*l,9,9,i,o),t.filter="none"}return Dw(t,r),{image:t.canvas,window:[9/r.width,1-(9+o)/r.height,1-9/r.width,1-9/r.height]}}function Gc(r,e){const t=[[245,241,222],[240,240,230],[249,239,214],[243,240,226],[236,241,229],[247,241,222],[249,241,224]][r],n=Mf(uh,hh);return n.drawImage(e,0,0),n.globalCompositeOperation="multiply",n.fillStyle="rgb("+t.join(",")+")",n.fillRect(0,0,uh,hh),n.globalCompositeOperation="source-over",Iw(n,r),n}function el(r,e){const t=zl(800,1050,[240,235,215],78+r);return Lw(t,e,r),t}function kw(){const r=zl(960,600,[218,203,170],5);return Vc(r,51,46,858),wa(r,Ma[0],50,108,33),wa(r,Ma[1],47,231,96,"display"),Vc(r,51,263,858),wa(r,Ma[2],51,333,39),wa(r,Ma[3],51,394,28),wa(r,Ma[4],51,515,30,"mono",Fw),Vc(r,51,550,858),r}function zw(){return zl(960,1260,[137,111,76],18,!0).canvas}async function Vw(r){const e=new Map,t=new Map([["studies","/private-collection/assets/dossier/studies.png"],["runway","/private-collection/assets/dossier/westwood-04.jpg"],["casting","/private-collection/assets/dossier/unform-final.jpg"]]);for(const{print:_}of fi.flat())t.set(_.src,_.src);await Promise.all([...t].map(async([_,p])=>{const g=new Image;g.src=p;try{await g.decode(),e.set(_,g)}catch{}}).concat([document.fonts.load('600 24px "Collection Mono"').then(()=>{},()=>{})]));function n(_){const p=new Tr(_);return p.colorSpace=wt,p.anisotropy=r,p}const i=fi.map(_=>_.map(p=>{const g=Bw(p,e),v=n(g.image);return v.userData.window=g.window,v})),s=zl(uh,hh,[250,250,250],30).canvas,a=ww(),o=cn.map((_,p)=>n(el(p,e).canvas)),l=n(el(-1,e).canvas),c=[],u=new Set,h=new Set;function f(_){if(c[_]&&!u.delete(_))return;const p=Gc(_,s),g=new ah,v=new ah,x=a.entries(_),y=x.some(T=>T.x<0),w=y||h.has(_)?el(_-1,e):null;y?h.add(_):h.delete(_);for(const{slot:T,x:A,y:M,angle:b}of x){const U=fi[_][T],R=A<0?w:p;if(R.save(),A<0&&(_===0?(R.scale(800*.166/(.145*1120),1050*.221/(.2*1470)),R.translate(1120*(.102+.145/2+.01)/.166,1470*(.1+.002-.221/2)/.221)):(R.scale(800/1120,1050/1470),R.translate(1120,0))),A<0&&_){const z=.166+(_%3-1)*8e-4,q=.166+((_-1)%3-1)*8e-4-oh(_-1),V=-(mw(_-1,A*z)-oh(_-1))/q;R.translate(V*1120,M*1470),R.scale(z/q,1)}else R.translate(A*1120,M*1470);R.rotate(b),(A<0?v:g).add(R,U,i[_][T].userData.window),R.shadowColor="#36241466",R.shadowBlur=10,R.shadowOffsetY=4,R.drawImage(i[_][T].image,-U.width/2,-U.height/2,U.width,U.height),R.restore()}if(c[_]?(c[_].image=p.canvas,c[_].needsUpdate=!0):c[_]=n(p.canvas),c[_].userData.press=g,w){const T=_?o[_-1]:l;T.userData.press=v,T.image=w.canvas,T.needsUpdate=!0}}cn.forEach((_,p)=>f(p));const d=n(Gc(0,s).canvas);let m=0;return{fronts:c,cards:i,blank:d,layout:a,composite:f,dirty:u,backs:o,contents:l,backing(_){return m!==_&&(d.image=Gc(_,s).canvas,d.needsUpdate=!0,m=_),d},clearLeft(_){if(!h.has(_))return;const p=_?o[_-1]:l;delete p.userData.press,p.image=el(_-1,e).canvas,p.needsUpdate=!0,u.add(_)}}}const Pp={open:[["bookOpen",.48,.01,.88]],close:[["bookClose",.095,.035,.9]],slide:[["cardShove1",.33,.094,.72],["cardShove2",.34,0,.76]],turn:[["bookFlip1",.31,.242,.96],["bookFlip2",.62,.02,.94],["bookFlip3",.38,.014,.85]],land:[["cardPlace2",.16,.027,1.04],["cardPlace1",.14,.08,1.08]],card:[["cardSlide1",.17,.12,1.15],["cardSlide3",.16,.02,1.14],["cardSlide5",.24,.04,1.08]],drop:[["cardPlace1",.24,.08,1],["cardPlace2",.26,.027,.96]]};function Gw(){let r;const e=new Map,t=new Map,n=new Set,i=new AbortController;let s=-1/0;function a(o,l){const c=e.get(l);if(c)return c;const u=fetch("/private-collection/assets/dossier/foley/"+l+".ogg",{signal:i.signal}).then(async h=>h.ok?o.decodeAudioData(await h.arrayBuffer()):null).catch(()=>null);return e.set(l,u),u}return{unlock(){try{if(!r){r=new AudioContext;for(const[o]of Object.values(Pp).flat())a(r,o)}r.state==="suspended"&&r.resume().catch(()=>{})}catch{}},play(o,l=1){const c=r;if(!c||c.state==="closed")return;const u=performance.now();if(o==="turn"){if(u-s<270)return;s=u}const h=Pp[o],f=((t.get(o)??-1)+1)%h.length;t.set(o,f);const[d,m,_,p]=h[f];a(c,d).then(g=>{if(!g||c.state!=="running"||i.signal.aborted||performance.now()-u>160||n.size>=5)return;const v=c.createBufferSource(),x=c.createGain();v.buffer=g;const y=Math.max(.7,Math.min(l,1.3));v.playbackRate.value=p*(.98+Math.random()*.04)*(o==="turn"?Math.sqrt(y):1);const w=c.currentTime;x.gain.setValueAtTime(0,w),x.gain.linearRampToValueAtTime(m*y,w+.005),v.connect(x).connect(c.destination),n.add(v),v.onended=()=>{n.delete(v),v.disconnect(),x.disconnect()},v.start(w,_)})},dispose(){i.abort();for(const o of n)o.stop();e.clear(),r&&r.close().catch(()=>{})}}}function Hw(r,e,t,n,i,s,a,o){const l=document.createElement("canvas");l.width=l.height=256;const c=l.getContext("2d");c.shadowColor="#221208",c.fillStyle="#221208",c.shadowBlur=12,c.fillRect(15,15,226,226);const u=new Tr(l);u.colorSpace=wt;const h=new Qn(1,1).rotateX(-Math.PI/2),f=new wr(1,31e-5,1),d=f.groups.filter(D=>D.materialIndex!==2&&D.materialIndex!==3),m=f.index.array;f.setIndex(d.flatMap(D=>Array.from(m.slice(D.start,D.start+D.count)))),f.clearGroups();const _=new Et({color:14405041,roughness:.89,bumpMap:s,bumpScale:12e-5,roughnessMap:s}),p=Array.from({length:Math.max(...fi.map(D=>D.length))},()=>{const{material:D,load:K,flex:re}=cw(s,o),le=new Je(h,D),H=new Je(f,_);H.position.y=-155e-6,le.add(H);const ne=new Je(h,new Ti({map:u,transparent:!0,opacity:.32,depthWrite:!1}));return le.add(ne),le.castShadow=le.receiveShadow=!0,{mesh:le,cast:ne,load:K,flex:re,aim:new de}});let g=-1,v;const x=[],y=new $h,w=new Gi(new N(0,1,0)),T=new N,A=new de,M=new de,b=Ye.clamp;let U;function R(){for(const D of p)D.aim.set(0,0)}function F(D,K){const{cast:re}=p[D],le=1.13+K*.09;re.scale.set(le,1,le),re.position.set(.006+K*.025,-41e-5-K*.004,.009+K*.048),re.material.opacity=.33-.19*K}function z(D){const{mesh:K}=p[D],re=K.position.x<0,le=K.position.x;return{y:(re?g?dw(g-1,le):.0051+.06*le:0)+55e-5+x.indexOf(D)*52e-5,tilt:re?.06:0}}function q(){for(const D of x){const{mesh:K}=p[D],{y:re,tilt:le}=z(D);K.position.y=re,K.rotation.set(0,K.rotation.y,le,"ZXY"),F(D,0),K.updateMatrixWorld()}t()}function V(){U?.progress(1),U=void 0}function O(){const{w:D,l:K}=r[g];e.layout.update(g,x.map(re=>{const le=p[re].mesh;return{slot:re,x:le.position.x/D,y:le.position.z/K+.5,angle:-le.rotation.y}})),e.dirty.add(g)}function k(){if(!(g<0)){V(),e.composite(g),r[g].paper.map=e.fronts[g],R();for(const{mesh:D,flex:K}of p)D.visible=!0,D.removeFromParent(),K.set(0,0);g=-1,v=void 0,x.length=0,t()}}function J(D){k(),g=D;const K=r[D];e.clearLeft(D),K.paper.map=e.backing(D);for(const{slot:re,x:le,y:H,angle:ne}of e.layout.entries(D)){const $=fi[D][re],{mesh:ge}=p[re];p[re].load($.print,e.cards[D][re]);const Se=$.print.record||$.print.link==="/#contact"?1.33:$.print.link==="/"?1.18:.86;ge.children[0].scale.y=Se,ge.children[0].position.y=-Se*155e-6,ge.scale.set($.width/1120*K.w,1,$.height/1470*K.l),ge.position.set(le*K.w,0,(H-.5)*K.l),ge.rotation.set(0,-ne,0,"ZXY"),K.group.add(ge),x.push(re)}q()}function X(D,K,re){const le=re.getBoundingClientRect();A.set(2*(D.clientX-le.left)/le.width-1,1-2*(D.clientY-le.top)/le.height),y.setFromCamera(A,K);const H=y.intersectObjects(x.map($=>p[$].mesh),!1)[0],ne=H?p.findIndex($=>$.mesh===H.object):-1;if(R(),!a&&!v&&D.type==="pointermove"&&D.pointerType==="mouse")for(const $ of x){const{mesh:ge,aim:Se}=p[$];ge.getWorldPosition(T).project(K);const Me=A.x-T.x,ye=A.y-T.y;Se.set(.13*Math.tanh(3*Me),.13*Math.tanh(2.5*ye)),$===ne&&H?.uv&&Se.lerp(M.set((H.uv.x-.5)*.32,(H.uv.y-.5)*.32),.58)}return ne}function Q(){return w.constant=-r[g].group.getWorldPosition(T).y-.012,y.ray.intersectPlane(w,T),r[g].group.worldToLocal(T)}function se(D){const K=p[D].mesh,{w:re,l:le}=r[g],H=K.position.clone(),{x:ne,y:$,z:ge}=K.rotation,Se=Math.abs(Math.cos($)),Me=Math.abs(Math.sin($)),ye=(Se*K.scale.x+Me*K.scale.z)/2+8e-4,Le=(Se*K.scale.z+Me*K.scale.x)/2+8e-4,ue=H.x<0,he=ue?b(H.x,(g?pw(g-1,r[g-1].w):-.183)+ye,(g?-.001:-.041)-ye):b(H.x,ye,re-ye),fe=ue&&!g?.096:le/2,xe=b(H.z,-fe+Le,fe-Le);K.position.set(he,0,xe);const E=z(D);O();const ae={p:0};function ie(){const ee=ae.p;K.position.set(Ye.lerp(H.x,he,ee),Ye.lerp(H.y,E.y,ee),Ye.lerp(H.z,xe,ee)),K.rotation.set(ne*(1-ee),$,Ye.lerp(ge,E.tilt,ee),"ZXY"),F(D,1-ee),t()}if(a){q();return}ie(),U=qn.to(ae,{p:1,duration:.235,ease:"power2.out",onUpdate:ie,onComplete:()=>{q(),U=void 0}})}return{pack:k,unpack:J,rest:R,follow(D,K){if(g<0||a)return;K&&R();const re=1-Math.exp(-D*17);for(const{flex:le,aim:H}of p)le.lerp(H,re)},taken(D){p.forEach(({mesh:K},re)=>{K.visible=re!==D}),t()},origin(D,K,re){const le=p[D]?.mesh;if(!le?.parent)return;const H=re.getBoundingClientRect(),ne=le.localToWorld(new N(-.5,0,0)).project(K),$=le.localToWorld(new N(.5,0,0)).project(K),ge=le.localToWorld(new N(0,0,-.5)).project(K),Se=le.localToWorld(new N(0,0,.5)).project(K),Me=Math.hypot((Se.x-ge.x)*H.width,(Se.y-ge.y)*H.height)/2,ye=($.x-ne.x)*H.width/2,Le=(ne.y-$.y)*H.height/2;return{x:H.x+H.width*(.5+(ne.x+$.x)/4),y:H.y+H.height*(.5-(ne.y+$.y)/4),height:Me,width:Math.hypot(ye,Le),angle:Math.atan2(Le,ye)}},restore(){if(g<0||v)return;const D=g;V(),e.layout.reset(D),e.dirty.add(D),J(D),i()},get held(){return!!v},down(D,K,re){if(g<0)return!1;if(v)return!0;V();const le=X(D,K,re);if(le<0)return!1;const H=p[le].mesh;return v={pointer:D.pointerId,slot:le,x:D.clientX,y:D.clientY,offset:H.position.clone().sub(Q()),angle:H.rotation.y,moved:!1},re.setPointerCapture(D.pointerId),re.style.cursor="grabbing",!0},move(D,K,re){if(g<0)return!1;const le=X(D,K,re);if(!v)return le>=0;if(D.pointerId!==v.pointer)return!0;const H=D.clientX-v.x,ne=D.clientY-v.y;if(!v.moved&&Math.hypot(H,ne)<6)return!0;v.moved||(x.splice(x.indexOf(v.slot),1),x.push(v.slot),v.moved=!0,q(),i());const $=p[v.slot].mesh,ge=Q().add(v.offset),Se=K.aspect<1.2?$.scale.x*.24:-.165+$.scale.x*.22,Me=b(ge.x,Se,.17-$.scale.x*.26),ye=b(ge.z,-.113+$.scale.z*.3,.113-$.scale.z*.3),Le=a?0:b((ye-$.position.z)*-8,-.073,.073),ue=a?0:b((Me-$.position.x)*7,-.064,.064),he=1-Ye.smoothstep(Me,0,$.scale.x*.75),fe=a?1:Ye.smoothstep(Math.hypot(H,ne),4,36);return $.position.set(Me,Ye.lerp(.003,.011+he*.012,fe),ye),$.rotation.set(Le,b(v.angle+b(H/1450,-.14,.14),-.42,.42),ue,"ZXY"),F(v.slot,fe),t(),!0},release(D,K){if(!v||D.pointerId!==v.pointer)return!1;const{slot:re,moved:le}=v;return v=void 0,le?(se(re),i("drop")):K||n(re),!0},dispose(){k();for(const{mesh:D,cast:K}of p)D.material.dispose(),K.material.dispose();h.dispose(),f.dispose(),_.dispose(),u.dispose();for(const D of e.cards.flat())D.dispose();e.blank.dispose()}}}const tl=.186,Hc=.246,or=.166,Ms=.221,Lp=.00725,Wc=.01,lr=Ye.clamp,Ip=Ye.smoothstep;async function Ww(r,e,t,n,i){const s=await Vw(e),a=Gw(),o=new Kn;o.name="PC–001 / physical dossier",o.visible=!1,r.add(o);const l=(E,ae=!1)=>{const ie=new Tr(E);return ae&&(ie.colorSpace=wt),ie.anisotropy=e,ie},c=Sw(zw(),e),{grain:u,cardboard:h,edge:f,bookcloth:d,stock:m,nickel:_}=c,p=l(kw().canvas,!0);function g(E,ae=di){const ie=E===p?"cover":E===s.contents?"slip":"leaf",ee=Tw(E,u,ae,ie);return ie!=="cover"&&uw(ee,c.fibre,i),ee}function v(E,ae,ie,ee,ce,P,S,B){const j=new Je(new wr(ae,ie,ee),B);return j.position.set(ce,P,S),j.castShadow=j.receiveShadow=!0,E.add(j),j}function x(E,ae,ie,ee,ce,P,S,B=!1){const j=new Je(new Qn(ae,ie),g(S));return j.geometry.rotateX(B?Math.PI/2:-Math.PI/2),B&&j.geometry.rotateY(Math.PI),j.position.set(ee,ce,P),j.receiveShadow=!0,E.add(j),j}function y(E,ae){const ie=tl,ee=Hc,ce=.0038,P=new pm;P.moveTo(0,ce),P.lineTo(0,ee-ce),P.quadraticCurveTo(0,ee,ce,ee),P.lineTo(ie-ce,ee),P.quadraticCurveTo(ie,ee,ie,ee-ce),P.lineTo(ie,ce),P.quadraticCurveTo(ie,0,ie-ce,0),P.lineTo(ce,0),P.quadraticCurveTo(0,0,0,ce);const S=new Vh(P,{depth:.0025,bevelEnabled:!0,bevelSegments:2,bevelThickness:5e-4,bevelSize:55e-5,curveSegments:5}),B=S.attributes.uv,j=S.attributes.position;for(let Z=0;Z<B.count;Z++)B.setXY(Z,j.getX(Z)/ie,j.getY(Z)/ee);S.translate(0,-ee/2,0).rotateX(-Math.PI/2);const te=new Je(S,[h,f]);te.position.y=ae,te.castShadow=te.receiveShadow=!0,E.add(te)}y(o,7e-4);const w=[f,f,h,h,f,f];v(o,.007,.0102,Hc+.001,-.0027,.0056,0,d),v(o,.014,.0038,.092,tl+.005,.0023,-.069,w);for(let E=0;E<3;E++){const ae=v(o,or+.003,65e-5,Ms+.007,Wc+or/2+E*8e-4,.0048+E*72e-5,.001-E*.001,m);ae.rotation.y=.005-E*.005}const T=new Kn,A=Lp+cn.length*Ha+.0028;T.position.y=A,o.add(T),y(T,55e-5);const M=bw(o,d,A,Hc-.003);M(0);const b=x(T,.145,.2,.102,-7e-4,-.002,s.contents,!0);b.rotation.y=.014;const U=x(T,.135,.083,.101,.00376,-.044,p);U.rotation.y=-.018;const R=Lp+cn.length*Ha,F=Wc-55e-5;v(o,.01,48e-5,Ms,.0045,R+38e-5,0,d),v(o,75e-5,35e-5,Ms-5e-4,F-3e-4,R+56e-5,0,_);const z=new Et({color:4798249,roughness:.89});for(const E of[-.07,.071]){v(o,.009,32e-5,.016,.00468,R+78e-5,E,z),v(o,.0088,44e-5,.0154,.00468,R+.00103,E,_);for(const[ae,ie,ee,ce]of[[.00358,17e-5,.0013,z],[.00335,27e-5,.00147,_],[.00248,23e-5,.00171,_]]){const P=new Je(new Pl(ae-13e-5,ae,ie,28),ce);P.position.set(.00464,R+ee,E),P.castShadow=P.receiveShadow=!0,o.add(P)}v(o,.00376,5e-5,49e-5,.00464,R+.00184,E,z).rotation.y=E>0?-.47:.32}const q=t?30:48,V=q+(t?27:46),O=t?6:11,k=[...Array.from({length:V+1},(E,ae)=>ae),...Array.from({length:O},(E,ae)=>(ae+1)*(V+1)+V),...Array.from({length:V},(E,ae)=>O*(V+1)+V-1-ae)],J=cn.map((E,ae)=>{const ie=or+(ae%3-1)*8e-4,ee=Ms+(ae%4-2)*7e-4,ce=new Qn(ie,ee,V,O).rotateX(-Math.PI/2).translate(ie/2,0,0),P=gw(ie,q,V-q),S=ce.attributes.uv;for(let Ve=0;Ve<S.count;Ve++)S.setX(Ve,P[Ve%(V+1)]/ie);const B=s.backs[ae];B.repeat.x=-ie/(ie-oh(ae)),B.offset.x=-B.repeat.x;const j=g(s.fronts[ae]);j.shadowSide=Xt;const te=new Je(ce,j),Z=new Je(ce,g(B,rn)),De=new Qn(1,1,1,k.length-1),me=new Je(De,m);me.frustumCulled=!1,te.castShadow=!0,te.receiveShadow=Z.receiveShadow=!0,te.frustumCulled=Z.frustumCulled=!1;const Be=new Kn;return Be.add(te,Z,me),Be.position.set(Wc,R-ae*Ha,(ae%3-1)*44e-5),v(Be,.01,23e-5,ee,-.005,0,0,m),o.add(Be),{group:Be,geometry:ce,w:ie,l:ee,paper:j,rimGeometry:De,dist:P}});let X=0,Q=0,se,D,K=E=>{},re=()=>{},le=()=>{};const H=Hw(J,s,()=>re(),E=>le(E),(E="card")=>a.play(E),c.fibre,n,i),ne=new Float32Array(J.length);function $(E,ae,ie=0){const ee=J[E],ce=ee.geometry.attributes.position;ne[E]=ae,_w(ce.array,ee.dist,O,ee.l,E,ae,ie),ce.needsUpdate=!0,ee.geometry.computeVertexNormals();const P=ee.rimGeometry.attributes.position,S=ee.geometry.attributes.normal;for(let B=0;B<k.length;B++){const j=k[B];for(let te=0;te<2;te++){const Z=(te-.5)*23e-5;P.setXYZ(B*2+te,ce.getX(j)+Z*S.getX(j),ce.getY(j)+Z*S.getY(j),ce.getZ(j)+Z*S.getZ(j))}}P.needsUpdate=!0,ee.rimGeometry.computeVertexNormals()}function ge(){H.pack(),D?.kill(),D=void 0,se=void 0,X=Q=0;for(let E=0;E<J.length;E++)$(E,0);K(X)}function Se(E){if(se||X+E<0||X+E>=J.length)return!1;H.pack();const ae=E>0?0:1;return se={leaf:E>0?X:X-1,step:E,motion:{p:ae},from:ae},!0}function Me(E,ae=1){const ie=se;if(!ie)return;D?.kill(),ie.committing=E;const ee=E?1-ie.from:ie.from,ce=Math.abs(ee-ie.motion.p),P=n?.08:lr((.36+.44*ce)/Math.sqrt(ae*Math.max(1,Math.abs(Q-X))),.23,.81);ce>.16&&a.play("turn",ae),D=qn.to(ie.motion,{p:ee,duration:P,ease:E?"power2.inOut":"power2.out",onUpdate:()=>{const S=D?.progress()??0,B=n?0:Math.sin(S*22)*Ip(S,.35,.7)*Math.exp(-5*Math.max(0,S-.65))*.096;$(ie.leaf,ie.motion.p,B),re()},onComplete:()=>{$(ie.leaf,ee),re(),se=void 0,D=void 0,E&&(X+=ie.step,K(X),a.play("land",ae)),ye(),se||H.unpack(X)}})}function ye(){if(se){const E=(Q-X)*se.step>0;D&&se.committing!==E&&Me(E,1.35);return}Q!==X&&Se(Math.sign(Q-X))&&Me(!0)}const Le=new $h,ue=new de,he=new N,fe=new Gi(new N(0,1,0),-A);function xe(E,ae,ie,ee){const ce=ie.getBoundingClientRect();return ue.set((E-ce.x)/ce.width*2-1,1-(ae-ce.y)/ce.height*2),Le.setFromCamera(ue,ee),Le.ray.intersectPlane(fe,he)?o.worldToLocal(he):void 0}return{foley:a,fibre:c.fibre,async prime(E,ae){const ie=[...c.maps,p,s.contents,s.blank,...s.fronts,...s.backs,...s.cards[0]];for(let ee=0;ee<ie.length;ee++)E.initTexture(ie[ee]),ee%5===4&&await ae()},bind(E,ae,ie){K=E,re=ae,le=ie},reveal(){H.unpack(X)},restoreLayout:H.restore,printOrigin:H.origin,takePrint:H.taken,follow:H.follow,jump(E){H.held||(Q=lr(E,0,J.length-1),ye())},reset:ge,place(E,ae){o.visible=E>.001,o.position.set(-.087+.021*E,7e-4,.86-.482*E),o.rotation.y=.091-.067*E,T.rotation.z=es*ae,M(T.rotation.z),re()},view(E){const ae=Ip(1.37-E,0,.62),ie=new N(-.065+.09*ae,.009,.38),ee=Math.max(.695,.49/E);return{focus:ie,eye:ie.clone().add(new N(-.007+.008*ae,ee,.142-.073*ae))}},request(E){a.unlock(),!H.held&&(se&&!D||(Q=lr(Q+E,0,J.length-1),ye()))},connect(E,ae,ie){let ee;function ce(){if(X!==0||se)return-1;const S=Le.intersectObject(b,!1)[0]?.uv;return S?Rw(S.x,1-S.y):-1}E.addEventListener("touchstart",S=>{H.held&&S.cancelable&&S.preventDefault()},{passive:!1}),E.addEventListener("pointerdown",S=>{if(!ie()||ee||S.button!==0)return;if(H.down(S,ae,E)){a.unlock();return}const B=xe(S.clientX,S.clientY,E,ae);if(!B||Math.abs(B.z)>Ms*.58||B.x<-or-.02||B.x>tl+.02)return;const j=E.getBoundingClientRect(),te=or/(2*ae.position.y*Math.tan(Ye.degToRad(ae.fov/2))*ae.aspect)*j.width;ee={id:S.pointerId,x:S.clientX,y:S.clientY,last:S.clientX,time:S.timeStamp,velocity:0,step:0,start:0,queued:!1,span:Math.max(100,te*.8),press:B.x>or*.68?1:B.x<-or*.55?-1:0},a.unlock(),E.setPointerCapture(S.pointerId)}),E.addEventListener("pointermove",S=>{if(!ie())return;if(!ee&&H.move(S,ae,E)){E.style.cursor=H.held?"grabbing":X===cn.length-1?"pointer":"grab";return}if(!ee||ee.id!==S.pointerId){const Z=xe(S.clientX,S.clientY,E,ae);if(ce()>0){E.style.cursor="pointer";return}E.style.cursor=Z&&Math.abs(Z.z)<Ms*.58&&Z.x>=-or&&Z.x<=tl?"grab":"";return}const B=S.clientX-ee.x,j=S.clientY-ee.y;if(!ee.step&&Math.abs(B)>7&&Math.abs(B)>Math.abs(j)*.8){const Z=B<0?1:-1;se&&D&&Z===(se.committing?se.step:-se.step)?(ee.step=Z,ee.queued=!0):se&&D?(D.kill(),D=void 0,ee.step=Z,ee.start=se.motion.p):Se(Z)&&se&&(ee.step=Z,ee.start=se.motion.p,a.play("turn",.65))}const te=S.timeStamp-ee.time;if(te>0&&(ee.velocity=Ye.lerp(ee.velocity,(S.clientX-ee.last)/te,.55),ee.last=S.clientX,ee.time=S.timeStamp),se&&ee.step&&!ee.queued){se.motion.p=lr(ee.start-B/ee.span,0,1);const Z=n?0:lr(ee.velocity,-1.7,1.7)*.046;$(se.leaf,se.motion.p,Z),re(),E.style.cursor="grabbing"}});function P(S,B){if(H.release(S,B)){E.style.cursor="";return}if(ee?.id!==S.pointerId)return;const j=ee;if(ee=void 0,!ie())return;E.style.cursor="";const te=S.clientX-j.x;if(!B&&!j.step&&Math.hypot(te,S.clientY-j.y)<9){xe(S.clientX,S.clientY,E,ae);const Z=ce();if(Z>=0){Q=Z,ye();return}}if(j.queued)!B&&-te*j.step>28&&(Q=lr(Q+j.step,0,J.length-1),ye());else if(se&&j.step){const Z=S.timeStamp-j.time<100?-j.velocity*se.step:0,De=Math.abs(se.motion.p-se.from),me=!B&&(De>.36&&Z>-.31||De>.077&&Z>.27);Q=me?X+se.step:X,Me(me,lr(.85+Math.abs(Z),.8,1.8))}else!B&&j.press&&Math.hypot(te,S.clientY-j.y)<9&&(Q=lr(Q+j.press,0,J.length-1),ye())}return E.addEventListener("pointerup",S=>P(S,!1)),E.addEventListener("pointerleave",H.rest),E.addEventListener("pointercancel",S=>P(S,!0)),E.addEventListener("lostpointercapture",S=>P(S,!0)),()=>{ee&&E.hasPointerCapture(ee.id)&&E.releasePointerCapture(ee.id),ee=void 0,E.style.cursor=""}},prepareStow(){H.pack(),D?.kill(),D=void 0,se=void 0,Q=X;const E=Array.from(ne);if(E.some(ae=>ae>.001))return ae=>{E.forEach((ie,ee)=>{ie&&$(ee,ie*(1-ae**(1+(X-ee)*.075)))}),re()}},dispose(){D?.kill(),H.dispose(),a.dispose(),o.traverse(E=>{if(E instanceof Je){E.geometry.dispose();for(const ae of[E.material].flat())ae.dispose()}});for(const E of[...c.maps,p,s.contents,...s.fronts,...s.backs])E.dispose()}}}function Xw(r,e){const t=r.getObjectByName("PROP_Recorder"),n=new WeakMap;function i(s,a,o){if(!s)return;n.has(s)||n.set(s,s.position.clone());const l=n.get(s)[a];qn.killTweensOf(s.position),qn.timeline().to(s.position,{[a]:l+o,duration:.1}).to(s.position,{[a]:l,duration:.2,ease:"power2.out"})}return{get playing(){return e.playing},toggleRecorder(){i(t.getObjectByName(e.playing?"STOP":"PLAY"),"x",-.003),e.toggle()},stop:e.stop,dispose:e.dispose}}class Dp{constructor(e){this.value=e}value;velocity=0;settle(e,t,n){const i=this.value-e,s=this.velocity+n*i,a=Math.exp(-n*t);return this.value=e+(i+s*t)*a,this.velocity=(this.velocity-n*s*t)*a,Math.abs(this.value-e)<4e-5&&Math.abs(this.velocity)<2e-4&&(this.value=e,this.velocity=0),this.value=Math.min(1,Math.max(-1,this.value)),(this.value===1||this.value===-1)&&(this.velocity=0),this.value}stop(){this.velocity=0}}const qw=.09,Yw=.0532,jw=72e-5,Kw=-.07,Zw=.0565,$w=new N(-.022,14e-5,.156),Jw=new N(0,.0029,.005),Qw=r=>Ye.smoothstep(r,0,.28),eE=r=>Ye.smoothstep(r,.26,.81),tE=r=>Ye.smoothstep(r,.39,1);function Np(r,e=new N){const t=eE(r);return e.copy(Jw).add(new N(0,-.00195*Ye.smoothstep(t,.96,1),Zw*t))}function nE(r,e,t,n,i){return n.copy(r).z-=Ye.lerp(.025,.002,e),i.copy(n).add(new N(-.01+t.x*.004,Ye.lerp(.2,.18,e),Ye.lerp(.22,.075,e)+t.y*.004)),1+Ye.lerp(.04,.06,e)}const iE=[{name:"GitHub",href:"https://github.com/serttt690"},{name:"Gmail",href:"https://mail.google.com/mail/?view=cm&fs=1&to=sertic3223@gmail.com"},{name:"Telegram",href:"https://t.me/blessedbylobzikk"}],vr=900,Wr=532,Ts=iE.map((r,e)=>({...r,x:[152,429,719][e],y:443})),rE='normal 220px "Times New Roman", "Liberation Serif", serif',Up='600 23px "Collection Mono", monospace',Fp='500 43px "Collection Grotesk", sans-serif',Op="#221b16",Og="#bb331a";function sE(r){r.save(),r.translate(754,149),r.strokeStyle=r.fillStyle=Og,r.lineWidth=1.16;const e=Math.PI*2;r.beginPath();for(let t=0;t<26;t++){const n=t/26*e;r.moveTo(57+16*Math.sin(n)+12*Math.cos(n),0);for(let i=0;i<=680;i++){const s=i/680*e,a=57+16*Math.sin(10*s+n)+12*Math.cos(n);r.lineTo(a*Math.cos(s),a*Math.sin(s))}r.closePath()}r.stroke(),r.beginPath();for(let t=0;t<16;t++){const n=e*t/16,i=t%2?6:t%4?15:23;r.lineTo(i*Math.cos(n),i*Math.sin(n))}r.fill(),r.restore()}function aE(r){const{width:e,height:t}=r.canvas;let n=6842;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=r.createImageData(e,t),a=s.data;for(let o=0;o<a.length;o+=4){const l=i()*27+i()*15-21;a[o]=239+l,a[o+1]=229+l,a[o+2]=204+l,a[o+3]=255}r.putImageData(s,0,0);for(const o of[24,260]){const l=document.createElement("canvas");l.width=o,l.height=Math.round(o*Wr/vr);const c=l.getContext("2d"),u=c.createImageData(l.width,l.height);for(let h=0;h<u.data.length;h+=4){const f=i()*255;u.data.set([f,f,f,255],h)}c.putImageData(u,0,0),r.globalAlpha=o===24?.042:.057,r.drawImage(l,0,0,e,t)}r.globalAlpha=1;for(let o=0;o<37e3;o++){const l=i()*e,c=i()*t,u=i()*Math.PI*2,h=1+i()**3*16,f=Math.cos(u)*h,d=Math.sin(u)*h;r.lineWidth=.4+i()*1.4,r.strokeStyle=i()<.52?"#67442230":"#fffde36a",r.beginPath(),r.moveTo(l,c),r.quadraticCurveTo(l+.55*f+i()*3-1.5,c+.55*d+i()*3-1.5,l+f,c+d),r.stroke()}for(let o=0;o<1850;o++)r.fillStyle=i()>.94?"#69361377":"#79543038",r.fillRect(i()*e,i()*t,.55+i()*2.2,.6+i()*1.7)}function oE(r){const e=()=>{const h=document.createElement("canvas");h.width=vr*2,h.height=Wr*2;const f=new Tr(h);return f.anisotropy=r,{ctx:h.getContext("2d"),texture:f}},{ctx:t,texture:n}=e(),{ctx:i,texture:s}=e();n.colorSpace=wt;const a=document.createElement("canvas");a.width=vr*2,a.height=Wr*2;const o=a.getContext("2d",{willReadFrequently:!0});aE(o);const l={value:new de(-1,0)};function c(){t.drawImage(a,0,0),t.save(),t.scale(2,2),t.globalCompositeOperation="multiply",t.fillStyle=Op,t.font=rE,t.letterSpacing="-3px",t.fillText("lobzik",54,232),t.letterSpacing="5px",t.font=Up,t.fillText("CREATIVE DEVELOPER",66,294),t.letterSpacing="0px",sE(t),t.fillStyle="#594435",t.fillRect(60,375,780,1.8),t.font=Fp,t.textBaseline="middle";for(const m of Ts){const _=t.measureText(m.name).width,p=m.x-(_+37)/2;t.fillStyle=Op,t.fillText(m.name,p,m.y);const g=p+_+15,v=m.y+7;t.lineWidth=3.4,t.strokeStyle=Og,t.beginPath(),t.moveTo(g,v),t.lineTo(g+19,v-19),t.moveTo(g+2,v-19),t.lineTo(g+19,v-19),t.lineTo(g+19,v-2),t.stroke()}t.restore();const h=t.getImageData(0,0,vr*2,Wr*2),f=o.getImageData(0,0,vr*2,Wr*2).data,d=h.data;for(let m=0;m<d.length;m+=4){const _=1-d[m+1]/Math.max(1,f[m+1]),p=f[m+1]-210;d[m]=125+p*1.65-_*83,d[m+1]=_*218,d[m+2]=0}i.putImageData(h,0,0),n.needsUpdate=s.needsUpdate=!0}const u=Promise.all([Up,Fp].map(h=>document.fonts.load(h))).then(c,c);return{print:n,finish:s,active:l,ready:u}}const Ea=new N;function Gn(r,e,t,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Ea.copy(e),Ea[n]=0,Ea.normalize();const c=.5*a/(a+o),u=1-Ea.angleTo(r)/l;return Math.sign(Ea[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Sf extends wr{constructor(e=1,t=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new N,p=.5/a;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*s,h[g+1]=u.y*Math.sign(l.y)+c.y*s,h[g+2]=u.z*Math.sign(l.z)+c.z*s,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[v+0]=Gn(_,c,"z","y",s,n),d[v+1]=1-Gn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),d[v+0]=1-Gn(_,c,"z","y",s,n),d[v+1]=1-Gn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),d[v+0]=1-Gn(_,c,"x","z",s,e),d[v+1]=Gn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Gn(_,c,"x","z",s,e),d[v+1]=1-Gn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),d[v+0]=1-Gn(_,c,"x","y",s,e),d[v+1]=1-Gn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),d[v+0]=Gn(_,c,"x","y",s,e),d[v+1]=1-Gn(_,c,"y","x",s,t);break}}static fromJSON(e){return new Sf(e.width,e.height,e.depth,e.segments,e.radius)}}function Bg(r,e,t,n,i=!1){const s=[],a=[],o=[],h=n.map(([_,p])=>Array.from({length:36},(g,v)=>{const x=Math.floor(v/9),y=(x+v%9/8)*Math.PI/2,w=(x===0||x===3?1:-1)*(r/2-t),T=(x<2?1:-1)*(e/2-t);return[w+Math.cos(y)*(t-_),p,T+Math.sin(y)*(t-_)]})),f=[0];for(let _=0;_<36;_++){const p=h[0][_],g=h[0][(_+1)%36];f.push(f[_]+Math.hypot(g[0]-p[0],g[2]-p[2]))}for(const[_,p]of h.entries())for(let g=0;g<=36;g++){if(s.push(...p[g%36]),a.push(f[g]/f[36],_/(n.length-1)),_===0||g===36)continue;const v=(_-1)*37+g,x=v+37;o.push(v,x,x+1,v,x+1,v+1)}const d=o.length;if(i)for(const[_,p]of[[0,!1],[n.length-1,!0]]){const g=s.length/3;s.push(0,n[_][1],0),a.push(.5,.5);for(const v of h[_])s.push(...v),a.push(.5+v[0]/r,.5-v[2]/e);for(let v=0;v<36;v++){const x=g+1+v,y=g+1+(v+1)%36;o.push(g,p?y:x,p?x:y)}}const m=new Gt;return m.setAttribute("position",new ut(s,3)),m.setAttribute("uv",new ut(a,2)),m.setIndex(o),m.computeVertexNormals(),i&&(m.addGroup(0,d+108,0),m.addGroup(d+108,108,1)),m}async function lE(r,e,t){const n=qw,i=Yw,s=jw,{print:a,finish:o,active:l,ready:c}=oE(t);await c;let u=2903;const h=new Kn;h.name="Contact card";const f=document.createElement("canvas");f.width=512,f.height=32;const d=f.getContext("2d"),m=d.createImageData(f.width,f.height);for(let X=0,Q=0;X<f.height;X++){const se=Math.sin(X*.87)*11+Math.sin(X*2.6)*7;for(let D=0;D<f.width;D++,Q+=4){u=Math.imul(u,1664525)+1013904223>>>0;const K=se+(u>>>28)-7;m.data[Q]=217+K,m.data[Q+1]=198+K,m.data[Q+2]=165+K,m.data[Q+3]=255}}d.putImageData(m,0,0);const _=new Tr(f);_.colorSpace=wt,_.wrapS=Yi,_.repeat.x=5,_.anisotropy=t;const p=new Et({map:_,roughness:.74}),g=new yn({map:a,roughness:.91,bumpMap:o,bumpScale:8e-5,clearcoat:.08,clearcoatMap:o,clearcoatRoughness:.65});g.customProgramCacheKey=()=>"letterpress-stock-v2",g.onBeforeCompile=X=>{X.uniforms.cardActive=l,X.fragmentShader=`
      uniform vec2 cardActive;
    `+X.fragmentShader.replace("#include <opaque_fragment>",`
      {
        vec2 surface=texture2D(clearcoatMap,vMapUv).rg;
        float finish=surface.g;
        vec2 point=vec2(vMapUv.x,1.-vMapUv.y);
        float focus=1.-smoothstep(.123,.127,abs(point.x-cardActive.x));
        float rule=1.-smoothstep(.002,.005,abs(point.y-.904));
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.85,.12,.04),focus*max(rule,finish*step(.74,point.y)));
        outgoingLight*=1.-.085*cardActive.y;
      }
      #include <opaque_fragment>
    `)};const v=s/2,x=new Je(Bg(n,i,7e-4,[[12e-5,-v],[0,-v+12e-5],[0,v-12e-5],[12e-5,v]],!0),[p,g]);x.castShadow=x.receiveShadow=!0,h.add(x),r.add(h);const y=new Kn;y.name="Nickel stationery sleeve";const w=e.getWorldPosition(new N);y.position.copy(w).add($w),y.rotation.y=Kw,r.add(y),y.add(Im(.104,.066,.23));const T=new Et({name:"Patinated nickel",color:8417628,metalness:.68,roughness:.46,envMapIntensity:.75}),A=new Et({name:"Oxidised inner rail",color:3156514,roughness:.77,metalness:.3});function M(X,Q,se,D,K,re,le=T){const H=new Je(new Sf(X,Q,se,2,Math.min(Q*.42,65e-5)),le);return H.position.set(D,K,re),y.add(H),H}M(.098,.0018,.06,0,.001,0),M(.0032,.0044,.057,-.047,.0031,-.001),M(.0032,.0044,.057,.047,.0031,-.001),M(.092,.0038,.0022,0,.003,-.029),M(.096,.0014,.035,0,.0054,-.011),M(.027,.0014,.016,-.0345,.0054,.0145),M(.027,.0014,.016,.0345,.0054,.0145),M(.091,38e-5,.056,0,.002,0,A);for(const X of[-.041,.041]){const Q=new Je(new Pl(.0012,.0012,35e-5,16),A);Q.position.set(X,.0062,-.022),y.add(Q)}y.updateMatrixWorld(!0),h.quaternion.copy(y.quaternion);const b=y.localToWorld(Np(1)),U=new N,R=V1(e),F=document.createElement("nav");F.className="card-links",F.setAttribute("aria-label","Contact card"),F.hidden=!0;const z=Ts.map(X=>{const Q=document.createElement("a");return Q.href=X.href,Q.textContent=X.name,Q.target="_blank",Q.rel="noopener noreferrer",F.append(Q),Q}),q=document.createElement("button");q.textContent="Close contact card",F.append(q);let V=-1,O=-1;function k(X){O=X;const Q=document.activeElement===q?z.length:z.indexOf(document.activeElement),se=O>=0?O:Q;se!==V&&(V=se,l.value.set(Ts[se]?Ts[se].x/vr:-1,se===z.length?1:0))}F.addEventListener("focusin",()=>k(-1)),F.addEventListener("focusout",()=>queueMicrotask(()=>k(O)));function J(X){R(Qw(X)),h.position.copy(y.localToWorld(Np(X,U))),h.updateMatrixWorld()}return J(0),{access:F,close:q,place:J,highlight:k,group:h,holder:y,focusPoint:b,hitHolder(X){return X.intersectObject(y,!0)[0]?.distance??X.intersectObject(x)[0]?.distance},focus(){(z[0]||q).focus({preventScroll:!0})},linkPoint(X,Q){const{x:se,y:D}=Ts[X];return h.localToWorld(Q.set((se/vr-.5)*n,s/2,(D/Wr-.5)*i))},hit(X){const Q=X.intersectObject(x)[0];if(!Q?.uv||Q.face?.materialIndex!==1)return;const se=(1-Q.uv.y)*Wr,D=Q.uv.x*vr,K=Ts.findIndex(re=>Math.abs(se-re.y)<62&&Math.abs(D-re.x)<136);return{distance:Q.distance,index:K}},activate(X){z[X]?.click()}}}function cE(r,e){const t=new Map;r.traverse(n=>{if(!(n instanceof Je)||!(n.material instanceof Et))return;const i=n.material,s=i.name==="Emerald opaline";if(!s&&i.name!=="Aged brass")return;if(t.has(i)){n.material=t.get(i);return}const a=i.clone();t.set(i,a),n.material=a,a.roughness=s?.075:.39,a.customProgramCacheKey=()=>s?"opaline":"lamp-brass",a.onBeforeCompile=o=>{o.vertexShader=`varying vec3 finishPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finishPoint = `+(s?"position;":"(modelMatrix * vec4(position,1.)).xyz;")),o.fragmentShader=`
        varying vec3 finishPoint;
        float lampHash(vec2 p) {
          vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
          q += dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float lampGrain(vec2 p) {
          vec2 i=floor(p), f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(lampHash(i),lampHash(i+vec2(1,0)),f.x),
                     mix(lampHash(i+vec2(0,1)),lampHash(i+1.),f.x),f.y)-.5;
        }
      `+o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(s?`
          vec3 g=finishPoint/vec3(.114,.083,.064);
          vec2 flow=vec2(g.x,g.z-.45*g.y);
          flow.y+=.075*lampGrain(flow*4.)+.06*g.x*g.x;
          float cloud=lampGrain(flow*vec2(3.,7.))+.38*lampGrain(flow*vec2(8.,29.));
          float edge=smoothstep(.01,.14,g.y);
          roughnessFactor+=.045*cloud;
        `:`
          vec2 uv=finishPoint.xz+finishPoint.y*vec2(.31,.77);
          float tarnish=lampGrain(uv*83.)+.42*lampGrain(uv*391.);
          float grain=lampGrain(uv*vec2(330.,1900.));
          float wear=smoothstep(-.2,.53,tarnish);
          diffuseColor.rgb*=mix(vec3(1.05,1.02,.96),vec3(.57,.64,.68),wear)*(1.+.13*grain);
          roughnessFactor+=.15*wear+.08*grain;
        `)),s&&(o.uniforms.deskProbe={value:e},o.fragmentShader=`uniform samplerCube deskProbe;
`+o.fragmentShader),s&&(o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        vec3 eye=normalize(vViewPosition);
        float facing=clamp(dot(normal,eye),0.,1.);
        vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
        float fresnel=.043+.957*pow(1.-facing,5.);
        vec3 reflected=textureCube(deskProbe,ray, 1.15).rgb;
        // The milk lining diffuses the bulb. Longer paths through the
        // rolled lip absorb more light than the thin upper wall.
        float depth=1./sqrt(.57+.43*facing*facing);
        float rim=1.-smoothstep(.01,.18,g.y);
        vec3 tint=exp(-vec3(2.4,.74,1.42)*(depth+rim*.82+.13*cloud));
        float scatter=exp(-.83*g.x*g.x-.55*g.y*g.y);
        totalEmissiveRadiance=totalEmissiveRadiance.g*tint*scatter*vec3(.29,3.8,2.4);
        totalEmissiveRadiance*=(1.-fresnel)*(.32+.68*smoothstep(.04,.9,g.y));
        // Glossy return from the lit brass and its polished bevel.
        vec3 axis=normalize(vec3(-.34,-.67,.66));
        vec3 across=normalize(cross(axis,vec3(0.,1.,.11)));
        vec2 uv=vec2(dot(ray,across),dot(ray,cross(across,axis)));
        uv.y+=.12*uv.x+.006*cloud;
        float band=exp(-pow(abs(uv.y)*22.,2.)-pow(abs(uv.x)*2.8,4.));
        float hot=exp(-pow(abs(uv.y+.014)*74.,2.)-pow(abs(uv.x+.09)*5.,2.));
        float veil=exp(-pow(abs(uv.y)*5.,2.)-pow(abs(uv.x)*2.,2.));
        reflected+=vec3(1.,.91,.73)*(15.*hot+3.2*band+.95*veil)*smoothstep(.64,.94,dot(ray,axis));
        vec3 side=normalize(vec3(.69,-.55,.47));
        float sideArc=dot(ray,normalize(cross(side,vec3(.12,1.,.04))));
        float returnLight=exp(-pow(abs(sideArc)*26.,2.))*pow(max(dot(ray,side),0.),29.);
        reflected+=vec3(3.2,2.95,2.36)*returnLight;
        totalEmissiveRadiance+=reflected*fresnel;
      `))}})}function uE(r,e,t,n,i){const s=t.getObjectByName("PROP_Lamp"),a=s.getObjectByName("Opaline_shade"),o=new Il(i?128:256,{type:Nt,generateMipmaps:!0,minFilter:hi}),l=new jh(.008,3,o);function c(){const g=a.visible;a.visible=!1;try{a.localToWorld(l.position.set(0,.035,0)),r.shadowMap.needsUpdate=!0,l.update(r,e)}finally{a.visible=g,r.shadowMap.needsUpdate=!0}}cE(s,o.texture);const u=new Set,h=[];a.traverse(g=>{g instanceof Je&&(u.add(g),!(!(g.material instanceof Et)||g.material.name!=="Emerald opaline")&&(g.material.emissive.set(3979370),h.push(g.material)))});function f(g){g.traverse(v=>{v instanceof Je&&(v.receiveShadow=!0,v.castShadow=!u.has(v)&&![v.material].flat().some(x=>x.transparent||"transmission"in x&&x.transmission>0))})}f(t);for(const g of["ENV_Desk","ENV_Blotter"])t.getObjectByName(g)?.traverse(v=>{v instanceof Je&&(v.castShadow=!1)});const d=new Tm(16764574,3.25,2.7,1.21,.47,.82);d.position.fromArray(n.find(g=>g.name==="Lamp | switch").position),d.target.position.set(-.1,-.04,-.05),d.castShadow=!0,d.shadow.mapSize.setScalar(i?1024:2048),d.shadow.camera.near=.04,d.shadow.camera.far=2.7,d.shadow.focus=1,d.shadow.bias=-5e-4,d.shadow.normalBias=.00135,d.shadow.radius=i?1.75:3.5,d.shadow.intensity=.9,e.add(d,d.target),r.shadowMap.enabled=!0,r.shadowMap.type=Da,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const m=d.intensity,_=.42;for(const g of h)g.emissiveIntensity=_;let p=1;return{lamp:d.position.clone(),applyShadows:f,captureGlass:c,dispose:()=>o.dispose(),crackle(g,v,x){if(v){d.intensity=m;for(const A of h)A.emissiveIntensity=_;return}const y=Math.sin(g*37.1)*.018+Math.sin(g*91.7)*.011,w=Math.sin(g*6.3)>.965?-.09:0,T=Math.sin(g*53.4+Math.sin(g*17.2))>.992?.07:0;p=Ye.clamp(1+y+w+T,.86,1.08),d.intensity=m*p*x;for(const A of h)A.emissiveIntensity=_*p*x}}}const hE={uniforms:{tDiffuse:{value:null},frame:{value:0},grainSize:{value:1}},vertexShader:`
    varying vec2 uvScreen;
    void main() {
      uvScreen = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float frame, grainSize;
    varying vec2 uvScreen;
    float grain(vec2 p) {
      vec3 h = fract(vec3(p.xyx) * .1031);
      h += dot(h, h.yzx + 33.33);
      return fract((h.x + h.y) * h.z);
    }
    void main() {
      vec4 color = texture2D(tDiffuse, uvScreen);
      // Restore local contrast in fine print without a halo at silhouettes.
      vec2 texel=1./vec2(textureSize(tDiffuse,0));
      vec3 n=texture2D(tDiffuse,uvScreen+vec2(0.,texel.y)).rgb;
      vec3 s=texture2D(tDiffuse,uvScreen-vec2(0.,texel.y)).rgb;
      vec3 e=texture2D(tDiffuse,uvScreen+vec2(texel.x,0.)).rgb;
      vec3 w=texture2D(tDiffuse,uvScreen-vec2(texel.x,0.)).rgb;
      vec3 lo=min(min(n,s),min(e,w)), hi=max(max(n,s),max(e,w));
      vec3 fine=color.rgb-.25*(n+s+e+w);
      color.rgb+=clamp(.36*fine,clamp(lo-color.rgb,vec3(-.022),vec3(0.)),clamp(hi-color.rgb,vec3(0.),vec3(.022)));
      vec2 lens = (uvScreen - .5) * vec2(1.05, .86);
      float falloff = smoothstep(.18, .64, length(lens));
      color.rgb *= 1. - .15 * falloff;
      vec2 p = floor(gl_FragCoord.xy / grainSize) + vec2(frame * 19., frame * 11.);
      float luma = dot(color.rgb, vec3(.2126, .7152, .0722));
      float response = smoothstep(.015, .18, luma) * (1. - .76 * smoothstep(.52, 1., luma));
      color.rgb += (grain(p) - grain(p + 71.4)) * .017 * response;
      // The canvas compositor expects premultiplied color, after tone mapping.
      gl_FragColor = vec4(color.rgb * color.a, color.a);
    }
  `},Bp={value:new N};function fE(r){const e=r?4:8,t=`
    vec2 center = shadowCoord.xy * shadowMapSize;
    vec2 start = floor(center) + .5 - ${e}.0;
    vec2 pos[${e}], weight[${e}];
    vec2 total = vec2(0.);
    float k = -0.5 / (shadowRadius * shadowRadius);
    for (int i = 0; i < ${e}; ++i) {
      vec2 p = start + float(i) * 2.;
      vec2 d = p - center;
      vec2 a = exp(k * d * d);
      vec2 b = exp(k * (d + 1.) * (d + 1.));
      a *= clamp(0.5 + ${e}.0 - abs(d), 0., 1.);
      b *= clamp(0.5 + ${e}.0 - abs(d + 1.), 0., 1.);
      weight[i] = a + b;
      total += weight[i];
      pos[i] = (p + b / weight[i]) / shadowMapSize;
    }
    shadow = 0.;
    for (int y = 0; y < ${e}; ++y) {
      for (int x = 0; x < ${e}; ++x) {
        shadow += weight[x].x * weight[y].y *
          texture(shadowMap, vec3(pos[x].x, pos[y].y, shadowCoord.z));
      }
    }
    shadow /= total.x * total.y;
  `;return et.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[\s\S]*?\) \* 0\.2;/,t)}function dE(r,e,t){const n=fE(t);Bp.value.copy(e),r.traverse(i=>{if(i instanceof Je)for(const s of[i.material].flat()){if(!(s instanceof Et)||s.userData.atmosphere||i.name==="LUMEN_Core")continue;s.userData.atmosphere=!0;const a=s.onBeforeCompile;s.onBeforeCompile=(l,c)=>{a?.call(s,l,c),l.uniforms.lampWorld=Bp,l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",n),l.vertexShader=`varying vec3 atmosphereWorld;
`+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          atmosphereWorld = (modelMatrix * vec4(transformed, 1.)).xyz;
        `),l.fragmentShader=`uniform vec3 lampWorld;
varying vec3 atmosphereWorld;
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          {
            vec3 toLamp = lampWorld - atmosphereWorld;
            float dist = length(toLamp);
            float wrap = clamp(dot(normal, normalize(mat3(viewMatrix)*toLamp)) * .38 + .62, 0., 1.);
            float fall = exp(-dist * 1.42);
            outgoingLight += diffuseColor.rgb * vec3(1.0, .73, .44) * wrap * fall * .045;
            // Compress contrast at the far end of the desk without lifting black.
            float farSide = smoothstep(.60, 1.05, -toLamp.x);
            float level = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
            outgoingLight *= 1. + farSide * (1.55 / (1. + 13. * level));
            float luma = dot(outgoingLight, vec3(.2126, .7152, .0722));
            outgoingLight = mix(vec3(luma), outgoingLight, .9);
            // Roll off direct glare near the lamp before bloom. Preserve hue and midtones.
            float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
            float excess=max(peak-.52,0.);
            float softPeak=.52+excess/(1.+excess*.78);
            float nearLamp=1.-smoothstep(.42,.68,dist);
            outgoingLight*=mix(1.,min(1.,softPeak/max(peak,.001)),nearLamp);
            outgoingLight *= vec3(1.015, .985, .94);
          }
          #include <opaque_fragment>
        `)};const o=s.customProgramCacheKey.bind(s);s.customProgramCacheKey=()=>o()+"|atmosphere",s.needsUpdate=!0}})}function pE(r){const e=r.getObjectByName("ENV_Blotter"),t=e?.getObjectByName("Calfskin"),n=e?.getObjectByName("Bound_edge");if(!(t instanceof Je)||!(n instanceof Je)||!(n.material instanceof Et))return;const s=new ei().setFromBufferAttribute(n.geometry.attributes.position).getSize(new N),a=new ei().setFromBufferAttribute(t.geometry.attributes.position).max.y+t.position.y,o=n.geometry;n.geometry=Bg(s.x+7e-4,s.z+7e-4,.0123,[[.001,5e-4],[2e-4,.00115],[0,.002],[25e-5,a-.00125],[.0014,a-25e-5],[.0021,a-18e-5]]),n.position.y=0,o.dispose(),n.material=n.material.clone(),n.material.color.set(5650221),n.material.roughness=.67;const l=e.children.filter(c=>c.name.startsWith("Pressed_perimeter"));for(const c of l.slice(1))c.visible=!1}const mE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends Jr{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(s,a,{type:Nt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Dt(s,a,{type:Nt});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Dt(s,a,{type:Nt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=mE;this.highPassUniforms=Vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vs.clone(ka.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,premultipliedAlpha:!0,blending:fl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Ti,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Pt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}$s.BlurDirectionX=new de(1,0);$s.BlurDirectionY=new de(0,1);qn.ticker.lagSmoothing(0);const li=document.querySelector("#collection");li.innerHTML=`
  <div class="stage">
    <div class="layer" aria-hidden="true">
      <span class="annotation" hidden></span>
    </div>
    <div class="status" role="status" hidden></div>
    <div class="access"></div>
  </div>`;const Xe=li.querySelector(".stage"),Xa=li.querySelector(".status"),ws=li.querySelector(".access"),oi=li.querySelector(".annotation"),Wi=document.getElementById("desk-load"),gE=Wi.querySelector(".load-detail span"),_E=Wi.querySelector(".load-detail span:last-child"),fh=()=>new Promise(r=>requestAnimationFrame(()=>r()));function kg(r,e){gE.textContent=r,_E.textContent=Math.round(e)+"%",Wi.style.setProperty("--loaded",String(e/100))}async function cr(r,e){kg(r,e),await fh()}Xe.inert=!0;ws.hidden=!0;const zg="/private-collection/assets/",bt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ss=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4,Or=new URLSearchParams(location.search).has("verify"),Xc=r=>bt?Math.min(r,.28):r;async function vE(r){const e=await fetch(zg+r);if(!e.ok)throw new Error(r+" · "+e.status);return e.json()}function xE(){const r=[{antialias:!1,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1},{antialias:!1,alpha:!0,powerPreference:"default",failIfMajorPerformanceCaveat:!1},{antialias:!1,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1}];let e;for(const t of r)try{return new Pm(t)}catch(n){e=n}throw e instanceof Error?e:new Error("WebGL 2 unavailable")}async function yE(){let r;const e=new Map;await cr("Loading the studio",3);const t=Vg(),n=xE(),i=n.getContext(),s=i.getExtension("WEBGL_debug_renderer_info"),a=!!s&&/swiftshader|llvmpipe|software/i.test(i.getParameter(s.UNMASKED_RENDERER_WEBGL)),o=Ss||a;n.toneMapping=Cl;const l=.72;n.toneMappingExposure=l,n.outputColorSpace=wt,n.setClearColor(855568),n.domElement.setAttribute("aria-label","Interactive collection"),Xe.prepend(n.domElement);const[c,u]=await Promise.all([new W1().loadAsync(zg+"collection.glb",L=>{L.total&&kg("Loading the studio",5+L.loaded/L.total*30)}),vE("lights.json")]);await cr("Preparing the desk",39);const h=new tm;h.add(c.scene);const f=c.scene;f.updateMatrixWorld(!0);const d=Math.min(n.capabilities.getMaxAnisotropy(),o?8:16);f.traverse(L=>{if(L instanceof Je){for(const I of Array.isArray(L.material)?L.material:[L.material])if(I instanceof Et){for(const W of[I.map,I.normalMap,I.roughnessMap,I.metalnessMap])W&&W.anisotropy!==d&&(W.anisotropy=d,W.needsUpdate=!0);I.name==="Aged brass"&&(I.roughness=.49),I.name.startsWith("Dark walnut")&&(I.roughness=.62),I.name==="Satin brass"&&(I.roughness=.43,I.envMapIntensity=.8,I.color.multiply(new qe(.83,.71,.56)))}}}),pE(f),z1(f,d),Xe.dataset.batched=String(tw(f));function m(L){const I=f.getObjectByName(L);if(!(I instanceof gn))throw new Error(L);return I}const _=m("CAM_Initial"),p=_.clone();_.getWorldPosition(p.position),_.getWorldQuaternion(p.quaternion),p.aspect=16/9,p.near=.006,p.far=12,p.updateProjectionMatrix();const g=p.position.clone(),v=p.quaternion.clone(),x=m("CAM_Left").getWorldPosition(new N).sub(g),y=m("CAM_Right").getWorldPosition(new N).sub(g),w=B1(f,o),T=ZT.map(L=>$T(f,L)),A=T.find(L=>L.spec.action==="contact"),M=T[0],b=M.material;b.emissiveIntensity=M.spec.idle,b.transparent=!0,b.depthWrite=!1;const U=f.getObjectByName("LUMEN_Core");U.geometry.computeBoundingBox();const R=U.geometry.boundingBox,F=new N;U.onBeforeRender=()=>U.worldToLocal(F.copy(p.position)),b.onBeforeCompile=L=>{L.uniforms.localEye={value:F},L.uniforms.coreCenter={value:R.getCenter(new N)},L.uniforms.coreRadius={value:R.getSize(new N).multiplyScalar(.5)},L.vertexShader=`varying vec3 corePoint;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
corePoint=position;`),L.fragmentShader=`varying vec3 corePoint;
uniform vec3 localEye,coreCenter,coreRadius;
`+L.fragmentShader,L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 origin=(localEye-coreCenter)/coreRadius;
      vec3 q=(corePoint-coreCenter)/coreRadius;
      vec3 ray=normalize(q-origin);
      vec3 closest=q-ray*dot(ray,q);
      float r=length(closest);
      float bands=sin(q.x*23.+sin(q.z*18.))*sin(q.y*13.+q.z*11.);
      diffuseColor.a=pow(1.-smoothstep(.05,.96,r),1.6)*(.65+.09*bands);
      outgoingLight=totalEmissiveRadiance*.96;
      #include <opaque_fragment>
    `)},U.renderOrder=1;const z=M.shell,q=z.material;q.opacity=.85;const V=f.getObjectByName("LUMEN_InternalStructure");V.renderOrder=2,M.shell.renderOrder=3;const O=uE(n,h,f,u,o),k=Xw(f,Hn);await cr("Preparing the prints",51);const J=await lE(h,A.group,d),X=await Ww(h,d,o,bt,O.lamp);O.applyShadows(J.group),O.applyShadows(J.holder),await cr("Binding the dossier",65),await X.prime(n,fh),await cr("Setting the light",74),z.castShadow=!0,q.shadowSide=di,dE(h,O.lamp,o),Xe.append(J.access);const Q=Math.min(a||Ss?0:devicePixelRatio>1.5?2:4,n.capabilities.maxSamples),se=new Dt(1,1,{type:Nt,samples:Q}),D=new Cb(n,se);D.renderTarget1.samples=0,D.renderTarget1.depthBuffer=!1,D.addPass(new Rb(h,p));const K=new fr(new de(100,100),h,p,[]);K.edgeGlow=0,K.downSampleRatio=Ss?2:1,K.edgeThickness=.46,K.visibleEdgeColor.set(16776438),K.hiddenEdgeColor.set(0),D.addPass(K);const re=new $s(new de(1,1),.085,.28,1.08);D.addPass(re);const le=new Xu(JT);le.uniforms.quiet.value=bt?1:0,D.addPass(le),D.addPass(new Pb);const H=new Xu(hE);D.addPass(H);let ne=0,$=0;function ge(){if(!Xe.clientWidth||!Xe.clientHeight)return;ne=Xe.clientWidth,$=Xe.clientHeight,p.aspect=ne/$,p.updateProjectionMatrix();const L=Ss?185e4:39e5,I=a?1:Math.max(1,Math.min(Math.max(devicePixelRatio,Ss?1.5:1.25),Ss?3:2.5,Math.sqrt(L/(ne*$))));n.setPixelRatio(I),n.setSize(ne,$,!1),D.setPixelRatio(I),D.setSize(ne,$),re.setSize(ne*I,$*I),H.uniforms.grainSize.value=Math.max(1,I*.8)}const Se=new ResizeObserver(ge);Se.observe(Xe),ge();let Me,ye="desk",Le=!1,ue=!1,he;const fe=Gg();let xe=fe.shift,E=fe.shift,ae=fe.vertical,ie=fe.vertical;const ee=new Dp(xe),ce=new Dp(ae),P=new de,S=new $h;S.near=p.near;const B=T.map(L=>new ei().setFromObject(L.shell)),j=B[T.findIndex(L=>L.spec.action==="file")].getCenter(new N);let te="/",Z=!1,De;const me={amount:0};let Be=0;const Ve=()=>{n.shadowMap.needsUpdate=!0};Xe.dataset.context="active";const _e={amount:0},Te=qn.timeline({paused:!0,defaults:{ease:"power2.inOut"}}).to(_e,{amount:1,duration:Xc(.25)},0);function Oe(L){L!==r&&(r=L,Xe.dataset.hover=L?.spec.id||"",n.domElement.style.cursor=L?"pointer":"",L&&(L.spec.route&&kp(L.spec.route),K.selectedObjects=[L.shell],oi.textContent=L.spec.action==="recorder"&&k.playing?"STOP":L.spec.label))}function ze(L){const I=Xe.getBoundingClientRect();P.set((L.clientX-I.left)/I.width*2-1,1-(L.clientY-I.top)/I.height*2)}function Ue(){S.setFromCamera(P,p);let L,I=1/0;for(const[pe,Pe]of T.entries()){if(!S.ray.intersectsBox(B[pe]))continue;const Ce=S.intersectObject(Pe.shell,!0)[0];Ce&&Ce.distance<I&&(L=Pe,I=Ce.distance)}if(!Z&&me.amount===0){const pe=J.hitHolder(S);pe!==void 0&&pe<I&&(L=A,I=pe)}const W=Z&&me.amount>.92?J.hit(S):void 0;return W&&W.distance<I?{card:W.index}:{artifact:L}}function Qe(L){return Math.sign(L)*Ye.smoothstep(Math.abs(L),.32,.99)}const G=n.domElement,be=fw(li,ca,L=>X.request(L),(L="card")=>X.foley.play(L),X.restoreLayout,{fibre:X.fibre,directions:()=>{const L=new N(.025,.01,.38),I=p.quaternion.clone().invert();return{lamp:(pe=>pe.clone().sub(L).applyQuaternion(I).normalize())(O.lamp)}}},L=>X.printOrigin(L,p,G),X.takePrint,()=>nl("/contact"),Hn.setMusicPlaying);X.bind(L=>be.document(L),Ve,be.inspect);const Ee=X.connect(G,p,()=>!be.busy&&ye==="inside"&&Me?.spec.action==="file");G.addEventListener("pointermove",L=>{if(ye==="desk")if(ze(L),ue=L.pointerType!=="touch",he&&he.id===L.pointerId){const I=L.clientX-he.x;Math.hypot(I,L.clientY-he.y)>7&&(he.moved=!0),he.moved&&!Z&&me.amount===0&&(E=Ye.clamp(he.shift-I/Math.max(1,ne)*2.8,-1,1))}else ue&&!Z&&me.amount===0&&(E=bt?xe:Qe(P.x)*.84,ie=bt?ae:Qe(P.y)*.65)}),G.addEventListener("pointerleave",L=>{L.pointerType!=="touch"&&(ue=!1)}),G.addEventListener("pointerdown",L=>{ye!=="desk"||L.button!==0||(ze(L),he={id:L.pointerId,x:L.clientX,y:L.clientY,shift:xe,moved:!1},L.pointerType==="touch"&&G.setPointerCapture(L.pointerId))}),G.addEventListener("pointercancel",()=>{he=void 0}),G.addEventListener("pointerup",L=>{if(ye!=="desk"||he?.id!==L.pointerId)return;ze(L);const I=he.moved?void 0:Ue();he=void 0,I&&(Or&&(Xe.dataset.cardClick=String(I.card??"")),I.card!==void 0?I.card>=0&&J.activate(I.card):I.artifact?fo(I.artifact):Z&&ca())});function Fe(L){const I=L?"STOP":"PLAY";Xe.dataset.playing=String(L);const W=e.get("RECORDER");W&&(W.textContent=I),r?.spec.action==="recorder"&&(oi.textContent=I)}let ve;for(const L of T){const I=document.createElement("button");I.className="activate",I.textContent=L.spec.label,e.set(L.spec.id,I),L.spec.action==="recorder"&&(I.dataset.recorder=""),L.spec.action==="contact"&&I.setAttribute("aria-expanded","false"),L.spec.action==="file"&&(I.setAttribute("aria-haspopup","dialog"),I.setAttribute("aria-controls","archive")),I.addEventListener("focus",()=>{Le=!0,Oe(L)}),I.addEventListener("blur",()=>{Le=!1}),I.addEventListener("click",()=>{ye==="desk"&&fo(L,I)}),ws.append(I)}Hn.bind(Fe),document.addEventListener("keydown",L=>{if(ye==="inside"&&Me?.spec.action==="file"&&(L.key==="ArrowRight"||L.key==="ArrowLeft")){L.preventDefault(),X.request(L.key==="ArrowRight"?1:-1);return}L.key==="Escape"&&(L.defaultPrevented||Tf()!=="/"&&(L.preventDefault(),ca()))}),J.close.onclick=ca;function oe(L){if(L===Z)return;const I=J.access.contains(document.activeElement);Z=L,J.access.hidden=!0,e.get("TELEPHONE")?.setAttribute("aria-expanded",String(L)),L?(E=xe,ie=ae,ee.stop(),ce.stop()):I&&e.get("TELEPHONE")?.focus({preventScroll:!0}),Xe.dataset.contact=L?"opening":"returning",De?.kill(),Hn.reverseContact();const W=me.amount;let pe=W;De=qn.to(me,{amount:L?1:0,duration:Xc(ne<550?1.55:1.45)*Math.abs((L?1:0)-me.amount),ease:"none",onUpdate:()=>{J.place(me.amount),pe!==me.amount&&Hn.contactMotion(pe,me.amount,bt,pe===W),pe=me.amount,Ve()},onComplete:()=>{Xe.dataset.contact=L?"open":"closed",J.access.hidden=!L,L&&Le&&J.focus(),L||(la(),te==="/"&&ns(),Di())}})}let Ae,Ke=!0,ht=!1,at=!1,Mn,fn=!1,ts=0;function ns(){ve?.isConnected&&ve.focus({preventScroll:!0}),ve=void 0}function fo(L,I){if(L.spec.action==="contact"){Tf()==="/contact"?ca():(ve=I,nl("/contact"));return}if(L.spec.action==="recorder"){k.toggleRecorder(),Be=performance.now()+330;return}L.spec.action==="file"&&X.foley.unlock(),L.spec.route&&(ve=I,nl(L.spec.route))}function ra(){Ae=void 0,ye="desk",Xe.dataset.phase=ye,Me=void 0,ws.hidden=!1,E=xe,ie=ae,ue=!1,ee.stop(),ce.stop(),te==="/"&&ns(),Di()}let Sn,ti;function sa(L){Me=L,ye="opening",Xe.dataset.phase=ye;const I=p.position.clone(),W=p.quaternion.clone();Or&&(Xe.dataset.archiveCamera=I.toArray().map(Ne=>Ne.toFixed(5)).join(",")),he=void 0,Oe(void 0),ws.hidden=!0,Xe.classList.add("archive-engaged"),X.reset();const pe={slide:0,lid:0,view:0},Pe=new Ze,Ce=new vn,we=p.fov,Re=bt?.3:1.78,Ge=()=>{const Ne=bt?+(pe.view>=.5):pe.view;if(Xe.style.setProperty("--archive-height",String(Ne)),(Xe.clientWidth!==ne||Xe.clientHeight!==$)&&ge(),p.aspect<1){const xt=Ye.lerp(1.7777777777777777/p.aspect,1,Ne);p.fov=Ye.radToDeg(2*Math.atan(Math.tan(Ye.degToRad(we*.5))*xt)),p.updateProjectionMatrix()}const rt=X.view(p.aspect);n.toneMappingExposure=l*(1+.85*Ne),p.position.lerpVectors(I,rt.eye,Ne),Pe.lookAt(rt.eye,rt.focus,p.up),p.quaternion.copy(W).slerp(Ce.setFromRotationMatrix(Pe),Ne),p.updateMatrixWorld(),w.archiveView(Ne),X.place(bt?Ne:pe.slide,bt?Ne:pe.lid),Or&&(Xe.dataset.archiveSlide=pe.slide.toFixed(3),Xe.dataset.archiveLid=pe.lid.toFixed(3))},He=()=>{ye==="inside"&&Me===L&&Ge()};window.addEventListener("resize",He),Sn=qn.timeline({paused:!0,onUpdate:Ge,onComplete:()=>{ye="inside",Xe.dataset.phase=ye,X.reveal(),be.show()},onReverseComplete:()=>{window.removeEventListener("resize",He),Xe.classList.remove("archive-engaged"),Xe.style.removeProperty("--archive-height"),Sn=void 0,X.place(0,0),p.position.copy(I),p.quaternion.copy(W),p.fov=we,ge(),ra()}}),Sn.to(pe,{view:1,duration:Re,ease:"power2.inOut"},0).to(pe,{slide:1,duration:Re*.47,ease:"power2.inOut"},Re*.13).to(pe,{lid:1,duration:Re*.32,ease:"power2.inOut"},Re*.68).call(()=>X.foley.play("slide"),[],Re*.19).call(()=>X.foley.play(ye==="opening"?"open":"close"),[],Re*.72),Ge()}function aa(L,I,W){const pe=I==="/unform";Hn.cancelTransition(),ht=!0;const Pe=W?be.snapshot():void 0;W&&(Ee(),be.hide());const Ce=++ts;Ke=!1,Hg(I).then(()=>{Ce!==ts||ye!=="opening"||(wf(I),Ke=!0)}),Xe.classList.add("transitioning"),Me=L,ye="opening",Xe.dataset.phase=ye,Oe(void 0),ws.hidden=!0;const we=p.position.clone(),Re=p.quaternion.clone();Wg(xe,ae),Or&&(Xe.dataset.savedCamera=we.toArray().map(yt=>yt.toFixed(5)).join(","));const Ge=L.world(L.focus),He=L.world(L.target),Ne=we.clone().sub(Ge).normalize(),rt=He.clone().addScaledVector(Ne,L.spec.core?.055:.82),xt=Ge.clone().addScaledVector(Ne,L.spec.core?.26:.82),At=new cm([we,xt,rt]),lt={camera:0},vt=Xc(W&&!pe?1.12:L.spec.transition.duration),ke=L.material;if(Ae=qn.timeline({paused:!0,onUpdate(){Hn.setProjectProgress(this.progress())},onComplete:()=>{ye="inside",Xe.dataset.phase=ye,Mn=I},onReverseComplete:()=>{p.position.copy(we),p.quaternion.copy(Re),Or&&(Xe.dataset.restoredCamera=p.position.toArray().map(yt=>yt.toFixed(5)).join(",")),ke&&(ke.emissiveIntensity=L.spec.idle),pe&&(w.set(0,n),li.style.maskImage=""),Pe?.photo.remove(),Xg(),Ef(),Xe.classList.remove("transitioning"),le.uniforms.amount.value=le.uniforms.cut.value=0,W?(Ae=void 0,Me=W,ye="inside",Xe.dataset.phase=ye,be.show(),Di()):ra()}}),Pe){const{photo:yt,bounds:nt}=Pe,en=nt.width,tn=nt.height,bn=Math.max(innerWidth/en,innerHeight/tn);yt.style.width=en+"px",yt.style.height=tn+"px",Ae.fromTo(yt,{x:nt.x,y:nt.y,scale:1,rotation:-1.3,opacity:1},{x:(innerWidth-en)/2,y:(innerHeight-tn)/2,scale:bn*1.04,rotation:0,duration:vt*.65,ease:"power3.inOut"},0),Ae.to(yt,{opacity:0,duration:vt*.4,ease:"sine.inOut"},vt*.44)}if(pe){const yt=new vn,nt=new Ze,en=new N(.28,1,.62).normalize(),tn=He.clone();Ae.to(lt,{camera:1,duration:vt,ease:"none",onUpdate:()=>{const bn=lt.camera,Ni=Ye.smootherstep(bn,0,.425),pt=Ye.smootherstep(bn,.58,1),Yt=.089/(Math.tan(Ye.degToRad(p.fov*.5))*Math.min(1,p.aspect));tn.copy(He).addScaledVector(en,Ye.lerp(Yt,.084,pt)),p.position.lerpVectors(we,tn,bt?0:Ni),yt.setFromRotationMatrix(nt.lookAt(p.position,He,p.up)),p.quaternion.copy(Re).slerp(yt,Ye.smoothstep(Ni,0,.86)),w.set(bt?0:Ye.clamp((bn-.29)/.6,0,1),n);const ni=Ye.smootherstep(bn,bt?0:.86,1),Bt=ni*60;li.style.maskImage=ni>0?`radial-gradient(ellipse closest-side,transparent ${Bt*2.7}%,black ${Bt*2.7+Math.min(14,Bt)}%)`:""}},0);return}Ae.to(lt,{camera:1,duration:vt,ease:"power2.inOut",onUpdate:()=>{if(bt||W||L.spec.id==="BAD_SIGNAL")return;L.spec.core?At.getPoint(lt.camera,p.position):p.position.lerpVectors(we,rt,lt.camera);const yt=new Ze().lookAt(p.position,He,p.up);p.quaternion.copy(Re).slerp(new vn().setFromRotationMatrix(yt),Ye.smoothstep(lt.camera,0,.49))}},0),ke&&!bt&&!W&&Ae.to(ke,{emissiveIntensity:L.spec.transition.peak,duration:vt*.48,ease:"power2.inOut"},0).to(ke,{emissiveIntensity:L.spec.idle,duration:vt*.52,ease:"power2.inOut"},vt*.48),L.spec.core?Ae.to(le.uniforms.amount,{value:1,duration:vt*.75,ease:"none"},vt*.25):(le.uniforms.mode.value=L.spec.id==="BAD_SIGNAL"?1:2,Ae.to(le.uniforms.cut,{value:1,duration:vt,ease:"none"},0))}function po(){if(!(ye!=="opening"&&ye!=="inside")){if(ye="returning",Xe.dataset.phase=ye,ts++,Me?.spec.action==="file"){be.hide(),Ee();const L=X.prepareStow();if(L){const I={amount:0};X.foley.play("turn",.7),ti=qn.to(I,{amount:1,duration:bt?.1:.42,ease:"power2.inOut",onUpdate:()=>L(I.amount),onComplete:()=>{ti=void 0,X.foley.play("land",.7)}})}Sn?.time()===0&&Sn.time(1e-4,!0);return}if(Hn.cancelTransition(),ht=!!Ae&&Ae.progress()>(Me?.spec.id==="UNFORM"?.41:.16),at){const L=Me?.spec.route;L&&wf(L),at=!1,li.hidden=!1,ge(),fn||(Xe.dataset.context="active"),$i.getDelta(),n.setAnimationLoop(Y)}Ae?.time()===0&&Ae.progress(1,!0).progress(0)}}function Di(){if(ye!=="desk"){if(ye==="inside"&&Me?.spec.action==="file"){const I=T.find(W=>!W.spec.action&&W.spec.route===te);if(I){aa(I,te,Me);return}}Me?.spec.route!==te&&po();return}if(te==="/contact"){oe(!0);return}if(Z){oe(!1);return}if(me.amount>0)return;const L=T.find(I=>I.spec.route===te);L?.spec.action==="file"?sa(L):L?.spec.route&&aa(L,L.spec.route)}G.addEventListener("webglcontextlost",L=>{L.preventDefault(),fn=!0,Xe.dataset.context="lost",Xa.hidden=!1,Xa.textContent="Graphics interrupted. Restoring the scene…"}),G.addEventListener("webglcontextrestored",()=>{fn=!1,O.captureGlass(),w.capture(n,h),Ve(),at||ge(),Xe.dataset.context=at?"paused":"active",Xa.hidden=!0});const $i=new Vv,mi=new N,oa=new de(.5,.5),Ji=new de,mo=new N;function Vl(L){const I=L.world(L.anchor).project(p),W=(I.x/2+.5)*ne,pe=(.5-I.y/2)*$;oi.hidden=!1,oi.style.left=`${Ye.clamp(W-oi.offsetWidth/2,8,Math.max(8,ne-oi.offsetWidth-8))}px`,oi.style.top=`${Ye.clamp(pe-oi.offsetHeight-12,8,Math.max(8,$-oi.offsetHeight-8))}px`,oi.style.opacity=String(_e.amount)}function la(){const L=xe<0?x:y,I=Math.abs(xe),W=tE(me.amount);n.toneMappingExposure=l*(1+1.35*W);const pe=1-Ye.smoothstep(ne,430,750);p.position.copy(g).add(mo.set(L.x*I,L.y*I*I,L.z*I*I-ae*.025)),p.quaternion.copy(v);let Pe=1;if(W>0){const we=mo,Re=new N;Pe=nE(J.focusPoint,pe,Ji,we,Re),p.position.lerp(Re,W);const Ge=new Ze().lookAt(p.position,we,p.up);p.quaternion.slerp(new vn().setFromRotationMatrix(Ge),W)}const Ce=1+W*(Pe-1);p.zoom!==Ce&&(p.zoom=Ce,p.updateProjectionMatrix()),p.updateMatrixWorld()}async function Gl(){const L=new Dt(48,48,{type:Nt,samples:Q}),I=X.view(p.aspect),W=p.clone();W.position.copy(I.eye),W.lookAt(I.focus),W.updateMatrixWorld();const pe=n.getRenderTarget();try{X.reset(),X.place(1,1),X.reveal(),n.setRenderTarget(L),await n.compileAsync(h,W),n.render(h,W),await cr("Setting the light",85),X.reset(),X.place(1,0),n.render(h,W)}finally{n.setRenderTarget(pe),L.dispose(),X.place(0,0)}O.captureGlass(),w.capture(n,h),await cr("Finishing the studio",92),K.selectedObjects=[M.shell],K.enabled=!0,le.enabled=!0,le.uniforms.amount.value=.38,D.readBuffer=D.renderTarget2,D.writeBuffer=D.renderTarget1,D.render(),K.selectedObjects=[],K.enabled=!1,le.enabled=!1,le.uniforms.amount.value=0,D.readBuffer=D.renderTarget2,D.writeBuffer=D.renderTarget1,D.render(),await t,await cr("Ready",100),await fh()}if(la(),await Gl(),!Hn.playing){const L=Wi.querySelector(".enter-studio");Wi.classList.add("waiting"),L.hidden=!1,L.focus({preventScroll:!0}),await new Promise(I=>{Wi.querySelector(".load-file").addEventListener("click",()=>{Hn.enter(),L.disabled=!0,I()},{once:!0})})}const Hl=performance.now();$i.getDelta(),Xe.dataset.phase="desk",Xe.dataset.ready="true",Xe.dataset.contact="closed",ws.hidden=!1,Xe.inert=!1,Wi.classList.add("done"),setTimeout(()=>Wi.remove(),360),window.addEventListener("pagehide",L=>{L.persisted?k.stop():k.dispose(),n.setAnimationLoop(null),!L.persisted&&(Se.disconnect(),qn.globalTimeline.clear(),D.passes.forEach(I=>I.dispose()),D.dispose(),be.dispose(),w.dispose(),O.dispose(),X.dispose(),n.dispose(),n.forceContextLoss())}),window.addEventListener("pageshow",L=>{L.persisted&&!at&&($i.getDelta(),n.setAnimationLoop(Y))});let Wl=0,C=0;function Y(){const L=$i.getDelta();if(li.hidden)return;const I=Math.min(.09,L),W=Te.time()+(r?I:-I);Te.time(Ye.clamp(W,0,Te.duration()));const pe=bt?1:Ye.smoothstep(performance.now()-Hl,75,820);if(O.crackle($i.elapsedTime,bt,pe),w.warmup(pe),Sn&&Me?.spec.action==="file"&&!ti&&(ye==="opening"||ye==="returning")){const we=ye==="opening"?I:-I*1.22;Sn.time(Ye.clamp(Sn.time()+we,0,Sn.duration()))}if(Ae&&(ye==="opening"||ye==="returning")){const we=Me?.spec.id==="UNFORM",Re=ye==="returning",Ge=we&&Re?1.38:1,He=Re?-I*Ge:I,Ne=ye==="opening"&&!Ke?Ae.duration()*.43:Ae.duration(),rt=ye==="opening"?1-Ae.progress():Ae.progress(),xt=we?Re?.105:.355:Me?.spec.id==="LUMEN"?.18:.08;ht&&Me&&(!we||Ke||Re)&&rt<=1-(bt?0:xt)&&(ht=!1,Hn.transition(Me.spec.id,Re,Ae.duration()*rt/Ge)),Ae.time(Ye.clamp(Ae.time()+He,0,Ne))}if(at)return;if(ye==="inside"&&Me?.spec.action==="file"&&X.follow(I,be.busy),ye==="desk"){const we=Math.min(.3,L);xe=ee.settle(E,we,bt?11:4.7),ae=ce.settle(ie,we,bt?11:4.7);const Re=Z&&ue&&!Le&&!he,Ge=1-Math.exp(-I*8);if(Ji.x=Ye.lerp(Ji.x,Re&&!bt?P.x:0,Ge),Ji.y=Ye.lerp(Ji.y,Re&&!bt?P.y:0,Ge),la(),!Le){const He=ue&&!he?Ue():void 0;Oe(He?.artifact),J.highlight(He?.card??-1),Or&&(Xe.dataset.cardHit=String(He?.card??"")),G.style.cursor=He?.artifact||(He?.card??-1)>=0?"pointer":""}}const Pe=r||T.find(we=>K.selectedObjects[0]===we.shell),Ce=Pe===A&&me.amount>.003;if(Pe&&_e.amount>.001&&!Ce?Vl(Pe):oi.hidden=!0,K.enabled=_e.amount>.012&&!Ce,K.edgeStrength=_e.amount*1.25,Me&&Ae&&(mi.copy(Me.world(Me.target)).project(p),le.uniforms.center.value.set(Ye.clamp(mi.x*.5+.5,0,1),Ye.clamp(mi.y*.5+.5,0,1)).lerp(oa,Ye.smoothstep(le.uniforms.amount.value,.35,.9)),Sn&&le.uniforms.center.value.copy(oa),le.uniforms.time.value=Ae.time(),Me.spec.route&&qg(Me.spec.route,Xe.getBoundingClientRect()),!bt&&Me.spec.id==="BAD_SIGNAL"&&ye!=="inside"&&Yg(Ae.progress(),ye==="returning")),le.enabled=le.uniforms.amount.value>1e-4||le.uniforms.cut.value>1e-4,C+=I,H.uniforms.frame.value=bt?0:Math.floor(C*12)%128,performance.now()<Be&&Ve(),fn||(n.info.reset(),n.info.autoReset=!1,D.readBuffer=D.renderTarget2,D.writeBuffer=D.renderTarget1,D.render()),Mn){const we=Mn;Mn=void 0,Ef(),at=!0,li.hidden=!0,n.setAnimationLoop(null),n.setSize(1,1,!1),D.setSize(1,1),fn||(Xe.dataset.context="paused"),jg(we)}if(Or&&++Wl%3===0){Xe.dataset.camera=p.position.toArray().map(He=>He.toFixed(5)).join(","),Xe.dataset.cameraSettled=String(xe===E&&ae===ie),Xe.dataset.fps=Math.round(1/Math.max(.001,L)).toString(),Xe.dataset.journey=Ae?.time().toFixed(2)||"",Xe.dataset.calls=String(n.info.render.calls);const we=M.world(M.target).project(p);Xe.dataset.target=`${(we.x*.5+.5)*ne},${(.5-we.y*.5)*$}`,Xe.dataset.cardSlide=me.amount.toFixed(3);const Re=J.linkPoint(2,mi).project(p);Xe.dataset.cardLink=`${(Re.x*.5+.5)*ne},${(.5-Re.y*.5)*$}`;const Ge=mi.copy(j).project(p);Xe.dataset.nameplatePoint=`${Ge.x*.5+.5},${.5-Ge.y*.5}`}}return n.setAnimationLoop(Y),{hasArchive:()=>!!Sn,setRoute(L){te=L,Di()}}}const SE=yE().catch(r=>{Hn.dispose(),console.error(r),Wi.remove(),Xe.inert=!1,Xa.hidden=!1,Xa.textContent="The scene could not load. Reload the page or check WebGL 2 support."});export{SE as deskReady};
