var Wd=0,Ih=1,Xd=2;var Zs=1,qd=2,Xr=3,ys=0,Mn=1,Ni=2,$s=0,qr=1,ns=2,Lh=3,Dh=4,Yd=5;var Js=100,Zd=101,$d=102,Jd=103,Kd=104,jd=200,Qd=201,ef=202,tf=203,Nh=204,Uh=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,el=0,tl=1,nl=2,Rr=3,il=4,sl=5,rl=6,al=7,Nl=0,df=1,ff=2,Ui=0,Fh=1,Oh=2,Bh=3,zh=4,Gh=5,kh=6,$a=7;var Vh=300,is=301,Ms=302,Ja=303,Ka=304,Vn=1e3,Ti=1001,ol=1002,$t=1003,Ul=1004;var Hh=1005;var On=1006,pf=1007;var Ks=1008;var Xn=1009,Wh=1010,Xh=1011,Yr=1012,Fl=1013,_i=1014,ei=1015,xi=1016,Ol=1017,Bl=1018,js=1020,qh=35902,Yh=35899,Zh=1021,$h=1022,vi=1023,Ai=1026,Fi=1027,zl=1028,Gl=1029,Ss=1030,kl=1031;var Vl=1033,ja=33776,Qa=33777,eo=33778,to=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,$l=37496,Jl=37488,Kl=37489,no=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,io=36285,xc=36286;var va=2300,ll=2301,jo=2302,_h=2303,xh=2400,vh=2401,yh=2402;var mf=3200,Zr=3201;var so=0,gf=1,ss="",Fn="srgb",ya="srgb-linear",Ma="linear",Ft="srgb";var Qo=7680;var _f=519,xf=512,vf=513,yf=514,Jh=515,Mf=516,Sf=517,Kh=518,jh=519,bf=35044;var Qh="300 es",ii=2e3,Pr=2001;function i0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var s0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(s0.Float16Array=Float16Array);function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Sa("canvas");return i.style.display="block",i}var td={},Ir=null;function eu(...i){let e="THREE."+i.shift();Ir?Ir("log",e,...i):console.log(e,...i)}function wf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=wf(i);let e="THREE."+i.shift();if(Ir)Ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=wf(i);let e="THREE."+i.shift();if(Ir)Ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in td||(td[e]=!0,tt(...i))}function Af(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ef={[el]:el,[nl]:rl,[il]:il,[Rr]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:Rr},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Er=Math.PI/180,zs=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function a0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function o0(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function l0(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function c0(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(nd=i);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g0(i){return i*Er}function _0(i){return i*zs}function x0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function v0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function y0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var iu={DEG2RAD:Er,RAD2DEG:zs,generateUUID:Qs,clamp:yt,euclideanModulo:tu,mapLinear:a0,inverseLerp:o0,lerp:ga,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:u0,randInt:d0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:ro,setQuaternionFromProperEuler:y0,normalize:Rf,denormalize:Cf},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+d*x;m<0&&(u=-u,p=-p,g=-g,x=-x,m=-m);let _=1-o;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);_=Math.sin(_*y)/v,o=Math.sin(o*y)/v,l=l*_+u*o,c=c*_+p*o,h=h*_+g*o,d=d*_+x*o}else{l=l*_+u*o,c=c*_+p*o,h=h*_+g*o,d=d*_+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new F,id=new Ci,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],_=s[6],y=s[1],v=s[4],b=s[7],T=s[2],S=s[5],f=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*v+l*S,r[6]=a*_+o*b+l*f,r[1]=c*x+h*y+d*T,r[4]=c*m+h*v+d*S,r[7]=c*_+h*b+d*f,r[2]=u*x+p*y+g*T,r[5]=u*m+p*v+g*S,r[8]=u*_+p*b+g*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new dt,sd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ya]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Ct=M0();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Sa("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var b0=0,Yc=new F,Bn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=On,a=Ks,o=vi,l=Xn,c=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Qs(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Vh;Bn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,T=(_+1)/2,S=(h+u)/4,f=(d+x)/4,M=(g+m)/4;return v>b&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=f/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,x,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=p,_[7]=g,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,w0)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),hs.crossVectors(n,Yn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),hs.crossVectors(n,Yn)),hs.normalize(),_o.crossVectors(Yn,hs),s[0]=hs.x,s[4]=_o.x,s[8]=Yn.x,s[1]=hs.y,s[5]=_o.y,s[9]=Yn.y,s[2]=hs.z,s[6]=_o.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],_=n[14],y=n[3],v=n[7],b=n[11],T=n[15],S=s[0],f=s[4],M=s[8],C=s[12],E=s[1],I=s[5],U=s[9],P=s[13],z=s[2],L=s[6],V=s[10],k=s[14],O=s[3],B=s[7],W=s[11],H=s[15];return r[0]=a*S+o*E+l*z+c*O,r[4]=a*f+o*I+l*L+c*B,r[8]=a*M+o*U+l*V+c*W,r[12]=a*C+o*P+l*k+c*H,r[1]=h*S+d*E+u*z+p*O,r[5]=h*f+d*I+u*L+p*B,r[9]=h*M+d*U+u*V+p*W,r[13]=h*C+d*P+u*k+p*H,r[2]=g*S+x*E+m*z+_*O,r[6]=g*f+x*I+m*L+_*B,r[10]=g*M+x*U+m*V+_*W,r[14]=g*C+x*P+m*k+_*H,r[3]=y*S+v*E+b*z+T*O,r[7]=y*f+v*I+b*L+T*B,r[11]=y*M+v*U+b*V+T*W,r[15]=y*C+v*P+b*k+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],_=e[15],y=l*p-c*u,v=o*p-c*d,b=o*u-l*d,T=a*p-c*h,S=a*u-l*h,f=a*d-o*h;return t*(x*y-m*v+_*b)-n*(g*y-m*T+_*S)+s*(g*v-x*T+_*f)-r*(g*b-x*S+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],_=e[15],y=t*o-n*a,v=t*l-s*a,b=t*c-r*a,T=n*l-s*o,S=n*c-r*o,f=s*c-r*l,M=h*x-d*g,C=h*m-u*g,E=h*_-p*g,I=d*m-u*x,U=d*_-p*x,P=u*_-p*m,z=y*P-v*U+b*I+T*E-S*C+f*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/z;return e[0]=(o*P-l*U+c*I)*L,e[1]=(s*U-n*P-r*I)*L,e[2]=(x*f-m*S+_*T)*L,e[3]=(u*S-d*f-p*T)*L,e[4]=(l*E-a*P-c*C)*L,e[5]=(t*P-s*E+r*C)*L,e[6]=(m*b-g*f-_*v)*L,e[7]=(h*f-u*b+p*v)*L,e[8]=(a*U-o*E+c*M)*L,e[9]=(n*E-t*U-r*M)*L,e[10]=(g*S-x*b+_*y)*L,e[11]=(d*b-h*S-p*y)*L,e[12]=(o*C-a*I-l*M)*L,e[13]=(t*I-n*C+s*M)*L,e[14]=(x*v-g*T-m*y)*L,e[15]=(h*T-d*v+u*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,x=a*h,m=a*d,_=o*d,y=l*c,v=l*h,b=l*d,T=n.x,S=n.y,f=n.z;return s[0]=(1-(x+_))*T,s[1]=(p+b)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+_))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+v)*f,s[9]=(m-y)*f,s[10]=(1-(u+x))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ii,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ii)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ii)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new F,hi=new It,T0=new F(0,0,0),w0=new F(1,1,1),hs=new F,_o=new F,Yn=new F,ad=new It,od=new Ci,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A0=0,ld=new F,mr=new Ci,Yi=new It,xo=new F,la=new F,E0=new F,C0=new Ci,cd=new F(1,0,0),hd=new F(0,1,0),ud=new F(0,0,1),dd={type:"added"},R0={type:"removed"},gr={type:"childadded",child:null},Zc={type:"childremoved",child:null},$c=!0,Jc=!0,rn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ri,n=new Ci,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new dt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(la,xo,this.up):Yi.lookAt(xo,la,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Yi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),gr.child=e,this.dispatchEvent(gr),gr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,C0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=e}};rn.DEFAULT_UP=new F(0,1,0);var Ge=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=tu(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return Ct.workingToColorSpace(Rn.copy(this),e),Math.round(yt(Rn.r*255,0,255))*65536+Math.round(yt(Rn.g*255,0,255))*256+Math.round(yt(Rn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Fn){Ct.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Ns),ui.s===0&&(ui.h=Ns.h),Ns.s===0&&(Ns.h=ui.h);let n=ga(ui.h,Ns.h,t),s=ga(ui.s,Ns.s,t),r=ga(ui.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new $e;$e.NAMES=Pf;var Ur=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},an=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new F,Zi=new F,jc=new F,$i=new F,_r=new F,xr=new F,fd=new F,Qc=new F,eh=new F,th=new F,nh=new Vt,ih=new Vt,sh=new Vt,Fr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Zi.subVectors(n,t),jc.subVectors(e,t);let a=di.dot(di),o=di.dot(Zi),l=di.dot(jc),c=Zi.dot(Zi),h=Zi.dot(jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Zi.subVectors(e,t),di.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),di.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,n),xr.subVectors(r,n),Qc.subVectors(e,n);let l=_r.dot(Qc),c=xr.dot(Qc);if(l<=0&&c<=0)return t.copy(n);eh.subVectors(e,s);let h=_r.dot(eh),d=xr.dot(eh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_r,a);th.subVectors(e,r);let p=_r.dot(th),g=xr.dot(th);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xr,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return fd.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(fd,o);let _=1/(m+x+u);return a=x*_,o=u*_,t.copy(n).addScaledVector(_r,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),yo.subVectors(this.max,ca),vr.subVectors(e.a,ca),yr.subVectors(e.b,ca),Mr.subVectors(e.c,ca),!rh(I0,vr,yr,Mr,yo)))return!1;us.subVectors(yr,vr),ds.subVectors(Mr,yr),Us.subVectors(vr,Mr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Us.z,Us.y,us.z,0,-us.x,ds.z,0,-ds.x,Us.z,0,-Us.x,-us.y,us.x,0,-ds.y,ds.x,0,-Us.y,Us.x,0];return rh(t,vr,yr,Mr,yo)?(Mo.crossVectors(us,ds),t=[Mo.x,Mo.y,Mo.z],rh(t,vr,yr,Mr,yo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,vo=new Hn,vr=new F,yr=new F,Mr=new F,us=new F,ds=new F,Us=new F,ca=new F,yo=new F,Mo=new F,Fs=new F,I0=[1,0,0,0,1,0,0,0,1];function rh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new F,So=new pe,L0=0,Pn=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.array)}};var Ta=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},D0=new Hn,ha=new F,ah=new F,Pi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):D0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(ah)),this.expandByPoint(ha.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},N0=0,ni=new It,oh=new rn,Sr=new F,Zn=new Hn,ua=new Hn,Si=new F,bo=new F,To=new F,Bt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?wa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Zn.min),To.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(Zn.min,ua.min),To.addVectors(Zn.max,ua.max),Zn.expandByPoint(bo),Zn.expandByPoint(To)):(Zn.expandByPoint(ua.min),Zn.expandByPoint(ua.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(e,c),Si.add(Sr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,d=new F,u=new F,p=new pe,g=new pe,x=new pe,m=new F,_=new F;function y(C,E,I){c[C]=c[E]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(p),x.sub(p);let U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(U),_.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(U),o[C].add(m),o[E].add(m),o[I].add(m),l[C].add(_),l[E].add(_),l[I].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,E=v.length;C<E;++C){let I=v[C],U=I.start,P=I.count;for(let z=U,L=Math.min(e.count,U+P);z<L;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new F,T=new F,S=new F,f=new F;function M(C){S.fromBufferAttribute(s,C),f.copy(S);let E=o[C];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),T.crossVectors(f,E);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,U)}for(let C=0,E=n.count;C<E;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let _=0;_<h;_++)u[g++]=c[p++]}return new Pn(u,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lh=new F,U0=new F,F0=new dt,pi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lh.subVectors(n,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F0.getNormalMatrix(e),s=this.coplanarPoint(lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},O0=0,mi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=qr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ki=new F,ch=new F,wo=new F,Ao=new F,Gs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Ao.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=Ao.dot(this.direction),l=-Ao.dot(wo),c=Ao.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ch).addScaledVector(wo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,_=n.x-a.x,y=n.y-a.y,v=n.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),f,M,C,E,I,U,P,z,L,V,k,O;if(b>=T&&b>=S?(C=l,U=d,L=g,O=_,l>=0?(f=c,M=h,E=u,I=p,P=x,z=m,V=y,k=v):(f=h,M=c,E=p,I=u,P=m,z=x,V=v,k=y)):T>=S?(C=c,U=u,L=x,O=y,c>=0?(f=h,M=l,E=p,I=d,P=m,z=g,V=v,k=_):(f=l,M=h,E=d,I=p,P=g,z=m,V=_,k=v)):(C=h,U=p,L=m,O=v,h>=0?(f=l,M=c,E=d,I=u,P=g,z=x,V=_,k=y):(f=c,M=l,E=u,I=d,P=x,z=g,V=y,k=_)),C===0)return null;let B=f/C,W=M/C,H=1/C,J=E-B*U,re=I-W*U,q=P-B*L,xe=z-W*L,le=V-B*O,we=k-W*O,ce=le*xe-we*q,Ue=J*we-re*le,Ke=q*re-xe*J;if(s){if(ce<0||Ue<0||Ke<0)return null}else if((ce<0||Ue<0||Ke<0)&&(ce>0||Ue>0||Ke>0))return null;let De=ce+Ue+Ke;if(De===0)return null;let Ye=H*(ce*U+Ue*L+Ke*O);return(De>0?Ye<0:Ye>0)?null:this.at(Ye/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new It,Os=new Gs,Eo=new Pi,md=new F,Co=new F,Ro=new F,Po=new F,gd=new F,_d=new F,xd=new F,Io=new pe,Lo=new pe,Do=new pe,hh=new Vt,No=new Vt,vd=new F,Uo=new F,jt=class extends rn{constructor(e=new Bt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){No.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(hh.fromBufferAttribute(a[c],t),o?No.addScaledVector(hh,d):No.addScaledVector(hh.sub(n),d))}n.add(No)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Eo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Eo,md)===null||Os.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],_=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,T=v;b<T;b+=3){let S=o.getX(b),f=o.getX(b+1),M=o.getX(b+2);s=Fo(this,_,e,n,c,h,d,S,f,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,_=x;m<_;m+=3){let y=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);s=Fo(this,a,e,n,c,h,d,y,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],_=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,T=v;b<T;b+=3){let S=b,f=b+1,M=b+2;s=Fo(this,_,e,n,c,h,d,S,f,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,_=x;m<_;m+=3){let y=m,v=m+1,b=m+2;s=Fo(this,a,e,n,c,h,d,y,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function B0(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ys,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:i}}function Fo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Co),i.getVertexAttribute("position",l,Ro),i.getVertexAttribute("position",c,Po);let h=B0(i,e,t,n,Co,Ro,Po,vd);if(h){let d=new F;Fr.getBarycoord(vd,Co,Ro,Po,d),s&&(i.getVertexAttribute("uv",o,Io),i.getVertexAttribute("uv",l,Lo),i.getVertexAttribute("uv",c,Do),h.uv=new pe().addScaledVector(Io,d.x).addScaledVector(Lo,d.y).addScaledVector(Do,d.z)),r&&(i.getVertexAttribute("uv1",o,Io),i.getVertexAttribute("uv1",l,Lo),i.getVertexAttribute("uv1",c,Do),h.uv1=new pe().addScaledVector(Io,d.x).addScaledVector(Lo,d.y).addScaledVector(Do,d.z)),a&&(i.getVertexAttribute("normal",o,gd),i.getVertexAttribute("normal",l,_d),i.getVertexAttribute("normal",c,xd),h.normal=new F().addScaledVector(gd,d.x).addScaledVector(_d,d.y).addScaledVector(xd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Fr.getNormal(Co,Ro,Po,u.normal),h.face=u,h.barycoord=d}return h}var Aa=class extends Bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=$t,h=$t,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new It,yd=new It,Oo=[],Md=new Hn,z0=new It,da=new jt,fa=new Pi,ks=class extends jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Md.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),fa.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),yd.multiplyMatrices(n,br),da.matrixWorld=yd,da.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,zl,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Pi,G0=new pe(.5,.5),Bo=new F,ps=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],x=r[9],m=r[10],_=r[11],y=r[12],v=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,_-g,T-y).normalize(),s[1].setComponents(c+a,p+h,_+g,T+y).normalize(),s[2].setComponents(c+o,p+d,_+x,T+v).normalize(),s[3].setComponents(c-o,p-d,_-x,T-v).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,_-m,T-b).normalize();else if(s[4].setComponents(c-l,p-u,_-m,T-b).normalize(),t===ii)s[5].setComponents(c+l,p+u,_+m,T+b).normalize();else if(t===Pr)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=G0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new It,dl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Or=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new F,pl=new F,bd=new It,pa=new Gs,zo=new Pi,uh=new F,Td=new F,ml=class extends rn{constructor(e=new Bt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);e.setAttribute("lineDistance",new rt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;bd.copy(s).invert(),pa.copy(e.ray).applyMatrix4(bd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let _=h.getX(x),y=h.getX(x+1),v=Go(this,e,pa,l,_,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),_=Go(this,e,pa,l,x,m,g-1);_&&t.push(_)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let _=Go(this,e,pa,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=Go(this,e,pa,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Go(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fl.fromBufferAttribute(o,s),pl.fromBufferAttribute(o,r),t.distanceSqToSegment(fl,pl,uh,Td)>n)return;uh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wd=new F,Ad=new F,Ca=class extends ml{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wd.fromBufferAttribute(t,s),Ad.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wd.distanceTo(Ad);e.setAttribute("lineDistance",new rt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ms=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ed=new It,Mh=new Gs,ko=new Pi,Vo=new F,Vs=class extends rn{constructor(e=new Bt,t=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;Ed.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(Ed);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);Vo.fromBufferAttribute(d,m),Cd(Vo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,x=p;g<x;g++)Vo.fromBufferAttribute(d,g),Cd(Vo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cd(i,e,t,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<t){let l=new F;Mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends Bn{constructor(e=[],t=is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Bn{constructor(e,t,n=_i,s,r,a,o=$t,l=$t,c,h=Ai,d=1){if(h!==Ai&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Qi{constructor(e,t=_i,n=is,s,r,a=$t,o=$t,l,c=Ai){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(x,m,_,y,v,b,T,S,f,M,C){let E=b/f,I=T/M,U=b/2,P=T/2,z=S/2,L=f+1,V=M+1,k=0,O=0,B=new F;for(let W=0;W<V;W++){let H=W*I-P;for(let J=0;J<L;J++){let re=J*E-U;B[x]=re*y,B[m]=H*v,B[_]=z,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[_]=S>0?1:-1,h.push(B.x,B.y,B.z),d.push(J/f),d.push(1-W/M),k+=1}}for(let W=0;W<M;W++)for(let H=0;H<f;H++){let J=u+H+L*W,re=u+H+L*(W+1),q=u+(H+1)+L*(W+1),xe=u+(H+1)+L*W;l.push(J,re,xe),l.push(re,q,xe),O+=6}o.addGroup(p,O,C),p+=O,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gi=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,g=n*2+r,x=s+1,m=new F,_=new F;for(let y=0;y<=g;y++){let v=0,b=0,T=0,S=0;if(y<=n){let C=y/n,E=C*Math.PI/2;b=-h-e*Math.cos(E),T=e*Math.sin(E),S=-e*Math.cos(E),v=C*d}else if(y<=n+r){let C=(y-n)/r;b=-h+C*t,T=e,S=0,v=d+C*u}else{let C=(y-n-r)/n,E=C*Math.PI/2;b=h+e*Math.sin(E),T=e*Math.cos(E),S=e*Math.sin(E),v=d+u+C*d}let f=Math.max(0,Math.min(1,v/p)),M=0;y===0?M=-.5/s:y===g&&(M=.5/s);for(let C=0;C<=s;C++){let E=C/s,I=E*Math.PI*2,U=Math.sin(I),P=Math.cos(I);_.x=-T*P,_.y=b,_.z=T*U,o.push(_.x,_.y,_.z),m.set(-T*P,S,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+M,f)}if(y>0){let C=(y-1)*x;for(let E=0;E<s;E++){let I=C+E,U=C+E+1,P=y*x+E,z=y*x+E+1;a.push(I,U,P),a.push(U,z,P)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Br=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,x=[],m=n/2,_=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function y(){let b=new F,T=new F,S=0,f=(t-e)/n;for(let M=0;M<=r;M++){let C=[],E=M/r,I=E*(t-e)+e;for(let U=0;U<=s;U++){let P=U/s,z=P*l+o,L=Math.sin(z),V=Math.cos(z);T.x=I*L,T.y=-E*n+m,T.z=I*V,d.push(T.x,T.y,T.z),b.set(L,f,V).normalize(),u.push(b.x,b.y,b.z),p.push(P,1-E),C.push(g++)}x.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let E=x[C][M],I=x[C+1][M],U=x[C+1][M+1],P=x[C][M+1];(e>0||C!==0)&&(h.push(E,I,P),S+=3),(t>0||C!==r-1)&&(h.push(I,U,P),S+=3)}c.addGroup(_,S,0),_+=S}function v(b){let T=g,S=new pe,f=new F,M=0,C=b===!0?e:t,E=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let z=U/s*l+o,L=Math.cos(z),V=Math.sin(z);f.x=C*V,f.y=m*E,f.z=C*L,d.push(f.x,f.y,f.z),u.push(0,E,0),S.x=L*.5+.5,S.y=V*.5*E+.5,p.push(S.x,S.y),g++}for(let U=0;U<s;U++){let P=T+U,z=I+U;b===!0?h.push(z,z+1,P):h.push(z+1,z,P),M+=3}c.addGroup(_,M,b===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fn=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new F,b=new F,T=new F;for(let S=0;S<t.length;S+=3)p(t[S+0],v),p(t[S+1],b),p(t[S+2],T),l(v,b,T,y)}function l(y,v,b,T){let S=T+1,f=[];for(let M=0;M<=S;M++){f[M]=[];let C=y.clone().lerp(b,M/S),E=v.clone().lerp(b,M/S),I=S-M;for(let U=0;U<=I;U++)U===0&&M===S?f[M][U]=C:f[M][U]=C.clone().lerp(E,U/I)}for(let M=0;M<S;M++)for(let C=0;C<2*(S-M)-1;C++){let E=Math.floor(C/2);C%2===0?(u(f[M][E+1]),u(f[M+1][E]),u(f[M][E])):(u(f[M][E+1]),u(f[M+1][E+1]),u(f[M+1][E]))}}function c(y){let v=new F;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new F;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=m(y)/2/Math.PI+.5,T=_(y)/Math.PI+.5;a.push(b,1-T)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],T=a[y+4],S=Math.max(v,b,T),f=Math.min(v,b,T);S>.9&&f<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new F,v=new F,b=new F,T=new F,S=new pe,f=new pe,M=new pe;for(let C=0,E=0;C<r.length;C+=9,E+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),S.set(a[E+0],a[E+1]),f.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),T.copy(y).add(v).add(b).divideScalar(3);let I=m(T);x(S,E+0,y,I),x(f,E+2,v,I),x(M,E+4,b,I)}}function x(y,v,b,T){T<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ws=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ho=new F,Wo=new F,dh=new F,Xo=new Fr,zr=class extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:_}=Xo;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Xo.getNormal(dh),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let v=(y+1)%3,b=d[y],T=d[v],S=Xo[h[y]],f=Xo[h[v]],M=`${b}_${T}`,C=`${T}_${b}`,E=u.get(C);E?(dh.dot(E.normal)<=r&&(p.push(S.x,S.y,S.z),p.push(f.x,f.y,f.z)),u.set(C,null)):u.has(M)||u.set(M,{index0:c[y],index1:c[v],normal:dh.clone()})}}for(let g of u.values())if(g){let{index0:x,index1:m}=g;Ho.fromBufferAttribute(o,x),Wo.fromBufferAttribute(o,m),p.push(Ho.x,Ho.y,Ho.z),p.push(Wo.x,Wo.y,Wo.z)}this.setAttribute("position",new rt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new It;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rd=new F,Pd=new F,fh=new su,ph=new su,mh=new su,Ii=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pd.subVectors(s[0],s[1]).add(s[0]),c=Pd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),fh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),ph.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),mh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ph.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),mh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(fh.calc(l),ph.calc(l),mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Id(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function k0(i,e){let t=1-i;return t*t*e}function V0(i,e){return 2*(1-i)*i*e}function H0(i,e){return i*i*e}function _a(i,e,t,n){return k0(i,e)+V0(i,t)+H0(i,n)}function W0(i,e){let t=1-i;return t*t*t*e}function X0(i,e){let t=1-i;return 3*t*t*i*e}function q0(i,e){return 3*(1-i)*i*i*e}function Y0(i,e){return i*i*i*e}function xa(i,e,t,n,s){return W0(i,e)+X0(i,t)+q0(i,n)+Y0(i,s)}var Da=class extends Jn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Jn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y),xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Jn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Jn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Li=class extends Jn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y),_a(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Id(o,l.x,c.x,h.x,d.x),Id(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Ii,CubicBezierCurve:Da,CubicBezierCurve3:_l,EllipseCurve:Gr,LineCurve:Na,LineCurve3:xl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Li,SplineCurve:Fa}),yl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wn=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Da(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jt=class extends Wn{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Wn().fromJSON(s))}return this}};function Z0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=If(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Q0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Oa(r,a,t,o,l,c,0),a}function If(i,e,t,n,s){let r;if(s===hm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ld(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ld(a/n|0,i[a],i[a+1],r);return r&&kr(r,r.next)&&(za(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kr(t,t.next)||Zt(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&sm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?J0(i,n,s,r):$0(i)){e.push(l.i,i.i,c.i),za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=K0(Xs(i),e),Oa(i,e,t,n,s,r,2)):a===2&&j0(i,e,t,n,s,r):Oa(Xs(i),e,t,n,s,r,1);break}}}function $0(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&ma(s,o,r,l,a,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),_=Sh(p,g,e,t,n),y=Sh(x,m,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=_&&b&&b.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ma(o,h,l,d,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ma(o,h,l,d,c,u,b.x,b.y)&&Zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ma(o,h,l,d,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ma(o,h,l,d,c,u,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function K0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!kr(n,s)&&Df(n,t,t.next,s)&&Ba(n,s)&&Ba(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function j0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&om(a,o)){let l=Nf(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Oa(a,e,t,n,s,r,0),Oa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Q0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=If(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(am(c))}s.sort(em);for(let r=0;r<s.length;r++)t=tm(s[r],t);return t}function em(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tm(i,e){let t=nm(i,e);if(!t)return e;let n=Nf(t,i);return Xs(n,n.next),Xs(t,t.next)}function nm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(kr(i,t))return t;do{if(kr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ba(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&im(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function im(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function sm(i,e,t,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Sh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function am(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ma(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Lf(i,e,t,n,s,r,a,o)}function om(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lm(i,e)&&(Ba(i,e)&&Ba(e,i)&&cm(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||kr(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kr(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let s=Yo(Zt(i,e,t)),r=Yo(Zt(i,e,n)),a=Yo(Zt(t,n,i)),o=Yo(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||a===0&&qo(t,i,n)||o===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function lm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ba(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function cm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nf(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ld(i,e,t,n){let s=bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Th=class{static triangulate(e,t,n=2){return Z0(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dd(e),Nd(n,e);let a=e.length;t.forEach(Dd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nd(n,t[l]);let o=Th.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var on=class i extends Bt{constructor(e=new Jt([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:um,v,b=!1,T,S,f,M;if(_){v=_.getSpacedPoints(h),b=!0,u=!1;let te=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,te),S=new F,f=new F,M=new F}u||(m=0,p=0,g=0,x=0);let C=o.extractPoints(c),E=C.shape,I=C.holes;!wi.isClockWise(E)&&(E=E.reverse());for(let te=0,he=I.length;te<he;te++){let fe=I[te];wi.isClockWise(fe)&&(I[te]=fe.reverse())}function P(te){let fe=10000000000000001e-36,Se=te[0];for(let me=1;me<=te.length;me++){let He=me%te.length,Pe=te[He],Ve=Pe.x-Se.x,ae=Pe.y-Se.y,Be=Ve*Ve+ae*ae,N=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Se.x),Math.abs(Se.y)),vt=fe*N*N;if(Be<=vt){te.splice(He,1),me--;continue}Se=Pe}}P(E),I.forEach(P);let z=I.length,L=E;for(let te=0;te<z;te++){let he=I[te];E=E.concat(he)}function V(te,he,fe){return he||st("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(he,fe)}let k=E.length;function O(te,he,fe){let Se,me,He,Pe=te.x-he.x,Ve=te.y-he.y,ae=fe.x-te.x,Be=fe.y-te.y,N=Pe*Pe+Ve*Ve,vt=Pe*Be-Ve*ae;if(Math.abs(vt)>Number.EPSILON){let je=Math.sqrt(N),bt=Math.sqrt(ae*ae+Be*Be),ge=he.x-Ve/je,ut=he.y+Pe/je,Fe=fe.x-Be/bt,Ze=fe.y+ae/bt,R=((Fe-ge)*Be-(Ze-ut)*ae)/(Pe*Be-Ve*ae);Se=ge+Pe*R-te.x,me=ut+Ve*R-te.y;let w=Se*Se+me*me;if(w<=2)return new pe(Se,me);He=Math.sqrt(w/2)}else{let je=!1;Pe>Number.EPSILON?ae>Number.EPSILON&&(je=!0):Pe<-Number.EPSILON?ae<-Number.EPSILON&&(je=!0):Math.sign(Ve)===Math.sign(Be)&&(je=!0),je?(Se=-Ve,me=Pe,He=Math.sqrt(N)):(Se=Pe,me=Ve,He=Math.sqrt(N/2))}return new pe(Se/He,me/He)}let B=[];for(let te=0,he=L.length,fe=he-1,Se=te+1;te<he;te++,fe++,Se++)fe===he&&(fe=0),Se===he&&(Se=0),B[te]=O(L[te],L[fe],L[Se]);let W=[],H,J=B.concat();for(let te=0,he=z;te<he;te++){let fe=I[te];H=[];for(let Se=0,me=fe.length,He=me-1,Pe=Se+1;Se<me;Se++,He++,Pe++)He===me&&(He=0),Pe===me&&(Pe=0),H[Se]=O(fe[Se],fe[He],fe[Pe]);W.push(H),J=J.concat(H)}let re;if(m===0)re=wi.triangulateShape(L,I);else{let te=[],he=[];for(let fe=0;fe<m;fe++){let Se=fe/m,me=p*Math.cos(Se*Math.PI/2),He=g*Math.sin(Se*Math.PI/2)+x;for(let Pe=0,Ve=L.length;Pe<Ve;Pe++){let ae=V(L[Pe],B[Pe],He);Ue(ae.x,ae.y,-me),Se===0&&te.push(ae)}for(let Pe=0,Ve=z;Pe<Ve;Pe++){let ae=I[Pe];H=W[Pe];let Be=[];for(let N=0,vt=ae.length;N<vt;N++){let je=V(ae[N],H[N],He);Ue(je.x,je.y,-me),Se===0&&Be.push(je)}Se===0&&he.push(Be)}}re=wi.triangulateShape(te,he)}let q=re.length,xe=g+x;for(let te=0;te<k;te++){let he=u?V(E[te],J[te],xe):E[te];b?(f.copy(T.normals[0]).multiplyScalar(he.x),S.copy(T.binormals[0]).multiplyScalar(he.y),M.copy(v[0]).add(f).add(S),Ue(M.x,M.y,M.z)):Ue(he.x,he.y,0)}for(let te=1;te<=h;te++)for(let he=0;he<k;he++){let fe=u?V(E[he],J[he],xe):E[he];b?(f.copy(T.normals[te]).multiplyScalar(fe.x),S.copy(T.binormals[te]).multiplyScalar(fe.y),M.copy(v[te]).add(f).add(S),Ue(M.x,M.y,M.z)):Ue(fe.x,fe.y,d/h*te)}for(let te=m-1;te>=0;te--){let he=te/m,fe=p*Math.cos(he*Math.PI/2),Se=g*Math.sin(he*Math.PI/2)+x;for(let me=0,He=L.length;me<He;me++){let Pe=V(L[me],B[me],Se);Ue(Pe.x,Pe.y,d+fe)}for(let me=0,He=I.length;me<He;me++){let Pe=I[me];H=W[me];for(let Ve=0,ae=Pe.length;Ve<ae;Ve++){let Be=V(Pe[Ve],H[Ve],Se);b?Ue(Be.x,Be.y+v[h-1].y,v[h-1].x+fe):Ue(Be.x,Be.y,d+fe)}}}le(),we();function le(){let te=s.length/3;if(u){let he=0,fe=k*he;for(let Se=0;Se<q;Se++){let me=re[Se];Ke(me[2]+fe,me[1]+fe,me[0]+fe)}he=h+m*2,fe=k*he;for(let Se=0;Se<q;Se++){let me=re[Se];Ke(me[0]+fe,me[1]+fe,me[2]+fe)}}else{for(let he=0;he<q;he++){let fe=re[he];Ke(fe[2],fe[1],fe[0])}for(let he=0;he<q;he++){let fe=re[he];Ke(fe[0]+k*h,fe[1]+k*h,fe[2]+k*h)}}n.addGroup(te,s.length/3-te,0)}function we(){let te=s.length/3,he=0;ce(L,he),he+=L.length;for(let fe=0,Se=I.length;fe<Se;fe++){let me=I[fe];ce(me,he),he+=me.length}n.addGroup(te,s.length/3-te,1)}function ce(te,he){let fe=te.length;for(;--fe>=0;){let Se=fe,me=fe-1;me<0&&(me=te.length-1);for(let He=0,Pe=h+m*2;He<Pe;He++){let Ve=k*He,ae=k*(He+1),Be=he+Se+Ve,N=he+me+Ve,vt=he+me+ae,je=he+Se+ae;De(Be,N,vt,je)}}}function Ue(te,he,fe){l.push(te),l.push(he),l.push(fe)}function Ke(te,he,fe){Ye(te),Ye(he),Ye(fe);let Se=s.length/3,me=y.generateTopUV(n,s,Se-3,Se-2,Se-1);ot(me[0]),ot(me[1]),ot(me[2])}function De(te,he,fe,Se){Ye(te),Ye(he),Ye(Se),Ye(he),Ye(fe),Ye(Se);let me=s.length/3,He=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);ot(He[0]),ot(He[1]),ot(He[3]),ot(He[1]),ot(He[2]),ot(He[3])}function Ye(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function ot(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vl[s.type]().fromJSON(s)),new i(n,e.options)}},um={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(u,1-g),new pe(x,1-_)]:[new pe(o,1-l),new pe(h,1-d),new pe(p,1-g),new pe(m,1-_)]}};function dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vr=class i extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},es=class i extends Bt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new F,u=new pe,p=new F,g=new F,x=new F,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=_*1,p.y=-m,p.z=_*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=_*1,p.y=-m,p.z=_*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*s,b=Math.sin(v),T=Math.cos(v);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),u.x=y/t,u.y=S/(e.length-1),o.push(u.x,u.y);let f=l[3*S+0]*b,M=l[3*S+1],C=l[3*S+0]*T;c.push(f,M,C)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,T=b,S=b+e.length,f=b+e.length+1,M=b+1;r.push(T,S,M),r.push(f,M,S)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ga=class i extends Hs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let _=0;_<h;_++){let y=_*u-a;for(let v=0;v<c;v++){let b=v*d-r;g.push(b,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let v=y+c*_,b=y+c*(_+1),T=y+1+c*(_+1),S=y+1+c*_;p.push(v,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ka=class i extends Bt{constructor(e=new Jt([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){let y=g[m];wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=wi.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){let y=g[m];p=p.concat(y)}for(let m=0,_=p.length;m<_;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=x.length;m<_;m++){let y=x[m],v=y[0]+d,b=y[1]+d,T=y[2]+d;n.push(v,b,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return fm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function fm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var tn=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,p=[],g=[],x=[],m=[];for(let _=0;_<=n;_++){let y=[],v=_/n,b=a+v*o,T=e*Math.cos(b),S=Math.sqrt(e*e-T*T),f=0;_===0&&a===0?f=.5/t:_===n&&l===Math.PI&&(f=-.5/t);for(let M=0;M<=t;M++){let C=M/t,E=s+C*r;d.x=-S*Math.cos(E),d.y=T,d.z=S*Math.sin(E),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(C+f,1-v),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let v=h[_][y+1],b=h[_][y],T=h[_+1][y],S=h[_+1][y+1];(_!==0||a>0)&&p.push(v,b,S),(_!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Va=class i extends Hs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qt=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,p=new F,g=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let _=0;_<=s;_++){let y=_/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(_/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let _=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(_,y,b),l.push(y,v,b)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ha=class i extends Bt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new F,u=new F,p=new F,g=new F,x=new F,m=new F,_=new F;for(let v=0;v<=n;++v){let b=v/n*r*Math.PI*2;y(b,r,a,e,p),y(b+.01,r,a,e,g),m.subVectors(g,p),_.addVectors(g,p),x.crossVectors(m,_),_.crossVectors(x,m),x.normalize(),_.normalize();for(let T=0;T<=s;++T){let S=T/s*Math.PI*2,f=-t*Math.cos(S),M=t*Math.sin(S);d.x=p.x+(f*_.x+M*x.x),d.y=p.y+(f*_.y+M*x.y),d.z=p.z+(f*_.z+M*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(T/s)}}for(let v=1;v<=n;v++)for(let b=1;b<=s;b++){let T=(s+1)*(v-1)+(b-1),S=(s+1)*v+(b-1),f=(s+1)*v+b,M=(s+1)*(v-1)+b;o.push(T,S,M),o.push(S,f,M)}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function y(v,b,T,S,f){let M=Math.cos(v),C=Math.sin(v),E=T/b*v,I=Math.cos(E);f.x=S*(2+I)*.5*M,f.y=S*(2+I)*C*.5,f.z=S*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Kn=class i extends Bt{constructor(e=new Li(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new pe,h=new F,d=[],u=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),_()}function m(v){h=e.getPointAt(v/t,h);let b=a.normals[v],T=a.binormals[v];for(let S=0;S<=s;S++){let f=S/s*Math.PI*2,M=Math.sin(f),C=-Math.cos(f);l.x=C*b.x+M*T.x,l.y=C*b.y+M*T.y,l.z=C*b.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let T=(s+1)*(v-1)+(b-1),S=(s+1)*v+(b-1),f=(s+1)*v+b,M=(s+1)*(v-1)+b;g.push(T,S,M),g.push(S,f,M)}}function y(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)c.x=v/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Uf={clone:er,merge:In},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wa=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=e,o=2*t-n;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=e,l=2*n-t;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,_=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let T=0;T!==o;++T)r[T]=_*a[h+T]+y*a[c+T]+v*a[l+T]+b*a[d+T];return r}},Tl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},wl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Al=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],_=p*u+g*2,y=d[_],v=d[_+1],b=e*u+g*2,T=h[b],S=h[b+1],f=xm(n,t,y,T,s);r[g]=Ff(f,x,v,S,m)}return r}};function Ff(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _m(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ff(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_m(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zo(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zo(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zo(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&r0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ll;var _s=class extends Qn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=va;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="color";var Cl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Rl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Qn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=va;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Pl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Il,Ll=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ln=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gh=new It,Bd=new F,zd=new F,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new F,Jo=new Ci,bi=new F,qa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,Jo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($o,Jo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new F,Gd=new pe,kd=new pe,vn=class extends qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,kd),t.subVectors(kd,Gd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends Hr{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ya=class extends qs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends Hr{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},ri=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Za=class extends qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends Hr{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Ar=1,Wr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(wr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new vn(wr,Ar,e,t);r.layers=this.layers,this.add(r);let a=new vn(wr,Ar,e,t);a.layers=this.layers,this.add(a);let o=new vn(wr,Ar,e,t);o.layers=this.layers,this.add(o);let l=new vn(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new vn(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",vm=new RegExp("["+au+"]","g"),ou="[^"+au+"]",ym="[^"+au.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",ou),Sm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),wm=new RegExp("^"+Mm+Sm+bm+Tm+"$"),Am=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Ch=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(t.objectIndex)||Ko.includes(s)||Ko.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Ch;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Vd=new It,Ys=class{constructor(e,t,n=0,s=1/0){this.ray=new Gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return Rh(e,this,n,t),n.sort(Hd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Rh(e[s],this,n,t);return n.sort(Hd),n}};function Hd(i,e){return i.distance-e.distance}function Rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Rh(r[a],e,t,!0)}}var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function lu(i,e,t,n){let s=Em(n);switch(t){case Zh:return i*e;case zl:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case Zl:case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case no:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Em(i){switch(i){case Xn:case Wh:return{byteLength:1,components:1};case Yr:case Xh:case xi:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case _i:case Fl:case ei:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pm(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let x=u[p],m=u[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,x=u.length;g<x;g++){let m=u[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,J1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Im,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:zm,batching_vertex:Gm,begin_vertex:km,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Jm,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:Tg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Ig,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:Gg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:$g,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:a1,project_vertex:o1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:f1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:x1,skinnormal_vertex:v1,specularmap_fragment:y1,specularmap_pars_fragment:M1,tonemapping_fragment:S1,tonemapping_pars_fragment:b1,transmission_fragment:T1,transmission_pars_fragment:w1,uv_pars_fragment:A1,uv_pars_vertex:E1,uv_vertex:C1,worldpos_vertex:R1,background_vert:P1,background_frag:I1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:U1,depth_vert:F1,depth_frag:O1,distance_vert:B1,distance_frag:z1,equirect_vert:G1,equirect_frag:k1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:Z1,meshmatcap_frag:$1,meshnormal_vert:J1,meshnormal_frag:K1,meshphong_vert:j1,meshphong_frag:Q1,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:l_,sprite_frag:c_},lo=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:$s});r.uniforms.tEquirect.value=t;let a=new jt(s,r),o=t.minFilter;return t.minFilter===Ks&&(t.minFilter=On),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new jt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===is||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(i,e,t){return new lo(i,{minFilter:Ks,generateMipmaps:e,type:xi,colorSpace:ya,depthBuffer:t})}function Kr(i,e,t){return new Di({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Mn,blending:$s,depthTest:!1,depthWrite:!1})}function Bf(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h_=256,Gf=256,u_=512,uu=class{constructor(e){this._cubeMapGenerator=new Mc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ro(6/r),16),h_),o=Math.min(2*a,Gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sc(a,!1,!1),n.texture.minFilter=On);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=d_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===is||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ro(s),Gf),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function d_(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Bi={basic:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:In([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:In([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:In([Oe.points,Oe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:In([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:In([Oe.common,Oe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:In([Oe.sprite,Oe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:In([Oe.common,Oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:In([Oe.lights,Oe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Bi.physical={uniforms:In([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var vc={r:0,b:0,g:0},f_=new It,ap=new dt;ap.set(-1,0,0,0,1,0,0,0,1);function p_(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let f=S.mapping;(f===is||f===Ms||f===Ja||f===Ka)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let M=T.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new uu(i)),f.renderTarget=g.fromTexture(S,M,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function _(T){let S=!1,f=x(T);f===null?v(a,o):f&&f.isColor&&(v(f,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let f=x(S);f&&f.isCubeTexture?(c===void 0&&(c=new jt(new Yt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:er(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=Ct.getTransfer(f.colorSpace)!==Ft,(h!==f||d!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new jt(new nt(2,2),new Di({name:"BackgroundMaterial",uniforms:er(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(f.colorSpace)!==Ft,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function v(T,S){T.getRGB(vc,ru(i)),t.buffers.color.setClear(vc.r,vc.g,vc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,v(a,o)},render:_,addToRenderList:y,dispose:b}}function m_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,U,P,z,L){let V=!1,k=d(I,z,P,U);r!==k&&(r=k,c(r.object)),V=p(I,z,P,L),V&&g(I,z,P,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(I,U,P,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,U,P,z){let L=z.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let k=I.isInstancedMesh===!0?I.id:0,O=V[k];O===void 0&&(O={},V[k]=O);let B=O[P.id];B===void 0&&(B={},O[P.id]=B);let W=B[L];return W===void 0&&(W=u(l()),B[L]=W),W}function u(I){let U=[],P=[],z=[];for(let L=0;L<t;L++)U[L]=0,P[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:z,object:I,attributes:{},index:null}}function p(I,U,P,z){let L=r.attributes,V=U.attributes,k=0,O=P.getAttributes();for(let B in O)if(O[B].location>=0){let H=L[B],J=V[B];if(J===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function g(I,U,P,z){let L={},V=U.attributes,k=0,O=P.getAttributes();for(let B in O)if(O[B].location>=0){let H=V[B];H===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let J={};J.attribute=H,H&&H.data&&(J.data=H.data),L[B]=J,k++}r.attributes=L,r.attributesNum=k,r.index=z}function x(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function m(I){_(I,0)}function _(I,U){let P=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;P[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),L[I]!==U&&(i.vertexAttribDivisor(I,U),L[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let P=0,z=U.length;P<z;P++)U[P]!==I[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function v(I,U,P,z,L,V,k){k===!0?i.vertexAttribIPointer(I,U,P,L,V):i.vertexAttribPointer(I,U,P,z,L,V)}function b(I,U,P,z){x();let L=z.attributes,V=P.getAttributes(),k=U.defaultAttributeValues;for(let O in V){let B=V[O];if(B.location>=0){let W=L[O];if(W===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let H=W.normalized,J=W.itemSize,re=e.get(W);if(re===void 0)continue;let q=re.buffer,xe=re.type,le=re.bytesPerElement,we=xe===i.INT||xe===i.UNSIGNED_INT||W.gpuType===Fl;if(W.isInterleavedBufferAttribute){let ce=W.data,Ue=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ke=W.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let De=0;De<B.locationSize;De++)_(B.location+De,ce.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let De=0;De<B.locationSize;De++)m(B.location+De);i.bindBuffer(i.ARRAY_BUFFER,q);for(let De=0;De<B.locationSize;De++)v(B.location+De,J/B.locationSize,xe,H,Ue*le,(Ke+J/B.locationSize*De)*le,we)}else{if(W.isInstancedBufferAttribute){for(let ce=0;ce<B.locationSize;ce++)_(B.location+ce,W.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ce=0;ce<B.locationSize;ce++)m(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ce=0;ce<B.locationSize;ce++)v(B.location+ce,J/B.locationSize,xe,H,J*le,J/B.locationSize*ce*le,we)}}else if(k!==void 0){let H=k[O];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}y()}function T(){C();for(let I in n){let U=n[I];for(let P in U){let z=U[P];for(let L in z){let V=z[L];for(let k in V)h(V[k].object),delete V[k];delete z[L]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let P in U){let z=U[P];for(let L in z){let V=z[L];for(let k in V)h(V[k].object),delete V[k];delete z[L]}}delete n[I.id]}function f(I){for(let U in n){let P=n[U];for(let z in P){let L=P[z];if(L[I.id]===void 0)continue;let V=L[I.id];for(let k in V)h(V[k].object),delete V[k];delete L[I.id]}}}function M(I){for(let U in n){let P=n[U],z=I.isInstancedMesh===!0?I.id:0,L=P[z];if(L!==void 0){for(let V in L){let k=L[V];for(let O in k)h(k[O].object),delete k[O];delete L[V]}delete P[z],Object.keys(P).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function g_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function __(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==vi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let M=f===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Xn&&f!==ei&&!M&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,maxSamples:T,samples:S}}function x_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,b=_.clippingState||null;l.value=b,b=h(g,u,v,p);for(let T=0;T!==v;++T)b[T]=t[T];_.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let _=p+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let v=0,b=p;v!==x;++v,b+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var kf=256,v_=3,y_=20,op=256,lp=16,M_=3,S_=new F,b_=new $e,Jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=S_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(b_));let m=new Wr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,ro(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Ms?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sc(e,!1,!1),n=Math.log2(e)-v_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=w_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-M_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function T_(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function w_(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function A_(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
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
	`)}function E_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ja||p===Ka)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new lo(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ja||p===Ka,x=p===is||p===Ms;if(g||x){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Jr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Jr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Ja?u.mapping=is:p===Ka&&(u.mapping=Ms),u}function l(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,v=m.count>=65535?wa:Ta,b=new v(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){let f=x.array;_=x.version;for(let M=0,C=0;M<y;M+=3){let E=f[M+0],I=f[M+1],U=f[M+2];T[C++]=E,T[C++]=I,T[C++]=I,T[C++]=U,T[C++]=U,T[C++]=E}}else{_=m.version;for(let f=0,M=0;f<y;f+=3){let C=f+0,E=f+1,I=f+2;T[M++]=C,T[M++]=E,T[M++]=E,T[M++]=I,T[M++]=I,T[M++]=C}}b.version=_;let S=r.get(g);S&&e.remove(S),r.set(g,b)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function P_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,e,t){let n=new WeakMap,s=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*T*4*d),f=new ba(S,b,T,d);f.type=ei,f.needsUpdate=!0;let M=v*4;for(let E=0;E<d;E++){let I=m[E],U=_[E],P=y[E],z=b*T*4*E;for(let L=0;L<I.count;L++){let V=L*M;p===!0&&(s.fromBufferAttribute(I,L),S[z+V+0]=s.x,S[z+V+1]=s.y,S[z+V+2]=s.z,S[z+V+3]=0),g===!0&&(s.fromBufferAttribute(U,L),S[z+V+4]=s.x,S[z+V+5]=s.y,S[z+V+6]=s.z,S[z+V+7]=0),x===!0&&(s.fromBufferAttribute(P,L),S[z+V+8]=s.x,S[z+V+9]=s.y,S[z+V+10]=s.z,S[z+V+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new pe(b,T)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var N_={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function U_(i,e,t,n,s,r){let a=new $n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(h,d),p=new Za(-1,1,1,-1,0,1),g=null,x=null,m=!1,_,y=null,v=[],b=!1,T=performance.now();this.setSize=function(S,f){a.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let M=0;M<v.length;M++){let C=v[M];C.setSize&&C.setSize(S,f)}},this.setEffects=function(S){v=S,b=v.length>0&&v[0].isRenderPass===!0;let f=a.width,M=a.height;v.length>0&&o===null&&(o=new $n(f,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(f,M,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Qi(f,M),r===!0&&(c.format=Fi,c.type=js)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<v.length;E++){let I=v[E];I.setSize&&I.setSize(f,M),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,f){if(m||S.toneMapping===Ui&&v.length===0)return!1;if(y=f,f!==null){let M=f.width,C=f.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return b===!1&&S.setRenderTarget(a),_=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=_,m=!0;let f=performance.now(),M=(f-T)/1e3;T=f;let C=a,E=o;for(let I=0;I<v.length;I++){let U=v[I];U.enabled!==!1&&(U.render(S,E,C,M),U.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},Ct.getTransfer(g)===Ft&&(d.defines.SRGB_TRANSFER="");let I=N_[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(u,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var cp=new Bn,hp=new Qi(1,1),up=new Ia(1),dp=new ba,fp=new ul,pp=new Ra,Vf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function G_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),mn(t,n)}}function k_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),mn(t,n)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),mn(t,n)}}function H_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function wc(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(hp):r=cp,t.setTexture2D(e||r,s)}function j_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fp,s)}function Q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(up):r=pp,t.setTextureCube(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function tx(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return G_;case 35675:return k_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return $_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(i,e){i.uniform1fv(this.addr,e)}function ix(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function sx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function rx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function ax(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ox(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cx(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function ux(i,e){i.uniform3iv(this.addr,e)}function dx(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function px(i,e){i.uniform2uiv(this.addr,e)}function mx(i,e){i.uniform3uiv(this.addr,e)}function gx(i,e){i.uniform4uiv(this.addr,e)}function _x(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wc(hp):a=cp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xx(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fp,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wc(up):a=pp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dp,r[a])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(t,c===void 0?new du(o,i,e):new fu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new pu(o),Yf(t,d)),t=d}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Sx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bx=37297,Tx=0;function wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $f=new dt;function Ax(i){Ct._getMatrix($f,Ct.workingColorSpace,i);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(e),o)}else return r}function Ex(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[kh]:"AgX",[$a]:"Neutral",[Gh]:"Custom"};function Rx(i,e){let t=Cx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new F;function Px(){Ct.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function oo(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(Nx,Ux)}function Ux(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mu(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(Fx,Ox)}function Ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Bx={[Zs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Ms]:"ENVMAP_MODE_REFRACTION"};function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kx(t),d=Hx(t),u=Ix(t),p=Lx(r),g=s.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(x=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?St.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=mu(a),a=Kf(a,t),a=jf(a,t),o=mu(o),o=Kf(o,t),o=jf(o,t),a=Qf(a),o=Qf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+x+a,v=_+m+o,b=Zf(s,s.VERTEX_SHADER,y),T=Zf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,b),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(T)||"",z=I.trim(),L=U.trim(),V=P.trim(),k=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let B=Jf(s,b,"vertex"),W=Jf(s,T,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+B+`
`+W)}else z!==""?tt("WebGLProgram: Program Info Log:",z):(L===""||V==="")&&(O=!1);O&&(E.diagnostics={runnable:k,programLog:z,vertexShader:{log:L,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(T),f=new $r(s,g),M=Dx(s,g)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,bx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var Xx=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(i){return i===Ss||i===no||i===io}function Yx(i,e,t,n,s,r){let a=new Dr,o=new gu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,M,C,E,I,U){let P=E.fog,z=I.geometry,L=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||L,V),O=u[f.type],B=n.precision;f.precision!==null&&(B=n.getMaxPrecision(f.precision),B!==f.precision&&tt("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,H=W!==void 0?W.length:0,J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let re,q,xe,le;if(O){let Ne=Bi[O];re=Ne.vertexShader,q=Ne.fragmentShader}else{re=f.vertexShader,q=f.fragmentShader;let Ne=o.getVertexShaderStage(f),Mt=o.getFragmentShaderStage(f);o.update(f,Ne,Mt),xe=Ne.id,le=Mt.id}let we=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Ke=I.isBatchedMesh===!0,De=!!f.map,Ye=!!f.matcap,ot=!!k,te=ot&&k.isPMREMTexture===!0,he=!!f.aoMap,fe=!!f.lightMap,Se=!!f.bumpMap&&f.wireframe===!1,me=!!f.normalMap,He=!!f.displacementMap,Pe=!!f.emissiveMap,Ve=!!f.metalnessMap,ae=!!f.roughnessMap,Be=f.anisotropy>0,N=f.clearcoat>0,vt=f.diffuseRoughness>0,je=f.dispersion>0,bt=f.retroreflectivity>0,ge=f.iridescence>0,ut=f.sheen>0,Fe=f.transmission>0,Ze=Be&&!!f.anisotropyMap,R=N&&!!f.clearcoatMap,w=N&&!!f.clearcoatNormalMap,X=N&&!!f.clearcoatRoughnessMap,oe=vt&&!!f.diffuseRoughnessMap,se=ge&&!!f.iridescenceMap,Me=ge&&!!f.iridescenceThicknessMap,ye=ut&&!!f.sheenColorMap,Q=ut&&!!f.sheenRoughnessMap,ie=!!f.specularMap,be=!!f.specularColorMap,ke=!!f.specularIntensityMap,D=Fe&&!!f.transmissionMap,ee=Fe&&!!f.thicknessMap,de=!!f.gradientMap,ve=!!f.alphaMap,Ee=f.alphaTest>0,Ie=!!f.alphaHash,it=!!f.extensions,ue=Ui;f.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ue=i.toneMapping);let pt=te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,We={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:re,fragmentShader:q,defines:f.defines,customVertexShaderID:xe,customFragmentShaderID:le,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:Ke,batchingColor:Ke&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:De,matcap:Ye,envMap:ot,envMapMode:ot&&k.mapping,envMapPMREM:te,envMapMaxLod:te?pt.length-1:null,envMapSize:te?pt[0].width:null,aoMap:he,lightMap:fe,bumpMap:Se,normalMap:me,displacementMap:He,emissiveMap:Pe,normalMapObjectSpace:me&&f.normalMapType===gf,normalMapTangentSpace:me&&f.normalMapType===so,packedNormalMap:me&&f.normalMapType===so&&qx(f.normalMap.format),metalnessMap:Ve,roughnessMap:ae,anisotropy:Be,anisotropyMap:Ze,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:vt,diffuseRoughnessMap:oe,dispersion:je,retroreflection:bt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:ut,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:ie,specularColorMap:be,specularIntensityMap:ke,transmission:Fe,transmissionMap:D,thicknessMap:ee,gradientMap:de,opaque:f.transparent===!1&&f.blending===qr&&f.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ee,alphaHash:Ie,combine:f.combine,mapUv:De&&p(f.map.channel),aoMapUv:he&&p(f.aoMap.channel),lightMapUv:fe&&p(f.lightMap.channel),bumpMapUv:Se&&p(f.bumpMap.channel),normalMapUv:me&&p(f.normalMap.channel),displacementMapUv:He&&p(f.displacementMap.channel),emissiveMapUv:Pe&&p(f.emissiveMap.channel),metalnessMapUv:Ve&&p(f.metalnessMap.channel),roughnessMapUv:ae&&p(f.roughnessMap.channel),anisotropyMapUv:Ze&&p(f.anisotropyMap.channel),clearcoatMapUv:R&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(f.sheenRoughnessMap.channel),specularMapUv:ie&&p(f.specularMap.channel),specularColorMapUv:be&&p(f.specularColorMap.channel),specularIntensityMapUv:ke&&p(f.specularIntensityMap.channel),transmissionMapUv:D&&p(f.transmissionMap.channel),thicknessMapUv:ee&&p(f.thicknessMap.channel),alphaMapUv:ve&&p(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(me||Be),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(De||ve),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:De&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===Ft,decodeVideoTextureEmissive:Pe&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===Ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ni,flipSided:f.side===Mn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:it&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&f.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)M.push(C),M.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(m(M,f),_(M,f)),M.push(f.customProgramCacheKey),M.join()}function m(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function _(f,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let M=u[f.type],C;if(M){let E=Bi[M];C=Uf.clone(E.uniforms)}else C=f.uniforms;return C}function v(f,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Wx(i,M,f,s),c.push(C),h.set(M,C)),C}function b(f){if(--f.usedTimes===0){let M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function Zx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $x(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function np(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,x,m,_){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},i[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=_),e++,y}function l(u,p,g,x,m,_,y){y.reversedDepth===!0&&(m=-m);let v=o(u,p,g,x,m,_);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(u,p,g,x,m,_){let y=o(u,p,g,x,m,_);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,p){t.length>1&&t.sort(u||$x),n.length>1&&n.sort(p||tp),s.length>1&&s.sort(p||tp)}function d(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new np,i.set(n,[a])):s>=r.length?(a=new np,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tv(i){let e=new Kx,t=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new It,a=new It;function o(c){let h=0,d=0,u=0,p=0,g=0,x=0,m=0,_=0,y=0,v=0,b=0,T=0,S=0,f=0,M=0,C=0;c.sort(ev);for(let I=0,U=c.length;I<U;I++){let P=c[I],z=P.color,L=P.intensity,V=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*L,d+=z.g*L,u+=z.b*L;else if(P.isSunLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=k;let H=B.getViewportCount();for(let J=0;J<H;J++)n.sunShadowMatrix[x+J]=B.getMatrix(J),n.sunShadowCascade[x+J]=B._cascadeData[J];x+=H,g++}n.sun[p]=O,p++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=O,m++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(z).multiplyScalar(L),O.distance=V,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[y]=O;let B=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,B.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=B.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=k,f++}y++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(z).multiplyScalar(L),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=O,v++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=P.shadow.matrix,S++}n.point[_]=O,_++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(L),O.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[b]=O,b++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==_||E.spotLength!==y||E.rectAreaLength!==v||E.hemiLength!==b||E.numSunShadows!==g||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==f||E.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=_,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=m,E.pointLength=_,E.spotLength=y,E.rectAreaLength=v,E.hemiLength=b,E.numSunShadows=g,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=f,E.numSpotMaps=M,n.version=Qx++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=0,_=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let b=c[y];if(b.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),u++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),g++}else if(b.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function ip(i){let e=new tv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ip(i),e.set(s,[o])):r>=a.length?(o=new ip(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`,rv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],av=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sp=new It,ao=new F,hu=new F;function ov(i,e,t){let n=new ps,s=new pe,r=new pe,a=new Vt,o=new ts,l=new Sl,c={},h=t.maxTextureSize,d={[ys]:Mn,[Mn]:ys,[Ni]:Ni},u=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let _=this.type;this.render=function(S,f,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===qd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending($s),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=_!==this.type;P&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(L=>L.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,L=S.length;z<L;z++){let V=S[z],k=V.shadow;if(k===void 0){tt("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xr){if(V.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new $n(s.x,s.y,{format:Ss,type:xi,minFilter:On,magFilter:On,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Qi(s.x,s.y,ei),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t}else V.isPointLight?(k.map=new lo(s.x),k.map.depthTexture=new Ia(s.x,_i)):(k.map=new $n(s.x,s.y),k.map.depthTexture=new Qi(s.x,s.y,_i)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===Zs?(k.map.depthTexture.compareFunction=B?Kh:Jh,k.map.depthTexture.minFilter=On,k.map.depthTexture.magFilter=On):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,M);let H=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let J=0;J<W;J++){let re=k.getCamera(J);if(V.isPointLight){let q=k.camera,xe=k.matrix,le=V.distance||q.far;le!==q.far&&(q.far=le,q.updateProjectionMatrix()),ao.setFromMatrixPosition(V.matrixWorld),q.position.copy(ao),hu.copy(q.position),hu.add(rv[J]),q.up.copy(av[J]),q.lookAt(hu),q.updateMatrixWorld(),xe.makeTranslation(-ao.x,-ao.y,-ao.z),sp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(sp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,J),i.clear();else{J===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(J);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}n=k.getFrustum(J),b(f,M,re,V,H,this.type)}k.isPointLightShadow!==!0&&this.type===Xr&&y(k,M),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,I)};function y(S,f){let M=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new $n(s.x,s.y,{format:Ss,type:xi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,M,u,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,M,p,x,null)}function v(S,f,M,C){let E=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=E.uuid,P=f.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let L=z[P];L===void 0&&(L=E.clone(),z[P]=L,f.addEventListener("dispose",T)),E=L}if(E.visible=f.visible,E.wireframe=f.wireframe,C===Xr?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=M}return E}function b(S,f,M,C,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Xr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let z=e.update(S),L=S.material;if(Array.isArray(L)){let V=z.groups;for(let k=0,O=V.length;k<O;k++){let B=V[k],W=L[B.materialIndex];if(W&&W.visible){let H=v(S,W,C,I);S.onBeforeShadow(i,S,f,M,z,H,B),i.renderBufferDirect(M,null,z,H,S,B),S.onAfterShadow(i,S,f,M,z,H,B)}}}else if(L.visible){let V=v(S,L,C,I);S.onBeforeShadow(i,S,f,M,z,V,null),i.renderBufferDirect(M,null,z,V,S,null),S.onAfterShadow(i,S,f,M,z,V,null)}}let P=S.children;for(let z=0,L=P.length;z<L;z++)b(P[z],f,M,C,E,I)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function lv(i,e){function t(){let D=!1,ee=new Vt,de=null,ve=new Vt(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!D&&(i.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,Ie,it,ue,pt){pt===!0&&(Ee*=ue,Ie*=ue,it*=ue),ee.set(Ee,Ie,it,ue),ve.equals(ee)===!1&&(i.clearColor(Ee,Ie,it,ue),ve.copy(ee))},reset:function(){D=!1,de=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,de=null,ve=null,Ee=null;return{setReversed:function(Ie){if(ee!==Ie){let it=e.get("EXT_clip_control");Ie?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),ee=Ie;let ue=Ee;Ee=null,this.setClear(ue)}},getReversed:function(){return ee},setTest:function(Ie){Ie?ce(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(Ie){de!==Ie&&!D&&(i.depthMask(Ie),de=Ie)},setFunc:function(Ie){if(ee&&(Ie=Ef[Ie]),ve!==Ie){switch(Ie){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ie}},setLocked:function(Ie){D=Ie},setClear:function(Ie){Ee!==Ie&&(Ee=Ie,ee&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){D=!1,de=null,ve=null,Ee=null,ee=!1}}}function s(){let D=!1,ee=null,de=null,ve=null,Ee=null,Ie=null,it=null,ue=null,pt=null;return{setTest:function(We){D||(We?ce(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(We){ee!==We&&!D&&(i.stencilMask(We),ee=We)},setFunc:function(We,Ne,Mt){(de!==We||ve!==Ne||Ee!==Mt)&&(i.stencilFunc(We,Ne,Mt),de=We,ve=Ne,Ee=Mt)},setOp:function(We,Ne,Mt){(Ie!==We||it!==Ne||ue!==Mt)&&(i.stencilOp(We,Ne,Mt),Ie=We,it=Ne,ue=Mt)},setLocked:function(We){D=We},setClear:function(We){pt!==We&&(i.clearStencil(We),pt=We)},reset:function(){D=!1,ee=null,de=null,ve=null,Ee=null,Ie=null,it=null,ue=null,pt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],x=null,m=!1,_=null,y=null,v=null,b=null,T=null,S=null,f=null,M=new $e(0,0,0),C=0,E=!1,I=null,U=null,P=null,z=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=O>=2);let W=null,H={},J=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),q=new Vt().fromArray(J),xe=new Vt().fromArray(re);function le(D,ee,de,ve){let Ee=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(D,Ie),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<de;it++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ee+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ie}let we={};we[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Rr),me(!1),He(Ih),ce(i.CULL_FACE),fe($s);function ce(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ue(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ke(D,ee){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ee&&u[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),u[i.DRAW_FRAMEBUFFER]=ee,u[i.READ_FRAMEBUFFER]=ee,!0):u[D]===ee?!1:(i.bindFramebuffer(D,ee),u[D]=ee,!0)}function De(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Ye(D,ee){let de=g,ve=!1;if(D){de=p.get(ee),de===void 0&&(de=[],p.set(ee,de));let Ee=D.textures;if(de.length!==Ee.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,it=Ee.length;Ie<it;Ie++)de[Ie]=i.COLOR_ATTACHMENT0+Ie;de.length=Ee.length,ve=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ve=!0);ve&&i.drawBuffers(de)}function ot(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let te={[Js]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};te[Jd]=i.MIN,te[Kd]=i.MAX;let he={[jd]:i.ZERO,[Qd]:i.ONE,[ef]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(D,ee,de,ve,Ee,Ie,it,ue,pt,We){if(D===$s){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),D!==Yd){if(D!==_||We!==E){if((y!==Js||T!==Js)&&(i.blendEquation(i.FUNC_ADD),y=Js,T=Js),We)switch(D){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",D);break}else switch(D){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",D);break}v=null,b=null,S=null,f=null,M.set(0,0,0),C=0,_=D,E=We}return}Ee=Ee||ee,Ie=Ie||de,it=it||ve,(ee!==y||Ee!==T)&&(i.blendEquationSeparate(te[ee],te[Ee]),y=ee,T=Ee),(de!==v||ve!==b||Ie!==S||it!==f)&&(i.blendFuncSeparate(he[de],he[ve],he[Ie],he[it]),v=de,b=ve,S=Ie,f=it),(ue.equals(M)===!1||pt!==C)&&(i.blendColor(ue.r,ue.g,ue.b,pt),M.copy(ue),C=pt),_=D,E=!1}function Se(D,ee){D.side===Ni?Ue(i.CULL_FACE):ce(i.CULL_FACE);let de=D.side===Mn;ee&&(de=!de),me(de),D.blending===qr&&D.transparent===!1?fe($s):fe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ve=D.stencilWrite;o.setTest(ve),ve&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function He(D){D!==Wd?(ce(i.CULL_FACE),D!==U&&(D===Ih?i.cullFace(i.BACK):D===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),U=D}function Pe(D){D!==P&&(k&&i.lineWidth(D),P=D)}function Ve(D,ee,de){D?(ce(i.POLYGON_OFFSET_FILL),(z!==ee||L!==de)&&(z=ee,L=de,a.getReversed()&&(ee=-ee,de=-de),i.polygonOffset(ee,de))):Ue(i.POLYGON_OFFSET_FILL)}function ae(D){D?ce(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function Be(D){D===void 0&&(D=i.TEXTURE0+V-1),W!==D&&(i.activeTexture(D),W=D)}function N(D,ee,de){de===void 0&&(W===null?de=i.TEXTURE0+V-1:de=W);let ve=H[de];ve===void 0&&(ve={type:void 0,texture:void 0},H[de]=ve),(ve.type!==D||ve.texture!==ee)&&(W!==de&&(i.activeTexture(de),W=de),i.bindTexture(D,ee||we[D]),ve.type=D,ve.texture=ee)}function vt(){let D=H[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function ge(){try{i.texSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function ut(){try{i.texSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){st("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){st("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){st("WebGLState:",D)}}function oe(){try{i.texImage3D(...arguments)}catch(D){st("WebGLState:",D)}}function se(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function Me(D,ee){d[D]!==ee&&(i.pixelStorei(D,ee),d[D]=ee)}function ye(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function Q(D){xe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function ie(D,ee){let de=c.get(ee);de===void 0&&(de=new WeakMap,c.set(ee,de));let ve=de.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(ee,D.name),i.uniformBlockBinding(ee,ve,ve),de.set(D,ve))}function be(D,ee,de){let Ee=c.get(ee).get(D);l[Ee]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,de),l[Ee]=de)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,H={},u={},l={},p=new WeakMap,g=[],x=null,m=!1,_=null,y=null,v=null,b=null,T=null,S=null,f=null,M=new $e(0,0,0),C=0,E=!1,I=null,U=null,P=null,z=null,L=null,q.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ue,bindFramebuffer:Ke,getBoundFramebuffer:De,drawBuffers:Ye,useProgram:ot,setBlending:fe,setMaterial:Se,setFlipSided:me,setCullFace:He,setLineWidth:Pe,setPolygonOffset:Ve,setScissorTest:ae,activeTexture:Be,bindTexture:N,unbindTexture:vt,compressedTexImage2D:je,compressedTexImage3D:bt,texImage2D:X,texImage3D:oe,pixelStorei:Me,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:be,texStorage2D:R,texStorage3D:w,texSubImage2D:ge,texSubImage3D:ut,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ze,scissor:ye,viewport:Q,reset:ke}}function cv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return m?new OffscreenCanvas(R,w):Sa("canvas")}function y(R,w,X){let oe=1,se=Ze(R);if((se.width>X||se.height>X)&&(oe=X/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Me=Math.floor(oe*se.width),ye=Math.floor(oe*se.height);u===void 0&&(u=_(Me,ye));let Q=w?_(Me,ye):u;return Q.width=Me,Q.height=ye,Q.getContext("2d").drawImage(R,0,0,Me,ye),tt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Me+"x"+ye+")."),Q}else return"data"in R&&tt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function v(R){return R.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,X,oe,se,Me=!1){if(R!==null){if(i[R]!==void 0)return i[R];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),X===i.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),w===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),X===i.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),X===i.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let ie=Me?Ma:Ct.getTransfer(se);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=ie===Ft?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),X===i.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function f(R,w){let X;return R?w===null||w===_i||w===js?X=i.DEPTH24_STENCIL8:w===ei?X=i.DEPTH32F_STENCIL8:w===Yr&&(X=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_i||w===js?X=i.DEPTH_COMPONENT24:w===ei?X=i.DEPTH_COMPONENT32F:w===Yr&&(X=i.DEPTH_COMPONENT16),X}function M(R,w){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),x.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function I(R){P(R.target)}function U(R){z(R.target)}function P(R){R.removeEventListener("dispose",I),E(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",U),E(R),O(R)}function L(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):P(w))}g.clear(),d.clear()}function V(R){let w=n.get(R);if(w.__webglInit===void 0)return;let X=R.source,oe=p.get(X);if(oe){let se=oe[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(R),Object.keys(oe).length===0&&p.delete(X)}n.remove(R)}function k(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let X=R.source,oe=p.get(X);delete oe[w.__cacheKey],a.memory.textures--}function O(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&P(X),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let Me=0;Me<w.__webglFramebuffer[se].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[se][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=R.textures;for(let se=0,Me=oe.length;se<Me;se++){let ye=n.get(oe[se]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(oe[se])}n.remove(R)}let B=0;function W(){B=0}function H(){return B}function J(R){B=R}function re(){let R=B;return R>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function q(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function xe(R,w){let X=n.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let oe=R.image;if(oe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,R,w);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function le(R,w){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){fe(X,R,w);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function we(R,w){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){fe(X,R,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function ce(R,w){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Se(X,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Ue={[Vn]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Ke={[$t]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[Hh]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[pf]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},De={[xf]:i.NEVER,[jh]:i.ALWAYS,[vf]:i.LESS,[Jh]:i.LEQUAL,[yf]:i.EQUAL,[Kh]:i.GEQUAL,[Mf]:i.GREATER,[Sf]:i.NOTEQUAL};function Ye(R,w){let X=w.magFilter,oe=w.minFilter;if(w.type===ei&&w.format!==Ai&&w.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((X!==$t||oe!==$t&&oe!==Ul)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=$t,oe=oe!==$t&&oe!==On&&w.mipmaps.length>0?Ul:$t),i.texParameteri(R,i.TEXTURE_WRAP_S,Ue[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ue[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ue[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ke[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ke[oe]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,De[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$t||w.minFilter!==Hh&&w.minFilter!==Ks||w.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ot(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),C(w));let oe=w.source,se=p.get(oe);se===void 0&&(se={},p.set(oe,se));let Me=q(w);if(Me!==R.__cacheKey){se[Me]===void 0&&(se[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[Me].usedTimes++;let ye=se[R.__cacheKey];ye!==void 0&&(se[R.__cacheKey].usedTimes--,ye.usedTimes===0&&k(w)),R.__cacheKey=Me,R.__webglTexture=se[Me].texture}return X}function te(R,w,X){return Math.floor(Math.floor(R/X)/w)}function he(R,w,X,oe){let Me=R.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,oe,w.data);else{Me.sort((ke,D)=>ke.start-D.start);let ye=0;for(let ke=1;ke<Me.length;ke++){let D=Me[ye],ee=Me[ke],de=D.start+D.count,ve=te(ee.start,w.width,4),Ee=te(D.start,w.width,4);ee.start<=de+1&&ve===Ee&&te(ee.start+ee.count-1,w.width,4)===ve?D.count=Math.max(D.count,ee.start+ee.count-D.start):(++ye,Me[ye]=ee)}Me.length=ye+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ke=0,D=Me.length;ke<D;ke++){let ee=Me[ke],de=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ee=de%w.width,Ie=Math.floor(de/w.width),it=ve,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ie,it,ue,X,oe,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function fe(R,w,X){let oe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=i.TEXTURE_3D);let se=ot(R,w),Me=w.source;t.bindTexture(oe,R.__webglTexture,i.TEXTURE0+X);let ye=n.get(Me);if(Me.version!==ye.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=Ct.getPrimaries(Ct.workingColorSpace),pt=w.colorSpace===ss?null:Ct.getPrimaries(w.colorSpace),We=w.colorSpace===ss||ue===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=y(w.image,!1,s.maxTextureSize);ie=Fe(w,ie);let be=r.convert(w.format,w.colorSpace),ke=r.convert(w.type),D=S(w.internalFormat,be,ke,w.normalized,w.colorSpace,w.isVideoTexture);Ye(oe,w);let ee,de=w.mipmaps,ve=w.isVideoTexture!==!0,Ee=ye.__version===void 0||se===!0,Ie=Me.dataReady,it=M(w,ie);if(w.isDepthTexture)D=f(w.format===Fi,w.type),Ee&&(ve?t.texStorage2D(i.TEXTURE_2D,1,D,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,be,ke,null));else if(w.isDataTexture)if(de.length>0){ve&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,D,de[0].width,de[0].height);for(let ue=0,pt=de.length;ue<pt;ue++)ee=de[ue],ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,ke,ee.data):t.texImage2D(i.TEXTURE_2D,ue,D,ee.width,ee.height,0,be,ke,ee.data);w.generateMipmaps=!1}else ve?(Ee&&t.texStorage2D(i.TEXTURE_2D,it,D,ie.width,ie.height),Ie&&he(w,ie,be,ke)):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,be,ke,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,D,de[0].width,de[0].height,ie.depth);for(let ue=0,pt=de.length;ue<pt;ue++)if(ee=de[ue],w.format!==vi)if(be!==null)if(ve){if(Ie)if(w.layerUpdates.size>0){let We=lu(ee.width,ee.height,w.format,w.type);for(let Ne of w.layerUpdates){let Mt=ee.data.subarray(Ne*We/ee.data.BYTES_PER_ELEMENT,(Ne+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ne,ee.width,ee.height,1,be,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,be,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,D,ee.width,ee.height,ie.depth,0,ee.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,be,ke,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,D,ee.width,ee.height,ie.depth,0,be,ke,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,D,de[0].width,de[0].height);for(let ue=0,pt=de.length;ue<pt;ue++)ee=de[ue],w.format!==vi?be!==null?ve?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,D,ee.width,ee.height,0,ee.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,ke,ee.data):t.texImage2D(i.TEXTURE_2D,ue,D,ee.width,ee.height,0,be,ke,ee.data)}else if(w.isDataArrayTexture)if(ve){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,D,ie.width,ie.height,ie.depth),Ie)if(w.layerUpdates.size>0){let ue=lu(ie.width,ie.height,w.format,w.type);for(let pt of w.layerUpdates){let We=ie.data.subarray(pt*ue/ie.data.BYTES_PER_ELEMENT,(pt+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,ie.width,ie.height,1,be,ke,We)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,ke,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,be,ke,ie.data);else if(w.isData3DTexture)ve?(Ee&&t.texStorage3D(i.TEXTURE_3D,it,D,ie.width,ie.height,ie.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,ke,ie.data)):t.texImage3D(i.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,be,ke,ie.data);else if(w.isFramebufferTexture){if(Ee)if(ve)t.texStorage2D(i.TEXTURE_2D,it,D,ie.width,ie.height);else{let ue=ie.width,pt=ie.height;for(let We=0;We<it;We++)t.texImage2D(i.TEXTURE_2D,We,D,ue,pt,0,be,ke,null),ue>>=1,pt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ue){ue.appendChild(ie),d.add(w),ue.onpaint=Mt=>{let nn=Mt.changedElements;for(let li of d)nn.includes(li.image)&&(li.needsUpdate=!0)},ue.requestPaint();return}let pt;try{pt=ue.getElementImageDefaultSize(ie)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;ue.requestPaint();return}let We=Math.ceil(pt.width),Ne=Math.ceil(pt.height);if(We===0||Ne===0)return;(Ee||R.__width!==We||R.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=We,R.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:We,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ve&&Ee){let ue=Ze(de[0]);t.texStorage2D(i.TEXTURE_2D,it,D,ue.width,ue.height)}for(let ue=0,pt=de.length;ue<pt;ue++)ee=de[ue],ve?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,be,ke,ee):t.texImage2D(i.TEXTURE_2D,ue,D,be,ke,ee);w.generateMipmaps=!1}else if(ve){if(Ee){let ue=Ze(ie);t.texStorage2D(i.TEXTURE_2D,it,D,ue.width,ue.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,ke,ie)}else t.texImage2D(i.TEXTURE_2D,0,D,be,ke,ie);v(w)&&w.mipmapsAutoUpdate===!0&&b(oe),ye.__version=Me.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Se(R,w,X){if(w.image.length!==6)return;let oe=ot(R,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let Me=n.get(se);if(se.version!==Me.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let ye=Ct.getPrimaries(Ct.workingColorSpace),Q=w.colorSpace===ss?null:Ct.getPrimaries(w.colorSpace),ie=w.colorSpace===ss||ye===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=w.isCompressedTexture||w.image[0].isCompressedTexture,ke=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Ne=0;Ne<6;Ne++)!be&&!ke?D[Ne]=y(w.image[Ne],!0,s.maxCubemapSize):D[Ne]=ke?w.image[Ne].image:w.image[Ne],D[Ne]=Fe(w,D[Ne]);let ee=D[0],de=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),Ee=S(w.internalFormat,de,ve,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,it=Me.__version===void 0||oe===!0,ue=se.dataReady,pt=M(w,ee);Ye(i.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ee=f(w.format===Fi,w.type),it)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,ee.width,ee.height,0,de,ve,null)}else if(be){Ie&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ee,ee.width,ee.height);for(let Ne=0;Ne<6;Ne++){We=D[Ne].mipmaps;for(let Mt=0;Mt<We.length;Mt++){let nn=We[Mt];w.format!==vi?de!==null?Ie?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt,0,0,nn.width,nn.height,de,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt,Ee,nn.width,nn.height,0,nn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt,0,0,nn.width,nn.height,de,ve,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt,Ee,nn.width,nn.height,0,de,ve,nn.data)}}}else{if(We=w.mipmaps,Ie&&it){We.length>0&&pt++;let Ne=Ze(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ee,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(ke){Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,D[Ne].width,D[Ne].height,de,ve,D[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,D[Ne].width,D[Ne].height,0,de,ve,D[Ne].data);for(let Mt=0;Mt<We.length;Mt++){let li=We[Mt].image[Ne].image;Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt+1,0,0,li.width,li.height,de,ve,li.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt+1,Ee,li.width,li.height,0,de,ve,li.data)}}else{Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,ve,D[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,de,ve,D[Ne]);for(let Mt=0;Mt<We.length;Mt++){let nn=We[Mt];Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt+1,0,0,de,ve,nn.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Mt+1,Ee,de,ve,nn.image[Ne])}}}v(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Me.__version=se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function me(R,w,X,oe,se,Me){let ye=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ie=S(X.internalFormat,ye,Q,X.normalized,X.colorSpace),be=n.get(w),ke=n.get(X);if(ke.__renderTarget=w,!be.__hasExternalTextures){let D=Math.max(1,w.width>>Me),ee=Math.max(1,w.height>>Me);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Me,ie,D,ee,w.depth,0,ye,Q,null):t.texImage2D(se,Me,ie,D,ee,0,ye,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,se,ke.__webglTexture,0,bt(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,se,ke.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(R,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let oe=w.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,Me=f(w.stencilBuffer,se),ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(w),Me,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,R)}else{let oe=w.textures;for(let se=0;se<oe.length;se++){let Me=oe[se],ye=r.convert(Me.format,Me.colorSpace),Q=r.convert(Me.type),ie=S(Me.internalFormat,ye,Q,Me.normalized,Me.colorSpace);ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(w),ie,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,w,X){let oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let Me=oe?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),oe?ce(w.depthTexture,0):xe(w.depthTexture,0);let ye=se.__webglTexture,Q=bt(w),ie=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,be=w.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ai)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,ye,0);else if(w.depthTexture.format===Fi)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(R){let w=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=oe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)Pe(w.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Pe(w.__webglFramebuffer[0],R,0):Pe(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=i.createRenderbuffer(),He(w.__webglDepthbuffer[oe],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),He(w.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,w,X){let oe=n.get(R);w!==void 0&&me(oe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ve(R)}function Be(R){let w=R.texture,X=n.get(R),oe=n.get(w);R.addEventListener("dispose",U),C(R);let se=R.textures,Me=R.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=w.version,a.memory.textures++),Me){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ie=0;ie<w.mipmaps.length;ie++)X.__webglFramebuffer[Q][ie]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Q=0,ie=se.length;Q<ie;Q++){let be=n.get(se[Q]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ie=se[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let be=r.convert(ie.format,ie.colorSpace),ke=r.convert(ie.type),D=S(ie.internalFormat,be,ke,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),ee=bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),He(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)me(X.__webglFramebuffer[Q][ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else me(X.__webglFramebuffer[Q],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,ie=se.length;Q<ie;Q++){let be=se[Q],ke=n.get(be),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ke.__webglTexture),Ye(D,be),me(X.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+Q,D,0),v(be)&&b(D)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Ye(Q,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)me(X.__webglFramebuffer[ie],R,w,i.COLOR_ATTACHMENT0,Q,ie);else me(X.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Q,0);v(w)?b(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ve(R)}function N(R){let w=R.textures;for(let X=0,oe=w.length;X<oe;X++){let se=w[X];if(v(se)&&se.mipmapsAutoUpdate===!0){let Me=T(R),ye=n.get(se).__webglTexture;t.bindTexture(Me,ye),b(Me),t.unbindTexture()}}}let vt=[];function je(R){if(R.samples>0){if(ge(R)===!1){let w=R.textures,X=R.width,oe=R.height,se=i.COLOR_BUFFER_BIT,Me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(R),Q=w.length>1;if(Q)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let be=0;be<w.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let ke=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,se,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let ke=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function bt(R){return Math.min(s.maxSamples,R.samples)}function ge(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Fe(R,w){let X=R.colorSpace,oe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ya&&X!==ss&&(Ct.getTransfer(X)===Ft?(oe!==vi||se!==Xn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",X)),w}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=W,this.getTextureUnits=H,this.setTextureUnits=J,this.setTexture2D=xe,this.setTexture2DArray=le,this.setTexture3D=we,this.setTextureCube=ce,this.rebindTextures=ae,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge,this.dispose=L}function hv(i,e){function t(n,s=ss){let r,a=Ct.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===$h)return i.RGB;if(n===vi)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===eo||n===to)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===no||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===io||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Di({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new xu,_={},y=t.getContextAttributes(),v=null,b=null,T=[],S=[],f=new pe,M=null,C=null,E=new vn;E.viewport=new Vt;let I=new vn;I.viewport=new Vt;let U=[E,I],P=new Dl,z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let xe=T[q];return xe===void 0&&(xe=new Nr,T[q]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(q){let xe=T[q];return xe===void 0&&(xe=new Nr,T[q]=xe),xe.getGripSpace()},this.getHand=function(q){let xe=T[q];return xe===void 0&&(xe=new Nr,T[q]=xe),xe.getHandSpace()};function V(q){let xe=S.indexOf(q.inputSource);if(xe===-1)return;let le=T[xe];le!==void 0&&(le.update(q.inputSource,q.frame,c||a),le.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let q=0;q<T.length;q++){let xe=S[q];xe!==null&&(S[q]=null,T[q].disconnect(xe))}z=null,L=null,m.reset();for(let q in _)delete _[q];if(e.setRenderTarget(v),p=null,u=null,d=null,s=null,b=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,we=null,ce=null;y.depth&&(ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Fi:Ai,we=y.stencil?js:_i);let Ue={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new $n(u.textureWidth,u.textureHeight,{format:vi,type:Xn,depthTexture:new Qi(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new $n(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(q){for(let xe=0;xe<q.removed.length;xe++){let le=q.removed[xe],we=S.indexOf(le);we>=0&&(S[we]=null,T[we].disconnect(le))}for(let xe=0;xe<q.added.length;xe++){let le=q.added[xe],we=S.indexOf(le);if(we===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=S.length){S.push(le),we=Ue;break}else if(S[Ue]===null){S[Ue]=le,we=Ue;break}if(we===-1)break}let ce=T[we];ce&&ce.connect(le)}}function B(q,xe){xe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(xe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let xe=q.near,le=q.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(le=m.depthFar)),P.near=I.near=E.near=xe,P.far=I.far=E.far=le,(z!==P.near||L!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,L=P.far),P.layers.mask=q.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let we=q.parent,ce=P.cameras;B(P,we);for(let Ue=0;Ue<ce.length;Ue++)B(ce[Ue],we);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),W(q,P,we)};function W(q,xe,le){le===null?q.matrix.copy(xe.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(xe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(xe.projectionMatrix),q.projectionMatrixInverse.copy(xe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(q){return _[q]};let H=null;function J(q,xe){if(h=xe.getViewerPose(c||a),g=xe,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let we=!1;le.length!==P.cameras.length&&(P.cameras.length=0,we=!0);for(let De=0;De<le.length;De++){let Ye=le[De],ot=null;if(p!==null)ot=p.getViewport(Ye);else{let he=d.getViewSubImage(u,Ye);ot=he.viewport,De===0&&(e.setRenderTargetTextures(b,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(b))}let te=U[De];te===void 0&&(te=new vn,te.layers.enable(De),te.viewport=new Vt,U[De]=te),te.matrix.fromArray(Ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ot.x,ot.y,ot.width,ot.height),De===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),we===!0&&P.cameras.push(te)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let De=d.getDepthInformation(le[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let De=0;De<le.length;De++){let Ye=le[De].camera;if(Ye){let ot=_[Ye];ot||(ot=new La,_[Ye]=ot);let te=d.getCameraImage(Ye);ot.sourceTexture=te}}}}for(let le=0;le<T.length;le++){let we=S[le],ce=T[le];we!==null&&ce!==void 0&&ce.update(we,xe,c||a)}H&&H(q,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),g=null}let re=new rp;re.setAnimationLoop(J),this.setAnimationLoop=function(q){H=q},this.dispose=function(){}}},fv=new It,mp=new dt;mp.set(-1,0,0,0,1,0,0,0,1);function pv(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,ru(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,v,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&p(m,_,b)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,v):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Mn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Mn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),v=y.envMap,b=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mp),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,v){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=v*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Mn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,e,t,n){let s={},r={};function a(y,v){let b=v.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,v){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,f=b.length;S<f;S++){let M=b[S];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)h(M[C],S,C,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,b,T){if(u(y,v,b,T)===!0){let S=y.__offset,f=y.value;if(Array.isArray(f)){let M=0;for(let C=0;C<f.length;C++){let E=f[C],I=x(E,!0);d(E,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function d(y,v,b){typeof y=="number"||typeof y=="boolean"?v[b]=y:y.isMatrix3?(v[b]=y.elements[0],v[b+1]=y.elements[1],v[b+2]=y.elements[2],v[b+3]=0,v[b+4]=y.elements[3],v[b+5]=y.elements[4],v[b+6]=y.elements[5],v[b+7]=0,v[b+8]=y.elements[6],v[b+9]=y.elements[7],v[b+10]=y.elements[8],v[b+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-b),b):y.toArray(v,b)}function u(y,v,b,T){let S=y.value,f=v+"_"+b;if(Array.isArray(S)){T[f]===void 0&&(T[f]=[]);let M=T[f],C=!1;for(let E=0;E<S.length;E++)p(S[E],M,E)===!0&&(C=!0);return C}return p(S,T,f)}function p(y,v,b){if(v[b]===void 0)return typeof y=="number"||typeof y=="boolean"?v[b]=y:ArrayBuffer.isView(y)?v[b]=y.slice():v[b]=y.clone(),!0;{let T=v[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return v[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let v=y.uniforms,b=0,T=16;for(let f=0,M=v.length;f<M;f++){let C=Array.isArray(v[f])?v[f]:[v[f]];for(let E=0,I=C.length;E<I;E++){let U=C[E],P=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(v[f])||Array.isArray(U.value),L=b;for(let k=0,O=P.length;k<O;k++){let B=P[k],W=x(B,z),H=b%T,J=H%W.boundary,re=H+J;b+=J,re!==0&&T-re<W.storage&&(b+=T-re),k===0&&(L=b),b+=W.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((b-L)/Float32Array.BYTES_PER_ELEMENT),U.__offset=L}}let S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function x(y,v){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function _v(){return Oi===null&&(Oi=new Aa(gv,16,16,Ss,xi),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Ti,Oi.wrapT=Ti,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var bc=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=p,m=new Set([Vl,kl,Gl]),_=new Set([Xn,_i,Yr,js,Ol,Bl]),y=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,f=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,P=null,z=null,L=null;this._outputColorSpace=Fn;let V=0,k=0,O=null,B=-1,W=null,H=new Vt,J=new Vt,re=null,q=new $e(0),xe=0,le=t.width,we=t.height,ce=1,Ue=null,Ke=null,De=new Vt(0,0,le,we),Ye=new Vt(0,0,le,we),ot=!1,te=new ps,he=new dl,fe=!1,Se=!1,me=new It,He=new F,Pe=new Vt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Be(){return O===null?ce:1}let N=n;function vt(A,G){return t.getContext(A,G)}let je,bt,ge,ut,Fe,Ze,R,w,X,oe,se,Me,ye,Q,ie,be,ke,D,ee,de,ve,Ee,Ie;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),N===null){let G="webgl2";if(N=vt(G,A),N===null)throw vt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(A){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),st("WebGLRenderer: "+A.message),A}function it(){je=new C_(N),je.init(),ve=new hv(N,je),bt=new __(N,je,e,ve),ge=new lv(N,je),bt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),P=N.createFramebuffer(),z=N.createFramebuffer(),L=N.createFramebuffer(),ut=new I_(N),Fe=new Zx,Ze=new cv(N,je,ge,Fe,bt,ve,ut),R=new E_(E),w=new Pm(N),Ee=new m_(N,w),X=new R_(N,w,ut,Ee),oe=new D_(N,X,w,Ee,ut),D=new L_(N,bt,Ze),ie=new x_(Fe),se=new Yx(E,R,je,bt,Ee,ie),Me=new pv(E,Fe),ye=new Jx,Q=new nv(je),ke=new p_(E,R,ge,oe,g,l),be=new ov(E,oe,bt),Ie=new mv(N,ut,bt,ge),ee=new g_(N,je,ut),de=new P_(N,je,ut),ut.programs=se.programs,E.capabilities=bt,E.extensions=je,E.properties=Fe,E.renderLists=ye,E.shadowMap=be,E.state=ge,E.info=ut}x!==Xn&&(C=new U_(x,t.width,t.height,o,s,r));let ue=new vu(E,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A===void 0||A===ce||(ce=A,this.setSize(le,we,!1))},this.getSize=function(A){return A.set(le,we)},this.setSize=function(A,G,K=!0){if(ue.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,we=G,t.width=Math.floor(A*ce),t.height=Math.floor(G*ce),K===!0&&(t.style.width=A+"px",t.style.height=G+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(le*ce,we*ce).floor()},this.setDrawingBufferSize=function(A,G,K){le=A,we=G,ce=K,t.width=Math.floor(A*K),t.height=Math.floor(G*K),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===Xn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,G,K,Z){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,G,K,Z),ge.viewport(H.copy(De).multiplyScalar(Be()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,G,K,Z){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,G,K,Z),ge.scissor(J.copy(Ye).multiplyScalar(Be()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){ge.setScissorTest(ot=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){Ke=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,K=!0){let Z=0;if(A){let $=!1;if(O!==null){let Ce=O.texture.format;$=m.has(Ce)}if($){let Ce=O.texture.type,Xe=_.has(Ce),Re=ke.getClearColor(),ze=ke.getClearAlpha(),et=Re.r,ct=Re.g,Et=Re.b;Xe?(y[0]=et,y[1]=ct,y[2]=Et,y[3]=ze,N.clearBufferuiv(N.COLOR,0,y)):(v[0]=et,v[1]=ct,v[2]=Et,v[3]=ze,N.clearBufferiv(N.COLOR,0,v))}else Z|=N.COLOR_BUFFER_BIT}G&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),C!==null&&C.dispose(),ke.dispose(),ye.dispose(),Q.dispose(),Ze.dispose(),Fe.dispose(),R.dispose(),oe.dispose(),X.dispose(),Ee.dispose(),Ie.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Xu),ue.removeEventListener("sessionend",qu),Is.stop()};function pt(A){A.preventDefault(),eu("WebGLRenderer: Context Lost."),I=!0}function We(){eu("WebGLRenderer: Context Restored."),I=!1;let A=ut.autoReset,G=be.enabled,K=be.autoUpdate,Z=be.needsUpdate,$=be.type;it(),ut.autoReset=A,be.enabled=G,be.autoUpdate=K,be.needsUpdate=Z,be.type=$}function Ne(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let G=A.target;G.removeEventListener("dispose",Mt),nn(G)}function nn(A){li(A),Fe.remove(A)}function li(A){let G=Fe.get(A).programs;G!==void 0&&(G.forEach(function(K){se.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,Z,$,Ce){G===null&&(G=Ve);let Xe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Re=e0(A,G,K,Z,$);ge.setMaterial(Z,Xe);let ze=K.index,et=1;if(Z.wireframe===!0){if(ze=X.getWireframeAttribute(K),ze===void 0)return;et=2}let ct=K.drawRange,Et=K.attributes.position,Je=ct.start*et,At=(ct.start+ct.count)*et;Ce!==null&&(Je=Math.max(Je,Ce.start*et),At=Math.min(At,(Ce.start+Ce.count)*et)),ze!==null?(Je=Math.max(Je,0),At=Math.min(At,ze.count)):Et!=null&&(Je=Math.max(Je,0),At=Math.min(At,Et.count));let Kt=At-Je;if(Kt<0||Kt===1/0)return;Ee.setup($,Z,Re,K,ze);let kt,Gt=ee;if(ze!==null&&(kt=w.get(ze),Gt=de,Gt.setIndex(kt)),$.isMesh)Z.wireframe===!0?(ge.setLineWidth(Z.wireframeLinewidth*Be()),Gt.setMode(N.LINES)):Gt.setMode(N.TRIANGLES);else if($.isLine){let An=Z.linewidth;An===void 0&&(An=1),ge.setLineWidth(An*Be()),$.isLineSegments?Gt.setMode(N.LINES):$.isLineLoop?Gt.setMode(N.LINE_LOOP):Gt.setMode(N.LINE_STRIP)}else $.isPoints?Gt.setMode(N.POINTS):$.isSprite&&Gt.setMode(N.TRIANGLES);if($.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let An=$._multiDrawStarts,qe=$._multiDrawCounts,Un=$._multiDrawCount,Dt=ze?w.get(ze).bytesPerElement:1,Ls=Fe.get(Z).currentProgram.getUniforms();for(let En=0;En<Un;En++)Ls.setValue(N,"_gl_DrawID",En),Gt.render(An[En]/Dt,qe[En])}else if($.isInstancedMesh)Gt.renderInstances(Je,Kt,$.count);else if(K.isInstancedBufferGeometry){let An=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qe=Math.min(K.instanceCount,An);Gt.renderInstances(Je,Kt,qe)}else Gt.render(Je,Kt)};function Wu(A,G,K,Z){U!==null&&A.isNodeMaterial&&U.setObject(Z,A),fe===!0&&ie.setState(A,K,!1),A.transparent===!0&&A.side===Ni&&A.forceSinglePass===!1?(A.side=Mn,A.needsUpdate=!0,oa(A,G,Z),A.side=ys,A.needsUpdate=!0,oa(A,G,Z),A.side=Ni):oa(A,G,Z)}this.compile=function(A,G,K=null){K===null&&(K=A),U!==null&&U.renderStart(A,G,K),S=Q.get(K),S.init(G),M.push(S),K.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),A!==K&&A.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Se=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Se),fe===!0&&ie.setGlobalState(this.clippingPlanes,G),U!==null&&be.render(S.state.shadowsArray,K,G);let Z=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Xe=0;Xe<Ce.length;Xe++){let Re=Ce[Xe];Wu(Re,K,G,$),Z.add(Re)}else Wu(Ce,K,G,$),Z.add(Ce)}),S=M.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(A,G,K=null){let Z=this.compile(A,G,K);return new Promise($=>{function Ce(){if(Z.forEach(function(Xe){let ze=Fe.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&Z.delete(Xe)}),Z.size===0){$(A);return}setTimeout(Ce,10)}je.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Vc=null;function jp(A){Vc&&Vc(A)}function Xu(){Is.stop()}function qu(){Is.start()}let Is=new rp;Is.setAnimationLoop(jp),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(A){Vc=A,ue.setAnimationLoop(A),A===null?Is.stop():Is.start()},ue.addEventListener("sessionstart",Xu),ue.addEventListener("sessionend",qu),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,G);let K=ue.enabled===!0&&ue.isPresenting===!0,Z=C!==null&&(O===null||K)&&C.begin(E,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,O),S=Q.get(A,M.length),S.init(G),S.state.textureUnits=Ze.getTextureUnits(),M.push(S),me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?he.setFromArrayCamera(G):te.setFromProjectionMatrix(me,ii,G.reversedDepth),Se=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Se),T=ye.get(A,f.length),T.init(),f.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Xe=E.xr.getDepthSensingMesh();Xe!==null&&Hc(Xe,G,-1/0,E.sortObjects)}Hc(A,G,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(S.state.lightsArray),E.sortObjects===!0&&T.sort(Ue,Ke),ae=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ae&&ke.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ie.beginShadows();let $=S.state.shadowsArray;if(be.render($,A,G),fe===!0&&ie.endShadows(),(Z&&C.hasRenderPass())===!1){let Xe=T.opaque,Re=T.transmissive;if(S.setupLights(),G.isArrayCamera){let ze=G.cameras;if(Re.length>0)for(let et=0,ct=ze.length;et<ct;et++){let Et=ze[et];Zu(Xe,Re,A,Et)}ae&&ke.render(A);for(let et=0,ct=ze.length;et<ct;et++){let Et=ze[et];Yu(T,A,Et,Et.viewport)}}else Re.length>0&&Zu(Xe,Re,A,G),ae&&ke.render(A),Yu(T,A,G)}O!==null&&k===0&&(Ze.updateMultisampleRenderTarget(O),Ze.updateRenderTargetMipmap(O)),Z&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),Ee.resetDefaultState(),B=-1,W=null,M.pop(),M.length>0?(S=M[M.length-1],Ze.setTextureUnits(S.state.textureUnits),fe===!0&&ie.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,U!==null&&U.renderEnd()};function Hc(A,G,K,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Xe=G.isArrayCamera?he:te;if(!A.frustumCulled||A.intersectsFrustum(Xe)){Z&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let Re=oe.update(A),ze=A.material;ze.visible&&T.push(A,Re,ze,K,Pe.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Xe=G.isArrayCamera?he:te;if(!A.frustumCulled||A.intersectsFrustum(Xe)){let Re=oe.update(A),ze=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(ze)){let et=Re.groups;for(let ct=0,Et=et.length;ct<Et;ct++){let Je=et[ct],At=ze[Je.materialIndex];At&&At.visible&&T.push(A,Re,At,K,Pe.z,Je,G)}}else ze.visible&&T.push(A,Re,ze,K,Pe.z,null,G)}}}let Ce=A.children;for(let Xe=0,Re=Ce.length;Xe<Re;Xe++)Hc(Ce[Xe],G,K,Z)}function Yu(A,G,K,Z){let{opaque:$,transmissive:Ce,transparent:Xe}=A;S.setupLightsView(K),fe===!0&&ie.setGlobalState(E.clippingPlanes,K),Z&&ge.viewport(H.copy(Z)),$.length>0&&mo($,G,K),Ce.length>0&&mo(Ce,G,K),Xe.length>0&&mo(Xe,G,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Zu(A,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Je=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new $n(1,1,{generateMipmaps:!0,type:Je?xi:Xn,minFilter:Ks,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[Z.id],Xe=Z.viewport||H;Ce.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);let Re=E.getRenderTarget(),ze=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(Ce),E.getClearColor(q),xe=E.getClearAlpha(),xe<1&&E.setClearColor(16777215,.5),E.clear(),ae&&ke.render(K);let ct=E.toneMapping;E.toneMapping=Ui;let Et=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),fe===!0&&ie.setGlobalState(E.clippingPlanes,Z),mo(A,K,Z),Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce),je.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let At=0,Kt=G.length;At<Kt;At++){let kt=G[At],{object:Gt,geometry:An,material:qe,group:Un}=kt;if(qe.side===Ni&&Gt.layers.test(Z.layers)){let Dt=qe.side;qe.side=Mn,qe.needsUpdate=!0,$u(Gt,K,Z,An,qe,Un),qe.side=Dt,qe.needsUpdate=!0,Je=!0}}Je===!0&&(Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce))}E.setRenderTarget(Re,ze,et),E.setClearColor(q,xe),Et!==void 0&&(Z.viewport=Et),E.toneMapping=ct}function mo(A,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Ce=A.length;$<Ce;$++){let Xe=A[$],{object:Re,geometry:ze,group:et}=Xe,ct=Xe.material;ct.allowOverride===!0&&Z!==null&&(ct=Z),Re.layers.test(K.layers)&&$u(Re,G,K,ze,ct,et)}}function $u(A,G,K,Z,$,Ce){U!==null&&$.isNodeMaterial&&U.setObject(A,$),A.onBeforeRender(E,G,K,Z,$,Ce),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(E,G,K,Z,A,Ce),$.transparent===!0&&$.side===Ni&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,E.renderBufferDirect(K,G,Z,$,A,Ce),$.side=ys,$.needsUpdate=!0,E.renderBufferDirect(K,G,Z,$,A,Ce),$.side=Ni):E.renderBufferDirect(K,G,Z,$,A,Ce),A.onAfterRender(E,G,K,Z,$,Ce)}function Ju(A){let G=0;for(let K of A)K.texture!==null&&G++;return G}function oa(A,G,K){G.isScene!==!0&&(G=Ve);let Z=Fe.get(A),$=S.state.lights,Ce=S.state.shadowsArray,Xe=$.state.version,Re=se.getParameters(A,$.state,Ce,G,K,S.state.lightProbeGridArray),ze=se.getProgramCacheKey(Re),et=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=R.get(A.envMap||Z.environment,ct),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",Mt),et=new Map,Z.programs=et,Z.programVariants=new Map);let Et=et.get(ze);if(Et!==void 0){if(Z.currentProgram===Et&&Z.lightsStateVersion===Xe)return ju(A,Re),Et}else Re.uniforms=se.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,K,Re),A.onBeforeCompile(Re,E),Et=se.acquireProgram(Re,ze),et.set(ze,Et),Z.uniforms=Re.uniforms;let Je=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=ie.uniform),ju(A,Re),Z.needsLights=n0(A),Z.lightsStateVersion=Xe,Z.needsLights&&(Je.ambientLightColor.value=$.state.ambient,Je.sunLights.value=$.state.sun,Je.sunLightShadows.value=$.state.sunShadow,Je.directionalLights.value=$.state.directional,Je.directionalLightShadows.value=$.state.directionalShadow,Je.spotLights.value=$.state.spot,Je.spotLightShadows.value=$.state.spotShadow,Je.rectAreaLights.value=$.state.rectArea,Je.ltc_1.value=$.state.rectAreaLTC1,Je.ltc_2.value=$.state.rectAreaLTC2,Je.pointLights.value=$.state.point,Je.pointLightShadows.value=$.state.pointShadow,Je.hemisphereLights.value=$.state.hemi,Je.sunShadowMatrix.value=$.state.sunShadowMatrix,Je.sunShadowCascade.value=$.state.sunShadowCascade,Je.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Je.spotLightMatrix.value=$.state.spotLightMatrix,Je.spotLightMap.value=$.state.spotLightMap,Je.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Ju(S.state.lightProbeGridArray),Z.currentProgram=Et,Z.uniformsList=null,Et}function Qp(A,G,K,Z,$){let Ce=Fe.get(A),Xe=Ce.currentProgram.id+","+Z+","+$,Re=Ce.programVariants.get(Xe);return Re===void 0?(Re=oa(A,G,K),Ce.programVariants.set(Xe,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=$),Re}function Ku(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=$r.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ju(A,G){let K=Fe.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function e0(A,G,K,Z,$){G.isScene!==!0&&(G=Ve),Ze.resetTextureUnits();let Ce=G.fog,Xe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Re=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ct.workingColorSpace,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,et=R.get(Z.envMap||Xe,ze),ct=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Et=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Je=!!K.morphAttributes.position,At=!!K.morphAttributes.normal,Kt=!!K.morphAttributes.color,kt=Ui;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(kt=E.toneMapping);let Gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,An=Gt!==void 0?Gt.length:0,qe=Fe.get(Z),Un=S.state.lights;if(fe===!0&&(Se===!0||A!==W)){let Wt=A===W&&Z.id===B;ie.setState(Z,A,Wt)}let Dt=!1,Ls=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Un.state.version||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==et||Z.fog===!0&&qe.fog!==Ce||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ie.numPlanes||qe.numIntersection!==ie.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==Et||qe.morphTargets!==Je||qe.morphNormals!==At||qe.morphColors!==Kt||qe.morphTargetsCount!==An||qe.numLightProbeGrids!==Ju(S.state.lightProbeGridArray)?Dt=!0:(qe.outputColorSpace!==Re||qe.toneMapping!==kt)&&(Ls=!0):(Dt=!0,qe.__version=Z.version);let En=qe.currentProgram;(Dt===!0||Ls===!0)&&(En=Ls===!0?Qp(Z,G,$,Re,kt):oa(Z,G,$),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,En,qe));let go=!1,cs=!1,Ds=!1,Pt=En.getUniforms(),_n=qe.uniforms;if(ge.useProgram(En.program)&&(go=!0,cs=!0,Ds=!0),Z.id!==B&&(B=Z.id,cs=!0),go||W!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pt.setValue(N,"projectionMatrix",A.projectionMatrix),Pt.setValue(N,"viewMatrix",A.matrixWorldInverse);let dn=Pt.map.cameraPosition;dn!==void 0&&dn.setValue(N,He.setFromMatrixPosition(A.matrixWorld)),bt.logarithmicDepthBuffer&&Pt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,cs=!0,Ds=!0)}if(qe.needsLights&&(Un.state.sunShadowMap.length>0&&Pt.setValue(N,"sunShadowMap",Un.state.sunShadowMap,Ze),Un.state.directionalShadowMap.length>0&&Pt.setValue(N,"directionalShadowMap",Un.state.directionalShadowMap,Ze),Un.state.spotShadowMap.length>0&&Pt.setValue(N,"spotShadowMap",Un.state.spotShadowMap,Ze),Un.state.pointShadowMap.length>0&&Pt.setValue(N,"pointShadowMap",Un.state.pointShadowMap,Ze)),$.isSkinnedMesh){Pt.setOptional(N,$,"bindMatrix"),Pt.setOptional(N,$,"bindMatrixInverse");let Wt=$.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Pt.setValue(N,"boneTexture",Wt.boneTexture,Ze))}$.isBatchedMesh&&(Pt.setOptional(N,$,"batchingTexture"),Pt.setValue(N,"batchingTexture",$._matricesTexture,Ze),Pt.setOptional(N,$,"batchingIdTexture"),Pt.setValue(N,"batchingIdTexture",$._indirectTexture,Ze),Pt.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&Pt.setValue(N,"batchingColorTexture",$._colorsTexture,Ze));let ci=K.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&D.update($,K,En),(cs||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Pt.setValue(N,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(_n.envMapIntensity.value=G.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=_v()),cs){if(Pt.setValue(N,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&t0(_n,Ds),Ce&&Z.fog===!0&&Me.refreshFogUniforms(_n,Ce),Me.refreshMaterialUniforms(_n,Z,ce,we,S.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Wt=b,dn=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Wt.textures[dn]=Mi.texture,Wt.min[dn]=Mi.boundingBox.min,Wt.max[dn]=Mi.boundingBox.max,Wt.resolution[dn]=Mi.resolution,Wt.intensity[dn]=Mi.intensity,dn++);for(let Mi in Wt)Wt[Mi].length=dn;_n.probesSH.value=Wt.textures,_n.probesMin.value=Wt.min,_n.probesMax.value=Wt.max,_n.probesResolution.value=Wt.resolution,_n.probesIntensity.value=Wt.intensity}$r.upload(N,Ku(qe),_n,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&($r.upload(N,Ku(qe),_n,Ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pt.setValue(N,"center",$.center),Pt.setValue(N,"modelViewMatrix",$.modelViewMatrix),Pt.setValue(N,"normalMatrix",$.normalMatrix),Pt.setValue(N,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Wt=Z.uniformsGroups;for(let dn=0,Mi=Wt.length;dn<Mi;dn++){let ed=Wt[dn];Ie.update(ed,En),Ie.bind(ed,En)}}return En}function t0(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function n0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,G,K){let Z=Fe.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=G,Fe.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let K=Fe.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,K=0){O=A,V=G,k=K;let Z=null,$=!1,Ce=!1;if(A){let Re=Fe.get(A);if(Re.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,Re.__webglFramebuffer),H.copy(A.viewport),J.copy(A.scissor),re=A.scissorTest,ge.viewport(H),ge.scissor(J),ge.setScissorTest(re),B=-1;return}else if(Re.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Re.__hasExternalTextures)Ze.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Re.__boundDepthTexture!==ct){if(ct!==null&&Fe.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let et=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[G])?Z=et[G][K]:Z=et[G],$=!0):A.samples>0&&Ze.useMultisampledRTT(A)===!1?Z=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?Z=et[K]:Z=et,H.copy(A.viewport),J.copy(A.scissor),re=A.scissorTest}else H.copy(De).multiplyScalar(ce).round(),J.copy(Ye).multiplyScalar(ce).round(),re=ot;if(K!==0&&(Z=P),ge.bindFramebuffer(N.FRAMEBUFFER,Z)&&ge.drawBuffers(A,Z),ge.viewport(H),ge.scissor(J),ge.setScissorTest(re),$){let Re=Fe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,K)}else if(Ce){let Re=G;for(let ze=0;ze<A.textures.length;ze++){let et=Fe.get(A.textures[ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ze,et.__webglTexture,K,Re)}}else if(A!==null&&K!==0){let Re=Fe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,K)}B=-1};function Qu(A){let G=Fe.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=bt.textureFormatReadable(A.format),G.__typeReadable=bt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,K,Z,$,Ce,Xe,Re=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze){let et=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,ze);try{let ct=A.textures[Re],Et=ct.format,Je=ct.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let At=Qu(ct);if(At.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-$&&N.readPixels(G,K,Z,$,ve.convert(Et),ve.convert(Je),Ce)}finally{ge.bindFramebuffer(N.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,Z,$,Ce,Xe,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-$){let et=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,ze);let ct=A.textures[Re],Et=ct.format,Je=ct.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let At=Qu(ct);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),N.readPixels(G,K,Z,$,ve.convert(Et),ve.convert(Je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(N.READ_FRAMEBUFFER,et);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Af(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Kt),N.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,K=0){let Z=Math.pow(2,-K),$=Math.floor(A.image.width*Z),Ce=Math.floor(A.image.height*Z),Xe=G!==null?G.x:0,Re=G!==null?G.y:0;Ze.setTexture2D(A,0),ge.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Xe,Re,$,Ce),ge.unbindTexture()},this.copyTextureToTexture=function(A,G,K=null,Z=null,$=0,Ce=0){let Xe,Re,ze,et,ct,Et,Je,At,Kt,kt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(K!==null)Xe=K.max.x-K.min.x,Re=K.max.y-K.min.y,ze=K.isBox3?K.max.z-K.min.z:1,et=K.min.x,ct=K.min.y,Et=K.isBox3?K.min.z:0;else{let Pt=Math.pow(2,-$);Xe=Math.floor(A.width*Pt),Re=Math.floor(A.height*Pt),A.isDataArrayTexture?ze=kt.depth:A.isData3DTexture?ze=Math.floor(kt.depth*Pt):ze=1,et=0,ct=0,Et=0}Z!==null?(Je=Z.x,At=Z.y,Kt=Z.z):(Je=0,At=0,Kt=0);let Gt=ve.convert(G.format),An=ve.convert(G.type),qe;G.isData3DTexture?(Ze.setTexture3D(G,0),qe=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),qe=N.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),qe=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let Un=ge.getParameter(N.UNPACK_ROW_LENGTH),Dt=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),Ls=ge.getParameter(N.UNPACK_SKIP_PIXELS),En=ge.getParameter(N.UNPACK_SKIP_ROWS),go=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,kt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(N.UNPACK_SKIP_ROWS,ct),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,Et);let cs=A.isDataArrayTexture||A.isData3DTexture,Ds=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Pt=Fe.get(A),_n=Fe.get(G),ci=Fe.get(Pt.__renderTarget),Wt=Fe.get(_n.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,ci.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let dn=0;dn<ze;dn++)cs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,$,Et+dn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,Ce,Kt+dn)),N.blitFramebuffer(et,ct,et+Xe,ct+Re,Je,At,Je+Xe,At+Re,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Fe.has(A)){let Pt=Fe.get(A),_n=Fe.get(G);ge.bindFramebuffer(N.READ_FRAMEBUFFER,z),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,L);for(let ci=0;ci<ze;ci++)cs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.__webglTexture,$,Et+ci):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,$),Ds?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_n.__webglTexture,Ce,Kt+ci):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_n.__webglTexture,Ce),$!==0?N.blitFramebuffer(et,ct,et+Xe,ct+Re,Je,At,Je+Xe,At+Re,N.COLOR_BUFFER_BIT,N.NEAREST):Ds?N.copyTexSubImage3D(qe,Ce,Je,At,Kt+ci,et,ct,Xe,Re):N.copyTexSubImage2D(qe,Ce,Je,At,et,ct,Xe,Re);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ds?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(qe,Ce,Je,At,Kt,Xe,Re,ze,Gt,An,kt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(qe,Ce,Je,At,Kt,kt.width,kt.height,ze,Gt,kt.data):N.texSubImage3D(qe,Ce,Je,At,Kt,Xe,Re,ze,Gt,An,kt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,Je,At,Xe,Re,Gt,An,kt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,Je,At,kt.width,kt.height,Gt,kt.data):N.texSubImage2D(N.TEXTURE_2D,Ce,Je,At,Xe,Re,Gt,An,kt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,Un),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,Ls),ge.pixelStorei(N.UNPACK_SKIP_ROWS,En),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,go),Ce===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(qe),ge.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&Ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ze.setTextureCube(A,0):A.isData3DTexture?Ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ze.setTexture2DArray(A,0):Ze.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){V=0,k=0,O=null,ge.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Ac=class extends an{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yt;e.deleteAttribute("uv");let t=new Lt({side:Mn}),n=new Lt,s=new ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new jt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ks(e,n,6),o=new rn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new jt(e,Qr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new jt(e,Qr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new jt(e,Qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new jt(e,Qr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new jt(e,Qr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new jt(e,Qr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qr(i){return new Wa({color:0,emissive:16777215,emissiveIntensity:i})}var zn=i=>{let e=2166136261;for(let t of String(i))e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}},Ec=i=>[1,3,5].map(e=>parseInt(i.substr(e,2),16)),gp=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),en=(i,e,t)=>{let n=Ec(e);return gp(Ec(i).map((s,r)=>s+(n[r]-s)*t))},Cc=i=>{let e=Ec(i);return .3*e[0]+.59*e[1]+.11*e[2]},nr=i=>{let e=new $e(i),t={};return e.getHSL(t),"#"+new $e().setHSL(t.h,Math.max(.78,t.s),Math.min(.6,Math.max(.4,t.l))).getHexString()},bn=()=>new Promise(i=>setTimeout(i,0)),zt=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Sn=class{constructor(e,t,n,s){this.w=e,this.h=t,this.R=zn(n),this.c=zt(e,t),this.b=zt(e,t),this.x=this.c.getContext("2d"),this.y=this.b.getContext("2d"),s&&(this.x.fillStyle=s,this.x.fillRect(0,0,e,t)),this.y.fillStyle="#606060",this.y.fillRect(0,0,e,t);for(let r of[this.x,this.y])r.lineCap="round",r.lineJoin="round"}stroke(e,t,n,s={}){let r=this.R,a=Math.max(6,Math.min(s.n||30,Math.round(t/1.7))),o=Ec(n),l=s.j??26,c=s.dry??.35,h=t/a*1.9,d=e.at(-1)[0]-e[0][0],u=e.at(-1)[1]-e[0][1],p=Math.hypot(d,u)||1,g=-u/p,x=d/p,m=(s.curve??.1)*(r()-.5)*2*p,_=e.length-1;for(let y=0;y<a;y++){let v=(y+.5)/a-.5,b=(r()-.5)*2*l,T=1-4*v*v,S=(1-T)*.13+r()*.07,f=1-(1-T)*.16-(r()<c?r()*.42:r()*.08),M=(r()-.5)*h*.5;for(let C of[this.x,this.y]){let E=C==this.x;C.globalAlpha=(s.a??1)*(E?.95:.8),C.strokeStyle=E?gp(o.map(U=>U+b)):`rgb(${[0,0,0].map(()=>Math.round(116+b*2.2+(Math.abs(v)>.34?56:0)))})`,C.lineWidth=h,C.beginPath();let I=0;for(let U=0;U<=10;U++){let P=S+(f-S)*U/10,z=P*_,L=Math.min(_-1,Math.floor(z)),V=z-L,k=m*4*P*(1-P),O=v*t*(.72+.28*Math.sin(P*Math.PI))+M+k,B=e[L][0]+(e[L+1][0]-e[L][0])*V+g*O,W=e[L][1]+(e[L+1][1]-e[L][1])*V+x*O;I++?C.lineTo(B,W):C.moveTo(B,W)}C.stroke()}}this.x.globalAlpha=this.y.globalAlpha=1}dab(e,t,n,s,r,a,o){let l=Math.cos(r)*n/2,c=Math.sin(r)*n/2;this.stroke([[e-l,t-c],[e+l,t+c]],s,a,o)}fill(e,{len:t=90,w:n=22,ang:s=()=>0,n:r,o:a}={}){r=r||Math.round(this.w*this.h/(t*n)*2.2);for(let o=0;o<r;o++){let l=this.R()*this.w,c=this.R()*this.h;this.dab(l,c,t*(.6+this.R()*.8),n*(.7+this.R()*.6),s(l,c),typeof e=="function"?e(l,c,this.R):e[Math.floor(this.R()*e.length)],a)}}mat(e={}){let t=Ot(this.c),n=Ot(this.b,0);return new Lt({map:t,bumpMap:n,bumpScale:e.bump??3,roughness:e.rough??.62,metalness:0,...e.x||{}})}},Ot=(i,e=1)=>{let t=new Pa(i);return e&&(t.colorSpace=Fn),t.anisotropy=8,t},Y=(i,e,t=0,n=0,s=0,r=1)=>{let a=new jt(i,e);return a.position.set(t,n,s),a.castShadow=!!r,a.receiveShadow=!0,a},Le=(i,e,t,n,s,r,a,o)=>Y(new Yt(i,e,t),n,s,r,a,o),ne=(i,e=.8,t={})=>new Lt({color:i,roughness:e,...t}),cn=(i,e,t,n,s,r=.5,a=.7,o=1)=>{let l=new Ya(e,t,0,r,a,1.6);return l.position.set(...n),l.target.position.set(...s),o&&(l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.camera.near=.5,l.shadow.camera.far=30),i.add(l,l.target),l};function rs(i,e,t=9,n=512){let s=new Sn(n,n,e,i);return s.fill((r,a,o)=>en(i,o()<.5?"#000000":"#ffffff",o()*t/100),{len:120,w:44,ang:()=>s.R()*6.3,n:260,o:{j:t*.6,n:20}}),s}function yu(i="#9a6a3f",e=1024){let t=new Sn(e,e,"par",i),n=e/8,s=e/2,r=t.x;for(let a=0;a<8;a++)for(let o=-1;o<3;o++){let l=o*s+a%2*s/2,c=t.R(),h=en(i,c<.5?"#3d2413":"#e0b27c",Math.abs(c-.5)*.5);r.fillStyle=h,r.fillRect(a*n,l,n,s);for(let d=0;d<16;d++){r.strokeStyle=en(h,"#2a1509",.12+t.R()*.2),r.globalAlpha=.5,r.lineWidth=1+t.R()*1.5;let u=a*n+t.R()*n;r.beginPath(),r.moveTo(u,l),r.bezierCurveTo(u+6,l+s*.3,u-6,l+s*.6,u+3,l+s),r.stroke()}r.globalAlpha=1,r.strokeStyle="#2c190d",r.lineWidth=2,r.strokeRect(a*n,l,n,s)}return t}var xv={};function lt(i="#c4912f"){return xv[i]??=(()=>{let e=new Sn(256,256,i,"#fff");e.fill(["#ffffff","#f4e6c4","#e8d3a0"],{len:40,w:14,ang:()=>e.R()*6,o:{j:30}});let t=Ot(e.b,0);return t.wrapS=t.wrapT=Vn,new Lt({color:i,metalness:.92,roughness:.36,bumpMap:t,bumpScale:1.2,userData:{keep:1}})})()}function ea(i,e,t,n="or",s){let r=new Ge,a=Math.min(e,t),o=(n=="or"?.115:n=="fin"?.03:.06)*Math.max(a,.35),l=n=="or"?lt():n=="fin"?ne("#1c1a1e",.45):n=="bois"?ne("#6b4326",.55):ne("#f6f1e6",.6),c=(u,p,g,x,m,_)=>{let y=new Jt,v=e/2+p,b=t/2+p,T=e/2+u,S=t/2+u;y.moveTo(-v,-b),y.lineTo(v,-b),y.lineTo(v,b),y.lineTo(-v,b),y.closePath();let f=new Wn;f.moveTo(-T,-S),f.lineTo(-T,S),f.lineTo(T,S),f.lineTo(T,-S),f.closePath(),y.holes.push(f);let M=Y(new on(y,{depth:x,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:3}),_||l);return M.position.z=g,M};if(n=="or"){r.add(c(o*.05,o*.3,0,o*.18,o*.07),c(o*.42,o*1,0,o*.5,o*.14),c(o*.62,o*.8,o*.62,o*.06,o*.07));let u=new Ha(o*.24,o*.085,48,6,2,3);for(let[b,T]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let S=Y(u,l,b*(e/2+o*.7),T*(t/2+o*.7),o*.62);S.scale.z=.55,r.add(S)}let p=new tn(o*.075,8,6),g=Math.round((e+t)*2/(o*.26)),x=new ks(p,l,g),m=new It,_=e/2+o*.36,y=t/2+o*.36,v=4*(_+y);for(let b=0;b<g;b++){let T=b/g*v,S,f;T<2*_?(S=-_+T,f=-y):(T-=2*_)<2*y?(S=_,f=-y+T):(T-=2*y)<2*_?(S=_-T,f=y):(S=-_,f=y-(T-2*_)),x.setMatrixAt(b,m.makeTranslation(S,f,o*.28))}r.add(x)}else r.add(c(0,o,0,o*1.1,o*.12));let h=new Lt({map:i,roughness:n=="or"?.5:.75});s&&(h.bumpMap=i,h.bumpScale=s);let d=Y(new nt(e,t),h,0,0,o*.12,0);return r.add(d),r.userData={pic:d,w:e,h:t,m:o},r}var mt=(...i)=>new F(...i),ir=Math.PI*2,vv={},sr=i=>{let e=(i.w||i.cr||i).im;if(!e)return Promise.resolve(_p(i));let t=i.t+i.a;return vv[t]??=new Promise(n=>{let s=new Image;s.onload=()=>{let r=zt(s.width,s.height);r.getContext("2d").drawImage(s,0,0);let a=Ot(r);a.userData.keep=1,n(a)},s.onerror=()=>n(_p(i)),s.src=e})},bs=i=>i.w?i.w.r:i.cr?i.cr.r:i.im?i.r:.7;function _p(i){let e=zt(420,600),t=e.getContext("2d");t.fillStyle="#f3ecdf",t.fillRect(0,0,420,600),t.fillStyle="#2a1c27",t.font="600 44px Fraunces";let n=90,s="";for(let r of i.t.split(" "))t.measureText(s+r).width>340&&(t.fillText(s,40,n),n+=54,s=""),s+=r+" ";return t.fillText(s,40,n),Ot(e)}var zi=(i,e,t)=>{i.position.copy(e),i.lookAt(t)},Mu=(i,e,t,n,s,r,a="center")=>{let o=zt(e,t),l=o.getContext("2d");s&&(l.fillStyle=s,l.fillRect(0,0,e,t)),l.fillStyle=r,l.textAlign=a,l.textBaseline="middle";let c=i.split(`
`);return c.forEach((h,d)=>{l.font=n[d]||n[0];let u=1;for(;l.measureText(h).width>e*.9&&u>.4;)u-=.05,l.font=(n[d]||n[0]).replace(/(\d+)px/,(p,g)=>Math.round(g*u)+"px");l.fillText(h,a=="center"?e/2:e*.06,t*(d+.5+(c.length>1?.15:0))/(c.length+(c.length>1?.3:0)))}),Ot(o)};async function xp(i,e){let t=new an,n=zt(4,512),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,512);[[0,"#0f1440"],[.45,"#2b2f7a"],[.7,"#b4536a"],[.86,"#f0a04b"],[1,"#f7cf86"]].forEach(T=>r.addColorStop(...T)),s.fillStyle=r,s.fillRect(0,0,4,512),t.background=Ot(n),t.environment=e,t.environmentIntensity=.22;let a=rs("#e6d6b8","fac",5),o=a.mat({bump:2,rough:.9});[o.map,o.bumpMap].forEach(T=>{T.wrapS=T.wrapT=Vn});let l=new Jt,c=20;for(let T=0;T<=c*8;T++){let S=T/(c*8)*ir,f=.3-.022*Math.pow(Math.abs(Math.sin(S*c/2)),.6)*1;T?l.lineTo(Math.cos(S)*f,Math.sin(S)*f):l.moveTo(Math.cos(S)*f,Math.sin(S)*f)}let h=new on(l,{depth:4.6,bevelEnabled:!1,steps:1});h.rotateX(-Math.PI/2);for(let T of[-2.35,-1.45,1.45,2.35])t.add(Y(h,o,T,.6,0),Le(.82,.16,.82,o,T,.66,0),Y(new Tt(.4,.31,.2,32),o,T,5.24,0),Le(.86,.16,.86,o,T,5.4,0));t.add(Le(6.2,.62,1.2,o,0,5.79,0),Le(6.5,.14,1.5,o,0,6.17,0));let d=new Jt;d.moveTo(-3.3,0),d.lineTo(3.3,0),d.lineTo(0,1.35);let u=Y(new on(d,{depth:1,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08}),o,0,6.28,-.5);t.add(u),t.add(Y(new nt(6.2,.5),new Lt({map:Mu("MUS\xC9E DE VOTRE ANN\xC9E",1400,112,["600 70px Fraunces"],"#e2d1b0","#5b4630"),roughness:.9}),0,5.8,.61,0)),t.add(Le(7,6,.4,ne("#a98f6c",.95),0,3,-1.6));for(let T=0;T<4;T++)t.add(Le(6.6+T*.55,.16,2+T*.6,o,0,.5-T*.16,.2+T*.3));let p=Y(new nt(40,30),ne("#4a3f5c",.95),0,-.06,0,0);p.rotation.x=-Math.PI/2,t.add(p);let g=zt(640,1500),x=g.getContext("2d");x.fillStyle="#1f2670",x.fillRect(0,0,640,1500),x.strokeStyle="#f3e9dc",x.lineWidth=6,x.beginPath(),x.moveTo(-20,520),x.lineTo(660,150),x.stroke(),x.beginPath(),x.arc(390,330,170,0,7),x.stroke(),x.fillStyle="#e8604a",x.beginPath(),x.arc(390,330,80,0,7),x.fill(),x.fillStyle="#f0b429",x.beginPath(),x.moveTo(70,640),x.lineTo(170,450),x.lineTo(270,640),x.fill(),x.fillStyle="#5fa8d3",x.save(),x.translate(545,110),x.rotate(.3),x.fillRect(-36,-36,72,72),x.restore(),x.lineWidth=13,x.strokeStyle="#f0b429";for(let T=0;T<3;T++){x.beginPath();for(let S=0;S<=40;S++)x.lineTo(60+S*4,130+T*34+Math.sin(S/40*9)*14);x.stroke()}x.fillStyle="#fff7ea",x.textAlign="center";let m=210;do x.font=`700 ${m-=6}px Fraunces`;while(x.measureText(i.nom).width>560);x.fillText(i.nom,320,870),x.fillStyle="#f0b429",x.font="italic 600 74px Fraunces",x.fillText("la r\xE9trospective",320,985),x.fillStyle="#fff7ea",x.font="700 200px Fraunces",x.fillText("2026",320,1190),x.font="500 30px Inter",x.fillText("Une seule vedette : vous",320,1290),x.fillText("Alloexpo",320,1400);let _=new nt(1.86,4.36,24,60),y=Y(_,new Lt({map:Ot(g),roughness:.85,side:2}),0,3.02,.55);t.add(y,Y(new Tt(.045,.045,2.2,12).rotateZ(Math.PI/2),lt(),0,5.22,.55),Y(new Tt(.04,.04,2.05,12).rotateZ(Math.PI/2),lt(),0,.84,.55));let v=_.attributes.position.array.slice(),b=ne("#a01f2c",.7);for(let T of[-1,1]){let S;for(let f=0;f<3;f++){let M=mt(T*(.95+f*.12),0,1.9+f*1);if(t.add(Y(new Tt(.028,.028,.8,12),lt(),M.x,.36,M.z),Y(new tn(.06,16,12),lt(),M.x,.79,M.z),Y(new Tt(.16,.18,.04,24),lt(),M.x,0,M.z)),S){let C=mt(S.x,.7,S.z),E=mt(M.x,.7,M.z),I=C.clone().lerp(E,.5);I.y=.4,t.add(Y(new Kn(new Li(C,I,E),20,.035,8),b))}S=M}}return t.add(new ln("#8f9be8","#e08a4a",.75)),cn(t,"#ffd9a0",150,[-3.4,.4,5.5],[-.6,4.4,0],.6,.8),cn(t,"#ffc37a",90,[3.4,.3,4.5],[1,4,0],.6,.8,0),cn(t,"#fff1dc",60,[0,1,7],[0,3.2,.5],.3,.9,0),{s:t,cam(T,S,f){let M=1-Math.pow(1-Math.min(1,S/5),3);zi(T,mt(f.x*.9,1.15-f.y*.3,13.6-M*2.2),mt(0,3.35,0))},up(T){let S=_.attributes.position;for(let f=0;f<S.count;f++){let M=v[f*3],C=v[f*3+1],E=(2.18-C)/4.36;S.setZ(f,(Math.sin(T*1.5+C*2.1+M)*.07+Math.sin(T*2.3+M*4)*.025)*E*(1.05-E*.7))}S.needsUpdate=!0,_.computeVertexNormals()},off:0}}async function vp(i,e){let t=new an;t.environment=e;let n=i.n,s=zn(i.nom),r=n==0?"#f4f3f0":n==1?"#ece6da":n<4?"#27506b":n<8?"#8f2f2b":n<15?"#2f5a45":"#6d1f26",a=rs(r,"w"+n,7).mat({bump:1.4,rough:.95});for(let L of[a.map,a.bumpMap])L.wrapS=L.wrapT=Vn,L.repeat.set(3,3);let o=yu(n<2?"#b9a88f":"#8a5a34").mat({bump:1,rough:n==1?.28:.5});for(let L of[o.map,o.bumpMap])L.wrapS=L.wrapT=Vn,L.repeat.set(3,3);t.background=new $e(en(r,"#000000",.55));let l=[];if(n==0){t.environmentIntensity=.5,t.add(Y(new nt(14,9),a,0,2.5,-1,0));let L=Y(new nt(14,14),o,0,-1,4,0);L.rotation.x=-Math.PI/2,t.add(L,Le(14,.18,.05,ne("#ffffff"),0,-.91,-.96));let V=ne("#c91f1a",.28,{metalness:.1}),k=ne("#17161a",.5),O=new Ge,B=[[0,-.55],[.17,-.55],[.19,-.5],[.19,.28],[.16,.38],[.07,.45],[.06,.52],[0,.52]].map(J=>new pe(...J));O.add(Y(new es(B,40),V),Y(new Tt(.05,.05,.1,16),k,0,.55,0),Le(.24,.035,.05,k,.06,.63,0),Le(.22,.03,.05,k,.07,.58,0),Y(new Tt(.035,.035,.03,20).rotateX(1.57),ne("#f0f0f0",.3),0,.56,.06)),O.add(Y(new Kn(new Ii([mt(-.04,.55,.02),mt(-.24,.5,.04),mt(-.27,.1,.06),mt(-.23,-.28,.08)]),30,.022,8),k),Y(new nt(.26,.34),new Lt({map:Mu(`EXTINCTEUR
\xE0 eau, 6 L`,260,340,["700 34px Inter","500 26px Inter"],"#f5f0e4","#8c1512")}),0,-.02,.195,0)),O.position.set(-.45,.55,-.72),t.add(O),t.add(Y(new nt(.96,.44),new yn({map:Mu(`Ceci n\u2019est pas une \u0153uvre
(on pr\xE9f\xE8re pr\xE9venir)`,960,440,["italic 600 78px Fraunces","500 52px Inter"],"#fffdf8","#2a1c27"),toneMapped:!1}),.92,.42,-.97));let W=new Ge;for(let J of[-1.1,1.1])W.add(Y(new Tt(.03,.03,1.9,12).rotateZ(1.57),new yn({color:"#ffffff"}),J,3.5,.2,0));t.add(W);let H=cn(t,"#ffffff",42,[1.6,4.4,3.4],[0,.4,-1],.75,1);return t.add(new ln("#ffffff","#d8d0c4",1.5)),{s:t,cam(J,re,q){zi(J,mt(q.x*.7,.85,6.4-Math.min(1.1,re*.16)),mt(0,.75,-1))},up(J){let re=J%7>5&&Math.sin(J*37)>.2?.75:1;W.children.forEach(q=>q.material.color.setScalar(re)),H.intensity=42*re}}}let c=await Promise.all(i.v.map(L=>sr(L.o))),h=Y(new nt(30,30),o,0,0,8,0);if(h.rotation.x=-Math.PI/2,t.add(h),n==1){t.environmentIntensity=.16;let L=-6;t.add(Y(new nt(9,7),a,0,3.5,L,0));for(let J of[-1,1]){let re=Y(new nt(24,7),a,J*3.1,3.5,2,0);re.rotation.y=-J*Math.PI/2,t.add(re);for(let q=0;q<5;q++)t.add(Le(.34,7,.5,ne("#e6dfd1",.9),J*3,3.5,L+1.5+q*2.4));t.add(Le(.06,.22,20,ne("#d9cfbc"),J*3.05,.11,2))}t.add(Y(new nt(9,24).rotateX(1.57),ne("#efe9dd"),0,7,2,0));let V=bs(i.v[0].o),k=.92*Math.sqrt(V),O=.92/Math.sqrt(V),B=ea(c[0],k,O,"or",.6);B.position.set(0,1.95,L+.05),B.userData.x=i.v[0],t.add(B),l.push(B);for(let J of[-1.1,-.37,.37,1.1])t.add(Y(new Tt(.02,.02,.62,10),lt(),J,.35,L+1.7),Y(new tn(.045,14,10),lt(),J,.68,L+1.7),Y(new Tt(.11,.12,.03,20),lt(),J,.02,L+1.7));for(let J=0;J<3;J++){let re=mt(-1.1+J*.735,.6,L+1.7),q=re.clone().setX(re.x+.735),xe=re.clone().lerp(q,.5).setY(.33);t.add(Y(new Kn(new Li(re,xe,q),16,.026,8),ne("#8e1b28",.7)))}let W=ne("#3a2a20",.4);t.add(Le(1.7,.12,.5,W,0,.42,L+4.2),Le(.1,.4,.4,W,-.7,.2,L+4.2),Le(.1,.4,.4,W,.7,.2,L+4.2)),cn(t,"#fff0d2",210,[0,6.6,L+3.6],[0,1.9,L],.2,.55),t.add(new ln("#c9d2e6","#a08a6a",1.15));let H=Y(new fn(1.05,5.6,40,1,!0),new yn({color:"#fff0cf",transparent:!0,opacity:.06,side:2,depthWrite:!1,blending:ns}),0,4.2,L+1.8,0);return H.rotation.x=.62,t.add(H),{s:t,pick:l,cam(J,re,q){let xe=1-Math.pow(1-Math.min(1,re/9),2);zi(J,mt(q.x*1.1,1.65,7.5-xe*4.6),mt(0,2.15-.05*xe,L))}}}t.environmentIntensity=.3,t.add(Y(new nt(16,12),a,0,4,0,0));let d=i.v.map((L,V)=>({x:L,i:V,r:bs(L.o)})),u=n<4?1.4:n<8?2:n<15?3:4,p=n<4?2.5:3.4,g=[],x=[],m=0,_=d.reduce((L,V)=>L+V.r,0)/Math.max(1,Math.round(n/u));for(let L of d)x.length&&m+L.r/2>_&&(g.push(x),x=[],m=0),x.push(L),m+=L.r;g.push(x);let y=n>14?.17:.34,v=0,b=g.map(L=>{let V=L.reduce((O,B)=>O+B.r,0),k=Math.min((p-y*(L.length-1))/V,n<4?1.5:1.35);return v+=k+y,k}),T=n<4?3.1:4.05,S=Math.min(1,T/v),f=.72+v*S;if(g.forEach((L,V)=>{let k=b[V]*S,B=-(L.reduce((W,H)=>W+H.r*k,0)+y*S*(L.length-1))/2+(L.length<3?V%2?.1:-.1:0);f-=k/2,L.forEach(W=>{let H=W.r*k,J=.86,re=ea(c[W.i],H*J,k*J,W.x.o.w||W.i%3==1?"or":["fin","or","bois"][W.i%3],W.x.o.w?.6:0);re.position.set(B+H/2,f+(s()-.5)*.03,.03),re.rotation.z=(s()-.5)*.012,re.userData.x=W.x,B+=H+y*S,t.add(re),l.push(re)}),f-=k/2+y*S}),t.add(Le(16,.42,.06,ne(en(r,"#000000",.35),.6),0,.21,.02),Le(16,.05,.1,ne(en(r,"#000000",.3),.6),0,.44,.03)),n>14){let L=ne("#a57747",.7),V=new Ge;for(let k of[-.2,.2])V.add(Le(.05,3.4,.05,L,k,1.7,0));for(let k=0;k<10;k++)V.add(Y(new Tt(.018,.018,.4,8).rotateZ(1.57),L,0,.25+k*.33,0));V.position.set(1.28,0,1),V.rotation.x=-.24,V.rotation.z=.04,t.add(V)}else{let L=ne("#2b1d18",.35);t.add(Le(1.5,.12,.46,L,0,.42,2),Le(.09,.4,.38,L,-.62,.2,2),Le(.09,.4,.38,L,.62,.2,2))}cn(t,"#ffe9c8",215,[-1.7,6.6,4.6],[-.3,2,0],.5,.9),cn(t,"#ffe1b5",85,[2.2,6.2,4],[.7,2,0],.5,.9,0),t.add(new ln("#fff2de","#5a3b28",.65));let M=(.72+v*S)/2+.25,C=null,E=0,I=mt(),U=mt(),P=mt(),z=mt();return{s:t,pick:l,tap(L){return C=C==L?null:L,C&&C.userData.x},cam(L,V,k,O){E+=((C?1:0)-E)*Math.min(1,O*3.2);let B=n<4?6.9:n<15?8.6:8.7;I.set(k.x*1.5+Math.sin(V*.22)*.25,M+.25-k.y*.4,B),U.set(k.x*.2,M,0),C&&(this.z=C);let W=this.z;if(W){let H=Math.max(W.userData.w/.42,W.userData.h/.55)+.5;P.set(W.position.x+k.x*.4,W.position.y,H*1.15),z.set(W.position.x,W.position.y,0),I.lerp(P,E),U.lerp(z,E)}zi(L,I,U)}}}async function yp(i,e){let t=new an;t.environment=e,t.environmentIntensity=.35;let n=i.pig.slice(0,6),s=n.length,r=1024,a=zn(i.nom+"f"),o=new Ge;t.add(o);let l=[],c=(g,x,m,_=0)=>{let y=m*g.h/g.w,v=Y(new nt(m,y,1,1),g.mat({bump:5,rough:.5,x:{transparent:!0,alphaTest:.45,side:2}}),0,_,x);return v.customDepthMaterial=new ts({depthPacking:Zr,map:v.material.map,alphaTest:.45}),o.add(v),v},h=new Sn(r,r,i.nom+"s","#f59a7c");h.fill((g,x,m)=>{let _=x/r+(m()-.5)*.25;return _<.22?["#1f8f8a","#2aa79b","#3f7fc4"][m()*3|0]:_<.42?["#f06fa0","#ef8ab0","#8f6fd0"][m()*3|0]:_<.6?["#ff9d3c","#ffc23d","#f26d4f"][m()*3|0]:["#ffd95a","#ffe89a","#ff9d3c"][m()*3|0]},{len:150,w:34,ang:(g,x)=>Math.sin(g/210)*.35+Math.sin(x/130)*.2,o:{j:20}});for(let g=96;g>0;g-=17)for(let x=0;x<ir;x+=26/g)h.dab(700+Math.cos(x)*g,300+Math.sin(x)*g,44,17,x+1.57,g>75?"#d8232e":g>45?"#ff7a1f":"#ffe14a",{j:14});c(h,-5.2,11.5,1.1),await bn();let d=["#e8322b","#1f4fd0","#11a06a","#ff7a1f","#f04f9a","#7a34c0","#ffd21f"];for(let[g,x]of n.entries()){let m=new Sn(r,r,x.t+g),_=nr(x.c),y=g/Math.max(1,s),v=190,b=a()*6,T=9+a()*9,S=g%2?1:-1,f=B=>v+Math.sin(B/r*3.3*(1+a.k)+b)*T+S*(B/r-.5)*48;a.k=0,m.x.save(),m.x.beginPath(),m.x.moveTo(0,r);for(let B=0;B<=r;B+=16)m.x.lineTo(B,f(B)+12);m.x.lineTo(r,r),m.x.fillStyle=en(_,"#000000",.25),m.x.fill(),m.x.restore();for(let B=0;B<640;B+=21)for(let W=-30;W<r+30;W+=46){let H=W+m.R()*46,J=(f(H+20)-f(H-20))/40,re=m.R(),q=Math.sin(H/115+g*2)+Math.sin(B/70+H/260+g),xe=q>1.25&&re<.75?d[(g*3+1)%7]:q<-1.3&&re<.7?d[(g*2+4)%7]:re<.1?"#fff1c9":en(_,re<.5?"#ffffff":"#1b1440",m.R()*(re<.5?.28:.3)+(re<.5?0:B/2600));m.dab(H,f(H)+20+B+m.R()*20,60+m.R()*62,17+m.R()*13,Math.atan(J)*(1-B/900)+.35*Math.sin(H/130+B/90+g)+(m.R()-.5)*.35,xe,{j:20,curve:.22})}let M=[];for(let B=-20;B<=r+20;B+=40)M.push([B,f(B)+6]);for(let B=0;B<M.length-3;B+=3)m.stroke(M.slice(B,B+4),15,g%2?"#16246b":"#a3132f",{j:12,dry:.1});let C=m.x,E=S<0?430:330,I=f(E+130)+(s>4?40:70);C.save(),C.translate(E,I),C.rotate(Math.atan((f(E+300)-f(E))/300)*.8);let U=s>4?31:46,P=Cc(_)>120;C.lineJoin="round",C.strokeStyle=P?"#fff3d6":"#1a1433",C.fillStyle=P?"#1a1433":"#fff3d6";let z=(B,W,H,J)=>{C.font=W;let re=Math.min(1,330/C.measureText(B).width);C.save(),C.scale(re,1),C.lineWidth=J,C.strokeText(B,0,H),C.fillText(B,0,H),C.restore()};z(x.gs,`700 ${U}px Fraunces`,0,11),z(x.name.toLowerCase(),`italic 600 ${U*.64|0}px Fraunces`,U*.82,8),C.restore();let L=-4+g*(3.6/Math.max(1,s)),V=8.4-g*.35,k=(s>1?.195-.285*g/(s-1):.08)-.03,O=c(m,L,V,.45+k*(8.3-L)-V*(.5-v/r));O.userData={x,sil:f,y:O.position.y,k:0,cap:x.gs+", "+x.name.toLowerCase()+". "+(x.x.length>1?"Couleur offerte par ":"Gr\xE2ce \xE0 ")+x.x.map(B=>"\xAB "+i.short(B.t)+" \xBB").join(", ")+"."},l.push(O),await bn()}for(let[g,x]of[[0,-1],[1,1]]){let m=new Sn(768,1536,"tree"+g),_=g?420:330;for(let v=0;v<5;v++)m.stroke([[_+v*13-26,1500],[_+(g?-30:34)+v*10,950],[_+(g?26:-30)+v*8,480]],26,["#7a1fa0","#e8322b","#1f3fae"][v%3],{j:22});for(let v=0;v<4;v++)m.stroke([[_,700-v*60],[_+(v%2?200:-190),500-v*70]],20,"#7a1fa0");for(let v=0;v<330;v++){let b=m.R()*ir,T=Math.sqrt(m.R())*330;m.dab(384+Math.cos(b)*T,370+Math.sin(b)*T*.92,62,24,m.R()*3,["#0e8f5a","#1f4fd0","#e8322b","#0b6b57","#f7b21f","#22b573"][m.R()*6|0],{j:20})}let y=c(m,.9+g*.25,1.9,-.95-g*.3);y.position.x=x*(1.72-g*.05)}let u=new vs("#fff0d0",2.6);u.position.set(3,5,6),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:22}),u.shadow.bias=-.002,u.shadow.radius=4,t.add(u,new ln("#ffffff","#ffd2b0",1.5)),t.background=new $e("#1f8f8a");let p=null;return{s:t,pick:l,hit(g){for(let x of g.intersectObjects(l)){let m=x.uv.x*r;if((1-x.uv.y)*r>x.object.userData.sil(m)-4)return x.object}},tap(g){return p=p==g?null:g||null,p&&p.userData.x},cam(g,x,m){zi(g,mt(m.x*1.5+Math.sin(x*.35)*.4,.45-m.y*.4,8.8-Math.min(.7,x*.1)),mt(0,.1,-1))},up(g,x){o.children.forEach((m,_)=>{m.rotation.z=Math.sin(g*.5+_)*.004});for(let m of l){let _=m.userData;_.k+=((p==m?1:0)-_.k)*Math.min(1,x*7),m.position.y=_.y+_.k*.2;let y=p&&p!=m?.42:1,v=m.material.color.r+(y-m.material.color.r)*Math.min(1,x*6);m.material.color.setScalar(v)}}}}async function Mp(i,e){let t=new an;t.environment=e,t.environmentIntensity=.45,t.background=new $e("#4c4234");let n=1024,s=new Sn(n,n,i.nom+"cu","#8f7a58"),r=zn(i.nom+"c2"),a=s.x,o=5,l=[];for(let v=0;v<=o;v++)for(let b=0;b<=o;b++)l.push([(b+(b&&b<o?(r()-.5)*.72:0))/o*n,(v+(v&&v<o?(r()-.5)*.72:0))/o*n]);let c=[];for(let v=0;v<o;v++)for(let b=0;b<o;b++){let T=l[v*(o+1)+b],S=l[v*(o+1)+b+1],f=l[(v+1)*(o+1)+b+1],M=l[(v+1)*(o+1)+b],C=r();C<.2?c.push([T,S,f,M]):C<.6?c.push([T,S,f],[T,f,M]):c.push([T,S,M],[S,f,M])}let h=["#c9b184","#a58a5c","#7d6a4a","#5a4e3d","#d8c8a2","#8d8f86","#6b6f6a","#b5763f","#3a352e","#9fa58f"],d=v=>{v.lineCap="round",v.strokeStyle="#211a14",v.lineWidth=20,v.beginPath(),v.arc(0,0,350,0,7),v.stroke(),v.lineWidth=5,v.beginPath(),v.arc(0,0,306,0,7),v.stroke(),v.fillStyle="#211a14",v.textAlign="center",v.textBaseline="middle",v.font="700 78px Fraunces";for(let f=1;f<=12;f++){let M=f/12*ir-1.571;v.fillText(f,Math.cos(M)*250,Math.sin(M)*250)}for(let f=0;f<60;f++){let M=f/60*ir;v.lineWidth=f%5?4:11,v.beginPath(),v.moveTo(Math.cos(M)*306,Math.sin(M)*306),v.lineTo(Math.cos(M)*326,Math.sin(M)*326),v.stroke()}let b=i.min/60,T=b/12*ir-1.571,S=i.min%60/60*ir-1.571;v.lineWidth=26,v.beginPath(),v.moveTo(-Math.cos(T)*40,-Math.sin(T)*40),v.lineTo(Math.cos(T)*160,Math.sin(T)*160),v.stroke(),v.lineWidth=15,v.beginPath(),v.moveTo(0,0),v.lineTo(Math.cos(S)*265,Math.sin(S)*265),v.stroke(),v.beginPath(),v.arc(0,0,24,0,7),v.fillStyle="#a4401f",v.fill()};c.forEach((v,b)=>{let T=v.reduce((P,z)=>P+z[0],0)/v.length,S=v.reduce((P,z)=>P+z[1],0)/v.length,f=h[r()*h.length|0],M=r()*3.1;for(let P of[s.x,s.y])P.save(),P.beginPath(),v.forEach((z,L)=>L?P.lineTo(...z):P.moveTo(...z)),P.closePath(),P.clip();a.fillStyle=f,a.fillRect(0,0,n,n);for(let P=0;P<46;P++){let z=T+(s.R()-.5)*330,L=S+(s.R()-.5)*330,V=((z-T)*Math.cos(M)+(L-S)*Math.sin(M))/260;s.dab(z,L,58,19,M+1.57,en(f,V>0?"#f4e6c0":"#231b14",Math.min(.6,Math.abs(V)*.9+s.R()*.1)),{j:12})}let C=Math.hypot(T-512,S-512);a.save(),a.globalAlpha=.94;let E=(r()-.5)*76,I=(r()-.5)*76;a.translate(512+E,512+I),a.rotate((r()-.5)*.62);let U=.86+r()*.42;a.scale(U*(r()<.25?.74:1),U),(r()>.09||C<200)&&d(a),a.restore();for(let P of[s.x,s.y])P.restore();a.strokeStyle="#1c1510",a.lineWidth=5,a.beginPath(),v.forEach((P,z)=>z?a.lineTo(...P):a.moveTo(...P)),a.closePath(),a.stroke()});for(let[v,b,T,S,f]of[[i.hm,250,905,-.12,92],["ENTR\xC9E",770,130,.1,74],["N\xBA "+String(i.n).padStart(3,"0"),180,150,-.2,58]]){a.save(),a.translate(b,T),a.rotate(S),a.fillStyle="#efe3c4",a.font=`700 ${f}px Fraunces`;let M=a.measureText(v).width+44;a.fillRect(-M/2,-f*.72,M,f*1.3),a.fillStyle="#1c1510",a.textAlign="center",a.textBaseline="middle",a.fillText(v,0,0),a.restore()}let u=s.mat({bump:4,rough:.7}),p=ne("#2d241b",.8),g=new Ge,x=9,m=3.55/n,_=[];t.add(g),c.forEach(v=>{let b=v.reduce((U,P)=>U+P[0],0)/v.length,T=v.reduce((U,P)=>U+P[1],0)/v.length,S=new Jt;v.forEach((U,P)=>{let z=(U[0]-b)*m*.985,L=-(U[1]-T)*m*.985;P?S.lineTo(z,L):S.moveTo(z,L)});let f=new on(S,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.012,bevelSegments:1}),M=f.attributes.uv,C=f.attributes.position;for(let U=0;U<M.count;U++)M.setXY(U,(C.getX(U)/m+b)/n,1-(-C.getY(U)/m+T)/n);let E=Y(f,[u,p]),I=(r()-.35)*2.1;E.userData={x:(b-n/2)*m,y:-(T-n/2)*m,d:I,a:(r()-.5)*.5,b:(r()-.5)*.5,r:r()*6},g.add(E),_.push(E)});let y=rs("#6e6048","cub",16).mat({bump:3,rough:.95});return t.add(Y(new nt(16,16),y,0,0,-2.4,0)),cn(t,"#ffe6bd",330,[-3.6,4.6,6.5],[0,0,0],.5,.8),cn(t,"#9fb4c8",70,[4,-1,5],[0,0,0],.6,1,0),t.add(new ln("#f5e6c8","#3a3026",.8)),{s:t,cam(v,b,T){zi(v,mt(T.x*4.2+Math.sin(b*.42)*1.3,-T.y*1.8+Math.sin(b*.31)*.5,x),mt(0,0,0))},up(v){let b=Math.min(1,v/3),T=1-Math.pow(1-b,3),S=T*(.72+.28*Math.sin(v*.42));for(let f of _){let M=f.userData,C=M.d*S,E=(x-C)/x;f.position.set(M.x*E,M.y*E,C),f.scale.setScalar(E),f.rotation.set(M.a*S*.55+Math.sin(v*.6+M.r)*.02,M.b*S*.55,0)}}}}async function Sp(i,e){let t=new an;t.background=new $e("#0d0a10");let n=(le,we,ce,Ue)=>{let Ke=new Sn(768,768,ce,le),De=Ke.x,Ye=Ke.R;Ke.fill(we,{len:210,w:36,ang:(ot,te)=>Ue+Math.sin(ot/150+te/210)*.5,o:{j:30}});for(let ot=0;ot<115;ot++){let te=Ye()*768,he=Ye()*768,fe=Ue+(Ye()-.5)*.7,Se=60+Ye()*230,me=3+Ye()*13,He=Math.cos(fe),Pe=Math.sin(fe);for(let Ve of[Ke.x,Ke.y])Ve.fillStyle=Ve==De?"#0c090e":"#202020",Ve.beginPath(),Ve.moveTo(te,he),Ve.lineTo(te+He*Se*.5-Pe*me,he+Pe*Se*.5+He*me),Ve.lineTo(te+He*Se,he+Pe*Se),Ve.lineTo(te+He*Se*.5+Pe*me*.4,he+Pe*Se*.5-He*me*.4),Ve.fill()}return Ke.mat({bump:6,rough:.9,x:{side:2}})};await bn();let s=n("#7d9a2c",["#8fae33","#5f7f2a","#c6b72e","#46632c"],"b",1.2),r=n("#c8451b",["#d9531e","#a8301a","#ee8a24","#7d1f1c"],"l",1),a=n("#47306b",["#553a80","#332052","#7a3f86","#22315e"],"r",2),o=(await bn(),0||n("#c79a2a",["#d3a52e","#a8761f","#7f5a20","#e2c04a"],"f",.1)),l=n("#1f3b3e",["#28494c","#16292d","#39605a"],"c",.2),c=(le,we,ce,Ue,Ke)=>{let Ye=[],ot=[],te=[];for(let Se=0;Se<=16;Se++)for(let me=0;me<=16;me++){let He=me/16,Pe=Se/16,Ve=le.clone().lerp(we,He),ae=Ue.clone().lerp(ce,He);if(Ve.lerp(ae,Pe),Ye.push(Ve.x,Ve.y,Ve.z),ot.push(He,Pe),me<16&&Se<16){let Be=Se*17+me;te.push(Be,Be+1,Be+16+2,Be,Be+16+2,Be+16+1)}}let he=new Bt;he.setAttribute("position",new rt(Ye,3)),he.setAttribute("uv",new rt(ot,2)),he.setIndex(te),he.computeVertexNormals();let fe=Y(he,Ke,0,0,0,0);t.add(fe)},h=mt(-1.75,-.25,-3.2),d=mt(1.35,.25,-3.2),u=mt(1.95,3.5,-3.2),p=mt(-1.05,4,-3.2),g=mt(-3.1,-1,5),x=mt(3.3,-.7,5),m=mt(3.7,6.6,5),_=mt(-3.9,5.9,5);c(h,d,u,p,s),c(g,h,p,_,r),c(d,x,m,u,a),c(g,x,d,h,o),c(p,u,m,_,l);let y=new Jt;y.moveTo(-.4,-.5),y.lineTo(.3,-.62),y.lineTo(.55,.55),y.lineTo(-.25,.72);let v=Y(new ka(y),new yn({color:"#f4e27a"}),.75,2.72,-3.17,0);t.add(v);let b=ne("#0c090e"),T=(le,we,ce,Ue,Ke)=>{let De=Le(ce,Ue,.05,b,le,we,-3.13);De.rotation.z=Ke,t.add(De)};T(.78,2.72,.07,1.3,.12),T(.78,2.72,.95,.07,-.1);let S=2.45,f=1.95,M=new Ge,C=ne("#b5854f",.75),E=rs("#cdb892","lin",14).mat({bump:3,rough:1});M.add(Y(new Yt(f,S,.04),E));let I=.11;for(let le of[-1,1])M.add(Le(I,S+.08,.09,C,le*(f/2-I/2+.03),0,.05),Le(f+.08,I,.09,C,0,le*(S/2-I/2+.03),.05));M.add(Le(f,I*.8,.07,C,0,0,.05));let U=Y(new Kn(new Li(mt(-f/2+.06,.48,.11),mt(0,.34,.12),mt(f/2-.06,.48,.11)),14,.008,6),ne("#888",.3,{metalness:1}));M.add(U);let P=zt(900,720),z=Ot(P),L=Y(new nt(f*.92,f*.92*.8),new Lt({map:z,roughness:.95,side:2}),0,-.46,.13);L.rotation.z=.025,M.add(L);for(let le of[-1,1])M.add(Y(new tn(.03,12,10),ne("#c3201c",.3),le*f*.41,.24,.15));let V=([le,we])=>{let ce=P.getContext("2d");ce.fillStyle="#f4ecd8",ce.fillRect(0,0,900,720),ce.fillStyle="#c3201c",ce.textAlign="left",ce.font="italic 600 74px Fraunces",ce.fillText(le+" :",56,120),ce.fillStyle="#17110f";let Ue=128,Ke;do{Ue-=4,ce.font=`600 ${Ue}px Fraunces`,Ke=[];let De="";for(let Ye of we.split(" "))ce.measureText(De+Ye).width>790&&(Ke.push(De),De=""),De+=Ye+" ";Ke.push(De)}while(Ke.length*Ue*1.14>470);Ke.forEach((De,Ye)=>ce.fillText(De,56,250+Ye*Ue*1.14)),z.needsUpdate=!0};V(i.tone);let k=zt(420,420),O=k.getContext("2d");O.translate(210,210),O.rotate(-.25),O.strokeStyle=O.fillStyle="#c3201c",O.lineWidth=12,O.strokeRect(-190,-66,380,132),O.font="800 78px Inter",O.textAlign="center",O.textBaseline="middle",O.fillText("REFUS\xC9",0,4);let B=Y(new nt(f*.6,f*.6),new Lt({map:Ot(k),transparent:!0}),-.12*f,.83,.11,0);M.add(B);let W=zt(256,256),H=W.getContext("2d");H.font="190px sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText("\u{1F4A9}",128,138);let J=Y(new nt(.42,.42),new Lt({map:Ot(W),transparent:!0}),f*.3,.8,.14,0);M.add(J),M.position.set(-.05,1.42,-1.35),M.rotation.set(-.14,.07,-.055),t.add(M);let re=new Ge,q=new ri("#ffd68a",46,0,1.5);q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.bias=-.004,q.shadow.radius=3,q.position.y=-1.72;let xe=Y(new fn(.36,.3,24,1,!0),ne("#191318",.5,{side:2}),0,-1.5,0,0);return re.add(Y(new Tt(.01,.01,1.5,6),ne("#000"),0,-.75,0,0),xe,Y(new tn(.085,16,12),new yn({color:"#fff3c4"}),0,-1.64,0,0),q),re.position.set(.3,5.35,.6),t.add(re,new ln("#8fa0d0","#b0662a",.75)),{s:t,say:V,cam(le,we,ce){zi(le,mt(-.35+ce.x*1.2+Math.sin(we*.3)*.15,1.75-ce.y*.4,8.6-Math.min(1,we*.15)),mt(.05,1.95,-2)),le.rotateZ(.05+Math.sin(we*.4)*.02)},up(le){re.rotation.z=Math.sin(le*1.5)*.34,re.rotation.x=Math.sin(le*1.1)*.1}}}async function Su(i,e){let t=new an;t.environment=e,t.environmentIntensity=.34;let n=i.star.o,s=await sr(n),r=bs(n),a=Math.min(2.5,2.55/r),o=a*r,l=rs("#1d3f35","meet",9).mat({bump:1.6,rough:.95});for(let x of[l.map,l.bumpMap])x.wrapS=x.wrapT=Vn,x.repeat.set(3,3);t.add(Y(new nt(14,14),l,0,0,0,0)),t.background=new $e("#10241e");let c=ea(s,o,a,"or",n.w?1.6:0);c.position.set(0,.05,.04),t.add(c),cn(t,"#fff0d6",120,[.9,4.6,4.4],[0,0,0],.42,.9),cn(t,"#ffdca8",26,[-3,1,4],[0,0,0],.6,1,0),t.add(new ln("#fff1dc","#12241d",.55));let h=n.w?n.w.f:[.5,.42],d=mt((h[0]-.5)*o,(.5-h[1])*a+.05,0),u=mt(),p=mt(),g=n.w?Math.max(o*.3,.62)/.42:o*.62/.42;return{s:t,cam(x,m,_){let y=iu.smootherstep(m,2.5,20),v=Math.max(o*2.75,a*2.55)+1.1,b=v*Math.pow(g/v,y);u.set(d.x*y+_.x*(.9*(1-y)+.12)+Math.sin(m*.3)*.05,d.y*y-_.y*.3*(1-y*.7),b),p.set(d.x*y,d.y*y,0),zi(x,u,p)}}}async function bp(i,e){let t=new an;t.environment=e,t.environmentIntensity=.6,t.background=new $e("#ded7c8");let n=i.closed.slice(0,7),s=n.length,r=await Promise.all(n.map(T=>sr(T.o))),a=ne("#17151a",.45,{metalness:.5}),o=["#d8301f","#17151a","#f0b429","#1f4fa8","#fbf6ea"],l=rs("#e9e2d3","mob",6).mat({bump:1.2,rough:1});t.add(Y(new nt(18,18),l,0,0,-1.9,0));let c=(T,S)=>{let f=new Jt;return f.moveTo(0,0),f.bezierCurveTo(T*.5,T*.05,T*.75,-T*.45,T*.42,-T),f.bezierCurveTo(T*.1,-T*1.25,-T*.42,-T*.85,-T*.38,-T*.42),f.bezierCurveTo(-T*.35,-T*.12,-T*.15,0,0,0),Y(new on(f,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,curveSegments:24}),ne(S,.42))},h=T=>Y(new Tt(.006,.006,T,5),a,0,-T/2,0),d=new Ge,u=[];d.position.y=3.6,t.add(d,Y(new Tt(.006,.006,4,5),a,0,5.6,0,0));let p=d,g=s>5?.6:s>3?.76:1.02,x=s>5?.74:s>3?.88:1.15;for(let T=0;T<Math.max(1,s);T++){let S=new Ge,f=T%2?1:-1,M=.86-T%3*.08,C=s==1?.9:.5+T%2*.1;S.userData={sg:f,i:T},p.add(S);let E=T?g*.42:.12;T&&p.add(Object.assign(h(E),{})),S.position.y=-E;let I=new Li(mt(f*M,-.09,0),mt(0,.13,0),mt(-f*C,-.07,0));if(S.add(Y(new Kn(I,24,.014,8),a),Y(new Qt(.03,.008,6,14),a,0,.02,0)),n[T]){let P=bs(n[T].o),z=x/Math.sqrt(P)*.92,L=z*P,V=new Ge,k=.1+T%2*.06;V.position.set(f*M,-.09,0),V.add(h(k));let O=Y(new Yt(L,z,.018),[a,a,a,a,new Lt({map:r[T],roughness:.55}),ne(o[T%5],.45)],0,-k-z/2,0);V.add(O),S.add(V),S.userData.p=V}let U=new Ge;if(U.position.set(-f*C,-.07,0),S.add(U),T==Math.max(1,s)-1){let P=c(.52,o[0]);P.position.y=-.1,U.add(h(.1),P)}else{let P=c(.2+.05*(T%3),o[T%4]);P.position.set(-f*0,-.07,0),P.rotation.z=f*.5;let z=new Ge;z.position.set(-f*C*.46,.035,0),z.add(h(.07),P),S.add(z)}u.push(S),p=U}let m=new Hn().setFromObject(d),_=(m.min.y+m.max.y)/2,y=m.max.y-m.min.y,v=(m.min.x+m.max.x)/2,b=new vs("#fff3df",2.7);return b.position.set(-3.4,6.5,7),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),Object.assign(b.shadow.camera,{left:-5,right:5,top:6,bottom:-6,near:.5,far:26}),b.shadow.radius=7,b.shadow.bias=-.001,t.add(b,new ln("#ffffff","#cbbfa8",1.15)),{s:t,cam(T,S,f){zi(T,mt(v*.6+f.x*1.6,_+.35-f.y*.5,Math.max(8.2,y*2.6)),mt(v*.8,_+.2,-.4))},up(T){u.forEach((S,f)=>{S.rotation.y=Math.sin(T*.34+f*1.3)*(.34-.02*f),S.rotation.z=Math.sin(T*.7+f*2)*.022,S.userData.p&&(S.userData.p.rotation.y=-S.rotation.y*.75+Math.sin(T*.5+f*2)*.26)})}}}var co=class{constructor(e,t=1024,n=1024){this.S=e,this.w=t,this.h=n,this.R=zn(e.nom+e.n+"d"),this.c=zt(t,n),this.b=zt(t,n),this.reset(),this.cols=e.n?e.pig.map(s=>nr(s.c)):["#e4e6e4"],this.i=0,this.n=0}reset(){let e=this.x=this.c.getContext("2d"),t=this.y=this.b.getContext("2d"),n=this.R;e.globalAlpha=t.globalAlpha=1,e.fillStyle="#e7dcc4",e.fillRect(0,0,this.w,this.h),t.fillStyle="#404040",t.fillRect(0,0,this.w,this.h);for(let s=0;s<this.w;s+=3)e.globalAlpha=.09,e.fillStyle=n()<.5?"#a08c66":"#fffaf0",e.fillRect(s,0,1.4,this.h),e.fillRect(0,s,this.w,1.4),t.globalAlpha=.25,t.fillStyle=s%2?"#333":"#505050",t.fillRect(s,0,1.5,this.h),t.fillRect(0,s,this.w,1.5);e.globalAlpha=t.globalAlpha=1;for(let s of[e,t])s.lineCap=s.lineJoin="round";this.p=null,this.n=0}blob(e,t,n,s){let{x:r,y:a}=this;r.fillStyle=s,r.beginPath(),r.ellipse(e,t,n,n*(.8+this.R()*.35),this.R()*3,0,7),r.fill();let o=a.createRadialGradient(e,t,0,e,t,n);o.addColorStop(0,"#f0f0f0"),o.addColorStop(.7,"#c8c8c8"),o.addColorStop(1,"#606060"),a.fillStyle=o,a.beginPath(),a.arc(e,t,n,0,7),a.fill()}to(e,t,n,s=1){let r=this.p,a=this.R;if(r){let o=Math.hypot(e-r[0],t-r[1]),l=Math.min(1,o/70),c=Math.max(1.6,(17-14*l)*s*(.75+a()*.5));this.lw=(this.lw||c)*.65+c*.35;let h=(r[0]+e)/2,d=(r[1]+t)/2,u=this.q||r,{x:p,y:g}=this;for(let[x,m,_]of[[p,en(n,"#000000",.28),this.lw*1.16],[p,n,this.lw],[g,"#8a8a8a",this.lw*1.1],[g,"#e6e6e6",this.lw*.5]])x.strokeStyle=m,x.lineWidth=_,x.beginPath(),x.moveTo(u[0],u[1]),x.quadraticCurveTo(r[0],r[1],h,d),x.stroke();if(this.q=[h,d],a()<.1+l*.2)for(let x=0;x<1+a()*4;x++){let m=a()*7,_=(20+a()*90)*(.4+l);this.blob(e+Math.cos(m)*_,t+Math.sin(m)*_,(1+a()*a()*8)*s,n)}a()<.035&&this.blob(e,t,(8+a()*17)*s,n),this.n+=o}this.p=[e,t]}lift(){this.p=this.q=null,this.lw=0}*auto(e){let t=this.R,{w:n,h:s}=this,r=[...this.cols],a=[],o=this.S.n;for(let l=0;l<e;l++)a.push(this.S.n==0?this.cols[0]:t()<.16&&o>1?"#17131a":t()<.13&&o>1?"#fbf6ea":r[l%r.length]);for(let l of a){this.now=l;let c=t()*7,h=t()*n,d=t()*s,u=(t()-.5)*.3,p=70+t()*70,g=.5+t()*1;for(let x=0;x<p;x++){u+=(t()-.5)*.16,u*=.93,c+=u;let m=12+30*Math.abs(Math.sin(x*.09+t()));h+=Math.cos(c)*m,d+=Math.sin(c)*m,(h<-40||h>n+40||d<-40||d>s+40)&&(c+=2.2,h=Math.max(-40,Math.min(n+40,h)),d=Math.max(-40,Math.min(s+40,d))),this.to(h,d,l,g),yield[h,d]}this.lift()}}full(){let e=this.auto(this.S.n==0?14:this.S.n==1?16:Math.min(70,18+this.S.n*4));for(;!e.next().done;);return this}};async function bu(i,e){let t=new an;t.environment=e,t.environmentIntensity=.55,t.background=new $e("#241f22");let n=i.drip=new co(i),s=Ot(n.c),r=Ot(n.b,0),a=yu("#6b4a31").mat({bump:1,rough:.65});for(let f of[a.map,a.bumpMap])f.wrapS=f.wrapT=Vn,f.repeat.set(2,2);let o=new Ge;t.add(o);let l=Y(new nt(14,14),a,0,-.09,0,0);l.rotation.x=-1.571;let c=new jn({map:s,bumpMap:r,bumpScale:9,roughness:.42,clearcoat:.55,clearcoatRoughness:.25}),h=Y(new nt(3.7,3.7),c,0,.031,0,0);h.rotation.x=-1.571,t.add(l,Le(3.72,.06,3.72,ne("#e7dcc4"),0,0,0),h);let d=zn(i.nom+"sp");for(let f=0;f<90;f++){let M=n.cols[d()*n.cols.length|0],C=d()*7,E=2+d()*1.3,I=Y(new Br(.012+d()*d()*.07,14),ne(M,.4),Math.cos(C)*E*1.1,-.085,Math.sin(C)*E,0);I.rotation.x=-1.571,(Math.abs(I.position.x)>1.88||Math.abs(I.position.z)>1.88)&&t.add(I)}let u=[],p=Math.min(8,n.cols.length),g=ne("#c9ccd0",.28,{metalness:.95});for(let f=0;f<p;f++){let M=new Ge,C=n.cols[f];M.add(Y(new Tt(.2,.2,.36,30,1,!0),new Lt({color:"#c9ccd0",metalness:.95,roughness:.28,side:2}),0,.18,0),Y(new Tt(.205,.205,.2,30,1,!0),ne(C,.5),0,.17,0),Y(new Br(.19,30).rotateX(-1.571),new jn({color:C,roughness:.12,clearcoat:1}),0,.32,0,0),Y(new Qt(.2,.013,8,30).rotateX(1.571),g,0,.36,0));let E=Math.min(.66,3.75/p);M.position.set((f-(p-1)/2)*E,-.09,2.38),E<.5&&M.scale.setScalar(E/.5),M.userData.c=C,t.add(M),u.push(M)}let x=Y(new Tt(.012,.02,1,8),ne("#fff",.2),0,0,0,0);x.visible=!1,t.add(x);let m=0,_=n.auto(i.n==0?9:i.n==1?11:Math.min(40,12+i.n*3)),y=!1,v=0,b=new Ys,T=(f,M,C)=>{if(f<0||M<0||f>1024||M>1024)return;x.visible=!0,x.material.color.set(C);let E=(f/1024-.5)*3.7,I=(M/1024-.5)*3.7;x.position.set(E,1.03,I),x.scale.y=2,v=.2};cn(t,"#fff1da",150,[-3.2,5.6,1.6],[0,0,.2],.6,.8),cn(t,"#ffd7a0",50,[3,4,-3],[0,0,0],.7,1,0),t.add(new ln("#fff4e4","#4a3526",.7));let S=(f,M)=>{b.setFromCamera(f,M);let C=b.intersectObject(h)[0];return C&&[C.uv.x*1024,(1-C.uv.y)*1024]};return{s:t,D:n,paint:!0,down(f,M){b.setFromCamera(f,M);let C=b.intersectObjects(u,!0)[0];if(C){let I=C.object;for(;!I.userData.c;)I=I.parent;return m=u.indexOf(I),y=!0,_=null,"pot"}let E=S(f,M);if(E)return y||(y=!0,_=null),n.lift(),n.to(E[0],E[1],n.cols[m],1.7),n.blob(E[0],E[1],10,n.cols[m]),"toile"},move(f,M){let C=S(f,M);C?(n.to(C[0],C[1],n.cols[m],1.7),T(C[0],C[1],n.cols[m])):n.lift()},upp(){n.lift()},clear(){n.reset(),_=null,y=!0},cam(f,M,C){zi(f,mt(C.x*.3,8.3,5.3),mt(0,0,.42))},up(f,M){if(_&&f>.5){let C;for(let E=0;E<Math.max(1,Math.min(30,M*340));E++)if(C=_.next(),C.done){_=null,n.fin=1;break}C&&C.value&&T(C.value[0],C.value[1],n.now)}v-=M,v<0&&(x.visible=!1),s.needsUpdate=r.needsUpdate=!0,u.forEach((C,E)=>{C.position.y+=((y&&E==m?.12:-.09)-C.position.y)*Math.min(1,M*8)})}}}var Mv=(...i)=>new F(...i),As=6.2832,Ln=(i="#dff3ff",e=.28)=>new jn({color:i,roughness:.05,transparent:!0,opacity:e,clearcoat:1,side:2,depthWrite:!1}),gn=i=>typeof i!="string"?i:i=="or"?lt():i=="fer"?ne("#b9bdc4",.28,{metalness:.95}):i=="verre"?Ln():i[0]=="*"?new yn({color:i.slice(1),toneMapped:!1}):i[0]=="~"?ne(i.slice(1),.95):ne(i,.5),_t=(i,e=0,t=0,n=0,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),Ae=(i,e,t,n,...s)=>_t(Y(new Yt(i,e,t),gn(n)),...s),j=(i,e,t,n,...s)=>_t(Y(new Tt(i,e,t,30),gn(n)),...s),at=(i,e,...t)=>_t(Y(new tn(i,28,20),gn(e)),...t),ft=(i,e,t,n,s,r,a,o)=>{let l=at(i,e,t,n,s);return l.scale.set(r,a,o),l},hn=(i,e,t,...n)=>_t(Y(new fn(i,e,28),gn(t)),...n),un=(i,e,t,...n)=>_t(Y(new Qt(i,e,12,48),gn(t)),...n),yi=(i,e,t,n,...s)=>_t(Y(new Qt(i,e,12,40,t),gn(n)),...s),Ht=(i,e,...t)=>_t(Y(new es(i.map(n=>new pe(...n)),40),gn(e)),...t),wt=(i,e,t,n=40)=>Y(new Kn(new Ii(i.map(s=>Mv(...s))),n,e,10),gn(t)),as=(i,e,t,...n)=>{let s=new Jt;return i(s),_t(Y(new on(s,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,curveSegments:28}),gn(t)),...n)},_e=(...i)=>{let e=new Ge;return e.add(...i.flat()),e},Te=(i,e)=>[...Array(i)].map((t,n)=>e(n,n/i*As)),gt="#1b181d",Qe="#6b3f22",Tu="#f3ead2",ti="#f1e7cf",Ts=(i,e,t,n=.8)=>{let s=zt(i,e);return t(s.getContext("2d"),i,e),ne("#ffffff",n,{map:Ot(s)})},ws=({c:i,l:e=.5,g:t=.17,p:n=.28,n:s=.12,m:r=.12,e:a="pointe",q:o="fine",c2:l,sp:c})=>{let h=n+t*.8,d=e/2+.1,u=h+s+t*.35,p=_e(_t(Y(new gi(t,e-.1,10,24),gn(i)),0,h,0,0,0,1.571),Te(4,g=>j(t*.32,t*.24,n+.06,l||i,(g%2?1:-1)*e*.36,n/2,(g>1?1:-1)*t*.55)),j(t*.55,t*.75,s+.2,i,d-.07,h+s*.5+.03,0,0,0,-.5),ft(t*.72,i,d+.03,u,0,1.05,.95,.9),ft(t*.42,l||i,d+.06+r*.6,u-.03,0,1+r*4,.8,.85),at(t*.13,gt,d+.08+r*1.35,u,0),Te(2,g=>at(t*.11,gt,d+.1,u+.05,(g?1:-1)*t*.38)));for(let g of[-1,1])p.add(a=="pointe"?hn(t*.24,t*.55,i,d-.02,u+t*.8,g*t*.42):a=="rond"?at(t*.27,i,d-.02,u+t*.62,g*t*.48):a=="tombe"?ft(t*.35,l||i,d-.02,u-.02,g*t*.75,.5,1.5,.28):wt([[d-.03,u+t*.5,g*.05],[d-.12,u+.28,g*.12],[d-.02,u+.5,g*.16]],.018,Qe));return p.add(o=="fine"?wt([[-e/2-.1,h+.04,0],[-e/2-.24,h+.12,0],[-e/2-.3,h+.3,.02]],.022,i):o=="touffe"?ft(t*.7,i,-e/2-.24,h+.08,0,1.7,.8,.8):o=="crin"?wt([[-e/2-.08,h+.1,0],[-e/2-.24,h,0],[-e/2-.26,h-.26,0]],.045,l||i):at(t*.35,i,-e/2-.12,h+.06,0)),c&&p.add(...Te(26,g=>{let x=-.5+g*.37%1.5,m=g%2?1:-1;return ft(.021+.008*(g%3),"#2a1a14",-e*.48+g%7*e*.155,h+Math.sin(x)*t*.97,Math.cos(x)*t*.97*m,1.2,.9,.35)})),p},Es={chien:i=>ws({c:"#2b1c18",c2:"#8a4a22",l:.72,g:.13,p:.14,n:.06,m:.17,e:"tombe"}),renard:()=>ws({c:"#f4f3ee",l:.42,g:.15,p:.2,n:.04,m:.11,e:"pointe",q:"touffe"}),panthere:()=>ws({c:"#9a5a30",l:.6,g:.15,p:.24,n:.04,m:.08,e:"rond",sp:1}),leopard:()=>ws({c:"#d9a24a",l:.58,g:.14,p:.26,n:.06,m:.07,e:"rond",sp:1}),ours:i=>ws({c:"#d8604f",c2:"#a83d38",l:.5,g:.24,p:.22,n:.02,m:.1,e:"rond",q:"courte"}),loup:()=>ws({c:"#4a3a30",c2:"#241a18",l:.48,g:.16,p:.32,n:.18,m:.14,e:"pointe",q:"touffe"}),antilope:()=>ws({c:"#8a4f28",c2:"#4a2a18",l:.44,g:.12,p:.4,n:.24,m:.11,e:"cornes",q:"courte"}),cheval:()=>{let i=ws({c:"fer",c2:"#8f959e",l:.52,g:.16,p:.42,n:.28,m:.17,e:"pointe",q:"crin"});return i.add(...Te(6,e=>Ae(.02,.11,.05,"or",.2+e*.03,.72+e*.05,0,0,0,-.6)),Ae(1,.04,.34,gt,0,0,0)),i},mouton:()=>_e(Te(26,(i,e)=>at(.1,"~#f3ecdc",Math.cos(e*2.4)*.24,.42+Math.sin(e*3.1)*.12,Math.sin(e*1.7)*.15)),ft(.24,"~#efe6d3",0,.42,0,1.35,.85,.85),Te(4,i=>j(.035,.03,.26,"#8a7a66",(i%2?1:-1)*.18,.13,(i>1?1:-1)*.1)),ft(.12,"#cdbba0",.42,.48,0,1.25,.9,.8),Te(2,i=>yi(.07,.024,4.4,"#a58a5e",.36,.55,(i?1:-1)*.12,0,1.57,0))),oiseau:()=>_e(j(.012,.018,.6,Qe,0,.3,0),j(.2,.22,.05,Qe,0,.02,0),ft(.16,"#d2432c",0,.7,0,1.35,.9,.85),at(.1,"#f0b429",.2,.84,0),hn(.035,.14,gt,.33,.83,0,0,0,-1.571),at(.018,gt,.25,.88,.07),at(.018,gt,.25,.88,-.07),wt([[-.15,.72,0],[-.4,.86,.03],[-.62,.6,0],[-.6,.3,-.05]],.028,"#f0b429"),wt([[-.15,.7,.04],[-.36,.7,.08],[-.5,.44,.1]],.022,"#2f9d6b")),pic:()=>_e(j(.09,.12,.9,"~#6a4a30",-.12,.45,0),j(.03,.04,.36,"~#6a4a30",.05,.74,0,0,0,-1),ft(.1,gt,.1,.45,0,.9,1.8,.85),at(.085,"#c7281f",.12,.68,0),hn(.022,.16,ti,-.02,.68,0,0,0,1.571),at(.013,"#fff",.1,.7,.075)),dragon:()=>{let i=Te(26,e=>[Math.sin(e*.52)*.28-0,.18+e*.028,Math.cos(e*.52)*.2]);return _e(wt(i,.055,"#b3261e",120),Te(24,e=>hn(.028,.09,"or",i[e][0],i[e][1]+.08,i[e][2])),ft(.09,"#b3261e",i[25][0]+.04,i[25][1]+.06,i[25][2],1.5,1,1),Te(2,e=>wt([[i[25][0],i[25][1]+.12,i[25][2]+(e?.05:-.05)],[i[25][0]-.12,i[25][1]+.26,i[25][2]+(e?.09:-.09)]],.013,"or")),at(.06,"*#ffd36b",.35,.86,.2),j(.32,.36,.06,gt,0,.03,0))},avion:()=>_e(_t(Y(new gi(.075,.62,8,20),gn("#5a6a4a")),0,.55,0,0,0,1.571),Ae(.2,.018,1,"#6b7a55",.08,.54,0),Ae(.11,.015,.34,"#6b7a55",-.36,.57,0),Ae(.12,.15,.014,"#5a6a4a",-.37,.65,0),ft(.07,Ln("#bfe3ff",.5),.05,.63,0,1.4,.8,.8),hn(.05,.09,"#d8b03a",.43,.55,0,0,0,-1.571),Ae(.012,.42,.035,gt,.44,.55,0),Te(2,i=>j(.075,.075,.005,"#27408c",.08,.552,(i?1:-1)*.33)),Te(2,i=>j(.035,.035,.008,"#d2322a",.08,.553,(i?1:-1)*.33)),j(.012,.012,.42,"or",0,.25,0),j(.16,.18,.05,Qe,0,.02,0)),kepi:()=>_e(j(.27,.28,.26,"#24305e",0,.2,0),j(.285,.285,.07,"or",0,.1,0),j(.27,.27,.02,"#a02a22",0,.335,0),_t(Y(new Tt(.27,.3,.02,36,1,!1,-1.1,2.2),gn(gt)),0,.07,.12,.25,0,0),Te(2,i=>hn(.04,.02,"or",(i-.5)*.12,.23,.28,1.571,0,0))),couronne:()=>_e(Ht([[.27,0],[.3,.02],[.3,.12],[.27,.14]],"or"),Te(8,(i,e)=>[at(.035,i%2?"#b3261e":"#1f4fa8",Math.cos(e)*.3,.07,Math.sin(e)*.3),hn(.05,.18,"or",Math.cos(e)*.29,.23,Math.sin(e)*.29),at(.028,ti,Math.cos(e)*.29,.33,Math.sin(e)*.29)]).flat(),Te(4,(i,e)=>wt([[Math.cos(e)*.28,.2,Math.sin(e)*.28],[Math.cos(e)*.24,.42,Math.sin(e)*.24],[0,.46,0]],.016,"or",16)),at(.05,"or",0,.5,0),ft(.26,"#7c1c2a",0,.16,0,1,.85,1),j(.38,.4,.06,"~#7c1c2a",0,-.04,0)),couronneSilla:()=>_e(Ht([[.28,0],[.29,0],[.29,.08],[.28,.08]],"or"),Te(5,i=>{let e=(i-2)*.55,t=Math.sin(e)*.28,n=Math.cos(e)*.28;return[j(.012,.012,.56,"or",t,.35,n),...Te(3,s=>Ae(.18,.022,.012,"or",t,.28+s*.13,n,0,e,0)),...Te(4,s=>ft(.028,"#2f9d6b",t+(s%2?.06:-.06)*Math.cos(e),.24+s*.09,n,1,1.4,.6))]}).flat(),j(.3,.34,.05,gt,0,-.03,0)),soleil:()=>_e(j(.2,.2,.06,"or",0,.58,0,1.571,0,0),Te(24,(i,e)=>hn(.03,i%2?.24:.15,"or",Math.cos(e)*(i%2?.33:.29),.58+Math.sin(e)*(i%2?.33:.29),0,0,0,e-1.571)),Te(2,i=>ft(.022,gt,(i-.5)*.13,.62,.045,1.5,.7,.5)),ft(.025,"or",0,.57,.05,.8,1.7,1),yi(.06,.01,2.2,"#7a4a10",0,.53,.04,0,0,3.6),j(.02,.02,.24,"or",0,.12,0),j(.16,.18,.05,Qe,0,.02,0)),perruque:()=>_e(ft(.17,"~#f5e4e6",0,.72,0,1,1.7,.95),ft(.19,"~#f2dadd",0,.48,0,1,.9,1),Te(8,i=>_t(Y(new Tt(.05,.05,.14,18),gn("~#f7e9ea")),(i%2?1:-1)*.19,.3+(i>>1)*.1,.03,1.571,0,0)),ft(.05,"#e8578a",.08,.92,.13,1,1,1),wt([[0,.98,0],[.12,1.12,.02],[.24,1.08,0]],.018,"#6fb3d8"),j(.05,.07,.24,Qe,0,.14,0),j(.18,.2,.05,Qe,0,.02,0)),robe:i=>_e(Ht([[.42,0],[.44,.03],[.3,.3],[.12,.5],[.095,.58],[.15,.74],[.12,.82],[0,.84]],"~#e6cfa6"),Ht([[.445,.02],[.45,.06],[.43,.07]],"or"),Te(9,e=>at(.018,"#b3405a",Math.sin(e*.7-2.8)*(.36-e*.012),.12+e%4*.09,Math.cos(e*.7-2.8)*(.36-e*.012))),Te(2,e=>ft(.07,"~#e6cfa6",(e?1:-1)*.17,.72,0,.9,1.3,.9)),j(.035,.045,.1,ti,0,.88,0)),botte:()=>_e(...[-.16,.16].map(i=>_e(j(.1,.085,.62,gt,-.08,.62,i),ft(.12,gt,.05,.3,i,1.7,.75,.8),Ae(.44,.17,.19,"#26222a",.03,.12,i),Te(5,e=>Ae(.02,.012,.13,"fer",.01-0*e,.45+e*.09,i,0,0,0)).map(e=>(e.position.x=.02,e))))),cintre:()=>_e(yi(.05,.012,4.2,"fer",0,1.02,0,0,0,-.9),j(.012,.012,.1,"fer",0,.93,0),wt([[0,.9,0],[-.25,.78,0],[-.44,.68,0]],.022,Qe),wt([[0,.9,0],[.25,.78,0],[.44,.68,0]],.022,Qe),as(i=>{i.moveTo(-.4,.68),i.quadraticCurveTo(0,.98,.4,.68),i.lineTo(.5,.06),i.quadraticCurveTo(.25,0,.1,.08),i.quadraticCurveTo(-.1,0,-.28,.08),i.quadraticCurveTo(-.42,0,-.5,.06)},.09,"~#7a2348",0,0,-.05)),bobine:i=>_e(j(.2,.2,.045,Qe,0,.03,0),j(.2,.2,.045,Qe,0,.55,0),j(.13,.13,.5,i,0,.29,0),Te(9,e=>un(.133,.012,i,0,.09+e*.05,0,1.571,0,0)),wt([[.13,.12,.05],[.3,.06,.15],[.36,.3,.12],[.33,.62,.06]],.007,i),j(.004,.014,.62,"fer",.33,.42,.06,0,0,.08)),parapluie:()=>_e(Ht([[0,.98],[.18,.94],[.36,.8],[.46,.62]],ne("#1f3f6e",.6,{side:2})),Te(8,(i,e)=>wt([[0,.975,0],[Math.cos(e)*.24,.9,Math.sin(e)*.24],[Math.cos(e)*.46,.62,Math.sin(e)*.46]],.008,"fer",10)),j(.012,.012,.9,Qe,0,.55,0),yi(.06,.016,3.14,Qe,.06,.1,0,0,0,3.14),hn(.015,.08,"fer",0,1.02,0),Te(7,(i,e)=>ft(.018,Ln("#8fd0ff",.8),Math.cos(e)*.52,.25+i%3*.12,Math.sin(e)*.4,1,1.7,1))),ombrelle:()=>_e(Ht([[0,.98],[.2,.92],[.38,.78],[.47,.62]],ne("#f3d9dc",.8,{side:2})),Te(16,(i,e)=>at(.03,"#e8a0b0",Math.cos(e)*.47,.61,Math.sin(e)*.47)),j(.011,.011,.98,ti,0,.5,0),at(.03,"or",0,.02,0)),oreiller:()=>{let i=new tn(.34,32,22),e=i.attributes.position,t=n=>Math.sign(n)*Math.pow(Math.abs(n),.5);for(let n=0;n<e.count;n++)e.setXYZ(n,t(e.getX(n)/.34)*.44,e.getY(n)*.42,t(e.getZ(n)/.34)*.29);return i.computeVertexNormals(),_e(_t(Y(i,gn("~#f7f1e4")),0,.16,0),ft(.3,"~#3c4a86",.02,.3,.02,1.05,.12,.42),wt([[-.3,.31,.1],[-.44,.24,-.1]],.008,gt),as(n=>{n.absarc(0,0,.16,.6,5.3,!1),n.absarc(.09,.04,.13,5,.95,!0)},.03,"*#ffe08a",.12,.72,0),...Te(3,n=>at(.016,"*#fff3c4",-.22+n*.13,.6+n%2*.16,0)))},hautdeforme:()=>_e(j(.24,.21,.38,gt,0,.32,0),j(.38,.38,.025,gt,0,.12,0),j(.225,.22,.07,"#a01f2c",0,.18,0),j(.014,.014,.72,gt,.22,.5,.25,0,0,-.7),j(.016,.016,.09,ti,.48,.72,.25,0,0,-.7),ft(.075,"~#ffffff",-.02,.56,0,1,1.1,1),Te(2,i=>ft(.035,"~#ffffff",(i-.5)*.09-.02,.72,0,.7,3,.5)),Te(2,i=>at(.01,"#c02a2a",(i-.5)*.06-.02,.6,.07))),chapiteau:()=>_e(...Te(12,(i,e)=>{let t=Y(new Tt(.36,.36,.32,4,1,!0,e,As/12),ne(i%2?"#d2322a":"#fff6e2",.8,{side:2}));return t.position.y=.16,t}),...Te(12,(i,e)=>{let t=Y(new Tt(.02,.42,.36,4,1,!0,e,As/12),ne(i%2?"#fff6e2":"#d2322a",.8,{side:2}));return t.position.y=.5,t}),j(.01,.01,.22,"or",0,.78,0),Ae(.14,.08,.006,"#f0b429",.07,.85,0)),chaudron:()=>_e(Ht([[0,.08],[.2,.1],[.32,.26],[.3,.42],[.24,.48],[.28,.52]],ne("#1d1b20",.5,{side:2})),j(.25,.25,.02,ne("#59b04a",.2,{emissive:"#3f9a35",emissiveIntensity:.6}),0,.46,0),Te(5,(i,e)=>at(.03+.012*(i%3),"*#8fe07a",Math.cos(e)*.13,.5+i%3*.05,Math.sin(e)*.12)),Te(3,(i,e)=>j(.02,.025,.14,gt,Math.cos(e)*.18,.06,Math.sin(e)*.18)),j(.016,.016,1,Qe,.34,.5,-.12,0,0,-.18),hn(.09,.26,"~#c79a4a",.25,.05,-.12,0,0,-.18)),flambeau:()=>_e(Ht([[0,0],[.05,0],[.06,.3],[.1,.42],[.17,.5],[.15,.54],[0,.54]],ne("#5fa08c",.6)),un(.17,.018,"or",0,.52,0,1.571,0,0),...[[.11,.22,"*#ffb52e"],[.075,.17,"*#ffe07a"]].map(([i,e,t],n)=>hn(i,e*1.7,t,0,.7+n*0,0)),ft(.11,"*#ffb52e",0,.6,0,1,.8,1)),robot:()=>_e(Ae(.46,.38,.36,"fer",0,.52,0),Ae(.38,.18,.02,gt,0,.55,.185),Te(2,i=>at(.045,"*#7fe3ff",(i-.5)*.18,.55,.2)),Ae(.2,.02,.02,"*#ff7a5a",0,.4,.19),j(.01,.01,.16,"fer",0,.79,0),at(.035,"*#ff5a3a",0,.88,0),Te(2,i=>j(.05,.05,.05,"or",(i?1:-1)*.25,.52,0,0,0,1.571)),j(.1,.14,.18,gt,0,.24,0),Ae(.4,.12,.28,"fer",0,.1,0)),cactus:()=>_e(Ht([[0,0],[.18,0],[.22,.22],[.2,.24]],"#b8562f"),_t(Y(new gi(.1,.48,8,18),gn("#4d8a4a")),0,.54,0),wt([[.08,.45,0],[.24,.45,0],[.26,.68,0]],.055,"#4d8a4a"),wt([[-.08,.56,0],[-.22,.56,0],[-.23,.74,0]],.048,"#4d8a4a"),at(.05,"#e8578a",0,.9,0)),pilulier:()=>_e(j(.17,.17,.44,Ln("#e8862e",.6),0,.24,0),j(.18,.18,.1,"#ffffff",0,.5,0),j(.173,.173,.2,Tu,0,.24,0),Te(6,(i,e)=>_t(Y(new gi(.032,.07,6,12),gn(["#d2322a","#f0b429","#27408c"][i%3])),Math.cos(e)*.3,.035,Math.sin(e)*.22+.1,1.571,e,0))),coeur:()=>_e(as(i=>{i.moveTo(0,-.3),i.bezierCurveTo(-.55,.06,-.3,.42,0,.18),i.bezierCurveTo(.3,.42,.55,.06,0,-.3)},.16,"#c7281f",0,.55,-.08),wt([[-.06,.72,0],[-.1,.95,0],[-.24,.98,0]],.04,"#b3405a"),wt([[.07,.72,0],[.09,1,0],[.02,1.05,0]],.045,"#27408c"),j(.012,.012,.24,"or",0,.14,0),j(.15,.17,.05,Qe,0,.02,0)),longuevue:()=>_e(...[[.085,.3,-.22],[.07,.3,.04],[.055,.28,.28]].map(([i,e,t],n)=>j(i,i,e,n%2?Qe:"or",t*Math.cos(.4),.62+t*Math.sin(.4),0,0,0,1.571+.4)),...Te(3,(i,e)=>j(.012,.014,.62,Qe,Math.cos(e)*.13,.29,Math.sin(e)*.13,Math.sin(e)*.42,0,-Math.cos(e)*.42))),carte:()=>{let i=Ts(512,360,(n,s,r)=>{n.fillStyle="#ead6a4",n.fillRect(0,0,s,r),n.fillStyle="#a9bf8a";for(let[a,o,l]of[[140,120,70],[330,210,92],[230,280,40]]){n.beginPath();for(let c=0;c<20;c++){let h=c/20*As,d=l*(1+.25*Math.sin(h*3+a));n.lineTo(a+Math.cos(h)*d,o+Math.sin(h)*d)}n.fill(),n.strokeStyle="#5a3a1a",n.lineWidth=3,n.closePath(),n.stroke()}n.setLineDash([12,9]),n.strokeStyle="#b3261e",n.lineWidth=5,n.beginPath(),n.moveTo(110,130),n.quadraticCurveTo(230,40,340,210),n.stroke(),n.setLineDash([]),n.font="700 46px serif",n.fillStyle="#b3261e",n.fillText("\u2715",322,228)}),e=Y(new nt(.86,.6,20,1),i),t=e.geometry.attributes.position;i.side=2;for(let n=0;n<t.count;n++){let s=t.getX(n);t.setZ(n,.09*Math.pow(Math.abs(s)/.43,3))}return e.geometry.computeVertexNormals(),_e(_t(e,0,.42,0,-.25,0,0),j(.04,.04,.7,"#ead6a4",-.42,.43,.1,-.25,0,0),j(.04,.04,.7,"#ead6a4",.42,.43,.1,-.25,0,0))},ciseaux:()=>_e(...[-1,1].map(i=>_e(Ae(.045,.62,.02,"fer",i*.09,.62,i*.012,0,0,-i*.3),un(.1,.026,"#c7281f",-i*.15,.2,i*.012),Ae(.04,.2,.025,"#c7281f",-i*.06,.33,i*.012,0,0,-i*.35))),at(.028,"or",0,.45,.02),as(i=>{for(let e=0;e<40;e++){let t=e/40*As,n=.17+.07*Math.cos(t*5);e?i.lineTo(Math.cos(t)*n,Math.sin(t)*n):i.moveTo(n,0)}},.01,"~#1f56c4",.36,.3,-.06)),chevalet:i=>_e(...[-1,1].map(e=>j(.016,.018,1.05,Qe,e*.17,.5,0,0,0,e*.16)),j(.016,.018,1,Qe,0,.48,-.18,.36,0,0),Ae(.5,.03,.07,Qe,0,.3,.03),Ae(.46,.42,.025,Tu,0,.53,.03),Ae(.4,.36,.01,i,0,.53,.045),at(.06,"#f0b429",.08,.6,.045)),nenuphar:()=>_e(j(.46,.46,.03,ne("#2f6f8a",.12),0,.015,0),...[[0,0,.24],[-.25,.14,.14],[.25,-.12,.13]].map(([i,e,t])=>_t(Y(new Tt(t,t,.012,36,1,!1,.3,5.7),gn("#3f8a52")),i,.04,e)),...Te(16,(i,e)=>{let t=i<8?1:.6,n=ft(.08,i<8?"#f3bccd":"#fdeef2",Math.cos(e*2)*.1*t,.11+(1-t)*.12,Math.sin(e*2)*.1*t,.42,1.35,.2);return n.rotation.set(0,1.571-e*2,0),n.rotateX(.75*t),n}),at(.035,"#f0b429",0,.14,0)),montagne:()=>{let i=(e,t,n,s)=>[_t(Y(new fn(e,t,6),ne("#6d7f94",.9,{flatShading:!0})),n,t/2,s),_t(Y(new fn(e*.4,t*.4,6),ne("#ffffff",.8,{flatShading:!0})),n,t*.805,s)];return _e(...i(.34,.72,0,0),...i(.24,.46,-.27,.08),...i(.22,.4,.28,.1),j(.5,.52,.05,"~#7a9a4f",0,0,0))},sapin:()=>_e(at(.36,Ln("#e8f6ff",.18),0,.46,0),j(.25,.28,.12,Qe,0,.06,0),j(.29,.25,.05,"~#ffffff",0,.15,0),j(.025,.03,.1,Qe,0,.22,0),...Te(3,i=>[hn(.16-i*.035,.2,"#2f6b4a",0,.33+i*.11,0),hn(.1-i*.025,.09,"~#ffffff",0,.4+i*.11,0)]).flat(),...Te(12,(i,e)=>at(.01,"#ffffff",Math.cos(e*3)*.25,.3+i*.035,Math.sin(e*2)*.22))),tasse:()=>_e(Ht([[0,.06],[.09,.06],[.17,.16],[.2,.32],[.19,.32],[.1,.1],[0,.1]],"#fbf6ee"),j(.18,.18,.01,"#6a3a1e",0,.27,0),yi(.075,.018,3.6,"#fbf6ee",.23,.21,0,0,0,-1.8),Ht([[0,.02],[.2,.03],[.33,.07],[.32,.08],[0,.05]],"#fbf6ee"),un(.195,.008,"or",0,.32,0,1.571,0,0),...Te(3,i=>wt([[-.06+i*.06,.36,0],[-.09+i*.06,.46,.02],[-.04+i*.06,.56,0]],.008,Ln("#ffffff",.5)))),canotier:()=>_e(j(.24,.25,.17,"~#e6c98a",0,.14,0),j(.44,.44,.03,"~#e6c98a",0,.05,0),j(.254,.256,.075,"#1f3a7a",0,.1,0),Ae(.03,.1,.08,"#1f3a7a",.25,.1,0)),crayon:i=>_e(_t(_e(j(.09,.09,.72,"#f0b429",0,.5,0),hn(.09,.18,ti,0,.95,0),hn(.034,.07,gt,0,1.01,0),j(.092,.092,.07,"fer",0,.12,0),j(.09,.09,.08,"#e88a94",0,.05,0)),0,.02,0,0,0,-.22),wt([[-.4,.02,.2],[-.2,.02,.05],[0,.02,.26],[.3,.02,.1],[.45,.02,.24]],.012,gt)),velo:()=>_e(...[-.3,.3].map(i=>_e(un(.21,.014,gt,i,.22,0),...Te(8,(e,t)=>j(.003,.003,.41,"fer",i,.22,0,0,0,t/2)))),wt([[-.3,.22,0],[-.14,.52,0],[.2,.52,0],[.3,.22,0]],.012,"#c7281f"),wt([[-.3,.22,0],[0,.2,0],[.2,.5,0]],.012,"#c7281f"),wt([[0,.2,0],[-.15,.56,0]],.012,"#c7281f"),ft(.05,Qe,-.16,.59,0,1.6,.5,.9),wt([[.2,.52,0],[.18,.64,0],[.26,.66,.1]],.01,"fer"),wt([[.18,.64,0],[.26,.66,-.1]],.01,"fer"),Ae(.13,.09,.12,"~#c79a5a",.32,.55,0)),fenetre:()=>_e(Ae(.62,.8,.05,"#ece6da",0,.55,0),Ae(.5,.68,.02,"*#a9d8f0",0,.55,.025),Ae(.03,.68,.04,"#ece6da",0,.55,.03),Ae(.5,.03,.04,"#ece6da",0,.55,.03),Ae(.72,.06,.14,"#d8d0c0",0,.13,.03),wt([[-.12,.18,.09],[-.13,.5,.12],[-.1,.7,.1]],.018,"#d2694a"),ft(.05,"#e8b89a",-.1,.77,.1,1,1.2,1),...Te(2,i=>j(.008,.008,.5,Qe,.18+i*.12,.32,.12)),...Te(4,i=>j(.006,.006,.12,Qe,.24,.14+i*.11,.12,0,0,1.571))),puzzle:i=>{let e=(t,n,s,r,a)=>as(o=>{o.moveTo(-.15,-.15),o.lineTo(-.04,-.15),o.absarc(0,-.17,.05,2.6,.5,!0),o.lineTo(.15,-.15),o.lineTo(.15,-.04),o.absarc(.18,0,.05,-2.2,2.2,!1),o.lineTo(.15,.15),o.lineTo(-.15,.15)},.05,s,t,n,r,0,0,a);return _e(e(-.18,.32,"#27308c",0,0),e(.16,.32,"#f0b429",0,1.571),e(-.17,.66,"#d8432e",0,-1.571),e(.32,.78,"#2f9d6b",.05,.5),Ae(.8,.05,.26,Qe,0,.1,.02))},trousseau:()=>_e(un(.17,.018,"fer",0,.88,0),...Te(4,i=>{let e=(i-1.5)*.32;return _t(_e(un(.07,.02,"or",0,-.1,0),j(.018,.018,.44,"or",0,-.37,0),Ae(.09,.03,.02,"or",.05,-.55,0),Ae(.07,.03,.02,"or",.04,-.48,0)),Math.sin(e)*.17,.88-Math.cos(e)*.17,(i-1.5)*.05,0,0,e)})),reverbere:()=>_e(Ht([[0,0],[.16,0],[.15,.06],[.05,.12],[.03,.2],[.025,.68],[.05,.7]],gt),Ht([[.05,.7],[.14,.92],[.13,.93]],Ln("#fff2c0",.4)),at(.07,"*#ffdf8a",0,.82,0),hn(.17,.13,gt,0,1,0),at(.025,gt,0,1.08,0),j(.012,.012,.24,gt,0,.62,0,0,0,1.571)),lumignon:()=>_e(...[[-.22,0,"#e0402f"],[.2,.06,"#2f7fd0"],[0,-.16,"#3fa86a"],[.02,.2,"#f0a32e"]].map(([i,e,t])=>[Ht([[0,0],[.1,0],[.13,.24],[.12,.24]],ne(t,.2,{emissive:t,emissiveIntensity:.55,side:2}),i,0,e),j(.07,.07,.08,ti,i,.05,e),ft(.022,"*#fff0b0",i,.14,e,1,2,1)]).flat()),manette:()=>_e(_t(_e(ft(.3,"#2b2d3a",0,0,0,1.1,.28,.62),...[-1,1].map(i=>ft(.13,"#2b2d3a",i*.27,-.02,.13,.9,.55,1.5)),Ae(.13,.02,.04,"#d9dbe2",-.18,.09,-.02),Ae(.04,.02,.13,"#d9dbe2",-.18,.09,-.02),...[["#d2322a",.2,-.08],["#f0b429",.26,-.01],["#2f9d6b",.14,-.01],["#3f7fd0",.2,.06]].map(([i,e,t])=>at(.026,i,e,.085,t)),...[-1,1].map(i=>j(.045,.045,.05,gt,i*.08,.1,.1))),0,.42,0,.75,0,0),j(.02,.02,.3,"or",0,.18,-.02),j(.16,.18,.04,gt,0,.02,0)),clap:()=>{let i=Ts(512,90,(t,n,s)=>{t.fillStyle="#fff",t.fillRect(0,0,n,s),t.fillStyle="#17151a";for(let r=-1;r<8;r++)t.beginPath(),t.moveTo(r*90,s),t.lineTo(r*90+45,s),t.lineTo(r*90+90,0),t.lineTo(r*90+45,0),t.fill()}),e=Ts(512,340,(t,n,s)=>{t.fillStyle="#17151a",t.fillRect(0,0,n,s),t.fillStyle="#fff",t.font="700 58px Inter",t.fillText("SC\xC8NE 1",34,96),t.fillText("PRISE 27",34,186),t.fillRect(30,216,450,4),t.font="600 44px Inter",t.fillText("R\xE9al. : vous",34,290)});return _e(_t(Y(new Yt(.8,.52,.04),e),0,.3,0),_t(Y(new Yt(.8,.1,.04),i),0,.62,0),_t(Y(new Yt(.8,.1,.04),i),.02,.78,0,0,0,.24))},gateau:()=>_e(...[[.34,.16,"#f6c7d2",.1],[.26,.16,"#fdf3ea",.26],[.18,.16,"#cfe6df",.42]].map(([i,e,t,n])=>[j(i,i,e,t,0,n,0),...Te(Math.round(i*46),(s,r)=>at(.024,"#ffffff",Math.cos(r*1)*i,n+e/2,Math.sin(r)*i))]).flat(),at(.045,"#c7281f",0,.54,0),j(.004,.004,.08,"#3b6b3a",.02,.6,0,0,0,-.3),Ht([[0,0],[.4,0],[.42,.02],[0,.02]],"or")),bague:()=>_e(Ae(.4,.18,.34,"#7c1c2a",0,.09,0),Ae(.4,.34,.05,"#7c1c2a",0,.34,-.17,-.25,0,0),Ae(.34,.04,.28,"~#f3e6d8",0,.18,0),un(.12,.018,"or",0,.3,0),_t(Y(new Ga(.075),new jn({color:"#e8f7ff",roughness:.02,metalness:.1,clearcoat:1,envMapIntensity:3})),0,.46,0)),lettre:()=>_e(_t(Y(new Yt(.72,.02,.48),Ts(512,340,(i,e,t)=>{i.fillStyle="#f0e3c4",i.fillRect(0,0,e,t),i.strokeStyle="#4a3420",i.lineWidth=3;for(let n=0;n<9;n++){i.beginPath();for(let s=0;s<=60;s++)i.lineTo(40+s*(n==8?3:7),50+n*28+Math.sin(s*1.3+n*2)*5);i.stroke()}})),0,.22,0,.5,.1,0),j(.05,.05,.02,"#a01f2c",.24,.14,.2,.5,0,0),Ht([[0,0],[.1,0],[.11,.08],[.05,.13],[.05,.15]],ne("#22305c",.15),-.36,0,.25),_t(ft(.05,"~#ffffff",0,.36,0,.7,5.6,.12),-.3,.24,.2,0,.3,-.45)),loupe:()=>_e(un(.23,.03,"or",0,.72,0),j(.22,.22,.012,Ln("#dff3ff",.35),0,.72,0,1.571,0,0),j(.035,.045,.42,Qe,0,.27,0),j(.04,.04,.05,"or",0,.47,0),j(.18,.2,.05,gt,0,.02,0)),scaphandre:()=>_e(at(.28,"or",0,.56,0),...[[0,.28],[1.571,0],[-1.571,0]].map(([i])=>_e(_t(_e(un(.12,.025,"#8a5a1a",0,0,.27),j(.115,.115,.02,Ln("#24465a",.8),0,0,.265,1.571,0,0),...Te(3,e=>j(.008,.008,.23,"#8a5a1a",(e-1)*.06,0,.285))),0,.56,0,0,i,0))),Ht([[.2,.34],[.24,.3],[.4,.2],[.42,.12],[.1,.1]],"or"),...Te(8,(i,e)=>at(.024,"#8a5a1a",Math.cos(e)*.37,.23,Math.sin(e)*.37)),wt([[-.1,.8,-.15],[-.25,1,-.2],[-.5,.9,-.15]],.03,gt)),tablette:()=>_e(_t(Y(new Yt(.5,.66,.12),Ts(384,500,(i,e,t)=>{i.fillStyle="#c08a56",i.fillRect(0,0,e,t),i.fillStyle="#6a4022";for(let n=0;n<11;n++)for(let s=0;s<9;s++)if((s*7+n*5)%6){let r=30+s*38,a=34+n*42,o=(s*3+n)%3;i.beginPath(),o==0?(i.moveTo(r,a),i.lineTo(r+20,a),i.lineTo(r+10,a+24)):o==1?(i.moveTo(r,a),i.lineTo(r+26,a+8),i.lineTo(r,a+16)):(i.moveTo(r+4,a),i.lineTo(r+12,a),i.lineTo(r+8,a+26)),i.fill()}},.95)),0,.44,0,-.12,0,0),Ae(.6,.08,.3,Qe,0,.05,.02)),montgolfiere:()=>_e(...Te(12,(i,e)=>{let t=Y(new tn(.32,6,24,e,As/12,0,2.5),ne(i%2?"#27408c":"#f0b429",.6,{side:2}));return t.position.y=.78,t}),un(.195,.014,"or",0,.525,0,1.571,0,0),...Te(6,(i,e)=>j(.004,.004,.3,Qe,Math.cos(e)*.14,.38,Math.sin(e)*.14,Math.sin(e)*.3,0,-Math.cos(e)*.3)),Ht([[0,.12],[.09,.12],[.12,.25],[.11,.25]],"~#a8743c")),alambic:()=>_e(Ht([[0,.2],[.2,.24],[.26,.38],[.2,.52],[.08,.6],[.07,.7],[.12,.76],[.08,.84],[0,.86]],"#c9702f"),wt([[.08,.8,0],[.34,.82,0],[.46,.56,0],[.48,.34,0]],.026,"#c9702f"),Ht([[0,0],[.1,0],[.11,.16],[.04,.24],[.04,.3]],Ln("#ffe9a8",.45),.48,0,0),j(.08,.08,.08,"*#ffd23f",.48,.06,0),...Te(3,(i,e)=>j(.014,.014,.26,gt,Math.cos(e)*.16,.12,Math.sin(e)*.16)),...Te(4,(i,e)=>hn(.035,.13,"*#ff9a3d",Math.cos(e)*.06,.1,Math.sin(e)*.06))),pneu:()=>_e(un(.3,.12,"#1c1b1f",0,.44,0),j(.2,.2,.14,"#f0c81e",0,.44,0,1.571,0,0),...Te(5,(i,e)=>Ae(.05,.17,.16,gt,Math.cos(e)*.11,.44+Math.sin(e)*.11,0,0,0,e-1.571)),j(.045,.045,.18,"fer",0,.44,0,1.571,0,0),...Te(22,(i,e)=>Ae(.035,.03,.2,"#2a292e",Math.cos(e)*.415,.44+Math.sin(e)*.415,0,0,0,e))),marteau:()=>_e(j(.03,.04,.8,Qe,0,.42,0,0,0,.28),Ae(.36,.13,.13,"fer",-.12,.82,0,0,0,.28),Ae(.05,.09,.14,"fer",.08,.89,0,0,0,.28),j(.2,.22,.06,gt,.1,.02,0),...Te(3,i=>j(.012,.012,.2,"fer",.3+i*.05,.12-i*.02,.1,.3*i,0,.4))),gat:()=>_e(j(.52,.52,.014,Ln("#17151a",.72),0,.14,0),j(.15,.18,.3,ne("#17151a",.4),0,.29,0),un(.52,.008,gt,0,.14,0,1.571,0,0),...Te(9,i=>at(.022,i%3?"#d9a441":"#b3405a",.17+.06*Math.sin(i*.35),.12-i*.045,.18)),j(.2,.22,.05,Qe,0,-.3,0),j(.03,.03,.4,Qe,0,-.08,0)),etagere:()=>_e(Ae(.82,.04,.24,Qe,0,.02,0),Ae(.82,.04,.24,Qe,0,.34,0),Ae(.82,.04,.24,Qe,0,.66,0),...[-.4,0,.4].map(i=>Ae(.03,.66,.24,Qe,i,.34,0)),Ae(.82,.66,.02,"#d27a3a",0,.34,-.11),...Te(5,i=>Ae(.05,.2,.16,["#27308c","#a8321f","#2f6b52","#c98f3a","#4b2a63"][i],-.34+i*.06,.14,0)),Ht([[0,0],[.05,0],[.08,.1],[.03,.17],[.04,.2]],"#dfe9ee",.2,.04,0),...Te(4,i=>Ae(.26,.035,.17,["#c98f3a","#a8321f","#dfd3b0","#27308c"][i],-.2,.385+i*.037,0,0,i*.1,0)),at(.07,"or",.2,.43,0)),cloche:()=>_e(Ht([[0,.72],[.1,.7],[.17,.56],[.2,.34],[.3,.16],[.28,.15],[.18,.3]],ne("#4f8a72",.4,{metalness:.7,side:2})),yi(.07,.02,3.14,"#4f8a72",0,.72,0),at(.05,"or",0,.16,0),...Te(8,(i,e)=>at(.02,"or",Math.cos(e)*.205,.36,Math.sin(e)*.205)),Ae(.6,.05,.1,Qe,0,.88,0),...[-.28,.28].map(i=>Ae(.05,.88,.08,Qe,i,.44,0))),arche:()=>_e(as(i=>{i.moveTo(-.4,0),i.lineTo(-.24,0),i.lineTo(-.24,.4),i.absarc(0,.52,.27,3.6,-.46,!0),i.lineTo(.24,0),i.lineTo(.4,0),i.lineTo(.4,.95),i.lineTo(-.4,.95)},.14,"#e6cfa0",0,0,-.07),Ae(.84,.05,.2,"or",0,.98,0),...Te(7,i=>hn(.05,.1,"#e6cfa0",(i-3)*.12,1.05,0)),...[-1,1].map(i=>j(.03,.035,.4,"#1f8f96",i*.24,.2,.1)),Ae(.9,.05,.3,Qe,0,-.02,0)),coffre:()=>_e(Ae(.7,.36,.42,"#8a3a22",0,.2,0),Ae(.76,.07,.48,"#6a2a18",0,.42,0),...Te(3,i=>ft(.07,"#1d1a1e",(i-1)*.22,.2,.215,1.2,.9,.12)),...Te(3,i=>ft(.035,"#efe4c9",(i-1)*.22,.2,.225,1.2,.9,.12)),...Te(9,i=>at(.014,ti,(i-4)*.08,.42,.245))),plume:i=>_e(...Te(5,e=>{let t=(e-2)*.24,n=ft(.07,["#d2432c","#f4efe2","#2b2430","#f4efe2","#d2432c"][e],0,.38,0,.9,5,.14);return _t(_e(n,j(.006,.01,.8,ti,0,.38,.005)),Math.sin(t)*.05,.2,e*.01,0,0,-t)}),j(.05,.05,.18,"~#a8743c",0,.16,.02),...Te(3,e=>un(.055,.014,"#1f8f96",0,.1+e*.05,.02,1.571,0,0)),j(.18,.2,.05,Qe,0,.02,0)),palmier:()=>_e(j(.42,.45,.07,"~#ead6a0",0,.03,0),wt([[0,.05,0],[.06,.4,0],[-.02,.8,0]],.035,"~#8a5f38"),...Te(8,(i,e)=>wt([[-.02,.8,0],[Math.cos(e)*.22-.02,.9,Math.sin(e)*.22],[Math.cos(e)*.42-.02,.7,Math.sin(e)*.42]],.026,"#3f8a4a",14)),...Te(3,(i,e)=>at(.045,"#6b3f22",Math.cos(e)*.06-.02,.75,Math.sin(e)*.06)),j(.46,.46,.02,ne("#3fa7bf",.15),0,0,0)),coquillage:()=>{let i=Te(60,e=>{let t=e/60,n=.05+.26*t*t,s=t*17;return[Math.cos(s)*n,.72-t*.5,Math.sin(s)*n]});return _e(...Te(58,e=>at(.022+.105*Math.pow(e/60,1.4),e%4?"#f0cdb0":"#d99a78",...i[e])),ft(.12,"#f7b9a4",.3,.17,.08,1,.8,.6))},pot:()=>_e(Ht([[0,0],[.16,0],[.22,.28],[.25,.28],[.25,.34],[0,.32]],"#c0623a"),j(.21,.21,.02,"~#3b2618",0,.33,0),wt([[0,.33,0],[.02,.55,0],[0,.8,0]],.016,"#3f8a4a"),...Te(7,(i,e)=>_t(ft(.09,i%2?"#4f9d5a":"#3f8a4a",0,0,0,1.7,.16,.7),Math.cos(e*2)*.13,.45+i*.055,Math.sin(e*2)*.13,0,-e*2,.4))),brosse:i=>_e(_t(_e(Ae(.1,.46,.04,Qe,0,.72,0),Ae(.46,.08,.07,"fer",0,.47,0),...Te(16,e=>Ae(.027,.22,.06,e%5?i:"#17151a",-.215+e*.0287,.33,0,0,0,(e-8)*.006))),0,.02,0,-.12,0,.12),Ae(.72,.012,.2,i,.03,.1,.16,0,.1,0)),equerre:()=>_e(as(i=>{i.moveTo(-.36,-.3),i.lineTo(.36,-.3),i.lineTo(-.36,.42);let e=new Wn;e.moveTo(-.25,-.19),e.lineTo(-.25,.16),e.lineTo(.1,-.19),i.holes.push(e)},.03,Ln("#ffcf5a",.75),0,.42,0),Ae(.9,.024,.024,"*#ff5a4a",.02,.62,.1,0,0,.5),Ae(.7,.024,.024,"*#7fd0ff",.05,.5,.13,0,0,-.35),Ae(.7,.05,.2,gt,0,.06,0)),valise:()=>_e(Ae(.74,.48,.24,"#8a4f2a",0,.32,0),...[-1,1].map(i=>Ae(.05,.5,.26,"#5a3018",i*.25,.32,0)),yi(.09,.02,3.14,"#5a3018",0,.56,0),...[-1,1].map(i=>Ae(.06,.05,.03,"or",i*.25,.46,.13)),j(.09,.09,.005,"#d8432e",-.06,.36,.123,1.571,0,0),Ae(.17,.11,.005,"#5fa8d3",.1,.2,.123,0,0,.2),Ae(.15,.1,.005,"#f0b429",-.1,.2,.124,0,0,-.15)),lunettes:()=>_e(...[-1,1].map(i=>_e(un(.16,.026,"#d2322a",i*.2,.42,.16),j(.155,.155,.012,Ln("#241a2a",.85),i*.2,.42,.16,1.571,0,0),wt([[i*.36,.44,.15],[i*.38,.46,-.1],[i*.36,.36,-.26]],.018,"#d2322a"))),yi(.05,.018,3.14,"#d2322a",0,.43,.16),Ae(.66,.2,.4,"#f3e6cc",0,.1,0)),glace:()=>_e(hn(.15,.52,"~#d9a05a",0,.32,0,3.1416,0,0),at(.16,"#f6b6c6",0,.64,0),at(.13,"#fdf1d8",.02,.84,0),at(.04,"#c7281f",.03,.98,0),wt([[.12,.6,.1],[.14,.5,.1]],.025,"#f6b6c6"),j(.17,.2,.1,"fer",0,.05,0)),guitare:()=>_e(_t(_e(as(i=>{i.moveTo(0,-.3),i.bezierCurveTo(-.34,-.32,-.3,.02,-.15,.04),i.bezierCurveTo(-.26,.12,-.2,.32,0,.3),i.bezierCurveTo(.2,.32,.26,.12,.15,.04),i.bezierCurveTo(.3,.02,.34,-.32,0,-.3)},.09,"#c9792f",0,.34,-.05),j(.07,.07,.01,gt,0,.42,.055,1.571,0,0),Ae(.06,.56,.03,"#3b2214",0,.84,.05),Ae(.1,.14,.03,"#3b2214",0,1.17,.05),Ae(.16,.03,.02,"#3b2214",0,.18,.06),...Te(4,i=>Ae(.003,.92,.003,"fer",-.02+i*.013,.66,.075))),0,0,0,-.12,0,.1)),porteVoix:()=>_e(_t(_e(Ht([[.06,0],[.08,.2],[.24,.5],[.26,.5]],ne("#d2322a",.5,{side:2})),j(.065,.065,.12,"#ffffff",0,-.05,0),un(.25,.016,"#ffffff",0,.5,0,1.571,0,0)),-.18,.42,0,0,0,-1.25),Ae(.04,.18,.05,gt,-.1,.3,0,0,0,.2),j(.015,.015,.22,"or",-.1,.14,0),j(.16,.18,.04,Qe,-.08,.02,0)),pellicule:()=>_e(j(.13,.13,.34,"#2b2a30",-.18,.2,0),j(.135,.135,.03,"fer",-.18,.38,0),j(.135,.135,.03,"fer",-.18,.02,0),j(.03,.03,.06,"fer",-.18,.42,0),j(.131,.131,.16,"#f0b429",-.18,.2,0),(()=>{let i=Ts(700,120,(n,s,r)=>{n.fillStyle="#2a1c18",n.fillRect(0,0,s,r);for(let a=0;a<26;a++)n.fillStyle="#f3e6cc",n.fillRect(8+a*27,6,14,12),n.fillRect(8+a*27,102,14,12);for(let a=0;a<5;a++)n.fillStyle=["#c98f3a","#7a5a40","#e0b27c","#a0663a","#d9a05a"][a],n.fillRect(14+a*138,26,120,68),n.fillStyle="#2a1c18",n.beginPath(),n.arc(74+a*138,60,18+a*2,0,7),n.fill()});i.side=2;let e=Y(new nt(.95,.24,40,1),i),t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)t.setZ(n,Math.sin((t.getX(n)+.47)*7)*.07);return e.geometry.computeVertexNormals(),_t(e,.36,.2,.05)})()),flacon:i=>_e(Ae(.36,.34,.16,Ln("#f6d9a0",.45),0,.2,0),Ae(.3,.2,.11,Ln("#e8b04a",.6),0,.14,0),j(.05,.06,.08,"or",0,.41,0),at(.075,Ln("#f6d9a0",.6),0,.52,0),Ae(.2,.12,.005,Tu,0,.2,.084),wt([[.05,.42,0],[.2,.46,.05],[.28,.4,.1]],.014,"#b3405a"),ft(.06,"#b3405a",.33,.37,.12,1,.8,.8)),casque:()=>_e(ft(.25,"fer",0,.42,0,1,.95,1.08),un(.25,.025,"or",0,.36,0,1.571,0,0),yi(.255,.018,3.14,"or",0,.4,0,0,1.571,0),...[-1,1].map(i=>wt([[i*.22,.48,0],[i*.42,.54,0],[i*.46,.8,.03]],.045,ti)),...[-1,1].map(i=>hn(.03,.1,ti,i*.46,.84,.03)),j(.18,.2,.06,Qe,0,.08,0),j(.05,.05,.2,Qe,0,.18,0)),marbre:()=>_e(_t(Y(new Ws(.36),ne("#eee8dc",.75,{flatShading:!0})),0,.34,0),ft(.15,"#f7f2e8",.08,.66,.08,.85,1.1,.95),ft(.03,"#f7f2e8",.1,.64,.22,.8,1.6,1),j(.018,.018,.34,"fer",-.34,.52,.18,0,0,.9),j(.045,.045,.2,Qe,-.5,.65,.18,0,0,.9),...Te(6,(i,e)=>_t(Y(new Va(.035),gn("#eee8dc")),Math.cos(e)*.45,.02,Math.sin(e)*.32+.05))),bougie:()=>_e(Ht([[0,0],[.22,0],[.24,.04],[.06,.05],[.05,.12],[.07,.13]],"or"),yi(.06,.014,5,"or",.25,.07,0),j(.045,.05,.46,ti,0,.34,0),wt([[.04,.55,.02],[.055,.48,.03],[.05,.4,.03]],.013,ti),j(.004,.004,.05,gt,0,.59,0),ft(.035,"*#ffc24a",0,.68,0,1,2.1,1),ft(.018,"*#fff3c4",0,.66,.02,1,1.8,1)),ticket:()=>_e(...Te(3,i=>_t(Y(new Yt(.62,.3,.008),Ts(420,200,(e,t,n)=>{e.fillStyle=["#f4e8c8","#a9d0b8","#f0b9a6"][i],e.fillRect(0,0,t,n),e.fillStyle="#2a1c27",e.font="800 40px Inter",e.fillText(["M\xC9TRO","ENTR\xC9E","VALABLE 1 J"][i],26,66),e.font="600 26px Inter",e.fillText("Paris 2026",26,112),e.fillRect(26,140,250,8),e.beginPath(),e.arc(t,100,26,0,7),e.fillStyle="#8a7a66",e.fill()})),(i-1)*.12,.34+i*.11,i*.06,-.15,.1*i,(i-1)*.3)),Ae(.6,.12,.3,Qe,0,.06,0)),spirale:()=>_e(wt(Te(90,i=>{let e=i/90,t=e*22,n=.03+.33*e;return[Math.cos(t)*n,.52+Math.sin(t)*n,(1-e)*.22]}),.018,"or",300),at(.045,"#f3bccd",0,.52,.24),j(.012,.012,.2,"or",0,.1,.02),j(.17,.19,.05,"#27408c",0,.02,0)),gondole:()=>{let i=Y(new tn(.5,40,14,0,As,1.571,1.571),ne("#17151a",.25,{side:2})),e=i.geometry.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t);e.setXYZ(t,n*1.15,e.getY(t)*.26+Math.pow(Math.abs(n)*2,4)*.24,e.getZ(t)*.22)}return i.geometry.computeVertexNormals(),i.position.y=.24,_e(i,Ae(.05,.2,.02,"fer",.6,.56,0),...Te(4,t=>Ae(.07,.016,.02,"fer",.64,.5+t*.045,0)),Ae(.2,.1,.14,"#a01f2c",-.1,.26,0),j(.01,.01,.9,Qe,-.3,.55,.1,0,0,.6),j(.6,.6,.03,ne("#2f8f86",.12),0,.08,0))},eventail:i=>_e(...Te(11,e=>{let t=(e-5)*.2;return _t(_e(Ae(.105,.36,.006,e%2?"#d8432e":"#f6e3c4",0,.52,0),Ae(.022,.38,.012,"#3b2214",0,.19,.006)),0,.08,e*.004,0,0,-t)}),at(.028,"or",0,.08,.05),j(.16,.18,.05,Qe,0,.02,0)),chaine:()=>_e(...Te(3,i=>{let e=un(.1,.026,"#5a5d66",-.42+i*.15,.3+i*.05,0,0,i%2?1.571:0,0);return e.scale.x=1.35,e}),yi(.1,.026,4.2,"#5a5d66",.08,.48,0,0,0,.6),...Te(2,i=>{let e=un(.1,.026,"#5a5d66",.32+i*.15,.3-i*.08,0,0,i%2?1.571:0,0);return e.scale.x=1.35,e}),Ae(1.1,.08,.3,"#e8dfca",0,.04,0)),moulinPapier:i=>_e(...Te(8,(e,t)=>_t(_e(as(n=>{n.moveTo(0,0),n.quadraticCurveTo(.22,.05,.3,.2),n.lineTo(.05,.16)},.008,e%2?"#e8578a":"#5fa8d3")),0,.72,e*.004,0,0,t)),at(.035,"or",0,.72,.06),j(.014,.014,.72,Qe,0,.36,-.02),j(.16,.18,.04,Qe,0,.02,0)),polaroid:i=>_e(...Te(3,e=>_t(Y(new Yt(.4,.48,.01),Ts(300,360,(t,n,s)=>{t.fillStyle="#fbf8f0",t.fillRect(0,0,n,s);let r=t.createLinearGradient(0,20,0,270);r.addColorStop(0,["#f2a65a","#5fa8d3","#e8578a"][e]),r.addColorStop(1,["#7a2348","#1f3f6e","#f0b429"][e]),t.fillStyle=r,t.fillRect(20,20,260,250),t.fillStyle="rgba(20,16,24,.85)",t.beginPath(),t.arc(150,160-e*10,38,0,7),t.fill(),t.beginPath(),t.ellipse(150,280,80,70,0,3.14,6.29),t.fill()})),(e-1)*.24,.4+(e==1?.12:0),e==1?.05:0,-.12,0,(1-e)*.2)),Ae(.9,.05,.24,Qe,0,.1,0)),pyramide:()=>_e(_t(Y(new fn(.42,.52,4),ne("#d9b46a",.9,{flatShading:!0})),0,.3,0,0,.785,0),_t(Y(new fn(.1,.125,4),gn("or")),0,.5,0,0,.785,0),Ae(.8,.05,.8,"~#e6cf9a",0,.02,0),wt([[.34,.05,.36],[.2,.09,.42],[.3,.13,.4],[.16,.2,.4]],.02,"#2f8f5a"),at(.03,"#2f8f5a",.15,.22,.4))};Es.fregate=()=>{let i=Y(new tn(.4,32,12,0,As,1.571,1.571),ne(Qe,.6,{side:2}));i.scale.set(1.25,.5,.42),i.position.y=.32;let e=j(.4,.4,.012,"#8a5a34",0,.32,0);return e.scale.set(1.24,1,.41),_e(i,e,...Te(3,t=>[j(.01,.014,.8-.12*Math.abs(t-1),Qe,(t-1)*.27,.7,0),...Te(3,n=>{let s=Y(new nt(.3-n*.06,.17,8,1),ne("#f6efdc",.9,{side:2})),r=s.geometry.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,.06*Math.cos(r.getX(a)/(.15-n*.03)*1.4));return _t(s,(t-1)*.27+.02,.48+n*.2-.03*Math.abs(t-1),0,0,.9,0)})]).flat(),j(.008,.01,.36,Qe,.6,.45,0,0,0,-1.1),Ae(.12,.07,.004,"#d2322a",.33,1.1,0),Ae(.5,.05,.2,gt,0,.03,0),j(.02,.02,.1,"or",0,.1,0))};Es.reel=()=>{let i=e=>[j(.4,.4,.03,"fer",0,.46,e,1.571,0,0),...Te(5,(t,n)=>j(.095,.095,.034,gt,Math.cos(n)*.23,.46+Math.sin(n)*.23,e,1.571,0,0)),j(.045,.045,.05,"or",0,.46,e,1.571,0,0)];return _e(...i(.09),...i(-.09),j(.31,.31,.15,gt,0,.46,0,1.571,0,0),wt([[.3,.46,0],[.4,.2,.02],[.32,.03,.12],[.1,.03,.24],[-.2,.05,.26]],.02,gt),Ae(.3,.05,.3,Qe,0,.02,0))};Es.sarcophage=()=>_e(Ht([[0,0],[.17,0],[.2,.1],[.24,.55],[.2,.72],[.14,.78],[.16,.9],[.12,1],[0,1.03]],"or"),...Te(5,i=>un(.215-0*i+.006*i,.012,i%2?"#1f4fa8":"#b3261e",0,.14+i*.09,0,1.571,0,0)),ft(.17,"#1f4fa8",0,.88,-.03,1.1,1,.8),ft(.1,"#e2b45a",0,.88,.09,.85,1.1,.6),...[-1,1].map(i=>ft(.018,gt,i*.04,.9,.145,1.5,.8,.5)),...[-1,1].map(i=>j(.02,.02,.34,"or",i*.07,.62,.23,0,0,i*.7)));var Nt=(...i)=>new F(...i),Sv=i=>i.map(e=>new pe(...e)),Gn=(i,e,t=40)=>Y(new es(Sv(i),t),e),ht=(i,e,t,n,s=0,r=0,a=0,o=28)=>Y(new Tt(i,e,t,o),n,s,r,a),Dn=(i,e,t=0,n=0,s=0)=>Y(new tn(i,28,20),e,t,n,s),rr=(i,e,t,n=40)=>Y(new Kn(new Ii(i),n,e,10),t),wu=(i="#ffffff",e=.25)=>new jn({color:i,roughness:.05,transparent:!0,opacity:e,clearcoat:1,side:2,depthWrite:!1}),ar=i=>new yn({color:i,toneMapped:!1}),xn=i=>ne(i||"#5a3420",.5),Gi=()=>ne("#19161a",.4),Tp=()=>ne("#f1e7cf",.45),Au={horn:["Corne de licorne certifi\xE9e",()=>{let i=new Ge,e=[];i.add(Y(new fn(.075,1.15,24),Tp(),0,.68,0));for(let t=0;t<=150;t++){let n=t/150,s=.079*(1-n)+.002,r=n*44;e.push(Nt(Math.cos(r)*s,.11+n*1.12,Math.sin(r)*s))}return i.add(rr(e,.011,ne("#c9b68c",.5),300),ht(.13,.17,.1,lt(),0,.05,0),ht(.2,.22,.05,xn(),0,-.02,0)),i}],camera:["Appareil \xE0 remonter le temps",()=>{let i=new Ge,e=ne("#2a2226",.6);i.add(Le(.62,.42,.28,e,0,.72,0),Le(.64,.07,.3,ne("#b9bcc0",.3,{metalness:.9}),0,.94,0),ht(.05,.05,.05,lt(),.2,1,0),Le(.16,.09,.16,e,-.1,1,0));for(let[n,s]of[[.17,.17],[.14,.24]]){let r=ht(n,n,.1,Gi(),0,.72,s);r.rotation.x=1.571,i.add(r)}let t=Dn(.11,ne("#2f5f9a",.08,{metalness:.4}),0,.72,.25);t.scale.z=.45,i.add(t);for(let n of[0,2.09,4.19]){let s=ht(.018,.022,.6,xn("#8a5a30"),Math.sin(n+.5)*.16,.24,Math.cos(n+.5)*.16);s.rotation.set(-Math.cos(n+.5)*.42,0,Math.sin(n+.5)*.42),i.add(s)}return i}],orrery:["Syst\xE8me solaire de poche",()=>{let i=new Ge;return i.add(ht(.2,.24,.06,xn(),0,.03,0),ht(.02,.03,.5,lt(),0,.3,0),Dn(.14,ar("#ffc63d"),0,.62,0)),[[.26,.045,"#5fa8d3",.4],[.38,.06,"#d8432e",2.4],[.5,.05,"#5aa66b",4.3]].forEach(([e,t,n,s],r)=>{let a=Y(new Qt(e,.007,8,60),lt(),0,.62,0);a.rotation.x=1.571+.12*(r-1),i.add(a,Dn(t,ne(n,.4),Math.cos(s)*e,.62+(r-1)*-.12*Math.sin(s)*e,Math.sin(s)*e))}),i}],flask:["Science infuse",i=>{let e=new Ge,t=[[0,0],[.3,0],[.33,.05],[.1,.5],[.09,.85],[.12,.88]];return e.add(Gn([[0,.02],[.29,.02],[.31,.06],[.19,.3],[0,.3]],ne(i,.2,{emissive:i,emissiveIntensity:.35})),Gn(t,wu("#dff3ff",.3)),Dn(.03,ar("#ffffff"),.06,.38,.05),Dn(.02,ar("#ffffff"),-.04,.47,.03),ht(.07,.08,.1,ne("#b98a58",.9),0,.9,0)),e}],books:["Livres lus (si, si)",()=>{let i=new Ge,e=zn("b"),t=0;["#27308c","#a8321f","#2f6b52","#c98f3a","#4b2a63"].forEach((s,r)=>{let a=.1+e()*.06,o=.62-r*.05,l=new Ge;l.add(Le(o,a,.44,ne(s,.6)),Le(o-.02,a-.035,.42,ne("#f3ead2",.9),.025,0,.012)),l.position.y=t+a/2,l.rotation.y=(e()-.5)*.6,i.add(l),t+=a});let n=Y(new fn(.05,.5,12),ne("#fff7ea",.8),.05,t+.24,0);return n.rotation.z=-.35,n.scale.z=.25,i.add(n,ht(.07,.09,.1,Gi(),-.03,t+.05,0)),i}],brushes:["Lumi\xE8re en pot",()=>{let i=new Ge;return i.add(Gn([[0,0],[.17,0],[.2,.1],[.17,.42],[.19,.46]],ne("#e6eef2",.25))),["#5f97d8","#e8578a","#f0b429","#2f9d6b","#d8432e"].forEach((e,t)=>{let n=new Ge,s=t*1.25;n.add(ht(.014,.02,.7,xn("#b0793f"),0,.35,0),ht(.024,.02,.09,lt(),0,.73,0),Y(new fn(.034,.16,12),ne(e,.5),0,.85,0)),n.position.set(Math.cos(s)*.06,.12,Math.sin(s)*.06),n.rotation.set(Math.sin(s)*.24,0,-Math.cos(s)*.24),i.add(n)}),i}],fruit:["Nature pas encore morte",()=>{let i=new Ge;return i.add(Gn([[0,0],[.14,0],[.12,.05],[.36,.2],[.4,.27],[.37,.27],[.1,.1],[0,.1]],ne("#dfe6ea",.3))),[["#c9341f",-.17,.3,.05],["#d9a520",.15,.3,.1],["#5f8f2f",0,.31,-.14],["#d8432e",.01,.47,.02]].forEach(([e,t,n,s])=>{let r=Dn(.14,ne(e,.35),t,n,s);r.scale.y=.92,i.add(r,ht(.008,.01,.07,xn("#3b2413"),t,n+.15,s))}),i}],bottle:["Temp\xEAte en bouteille",()=>{let i=new Ge,e=new Ge;e.add(Y(new gi(.24,.5,12,30).rotateZ(1.571),wu("#cfeee6",.24)));let t=ht(.07,.1,.26,wu("#cfeee6",.35),.58,0,0);t.rotation.z=-1.571;let n=ht(.07,.07,.1,ne("#a9784a",.9),.74,0,0);n.rotation.z=1.571;let s=Y(new tn(.21,24,12,0,6.3,1.75,1.4),ne("#2f6f95",.25),0,.02,0);s.scale.x=2,e.add(t,n,s,Le(.3,.06,.1,xn("#7a3f20"),0,-.04,0));for(let[r,a]of[[-.07,.22],[.07,.27]])e.add(ht(.006,.006,a,xn(),r,a/2-.02,0),Le(.1,a*.55,.012,ne("#fff7ea",.9),r+.01,a*.55,.01));return e.position.y=.42,i.add(e,Le(.07,.24,.36,xn(),-.26,.12,0),Le(.07,.24,.36,xn(),.26,.12,0),Le(.62,.05,.12,xn(),0,.05,0)),i}],candle:["Chandelier de r\xE9serve",()=>{let i=new Ge;i.add(Gn([[0,0],[.22,0],[.2,.05],[.06,.1],[.04,.25],[.08,.3],[.035,.36],[.03,.55],[0,.55]],lt()));for(let e of[-.27,0,.27]){let t=e?.62:.72;e?i.add(rr([Nt(0,.45,0),Nt(e*.6,.4,0),Nt(e,.5,0),Nt(e,.58,0)],.018,lt())):i.add(ht(.02,.02,.2,lt(),0,.6,0));let n=Dn(.032,ar("#ffd36b"),e,t+.27,0);n.scale.y=1.8,i.add(ht(.065,.03,.05,lt(),e,t,0),ht(.034,.034,.2,Tp(),e,t+.11,0),n)}return i}],column:["Antiquit\xE9 fra\xEEchement cass\xE9e",()=>{let i=new Ge,e=ne("#e4dccb",.7),t=new Jt,n=16;for(let o=0;o<=n*6;o++){let l=o/(n*6)*6.283,c=.17-.016*Math.abs(Math.sin(l*n/2));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}let s=new on(t,{depth:.62,bevelEnabled:!1});s.rotateX(-1.571);let r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.5&&r.setY(o,r.getY(o)+r.getX(o)*.9);s.computeVertexNormals(),i.add(Le(.5,.08,.5,e,0,.04,0),ht(.2,.23,.07,e,0,.11,0),Y(s,e,0,.14,0));let a=Y(new Ws(.09),e,.24,.12,.22);return i.add(a),i}],amphora:["Amphore, vid\xE9e depuis",()=>{let i=new Ge,e=ne("#c4643a",.6),t=ne("#231a1a",.5);i.add(Gn([[0,0],[.12,0],[.1,.05],[.25,.34],[.27,.52],[.2,.68],[.09,.78],[.08,.94],[.14,.99],[.12,1]],e),Gn([[.258,.42],[.276,.5],[.27,.56]],t),Gn([[.15,.12],[.18,.17]],t));for(let n of[-1,1])i.add(rr([Nt(n*.08,.92,0),Nt(n*.25,.93,0),Nt(n*.29,.8,0),Nt(n*.2,.68,0)],.024,t));return i}],vase:["Porcelaine (ne pas \xE9ternuer)",()=>{let i=zt(512,512),e=i.getContext("2d");e.fillStyle="#f6f5ee",e.fillRect(0,0,512,512),e.strokeStyle="#24449a",e.lineWidth=7;for(let n=0;n<4;n++){let s=64+n*128;e.beginPath(),e.moveTo(s,400),e.bezierCurveTo(s-50,320,s+60,260,s,150),e.stroke();for(let r=0;r<6;r++)e.fillStyle="#24449a",e.beginPath(),e.ellipse(s+(r%2?26:-24),360-r*34,20,9,r%2?-.6:.6,0,7),e.fill()}for(let n of[60,90,440,470])e.beginPath(),e.moveTo(0,n),e.lineTo(512,n),e.stroke();let t=new Ge;return t.add(Gn([[0,0],[.14,0],[.16,.04],[.28,.3],[.3,.5],[.22,.7],[.09,.8],[.08,.92],[.13,.98]],new jn({map:Ot(i),roughness:.15,clearcoat:1})),ht(.2,.24,.06,xn("#2b1712"),0,-.03,0)),t}],lantern:["Lanterne aux mille angles",()=>{let i=new Ge,e=new Vr(.28,1),t=new Ca(new zr(e),new Or({color:"#7a5a1c"})),n=Y(e,new Lt({color:"#1f9a95",emissive:"#26c0b0",emissiveIntensity:.55,flatShading:!0,roughness:.3}),0,.5,0);return t.position.y=.5,t.scale.setScalar(1.01),i.add(n,t,Y(new fn(.12,.16,8),lt(),0,.83,0),Y(new Qt(.05,.012,8,20),lt(),0,.95,0),ht(.1,.2,.18,lt(),0,.12,0)),i}],drum:["Tambour diplomatique",()=>{let i=new Ge,e=xn("#7a3f1f"),t=ne("#efe0bf",.8);i.add(Gn([[0,0],[.18,0],[.13,.3],[.27,.75],[0,.75]],e),ht(.285,.285,.05,t,0,.76,0));for(let n=0;n<14;n++){let s=n/14*6.283,r=s+.224;i.add(rr([Nt(Math.cos(s)*.28,.74,Math.sin(s)*.28),Nt(Math.cos(r)*.15,.3,Math.sin(r)*.15)],.008,t,4))}return i}],canoe:["Souvenir d\u2019un long voyage",()=>{let i=new Ge,e=ne("#7d3f22",.6),t=new tn(.5,40,16,0,6.3,1.571,1.571),n=t.attributes.position;for(let a=0;a<n.count;a++){let o=n.getX(a);n.setXYZ(a,o,n.getY(a)*.34+Math.pow(Math.abs(o)*2,3)*.16,n.getZ(a)*.28)}t.computeVertexNormals(),i.add(Y(t,ne("#7d3f22",.6,{side:2}),0,.42,0));let s=ht(.012,.012,.75,xn("#c39a63"),.05,.45,0);s.rotation.z=1.1;let r=Dn(.07,xn("#c39a63"),.38,.62,0);return r.scale.set(1.3,.8,.25),r.rotation.z=.47,i.add(s,r,Le(.05,.22,.2,e,-.2,.14,0),Le(.05,.22,.2,e,.2,.14,0),Le(.6,.04,.24,e,0,.02,0)),i}],form:["Silhouette en attente",i=>{let e=new Ge;e.add(ht(.18,.2,.04,xn(),0,.02,0),ht(.018,.018,.32,lt(),0,.18,0),Gn([[0,.3],[.17,.3],[.21,.42],[.13,.62],[.19,.82],[.17,.92],[.06,.98],[.055,1.05],[0,1.06]],ne(i,.75)),Dn(.035,lt(),0,1.09,0));let t=rr([Nt(-.12,.98,.14),Nt(0,.72,.2),Nt(.13,.6,.12)],.012,ne("#f6e14a",.6));return e.add(t),e}],bubble:["Pens\xE9e en l\u2019air",i=>{let e=new Jt;e.absellipse(0,.2,.42,.29,-1.2,4.2,!1),e.lineTo(-.3,-.28);let t=new Ge,n=new on(e,{depth:.09,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,curveSegments:40});t.add(Y(n,ne("#fffdf6",.5),0,.6,0));for(let s of[-.16,0,.16])t.add(Dn(.05,ne("#1a1720",.4),s,.8,.12));return t.add(ht(.012,.012,.42,lt(),-.05,.32,.02),ht(.14,.17,.05,ne(i,.5),-.05,.1,0)),t}],reel:["Bobine de cin\xE9ma",()=>{let i=new Ge,e=ne("#b9bdc4",.28,{metalness:.95}),t=new Jt;t.absarc(0,0,.4,0,6.283);for(let r=0;r<5;r++){let a=r*1.2566,o=new Wn;o.absarc(Math.cos(a)*.23,Math.sin(a)*.23,.095,0,6.283,!0),t.holes.push(o)}let n=new on(t,{depth:.02,bevelEnabled:!1,curveSegments:40});i.add(Y(n,e,0,.46,.08),Y(n,e,0,.46,-.1));let s=ht(.3,.3,.15,Gi(),0,.46,0);return s.rotation.x=1.571,i.add(s,rr([Nt(.3,.46,0),Nt(.4,.2,.02),Nt(.32,.03,.12),Nt(.1,.03,.24),Nt(-.2,.05,.26)],.02,Gi()),Le(.3,.05,.3,xn(),0,.02,0)),i}],gramo:["Pavillon \xE0 bruit",()=>{let i=new Ge,e=Gn([[.03,0],[.04,.2],[.09,.4],[.2,.55],[.38,.64],[.4,.645]],ne("#d09a35",.25,{metalness:.9,side:2}));return e.position.set(-.05,.34,-.12),e.rotation.set(.75,0,.12),i.add(Le(.5,.2,.44,xn("#6b3a1e"),0,.1,0),ht(.2,.2,.02,Gi(),0,.215,0),e,ht(.02,.02,.2,lt(),-.05,.3,-.12)),i}],neon:["N\xE9on, \xE0 brancher soi-m\xEAme",()=>{let i=new Ge;return i.add(Y(new Qt(.3,.026,12,60),ar("#ff9a4d"),0,.62,0),Y(new Qt(.17,.022,12,50),ar("#8fe3ff"),.06,.6,.05),ht(.012,.012,.3,Gi(),0,.2,0),Le(.42,.1,.24,ne("#ececec",.4),0,.05,0),rr([Nt(.2,.05,.1),Nt(.34,.02,.2),Nt(.28,.02,.3),Nt(.05,.02,.28)],.01,Gi())),i}],stack:["Manifeste en \xE9quilibre",()=>{let i=new Ge;i.add(Le(.4,.06,.4,ne("#17151a",.5),0,.03,0),Le(.26,.26,.26,ne("#1f4fa8",.5),0,.19,0));let e=Y(new fn(.18,.32,4),ne("#d8301f",.5),0,.48,0);e.rotation.y=.785,i.add(e,Dn(.13,ne("#f0b429",.4),0,.75,0));let t=Le(.72,.035,.05,ne("#17151a",.4),0,.9,0);return t.rotation.z=.2,i.add(t,Dn(.05,ne("#d8301f",.4),.34,1,0),Le(.09,.09,.09,ne("#fbf6ea",.5),-.33,.87,0)),i}],egg:["\u0152uf conceptuel",()=>{let i=new Ge,e=Gn([[0,0],[.14,.04],[.22,.18],[.2,.36],[.11,.52],[0,.58]],ne("#fbf4e4",.4));return e.position.y=.3,e.rotation.z=.16,i.add(Le(.42,.28,.42,ne("#ffffff",.6),0,.14,0),e),i}],spray:["Bombe, usage urbain",i=>{let e=new Ge;e.add(ht(.16,.16,.6,ne(i,.35),0,.3,0),Gn([[.16,.6],[.14,.67],[.07,.7],[.06,.74]],ne("#c9ccd0",.25,{metalness:.95})),ht(.05,.05,.09,ne("#fffdf6",.5),0,.78,0));for(let t=0;t<9;t++)e.add(Dn(.02+.016*(t%3),ne(i,.4),.16+t*.034,.8+Math.sin(t*2.1)*.05*(t/5),.02*(t%3)));return e}],tower:["Tour, permis en cours",()=>{let i=new Ge,e=ne("#a5a7a3",.85);for(let t=0;t<6;t++){let n=Le(.42-t*.05,.13,.42-t*.05,e,0,.09+t*.16,0);n.rotation.y=t*.24,i.add(n,ht(.08,.08,.05,ne("#d9c79a",.6),0,.17+t*.16,0))}return i}],globe:["Le monde, version d\u2019\xE9poque",()=>{let i=new Sn(512,256,"gl","#e2cf9f");i.fill(["#e2cf9f","#d8c18a","#ead9b0"],{len:60,w:16,o:{j:8}});for(let s=0;s<15;s++){let r=i.R()*512,a=50+i.R()*156;for(let o=0;o<22;o++)i.dab(r+(i.R()-.5)*92,a+(i.R()-.5)*54,30,14,i.R()*3,["#8a5a34","#a87440","#6f7a45"][s%3],{j:12})}let e=new Ge,t=Dn(.3,new Lt({map:Ot(i.c),roughness:.45}),0,.56,0);t.rotation.z=-.4;let n=Y(new Qt(.35,.014,8,60,4.2),lt(),0,.56,0);return n.rotation.z=-2.4,e.add(t,n,Gn([[0,0],[.2,0],[.18,.04],[.04,.08],[.03,.22],[0,.22]],xn())),e}],lamp:["Projecteur sur soi-m\xEAme",i=>{let e=new Ge,t=new Ge,n=ht(.17,.12,.34,Gi());n.rotation.x=1.571;let s=ht(.15,.15,.02,ar("#fff0b8"),0,0,.175);s.rotation.x=1.571,t.add(n,s,Le(.4,.03,.05,lt(),0,0,0)),t.position.set(0,.75,0),t.rotation.x=.2,e.add(t);for(let r of[-.2,.2])e.add(ht(.012,.012,.2,lt(),r,.66,0));return e.add(Le(.42,.02,.04,lt(),0,.56,0),ht(.02,.02,.55,Gi(),0,.29,0),ht(.18,.2,.04,Gi(),0,.02,0)),e}]};for(let i in Es)Au[i]=[i,Es[i]];var bv=Object.keys(Au);var Tv=(i,e)=>{let t=zt(560,250),n=t.getContext("2d");n.fillStyle="#e6cf9c",n.beginPath(),n.moveTo(60,8),n.lineTo(552,8),n.lineTo(552,242),n.lineTo(60,242),n.lineTo(8,180),n.lineTo(8,70),n.closePath(),n.fill(),n.strokeStyle="#8a5f2a",n.lineWidth=6,n.stroke(),n.fillStyle="#5a3a1a",n.beginPath(),n.arc(50,125,15,0,7),n.fill(),n.fillStyle="#2a1712",n.textAlign="center",n.textBaseline="middle";let s=[i],r=i.length/2;if(i.length>14){let l=[...i.matchAll(/ /g)].map(c=>c.index).sort((c,h)=>Math.abs(c-r)-Math.abs(h-r))[0];l&&(s=[i.slice(0,l),i.slice(l+1)])}let a=86;do n.font=`italic 600 ${a-=2}px Fraunces`;while(Math.max(...s.map(l=>n.measureText(l).width))>440);return s.forEach((l,c)=>n.fillText(l,308,125+(c-(s.length-1)/2)*a*1.12)),Y(new nt(e,e*250/560),new Lt({map:Ot(t),transparent:!0,alphaTest:.4,roughness:.9,side:2}))},ho=(i,e,t)=>{for(let n of[i.map,i.bumpMap])n&&(n.wrapS=n.wrapT=Vn,n.repeat.set(e,t));return i};function Rc(i=["#176f7d","#1b3f8c","#f1e6cb","#d39a2f","#0f5a4a"]){let t=zt(512,512),n=zt(256*2,256*2),s=zn("zel");for(let[r,a]of[[t.getContext("2d"),1],[n.getContext("2d"),0]]){r.fillStyle=a?"#d9ccb0":"#303030",r.fillRect(0,0,256*2,256*2);let o=c=>a?en(i[c],s()<.5?"#000000":"#ffffff",s()*.2):"#c0c0c0",l=(c,h,d,u)=>{r.fillStyle=o(u),r.beginPath();for(let p=0;p<16;p++){let g=p*Math.PI/8,x=p%2?d*.765:d;r.lineTo(c+Math.cos(g)*x,h+Math.sin(g)*x)}r.fill()};for(let c=-1;c<3;c++)for(let h=-1;h<3;h++){let d=h*256+128,u=c*256+256/2;for(let x=0;x<4;x++){let m=x*Math.PI/2;r.save(),r.translate(d+Math.cos(m)*256/2,u+Math.sin(m)*256/2),r.rotate(m+Math.PI/4),r.fillStyle=o(3),r.fillRect(-19,-19,38,38),r.restore()}r.save(),r.translate(d+256/2,u+256/2),r.fillStyle=o(1),r.beginPath();let p=58,g=22;[[-g,-p],[g,-p],[g,-g],[p,-g],[p,g],[g,g],[g,p],[-g,p],[-g,g],[-p,g],[-p,-g],[-g,-g]].forEach(x=>r.lineTo(...x)),r.fill(),r.restore(),l(d,u,108,0),l(d,u,80,2),l(d,u,66,4),l(d,u,34,3)}}return new jn({map:Ot(t),bumpMap:Ot(n,0),bumpScale:2,roughness:.24,clearcoat:.6})}function wv(i,e,t=768,n=512){let s=new Sn(t,n,i,e[0]),r=s.x,a=s.R,o=[[0,e[1]],[16,e[2]],[26,e[3]],[66,e[2]],[76,e[0]]];for(let[c,h]of o)r.fillStyle=h,r.fillRect(c,c,t-2*c,n-2*c);let l=(c,h,d,u,p=1)=>{r.fillStyle=u,r.beginPath(),r.moveTo(c,h-d*p),r.lineTo(c+d,h),r.lineTo(c,h+d*p),r.lineTo(c-d,h),r.fill()};for(let c=46;c<t-20;c+=34)for(let h of[46,n-46])l(c,h,14,e[(c/34|0)%2?2:4]),l(c,h,6,e[1]);for(let c=80;c<n-60;c+=34)for(let h of[46,t-46])l(h,c,14,e[(c/34|0)%2?2:4]),l(h,c,6,e[1]);for(let c=0;c<5;c++)for(let h=0;h<9;h++){let d=112+h*(t-224)/8,u=108+c*(n-216)/4;l(d,u,20,e[(h+c)%2?3:4]),l(d,u,10,e[2])}for(let[c,h]of[[170,e[1]],[146,e[2]],[132,e[3]],[92,e[4]],[70,e[2]],[52,e[0]],[26,e[2]]])l(t/2,n/2,c,h,.95);for(let c=0;c<n;c+=2.5)r.globalAlpha=.1+a()*.1,r.fillStyle=a()<.5?"#000":"#fff",r.fillRect(0,c,t,1.2),s.y.fillStyle=`rgb(${[0,0,0].map(()=>90+c%5*22+a()*30|0)})`,s.y.fillRect(0,c,t,2.5);for(let c=0;c<9e3;c++)r.globalAlpha=.16,r.fillStyle=a()<.5?"#1a0a08":"#fff3d8",r.fillRect(a()*t,a()*n,2,3);return r.globalAlpha=1,s.mat({bump:3,rough:.98,x:{side:2}})}var Av=[["#8f1f24","#1a2350","#f0dfb8","#1f3f6e","#d2902f"],["#1d3a66","#5a1218","#ecd9ae","#a5342a","#cf9b3a"],["#b8461f","#2a1a1a","#f1e1bd","#1f5f58","#7c1c2a"],["#4a1730","#d2902f","#efdcb4","#22556a","#b3402a"]];async function wp(i,e,t){let n=new an;n.environment=e,n.environmentIntensity=.2,n.background=new $e("#14090c"),n.fog=new Ur("#2a1010",11,24);let s=t?bv.map(ae=>({k:ae,x:null,c:"#c98f3a"})):i.v.map(ae=>({k:ae.o.ob[0],nom:ae.o.ob[1],x:ae,c:(i.pig.find(Be=>Be.t==ae.o.g[0])||{c:"#9a7fb0"}).c})),r=s.length,a=()=>Rc(),o=ho(rs("#7a1f20","lo",10).mat({bump:2,rough:.92}),2,2),l=new Sn(512,512,"ceder","#5a3018");l.fill(["#5a3018","#6c3c20","#48250f"],{len:200,w:14,ang:()=>1.571,o:{j:9}});let c=l.mat({bump:1.5,rough:.5}),h=1.3,d=2.75,u=-.42,p=-1.35,g=Math.cos(u)*h,x=d+Math.sin(u)*h,m=new Jt;m.moveTo(-5,0),m.lineTo(-g+.12,0),m.lineTo(-g+.12,x),m.absarc(0,d,h,Math.PI-u,u,!0),m.lineTo(g-.12,0),m.lineTo(5,0),m.lineTo(5,7.5),m.lineTo(-5,7.5);let _=new on(m,{depth:.35,bevelEnabled:!1,curveSegments:60}),y=_.attributes.uv;for(let ae=0;ae<y.count;ae++)y.setXY(ae,y.getX(ae)*.35,y.getY(ae)*.35);n.add(Y(_,o,0,0,p));let v=21,b=ne("#ecdcb6",.75),T=ne("#a02a22",.7);for(let ae=0;ae<v;ae++){let Be=u+(Math.PI-2*u)*ae/v,N=u+(Math.PI-2*u)*(ae+1)/v-.012,vt=new Jt;vt.absarc(0,d,h-.02,Be,N,!1),vt.absarc(0,d,h+.42,N,Be,!0),n.add(Y(new on(vt,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.01,bevelSegments:1,curveSegments:6}),ae%2?b:T,0,0,p+.35))}let S=Y(new Qt(h+.47,.035,10,80,Math.PI-2*u),lt(),0,d,p+.42);S.rotation.z=u,n.add(S);let f=ho(a(),7,1.55);for(let ae of[-1,1]){let Be=Y(new nt(3.4,1.75),(ae>0,f),ae*(g+1.9),.875,p+.36);n.add(Be,Le(3.4,.07,.06,lt(),ae*(g+1.9),1.78,p+.38));for(let N of[0,.24]){let vt=ae*(g+.06+N);n.add(ht(.065,.07,1.75,ne("#e9ddc4",.35),vt,.98,p+.5),ht(.1,.11,.1,lt(),vt,.12,p+.5),ht(.13,.075,.22,lt(),vt,1.95,p+.5),Le(.27,.08,.27,b,vt,2.1,p+.5))}}n.add(Le(1.05,.12,.4,b,-(g+.2),2.2,p+.45),Le(1.05,.12,.4,b,g+.2,2.2,p+.45));let M=ho(Rc(["#a5342a","#17324f","#e8c878","#17324f","#1f6a63"]),11,.95);n.add(Y(new nt(10,.85),M,0,5.08,p+.37),Le(10,.07,.1,lt(),0,4.63,p+.4),Le(10,.07,.1,lt(),0,5.53,p+.4));for(let ae=-5;ae<=5;ae++)n.add(Le(.16,.2,7,c,ae*.72,6.15,1.6),Le(.05,.05,7,lt(),ae*.72,6.03,1.6));n.add(Le(10,.1,7,ne("#1d3a4a",.8),0,6.3,1.6));let C=ho(Rc(["#1b3f8c","#176f7d","#f1e6cb","#d39a2f","#7c1c2a"]),6,5);n.add(Y(new nt(6,5.2),C,0,2.6,-3.6),Y(new nt(6,3),ne("#3a1512",.95),0,0,-2.5));let E=1.5,I=1.5,U=2.95,P=-3.5,z=zt(256,256),L=z.getContext("2d"),V=L.createLinearGradient(0,0,0,256);V.addColorStop(0,"#ffd98a"),V.addColorStop(1,"#ff9a4a"),L.fillStyle=V,L.fillRect(0,0,256,256),["#d8301f","#1f8fb0","#f2b41f","#2f9d6b","#7a34c0"].forEach((ae,Be)=>{for(let N=0;N<5;N++)L.fillStyle=ae,L.globalAlpha=.78,L.beginPath(),L.arc(26+(Be+N)%5*51,26+N*51,19,0,7),L.fill()}),n.add(Y(new nt(E,I),new yn({map:Ot(z),toneMapped:!1}),0,U,P,0));for(let ae=0;ae<=10;ae++)n.add(Le(.035,I,.04,c,-E/2+ae*E/10,U,P+.05),Le(E,.035,.04,c,0,U-I/2+ae*I/10,P+.07));n.add(Le(E+.25,.13,.12,c,0,U+I/2+.04,P+.05),Le(E+.25,.13,.12,c,0,U-I/2-.04,P+.05),Le(.13,I,.12,c,-E/2-.06,U,P+.05),Le(.13,I,.12,c,E/2+.06,U,P+.05));let k=[[3.9,.3,1.1,1.25],[3.45,.86,1,.2],[2.5,1.42,.95,-.78]],O=[];for(let ae=0;ae<4;ae++)O.push(wv("r"+ae,Av[ae])),await bn();let B=await Promise.all(s.map(ae=>ae.x?sr(ae.x.o):null));k.forEach(([ae,Be,N,vt],je)=>{n.add(Le(ae-.12,Be,N-.05,c,0,Be/2,vt));let bt=Y(new nt(ae,N,1,1),O[je],0,Be+.012,vt);bt.rotation.x=-1.571;let ge=Y(new nt(ae,Math.min(.66,Be+0)),O[(je+1)%4],0,Be-Math.min(.66,Be)/2+.012,vt+N/2+.012);n.add(bt,ge);let ut=ne("#ecd9ae",.95);for(let Fe=0;Fe<44;Fe++)n.add(ht(.007,.004,.09,ut,-ae/2+.04+Fe*(ae-.08)/43,Math.max(.045,Be-.66-.03),vt+N/2+.02,5))});let W=Y(new nt(12,9),ho(Rc(["#7a3b2a","#2b1a18","#c9a877","#2b1a18","#8d4a30"]),9,7),0,0,1.5);W.rotation.x=-1.571,n.add(W);let H=Y(new nt(3.6,2.3),O[3],-.35,.012,3.3);H.rotation.set(-1.571,0,.12),n.add(H);let J=(ae,Be,N,vt,je,bt=1)=>{let ge=new tn(.34,28,20),ut=ge.attributes.position;for(let Ze=0;Ze<ut.count;Ze++){let R=ut.getX(Ze)/.34,w=ut.getY(Ze)/.34,X=oe=>Math.sign(oe)*Math.pow(Math.abs(oe),.5);ut.setXYZ(Ze,X(R)*.32,X(w)*.27,ut.getZ(Ze)*.55)}ge.computeVertexNormals();let Fe=Y(ge,ne(vt,.85),ae,Be,N);Fe.rotation.set(-.3,je,je*.5),Fe.scale.setScalar(bt),n.add(Fe);for(let[Ze,R]of[[1,1],[-1,1]]){let w=Dn(.035,lt(),0,0,0);w.position.set(Ze*.3,R*.25,0),Fe.add(w)}};J(-2.15,.35,.9,"#a5342a",.4,1.1),J(-2.2,.8,.65,"#d2902f",.7),J(2.15,.35,.85,"#1f5f7a",-.4,1.1),J(2.2,.82,.6,"#7c1c4a",-.6);let re=[];[[-1.72,4.1,.7,.95,"#ffb13d"],[1.78,3.75,.6,1,"#ff5a3a"],[1.18,4.75,.1,.6,"#ffd36b"],[-.95,3.55,-2.3,.5,"#35c7c0"],[.98,3.25,-2.3,.5,"#7fb0ff"]].forEach(([ae,Be,N,vt,je],bt)=>{let ge=new Ge,ut=new Ge;ge.position.set(ae,6.1,N);let Fe=6.1-Be;ge.add(ht(.009,.009,Fe,lt(),0,-Fe/2,0,6),ut),ut.position.y=-Fe-.3*vt,ut.scale.setScalar(vt);let Ze=new Vr(.24,1),R=Y(Ze,new Lt({color:je,emissive:je,emissiveIntensity:1.5,flatShading:!0,roughness:.3}),0,0,0,0);ut.add(R);let w=new zr(Ze),X=w.attributes.position;for(let se=0;se<X.count;se+=2){let Me=Nt().fromBufferAttribute(X,se),ye=Nt().fromBufferAttribute(X,se+1),Q=ht(.009,.009,Me.distanceTo(ye),lt(),0,0,0,5);Q.position.copy(Me).add(ye).multiplyScalar(.505),Q.quaternion.setFromUnitVectors(Nt(0,1,0),ye.clone().sub(Me).normalize()),Q.castShadow=!1,ut.add(Q)}ut.add(Y(new fn(.15,.2,10),lt(),0,.31,0,0),ht(.05,.09,.06,lt(),0,-.25,0),Dn(.035,lt(),0,-.31,0));let oe=new ri(je,bt<3?8:5,5.5,1.5);oe.position.set(0,-.35,.25),ut.add(oe),n.add(ge),re.push(ge)});let q=[],xe=[],le=t?10:r<=6?[Math.ceil(r/3),Math.ceil((r-Math.ceil(r/3))/2),0]:[Math.ceil(r*.38),Math.ceil(r*.35),0],we=t?[10,9,r-19]:[le[0],le[1],r-le[0]-le[1]],ce=0;we.forEach((ae,Be)=>{let[N,vt,je,bt]=k[Be],ge=(N-.35)/Math.max(ae,Be==2?1:2);for(let ut=0;ut<ae;ut++){let Fe=s[ce],Ze=ce++,R=nr(Fe.c),w=Au[Fe.k][1](R),X=new Ge,oe=new Ge,se=ae<3?[2.45,.98,1.5][Be]:Math.min((N-.8)/(ae-1),1.3),Me=(ut-(ae-1)/2)*se+(ae>2&&!t?[-.12,.2,-.1][Be]*se:0);w.updateMatrixWorld(!0);let ye=new Hn().setFromObject(w),Q=ye.getSize(Nt()),ie=Be==2?1:.95,be=Math.min(ie/Q.y,Math.min(ge,1.5)*.8/Q.x,1.05/Q.z);w.position.set(-(ye.min.x+ye.max.x)/2*be,-ye.min.y*be,-(ye.min.z+ye.max.z)/2*be),w.scale.setScalar(be),X.add(w);let ke=vt+.02,D=Math.min(.34,ge*.36);oe.position.set(Me,ke,bt-.06+(ut%2?.08:-.04));let ee=ht(D,D*1.08,.09,c,0,.045,0,8);if(oe.add(ee,ht(D*1.03,D*1.03,.02,lt(),0,.1,0,8)),X.position.y=.11,oe.add(X),xe.push(X),B[Ze]){let Ee=bs(Fe.x.o),Ie=Math.min(.62,ge*.6),it=Ie*Math.sqrt(Ee)*.9,ue=Ie/Math.sqrt(Ee)*.9,pt=ea(B[Ze],it,ue,"or"),We=ut%2?1:-1;pt.position.set(We*D*.95,ue/2+.1,-.36),pt.rotation.set(-.12,-We*.16,0),oe.add(pt),X.position.x=ee.position.x=-We*D*.35}let de=Math.min(.74,ge*.72),ve=Tv(Fe.nom||Fe.k,de);ve.position.set(ut%2?.05:-.05,0,je/2+.1-(bt-.06-bt)),ve.position.z=je/2-(oe.position.z-bt)+.05,ve.position.y=-.1,ve.rotation.z=(ut%2?1:-1)*.07,oe.add(ve),oe.userData={x:Fe.x,cap:(Fe.nom||Fe.k)+". "+(Fe.x?"Rapport\xE9 de \xAB "+i.short(Fe.x.o.t)+" \xBB.":""),w:Math.max(.9,Math.min(ge,1.3)),h:1.05},n.add(oe),q.push(oe)}});let Ue=130,Ke=new Float32Array(Ue*3),De=zn("dust");for(let ae=0;ae<Ue;ae++)Ke.set([(De()-.5)*4.4,.6+De()*4.4,-1+De()*4.5],ae*3);let Ye=new Bt;Ye.setAttribute("position",new Pn(Ke,3));let ot=new Vs(Ye,new ms({color:"#ffd79a",size:.022,transparent:!0,opacity:.65,depthWrite:!1,blending:ns}));n.add(ot),cn(n,"#ffe0ae",215,[-2.2,5.4,7.6],[0,1,.4],.24,1),cn(n,"#ff9a5a",34,[3.6,3.4,5],[.3,1.2,0],.6,1,0);let te=new ri("#ffb866",16,6,1.4);te.position.set(0,3,-2.6),n.add(te,new ln("#c99a86","#2a0e1c",.62));let he=null,fe=null,Se=0,me=Nt(),He=Nt(),Pe=Nt(),Ve=Nt();return{s:n,pick:q,tap(ae){return he=!ae||he==ae?null:ae,he&&(fe=this.z=he),he&&he.userData.x},cam(ae,Be,N,vt){if(Se+=((he?1:0)-Se)*Math.min(1,vt*3),me.set(N.x*1.9+Math.sin(Be*.3)*.4,2.9-N.y*.6,11.9-Math.min(1,Be*.17)),He.set(N.x*.3,1.95,-.4),fe){let je=fe.position;Pe.set(je.x+N.x*.5,je.y+.75,je.z+Math.max(fe.userData.w/.4,2.7)),Ve.set(je.x,je.y+.36,je.z),me.lerp(Pe,Se),He.lerp(Ve,Se)}ae.position.copy(me),ae.lookAt(He)},up(ae){xe.forEach((Be,N)=>{Be.rotation.y=Math.sin(ae*.5+N*1.7)*.45}),re.forEach((Be,N)=>{Be.rotation.z=Math.sin(ae*.7+N*1.4)*.03,Be.rotation.x=Math.cos(ae*.6+N)*.02}),ot.rotation.y=Math.sin(ae*.05)*.2,ot.position.y=Math.sin(ae*.2)*.1}}}var Cs=(...i)=>new F(...i),Eu="#d0261c",Pc="#17151a",Ap="#efe4c9",Ev="#c98b2e",Ic=(i,e,t,n,s,r,a="left")=>{i.font=`900 ${r}px Inter`;let o=Math.min(1,s/i.measureText(e).width);i.save(),i.translate(t,n),i.scale(o,1.12),i.textAlign=a,i.textBaseline="alphabetic",i.fillText(e,0,0),i.restore()};function Cv(i,e,t,n){let s=new Ge,r=i.distanceTo(e),a=Math.round(r/t/1.05),o=t*.075;for(let[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(Le(o*2,r,o*2,n,l*t/2,r/2,c*t/2));for(let l=0;l<=a;l++){let c=l*r/a;for(let h of[-1,1])s.add(Le(t,o*1.4,o*1.4,n,0,c,h*t/2));for(let h of[-1,1])s.add(Le(o*1.4,o*1.4,t,n,h*t/2,c,0));if(l<a){let h=Math.hypot(t,r/a),d=Math.atan2(t,r/a)*(l%2?1:-1);for(let u of[-1,1]){let p=Le(o*1.2,h,o*1.2,n,0,c+r/a/2,u*t/2);p.rotation.z=d,s.add(p)}}}return s.position.copy(i),s.quaternion.setFromUnitVectors(Cs(0,1,0),e.clone().sub(i).normalize()),s}function Ep(i,e,t,n){let s=new Jt;for(let a=0;a<e*4;a++){let o=a/(e*4)*6.2832,l=a%4<2?i:i*.82;a?s.lineTo(Math.cos(o)*l,Math.sin(o)*l):s.moveTo(Math.cos(o)*l,Math.sin(o)*l)}let r=new Wn;r.absarc(0,0,i*.34,0,6.2832,!0),s.holes.push(r);for(let a=0;a<5;a++){let o=a*1.2566,l=new Wn;l.absarc(Math.cos(o)*i*.57,Math.sin(o)*i*.57,i*.13,0,6.2832,!0),s.holes.push(l)}return Y(new on(s,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,curveSegments:20}),n)}async function Cp(i,e){let t=new an;t.environment=e,t.environmentIntensity=.42,t.background=new $e("#ddd0b2");let n=new Sn(1024,1024,"papier","#e6d9bb");n.fill(["#e6d9bb","#e2d4b4","#eadfc5"],{len:160,w:60,ang:()=>n.R()*3,n:240,o:{j:4,n:14}});for(let H=0;H<2600;H++)n.x.globalAlpha=.13,n.x.fillStyle=n.R()<.6?"#6b5535":"#fff",n.x.fillRect(n.R()*1024,n.R()*1024,1+n.R()*3,1);n.x.globalAlpha=1,t.add(Y(new nt(16,16),n.mat({bump:.6,rough:1}),0,2.5,-1.15)),await bn();let s=ne(Eu,.6),r=ne(Pc,.55),a=ne(Ap,.75),o=ne(Ev,.6),l=ne("#8d8a83",.7),c=(H,J,re,q,xe,le,we,ce)=>{let Ue=Le(H,J,re,q,xe,le,we);return Ue.rotation.z=ce,t.add(Ue),Ue},h=[],d=Y(new Tt(1.42,1.42,.07,80).rotateX(1.571),s,.72,3.42,-.8);t.add(d),h.push(c(5.6,.2,.06,r,-.1,2.5,-.62,.93),c(3.4,.07,.05,s,-1.05,3.3,-.55,.93),c(1.5,.5,.06,a,1.35,1.55,-.72,.93),c(.62,.62,.07,r,-1.72,4.55,-.6,.3),c(1.5,.09,.05,o,1.5,4.75,-.5,-.64),c(.95,.05,.05,r,-1.35,1.95,-.6,-.64),c(.34,.34,.06,o,1.86,2.5,-.5,.3));let u=Cs(-.5,-.1,-.05),p=Cs(1.72,4.72,-.05);t.add(Cv(u,p,.24,r));let g=Ep(.42,15,.12,s),x=Ep(.3,11,.12,r);g.position.set(-.36,.26,.1),x.position.set(.18,-.02,.1),t.add(g,x);let m=Y(new Tt(.13,.13,.1,28).rotateX(1.571),s,1.72,4.72,.14);t.add(m);let _=new Ge;_.add(Y(new Tt(.42,.09,.85,40,1,!0),ne(Eu,.45,{side:2}),0,.42,0),Y(new Qt(.42,.022,10,50).rotateX(1.571),r,0,.85,0),Y(new Tt(.09,.09,.14,20),r,0,-.05,0)),_.position.set(-1.72,2.55,.2),_.rotation.z=-.62,t.add(_);let y=[];for(let H=0;H<3;H++){let J=Y(new Qt(.42+H*.2,.022,8,40,1.15),H==1?s:r,-1.72,2.55,.2);J.rotation.z=.95-.575,J.scale.setScalar(1.9),y.push(J),t.add(J)}let v=i.wants.length,b=(H,J,re,q,xe)=>{t.add(Le(.36,J,.36,re,H,-.12+J/2,.55));let le=zt(300,260),we=le.getContext("2d");we.fillStyle=Pc,Ic(we,String(q),150,150,280,170,"center"),Ic(we,xe,150,235,280,58,"center"),t.add(Y(new nt(.62,.54),new yn({map:Ot(le),transparent:!0}),H,J+.2,.6,0))};b(-1.62,.62+Math.min(4,v)*.13,s,v,"PR\xC9VU"),b(-1.12,.05,r,0,"R\xC9ALIS\xC9");let T=i.wants.filter(H=>H.k>=0).slice(0,3),S=i.wants.filter(H=>H.k<0).slice(0,3),f=[],M=[],C=async(H,J)=>{let re=H.o,q=Math.max(.62,Math.min(1.5,bs(re))),xe=await sr(re),le=560,we=Math.round(le/q),ce=we+150,Ue=zt(le,ce),Ke=Ue.getContext("2d"),De=H.k>=0,Ye=xe.image;Ke.fillStyle=De?Ap:"#b9b2a2",Ke.fillRect(0,0,le,ce);let ot=Math.max((le-28)/Ye.width,(we-14)/Ye.height),te=(le-28)/ot,he=(we-14)/ot;if(Ke.filter=De?"none":"grayscale(1) contrast(.8)",Ke.drawImage(Ye,(Ye.width-te)/2,(Ye.height-he)/2,te,he,14,14,le-28,we-14),Ke.filter="none",!De){let He=Ke.getImageData(14,14,le-28,we-14),Pe=He.data;for(let Ve=0;Ve<Pe.length;Ve+=4){let ae=.3*Pe[Ve]+.59*Pe[Ve+1]+.11*Pe[Ve+2];Pe[Ve]=Pe[Ve+1]=Pe[Ve+2]=ae*.8+40}Ke.putImageData(He,14,14)}Ke.fillStyle=De?Eu:Pc,Ke.fillRect(0,ce-76,le,76),Ke.fillStyle=Pc,Ic(Ke,i.short(re.t).toUpperCase(),16,we+48,le-32,44),Ke.fillStyle="#fff8e6",Ic(Ke,De?H.k?"ENCORE "+H.k+(H.k>1?" JOURS":" JOUR"):"DERNIER JOUR":"TROP TARD",le/2,ce-18,le-40,56,"center");let fe=J*Math.sqrt(le/ce),Se=fe*ce/le,me=new Ge;if(me.add(Y(new Yt(fe,Se,.05),[r,r,r,r,new Lt({map:Ot(Ue),roughness:.7}),r])),!De)for(let He of[-1,1]){let Pe=Le(Math.hypot(fe,Se)*.92,.05,.03,s,0,.06,.045);Pe.rotation.z=He*Math.atan2(Se,fe),me.add(Pe)}return me.userData={x:{o:re},w:fe,h:Se,cap:i.short(re.t)+", "+re.l.split(/ – | \(/)[0].trim()+". "+(De?"Jusqu\u2019au "+i.day(re.b)+".":"Ferm\xE9e le "+i.day(re.b)+".")},f.push(me),me},E=[[1.5,T.length>1?.86:1.4],[.62,.3],[.1,.4]],I=T.length>1?1.22:1.62;for(let H=0;H<T.length;H++){let J=await C(T[H],I-H*.12),[re,q]=T.length==1?[1.1,1.1]:E[H],xe=u.y+(re-u.x)*(p.y-u.y)/(p.x-u.x),le=new Ge;le.position.set(re,xe,.32+H*.12);let we=H==0?q:q-.22;le.add(Y(new Tt(.012,.012,we,6),r,0,-we/2,0),Y(new Qt(.055,.016,8,20),s,0,-we-.03,0)),J.position.y=-we-.08-J.userData.h/2,le.add(J),le.userData.i=H,t.add(le),M.push(le),await bn()}for(let H=0;H<S.length;H++){let J=await C(S[H],1),re=[1.66,.86,1.25][H],q=[-.2,.14,.5][H];J.position.set(re,.12+(H==2?.4:0),.62+H*.1),J.rotation.set(-.12,-.1,q),t.add(J),await bn()}let U=new vs("#fff4e0",2.7);U.position.set(-4,8,7.5),U.castShadow=!0,U.shadow.mapSize.set(1536,1536),Object.assign(U.shadow.camera,{left:-5,right:5,top:6,bottom:-5,near:.5,far:24}),U.shadow.bias=-8e-4,U.shadow.normalBias=.02,U.shadow.radius=4,U.target.position.set(0,2,0),t.add(U,U.target,new ln("#ffffff","#d8b98a",1.15));let P=null,z=null,L=0,V=Cs(),k=Cs(),O=Cs(),B=Cs(),W=Cs();return{s:t,pick:f,tap(H){return P=!H||P==H?null:H,P&&(z=P),P&&P.userData.x},cam(H,J,re,q){L+=((P?1:0)-L)*Math.min(1,q*3.2),V.set(re.x*3+Math.sin(J*.32)*.7,2-re.y*.8,11.7-Math.min(.8,J*.16)),k.set(0,1.82,0),z&&(z.getWorldPosition(W),O.set(W.x+re.x*.5,W.y,W.z+Math.max(z.userData.w/.36,z.userData.h/.5)),B.copy(W),V.lerp(O,L),k.lerp(B,L)),H.position.copy(V),H.lookAt(k)},up(H){g.rotation.z=H*.35,x.rotation.z=-H*.55,m.rotation.z=-H,M.forEach((J,re)=>{J.rotation.z=Math.sin(H*1.1+re*1.8)*.045,J.children[2].rotation.y=Math.sin(H*.6+re)*.16,J.position.y+=0}),y.forEach((J,re)=>{let q=(H*.6+re/3)%1;J.scale.setScalar(1.7+q*.9),J.visible=q<.86}),h.forEach((J,re)=>{J.position.z+=Math.sin(H*.7+re)*4e-4})}}}var ki=800,Vi=1320,qt="#2b1822",Tn="#d9a53a",Lc=6.2832,Rp=i=>{if(!i)return"0";let e="";for(let[t,n]of[[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])for(;i>=t;)e+=n,i-=t;return e},Rs=class{constructor(){this.c=zt(ki,Vi),this.x=this.c.getContext("2d"),this.x.lineJoin=this.x.lineCap="round"}f(e,t,n=7,s=qt){let r=this.x;return r.beginPath(),t(r),e&&(r.fillStyle=e,r.fill()),n&&(r.strokeStyle=s,r.lineWidth=n,r.stroke()),this}c1(e,t,n,s,r=7,a){return this.f(s,o=>o.arc(e,t,n,0,7),r,a)}el(e,t,n,s,r,a=7,o=0){return this.f(r,l=>l.ellipse(e,t,n,s,o,0,7),a)}l(e,t=qt,n=7){return this.f(null,s=>{s.moveTo(...e[0]);for(let r=1;r+1<e.length;r+=2)s.quadraticCurveTo(...e[r],...e[r+1])},n,t)}},Rv=(i,e)=>{let t=i.x.createLinearGradient(0,150,0,1130);return e.forEach(n=>t.addColorStop(...n)),t},Pp=(i,e,t,n,s,r=1)=>{let a=[[e,1180],[e+t*150*r,1040],[e+t*40*r,900],[e-t*60*r,780],[e+t*30*r,660]];i.l(a,qt,20).l(a,n,10);for(let[o,l,c]of[[70,1050,.7],[95,960,-.5],[20,820,.9],[-5,740,-.8]])i.el(e+t*o*r,l,46*r,17*r,n,5,t*c);for(let[o,l,c]of[[30,650,46],[105,905,34]]){let h=e+t*o*r;for(let d=0;d<6;d++){let u=d/6*Lc;i.el(h+Math.cos(u)*c*.62,l+Math.sin(u)*c*.62,c*.5,c*.3,s,4,u)}i.c1(h,l,c*.27,Tn,4)}},Pv=(i,e,t,n,s=28)=>{let r=i.x;for(let a=0;a<s;a++){let o=a/s*Lc;r.beginPath(),r.moveTo(e,t),r.lineTo(e+Math.cos(o-.055)*1200,t+Math.sin(o-.055)*1200),r.lineTo(e+Math.cos(o+.055)*1200,t+Math.sin(o+.055)*1200),r.fillStyle=n,r.fill()}},Ip={fantome:{p:["#27304f","#8a86a8","rgba(255,245,220,.10)","#5c7a78","#d8d3e2"],y:430,mid:i=>{i.f("#c58f3a",e=>e.rect(170,330,460,620),9).f("#3a3658",e=>e.rect(215,375,370,530),7);for(let e=0;e<3;e++)i.l([[250,820-e*130],[400,790-e*130],[550,820-e*130]],"rgba(255,255,255,.14)",5)},sub:i=>{i.f("#fbf7ec",e=>{e.moveTo(250,1030),e.bezierCurveTo(250,760,270,430,400,425),e.bezierCurveTo(535,430,550,760,560,1030),e.quadraticCurveTo(520,985,485,1030),e.quadraticCurveTo(445,985,405,1032),e.quadraticCurveTo(365,985,325,1030),e.quadraticCurveTo(290,985,250,1030)},9).el(352,600,20,32,qt,0).el(452,600,20,32,qt,0).el(402,680,15,20,qt,0).l([[300,760],[320,880],[305,980]],"#cfc6b2",6).l([[495,760],[485,880],[500,980]],"#cfc6b2",6).el(318,660,24,13,"#f0b9b0",0).el(486,660,24,13,"#f0b9b0",0),i.f("#d9a53a",e=>e.rect(545,760,30,105),6).f("#ffcf5a",e=>{e.moveTo(560,750),e.quadraticCurveTo(528,715,560,672),e.quadraticCurveTo(592,715,560,750)},6)}},unique:{p:["#7c2438","#e8a35a","rgba(255,232,160,.34)","#3f6b57","#f6d9c4"],y:560,mid:i=>{i.f("#e9d9b8",e=>e.rect(265,890,270,200),9).f("#f6ead0",e=>e.rect(235,850,330,50),9).f("#cdb88e",e=>e.rect(300,935,200,110),5),i.x.font="700 58px Fraunces",i.x.textAlign="center",i.x.fillStyle=qt,i.x.fillText("1 / 1",400,1010)},sub:i=>{i.f("#ffe9a8",e=>{e.moveTo(400,820),e.lineTo(205,560),e.lineTo(290,430),e.lineTo(510,430),e.lineTo(595,560)},10).f("#fff8df",e=>{e.moveTo(400,820),e.lineTo(320,560),e.lineTo(365,430),e.lineTo(435,430),e.lineTo(480,560)},6).f("#f3c04e",e=>{e.moveTo(205,560),e.lineTo(290,430),e.lineTo(320,560)},6).f("#e09a35",e=>{e.moveTo(595,560),e.lineTo(510,430),e.lineTo(480,560)},6).f("#e9b04a",e=>{e.moveTo(205,560),e.lineTo(320,560),e.lineTo(400,820)},6).f("#c9822c",e=>{e.moveTo(595,560),e.lineTo(480,560),e.lineTo(400,820)},6);for(let[e,t,n]of[[190,400,26],[620,420,32],[560,300,20],[260,300,18]])i.f("#fff8df",s=>{for(let r=0;r<8;r++){let a=r/8*Lc,o=r%2?n*.3:n;s.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}s.closePath()},4)}},periode:{pig:1,y:560,mid:(i,e)=>{for(let t=0;t<5;t++){let n=3.14*(1.12+t*.19),s=400+Math.cos(n)*285,r=640+Math.sin(n)*330,a=(t-2)/2.2;i.c1(s,r,46,qt,6),i.f("#fff3d2",o=>{o.arc(s,r,44,-1.571,1.571,a>0),o.ellipse(s,r,Math.abs(44*(1-Math.abs(a)*1.1))+1,44,0,1.571,-1.571,a>0)},0)}for(let t=0;t<4;t++)i.f(en(e,t%2?"#ffffff":"#101030",.18+t*.05),n=>{n.moveTo(0,930+t*62);for(let s=0;s<=8;s++)n.quadraticCurveTo(s*100+50,(s%2?970:885)+t*62,s*100+100,930+t*62);n.lineTo(800,1320),n.lineTo(0,1320)},7)},sub:(i,e)=>{i.c1(400,680,205,"#fff3d2",10),i.f(en(e,"#ffffff",.1),t=>{t.moveTo(400,475),t.bezierCurveTo(300,560,318,610,345,640),t.quadraticCurveTo(300,690,292,712),t.quadraticCurveTo(330,722,328,742),t.quadraticCurveTo(312,760,332,776),t.quadraticCurveTo(318,800,346,818),t.quadraticCurveTo(350,860,400,885),t.arc(400,680,205,1.571,-1.571,!0)},9),i.f(null,t=>{t.moveTo(372,655),t.quadraticCurveTo(405,640,436,662)},8).l([[380,668],[405,682],[428,668]],qt,6),i.el(470,760,34,20,en(e,"#e8578a",.4),0)}},gardien:{p:["#142a3f","#3f6f7a","rgba(255,220,140,.16)","#6b7a3a","#e8b04a"],y:560,mid:i=>{for(let e of[-1,1]){let t=i.x;t.save(),t.translate(400,850),t.rotate(e*.72),i.f(Tn,n=>n.rect(-17,-330,34,560),8).c1(0,-385,70,Tn,8).c1(0,-385,34,"#24485a",7).f(Tn,n=>{n.rect(17,150,68,30),n.rect(17,200,52,30)},7),t.restore()}},sub:i=>{i.f("#8a5a34",e=>{e.moveTo(270,520),e.bezierCurveTo(200,800,250,1010,400,1030),e.bezierCurveTo(550,1010,600,800,530,520),e.quadraticCurveTo(400,440,270,520)},10).f("#d9b27a",e=>e.ellipse(400,850,105,150,0,0,7),7);for(let e=0;e<4;e++)for(let t=0;t<4-(e>2);t++)i.l([[322+t*48+e%2*18,770+e*52],[340+t*48+e%2*18,795+e*52],[358+t*48+e%2*18,770+e*52]],"#8a5a34",6);for(let e of[-1,1])i.f("#6d4426",t=>{t.moveTo(400+e*135,640),t.bezierCurveTo(400+e*235,760,400+e*200,930,400+e*120,980),t.quadraticCurveTo(400+e*150,800,400+e*135,640)},9).c1(400+e*68,610,66,"#fff3d2",9).c1(400+e*62,612,30,qt,0).c1(400+e*54,600,9,"#fff",0);i.f(Tn,e=>{e.moveTo(375,655),e.lineTo(425,655),e.lineTo(400,715)},7).f("#1f2670",e=>{e.moveTo(255,520),e.lineTo(275,395),e.quadraticCurveTo(400,350,525,395),e.lineTo(545,520),e.quadraticCurveTo(400,470,255,520)},9).f(Tn,e=>{e.moveTo(258,512),e.quadraticCurveTo(400,462,542,512),e.lineTo(546,545),e.quadraticCurveTo(400,495,254,545)},7).f(qt,e=>{e.moveTo(262,548),e.quadraticCurveTo(400,500,538,548),e.quadraticCurveTo(400,585,262,548)},6).c1(400,430,24,Tn,6)}},cariatide:{p:["#2f6f78","#f2cf96","rgba(255,250,225,.26)","#4f7a3f","#e8785a"],y:470,mid:i=>{i.f("#efe2c4",e=>e.rect(0,230,800,95),9);for(let e=0;e<9;e++)i.f("#d9c497",t=>t.rect(18+e*90,250,55,55),5)},sub:i=>{i.f("#f6ecd4",e=>{e.moveTo(300,1120),e.lineTo(320,760),e.quadraticCurveTo(400,720,480,760),e.lineTo(500,1120)},10);for(let e=-2;e<3;e++)i.l([[400+e*30,1115],[400+e*30,940],[400+e*27,765]],"#c9b385",8);i.f("#f6ecd4",e=>{e.moveTo(360,740),e.lineTo(365,650),e.lineTo(435,650),e.lineTo(440,740),e.quadraticCurveTo(400,770,360,740)},8).f("#b5532f",e=>{e.moveTo(270,600),e.bezierCurveTo(240,420,340,380,400,382),e.bezierCurveTo(470,380,560,420,530,600),e.bezierCurveTo(560,720,500,740,490,690),e.lineTo(310,690),e.bezierCurveTo(300,740,240,720,270,600)},10).f("#fbe3c8",e=>{e.moveTo(318,520),e.bezierCurveTo(330,450,470,450,482,520),e.bezierCurveTo(488,620,450,680,400,690),e.bezierCurveTo(350,680,312,620,318,520)},8);for(let e of[-1,1])i.l([[400+e*28,560],[400+e*48,546],[400+e*66,562]],qt,7).l([[400+e*26,528],[400+e*46,512],[400+e*70,526]],qt,5).el(400+e*52,610,20,11,"#f0a890",0);i.l([[402,560],[388,600],[404,612]],qt,5).f("#c7402f",e=>{e.moveTo(376,640),e.quadraticCurveTo(400,626,424,640),e.quadraticCurveTo(400,662,376,640)},4).f("#efe2c4",e=>{e.moveTo(230,325),e.lineTo(570,325),e.lineTo(520,400),e.quadraticCurveTo(400,372,280,400)},9)}},tour:{p:["#3f7fa6","#fbe0a6","rgba(255,255,255,.28)","#4f7a5a","#f4a261"],y:470,mid:i=>{i.f("#8fb58a",e=>{e.moveTo(0,960),e.quadraticCurveTo(200,820,430,940),e.quadraticCurveTo(620,1010,800,880),e.lineTo(800,1320),e.lineTo(0,1320)},8).f("#5f8f6a",e=>{e.moveTo(0,1060),e.quadraticCurveTo(260,960,480,1050),e.quadraticCurveTo(650,1110,800,1010),e.lineTo(800,1320),e.lineTo(0,1320)},8);for(let[e,t,n]of[[150,420,1],[650,560,.8],[640,310,.7]])i.f("#fff8e6",s=>{s.arc(e-46*n,t,34*n,1.571,4.7),s.arc(e,t-22*n,44*n,3.6,6),s.arc(e+50*n,t,34*n,-1.571,1.571),s.closePath()},6)},sub:i=>{for(let e=0;e<6;e++)i.f(["#c7402f","#fbe9c4"][e%2],t=>{let n=-200+e*66.6,s=n+66.6;t.moveTo(400,330),t.bezierCurveTo(400+n*1.35,340,400+n*1.2,620,400+n*.32,730),t.lineTo(400+s*.32,730),t.bezierCurveTo(400+s*1.2,620,400+s*1.35,340,400,330)},7);i.l([[340,735],[338,790],[345,850]],qt,6).l([[460,735],[462,790],[455,850]],qt,6).f("#c39a5a",e=>e.rect(320,850,160,130),9),i.l([[320,892],[400,892],[480,892]],qt,6).l([[320,936],[400,936],[480,936]],qt,6),i.x.font="800 34px Inter",i.x.textAlign="center",i.x.fillStyle="#a02018",i.x.fillText("FRAGILE",400,925)}},libre:{p:["#d8603f","#fbd58a","rgba(255,246,205,.4)","#3f6b57","#fbe9f0"],y:600,mid:i=>{i.c1(400,600,150,"#ffe08a",9).f("#7fa35f",e=>{e.moveTo(0,820),e.quadraticCurveTo(220,690,420,790),e.quadraticCurveTo(620,870,800,740),e.lineTo(800,1320),e.lineTo(0,1320)},9)},sub:i=>{i.f("#5a8a55",t=>{t.moveTo(0,930),t.quadraticCurveTo(250,840,800,950),t.lineTo(800,1320),t.lineTo(0,1320)},9).f("#f6e3b8",t=>{t.moveTo(250,1320),t.bezierCurveTo(330,1120,620,1110,520,1e3),t.bezierCurveTo(440,930,330,920,392,826),t.lineTo(418,828),t.bezierCurveTo(400,910,610,910,650,1010),t.bezierCurveTo(690,1130,520,1160,500,1320)},9);let e=(t,n,s)=>i.f(n,r=>{r.moveTo(400,500),r.bezierCurveTo(400+t*70*s,340,400+t*240*s,350,400+t*205*s,470),r.bezierCurveTo(400+t*190*s,540,400+t*60*s,530,400,510)},9).f(n,r=>{r.moveTo(400,512),r.bezierCurveTo(400+t*150*s,520,400+t*170*s,650,400+t*95*s,640),r.bezierCurveTo(400+t*40*s,630,400+t*15*s,570,400,512)},9).c1(400+t*150*s,440,24,"#fff3d2",6).c1(400+t*105*s,590,15,"#fff3d2",5);e(-1,"#27408c",1),e(1,"#27408c",1),i.el(400,525,13,72,qt,0).l([[396,460],[370,400],[345,395]],qt,6).l([[404,460],[430,400],[455,395]],qt,6)}}},ta=(i,e,t={})=>{let n=Ot(i.c),s=new Lt({map:n,roughness:.72,alphaTest:.5,side:2,...t}),r=Y(new nt(2,3.3),s,0,0,e);return r.customDepthMaterial=new ts({depthPacking:Zr,map:n,alphaTest:.5}),r},or=(i,e,t,n,s,r)=>{i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()},Lp=()=>{let i=new Rs,e=i.x;i.f("#1f2670",t=>or(t,0,0,ki,Vi,46),0).f(null,t=>or(t,34,34,ki-68,Vi-68,30),10,Tn).f(null,t=>or(t,58,58,ki-116,Vi-116,22),4,Tn),e.save(),e.beginPath(),or(e,64,64,ki-128,Vi-128,20),e.clip();for(let t=0;t<12;t++)for(let n=0;n<8;n++){let s=60+n*110+t%2*55,r=80+t*110;i.f(null,a=>{a.moveTo(s,r-34),a.quadraticCurveTo(s+34,r,s,r+34),a.quadraticCurveTo(s-34,r,s,r-34)},4,"rgba(217,165,58,.55)")}return e.restore(),i.c1(400,660,205,"#1f2670",10,Tn).c1(400,660,150,null,8,"#f3e9dc").c1(400,660,72,"#e8604a",0).f("#f0b429",t=>{t.moveTo(225,860),t.lineTo(300,725),t.lineTo(375,860),t.closePath()},0).l([[215,770],[400,650],[590,540]],"#f3e9dc",8).f("#5fa8d3",t=>t.rect(530,505,48,48),0),i};async function Dp(i,e){let t=new an;t.environment=e,t.environmentIntensity=.4,t.background=new $e("#0f2629");let n=Ip[i.arch.k]||Ip.libre,s=i.pig[0]?nr(i.pig[0].c):"#3f7fa6",r=n.pig?[en(s,"#0d0d28",.55),en(s,"#ffffff",.35),"rgba(255,255,255,.13)",en(s,"#0d0d28",.3),"#fff3d2"]:n.p,a=new Ge;t.add(a);let o=new nt(14,10,160,1),l=o.attributes.position;for(let O=0;O<l.count;O++){let B=l.getX(O);l.setZ(O,Math.sin(B*4.2)*.16+Math.sin(B*9.1+1)*.05)}o.computeVertexNormals(),t.add(Y(o,ne("#17474a",.85),0,0,-2.1));let c=zt(1024,732),h=c.getContext("2d"),d=zn("etoiles");h.fillStyle=Tn;for(let O=0;O<70;O++){let B=d()*1024,W=d()*732,H=3+d()*7;h.beginPath();for(let J=0;J<8;J++){let re=J/8*Lc,q=J%2?H*.35:H;h.lineTo(B+Math.cos(re)*q,W+Math.sin(re)*q)}h.fill()}t.add(Y(new nt(14,10),new Lt({map:Ot(c),transparent:!0,metalness:.8,roughness:.35}),0,0,-1.86,0)),await bn();let u=.34,p=new Rs;p.x.fillStyle=Rv(p,[[0,r[0]],[1,r[1]]]),p.x.fillRect(0,0,ki,Vi),Pv(p,400,n.y,r[2]);let g=ta(Lp(),-u/2-.015,{metalness:.25,roughness:.45,alphaTest:.4});g.rotation.y=Math.PI,a.add(g,ta(p,-u/2+.01));let x=new Rs;n.mid(x,s),a.add(ta(x,-u/2+.1)),await bn();let m=new Rs;n.sub(m,s),a.add(ta(m,-u/2+.2));let _=new Rs;Pp(_,75,1,r[3],r[4]),Pp(_,725,-1,r[3],r[4]),a.add(ta(_,-u/2+.29)),await bn();let y=new Rs,v=y.x;y.f("#f4e6c6",O=>or(O,0,0,ki,Vi,46),0);for(let O=0;O<900;O++)v.globalAlpha=.06,v.fillStyle=d()<.5?"#8a6a3a":"#fff",v.fillRect(d()*ki,d()*Vi,2+d()*5,1.5);v.globalAlpha=1;let b=O=>{O.moveTo(82,1105),O.lineTo(82,430),O.bezierCurveTo(82,230,230,150,400,150),O.bezierCurveTo(570,150,718,230,718,430),O.lineTo(718,1105),O.closePath()};v.save(),v.globalCompositeOperation="destination-out",v.beginPath(),b(v),v.fill(),v.restore(),y.f(null,b,18,Tn).f(null,b,5,qt).f(null,O=>or(O,26,26,ki-52,Vi-52,28),9,Tn).f(null,O=>or(O,42,42,ki-84,Vi-84,20),3,qt);for(let O of[-1,1]){let B=W=>400+O*W;y.l([[B(330),380],[B(345),150],[B(180),118],[B(110),105],[B(90),70]],Tn,9).l([[B(300),250],[B(330),130],[B(250),88]],Tn,6).el(B(300),120,34,14,r[3],4,O*.7).c1(B(332),92,20,r[4],4).el(B(330),205,30,12,r[3],4,O*1.3)}y.f("#fbf2da",O=>O.ellipse(400,92,82,58,0,0,7),7).f(null,O=>O.ellipse(400,92,70,47,0,0,7),4,Tn),v.textAlign="center",v.textBaseline="middle",v.fillStyle=qt;let T=72;do v.font=`700 ${T-=2}px Fraunces`;while(v.measureText(Rp(i.n)).width>118);v.fillText(Rp(i.n),400,96),y.f(r[3],O=>{O.moveTo(70,1150),O.quadraticCurveTo(400,1105,730,1150),O.lineTo(730,1262),O.quadraticCurveTo(400,1222,70,1262),O.closePath()},8).f(null,O=>{O.moveTo(88,1164),O.quadraticCurveTo(400,1122,712,1164),O.lineTo(712,1246),O.quadraticCurveTo(400,1206,88,1246),O.closePath()},4,Tn),v.fillStyle=Cc(r[3])>150?qt:"#fff6dc",T=74;do v.font=`700 ${T-=2}px Fraunces`;while(v.measureText(i.arch.t).width>560);v.fillText(i.arch.t,400,1186),a.add(ta(y,u/2,{roughness:.6}));let S=lt();for(let O of[-1,1])a.add(Le(.03,3.12,u,S,O*.99,0,0));for(let O of[-1,1])a.add(Le(1.88,.03,u,S,0,O*1.64,0));let f=Lp(),M=Ot(f.c),C=new Ge;for(let O=0;O<7;O++){let B=(O-3)*.24,W=Y(new nt(1.35,2.23),new Lt({map:M,alphaTest:.4,roughness:.5,side:2}),Math.sin(B)*2,-2.55+Math.cos(B)*2,-1.35+O*.025);W.rotation.z=-B,W.customDepthMaterial=new ts({depthPacking:Zr,map:M,alphaTest:.4}),C.add(W)}t.add(C);let E=Y(new Tt(4.4,4.4,.2,60),ne("#4a1626",.85),0,-2.42,.3);t.add(E,Y(new Qt(4.4,.05,10,90).rotateX(1.571),S,0,-2.33,.3));let I=[];for(let[O,B,W]of[[-1.62,1.05,1.25],[1.66,.75,1.55],[1.28,1.55,.9]]){let H=Es.bougie();H.position.set(O,-2.32,B),H.scale.setScalar(W),t.add(H);let J=new ri("#ffb45a",7*W,6,1.5);J.position.set(O,-2.32+.95*W,B+.1),t.add(J),I.push([J,7*W])}let U=70,P=new Float32Array(U*3);for(let O=0;O<U;O++)P.set([(d()-.5)*5,(d()-.5)*5,-1+d()*3],O*3);let z=new Bt;z.setAttribute("position",new Pn(P,3));let L=new Vs(z,new ms({color:"#ffd98a",size:.028,transparent:!0,opacity:.7,depthWrite:!1,blending:ns}));t.add(L),cn(t,"#fff0d2",150,[-2.6,3.8,5.6],[0,0,0],.42,.9),cn(t,"#ffc98a",34,[3,1,5],[0,0,0],.6,1,0),t.add(new ln("#cfe6e0","#4a1a1a",.7));let V=0,k=1;return{s:t,pick:[a],carte:a,tap(){return k=k?0:1,null},cam(O,B,W){O.position.set(W.x*.8,.15-W.y*.5,8.3),O.lookAt(0,-.12,0)},up(O,B,W){O>1&&(V+=(k-V)*Math.min(1,B*3.4));let H=V;a.rotation.y=Math.PI*(1-H)+Math.sin(O*.6)*.2*H+W.x*.55,a.rotation.x=-W.y*.3+Math.sin(O*.45)*.035,a.position.set(0,.18+Math.sin(O*.8)*.045,.25+Math.sin(Math.PI*Math.min(1,Math.max(0,H)))*.7),a.scale.setScalar(.98),L.position.y=O*.06%1-.5,I.forEach(([J,re],q)=>J.intensity=re*(1+Math.sin(O*9+q*2)*.06+Math.sin(O*23+q)*.04))}}}var Ut=i=>document.getElementById(i),zp=/[?&]apercu\b/.test(location.search),Uc=new Date().toLocaleDateString("sv");!zp&&(Uc<"2026-12-31"||Uc>"2027-01-15")&&location.replace("../");var dr=await(await fetch("expos.json?v=ee0e956d")).json(),Gp=matchMedia("(prefers-reduced-motion:reduce)").matches,ls=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Iv=864e5,Du=i=>Date.parse(i+"T12:00:00Z"),Lv=(i,e)=>Math.round((Du(e)-Du(i))/Iv),Np=new Date().toLocaleDateString("sv"),sa=(i,e,t)=>i>1?t||e+"s":e,aa=i=>{if(i.length<=32)return i;let e=i.split(/\. | : | – | - |, | \(|: /)[0];return e.length>=6&&e.length<=44?e:i.slice(0,38).replace(/\s\S*$/,"")+"\u2026"},Dc={Photographie:["Gris argentique","#6f7480"],"Art contemporain":["Blanc cube","#e6d9bd"],"Installation(s)":["Orange attention \xE0 la marche","#ec7a2c"],"Art moderne de transition":["Ocre h\xE9sitant","#c98f3a"],"Art moderne d'avant-garde":["Rouge manifeste","#d8432e"],"Impressionnisme et \xE9volutions":["Bleu nymph\xE9a","#5f97d8"],"R\xE9alisme et naturalisme":["Terre de labour","#8a5a3c"],"Romantisme et symbolisme":["Gris temp\xEAte","#4d6377"],"Baroque et rococo":["Or, encore de l\u2019or","#d9a520"],"Classicismes europ\xE9ens":["Marbre s\xE9v\xE8re","#b9b09c"],"Arts de la Renaissance":["Bleu madone","#2b4fa8"],"Histoire contemporaine (XIX-XXIe s.)":["S\xE9pia d\u2019archives","#a07a55"],"Histoire moderne (XVI-XVIIIe s.)":["Poudre de perruque","#dc9fa0"],"Arts et histoire du Moyen-\xE2ge":["Vert dragon","#2f7d5b"],"Arts et cultures d'Asie et d'Extr\xEAme-Orient":["Rouge laque","#b3261e"],"Arts et cultures d'Asie centrale":["Bleu Samarcande","#1c7fa6"],"Arts et cultures du Maghreb, du Moyen-Orient et de l'Islam":["Turquoise zellige","#1f9a95"],"Arts et cultures d'Afrique":["Indigo profond","#343a8f"],"Arts et civilisations pr\xE9colombiens":["Vert jade","#4c9a77"],"Arts et cultures primitives et indig\xE8nes":["Terre rouge","#a8472b"],"Arts et histoire antique":["Terre cuite","#cc6b42"],Mode:["Rose premier rang","#e8578a"],"Arts d\xE9coratifs":["Laiton 1925","#b98b2e"],"Architecture et urbanisme":["Gris b\xE9ton assum\xE9","#8d8f8c"],"Sciences et techniques":["Vert \xE9prouvette","#5aa66b"],Cin\u00E9ma:["Noir salle obscure","#3a3150"],Musique:["Cuivre d\u2019orchestre","#c0712f"],"Th\xE9\xE2tre, litt\xE9rature et fantastique":["Encre de nuit","#27308c"],"Bande dessin\xE9e":["Jaune phylact\xE8re","#f0b429"],"Street art":["Rose bombe","#ea4f86"],Sports:["Vert pelouse","#4f9d4a"],Transverse:["Bleu touche-\xE0-tout","#5fa8d3"],"Autres et inclassables":["Couleur sans nom","#9a7fb0"],\u00C9v\u00E8nement:["Jaune projecteur","#f6c83e"]},Dv={"Installation(s)":"Installations","Art moderne de transition":"Art moderne","Art moderne d'avant-garde":"Avant-gardes","Impressionnisme et \xE9volutions":"Impressionnisme","R\xE9alisme et naturalisme":"R\xE9alisme","Romantisme et symbolisme":"Romantisme","Baroque et rococo":"Baroque","Classicismes europ\xE9ens":"Classicisme","Arts de la Renaissance":"Renaissance","Histoire contemporaine (XIX-XXIe s.)":"Histoire contemporaine","Histoire moderne (XVI-XVIIIe s.)":"Histoire moderne","Arts et histoire du Moyen-\xE2ge":"Moyen \xC2ge","Arts et cultures d'Asie et d'Extr\xEAme-Orient":"Asie","Arts et cultures d'Asie centrale":"Asie centrale","Arts et cultures du Maghreb, du Moyen-Orient et de l'Islam":"Maghreb et Moyen-Orient","Arts et cultures d'Afrique":"Afrique","Arts et civilisations pr\xE9colombiens":"Pr\xE9colombien","Arts et cultures primitives et indig\xE8nes":"Peuples autochtones","Arts et histoire antique":"Antiquit\xE9","Architecture et urbanisme":"Architecture","Sciences et techniques":"Sciences","Th\xE9\xE2tre, litt\xE9rature et fantastique":"Litt\xE9rature et th\xE9\xE2tre",Transverse:"Inclassable (assum\xE9)","Autres et inclassables":"Inclassable"},Nu=[["Aimable","Le vestiaire \xE9tait tr\xE8s bien tenu."],["P\xE9dant","Le propos se cherche. Moi, je cherchais la sortie."],["Dramatique","J\u2019ai vieilli entre la salle 2 et la salle 3."],["Pratique","Il y avait des bancs. C\u2019est d\xE9j\xE0 \xE7a."],["Na\xEFf","Ah, c\u2019\xE9tait \xE7a, l\u2019exposition ?"],["Lyrique","\xD4 boutique ! \xD4 lumi\xE8re ! \xD4 porte automatique !"],["Pr\xE9venant","Ne r\xE9veillez pas le gardien, il a choisi le bon camp."]],kn={n:"",v:[],w:[],me:1},Cu=null,hr=kn,Rt,Xi=[],wn=0,xt=null,na=0,Nv=i=>{let e=Math.floor(i/60),t=i%60;return(e?e+" h":"")+(t?e?" "+String(t).padStart(2,"0"):t+" min":"")};function Uv(){let i=hr.v,e=i.length,t=h=>{let d={};return i.forEach(u=>{let p=h(u.o);d[p]=(d[p]||0)+1}),Object.entries(d).sort((u,p)=>p[1]-u[1])},n=t(h=>h.g[0]),s=t(h=>h.l.split(/[-–(]/)[0].replace(/ Valéry.*/,"").trim()),r=t(h=>h.v).filter(h=>h[0]!="France"),a=n.map(([h,d])=>({t:h,k:d,gs:Dv[h]||h,x:i.filter(u=>u.o.g[0]==h).map(u=>u.o),name:(Dc[h]||Dc["Autres et inclassables"])[0],c:(Dc[h]||Dc["Autres et inclassables"])[1]})),o=h=>({"\u2764\uFE0F":4,"\u{1F929}":3,"\u{1F642}":1,"":1,"\u{1F914}":0,"\u{1F4A9}":-9}[h.e]??0)+(h.o.w?1.5:0),l=Cu&&i.includes(Cu)?Cu:e?[...i].sort((h,d)=>o(d)-o(h))[0]:null,c={nom:hr.n||"Vous",v:i,n:e,tags:n,ven:s,cit:r,pig:a,min:i.reduce((h,d)=>h+d.o.d,0),short:aa,tone:Nu[0],day:h=>new Date(Du(h)).toLocaleDateString("fr-FR",{day:"numeric",month:"long"}).replace(/^1 /,"1er "),star:l,nul:i.find(h=>h.e=="\u{1F4A9}"),closed:i.filter(h=>h.o.b<Np),wants:hr.w.map(h=>({o:h,k:Lv(Np,h.b)})).sort((h,d)=>(h.k<0)-(d.k<0)||h.k-d.k)};return c.hm=Nv(c.min),c.arch=Fv(c),c}function Fv(i){let e=i.n,t=i.tags[0],n=(s,r,a)=>({k:s,t:r,p:a});return e?e==1?n("unique","Pi\xE8ce unique","Dans l\u2019art, plus c\u2019est rare, plus c\u2019est cher. Vous n\u2019avez vu qu\u2019une exposition en 2026 : vous \xEAtes donc hors de prix."):t[1]/e>=.6?n("periode","En pleine p\xE9riode","Picasso a eu sa p\xE9riode bleue. Vous, c\u2019est votre p\xE9riode \xAB "+t[0].toLowerCase()+" \xBB : "+t[1]+" expositions sur "+e+". \xC7a passera, ou pas."):e>=15?n("gardien","Gardien honoraire","Avec "+e+" expositions, on vous demande d\xE9j\xE0 o\xF9 sont les toilettes. Et vous savez r\xE9pondre."):i.ven[0][1]>=3?n("cariatide","Pilier de mus\xE9e",i.ven[0][1]+" expositions au m\xEAme endroit ("+i.ven[0][0]+"). \xC0 ce stade, vous soutenez le b\xE2timent."):i.cit.length>=3?n("tour","\u0152uvre itin\xE9rante",i.cit.length+" villes en 2026. La caisse est pr\xEAte, merci de ne pas empiler."):i.tags.length/e>=.75?n("curio","Cabinet de curiosit\xE9s","Pierre Loti avait log\xE9 une mosqu\xE9e et une salle gothique dans sa maison de Rochefort. Vous, "+i.tags.length+" genres en "+e+" expositions. Poussez les coussins."):n("libre","Promenade libre","Ni plan, ni audioguide, ni regret. Un classique, au meilleur sens du terme."):n("fantome","Fant\xF4me du mus\xE9e","Vous avez tir\xE9 la carte la plus discr\xE8te du jeu. Le gardien jure avoir senti un courant d\u2019air.")}var os=(i,e)=>`<div class="car"><b>${ls(hr.n||"Vous")}</b>, <em>${i}</em>, 2026<br>${e}</div>`,Fc=i=>i.replace(/« /g,"\xAB\xA0").replace(/ ([»!?])/g,"\xA0$1").replace(/ : /g,"\xA0: ");function Ov(){Rt=Uv();let i=Rt.n,e=[],t=(r,a,o,l,c,h={})=>e.push({sc:r,wall:a,fg:o,top:Fc(l),bot:Fc(c),...h});t(xp,"#0f1440","#fff7ea","",'<p class="p" style="margin:0 0 4cqw">Chaque ann\xE9e, les mus\xE9es consacrent des r\xE9trospectives \xE0 des artistes. Cette fois, le sujet, c\u2019est vous.</p><button class="btn" data-n>Entrer sans faire la queue</button>',{cls:"low",off:.035});let n=i==0?["Z\xE9ro exposition.","En 1958, Yves Klein invitait le Tout-Paris \xE0 visiter une galerie enti\xE8rement vide. Vous avez refait l\u2019\u0153uvre pendant douze mois. Respect.","Le Vide","Cube blanc, extincteur. Ne pas d\xE9clencher"]:i==1?["Une exposition. Une seule.","Le Facteur Cheval n\u2019a construit qu\u2019un palais, et personne ne lui a r\xE9clam\xE9 le deuxi\xE8me.","Salle d\u2019honneur","Trente m\xE8tres de parquet pour une seule \u0153uvre"]:i<4?[i+" expositions.","Vermeer peignait \xE0 peu pr\xE8s deux tableaux par an. \xC0 ce niveau, on ne parle plus de quantit\xE9, on parle de raret\xE9.","Cabinet particulier","Peu d\u2019\u0153uvres, beaucoup de mur"]:i<8?[i+" expositions.","Soit "+["une par trimestre","une toutes les dix semaines","une tous les deux mois","une toutes les sept semaines"][i-4]+". Chez un artiste, on appellerait \xE7a une production confidentielle, et tr\xE8s recherch\xE9e.","Galerie","Clous, fil et niveau \xE0 bulle"]:i<15?[i+" expositions.","Monet a peint une trentaine de fois la cath\xE9drale de Rouen. Vous, au moins, vous changez de sujet.","Grande galerie","On commence \xE0 manquer de clous"]:[i+" expositions.","Plus d\u2019une par mois, c\u2019est une relation s\xE9rieuse. On a d\xFB accrocher jusqu\u2019au plafond, comme au Salon du XIXe si\xE8cle.","Accrochage \xE0 touche-touche","Le mur demande gr\xE2ce"];if(t(vp,i==0?"#e9e7e2":i==1?"#cfc6b6":i<4?"#1b3b52":i<8?"#6a201e":i<15?"#214332":"#4d141a",i<2?"#2a1c27":"#fff3df",`<h2>${n[0]}</h2><p class="p">${n[1]}</p>`,`${i?`<p class="hint" id="cap">Touchez ${i>1?"un":"le"} cadre pour vous approcher.</p>`:""}${os(n[2],n[3])}`),i>=2&&t(yp,"#17736f","#fff7e0",`<h2>${Rt.pig.length>1?"Votre paysage int\xE9rieur":"Un seul pigment, mais quel pigment"}</h2><p class="p">En 1905, un critique traite des peintres de \xAB fauves \xBB : leurs couleurs hurlaient. ${Rt.pig.length>1?"Voici les v\xF4tres : une colline par genre visit\xE9"+(Rt.pig.length>6?", les six premiers.":"."):"Voici la v\xF4tre, sans m\xE9lange ni demi-mesure."}</p>`,'<p class="hint" id="cap">Touchez une colline.</p>'+os("Collines apr\xE8s visite","Fa\xE7on fauvisme, 1905. "+Rt.pig.length+" "+sa(Rt.pig.length,"pigment")+" \xE0 la sortie du tube")),i&&t(Mp,"#3f3629","#f6ead0",`<h2>${Rt.hm} d\u2019expositions, sous tous les angles</h2><p class="p">C\u2019est la dur\xE9e estim\xE9e de ${i>1?"vos visites mises bout \xE0 bout":"votre visite"}. Si vous avez pris votre temps, l\u2019horloge ne dira rien, elle est d\xE9j\xE0 en morceaux.</p>`,`<p class="hint">Faites glisser pour tourner autour.</p>${os("L\u2019Horloge","Fa\xE7on cubisme, 1910")}`),Rt.nul&&t(Sp,"#120d16","#f4ecd8",`<h2>Le Salon des Refus\xE9s</h2><p class="p">De vous, \xAB ${ls(aa(Rt.nul.o.t))} \xBB n\u2019a obtenu qu\u2019un \u{1F4A9}. \xAB C\u2019est un peu court \xBB, aurait soupir\xE9 Cyrano. On pouvait dire bien des choses, en somme\u2026</p>`,`<button class="btn" id="ton">Varier le ton</button>${os("Tirade","Fa\xE7on expressionnisme, 1912. Mauvaise foi en sept tons")}`),i){let r=Rt.star.o,a=r.w,o=Rt.star.e=="\u2764\uFE0F";t(Su,"#10241e","#f6efdf",`<h2>${i==1?"Votre pr\xE9f\xE9r\xE9e (et la seule)":o?"Votre coup de c\u0153ur":"Votre favorite"}</h2><p class="p">${i==1?"La comp\xE9tition n\u2019\xE9tait pas f\xE9roce, mais une victoire est une victoire.":"De toutes vos expositions, c\u2019est celle qui vous a le plus marqu\xE9."} On s\u2019approche, un peu plus que le gardien ne l\u2019autorise.</p>`,`<div class="hint"><span id="cnt"></span><div class="tr"><i id="tb"></i></div></div><div class="car"><b>${ls(a?a.t:aa(r.t))}</b><br>${a?ls(a.d)+"<br>"+ls(a.m):ls(r.l)}</div>`,{tick(l){let c=Math.min(1,l/27),h=Ut("tb");h&&(h.style.transform=`scaleX(${c})`,Ut("cnt").textContent=c<1?"Vous la regardez depuis "+Math.floor(l)+" "+sa(Math.floor(l),"seconde")+".":"27 secondes : c\u2019est la moyenne au Metropolitan Museum. Vous pouvez dire \xAB hmm \xBB.")}})}if(Rt.closed.length){let r=Rt.closed.length;t(bp,"#cfc6b4","#2a1c27",`<h2>Tout cela ne tient plus qu\u2019\xE0 un fil</h2><p class="p">${r==i?i>1?"Vos "+i+" expositions ont ferm\xE9":"Votre exposition a ferm\xE9":r+" de vos "+i+" expositions "+(r>1?"ont":"a")+" ferm\xE9"}. Les \u0153uvres sont reparties, les murs sont repeints. Le fil, c\u2019est votre m\xE9moire.</p>`,os("\xC9quilibre pr\xE9caire","Fa\xE7on art cin\xE9tique, ann\xE9es 1930. T\xF4le, fil de fer, souvenirs"))}if(Rt.wants.length){let r=Rt.wants.length,a=Rt.wants.filter(o=>o.k>=0).length;t(Cp,"#c9b98f","#17151a",`<h2>${i?"Le plan n\u2019a pas \xE9t\xE9 tenu":"Le plan \xE9tait ambitieux"}</h2><p class="p">${r} ${sa(r,"exposition inscrite","expositions inscrites")} au programme de vos envies, aucune r\xE9alis\xE9e. ${a?(a>1?a+" peuvent encore \xEAtre sauv\xE9es":"Une peut encore \xEAtre sauv\xE9e")+" : la grue s\u2019en occupe.":"La grue arrive trop tard, le comit\xE9 prend acte."}</p>`,`<p class="hint" id="cap">Touchez un panneau pour l\u2019examiner.</p>${os("Plan de rattrapage","Fa\xE7on constructivisme russe, 1922. Poutres et bonne volont\xE9")}`)}return Rt.arch.k=="curio"?t(wp,"#3b1416","#fff1da",`<h2>${Rt.arch.t}</h2><p class="p">${Rt.arch.p}</p>`,'<p class="hint" id="cap">Touchez un souvenir pour l\u2019examiner.</p>'+os("Retour de voyages","Fa\xE7on Pierre Loti, Rochefort, vers 1900"),{off:-.035}):t(Dp,"#0f2629","#fff1da",`<h2>Les cartes ont parl\xE9</h2><p class="p">${Rt.arch.p}</p>`,os("Arcane personnel","Fa\xE7on Art nouveau, 1900. Touchez la carte"),{off:-.05}),t(bu,"#1b1719","#fff3df",`<h2>${i?"\xC0 vous de peindre":"Peinture \xE0 l\u2019eau"}</h2><p class="p">${i?Rt.pig.length>1?"Chaque genre visit\xE9 vous a rapport\xE9 un pot. Choisissez une couleur, puis laissez couler avec le doigt.":"Vos visites vous ont rapport\xE9 un pot, un seul. Laissez couler avec le doigt.":"Z\xE9ro exposition, z\xE9ro pigment. Il vous reste l\u2019eau du robinet, et un geste magnifique."}</p>`,`<div class="two"><button class="btn alt" id="again">Effacer</button><button class="btn" data-n>Signer l\u2019\u0153uvre</button></div>${os("Sans titre","Fa\xE7on expressionnisme abstrait")}`,{off:-.02}),t(null,"#fffaf1","#2a1c27","","",{shop:1}),e}var Nn=Ut("stage"),Oc=Ut("gl"),ia=Ut("wipe"),cr=Ut("ui"),ai,kp,oi=new vn(36,.5,.1,80),Hi={x:0,y:0},Wi={x:0,y:0},Ps=0,Bc=0,qi=null,Vp=0;function Bv(){ai=new bc({canvas:Oc,antialias:!0,powerPreference:"high-performance"}),ai.setPixelRatio(uo=Math.min(2,devicePixelRatio||1)),ai.toneMapping=$a,ai.toneMappingExposure=.62,ai.shadowMap.enabled=!0,ai.shadowMap.type=Zs,kp=new Jr(ai).fromScene(new Ac,.04).texture,Gc()}function Gc(){let i=Nn.clientWidth,e=Nn.clientHeight;ai.setSize(i,e,!1);let t=i/e;oi.aspect=t,oi.fov=2*Math.atan(Math.tan(22.5*Math.PI/180)*Math.max(1,.51/t))*180/Math.PI,Hp()}function Hp(){let i=Nn.clientWidth,e=Nn.clientHeight,t=qi?qi.off??-.085:0;oi.setViewOffset(i,e,0,t*e,i,e),oi.updateProjectionMatrix()}function Wp(i){if(Vp=requestAnimationFrame(Wp),!xt)return;let e=Math.min(.05,(i-Bc)/1e3)*(window.__speed||1);Bc=i,Ou(e)}function Ou(i){i>0&&Ps>1&&Pu<400&&(Pu++,Ru+=i>.034?1:0,Pu%60==0&&(Ru>36&&uo>1&&(uo=Math.max(1,uo*.78),ai.setPixelRatio(uo),Gc()),Ru=0)),Ps+=i,Hi.x+=(Wi.x-Hi.x)*Math.min(1,i*4),Hi.y+=(Wi.y-Hi.y)*Math.min(1,i*4);let e=Gp&&!xt.paint&&qi.sc!=Su?6:Ps;xt.up&&xt.up(e,i,Hi),xt.cam(oi,e,Hi,i),qi.tick&&qi.tick(Ps),ai.render(xt.s,oi)}var ur=new Map,uo=0,Ru=0,Pu=0;function Bu(i){i.s.traverse(e=>{e.geometry&&e.geometry.dispose();for(let t of[].concat(e.material||[]))if(!t.userData.keep){for(let n of["map","bumpMap"])t[n]&&!t[n].userData.keep&&t[n].dispose();t.dispose()}}),i.s.background&&i.s.background.isTexture&&i.s.background.dispose()}function Iu(i){let e=Xi[i];if(!e||e.shop)return null;let t=ur.get(e);return t||(t=(async()=>{let n=await e.sc(Rt,kp);if(!ur.has(e))return Bu(n),n;let s=oi.clone();n.cam(s,0,{x:0,y:0},0);try{await ai.compileAsync(n.s,s)}catch{}let r=new Set;n.s.traverse(a=>{for(let o of[].concat(a.material||[]))for(let l of["map","bumpMap"])o[l]&&r.add(o[l])});for(let a of r)ai.initTexture(a),await bn();return n})(),ur.set(e,t)),t}function zv(){for(let[i,e]of ur){let t=Xi.indexOf(i);(t<0||Math.abs(t-wn)>1&&i.sc!=bu)&&(ur.delete(i),e.then(n=>n!=xt&&Bu(n)))}}function Gv(){xt=null}function kv(){xt=null;for(let[i,e]of ur)ur.delete(i),e.then(Bu)}var Vv=i=>new Promise(e=>setTimeout(e,i));async function Up(i,e){let t=ia.width=Nn.clientWidth,n=ia.height=Nn.clientHeight,s=ia.getContext("2d");if(ia.style.opacity=1,Gp||window.__fast){e?(s.fillStyle=i,s.fillRect(0,0,t,n)):ia.style.opacity=0;return}e||(s.fillStyle=i,s.fillRect(0,0,t,n),s.globalCompositeOperation="destination-out");let r=6,a=n/r*1.35,o=e?170:300,l=performance.now(),c=zn(i+e),h=[...Array(r)].map(()=>c()*.3),d=[...Array(r)].map(()=>[...Array(22)].map(()=>[c(),c()])),u=Array(r).fill(0);await new Promise(p=>{let g=x=>{let m=Math.min(1,(x-l)/o);for(let _=0;_<r;_++){let y=Math.max(0,Math.min(1,(m*1.3-h[_])/1)),v=_%2?-1:1,b=u[_];u[_]=y,d[_].forEach(([T,S],f)=>{let M=(_+.5)*n/r+(f/21-.5)*a,C=Math.max(0,Math.min(1.1,y*1.25-T*.14)),E=Math.max(0,b*1.25-T*.14-.02);s.strokeStyle=e?en(i,S<.5?"#000000":"#ffffff",S*.09):"#000",s.lineWidth=a/18,s.beginPath();let I=U=>v>0?U*t*1.05-10:t-U*t*1.05+10;s.moveTo(I(E),M),s.lineTo(I(C),M+(S-.5)*8),s.stroke()})}m<1?requestAnimationFrame(g):p()};requestAnimationFrame(g)}),s.globalCompositeOperation="source-over",e?(s.fillStyle=i,s.fillRect(0,0,t,n)):ia.style.opacity=0}async function po(i){let e=++na;wn=Math.max(0,Math.min(Xi.length-1,i));let t=Xi[wn];if(window.W.busy=1,Hv(),Iu(wn),await Up(t.wall,!0),e!=na)return;if(Gv(),qi=t,Wi={x:0,y:0},Hi={x:0,y:0},t.z=0,Nn.style.setProperty("--wall",t.wall),Nn.style.setProperty("--fg",t.fg),Ut("prog").innerHTML=Xi.map((s,r)=>`<i class="${r<=wn?"on":""}"></i>`).join(""),t.shop)Oc.style.visibility="hidden",cr.className="ui shop",cr.innerHTML=Wv(),qv();else{cr.className="ui "+(t.cls||""),cr.innerHTML=`<div class="top">${t.top}</div><div class="bot">${t.bot}</div>`,Oc.style.visibility="visible";let s=performance.now(),r=await Iu(wn);if(window.W.attente=Math.round(performance.now()-s),e!=na)return;xt=r,Hp(),Ps=0,Bc=performance.now(),Ou(0);let a=Ut("again");a&&(a.onclick=o=>{o.stopPropagation(),xt.clear()})}let n=Ut("ton");if(n){let s=0;n.onclick=r=>{r.stopPropagation(),xt.say(Nu[++s%Nu.length])}}await Vv(16),e==na&&(await Up(t.wall,!1),e==na&&(window.W.busy=0,zv(),setTimeout(()=>e==na&&Iu(wn+1),350)))}var Hv=()=>{Ut("go0").hidden=!wn,Ut("go0").classList.toggle("sh",wn==Xi.length-1),Ut("go1").hidden=!wn||wn==Xi.length-1},Wv=()=>Fc('<div class="top"><h2 class="sm">La sortie se fait par la boutique</h2><p class="p" style="margin-top:2cqw">Comme partout. Sauf qu\u2019ici, c\u2019est gratuit et que l\u2019artiste, c\u2019est vous.</p><div class="seg" role="group" aria-label="Format"><button data-f="a" class="on">Affiche</button><button data-f="c">Carte</button><button data-f="m">Magnet</button></div></div><div class="grow"><canvas id="po"></canvas></div><button class="btn red" id="dl">T\xE9l\xE9charger l\u2019affiche</button><details class="cre"><summary>Cr\xE9dits</summary>Photographie de la tenture de la Dame \xE0 la licorne : Didier Descouens, CC BY-SA 4.0.</details>');function Xv(i){let e=i.w,t=i.h,n=zt(e,t),s=n.getContext("2d");s.drawImage(i.c,0,0);let r=s.getImageData(0,0,e,t),a=i.b.getContext("2d").getImageData(0,0,e,t).data,o=r.data;for(let l=1;l<t-1;l++)for(let c=1;c<e-1;c++){let h=(l*e+c)*4,d=(a[h+4]-a[h-4]+(a[h+e*4]-a[h-e*4]))*-.16;o[h]+=d,o[h+1]+=d,o[h+2]+=d}return s.putImageData(r,0,0),n}function qv(){(!Rt.drip||!(Rt.drip.touched||Rt.drip.fin))&&(Rt.drip=new co(Rt).full());let i=Xv(Rt.drip),e=Ut("po"),t=Ut("dl"),n="a",s={a:"l\u2019affiche",c:"la carte postale",m:"le magnet"},r=()=>{Yv(e,n,i);let a=e.parentElement,o=Math.min(a.clientWidth/e.width,a.clientHeight/e.height);e.style.width=e.width*o+"px",e.style.height=e.height*o+"px",t.textContent="T\xE9l\xE9charger "+s[n],cr.querySelectorAll(".seg button").forEach(l=>l.classList.toggle("on",l.dataset.f==n))};r(),cr.querySelectorAll(".seg button").forEach(a=>a.onclick=()=>{n=a.dataset.f,r()}),t.onclick=()=>e.toBlob(async a=>{let o="retrospective-2026-"+Uu(hr.n||"moi").replace(/[^a-z0-9]/g,"")+{a:"-affiche",c:"-carte",m:"-magnet"}[n]+".png",l=new File([a],o,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[l]}))try{await navigator.share({files:[l]});return}catch(h){if(h.name=="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(a),c.download=o,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),5e3)})}function lr(i,e,t,n,s,r){do i.font=`${r?"italic ":""}${s} ${n}px Fraunces`,n-=2;while(i.measureText(e).width>t&&n>18);return n+2}function Yv(i,e,t){let[n,s]={a:[1080,1920],c:[1500,1050],m:[1080,1080]}[e];i.width=n,i.height=s;let r=i.getContext("2d"),a=Rt.n,o=hr.n||"Moi",l=64,c=(p,g,x,m)=>{let _=Math.max(x/t.width,m/t.height),y=x/_,v=m/_;r.imageSmoothingQuality="high",r.drawImage(t,(t.width-y)/2,(t.height-v)/2,y,v,p,g,x,m)};r.fillStyle="#fffaf1",r.fillRect(0,0,n,s),r.fillStyle="#2a1c27";let h=a?`${a} ${sa(a,"exposition")}, ${Rt.pig.length} ${sa(Rt.pig.length,"pigment")}`:"0 exposition, eau du robinet sur toile",d="alloexpo.github.io/expositions",u=Rt.arch.t;if(e=="c"){c(l,l,820,s-2*l);let p=l+820+56,g=n-p-l,x=l+lr(r,o,g,150,700)*.75;r.fillText(o,p,x),x+=70,r.fillStyle="#d8432e",lr(r,"R\xE9trospective 2026",g,60,600,1),r.fillText("R\xE9trospective 2026",p,x),r.fillStyle="#2a1c27",x=s-l-110,lr(r,u,g,44,600),r.fillText(u,p,x),r.font="500 25px Inter",r.fillText(h,p,x+44),r.font="500 23px Inter",r.fillStyle="#6f5f63",r.fillText(d,p,s-l)}else if(e=="m")c(0,0,n,s-230),lr(r,o,n*.5,120,700),r.fillText(o,l,s-100),r.fillStyle="#d8432e",r.font="italic 600 44px Fraunces",r.fillText("R\xE9trospective 2026",l,s-44),r.fillStyle="#2a1c27",r.textAlign="right",lr(r,u,n*.4,38,600),r.fillText(u,n-l,s-100),r.font="500 22px Inter",r.fillStyle="#6f5f63",r.fillText("Alloexpo",n-l,s-46),r.textAlign="left";else{c(l,l,n-2*l,1180);let p=lr(r,o,n-2*l,230,700),g=1180+l+40+p*.76;r.fillText(o,l-6,g),r.fillStyle="#d8432e",r.font="italic 600 76px Fraunces",r.fillText("R\xE9trospective 2026",l,g+62+p*.24),r.fillStyle="#2a1c27",lr(r,u,n-2*l,52,600),r.fillText(u,l,1920-l-112),r.font="500 31px Inter",r.fillText(h,l,1920-l-58),r.fillStyle="#6f5f63",r.font="500 27px Inter",r.fillText("Commissariat : "+o+". "+d,l,1920-l)}}var kc=()=>wn<Xi.length-1&&po(wn+1),zu=()=>wn&&po(wn-1),ra=i=>{let e=Nn.getBoundingClientRect();return new pe((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2)},Lu=new Ys,qn=null;Nn.addEventListener("pointerdown",i=>{if(!(Hu!="w"||i.target.closest("button"))&&(qn={x:i.clientX,y:i.clientY,m:0,px:Wi.x,py:Wi.y},xt&&xt.paint)){let e=xt.down(ra(i),oi);qn.paint=e,e&&(xt.D.touched=1,Nn.setPointerCapture(i.pointerId))}});Nn.addEventListener("pointermove",i=>{if(qn){let e=i.clientX-qn.x,t=i.clientY-qn.y;if(qn.m=Math.max(qn.m,Math.hypot(e,t)),qn.paint){if(qn.paint=="toile")for(let s of i.getCoalescedEvents?.()||[i])xt.move(ra(s),oi);return}let n=Nn.clientWidth;Wi.x=Math.max(-1,Math.min(1,qn.px-e/n*2.2)),Wi.y=Math.max(-1,Math.min(1,qn.py-t/n*1.6))}else if(i.pointerType=="mouse"&&!(xt&&xt.paint)){let e=ra(i);Wi.x=e.x*.55,Wi.y=e.y*-.35}});var Xp=i=>{if(!qn)return;let e=qn;if(qn=null,e.paint){xt&&xt.upp&&xt.upp();return}if(!(e.m>9||i.type=="pointercancel"||i.target.closest("button,canvas#po"))&&!(!qi||qi.shop&&ra(i).x>-.4)){if(xt&&xt.pick){Lu.setFromCamera(ra(i),oi);let t=xt.hit?xt.hit(Lu):(Lu.intersectObjects(xt.pick,!0)[0]||{}).object,n=Ut("cap");if(xt.tap&&(t||xt.f)){for(;t&&!t.userData.x;)t=t.parent;n&&(n.dataset.d??=n.textContent);let s=xt.hit&&t&&t!=xt.f,r=xt.tap(xt.f&&!s?xt.f:t);if(xt.f=r?t:null,n){let a=r&&(r.o||r);n.textContent=a&&xt.f.userData.cap?Fc(xt.f.userData.cap)+(r.e?" "+r.e:""):a?(a.w?a.w.t+". "+a.w.d+". Vu dans \xAB "+aa(a.t)+" \xBB.":a.t+", "+a.l)+(r.e?" "+r.e:""):n.dataset.d}return}}ra(i).x<-.4?zu():kc()}};Nn.addEventListener("pointerup",Xp);Nn.addEventListener("pointercancel",Xp);cr.addEventListener("click",i=>{let e=i.target.closest("button");e&&"n"in e.dataset&&kc()});Ut("go1").onclick=kc;Ut("go0").onclick=zu;addEventListener("keydown",i=>{if(!/INPUT/.test(i.target.tagName)){if(i.key=="Escape")return Vu();Hu=="w"&&(i.key=="ArrowRight"&&kc(),i.key=="ArrowLeft"&&zu())}});var Fp;addEventListener("resize",()=>{clearTimeout(Fp),Fp=setTimeout(()=>{Fu&&(Gc(),qi&&qi.shop&&po(wn))},150)});var Uu=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");var fo=(i,e)=>{try{let t=JSON.parse(localStorage.getItem(i));return t&&typeof t=="object"?t:e}catch{return e}},qp=(i,e)=>{try{localStorage.setItem(i,JSON.stringify(e))}catch{}},Gu=["\u2764\uFE0F","\u{1F929}","\u{1F642}","\u{1F914}","\u{1F4A9}"],zc=new Map(dr.map(i=>[i.id,i])),Op=fo("expo_rate",{}),Zv=fo("expo_vote",{}),Yp=i=>{let e=Op[i]!==void 0?Op[i]:Zv[i];return Gu.includes(e)?e:""},Nc=fo("expo_retro_vu",{n:"",v:{}});kn.v=Object.keys(Nc.v||{}).filter(i=>zc.has(i)).map(i=>({o:zc.get(i),e:Gu.includes(Nc.v[i])?Nc.v[i]:""}));Ut("nom").value=String(Nc.n||"").slice(0,16);var ku=()=>qp("expo_retro_vu",{n:Ut("nom").value.trim(),v:Object.fromEntries(kn.v.map(i=>[i.o.id,i.e]))}),Zp=dr.filter(i=>Yp(i.id)||kn.v.some(e=>e.o==i)),Bp=new Set(Zp),$v=[["Vous y avez r\xE9agi. L\u2019avez-vous vue\xA0?",Zp],["Encore ouvertes",dr.filter(i=>!Bp.has(i)&&i.b>=Uc).sort((i,e)=>i.b<e.b?-1:1)],["D\xE9j\xE0 d\xE9croch\xE9es",dr.filter(i=>!Bp.has(i)&&i.b<Uc).sort((i,e)=>i.b<e.b?1:-1)]],$p=i=>{let e=kn.v.find(t=>t.o==i);return`<div class="it${e?" seen":""}" data-i="${dr.indexOf(i)}"><button class="ps" data-see aria-pressed="${!!e}" aria-label="Je l\u2019ai vue : ${ls(i.t)}">${i.p?`<img loading="lazy" decoding="async" alt="" src="${i.p}">`:`<span>${ls(aa(i.t))}</span>`}<i>${e?"Vue":""}</i></button><b>${ls(aa(i.t))}</b>${e?`<div class="ems">${Gu.map(t=>`<button class="em${e.e==t?" on":""}" data-e="${t}" aria-label="R\xE9action ${t}">${t}</button>`).join("")}</div>`:""}</div>`};function Jp(){let i=Uu(Ut("q").value.trim());Ut("lst").innerHTML=$v.map(([e,t])=>{let n=t.filter(s=>!i||Uu(s.t+" "+s.l+" "+s.v).includes(i));return n.length?`<h3>${e}</h3>`+n.map($p).join(""):""}).join("")||'<p class="no">Aucune exposition ne correspond. Essayez un nom de lieu.</p>'}var Kp=()=>{let i=kn.v.length;Ut("in").textContent=i?"Entrer avec "+i+" "+sa(i,"exposition"):"Entrer les mains vides"};Ut("lst").onclick=i=>{let e=i.target.closest("button");if(!e)return;let t=e.closest(".it"),n=dr[t.dataset.i],s=kn.v.findIndex(a=>a.o==n);"see"in e.dataset?s<0?kn.v.push({o:n,e:Yp(n.id)}):kn.v.splice(s,1):kn.v[s].e=kn.v[s].e==e.dataset.e?"":e.dataset.e,t.outerHTML=$p(n);let r=Ut("lst").querySelector(`[data-i="${dr.indexOf(n)}"] ${"see"in e.dataset?"[data-see]":'[data-e="'+e.dataset.e+'"]'}`);r&&r.focus({preventScroll:!0}),ku(),Kp()};Ut("q").oninput=Jp;Ut("nom").oninput=ku;var Vu=()=>{location.href="../"};Ut("vs").onclick=Vu;Ut("quit").onclick=Vu;var Hu="v",Fu=!1;Ut("in").onclick=async()=>{let i=new Set(kn.v.map(n=>n.o.id)),e=fo("expo_want",{});kn.w=Object.keys(e).filter(n=>e[n]&&zc.has(n)&&!i.has(n)).map(n=>zc.get(n)),kn.n=Ut("nom").value.trim(),ku();let t=fo("expo_retro26",{});if(zp||qp("expo_retro26",{...t,fait:1}),Fu)kv();else try{Bv(),Fu=!0,Vp=requestAnimationFrame(Wp)}catch{Ut("in").textContent="La 3D n\u2019est pas disponible sur cet appareil";return}Hu="w",Nn.dataset.m="w",Gc(),hr=kn,Xi=Ov(),po(0)};document.addEventListener("visibilitychange",()=>{Bc=performance.now()});Oc.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()});Jp();Kp();document.body.classList.add("pret");Promise.all(["700 40px Fraunces","italic 600 40px Fraunces","600 20px Fraunces","600 20px Inter","800 20px Inter","900 20px Inter"].map(i=>document.fonts.load(i)));window.W={at(i){let e=xt.pick[i].getWorldPosition(new F);return e.y+=.4,e.project(oi),[(e.x+1)/2,(1-e.y)/2]},show:po,get rooms(){return Xi},get cur(){return wn},sim(i){for(let e=0;e<i*30;e++)Ps+=1/30,xt&&xt.up&&xt.up(Ps,1/30,Hi),xt&&xt.cam(oi,Ps,Hi,1/30);xt&&Ou(.001)},look(i,e){Wi={x:i,y:e},Hi={x:i,y:e}},get A(){return xt},get S(){return Rt}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
