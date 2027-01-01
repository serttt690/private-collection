import{i as qn,w as ll,n as cl,s as En,m as mt,p as qg,r as jg,g as fs,c as Pf,a as Lf,b as $l,f as If,d as Yg,e as Df,h as Kg,v as Zg,j as Nf}from"./index-CoUMu-kr.js";const Mh="183",$g=0,Uf=1,Jg=2,ka=1,Qg=2,Da=3,pi=0,sn=1,Yt=2,An=0,Os=1,xl=2,Ff=3,Of=4,e0=5,jr=100,t0=101,n0=102,i0=103,r0=104,s0=200,a0=201,o0=202,l0=203,Qc=204,eu=205,c0=206,u0=207,h0=208,f0=209,d0=210,p0=211,m0=212,g0=213,_0=214,tu=0,nu=1,iu=2,Hs=3,ru=4,su=5,au=6,ou=7,jp=0,v0=1,x0=2,Ci=0,Sh=1,bh=2,Th=3,wh=4,Eh=5,Ul=6,Ah=7,Bf="attached",y0="detached",Yp=300,ns=301,Ws=302,Jl=303,Ql=304,Fl=306,Ki=1e3,Ti=1001,yl=1002,Zt=1003,Kp=1004,Na=1005,$t=1006,ul=1007,di=1008,kn=1009,Zp=1010,$p=1011,Qa=1012,Ch=1013,Li=1014,Jn=1015,Ot=1016,Rh=1017,Ph=1018,eo=1020,Jp=35902,Qp=35899,em=1021,tm=1022,Qn=1023,Zi=1026,Kr=1027,Lh=1028,Ih=1029,Xs=1030,Dh=1031,Nh=1033,hl=33776,fl=33777,dl=33778,pl=33779,lu=35840,cu=35841,uu=35842,hu=35843,fu=36196,du=37492,pu=37496,mu=37488,gu=37489,_u=37490,vu=37491,xu=37808,yu=37809,Mu=37810,Su=37811,bu=37812,Tu=37813,wu=37814,Eu=37815,Au=37816,Cu=37817,Ru=37818,Pu=37819,Lu=37820,Iu=37821,Du=36492,Nu=36494,Uu=36495,Fu=36283,Ou=36284,Bu=36285,ku=36286,to=2300,no=2301,ec=2302,kf=2303,zf=2400,Vf=2401,Gf=2402,M0=2500,S0=0,nm=1,zu=2,b0=3200,im=3201,rm=0,T0=1,fr="",Et="srgb",Mn="srgb-linear",Ml="linear",gt="srgb",ds=7680,Hf=519,w0=512,E0=513,A0=514,Uh=515,C0=516,R0=517,Fh=518,P0=519,Vu=35044,Wf="300 es",wi=2e3,io=2001;function L0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function I0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ro(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function D0(){const r=ro("canvas");return r.style.display="block",r}const Xf={};function Sl(...r){const e="THREE."+r.shift();console.log(e,...r)}function sm(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=sm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function $e(...r){r=sm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function bl(...r){const e=r.join(" ");e in Xf||(Xf[e]=!0,We(...r))}function N0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const U0={[tu]:nu,[iu]:au,[ru]:ou,[Hs]:su,[nu]:tu,[au]:iu,[ou]:ru,[su]:Hs};class aa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qf=1234567;const za=Math.PI/180,qs=180/Math.PI;function ii(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ot(r,e,t){return Math.max(e,Math.min(t,r))}function Oh(r,e){return(r%e+e)%e}function F0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function O0(r,e,t){return r!==e?(t-r)/(e-r):0}function Va(r,e,t){return(1-t)*r+t*e}function B0(r,e,t,n){return Va(r,e,1-Math.exp(-t*n))}function k0(r,e=1){return e-Math.abs(Oh(r,e*2)-e)}function z0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function V0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function G0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function H0(r,e){return r+Math.random()*(e-r)}function W0(r){return r*(.5-Math.random())}function X0(r){r!==void 0&&(qf=r);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(r){return r*za}function j0(r){return r*qs}function Y0(r){return(r&r-1)===0&&r!==0}function K0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Z0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $0(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*u,l*h,l*f,o*c);break;case"YZY":r.set(l*f,o*u,l*h,o*c);break;case"ZXZ":r.set(l*h,l*f,o*u,o*c);break;case"XZX":r.set(o*u,l*m,l*d,o*c);break;case"YXY":r.set(l*d,o*u,l*m,o*c);break;case"ZYZ":r.set(l*m,l*d,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ke={DEG2RAD:za,RAD2DEG:qs,generateUUID:ii,clamp:ot,euclideanModulo:Oh,mapLinear:F0,inverseLerp:O0,lerp:Va,damp:B0,pingpong:k0,smoothstep:z0,smootherstep:V0,randInt:G0,randFloat:H0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:j0,isPowerOfTwo:Y0,ceilPowerOfTwo:K0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:$0,normalize:xt,denormalize:hi};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[a+0],d=s[a+1],m=s[a+2],_=s[a+3];if(h!==_||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*_;g<0&&(f=-f,d=-d,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);p=Math.sin(p*v)/x,o=Math.sin(o*v)/x,l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+_*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=i+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tc=new L,jf=new yn;class st{constructor(e,t,n,i,s,a,o,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],x=i[4],y=i[7],T=i[2],w=i[5],A=i[8];return s[0]=a*_+o*v+l*T,s[3]=a*g+o*x+l*w,s[6]=a*p+o*y+l*A,s[1]=c*_+u*v+h*T,s[4]=c*g+u*x+h*w,s[7]=c*p+u*y+h*A,s[2]=f*_+d*v+m*T,s[5]=f*g+d*x+m*w,s[8]=f*p+d*y+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nc.makeScale(e,t)),this}rotate(e){return this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nc=new st,Yf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){const r={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fr?Ml:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return bl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return bl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Mn]:{primaries:e,whitePoint:n,transfer:Ml,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),r}const ut=J0();function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ps;class Q0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=ro("canvas")),ps.width=e.width,ps.height=e.height;const i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ro("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e_=0;class Bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ic(i[a].image)):s.push(ic(i[a]))}else s=ic(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ic(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Q0.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let t_=0;const rc=new L;class Kt extends aa{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Ti,i=Ti,s=$t,a=di,o=Qn,l=kn,c=Kt.DEFAULT_ANISOTROPY,u=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ii(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Yp;Kt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(d+1)/2,T=(p+1)/2,w=(u+f)/4,A=(h+_)/4,M=(m+g)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=w/n,s=A/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=M/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=A/s,i=M/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n_ extends aa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const i={width:e,height:t,depth:n.depth},s=new Kt(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ft extends n_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class am extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i_ extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Je{constructor(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,g){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,g)}set(e,t,n,i,s,a,o,l,c,u,h,f,d,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ms.setFromMatrixColumn(e,0).length(),s=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,d=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f+_*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,s_)}lookAt(e,t,n){const i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),nr.crossVectors(n,Un),nr.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),nr.crossVectors(n,Un)),nr.normalize(),So.crossVectors(Un,nr),i[0]=nr.x,i[4]=So.x,i[8]=Un.x,i[1]=nr.y,i[5]=So.y,i[9]=Un.y,i[2]=nr.z,i[6]=So.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],x=n[7],y=n[11],T=n[15],w=i[0],A=i[4],M=i[8],b=i[12],D=i[1],R=i[5],N=i[9],U=i[13],H=i[2],V=i[6],O=i[10],B=i[14],oe=i[3],re=i[7],ae=i[11],se=i[15];return s[0]=a*w+o*D+l*H+c*oe,s[4]=a*A+o*R+l*V+c*re,s[8]=a*M+o*N+l*O+c*ae,s[12]=a*b+o*U+l*B+c*se,s[1]=u*w+h*D+f*H+d*oe,s[5]=u*A+h*R+f*V+d*re,s[9]=u*M+h*N+f*O+d*ae,s[13]=u*b+h*U+f*B+d*se,s[2]=m*w+_*D+g*H+p*oe,s[6]=m*A+_*R+g*V+p*re,s[10]=m*M+_*N+g*O+p*ae,s[14]=m*b+_*U+g*B+p*se,s[3]=v*w+x*D+y*H+T*oe,s[7]=v*A+x*R+y*V+T*re,s[11]=v*M+x*N+y*O+T*ae,s[15]=v*b+x*U+y*B+T*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=l*d-c*f,x=o*d-c*h,y=o*f-l*h,T=a*d-c*u,w=a*f-l*u,A=a*h-o*u;return t*(_*v-g*x+p*y)-n*(m*v-g*T+p*w)+i*(m*x-_*T+p*A)-s*(m*y-_*w+g*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*o-n*a,x=t*l-i*a,y=t*c-s*a,T=n*l-i*o,w=n*c-s*o,A=i*c-s*l,M=u*_-h*m,b=u*g-f*m,D=u*p-d*m,R=h*g-f*_,N=h*p-d*_,U=f*p-d*g,H=v*U-x*N+y*R+T*D-w*b+A*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(o*U-l*N+c*R)*V,e[1]=(i*N-n*U-s*R)*V,e[2]=(_*A-g*w+p*T)*V,e[3]=(f*w-h*A-d*T)*V,e[4]=(l*D-a*U-c*b)*V,e[5]=(t*U-i*D+s*b)*V,e[6]=(g*y-m*A-p*x)*V,e[7]=(u*A-f*y+d*x)*V,e[8]=(a*N-o*D+c*M)*V,e[9]=(n*D-t*N-s*M)*V,e[10]=(m*w-_*y+p*v)*V,e[11]=(h*y-u*w-d*v)*V,e[12]=(o*b-a*R-l*M)*V,e[13]=(t*R-n*b+i*M)*V,e[14]=(_*x-m*T-g*v)*V,e[15]=(u*T-h*x+f*v)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,m=s*h,_=a*u,g=a*h,p=o*h,v=l*c,x=l*u,y=l*h,T=n.x,w=n.y,A=n.z;return i[0]=(1-(_+p))*T,i[1]=(d+y)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+p))*w,i[6]=(g+v)*w,i[7]=0,i[8]=(m+x)*A,i[9]=(g-v)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(i[0],i[1],i[2]).length();const o=ms.set(i[4],i[5],i[6]).length(),l=ms.set(i[8],i[9],i[10]).length();s<0&&(a=-a),ai.copy(this);const c=1/a,u=1/o,h=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=wi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===wi)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===io)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=wi,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===wi)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===io)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ms=new L,ai=new Je,r_=new L(0,0,0),s_=new L(1,1,1),nr=new L,So=new L,Un=new L,Zf=new Je,$f=new yn;class Ii{constructor(e=0,t=0,n=0,i=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a_=0;const Jf=new L,gs=new yn,Oi=new Je,bo=new L,ga=new L,o_=new L,l_=new yn,Qf=new L(1,0,0),ed=new L(0,1,0),td=new L(0,0,1),nd={type:"added"},c_={type:"removed"},_s={type:"childadded",child:null},sc={type:"childremoved",child:null};class It extends aa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new L,t=new Ii,n=new yn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new st}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ga,bo,this.up):Oi.lookAt(bo,ga,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(Oi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),_s.child=e,this.dispatchEvent(_s),_s.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c_),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,o_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ei extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u_={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},To={h:0,s:0,l:0};function oc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Oh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=oc(a,s,e+1/3),this.g=oc(a,s,e),this.b=oc(a,s,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const n=om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ut.workingToColorSpace(cn.copy(this),e),Math.round(ot(cn.r*255,0,255))*65536+Math.round(ot(cn.g*255,0,255))*256+Math.round(ot(cn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);const n=cn.r,i=cn.g,s=cn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Et){ut.workingToColorSpace(cn.copy(this),e);const t=cn.r,n=cn.g,i=cn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(To);const n=Va(ir.h,To.h,t),i=Va(ir.s,To.s,t),s=Va(ir.l,To.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ye;Ye.NAMES=om;class lm extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oi=new L,Bi=new L,lc=new L,ki=new L,vs=new L,xs=new L,id=new L,cc=new L,uc=new L,hc=new L,fc=new _t,dc=new _t,pc=new _t;class fi{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){oi.subVectors(i,t),Bi.subVectors(n,t),lc.subVectors(e,t);const a=oi.dot(oi),o=oi.dot(Bi),l=oi.dot(lc),c=Bi.dot(Bi),u=Bi.dot(lc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),pc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fc,s.x),a.addScaledVector(dc,s.y),a.addScaledVector(pc,s.z),a}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Bi.subVectors(e,t),oi.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),oi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;vs.subVectors(i,n),xs.subVectors(s,n),cc.subVectors(e,n);const l=vs.dot(cc),c=xs.dot(cc);if(l<=0&&c<=0)return t.copy(n);uc.subVectors(e,i);const u=vs.dot(uc),h=xs.dot(uc);if(u>=0&&h<=u)return t.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(vs,a);hc.subVectors(e,s);const d=vs.dot(hc),m=xs.dot(hc);if(m>=0&&d<=m)return t.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(xs,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return id.subVectors(s,i),o=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(id,o);const p=1/(g+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(vs,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class si{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Eo.subVectors(this.max,_a),ys.subVectors(e.a,_a),Ms.subVectors(e.b,_a),Ss.subVectors(e.c,_a),rr.subVectors(Ms,ys),sr.subVectors(Ss,Ms),Dr.subVectors(ys,Ss);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Dr.z,Dr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Dr.z,0,-Dr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Dr.y,Dr.x,0];return!mc(t,ys,Ms,Ss,Eo)||(t=[1,0,0,0,1,0,0,0,1],!mc(t,ys,Ms,Ss,Eo))?!1:(Ao.crossVectors(rr,sr),t=[Ao.x,Ao.y,Ao.z],mc(t,ys,Ms,Ss,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new L,new L,new L,new L,new L,new L,new L,new L],li=new L,wo=new si,ys=new L,Ms=new L,Ss=new L,rr=new L,sr=new L,Dr=new L,_a=new L,Eo=new L,Ao=new L,Nr=new L;function mc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Nr.fromArray(r,s);const o=i.x*Math.abs(Nr.x)+i.y*Math.abs(Nr.y)+i.z*Math.abs(Nr.z),l=e.dot(Nr),c=t.dot(Nr),u=n.dot(Nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const qt=new L,Co=new _e;let h_=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vu&&(e.usage=this.usage),e}}class cm extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class um extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const f_=new si,va=new L,gc=new L;class Ni{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):f_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(gc)),this.expandByPoint(va.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let d_=0;const jn=new Je,_c=new It,bs=new L,Fn=new si,xa=new si,en=new L;class Xt extends aa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?um:cm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Fn.min,xa.min),Fn.expandByPoint(en),en.addVectors(Fn.max,xa.max),Fn.expandByPoint(en)):(Fn.expandByPoint(xa.min),Fn.expandByPoint(xa.max))}Fn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)en.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(en));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(e,c),en.add(bs)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new L,l[M]=new L;const c=new L,u=new L,h=new L,f=new _e,d=new _e,m=new _e,_=new L,g=new L;function p(M,b,D){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,D),f.fromBufferAttribute(s,M),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,D),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),o[M].add(_),o[b].add(_),o[D].add(_),l[M].add(g),l[b].add(g),l[D].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let M=0,b=v.length;M<b;++M){const D=v[M],R=D.start,N=D.count;for(let U=R,H=R+N;U<H;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new L,y=new L,T=new L,w=new L;function A(M){T.fromBufferAttribute(i,M),w.copy(T);const b=o[M];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(w,b);const R=y.dot(l[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,R)}for(let M=0,b=v.length;M<b;++M){const D=v[M],R=D.start,N=D.count;for(let U=R,H=R+N;U<H;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,s=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new fn(f,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class p_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new L;class zh{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Sl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let m_=0;class Ri extends aa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eu,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==eu&&(n.blendDst=this.blendDst),this.blendEquation!==jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vi=new L,vc=new L,Ro=new L,ar=new L,xc=new L,Po=new L,yc=new L;class _o{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vc.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(vc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=ar.dot(this.direction),l=-ar.dot(Ro),c=ar.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vc).addScaledVector(Ro,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,i,s){xc.subVectors(t,e),Po.subVectors(n,e),yc.crossVectors(xc,Po);let a=this.direction.dot(yc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ar.subVectors(this.origin,e);const l=o*this.direction.dot(Po.crossVectors(ar,Po));if(l<0)return null;const c=o*this.direction.dot(xc.cross(ar));if(c<0||l+c>a)return null;const u=-o*ar.dot(yc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ei extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rd=new Je,Ur=new _o,Lo=new Ni,sd=new L,Io=new L,Do=new L,No=new L,Mc=new L,Uo=new L,ad=new L,Fo=new L;class et extends It{constructor(e=new Xt,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Mc.fromBufferAttribute(h,e),a?Uo.addScaledVector(Mc,u):Uo.addScaledVector(Mc.sub(t),u))}t.add(Uo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Ur.copy(e.ray).recast(e.near),!(Lo.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Lo,sd)===null||Ur.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(rd.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=x;y<T;y+=3){const w=o.getX(y),A=o.getX(y+1),M=o.getX(y+2);i=Oo(this,p,e,n,c,u,h,w,A,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);i=Oo(this,a,e,n,c,u,h,v,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=x;y<T;y+=3){const w=y,A=y+1,M=y+2;i=Oo(this,p,e,n,c,u,h,w,A,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const v=g,x=g+1,y=g+2;i=Oo(this,a,e,n,c,u,h,v,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function g_(r,e,t,n,i,s,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===pi,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:r}}function Oo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Io),r.getVertexPosition(l,Do),r.getVertexPosition(c,No);const u=g_(r,e,t,n,Io,Do,No,ad);if(u){const h=new L;fi.getBarycoord(ad,Io,Do,No,h),i&&(u.uv=fi.getInterpolatedAttribute(i,o,l,c,h,new _e)),s&&(u.uv1=fi.getInterpolatedAttribute(s,o,l,c,h,new _e)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};fi.getNormal(Io,Do,No,f.normal),u.face=f,u.barycoord=h}return u}const od=new L,ld=new _t,cd=new _t,__=new L,ud=new Je,Bo=new L,Sc=new Ni,hd=new Je,bc=new _o;class v_ extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingSphere.expandByPoint(Bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),e.ray.intersectsSphere(Sc)!==!1&&(hd.copy(i).invert(),bc.copy(e.ray).applyMatrix4(hd),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ld.fromBufferAttribute(i.attributes.skinIndex,e),cd.fromBufferAttribute(i.attributes.skinWeight,e),od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=cd.getComponent(s);if(a!==0){const o=ld.getComponent(s);ud.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(__.copy(od).applyMatrix4(ud),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class hm extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vh extends Kt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Zt,u=Zt,h,f){super(null,a,o,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fd=new Je,x_=new Je;class Gh{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:x_;fd.multiplyMatrices(o,t[s]),fd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Gh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Vh(t,e,e,Qn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(We("Skeleton: No bone found with UUID:",s),a=new hm),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Gu extends fn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new Je,dd=new Je,ko=[],pd=new si,y_=new Je,ya=new et,Ma=new Ni;class M_ extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,y_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),pd.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(pd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Ma.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ts),dd.multiplyMatrices(n,Ts),ya.matrixWorld=dd,ya.raycast(e,ko);for(let a=0,o=ko.length;a<o;a++){const l=ko[a];l.instanceId=s,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vh(new Float32Array(i*this.count),i,this.count,Lh,Jn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Tc=new L,S_=new L,b_=new st;class Wi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Tc.subVectors(n,t).cross(S_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Tc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||b_.getNormalMatrix(e),i=this.coplanarPoint(Tc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new Ni,T_=new _e(.5,.5),zo=new L;class Hh{constructor(e=new Wi,t=new Wi,n=new Wi,i=new Wi,s=new Wi,a=new Wi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],_=s[9],g=s[10],p=s[11],v=s[12],x=s[13],y=s[14],T=s[15];if(i[0].setComponents(c-a,d-u,p-m,T-v).normalize(),i[1].setComponents(c+a,d+u,p+m,T+v).normalize(),i[2].setComponents(c+o,d+h,p+_,T+x).normalize(),i[3].setComponents(c-o,d-h,p-_,T-x).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,p-g,T-y).normalize();else if(i[4].setComponents(c-l,d-f,p-g,T-y).normalize(),t===wi)i[5].setComponents(c+l,d+f,p+g,T+y).normalize();else if(t===io)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);const t=T_.distanceTo(e.center);return Fr.radius=.7071067811865476+t,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(zo.x=i.normal.x>0?e.max.x:e.min.x,zo.y=i.normal.y>0?e.max.y:e.min.y,zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fm extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tl=new L,wl=new L,md=new Je,Sa=new _o,Vo=new Ni,wc=new L,gd=new L;class Wh extends It{constructor(e=new Xt,t=new fm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Tl.fromBufferAttribute(t,i-1),wl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tl.distanceTo(wl);e.setAttribute("lineDistance",new pt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=s,e.ray.intersectsSphere(Vo)===!1)return;md.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(md);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){const p=u.getX(_),v=u.getX(_+1),x=Go(this,e,Sa,l,p,v,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(d),p=Go(this,e,Sa,l,_,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){const p=Go(this,e,Sa,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Go(this,e,Sa,l,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Go(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Tl.fromBufferAttribute(o,i),wl.fromBufferAttribute(o,s),t.distanceSqToSegment(Tl,wl,wc,gd)>n)return;wc.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:gd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const _d=new L,vd=new L;class w_ extends Wh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_d.fromBufferAttribute(t,i),vd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_d.distanceTo(vd);e.setAttribute("lineDistance",new pt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E_ extends Wh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class dm extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xd=new Je,Hu=new _o,Ho=new Ni,Wo=new L;class A_ extends It{constructor(e=new Xt,t=new dm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=s,e.ray.intersectsSphere(Ho)===!1)return;xd.copy(i).invert(),Hu.copy(e.ray).applyMatrix4(xd);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Wo.fromBufferAttribute(h,g),yd(Wo,g,l,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Wo.fromBufferAttribute(h,m),yd(Wo,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yd(r,e,t,n,i,s,a){const o=Hu.distanceSqToPoint(r);if(o<t){const l=new L;Hu.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pm extends Kt{constructor(e=[],t=ns,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Er extends Kt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class so extends Kt{constructor(e,t,n=Li,i,s,a,o=Zt,l=Zt,c,u=Zi,h=1){if(u!==Zi&&u!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class C_ extends so{constructor(e,t=Li,n=ns,i,s,a=Zt,o=Zt,l,c=Zi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mm extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ar extends Xt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(_,g,p,v,x,y,T,w,A,M,b){const D=y/A,R=T/M,N=y/2,U=T/2,H=w/2,V=A+1,O=M+1;let B=0,oe=0;const re=new L;for(let ae=0;ae<O;ae++){const se=ae*R-U;for(let z=0;z<V;z++){const Z=z*D-N;re[_]=Z*v,re[g]=se*x,re[p]=H,c.push(re.x,re.y,re.z),re[_]=0,re[g]=0,re[p]=w>0?1:-1,u.push(re.x,re.y,re.z),h.push(z/A),h.push(1-ae/M),B+=1}}for(let ae=0;ae<M;ae++)for(let se=0;se<A;se++){const z=f+se+V*ae,Z=f+se+V*(ae+1),pe=f+(se+1)+V*(ae+1),j=f+(se+1)+V*ae;l.push(z,Z,j),l.push(Z,pe,j),oe+=6}o.addGroup(d,oe,b),d+=oe,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xh extends Xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new L,u=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ol extends Xt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function v(){const y=new L,T=new L;let w=0;const A=(t-e)/n;for(let M=0;M<=s;M++){const b=[],D=M/s,R=D*(t-e)+e;for(let N=0;N<=i;N++){const U=N/i,H=U*l+o,V=Math.sin(H),O=Math.cos(H);T.x=R*V,T.y=-D*n+g,T.z=R*O,h.push(T.x,T.y,T.z),y.set(V,A,O).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-D),b.push(m++)}_.push(b)}for(let M=0;M<i;M++)for(let b=0;b<s;b++){const D=_[b][M],R=_[b+1][M],N=_[b+1][M+1],U=_[b][M+1];(e>0||b!==0)&&(u.push(D,R,U),w+=3),(t>0||b!==s-1)&&(u.push(R,N,U),w+=3)}c.addGroup(p,w,0),p+=w}function x(y){const T=m,w=new _e,A=new L;let M=0;const b=y===!0?e:t,D=y===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,g*D,0),f.push(0,D,0),d.push(.5,.5),m++;const R=m;for(let N=0;N<=i;N++){const H=N/i*l+o,V=Math.cos(H),O=Math.sin(H);A.x=b*O,A.y=g*D,A.z=b*V,h.push(A.x,A.y,A.z),f.push(0,D,0),w.x=V*.5+.5,w.y=O*.5*D+.5,d.push(w.x,w.y),m++}for(let N=0;N<i;N++){const U=T+N,H=R+N;y===!0?u.push(H,H+1,U):u.push(H+1,H,U),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qh extends Xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),u(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new L,y=new L,T=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],y),d(t[w+2],T),l(x,y,T,v)}function l(v,x,y,T){const w=T+1,A=[];for(let M=0;M<=w;M++){A[M]=[];const b=v.clone().lerp(y,M/w),D=x.clone().lerp(y,M/w),R=w-M;for(let N=0;N<=R;N++)N===0&&M===w?A[M][N]=b:A[M][N]=b.clone().lerp(D,N/R)}for(let M=0;M<w;M++)for(let b=0;b<2*(w-M)-1;b++){const D=Math.floor(b/2);b%2===0?(f(A[M][D+1]),f(A[M+1][D]),f(A[M][D])):(f(A[M][D+1]),f(A[M+1][D+1]),f(A[M+1][D]))}}function c(v){const x=new L;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(v),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const v=new L;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const y=g(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(y,1-T)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){const x=a[v+0],y=a[v+2],T=a[v+4],w=Math.max(x,y,T),A=Math.min(x,y,T);w>.9&&A<.1&&(x<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,x){const y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const v=new L,x=new L,y=new L,T=new L,w=new _e,A=new _e,M=new _e;for(let b=0,D=0;b<s.length;b+=9,D+=6){v.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(a[D+0],a[D+1]),A.set(a[D+2],a[D+3]),M.set(a[D+4],a[D+5]),T.copy(v).add(x).add(y).divideScalar(3);const R=g(T);_(w,D+0,v,R),_(A,D+2,x,R),_(M,D+4,y,R)}}function _(v,x,y,T){T<0&&v.x===1&&(a[x]=v.x-1),y.x===0&&y.z===0&&(a[x]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.vertices,e.indices,e.radius,e.detail)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new _e:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],s=[],a=[],o=new L,l=new Je;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ot(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ot(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class jh extends Ui{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class R_ extends jh{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Xo=new L,Ec=new Yh,Ac=new Yh,Cc=new Yh;class gm extends Ui{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(Xo.subVectors(i[0],i[1]).add(i[0]),c=Xo);const h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Xo.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ec.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,g),Ac.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,g),Cc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ac.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Cc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ec.calc(l),Ac.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Md(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function P_(r,e){const t=1-r;return t*t*e}function L_(r,e){return 2*(1-r)*r*e}function I_(r,e){return r*r*e}function Ga(r,e,t,n){return P_(r,e)+L_(r,t)+I_(r,n)}function D_(r,e){const t=1-r;return t*t*t*e}function N_(r,e){const t=1-r;return 3*t*t*r*e}function U_(r,e){return 3*(1-r)*r*r*e}function F_(r,e){return r*r*r*e}function Ha(r,e,t,n,i){return D_(r,e)+N_(r,t)+U_(r,n)+F_(r,i)}class _m extends Ui{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,s.x,a.x,o.x),Ha(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class O_ extends Ui{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,s.x,a.x,o.x),Ha(e,i.y,s.y,a.y,o.y),Ha(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vm extends Ui{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class B_ extends Ui{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xm extends Ui{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ga(e,i.x,s.x,a.x),Ga(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class k_ extends Ui{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ga(e,i.x,s.x,a.x),Ga(e,i.y,s.y,a.y),Ga(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ym extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Md(o,l.x,c.x,u.x,h.x),Md(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new _e().fromArray(i))}return this}}var Wu=Object.freeze({__proto__:null,ArcCurve:R_,CatmullRomCurve3:gm,CubicBezierCurve:_m,CubicBezierCurve3:O_,EllipseCurve:jh,LineCurve:vm,LineCurve3:B_,QuadraticBezierCurve:xm,QuadraticBezierCurve3:k_,SplineCurve:ym});class z_ extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Wu[i.type]().fromJSON(i))}return this}}class Sd extends z_{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vm(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new xm(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new _m(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ym(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const c=new jh(e,t,n,i,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mm extends Sd{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Sd().fromJSON(i))}return this}}function V_(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Sm(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=q_(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let u=o,h=l;for(let f=t;f<i;f+=t){const d=r[f],m=r[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ao(s,a,t,o,l,c,0),a}function Sm(r,e,t,n,i){let s;if(i===iv(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=bd(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=bd(a/n|0,r[a],r[a+1],s);return s&&js(s,s.next)&&(lo(s),s=s.next),s}function is(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(js(t,t.next)||Bt(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(r,e,t,n,i,s,a){if(!r)return;!a&&s&&$_(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?H_(r,n,i,s):G_(r)){e.push(l.i,r.i,c.i),lo(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=W_(is(r),e),ao(r,e,t,n,i,s,2)):a===2&&X_(r,e,t,n,i,s):ao(is(r),e,t,n,i,s,1);break}}}function G_(r){const e=r.prev,t=r,n=r.next;if(Bt(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,s,a),h=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Ua(i,o,s,l,a,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function H_(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Bt(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,u=i.y,h=s.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),_=Math.max(o,l,c),g=Math.max(u,h,f),p=Xu(d,m,e,t,n),v=Xu(_,g,e,t,n);let x=r.prevZ,y=r.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ua(o,u,l,h,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Ua(o,u,l,h,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Ua(o,u,l,h,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Ua(o,u,l,h,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function W_(r,e){let t=r;do{const n=t.prev,i=t.next.next;!js(n,i)&&Tm(n,t,t.next,i)&&oo(n,i)&&oo(i,n)&&(e.push(n.i,t.i,i.i),lo(t),lo(t.next),t=r=i),t=t.next}while(t!==r);return is(t)}function X_(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let l=wm(a,o);a=is(a,a.next),l=is(l,l.next),ao(a,e,t,n,i,s,0),ao(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function q_(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=Sm(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Q_(c))}i.sort(j_);for(let s=0;s<i.length;s++)t=Y_(i[s],t);return t}function j_(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Y_(r,e){const t=K_(r,e);if(!t)return e;const n=wm(t,r);return is(n,n.next),is(t,t.next)}function K_(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(js(r,t))return t;do{if(js(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);oo(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Z_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Z_(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function $_(r,e,t,n){let i=r;do i.z===0&&(i.z=Xu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,J_(i)}function J_(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Xu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Q_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function bm(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ua(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&bm(r,e,t,n,i,s,a,o)}function ev(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!tv(r,e)&&(oo(r,e)&&oo(e,r)&&nv(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||js(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function js(r,e){return r.x===e.x&&r.y===e.y}function Tm(r,e,t,n){const i=jo(Bt(r,e,t)),s=jo(Bt(r,e,n)),a=jo(Bt(t,n,r)),o=jo(Bt(t,n,e));return!!(i!==s&&a!==o||i===0&&qo(r,t,e)||s===0&&qo(r,n,e)||a===0&&qo(t,r,n)||o===0&&qo(t,e,n))}function qo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function jo(r){return r>0?1:r<0?-1:0}function tv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function oo(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function nv(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function wm(r,e){const t=qu(r.i,r.x,r.y),n=qu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bd(r,e,t,n){const i=qu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function qu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iv(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class rv{static triangulate(e,t,n=2){return V_(e,t,n)}}class Ns{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ns.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Td(e),wd(n,e);let a=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,wd(n,t[l]);const o=rv.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Td(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function wd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Kh extends Xt{constructor(e=new Mm([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:sv;let x,y=!1,T,w,A,M;if(p){x=p.getSpacedPoints(u),y=!0,f=!1;const le=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,le),w=new L,A=new L,M=new L}f||(g=0,d=0,m=0,_=0);const b=o.extractPoints(c);let D=b.shape;const R=b.holes;if(!Ns.isClockWise(D)){D=D.reverse();for(let le=0,ue=R.length;le<ue;le++){const he=R[le];Ns.isClockWise(he)&&(R[le]=he.reverse())}}function U(le){const he=10000000000000001e-36;let be=le[0];for(let P=1;P<=le.length;P++){const Oe=P%le.length,Ie=le[Oe],$=Ie.x-be.x,ne=Ie.y-be.y,E=$*$+ne*ne,S=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(be.x),Math.abs(be.y)),F=he*S*S;if(E<=F){le.splice(Oe,1),P--;continue}be=Ie}}U(D),R.forEach(U);const H=R.length,V=D;for(let le=0;le<H;le++){const ue=R[le];D=D.concat(ue)}function O(le,ue,he){return ue||$e("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ue,he)}const B=D.length;function oe(le,ue,he){let be,P,Oe;const Ie=le.x-ue.x,$=le.y-ue.y,ne=he.x-le.x,E=he.y-le.y,S=Ie*Ie+$*$,F=Ie*E-$*ne;if(Math.abs(F)>Number.EPSILON){const J=Math.sqrt(S),X=Math.sqrt(ne*ne+E*E),K=ue.x-$/J,ge=ue.y+Ie/J,fe=he.x-E/X,Ee=he.y+ne/X,Ve=((fe-K)*E-(Ee-ge)*ne)/(Ie*E-$*ne);be=K+Ie*Ve-le.x,P=ge+$*Ve-le.y;const xe=be*be+P*P;if(xe<=2)return new _e(be,P);Oe=Math.sqrt(xe/2)}else{let J=!1;Ie>Number.EPSILON?ne>Number.EPSILON&&(J=!0):Ie<-Number.EPSILON?ne<-Number.EPSILON&&(J=!0):Math.sign($)===Math.sign(E)&&(J=!0),J?(be=-$,P=Ie,Oe=Math.sqrt(S)):(be=Ie,P=$,Oe=Math.sqrt(S/2))}return new _e(be/Oe,P/Oe)}const re=[];for(let le=0,ue=V.length,he=ue-1,be=le+1;le<ue;le++,he++,be++)he===ue&&(he=0),be===ue&&(be=0),re[le]=oe(V[le],V[he],V[be]);const ae=[];let se,z=re.concat();for(let le=0,ue=H;le<ue;le++){const he=R[le];se=[];for(let be=0,P=he.length,Oe=P-1,Ie=be+1;be<P;be++,Oe++,Ie++)Oe===P&&(Oe=0),Ie===P&&(Ie=0),se[be]=oe(he[be],he[Oe],he[Ie]);ae.push(se),z=z.concat(se)}let Z;if(g===0)Z=Ns.triangulateShape(V,R);else{const le=[],ue=[];for(let he=0;he<g;he++){const be=he/g,P=d*Math.cos(be*Math.PI/2),Oe=m*Math.sin(be*Math.PI/2)+_;for(let Ie=0,$=V.length;Ie<$;Ie++){const ne=O(V[Ie],re[Ie],Oe);Me(ne.x,ne.y,-P),be===0&&le.push(ne)}for(let Ie=0,$=H;Ie<$;Ie++){const ne=R[Ie];se=ae[Ie];const E=[];for(let S=0,F=ne.length;S<F;S++){const J=O(ne[S],se[S],Oe);Me(J.x,J.y,-P),be===0&&E.push(J)}be===0&&ue.push(E)}}Z=Ns.triangulateShape(le,ue)}const pe=Z.length,j=m+_;for(let le=0;le<B;le++){const ue=f?O(D[le],z[le],j):D[le];y?(A.copy(T.normals[0]).multiplyScalar(ue.x),w.copy(T.binormals[0]).multiplyScalar(ue.y),M.copy(x[0]).add(A).add(w),Me(M.x,M.y,M.z)):Me(ue.x,ue.y,0)}for(let le=1;le<=u;le++)for(let ue=0;ue<B;ue++){const he=f?O(D[ue],z[ue],j):D[ue];y?(A.copy(T.normals[le]).multiplyScalar(he.x),w.copy(T.binormals[le]).multiplyScalar(he.y),M.copy(x[le]).add(A).add(w),Me(M.x,M.y,M.z)):Me(he.x,he.y,h/u*le)}for(let le=g-1;le>=0;le--){const ue=le/g,he=d*Math.cos(ue*Math.PI/2),be=m*Math.sin(ue*Math.PI/2)+_;for(let P=0,Oe=V.length;P<Oe;P++){const Ie=O(V[P],re[P],be);Me(Ie.x,Ie.y,h+he)}for(let P=0,Oe=R.length;P<Oe;P++){const Ie=R[P];se=ae[P];for(let $=0,ne=Ie.length;$<ne;$++){const E=O(Ie[$],se[$],be);y?Me(E.x,E.y+x[u-1].y,x[u-1].x+he):Me(E.x,E.y,h+he)}}}k(),Q();function k(){const le=i.length/3;if(f){let ue=0,he=B*ue;for(let be=0;be<pe;be++){const P=Z[be];Se(P[2]+he,P[1]+he,P[0]+he)}ue=u+g*2,he=B*ue;for(let be=0;be<pe;be++){const P=Z[be];Se(P[0]+he,P[1]+he,P[2]+he)}}else{for(let ue=0;ue<pe;ue++){const he=Z[ue];Se(he[2],he[1],he[0])}for(let ue=0;ue<pe;ue++){const he=Z[ue];Se(he[0]+B*u,he[1]+B*u,he[2]+B*u)}}n.addGroup(le,i.length/3-le,0)}function Q(){const le=i.length/3;let ue=0;Y(V,ue),ue+=V.length;for(let he=0,be=R.length;he<be;he++){const P=R[he];Y(P,ue),ue+=P.length}n.addGroup(le,i.length/3-le,1)}function Y(le,ue){let he=le.length;for(;--he>=0;){const be=he;let P=he-1;P<0&&(P=le.length-1);for(let Oe=0,Ie=u+g*2;Oe<Ie;Oe++){const $=B*Oe,ne=B*(Oe+1),E=ue+be+$,S=ue+P+$,F=ue+P+ne,J=ue+be+ne;de(E,S,F,J)}}}function Me(le,ue,he){l.push(le),l.push(ue),l.push(he)}function Se(le,ue,he){me(le),me(ue),me(he);const be=i.length/3,P=v.generateTopUV(n,i,be-3,be-2,be-1);Ce(P[0]),Ce(P[1]),Ce(P[2])}function de(le,ue,he,be){me(le),me(ue),me(be),me(ue),me(he),me(be);const P=i.length/3,Oe=v.generateSideWallUV(n,i,P-6,P-3,P-2,P-1);Ce(Oe[0]),Ce(Oe[1]),Ce(Oe[3]),Ce(Oe[1]),Ce(Oe[2]),Ce(Oe[3])}function me(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function Ce(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return av(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Wu[i.type]().fromJSON(i)),new Kh(n,e.options)}}const sv={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new _e(s,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],_=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-h),new _e(f,1-m),new _e(_,1-p)]:[new _e(o,1-l),new _e(u,1-h),new _e(d,1-m),new _e(g,1-p)]}};function av(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zh extends qh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zh(e.radius,e.detail)}}class ri extends Xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const v=p*f-a;for(let x=0;x<c;x++){const y=x*h-s;m.push(y,-v,0),_.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const x=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;d.push(x,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}}class $h extends Xt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],u=[],h=[],f=new L,d=new L,m=new L;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let p=0;p<=i;p++){const v=p/i*s;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const p=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,x=(i+1)*(_-1)+g,y=(i+1)*_+g;l.push(p,v,y),l.push(v,x,y)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Ys(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gn(r){const e={};for(let t=0;t<r.length;t++){const n=Ys(r[t]);for(const i in n)e[i]=n[i]}return e}function ov(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Em(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Ks={clone:Ys,merge:gn};var lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lt extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Am extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class At extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sn extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Jh extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uv extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Yo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hv(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ed(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Cm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class oa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fv extends oa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vf:s=e,o=2*t-n;break;case Gf:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vf:a=e,l=2*n-t;break;case Gf:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let T=0;T!==o;++T)s[T]=p*a[u+T]+v*a[c+T]+x*a[l+T]+y*a[h+T];return s}}class dv extends oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}}class pv extends oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class mv extends oa{interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){const _=(n-t)/(i-t),g=1-_;for(let p=0;p!==o;++p)s[p]=a[c+p]*g+a[l+p]*_;return s}const d=o*2,m=e-1;for(let _=0;_!==o;++_){const g=a[c+_],p=a[l+_],v=m*d+_*2,x=f[v],y=f[v+1],T=e*d+_*2,w=h[T],A=h[T+1];let M=(n-t)/(i-t),b,D,R,N,U;for(let H=0;H<8;H++){b=M*M,D=b*M,R=1-M,N=R*R,U=N*R;const O=U*t+3*N*M*x+3*R*b*w+D*i-n;if(Math.abs(O)<1e-10)break;const B=3*N*(x-t)+6*R*M*(w-x)+3*b*(i-w);if(Math.abs(B)<1e-10)break;M=M-O/B,M=Math.max(0,Math.min(1,M))}s[_]=U*g+3*N*M*y+3*R*b*A+D*p}return s}}class mi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new mv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break;case kf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return kf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&I0(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ec,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[f+m]||_!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=no;class la extends mi{constructor(e,t,n){super(e,t,n)}}la.prototype.ValueTypeName="bool";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=to;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;class Rm extends mi{constructor(e,t,n,i){super(e,t,n,i)}}Rm.prototype.ValueTypeName="color";class Zs extends mi{constructor(e,t,n,i){super(e,t,n,i)}}Zs.prototype.ValueTypeName="number";class gv extends oa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let u=c+o;c!==u;c+=4)yn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class $s extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gv(this.times,this.values,this.getValueSize(),e)}}$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;class ca extends mi{constructor(e,t,n){super(e,t,n)}}ca.prototype.ValueTypeName="string";ca.prototype.ValueBufferType=Array;ca.prototype.DefaultInterpolation=to;ca.prototype.InterpolantFactoryMethodLinear=void 0;ca.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends mi{constructor(e,t,n,i){super(e,t,n,i)}}Js.prototype.ValueTypeName="vector";class _v{constructor(e="",t=-1,n=[],i=M0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(xv(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(mi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=hv(l);l=Ed(l,1,u),c=Ed(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Zs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return $e("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,_){if(d.length!==0){const g=[],p=[];Cm(d,g,p,m),g.length!==0&&_.push(new h(f,g,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){const x=f[m];g.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new Zs(".morphTargetInfluence["+_+"]",g,p))}l=d.length*a}else{const d=".bones["+t[h].name+"]";n(Js,d+".position",f,"pos",i),n($s,d+".quaternion",f,"rot",i),n(Js,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function vv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zs;case"vector":case"vector2":case"vector3":case"vector4":return Js;case"color":return Rm;case"quaternion":return $s;case"bool":case"boolean":return la;case"string":return ca}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function xv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=vv(r.type);if(r.times===void 0){const t=[],n=[];Cm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const ji={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Ad(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Ad(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Ad(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class yv{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Mv=new yv;class ua{constructor(e){this.manager=e!==void 0?e:Mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ua.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class Sv extends Error{constructor(e,t){super(e),this.response=t}}class Pm extends ua{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ji.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Gi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let w=0,A=u.length;w<A;w++){const M=u[w];M.onProgress&&M.onProgress(T)}p.enqueue(y),v()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Sv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ji.add(`file:${e}`,c);const u=Gi[e];delete Gi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=Gi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=new WeakMap;class bv extends ua{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=ro("img");function l(){u(),t&&t(this);const h=ws.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}ws.delete(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),ji.remove(`image:${e}`);const f=ws.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}ws.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Tv extends ua{constructor(e){super(e)}load(e,t,n,i){const s=new Kt,a=new bv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Bl extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class wv extends Bl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Rc=new Je,Cd=new L,Rd=new L;class Qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hh,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===io||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ko=new L,Zo=new yn,vi=new L;class ef extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Zo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Zo,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ko,Zo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Zo,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const or=new L,Pd=new _e,Ld=new _e;class vn extends ef{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ev extends Qh{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Lm extends Bl{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ev}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Av extends Qh{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cv extends Bl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Av}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vo extends ef{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rv extends Qh{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pv extends Bl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Rv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Pc=new WeakMap;class Lv extends ua{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ji.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Pc.has(a)===!0)i&&i(Pc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Pc.set(l,c),ji.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Es=-90,As=1;class tf extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new vn(Es,As,e,t);i.layers=this.layers,this.add(i);const s=new vn(Es,As,e,t);s.layers=this.layers,this.add(s);const a=new vn(Es,As,e,t);a.layers=this.layers,this.add(a);const o=new vn(Es,As,e,t);o.layers=this.layers,this.add(o);const l=new vn(Es,As,e,t);l.layers=this.layers,this.add(l);const c=new vn(Es,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Iv extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Dv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Nv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Nv(){this._document.hidden===!1&&this.reset()}const nf="\\[\\]\\.:\\/",Uv=new RegExp("["+nf+"]","g"),rf="[^"+nf+"]",Fv="[^"+nf.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",rf),Bv=/(WCOD+)?/.source.replace("WCOD",Fv),kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),Vv=new RegExp("^"+Ov+Bv+kv+zv+"$"),Gv=["material","materials","bones","map"];class Hv{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(e){const t=Vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Gv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Hv;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Id=new Je;class sf{constructor(e,t,n=0,i=1/0){this.ray=new _o(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new kh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Id.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(e,t=!0,n=[]){return ju(e,this,n,t),n.sort(Dd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ju(e[i],this,n,t);return n.sort(Dd),n}}function Dd(r,e){return r.distance-e.distance}function ju(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)ju(s[a],e,t,!0)}}class Wv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nd(r,e,t,n){const i=Xv(n);switch(t){case em:return r*e;case Lh:return r*e/i.components*i.byteLength;case Ih:return r*e/i.components*i.byteLength;case Xs:return r*e*2/i.components*i.byteLength;case Dh:return r*e*2/i.components*i.byteLength;case tm:return r*e*3/i.components*i.byteLength;case Qn:return r*e*4/i.components*i.byteLength;case Nh:return r*e*4/i.components*i.byteLength;case hl:case fl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cu:case hu:return Math.max(r,16)*Math.max(e,8)/4;case lu:case uu:return Math.max(r,8)*Math.max(e,8)/2;case fu:case du:case mu:case gu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pu:case _u:case vu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case bu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case wu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Au:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Du:case Nu:case Uu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Fu:case Ou:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Bu:case ku:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xv(r){switch(r){case kn:case Zp:return{byteLength:1,components:1};case Qa:case $p:case Ot:return{byteLength:2,components:1};case Rh:case Ph:return{byteLength:2,components:4};case Li:case Ch:case Jn:return{byteLength:4,components:1};case Jp:case Qp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);function Im(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function qv(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yv=`#ifdef USE_ALPHAHASH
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
#endif`,Kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qv=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,by=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Qy=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`uniform float scale;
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
}`,sM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,hM=`#define MATCAP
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
}`,fM=`#define NORMAL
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
}`,dM=`#define NORMAL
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
}`,pM=`#define PHONG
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
}`,mM=`#define PHONG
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
}`,gM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,vM=`#define TOON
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
}`,xM=`#define TOON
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
}`,yM=`uniform float size;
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
}`,MM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,bM=`uniform vec3 color;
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
}`,TM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:jv,alphahash_pars_fragment:Yv,alphamap_fragment:Kv,alphamap_pars_fragment:Zv,alphatest_fragment:$v,alphatest_pars_fragment:Jv,aomap_fragment:Qv,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:rx,bsdfs:sx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:hx,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:vx,displacementmap_pars_vertex:xx,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:bx,colorspace_pars_fragment:Tx,envmap_fragment:wx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Ax,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:kx,envmap_vertex:Rx,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Ix,fog_pars_fragment:Dx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:zx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:jx,lights_fragment_end:Yx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Jx,map_fragment:Qx,map_pars_fragment:ey,map_particle_fragment:ty,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:ry,morphinstance_vertex:sy,morphcolor_vertex:ay,morphnormal_vertex:oy,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:uy,normal_fragment_maps:hy,normal_pars_fragment:fy,normal_pars_vertex:dy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:vy,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:My,premultiplied_alpha_fragment:Sy,project_vertex:by,dithering_fragment:Ty,dithering_pars_fragment:wy,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Ry,shadowmap_vertex:Py,shadowmask_pars_fragment:Ly,skinbase_vertex:Iy,skinning_pars_vertex:Dy,skinning_vertex:Ny,skinnormal_vertex:Uy,specularmap_fragment:Fy,specularmap_pars_fragment:Oy,tonemapping_fragment:By,tonemapping_pars_fragment:ky,transmission_fragment:zy,transmission_pars_fragment:Vy,uv_pars_fragment:Gy,uv_pars_vertex:Hy,uv_vertex:Wy,worldpos_vertex:Xy,background_vert:qy,background_frag:jy,backgroundCube_vert:Yy,backgroundCube_frag:Ky,cube_vert:Zy,cube_frag:$y,depth_vert:Jy,depth_frag:Qy,distance_vert:eM,distance_frag:tM,equirect_vert:nM,equirect_frag:iM,linedashed_vert:rM,linedashed_frag:sM,meshbasic_vert:aM,meshbasic_frag:oM,meshlambert_vert:lM,meshlambert_frag:cM,meshmatcap_vert:uM,meshmatcap_frag:hM,meshnormal_vert:fM,meshnormal_frag:dM,meshphong_vert:pM,meshphong_frag:mM,meshphysical_vert:gM,meshphysical_frag:_M,meshtoon_vert:vM,meshtoon_frag:xM,points_vert:yM,points_frag:MM,shadow_vert:SM,shadow_frag:bM,sprite_vert:TM,sprite_frag:wM},Ne={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Si={basic:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Ne.points,Ne.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Ne.common,Ne.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Ne.sprite,Ne.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:gn([Ne.common,Ne.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:gn([Ne.lights,Ne.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Si.physical={uniforms:gn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const $o={r:0,b:0,g:0},Or=new Ii,EM=new Je;function AM(r,e,t,n,i,s){const a=new Ye(0);let o=i===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const y=v.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(v){let x=!1;const y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),x=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,x){const y=d(x);y&&(y.isCubeTexture||y.mapping===Fl)?(c===void 0&&(c=new et(new Ar(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ys(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Or.copy(x.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(EM.makeRotationFromEuler(Or)),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==gt,(u!==y||h!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new et(new ri(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ys(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,x){v.getRGB($o,Em(r)),t.buffers.color.setClear($o.r,$o.g,$o.b,x,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:_,dispose:p}}function CM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(R,N,U,H,V){let O=!1;const B=h(R,H,U,N);s!==B&&(s=B,c(s.object)),O=d(R,H,U,V),O&&m(R,H,U,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(R,N,U,H),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(R){return r.bindVertexArray(R)}function u(R){return r.deleteVertexArray(R)}function h(R,N,U,H){const V=H.wireframe===!0;let O=n[N.id];O===void 0&&(O={},n[N.id]=O);const B=R.isInstancedMesh===!0?R.id:0;let oe=O[B];oe===void 0&&(oe={},O[B]=oe);let re=oe[U.id];re===void 0&&(re={},oe[U.id]=re);let ae=re[V];return ae===void 0&&(ae=f(l()),re[V]=ae),ae}function f(R){const N=[],U=[],H=[];for(let V=0;V<t;V++)N[V]=0,U[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:H,object:R,attributes:{},index:null}}function d(R,N,U,H){const V=s.attributes,O=N.attributes;let B=0;const oe=U.getAttributes();for(const re in oe)if(oe[re].location>=0){const se=V[re];let z=O[re];if(z===void 0&&(re==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),re==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),se===void 0||se.attribute!==z||z&&se.data!==z.data)return!0;B++}return s.attributesNum!==B||s.index!==H}function m(R,N,U,H){const V={},O=N.attributes;let B=0;const oe=U.getAttributes();for(const re in oe)if(oe[re].location>=0){let se=O[re];se===void 0&&(re==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),re==="instanceColor"&&R.instanceColor&&(se=R.instanceColor));const z={};z.attribute=se,se&&se.data&&(z.data=se.data),V[re]=z,B++}s.attributes=V,s.attributesNum=B,s.index=H}function _(){const R=s.newAttributes;for(let N=0,U=R.length;N<U;N++)R[N]=0}function g(R){p(R,0)}function p(R,N){const U=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;U[R]=1,H[R]===0&&(r.enableVertexAttribArray(R),H[R]=1),V[R]!==N&&(r.vertexAttribDivisor(R,N),V[R]=N)}function v(){const R=s.newAttributes,N=s.enabledAttributes;for(let U=0,H=N.length;U<H;U++)N[U]!==R[U]&&(r.disableVertexAttribArray(U),N[U]=0)}function x(R,N,U,H,V,O,B){B===!0?r.vertexAttribIPointer(R,N,U,V,O):r.vertexAttribPointer(R,N,U,H,V,O)}function y(R,N,U,H){_();const V=H.attributes,O=U.getAttributes(),B=N.defaultAttributeValues;for(const oe in O){const re=O[oe];if(re.location>=0){let ae=V[oe];if(ae===void 0&&(oe==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),oe==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),ae!==void 0){const se=ae.normalized,z=ae.itemSize,Z=e.get(ae);if(Z===void 0)continue;const pe=Z.buffer,j=Z.type,k=Z.bytesPerElement,Q=j===r.INT||j===r.UNSIGNED_INT||ae.gpuType===Ch;if(ae.isInterleavedBufferAttribute){const Y=ae.data,Me=Y.stride,Se=ae.offset;if(Y.isInstancedInterleavedBuffer){for(let de=0;de<re.locationSize;de++)p(re.location+de,Y.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<re.locationSize;de++)g(re.location+de);r.bindBuffer(r.ARRAY_BUFFER,pe);for(let de=0;de<re.locationSize;de++)x(re.location+de,z/re.locationSize,j,se,Me*k,(Se+z/re.locationSize*de)*k,Q)}else{if(ae.isInstancedBufferAttribute){for(let Y=0;Y<re.locationSize;Y++)p(re.location+Y,ae.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Y=0;Y<re.locationSize;Y++)g(re.location+Y);r.bindBuffer(r.ARRAY_BUFFER,pe);for(let Y=0;Y<re.locationSize;Y++)x(re.location+Y,z/re.locationSize,j,se,z*k,z/re.locationSize*Y*k,Q)}}else if(B!==void 0){const se=B[oe];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(re.location,se);break;case 3:r.vertexAttrib3fv(re.location,se);break;case 4:r.vertexAttrib4fv(re.location,se);break;default:r.vertexAttrib1fv(re.location,se)}}}}v()}function T(){b();for(const R in n){const N=n[R];for(const U in N){const H=N[U];for(const V in H){const O=H[V];for(const B in O)u(O[B].object),delete O[B];delete H[V]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;const N=n[R.id];for(const U in N){const H=N[U];for(const V in H){const O=H[V];for(const B in O)u(O[B].object),delete O[B];delete H[V]}}delete n[R.id]}function A(R){for(const N in n){const U=n[N];for(const H in U){const V=U[H];if(V[R.id]===void 0)continue;const O=V[R.id];for(const B in O)u(O[B].object),delete O[B];delete V[R.id]}}}function M(R){for(const N in n){const U=n[N],H=R.isInstancedMesh===!0?R.id:0,V=U[H];if(V!==void 0){for(const O in V){const B=V[O];for(const oe in B)u(B[oe].object),delete B[oe];delete V[O]}delete U[H],Object.keys(U).length===0&&delete n[N]}}}function b(){D(),a=!0,s!==i&&(s=i,c(s.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:b,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function RM(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function PM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Qn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const M=A===Ot&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!M)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:w}}function LM(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Wi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=r.get(h);if(!i||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:n,x=v*4;let y=p.clippingState||null;l.value=y,y=u(m,f,x,d);for(let T=0;T!==x;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const dr=4,Ud=[.125,.215,.35,.446,.526,.582],Yr=20,IM=256,ba=new vo,Fd=new Ye;let Lc=null,Ic=0,Dc=0,Nc=!1;const DM=new L;class Od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=DM}=s;Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Lc,Ic,Dc),this._renderer.xr.enabled=Nc,e.scissorTest=!1,Cs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ot,format:Qn,colorSpace:Mn,depthBuffer:!1},i=Bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bd(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=NM(s)),this._blurMaterial=FM(s,e,t),this._ggxMaterial=UM(s,e,t)}return i}_compileMaterial(e){const t=new et(new Xt,e);this._renderer.compile(t,ba)}_sceneToCubeUV(e,t,n,i,s){const l=new vn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Fd),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new et(new Ar,new Ei({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Fd),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[x]));const T=this._cubeSize;Cs(i,y*T,x>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(_,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ns||e.mapping===Ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());const s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Cs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ba)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-dr?n-m+dr:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Cs(s,g,p,3*_,2*_),i.setRenderTarget(s),i.render(o,ba),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-n,Cs(e,g,p,3*_,2*_),i.setRenderTarget(e),i.render(o,ba)}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[i];h.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yr-1),_=s/m,g=isFinite(s)?1+Math.floor(u*_):Yr;g>Yr&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yr}`);const p=[];let v=0;for(let A=0;A<Yr;++A){const M=A/_,b=Math.exp(-M*M/2);p.push(b),A===0?v+=b:A<g&&(v+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const y=this._sizeLods[i],T=3*y*(i>x-dr?i-x+dr:0),w=4*(this._cubeSize-y);Cs(t,T,w,3*y,2*y),l.setRenderTarget(t),l.render(h,ba)}}function NM(r){const e=[],t=[],n=[];let i=r;const s=r-dr+1+Ud.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-dr?l=Ud[a-r+dr-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,M=w>2?0:-1,b=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];v.set(b,_*m*w),x.set(f,g*m*w);const D=[w,w,w,w,w,w];y.set(D,p*m*w)}const T=new Xt;T.setAttribute("position",new fn(v,_)),T.setAttribute("uv",new fn(x,g)),T.setAttribute("faceIndex",new fn(y,p)),n.push(new et(T,null)),i>dr&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bd(r,e,t){const n=new Ft(r,e,t);return n.texture.mapping=Fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function UM(r,e,t){return new Lt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:IM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function FM(r,e,t){const n=new Float32Array(Yr),i=new L(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function kd(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function zd(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}class zl extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ar(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:An});s.uniforms.tEquirect.value=t;const a=new et(i,s),o=t.minFilter;return t.minFilter===di&&(t.minFilter=$t),new tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}function OM(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Jl||d===Ql)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new zl(m.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const d=f.mapping,m=d===Jl||d===Ql,_=d===ns||d===Ws;if(m||_){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Od(r)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Od(r)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Jl?f.mapping=ns:d===Ql&&(f.mapping=Ws),f}function l(f){let d=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function BM(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&bl("WebGLRenderer: "+n+" extension not supported."),i}}}function kM(r,e,t,n){const i={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],r.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(d!==null){const v=d.array;_=d.version;for(let x=0,y=v.length;x<y;x+=3){const T=v[x+0],w=v[x+1],A=v[x+2];f.push(T,w,w,A,A,T)}}else{const v=m.array;_=m.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const T=x+0,w=x+1,A=x+2;f.push(T,w,w,A,A,T)}}const g=new(m.count>=65535?um:cm)(f,1);g.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function zM(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function VM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function GM(r,e,t){const n=new WeakMap,i=new _t;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*T*4*h),A=new am(w,y,T,h);A.type=Jn,A.needsUpdate=!0;const M=x*4;for(let D=0;D<h;D++){const R=g[D],N=p[D],U=v[D],H=y*T*4*D;for(let V=0;V<R.count;V++){const O=V*M;d===!0&&(i.fromBufferAttribute(R,V),w[H+O+0]=i.x,w[H+O+1]=i.y,w[H+O+2]=i.z,w[H+O+3]=0),m===!0&&(i.fromBufferAttribute(N,V),w[H+O+4]=i.x,w[H+O+5]=i.y,w[H+O+6]=i.z,w[H+O+7]=0),_===!0&&(i.fromBufferAttribute(U,V),w[H+O+8]=i.x,w[H+O+9]=i.y,w[H+O+10]=i.z,w[H+O+11]=U.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new _e(y,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function HM(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const WM={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function XM(r,e,t,n,i){const s=new Ft(e,t,{type:r,depthBuffer:n,stencilBuffer:i}),a=new Ft(e,t,{type:Ot,depthBuffer:!1,stencilBuffer:!1}),o=new Xt;o.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new pt([0,2,0,0,2,0],2));const l=new Am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new et(o,l),u=new vo(-1,1,1,-1,0,1);let h=null,f=null,d=!1,m,_=null,g=[],p=!1;this.setSize=function(v,x){s.setSize(v,x),a.setSize(v,x);for(let y=0;y<g.length;y++){const T=g[y];T.setSize&&T.setSize(v,x)}},this.setEffects=function(v){g=v,p=g.length>0&&g[0].isRenderPass===!0;const x=s.width,y=s.height;for(let T=0;T<g.length;T++){const w=g[T];w.setSize&&w.setSize(x,y)}},this.begin=function(v,x){if(d||v.toneMapping===Ci&&g.length===0)return!1;if(_=x,x!==null){const y=x.width,T=x.height;(s.width!==y||s.height!==T)&&this.setSize(y,T)}return p===!1&&v.setRenderTarget(s),m=v.toneMapping,v.toneMapping=Ci,!0},this.hasRenderPass=function(){return p},this.end=function(v,x){v.toneMapping=m,d=!0;let y=s,T=a;for(let w=0;w<g.length;w++){const A=g[w];if(A.enabled!==!1&&(A.render(v,T,y,x),A.needsSwap!==!1)){const M=y;y=T,T=M}}if(h!==v.outputColorSpace||f!==v.toneMapping){h=v.outputColorSpace,f=v.toneMapping,l.defines={},ut.getTransfer(h)===gt&&(l.defines.SRGB_TRANSFER="");const w=WM[f];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(_),v.render(c,u),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Dm=new Kt,Yu=new so(1,1),Nm=new am,Um=new i_,Fm=new pm,Vd=[],Gd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function ha(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Vd[i];if(s===void 0&&(s=new Float32Array(i),Vd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Vl(r,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function qM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function jM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2fv(this.addr,e),Qt(t,e)}}function YM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;r.uniform3fv(this.addr,e),Qt(t,e)}}function KM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4fv(this.addr,e),Qt(t,e)}}function ZM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Xd.set(n),r.uniformMatrix2fv(this.addr,!1,Xd),Qt(t,n)}}function $M(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Wd.set(n),r.uniformMatrix3fv(this.addr,!1,Wd),Qt(t,n)}}function JM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Hd.set(n),r.uniformMatrix4fv(this.addr,!1,Hd),Qt(t,n)}}function QM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function e1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2iv(this.addr,e),Qt(t,e)}}function t1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3iv(this.addr,e),Qt(t,e)}}function n1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4iv(this.addr,e),Qt(t,e)}}function i1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function r1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2uiv(this.addr,e),Qt(t,e)}}function s1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3uiv(this.addr,e),Qt(t,e)}}function a1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4uiv(this.addr,e),Qt(t,e)}}function o1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Yu.compareFunction=t.isReversedDepthBuffer()?Fh:Uh,s=Yu):s=Dm,t.setTexture2D(e||s,i)}function l1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Um,i)}function c1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Fm,i)}function u1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nm,i)}function h1(r){switch(r){case 5126:return qM;case 35664:return jM;case 35665:return YM;case 35666:return KM;case 35674:return ZM;case 35675:return $M;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return r1;case 36295:return s1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(r,e){r.uniform1fv(this.addr,e)}function d1(r,e){const t=ha(e,this.size,2);r.uniform2fv(this.addr,t)}function p1(r,e){const t=ha(e,this.size,3);r.uniform3fv(this.addr,t)}function m1(r,e){const t=ha(e,this.size,4);r.uniform4fv(this.addr,t)}function g1(r,e){const t=ha(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _1(r,e){const t=ha(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function v1(r,e){const t=ha(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function x1(r,e){r.uniform1iv(this.addr,e)}function y1(r,e){r.uniform2iv(this.addr,e)}function M1(r,e){r.uniform3iv(this.addr,e)}function S1(r,e){r.uniform4iv(this.addr,e)}function b1(r,e){r.uniform1uiv(this.addr,e)}function T1(r,e){r.uniform2uiv(this.addr,e)}function w1(r,e){r.uniform3uiv(this.addr,e)}function E1(r,e){r.uniform4uiv(this.addr,e)}function A1(r,e,t){const n=this.cache,i=e.length,s=Vl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Yu:a=Dm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function C1(r,e,t){const n=this.cache,i=e.length,s=Vl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Um,s[a])}function R1(r,e,t){const n=this.cache,i=e.length,s=Vl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Fm,s[a])}function P1(r,e,t){const n=this.cache,i=e.length,s=Vl(t,i);Jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Nm,s[a])}function L1(r){switch(r){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return T1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}class I1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class D1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}}class N1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Uc=/(\w+)(\])?(\[|\.)?/g;function qd(r,e){r.seq.push(e),r.map[e.id]=e}function U1(r,e,t){const n=r.name,i=n.length;for(Uc.lastIndex=0;;){const s=Uc.exec(n),a=Uc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){qd(t,c===void 0?new I1(o,r,e):new D1(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new N1(o),qd(t,h)),t=h}}}class ml{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U1(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function jd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const F1=37297;let O1=0;function B1(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Yd=new st;function k1(r){ut._getMatrix(Yd,ut.workingColorSpace,r);const e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(r)){case Ml:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Kd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+B1(r.getShaderSource(e),o)}else return s}function z1(r,e){const t=k1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const V1={[Sh]:"Linear",[bh]:"Reinhard",[Th]:"Cineon",[wh]:"ACESFilmic",[Ul]:"AgX",[Ah]:"Neutral",[Eh]:"Custom"};function G1(r,e){const t=V1[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new L;function H1(){ut.getLuminanceCoefficients(Jo);const r=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function X1(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q1(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Fa(r){return r!==""}function Zd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $d(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(r){return r.replace(j1,K1)}const Y1=new Map;function K1(r,e){let t=rt[e];if(t===void 0){const n=Y1.get(e);if(n!==void 0)t=rt[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ku(t)}const Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(r){return r.replace(Z1,$1)}function $1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const J1={[ka]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function Q1(r){return J1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eS={[ns]:"ENVMAP_TYPE_CUBE",[Ws]:"ENVMAP_TYPE_CUBE",[Fl]:"ENVMAP_TYPE_CUBE_UV"};function tS(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":eS[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const nS={[Ws]:"ENVMAP_MODE_REFRACTION"};function iS(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":nS[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rS={[jp]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function sS(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":rS[r.combine]||"ENVMAP_BLENDING_NONE"}function aS(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oS(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Q1(t),c=tS(t),u=iS(t),h=sS(t),f=aS(t),d=W1(t),m=X1(s),_=i.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,z1("linearToOutputTexel",t.outputColorSpace),H1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=Ku(a),a=Zd(a,t),a=$d(a,t),o=Ku(o),o=Zd(o,t),o=$d(o,t),a=Jd(a),o=Jd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+g+a,y=v+p+o,T=jd(i,i.VERTEX_SHADER,x),w=jd(i,i.FRAGMENT_SHADER,y);i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_)||"",U=i.getShaderInfoLog(T)||"",H=i.getShaderInfoLog(w)||"",V=N.trim(),O=U.trim(),B=H.trim();let oe=!0,re=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(oe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,w);else{const ae=Kd(i,T,"vertex"),se=Kd(i,w,"fragment");$e("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ae+`
`+se)}else V!==""?We("WebGLProgram: Program Info Log:",V):(O===""||B==="")&&(re=!1);re&&(R.diagnostics={runnable:oe,programLog:V,vertexShader:{log:O,prefix:g},fragmentShader:{log:B,prefix:p}})}i.deleteShader(T),i.deleteShader(w),M=new ml(i,_),b=q1(i,_)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(_,F1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let lS=0;class cS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new uS(e),t.set(e,n)),n}}class uS{constructor(e){this.id=lS++,this.code=e,this.usedTimes=0}}function hS(r,e,t,n,i,s){const a=new kh,o=new cS,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,b,D,R,N){const U=R.fog,H=N.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=e.get(M.envMap||V,O),oe=B&&B.mapping===Fl?B.image.height:null,re=d[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&We("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,se=ae!==void 0?ae.length:0;let z=0;H.morphAttributes.position!==void 0&&(z=1),H.morphAttributes.normal!==void 0&&(z=2),H.morphAttributes.color!==void 0&&(z=3);let Z,pe,j,k;if(re){const Xe=Si[re];Z=Xe.vertexShader,pe=Xe.fragmentShader}else Z=M.vertexShader,pe=M.fragmentShader,o.update(M),j=o.getVertexShaderID(M),k=o.getFragmentShaderID(M);const Q=r.getRenderTarget(),Y=r.state.buffers.depth.getReversed(),Me=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,de=!!M.map,me=!!M.matcap,Ce=!!B,le=!!M.aoMap,ue=!!M.lightMap,he=!!M.bumpMap,be=!!M.normalMap,P=!!M.displacementMap,Oe=!!M.emissiveMap,Ie=!!M.metalnessMap,$=!!M.roughnessMap,ne=M.anisotropy>0,E=M.clearcoat>0,S=M.dispersion>0,F=M.iridescence>0,J=M.sheen>0,X=M.transmission>0,K=ne&&!!M.anisotropyMap,ge=E&&!!M.clearcoatMap,fe=E&&!!M.clearcoatNormalMap,Ee=E&&!!M.clearcoatRoughnessMap,Ve=F&&!!M.iridescenceMap,xe=F&&!!M.iridescenceThicknessMap,Te=J&&!!M.sheenColorMap,Ue=J&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Fe=!!M.specularColorMap,it=!!M.specularIntensityMap,G=X&&!!M.transmissionMap,Le=X&&!!M.thicknessMap,Re=!!M.gradientMap,Pe=!!M.alphaMap,ye=M.alphaTest>0,ce=!!M.alphaHash,ze=!!M.extensions;let Ze=Ci;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ze=r.toneMapping);const vt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:pe,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:Me,instancingColor:Me&&N.instanceColor!==null,instancingMorph:Me&&N.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Mn,alphaToCoverage:!!M.alphaToCoverage,map:de,matcap:me,envMap:Ce,envMapMode:Ce&&B.mapping,envMapCubeUVHeight:oe,aoMap:le,lightMap:ue,bumpMap:he,normalMap:be,displacementMap:P,emissiveMap:Oe,normalMapObjectSpace:be&&M.normalMapType===T0,normalMapTangentSpace:be&&M.normalMapType===rm,metalnessMap:Ie,roughnessMap:$,anisotropy:ne,anisotropyMap:K,clearcoat:E,clearcoatMap:ge,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:F,iridescenceMap:Ve,iridescenceThicknessMap:xe,sheen:J,sheenColorMap:Te,sheenRoughnessMap:Ue,specularMap:ke,specularColorMap:Fe,specularIntensityMap:it,transmission:X,transmissionMap:G,thicknessMap:Le,gradientMap:Re,opaque:M.transparent===!1&&M.blending===Os&&M.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ye,alphaHash:ce,combine:M.combine,mapUv:de&&m(M.map.channel),aoMapUv:le&&m(M.aoMap.channel),lightMapUv:ue&&m(M.lightMap.channel),bumpMapUv:he&&m(M.bumpMap.channel),normalMapUv:be&&m(M.normalMap.channel),displacementMapUv:P&&m(M.displacementMap.channel),emissiveMapUv:Oe&&m(M.emissiveMap.channel),metalnessMapUv:Ie&&m(M.metalnessMap.channel),roughnessMapUv:$&&m(M.roughnessMap.channel),anisotropyMapUv:K&&m(M.anisotropyMap.channel),clearcoatMapUv:ge&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&m(M.sheenRoughnessMap.channel),specularMapUv:ke&&m(M.specularMap.channel),specularColorMapUv:Fe&&m(M.specularColorMap.channel),specularIntensityMapUv:it&&m(M.specularIntensityMap.channel),transmissionMapUv:G&&m(M.transmissionMap.channel),thicknessMapUv:Le&&m(M.thicknessMap.channel),alphaMapUv:Pe&&m(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(be||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(de||Pe),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||H.attributes.normal===void 0&&be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ze,decodeVideoTexture:de&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:Oe&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Yt,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function g(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(p(b,M),v(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function p(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=d[M.type];let D;if(b){const R=Si[b];D=Ks.clone(R.uniforms)}else D=M.uniforms;return D}function y(M,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new oS(r,b,M,i),c.push(D),u.set(b,D)),D}function T(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:A}}function fS(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function dS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function ep(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function tp(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,_,g,p){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},r[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function l(f,d,m,_,g,p){const v=o(f,d,m,_,g,p);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function c(f,d,m,_,g,p){const v=o(f,d,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||dS),n.length>1&&n.sort(d||ep),i.length>1&&i.sort(d||ep)}function h(){for(let f=e,d=r.length;f<d;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function pS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new tp,r.set(n,[a])):i>=s.length?(a=new tp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function mS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function gS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let _S=0;function vS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xS(r){const e=new mS,t=gS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,s=new Je,a=new Je;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,v=0,x=0,y=0,T=0,w=0,A=0;c.sort(vS);for(let b=0,D=c.length;b<D;b++){const R=c[b],N=R.color,U=R.intensity,H=R.distance;let V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xs?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*U,h+=N.g*U,f+=N.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],U);A++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,oe=t.get(R);oe.shadowIntensity=B.intensity,oe.shadowBias=B.bias,oe.shadowNormalBias=B.normalBias,oe.shadowRadius=B.radius,oe.shadowMapSize=B.mapSize,n.directionalShadow[d]=oe,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=O,d++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(N).multiplyScalar(U),O.distance=H,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[_]=O;const B=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,B.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[_]=B.matrix,R.castShadow){const oe=t.get(R);oe.shadowIntensity=B.intensity,oe.shadowBias=B.bias,oe.shadowNormalBias=B.normalBias,oe.shadowRadius=B.radius,oe.shadowMapSize=B.mapSize,n.spotShadow[_]=oe,n.spotShadowMap[_]=V,y++}_++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(N).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const B=R.shadow,oe=t.get(R);oe.shadowIntensity=B.intensity,oe.shadowBias=B.bias,oe.shadowNormalBias=B.normalBias,oe.shadowRadius=B.radius,oe.shadowMapSize=B.mapSize,oe.shadowCameraNear=B.camera.near,oe.shadowCameraFar=B.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=O,m++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const M=n.hash;(M.directionalLength!==d||M.pointLength!==m||M.spotLength!==_||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==v||M.numPointShadows!==x||M.numSpotShadows!==y||M.numSpotMaps!==T||M.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,M.directionalLength=d,M.pointLength=m,M.spotLength=_,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=v,M.numPointShadows=x,M.numSpotShadows=y,M.numSpotMaps=T,M.numLightProbes=A,n.version=_S++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(x.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function np(r){const e=new xS(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function yS(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new np(r),e.set(i,[o])):s>=a.length?(o=new np(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const MS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SS=`uniform sampler2D shadow_pass;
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
}`,bS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],TS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ip=new Je,Ta=new L,Fc=new L;function wS(r,e,t){let n=new Hh;const i=new _e,s=new _e,a=new _t,o=new Jh,l=new uv,c={},u=t.maxTextureSize,h={[pi]:sn,[sn]:pi,[Yt]:Yt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:MS,fragmentShader:SS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Xt;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let p=this.type;this.render=function(w,A,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Qg&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ka);const b=r.getRenderTarget(),D=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),N=r.state;N.setBlending(An),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==this.type;U&&A.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=w.length;H<V;H++){const O=w[H],B=O.shadow;if(B===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const oe=B.getFrameExtents();i.multiply(oe),s.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/oe.x),i.x=s.x*oe.x,B.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/oe.y),i.y=s.y*oe.y,B.mapSize.y=s.y));const re=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=re,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Da){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ft(i.x,i.y,{format:Xs,type:Ot,minFilter:$t,magFilter:$t,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new so(i.x,i.y,Jn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Zi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Zt,B.map.depthTexture.magFilter=Zt}else O.isPointLight?(B.map=new zl(i.x),B.map.depthTexture=new C_(i.x,Li)):(B.map=new Ft(i.x,i.y),B.map.depthTexture=new so(i.x,i.y,Li)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Zi,this.type===ka?(B.map.depthTexture.compareFunction=re?Fh:Uh,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Zt,B.map.depthTexture.magFilter=Zt);B.camera.updateProjectionMatrix()}const ae=B.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<ae;se++){if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,se),r.clear();else{se===0&&(r.setRenderTarget(B.map),r.clear());const z=B.getViewport(se);a.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),N.viewport(a)}if(O.isPointLight){const z=B.camera,Z=B.matrix,pe=O.distance||z.far;pe!==z.far&&(z.far=pe,z.updateProjectionMatrix()),Ta.setFromMatrixPosition(O.matrixWorld),z.position.copy(Ta),Fc.copy(z.position),Fc.add(bS[se]),z.up.copy(TS[se]),z.lookAt(Fc),z.updateMatrixWorld(),Z.makeTranslation(-Ta.x,-Ta.y,-Ta.z),ip.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ip,z.coordinateSystem,z.reversedDepth)}else B.updateMatrices(O);n=B.getFrustum(),y(A,M,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Da&&v(B,M),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,D,R)};function v(w,A){const M=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ft(i.x,i.y,{format:Xs,type:Ot})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(A,null,M,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(A,null,M,d,_,null)}function x(w,A,M,b){let D=null;const R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)D=R;else if(D=M.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=D.uuid,U=A.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let V=H[U];V===void 0&&(V=D.clone(),H[U]=V,A.addEventListener("dispose",T)),D=V}if(D.visible=A.visible,D.wireframe=A.wireframe,b===Da?D.side=A.shadowSide!==null?A.shadowSide:A.side:D.side=A.shadowSide!==null?A.shadowSide:h[A.side],D.alphaMap=A.alphaMap,D.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,D.map=A.map,D.clipShadows=A.clipShadows,D.clippingPlanes=A.clippingPlanes,D.clipIntersection=A.clipIntersection,D.displacementMap=A.displacementMap,D.displacementScale=A.displacementScale,D.displacementBias=A.displacementBias,D.wireframeLinewidth=A.wireframeLinewidth,D.linewidth=A.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const N=r.properties.get(D);N.light=M}return D}function y(w,A,M,b,D){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Da)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const U=e.update(w),H=w.material;if(Array.isArray(H)){const V=U.groups;for(let O=0,B=V.length;O<B;O++){const oe=V[O],re=H[oe.materialIndex];if(re&&re.visible){const ae=x(w,re,b,D);w.onBeforeShadow(r,w,A,M,U,ae,oe),r.renderBufferDirect(M,null,U,ae,w,oe),w.onAfterShadow(r,w,A,M,U,ae,oe)}}}else if(H.visible){const V=x(w,H,b,D);w.onBeforeShadow(r,w,A,M,U,V,null),r.renderBufferDirect(M,null,U,V,w,null),w.onAfterShadow(r,w,A,M,U,V,null)}}const N=w.children;for(let U=0,H=N.length;U<H;U++)y(N[U],A,M,b,D)}function T(w){w.target.removeEventListener("dispose",T);for(const M in c){const b=c[M],D=w.target.uuid;D in b&&(b[D].dispose(),delete b[D])}}}function ES(r,e){function t(){let G=!1;const Le=new _t;let Re=null;const Pe=new _t(0,0,0,0);return{setMask:function(ye){Re!==ye&&!G&&(r.colorMask(ye,ye,ye,ye),Re=ye)},setLocked:function(ye){G=ye},setClear:function(ye,ce,ze,Ze,vt){vt===!0&&(ye*=Ze,ce*=Ze,ze*=Ze),Le.set(ye,ce,ze,Ze),Pe.equals(Le)===!1&&(r.clearColor(ye,ce,ze,Ze),Pe.copy(Le))},reset:function(){G=!1,Re=null,Pe.set(-1,0,0,0)}}}function n(){let G=!1,Le=!1,Re=null,Pe=null,ye=null;return{setReversed:function(ce){if(Le!==ce){const ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Le=ce;const Ze=ye;ye=null,this.setClear(Ze)}},getReversed:function(){return Le},setTest:function(ce){ce?Q(r.DEPTH_TEST):Y(r.DEPTH_TEST)},setMask:function(ce){Re!==ce&&!G&&(r.depthMask(ce),Re=ce)},setFunc:function(ce){if(Le&&(ce=U0[ce]),Pe!==ce){switch(ce){case tu:r.depthFunc(r.NEVER);break;case nu:r.depthFunc(r.ALWAYS);break;case iu:r.depthFunc(r.LESS);break;case Hs:r.depthFunc(r.LEQUAL);break;case ru:r.depthFunc(r.EQUAL);break;case su:r.depthFunc(r.GEQUAL);break;case au:r.depthFunc(r.GREATER);break;case ou:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Pe=ce}},setLocked:function(ce){G=ce},setClear:function(ce){ye!==ce&&(ye=ce,Le&&(ce=1-ce),r.clearDepth(ce))},reset:function(){G=!1,Re=null,Pe=null,ye=null,Le=!1}}}function i(){let G=!1,Le=null,Re=null,Pe=null,ye=null,ce=null,ze=null,Ze=null,vt=null;return{setTest:function(Xe){G||(Xe?Q(r.STENCIL_TEST):Y(r.STENCIL_TEST))},setMask:function(Xe){Le!==Xe&&!G&&(r.stencilMask(Xe),Le=Xe)},setFunc:function(Xe,bn,Tn){(Re!==Xe||Pe!==bn||ye!==Tn)&&(r.stencilFunc(Xe,bn,Tn),Re=Xe,Pe=bn,ye=Tn)},setOp:function(Xe,bn,Tn){(ce!==Xe||ze!==bn||Ze!==Tn)&&(r.stencilOp(Xe,bn,Tn),ce=Xe,ze=bn,Ze=Tn)},setLocked:function(Xe){G=Xe},setClear:function(Xe){vt!==Xe&&(r.clearStencil(Xe),vt=Xe)},reset:function(){G=!1,Le=null,Re=null,Pe=null,ye=null,ce=null,ze=null,Ze=null,vt=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,v=null,x=null,y=null,T=null,w=null,A=new Ye(0,0,0),M=0,b=!1,D=null,R=null,N=null,U=null,H=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const oe=r.getParameter(r.VERSION);oe.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(oe)[1]),O=B>=1):oe.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),O=B>=2);let re=null,ae={};const se=r.getParameter(r.SCISSOR_BOX),z=r.getParameter(r.VIEWPORT),Z=new _t().fromArray(se),pe=new _t().fromArray(z);function j(G,Le,Re,Pe){const ye=new Uint8Array(4),ce=r.createTexture();r.bindTexture(G,ce),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ze=0;ze<Re;ze++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(Le,0,r.RGBA,1,1,Pe,0,r.RGBA,r.UNSIGNED_BYTE,ye):r.texImage2D(Le+ze,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ye);return ce}const k={};k[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),k[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),k[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),a.setFunc(Hs),he(!1),be(Uf),Q(r.CULL_FACE),le(An);function Q(G){u[G]!==!0&&(r.enable(G),u[G]=!0)}function Y(G){u[G]!==!1&&(r.disable(G),u[G]=!1)}function Me(G,Le){return h[G]!==Le?(r.bindFramebuffer(G,Le),h[G]=Le,G===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Le),G===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Le),!0):!1}function Se(G,Le){let Re=d,Pe=!1;if(G){Re=f.get(Le),Re===void 0&&(Re=[],f.set(Le,Re));const ye=G.textures;if(Re.length!==ye.length||Re[0]!==r.COLOR_ATTACHMENT0){for(let ce=0,ze=ye.length;ce<ze;ce++)Re[ce]=r.COLOR_ATTACHMENT0+ce;Re.length=ye.length,Pe=!0}}else Re[0]!==r.BACK&&(Re[0]=r.BACK,Pe=!0);Pe&&r.drawBuffers(Re)}function de(G){return m!==G?(r.useProgram(G),m=G,!0):!1}const me={[jr]:r.FUNC_ADD,[t0]:r.FUNC_SUBTRACT,[n0]:r.FUNC_REVERSE_SUBTRACT};me[i0]=r.MIN,me[r0]=r.MAX;const Ce={[s0]:r.ZERO,[a0]:r.ONE,[o0]:r.SRC_COLOR,[Qc]:r.SRC_ALPHA,[d0]:r.SRC_ALPHA_SATURATE,[h0]:r.DST_COLOR,[c0]:r.DST_ALPHA,[l0]:r.ONE_MINUS_SRC_COLOR,[eu]:r.ONE_MINUS_SRC_ALPHA,[f0]:r.ONE_MINUS_DST_COLOR,[u0]:r.ONE_MINUS_DST_ALPHA,[p0]:r.CONSTANT_COLOR,[m0]:r.ONE_MINUS_CONSTANT_COLOR,[g0]:r.CONSTANT_ALPHA,[_0]:r.ONE_MINUS_CONSTANT_ALPHA};function le(G,Le,Re,Pe,ye,ce,ze,Ze,vt,Xe){if(G===An){_===!0&&(Y(r.BLEND),_=!1);return}if(_===!1&&(Q(r.BLEND),_=!0),G!==e0){if(G!==g||Xe!==b){if((p!==jr||y!==jr)&&(r.blendEquation(r.FUNC_ADD),p=jr,y=jr),Xe)switch(G){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xl:r.blendFunc(r.ONE,r.ONE);break;case Ff:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Of:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:$e("WebGLState: Invalid blending: ",G);break}else switch(G){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ff:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Of:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",G);break}v=null,x=null,T=null,w=null,A.set(0,0,0),M=0,g=G,b=Xe}return}ye=ye||Le,ce=ce||Re,ze=ze||Pe,(Le!==p||ye!==y)&&(r.blendEquationSeparate(me[Le],me[ye]),p=Le,y=ye),(Re!==v||Pe!==x||ce!==T||ze!==w)&&(r.blendFuncSeparate(Ce[Re],Ce[Pe],Ce[ce],Ce[ze]),v=Re,x=Pe,T=ce,w=ze),(Ze.equals(A)===!1||vt!==M)&&(r.blendColor(Ze.r,Ze.g,Ze.b,vt),A.copy(Ze),M=vt),g=G,b=!1}function ue(G,Le){G.side===Yt?Y(r.CULL_FACE):Q(r.CULL_FACE);let Re=G.side===sn;Le&&(Re=!Re),he(Re),G.blending===Os&&G.transparent===!1?le(An):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const Pe=G.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Oe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):Y(r.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){D!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),D=G)}function be(G){G!==$g?(Q(r.CULL_FACE),G!==R&&(G===Uf?r.cullFace(r.BACK):G===Jg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Y(r.CULL_FACE),R=G}function P(G){G!==N&&(O&&r.lineWidth(G),N=G)}function Oe(G,Le,Re){G?(Q(r.POLYGON_OFFSET_FILL),(U!==Le||H!==Re)&&(U=Le,H=Re,a.getReversed()&&(Le=-Le),r.polygonOffset(Le,Re))):Y(r.POLYGON_OFFSET_FILL)}function Ie(G){G?Q(r.SCISSOR_TEST):Y(r.SCISSOR_TEST)}function $(G){G===void 0&&(G=r.TEXTURE0+V-1),re!==G&&(r.activeTexture(G),re=G)}function ne(G,Le,Re){Re===void 0&&(re===null?Re=r.TEXTURE0+V-1:Re=re);let Pe=ae[Re];Pe===void 0&&(Pe={type:void 0,texture:void 0},ae[Re]=Pe),(Pe.type!==G||Pe.texture!==Le)&&(re!==Re&&(r.activeTexture(Re),re=Re),r.bindTexture(G,Le||k[G]),Pe.type=G,Pe.texture=Le)}function E(){const G=ae[re];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function S(){try{r.compressedTexImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function F(){try{r.compressedTexImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function J(){try{r.texSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function X(){try{r.texSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function ge(){try{r.compressedTexSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function fe(){try{r.texStorage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function Ee(){try{r.texStorage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Ve(){try{r.texImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function xe(){try{r.texImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Te(G){Z.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function Ue(G){pe.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),pe.copy(G))}function ke(G,Le){let Re=c.get(Le);Re===void 0&&(Re=new WeakMap,c.set(Le,Re));let Pe=Re.get(G);Pe===void 0&&(Pe=r.getUniformBlockIndex(Le,G.name),Re.set(G,Pe))}function Fe(G,Le){const Pe=c.get(Le).get(G);l.get(Le)!==Pe&&(r.uniformBlockBinding(Le,Pe,G.__bindingPointIndex),l.set(Le,Pe))}function it(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},re=null,ae={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,v=null,x=null,y=null,T=null,w=null,A=new Ye(0,0,0),M=0,b=!1,D=null,R=null,N=null,U=null,H=null,Z.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:Y,bindFramebuffer:Me,drawBuffers:Se,useProgram:de,setBlending:le,setMaterial:ue,setFlipSided:he,setCullFace:be,setLineWidth:P,setPolygonOffset:Oe,setScissorTest:Ie,activeTexture:$,bindTexture:ne,unbindTexture:E,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:Ve,texImage3D:xe,updateUBOMapping:ke,uniformBlockBinding:Fe,texStorage2D:fe,texStorage3D:Ee,texSubImage2D:J,texSubImage3D:X,compressedTexSubImage2D:K,compressedTexSubImage3D:ge,scissor:Te,viewport:Ue,reset:it}}function AS(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return d?new OffscreenCanvas(E,S):ro("canvas")}function _(E,S,F){let J=1;const X=ne(E);if((X.width>F||X.height>F)&&(J=F/Math.max(X.width,X.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(J*X.width),ge=Math.floor(J*X.height);h===void 0&&(h=m(K,ge));const fe=S?m(K,ge):h;return fe.width=K,fe.height=ge,fe.getContext("2d").drawImage(E,0,0,K,ge),We("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+K+"x"+ge+")."),fe}else return"data"in E&&We("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){r.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(E,S,F,J,X=!1){if(E!==null){if(r[E]!==void 0)return r[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=S;if(S===r.RED&&(F===r.FLOAT&&(K=r.R32F),F===r.HALF_FLOAT&&(K=r.R16F),F===r.UNSIGNED_BYTE&&(K=r.R8)),S===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(K=r.R8UI),F===r.UNSIGNED_SHORT&&(K=r.R16UI),F===r.UNSIGNED_INT&&(K=r.R32UI),F===r.BYTE&&(K=r.R8I),F===r.SHORT&&(K=r.R16I),F===r.INT&&(K=r.R32I)),S===r.RG&&(F===r.FLOAT&&(K=r.RG32F),F===r.HALF_FLOAT&&(K=r.RG16F),F===r.UNSIGNED_BYTE&&(K=r.RG8)),S===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(K=r.RG8UI),F===r.UNSIGNED_SHORT&&(K=r.RG16UI),F===r.UNSIGNED_INT&&(K=r.RG32UI),F===r.BYTE&&(K=r.RG8I),F===r.SHORT&&(K=r.RG16I),F===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(K=r.RGB8UI),F===r.UNSIGNED_SHORT&&(K=r.RGB16UI),F===r.UNSIGNED_INT&&(K=r.RGB32UI),F===r.BYTE&&(K=r.RGB8I),F===r.SHORT&&(K=r.RGB16I),F===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),F===r.UNSIGNED_INT&&(K=r.RGBA32UI),F===r.BYTE&&(K=r.RGBA8I),F===r.SHORT&&(K=r.RGBA16I),F===r.INT&&(K=r.RGBA32I)),S===r.RGB&&(F===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),F===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),S===r.RGBA){const ge=X?Ml:ut.getTransfer(J);F===r.FLOAT&&(K=r.RGBA32F),F===r.HALF_FLOAT&&(K=r.RGBA16F),F===r.UNSIGNED_BYTE&&(K=ge===gt?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(E,S){let F;return E?S===null||S===Li||S===eo?F=r.DEPTH24_STENCIL8:S===Jn?F=r.DEPTH32F_STENCIL8:S===Qa&&(F=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===eo?F=r.DEPTH_COMPONENT24:S===Jn?F=r.DEPTH_COMPONENT32F:S===Qa&&(F=r.DEPTH_COMPONENT16),F}function T(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function w(E){const S=E.target;S.removeEventListener("dispose",w),M(S),S.isVideoTexture&&u.delete(S)}function A(E){const S=E.target;S.removeEventListener("dispose",A),D(S)}function M(E){const S=n.get(E);if(S.__webglInit===void 0)return;const F=E.source,J=f.get(F);if(J){const X=J[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&b(E),Object.keys(J).length===0&&f.delete(F)}n.remove(E)}function b(E){const S=n.get(E);r.deleteTexture(S.__webglTexture);const F=E.source,J=f.get(F);delete J[S.__cacheKey],a.memory.textures--}function D(E){const S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let X=0;X<S.__webglFramebuffer[J].length;X++)r.deleteFramebuffer(S.__webglFramebuffer[J][X]);else r.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)r.deleteFramebuffer(S.__webglFramebuffer[J]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=E.textures;for(let J=0,X=F.length;J<X;J++){const K=n.get(F[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(F[J])}n.remove(E)}let R=0;function N(){R=0}function U(){const E=R;return E>=i.maxTextures&&We("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),R+=1,E}function H(E){const S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function V(E,S){const F=n.get(E);if(E.isVideoTexture&&Ie(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const J=E.image;if(J===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{k(F,E,S);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+S)}function O(E,S){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){k(F,E,S);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+S)}function B(E,S){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){k(F,E,S);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+S)}function oe(E,S){const F=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&F.__version!==E.version){Q(F,E,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+S)}const re={[Ki]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[yl]:r.MIRRORED_REPEAT},ae={[Zt]:r.NEAREST,[Kp]:r.NEAREST_MIPMAP_NEAREST,[Na]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[ul]:r.LINEAR_MIPMAP_NEAREST,[di]:r.LINEAR_MIPMAP_LINEAR},se={[w0]:r.NEVER,[P0]:r.ALWAYS,[E0]:r.LESS,[Uh]:r.LEQUAL,[A0]:r.EQUAL,[Fh]:r.GEQUAL,[C0]:r.GREATER,[R0]:r.NOTEQUAL};function z(E,S){if(S.type===Jn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===ul||S.magFilter===Na||S.magFilter===di||S.minFilter===$t||S.minFilter===ul||S.minFilter===Na||S.minFilter===di)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,re[S.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,re[S.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,re[S.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,ae[S.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zt||S.minFilter!==Na&&S.minFilter!==di||S.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Z(E,S){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",w));const J=S.source;let X=f.get(J);X===void 0&&(X={},f.set(J,X));const K=H(S);if(K!==E.__cacheKey){X[K]===void 0&&(X[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),X[K].usedTimes++;const ge=X[E.__cacheKey];ge!==void 0&&(X[E.__cacheKey].usedTimes--,ge.usedTimes===0&&b(S)),E.__cacheKey=K,E.__webglTexture=X[K].texture}return F}function pe(E,S,F){return Math.floor(Math.floor(E/F)/S)}function j(E,S,F,J){const K=E.updateRanges;if(K.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,F,J,S.data);else{K.sort((xe,Te)=>xe.start-Te.start);let ge=0;for(let xe=1;xe<K.length;xe++){const Te=K[ge],Ue=K[xe],ke=Te.start+Te.count,Fe=pe(Ue.start,S.width,4),it=pe(Te.start,S.width,4);Ue.start<=ke+1&&Fe===it&&pe(Ue.start+Ue.count-1,S.width,4)===Fe?Te.count=Math.max(Te.count,Ue.start+Ue.count-Te.start):(++ge,K[ge]=Ue)}K.length=ge+1;const fe=r.getParameter(r.UNPACK_ROW_LENGTH),Ee=r.getParameter(r.UNPACK_SKIP_PIXELS),Ve=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let xe=0,Te=K.length;xe<Te;xe++){const Ue=K[xe],ke=Math.floor(Ue.start/4),Fe=Math.ceil(Ue.count/4),it=ke%S.width,G=Math.floor(ke/S.width),Le=Fe,Re=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,it),r.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,it,G,Le,Re,F,J,S.data)}E.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,fe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ee),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ve)}}function k(E,S,F){let J=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=r.TEXTURE_3D);const X=Z(E,S),K=S.source;t.bindTexture(J,E.__webglTexture,r.TEXTURE0+F);const ge=n.get(K);if(K.version!==ge.__version||X===!0){t.activeTexture(r.TEXTURE0+F);const fe=ut.getPrimaries(ut.workingColorSpace),Ee=S.colorSpace===fr?null:ut.getPrimaries(S.colorSpace),Ve=S.colorSpace===fr||fe===Ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let xe=_(S.image,!1,i.maxTextureSize);xe=$(S,xe);const Te=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type);let ke=x(S.internalFormat,Te,Ue,S.colorSpace,S.isVideoTexture);z(J,S);let Fe;const it=S.mipmaps,G=S.isVideoTexture!==!0,Le=ge.__version===void 0||X===!0,Re=K.dataReady,Pe=T(S,xe);if(S.isDepthTexture)ke=y(S.format===Kr,S.type),Le&&(G?t.texStorage2D(r.TEXTURE_2D,1,ke,xe.width,xe.height):t.texImage2D(r.TEXTURE_2D,0,ke,xe.width,xe.height,0,Te,Ue,null));else if(S.isDataTexture)if(it.length>0){G&&Le&&t.texStorage2D(r.TEXTURE_2D,Pe,ke,it[0].width,it[0].height);for(let ye=0,ce=it.length;ye<ce;ye++)Fe=it[ye],G?Re&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Te,Ue,Fe.data):t.texImage2D(r.TEXTURE_2D,ye,ke,Fe.width,Fe.height,0,Te,Ue,Fe.data);S.generateMipmaps=!1}else G?(Le&&t.texStorage2D(r.TEXTURE_2D,Pe,ke,xe.width,xe.height),Re&&j(S,xe,Te,Ue)):t.texImage2D(r.TEXTURE_2D,0,ke,xe.width,xe.height,0,Te,Ue,xe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){G&&Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,ke,it[0].width,it[0].height,xe.depth);for(let ye=0,ce=it.length;ye<ce;ye++)if(Fe=it[ye],S.format!==Qn)if(Te!==null)if(G){if(Re)if(S.layerUpdates.size>0){const ze=Nd(Fe.width,Fe.height,S.format,S.type);for(const Ze of S.layerUpdates){const vt=Fe.data.subarray(Ze*ze/Fe.data.BYTES_PER_ELEMENT,(Ze+1)*ze/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,Ze,Fe.width,Fe.height,1,Te,vt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,Fe.width,Fe.height,xe.depth,Te,Fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,ke,Fe.width,Fe.height,xe.depth,0,Fe.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Re&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,Fe.width,Fe.height,xe.depth,Te,Ue,Fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,ke,Fe.width,Fe.height,xe.depth,0,Te,Ue,Fe.data)}else{G&&Le&&t.texStorage2D(r.TEXTURE_2D,Pe,ke,it[0].width,it[0].height);for(let ye=0,ce=it.length;ye<ce;ye++)Fe=it[ye],S.format!==Qn?Te!==null?G?Re&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Te,Fe.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,ke,Fe.width,Fe.height,0,Fe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Re&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Fe.width,Fe.height,Te,Ue,Fe.data):t.texImage2D(r.TEXTURE_2D,ye,ke,Fe.width,Fe.height,0,Te,Ue,Fe.data)}else if(S.isDataArrayTexture)if(G){if(Le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,ke,xe.width,xe.height,xe.depth),Re)if(S.layerUpdates.size>0){const ye=Nd(xe.width,xe.height,S.format,S.type);for(const ce of S.layerUpdates){const ze=xe.data.subarray(ce*ye/xe.data.BYTES_PER_ELEMENT,(ce+1)*ye/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Te,Ue,ze)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Te,Ue,xe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,xe.width,xe.height,xe.depth,0,Te,Ue,xe.data);else if(S.isData3DTexture)G?(Le&&t.texStorage3D(r.TEXTURE_3D,Pe,ke,xe.width,xe.height,xe.depth),Re&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Te,Ue,xe.data)):t.texImage3D(r.TEXTURE_3D,0,ke,xe.width,xe.height,xe.depth,0,Te,Ue,xe.data);else if(S.isFramebufferTexture){if(Le)if(G)t.texStorage2D(r.TEXTURE_2D,Pe,ke,xe.width,xe.height);else{let ye=xe.width,ce=xe.height;for(let ze=0;ze<Pe;ze++)t.texImage2D(r.TEXTURE_2D,ze,ke,ye,ce,0,Te,Ue,null),ye>>=1,ce>>=1}}else if(it.length>0){if(G&&Le){const ye=ne(it[0]);t.texStorage2D(r.TEXTURE_2D,Pe,ke,ye.width,ye.height)}for(let ye=0,ce=it.length;ye<ce;ye++)Fe=it[ye],G?Re&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Te,Ue,Fe):t.texImage2D(r.TEXTURE_2D,ye,ke,Te,Ue,Fe);S.generateMipmaps=!1}else if(G){if(Le){const ye=ne(xe);t.texStorage2D(r.TEXTURE_2D,Pe,ke,ye.width,ye.height)}Re&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te,Ue,xe)}else t.texImage2D(r.TEXTURE_2D,0,ke,Te,Ue,xe);g(S)&&p(J),ge.__version=K.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Q(E,S,F){if(S.image.length!==6)return;const J=Z(E,S),X=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+F);const K=n.get(X);if(X.version!==K.__version||J===!0){t.activeTexture(r.TEXTURE0+F);const ge=ut.getPrimaries(ut.workingColorSpace),fe=S.colorSpace===fr?null:ut.getPrimaries(S.colorSpace),Ee=S.colorSpace===fr||ge===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,xe=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let ce=0;ce<6;ce++)!Ve&&!xe?Te[ce]=_(S.image[ce],!0,i.maxCubemapSize):Te[ce]=xe?S.image[ce].image:S.image[ce],Te[ce]=$(S,Te[ce]);const Ue=Te[0],ke=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),it=x(S.internalFormat,ke,Fe,S.colorSpace),G=S.isVideoTexture!==!0,Le=K.__version===void 0||J===!0,Re=X.dataReady;let Pe=T(S,Ue);z(r.TEXTURE_CUBE_MAP,S);let ye;if(Ve){G&&Le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,it,Ue.width,Ue.height);for(let ce=0;ce<6;ce++){ye=Te[ce].mipmaps;for(let ze=0;ze<ye.length;ze++){const Ze=ye[ze];S.format!==Qn?ke!==null?G?Re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,Ze.width,Ze.height,ke,Ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,it,Ze.width,Ze.height,0,Ze.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,Ze.width,Ze.height,ke,Fe,Ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,it,Ze.width,Ze.height,0,ke,Fe,Ze.data)}}}else{if(ye=S.mipmaps,G&&Le){ye.length>0&&Pe++;const ce=ne(Te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,it,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){G?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te[ce].width,Te[ce].height,ke,Fe,Te[ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,Te[ce].width,Te[ce].height,0,ke,Fe,Te[ce].data);for(let ze=0;ze<ye.length;ze++){const vt=ye[ze].image[ce].image;G?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,vt.width,vt.height,ke,Fe,vt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,it,vt.width,vt.height,0,ke,Fe,vt.data)}}else{G?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke,Fe,Te[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,ke,Fe,Te[ce]);for(let ze=0;ze<ye.length;ze++){const Ze=ye[ze];G?Re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,ke,Fe,Ze.image[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,it,ke,Fe,Ze.image[ce])}}}g(S)&&p(r.TEXTURE_CUBE_MAP),K.__version=X.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Y(E,S,F,J,X,K){const ge=s.convert(F.format,F.colorSpace),fe=s.convert(F.type),Ee=x(F.internalFormat,ge,fe,F.colorSpace),Ve=n.get(S),xe=n.get(F);if(xe.__renderTarget=S,!Ve.__hasExternalTextures){const Te=Math.max(1,S.width>>K),Ue=Math.max(1,S.height>>K);X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?t.texImage3D(X,K,Ee,Te,Ue,S.depth,0,ge,fe,null):t.texImage2D(X,K,Ee,Te,Ue,0,ge,fe,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),Oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,X,xe.__webglTexture,0,P(S)):(X===r.TEXTURE_2D||X>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,X,xe.__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Me(E,S,F){if(r.bindRenderbuffer(r.RENDERBUFFER,E),S.depthBuffer){const J=S.depthTexture,X=J&&J.isDepthTexture?J.type:null,K=y(S.stencilBuffer,X),ge=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Oe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P(S),K,S.width,S.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,P(S),K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,E)}else{const J=S.textures;for(let X=0;X<J.length;X++){const K=J[X],ge=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Ee=x(K.internalFormat,ge,fe,K.colorSpace);Oe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P(S),Ee,S.width,S.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,P(S),Ee,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Ee,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(E,S,F){const J=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(S.depthTexture);if(X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J){if(X.__webglInit===void 0&&(X.__webglInit=!0,S.depthTexture.addEventListener("dispose",w)),X.__webglTexture===void 0){X.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),z(r.TEXTURE_CUBE_MAP,S.depthTexture);const Ve=s.convert(S.depthTexture.format),xe=s.convert(S.depthTexture.type);let Te;S.depthTexture.format===Zi?Te=r.DEPTH_COMPONENT24:S.depthTexture.format===Kr&&(Te=r.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,S.width,S.height,0,Ve,xe,null)}}else V(S.depthTexture,0);const K=X.__webglTexture,ge=P(S),fe=J?r.TEXTURE_CUBE_MAP_POSITIVE_X+F:r.TEXTURE_2D,Ee=S.depthTexture.format===Kr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===Zi)Oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,fe,K,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,fe,K,0);else if(S.depthTexture.format===Kr)Oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,fe,K,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,fe,K,0);else throw new Error("Unknown depthTexture format")}function de(E){const S=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",X)};J.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=J}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let J=0;J<6;J++)Se(S.__webglFramebuffer[J],E,J);else{const J=E.texture.mipmaps;J&&J.length>0?Se(S.__webglFramebuffer[0],E,0):Se(S.__webglFramebuffer,E,0)}else if(F){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=r.createRenderbuffer(),Me(S.__webglDepthbuffer[J],E,!1);else{const X=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,K)}}else{const J=E.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Me(S.__webglDepthbuffer,E,!1);else{const X=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,K)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function me(E,S,F){const J=n.get(E);S!==void 0&&Y(J.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&de(E)}function Ce(E){const S=E.texture,F=n.get(E),J=n.get(S);E.addEventListener("dispose",A);const X=E.textures,K=E.isWebGLCubeRenderTarget===!0,ge=X.length>1;if(ge||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=S.version,a.memory.textures++),K){F.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[fe]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)F.__webglFramebuffer[fe][Ee]=r.createFramebuffer()}else F.__webglFramebuffer[fe]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)F.__webglFramebuffer[fe]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(ge)for(let fe=0,Ee=X.length;fe<Ee;fe++){const Ve=n.get(X[fe]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&Oe(E)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let fe=0;fe<X.length;fe++){const Ee=X[fe];F.__webglColorRenderbuffer[fe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[fe]);const Ve=s.convert(Ee.format,Ee.colorSpace),xe=s.convert(Ee.type),Te=x(Ee.internalFormat,Ve,xe,Ee.colorSpace,E.isXRRenderTarget===!0),Ue=P(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,Te,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,F.__webglColorRenderbuffer[fe])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),Me(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),z(r.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Y(F.__webglFramebuffer[fe][Ee],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee);else Y(F.__webglFramebuffer[fe],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(S)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let fe=0,Ee=X.length;fe<Ee;fe++){const Ve=X[fe],xe=n.get(Ve);let Te=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Te=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,xe.__webglTexture),z(Te,Ve),Y(F.__webglFramebuffer,E,Ve,r.COLOR_ATTACHMENT0+fe,Te,0),g(Ve)&&p(Te)}t.unbindTexture()}else{let fe=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),z(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Y(F.__webglFramebuffer[Ee],E,S,r.COLOR_ATTACHMENT0,fe,Ee);else Y(F.__webglFramebuffer,E,S,r.COLOR_ATTACHMENT0,fe,0);g(S)&&p(fe),t.unbindTexture()}E.depthBuffer&&de(E)}function le(E){const S=E.textures;for(let F=0,J=S.length;F<J;F++){const X=S[F];if(g(X)){const K=v(E),ge=n.get(X).__webglTexture;t.bindTexture(K,ge),p(K),t.unbindTexture()}}}const ue=[],he=[];function be(E){if(E.samples>0){if(Oe(E)===!1){const S=E.textures,F=E.width,J=E.height;let X=r.COLOR_BUFFER_BIT;const K=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=n.get(E),fe=S.length>1;if(fe)for(let Ve=0;Ve<S.length;Ve++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const Ee=E.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ve=0;Ve<S.length;Ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=r.STENCIL_BUFFER_BIT)),fe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[Ve]);const xe=n.get(S[Ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,xe,0)}r.blitFramebuffer(0,0,F,J,0,0,F,J,X,r.NEAREST),l===!0&&(ue.length=0,he.length=0,ue.push(r.COLOR_ATTACHMENT0+Ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(K),he.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,he)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),fe)for(let Ve=0;Ve<S.length;Ve++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.RENDERBUFFER,ge.__webglColorRenderbuffer[Ve]);const xe=n.get(S[Ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ve,r.TEXTURE_2D,xe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function P(E){return Math.min(i.maxSamples,E.samples)}function Oe(E){const S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(E){const S=a.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function $(E,S){const F=E.colorSpace,J=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Mn&&F!==fr&&(ut.getTransfer(F)===gt?(J!==Qn||X!==kn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",F)),S}function ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=oe,this.rebindTextures=me,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function CS(r,e){function t(n,i=fr){let s;const a=ut.getTransfer(i);if(n===kn)return r.UNSIGNED_BYTE;if(n===Rh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ph)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Jp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Qp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zp)return r.BYTE;if(n===$p)return r.SHORT;if(n===Qa)return r.UNSIGNED_SHORT;if(n===Ch)return r.INT;if(n===Li)return r.UNSIGNED_INT;if(n===Jn)return r.FLOAT;if(n===Ot)return r.HALF_FLOAT;if(n===em)return r.ALPHA;if(n===tm)return r.RGB;if(n===Qn)return r.RGBA;if(n===Zi)return r.DEPTH_COMPONENT;if(n===Kr)return r.DEPTH_STENCIL;if(n===Lh)return r.RED;if(n===Ih)return r.RED_INTEGER;if(n===Xs)return r.RG;if(n===Dh)return r.RG_INTEGER;if(n===Nh)return r.RGBA_INTEGER;if(n===hl||n===fl||n===dl||n===pl)if(a===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lu||n===cu||n===uu||n===hu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fu||n===du||n===pu||n===mu||n===gu||n===_u||n===vu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fu||n===du)return a===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===mu)return s.COMPRESSED_R11_EAC;if(n===gu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===_u)return s.COMPRESSED_RG11_EAC;if(n===vu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xu||n===yu||n===Mu||n===Su||n===bu||n===Tu||n===wu||n===Eu||n===Au||n===Cu||n===Ru||n===Pu||n===Lu||n===Iu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Su)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Au)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ru)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Iu)return a===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Du||n===Nu||n===Uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Du)return a===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Ou||n===Bu||n===ku)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ku)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const RS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`;class LS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Lt({vertexShader:RS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IS extends aa{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new LS,p={},v=t.getContextAttributes();let x=null,y=null;const T=[],w=[],A=new _e;let M=null;const b=new vn;b.viewport=new _t;const D=new vn;D.viewport=new _t;const R=[b,D],N=new Iv;let U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=T[k];return Q===void 0&&(Q=new ac,T[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=T[k];return Q===void 0&&(Q=new ac,T[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=T[k];return Q===void 0&&(Q=new ac,T[k]=Q),Q.getHandSpace()};function V(k){const Q=w.indexOf(k.inputSource);if(Q===-1)return;const Y=T[Q];Y!==void 0&&(Y.update(k.inputSource,k.frame,c||a),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function O(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",B);for(let k=0;k<T.length;k++){const Q=w[k];Q!==null&&(w[k]=null,T[k].disconnect(Q))}U=null,H=null,g.reset();for(const k in p)delete p[k];e.setRenderTarget(x),d=null,f=null,h=null,i=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",O),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,Me=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=v.stencil?Kr:Zi,Me=v.stencil?eo:Li);const de={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(de),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ft(f.textureWidth,f.textureHeight,{format:Qn,type:kn,depthTexture:new so(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ft(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(k){for(let Q=0;Q<k.removed.length;Q++){const Y=k.removed[Q],Me=w.indexOf(Y);Me>=0&&(w[Me]=null,T[Me].disconnect(Y))}for(let Q=0;Q<k.added.length;Q++){const Y=k.added[Q];let Me=w.indexOf(Y);if(Me===-1){for(let de=0;de<T.length;de++)if(de>=w.length){w.push(Y),Me=de;break}else if(w[de]===null){w[de]=Y,Me=de;break}if(Me===-1)break}const Se=T[Me];Se&&Se.connect(Y)}}const oe=new L,re=new L;function ae(k,Q,Y){oe.setFromMatrixPosition(Q.matrixWorld),re.setFromMatrixPosition(Y.matrixWorld);const Me=oe.distanceTo(re),Se=Q.projectionMatrix.elements,de=Y.projectionMatrix.elements,me=Se[14]/(Se[10]-1),Ce=Se[14]/(Se[10]+1),le=(Se[9]+1)/Se[5],ue=(Se[9]-1)/Se[5],he=(Se[8]-1)/Se[0],be=(de[8]+1)/de[0],P=me*he,Oe=me*be,Ie=Me/(-he+be),$=Ie*-he;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX($),k.translateZ(Ie),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Se[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ne=me+Ie,E=Ce+Ie,S=P-$,F=Oe+(Me-$),J=le*Ce/E*ne,X=ue*Ce/E*ne;k.projectionMatrix.makePerspective(S,F,J,X,ne,E),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function se(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let Q=k.near,Y=k.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),N.near=D.near=b.near=Q,N.far=D.far=b.far=Y,(U!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,H=N.far),N.layers.mask=k.layers.mask|6,b.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const Me=k.parent,Se=N.cameras;se(N,Me);for(let de=0;de<Se.length;de++)se(Se[de],Me);Se.length===2?ae(N,b,D):N.projectionMatrix.copy(b.projectionMatrix),z(k,N,Me)};function z(k,Q,Y){Y===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=qs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(k){return p[k]};let Z=null;function pe(k,Q){if(u=Q.getViewerPose(c||a),m=Q,u!==null){const Y=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Me=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let Ce=0;Ce<Y.length;Ce++){const le=Y[Ce];let ue=null;if(d!==null)ue=d.getViewport(le);else{const be=h.getViewSubImage(f,le);ue=be.viewport,Ce===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let he=R[Ce];he===void 0&&(he=new vn,he.layers.enable(Ce),he.viewport=new _t,R[Ce]=he),he.matrix.fromArray(le.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(le.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ue.x,ue.y,ue.width,ue.height),Ce===0&&(N.matrix.copy(he.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(he)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ce=h.getDepthInformation(Y[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,i.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<Y.length;Ce++){const le=Y[Ce].camera;if(le){let ue=p[le];ue||(ue=new mm,p[le]=ue);const he=h.getCameraImage(le);ue.sourceTexture=he}}}}for(let Y=0;Y<T.length;Y++){const Me=w[Y],Se=T[Y];Me!==null&&Se!==void 0&&Se.update(Me,Q,c||a)}Z&&Z(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const j=new Im;j.setAnimationLoop(pe),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}}const Br=new Ii,DS=new Je;function NS(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Em(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,x,y){p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),x=v.envMap,y=v.envMapRotation;x&&(g.envMap.value=x,Br.copy(y),Br.x*=-1,Br.y*=-1,Br.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),g.envMapRotation.value.setFromMatrix4(DS.makeRotationFromEuler(Br)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function US(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=i[v.id];y===void 0&&(m(v),y=u(v),i[v.id]=y,v.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(v,T);const w=e.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function u(v){const x=h();v.__bindingPointIndex=x;const y=r.createBuffer(),T=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,T,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=i[v.id],y=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let w=0,A=y.length;w<A;w++){const M=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,D=M.length;b<D;b++){const R=M[b];if(d(R,w,b,T)===!0){const N=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let V=0;V<U.length;V++){const O=U[V],B=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,N+H,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,H),H+=B.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,x,y,T){const w=v.value,A=x+"_"+y;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const M=T[A];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return T[A]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function m(v){const x=v.uniforms;let y=0;const T=16;for(let A=0,M=x.length;A<M;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let D=0,R=b.length;D<R;D++){const N=b[D],U=Array.isArray(N.value)?N.value:[N.value];for(let H=0,V=U.length;H<V;H++){const O=U[H],B=_(O),oe=y%T,re=oe%B.boundary,ae=oe+re;y+=re,ae!==0&&T-ae<B.storage&&(y+=T-ae),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=B.storage}}}const w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){const x=v.target;x.removeEventListener("dispose",g);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}const FS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function OS(){return xi===null&&(xi=new Vh(FS,16,16,Xs,Ot),xi.name="DFG_LUT",xi.minFilter=$t,xi.magFilter=$t,xi.wrapS=Ti,xi.wrapT=Ti,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class Om{constructor(e={}){const{canvas:t=D0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=d,g=new Set([Nh,Dh,Ih]),p=new Set([kn,Li,Qa,eo,Rh,Ph]),v=new Uint32Array(4),x=new Int32Array(4);let y=null,T=null;const w=[],A=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1;this._outputColorSpace=Et;let R=0,N=0,U=null,H=-1,V=null;const O=new _t,B=new _t;let oe=null;const re=new Ye(0);let ae=0,se=t.width,z=t.height,Z=1,pe=null,j=null;const k=new _t(0,0,se,z),Q=new _t(0,0,se,z);let Y=!1;const Me=new Hh;let Se=!1,de=!1;const me=new Je,Ce=new L,le=new _t,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function be(){return U===null?Z:1}let P=n;function Oe(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mh}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",vt,!1),P===null){const q="webgl2";if(P=Oe(q,C),P===null)throw Oe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw $e("WebGLRenderer: "+C.message),C}let Ie,$,ne,E,S,F,J,X,K,ge,fe,Ee,Ve,xe,Te,Ue,ke,Fe,it,G,Le,Re,Pe;function ye(){Ie=new BM(P),Ie.init(),Le=new CS(P,Ie),$=new PM(P,Ie,e,Le),ne=new ES(P,Ie),$.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),E=new VM(P),S=new fS,F=new AS(P,Ie,ne,S,$,Le,E),J=new OM(b),X=new qv(P),Re=new CM(P,X),K=new kM(P,X,E,Re),ge=new HM(P,K,X,Re,E),Fe=new GM(P,$,F),Te=new LM(S),fe=new hS(b,J,Ie,$,Re,Te),Ee=new NS(b,S),Ve=new pS,xe=new yS(Ie),ke=new AM(b,J,ne,ge,m,l),Ue=new wS(b,ge,$),Pe=new US(P,E,$,ne),it=new RM(P,Ie,E),G=new zM(P,Ie,E),E.programs=fe.programs,b.capabilities=$,b.extensions=Ie,b.properties=S,b.renderLists=Ve,b.shadowMap=Ue,b.state=ne,b.info=E}ye(),_!==kn&&(M=new XM(_,t.width,t.height,i,s));const ce=new IS(b,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const C=Ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(se,z,!1))},this.getSize=function(C){return C.set(se,z)},this.setSize=function(C,q,ie=!0){if(ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,z=q,t.width=Math.floor(C*Z),t.height=Math.floor(q*Z),ie===!0&&(t.style.width=C+"px",t.style.height=q+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(se*Z,z*Z).floor()},this.setDrawingBufferSize=function(C,q,ie){se=C,z=q,Z=ie,t.width=Math.floor(C*ie),t.height=Math.floor(q*ie),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(_===kn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,q,ie,te){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,q,ie,te),ne.viewport(O.copy(k).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,q,ie,te){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,q,ie,te),ne.scissor(B.copy(Q).multiplyScalar(Z).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(C){ne.setScissorTest(Y=C)},this.setOpaqueSort=function(C){pe=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ie=!0){let te=0;if(C){let ee=!1;if(U!==null){const De=U.texture.format;ee=g.has(De)}if(ee){const De=U.texture.type,I=p.has(De),W=ke.getClearColor(),ve=ke.getClearAlpha(),we=W.r,Ge=W.g,qe=W.b;I?(v[0]=we,v[1]=Ge,v[2]=qe,v[3]=ve,P.clearBufferuiv(P.COLOR,0,v)):(x[0]=we,x[1]=Ge,x[2]=qe,x[3]=ve,P.clearBufferiv(P.COLOR,0,x))}else te|=P.COLOR_BUFFER_BIT}q&&(te|=P.DEPTH_BUFFER_BIT),ie&&(te|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&P.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",vt,!1),ke.dispose(),Ve.dispose(),xe.dispose(),S.dispose(),J.dispose(),ge.dispose(),Re.dispose(),Pe.dispose(),fe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ls),ce.removeEventListener("sessionend",fa),gi.stop()};function ze(C){C.preventDefault(),Sl("WebGLRenderer: Context Lost."),D=!0}function Ze(){Sl("WebGLRenderer: Context Restored."),D=!1;const C=E.autoReset,q=Ue.enabled,ie=Ue.autoUpdate,te=Ue.needsUpdate,ee=Ue.type;ye(),E.autoReset=C,Ue.enabled=q,Ue.autoUpdate=ie,Ue.needsUpdate=te,Ue.type=ee}function vt(C){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xe(C){const q=C.target;q.removeEventListener("dispose",Xe),bn(q)}function bn(C){Tn(C),S.remove(C)}function Tn(C){const q=S.get(C).programs;q!==void 0&&(q.forEach(function(ie){fe.releaseProgram(ie)}),C.isShaderMaterial&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ie,te,ee,De){q===null&&(q=ue);const I=ee.isMesh&&ee.matrixWorld.determinant()<0,W=Lr(C,q,ie,te,ee);ne.setMaterial(te,I);let ve=ie.index,we=1;if(te.wireframe===!0){if(ve=K.getWireframeAttribute(ie),ve===void 0)return;we=2}const Ge=ie.drawRange,qe=ie.attributes.position;let Ae=Ge.start*we,je=(Ge.start+Ge.count)*we;De!==null&&(Ae=Math.max(Ae,De.start*we),je=Math.min(je,(De.start+De.count)*we)),ve!==null?(Ae=Math.max(Ae,0),je=Math.min(je,ve.count)):qe!=null&&(Ae=Math.max(Ae,0),je=Math.min(je,qe.count));const tt=je-Ae;if(tt<0||tt===1/0)return;Re.setup(ee,te,W,ie,ve);let nt,ct=it;if(ve!==null&&(nt=X.get(ve),ct=G,ct.setIndex(nt)),ee.isMesh)te.wireframe===!0?(ne.setLineWidth(te.wireframeLinewidth*be()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(ee.isLine){let ft=te.linewidth;ft===void 0&&(ft=1),ne.setLineWidth(ft*be()),ee.isLineSegments?ct.setMode(P.LINES):ee.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else ee.isPoints?ct.setMode(P.POINTS):ee.isSprite&&ct.setMode(P.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)bl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const ft=ee._multiDrawStarts,Be=ee._multiDrawCounts,nn=ee._multiDrawCount,at=ve?X.get(ve).bytesPerElement:1,Dt=S.get(te).currentProgram.getUniforms();for(let on=0;on<nn;on++)Dt.setValue(P,"_gl_DrawID",on),ct.render(ft[on]/at,Be[on])}else if(ee.isInstancedMesh)ct.renderInstances(Ae,tt,ee.count);else if(ie.isInstancedBufferGeometry){const ft=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Be=Math.min(ie.instanceCount,ft);ct.renderInstances(Ae,tt,Be)}else ct.render(Ae,tt)};function Dn(C,q,ie){C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,hs(C,q,ie),C.side=pi,C.needsUpdate=!0,hs(C,q,ie),C.side=Yt):hs(C,q,ie)}this.compile=function(C,q,ie=null){ie===null&&(ie=C),T=xe.get(ie),T.init(q),A.push(T),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),C!==ie&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights();const te=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const De=ee.material;if(De)if(Array.isArray(De))for(let I=0;I<De.length;I++){const W=De[I];Dn(W,ie,ee),te.add(W)}else Dn(De,ie,ee),te.add(De)}),T=A.pop(),te},this.compileAsync=function(C,q,ie=null){const te=this.compile(C,q,ie);return new Promise(ee=>{function De(){if(te.forEach(function(I){S.get(I).currentProgram.isReady()&&te.delete(I)}),te.size===0){ee(C);return}setTimeout(De,10)}Ie.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Qi=null;function Rr(C){Qi&&Qi(C)}function ls(){gi.stop()}function fa(){gi.start()}const gi=new Im;gi.setAnimationLoop(Rr),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(C){Qi=C,ce.setAnimationLoop(C),C===null?gi.stop():gi.start()},ce.addEventListener("sessionstart",ls),ce.addEventListener("sessionend",fa),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;const ie=ce.enabled===!0&&ce.isPresenting===!0,te=M!==null&&(U===null||ie)&&M.begin(b,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,q,U),T=xe.get(C,A.length),T.init(q),A.push(T),me.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Me.setFromProjectionMatrix(me,wi,q.reversedDepth),de=this.localClippingEnabled,Se=Te.init(this.clippingPlanes,de),y=Ve.get(C,w.length),y.init(),w.push(y),ce.enabled===!0&&ce.isPresenting===!0){const I=b.xr.getDepthSensingMesh();I!==null&&Pr(I,q,-1/0,b.sortObjects)}Pr(C,q,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(pe,j),he=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,he&&ke.addToRenderList(y,C),this.info.render.frame++,Se===!0&&Te.beginShadows();const ee=T.state.shadowsArray;if(Ue.render(ee,C,q),Se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&M.hasRenderPass())===!1){const I=y.opaque,W=y.transmissive;if(T.setupLights(),q.isArrayCamera){const ve=q.cameras;if(W.length>0)for(let we=0,Ge=ve.length;we<Ge;we++){const qe=ve[we];cs(I,W,C,qe)}he&&ke.render(C);for(let we=0,Ge=ve.length;we<Ge;we++){const qe=ve[we];wn(y,C,qe,qe.viewport)}}else W.length>0&&cs(I,W,C,q),he&&ke.render(C),wn(y,C,q)}U!==null&&N===0&&(F.updateMultisampleRenderTarget(U),F.updateRenderTargetMipmap(U)),te&&M.end(b),C.isScene===!0&&C.onAfterRender(b,C,q),Re.resetDefaultState(),H=-1,V=null,A.pop(),A.length>0?(T=A[A.length-1],Se===!0&&Te.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?y=w[w.length-1]:y=null};function Pr(C,q,ie,te){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Me.intersectsSprite(C)){te&&le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(me);const I=ge.update(C),W=C.material;W.visible&&y.push(C,I,W,ie,le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Me.intersectsObject(C))){const I=ge.update(C),W=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),le.copy(C.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),le.copy(I.boundingSphere.center)),le.applyMatrix4(C.matrixWorld).applyMatrix4(me)),Array.isArray(W)){const ve=I.groups;for(let we=0,Ge=ve.length;we<Ge;we++){const qe=ve[we],Ae=W[qe.materialIndex];Ae&&Ae.visible&&y.push(C,I,Ae,ie,le.z,qe)}}else W.visible&&y.push(C,I,W,ie,le.z,null)}}const De=C.children;for(let I=0,W=De.length;I<W;I++)Pr(De[I],q,ie,te)}function wn(C,q,ie,te){const{opaque:ee,transmissive:De,transparent:I}=C;T.setupLightsView(ie),Se===!0&&Te.setGlobalState(b.clippingPlanes,ie),te&&ne.viewport(O.copy(te)),ee.length>0&&us(ee,q,ie),De.length>0&&us(De,q,ie),I.length>0&&us(I,q,ie),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function cs(C,q,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[te.id]===void 0){const Ae=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[te.id]=new Ft(1,1,{generateMipmaps:!0,type:Ae?Ot:kn,minFilter:di,samples:Math.max(4,$.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const De=T.state.transmissionRenderTarget[te.id],I=te.viewport||O;De.setSize(I.z*b.transmissionResolutionScale,I.w*b.transmissionResolutionScale);const W=b.getRenderTarget(),ve=b.getActiveCubeFace(),we=b.getActiveMipmapLevel();b.setRenderTarget(De),b.getClearColor(re),ae=b.getClearAlpha(),ae<1&&b.setClearColor(16777215,.5),b.clear(),he&&ke.render(ie);const Ge=b.toneMapping;b.toneMapping=Ci;const qe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),T.setupLightsView(te),Se===!0&&Te.setGlobalState(b.clippingPlanes,te),us(C,ie,te),F.updateMultisampleRenderTarget(De),F.updateRenderTargetMipmap(De),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let je=0,tt=q.length;je<tt;je++){const nt=q[je],{object:ct,geometry:ft,material:Be,group:nn}=nt;if(Be.side===Yt&&ct.layers.test(te.layers)){const at=Be.side;Be.side=sn,Be.needsUpdate=!0,da(ct,ie,te,ft,Be,nn),Be.side=at,Be.needsUpdate=!0,Ae=!0}}Ae===!0&&(F.updateMultisampleRenderTarget(De),F.updateRenderTargetMipmap(De))}b.setRenderTarget(W,ve,we),b.setClearColor(re,ae),qe!==void 0&&(te.viewport=qe),b.toneMapping=Ge}function us(C,q,ie){const te=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,De=C.length;ee<De;ee++){const I=C[ee],{object:W,geometry:ve,group:we}=I;let Ge=I.material;Ge.allowOverride===!0&&te!==null&&(Ge=te),W.layers.test(ie.layers)&&da(W,q,ie,ve,Ge,we)}}function da(C,q,ie,te,ee,De){C.onBeforeRender(b,q,ie,te,ee,De),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(b,q,ie,te,C,De),ee.transparent===!0&&ee.side===Yt&&ee.forceSinglePass===!1?(ee.side=sn,ee.needsUpdate=!0,b.renderBufferDirect(ie,q,te,ee,C,De),ee.side=pi,ee.needsUpdate=!0,b.renderBufferDirect(ie,q,te,ee,C,De),ee.side=Yt):b.renderBufferDirect(ie,q,te,ee,C,De),C.onAfterRender(b,q,ie,te,ee,De)}function hs(C,q,ie){q.isScene!==!0&&(q=ue);const te=S.get(C),ee=T.state.lights,De=T.state.shadowsArray,I=ee.state.version,W=fe.getParameters(C,ee.state,De,q,ie),ve=fe.getProgramCacheKey(W);let we=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;const Ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=J.get(C.envMap||te.environment,Ge),te.envMapRotation=te.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,we===void 0&&(C.addEventListener("dispose",Xe),we=new Map,te.programs=we);let qe=we.get(ve);if(qe!==void 0){if(te.currentProgram===qe&&te.lightsStateVersion===I)return Fi(C,W),qe}else W.uniforms=fe.getUniforms(C),C.onBeforeCompile(W,b),qe=fe.acquireProgram(W,ve),we.set(ve,qe),te.uniforms=W.uniforms;const Ae=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ae.clippingPlanes=Te.uniform),Fi(C,W),te.needsLights=Ir(C),te.lightsStateVersion=I,te.needsLights&&(Ae.ambientLightColor.value=ee.state.ambient,Ae.lightProbe.value=ee.state.probe,Ae.directionalLights.value=ee.state.directional,Ae.directionalLightShadows.value=ee.state.directionalShadow,Ae.spotLights.value=ee.state.spot,Ae.spotLightShadows.value=ee.state.spotShadow,Ae.rectAreaLights.value=ee.state.rectArea,Ae.ltc_1.value=ee.state.rectAreaLTC1,Ae.ltc_2.value=ee.state.rectAreaLTC2,Ae.pointLights.value=ee.state.point,Ae.pointLightShadows.value=ee.state.pointShadow,Ae.hemisphereLights.value=ee.state.hemi,Ae.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ae.spotLightMatrix.value=ee.state.spotLightMatrix,Ae.spotLightMap.value=ee.state.spotLightMap,Ae.pointShadowMatrix.value=ee.state.pointShadowMatrix),te.currentProgram=qe,te.uniformsList=null,qe}function er(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=ml.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Fi(C,q){const ie=S.get(C);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function Lr(C,q,ie,te,ee){q.isScene!==!0&&(q=ue),F.resetTextureUnits();const De=q.fog,I=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,W=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Mn,ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,we=J.get(te.envMap||I,ve),Ge=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,qe=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ae=!!ie.morphAttributes.position,je=!!ie.morphAttributes.normal,tt=!!ie.morphAttributes.color;let nt=Ci;te.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(nt=b.toneMapping);const ct=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ft=ct!==void 0?ct.length:0,Be=S.get(te),nn=T.state.lights;if(Se===!0&&(de===!0||C!==V)){const Gt=C===V&&te.id===H;Te.setState(te,C,Gt)}let at=!1;te.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==nn.state.version||Be.outputColorSpace!==W||ee.isBatchedMesh&&Be.batching===!1||!ee.isBatchedMesh&&Be.batching===!0||ee.isBatchedMesh&&Be.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Be.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Be.instancing===!1||!ee.isInstancedMesh&&Be.instancing===!0||ee.isSkinnedMesh&&Be.skinning===!1||!ee.isSkinnedMesh&&Be.skinning===!0||ee.isInstancedMesh&&Be.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Be.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Be.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Be.instancingMorph===!1&&ee.morphTexture!==null||Be.envMap!==we||te.fog===!0&&Be.fog!==De||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Te.numPlanes||Be.numIntersection!==Te.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==qe||Be.morphTargets!==Ae||Be.morphNormals!==je||Be.morphColors!==tt||Be.toneMapping!==nt||Be.morphTargetsCount!==ft)&&(at=!0):(at=!0,Be.__version=te.version);let Dt=Be.currentProgram;at===!0&&(Dt=hs(te,q,ee));let on=!1,Vt=!1,Nn=!1;const dt=Dt.getUniforms(),Ct=Be.uniforms;if(ne.useProgram(Dt.program)&&(on=!0,Vt=!0,Nn=!0),te.id!==H&&(H=te.id,Vt=!0),on||V!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",C.projectionMatrix),dt.setValue(P,"viewMatrix",C.matrixWorldInverse);const _i=dt.map.cameraPosition;_i!==void 0&&_i.setValue(P,Ce.setFromMatrixPosition(C.matrixWorld)),$.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&dt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,Vt=!0,Nn=!0)}if(Be.needsLights&&(nn.state.directionalShadowMap.length>0&&dt.setValue(P,"directionalShadowMap",nn.state.directionalShadowMap,F),nn.state.spotShadowMap.length>0&&dt.setValue(P,"spotShadowMap",nn.state.spotShadowMap,F),nn.state.pointShadowMap.length>0&&dt.setValue(P,"pointShadowMap",nn.state.pointShadowMap,F)),ee.isSkinnedMesh){dt.setOptional(P,ee,"bindMatrix"),dt.setOptional(P,ee,"bindMatrixInverse");const Gt=ee.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),dt.setValue(P,"boneTexture",Gt.boneTexture,F))}ee.isBatchedMesh&&(dt.setOptional(P,ee,"batchingTexture"),dt.setValue(P,"batchingTexture",ee._matricesTexture,F),dt.setOptional(P,ee,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",ee._indirectTexture,F),dt.setOptional(P,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",ee._colorsTexture,F));const pn=ie.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Fe.update(ee,ie,Dt),(Vt||Be.receiveShadow!==ee.receiveShadow)&&(Be.receiveShadow=ee.receiveShadow,dt.setValue(P,"receiveShadow",ee.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(Ct.envMapIntensity.value=q.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=OS()),Vt&&(dt.setValue(P,"toneMappingExposure",b.toneMappingExposure),Be.needsLights&&yo(Ct,Nn),De&&te.fog===!0&&Ee.refreshFogUniforms(Ct,De),Ee.refreshMaterialUniforms(Ct,te,Z,z,T.state.transmissionRenderTarget[C.id]),ml.upload(P,er(Be),Ct,F)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ml.upload(P,er(Be),Ct,F),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&dt.setValue(P,"center",ee.center),dt.setValue(P,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(P,"normalMatrix",ee.normalMatrix),dt.setValue(P,"modelMatrix",ee.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Gt=te.uniformsGroups;for(let _i=0,tr=Gt.length;_i<tr;_i++){const ma=Gt[_i];Pe.update(ma,Dt),Pe.bind(ma,Dt)}}return Dt}function yo(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Ir(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,q,ie){const te=S.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),S.get(C.texture).__webglTexture=q,S.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ie,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const ie=S.get(C);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};const Mo=P.createFramebuffer();this.setRenderTarget=function(C,q=0,ie=0){U=C,R=q,N=ie;let te=null,ee=!1,De=!1;if(C){const W=S.get(C);if(W.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(P.FRAMEBUFFER,W.__webglFramebuffer),O.copy(C.viewport),B.copy(C.scissor),oe=C.scissorTest,ne.viewport(O),ne.scissor(B),ne.setScissorTest(oe),H=-1;return}else if(W.__webglFramebuffer===void 0)F.setupRenderTarget(C);else if(W.__hasExternalTextures)F.rebindTextures(C,S.get(C.texture).__webglTexture,S.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(W.__boundDepthTexture!==Ge){if(Ge!==null&&S.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(C)}}const ve=C.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(De=!0);const we=S.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(we[q])?te=we[q][ie]:te=we[q],ee=!0):C.samples>0&&F.useMultisampledRTT(C)===!1?te=S.get(C).__webglMultisampledFramebuffer:Array.isArray(we)?te=we[ie]:te=we,O.copy(C.viewport),B.copy(C.scissor),oe=C.scissorTest}else O.copy(k).multiplyScalar(Z).floor(),B.copy(Q).multiplyScalar(Z).floor(),oe=Y;if(ie!==0&&(te=Mo),ne.bindFramebuffer(P.FRAMEBUFFER,te)&&ne.drawBuffers(C,te),ne.viewport(O),ne.scissor(B),ne.setScissorTest(oe),ee){const W=S.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,W.__webglTexture,ie)}else if(De){const W=q;for(let ve=0;ve<C.textures.length;ve++){const we=S.get(C.textures[ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ve,we.__webglTexture,ie,W)}}else if(C!==null&&ie!==0){const W=S.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,W.__webglTexture,ie)}H=-1},this.readRenderTargetPixels=function(C,q,ie,te,ee,De,I,W=0){if(!(C&&C.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&I!==void 0&&(ve=ve[I]),ve){ne.bindFramebuffer(P.FRAMEBUFFER,ve);try{const we=C.textures[W],Ge=we.format,qe=we.type;if(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+W),!$.textureFormatReadable(Ge)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(qe)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-te&&ie>=0&&ie<=C.height-ee&&P.readPixels(q,ie,te,ee,Le.convert(Ge),Le.convert(qe),De)}finally{const we=U!==null?S.get(U).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(C,q,ie,te,ee,De,I,W=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=S.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&I!==void 0&&(ve=ve[I]),ve)if(q>=0&&q<=C.width-te&&ie>=0&&ie<=C.height-ee){ne.bindFramebuffer(P.FRAMEBUFFER,ve);const we=C.textures[W],Ge=we.format,qe=we.type;if(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+W),!$.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,De.byteLength,P.STREAM_READ),P.readPixels(q,ie,te,ee,Le.convert(Ge),Le.convert(qe),0);const je=U!==null?S.get(U).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,je);const tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await N0(P,tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,De),P.deleteBuffer(Ae),P.deleteSync(tt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ie=0){const te=Math.pow(2,-ie),ee=Math.floor(C.image.width*te),De=Math.floor(C.image.height*te),I=q!==null?q.x:0,W=q!==null?q.y:0;F.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,ie,0,0,I,W,ee,De),ne.unbindTexture()};const Kl=P.createFramebuffer(),pa=P.createFramebuffer();this.copyTextureToTexture=function(C,q,ie=null,te=null,ee=0,De=0){let I,W,ve,we,Ge,qe,Ae,je,tt;const nt=C.isCompressedTexture?C.mipmaps[De]:C.image;if(ie!==null)I=ie.max.x-ie.min.x,W=ie.max.y-ie.min.y,ve=ie.isBox3?ie.max.z-ie.min.z:1,we=ie.min.x,Ge=ie.min.y,qe=ie.isBox3?ie.min.z:0;else{const Ct=Math.pow(2,-ee);I=Math.floor(nt.width*Ct),W=Math.floor(nt.height*Ct),C.isDataArrayTexture?ve=nt.depth:C.isData3DTexture?ve=Math.floor(nt.depth*Ct):ve=1,we=0,Ge=0,qe=0}te!==null?(Ae=te.x,je=te.y,tt=te.z):(Ae=0,je=0,tt=0);const ct=Le.convert(q.format),ft=Le.convert(q.type);let Be;q.isData3DTexture?(F.setTexture3D(q,0),Be=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Be=P.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Be=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);const nn=P.getParameter(P.UNPACK_ROW_LENGTH),at=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Dt=P.getParameter(P.UNPACK_SKIP_PIXELS),on=P.getParameter(P.UNPACK_SKIP_ROWS),Vt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,we),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);const Nn=C.isDataArrayTexture||C.isData3DTexture,dt=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const Ct=S.get(C),pn=S.get(q),Gt=S.get(Ct.__renderTarget),_i=S.get(pn.__renderTarget);ne.bindFramebuffer(P.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let tr=0;tr<ve;tr++)Nn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(C).__webglTexture,ee,qe+tr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(q).__webglTexture,De,tt+tr)),P.blitFramebuffer(we,Ge,I,W,Ae,je,I,W,P.DEPTH_BUFFER_BIT,P.NEAREST);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||S.has(C)){const Ct=S.get(C),pn=S.get(q);ne.bindFramebuffer(P.READ_FRAMEBUFFER,Kl),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,pa);for(let Gt=0;Gt<ve;Gt++)Nn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ct.__webglTexture,ee,qe+Gt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ct.__webglTexture,ee),dt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,De,tt+Gt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,De),ee!==0?P.blitFramebuffer(we,Ge,I,W,Ae,je,I,W,P.COLOR_BUFFER_BIT,P.NEAREST):dt?P.copyTexSubImage3D(Be,De,Ae,je,tt+Gt,we,Ge,I,W):P.copyTexSubImage2D(Be,De,Ae,je,we,Ge,I,W);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dt?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Be,De,Ae,je,tt,I,W,ve,ct,ft,nt.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(Be,De,Ae,je,tt,I,W,ve,ct,nt.data):P.texSubImage3D(Be,De,Ae,je,tt,I,W,ve,ct,ft,nt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,De,Ae,je,I,W,ct,ft,nt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,De,Ae,je,nt.width,nt.height,ct,nt.data):P.texSubImage2D(P.TEXTURE_2D,De,Ae,je,I,W,ct,ft,nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,nn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,at),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,on),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vt),De===0&&q.generateMipmaps&&P.generateMipmap(Be),ne.unbindTexture()},this.initRenderTarget=function(C){S.get(C).__webglFramebuffer===void 0&&F.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?F.setTextureCube(C,0):C.isData3DTexture?F.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?F.setTexture2DArray(C,0):F.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){R=0,N=0,U=null,ne.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Bm=.067,rp=.00145,BS=Math.sqrt((5+2*Math.sqrt(5))/15),Qo=L,El=36;function sp(r){const e=new Zh(Bm-rp/BS,0),t=m=>new Qo().fromBufferAttribute(e.getAttribute("position"),m),n=m=>new Qo().fromBufferAttribute(e.getAttribute("normal"),m);e.applyQuaternion(new yn().setFromUnitVectors(n(0),new Qo(0,-1,0))).rotateY(1.05);const i=[],s=[],a=[],o=[],l=[];function c(m,_,g,p,v,x){return i.push(...m.clone().addScaledVector(_,rp).toArray()),s.push(..._.toArray()),a.push(g,p),o.push(v,x),i.length/3-1}const u=new Map,h=(m,_)=>m.toArray().join(",")+"/"+_.toArray().join(","),f=r===1?1:El;for(let m=0;m<20;m++){const _=[t(m*3),t(m*3+1),t(m*3+2)],g=n(m*3),p=new Qo().add(_[0]).add(_[1]).add(_[2]).divideScalar(3);for(let v=0;v<3;v++){const x=_[v],y=_[(v+1)%3],T=u.get(h(y,x));if(!T)u.set(h(x,y),g);else{const w=b=>c(b,b.clone().normalize(),.5,0,0,-1),A=w(x),M=w(y);for(let b=0;b<=6;b++){const D=g.clone().lerp(T,b/6).normalize(),R=c(x,D,0,b/6,0,-1);c(y,D,1,b/6,0,-1),b&&l.push(R-2,R,R-1,R-1,R,R+1,A,R,R-2,M,R-1,R+1)}}for(let w=0;w<f;w++)for(let A=0;A<=r;A++){const M=A/r;for(let b=0;b<2;b++){const D=(w+b)/f,R=x.clone().lerp(y,M).lerp(p,D),N=c(R,g,M,D,b-.5,3*m+v);!b&&A<r&&l.push(N,N+2,N+1,N+1,N+2,N+3)}}}}e.dispose();const d=new Xt;return d.setAttribute("position",new pt(i,3)),d.setAttribute("normal",new pt(s,3)),d.setAttribute("uv",new pt(a,2)),d.setAttribute("lane",new pt(o,2)),d.setIndex(l),d}const kS=`
attribute vec2 lane;
uniform float release;
varying vec3 cut;
varying vec3 stock;
vec3 unwind(vec3 p,vec3 n){
  float u=uv.x;
  float level=uv.y-lane.x/${El}.;
  float j=lane.y;
  cut=vec3(uv.y,j,0.);
  stock=p;
  if(j<0.)return p*(1.-smoothstep(.26,.35,release));
  if(release<=.12)return p;
  float i=floor(level*${El}.);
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
}`;function zS(r){const e=new At({color:7830140,metalness:.82,roughness:.415,side:Yt,envMapIntensity:0});return e.onBeforeCompile=t=>{t.uniforms.release=r,t.vertexShader=kS+`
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
      float row=cut.x*${El}.;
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
    `)},e}function VS(r,e){const t=r.getObjectByName("ART_Unform");t.position.z+=.028;const n=Bm*Math.sqrt((5+2*Math.sqrt(5))/15);t.getObjectByName("UNFORM_CameraFocus").position.set(0,n,0),t.getObjectByName("UNFORM_AnnotationAnchor").position.set(.045,n*2,-.045);const i=sp(1);let s;const a={value:0},o=new zl(e?128:256,{type:Ot,generateMipmaps:!0,minFilter:di}),l=new tf(.005,4,o),c=zS(a),u=new et(i,c),h=new Jh({depthPacking:im}),f={value:1};h.onBeforeCompile=p=>{p.uniforms.archiveScale=f,p.uniforms.release=a,p.vertexShader=`uniform float release,archiveScale;
`+p.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position*(1.-smoothstep(.32,.79,release)); transformed.y=(transformed.y+0.05324)*archiveScale-0.05324;")},u.customDepthMaterial=h;let d=0;u.name="UNFORM_Casting",u.position.y=n,u.frustumCulled=!1,t.add(u);const m=new et(new ri(.17,.17),new Lt({transparent:!0,depthWrite:!1,uniforms:{amount:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float amount;void main(){gl_FragColor=vec4(.008,.003,.001,amount*(.68*(1.-smoothstep(.15,.48,length(v)))+.27*(1.-smoothstep(.16,.29,length(v)))));}"}));m.rotation.x=-Math.PI/2,m.position.y=35e-5,t.add(m);const _={value:0},g=new et(new Xh(1,96),new Lt({uniforms:{windowSize:_},blending:An,side:Yt,vertexShader:`uniform float windowSize;
      void main(){
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        float a=atan(position.y,position.x+.00001);
        center.xy+=position.xy*vec2(1.48,1.)*windowSize*(1.+.085*sin(a*5.+windowSize*17.));
        center.z+=.044;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}));return g.frustumCulled=!1,g.position.copy(u.position),g.visible=!1,t.add(g),{mesh:u,capture(p,v){t.visible=!1,u.getWorldPosition(l.position);try{p.shadowMap.needsUpdate=!0,l.update(p,v),c.envMap=o.texture,c.needsUpdate=!0}finally{t.visible=!0,p.shadowMap.needsUpdate=!0}},archiveView(p){f.value=1-.72*Ke.smoothstep(p,.58,.96)},warmup(p){c.envMapIntensity=1.36*p},set(p,v){a.value=p,g.castShadow=!1,g.visible=p>.64,_.value=.155*Ke.smootherstep(p,.64,.975),p>.12&&(s??=sp(e?24:48)),u.geometry=p>.12&&s?s:i,m.material.uniforms.amount.value=1-Ke.smoothstep(p,.24,.71);const x=p<.79;d!==p&&x&&(v.shadowMap.needsUpdate=!0),d=p,u.castShadow!==x&&(u.castShadow=x,v.shadowMap.needsUpdate=!0)},dispose(){g.geometry.dispose(),g.material.dispose(),h.dispose(),o.dispose(),i.dispose(),s?.dispose(),c.dispose(),m.geometry.dispose(),m.material.dispose()}}}function km(r,e,t){const i=document.createElement("canvas");i.width=i.height=128;const s=i.getContext("2d"),a=s.createImageData(128,128);for(let u=0;u<128;u++)for(let h=0;h<128;h++){const f=Math.abs((h+.5)/128*2-1),d=Math.abs((u+.5)/128*2-1),m=Math.hypot(Math.max(0,f-.77),Math.max(0,d-.77)),_=1-Ke.smoothstep(m,.015,.22);a.data[(u*128+h)*4+3]=Math.round(255*_)}s.putImageData(a,0,0);const o=new Er(i),l=new Ei({map:o,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c=new et(new ri(r,e),l);return c.name="Ground contact occlusion",c.rotation.x=-Math.PI/2,c.position.y=8e-5,c.renderOrder=1,c.raycast=()=>{},c}function GS(r){const e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d");let i=1939;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,a=f=>{const d=Float32Array.from({length:f*f},()=>s()-.5);return(m,_)=>{const g=m*f/t,p=_*f/t,v=Math.floor(g),x=Math.floor(p),y=g-v,T=p-x,w=(v+1)%f,A=(x+1)%f;return(d[x*f+v]*(1-y)+d[x*f+w]*y)*(1-T)+(d[A*f+v]*(1-y)+d[A*f+w]*y)*T}},o=a(6),l=a(47),c=a(128),u=n.createImageData(t,t);for(let f=0,d=0;f<t;f++)for(let m=0;m<t;m++,d+=4)u.data[d]=128+o(m,f)*79+l(m,f)*65+c(m,f)*79+(s()-.5)*95,u.data[d+1]=125+100*c(m,f)+100*s()-50,u.data[d+2]=125+100*c(f,m)+100*s()-50,u.data[d+3]=255;n.putImageData(u,0,0);for(let f=0;f<680;f++){const d=s()*t,m=s()*t,_=s()*Math.PI*2,g=2+s()**5*68;n.strokeStyle="rgba(255,230,65,"+(.18+s()*.53)+")",n.lineWidth=.4+s()*.9,n.beginPath(),n.moveTo(d,m),n.quadraticCurveTo(d+.5*g*Math.cos(_),m+.5*g*Math.sin(_),d+g*Math.cos(_+.045),m+g*Math.sin(_+.045)),n.stroke()}const h=new Er(e);return h.wrapS=h.wrapT=Ki,h.anisotropy=Math.min(4,r),h}function HS(r,e){const t=r.getObjectByName("PROP_Telephone"),n=km(.18,.205,.28);t.add(n),r.attach(n);const i=GS(e),s=new Sn({name:"Polished black bakelite",color:2169366,roughness:.36,clearcoat:.24,clearcoatRoughness:.31,envMapIntensity:.48,side:Yt});function a(d,m,_,g,p,v){d.customProgramCacheKey=()=>m,d.onBeforeCompile=x=>{x.uniforms.finishTile={value:i},x.vertexShader=`varying vec3 resinPoint, resinAxis;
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
          roughnessFactor=clamp(roughnessFactor+${g.toFixed(3)}*wear,.18,.95);
          diffuseColor.rgb*=1.+${p.toFixed(3)}*wear;
          normal=normalize(normal+vec3(finish.g,wear,finish.b)*${v.toFixed(3)});
        `)}}a(s,"polished-phenolic-v2",10.64,.42,.46,.025);const o=new At({name:"Worn nickel",color:11969676,metalness:.78,roughness:.39,envMapIntensity:.72,side:Yt}),l=new At({color:1775381,roughness:.78,envMapIntensity:.25}),c=new At({color:15127725,roughness:.72}),u=new At({color:5324850,metalness:.08,roughness:.38,envMapIntensity:.45}),h=new At({color:986379,roughness:.65}),f=new At({name:"Printed dial stock",color:14272422,roughness:.88});a(o,"aged-nickel-v2",21,.28,.13,.025),a(l,"hard-rubber-v2",34,.16,.17,.014),a(f,"dial-paper-v2",29,.08,.19,.012),t.traverse(d=>{if(!(d instanceof et))return;const m=d.material.name;m==="Bakelite"&&(/^(Cord|Line|Rubber foot)/.test(d.name)?d.material=l:/^Finger/.test(d.name)?d.material=h:d.material=s),m==="Nickel"&&(d.material=o),m==="Smoked acetate"&&(d.material=u),m==="Bone"&&(d.material=d.name==="Dial.004"?f:c),m==="Graphite"&&d.name.startsWith("Rubber foot")&&(d.material=l)});for(const d of t.getObjectByName("Receiver").children.filter(m=>m.name.startsWith("Earpiece"))){const m=new et(new $h(.03678,64e-5,8,80),h);m.position.y=.011,m.rotation.x=Math.PI/2,d.add(m)}}function WS(r){const e=r.getObjectByName("Receiver"),t=r.getObjectByName("Cord"),n=e.position.clone(),i=e.quaternion.clone(),s=new yn,a=new L(0,1,0),o=t.geometry.getAttribute("position"),l=Float32Array.from(o.array),c=new L(-.095,0,0),u=new L,h=new L,f=new L;let d=-1;return m=>{if(!(Math.abs(d-m)<1e-5)){d=m,s.setFromAxisAngle(a,m*.065),e.quaternion.copy(i).multiply(s),f.copy(c).applyQuaternion(i).sub(u.copy(c).applyQuaternion(e.quaternion)),e.position.copy(n).add(f),e.position.y+=m*.013,e.position.x-=m*.002;for(let _=0;_<o.count;_++){u.fromArray(l,_*3);const g=Ke.smoothstep(u.y,.018,.088);h.copy(u).sub(n).applyQuaternion(s).add(e.position),u.lerp(h,g),o.setXYZ(_,u.x,u.y,u.z)}o.needsUpdate=!0,t.geometry.computeVertexNormals(),t.geometry.computeBoundingSphere()}}}function XS(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Xt;let c=0;for(let u=0;u<r.length;++u){const h=r[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const h=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=ap(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);const m=ap(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function ap(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){const u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new fn(a,t,n);let l=0;for(let c=0;c<r.length;++c){const u=r[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const _=u.getComponent(f,m);o.setComponent(f+h,m,_)}}else a.set(u.array,l);l+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function op(r,e){if(e===S0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===zu||e===nm){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===zu)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function qS(r){const e=new Map,t=new Map,n=r.clone();return zm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function zm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)zm(r.children[n],e.children[n],t)}class jS extends ua{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new JS(t)}),this.register(function(t){return new QS(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new nb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new rb(t)}),this.register(function(t){return new $S(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new eb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new KS(t)}),this.register(function(t){return new lp(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lp(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hb(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Wa.extractUrlBase(e);a=Wa.resolveURL(c,this.path)}else a=Wa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Pm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vm){try{a[lt.KHR_BINARY_GLTF]=new fb(e)}catch(h){i&&i(h);return}s=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new wb(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:a[h]=new ZS;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[h]=new db(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[h]=new pb;break;case lt.KHR_MESH_QUANTIZATION:a[h]=new mb;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function YS(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Wt(r,e,t){const n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class KS{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Mn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pv(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cv(u),c.distance=h;break;case"spot":c=new Lm(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class ZS{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ei}extendParams(e,t,n){const i=[];e.color=new Ye(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Mn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Et))}return Promise.all(i)}}class $S{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class JS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(i)}}class QS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class eb{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class tb{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class nb{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class ib{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(s[0],s[1],s[2],Mn),Promise.all(i)}}class rb{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}}class sb{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(s[0],s[1],s[2],Mn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(i)}}class ab{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class ob{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class lb{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class cb{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class ub{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class lp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class hb{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const m of h){const _=new Je,g=new L,p=new yn,v=new L(1,1,1),x=new M_(m.geometry,m.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(g,p,v));for(const y in l)if(y==="_COLOR_0"){const T=l[y];x.instanceColor=new Gu(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);It.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Vm="glTF",wa=12,cp={JSON:1313821514,BIN:5130562};class fb{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-wa,s=new DataView(e,wa);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===cp.JSON){const c=new Uint8Array(e,wa+a,o);this.content=n.decode(c)}else if(l===cp.BIN){const c=wa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class db{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Zu[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Zu[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=ks[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const _=d.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}h(d)},o,c,Mn,f)})})}}class pb{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class mb{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class Gm extends oa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,_=m-c,g=-2*d+3*f,p=d-f,v=1-g,x=p-f+h;for(let y=0;y!==o;y++){const T=a[_+y+o],w=a[_+y+l]*u,A=a[m+y+o],M=a[m+y]*u;s[y]=v*T+x*w+g*A+p*M}return s}}const gb=new yn;class _b extends Gm{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return gb.fromArray(s).normalize().toArray(s),s}}const Zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:Zt,9729:$t,9984:Kp,9985:ul,9986:Na,9987:di},hp={33071:Ti,33648:yl,10497:Ki},Oc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vb={CUBICSPLINE:void 0,LINEAR:no,STEP:to},Bc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xb(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),r.DefaultMaterial}function kr(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yb(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Mb(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sb(r){let e;const t=r.extensions&&r.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kc(t.attributes):e=r.indices+":"+kc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+kc(r.targets[n]);return e}function kc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function $u(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bb(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Tb=new Je;class wb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new YS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Tv(this.options.manager):this.textureLoader=new Lv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return kr(s,o,i),yi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Wa.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Oc[i.type],o=ks[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new fn(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Oc[i.type],c=ks[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==h){const p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(v);x||(_=new c(o,p*d,i.count*d/u),x=new p_(_,d/u),t.cache.add(v,x)),g=new zh(x,l,f%d/u,m)}else o===null?_=new c(i.count*l):_=new c(o,f,i.count*l),g=new fn(_,l,m);if(i.sparse!==void 0){const p=Oc.SCALAR,v=ks[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new v(a[1],x,i.sparse.count*p),w=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new fn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,M=T.length;A<M;A++){const b=T[A];if(g.setX(b,w[A*l]),l>=2&&g.setY(b,w[A*l+1]),l>=3&&g.setZ(b,w[A*l+2]),l>=4&&g.setW(b,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return u.magFilter=up[f.magFilter]||$t,u.minFilter=up[f.minFilter]||di,u.wrapS=hp[f.wrapS]||Ki,u.wrapT=hp[f.wrapT]||Ki,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Zt&&u.minFilter!==$t,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Kt(_);g.needsUpdate=!0,f(g)}),t.load(Wa.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),yi(h,a),h.userData.mimeType=a.mimeType||bb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new dm,Ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new fm,Ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return At}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){const h=i[lt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Mn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Et)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Yt);const u=s.alphaMode||Bc.OPAQUE;if(u===Bc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ei&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Ei&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ei){const h=s.emissiveFactor;o.emissive=new Ye().setRGB(h[0],h[1],h[2],Mn)}return s.emissiveTexture!==void 0&&a!==Ei&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Et)),Promise.all(c).then(function(){const h=new a(o);return s.name&&(h.name=s.name),yi(h,s),t.associations.set(h,{materials:e}),s.extensions&&kr(i,h,s),h})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return fp(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Sb(c),h=i[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=fp(new Xt,c,t),i[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?xb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const _=u[d],g=a[d];let p;const v=c[d];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new v_(_,v):new et(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Zn.TRIANGLE_STRIP?p.geometry=op(p.geometry,nm):g.mode===Zn.TRIANGLE_FAN&&(p.geometry=op(p.geometry,zu));else if(g.mode===Zn.LINES)p=new w_(_,v);else if(g.mode===Zn.LINE_STRIP)p=new Wh(_,v);else if(g.mode===Zn.LINE_LOOP)p=new E_(_,v);else if(g.mode===Zn.POINTS)p=new A_(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Mb(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),yi(p,s),g.extensions&&kr(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&kr(i,h[0],s),h[0];const f=new ei;s.extensions&&kr(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vn(Ke.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new Je;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gh(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let x=0,y=f.length;x<y;x++){const T=f[x],w=d[x],A=m[x],M=_[x],b=g[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const D=n._createAnimationTracks(T,w,A,M,b);if(D)for(let R=0;R<D.length;R++)p.push(D[R])}const v=new _v(s,void 0,p);return yi(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Tb)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,m=h[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new hm:c.length>1?u=new ei:c.length===1?u=c[0]:u=new It,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),yi(u,s),s.extensions&&kr(n,u,s),s.matrix!==void 0){const h=new Je;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new ei;n.name&&(s.name=i.createUniqueName(n.name)),yi(s,n),n.extensions&&kr(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?s.add(qS(f)):s.add(f)}const c=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Ri||f instanceof Kt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];lr[s.path]===lr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(lr[s.path]){case lr.weights:c=Zs;break;case lr.rotation:c=$s;break;case lr.translation:case lr.scale:c=Js;break;default:n.itemSize===1?c=Zs:c=Js;break}const u=i.interpolation!==void 0?vb[i.interpolation]:no,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+lr[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=$u(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof $s?_b:Gm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Eb(r,e,t){const n=e.attributes,i=new si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const u=$u(ks[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new L,l=new L;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=$u(ks[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Ni;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function fp(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Zu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return ut.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),yi(r,e),Eb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?yb(r,e.targets,t):r})}const Xa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ab=new vo(-1,1,1,-1,0,1);class Cb extends Xt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const Rb=new Cb;class Gl{constructor(e){this._mesh=new et(Rb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ab)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ju extends ss{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ks.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class dp extends ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Pb extends ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Lb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ot}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ju(Xa),this.copyPass.material.blending=An,this.timer=new Dv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dp!==void 0&&(a instanceof dp?n=!0:a instanceof Pb&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ib extends ss{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}class pr extends ss{constructor(e,t,n,i){super(),this.renderScene=t,this.renderCamera=n,this.selectedObjects=i!==void 0?i:[],this.visibleEdgeColor=new Ye(1,1,1),this.hiddenEdgeColor=new Ye(.1,.04,.02),this.edgeGlow=0,this.usePatternTexture=!1,this.patternTexture=null,this.edgeThickness=1,this.edgeStrength=3,this.downSampleRatio=2,this.pulsePeriod=0,this._visibilityCache=new Map,this._selectionCache=new Set,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256);const s=Math.round(this.resolution.x/this.downSampleRatio),a=Math.round(this.resolution.y/this.downSampleRatio);this.renderTargetMaskBuffer=new Ft(this.resolution.x,this.resolution.y),this.renderTargetMaskBuffer.texture.name="OutlinePass.mask",this.renderTargetMaskBuffer.texture.generateMipmaps=!1,this.depthMaterial=new Jh,this.depthMaterial.side=Yt,this.depthMaterial.depthPacking=im,this.depthMaterial.blending=An,this.prepareMaskMaterial=this._getPrepareMaskMaterial(),this.prepareMaskMaterial.side=Yt,this.prepareMaskMaterial.fragmentShader=u(this.prepareMaskMaterial.fragmentShader,this.renderCamera),this.renderTargetDepthBuffer=new Ft(this.resolution.x,this.resolution.y,{type:Ot}),this.renderTargetDepthBuffer.texture.name="OutlinePass.depth",this.renderTargetDepthBuffer.texture.generateMipmaps=!1,this.renderTargetMaskDownSampleBuffer=new Ft(s,a,{type:Ot}),this.renderTargetMaskDownSampleBuffer.texture.name="OutlinePass.depthDownSample",this.renderTargetMaskDownSampleBuffer.texture.generateMipmaps=!1,this.renderTargetBlurBuffer1=new Ft(s,a,{type:Ot}),this.renderTargetBlurBuffer1.texture.name="OutlinePass.blur1",this.renderTargetBlurBuffer1.texture.generateMipmaps=!1,this.renderTargetBlurBuffer2=new Ft(Math.round(s/2),Math.round(a/2),{type:Ot}),this.renderTargetBlurBuffer2.texture.name="OutlinePass.blur2",this.renderTargetBlurBuffer2.texture.generateMipmaps=!1,this.edgeDetectionMaterial=this._getEdgeDetectionMaterial(),this.renderTargetEdgeBuffer1=new Ft(s,a,{type:Ot}),this.renderTargetEdgeBuffer1.texture.name="OutlinePass.edge1",this.renderTargetEdgeBuffer1.texture.generateMipmaps=!1,this.renderTargetEdgeBuffer2=new Ft(Math.round(s/2),Math.round(a/2),{type:Ot}),this.renderTargetEdgeBuffer2.texture.name="OutlinePass.edge2",this.renderTargetEdgeBuffer2.texture.generateMipmaps=!1;const o=4,l=4;this.separableBlurMaterial1=this._getSeparableBlurMaterial(o),this.separableBlurMaterial1.uniforms.texSize.value.set(s,a),this.separableBlurMaterial1.uniforms.kernelRadius.value=1,this.separableBlurMaterial2=this._getSeparableBlurMaterial(l),this.separableBlurMaterial2.uniforms.texSize.value.set(Math.round(s/2),Math.round(a/2)),this.separableBlurMaterial2.uniforms.kernelRadius.value=l,this.overlayMaterial=this._getOverlayMaterial();const c=Xa;this.copyUniforms=Ks.clone(c.uniforms),this.materialCopy=new Lt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:An,depthTest:!1,depthWrite:!1}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this._fsQuad=new Gl(null),this.tempPulseColor1=new Ye,this.tempPulseColor2=new Ye,this.textureMatrix=new Je;function u(h,f){const d=f.isPerspectiveCamera?"perspective":"orthographic";return h.replace(/DEPTH_TO_VIEW_Z/g,d+"DepthToViewZ")}}dispose(){this.renderTargetMaskBuffer.dispose(),this.renderTargetDepthBuffer.dispose(),this.renderTargetMaskDownSampleBuffer.dispose(),this.renderTargetBlurBuffer1.dispose(),this.renderTargetBlurBuffer2.dispose(),this.renderTargetEdgeBuffer1.dispose(),this.renderTargetEdgeBuffer2.dispose(),this.depthMaterial.dispose(),this.prepareMaskMaterial.dispose(),this.edgeDetectionMaterial.dispose(),this.separableBlurMaterial1.dispose(),this.separableBlurMaterial2.dispose(),this.overlayMaterial.dispose(),this.materialCopy.dispose(),this._fsQuad.dispose()}setSize(e,t){this.renderTargetMaskBuffer.setSize(e,t),this.renderTargetDepthBuffer.setSize(e,t);let n=Math.round(e/this.downSampleRatio),i=Math.round(t/this.downSampleRatio);this.renderTargetMaskDownSampleBuffer.setSize(n,i),this.renderTargetBlurBuffer1.setSize(n,i),this.renderTargetEdgeBuffer1.setSize(n,i),this.separableBlurMaterial1.uniforms.texSize.value.set(n,i),n=Math.round(n/2),i=Math.round(i/2),this.renderTargetBlurBuffer2.setSize(n,i),this.renderTargetEdgeBuffer2.setSize(n,i),this.separableBlurMaterial2.uniforms.texSize.value.set(n,i)}render(e,t,n,i,s){if(this.selectedObjects.length>0){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,s&&e.state.buffers.stencil.setTest(!1),e.setClearColor(16777215,1),this._updateSelectionCache(),this._changeVisibilityOfSelectedObjects(!1);const o=this.renderScene.background,l=this.renderScene.overrideMaterial;if(this.renderScene.background=null,this.renderScene.overrideMaterial=this.depthMaterial,e.setRenderTarget(this.renderTargetDepthBuffer),e.clear(),e.render(this.renderScene,this.renderCamera),this._changeVisibilityOfSelectedObjects(!0),this._visibilityCache.clear(),this._updateTextureMatrix(),this._changeVisibilityOfNonSelectedObjects(!1),this.renderScene.overrideMaterial=this.prepareMaskMaterial,this.prepareMaskMaterial.uniforms.cameraNearFar.value.set(this.renderCamera.near,this.renderCamera.far),this.prepareMaskMaterial.uniforms.depthTexture.value=this.renderTargetDepthBuffer.texture,this.prepareMaskMaterial.uniforms.textureMatrix.value=this.textureMatrix,e.setRenderTarget(this.renderTargetMaskBuffer),e.clear(),e.render(this.renderScene,this.renderCamera),this._changeVisibilityOfNonSelectedObjects(!0),this._visibilityCache.clear(),this._selectionCache.clear(),this.renderScene.background=o,this.renderScene.overrideMaterial=l,this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetMaskBuffer.texture,e.setRenderTarget(this.renderTargetMaskDownSampleBuffer),e.clear(),this._fsQuad.render(e),this.tempPulseColor1.copy(this.visibleEdgeColor),this.tempPulseColor2.copy(this.hiddenEdgeColor),this.pulsePeriod>0){const c=.625+Math.cos(performance.now()*.01/this.pulsePeriod)*.75/2;this.tempPulseColor1.multiplyScalar(c),this.tempPulseColor2.multiplyScalar(c)}this._fsQuad.material=this.edgeDetectionMaterial,this.edgeDetectionMaterial.uniforms.maskTexture.value=this.renderTargetMaskDownSampleBuffer.texture,this.edgeDetectionMaterial.uniforms.texSize.value.set(this.renderTargetMaskDownSampleBuffer.width,this.renderTargetMaskDownSampleBuffer.height),this.edgeDetectionMaterial.uniforms.visibleEdgeColor.value=this.tempPulseColor1,this.edgeDetectionMaterial.uniforms.hiddenEdgeColor.value=this.tempPulseColor2,e.setRenderTarget(this.renderTargetEdgeBuffer1),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.separableBlurMaterial1,this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=pr.BlurDirectionX,this.separableBlurMaterial1.uniforms.kernelRadius.value=this.edgeThickness,e.setRenderTarget(this.renderTargetBlurBuffer1),e.clear(),this._fsQuad.render(e),this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetBlurBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=pr.BlurDirectionY,e.setRenderTarget(this.renderTargetEdgeBuffer1),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.separableBlurMaterial2,this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial2.uniforms.direction.value=pr.BlurDirectionX,e.setRenderTarget(this.renderTargetBlurBuffer2),e.clear(),this._fsQuad.render(e),this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetBlurBuffer2.texture,this.separableBlurMaterial2.uniforms.direction.value=pr.BlurDirectionY,e.setRenderTarget(this.renderTargetEdgeBuffer2),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.overlayMaterial,this.overlayMaterial.uniforms.maskTexture.value=this.renderTargetMaskBuffer.texture,this.overlayMaterial.uniforms.edgeTexture1.value=this.renderTargetEdgeBuffer1.texture,this.overlayMaterial.uniforms.edgeTexture2.value=this.renderTargetEdgeBuffer2.texture,this.overlayMaterial.uniforms.patternTexture.value=this.patternTexture,this.overlayMaterial.uniforms.edgeStrength.value=this.edgeStrength,this.overlayMaterial.uniforms.edgeGlow.value=this.edgeGlow,this.overlayMaterial.uniforms.usePatternTexture.value=this.usePatternTexture,s&&e.state.buffers.stencil.setTest(!0),e.setRenderTarget(n),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}this.renderToScreen&&(this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=n.texture,e.setRenderTarget(null),this._fsQuad.render(e))}_updateSelectionCache(){const e=this._selectionCache;function t(n){n.isMesh&&e.add(n)}e.clear();for(let n=0;n<this.selectedObjects.length;n++)this.selectedObjects[n].traverse(t)}_changeVisibilityOfSelectedObjects(e){const t=this._visibilityCache;for(const n of this._selectionCache)e===!0?n.visible=t.get(n):(t.set(n,n.visible),n.visible=e)}_changeVisibilityOfNonSelectedObjects(e){const t=this._visibilityCache,n=this._selectionCache;function i(s){if(s.isPoints||s.isLine||s.isLine2)e===!0?s.visible=t.get(s):(t.set(s,s.visible),s.visible=e);else if((s.isMesh||s.isSprite)&&!n.has(s)){const a=s.visible;(e===!1||t.get(s)===!0)&&(s.visible=e),t.set(s,a)}}this.renderScene.traverse(i)}_updateTextureMatrix(){this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.renderCamera.projectionMatrix),this.textureMatrix.multiply(this.renderCamera.matrixWorldInverse)}_getPrepareMaskMaterial(){return new Lt({uniforms:{depthTexture:{value:null},cameraNearFar:{value:new _e(.5,.5)},textureMatrix:{value:null}},vertexShader:`#include <batching_pars_vertex>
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

				}`})}_getEdgeDetectionMaterial(){return new Lt({uniforms:{maskTexture:{value:null},texSize:{value:new _e(.5,.5)},visibleEdgeColor:{value:new L(1,1,1)},hiddenEdgeColor:{value:new L(1,1,1)}},vertexShader:`varying vec2 vUv;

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
				}`})}_getSeparableBlurMaterial(e){return new Lt({defines:{MAX_RADIUS:e},uniforms:{colorTexture:{value:null},texSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},kernelRadius:{value:1}},vertexShader:`varying vec2 vUv;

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
				}`})}_getOverlayMaterial(){return new Lt({uniforms:{maskTexture:{value:null},edgeTexture1:{value:null},edgeTexture2:{value:null},patternTexture:{value:null},edgeStrength:{value:1},edgeGlow:{value:1},usePatternTexture:{value:0}},vertexShader:`varying vec2 vUv;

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
				}`,blending:xl,depthTest:!1,depthWrite:!1,transparent:!0})}}pr.BlurDirectionX=new _e(1,0);pr.BlurDirectionY=new _e(0,1);const el={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Db extends ss{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(el.uniforms),this.material=new Am({name:el.name,uniforms:this.uniforms,vertexShader:el.vertexShader,fragmentShader:el.fragmentShader}),this._fsQuad=new Gl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Hi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Hm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Hn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Qs={duration:.5,overwrite:!1,delay:0},af,an,Pt,ti=1e8,bt=1/ti,Qu=Math.PI*2,Nb=Qu/4,Ub=0,Wm=Math.sqrt,Fb=Math.cos,Ob=Math.sin,tn=function(e){return typeof e=="string"},zt=function(e){return typeof e=="function"},$i=function(e){return typeof e=="number"},of=function(e){return typeof e>"u"},Di=function(e){return typeof e=="object"},Cn=function(e){return e!==!1},lf=function(){return typeof window<"u"},tl=function(e){return zt(e)||tn(e)},Xm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},dn=Array.isArray,Bb=/random\([^)]+\)/g,kb=/,\s*/g,pp=/(?:-?\.?\d|\.)+/gi,qm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Us=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,zc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jm=/[+-]=-?[.\d]+/,zb=/[^,'"\[\]\s]+/gi,Vb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ut,Mi,eh,cf,Wn={},Al={},Ym,Km=function(e){return(Al=ea(e,Wn))&&In},uf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},co=function(e,t){return!t&&console.warn(e)},Zm=function(e,t){return e&&(Wn[e]=t)&&Al&&(Al[e]=t)||Wn},uo=function(){return 0},Gb={suppressEvents:!0,isStart:!0,kill:!1},gl={suppressEvents:!0,kill:!1},Hb={suppressEvents:!0},hf={},Mr=[],th={},$m,Bn={},Vc={},mp=30,_l=[],ff="",df=function(e){var t=e[0],n,i;if(Di(t)||zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=_l.length;i--&&!_l[i].targetTest(t););n=_l[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Mg(e[i],n)))||e.splice(i,1);return e},Jr=function(e){return e._gsap||df(ni(e))[0]._gsap},Jm=function(e,t,n){return(n=e[t])&&zt(n)?e[t]():of(n)&&e.getAttribute&&e.getAttribute(t)||n},Rn=function(e,t){return(e=e.split(",")).forEach(t)||e},Ht=function(e){return Math.round(e*1e5)/1e5||0},Nt=function(e){return Math.round(e*1e7)/1e7||0},zs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Wb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Cl=function(){var e=Mr.length,t=Mr.slice(0),n,i;for(th={},Mr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},pf=function(e){return!!(e._initted||e._startAt||e.add)},Qm=function(e,t,n,i){Mr.length&&!an&&Cl(),e.render(t,n,!!(an&&t<0&&pf(e))),Mr.length&&!an&&Cl()},eg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(zb).length<2?t:tn(e)?e.trim():e},tg=function(e){return e},Xn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Xb=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ea=function(e,t){for(var n in t)e[n]=t[n];return e},gp=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Di(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Rl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},qa=function(e){var t=e.parent||Ut,n=e.keyframes?Xb(dn(e.keyframes)):Xn;if(Cn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},qb=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},ng=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Hl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Qr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},jb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},nh=function(e,t,n,i){return e._startAt&&(an?e._startAt.revert(gl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Yb=function r(e){return!e||e._ts&&r(e.parent)},_p=function(e){return e._repeat?ta(e._tTime,e=e.duration()+e._rDelay)*e:0},ta=function(e,t){var n=Math.floor(e=Nt(e/t));return e&&n===e?n-1:n},Pl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Wl=function(e){return e._end=Nt(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},Xl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Nt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Wl(e),n._dirty||Qr(n,e)),e},ig=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Pl(e.rawTime(),t),(!t._dur||xo(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),Qr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},bi=function(e,t,n,i){return t.parent&&br(t),t._start=Nt(($i(n)?n:n||e!==Ut?Kn(e,n,t):e._time)+t._delay),t._end=Nt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ng(e,t,"_first","_last",e._sort?"_start":0),ih(t)||(e._recent=t),i||ig(e,t),e._ts<0&&Xl(e,e._tTime),e},rg=function(e,t){return(Wn.ScrollTrigger||uf("scrollTrigger",t))&&Wn.ScrollTrigger.create(t,e)},sg=function(e,t,n,i,s){if(gf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!an&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&$m!==zn.frame)return Mr.push(e),e._lazy=[s,i],1},Kb=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},ih=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Zb=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&Kb(e)&&!(!e._initted&&ih(e))||(e._ts<0||e._dp._ts<0)&&!ih(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=xo(0,e._tDur,t),u=ta(l,o),e._yoyo&&u&1&&(a=1-a),u!==ta(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||an||i||e._zTime===bt||!t&&e._zTime){if(!e._initted&&sg(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&nh(e,t,n,!0),e._onUpdate&&!n&&Vn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Vn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&br(e,1),!n&&!an&&(Vn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},$b=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},na=function(e,t,n,i){var s=e._repeat,a=Nt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Nt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&Xl(e,e._tTime=e._tDur*o),e.parent&&Wl(e),n||Qr(e.parent,e),e},vp=function(e){return e instanceof xn?Qr(e):na(e,e._dur)},Jb={_start:0,endTime:uo,totalDuration:uo},Kn=function r(e,t,n){var i=e.labels,s=e._recent||Jb,a=e.duration()>=ti?s.endTime(!1):e._dur,o,l,c;return tn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(dn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},ja=function(e,t,n){var i=$i(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Cn(l.vars.inherit)&&l.parent;a.immediateRender=Cn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new jt(t[0],a,t[s+1])},Cr=function(e,t){return e||e===0?t(e):t},xo=function(e,t,n){return n<e?e:n>t?t:n},un=function(e,t){return!tn(e)||!(t=Vb.exec(e))?"":t[1]},Qb=function(e,t,n){return Cr(n,function(i){return xo(e,t,i)})},rh=[].slice,ag=function(e,t){return e&&Di(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Di(e[0]))&&!e.nodeType&&e!==Mi},eT=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return tn(i)&&!t||ag(i,1)?(s=n).push.apply(s,ni(i)):n.push(i)})||n},ni=function(e,t,n){return Pt&&!t&&Pt.selector?Pt.selector(e):tn(e)&&!n&&(eh||!ia())?rh.call((t||cf).querySelectorAll(e),0):dn(e)?eT(e,n):ag(e)?rh.call(e,0):e?[e]:[]},sh=function(e){return e=ni(e)[0]||co("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ni(t,n.querySelectorAll?n:n===e?co("Invalid scope")||cf.createElement("div"):e)}},og=function(e){return e.sort(function(){return .5-Math.random()})},lg=function(e){if(zt(e))return e;var t=Di(e)?e:{each:e},n=es(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,h=i;return tn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],h=i[1]),function(f,d,m){var _=(m||t).length,g=a[_],p,v,x,y,T,w,A,M,b;if(!g){if(b=t.grid==="auto"?0:(t.grid||[1,ti])[1],!b){for(A=-ti;A<(A=m[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(g=a[_]=[],p=l?Math.min(b,_)*u-.5:i%b,v=b===ti?0:l?_*h/b-.5:i/b|0,A=0,M=ti,w=0;w<_;w++)x=w%b-p,y=v-(w/b|0),g[w]=T=c?Math.abs(c==="y"?y:x):Wm(x*x+y*y),T>A&&(A=T),T<M&&(M=T);i==="random"&&og(g),g.max=A-M,g.min=M,g.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),g.b=_<0?s-_:s,g.u=un(t.amount||t.each)||0,n=n&&_<0?vg(n):n}return _=(g[f]-g.min)/g.max||0,Nt(g.b+(n?n(_):_)*g.v)+g.u}},ah=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Nt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+($i(n)?0:un(n))}},cg=function(e,t){var n=dn(e),i,s;return!n&&Di(e)&&(i=n=e.radius||ti,e.values?(e=ni(e.values),(s=!$i(e[0]))&&(i*=i)):e=ah(e.increment)),Cr(t,n?zt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=ti,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-o,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-o),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:a,s||u===a||$i(a)?u:u+un(a)}:ah(e))},ug=function(e,t,n,i){return Cr(dn(e)?!t:n===!0?!!(n=0):!i,function(){return dn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},tT=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},nT=function(e,t){return function(n){return e(parseFloat(n))+(t||un(n))}},iT=function(e,t,n){return fg(e,t,0,1,n)},hg=function(e,t,n){return Cr(n,function(i){return e[~~t(i)]})},rT=function r(e,t,n){var i=t-e;return dn(e)?hg(e,r(0,e.length),t):Cr(n,function(s){return(i+(s-e)%i)%i+e})},sT=function r(e,t,n){var i=t-e,s=i*2;return dn(e)?hg(e,r(0,e.length-1),t):Cr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},ho=function(e){return e.replace(Bb,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(kb);return ug(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},fg=function(e,t,n,i,s){var a=t-e,o=i-n;return Cr(s,function(l){return n+((l-e)/a*o||0)})},aT=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var a=tn(e),o={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(dn(e)&&!dn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(m){m*=h;var _=Math.min(f,~~m);return u[_](m-_)},n=t}else i||(e=ea(dn(e)?[]:{},e));if(!u){for(l in t)mf.call(o,e,l,"get",t[l]);s=function(m){return xf(m,o)||(a?e.p:e)}}}return Cr(n,s)},xp=function(e,t,n){var i=e.labels,s=ti,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Vn=function(e,t,n){var i=e.vars,s=i[t],a=Pt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Mr.length&&Cl(),o&&(Pt=o),u=l?s.apply(c,l):s.call(c),Pt=a,u},Oa=function(e){return br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!an),e.progress()<1&&Vn(e,"onInterrupt"),e},Fs,dg=[],pg=function(e){if(e)if(e=!e.name&&e.default||e,lf()||e.headless){var t=e.name,n=zt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:uo,render:xf,add:mf,kill:ST,modifier:MT,rawVars:0},a={targetTest:0,get:0,getSetter:vf,aliases:{},register:0};if(ia(),e!==i){if(Bn[t])return;Xn(i,Xn(Rl(e,s),a)),ea(i.prototype,ea(s,Rl(e,a))),Bn[i.prop=t]=i,e.targetTest&&(_l.push(i),hf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Zm(t,i),e.register&&e.register(In,i,Pn)}else dg.push(e)},St=255,Ba={aqua:[0,St,St],lime:[0,St,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,St],navy:[0,0,128],white:[St,St,St],olive:[128,128,0],yellow:[St,St,0],orange:[St,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[St,0,0],pink:[St,192,203],cyan:[0,St,St],transparent:[St,St,St,0]},Gc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*St+.5|0},mg=function(e,t,n){var i=e?$i(e)?[e>>16,e>>8&St,e&St]:0:Ba.black,s,a,o,l,c,u,h,f,d,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ba[e])i=Ba[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&St,i&St,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&St,e&St]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(pp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=Gc(l+1/3,s,a),i[1]=Gc(l,s,a),i[2]=Gc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(qm),n&&i.length<4&&(i[3]=1),i}else i=e.match(pp)||Ba.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/St,a=i[1]/St,o=i[2]/St,h=Math.max(s,a,o),f=Math.min(s,a,o),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(a-o)/d+(a<o?6:0):h===a?(o-s)/d+2:(s-a)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},gg=function(e){var t=[],n=[],i=-1;return e.split(Sr).forEach(function(s){var a=s.match(Us)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},yp=function(e,t,n){var i="",s=(e+i).match(Sr),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=mg(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=gg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Sr,"1").split(Us),h=c.length-1;o<h;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Sr),h=c.length-1;o<h;o++)i+=c[o]+s[o];return i+c[h]},Sr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ba)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),oT=/hsl[a]?\(/,_g=function(e){var t=e.join(" "),n;if(Sr.lastIndex=0,Sr.test(t))return n=oT.test(t),e[1]=yp(e[1],n),e[0]=yp(e[0],n,gg(e[1])),!0},fo,zn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,h,f,d,m=function _(g){var p=r()-i,v=g===!0,x,y,T,w;if((p>e||p<0)&&(n+=p-t),i+=p,T=i-n,x=T-a,(x>0||v)&&(w=++h.frame,f=T-h.time*1e3,h.time=T=T/1e3,a+=x+(x>=s?4:s-x),y=1),v||(l=c(_)),y)for(d=0;d<o.length;d++)o[d](T,f,w,g)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){Ym&&(!eh&&lf()&&(Mi=eh=window,cf=Mi.document||{},Wn.gsap=In,(Mi.gsapVersions||(Mi.gsapVersions=[])).push(In.version),Km(Al||Mi.GreenSockGlobals||!Mi.gsap&&Mi||{}),dg.forEach(pg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(g){return setTimeout(g,a-h.time*1e3+1|0)},fo=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),fo=0,c=uo},lagSmoothing:function(g,p){e=g||1/0,t=Math.min(p||33,e)},fps:function(g){s=1e3/(g||240),a=h.time*1e3+s},add:function(g,p,v){var x=p?function(y,T,w,A){g(y,T,w,A),h.remove(x)}:g;return h.remove(g),o[v?"unshift":"push"](x),ia(),x},remove:function(g,p){~(p=o.indexOf(g))&&o.splice(p,1)&&d>=p&&d--},_listeners:o},h})(),ia=function(){return!fo&&zn.wake()},ht={},lT=/^[\d.\-M][\d.\-,\s]/,cT=/["']/g,uT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(cT,"").trim():+c,i=l.substr(o+1).trim();return t},hT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},fT=function(e){var t=(e+"").split("("),n=ht[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[uT(t[1])]:hT(e).split(",").map(eg)):ht._CE&&lT.test(e)?ht._CE("",e):n},vg=function(e){return function(t){return 1-e(1-t)}},xg=function r(e,t){for(var n=e._first,i;n;)n instanceof xn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},es=function(e,t){return e&&(zt(e)?e:ht[e]||fT(e))||t},as=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return Rn(e,function(o){ht[o]=Wn[o]=s,ht[a=o.toLowerCase()]=n;for(var l in s)ht[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ht[o+"."+l]=s[l]}),s},yg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Hc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Qu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Ob((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:yg(o);return s=Qu/s,l.config=function(c,u){return r(e,c,u)},l},Wc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:yg(n);return i.config=function(s){return r(e,s)},i};Rn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;as(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ht.Linear.easeNone=ht.none=ht.Linear.easeIn;as("Elastic",Hc("in"),Hc("out"),Hc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};as("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);as("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});as("Circ",function(r){return-(Wm(1-r*r)-1)});as("Sine",function(r){return r===1?1:-Fb(r*Nb)+1});as("Back",Wc("in"),Wc("out"),Wc());ht.SteppedEase=ht.steps=Wn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-bt;return function(o){return((i*xo(0,a,o)|0)+s)*n}}};Qs.ease=ht["quad.out"];Rn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return ff+=r+","+r+"Params,"});var Mg=function(e,t){this.id=Ub++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Jm,this.set=t?t.getSetter:vf},po=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,na(this,+t.duration,1,1),this.data=t.data,Pt&&(this._ctx=Pt,Pt.data.push(this)),fo||zn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,na(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ia(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Xl(this,n),!s._dp||s.parent||ig(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Qm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+_p(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+_p(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ta(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Pl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts,this.totalTime(xo(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Wl(this),jb(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ia(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==bt&&(this._tTime-=bt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Nt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&bi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Cn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Pl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Hb);var i=an;return an=n,pf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),an=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,vp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,vp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Kn(this,n),Cn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Cn(i)),this._dur||(this._zTime=-bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-bt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=zt(n)?n:tg,l=function(){var u=i.then;i.then=null,s&&s(),zt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Oa(this)},r})();Xn(po.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var xn=(function(r){Hm(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Cn(n.sortChildren),Ut&&bi(n.parent||Ut,Hi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&rg(Hi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return ja(0,arguments,this),this},t.from=function(i,s,a){return ja(1,arguments,this),this},t.fromTo=function(i,s,a,o){return ja(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,qa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new jt(i,s,Kn(this,a),1),this},t.call=function(i,s,a){return bi(this,jt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new jt(i,a,Kn(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,qa(a).immediateRender=Cn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,h){return o.startAt=a,qa(o).immediateRender=Cn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,h)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Nt(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,m,_,g,p,v,x,y,T,w,A;if(this!==Ut&&u>l&&i>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,y=this._start,x=this._ts,p=!x,h&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,a);if(f=Nt(u%g),u===l?(_=this._repeat,f=c):(T=Nt(u/g),_=~~T,_&&_===T&&(f=c,_--),f>c&&(f=c)),T=ta(this._tTime,g),!o&&this._tTime&&T!==_&&this._tTime-T*g-this._dur<=0&&(T=_),w&&_&1&&(f=c-f,A=1),_!==T&&!this._lock){var M=w&&T&1,b=M===(w&&_&1);if(_<T&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(A?0:Nt(_*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Vn(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,T=_),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;xg(this,A)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=$b(this,Nt(o),Nt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!T&&(Vn(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,a),f!==this._time||!this._ts&&!p){v=0,m&&(u+=this._zTime=-bt);break}}d=m}else{d=this._last;for(var D=i<0?i:f;d;){if(m=d._prev,(d._act||D<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,s,a);if(d.render(d._ts>0?(D-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(D-d._start)*d._ts,s,a||an&&pf(d)),f!==this._time||!this._ts&&!p){v=0,m&&(u+=this._zTime=D?-bt:bt);break}}d=m}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-bt)._zTime=f>=o?1:-1,this._ts))return this._start=y,Wl(this),this.render(i,s,a);this._onUpdate&&!s&&Vn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&br(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(Vn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if($i(s)||(s=Kn(this,s,i)),!(i instanceof po)){if(dn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(tn(i))return this.addLabel(i,s);if(zt(i))i=jt.delayedCall(0,i);else return this}return this!==i?bi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-ti);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof jt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return tn(i)?this.removeLabel(i):zt(i)?this.killTweensOf(i):(i.parent===this&&Hl(this,i),i===this._recent&&(this._recent=this._last),Qr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Nt(zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Kn(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=jt.delayedCall(0,s||uo,a);return o.data="isPause",this._hasPause=1,bi(this,o,Kn(this,i))},t.removePause=function(i){var s=this._first;for(i=Kn(this,i);s;)s._start===i&&s.data==="isPause"&&br(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)mr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=ni(i),l=this._first,c=$i(s),u;l;)l instanceof jt?Wb(l._targets,o)&&(c?(!mr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=Kn(a,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,m=jt.to(a,Xn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||bt,onStart:function(){if(a.pause(),!d){var g=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==g&&na(m,g,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,h||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,Xn({startAt:{time:Kn(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),xp(this,Kn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),xp(this,Kn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Nt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return Qr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Qr(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=ti,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,bi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Nt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;na(a,a===Ut&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ut._ts&&(Qm(Ut,Pl(i,Ut)),$m=zn.frame),zn.frame>=mp){mp+=Hn.autoSleep||120;var s=Ut._first;if((!s||!s._ts)&&Hn.autoSleep&&zn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||zn.sleep()}}},e})(po);Xn(xn.prototype,{_lock:0,_hasPause:0,_forcing:0});var dT=function(e,t,n,i,s,a,o){var l=new Pn(this._pt,e,t,0,1,Ag,null,s),c=0,u=0,h,f,d,m,_,g,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=ho(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),f=n.match(zc)||[];h=zc.exec(i);)m=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),m!==f[u++]&&(g=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:g,c:m.charAt(1)==="="?zs(g,m)-g:parseFloat(m)-g,m:d&&d<4?Math.round:0},c=zc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(jm.test(i)||p)&&(l.e=0),this._pt=l,l},mf=function(e,t,n,i,s,a,o,l,c,u){zt(i)&&(i=i(s||0,e,a));var h=e[t],f=n!=="get"?n:zt(h)?c?e[t.indexOf("set")||!zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=zt(h)?c?vT:wg:_f,m;if(tn(i)&&(~i.indexOf("random(")&&(i=ho(i)),i.charAt(1)==="="&&(m=zs(f,i)+(un(f)||0),(m||m===0)&&(i=m))),!u||f!==i||oh)return!isNaN(f*i)&&i!==""?(m=new Pn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?yT:Eg,0,d),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!h&&!(t in e)&&uf(t,i),dT.call(this,e,t,f,i,d,l||Hn.stringFilter,c))},pT=function(e,t,n,i,s){if(zt(e)&&(e=Ya(e,s,t,n,i)),!Di(e)||e.style&&e.nodeType||dn(e)||Xm(e))return tn(e)?Ya(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Ya(e[o],s,t,n,i);return a},Sg=function(e,t,n,i,s,a){var o,l,c,u;if(Bn[e]&&(o=new Bn[e]).init(s,o.rawVars?t[e]:pT(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Pn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Fs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},mr,oh,gf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,m=e._dur,_=e._startAt,g=e._targets,p=e.parent,v=p&&p.data==="nested"?p.vars.targets:g,x=e._overwrite==="auto"&&!af,y=e.timeline,T,w,A,M,b,D,R,N,U,H,V,O,B;if(y&&(!f||!s)&&(s="none"),e._ease=es(s,Qs.ease),e._yEase=h?vg(es(h===!0?s:h,Qs.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(N=g[0]?Jr(g[0]).harness:0,O=N&&i[N.prop],T=Rl(i,hf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!d?_.render(-1,!0):_.revert(u&&m?gl:Gb),_._lazy=0),a){if(br(e._startAt=jt.set(g,Xn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&Cn(l),startAt:null,delay:0,onUpdate:c&&function(){return Vn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(an||!o&&!d)&&e._startAt.revert(gl),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(o=!1),A=Xn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Cn(l),immediateRender:o,stagger:0,parent:p},T),O&&(A[N.prop]=O),br(e._startAt=jt.set(g,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(an?e._startAt.revert(gl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Cn(l)||l&&!m,w=0;w<g.length;w++){if(b=g[w],R=b._gsap||df(g)[w]._gsap,e._ptLookup[w]=H={},th[R.id]&&Mr.length&&Cl(),V=v===g?w:v.indexOf(b),N&&(U=new N).init(b,O||T,e,V,v)!==!1&&(e._pt=M=new Pn(e._pt,b,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(oe){H[oe]=M}),U.priority&&(D=1)),!N||O)for(A in T)Bn[A]&&(U=Sg(A,T,e,V,b,v))?U.priority&&(D=1):H[A]=M=mf.call(e,b,A,"get",T[A],V,v,0,i.stringFilter);e._op&&e._op[w]&&e.kill(b,e._op[w]),x&&e._pt&&(mr=e,Ut.killTweensOf(b,H,e.globalTime(t)),B=!e.parent,mr=0),e._pt&&l&&(th[R.id]=1)}D&&Cg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!B,f&&t<=0&&y.render(ti,!0,!0)},mT=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return oh=1,e.vars[t]="+=0",gf(e,o),oh=0,l?co(t+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=Ht(n)+un(h.e)),h.b&&(h.b=u.s+un(h.b))},gT=function(e,t){var n=e[0]?Jr(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=ea({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},_T=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(dn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Ya=function(e,t,n,i,s){return zt(e)?e.call(t,n,i,s):tn(e)&&~e.indexOf("random(")?ho(e):e},bg=ff+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Tg={};Rn(bg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Tg[r]=1});var jt=(function(r){Hm(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:qa(i))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,m=l.keyframes,_=l.defaults,g=l.scrollTrigger,p=l.yoyoEase,v=i.parent||Ut,x=(dn(n)||Xm(n)?$i(n[0]):"length"in i)?[n]:ni(n),y,T,w,A,M,b,D,R;if(o._targets=x.length?df(x):co("GSAP target "+n+" not found. https://gsap.com",!Hn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,m||f||tl(c)||tl(u)){if(i=o.vars,y=o.timeline=new xn({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:x}),y.kill(),y.parent=y._dp=Hi(o),y._start=0,f||tl(c)||tl(u)){if(A=x.length,D=f&&lg(f),Di(f))for(M in f)~bg.indexOf(M)&&(R||(R={}),R[M]=f[M]);for(T=0;T<A;T++)w=Rl(i,Tg),w.stagger=0,p&&(w.yoyoEase=p),R&&ea(w,R),b=x[T],w.duration=+Ya(c,Hi(o),T,b,x),w.delay=(+Ya(u,Hi(o),T,b,x)||0)-o._delay,!f&&A===1&&w.delay&&(o._delay=u=w.delay,o._start+=u,w.delay=0),y.to(b,w,D?D(T,b,x):0),y._ease=ht.none;y.duration()?c=u=0:o.timeline=0}else if(m){qa(Xn(y.vars.defaults,{ease:"none"})),y._ease=es(m.ease||i.ease||"none");var N=0,U,H,V;if(dn(m))m.forEach(function(O){return y.to(x,O,">")}),y.duration();else{w={};for(M in m)M==="ease"||M==="easeEach"||_T(M,m[M],w,m.easeEach);for(M in w)for(U=w[M].sort(function(O,B){return O.t-B.t}),N=0,T=0;T<U.length;T++)H=U[T],V={ease:H.e,duration:(H.t-(T?U[T-1].t:0))/100*c},V[M]=H.v,y.to(x,V,N),N+=V.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return d===!0&&!af&&(mr=Hi(o),Ut.killTweensOf(x),mr=0),bi(v,Hi(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(h||!c&&!m&&o._start===Nt(v._time)&&Cn(h)&&Yb(Hi(o))&&v.data!=="nested")&&(o._tTime=-bt,o.render(Math.max(0,-u)||0)),g&&rg(Hi(o),g),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-bt&&!u?l:i<bt?0:i,f,d,m,_,g,p,v,x,y;if(!c)Zb(this,i,s,a);else if(h!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(f=Nt(h%_),h===l?(m=this._repeat,f=c):(g=Nt(h/_),m=~~g,m&&m===g?(f=c,m--):f>c&&(f=c)),p=this._yoyo&&m&1,p&&(y=this._yEase,f=c-f),g=ta(this._tTime,_),f===o&&!a&&this._initted&&m===g)return this._tTime=h,this;m!==g&&(x&&this._yEase&&xg(x,p),this.vars.repeatRefresh&&!p&&!this._lock&&f!==_&&this._initted&&(this._lock=a=1,this.render(Nt(_*m),!0).invalidate()._lock=0))}if(!this._initted){if(sg(this,u?i:f,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==g))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(y||this._ease)(f/c),this._from&&(this.ratio=v=1-v),!o&&h&&!s&&!g&&(Vn(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;x&&x.render(i<0?i:x._dur*x._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&nh(this,i,s,a),Vn(this,"onUpdate")),this._repeat&&m!==g&&this.vars.onRepeat&&!s&&this.parent&&Vn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&nh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&br(this,1),!s&&!(u&&!o)&&(h||o||p)&&(Vn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){fo||zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||gf(this,c),u=this._ease(c/this._dur),mT(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(Xl(this,0),this.parent||ng(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Oa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!an),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,mr&&mr.vars.overwrite!==!0)._first||Oa(this),this.parent&&a!==this.timeline.totalDuration()&&na(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?ni(i):o,c=this._ptLookup,u=this._pt,h,f,d,m,_,g,p;if((!s||s==="all")&&qb(o,l))return s==="all"&&(this._pt=0),Oa(this);for(h=this._op=this._op||[],s!=="all"&&(tn(s)&&(_={},Rn(s,function(v){return _[v]=1}),s=_),s=gT(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){f=c[p],s==="all"?(h[p]=s,m=f,d={}):(d=h[p]=h[p]||{},m=s);for(_ in m)g=f&&f[_],g&&((!("kill"in g.d)||g.d.kill(_)===!0)&&Hl(this,g,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Oa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return ja(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return ja(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Ut.killTweensOf(i,s,a)},e})(po);Xn(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Rn("staggerTo,staggerFrom,staggerFromTo",function(r){jt[r]=function(){var e=new xn,t=rh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var _f=function(e,t,n){return e[t]=n},wg=function(e,t,n){return e[t](n)},vT=function(e,t,n,i){return e[t](i.fp,n)},xT=function(e,t,n){return e.setAttribute(t,n)},vf=function(e,t){return zt(e[t])?wg:of(e[t])&&e.setAttribute?xT:_f},Eg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},yT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ag=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},xf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},MT=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},ST=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Hl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},bT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Cg=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Pn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Eg,this.d=l||this,this.set=c||_f,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=bT,this.m=n,this.mt=s,this.tween=i},r})();Rn(ff+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return hf[r]=1});Wn.TweenMax=Wn.TweenLite=jt;Wn.TimelineLite=Wn.TimelineMax=xn;Ut=new xn({sortChildren:!1,defaults:Qs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Hn.stringFilter=_g;var ts=[],vl={},TT=[],Mp=0,wT=0,Xc=function(e){return(vl[e]||TT).map(function(t){return t()})},lh=function(){var e=Date.now(),t=[];e-Mp>2&&(Xc("matchMediaInit"),ts.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Mi.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Xc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Mp=e,Xc("matchMedia"))},Rg=(function(){function r(t,n){this.selector=n&&sh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=wT++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){zt(n)&&(s=i,i=n,n=zt);var a=this,o=function(){var c=Pt,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=sh(s)),Pt=a,h=i.apply(a,arguments),zt(h)&&a._r.push(h),Pt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,n===zt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Pt;Pt=null,n(this),Pt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof xn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var a=ts.length;a--;)ts[a].id===this.id&&ts.splice(a,1)},e.revert=function(n){this.kill(n||{})},r})(),ET=(function(){function r(t){this.contexts=[],this.scope=t,Pt&&Pt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Di(n)||(n={matches:n});var a=new Rg(0,s||this.scope),o=a.conditions={},l,c,u;Pt&&!a.selector&&(a.selector=Pt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Mi.matchMedia(n[c]),l&&(ts.indexOf(a)<0&&ts.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(lh):l.addEventListener("change",lh)));return u&&i(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Ll={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return pg(i)})},timeline:function(e){return new xn(e)},getTweensOf:function(e,t){return Ut.getTweensOf(e,t)},getProperty:function(e,t,n,i){tn(e)&&(e=ni(e)[0]);var s=Jr(e||{}).get,a=n?tg:eg;return n==="native"&&(n=""),e&&(t?a((Bn[t]&&Bn[t].get||s)(e,t,n,i)):function(o,l,c){return a((Bn[o]&&Bn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=ni(e),e.length>1){var i=e.map(function(u){return In.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var a=Bn[t],o=Jr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Fs._pt=0,h.init(e,n?u+n:u,Fs,0,[e]),h.render(1,h),Fs._pt&&xf(1,Fs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=In.to(e,Xn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ut.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=es(e.ease,Qs.ease)),gp(Qs,e||{})},config:function(e){return gp(Hn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Bn[o]&&!Wn[o]&&co(t+" effect requires "+o+" plugin.")}),Vc[t]=function(o,l,c){return n(ni(o),Xn(l||{},s),c)},a&&(xn.prototype[t]=function(o,l,c){return this.add(Vc[t](o,Di(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ht[e]=es(t)},parseEase:function(e,t){return arguments.length?es(e,t):ht},getById:function(e){return Ut.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new xn(e),i,s;for(n.smoothChildTiming=Cn(e.smoothChildTiming),Ut.remove(n),n._dp=0,n._time=n._tTime=Ut._time,i=Ut._first;i;)s=i._next,(t||!(!i._dur&&i instanceof jt&&i.vars.onComplete===i._targets[0]))&&bi(n,i,i._start-i._delay),i=s;return bi(Ut,n,0),n},context:function(e,t){return e?new Rg(e,t):Pt},matchMedia:function(e){return new ET(e)},matchMediaRefresh:function(){return ts.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||lh()},addEventListener:function(e,t){var n=vl[e]||(vl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=vl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:rT,wrapYoyo:sT,distribute:lg,random:ug,snap:cg,normalize:iT,getUnit:un,clamp:Qb,splitColor:mg,toArray:ni,selector:sh,mapRange:fg,pipe:tT,unitize:nT,interpolate:aT,shuffle:og},install:Km,effects:Vc,ticker:zn,updateRoot:xn.updateRoot,plugins:Bn,globalTimeline:Ut,core:{PropTween:Pn,globals:Zm,Tween:jt,Timeline:xn,Animation:po,getCache:Jr,_removeLinkedListItem:Hl,reverting:function(){return an},context:function(e){return e&&Pt&&(Pt.data.push(e),e._ctx=Pt),Pt},suppressOverwrites:function(e){return af=e}}};Rn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ll[r]=jt[r]});zn.add(xn.updateRoot);Fs=Ll.to({},{duration:0});var AT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},CT=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=AT(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},qc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(tn(s)&&(l={},Rn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}CT(o,s)}}}},In=Ll.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)an?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},qc("roundProps",ah),qc("modifiers"),qc("snap",cg))||Ll;jt.version=xn.version=In.version="3.14.2";Ym=1;lf()&&ia();ht.Power0;ht.Power1;ht.Power2;ht.Power3;ht.Power4;ht.Linear;ht.Quad;ht.Cubic;ht.Quart;ht.Quint;ht.Strong;ht.Elastic;ht.Back;ht.SteppedEase;ht.Bounce;ht.Sine;ht.Expo;ht.Circ;var Sp,gr,Vs,yf,Zr,bp,Mf,RT=function(){return typeof window<"u"},Ji={},Wr=180/Math.PI,Gs=Math.PI/180,Rs=Math.atan2,Tp=1e8,Sf=/([A-Z])/g,PT=/(left|right|width|margin|padding|x)/i,LT=/[\s,\(]\S/,Ai={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ch=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},IT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},DT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},NT=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},UT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Pg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Lg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},FT=function(e,t,n){return e.style[t]=n},OT=function(e,t,n){return e.style.setProperty(t,n)},BT=function(e,t,n){return e._gsap[t]=n},kT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zT=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},VT=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},kt="transform",Ln=kt+"Origin",GT=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in Ji&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ai[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Xi(i,o)}):this.tfm[e]=a.x?a[e]:Xi(i,e),e===Ln&&(this.tfm.zOrigin=a.zOrigin);else return Ai.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(kt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ln,t,"")),e=kt}(s||t)&&this.props.push(e,t,s[e])},Ig=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},HT=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Sf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Mf(),(!s||!s.isStart)&&!n[kt]&&(Ig(n),i.zOrigin&&n[Ln]&&(n[Ln]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Dg=function(e,t){var n={target:e,props:[],revert:HT,save:GT};return e._gsap||In.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Ng,uh=function(e,t){var n=gr.createElementNS?gr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):gr.createElement(e);return n&&n.style?n:gr.createElement(e)},Gn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Sf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ra(t)||t,1)||""},wp="O,Moz,ms,Ms,Webkit".split(","),ra=function(e,t,n){var i=t||Zr,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(wp[a]+e in s););return a<0?null:(a===3?"ms":a>=0?wp[a]:"")+e},hh=function(){RT()&&window.document&&(Sp=window,gr=Sp.document,Vs=gr.documentElement,Zr=uh("div")||{style:{}},uh("div"),kt=ra(kt),Ln=kt+"Origin",Zr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ng=!!ra("perspective"),Mf=In.core.reverting,yf=1)},Ep=function(e){var t=e.ownerSVGElement,n=uh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Vs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Vs.removeChild(n),s},Ap=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ug=function(e){var t,n;try{t=e.getBBox()}catch{t=Ep(e),n=1}return t&&(t.width||t.height)||n||(t=Ep(e)),t&&!t.width&&!t.x&&!t.y?{x:+Ap(e,["x","cx","x1"])||0,y:+Ap(e,["y","cy","y1"])||0,width:0,height:0}:t},Fg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ug(e))},Tr=function(e,t){if(t){var n=e.style,i;t in Ji&&t!==Ln&&(t=kt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Sf,"-$1").toLowerCase())):n.removeAttribute(t)}},_r=function(e,t,n,i,s,a){var o=new Pn(e._pt,t,n,0,1,a?Lg:Pg);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Cp={deg:1,rad:1,turn:1},WT={grid:1,flex:1},wr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Zr.style,l=PT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",m,_,g,p;if(i===a||!s||Cp[i]||Cp[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),p=e.getCTM&&Fg(e),(d||a==="%")&&(Ji[t]||~t.indexOf("adius")))return m=p?e.getBBox()[l?"width":"height"]:e[u],Ht(d?s/m*h:s/100*m);if(o[l?"width":"height"]=h+(f?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===gr||!_.appendChild)&&(_=gr.body),g=_._gsap,g&&d&&g.width&&l&&g.time===zn.time&&!g.uncache)return Ht(s/g.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,m=e[u],v?e.style[t]=v:Tr(e,t)}else(d||a==="%")&&!WT[Gn(_,"display")]&&(o.position=Gn(e,"position")),_===e&&(o.position="static"),_.appendChild(Zr),m=Zr[u],_.removeChild(Zr),o.position="absolute";return l&&d&&(g=Jr(_),g.time=zn.time,g.width=_[u]),Ht(f?m*s/h:m&&s?h/m*s:0)},Xi=function(e,t,n,i){var s;return yf||hh(),t in Ai&&t!=="transform"&&(t=Ai[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ji[t]&&t!=="transform"?(s=go(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Dl(Gn(e,Ln))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Il[t]&&Il[t](e,t,n)||Gn(e,t)||Jm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?wr(e,t,s,n)+n:s},XT=function(e,t,n,i){if(!n||n==="none"){var s=ra(t,e,1),a=s&&Gn(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=Gn(e,"borderTopColor"))}var o=new Pn(this._pt,e.style,t,0,1,Ag),l=0,c=0,u,h,f,d,m,_,g,p,v,x,y,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Gn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Gn(e,t)||i,_?e.style[t]=_:Tr(e,t)),u=[n,i],_g(u),n=u[0],i=u[1],f=n.match(Us)||[],T=i.match(Us)||[],T.length){for(;h=Us.exec(i);)g=h[0],v=i.substring(l,h.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),g!==(_=f[c++]||"")&&(d=parseFloat(_)||0,y=_.substr((d+"").length),g.charAt(1)==="="&&(g=zs(d,g)+y),p=parseFloat(g),x=g.substr((p+"").length),l=Us.lastIndex-x.length,x||(x=x||Hn.units[t]||y,l===i.length&&(i+=x,o.e+=x)),y!==x&&(d=wr(e,t,_,x)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:p-d,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Lg:Pg;return jm.test(i)&&(o.e=0),this._pt=o,o},Rp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},qT=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Rp[n]||n,t[1]=Rp[i]||i,t.join(" ")},jT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Ji[o]&&(l=1,o=o==="transformOrigin"?Ln:kt),Tr(n,o);l&&(Tr(n,kt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",go(n,1),a.uncache=1,Ig(i)))}},Il={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Pn(e._pt,t,n,0,0,jT);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},mo=[1,0,0,1,0,0],Og={},Bg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Pp=function(e){var t=Gn(e,kt);return Bg(t)?mo:t.substr(7).match(qm).map(Ht)},bf=function(e,t){var n=e._gsap||Jr(e),i=e.style,s=Pp(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?mo:s):(s===mo&&!e.offsetParent&&e!==Vs&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Vs.appendChild(e)),s=Pp(e),l?i.display=l:Tr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Vs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},fh=function(e,t,n,i,s,a){var o=e._gsap,l=s||bf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,d=l[0],m=l[1],_=l[2],g=l[3],p=l[4],v=l[5],x=t.split(" "),y=parseFloat(x[0])||0,T=parseFloat(x[1])||0,w,A,M,b;n?l!==mo&&(A=d*g-m*_)&&(M=y*(g/A)+T*(-_/A)+(_*v-g*p)/A,b=y*(-m/A)+T*(d/A)-(d*v-m*p)/A,y=M,T=b):(w=Ug(e),y=w.x+(~x[0].indexOf("%")?y/100*w.width:y),T=w.y+(~(x[1]||x[0]).indexOf("%")?T/100*w.height:T)),i||i!==!1&&o.smooth?(p=y-c,v=T-u,o.xOffset=h+(p*d+v*_)-p,o.yOffset=f+(p*m+v*g)-v):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=T,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Ln]="0px 0px",a&&(_r(a,o,"xOrigin",c,y),_r(a,o,"yOrigin",u,T),_r(a,o,"xOffset",h,o.xOffset),_r(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},go=function(e,t){var n=e._gsap||new Mg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Gn(e,Ln)||"0",u,h,f,d,m,_,g,p,v,x,y,T,w,A,M,b,D,R,N,U,H,V,O,B,oe,re,ae,se,z,Z,pe,j;return u=h=f=_=g=p=v=x=y=0,d=m=1,n.svg=!!(e.getCTM&&Fg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[kt]!=="none"?l[kt]:"")),i.scale=i.rotate=i.translate="none"),A=bf(e,n.svg),n.svg&&(n.uncache?(oe=e.getBBox(),c=n.xOrigin-oe.x+"px "+(n.yOrigin-oe.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),fh(e,B||c,!!B||n.originIsAbsolute,n.smooth!==!1,A)),T=n.xOrigin||0,w=n.yOrigin||0,A!==mo&&(R=A[0],N=A[1],U=A[2],H=A[3],u=V=A[4],h=O=A[5],A.length===6?(d=Math.sqrt(R*R+N*N),m=Math.sqrt(H*H+U*U),_=R||N?Rs(N,R)*Wr:0,v=U||H?Rs(U,H)*Wr+_:0,v&&(m*=Math.abs(Math.cos(v*Gs))),n.svg&&(u-=T-(T*R+w*U),h-=w-(T*N+w*H))):(j=A[6],Z=A[7],ae=A[8],se=A[9],z=A[10],pe=A[11],u=A[12],h=A[13],f=A[14],M=Rs(j,z),g=M*Wr,M&&(b=Math.cos(-M),D=Math.sin(-M),B=V*b+ae*D,oe=O*b+se*D,re=j*b+z*D,ae=V*-D+ae*b,se=O*-D+se*b,z=j*-D+z*b,pe=Z*-D+pe*b,V=B,O=oe,j=re),M=Rs(-U,z),p=M*Wr,M&&(b=Math.cos(-M),D=Math.sin(-M),B=R*b-ae*D,oe=N*b-se*D,re=U*b-z*D,pe=H*D+pe*b,R=B,N=oe,U=re),M=Rs(N,R),_=M*Wr,M&&(b=Math.cos(M),D=Math.sin(M),B=R*b+N*D,oe=V*b+O*D,N=N*b-R*D,O=O*b-V*D,R=B,V=oe),g&&Math.abs(g)+Math.abs(_)>359.9&&(g=_=0,p=180-p),d=Ht(Math.sqrt(R*R+N*N+U*U)),m=Ht(Math.sqrt(O*O+j*j)),M=Rs(V,O),v=Math.abs(M)>2e-4?M*Wr:0,y=pe?1/(pe<0?-pe:pe):0),n.svg&&(B=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Bg(Gn(e,kt)),B&&e.setAttribute("transform",B))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Ht(d),n.scaleY=Ht(m),n.rotation=Ht(_)+o,n.rotationX=Ht(g)+o,n.rotationY=Ht(p)+o,n.skewX=v+o,n.skewY=x+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Ln]=Dl(c)),n.xOffset=n.yOffset=0,n.force3D=Hn.force3D,n.renderTransform=n.svg?KT:Ng?kg:YT,n.uncache=0,n},Dl=function(e){return(e=e.split(" "))[0]+" "+e[1]},jc=function(e,t,n){var i=un(t);return Ht(parseFloat(t)+parseFloat(wr(e,"x",n+"px",i)))+i},YT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,kg(e,t)},zr="0deg",Ea="0px",Vr=") ",kg=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,_=n.scaleY,g=n.transformPerspective,p=n.force3D,v=n.target,x=n.zOrigin,y="",T=p==="auto"&&e&&e!==1||p===!0;if(x&&(h!==zr||u!==zr)){var w=parseFloat(u)*Gs,A=Math.sin(w),M=Math.cos(w),b;w=parseFloat(h)*Gs,b=Math.cos(w),a=jc(v,a,A*b*-x),o=jc(v,o,-Math.sin(w)*-x),l=jc(v,l,M*b*-x+x)}g!==Ea&&(y+="perspective("+g+Vr),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(T||a!==Ea||o!==Ea||l!==Ea)&&(y+=l!==Ea||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Vr),c!==zr&&(y+="rotate("+c+Vr),u!==zr&&(y+="rotateY("+u+Vr),h!==zr&&(y+="rotateX("+h+Vr),(f!==zr||d!==zr)&&(y+="skew("+f+", "+d+Vr),(m!==1||_!==1)&&(y+="scale("+m+", "+_+Vr),v.style[kt]=y||"translate(0, 0)"},KT=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,_=n.yOrigin,g=n.xOffset,p=n.yOffset,v=n.forceCSS,x=parseFloat(a),y=parseFloat(o),T,w,A,M,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Gs,c*=Gs,T=Math.cos(l)*h,w=Math.sin(l)*h,A=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Gs,b=Math.tan(c-u),b=Math.sqrt(1+b*b),A*=b,M*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),T*=b,w*=b)),T=Ht(T),w=Ht(w),A=Ht(A),M=Ht(M)):(T=h,M=f,w=A=0),(x&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(x=wr(d,"x",a,"px"),y=wr(d,"y",o,"px")),(m||_||g||p)&&(x=Ht(x+m-(m*T+_*A)+g),y=Ht(y+_-(m*w+_*M)+p)),(i||s)&&(b=d.getBBox(),x=Ht(x+i/100*b.width),y=Ht(y+s/100*b.height)),b="matrix("+T+","+w+","+A+","+M+","+x+","+y+")",d.setAttribute("transform",b),v&&(d.style[kt]=b)},ZT=function(e,t,n,i,s){var a=360,o=tn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Wr:1),c=l-i,u=i+c+"deg",h,f;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*Tp)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*Tp)%a-~~(c/a)*a)),e._pt=f=new Pn(e._pt,t,n,i,c,IT),f.e=u,f.u="deg",e._props.push(n),f},Lp=function(e,t){for(var n in t)e[n]=t[n];return e},$T=function(e,t,n){var i=Lp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,h,f,d,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[kt]=t,o=go(n,1),Tr(n,kt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[kt],a[kt]=t,o=go(n,1),a[kt]=c);for(l in Ji)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(d=un(c),m=un(u),h=d!==m?wr(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new Pn(e._pt,o,l,h,f-h,ch),e._pt.u=m||0,e._props.push(l));Lp(o,i)};Rn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Il[e>1?"border"+r:r]=function(o,l,c,u,h){var f,d;if(arguments.length<4)return f=a.map(function(m){return Xi(o,m,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},a.forEach(function(m,_){return d[m]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,d,h)}});var zg={name:"css",register:hh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,h,f,d,m,_,g,p,v,x,y,T,w,A,M,b;yf||hh(),this.styles=this.styles||Dg(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Bn[_]&&Sg(_,t,n,i,e,s)))){if(d=typeof u,m=Il[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ho(u)),m)m(this,e,_,u,n)&&(A=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Sr.lastIndex=0,Sr.test(c)||(g=un(c),p=un(u),p?g!==p&&(c=wr(e,_,c,p)+p):g&&(u+=g)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),M.push(_,0,o[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],tn(c)&&~c.indexOf("random(")&&(c=ho(c)),un(c+"")||c==="auto"||(c+=Hn.units[_]||un(Xi(e,_))||""),(c+"").charAt(1)==="="&&(c=Xi(e,_))):c=Xi(e,_),f=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),_ in Ai&&(_==="autoAlpha"&&(f===1&&Xi(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,o.visibility),_r(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=Ai[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in Ji,x){if(this.styles.save(_),b=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Gn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var D=e.style.perspective;e.style.perspective=u,u=Gn(e,"perspective"),D?e.style.perspective=D:Tr(e,"perspective")}h=parseFloat(u)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||go(e,t.parseTransform),w=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new Pn(this._pt,o,kt,0,1,T.renderTransform,T,0,-1),y.dep=1),_==="scale")this._pt=new Pn(this._pt,T,"scaleY",T.scaleY,(v?zs(T.scaleY,v+h):h)-T.scaleY||0,ch),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(Ln,0,o[Ln]),u=qT(u),T.svg?fh(e,u,0,w,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==T.zOrigin&&_r(this,T,"zOrigin",T.zOrigin,p),_r(this,o,_,Dl(c),Dl(u)));continue}else if(_==="svgOrigin"){fh(e,u,1,w,0,this);continue}else if(_ in Og){ZT(this,T,_,f,v?zs(f,v+u):u);continue}else if(_==="smoothOrigin"){_r(this,T,"smooth",T.smooth,u);continue}else if(_==="force3D"){T[_]=u;continue}else if(_==="transform"){$T(this,u,e);continue}}else _ in o||(_=ra(_)||_);if(x||(h||h===0)&&(f||f===0)&&!LT.test(u)&&_ in o)g=(c+"").substr((f+"").length),h||(h=0),p=un(u)||(_ in Hn.units?Hn.units[_]:g),g!==p&&(f=wr(e,_,c,p)),this._pt=new Pn(this._pt,x?T:o,_,f,(v?zs(f,v+h):h)-f,!x&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?UT:ch),this._pt.u=p||0,x&&b!==u?(this._pt.b=c,this._pt.e=b,this._pt.r=NT):g!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=DT);else if(_ in o)XT.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,s);else if(_!=="parseTransform"){uf(_,u);continue}x||(_ in o?M.push(_,0,o[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),a.push(_)}}A&&Cg(this)},render:function(e,t){if(t.tween._time||!Mf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Xi,aliases:Ai,getSetter:function(e,t,n){var i=Ai[t];return i&&i.indexOf(",")<0&&(t=i),t in Ji&&t!==Ln&&(e._gsap.x||Xi(e,"x"))?n&&bp===n?t==="scale"?kT:BT:(bp=n||{})&&(t==="scale"?zT:VT):e.style&&!of(e.style[t])?FT:~t.indexOf("-")?OT:vf(e,t)},core:{_removeProperty:Tr,_getMatrix:bf}};In.utils.checkPrefix=ra;In.core.getStyleSaver=Dg;(function(r,e,t,n){var i=Rn(r+","+e+","+t,function(s){Ji[s]=1});Rn(e,function(s){Hn.units[s]="deg",Og[s]=1}),Ai[i[13]]=r+","+e,Rn(n,function(s){var a=s.split(":");Ai[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Rn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Hn.units[r]="px"});In.registerPlugin(zg);var $n=In.registerPlugin(zg)||In;$n.core.Tween;const JT={id:"LUMEN",group:"ART_Lumen",label:"LUMEN",description:"Light inside black ice",silhouette:"LUMEN_Shell",core:"LUMEN_Core",route:"/lumen",idle:0,hover:0,transition:{duration:2.45,peak:6.5}},QT=[JT,{id:"BAD_SIGNAL",group:"ART_BadSignal",label:"BAD SIGNAL",description:"Typography laboratory",route:"/bad-signal",idle:0,hover:0,transition:{duration:1.82,peak:0}},{id:"UNFORM",group:"ART_Unform",label:"UNFORM",description:"The Nature of Form",silhouette:"UNFORM_Casting",route:"/unform",idle:0,hover:0,transition:{duration:4.15,peak:0}},{id:"NAMEPLATE",group:"PROP_Nameplate",label:"ABOUT",description:"About",route:"/about",action:"file",idle:0,hover:0,transition:{duration:.85,peak:0}},{id:"TELEPHONE",group:"PROP_Telephone",label:"CONTACT",description:"Contacts",action:"contact",idle:0,hover:0,transition:{duration:.72,peak:0}},{id:"RECORDER",group:"PROP_Recorder",label:"PLAY",description:"Recorder",action:"recorder",idle:0,hover:0,transition:{duration:.24,peak:0}}];function ew(r,e){function t(o,l=r){const c=l.getObjectByName(o);if(!c)throw new Error(`Missing node ${o}`);return c}const n=t(e.group),i=e.core?t(e.core,n):void 0,s=i?i.material.clone():void 0;i&&s&&(i.material=s);const a=t(e.id+"_CameraFocus",n);return{spec:e,group:n,shell:e.silhouette?t(e.silhouette,n):n,anchor:t(e.id+"_AnnotationAnchor",n),focus:a,target:i?t(e.id+"_CoreTarget",n):a,material:s,world(o){return o.getWorldPosition(new L)}}}const tw={uniforms:{tDiffuse:{value:null},amount:{value:0},cut:{value:0},time:{value:0},mode:{value:0},quiet:{value:0},center:{value:new _e(.5,.5)},aspect:{value:16/9},ice:{value:new Ye("#aebec6")}},vertexShader:`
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
  `},nw=["ENV_Blotter","PROP_Lamp","PROP_Nameplate","PROP_Telephone","PROP_Recorder","ART_BadSignal"],iw=/^(PLAY|STOP|REW|FF|Reel|Hub|Snap|Weld|Pull|Drop|Socket|Cord|Line)/;function rw(r){let e=0;for(const t of nw){const n=r.getObjectByName(t);if(!n)continue;const i=new Map;for(const s of n.children){if(!(s instanceof et)||!s.visible||s.children.length||iw.test(s.name)||Array.isArray(s.material)||s.material.transparent||s.material instanceof Sn&&s.material.transmission>0||s.name==="Calfskin")continue;const a=s.geometry,o=Object.keys(a.attributes).sort().join(","),l=[s.material.uuid,o,!!a.index].join(":"),c=i.get(l)||[];c.push(s),i.set(l,c)}for(const s of i.values()){if(s.length<2)continue;const a=s.map(c=>c.geometry.clone().applyMatrix4(c.matrix)),o=XS(a);if(a.forEach(c=>c.dispose()),!o)continue;const l=new et(o,s[0].material);l.name=n.name+"_StaticDetails",l.castShadow=s[0].castShadow,l.receiveShadow=s[0].receiveShadow,n.add(l),n.remove(...s),e+=s.length-1}}return e}const Aa=["PRIVATE COLLECTION","FILE PC–001","SUBJECT / LOBZIK","FIELD / CREATIVE DEVELOPMENT & DIGITAL ART","RECORD STATUS / ACTIVE"],sw={road:{x:0,y:0,alt:"A car on a rain-slick road through foggy woods"},record:{x:1,y:0,alt:"A record spinning in afternoon sunlight"},fabric:{x:0,y:1,alt:"Black pleated cloth lifting in the wind"},tree:{x:1,y:1,alt:"A solitary tree on a misty hillside"}},hn=[{code:"01",title:"About",headline:"LOBZIK",paragraphs:["I’m LOBZIK, a creative developer, designer and digital artist. I build websites you can explore like a room."],groups:[{heading:"In the studio",items:[],paragraphs:["I start with a concept and collect references from films, games, music, painting and fashion. Then I build small tests in the browser to see how the idea feels in motion.","I work on experimental pieces and commercial websites. I like projects where a technical challenge is part of the idea, and the result can stand on its own as a work of art."]}]},{code:"02",title:"Records",headline:"On repeat",paragraphs:["I usually start with French Exit. Where I end up depends on whether I want a piano, a tape loop or a wall of guitars."],groups:[{heading:"MUSIC & SOUND",items:["Akira Yamaoka","Yu-Peng Chen","SAN-Z","Radiohead","TV Girl","Deftones","Fleetwood Mac","Videoclub","The Beatles","Elvis Presley","The first three albums of Kanye West"],paragraphs:["Flip a sleeve to listen on Spotify. Turn it back to stop."]}]},{code:"03",title:"Cinema",headline:"After dark",paragraphs:["In Twin Peaks, a stretch of road can feel like a warning. Take away the sound and the same shot tells a different story."],groups:[{heading:"CINEMA & VISUAL NARRATIVES",items:["Twin Peaks","Stay (2005)","The Backrooms","Blade Runner 2049","American Psycho","Fight Club","Drive"],paragraphs:[]}]},{code:"04",title:"Games",headline:"Game worlds",paragraphs:["In Control and Alan Wake 2, even an empty hallway can make you hesitate. I want to put that feeling into a browser."],groups:[{heading:"INTERACTIVE MEDIA",items:["Alan Wake 2","Control","Death Stranding","Prey (2017)","The Talos Principle","Zenless Zone Zero","Honkai: Star Rail","Genshin Impact","Ori"],paragraphs:[]}]},{code:"05",title:"Studio notes",headline:"Studio notes",paragraphs:["A couple of runway photos, a building and two pictures I keep looking at.","I also write poems. When I get stuck on a line, I often go back to Mayakovsky, Yesenin or Brodsky."],groups:[{heading:"On these pages",items:["Vivienne Westwood — Anglomania, FW 1993–94, Paris","The Barbican, London","Katsushika Hokusai — The Great Wave","Claude Monet — Water Lilies"],paragraphs:[]},{heading:"Other people I follow",items:["Hideo Kojima","Sam Lake","Akira Yamaoka","Hayao Miyazaki","Chilla's Art"],paragraphs:[]},{heading:"FINE ART & LITERATURE",items:["Hieronymus Bosch","Claude Monet","Ivan Aivazovsky","Vladimir Mayakovsky","Sergei Yesenin","Joseph Brodsky"],paragraphs:[]},{heading:"ARTISTIC MOVEMENTS",items:["Decadence","Modernism","Brutalism","Neo-Romanticism","Renaissance"],paragraphs:[]},{heading:"In the studio",items:["Creative development","Art direction","Interactive experiences","Three-dimensional environments","Experimental typography","Digital materials","Motion design","Commercial web experiences"],paragraphs:["I’m also interested in composing music."]}]},{code:"06",title:"Selected works",headline:"Selected works",paragraphs:["A tree, a tape, a metal sculpture and a desk. Pick a print to explore the work."],groups:[]},{code:"07",title:"Contact",headline:"Get in touch",paragraphs:["I’m open to commercial projects and experimental collaborations. Tell me what you’re trying to make."],groups:[{heading:"Personal principle",items:[],paragraphs:["The execution of an idea must live up to its ambition."]}]}],vr="/private-collection/assets/dossier/";function xr(r,e,t,n,i){return{title:e,maker:t,date:n,note:i,src:vr+"covers/"+r}}function nl(r,e,t,n,i,s){return{src:vr+"covers/"+r,title:t,note:"",record:{key:e,ink:s},artist:n,year:i}}const Is=[nl("french.jpg","french-exit","French Exit","TV Girl",2014,"#e35f51"),nl("revolver.jpg","revolver","Revolver","The Beatles",1966,"#ede7d7"),nl("graduation.jpg","graduation","Graduation","Kanye West",2007,"#ca86ce"),nl("diamond-eyes.jpg","diamond-eyes","Diamond Eyes","Deftones",2010,"#adc5d1")],Ca=[xr("drive.jpg","Drive","Nicolas Winding Refn","2011","Neon-lit isolation, restrained dialogue and sudden violence. A study in atmosphere, rhythm and visual storytelling."),xr("blade.jpg","Blade Runner 2049","Denis Villeneuve","2017","An advertisement leans down to speak to K. At the scale of a building, a private gesture becomes part of the city’s architecture."),xr("stay.jpg","Stay","Marc Forster","2005","A hand reaches across one room and completes the gesture in another. The smoother the cut, the harder it becomes to trust the space."),xr("fight.jpg","Fight Club","David Fincher","1999","Prices and product names float over the furniture in the narrator’s apartment. For a moment, the camera turns his home into a page from a catalogue.")],Ra=[xr("control.jpg","Control","Remedy Entertainment","2019","A corridor folds into a cavern of concrete. Desks, filing cabinets and fluorescent lights give the player a familiar scale against which to measure the impossible."),xr("alan.jpg","Alan Wake 2","Remedy Entertainment","2023","Alan rewrites a scene and the set changes around him. Live footage slips into the rendered world, making the act of revision visible."),xr("death.jpg","Death Stranding","Kojima Productions","2019","Cargo shifts the body’s centre of gravity. A shallow stream becomes a route to plan, and a ladder left by another player can change the whole journey."),xr("prey.jpg","Prey","Arkane Studios","2017","On Talos I, a second coffee cup can betray a disguised alien. Spotting a threat means remembering how an ordinary room was arranged.")];function il(r,e,t,n){return{src:vr+r+".jpg",title:e,link:t,maker:"LOBZIK",date:"2026",note:n}}const rl=[il("lumen","LUMEN","/#lumen","Thousands of points of light trace seven threatened tree species. A WebGL sculpture reveals how each crown branches into a distinct shape."),il("bad-signal","BAD SIGNAL","/#bad-signal","A study of analogue video in motion. Shifting colour channels and unstable scan lines pull the edges of each letter out of alignment."),il("unform","UNFORM","/#unform","The Nature of Form follows a single material through three states. Liquid metal splits into fine strands, then draws tight across the twenty faces of an icosahedron."),il("collection","Private Collection","/","A 3D desk serves as the index to a body of work. Camera movement and simulated paper folds link each object to the project it holds.")],sl=[{src:vr+"westwood-06.jpg",title:"Silhouette",work:"Anglomania, FW 1993–94",maker:"Vivienne Westwood",date:"1993",note:"A fine gold chain gathers the heavy coat at the waist. As the hem swings open, the lining picks up the colour of the bag.",credit:"Photo: Condé Nast Archive"},{src:vr+"barbican.jpg",title:"Architecture",work:"Barbican Centre",maker:"Chamberlin, Powell and Bon",date:"1982",note:"From below, the projecting concrete terraces overlap. The sky appears in the gaps as a series of narrow, sharply angled planes.",credit:"The Barbican · Rich · CC BY 2.0 · Cropped"},{src:vr+"monet.jpg",title:"Colour",work:"Water Lilies",maker:"Claude Monet",date:"1906",note:"Short strokes of pink and green hold the lilies on the surface. Longer strokes carry the reflection of the sky down into the pond."},{src:vr+"hokusai.jpg",title:"Scale",work:"The Great Wave",maker:"Katsushika Hokusai",date:"c. 1830–32",note:"Mount Fuji fits beneath the curl of the wave. Its snowy slope echoes the smaller wave in front, confusing distance and scale."}],aw={src:vr+"phone.jpg",title:"Contact",note:"",link:"/#contact"};function Rt(r,e,t,n,i,s){return{print:r,x:e,y:t,width:n,height:i,angle:s*Math.PI/180}}const Pi=[[Rt({...Ra[0]},291,811,356,507,-11),Rt({...Ca[0]},823,777,360,516,8),Rt({...Is[0]},534,940,498,538,-5)],[Rt(Is[0],320,548,455,494,-5),Rt(Is[1],799,542,416,455,3),Rt(Is[2],317,1055,392,431,2),Rt(Is[3],790,1040,460,499,-3)],[Rt(Ca[0],325,572,406,610,-5),Rt(Ca[1],810,485,292,440,4),Rt(Ca[2],351,1090,283,434,2),Rt(Ca[3],788,1026,361,551,-7)],[Rt(Ra[0],303,582,334,493,-5),Rt(Ra[1],780,588,304,452,4),Rt(Ra[2],364,1084,301,464,5),Rt(Ra[3],754,1072,311,481,-4)],[Rt(sl[1],795,481,517,391,6),Rt(sl[0],298,581,382,604,-6),Rt(sl[3],328,1108,495,377,5),Rt(sl[2],778,975,456,470,-5)],[Rt(rl[0],320,551,501,407,-4),Rt(rl[1],818,535,437,367,5),Rt(rl[2],308,1030,446,373,3),Rt(rl[3],789,1013,503,380,-4)],[Rt(aw,553,675,866,718,-4)]],ci={hologram:{optics:[1,1,560,.86],coat:.34,rough:.29,base:.52,bump:46e-6,ior:1.48},silver:{optics:[9,.94,580,.91],coat:.36,rough:.27,base:.51,bump:48e-6,ior:1.48},sleeve:{optics:[1,.74,605,.74],coat:.38,rough:.33,base:.56,bump:58e-6,ior:1.47},pearl:{optics:[2,.3,560,.85],coat:.19,rough:.47,base:.64,bump:89e-6,ior:1.42},foil:{optics:[3,.83,570,.97],coat:.27,rough:.3,base:.51,bump:85e-6,ior:1.52},photo:{optics:[4,.58,547,.92],coat:.49,rough:.23,base:.47,bump:42e-6,ior:1.5},stock:{optics:[6,0,0,.45],coat:.02,rough:.75,base:.91,bump:22e-5,ior:1.37},varnish:{optics:[7,.39,574,.89],coat:.36,rough:.26,base:.69,bump:73e-6,ior:1.49},deboss:{optics:[8,0,0,.66],coat:.08,rough:.56,base:.83,bump:15e-5,ior:1.39},heavy:{optics:[4,.45,585,.58],coat:.24,rough:.39,base:.61,bump:95e-6,ior:1.45}};function Tf(r){switch(r.src.split("/").pop()){case"french.jpg":case"graduation.jpg":return ci.hologram;case"diamond-eyes.jpg":case"revolver.jpg":return ci.silver;case"alan.jpg":case"prey.jpg":return ci.sleeve;case"monet.jpg":case"stay.jpg":case"lumen.jpg":return ci.pearl;case"control.jpg":case"bad-signal.jpg":return ci.foil;case"fight.jpg":case"unform.jpg":return ci.varnish;case"collection.jpg":return ci.heavy;case"westwood-06.jpg":return ci.pearl;case"barbican.jpg":case"hokusai.jpg":return ci.stock;case"phone.jpg":return ci.deboss;default:return ci.photo}}const ow={"french-exit":{title:"Her and Her Friend",id:"4YhMaKfdp5MgcECm2YC7ve",share:"2a9006ec8cad4fc2"},revolver:{title:"Eleanor Rigby",id:"5GjPQ0eI7AgmOnADn1EO6Q",share:"259b8d84ca2a4ba5"},graduation:{title:"I Wonder",id:"7rbECVPkY5UODxoOUVKZnA",share:"aa2ca133879c4f36"},"diamond-eyes":{title:"Diamond Eyes",id:"6nmDEbjMZru5j55HIkX2yZ",share:"15e907d07d2547f8"}},lw={},Ip=lw?.VITE_SPOTIFY_WIDGET,Dp=Ip==="personal"||!Ip&&["localhost","127.0.0.1","[::1]"].includes(location.hostname);let Pa;function cw(){return Pa||(Pa=new Promise((r,e)=>{const t=document.createElement("script"),n=window.setTimeout(s,1e4);function i(){window.clearTimeout(n),t.onerror=null,delete window.onSpotifyIframeApiReady}function s(){i(),t.remove(),Pa=void 0,e(new Error("Spotify Embed unavailable"))}window.onSpotifyIframeApiReady=a=>{i(),r(a)},t.src="https://open.spotify.com/embed/iframe-api/v1",t.async=!0,t.onerror=s,document.head.append(t)}),Pa)}function Np(r){try{r.pause()}catch{}try{r.destroy()}catch{}}function uw(r,e){let t,n,i=0,s=0;function a(d=!1){const m=d?r.offsetHeight:0;i++,e(!1),window.clearTimeout(s),n&&Np(n),n=void 0,r.replaceChildren(),r.style.height=m?m+"px":"",r.hidden=!m,delete r.dataset.mode}function o(d=!1){t=void 0,a(d)}function l(d){o(),d&&(t=ow[d.key],c())}function c(){if(!Dp)return;const d=document.createElement("a");d.href="/private-collection/listening.html",d.textContent="Cookies & terms",r.append("Flip to play on Spotify. ",d),r.dataset.mode="notice",r.hidden=!1}function u(d){a();const m=document.createElement("a");m.href=d,m.textContent="Listen on Spotify",r.append(m),r.dataset.mode="link",r.hidden=!1}async function h(d,m){if(!t)return;if(a(),!d){c();return}const{id:_,share:g,title:p}=t,v="https://open.spotify.com/track/"+_;if(!Dp){u(v);return}const x=i,y=()=>x===i&&r.isConnected;function T(){y()&&u(v)}r.dataset.mode="loading",r.hidden=!1;const w=document.createElement("span");w.setAttribute("role","status"),w.textContent="Loading Spotify…",r.append(w);const A=performance.now();try{const M=await cw();if(!y())return;const b=document.createElement("div");r.replaceChildren(b),s=window.setTimeout(T,12e3),M.createController(b,{url:v+"?utm_source=generator&theme=0&si="+g,width:"100%",height:152},D=>{if(!y()){Np(D);return}n=D;const R=r.querySelector("iframe");R&&(R.title=p+" on Spotify",R.addEventListener("error",T,{once:!0})),D.addListener("playback_started",()=>{y()&&e(!0)}),D.addListener("playback_update",({data:N})=>{!y()||!N||(N.isPaused||N.duration>0&&N.position>=N.duration?e(!1):N.isPaused===!1&&!N.isBuffering&&e(!0))}),D.addListener("ready",()=>{if(!(!y()||r.dataset.mode!=="loading")&&(clearTimeout(s),r.dataset.mode="ready",!(!m||document.hidden||performance.now()-A>4500||navigator.userActivation?.isActive===!1)))try{Promise.resolve(D.play()).catch(()=>{})}catch{}})})}catch{T()}}const f=()=>{t&&u("https://open.spotify.com/track/"+t.id)};return window.addEventListener("pagehide",f),{select:l,setSide:h,stop:o,dispose(){window.removeEventListener("pagehide",f),o()}}}class Up{phase=0;last=0;speed=0;brake=320;advance(e,t){const n=this.spinning?Math.max(0,e-this.last):0;this.last=e;const i=t?n:Math.min(n,this.speed*this.brake),s=t?1:Math.max(0,this.speed-i/this.brake);return this.phase=(this.phase+i*(this.speed+s)/3600)%1,this.speed=s,this.phase}get spinning(){return this.speed>0}}const hw=`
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
`,wf=`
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
`;function Vg(r){return r.replace("#include <shadowmap_vertex>",rt.shadowmap_vertex.replace("shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias","shadowWorldNormal * (spotLightShadows[ i ].shadowNormalBias + .0055)"))}function fw(r,e){const t=new _e,n=new _t,i=new _t,s=new Sn({roughnessMap:r,bumpMap:r,clearcoat:.1,shadowSide:Yt});return s.customProgramCacheKey=()=>"pc001-press",s.onBeforeCompile=a=>{Object.assign(a.uniforms,{pcFlex:{value:t},pcFinish:{value:n},pcWindow:{value:i},pcFibre:{value:r},pcLamp:{value:e}}),a.vertexShader=`varying vec3 pcAxis;
`+Vg(a.vertexShader).replace("#include <project_vertex>",`
      #include <project_vertex>
      pcAxis=normalize(modelViewMatrix[0].xyz);
    `),a.fragmentShader=wf+`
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
      `)},{material:s,flex:t,load(a,o){const l=Tf(a);n.fromArray(l.optics),i.fromArray(o.userData.window),s.map=o,s.roughness=l.base,s.ior=l.ior,s.clearcoat=l.coat,s.clearcoatRoughness=l.rough,s.bumpScale=l.bump}}}const Gg=Math.max(...Pi.map(r=>r.length));class dh{count=0;data=Array.from({length:Gg*4},()=>new _t);add(e,t,n){const i=e.getTransform().inverse(),{width:s,height:a}=e.canvas,o=this.count++*4;this.data[o].set(i.a*s/t.width,-i.c*a/t.width,.5+(i.e+i.c*a)/t.width,Math.cos(Math.atan2(i.c,i.a))),this.data[o+1].set(-i.b*s/t.height,i.d*a/t.height,.5-(i.f+i.d*a)/t.height,Math.sin(Math.atan2(i.c,i.a))),this.data[o+2].fromArray(n),this.data[o+3].fromArray(Tf(t.print).optics)}}function dw(r,e,t){const n={value:0},i={value:new dh().data};r.onBeforeRender=()=>{const a=r.map?.userData.press;n.value=a?.count??0,a&&(i.value=a.data)};const s=r.onBeforeCompile;r.onBeforeCompile=(a,o)=>{s.call(r,a,o),a.vertexShader=Vg(a.vertexShader),Object.assign(a.uniforms,{pcCount:n,pcSlots:i,pcFibre:{value:e},pcLamp:{value:t}}),a.vertexShader=`varying vec3 pcUp;
`+a.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      pcUp=normalize(-modelViewMatrix[2].xyz);
    `),a.fragmentShader=`#define PC_SHEET
`+wf+`
      varying vec3 pcUp;
      uniform int pcCount;
      uniform vec4 pcSlots[${Gg*4}];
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
    `)}}function pw(r,e){const t=r.querySelector("canvas"),n=r.querySelector("img"),i=matchMedia("(prefers-reduced-motion: reduce)"),s=new lm,a=new ef,o=e.fibre.clone(),l=new Kt;l.colorSpace=Et;let c=new Up,u=null;const h={discAngle:{value:-1},pcFinish:{value:new _t},pcFibre:{value:o},pcWindow:{value:new _t},artwork:{value:l},orientation:{value:new st},pcLamp:{value:new L},dimensions:{value:new _e},reverseSide:{value:!1}},f=new Lt({uniforms:h,depthTest:!1,depthWrite:!1,blending:An,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`#define PC_INSPECT
`+wf+`
      varying vec2 coord;
      uniform sampler2D artwork;
      uniform mat3 orientation;
      uniform vec3 pcLamp;
      uniform vec2 dimensions;
      uniform bool reverseSide;
      ${hw}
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
    `}),d=new ri(2,2),m=new et(d,f);m.frustumCulled=!1,s.add(m);let _,g=0,p="",v=!1,x=0;const y={angle:0,velocity:0,target:0},T={...y},w={...y};function A(O,B,oe){const re=O.angle-O.target,ae=O.velocity+oe*re,se=Math.exp(-oe*B);return O.angle=O.target+(re+ae*B)*se,O.velocity=(O.velocity-oe*ae*B)*se,(i.matches||Math.abs(O.angle-O.target)<.014&&Math.abs(O.velocity)<.65)&&(O.angle=O.target,O.velocity=0),O.angle!==O.target||O.velocity!==0}function M(O){g=0;const B=x?Math.min(.12,(O-x)/1e3):1/60;x=O;const oe=r.closest(".returning")!==null;oe&&(y.target=T.target=0);const re=r.classList.contains("flipped");if(u){const P=c.advance(O,re&&!oe&&!i.matches);u.style.transform="rotate("+P+"turn)",h.discAngle.value=P*2*Math.PI}const ae=u&&!re&&c.spinning&&!oe&&!i.matches;w.target=re||ae?180:0;const se=A(y,B,oe?38:19),z=A(T,B,oe?38:19),Z=A(w,B,oe?33:19),pe=y.angle,j=T.angle,k=r.style;k.setProperty("--tilt-x",pe+"deg"),k.setProperty("--tilt-y",j+w.angle+"deg"),k.setProperty("--roll",-1.3+1.95*w.angle/180+"deg"),k.setProperty("--dx",j*.36+"px"),k.setProperty("--dy",-pe*.33+"px");const Q=u&&Z?r.offsetWidth*.53*Math.sin(w.angle*Math.PI/180):0;k.setProperty("--dz",Math.hypot(pe,j)*.42-Q+"px"),k.setProperty("--shadow-x",5-j*.68+"px"),k.setProperty("--shadow-y",19+pe*.61+"px"),se||z||Z||c.spinning?g=requestAnimationFrame(M):x=0;const Y=r.offsetWidth,Me=r.offsetHeight+46;if(!Y||!n.complete||!n.naturalWidth||v)return;if(!_){const P=t.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0});if(!P){v=!0;return}_=new Om({canvas:t,context:P,alpha:!0}),_.setClearColor(0,0)}const Se=Math.min(1.5,devicePixelRatio,880/Math.max(Y,Me)),de=Math.round(Y*Se),me=Math.round(Me*Se);(t.width!==de||t.height!==me)&&_.setSize(de,me,!1),p!==n.currentSrc&&(l.dispose(),l.image=n,l.needsUpdate=!0,p=n.currentSrc);const Ce=new DOMMatrix(getComputedStyle(r).transform);h.orientation.value.set(Ce.m11,-Ce.m21,Ce.m31,-Ce.m12,Ce.m22,-Ce.m32,Ce.m13,-Ce.m23,Ce.m33);const{lamp:le}=e.directions();h.pcLamp.value.copy(le),h.dimensions.value.set(Me/Y,1500/Y),h.reverseSide.value=Ce.m33<0;const ue=Math.min(n.clientWidth/n.naturalWidth,n.clientHeight/n.naturalHeight),he=(Y-n.naturalWidth*ue)/2,be=(n.clientHeight-n.naturalHeight*ue)/2;h.pcWindow.value.set(he/Y,(36+be)/Me,1-he/Y,1-(10+be)/Me),t.style.transform="translateZ("+(Ce.m33<0?"-1.72":"1.72")+"px)",_.render(s,a)}function b(){g||(g=requestAnimationFrame(M))}function D(O,B,oe=!1){y.target=O,T.target=B,oe&&(y.angle=O,T.angle=B,y.velocity=T.velocity=0),b()}const R=r.closest("dialog");function N(O){if(i.matches||O.pointerType!=="mouse"||!R.open||R.classList.contains("returning"))return;const B=O.clientX-r.offsetLeft-r.offsetWidth/2,oe=O.clientY-r.offsetTop-(r.offsetHeight+46)/2;D(-15*Math.tanh(oe/(innerHeight*.28)),19*Math.tanh(B/(innerWidth*.24)))}const U=()=>{R.open&&D(0,0)};window.addEventListener("pointermove",N,{passive:!0}),window.addEventListener("blur",U),document.documentElement.addEventListener("pointerleave",U);const H=new ResizeObserver(()=>{r.offsetWidth&&b()});H.observe(r);function V(){cancelAnimationFrame(g),g=x=0;for(const O of[y,T,w])O.angle=O.target=O.velocity=0}return{select(O){u=r.querySelector(".vinyl"),c=new Up,h.discAngle.value=u?0:-1,w.angle=w.target=w.velocity=0,h.pcFinish.value.fromArray(Tf(O).optics),D(0,0)},refresh:b,stop:V,tilt:D,dispose(){V(),window.removeEventListener("pointermove",N),window.removeEventListener("blur",U),document.documentElement.removeEventListener("pointerleave",U),H.disconnect(),d.dispose(),f.dispose(),o.dispose(),l.dispose(),_?.dispose()}}}function mw(r,e,t,n,i,s,a,o,l,c){const u=document.createElement("section");u.className="archive-controls",u.id="archive",u.hidden=!0,u.setAttribute("role","dialog"),u.setAttribute("aria-label","About"),u.innerHTML=`
    <article class="archive-transcript" id="archive-transcript" tabindex="-1"></article>
    <nav class="archive-navigation" aria-label="Dossier navigation">
      <div class="archive-folio">
        <button type="button" class="archive-prev" aria-label="Previous document">${qn("left")}</button>
        <output class="archive-page" aria-live="polite"></output>
        <button type="button" class="archive-next" aria-label="Next document">${qn("right")}</button>
      </div>
      <button type="button" class="archive-reset" aria-label="Reset print layout" title="Reset print layout">${qn("reset")}</button>
      <button type="button" class="archive-read" aria-controls="archive-transcript" aria-expanded="false">${qn("read")}<span>Reading view</span></button>
      <button type="button" class="archive-close">${qn("close")}<span>Close file</span></button>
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
        <button class="print-prev" aria-label="Previous print">${qn("left")}</button>
        <button class="print-flip">Flip</button>
        <span class="print-actions"></span>
        <button class="print-return">${qn("return")}<span>Put back</span></button>
        <button class="print-next" aria-label="Next print">${qn("right")}</button>
      </nav>
    </dialog>`,r.append(u);const h=u.querySelector("article"),f=u.querySelector(".archive-prev"),d=u.querySelector(".archive-next"),m=u.querySelector(".archive-read"),_=u.querySelector(".archive-close"),g=u.querySelector("output"),p=u.querySelector("dialog"),v=p.querySelector(".print-object"),x=v.querySelector(".print-back"),y=v.querySelector("img"),T=p.querySelector(".print-actions"),w=p.querySelector(".print-flip"),A=pw(v,s),M=uw(p.querySelector(".record-player"),c);u.querySelector(".archive-reset").onclick=i;let b=0,D=0,R,N=!1;function U(){if(!R)return;const{pointer:j,dragged:k}=R;R=void 0,v.hasPointerCapture(j)&&v.releasePointerCapture(j),k&&A.tilt(0,0)}const H=(j,k)=>{const Q=document.createElement(j);return Q.textContent=k,Q};function V(j){h.tabIndex=j?0:-1;for(const k of h.querySelectorAll("button,a"))k.tabIndex=j?0:-1}function O(j){u.classList.toggle("is-reading",j),m.setAttribute("aria-expanded",String(j)),m.innerHTML=j?qn("folder")+"<span>Back to dossier</span>":qn("read")+"<span>Reading view</span>",V(j),j?h.focus({preventScroll:!0}):h.contains(document.activeElement)&&m.focus({preventScroll:!0})}function B(j){v.classList.toggle("flipped",j),A.refresh(),w.innerHTML=qn("flip")+(j?"Front":"Flip"),w.setAttribute("aria-pressed",String(j))}function oe(j){if(p.classList.contains("returning"))return;const k=!v.classList.contains("flipped");B(k),M.setSide(k,j.isTrusted),n()}const re=matchMedia("(prefers-reduced-motion: reduce)");let ae;function se(j){const k=ae?.playState==="running"?getComputedStyle(v):null,Q=k?{translate:k.translate,scale:k.scale,rotate:k.rotate}:null;if(ae?.cancel(),ae=void 0,re.matches||u.classList.contains("is-reading"))return;const Y=a(D);if(!Y||Y.x<0||Y.x>innerWidth)return;const Me=Y.x-(v.offsetLeft+v.offsetWidth/2),Se=Y.y-(v.offsetTop+v.offsetHeight/2+23),de=Y.width/v.offsetWidth,me={translate:Me+"px "+Se+"px",scale:de+" "+Y.height/(v.offsetHeight+46),rotate:Y.angle+1.3*Math.PI/180+"rad"},Ce={translate:"0px 0px",scale:"1",rotate:"0rad"};return ae=v.animate(j?[Q??Ce,me]:[me,Ce],{fill:j?"forwards":"none",duration:j?315:340,easing:j?"cubic-bezier(.45,0,.3,1)":"cubic-bezier(.2,.72,.24,1)"}),ae}function z(){if(!p.open||p.classList.contains("returning"))return;U(),p.classList.add("returning"),v.classList.remove("flipped"),A.refresh(),M.stop(!0);const j=se(!0);j?j.onfinish=()=>p.close():p.close()}function Z(j){if(p.open&&p.classList.contains("returning"))return;const k=Pi[b];D=(j+k.length)%k.length;const{print:Q,width:Y,height:Me}=k[D];if(Q.link==="/#contact"){l();return}const Se=!p.open;if(U(),p.classList.remove("returning"),v.classList.remove("flipped"),w.setAttribute("aria-pressed","false"),v.style.setProperty("--ratio",String((Y-18)/(Me-57))),y.onload=()=>{const de=y.naturalWidth/y.naturalHeight;v.style.setProperty("--ratio",String(Math.max(.61,Math.min(1.6,de)))),A.refresh()},w.innerHTML=qn("flip")+"Flip",y.src=Q.src,y.alt=Q.artist?Q.title+" by "+Q.artist:[Q.title,Q.credit].filter(Boolean).join(". "),v.querySelector(".print-artist").textContent=Q.artist??"",v.querySelector("#print-name").textContent=Q.title,p.classList.toggle("record-open",!!Q.record),x.replaceChildren(),Q.record){const de=document.createElement("span");de.className="vinyl",de.setAttribute("aria-hidden","true"),de.style.setProperty("--label-ink",Q.record.ink),de.style.setProperty("--label-art",'url("'+Q.src+'")'),de.dataset.album=Q.record.key,x.append(de)}else{const me=[["category",["","MUSIC","CINEMA","GAMES","STUDIO NOTES","SELECTED WORKS"][b]||(Q.src.endsWith("/drive.jpg")?"CINEMA":"GAMES")],["heading",Q.work??Q.title],["reference",[Q.maker,Q.date].filter(Boolean).join(" — ")],["note",Q.note]];for(const[le,ue]of me){if(!ue)continue;const he=H("span",ue);he.className="print-"+le,x.append(he)}const Ce=document.createElement("span");Ce.className="print-footer",Ce.append(H("span","PRIVATE COLLECTION"),H("span","LOBZIK")),x.append(Ce)}if(p.classList.toggle("single",k.length===1),T.replaceChildren(),Q.link?.startsWith("/")){const de=Q.link.replace("/#","/"),me=document.createElement("a");me.href="/private-collection/"+Q.link.slice(1),me.textContent=de==="/"?"Back to desk":"Open project",de!=="/"&&ll(de),me.onclick=Ce=>{Ce.preventDefault(),de==="/"?e():cl(de)},T.append(me)}Q.note?p.setAttribute("aria-description",Q.note):p.removeAttribute("aria-description"),M.select(Q.record),p.open||p.showModal(),u.classList.contains("is-reading")||o(D),A.select(Q),Se&&se(!1),n()}f.onclick=()=>t(-1),d.onclick=()=>t(1),_.onclick=e,m.onclick=()=>O(!u.classList.contains("is-reading")),w.onclick=oe,v.onclick=j=>{N&&j.detail!==0||oe(j)},v.onpointerdown=j=>{R||p.classList.contains("returning")||(N=!1,!(j.pointerType!=="touch"||!j.isPrimary)&&(R={pointer:j.pointerId,x:j.clientX,y:j.clientY,dragged:!1},v.setPointerCapture(j.pointerId)))},v.onpointermove=j=>{if(R?.pointer!==j.pointerId)return;const k=j.clientX-R.x,Q=j.clientY-R.y;if(!R.dragged&&Math.hypot(k,Q)<7)return;R.dragged=!0,N=!0;const Y=-65*Math.tanh(Q/(v.offsetHeight*.5)),Me=78*Math.tanh(k/(v.offsetWidth*.5));A.tilt(Y,Me,!0)};function pe(j){R?.pointer===j.pointerId&&U()}return v.onpointerup=pe,v.onpointercancel=pe,v.onlostpointercapture=pe,p.querySelector(".print-prev").onclick=()=>Z(D-1),p.querySelector(".print-next").onclick=()=>Z(D+1),p.querySelector(".print-return").onclick=z,p.oncancel=j=>{j.preventDefault(),z()},p.onclick=j=>{j.target===p&&z()},p.onclose=()=>{p.open||(U(),o(-1),ae?.cancel(),p.classList.remove("returning"),M.stop(),A.stop(),n("drop"))},p.onkeydown=j=>{if(j.stopPropagation(),j.key==="ArrowRight"||j.key==="ArrowLeft"){j.preventDefault();const k=j.key==="ArrowRight"?1:-1;p.classList.contains("returning")?(ae?.cancel(),p.close(),t(k)):Z(D+k)}},u.addEventListener("keydown",j=>{if(j.key!=="Tab"||p.open)return;const k=[...u.querySelectorAll("article,article a,article button,.archive-navigation button:enabled")].filter(Me=>Me.tabIndex>=0),Q=k[0],Y=k.at(-1);j.shiftKey&&document.activeElement===Q?(j.preventDefault(),Y?.focus()):!j.shiftKey&&document.activeElement===Y&&(j.preventDefault(),Q?.focus())}),{inspect:Z,snapshot(){if(!p.open||v.classList.contains("flipped")||re.matches)return;const j=y.getBoundingClientRect(),k=y.cloneNode();return k.className="project-print",k.alt="",r.append(k),{photo:k,bounds:j}},dispose(){U(),M.dispose(),A.dispose()},get busy(){return p.open||u.classList.contains("is-reading")},show(){O(!1),u.hidden=!1,_.focus({preventScroll:!0})},hide(){U(),M.stop(),ae?.cancel(),o(-1),p.close(),u.hidden=!0,O(!1)},document(j){b=j;const k=hn[b],Q=H("h1",k.headline),Y=H("p","PC–001 / "+k.code+"  ·  "+k.title);Y.className="archive-transcript-code",h.replaceChildren(Y,Q,...k.paragraphs.map(Se=>H("p",Se)));const Me=document.createElement("div");Me.className="archive-gallery",Pi[b].forEach(({print:Se},de)=>{const me=document.createElement("button"),Ce=document.createElement("img");Ce.loading="lazy",Ce.decoding="async",Ce.src=Se.src,Ce.alt="",me.append(Ce,Se.title),Se.artist&&me.append(H("small",Se.artist+" · "+Se.year)),me.onclick=()=>Z(de),Me.append(me)}),h.append(Me),Me.classList.toggle("contact-print",b===6);for(const Se of k.groups){const de=document.createElement("section");if(de.append(H("h2",Se.heading)),Se.items.length){const me=document.createElement("ul");me.append(...Se.items.map(Ce=>H("li",Ce))),de.append(me)}de.append(...Se.paragraphs.map(me=>H("p",me))),h.append(de)}V(u.classList.contains("is-reading")),h.scrollTop=0,g.value=k.code+" / "+String(hn.length).padStart(2,"0"),g.setAttribute("aria-label",k.title),(b===0&&document.activeElement===f||b===hn.length-1&&document.activeElement===d)&&m.focus({preventScroll:!0}),f.disabled=b===0,d.disabled=b===hn.length-1}}}const Ka=52e-5,os=Math.PI+.06,Nl=Math.cos(os),Ef=Math.sin(os),rs=r=>.00275+Ka*r,gw=(r,e)=>Ka+rs(r)*(1-1/Nl)+e*Ef/Nl,ph=r=>os*rs(r),_w=(r,e)=>Nl*(e-rs(r)*os)+rs(r)*Ef,vw=(r,e)=>rs(r)*os+(e-rs(r)*Ef)/Nl;function xw(r,e,t){return Float64Array.from({length:e+t+1},(n,i)=>i<=e?.02*i/e:.02+(r-.02)*(i-e)/t)}function yw(r,e,t,n,i,s,a=0){const o=e.length,l=e[o-1],c=rs(i),u=Math.sin(s*Math.PI),h=os*s,f=.18+.64*(1-s);for(let d=0;d<=t;d++){const m=d/t,_=(m-.5)*n;let g=0,p=0;for(let v=0;v<o;v++){if(v){const y=e[v]-e[v-1],T=e[v]-y*.5,w=T/l,A=.32*Math.tanh((w-f)*4.3),M=(.5-s)*.64*w*w,b=(m-.5)*.135*w,D=a*(.35+.65*w)*Math.sin(3.8*w+.7*m),R=Math.min(T/c,h+u*(A+M+b+D));g+=y*Math.cos(R),p+=y*Math.sin(R)}const x=3*(d*o+v);r[x]=g,r[x+1]=p,r[x+2]=_}}}function ql(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d",{alpha:!1})}function jl(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function Mw(){const r=ql(512,512),e=jl(36),t=r.createImageData(512,512);for(let n=0;n<512;n++){const i=(e()-.5)*122;for(let s=0;s<512;s++){const a=(n*512+s)*4,o=e()-.5;t.data[a]=128+o*74,t.data[a+1]=222+o*41+(e()-.5)*27,t.data[a+2]=128+i+o*41,t.data[a+3]=255}}r.putImageData(t,0,0);for(let n=0;n<6300;n++){const i=e()*512,s=e()*512,a=e()*6.28,o=1+e()*7;r.lineWidth=.4+e()*.9,r.strokeStyle=e()<.5?"#e7f58870":"#407c6360",r.beginPath(),r.moveTo(i,s),r.quadraticCurveTo(i+Math.cos(a+.36)*o*.48,s+Math.sin(a+.36)*o*.48,i+o*Math.cos(a),s+o*Math.sin(a)),r.stroke()}return r.canvas}function Sw(r){const e=r.getContext("2d"),t=r.width,n=r.height,i=jl(45);e.imageSmoothingQuality="high";for(const s of[13,43,186]){const a=ql(s,Math.round(s*1.31));for(let o=0;o<a.canvas.height;o++)for(let l=0;l<s;l++)a.fillStyle=i()<.52?"#4d351e":"#d7c498",a.fillRect(l,o,1,1);e.globalAlpha=.039,e.drawImage(a.canvas,0,0,t,n)}e.globalAlpha=1;for(let s=0;s<21e3;s++){const a=i()*t,o=i()*n,l=i()*Math.PI,c=1+i()**2*14;e.lineWidth=.45+i()*.9,e.strokeStyle=i()<.56?"#5c412a36":"#e2cb9e48",e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l-.4)*c*.6,o+Math.sin(l-.4)*c*.6,a+Math.cos(l)*c,o+Math.sin(l)*c),e.stroke()}for(let s=0;s<3e3;s++){const a=i()**3*12;e.fillStyle=i()<.82?"#dfc99e4a":"#5b40262a",s%2?e.fillRect(s%4===1?a:t-a,i()*n,1.3,1+i()*6):e.fillRect(i()*t,s%4===0?a:n-a,1+i()*6,1.3)}return r}function bw(){const r=ql(192,1024),e=jl(53);r.fillStyle="#75543c",r.fillRect(0,0,192,1024);for(let t=0;t<192;t+=4){r.fillStyle=e()<.5?"#62422f":"#835f43",r.fillRect(t,0,2,1024);for(let n=0;n<1024;n+=4){const i=(t+n)%8===0;r.fillStyle=e()<.45?"#a5805d":"#967152",r.fillRect(t,n,i?2:4,i?4:2),r.fillStyle="#3e291e99",r.fillRect(t+2,n+2,2,2)}}for(const t of[8,17,172,181])r.fillStyle="#38251dc0",r.fillRect(t,0,3,1024),r.fillStyle="#c19b6888",r.fillRect(t+3,0,2,1024);return r.canvas}function Tw(){const r=ql(256,128),e=jl(98);r.fillStyle="#80cd91",r.fillRect(0,0,256,128);for(let t=0;t<1200;t++){const n=e()*256,i=e()*128;r.strokeStyle=e()<.53?"#38576273":"#dbfcee8c",r.lineWidth=.2+e()*.9,r.beginPath(),r.moveTo(n,i),r.lineTo(n+1+45*e(),i+(e()-.5)*3),r.stroke()}return r.canvas}function ww(r,e){const t=[];function n(m,_=!1){const g=new Er(m);return _&&(g.colorSpace=Et),g.anisotropy=Math.min(e,8),t.push(g),g}const i=n(Mw()),s=n(i.image);s.wrapS=s.wrapT=Ki,s.repeat.set(2,2.7);const a=n(Tw()),o=n(bw(),!0),l=n(Sw(r),!0),c=new At({map:l,roughness:.99,roughnessMap:s,bumpMap:s,bumpScale:.00125,envMapIntensity:.12});c.customProgramCacheKey=()=>"pressed-board",c.onBeforeCompile=m=>{m.vertexShader=`varying float pcLining;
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
    `)};const u=new At({color:11966832,roughness:.94,bumpMap:i,bumpScale:43e-5});u.customProgramCacheKey=()=>"board-plies",u.onBeforeCompile=m=>{m.vertexShader=`varying float pcPly;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      pcPly=position.y;
    `),m.fragmentShader=`varying float pcPly;
`+m.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float lines=pcPly*1900.;
      float layers=cos(6.283*lines)*(1.-smoothstep(.27,.75,fwidth(lines)));
      diffuseColor.rgb*=.87+.15*layers;
    `)};const h=new At({map:o,roughness:.91,bumpMap:o,bumpScale:.0013,side:Yt,envMapIntensity:.11}),f=new Sn({color:12761509,metalness:.82,roughness:.5,roughnessMap:a,bumpMap:a,bumpScale:36e-6,envMapIntensity:.39}),d=new At({color:14273966,roughness:.92,bumpMap:i,bumpScale:18e-5,side:Yt});return{maps:t,grain:s,fibre:i,cardboard:c,edge:u,bookcloth:h,nickel:f,stock:d}}function Ew(r,e,t,n){const s=new ri(1,1,34,1),a=new et(s,e);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,r.add(a);let o=-1;return l=>{if(o===l)return;o=l;const c=Math.cos(l),u=Math.sin(l),h=s.attributes.position;for(let f=0;f<=34;f++){const d=f/34,m=1-d,_=m*m*m*-7e-4+3*m*m*d*-.002+3*m*d*d*(-.004*c+.001*u)+d*d*d*(.018*c+.001*u),g=39e-5*(Math.exp(-((d-.12)**2)*1350)+Math.exp(-((d-.88)**2)*1350)),p=m*m*m*.0108+3*m*m*d*(t-.001)+3*m*d*d*(t-.004*u-.001*c)+d*d*d*(t+.018*u-.001*c)-g;h.setXYZ(f,_,p,-n/2),h.setXYZ(f+34+1,_,p,n/2)}h.needsUpdate=!0,s.computeVertexNormals()}}function Aw(r,e,t,n){const i=new At({map:r,side:t,roughness:.96,roughnessMap:e,bumpMap:e,bumpScale:25e-5});return i.customProgramCacheKey=()=>"letterpress-"+n+"-"+t,i.onBeforeCompile=s=>{n==="leaf"&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed+=normal*${t===sn?"-0.000115":"0.000115"};
    `)),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float pcInk=${n==="cover"?"1.-smoothstep(.045,.28,diffuseColor.g)":n==="slip"?"smoothstep(.46,.79,diffuseColor.g)*step(.61,vMapUv.y)*step(vMapUv.y,.73)":"smoothstep(.11,.33,diffuseColor.r-diffuseColor.g)"};
      roughnessFactor=mix(roughnessFactor,.41,pcInk);
      float seam=1.-smoothstep(0.,.068,${t===sn?"1.-vMapUv.x":"vMapUv.x"});
      diffuseColor.rgb*=1.-seam*${n==="leaf"?".16":".0"};
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(dFdx(pcInk),dFdy(pcInk),0.)*${n==="cover"?".18":".095"});
    `)},i}function Fp(r){return Pi[r].map(({x:e,y:t,angle:n},i)=>({slot:i,x:e/1120,y:t/1470,angle:n}))}function Cw(){const r=Pi.map((e,t)=>Fp(t));return{entries(e){return r[e]},update(e,t){r[e]=t},reset(e){r[e]=Fp(e)}}}const Mt="#1c1c19",wt="#b32d1d",_n="#f3efdf",Hg="#777369",Op='"Helvetica Neue",Arial,sans-serif',Rw='Georgia,"Times New Roman",serif',Pw='"Collection Mono",monospace',Lw={title:Op,body:Op,book:Rw,index:Pw};function rn(r,e,t,n,i,s=Mt){r.fillStyle=s,r.fillRect(e,t,n,i)}function Qe(r,e,t,n,i,s="body",a=Mt,o=1/0,l=!1){r.save(),r.font=(s==="title"?"700 ":s==="index"?"600 ":"400 ")+i+"px "+Lw[s],r.letterSpacing=i*{title:-.053,body:-.022,book:-.025,index:0}[s]+"px",r.fontKerning="normal",r.fillStyle=a,r.translate(t,n);const c=r.measureText(e).width;c>o&&r.scale(o/c,1),r.fillText(e,l?-c:0,0),r.restore()}function Za(r,e,t,n,i,s,a="body",o=Mt,l=1/0){e.forEach((c,u)=>Qe(r,c,t,n+s*u,i,a,o,l))}function Af(r,e,t,n,i,s=wt){r.save(),r.translate(e,t),r.scale(n/1e3,i/240),r.fillStyle=s;const a=["M0 3H62V185H145V237H0Z","M141 120Q141 0 236 0Q331 0 331 120Q331 240 236 240Q141 240 141 120Z M205 120C205 175 209 193 236 193C262 193 267 175 267 120C267 65 262 47 236 47C209 47 205 65 205 120Z","M340 3H438Q516 3 516 63Q516 101 482 113Q524 124 524 168Q524 237 445 237H340Z M402 48V94H427Q455 94 455 71Q455 48 428 48Z M402 138V192H431Q461 192 461 165Q461 138 431 138Z","M532 3H707V48L605 186H707V237H526V192L628 54H532Z","M717 3H779V237H717Z","M793 3H855V96L921 3H994L912 109L1000 237H923L872 157L855 179V237H793Z"];for(const o of a)r.fill(new Path2D(o),"evenodd");r.restore()}function Xr(r,e,t,n,i,s,a,o=.5,l=.5,c=1){const u=sw[t],h=e.get(u?"studies":t)??e.get("/private-collection/assets/dossier/"+t+".jpg");if(!h)return;const f=h.naturalWidth/(u?2:1),d=h.naturalHeight/(u?2:1),m=Math.min((f-6)/s,(d-6)/a)/c,_=(u?.x??0)*f+3+(f-6-s*m)*o,g=(u?.y??0)*d+3+(d-6-a*m)*l;r.drawImage(h,_,g,s*m,a*m,n,i,s,a)}const mh=461,gh=89;function Iw(r,e){if(r<.05||r>.95)return-1;const t=1+Math.floor((e*1050-mh)/gh);return t>0&&t<hn.length?t:-1}function Dw(r,e){rn(r,0,0,800,412,Mt),Xr(r,e,"lumen",0,0,800,283,.5,.38,1.17),rn(r,0,398,800,14,wt),Qe(r,"Private Collection",41,371,77,"title",_n,676),Qe(r,"Index",749,363,29,"body",_n,81,!0);for(let t=1;t<hn.length;t++){const n=mh+(t-1)*gh;rn(r,48,n,704,t===1?3:1.6,t===1?Mt:Hg),Qe(r,hn[t].code,48,n+56,29,"index",wt),Qe(r,hn[t].title,166,n+60,50,"body",t===hn.length-1?wt:Mt),Qe(r,"→",751,n+58,51,"body",wt,76,!0)}rn(r,48,mh+6*gh,704,3)}function Nw(r,e,t){switch(t+1){case 0:Dw(r,e);break;case 1:{Xr(r,e,"record",0,0,800,1050,.43,.48,1.08),r.save(),r.translate(314,712),r.rotate(-.085);const n=(i,s,a=0)=>{r.beginPath(),r.arc(0,0,i,0,Math.PI*2),a?(r.lineWidth=a,r.strokeStyle=s,r.stroke()):(r.fillStyle=s,r.fill())};n(257,"#110e0c65"),n(251,_n),n(239,wt,2.4),n(232,wt,1.3),Qe(r,"On repeat",-163,-69,76,"title",Mt,326),rn(r,-192,-41,384,2,Mt),Qe(r,"33⅓",-190,10,26,"index",wt),Qe(r,"RPM",191,10,26,"index",wt,76,!0),n(21,Mt,1.4),n(12,Mt),rn(r,-192,38,384,2,Mt),Is.forEach(({artist:i,year:s},a)=>{const o=77+35*a;Qe(r,i,-128,o,32,"body",Mt,177),Qe(r,String(s),128,o,25,"index",wt,70,!0)}),r.restore();break}case 2:{rn(r,0,0,800,1050,Mt),Qe(r,"Cinema",52,69,34,"body",_n),Qe(r,"03",748,69,29,"index",_n,60,!0),Xr(r,e,"road",49,109,702,314,.65,.73,1.12),Xr(r,e,"road",49,440,702,241,.7,.68,2.1),Qe(r,"Twin Peaks",45,792,97,"book",_n),Za(r,["A stretch of road can feel like a warning.","Take away the sound and the same shot","tells a different story."],52,872,35,44,"body",_n,692);break}case 3:{Xr(r,e,"tree",0,0,800,775,.54,.56),rn(r,0,775,800,11,wt),Qe(r,"Distance",42,893,97,"title"),Za(r,["How far would you walk","to see what’s over the hill?"],317,951,37,41,"book",Mt,435);break}case 4:{Xr(r,e,"runway",0,0,532,793,.5,.5),r.save(),r.translate(567,48),r.rotate(Math.PI/2),Qe(r,"Vivienne Westwood",0,0,96,"book",wt,683),Qe(r,"ANGLOMANIA    /    FW 1993–94",4,-134,31,"index",Mt,665),r.restore(),rn(r,43,842,711,3),Qe(r,"Paris",44,927,67,"title"),Qe(r,"Runway  /  Look 04",748,923,32,"index",wt,427,!0),Qe(r,"Photo: Condé Nast Archive",47,994,30,"body",Mt,695);break}case 5:{Qe(r,"UNFORM",37,177,177,"title",Mt,718),Xr(r,e,"casting",0,229,800,625,.5,.5),Qe(r,"The Nature of Form",45,936,47,"book"),Qe(r,"2026",750,936,31,"body",wt,227,!0);break}case 6:rn(r,0,0,800,1050,wt),Qe(r,"Private Collection",50,85,40,"title",_n),rn(r,50,113,700,2,_n),Za(r,["The execution","of an idea must","live up to its","ambition."],44,334,101,105,"book",_n,705),Af(r,50,887,323,89,_n),Qe(r,"07",747,975,34,"index",_n,80,!0)}}function Gr(r,e,t){const n=hn[e].code;rn(r,1063,40+e*195,57,104,wt),r.save(),r.translate(1079,62+e*195),r.rotate(Math.PI/2),Qe(r,n,0,0,34,"index",_n),r.restore(),rn(r,60,1349,984,2,Hg),Qe(r,t,60,1415,36,"body",Mt,712),e>0&&e<6&&Af(r,910,1380,134,37,Mt)}function Uw(r,e){switch(e){case 0:{Af(r,55,61,980,301),rn(r,60,399,976,3),Qe(r,"Creative Developer, Designer & Digital Artist",59,468,49,"body",Mt,977),Za(r,["I build websites you can explore like a room."],60,1302,52,55,"book",Mt,978),Gr(r,e,"Move a print or tap to explore");break}case 1:{Qe(r,"Records",53,206,191,"title",Mt,742),r.save(),r.lineWidth=7,r.strokeStyle=wt;for(const t of[870,952])r.beginPath(),r.arc(t,139,67,0,Math.PI*2),r.stroke();r.restore(),rn(r,60,246,984,4),Gr(r,e,"Tap a sleeve · Flip for Spotify");break}case 2:{Qe(r,"After dark",50,211,198,"book",Mt,787),Qe(r,"Cinema",1040,206,39,"body",wt,175,!0),Gr(r,e,"Film posters");break}case 3:{Qe(r,"Game",53,172,174,"title"),Qe(r,"worlds",324,303,174,"title",wt),Gr(r,e,"Spaces you can play through");break}case 4:{Qe(r,"Studio",55,186,159,"title"),Qe(r,"notes",541,183,166,"book",wt,450),Gr(r,e,"Silhouette, architecture, scale and colour");break}case 5:{Qe(r,"Selected works",51,195,153,"title",Mt,985),rn(r,60,243,984,4),Gr(r,e,"Choose a print to visit the work");break}case 6:Qe(r,"Get in touch",49,205,186,"title",Mt,987),Za(r,["I’m open to commercial projects","and experimental collaborations."],62,1197,56,65,"book",Mt,975),Gr(r,e,"GitHub, Gmail & Telegram")}}function Fw(r,e){const{width:t,height:n,print:i}=e,s=i.title;if(i.link==="/#contact"){rn(r,0,n-127,t,127,wt),Qe(r,"Contact",29,n-32,78,"title",_n),Qe(r,"→",t-26,n-28,96,"body",_n,132,!0);return}const a={LUMEN:"Interactive atlas","BAD SIGNAL":"Type lab",UNFORM:"The Nature of Form","Private Collection":"Spatial portfolio"};a[s]?(Qe(r,s,15,n-48,37,"title",Mt,t-85),Qe(r,a[s],15,n-14,29,"body",wt,t-70),Qe(r,"↗",t-18,n-36,47,"body",wt,52,!0)):i.record?(Qe(r,s,13,n-14,29,"title",Mt,t*.47),Qe(r,i.artist,t-45,n-14,26,"body",wt,t*.35,!0),Qe(r,"▶",t-13,n-14,22,"body",wt,30,!0)):Qe(r,s,13,n-14,27,"body",Mt,t-26)}const Ow="#191916",Bw="#8b8374",kw="#7d382d",_h=1120,vh=1470;function zw(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Cf(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d",{alpha:!1})}function Yl(r,e,t,n,i=!1){const s=Cf(r,e),a=zw(n),o=s.createImageData(r,e);for(let l=0;l<e;l++)for(let c=0;c<r;c++){const u=Math.min(c,l,r-c-1,e-l-1),h=Math.max(0,1-u/(i?15:7))*(i?14:-14),f=(a()-.5)*(i?21:10)+Math.sin(c*.024+l*.08)*1.4,d=(l*r+c)*4;for(let m=0;m<3;m++)o.data[d+m]=t[m]+f+h;o.data[d+3]=255}s.putImageData(o,0,0),s.strokeStyle=i?"#392c201d":"#54463011",s.lineWidth=.75,s.beginPath();for(let l=0;l<(i?6e3:1600);l++){const c=a()*r,u=a()*e;s.moveTo(c,u),s.lineTo(c+(a()-.5)*8,u+1+a()*4)}return s.stroke(),s}function Yc(r,e,t,n,i=Bw){r.fillStyle=i,r.fillRect(e,t,n,1.4)}function La(r,e,t,n,i,s="mono",a=Ow){r.fillStyle=a,r.font=s==="mono"?"600 "+i+'px "Collection Mono", monospace':s==="serif"?i+"px Georgia, serif":(s==="display"?"600 ":"400 ")+i+'px "Helvetica Neue",Arial,sans-serif',r.fontKerning="normal",r.letterSpacing=s==="display"?-i*.036+"px":"0px",r.fillText(e,t,n)}function Vw(r,e){const t=Cf(r.width*2,r.height*2);t.scale(2,2),t.fillStyle="#fffbef",t.fillRect(0,0,r.width,r.height);const n=e.get(r.print.src),i=r.width-18,s=r.print.link,o=s?.startsWith("/")&&s!=="/#contact"&&n?Math.round(i*n.height/n.width):r.height-(s==="/#contact"?136:57);if(n){const l=Math.min(n.width/i,n.height/o);r.print.src.includes("/dossier/")&&!r.print.src.includes("covers/")&&!r.print.src.includes("monet")&&(t.filter="brightness(1.05)"),t.drawImage(n,(n.width-i*l)/2,(n.height-o*l)/2,i*l,o*l,9,9,i,o),t.filter="none"}return Fw(t,r),{image:t.canvas,window:[9/r.width,1-(9+o)/r.height,1-9/r.width,1-9/r.height]}}function Kc(r,e){const t=[[245,241,222],[240,240,230],[249,239,214],[243,240,226],[236,241,229],[247,241,222],[249,241,224]][r],n=Cf(_h,vh);return n.drawImage(e,0,0),n.globalCompositeOperation="multiply",n.fillStyle="rgb("+t.join(",")+")",n.fillRect(0,0,_h,vh),n.globalCompositeOperation="source-over",Uw(n,r),n}function al(r,e){const t=Yl(800,1050,[240,235,215],78+r);return Nw(t,e,r),t}function Gw(){const r=Yl(960,600,[218,203,170],5);return Yc(r,51,46,858),La(r,Aa[0],50,108,33),La(r,Aa[1],47,231,96,"display"),Yc(r,51,263,858),La(r,Aa[2],51,333,39),La(r,Aa[3],51,394,28),La(r,Aa[4],51,515,30,"mono",kw),Yc(r,51,550,858),r}function Hw(){return Yl(960,1260,[137,111,76],18,!0).canvas}async function Ww(r,e={}){const t=new Map,n="/private-collection/assets/dossier/",i=new Map([["studies",n+"studies.png"],["runway",n+"westwood-04.jpg"],["casting",n+"unform-final.jpg"]]);for(const{print:p}of Pi.flat())i.set(p.src,p.src);await Promise.all([...i].map(async([p,v])=>{const x=new Image;x.src=e[v.slice(v.lastIndexOf("/")+1)]??v;try{await x.decode(),t.set(p,x)}catch{}}).concat([document.fonts.load('600 24px "Collection Mono"').then(()=>{},()=>{})]));function s(p){const v=new Er(p);return v.colorSpace=Et,v.anisotropy=r,v}const a=Pi.map(p=>p.map(v=>{const x=Vw(v,t),y=s(x.image);return y.userData.window=x.window,y})),o=Yl(_h,vh,[250,250,250],30).canvas,l=Cw(),c=hn.map((p,v)=>s(al(v,t).canvas)),u=s(al(-1,t).canvas),h=[],f=new Set,d=new Set;function m(p){if(h[p]&&!f.delete(p))return;const v=Kc(p,o),x=new dh,y=new dh,T=l.entries(p),w=T.some(M=>M.x<0),A=w||d.has(p)?al(p-1,t):null;w?d.add(p):d.delete(p);for(const{slot:M,x:b,y:D,angle:R}of T){const N=Pi[p][M],U=b<0?A:v;if(U.save(),b<0&&(p===0?(U.scale(800*.166/(.145*1120),1050*.221/(.2*1470)),U.translate(1120*(.102+.145/2+.01)/.166,1470*(.1+.002-.221/2)/.221)):(U.scale(800/1120,1050/1470),U.translate(1120,0))),b<0&&p){const V=.166+(p%3-1)*8e-4,O=.166+((p-1)%3-1)*8e-4-ph(p-1),B=-(vw(p-1,b*V)-ph(p-1))/O;U.translate(B*1120,D*1470),U.scale(V/O,1)}else U.translate(b*1120,D*1470);U.rotate(R),(b<0?y:x).add(U,N,a[p][M].userData.window),U.shadowColor="#36241466",U.shadowBlur=10,U.shadowOffsetY=4,U.drawImage(a[p][M].image,-N.width/2,-N.height/2,N.width,N.height),U.restore()}if(h[p]?(h[p].image=v.canvas,h[p].needsUpdate=!0):h[p]=s(v.canvas),h[p].userData.press=x,A){const M=p?c[p-1]:u;M.userData.press=y,M.image=A.canvas,M.needsUpdate=!0}}hn.forEach((p,v)=>m(v));const _=s(Kc(0,o).canvas);let g=0;return{fronts:h,cards:a,blank:_,layout:l,composite:m,dirty:f,backs:c,contents:u,backing(p){return g!==p&&(_.image=Kc(p,o).canvas,_.needsUpdate=!0,g=p),_},clearLeft(p){if(!d.has(p))return;const v=p?c[p-1]:u;delete v.userData.press,v.image=al(p-1,t).canvas,v.needsUpdate=!0,f.add(p)}}}function Xw(r,e,t,n,i,s,a,o){const l=document.createElement("canvas");l.width=l.height=256;const c=l.getContext("2d");c.shadowColor="#221208",c.fillStyle="#221208",c.shadowBlur=12,c.fillRect(15,15,226,226);const u=new Er(l);u.colorSpace=Et;const h=new ri(1,1).rotateX(-Math.PI/2),f=new Ar(1,31e-5,1),d=f.groups.filter(z=>z.materialIndex!==2&&z.materialIndex!==3),m=f.index.array;f.setIndex(d.flatMap(z=>Array.from(m.slice(z.start,z.start+z.count)))),f.clearGroups();const _=new At({color:14405041,roughness:.89,bumpMap:s,bumpScale:12e-5,roughnessMap:s}),g=Array.from({length:Math.max(...Pi.map(z=>z.length))},()=>{const{material:z,load:Z,flex:pe}=fw(s,o),j=new et(h,z),k=new et(f,_);k.position.y=-155e-6,j.add(k);const Q=new et(h,new Ei({map:u,transparent:!0,opacity:.32,depthWrite:!1}));return j.add(Q),j.castShadow=j.receiveShadow=!0,{mesh:j,cast:Q,load:Z,flex:pe,aim:new _e}});let p=-1,v;const x=[],y=new sf,T=new Wi(new L(0,1,0)),w=new L,A=new _e,M=new _e,b=Ke.clamp;let D;function R(){for(const z of g)z.aim.set(0,0)}function N(z,Z){const{cast:pe}=g[z],j=1.13+Z*.09;pe.scale.set(j,1,j),pe.position.set(.006+Z*.025,-41e-5-Z*.004,.009+Z*.048),pe.material.opacity=.33-.19*Z}function U(z){const{mesh:Z}=g[z],pe=Z.position.x<0,j=Z.position.x;return{y:(pe?p?gw(p-1,j):.0051+.06*j:0)+55e-5+x.indexOf(z)*52e-5,tilt:pe?.06:0}}function H(){for(const z of x){const{mesh:Z}=g[z],{y:pe,tilt:j}=U(z);Z.position.y=pe,Z.rotation.set(0,Z.rotation.y,j,"ZXY"),N(z,0),Z.updateMatrixWorld()}t()}function V(){D?.progress(1),D=void 0}function O(){const{w:z,l:Z}=r[p];e.layout.update(p,x.map(pe=>{const j=g[pe].mesh;return{slot:pe,x:j.position.x/z,y:j.position.z/Z+.5,angle:-j.rotation.y}})),e.dirty.add(p)}function B(){if(!(p<0)){V(),e.composite(p),r[p].paper.map=e.fronts[p],R();for(const{mesh:z,flex:Z}of g)z.visible=!0,z.removeFromParent(),Z.set(0,0);p=-1,v=void 0,x.length=0,t()}}function oe(z){B(),p=z;const Z=r[z];e.clearLeft(z),Z.paper.map=e.backing(z);for(const{slot:pe,x:j,y:k,angle:Q}of e.layout.entries(z)){const Y=Pi[z][pe],{mesh:Me}=g[pe];g[pe].load(Y.print,e.cards[z][pe]);const Se=Y.print.record||Y.print.link==="/#contact"?1.33:Y.print.link==="/"?1.18:.86;Me.children[0].scale.y=Se,Me.children[0].position.y=-Se*155e-6,Me.scale.set(Y.width/1120*Z.w,1,Y.height/1470*Z.l),Me.position.set(j*Z.w,0,(k-.5)*Z.l),Me.rotation.set(0,-Q,0,"ZXY"),Z.group.add(Me),x.push(pe)}H()}function re(z,Z,pe){const j=pe.getBoundingClientRect();A.set(2*(z.clientX-j.left)/j.width-1,1-2*(z.clientY-j.top)/j.height),y.setFromCamera(A,Z);const k=y.intersectObjects(x.map(Y=>g[Y].mesh),!1)[0],Q=k?g.findIndex(Y=>Y.mesh===k.object):-1;if(R(),!a&&!v&&z.type==="pointermove"&&z.pointerType==="mouse")for(const Y of x){const{mesh:Me,aim:Se}=g[Y];Me.getWorldPosition(w).project(Z);const de=A.x-w.x,me=A.y-w.y;Se.set(.13*Math.tanh(3*de),.13*Math.tanh(2.5*me)),Y===Q&&k?.uv&&Se.lerp(M.set((k.uv.x-.5)*.32,(k.uv.y-.5)*.32),.58)}return Q}function ae(){return T.constant=-r[p].group.getWorldPosition(w).y-.012,y.ray.intersectPlane(T,w),r[p].group.worldToLocal(w)}function se(z){const Z=g[z].mesh,{w:pe,l:j}=r[p],k=Z.position.clone(),{x:Q,y:Y,z:Me}=Z.rotation,Se=Math.abs(Math.cos(Y)),de=Math.abs(Math.sin(Y)),me=(Se*Z.scale.x+de*Z.scale.z)/2+8e-4,Ce=(Se*Z.scale.z+de*Z.scale.x)/2+8e-4,le=k.x<0,ue=le?b(k.x,(p?_w(p-1,r[p-1].w):-.183)+me,(p?-.001:-.041)-me):b(k.x,me,pe-me),he=le&&!p?.096:j/2,be=b(k.z,-he+Ce,he-Ce);Z.position.set(ue,0,be);const P=U(z);O();const Oe={p:0};function Ie(){const $=Oe.p;Z.position.set(Ke.lerp(k.x,ue,$),Ke.lerp(k.y,P.y,$),Ke.lerp(k.z,be,$)),Z.rotation.set(Q*(1-$),Y,Ke.lerp(Me,P.tilt,$),"ZXY"),N(z,1-$),t()}if(a){H();return}Ie(),D=$n.to(Oe,{p:1,duration:.235,ease:"power2.out",onUpdate:Ie,onComplete:()=>{H(),D=void 0}})}return{pack:B,unpack:oe,rest:R,follow(z,Z){if(p<0||a)return;Z&&R();const pe=1-Math.exp(-z*17);for(const{flex:j,aim:k}of g)j.lerp(k,pe)},taken(z){g.forEach(({mesh:Z},pe)=>{Z.visible=pe!==z}),t()},origin(z,Z,pe){const j=g[z]?.mesh;if(!j?.parent)return;const k=pe.getBoundingClientRect(),Q=j.localToWorld(new L(-.5,0,0)).project(Z),Y=j.localToWorld(new L(.5,0,0)).project(Z),Me=j.localToWorld(new L(0,0,-.5)).project(Z),Se=j.localToWorld(new L(0,0,.5)).project(Z),de=Math.hypot((Se.x-Me.x)*k.width,(Se.y-Me.y)*k.height)/2,me=(Y.x-Q.x)*k.width/2,Ce=(Q.y-Y.y)*k.height/2;return{x:k.x+k.width*(.5+(Q.x+Y.x)/4),y:k.y+k.height*(.5-(Q.y+Y.y)/4),height:de,width:Math.hypot(me,Ce),angle:Math.atan2(Ce,me)}},restore(){if(p<0||v)return;const z=p;V(),e.layout.reset(z),e.dirty.add(z),oe(z),i()},get held(){return!!v},down(z,Z,pe){if(p<0)return!1;if(v)return!0;V();const j=re(z,Z,pe);if(j<0)return!1;const k=g[j].mesh;return v={pointer:z.pointerId,slot:j,x:z.clientX,y:z.clientY,offset:k.position.clone().sub(ae()),angle:k.rotation.y,moved:!1},pe.setPointerCapture(z.pointerId),pe.style.cursor="grabbing",!0},move(z,Z,pe){if(p<0)return!1;const j=re(z,Z,pe);if(!v)return j>=0;if(z.pointerId!==v.pointer)return!0;const k=z.clientX-v.x,Q=z.clientY-v.y;if(!v.moved&&Math.hypot(k,Q)<6)return!0;v.moved||(x.splice(x.indexOf(v.slot),1),x.push(v.slot),v.moved=!0,H(),i());const Y=g[v.slot].mesh,Me=ae().add(v.offset),Se=Z.aspect<1.2?Y.scale.x*.24:-.165+Y.scale.x*.22,de=b(Me.x,Se,.17-Y.scale.x*.26),me=b(Me.z,-.113+Y.scale.z*.3,.113-Y.scale.z*.3),Ce=a?0:b((me-Y.position.z)*-8,-.073,.073),le=a?0:b((de-Y.position.x)*7,-.064,.064),ue=1-Ke.smoothstep(de,0,Y.scale.x*.75),he=a?1:Ke.smoothstep(Math.hypot(k,Q),4,36);return Y.position.set(de,Ke.lerp(.003,.011+ue*.012,he),me),Y.rotation.set(Ce,b(v.angle+b(k/1450,-.14,.14),-.42,.42),le,"ZXY"),N(v.slot,he),t(),!0},release(z,Z){if(!v||z.pointerId!==v.pointer)return!1;const{slot:pe,moved:j}=v;return v=void 0,j?(se(pe),i("drop")):Z||n(pe),!0},dispose(){B();for(const{mesh:z,cast:Z}of g)z.material.dispose(),Z.material.dispose();h.dispose(),f.dispose(),_.dispose(),u.dispose();for(const z of e.cards.flat())z.dispose();e.blank.dispose()}}}const ol=.186,Zc=.246,cr=.166,Ps=.221,Bp=.00725,$c=.01,ur=Ke.clamp,kp=Ke.smoothstep;async function qw(r,e,t,n,i,s,a){const o=a!==void 0,l=await Ww(e,a),c=new ei;c.name="PC–001 / physical dossier",c.visible=!1,r.add(c);const u=($,ne=!1)=>{const E=new Er($);return ne&&(E.colorSpace=Et),E.anisotropy=e,E},h=ww(Hw(),e),{grain:f,cardboard:d,edge:m,bookcloth:_,stock:g,nickel:p}=h,v=u(Gw().canvas,!0);function x($,ne=pi){const E=$===v?"cover":$===l.contents?"slip":"leaf",S=Aw($,f,ne,E);return E!=="cover"&&dw(S,h.fibre,i),S}function y($,ne,E,S,F,J,X,K){const ge=new et(new Ar(ne,E,S),K);return ge.position.set(F,J,X),ge.castShadow=ge.receiveShadow=!0,$.add(ge),ge}function T($,ne,E,S,F,J,X,K=!1){const ge=new et(new ri(ne,E),x(X));return ge.geometry.rotateX(K?Math.PI/2:-Math.PI/2),K&&ge.geometry.rotateY(Math.PI),ge.position.set(S,F,J),ge.receiveShadow=!0,$.add(ge),ge}function w($,ne){const E=ol,S=Zc,F=.0038,J=new Mm;J.moveTo(0,F),J.lineTo(0,S-F),J.quadraticCurveTo(0,S,F,S),J.lineTo(E-F,S),J.quadraticCurveTo(E,S,E,S-F),J.lineTo(E,F),J.quadraticCurveTo(E,0,E-F,0),J.lineTo(F,0),J.quadraticCurveTo(0,0,0,F);const X=new Kh(J,{depth:.0025,bevelEnabled:!0,bevelSegments:2,bevelThickness:5e-4,bevelSize:55e-5,curveSegments:5}),K=X.attributes.uv,ge=X.attributes.position;for(let Ee=0;Ee<K.count;Ee++)K.setXY(Ee,ge.getX(Ee)/E,ge.getY(Ee)/S);X.translate(0,-S/2,0).rotateX(-Math.PI/2);const fe=new et(X,[d,m]);fe.position.y=ne,fe.castShadow=fe.receiveShadow=!0,$.add(fe)}w(c,7e-4);const A=[m,m,d,d,m,m];y(c,.007,.0102,Zc+.001,-.0027,.0056,0,_),y(c,.014,.0038,.092,ol+.005,.0023,-.069,A);for(let $=0;$<3;$++){const ne=y(c,cr+.003,65e-5,Ps+.007,$c+cr/2+$*8e-4,.0048+$*72e-5,.001-$*.001,g);ne.rotation.y=.005-$*.005}const M=new ei,b=Bp+hn.length*Ka+.0028;M.position.y=b,c.add(M),w(M,55e-5);const D=Ew(c,_,b,Zc-.003);D(0);const R=T(M,.145,.2,.102,-7e-4,-.002,l.contents,!0);R.rotation.y=.014;const N=T(M,.135,.083,.101,.00376,-.044,v);N.rotation.y=-.018;const U=Bp+hn.length*Ka,H=$c-55e-5;y(c,.01,48e-5,Ps,.0045,U+38e-5,0,_),y(c,75e-5,35e-5,Ps-5e-4,H-3e-4,U+56e-5,0,p);const V=new At({color:4798249,roughness:.89});for(const $ of[-.07,.071]){y(c,.009,32e-5,.016,.00468,U+78e-5,$,V),y(c,.0088,44e-5,.0154,.00468,U+.00103,$,p);for(const[ne,E,S,F]of[[.00358,17e-5,.0013,V],[.00335,27e-5,.00147,p],[.00248,23e-5,.00171,p]]){const J=new et(new Ol(ne-13e-5,ne,E,28),F);J.position.set(.00464,U+S,$),J.castShadow=J.receiveShadow=!0,c.add(J)}y(c,.00376,5e-5,49e-5,.00464,U+.00184,$,V).rotation.y=$>0?-.47:.32}const O=t?30:48,B=O+(t?27:46),oe=t?6:11,re=[...Array.from({length:B+1},($,ne)=>ne),...Array.from({length:oe},($,ne)=>(ne+1)*(B+1)+B),...Array.from({length:B},($,ne)=>oe*(B+1)+B-1-ne)],ae=hn.map(($,ne)=>{const E=cr+(ne%3-1)*8e-4,S=Ps+(ne%4-2)*7e-4,F=new ri(E,S,B,oe).rotateX(-Math.PI/2).translate(E/2,0,0),J=xw(E,O,B-O),X=F.attributes.uv;for(let Ue=0;Ue<X.count;Ue++)X.setX(Ue,J[Ue%(B+1)]/E);const K=l.backs[ne];K.repeat.x=-E/(E-ph(ne)),K.offset.x=-K.repeat.x;const ge=x(l.fronts[ne]);ge.shadowSide=Yt;const fe=new et(F,ge),Ee=new et(F,x(K,sn)),Ve=new ri(1,1,1,re.length-1),xe=new et(Ve,g);xe.frustumCulled=!1,fe.castShadow=!0,fe.receiveShadow=Ee.receiveShadow=!0,fe.frustumCulled=Ee.frustumCulled=!1;const Te=new ei;return Te.add(fe,Ee,xe),Te.position.set($c,U-ne*Ka,(ne%3-1)*44e-5),y(Te,.01,23e-5,S,-.005,0,0,g),c.add(Te),{group:Te,geometry:F,w:E,l:S,paper:ge,rimGeometry:Ve,dist:J}});let se=0,z=0,Z,pe,j=$=>{},k=()=>{},Q=()=>{};const Y=Xw(ae,l,()=>k(),$=>Q($),($="card")=>s.play($),h.fibre,n,i),Me=new Float32Array(ae.length);function Se($,ne,E=0){const S=ae[$],F=S.geometry.attributes.position;Me[$]=ne,yw(F.array,S.dist,oe,S.l,$,ne,E),F.needsUpdate=!0,S.geometry.computeVertexNormals();const J=S.rimGeometry.attributes.position,X=S.geometry.attributes.normal;for(let K=0;K<re.length;K++){const ge=re[K];for(let fe=0;fe<2;fe++){const Ee=(fe-.5)*23e-5;J.setXYZ(K*2+fe,F.getX(ge)+Ee*X.getX(ge),F.getY(ge)+Ee*X.getY(ge),F.getZ(ge)+Ee*X.getZ(ge))}}J.needsUpdate=!0,S.rimGeometry.computeVertexNormals()}function de(){Y.pack(),pe?.kill(),pe=void 0,Z=void 0,se=z=0;for(let $=0;$<ae.length;$++)Se($,0);j(se)}function me($){if(Z||se+$<0||se+$>=ae.length)return!1;Y.pack();const ne=$>0?0:1;return Z={leaf:$>0?se:se-1,step:$,motion:{p:ne},from:ne},!0}function Ce($,ne=1){const E=Z;if(!E)return;pe?.kill(),E.committing=$;const S=$?1-E.from:E.from,F=Math.abs(S-E.motion.p),J=n?.08:ur((.36+.44*F)/Math.sqrt(ne*Math.max(1,Math.abs(z-se))),.23,.81);F>.16&&s.play("turn",ne),pe=$n.to(E.motion,{p:S,duration:J,ease:$?"power2.inOut":"power2.out",onUpdate:()=>{const X=pe?.progress()??0,K=n?0:Math.sin(X*22)*kp(X,.35,.7)*Math.exp(-5*Math.max(0,X-.65))*.096;Se(E.leaf,E.motion.p,K),k()},onComplete:()=>{Se(E.leaf,S),k(),Z=void 0,pe=void 0,$&&(se+=E.step,j(se),s.play("land",ne)),le(),Z||Y.unpack(se)}})}function le(){if(Z){const $=(z-se)*Z.step>0;pe&&Z.committing!==$&&Ce($,1.35);return}z!==se&&me(Math.sign(z-se))&&Ce(!0)}const ue=new sf,he=new _e,be=new L,P=o?.155:0,Oe=new Wi(new L(0,1,0),-b-P);function Ie($,ne,E,S){const F=E.getBoundingClientRect();return he.set(($-F.x)/F.width*2-1,1-(ne-F.y)/F.height*2),ue.setFromCamera(he,S),ue.ray.intersectPlane(Oe,be)?c.worldToLocal(be):void 0}return{foley:s,fibre:h.fibre,async prime($,ne){const E=[...h.maps,v,l.contents,l.blank,...l.fronts,...l.backs,...l.cards[0]];for(let S=0;S<E.length;S++)$.initTexture(E[S]),S%5===4&&await ne()},bind($,ne,E){j=$,k=ne,Q=E},reveal(){Y.unpack(se)},restoreLayout:Y.restore,printOrigin:Y.origin,takePrint:Y.taken,follow:Y.follow,jump($){Y.held||(z=ur($,0,ae.length-1),le())},reset:de,place($,ne){c.visible=$>.001,c.position.set(o?0:-.087+.021*$,7e-4+P,o?.85-.72*$:.86-.482*$),c.rotation.y=.091-.067*$,M.rotation.z=os*ne,D(M.rotation.z),k()},view($){if(o){const F=new L(0,P+.012,.13),J=Math.max(.76,1.02/$);return{focus:F,eye:F.clone().add(new L(0,J,.06))}}const ne=kp(1.37-$,0,.62),E=new L(-.065+.09*ne,.009,.38),S=Math.max(.695,.49/$);return{focus:E,eye:E.clone().add(new L(-.007+.008*ne,S,.142-.073*ne))}},request($){s.unlock(),!Y.held&&(Z&&!pe||(z=ur(z+$,0,ae.length-1),le()))},connect($,ne,E){let S;function F(){if(se!==0||Z)return-1;const X=ue.intersectObject(R,!1)[0]?.uv;return X?Iw(X.x,1-X.y):-1}$.addEventListener("touchstart",X=>{Y.held&&X.cancelable&&X.preventDefault()},{passive:!1}),$.addEventListener("pointerdown",X=>{if(!E()||S||X.button!==0)return;if(Y.down(X,ne,$)){s.unlock();return}const K=Ie(X.clientX,X.clientY,$,ne);if(!K||Math.abs(K.z)>Ps*.58||K.x<-cr-.02||K.x>ol+.02)return;const ge=$.getBoundingClientRect(),fe=cr/(2*ne.position.y*Math.tan(Ke.degToRad(ne.fov/2))*ne.aspect)*ge.width;S={id:X.pointerId,x:X.clientX,y:X.clientY,last:X.clientX,time:X.timeStamp,velocity:0,step:0,start:0,queued:!1,span:Math.max(100,fe*.8),press:K.x>cr*.68?1:K.x<-cr*.55?-1:0},s.unlock(),$.setPointerCapture(X.pointerId)}),$.addEventListener("pointermove",X=>{if(!E())return;if(!S&&Y.move(X,ne,$)){$.style.cursor=Y.held?"grabbing":se===hn.length-1?"pointer":"grab";return}if(!S||S.id!==X.pointerId){const Ee=Ie(X.clientX,X.clientY,$,ne);if(F()>0){$.style.cursor="pointer";return}$.style.cursor=Ee&&Math.abs(Ee.z)<Ps*.58&&Ee.x>=-cr&&Ee.x<=ol?"grab":"";return}const K=X.clientX-S.x,ge=X.clientY-S.y;if(!S.step&&Math.abs(K)>7&&Math.abs(K)>Math.abs(ge)*.8){const Ee=K<0?1:-1;Z&&pe&&Ee===(Z.committing?Z.step:-Z.step)?(S.step=Ee,S.queued=!0):Z&&pe?(pe.kill(),pe=void 0,S.step=Ee,S.start=Z.motion.p):me(Ee)&&Z&&(S.step=Ee,S.start=Z.motion.p,s.play("turn",.65))}const fe=X.timeStamp-S.time;if(fe>0&&(S.velocity=Ke.lerp(S.velocity,(X.clientX-S.last)/fe,.55),S.last=X.clientX,S.time=X.timeStamp),Z&&S.step&&!S.queued){Z.motion.p=ur(S.start-K/S.span,0,1);const Ee=n?0:ur(S.velocity,-1.7,1.7)*.046;Se(Z.leaf,Z.motion.p,Ee),k(),$.style.cursor="grabbing"}});function J(X,K){if(Y.release(X,K)){$.style.cursor="";return}if(S?.id!==X.pointerId)return;const ge=S;if(S=void 0,!E())return;$.style.cursor="";const fe=X.clientX-ge.x;if(!K&&!ge.step&&Math.hypot(fe,X.clientY-ge.y)<9){Ie(X.clientX,X.clientY,$,ne);const Ee=F();if(Ee>=0){z=Ee,le();return}}if(ge.queued)!K&&-fe*ge.step>28&&(z=ur(z+ge.step,0,ae.length-1),le());else if(Z&&ge.step){const Ee=X.timeStamp-ge.time<100?-ge.velocity*Z.step:0,Ve=Math.abs(Z.motion.p-Z.from),xe=!K&&(Ve>.36&&Ee>-.31||Ve>.077&&Ee>.27);z=xe?se+Z.step:se,Ce(xe,ur(.85+Math.abs(Ee),.8,1.8))}else!K&&ge.press&&Math.hypot(fe,X.clientY-ge.y)<9&&(z=ur(z+ge.press,0,ae.length-1),le())}return $.addEventListener("pointerup",X=>J(X,!1)),$.addEventListener("pointerleave",Y.rest),$.addEventListener("pointercancel",X=>J(X,!0)),$.addEventListener("lostpointercapture",X=>J(X,!0)),()=>{S&&$.hasPointerCapture(S.id)&&$.releasePointerCapture(S.id),S=void 0,$.style.cursor=""}},prepareStow(){Y.pack(),pe?.kill(),pe=void 0,Z=void 0,z=se;const $=Array.from(Me);if($.some(ne=>ne>.001))return ne=>{$.forEach((E,S)=>{E&&Se(S,E*(1-ne**(1+(se-S)*.075)))}),k()}},dispose(){pe?.kill(),Y.dispose(),s.dispose(),c.traverse($=>{if($ instanceof et){$.geometry.dispose();for(const ne of[$.material].flat())ne.dispose()}});for(const $ of[...h.maps,v,l.contents,...l.fronts,...l.backs])$.dispose()}}}const zp={open:[["bookOpen",.48,.01,.88]],close:[["bookClose",.095,.035,.9]],slide:[["cardShove1",.33,.094,.72],["cardShove2",.34,0,.76]],turn:[["bookFlip1",.31,.242,.96],["bookFlip2",.62,.02,.94],["bookFlip3",.38,.014,.85]],land:[["cardPlace2",.16,.027,1.04],["cardPlace1",.14,.08,1.08]],card:[["cardSlide1",.17,.12,1.15],["cardSlide3",.16,.02,1.14],["cardSlide5",.24,.04,1.08]],drop:[["cardPlace1",.24,.08,1],["cardPlace2",.26,.027,.96]]};function jw(){let r;const e=new Map,t=new Map,n=new Set,i=new AbortController;let s=-1/0;function a(o,l){const c=e.get(l);if(c)return c;const u=fetch("/private-collection/assets/dossier/foley/"+l+".ogg",{signal:i.signal}).then(async h=>h.ok?o.decodeAudioData(await h.arrayBuffer()):null).catch(()=>null);return e.set(l,u),u}return{unlock(){try{if(!r){r=new AudioContext;for(const[o]of Object.values(zp).flat())a(r,o)}r.state==="suspended"&&r.resume().catch(()=>{})}catch{}},play(o,l=1){const c=r;if(!c||c.state==="closed")return;const u=performance.now();if(o==="turn"){if(u-s<270)return;s=u}const h=zp[o],f=((t.get(o)??-1)+1)%h.length;t.set(o,f);const[d,m,_,g]=h[f];a(c,d).then(p=>{if(!p||c.state!=="running"||i.signal.aborted||performance.now()-u>160||n.size>=5)return;const v=c.createBufferSource(),x=c.createGain();v.buffer=p;const y=Math.max(.7,Math.min(l,1.3));v.playbackRate.value=g*(.98+Math.random()*.04)*(o==="turn"?Math.sqrt(y):1);const T=c.currentTime;x.gain.setValueAtTime(0,T),x.gain.linearRampToValueAtTime(m*y,T+.005),v.connect(x).connect(c.destination),n.add(v),v.onended=()=>{n.delete(v),v.disconnect(),x.disconnect()},v.start(T,_)})},dispose(){i.abort();for(const o of n)o.stop();e.clear(),r&&r.close().catch(()=>{})}}}function Yw(r,e){const t=r.getObjectByName("PROP_Recorder"),n=new WeakMap;function i(s,a,o){if(!s)return;n.has(s)||n.set(s,s.position.clone());const l=n.get(s)[a];$n.killTweensOf(s.position),$n.timeline().to(s.position,{[a]:l+o,duration:.1}).to(s.position,{[a]:l,duration:.2,ease:"power2.out"})}return{get playing(){return e.playing},toggleRecorder(){i(t.getObjectByName(e.playing?"STOP":"PLAY"),"x",-.003),e.toggle()},stop:e.stop,dispose:e.dispose}}class Vp{constructor(e){this.value=e}value;velocity=0;settle(e,t,n){const i=this.value-e,s=this.velocity+n*i,a=Math.exp(-n*t);return this.value=e+(i+s*t)*a,this.velocity=(this.velocity-n*s*t)*a,Math.abs(this.value-e)<4e-5&&Math.abs(this.velocity)<2e-4&&(this.value=e,this.velocity=0),this.value=Math.min(1,Math.max(-1,this.value)),(this.value===1||this.value===-1)&&(this.velocity=0),this.value}stop(){this.velocity=0}}const Kw=.09,Zw=.0532,$w=72e-5,Jw=-.07,Qw=.0565,eE=new L(-.022,14e-5,.156),tE=new L(0,.0029,.005),nE=r=>Ke.smoothstep(r,0,.28),iE=r=>Ke.smoothstep(r,.26,.81),rE=r=>Ke.smoothstep(r,.39,1);function Gp(r,e=new L){const t=iE(r);return e.copy(tE).add(new L(0,-.00195*Ke.smoothstep(t,.96,1),Qw*t))}function sE(r,e,t,n,i){return n.copy(r).z-=Ke.lerp(.025,.002,e),i.copy(n).add(new L(-.01+t.x*.004,Ke.lerp(.2,.18,e),Ke.lerp(.22,.075,e)+t.y*.004)),1+Ke.lerp(.04,.06,e)}const aE=[{name:"GitHub",href:"https://github.com/serttt690"},{name:"Gmail",href:"https://mail.google.com/mail/?view=cm&fs=1&to=sertic3223@gmail.com"},{name:"Telegram",href:"https://t.me/blessedbylobzikk"}],yr=900,$r=532,Ds=aE.map((r,e)=>({...r,x:[152,429,719][e],y:443})),oE='normal 220px "Times New Roman", "Liberation Serif", serif',Hp='600 23px "Collection Mono", monospace',Wp='500 43px "Collection Grotesk", sans-serif',Xp="#221b16",Wg="#bb331a";function lE(r){r.save(),r.translate(754,149),r.strokeStyle=r.fillStyle=Wg,r.lineWidth=1.16;const e=Math.PI*2;r.beginPath();for(let t=0;t<26;t++){const n=t/26*e;r.moveTo(57+16*Math.sin(n)+12*Math.cos(n),0);for(let i=0;i<=680;i++){const s=i/680*e,a=57+16*Math.sin(10*s+n)+12*Math.cos(n);r.lineTo(a*Math.cos(s),a*Math.sin(s))}r.closePath()}r.stroke(),r.beginPath();for(let t=0;t<16;t++){const n=e*t/16,i=t%2?6:t%4?15:23;r.lineTo(i*Math.cos(n),i*Math.sin(n))}r.fill(),r.restore()}function cE(r){const{width:e,height:t}=r.canvas;let n=6842;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=r.createImageData(e,t),a=s.data;for(let o=0;o<a.length;o+=4){const l=i()*27+i()*15-21;a[o]=239+l,a[o+1]=229+l,a[o+2]=204+l,a[o+3]=255}r.putImageData(s,0,0);for(const o of[24,260]){const l=document.createElement("canvas");l.width=o,l.height=Math.round(o*$r/yr);const c=l.getContext("2d"),u=c.createImageData(l.width,l.height);for(let h=0;h<u.data.length;h+=4){const f=i()*255;u.data.set([f,f,f,255],h)}c.putImageData(u,0,0),r.globalAlpha=o===24?.042:.057,r.drawImage(l,0,0,e,t)}r.globalAlpha=1;for(let o=0;o<37e3;o++){const l=i()*e,c=i()*t,u=i()*Math.PI*2,h=1+i()**3*16,f=Math.cos(u)*h,d=Math.sin(u)*h;r.lineWidth=.4+i()*1.4,r.strokeStyle=i()<.52?"#67442230":"#fffde36a",r.beginPath(),r.moveTo(l,c),r.quadraticCurveTo(l+.55*f+i()*3-1.5,c+.55*d+i()*3-1.5,l+f,c+d),r.stroke()}for(let o=0;o<1850;o++)r.fillStyle=i()>.94?"#69361377":"#79543038",r.fillRect(i()*e,i()*t,.55+i()*2.2,.6+i()*1.7)}function uE(r){const e=()=>{const h=document.createElement("canvas");h.width=yr*2,h.height=$r*2;const f=new Er(h);return f.anisotropy=r,{ctx:h.getContext("2d"),texture:f}},{ctx:t,texture:n}=e(),{ctx:i,texture:s}=e();n.colorSpace=Et;const a=document.createElement("canvas");a.width=yr*2,a.height=$r*2;const o=a.getContext("2d",{willReadFrequently:!0});cE(o);const l={value:new _e(-1,0)};function c(){t.drawImage(a,0,0),t.save(),t.scale(2,2),t.globalCompositeOperation="multiply",t.fillStyle=Xp,t.font=oE,t.letterSpacing="-3px",t.fillText("lobzik",54,232),t.letterSpacing="5px",t.font=Hp,t.fillText("CREATIVE DEVELOPER",66,294),t.letterSpacing="0px",lE(t),t.fillStyle="#594435",t.fillRect(60,375,780,1.8),t.font=Wp,t.textBaseline="middle";for(const m of Ds){const _=t.measureText(m.name).width,g=m.x-(_+37)/2;t.fillStyle=Xp,t.fillText(m.name,g,m.y);const p=g+_+15,v=m.y+7;t.lineWidth=3.4,t.strokeStyle=Wg,t.beginPath(),t.moveTo(p,v),t.lineTo(p+19,v-19),t.moveTo(p+2,v-19),t.lineTo(p+19,v-19),t.lineTo(p+19,v-2),t.stroke()}t.restore();const h=t.getImageData(0,0,yr*2,$r*2),f=o.getImageData(0,0,yr*2,$r*2).data,d=h.data;for(let m=0;m<d.length;m+=4){const _=1-d[m+1]/Math.max(1,f[m+1]),g=f[m+1]-210;d[m]=125+g*1.65-_*83,d[m+1]=_*218,d[m+2]=0}i.putImageData(h,0,0),n.needsUpdate=s.needsUpdate=!0}const u=Promise.all([Hp,Wp].map(h=>document.fonts.load(h))).then(c,c);return{print:n,finish:s,active:l,ready:u}}const Ia=new L;function Yn(r,e,t,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Ia.copy(e),Ia[n]=0,Ia.normalize();const c=.5*a/(a+o),u=1-Ia.angleTo(r)/l;return Math.sign(Ia[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Rf extends Ar{constructor(e=1,t=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new L,g=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[v+0]=Yn(_,c,"z","y",s,n),d[v+1]=1-Yn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),d[v+0]=1-Yn(_,c,"z","y",s,n),d[v+1]=1-Yn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),d[v+0]=1-Yn(_,c,"x","z",s,e),d[v+1]=Yn(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Yn(_,c,"x","z",s,e),d[v+1]=1-Yn(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),d[v+0]=1-Yn(_,c,"x","y",s,e),d[v+1]=1-Yn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),d[v+0]=Yn(_,c,"x","y",s,e),d[v+1]=1-Yn(_,c,"y","x",s,t);break}}static fromJSON(e){return new Rf(e.width,e.height,e.depth,e.segments,e.radius)}}function Xg(r,e,t,n,i=!1){const s=[],a=[],o=[],h=n.map(([_,g])=>Array.from({length:36},(p,v)=>{const x=Math.floor(v/9),y=(x+v%9/8)*Math.PI/2,T=(x===0||x===3?1:-1)*(r/2-t),w=(x<2?1:-1)*(e/2-t);return[T+Math.cos(y)*(t-_),g,w+Math.sin(y)*(t-_)]})),f=[0];for(let _=0;_<36;_++){const g=h[0][_],p=h[0][(_+1)%36];f.push(f[_]+Math.hypot(p[0]-g[0],p[2]-g[2]))}for(const[_,g]of h.entries())for(let p=0;p<=36;p++){if(s.push(...g[p%36]),a.push(f[p]/f[36],_/(n.length-1)),_===0||p===36)continue;const v=(_-1)*37+p,x=v+37;o.push(v,x,x+1,v,x+1,v+1)}const d=o.length;if(i)for(const[_,g]of[[0,!1],[n.length-1,!0]]){const p=s.length/3;s.push(0,n[_][1],0),a.push(.5,.5);for(const v of h[_])s.push(...v),a.push(.5+v[0]/r,.5-v[2]/e);for(let v=0;v<36;v++){const x=p+1+v,y=p+1+(v+1)%36;o.push(p,g?y:x,g?x:y)}}const m=new Xt;return m.setAttribute("position",new pt(s,3)),m.setAttribute("uv",new pt(a,2)),m.setIndex(o),m.computeVertexNormals(),i&&(m.addGroup(0,d+108,0),m.addGroup(d+108,108,1)),m}async function hE(r,e,t,n=!1){const i=Kw,s=Zw,a=$w,{print:o,finish:l,active:c,ready:u}=uE(t);await u;let h=2903;const f=new ei;f.name="Contact card";const d=document.createElement("canvas");d.width=512,d.height=32;const m=d.getContext("2d"),_=m.createImageData(d.width,d.height);for(let ae=0,se=0;ae<d.height;ae++){const z=Math.sin(ae*.87)*11+Math.sin(ae*2.6)*7;for(let Z=0;Z<d.width;Z++,se+=4){h=Math.imul(h,1664525)+1013904223>>>0;const pe=z+(h>>>28)-7;_.data[se]=217+pe,_.data[se+1]=198+pe,_.data[se+2]=165+pe,_.data[se+3]=255}}m.putImageData(_,0,0);const g=new Er(d);g.colorSpace=Et,g.wrapS=Ki,g.repeat.x=5,g.anisotropy=t;const p=new At({map:g,roughness:.74}),v=new Sn({map:o,roughness:.91,bumpMap:l,bumpScale:8e-5,clearcoat:.08,clearcoatMap:l,clearcoatRoughness:.65});v.customProgramCacheKey=()=>"letterpress-stock-v2",v.onBeforeCompile=ae=>{ae.uniforms.cardActive=c,ae.fragmentShader=`
      uniform vec2 cardActive;
    `+ae.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)};const x=a/2,y=new et(Xg(i,s,7e-4,[[12e-5,-x],[0,-x+12e-5],[0,x-12e-5],[12e-5,x]],!0),[p,v]);y.castShadow=y.receiveShadow=!0,f.add(y),r.add(f);const T=new ei;T.name="Nickel stationery sleeve";const w=e.getWorldPosition(new L);T.position.copy(w).add(eE),n&&T.position.set(.094,T.position.y,-.14),T.rotation.y=Jw,r.add(T),T.add(km(.104,.066,.23));const A=new At({name:"Patinated nickel",color:8417628,metalness:.68,roughness:.46,envMapIntensity:.75}),M=new At({name:"Oxidised inner rail",color:3156514,roughness:.77,metalness:.3});function b(ae,se,z,Z,pe,j,k=A){const Q=new et(new Rf(ae,se,z,2,Math.min(se*.42,65e-5)),k);return Q.position.set(Z,pe,j),T.add(Q),Q}b(.098,.0018,.06,0,.001,0),b(.0032,.0044,.057,-.047,.0031,-.001),b(.0032,.0044,.057,.047,.0031,-.001),b(.092,.0038,.0022,0,.003,-.029),b(.096,.0014,.035,0,.0054,-.011),b(.027,.0014,.016,-.0345,.0054,.0145),b(.027,.0014,.016,.0345,.0054,.0145),b(.091,38e-5,.056,0,.002,0,M);for(const ae of[-.041,.041]){const se=new et(new Ol(.0012,.0012,35e-5,16),M);se.position.set(ae,.0062,-.022),T.add(se)}T.updateMatrixWorld(!0),f.quaternion.copy(T.quaternion);const D=T.localToWorld(Gp(1)),R=new L,N=WS(e),U=document.createElement("nav");U.className="card-links",U.setAttribute("aria-label","Contact card"),U.hidden=!0;const H=Ds.map(ae=>{const se=document.createElement("a");return se.href=ae.href,se.textContent=ae.name,se.target="_blank",se.rel="noopener noreferrer",U.append(se),se}),V=document.createElement("button");V.textContent="Close contact card",U.append(V);let O=-1,B=-1;function oe(ae){B=ae;const se=document.activeElement===V?H.length:H.indexOf(document.activeElement),z=B>=0?B:se;z!==O&&(O=z,c.value.set(Ds[z]?Ds[z].x/yr:-1,z===H.length?1:0))}U.addEventListener("focusin",()=>oe(-1)),U.addEventListener("focusout",()=>queueMicrotask(()=>oe(B)));function re(ae){N(nE(ae)),f.position.copy(T.localToWorld(Gp(ae,R))),f.updateMatrixWorld()}return re(0),{access:U,close:V,place:re,highlight:oe,group:f,holder:T,focusPoint:D,hitHolder(ae){return ae.intersectObject(T,!0)[0]?.distance??ae.intersectObject(y)[0]?.distance},focus(){(H[0]||V).focus({preventScroll:!0})},linkPoint(ae,se){const{x:z,y:Z}=Ds[ae];return f.localToWorld(se.set((z/yr-.5)*i,a/2,(Z/$r-.5)*s))},hit(ae){const se=ae.intersectObject(y)[0];if(!se?.uv||se.face?.materialIndex!==1)return;const z=(1-se.uv.y)*$r,Z=se.uv.x*yr,pe=Ds.findIndex(j=>Math.abs(z-j.y)<62&&Math.abs(Z-j.x)<136);return{distance:se.distance,index:pe}},activate(ae){H[ae]?.click()}}}function fE(r,e){const t=new Map;r.traverse(n=>{if(!(n instanceof et)||!(n.material instanceof At))return;const i=n.material,s=i.name==="Emerald opaline";if(!s&&i.name!=="Aged brass")return;if(t.has(i)){n.material=t.get(i);return}const a=i.clone();t.set(i,a),n.material=a,a.roughness=s?.075:.39,a.customProgramCacheKey=()=>s?"opaline":"lamp-brass",a.onBeforeCompile=o=>{o.vertexShader=`varying vec3 finishPoint;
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
      `))}})}function dE(r,e,t,n,i){const s=t.getObjectByName("PROP_Lamp"),a=s.getObjectByName("Opaline_shade"),o=new zl(i?128:256,{type:Ot,generateMipmaps:!0,minFilter:di}),l=new tf(.008,3,o);function c(){const p=a.visible;a.visible=!1;try{a.localToWorld(l.position.set(0,.035,0)),r.shadowMap.needsUpdate=!0,l.update(r,e)}finally{a.visible=p,r.shadowMap.needsUpdate=!0}}fE(s,o.texture);const u=new Set,h=[];a.traverse(p=>{p instanceof et&&(u.add(p),!(!(p.material instanceof At)||p.material.name!=="Emerald opaline")&&(p.material.emissive.set(3979370),h.push(p.material)))});function f(p){p.traverse(v=>{v instanceof et&&(v.receiveShadow=!0,v.castShadow=!u.has(v)&&![v.material].flat().some(x=>x.transparent||"transmission"in x&&x.transmission>0))})}f(t);for(const p of["ENV_Desk","ENV_Blotter"])t.getObjectByName(p)?.traverse(v=>{v instanceof et&&(v.castShadow=!1)});const d=new Lm(16764574,3.25,2.7,1.21,.47,.82);d.position.fromArray(n.find(p=>p.name==="Lamp | switch").position),d.target.position.set(-.1,-.04,-.05),d.castShadow=!0,d.shadow.mapSize.setScalar(2048),d.shadow.camera.near=.04,d.shadow.camera.far=2.7,d.shadow.focus=1,d.shadow.bias=i?-75e-5:-5e-4,d.shadow.normalBias=i?.0022:.00135,d.shadow.radius=i?1.75:3.5,d.shadow.intensity=i?.47:.9,i&&e.add(new wv(16772056,7753792,.28)),e.add(d,d.target),r.shadowMap.enabled=!0,r.shadowMap.type=ka,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const m=d.intensity,_=.42;for(const p of h)p.emissiveIntensity=_;let g=1;return{lamp:d.position.clone(),applyShadows:f,captureGlass:c,dispose:()=>o.dispose(),crackle(p,v,x){if(v){d.intensity=m;for(const A of h)A.emissiveIntensity=_;return}const y=Math.sin(p*37.1)*.018+Math.sin(p*91.7)*.011,T=Math.sin(p*6.3)>.965?-.09:0,w=Math.sin(p*53.4+Math.sin(p*17.2))>.992?.07:0;g=Ke.clamp(1+y+T+w,.86,1.08),d.intensity=m*g*x;for(const A of h)A.emissiveIntensity=_*g*x}}}const pE={uniforms:{tDiffuse:{value:null},frame:{value:0},grainSize:{value:1}},vertexShader:`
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
  `},qp={value:new L};function mE(r){const e=r?4:8,t=`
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
  `;return rt.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[\s\S]*?\) \* 0\.2;/,t)}function gE(r,e,t){const n=mE(t);qp.value.copy(e),r.traverse(i=>{if(i instanceof et)for(const s of[i.material].flat()){if(!(s instanceof At)||s.userData.atmosphere||i.name==="LUMEN_Core")continue;s.userData.atmosphere=!0;const a=s.onBeforeCompile;s.onBeforeCompile=(l,c)=>{a?.call(s,l,c),l.uniforms.lampWorld=qp,l.fragmentShader=l.fragmentShader.replace("#include <shadowmap_pars_fragment>",n),l.vertexShader=`varying vec3 atmosphereWorld;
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
        `)};const o=s.customProgramCacheKey.bind(s);s.customProgramCacheKey=()=>o()+"|atmosphere",s.needsUpdate=!0}})}function _E(r){const e=r.getObjectByName("ENV_Blotter"),t=e?.getObjectByName("Calfskin"),n=e?.getObjectByName("Bound_edge");if(!(t instanceof et)||!(n instanceof et)||!(n.material instanceof At))return;const s=new si().setFromBufferAttribute(n.geometry.attributes.position).getSize(new L),a=new si().setFromBufferAttribute(t.geometry.attributes.position).max.y+t.position.y,o=n.geometry;n.geometry=Xg(s.x+7e-4,s.z+7e-4,.0123,[[.001,5e-4],[2e-4,.00115],[0,.002],[25e-5,a-.00125],[.0014,a-25e-5],[.0021,a-18e-5]]),n.position.y=0,o.dispose(),n.material=n.material.clone(),n.material.color.set(5650221),n.material.roughness=.67;const l=e.children.filter(c=>c.name.startsWith("Pressed_perimeter"));for(const c of l.slice(1))c.visible=!1}const vE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sa extends ss{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(s,a,{type:Ot}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Ft(s,a,{type:Ot});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Ft(s,a,{type:Ot});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=vE;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _e(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(Xa.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,premultipliedAlpha:!0,blending:xl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new Ei,this._fsQuad=new Gl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new _e(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=sa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=sa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sa.BlurDirectionX=new _e(1,0);sa.BlurDirectionY=new _e(0,1);$n.ticker.lagSmoothing(0);const On=document.querySelector("#collection");On.innerHTML=`
  <div class="stage">
    <div class="layer" aria-hidden="true">
      <span class="annotation" hidden></span>
    </div>
    <div class="status" role="status" hidden></div>
    <div class="access"></div>
  </div>`;const He=On.querySelector(".stage"),$a=On.querySelector(".status"),qr=On.querySelector(".access"),ui=On.querySelector(".annotation"),qi=document.getElementById("desk-load"),xE=qi.querySelector(".load-detail span"),yE=qi.querySelector(".load-detail span:last-child"),xh=()=>new Promise(r=>requestAnimationFrame(()=>r()));function yh(r,e){xE.textContent=r,yE.textContent=Math.round(e)+"%",qi.style.setProperty("--loaded",String(e/100))}async function hr(r,e){yh(r,e),await xh()}He.inert=!0;qr.hidden=!0;const Ja="/private-collection/assets/",Tt=matchMedia("(prefers-reduced-motion: reduce)").matches;He.classList.toggle("phone",mt);const Ls=mt||(navigator.hardwareConcurrency||8)<=4,Hr=new URLSearchParams(location.search).has("verify"),Jc=r=>Tt?Math.min(r,.28):r;async function ME(r){const e=await fetch(Ja+r);if(!e.ok)throw new Error(r+" · "+e.status);return e.json()}async function SE(){const r=new jS;if(mt&&typeof DecompressionStream<"u")try{const e=await fetch(Ja+"collection-mobile.glb.gz");if(!e.ok||!e.body)throw new Error("Mobile model unavailable");const t=Number(e.headers.get("content-length"));let n=0;const i=new TransformStream({transform(o,l){n+=o.byteLength,t>0&&yh("Loading the studio",5+Math.min(1,n/t)*30),l.enqueue(o)}}),s=e.body.pipeThrough(i).pipeThrough(new DecompressionStream("gzip")),a=await new Response(s).arrayBuffer();return await r.parseAsync(a,Ja)}catch{}return r.loadAsync(Ja+"collection.glb",e=>{e.total&&yh("Loading the studio",5+e.loaded/e.total*30)})}function bE(){const r=[{antialias:mt,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1},{antialias:!1,alpha:!0,powerPreference:"default",failIfMajorPerformanceCaveat:!1},{antialias:!1,alpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1}];let e;for(const t of r)try{return new Om(t)}catch(n){e=n}throw e instanceof Error?e:new Error("WebGL 2 unavailable")}async function TE(){let r;const e=new Map;await hr("Loading the studio",3);const t=mt?void 0:qg(),n=mt?fetch(Ja+"dossier/desk-previews.json").then(I=>I.ok?I.json():{}).catch(()=>({})):void 0,i=bE(),s=i.getContext(),a=s.getExtension("WEBGL_debug_renderer_info"),o=!!a&&/swiftshader|llvmpipe|software/i.test(s.getParameter(a.UNMASKED_RENDERER_WEBGL)),l=Ls||o;i.toneMapping=Ul;const c=.72;i.toneMappingExposure=c,i.outputColorSpace=Et,i.setClearColor(855568),i.domElement.setAttribute("aria-label","Interactive collection"),He.prepend(i.domElement);const[u,h]=await Promise.all([SE(),ME("lights.json")]);await hr("Preparing the desk",39);const f=new lm;f.add(u.scene);const d=u.scene;d.updateMatrixWorld(!0);const m=Math.min(i.capabilities.getMaxAnisotropy(),l?8:16);d.traverse(I=>{if(I instanceof et){for(const W of Array.isArray(I.material)?I.material:[I.material])if(W instanceof At){for(const ve of[W.map,W.normalMap,W.roughnessMap,W.metalnessMap])ve&&ve.anisotropy!==m&&(ve.anisotropy=m,ve.needsUpdate=!0);W.name==="Aged brass"&&(W.roughness=.49),W.name.startsWith("Dark walnut")&&(W.roughness=.62),W.name==="Satin brass"&&(W.roughness=.43,W.envMapIntensity=.8,W.color.multiply(new Ye(.83,.71,.56)))}}}),_E(d),HS(d,m),He.dataset.batched=String(rw(d));function _(I){const W=d.getObjectByName(I);if(!(W instanceof vn))throw new Error(I);return W}const g=_("CAM_Initial"),p=g.clone();g.getWorldPosition(p.position),g.getWorldQuaternion(p.quaternion),p.aspect=16/9,p.near=mt?.055:.006,p.far=12,p.updateProjectionMatrix();const v=p.position.clone(),x=p.quaternion.clone(),y=_("CAM_Left").getWorldPosition(new L).sub(v),T=_("CAM_Right").getWorldPosition(new L).sub(v),w=VS(d,l),A=QT.map(I=>ew(d,I));if(mt){const I=(we,Ge,qe,Ae=1)=>{const je=d.getObjectByName(we);je.position.set(Ge,je.position.y,qe),je.scale.multiplyScalar(Ae)};I("PROP_Lamp",-.295,-.353,.77),I("PROP_Telephone",.096,-.332,.77),I("PROP_Nameplate",-.099,-.139,.83),I("ART_Unform",-.099,.071),I("ART_Lumen",.093,.143),I("ART_BadSignal",-.077,.256),I("PROP_Recorder",.094,.43,.88),d.getObjectByName("PROP_Recorder").rotation.y+=Math.PI/2;const W=d.getObjectByName("ENV_Blotter");W.position.set(0,W.position.y,.157),W.scale.x*=.54,W.scale.z*=.91;const ve=h.find(we=>we.name==="Lamp | switch");ve.position=[-.255,.43,-.29],d.updateMatrixWorld(!0)}const M=A.find(I=>I.spec.action==="contact"),b=A[0],D=b.material;D.emissiveIntensity=b.spec.idle,D.transparent=!0,D.depthWrite=!1;const R=d.getObjectByName("LUMEN_Core");R.geometry.computeBoundingBox();const N=R.geometry.boundingBox,U=new L;R.onBeforeRender=()=>R.worldToLocal(U.copy(p.position)),D.onBeforeCompile=I=>{I.uniforms.localEye={value:U},I.uniforms.coreCenter={value:N.getCenter(new L)},I.uniforms.coreRadius={value:N.getSize(new L).multiplyScalar(.5)},I.vertexShader=`varying vec3 corePoint;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
corePoint=position;`),I.fragmentShader=`varying vec3 corePoint;
uniform vec3 localEye,coreCenter,coreRadius;
`+I.fragmentShader,I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 origin=(localEye-coreCenter)/coreRadius;
      vec3 q=(corePoint-coreCenter)/coreRadius;
      vec3 ray=normalize(q-origin);
      vec3 closest=q-ray*dot(ray,q);
      float r=length(closest);
      float bands=sin(q.x*23.+sin(q.z*18.))*sin(q.y*13.+q.z*11.);
      diffuseColor.a=pow(1.-smoothstep(.05,.96,r),1.6)*(.65+.09*bands);
      outgoingLight=totalEmissiveRadiance*.96;
      #include <opaque_fragment>
    `)},R.renderOrder=1;const H=b.shell,V=H.material;V.opacity=.85;const O=d.getObjectByName("LUMEN_InternalStructure");O.renderOrder=2,b.shell.renderOrder=3;const B=dE(i,f,d,h,l),oe=Yw(d,En);await hr("Preparing the prints",51);const re=await hE(f,M.group,m,mt);B.applyShadows(re.group),B.applyShadows(re.holder),await hr("Setting the light",74),H.castShadow=!0,V.shadowSide=pi,gE(f,B.lamp,l),He.append(re.access);const ae=Math.min(o||Ls?0:devicePixelRatio>1.5?2:4,i.capabilities.maxSamples),se=new Ft(1,1,{type:Ot,samples:ae});mt&&i.setSize(1,1,!1);const z=new Lb(i,se);z.renderTarget1.samples=0,z.renderTarget1.depthBuffer=!1,z.addPass(new Ib(f,p));const Z=new pr(new _e(100,100),f,p,[]);Z.edgeGlow=0,Z.downSampleRatio=Ls?2:1,Z.edgeThickness=.46,Z.visibleEdgeColor.set(16776438),Z.hiddenEdgeColor.set(0),z.addPass(Z);const pe=new sa(new _e(1,1),.085,.28,1.08);z.addPass(pe);const j=new Ju(tw);j.uniforms.quiet.value=Tt?1:0,z.addPass(j),z.addPass(new Db);const k=new Ju(pE);z.addPass(k);let Q=0,Y=0;function Me(){if(!He.clientWidth||!He.clientHeight)return;Q=He.clientWidth,Y=He.clientHeight,p.aspect=Q/Y,p.updateProjectionMatrix();const I=mt?3e6:Ls?185e4:39e5,W=o&&!mt?1:Math.max(1,Math.min(Math.max(devicePixelRatio,Ls?1.5:1.25),Ls?3:2.5,Math.sqrt(I/(Q*Y))));i.setPixelRatio(W),i.setSize(Q,Y,!1),!mt&&(z.setPixelRatio(W),z.setSize(Q,Y),pe.setSize(Q*W,Y*W),k.uniforms.grainSize.value=Math.max(1,W*.8))}const Se=new ResizeObserver(Me);Se.observe(He),Me();let de,me="desk",Ce=!1,le=!1,ue;const he=jg();let be=he.shift,P=he.shift,Oe=he.vertical,Ie=he.vertical;const $=new Vp(be),ne=new Vp(Oe),E=new _e,S=new sf;S.near=p.near;const F=A.map(I=>new si().setFromObject(I.shell)),J=F[A.findIndex(I=>I.spec.action==="file")].getCenter(new L);let X="/",K=!1,ge;const fe={amount:0};let Ee=0;const Ve=()=>{i.shadowMap.needsUpdate=!0};He.dataset.context="active";const xe={amount:0},Te=$n.timeline({paused:!0,defaults:{ease:"power2.inOut"}}).to(xe,{amount:1,duration:Jc(.25)},0);function Ue(I){I!==r&&(r=I,He.dataset.hover=I?.spec.id||"",i.domElement.style.cursor=I?"pointer":"",I&&(!mt&&I.spec.route&&ll(I.spec.route),Z.selectedObjects=[I.shell],ui.textContent=I.spec.action==="recorder"&&oe.playing?"STOP":I.spec.label))}function ke(I){const W=He.getBoundingClientRect();E.set((I.clientX-W.left)/W.width*2-1,1-(I.clientY-W.top)/W.height*2)}function Fe(){S.setFromCamera(E,p);let I,W=1/0;for(const[we,Ge]of A.entries()){if(!Ge.group.visible||!S.ray.intersectsBox(F[we]))continue;const qe=S.intersectObject(Ge.shell,!0)[0];qe&&qe.distance<W&&(I=Ge,W=qe.distance)}if(!K&&fe.amount===0){const we=re.hitHolder(S);we!==void 0&&we<W&&(I=M,W=we)}const ve=K&&fe.amount>.92?re.hit(S):void 0;return ve&&ve.distance<W?{card:ve.index}:{artifact:I}}function it(I){return Math.sign(I)*Ke.smoothstep(Math.abs(I),.32,.99)}const G=i.domElement,Le=jw();let Re;await hr("Binding the dossier",79);const Pe=await qw(f,m,l,Tt,B.lamp,Le,await n),ye=mw(On,fs,I=>Pe.request(I),(I="card")=>Le.play(I),Pe.restoreLayout,{fibre:Pe.fibre,directions:()=>{const I=new L(.025,.01,.38),W=p.quaternion.clone().invert();return{lamp:B.lamp.clone().sub(I).applyQuaternion(W).normalize()}}},I=>Pe.printOrigin(I,p,G),Pe.takePrint,()=>cl("/contact"),En.setMusicPlaying);Pe.bind(I=>ye.document(I),Ve,ye.inspect);const ce=Pe.connect(G,p,()=>!ye.busy&&me==="inside"&&de?.spec.action==="file");mt||await Pe.prime(i,xh),G.addEventListener("pointermove",I=>{if(me==="desk")if(ke(I),le=I.pointerType!=="touch",ue&&ue.id===I.pointerId){const W=I.clientX-ue.x;Math.hypot(W,I.clientY-ue.y)>7&&(ue.moved=!0),!mt&&ue.moved&&!K&&fe.amount===0&&(P=Ke.clamp(ue.shift-W/Math.max(1,Q)*2.8,-1,1))}else le&&!K&&fe.amount===0&&(P=Tt?be:it(E.x)*.84,Ie=Tt?Oe:it(E.y)*.65)}),G.addEventListener("pointerleave",I=>{I.pointerType!=="touch"&&(le=!1)}),G.addEventListener("pointerdown",I=>{me!=="desk"||I.button!==0||(ke(I),ue={id:I.pointerId,x:I.clientX,y:I.clientY,shift:be,moved:!1},I.pointerType==="touch"&&G.setPointerCapture(I.pointerId))}),G.addEventListener("pointercancel",()=>{ue=void 0}),G.addEventListener("pointerup",I=>{if(me!=="desk"||ue?.id!==I.pointerId)return;ke(I);const W=ue.moved?void 0:Fe();if(ue=void 0,!!W){if(mt&&K&&W.card===void 0){fs();return}Hr&&(He.dataset.cardClick=String(W.card??"")),W.card!==void 0?W.card>=0&&re.activate(W.card):W.artifact?gi(W.artifact):K&&fs()}});function ze(I){const W=I?"STOP":"PLAY";He.dataset.playing=String(I);const ve=e.get("RECORDER");ve&&(ve.textContent=W),r?.spec.action==="recorder"&&(ui.textContent=W)}let Ze;for(const I of A){const W=document.createElement("button");W.className="activate",W.textContent=I.spec.label,W.dataset.artifact=I.spec.id,e.set(I.spec.id,W),I.spec.action==="recorder"&&(W.dataset.recorder=""),I.spec.action==="contact"&&W.setAttribute("aria-expanded","false"),I.spec.action==="file"&&(W.setAttribute("aria-haspopup","dialog"),W.setAttribute("aria-controls","archive")),W.addEventListener("focus",()=>{Ce=!0,Ue(I)}),W.addEventListener("blur",()=>{Ce=!1}),W.addEventListener("click",()=>{me==="desk"&&gi(I,W)}),qr.append(W)}En.bind(ze),document.addEventListener("keydown",I=>{if(me==="inside"&&de?.spec.action==="file"&&(I.key==="ArrowRight"||I.key==="ArrowLeft")){I.preventDefault(),Pe.request(I.key==="ArrowRight"?1:-1);return}I.key==="Escape"&&(I.defaultPrevented||Pf()!=="/"&&(I.preventDefault(),fs()))}),re.close.onclick=fs;function vt(I){if(I===K)return;const W=re.access.contains(document.activeElement);K=I,re.access.hidden=!0,e.get("TELEPHONE")?.setAttribute("aria-expanded",String(I)),I?(P=be,Ie=Oe,$.stop(),ne.stop()):W&&e.get("TELEPHONE")?.focus({preventScroll:!0}),mt&&(qr.hidden=I),He.dataset.contact=I?"opening":"returning",ge?.kill(),En.reverseContact();const ve=fe.amount;let we=ve;ge=$n.to(fe,{amount:I?1:0,duration:Jc(Q<550?1.55:1.45)*Math.abs((I?1:0)-fe.amount),ease:"none",onUpdate:()=>{re.place(fe.amount),we!==fe.amount&&En.contactMotion(we,fe.amount,Tt,we===ve),we=fe.amount,Ve()},onComplete:()=>{He.dataset.contact=I?"open":"closed",re.access.hidden=!I,I&&Ce&&re.focus(),I||(pa(),X==="/"&&fa(),er())}})}let Xe,bn=!0,Tn=!1,Dn=!1,Qi,Rr=!1,ls=0;function fa(){Ze?.isConnected&&Ze.focus({preventScroll:!0}),Ze=void 0}function gi(I,W){if(I.spec.action==="contact"){Pf()==="/contact"?fs():(Ze=W,cl("/contact"));return}if(I.spec.action==="recorder"){oe.toggleRecorder(),Ee=performance.now()+330;return}I.spec.action==="file"&&Le.unlock(),I.spec.route&&(Ze=W,cl(I.spec.route))}function Pr(){Xe=void 0,me="desk",He.dataset.phase=me,de=void 0,qr.hidden=!1,P=be,Ie=Oe,le=!1,$.stop(),ne.stop(),X==="/"&&fa(),er()}let wn,cs;function us(I){de=I,me="opening",He.dataset.phase=me;const W=p.position.clone(),ve=p.quaternion.clone();Hr&&(He.dataset.archiveCamera=W.toArray().map(ft=>ft.toFixed(5)).join(",")),ue=void 0,Ue(void 0),qr.hidden=!0,He.classList.add("archive-engaged"),Pe.reset();const we={slide:0,lid:0,view:0},Ge=new Je,qe=new yn,Ae=p.fov,je=p.zoom,tt=Tt?.3:mt?.85:1.78,nt=()=>{const ft=Tt?+(we.view>=.5):we.view;if(He.style.setProperty("--archive-height",String(ft)),(He.clientWidth!==Q||He.clientHeight!==Y)&&Me(),mt)p.zoom=Ke.lerp(je,1,ft),p.updateProjectionMatrix();else if(p.aspect<1){const nn=Ke.lerp(1.7777777777777777/p.aspect,1,ft);p.fov=Ke.radToDeg(2*Math.atan(Math.tan(Ke.degToRad(Ae*.5))*nn)),p.updateProjectionMatrix()}const Be=Pe.view(p.aspect);i.toneMappingExposure=c*(1+.85*ft),p.position.lerpVectors(W,Be.eye,ft),Ge.lookAt(Be.eye,Be.focus,p.up),p.quaternion.copy(ve).slerp(qe.setFromRotationMatrix(Ge),ft),p.updateMatrixWorld(),w.archiveView(ft),Pe.place(Tt?ft:we.slide,Tt?ft:we.lid),Hr&&(He.dataset.archiveSlide=we.slide.toFixed(3),He.dataset.archiveLid=we.lid.toFixed(3))},ct=()=>{me==="inside"&&de===I&&nt()};window.addEventListener("resize",ct),wn=$n.timeline({paused:!0,onUpdate:nt,onComplete:()=>{me="inside",He.dataset.phase=me,Pe.reveal(),ye.show()},onReverseComplete:()=>{window.removeEventListener("resize",ct),He.classList.remove("archive-engaged"),He.style.removeProperty("--archive-height"),wn=void 0,Pe.place(0,0),p.position.copy(W),p.quaternion.copy(ve),p.zoom=je,p.fov=Ae,Me(),Pr()}}),wn.to(we,{view:1,duration:tt,ease:"power2.inOut"},0).to(we,{slide:1,duration:tt*.47,ease:"power2.inOut"},tt*.13).to(we,{lid:1,duration:tt*.32,ease:"power2.inOut"},tt*.68).call(()=>Le.play("slide"),[],tt*.19).call(()=>Le.play(me==="opening"?"open":"close"),[],tt*.72),nt()}function da(I,W,ve){if(mt){Re=ve,ve&&(ce(),ye.hide()),de=I,me="inside",He.dataset.phase=me,Dn=!0,i.setAnimationLoop(null),On.hidden=!0,i.setSize(1,1,!1),He.dataset.context="paused",En.setProjectProgress(1),Lf(W),$l(W),If(W);return}const we=W==="/unform";En.cancelTransition(),Tn=!0;const Ge=ve?ye.snapshot():void 0;ve&&(ce(),ye.hide());const qe=++ls;bn=!1,Lf(W).then(()=>{qe!==ls||me!=="opening"||($l(W),bn=!0)}),He.classList.add("transitioning"),de=I,me="opening",He.dataset.phase=me,Ue(void 0),qr.hidden=!0;const Ae=p.position.clone(),je=p.quaternion.clone();Yg(be,Oe),Hr&&(He.dataset.savedCamera=Ae.toArray().map(Vt=>Vt.toFixed(5)).join(","));const tt=I.world(I.focus),nt=I.world(I.target),ct=Ae.clone().sub(tt).normalize(),ft=nt.clone().addScaledVector(ct,I.spec.core?.055:.82),Be=tt.clone().addScaledVector(ct,I.spec.core?.26:.82),nn=new gm([Ae,Be,ft]),at={camera:0},Dt=Jc(ve&&!we?1.12:I.spec.transition.duration),on=I.material;if(Xe=$n.timeline({paused:!0,onUpdate(){En.setProjectProgress(this.progress())},onComplete:()=>{me="inside",He.dataset.phase=me,Qi=W},onReverseComplete:()=>{p.position.copy(Ae),p.quaternion.copy(je),Hr&&(He.dataset.restoredCamera=p.position.toArray().map(Vt=>Vt.toFixed(5)).join(",")),on&&(on.emissiveIntensity=I.spec.idle),we&&(w.set(0,i),On.style.maskImage=""),Ge?.photo.remove(),Df(),Nf(),He.classList.remove("transitioning"),j.uniforms.amount.value=j.uniforms.cut.value=0,ve?(Xe=void 0,de=ve,me="inside",He.dataset.phase=me,ye.show(),er()):Pr()}}),Ge){const{photo:Vt,bounds:Nn}=Ge,dt=Nn.width,Ct=Nn.height,pn=Math.max(innerWidth/dt,innerHeight/Ct);Vt.style.width=dt+"px",Vt.style.height=Ct+"px",Xe.fromTo(Vt,{x:Nn.x,y:Nn.y,scale:1,rotation:-1.3,opacity:1},{x:(innerWidth-dt)/2,y:(innerHeight-Ct)/2,scale:pn*1.04,rotation:0,duration:Dt*.65,ease:"power3.inOut"},0),Xe.to(Vt,{opacity:0,duration:Dt*.4,ease:"sine.inOut"},Dt*.44)}if(we){const Vt=new yn,Nn=new Je,dt=new L(.28,1,.62).normalize(),Ct=nt.clone();Xe.to(at,{camera:1,duration:Dt,ease:"none",onUpdate:()=>{const pn=at.camera,Gt=Ke.smootherstep(pn,0,.425),_i=Ke.smootherstep(pn,.58,1),tr=.089/(Math.tan(Ke.degToRad(p.fov*.5))*Math.min(1,p.aspect));Ct.copy(nt).addScaledVector(dt,Ke.lerp(tr,.084,_i)),p.position.lerpVectors(Ae,Ct,Tt?0:Gt),Vt.setFromRotationMatrix(Nn.lookAt(p.position,nt,p.up)),p.quaternion.copy(je).slerp(Vt,Ke.smoothstep(Gt,0,.86)),w.set(Tt?0:Ke.clamp((pn-.29)/.6,0,1),i);const ma=Ke.smootherstep(pn,Tt?0:.86,1),Zl=ma*60;On.style.maskImage=ma>0?`radial-gradient(ellipse closest-side,transparent ${Zl*2.7}%,black ${Zl*2.7+Math.min(14,Zl)}%)`:""}},0);return}Xe.to(at,{camera:1,duration:Dt,ease:"power2.inOut",onUpdate:()=>{if(Tt||ve||I.spec.id==="BAD_SIGNAL")return;I.spec.core?nn.getPoint(at.camera,p.position):p.position.lerpVectors(Ae,ft,at.camera);const Vt=new Je().lookAt(p.position,nt,p.up);p.quaternion.copy(je).slerp(new yn().setFromRotationMatrix(Vt),Ke.smoothstep(at.camera,0,.49))}},0),on&&!Tt&&!ve&&Xe.to(on,{emissiveIntensity:I.spec.transition.peak,duration:Dt*.48,ease:"power2.inOut"},0).to(on,{emissiveIntensity:I.spec.idle,duration:Dt*.52,ease:"power2.inOut"},Dt*.48),I.spec.core?Xe.to(j.uniforms.amount,{value:1,duration:Dt*.75,ease:"none"},Dt*.25):(j.uniforms.mode.value=I.spec.id==="BAD_SIGNAL"?1:2,Xe.to(j.uniforms.cut,{value:1,duration:Dt,ease:"none"},0))}function hs(){if(!(me!=="opening"&&me!=="inside")){if(me="returning",He.dataset.phase=me,ls++,mt&&Dn){Df(),On.hidden=!1,Dn=!1,He.dataset.context="active",En.setProjectProgress(0),Me(),Fi.getDelta(),i.setAnimationLoop(De),Re?(de=Re,Re=void 0,me="inside",He.dataset.phase=me,ye.show(),er()):Pr();return}if(de?.spec.action==="file"){ye.hide(),ce();const I=Pe.prepareStow();if(I){const W={amount:0};Le.play("turn",.7),cs=$n.to(W,{amount:1,duration:Tt?.1:.42,ease:"power2.inOut",onUpdate:()=>I(W.amount),onComplete:()=>{cs=void 0,Le.play("land",.7)}})}wn?.time()===0&&wn.time(1e-4,!0);return}if(En.cancelTransition(),Tn=!!Xe&&Xe.progress()>(de?.spec.id==="UNFORM"?.41:.16),Dn){const I=de?.spec.route;I&&$l(I),Dn=!1,On.hidden=!1,Me(),Rr||(He.dataset.context="active"),Fi.getDelta(),i.setAnimationLoop(De)}Xe?.time()===0&&Xe.progress(1,!0).progress(0)}}function er(){if(me!=="desk"){if(me==="inside"&&de?.spec.action==="file"){const W=A.find(ve=>!ve.spec.action&&ve.spec.route===X);if(W){da(W,X,de);return}}de?.spec.route!==X&&hs();return}if(X==="/contact"){vt(!0);return}if(K){vt(!1);return}if(fe.amount>0)return;const I=A.find(W=>W.spec.route===X);I?.spec.action==="file"?us(I):I?.spec.route&&da(I,I.spec.route)}G.addEventListener("webglcontextlost",I=>{I.preventDefault(),Rr=!0,He.dataset.context="lost",$a.hidden=!1,$a.textContent="Graphics interrupted. Restoring the scene…"}),G.addEventListener("webglcontextrestored",()=>{Rr=!1,B.captureGlass(),w.capture(i,f),Ve(),Dn||Me(),He.dataset.context=Dn?"paused":"active",$a.hidden=!0});const Fi=new Wv,Lr=new L,yo=new _e(.5,.5),Ir=new _e,Mo=new L;function Kl(I){const W=I.world(I.anchor).project(p),ve=(W.x/2+.5)*Q,we=(.5-W.y/2)*Y;ui.hidden=!1,ui.style.left=`${Ke.clamp(ve-ui.offsetWidth/2,8,Math.max(8,Q-ui.offsetWidth-8))}px`,ui.style.top=`${Ke.clamp(we-ui.offsetHeight-12,8,Math.max(8,Y-ui.offsetHeight-8))}px`,ui.style.opacity=String(xe.amount)}function pa(){const I=be<0?y:T,W=Math.abs(be),ve=rE(fe.amount);i.toneMappingExposure=c*(1+1.35*ve);const we=mt?1:1-Ke.smoothstep(Q,430,750);p.position.copy(v).add(Mo.set(I.x*W,I.y*W*W,I.z*W*W-Oe*.025)),p.quaternion.copy(x),mt&&(p.position.set(0,2.25,.84),p.lookAt(0,0,.006));const Ge=mt?Math.min(1,p.aspect/.512):1;let qe=1;if(ve>0){const je=Mo,tt=new L;qe=sE(re.focusPoint,we,Ir,je,tt),p.position.lerp(tt,ve);const nt=new Je().lookAt(p.position,je,p.up);p.quaternion.slerp(new yn().setFromRotationMatrix(nt),ve)}mt&&(qe*=Math.min(1,p.aspect/1.42));const Ae=Ke.lerp(Ge,qe,ve);p.zoom!==Ae&&(p.zoom=Ae,p.updateProjectionMatrix()),p.updateMatrixWorld()}async function C(){if(!mt){const I=new Ft(48,48,{type:Ot,samples:ae}),W=Pe.view(p.aspect),ve=p.clone();ve.position.copy(W.eye),ve.lookAt(W.focus),ve.updateMatrixWorld();const we=i.getRenderTarget();try{Pe.reset(),Pe.place(1,1),Pe.reveal(),i.setRenderTarget(I),await i.compileAsync(f,ve),i.render(f,ve),await hr("Setting the light",85),Pe.reset(),Pe.place(1,0),i.render(f,ve)}finally{i.setRenderTarget(we),I.dispose(),Pe.place(0,0)}}B.captureGlass(),w.capture(i,f),await hr("Finishing the studio",92),mt||(Z.selectedObjects=[b.shell],Z.enabled=!0,j.enabled=!0,j.uniforms.amount.value=.38,z.readBuffer=z.renderTarget2,z.writeBuffer=z.renderTarget1,z.render()),Z.selectedObjects=[],Z.enabled=!1,j.enabled=!1,j.uniforms.amount.value=0,z.readBuffer=z.renderTarget2,z.writeBuffer=z.renderTarget1,mt?i.render(f,p):z.render(),await t,await hr("Ready",100),await xh()}if(pa(),await C(),!En.playing){const I=qi.querySelector(".enter-studio");qi.classList.add("waiting"),I.hidden=!1,I.focus({preventScroll:!0}),await new Promise(W=>{qi.querySelector(".load-file").addEventListener("click",()=>{En.enter(),I.disabled=!0,W()},{once:!0})})}if(mt){const I=navigator.connection;!I?.saveData&&!["slow-2g","2g"].includes(I?.effectiveType??"")&&(ll("/bad-signal"),ll("/unform"))}const q=performance.now();Fi.getDelta(),He.dataset.phase="desk",He.dataset.ready="true",He.dataset.contact="closed",qr.hidden=!1,He.inert=!1,qi.classList.add("done"),setTimeout(()=>qi.remove(),360),window.addEventListener("pagehide",I=>{I.persisted?oe.stop():oe.dispose(),i.setAnimationLoop(null),!I.persisted&&(Se.disconnect(),$n.globalTimeline.clear(),z.passes.forEach(W=>W.dispose()),z.dispose(),ye.dispose(),w.dispose(),B.dispose(),Pe.dispose(),i.dispose(),i.forceContextLoss())}),window.addEventListener("pageshow",I=>{I.persisted&&!Dn&&(Fi.getDelta(),i.setAnimationLoop(De))});let ie=0,te=0,ee=0;function De(){if(On.hidden)return;if(mt){const Ae=performance.now();if(me==="desk"&&Ae-q>1e3&&!ge?.isActive()&&Ae>Ee&&Ae-ee<100&&!i.shadowMap.needsUpdate)return;ee=Ae}const I=Fi.getDelta(),W=Math.min(.09,I),ve=Te.time()+(r?W:-W);Te.time(Ke.clamp(ve,0,Te.duration()));const we=Tt?1:Ke.smoothstep(performance.now()-q,75,820);if(B.crackle(Fi.elapsedTime,Tt,we),w.warmup(we),wn&&de?.spec.action==="file"&&!cs&&(me==="opening"||me==="returning")){const Ae=me==="opening"?W:-W*1.22;wn.time(Ke.clamp(wn.time()+Ae,0,wn.duration()))}if(Xe&&(me==="opening"||me==="returning")){const Ae=de?.spec.id==="UNFORM",je=me==="returning",tt=Ae&&je?1.38:1,nt=je?-W*tt:W,ct=me==="opening"&&!bn?Xe.duration()*.43:Xe.duration(),ft=me==="opening"?1-Xe.progress():Xe.progress(),Be=Ae?je?.105:.355:de?.spec.id==="LUMEN"?.18:.08;Tn&&de&&(!Ae||bn||je)&&ft<=1-(Tt?0:Be)&&(Tn=!1,En.transition(de.spec.id,je,Xe.duration()*ft/tt)),Xe.time(Ke.clamp(Xe.time()+nt,0,ct))}if(Dn)return;if(me==="inside"&&de?.spec.action==="file"&&Pe.follow(W,!!ye.busy),me==="desk"){const Ae=Math.min(.3,I);be=$.settle(P,Ae,Tt?11:4.7),Oe=ne.settle(Ie,Ae,Tt?11:4.7);const je=K&&le&&!Ce&&!ue,tt=1-Math.exp(-W*8);if(Ir.x=Ke.lerp(Ir.x,je&&!Tt?E.x:0,tt),Ir.y=Ke.lerp(Ir.y,je&&!Tt?E.y:0,tt),pa(),!Ce){const nt=le&&!ue?Fe():void 0;Ue(nt?.artifact),re.highlight(nt?.card??-1),Hr&&(He.dataset.cardHit=String(nt?.card??"")),G.style.cursor=nt?.artifact||(nt?.card??-1)>=0?"pointer":""}}const Ge=r||A.find(Ae=>Z.selectedObjects[0]===Ae.shell),qe=Ge===M&&fe.amount>.003;if(Ge&&xe.amount>.001&&!qe?Kl(Ge):ui.hidden=!0,Z.enabled=xe.amount>.012&&!qe,Z.edgeStrength=xe.amount*1.25,de&&Xe&&(Lr.copy(de.world(de.target)).project(p),j.uniforms.center.value.set(Ke.clamp(Lr.x*.5+.5,0,1),Ke.clamp(Lr.y*.5+.5,0,1)).lerp(yo,Ke.smoothstep(j.uniforms.amount.value,.35,.9)),wn&&j.uniforms.center.value.copy(yo),j.uniforms.time.value=Xe.time(),de.spec.route&&Kg(de.spec.route,He.getBoundingClientRect()),!Tt&&de.spec.id==="BAD_SIGNAL"&&me!=="inside"&&Zg(Xe.progress(),me==="returning")),j.enabled=j.uniforms.amount.value>1e-4||j.uniforms.cut.value>1e-4,te+=W,k.uniforms.frame.value=Tt?0:Math.floor(te*12)%128,performance.now()<Ee&&Ve(),Rr||(i.info.reset(),i.info.autoReset=!1,z.readBuffer=z.renderTarget2,z.writeBuffer=z.renderTarget1,mt?i.render(f,p):z.render()),Qi){const Ae=Qi;Qi=void 0,Nf(),Dn=!0,On.hidden=!0,i.setAnimationLoop(null),i.setSize(1,1,!1),z.setSize(1,1),Rr||(He.dataset.context="paused"),If(Ae)}if(Hr&&++ie%3===0){He.dataset.camera=p.position.toArray().map(nt=>nt.toFixed(5)).join(","),He.dataset.cameraSettled=String(be===P&&Oe===Ie),He.dataset.fps=Math.round(1/Math.max(.001,I)).toString(),He.dataset.journey=Xe?.time().toFixed(2)||"",He.dataset.calls=String(i.info.render.calls);const Ae=b.world(b.target).project(p);He.dataset.target=`${(Ae.x*.5+.5)*Q},${(.5-Ae.y*.5)*Y}`,He.dataset.cardSlide=fe.amount.toFixed(3);const je=re.linkPoint(2,Lr).project(p);He.dataset.cardLink=`${(je.x*.5+.5)*Q},${(.5-je.y*.5)*Y}`;const tt=Lr.copy(J).project(p);He.dataset.nameplatePoint=`${tt.x*.5+.5},${.5-tt.y*.5}`}}return i.setAnimationLoop(De),{hasArchive:()=>!!wn,setRoute(I){X=I,er()}}}const EE=TE().catch(r=>{En.dispose(),console.error(r),qi.remove(),He.inert=!1,$a.hidden=!1,$a.textContent="The scene could not load. Reload the page or check WebGL 2 support."});export{EE as deskReady};
