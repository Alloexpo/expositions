var af=0,Wh=1,of=2;var sr=1,lf=2,Qr=3,Es=0,An=1,ki=2,rr=0,ea=1,ls=2,Xh=3,qh=4,cf=5;var ar=100,hf=101,uf=102,df=103,ff=104,pf=200,mf=201,gf=202,_f=203,Yh=204,$h=205,xf=206,vf=207,yf=208,Mf=209,bf=210,Sf=211,Tf=212,wf=213,Af=214,cl=0,hl=1,ul=2,Or=3,dl=4,fl=5,pl=6,ml=7,Hl=0,Ef=1,Cf=2,Vi=0,Zh=1,Jh=2,Kh=3,jh=4,Qh=5,eu=6,no=7;var tu=300,cs=301,Cs=302,io=303,so=304,Un=1e3,Ii=1001,gl=1002,Zt=1003,Wl=1004;var nu=1005;var kn=1006,Rf=1007;var or=1008;var Zn=1009,iu=1010,su=1011,ta=1012,Xl=1013,Mi=1014,si=1015,bi=1016,ql=1017,Yl=1018,lr=1020,ru=35902,au=35899,ou=1021,lu=1022,Si=1023,Di=1026,Hi=1027,$l=1028,Zl=1029,Rs=1030,Jl=1031;var Kl=1033,ro=33776,ao=33777,oo=33778,lo=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,co=37490,oc=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,vc=37819,yc=37820,Mc=37821,bc=36492,Sc=36494,Tc=36495,wc=36283,Ac=36284,ho=36285,Ec=36286;var Aa=2300,_l=2301,ol=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var Pf=3200,na=3201;var uo=0,If=1,hs="",Gn="srgb",Ea="srgb-linear",Ca="linear",Ot="srgb";var ll=7680;var Lf=519,Df=512,Nf=513,Uf=514,cu=515,Ff=516,Of=517,hu=518,uu=519,Bf=35044;var du="300 es",li=2e3,Br=2001;function T0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var w0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(w0.Float16Array=Float16Array);function A0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=Ra("canvas");return n.style.display="block",n}var gd={},zr=null;function fu(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function Gf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Gf(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Gf(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ci(...n){let e=n.join(" ");e in gd||(gd[e]=!0,it(...n))}function kf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vf={[cl]:cl,[ul]:pl,[dl]:dl,[Or]:fl,[hl]:hl,[pl]:ul,[ml]:ml,[fl]:Or},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,Ur=Math.PI/180,Zs=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function pu(n,e){return(n%e+e)%e}function E0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function C0(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function R0(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function P0(n,e=1){return e-Math.abs(pu(n,e*2)-e)}function I0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function L0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function N0(n,e){return n+Math.random()*(e-n)}function U0(n){return n*(.5-Math.random())}function F0(n){n!==void 0&&(_d=n);let e=_d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(n){return n*Ur}function B0(n){return n*Zs}function z0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function G0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function fo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function k0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var gu={DEG2RAD:Ur,RAD2DEG:Zs,generateUUID:cr,clamp:Mt,euclideanModulo:pu,mapLinear:E0,inverseLerp:C0,lerp:Sa,damp:R0,pingpong:P0,smoothstep:I0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:F0,degToRad:O0,radToDeg:B0,isPowerOfTwo:z0,ceilPowerOfTwo:G0,floorPowerOfTwo:fo,setQuaternionFromProperEuler:k0,normalize:Wf,denormalize:Hf},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==p||h!==_){let g=l*f+c*p+h*_+d*x;g<0&&(f=-f,p=-p,_=-_,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+f*o,c=c*m+p*o,h=h*m+_*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+_*o,d=d*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*p-c*f,e[t+1]=l*_+h*f+c*d-o*p,e[t+2]=c*_+h*p+o*f-l*d,e[t+3]=h*_-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"YXZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"ZXY":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"ZYX":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"YZX":this._x=f*h*d+c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d-f*p*_;break;case"XZY":this._x=f*h*d-c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d+f*p*_;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new B,xd=new Ui,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],_=i[8],x=s[0],g=s[3],m=s[6],y=s[1],M=s[4],b=s[7],S=s[2],T=s[5],u=s[8];return r[0]=a*x+o*y+l*S,r[3]=a*g+o*M+l*T,r[6]=a*m+o*b+l*u,r[1]=c*x+h*y+d*S,r[4]=c*g+h*M+d*T,r[7]=c*m+h*b+d*u,r[2]=f*x+p*y+_*S,r[5]=f*g+p*M+_*T,r[8]=f*m+p*b+_*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,_=t*d+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new pt,vd=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let n={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ea]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}var Pt=V0();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mr===void 0&&(Mr=Ra("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rh(s[a].image)):r.push(rh(s[a]))}else r=rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var W0=0,ah=new B,Vn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=kn,a=or,o=Si,l=Zn,c=n.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=cr(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=tu;Vn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,S=(m+1)/2,T=(h+f)/4,u=(d+x)/4,v=(_+g)/4;return M>b&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=u/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=v/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=u/r,s=v/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,f,p,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,f,p,_,x,g)}set(e,t,i,s,r,a,o,l,c,h,d,f,p,_,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,_=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*d,_=c*h,x=c*d;t[0]=f+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*d,_=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*d,_=o*h,x=o*d;t[0]=l*h,t[4]=_*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=_*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,q0)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),_s.crossVectors(i,Kn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),_s.crossVectors(i,Kn)),_s.normalize(),Ao.crossVectors(Kn,_s),s[0]=_s.x,s[4]=Ao.x,s[8]=Kn.x,s[1]=_s.y,s[5]=Ao.y,s[9]=Kn.y,s[2]=_s.z,s[6]=Ao.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],_=i[2],x=i[6],g=i[10],m=i[14],y=i[3],M=i[7],b=i[11],S=i[15],T=s[0],u=s[4],v=s[8],E=s[12],w=s[1],I=s[5],N=s[9],P=s[13],L=s[2],O=s[6],H=s[10],k=s[14],F=s[3],z=s[7],V=s[11],W=s[15];return r[0]=a*T+o*w+l*L+c*F,r[4]=a*u+o*I+l*O+c*z,r[8]=a*v+o*N+l*H+c*V,r[12]=a*E+o*P+l*k+c*W,r[1]=h*T+d*w+f*L+p*F,r[5]=h*u+d*I+f*O+p*z,r[9]=h*v+d*N+f*H+p*V,r[13]=h*E+d*P+f*k+p*W,r[2]=_*T+x*w+g*L+m*F,r[6]=_*u+x*I+g*O+m*z,r[10]=_*v+x*N+g*H+m*V,r[14]=_*E+x*P+g*k+m*W,r[3]=y*T+M*w+b*L+S*F,r[7]=y*u+M*I+b*O+S*z,r[11]=y*v+M*N+b*H+S*V,r[15]=y*E+M*P+b*k+S*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],_=e[3],x=e[7],g=e[11],m=e[15],y=l*p-c*f,M=o*p-c*d,b=o*f-l*d,S=a*p-c*h,T=a*f-l*h,u=a*d-o*h;return t*(x*y-g*M+m*b)-i*(_*y-g*S+m*T)+s*(_*M-x*S+m*u)-r*(_*b-x*T+g*u)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],_=e[12],x=e[13],g=e[14],m=e[15],y=t*o-i*a,M=t*l-s*a,b=t*c-r*a,S=i*l-s*o,T=i*c-r*o,u=s*c-r*l,v=h*x-d*_,E=h*g-f*_,w=h*m-p*_,I=d*g-f*x,N=d*m-p*x,P=f*m-p*g,L=y*P-M*N+b*I+S*w-T*E+u*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(o*P-l*N+c*I)*O,e[1]=(s*N-i*P-r*I)*O,e[2]=(x*u-g*T+m*S)*O,e[3]=(f*T-d*u-p*S)*O,e[4]=(l*w-a*P-c*E)*O,e[5]=(t*P-s*w+r*E)*O,e[6]=(g*b-_*u-m*M)*O,e[7]=(h*u-f*b+p*M)*O,e[8]=(a*N-o*w+c*v)*O,e[9]=(i*w-t*N-r*v)*O,e[10]=(_*T-x*b+m*y)*O,e[11]=(d*b-h*T-p*y)*O,e[12]=(o*E-a*I-l*v)*O,e[13]=(t*I-i*E+s*v)*O,e[14]=(x*M-_*S-g*y)*O,e[15]=(h*S-d*M+f*y)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,_=r*d,x=a*h,g=a*d,m=o*d,y=l*c,M=l*h,b=l*d,S=i.x,T=i.y,u=i.z;return s[0]=(1-(x+m))*S,s[1]=(p+b)*S,s[2]=(_-M)*S,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(f+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(_+M)*u,s[9]=(g-y)*u,s[10]=(1-(f+x))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===li)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Br)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===li)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Br)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new B,pi=new Lt,X0=new B(0,0,0),q0=new B(1,1,1),_s=new B,Ao=new B,Kn=new B,Md=new Lt,bd=new Ui,Fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y0=0,Sd=new B,Sr=new Ui,Qi=new Lt,Eo=new B,ma=new B,$0=new B,Z0=new Ui,Td=new B(1,0,0),wd=new B(0,1,0),Ad=new B(0,0,1),Ed={type:"added"},J0={type:"removed"},Tr={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,ch=!0,hn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Fi,i=new Ui,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new pt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ma,Eo,this.up):Qi.lookAt(Eo,ma,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=e}};hn.DEFAULT_UP=new B(0,1,0);var Ge=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=pu(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=hh(a,r,e+1/3),this.g=hh(a,r,e),this.b=hh(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=Xf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Pt.workingToColorSpace(Dn.copy(this),e),Math.round(Mt(Dn.r*255,0,255))*65536+Math.round(Mt(Dn.g*255,0,255))*256+Math.round(Mt(Dn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Gn){Pt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ws),mi.s===0&&(mi.h=Ws.h),Ws.s===0&&(Ws.h=mi.h);let i=Sa(mi.h,Ws.h,t),s=Sa(mi.s,Ws.s,t),r=Sa(mi.l,Ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new He;He.NAMES=Xf;var Hr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},en=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new B,es=new B,uh=new B,ts=new B,wr=new B,Ar=new B,Cd=new B,dh=new B,fh=new B,ph=new B,mh=new Vt,gh=new Vt,_h=new Vt,Wr=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),es.subVectors(i,t),uh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(es),l=gi.dot(uh),c=es.dot(es),h=es.dot(uh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return mh.setScalar(0),gh.setScalar(0),_h.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,i),_h.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),es.subVectors(e,t),gi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),gi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,i),Ar.subVectors(r,i),dh.subVectors(e,i);let l=wr.dot(dh),c=Ar.dot(dh);if(l<=0&&c<=0)return t.copy(i);fh.subVectors(e,s);let h=wr.dot(fh),d=Ar.dot(fh);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(wr,a);ph.subVectors(e,r);let p=wr.dot(ph),_=Ar.dot(ph);if(_>=0&&p<=_)return t.copy(r);let x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ar,o);let g=h*_-p*d;if(g<=0&&d-h>=0&&p-_>=0)return Cd.subVectors(r,s),o=(d-h)/(d-h+(p-_)),t.copy(s).addScaledVector(Cd,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(wr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),Ro.subVectors(this.max,ga),Er.subVectors(e.a,ga),Cr.subVectors(e.b,ga),Rr.subVectors(e.c,ga),!xh(j0,Er,Cr,Rr,Ro)))return!1;xs.subVectors(Cr,Er),vs.subVectors(Rr,Cr),Xs.subVectors(Er,Rr);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Xs.z,Xs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Xs.z,0,-Xs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Xs.y,Xs.x,0];return xh(t,Er,Cr,Rr,Ro)?(Po.crossVectors(xs,vs),t=[Po.x,Po.y,Po.z],xh(t,Er,Cr,Rr,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new B,new B,new B,new B,new B,new B,new B,new B],_i=new B,Co=new Yn,Er=new B,Cr=new B,Rr=new B,xs=new B,vs=new B,Xs=new B,ga=new B,Ro=new B,Po=new B,qs=new B,j0=[1,0,0,0,1,0,0,0,1];function xh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new B,Io=new me,Q0=0,Nn=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bf,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.array)}};var Ia=class extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var La=class extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},em=new Yn,_a=new B,vh=new B,Oi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):em.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(vh)),this.expandByPoint(_a.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,oi=new Lt,yh=new hn,Pr=new B,jn=new Yn,xa=new Yn,Ri=new B,Lo=new B,Do=new B,zt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(T0(e)?La:Ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lo.addVectors(this.boundingBox.min,jn.min),Do.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Lo),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Lo.addVectors(jn.min,xa.min),Do.addVectors(jn.max,xa.max),jn.expandByPoint(Lo),jn.expandByPoint(Do)):(jn.expandByPoint(xa.min),jn.expandByPoint(xa.max))}jn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Ri.add(Pr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new B,l[E]=new B;let h=new B,d=new B,f=new B,p=new me,_=new me,x=new me,g=new B,m=new B;function y(E,w,I){c[E]=c[w]=c[I]=1,h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,w),f.fromBufferAttribute(i,I),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,w),x.fromBufferAttribute(r,I),d.sub(h),f.sub(h),_.sub(p),x.sub(p);let N=1/(_.x*x.y-x.x*_.y);isFinite(N)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(N),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(N),o[E].add(g),o[w].add(g),o[I].add(g),l[E].add(m),l[w].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,w=M.length;E<w;++E){let I=M[E],N=I.start,P=I.count;for(let L=N,O=Math.min(e.count,N+P);L<O;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new B,S=new B,T=new B,u=new B;function v(E){T.fromBufferAttribute(s,E),u.copy(T);let w=o[E];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),b.lengthSq()===0&&(Math.abs(u.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(u,b).normalize()),S.crossVectors(u,w);let N=S.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,N)}for(let E=0,w=i.count;E<w;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)f[_++]=c[p++]}return new Nn(f,h,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mh=new B,nm=new B,im=new pt,xi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mh.subVectors(i,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||im.getNormalMatrix(e),s=this.coplanarPoint(Mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,vi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ea,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=$h,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var is=new B,bh=new B,No=new B,Uo=new B,Js=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bh.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=Uo.dot(this.direction),l=-Uo.dot(No),c=Uo.lengthSq(),h=Math.abs(1-a*a),d,f,p,_;if(h>0)if(d=a*l-o,f=a*o-l,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bh).addScaledVector(No,f),p}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,_=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,y=i.y-a.y,M=i.z-a.z,b=Math.abs(l),S=Math.abs(c),T=Math.abs(h),u,v,E,w,I,N,P,L,O,H,k,F;if(b>=S&&b>=T?(E=l,N=d,O=_,F=m,l>=0?(u=c,v=h,w=f,I=p,P=x,L=g,H=y,k=M):(u=h,v=c,w=p,I=f,P=g,L=x,H=M,k=y)):S>=T?(E=c,N=f,O=x,F=y,c>=0?(u=h,v=l,w=p,I=d,P=g,L=_,H=M,k=m):(u=l,v=h,w=d,I=p,P=_,L=g,H=m,k=M)):(E=h,N=p,O=g,F=M,h>=0?(u=l,v=c,w=d,I=f,P=_,L=x,H=m,k=y):(u=c,v=l,w=f,I=d,P=x,L=_,H=y,k=m)),E===0)return null;let z=u/E,V=v/E,W=1/E,J=w-z*N,ae=I-V*N,X=P-z*O,he=L-V*O,te=H-z*F,ye=k-V*F,ce=te*he-ye*X,De=J*ye-ae*te,je=X*ae-he*J;if(s){if(ce<0||De<0||je<0)return null}else if((ce<0||De<0||je<0)&&(ce>0||De>0||je>0))return null;let Ne=ce+De+je;if(Ne===0)return null;let $e=W*(ce*N+De*O+je*F);return(Ne>0?$e<0:$e>0)?null:this.at($e/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new Lt,Ys=new Js,Fo=new Oi,Pd=new B,Oo=new B,Bo=new B,zo=new B,Id=new B,Ld=new B,Dd=new B,Go=new me,ko=new me,Vo=new me,Sh=new Vt,Ho=new Vt,Nd=new B,Wo=new B,tn=class extends hn{constructor(e=new zt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Sh.fromBufferAttribute(a[c],t),o?Ho.addScaledVector(Sh,d):Ho.addScaledVector(Sh.sub(i),d))}i.add(Ho)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Fo.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Fo,Pd)===null||Ys.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],m=a[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,S=M;b<S;b+=3){let T=o.getX(b),u=o.getX(b+1),v=o.getX(b+2);s=Xo(this,m,e,i,c,h,d,T,u,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),b=o.getX(g+2);s=Xo(this,a,e,i,c,h,d,y,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],m=a[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,S=M;b<S;b+=3){let T=b,u=b+1,v=b+2;s=Xo(this,m,e,i,c,h,d,T,u,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){let y=g,M=g+1,b=g+2;s=Xo(this,a,e,i,c,h,d,y,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rm(n,e,t,i,s,r,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:n}}function Xo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Oo),n.getVertexAttribute("position",l,Bo),n.getVertexAttribute("position",c,zo);let h=rm(n,e,t,i,Oo,Bo,zo,Nd);if(h){let d=new B;Wr.getBarycoord(Nd,Oo,Bo,zo,d),s&&(n.getVertexAttribute("uv",o,Go),n.getVertexAttribute("uv",l,ko),n.getVertexAttribute("uv",c,Vo),h.uv=new me().addScaledVector(Go,d.x).addScaledVector(ko,d.y).addScaledVector(Vo,d.z)),r&&(n.getVertexAttribute("uv1",o,Go),n.getVertexAttribute("uv1",l,ko),n.getVertexAttribute("uv1",c,Vo),h.uv1=new me().addScaledVector(Go,d.x).addScaledVector(ko,d.y).addScaledVector(Vo,d.z)),a&&(n.getVertexAttribute("normal",o,Id),n.getVertexAttribute("normal",l,Ld),n.getVertexAttribute("normal",c,Dd),h.normal=new B().addScaledVector(Id,d.x).addScaledVector(Ld,d.y).addScaledVector(Dd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};Wr.getNormal(Oo,Bo,zo,f.normal),h.face=f,h.barycoord=d}return h}var Da=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Zt,h=Zt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=class extends Nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new Lt,Ud=new Lt,qo=[],Fd=new Yn,am=new Lt,va=new tn,ya=new Oi,Ks=class extends tn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),Fd.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),ya.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Ud.multiplyMatrices(i,Ir),va.matrixWorld=Ud,va.raycast(e,qo);for(let a=0,o=qo.length;a<o;a++){let l=qo[a];l.instanceId=r,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,$l,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Oi,om=new me(.5,.5),Yo=new B,Ms=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],_=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,m-_,S-y).normalize(),s[1].setComponents(c+a,p+h,m+_,S+y).normalize(),s[2].setComponents(c+o,p+d,m+x,S+M).normalize(),s[3].setComponents(c-o,p-d,m-x,S-M).normalize(),i)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,p-f,m-g,S-b).normalize();else if(s[4].setComponents(c-l,p-f,m-g,S-b).normalize(),t===li)s[5].setComponents(c+l,p+f,m+g,S+b).normalize();else if(t===Br)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=om.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new Lt,Ml=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xr=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new B,Sl=new B,Bd=new Lt,Ma=new Js,$o=new Oi,Th=new B,zd=new B,Tl=class extends hn{constructor(e=new zt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=bl.distanceTo(Sl);e.setAttribute("lineDistance",new at(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;Bd.copy(s).invert(),Ma.copy(e.ray).applyMatrix4(Bd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),M=Zo(this,e,Ma,l,m,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(_-1),g=h.getX(p),m=Zo(this,e,Ma,l,x,g,_-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=c){let m=Zo(this,e,Ma,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Zo(this,e,Ma,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(bl.fromBufferAttribute(o,s),Sl.fromBufferAttribute(o,r),t.distanceSqToSegment(bl,Sl,Th,zd)>i)return;Th.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Th);if(!(c<e.near||c>e.far))return{distance:c,point:zd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Gd=new B,kd=new B,Ua=class extends Tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gd.fromBufferAttribute(t,s),kd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gd.distanceTo(kd);e.setAttribute("lineDistance",new at(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bs=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new Lt,Nh=new Js,Jo=new Oi,Ko=new B,js=class extends hn{constructor(e=new zt,t=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Vd.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Vd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=f,x=p;_<x;_++){let g=c.getX(_);Ko.fromBufferAttribute(d,g),Hd(Ko,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,x=p;_<x;_++)Ko.fromBufferAttribute(d,_),Hd(Ko,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hd(n,e,t,i,s,r,a){let o=Nh.distanceSqToPoint(n);if(o<t){let l=new B;Nh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fa=class extends Vn{constructor(e=[],t=cs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Vn{constructor(e,t,i=Mi,s,r,a,o=Zt,l=Zt,c,h=Di,d=1){if(h!==Di&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends rs{constructor(e,t=Mi,i=cs,s,r,a=Zt,o=Zt,l,c=Di){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function _(x,g,m,y,M,b,S,T,u,v,E){let w=b/u,I=S/v,N=b/2,P=S/2,L=T/2,O=u+1,H=v+1,k=0,F=0,z=new B;for(let V=0;V<H;V++){let W=V*I-P;for(let J=0;J<O;J++){let ae=J*w-N;z[x]=ae*y,z[g]=W*M,z[m]=L,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=T>0?1:-1,h.push(z.x,z.y,z.z),d.push(J/u),d.push(1-V/v),k+=1}}for(let V=0;V<v;V++)for(let W=0;W<u;W++){let J=f+W+O*V,ae=f+W+O*(V+1),X=f+(W+1)+O*(V+1),he=f+(W+1)+O*V;l.push(J,ae,he),l.push(ae,X,he),F+=6}o.addGroup(p,F,E),p+=F,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},yi=class n extends zt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,_=i*2+r,x=s+1,g=new B,m=new B;for(let y=0;y<=_;y++){let M=0,b=0,S=0,T=0;if(y<=i){let E=y/i,w=E*Math.PI/2;b=-h-e*Math.cos(w),S=e*Math.sin(w),T=-e*Math.cos(w),M=E*d}else if(y<=i+r){let E=(y-i)/r;b=-h+E*t,S=e,T=0,M=d+E*f}else{let E=(y-i-r)/i,w=E*Math.PI/2;b=h+e*Math.sin(w),S=e*Math.cos(w),T=e*Math.sin(w),M=d+f+E*d}let u=Math.max(0,Math.min(1,M/p)),v=0;y===0?v=-.5/s:y===_&&(v=.5/s);for(let E=0;E<=s;E++){let w=E/s,I=w*Math.PI*2,N=Math.sin(I),P=Math.cos(I);m.x=-S*P,m.y=b,m.z=S*N,o.push(m.x,m.y,m.z),g.set(-S*P,T,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+v,u)}if(y>0){let E=(y-1)*x;for(let w=0;w<s;w++){let I=E+w,N=E+w+1,P=y*x+w,L=y*x+w+1;a.push(I,N,P),a.push(N,L,P)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qr=class n extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],_=0,x=[],g=i/2,m=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(p,2));function y(){let b=new B,S=new B,T=0,u=(t-e)/i;for(let v=0;v<=r;v++){let E=[],w=v/r,I=w*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,L=P*l+o,O=Math.sin(L),H=Math.cos(L);S.x=I*O,S.y=-w*i+g,S.z=I*H,d.push(S.x,S.y,S.z),b.set(O,u,H).normalize(),f.push(b.x,b.y,b.z),p.push(P,1-w),E.push(_++)}x.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let w=x[E][v],I=x[E+1][v],N=x[E+1][v+1],P=x[E][v+1];(e>0||E!==0)&&(h.push(w,I,P),T+=3),(t>0||E!==r-1)&&(h.push(I,N,P),T+=3)}c.addGroup(m,T,0),m+=T}function M(b){let S=_,T=new me,u=new B,v=0,E=b===!0?e:t,w=b===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*w,0),f.push(0,w,0),p.push(.5,.5),_++;let I=_;for(let N=0;N<=s;N++){let L=N/s*l+o,O=Math.cos(L),H=Math.sin(L);u.x=E*H,u.y=g*w,u.z=E*O,d.push(u.x,u.y,u.z),f.push(0,w,0),T.x=O*.5+.5,T.y=H*.5*w+.5,p.push(T.x,T.y),_++}for(let N=0;N<s;N++){let P=S+N,L=I+N;b===!0?h.push(L,L+1,P):h.push(L+1,L,P),v+=3}c.addGroup(m,v,b===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gn=class n extends At{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class n extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new B,b=new B,S=new B;for(let T=0;T<t.length;T+=3)p(t[T+0],M),p(t[T+1],b),p(t[T+2],S),l(M,b,S,y)}function l(y,M,b,S){let T=S+1,u=[];for(let v=0;v<=T;v++){u[v]=[];let E=y.clone().lerp(b,v/T),w=M.clone().lerp(b,v/T),I=T-v;for(let N=0;N<=I;N++)N===0&&v===T?u[v][N]=E:u[v][N]=E.clone().lerp(w,N/I)}for(let v=0;v<T;v++)for(let E=0;E<2*(T-v)-1;E++){let w=Math.floor(E/2);E%2===0?(f(u[v][w+1]),f(u[v+1][w]),f(u[v][w])):(f(u[v][w+1]),f(u[v+1][w+1]),f(u[v+1][w]))}}function c(y){let M=new B;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let y=new B;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(b,1-S)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],b=a[y+2],S=a[y+4],T=Math.max(M,b,S),u=Math.min(M,b,S);T>.9&&u<.1&&(M<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,M){let b=y*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function _(){let y=new B,M=new B,b=new B,S=new B,T=new me,u=new me,v=new me;for(let E=0,w=0;E<r.length;E+=9,w+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),T.set(a[w+0],a[w+1]),u.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),S.copy(y).add(M).add(b).divideScalar(3);let I=g(S);x(T,w+0,y,I),x(u,w+2,M,I),x(v,w+4,b,I)}}function x(y,M,b,S){S<0&&y.x===1&&(a[M]=y.x-1),b.x===0&&b.z===0&&(a[M]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},er=class n extends Qs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},jo=new B,Qo=new B,wh=new B,el=new Wr,Yr=class extends zt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ur*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f=new Map,p=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:x,b:g,c:m}=el;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),el.getNormal(wh),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let M=(y+1)%3,b=d[y],S=d[M],T=el[h[y]],u=el[h[M]],v=`${b}_${S}`,E=`${S}_${b}`,w=f.get(E);w?(wh.dot(w.normal)<=r&&(p.push(T.x,T.y,T.z),p.push(u.x,u.y,u.z)),f.set(E,null)):f.has(v)||f.set(v,{index0:c[y],index1:c[M],normal:wh.clone()})}}for(let _ of f.values())if(_){let{index0:x,index1:g}=_;jo.fromBufferAttribute(o,x),Qo.fromBufferAttribute(o,g),p.push(jo.x,jo.y,jo.z),p.push(Qo.x,Qo.y,Qo.z)}this.setAttribute("position",new at(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Lt;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends ei{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends $r{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Wd=new B,Xd=new B,Ah=new _u,Eh=new _u,Ch=new _u,Bi=class extends ei{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xd.subVectors(s[0],s[1]).add(s[0]),c=Xd);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Ah.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,x,g),Eh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,x,g),Ch.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,x,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Eh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ch.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Ah.calc(l),Eh.calc(l),Ch.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function lm(n,e){let t=1-n;return t*t*e}function cm(n,e){return 2*(1-n)*n*e}function hm(n,e){return n*n*e}function Ta(n,e,t,i){return lm(n,e)+cm(n,t)+hm(n,i)}function um(n,e){let t=1-n;return t*t*t*e}function dm(n,e){let t=1-n;return 3*t*t*n*e}function fm(n,e){return 3*(1-n)*n*n*e}function pm(n,e){return n*n*n*e}function wa(n,e,t,i,s){return um(n,e)+dm(n,t)+fm(n,i)+pm(n,s)}var Ga=class extends ei{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends ei{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y),wa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends ei{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ei{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends ei{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(e,s.x,r.x,a.x),Ta(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zi=class extends ei{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(e,s.x,r.x,a.x),Ta(e,s.y,r.y,a.y),Ta(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(qd(o,l.x,c.x,h.x,d.x),qd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Bi,CubicBezierCurve:Ga,CubicBezierCurve3:Al,EllipseCurve:$r,LineCurve:ka,LineCurve3:El,QuadraticBezierCurve:Va,QuadraticBezierCurve3:zi,SplineCurve:Ha}),Rl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$n=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ka(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Va(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ga(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new $r(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jt=class extends $n{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $n().fromJSON(s))}return this}};function mm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ym(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,d=l;for(let f=t;f<s;f+=t){let p=n[f],_=n[f+1];p<o&&(o=p),_<l&&(l=_),p>h&&(h=p),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Wa(r,a,t,o,l,c,0),a}function qf(n,e,t,i,s){let r;if(s===Im(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Yd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Yd(a/i|0,n[a],n[a+1],r);return r&&Zr(r,r.next)&&(qa(r),r=r.next),r}function tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zr(t,t.next)||$t(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&wm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_m(n,i,s,r):gm(n)){e.push(l.i,n.i,c.i),qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=xm(tr(n),e),Wa(n,e,t,i,s,r,2)):a===2&&vm(n,e,t,i,s,r):Wa(tr(n),e,t,i,s,r,1);break}}}function gm(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=p&&ba(s,o,r,l,a,c,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function _m(n,e,t,i){let s=n.prev,r=n,a=n.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),_=Math.min(h,d,f),x=Math.max(o,l,c),g=Math.max(h,d,f),m=Uh(p,_,e,t,i),y=Uh(x,g,e,t,i),M=n.prevZ,b=n.nextZ;for(;M&&M.z>=m&&b&&b.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&ba(o,h,l,d,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=x&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&ba(o,h,l,d,c,f,b.x,b.y)&&$t(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&ba(o,h,l,d,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&ba(o,h,l,d,c,f,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Zr(i,s)&&$f(i,t,t.next,s)&&Xa(i,s)&&Xa(s,i)&&(e.push(i.i,t.i,s.i),qa(t),qa(t.next),t=n=s),t=t.next}while(t!==n);return tr(t)}function vm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let l=Zf(a,o);a=tr(a,a.next),l=tr(l,l.next),Wa(a,e,t,i,s,r,0),Wa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ym(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=qf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Em(c))}s.sort(Mm);for(let r=0;r<s.length;r++)t=bm(s[r],t);return t}function Mm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function bm(n,e){let t=Sm(n,e);if(!t)return e;let i=Zf(t,n);return tr(i,i.next),tr(t,t.next)}function Sm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Zr(n,t))return t;do{if(Zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Yf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Xa(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Tm(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Tm(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function wm(n,e,t,i){let s=n;do s.z===0&&(s.z=Uh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Uh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Em(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ba(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Yf(n,e,t,i,s,r,a,o)}function Cm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Rm(n,e)&&(Xa(n,e)&&Xa(e,n)&&Pm(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Zr(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zr(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){let s=nl($t(n,e,t)),r=nl($t(n,e,i)),a=nl($t(t,i,n)),o=nl($t(t,i,e));return!!(s!==r&&a!==o||s===0&&tl(n,t,e)||r===0&&tl(n,i,e)||a===0&&tl(t,n,i)||o===0&&tl(t,e,i))}function tl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nl(n){return n>0?1:n<0?-1:0}function Rm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xa(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Pm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zf(n,e){let t=Fh(n.i,n.x,n.y),i=Fh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Yd(n,e,t,i){let s=Fh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Oh=class{static triangulate(e,t,i=2){return mm(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];$d(e),Zd(i,e);let a=e.length;t.forEach($d);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zd(i,t[l]);let o=Oh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $d(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var un=class n extends zt{constructor(e=new Jt([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Lm,M,b=!1,S,T,u,v;if(m){M=m.getSpacedPoints(h),b=!0,f=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ne),T=new B,u=new B,v=new B}f||(g=0,p=0,_=0,x=0);let E=o.extractPoints(c),w=E.shape,I=E.holes;!Li.isClockWise(w)&&(w=w.reverse());for(let ne=0,ue=I.length;ne<ue;ne++){let pe=I[ne];Li.isClockWise(pe)&&(I[ne]=pe.reverse())}function P(ne){let pe=10000000000000001e-36,Se=ne[0];for(let ge=1;ge<=ne.length;ge++){let We=ge%ne.length,Pe=ne[We],Ve=Pe.x-Se.x,le=Pe.y-Se.y,Be=Ve*Ve+le*le,U=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Se.x),Math.abs(Se.y)),yt=pe*U*U;if(Be<=yt){ne.splice(We,1),ge--;continue}Se=Pe}}P(w),I.forEach(P);let L=I.length,O=w;for(let ne=0;ne<L;ne++){let ue=I[ne];w=w.concat(ue)}function H(ne,ue,pe){return ue||rt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,pe)}let k=w.length;function F(ne,ue,pe){let Se,ge,We,Pe=ne.x-ue.x,Ve=ne.y-ue.y,le=pe.x-ne.x,Be=pe.y-ne.y,U=Pe*Pe+Ve*Ve,yt=Pe*Be-Ve*le;if(Math.abs(yt)>Number.EPSILON){let Qe=Math.sqrt(U),wt=Math.sqrt(le*le+Be*Be),_e=ue.x-Ve/Qe,ft=ue.y+Pe/Qe,Fe=pe.x-Be/wt,Ze=pe.y+le/wt,R=((Fe-_e)*Be-(Ze-ft)*le)/(Pe*Be-Ve*le);Se=_e+Pe*R-ne.x,ge=ft+Ve*R-ne.y;let A=Se*Se+ge*ge;if(A<=2)return new me(Se,ge);We=Math.sqrt(A/2)}else{let Qe=!1;Pe>Number.EPSILON?le>Number.EPSILON&&(Qe=!0):Pe<-Number.EPSILON?le<-Number.EPSILON&&(Qe=!0):Math.sign(Ve)===Math.sign(Be)&&(Qe=!0),Qe?(Se=-Ve,ge=Pe,We=Math.sqrt(U)):(Se=Pe,ge=Ve,We=Math.sqrt(U/2))}return new me(Se/We,ge/We)}let z=[];for(let ne=0,ue=O.length,pe=ue-1,Se=ne+1;ne<ue;ne++,pe++,Se++)pe===ue&&(pe=0),Se===ue&&(Se=0),z[ne]=F(O[ne],O[pe],O[Se]);let V=[],W,J=z.concat();for(let ne=0,ue=L;ne<ue;ne++){let pe=I[ne];W=[];for(let Se=0,ge=pe.length,We=ge-1,Pe=Se+1;Se<ge;Se++,We++,Pe++)We===ge&&(We=0),Pe===ge&&(Pe=0),W[Se]=F(pe[Se],pe[We],pe[Pe]);V.push(W),J=J.concat(W)}let ae;if(g===0)ae=Li.triangulateShape(O,I);else{let ne=[],ue=[];for(let pe=0;pe<g;pe++){let Se=pe/g,ge=p*Math.cos(Se*Math.PI/2),We=_*Math.sin(Se*Math.PI/2)+x;for(let Pe=0,Ve=O.length;Pe<Ve;Pe++){let le=H(O[Pe],z[Pe],We);De(le.x,le.y,-ge),Se===0&&ne.push(le)}for(let Pe=0,Ve=L;Pe<Ve;Pe++){let le=I[Pe];W=V[Pe];let Be=[];for(let U=0,yt=le.length;U<yt;U++){let Qe=H(le[U],W[U],We);De(Qe.x,Qe.y,-ge),Se===0&&Be.push(Qe)}Se===0&&ue.push(Be)}}ae=Li.triangulateShape(ne,ue)}let X=ae.length,he=_+x;for(let ne=0;ne<k;ne++){let ue=f?H(w[ne],J[ne],he):w[ne];b?(u.copy(S.normals[0]).multiplyScalar(ue.x),T.copy(S.binormals[0]).multiplyScalar(ue.y),v.copy(M[0]).add(u).add(T),De(v.x,v.y,v.z)):De(ue.x,ue.y,0)}for(let ne=1;ne<=h;ne++)for(let ue=0;ue<k;ue++){let pe=f?H(w[ue],J[ue],he):w[ue];b?(u.copy(S.normals[ne]).multiplyScalar(pe.x),T.copy(S.binormals[ne]).multiplyScalar(pe.y),v.copy(M[ne]).add(u).add(T),De(v.x,v.y,v.z)):De(pe.x,pe.y,d/h*ne)}for(let ne=g-1;ne>=0;ne--){let ue=ne/g,pe=p*Math.cos(ue*Math.PI/2),Se=_*Math.sin(ue*Math.PI/2)+x;for(let ge=0,We=O.length;ge<We;ge++){let Pe=H(O[ge],z[ge],Se);De(Pe.x,Pe.y,d+pe)}for(let ge=0,We=I.length;ge<We;ge++){let Pe=I[ge];W=V[ge];for(let Ve=0,le=Pe.length;Ve<le;Ve++){let Be=H(Pe[Ve],W[Ve],Se);b?De(Be.x,Be.y+M[h-1].y,M[h-1].x+pe):De(Be.x,Be.y,d+pe)}}}te(),ye();function te(){let ne=s.length/3;if(f){let ue=0,pe=k*ue;for(let Se=0;Se<X;Se++){let ge=ae[Se];je(ge[2]+pe,ge[1]+pe,ge[0]+pe)}ue=h+g*2,pe=k*ue;for(let Se=0;Se<X;Se++){let ge=ae[Se];je(ge[0]+pe,ge[1]+pe,ge[2]+pe)}}else{for(let ue=0;ue<X;ue++){let pe=ae[ue];je(pe[2],pe[1],pe[0])}for(let ue=0;ue<X;ue++){let pe=ae[ue];je(pe[0]+k*h,pe[1]+k*h,pe[2]+k*h)}}i.addGroup(ne,s.length/3-ne,0)}function ye(){let ne=s.length/3,ue=0;ce(O,ue),ue+=O.length;for(let pe=0,Se=I.length;pe<Se;pe++){let ge=I[pe];ce(ge,ue),ue+=ge.length}i.addGroup(ne,s.length/3-ne,1)}function ce(ne,ue){let pe=ne.length;for(;--pe>=0;){let Se=pe,ge=pe-1;ge<0&&(ge=ne.length-1);for(let We=0,Pe=h+g*2;We<Pe;We++){let Ve=k*We,le=k*(We+1),Be=ue+Se+Ve,U=ue+ge+Ve,yt=ue+ge+le,Qe=ue+Se+le;Ne(Be,U,yt,Qe)}}}function De(ne,ue,pe){l.push(ne),l.push(ue),l.push(pe)}function je(ne,ue,pe){$e(ne),$e(ue),$e(pe);let Se=s.length/3,ge=y.generateTopUV(i,s,Se-3,Se-2,Se-1);ct(ge[0]),ct(ge[1]),ct(ge[2])}function Ne(ne,ue,pe,Se){$e(ne),$e(ue),$e(Se),$e(ue),$e(pe),$e(Se);let ge=s.length/3,We=y.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);ct(We[0]),ct(We[1]),ct(We[3]),ct(We[1]),ct(We[2]),ct(We[3])}function $e(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function ct(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Dm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new n(i,e.options)}},Lm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[s*3],p=e[s*3+1],_=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(f,1-_),new me(x,1-m)]:[new me(o,1-l),new me(h,1-d),new me(p,1-_),new me(g,1-m)]}};function Dm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jr=class n extends Qs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},as=class n extends zt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new B,f=new me,p=new B,_=new B,x=new B,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(_)}for(let y=0;y<=t;y++){let M=i+y*h*s,b=Math.sin(M),S=Math.cos(M);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*b,d.y=e[T].y,d.z=e[T].x*S,a.push(d.x,d.y,d.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let u=l[3*T+0]*b,v=l[3*T+1],E=l[3*T+0]*S;c.push(u,v,E)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let b=M+y*e.length,S=b,T=b+e.length,u=b+e.length+1,v=b+1;r.push(S,T,v),r.push(u,v,T)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ya=class n extends Qs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nt=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,p=[],_=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let M=0;M<c;M++){let b=M*d-r;_.push(b,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,b=y+c*(m+1),S=y+1+c*(m+1),T=y+1+c*m;p.push(M,b,T),p.push(b,S,T)}this.setIndex(p),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $a=class n extends zt{constructor(e=new Jt([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(h){let d=s.length/3,f=h.extractPoints(t),p=f.shape,_=f.holes;Li.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=_.length;g<m;g++){let y=_[g];Li.isClockWise(y)===!0&&(_[g]=y.reverse())}let x=Li.triangulateShape(p,_);for(let g=0,m=_.length;g<m;g++){let y=_[g];p=p.concat(y)}for(let g=0,m=p.length;g<m;g++){let y=p[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],M=y[0]+d,b=y[1]+d,S=y[2]+d;i.push(M,b,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Nm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Nm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var an=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,f=new B,p=[],_=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],M=m/i,b=a+M*o,S=e*Math.cos(b),T=Math.sqrt(e*e-S*S),u=0;m===0&&a===0?u=.5/t:m===i&&l===Math.PI&&(u=-.5/t);for(let v=0;v<=t;v++){let E=v/t,w=s+E*r;d.x=-T*Math.cos(w),d.y=S,d.z=T*Math.sin(w),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(E+u,1-M),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let M=h[m][y+1],b=h[m][y],S=h[m+1][y],T=h[m+1][y+1];(m!==0||a>0)&&p.push(M,b,T),(m!==i-1||l<Math.PI)&&p.push(b,S,T)}this.setIndex(p),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Za=class n extends Qs{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new B,p=new B,_=new B;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),_.subVectors(p,f).normalize(),h.push(_.x,_.y,_.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(m,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ja=class n extends zt{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],d=new B,f=new B,p=new B,_=new B,x=new B,g=new B,m=new B;for(let M=0;M<=i;++M){let b=M/i*r*Math.PI*2;y(b,r,a,e,p),y(b+.01,r,a,e,_),g.subVectors(_,p),m.addVectors(_,p),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let S=0;S<=s;++S){let T=S/s*Math.PI*2,u=-t*Math.cos(T),v=t*Math.sin(T);d.x=p.x+(u*m.x+v*x.x),d.y=p.y+(u*m.y+v*x.y),d.z=p.z+(u*m.z+v*x.z),l.push(d.x,d.y,d.z),f.subVectors(d,p).normalize(),c.push(f.x,f.y,f.z),h.push(M/i),h.push(S/s)}}for(let M=1;M<=i;M++)for(let b=1;b<=s;b++){let S=(s+1)*(M-1)+(b-1),T=(s+1)*M+(b-1),u=(s+1)*M+b,v=(s+1)*(M-1)+b;o.push(S,T,v),o.push(T,u,v)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2));function y(M,b,S,T,u){let v=Math.cos(M),E=Math.sin(M),w=S/b*M,I=Math.cos(w);u.x=T*(2+I)*.5*v,u.y=T*(2+I)*E*.5,u.z=T*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ti=class n extends zt{constructor(e=new zi(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new me,h=new B,d=[],f=[],p=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(p,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),y(),m()}function g(M){h=e.getPointAt(M/t,h);let b=a.normals[M],S=a.binormals[M];for(let T=0;T<=s;T++){let u=T/s*Math.PI*2,v=Math.sin(u),E=-Math.cos(u);l.x=E*b.x+v*S.x,l.y=E*b.y+v*S.y,l.z=E*b.z+v*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let S=(s+1)*(M-1)+(b-1),T=(s+1)*M+(b-1),u=(s+1)*M+b,v=(s+1)*(M-1)+b;_.push(S,T,v),_.push(T,u,v)}}function y(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Jd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let s in i)e[s]=i[s]}return e}function Jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Um(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Jf={clone:hr,merge:Fn},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pl=class extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ka=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},os=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function il(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,o=2*t-i;break;case Dh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,l=2*i-t;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(i-t)/(s-t),x=_*_,g=x*_,m=-f*g+2*f*x-f*_,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,M=(-1-p)*g+(1.5+p)*x+.5*_,b=p*g-p*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+M*a[l+S]+b*a[d+S];return r}},Dl=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Nl=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ul=class extends Ss{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-t)/(s-t),x=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*_;return r}let f=o*2,p=e-1;for(let _=0;_!==o;++_){let x=a[c+_],g=a[l+_],m=p*f+_*2,y=d[m],M=d[m+1],b=e*f+_*2,S=h[b],T=h[b+1],u=zm(i,t,y,S,s);r[_]=Kf(u,x,M,T,g)}return r}};function Kf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Bm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Kf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),il(e.settings)&&(i.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;il(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;il(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&A0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let _=0;_!==i;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=_l;var Ts=class extends ii{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Aa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ii{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Aa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="vector";var Gl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Gl,kl=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sn=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rh=new Lt,Qd=new B,ef=new B,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=new B,rl=new Ui,Pi=new B,Qa=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(sl,rl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new B,tf=new me,nf=new me,Tn=class extends Qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bh=class extends Kr{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},eo=class extends nr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zh=class extends Kr{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},hi=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},to=class extends Qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gh=class extends Kr{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dr=-90,Nr=1,jr=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Vl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",Gm=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",km="[^"+vu.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",yu),Hm=/(WCOD+)?/.source.replace("WCOD",km),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),qm=new RegExp("^"+Vm+Hm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],al=["__proto__","constructor","prototype"],kh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(al.includes(i)||al.includes(t.objectIndex)||al.includes(s)||al.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=kh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var sf=new Lt,ir=class{constructor(e,t,i=0,s=1/0){this.ray=new Js(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,i=[]){return Vh(e,this,i,t),i.sort(rf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vh(e[s],this,i,t);return i.sort(rf),i}};function rf(n,e){return n.distance-e.distance}function Vh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Vh(r[a],e,t,!0)}}var Hh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Mu(n,e,t,i){let s=$m(i);switch(t){case ou:return n*e;case $l:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case Rs:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case lu:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case Kl:return n*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case co:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bc:case Sc:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wc:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ho:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $m(n){switch(n){case Zn:case iu:return{byteLength:1,components:1};case ta:case su:case bi:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Mi:case Xl:case si:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Km(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let _=1;_<f.length;_++){let x=f[p],g=f[_];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let _=0,x=f.length;_<x;_++){let g=f[_];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ANISOTROPY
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Zg=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,v_=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,b_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,T_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:_g,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:yg,common:Mg,defaultnormal_vertex:bg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Tg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Eg,colorspace_pars_fragment:Cg,envmap_fragment:Rg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Ug,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:kg,lights_pars_begin:Vg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:$g,lights_physical_pars_fragment:Zg,lights_fragment_begin:Jg,lights_fragment_maps:Kg,lights_fragment_end:jg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:o1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:c1,morphinstance_vertex:h1,morphcolor_vertex:u1,morphnormal_vertex:d1,morphtarget_pars_vertex:f1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:_1,normal_pars_vertex:x1,normal_vertex:v1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:T1,opaque_fragment:w1,packing:A1,premultiplied_alpha_fragment:E1,project_vertex:C1,dithering_fragment:R1,dithering_pars_fragment:P1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:N1,shadowmap_vertex:U1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:z1,skinnormal_vertex:G1,specularmap_fragment:k1,specularmap_pars_fragment:V1,tonemapping_fragment:H1,tonemapping_pars_fragment:W1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:$1,uv_vertex:Z1,worldpos_vertex:J1,background_vert:K1,background_frag:j1,backgroundCube_vert:Q1,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distance_vert:r_,distance_frag:a_,equirect_vert:o_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:__,meshnormal_frag:x_,meshphong_vert:v_,meshphong_frag:y_,meshphysical_vert:M_,meshphysical_frag:b_,meshtoon_vert:S_,meshtoon_frag:T_,points_vert:w_,points_frag:A_,shadow_vert:E_,shadow_frag:C_,sprite_vert:R_,sprite_frag:P_},go=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:rr});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===or&&(t.minFilter=kn),new jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new tn(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===cs||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(n,e,t){return new go(n,{minFilter:or,generateMipmaps:e,type:bi,colorSpace:Ea,depthBuffer:t})}function ra(n,e,t){return new Gi({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:An,blending:rr,depthTest:!1,depthWrite:!1})}function Qf(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I_=256,tp=256,L_=512,Tu=class{constructor(e){this._cubeMapGenerator=new Pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fo(6/r),16),I_),o=Math.min(2*a,tp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ic(a,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=D_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cs||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fo(s),tp),L_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function D_(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Xi={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Xi.physical={uniforms:Fn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Cc={r:0,b:0,g:0},N_=new Lt,Mp=new pt;Mp.set(-1,0,0,0,1,0,0,0,1);function U_(n,e,t,i,s,r){let a=new He(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,p=new WeakMap,_=null;function x(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let u=T.mapping;(u===cs||u===Cs||u===io||u===so)&&S.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(S):T=e.get(T)}return T}function g(S){let T=S.background,u=p.get(S);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},p.set(S,u));let v=S.backgroundBlurriness;if(u.texture!==T||u.version!==T.pmremVersion||u.blurriness!==v){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;_===null&&(_=new Tu(n)),u.renderTarget=_.fromTexture(T,v,u.renderTarget),u.texture!==T&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),T.addEventListener("dispose",u.onTextureDispose),u.texture=T),u.version=T.pmremVersion,u.blurriness=v}return u.renderTarget.texture}function m(S){let T=!1,u=x(S);u===null?M(a,o):u&&u.isColor&&(M(u,1),T=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,T){let u=x(T);u&&u.isCubeTexture?(c===void 0&&(c=new tn(new Yt(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:hr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(T.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=Pt.getTransfer(u.colorSpace)!==Ot,(h!==u||d!==u.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new tn(new nt(2,2),new Gi({name:"BackgroundMaterial",uniforms:hr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(u.colorSpace)!==Ot,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||d!==u.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,T){S.getRGB(Cc,xu(n)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:y,dispose:b}}function F_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(I,N,P,L,O){let H=!1,k=d(I,L,P,N);r!==k&&(r=k,c(r.object)),H=p(I,L,P,O),H&&_(I,L,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(I,N,P,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,N,P,L){let O=L.wireframe===!0,H=i[N.id];H===void 0&&(H={},i[N.id]=H);let k=I.isInstancedMesh===!0?I.id:0,F=H[k];F===void 0&&(F={},H[k]=F);let z=F[P.id];z===void 0&&(z={},F[P.id]=z);let V=z[O];return V===void 0&&(V=f(l()),z[O]=V),V}function f(I){let N=[],P=[],L=[];for(let O=0;O<t;O++)N[O]=0,P[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,N,P,L){let O=r.attributes,H=N.attributes,k=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let W=O[z],J=H[z];if(J===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function _(I,N,P,L){let O={},H=N.attributes,k=0,F=P.getAttributes();for(let z in F)if(F[z].location>=0){let W=H[z];W===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let J={};J.attribute=W,W&&W.data&&(J.data=W.data),O[z]=J,k++}r.attributes=O,r.attributesNum=k,r.index=L}function x(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let P=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;P[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),O[I]!==N&&(n.vertexAttribDivisor(I,N),O[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,L=N.length;P<L;P++)N[P]!==I[P]&&(n.disableVertexAttribArray(P),N[P]=0)}function M(I,N,P,L,O,H,k){k===!0?n.vertexAttribIPointer(I,N,P,O,H):n.vertexAttribPointer(I,N,P,L,O,H)}function b(I,N,P,L){x();let O=L.attributes,H=P.getAttributes(),k=N.defaultAttributeValues;for(let F in H){let z=H[F];if(z.location>=0){let V=O[F];if(V===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let W=V.normalized,J=V.itemSize,ae=e.get(V);if(ae===void 0)continue;let X=ae.buffer,he=ae.type,te=ae.bytesPerElement,ye=he===n.INT||he===n.UNSIGNED_INT||V.gpuType===Xl;if(V.isInterleavedBufferAttribute){let ce=V.data,De=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,je=V.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ne=0;Ne<z.locationSize;Ne++)m(z.location+Ne,ce.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<z.locationSize;Ne++)g(z.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ne=0;Ne<z.locationSize;Ne++)M(z.location+Ne,J/z.locationSize,he,W,De*te,(je+J/z.locationSize*Ne)*te,ye)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)m(z.location+ce,V.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<z.locationSize;ce++)g(z.location+ce);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ce=0;ce<z.locationSize;ce++)M(z.location+ce,J/z.locationSize,he,W,J*te,J/z.locationSize*ce*te,ye)}}else if(k!==void 0){let W=k[F];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(z.location,W);break;case 3:n.vertexAttrib3fv(z.location,W);break;case 4:n.vertexAttrib4fv(z.location,W);break;default:n.vertexAttrib1fv(z.location,W)}}}}y()}function S(){E();for(let I in i){let N=i[I];for(let P in N){let L=N[P];for(let O in L){let H=L[O];for(let k in H)h(H[k].object),delete H[k];delete L[O]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let P in N){let L=N[P];for(let O in L){let H=L[O];for(let k in H)h(H[k].object),delete H[k];delete L[O]}}delete i[I.id]}function u(I){for(let N in i){let P=i[N];for(let L in P){let O=P[L];if(O[I.id]===void 0)continue;let H=O[I.id];for(let k in H)h(H[k].object),delete H[k];delete O[I.id]}}}function v(I){for(let N in i){let P=i[N],L=I.isInstancedMesh===!0?I.id:0,O=P[L];if(O!==void 0){for(let H in O){let k=O[H];for(let F in k)h(k[F].object),delete k[F];delete O[H]}delete P[L],Object.keys(P).length===0&&delete i[N]}}}function E(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:u,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function O_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Si&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let v=u===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Zn&&u!==si&&!v&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:T}}function z_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xi,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,M=y*4,b=m.clippingState||null;l.value=b,b=h(_,f,M,p);for(let S=0;S!==M;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,p,_){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,_!==!0||g===null){let m=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,b=p;M!==x;++M,b+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var np=256,G_=3,k_=20,bp=256,Sp=16,V_=3,H_=new B,W_=new He,sa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=H_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(W_));let g=new jr(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=_,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(np,fo(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Cs?this._setSize(e.image.length===0?np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ic(e,!1,!1),i=Math.log2(e)-G_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ic(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X_(),this._integrationMaterial=q_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Y_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function X_(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function q_(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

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
	`)}function Y_(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function $_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===io||p===so)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let x=new go(_.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,_=p===io||p===so,x=p===cs||p===Cs;if(_||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new sa(n)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return _&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new sa(n)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===io?f.mapping=cs:p===so&&(f.mapping=Cs),f}function l(f){let p=0,_=6;for(let x=0;x<_;x++)f[x]!==void 0&&p++;return p===_}function c(f){let p=f.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Z_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ci("WebGLRenderer: "+i+" extension not supported."),s}}}function J_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(e.remove(x),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(_){let x=_.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function d(_){let x=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,M=g.count>=65535?La:Ia,b=new M(Math.ceil(y/3)*6,1),S=b.array;if(x!==null){let u=x.array;m=x.version;for(let v=0,E=0;v<y;v+=3){let w=u[v+0],I=u[v+1],N=u[v+2];S[E++]=w,S[E++]=I,S[E++]=I,S[E++]=N,S[E++]=N,S[E++]=w}}else{m=g.version;for(let u=0,v=0;u<y;u+=3){let E=u+0,w=u+1,I=u+2;S[v++]=E,S[v++]=w,S[v++]=w,S[v++]=I,S[v++]=I,S[v++]=E}}b.version=m;let T=r.get(_);T&&e.remove(T),r.set(_,b)}function f(_){let x=r.get(_);if(x){let g=_.index;g!==null&&x.version<g.version&&d(_)}else d(_);return r.get(_)}function p(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function K_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Q_(n,e,t){let i=new WeakMap,s=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let E=function(){u.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;p===!0&&(M=1),_===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*S*4*d),u=new Pa(T,b,S,d);u.type=si,u.needsUpdate=!0;let v=M*4;for(let w=0;w<d;w++){let I=g[w],N=m[w],P=y[w],L=b*S*4*w;for(let O=0;O<I.count;O++){let H=O*v;p===!0&&(s.fromBufferAttribute(I,O),T[L+H+0]=s.x,T[L+H+1]=s.y,T[L+H+2]=s.z,T[L+H+3]=0),_===!0&&(s.fromBufferAttribute(N,O),T[L+H+4]=s.x,T[L+H+5]=s.y,T[L+H+6]=s.z,T[L+H+7]=0),x===!0&&(s.fromBufferAttribute(P,O),T[L+H+8]=s.x,T[L+H+9]=s.y,T[L+H+10]=s.z,T[L+H+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:u,size:new me(b,S)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ex(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var tx={[Zh]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[no]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function nx(n,e,t,i,s,r){let a=new Qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new tn(h,d),p=new to(-1,1,1,-1,0,1),_=null,x=null,g=!1,m,y=null,M=[],b=!1,S=performance.now();this.setSize=function(T,u){a.setSize(T,u),o!==null&&o.setSize(T,u),l!==null&&l.setSize(T,u);for(let v=0;v<M.length;v++){let E=M[v];E.setSize&&E.setSize(T,u)}},this.setEffects=function(T){M=T,b=M.length>0&&M[0].isRenderPass===!0;let u=a.width,v=a.height;M.length>0&&o===null&&(o=new Qn(u,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(u,v,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(w=>w.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new rs(u,v),r===!0&&(c.format=Hi,c.type=lr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(u,v),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,u){if(g||T.toneMapping===Vi&&M.length===0)return!1;if(y=u,u!==null){let v=u.width,E=u.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return b===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=m,g=!0;let u=performance.now(),v=(u-S)/1e3;S=u;let E=a,w=o;for(let I=0;I<M.length;I++){let N=M[I];N.enabled!==!1&&(N.render(T,w,E,v),N.needsSwap!==!1&&(E=w,w=w===o?l:o))}if(_!==T.outputColorSpace||x!==T.toneMapping){_=T.outputColorSpace,x=T.toneMapping,d.defines={},Pt.getTransfer(_)===Ot&&(d.defines.SRGB_TRANSFER="");let I=tx[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(y),T.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Tp=new Vn,wp=new rs(1,1),Ap=new Ba(1),Ep=new Pa,Cp=new yl,Rp=new Fa,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dc(n,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,i))return;op.set(i),n.uniformMatrix2fv(this.addr,!1,op),xn(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),xn(t,i)}}function cx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,i))return;rp.set(i),n.uniformMatrix4fv(this.addr,!1,rp),xn(t,i)}}function hx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Nc(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nc(wp):r=Tp,t.setTexture2D(e||r,s)}function vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cp,s)}function yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nc(Ap):r=Rp,t.setTextureCube(e||r,s)}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ep,s)}function bx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}function Sx(n,e){n.uniform1fv(this.addr,e)}function Tx(n,e){let t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function wx(n,e){let t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function Ax(n,e){let t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Ex(n,e){let t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){let t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rx(n,e){let t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Px(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function Lx(n,e){n.uniform3iv(this.addr,e)}function Dx(n,e){n.uniform4iv(this.addr,e)}function Nx(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function Fx(n,e){n.uniform3uiv(this.addr,e)}function Ox(n,e){n.uniform4uiv(this.addr,e)}function Bx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nc(wp):a=Tp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cp,r[a])}function Gx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nc(Ap):a=Rp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kx(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function Vx(n){switch(n){case 5126:return Sx;case 35664:return Tx;case 35665:return wx;case 35666:return Ax;case 35674:return Ex;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return kx}}var wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bx(t.type)}},Au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function lp(n,e){n.seq.push(e),n.map[e.id]=e}function Hx(n,e,t){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lp(t,c===void 0?new wu(o,n,e):new Au(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Eu(o),lp(t,d)),t=d}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function cp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wx=37297,Xx=0;function qx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var hp=new pt;function Yx(n){Pt._getMatrix(hp,Pt.workingColorSpace,n);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case Ca:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function up(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qx(n.getShaderSource(e),o)}else return r}function $x(n,e){let t=Yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zx={[Zh]:"Linear",[Jh]:"Reinhard",[Kh]:"Cineon",[jh]:"ACESFilmic",[eu]:"AgX",[no]:"Neutral",[Qh]:"Custom"};function Jx(n,e){let t=Zx[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new B;function Kx(){Pt.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Qx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ev(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function mo(n){return n!==""}function dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(n){return n.replace(tv,nv)}function nv(n,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cu(t)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(n){return n.replace(iv,sv)}function sv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var rv={[sr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function av(n){return rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ov={[Cs]:"ENVMAP_MODE_REFRACTION"};function lv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function hv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cv[n.combine]||"ENVMAP_BLENDING_NONE"}function uv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=av(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lv(t),d=hv(t),f=jx(t),p=Qx(r),_=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(x=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Cu(a),a=dp(a,t),a=fp(a,t),o=Cu(o),o=dp(o,t),o=fp(o,t),a=pp(a),o=pp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,M=m+g+o,b=cp(s,s.VERTEX_SHADER,y),S=cp(s,s.FRAGMENT_SHADER,M);s.attachShader(_,b),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(w){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",L=I.trim(),O=N.trim(),H=P.trim(),k=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,S);else{let z=up(s,b,"vertex"),V=up(s,S,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+z+`
`+V)}else L!==""?it("WebGLProgram: Program Info Log:",L):(O===""||H==="")&&(F=!1);F&&(w.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:g}})}s.deleteShader(b),s.deleteShader(S),u=new ia(s,_),v=ev(s,_)}let u;this.getUniforms=function(){return u===void 0&&T(this),u};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,Wx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}var dv=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pu(e),t.set(e,i)),i}},Pu=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function fv(n){return n===Rs||n===co||n===ho}function pv(n,e,t,i,s,r){let a=new kr,o=new Ru,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,v,E,w,I,N){let P=w.fog,L=I.geometry,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?w.environment:null,H=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,k=e.get(u.envMap||O,H),F=f[u.type],z=i.precision;u.precision!==null&&(z=i.getMaxPrecision(u.precision),z!==u.precision&&it("WebGLProgram.getParameters:",u.precision,"not supported, using",z,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=V!==void 0?V.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let ae,X,he,te;if(F){let Ue=Xi[F];ae=Ue.vertexShader,X=Ue.fragmentShader}else{ae=u.vertexShader,X=u.fragmentShader;let Ue=o.getVertexShaderStage(u),St=o.getFragmentShaderStage(u);o.update(u,Ue,St),he=Ue.id,te=St.id}let ye=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,je=I.isBatchedMesh===!0,Ne=!!u.map,$e=!!u.matcap,ct=!!k,ne=ct&&k.isPMREMTexture===!0,ue=!!u.aoMap,pe=!!u.lightMap,Se=!!u.bumpMap&&u.wireframe===!1,ge=!!u.normalMap,We=!!u.displacementMap,Pe=!!u.emissiveMap,Ve=!!u.metalnessMap,le=!!u.roughnessMap,Be=u.anisotropy>0,U=u.clearcoat>0,yt=u.diffuseRoughness>0,Qe=u.dispersion>0,wt=u.retroreflectivity>0,_e=u.iridescence>0,ft=u.sheen>0,Fe=u.transmission>0,Ze=Be&&!!u.anisotropyMap,R=U&&!!u.clearcoatMap,A=U&&!!u.clearcoatNormalMap,q=U&&!!u.clearcoatRoughnessMap,oe=yt&&!!u.diffuseRoughnessMap,re=_e&&!!u.iridescenceMap,be=_e&&!!u.iridescenceThicknessMap,Me=ft&&!!u.sheenColorMap,Q=ft&&!!u.sheenRoughnessMap,se=!!u.specularMap,Te=!!u.specularColorMap,ke=!!u.specularIntensityMap,D=Fe&&!!u.transmissionMap,ee=Fe&&!!u.thicknessMap,fe=!!u.gradientMap,ve=!!u.alphaMap,Ee=u.alphaTest>0,Ie=!!u.alphaHash,st=!!u.extensions,de=Vi;u.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(de=n.toneMapping);let gt=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:F,shaderType:u.type,shaderName:u.name,vertexShader:ae,fragmentShader:X,defines:u.defines,customVertexShaderID:he,customFragmentShaderID:te,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:z,batching:je,batchingColor:je&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ne,matcap:$e,envMap:ct,envMapMode:ct&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?gt.length-1:null,envMapSize:ne?gt[0].width:null,aoMap:ue,lightMap:pe,bumpMap:Se,normalMap:ge,displacementMap:We,emissiveMap:Pe,normalMapObjectSpace:ge&&u.normalMapType===If,normalMapTangentSpace:ge&&u.normalMapType===uo,packedNormalMap:ge&&u.normalMapType===uo&&fv(u.normalMap.format),metalnessMap:Ve,roughnessMap:le,anisotropy:Be,anisotropyMap:Ze,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:yt,diffuseRoughnessMap:oe,dispersion:Qe,retroreflection:wt,iridescence:_e,iridescenceMap:re,iridescenceThicknessMap:be,sheen:ft,sheenColorMap:Me,sheenRoughnessMap:Q,specularMap:se,specularColorMap:Te,specularIntensityMap:ke,transmission:Fe,transmissionMap:D,thicknessMap:ee,gradientMap:fe,opaque:u.transparent===!1&&u.blending===ea&&u.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ee,alphaHash:Ie,combine:u.combine,mapUv:Ne&&p(u.map.channel),aoMapUv:ue&&p(u.aoMap.channel),lightMapUv:pe&&p(u.lightMap.channel),bumpMapUv:Se&&p(u.bumpMap.channel),normalMapUv:ge&&p(u.normalMap.channel),displacementMapUv:We&&p(u.displacementMap.channel),emissiveMapUv:Pe&&p(u.emissiveMap.channel),metalnessMapUv:Ve&&p(u.metalnessMap.channel),roughnessMapUv:le&&p(u.roughnessMap.channel),anisotropyMapUv:Ze&&p(u.anisotropyMap.channel),clearcoatMapUv:R&&p(u.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(u.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(u.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(u.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(u.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(u.sheenRoughnessMap.channel),specularMapUv:se&&p(u.specularMap.channel),specularColorMapUv:Te&&p(u.specularColorMap.channel),specularIntensityMapUv:ke&&p(u.specularIntensityMap.channel),transmissionMapUv:D&&p(u.transmissionMap.channel),thicknessMapUv:ee&&p(u.thicknessMap.channel),alphaMapUv:ve&&p(u.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||Be),vertexNormals:!!L.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ne||ve),fog:!!P,useFog:u.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:J,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Ne&&u.map.isVideoTexture===!0&&Pt.getTransfer(u.map.colorSpace)===Ot,decodeVideoTextureEmissive:Pe&&u.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(u.emissiveMap.colorSpace)===Ot,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===ki,flipSided:u.side===An,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:st&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&u.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let E in u.defines)v.push(E),v.push(u.defines[E]);return u.isRawShaderMaterial===!1&&(g(v,u),m(v,u)),v.push(u.customProgramCacheKey),v.join()}function g(u,v){u.push(v.precision),u.push(v.outputColorSpace),u.push(v.envMapMode),u.push(v.envMapPMREM),u.push(v.envMapMaxLod),u.push(v.envMapSize),u.push(v.mapUv),u.push(v.alphaMapUv),u.push(v.lightMapUv),u.push(v.aoMapUv),u.push(v.bumpMapUv),u.push(v.normalMapUv),u.push(v.displacementMapUv),u.push(v.emissiveMapUv),u.push(v.metalnessMapUv),u.push(v.roughnessMapUv),u.push(v.anisotropyMapUv),u.push(v.clearcoatMapUv),u.push(v.clearcoatNormalMapUv),u.push(v.clearcoatRoughnessMapUv),u.push(v.diffuseRoughnessMapUv),u.push(v.iridescenceMapUv),u.push(v.iridescenceThicknessMapUv),u.push(v.sheenColorMapUv),u.push(v.sheenRoughnessMapUv),u.push(v.specularMapUv),u.push(v.specularColorMapUv),u.push(v.specularIntensityMapUv),u.push(v.transmissionMapUv),u.push(v.thicknessMapUv),u.push(v.combine),u.push(v.fogExp2),u.push(v.sizeAttenuation),u.push(v.morphTargetsCount),u.push(v.numSunLights),u.push(v.numDirLights),u.push(v.numPointLights),u.push(v.numSpotLights),u.push(v.numSpotLightMaps),u.push(v.numHemiLights),u.push(v.numRectAreaLights),u.push(v.numSunLightShadows),u.push(v.numDirLightShadows),u.push(v.numPointLightShadows),u.push(v.numSpotLightShadows),u.push(v.numSpotLightShadowsWithMaps),u.push(v.numLightProbeGrids),u.push(v.shadowMapType),u.push(v.toneMapping),u.push(v.numClippingPlanes),u.push(v.numClipIntersection),u.push(v.depthPacking)}function m(u,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function y(u){let v=f[u.type],E;if(v){let w=Xi[v];E=Jf.clone(w.uniforms)}else E=u.uniforms;return E}function M(u,v){let E=h.get(v);return E!==void 0?++E.usedTimes:(E=new uv(n,v,u,s),c.push(E),h.set(v,E)),E}function b(u){if(--u.usedTimes===0){let v=c.indexOf(u);c[v]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function S(u){o.remove(u)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:T}}function mv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,_,x,g,m){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:_,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=_,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,p,_,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(f,p,_,x,g,m);_.transmission>0?i.push(M):_.transparent===!0?s.push(M):t.push(M)}function c(f,p,_,x,g,m){let y=o(f,p,_,x,g,m);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,p){t.length>1&&t.sort(f||gv),i.length>1&&i.sort(p||gp),s.length>1&&s.sort(p||gp)}function d(){for(let f=e,p=n.length;f<p;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function _v(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new _p,n.set(i,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new He};break;case"SpotLight":t={position:new B,direction:new B,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function vv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yv=0;function Mv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bv(n){let e=new xv,t=vv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Lt,a=new Lt;function o(c){let h=0,d=0,f=0,p=0,_=0,x=0,g=0,m=0,y=0,M=0,b=0,S=0,T=0,u=0,v=0,E=0;c.sort(Mv);for(let I=0,N=c.length;I<N;I++){let P=c[I],L=P.color,O=P.intensity,H=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Rs?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*O,d+=L.g*O,f+=L.b*O;else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,V=t.get(P);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[_]=V,i.sunShadowMap[_]=k;let W=z.getViewportCount();for(let J=0;J<W;J++)i.sunShadowMatrix[x+J]=z.getMatrix(J),i.sunShadowCascade[x+J]=z._cascadeData[J];x+=W,_++}i.sun[p]=F,p++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,V=t.get(P);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=P.shadow.matrix,S++}i.directional[g]=F,g++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(L).multiplyScalar(O),F.distance=H,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[y]=F;let z=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=z.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=k,u++}y++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(L).multiplyScalar(O),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=F,M++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let z=P.shadow,V=t.get(P);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=P.shadow.matrix,T++}i.point[m]=F,m++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(O),F.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[b]=F,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let w=i.hash;(w.sunLength!==p||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==M||w.hemiLength!==b||w.numSunShadows!==_||w.numDirectionalShadows!==S||w.numPointShadows!==T||w.numSpotShadows!==u||w.numSpotMaps!==v)&&(i.sun.length=p,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=u,i.spotShadowMap.length=u,i.spotLightMatrix.length=u+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,w.sunLength=p,w.directionalLength=g,w.pointLength=m,w.spotLength=y,w.rectAreaLength=M,w.hemiLength=b,w.numSunShadows=_,w.numDirectionalShadows=S,w.numPointShadows=T,w.numSpotShadows=u,w.numSpotMaps=v,i.version=yv++)}function l(c,h){let d=0,f=0,p=0,_=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=i.spot[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function xp(n){let e=new bv(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xp(n),e.set(s,[o])):r>=a.length?(o=new xp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,Av=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ev=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],vp=new Lt,po=new B,Su=new B;function Cv(n,e,t){let i=new Ms,s=new me,r=new me,a=new Vt,o=new os,l=new Il,c={},h=t.maxTextureSize,d={[Es]:An,[An]:Es,[ki]:ki},f=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Tv,fragmentShader:wv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new zt;_.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(T,u,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===lf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(rr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&u.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=T.length;L<O;L++){let H=T[L],k=H.shadow;if(k===void 0){it("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let F=k.getFrameExtents();s.multiply(F),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,k.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Qr){if(H.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qn(s.x,s.y,{format:Rs,type:bi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new rs(s.x,s.y,si),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt}else H.isPointLight?(k.map=new go(s.x),k.map.depthTexture=new Ba(s.x,Mi)):(k.map=new Qn(s.x,s.y),k.map.depthTexture=new rs(s.x,s.y,Mi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Di,this.type===sr?(k.map.depthTexture.compareFunction=z?hu:cu,k.map.depthTexture.minFilter=kn,k.map.depthTexture.magFilter=kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,v);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let J=0;J<V;J++){let ae=k.getCamera(J);if(H.isPointLight){let X=k.camera,he=k.matrix,te=H.distance||X.far;te!==X.far&&(X.far=te,X.updateProjectionMatrix()),po.setFromMatrixPosition(H.matrixWorld),X.position.copy(po),Su.copy(X.position),Su.add(Av[J]),X.up.copy(Ev[J]),X.lookAt(Su),X.updateMatrixWorld(),he.makeTranslation(-po.x,-po.y,-po.z),vp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(vp,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,J),n.clear();else{J===0&&(n.setRenderTarget(k.map),n.clear());let X=k.getViewport(J);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=k.getFrustum(J),b(u,v,ae,H,W,this.type)}k.isPointLightShadow!==!0&&this.type===Qr&&y(k,v),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,w,I)};function y(T,u){let v=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qn(s.x,s.y,{format:Rs,type:bi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(u,null,v,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(u,null,v,p,x,null)}function M(T,u,v,E){let w=null,I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)w=I;else if(w=v.isPointLight===!0?l:o,n.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let N=w.uuid,P=u.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let O=L[P];O===void 0&&(O=w.clone(),L[P]=O,u.addEventListener("dispose",S)),w=O}if(w.visible=u.visible,w.wireframe=u.wireframe,E===Qr?w.side=u.shadowSide!==null?u.shadowSide:u.side:w.side=u.shadowSide!==null?u.shadowSide:d[u.side],w.alphaMap=u.alphaMap,w.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,w.map=u.map,w.clipShadows=u.clipShadows,w.clippingPlanes=u.clippingPlanes,w.clipIntersection=u.clipIntersection,w.displacementMap=u.displacementMap,w.displacementScale=u.displacementScale,w.displacementBias=u.displacementBias,w.wireframeLinewidth=u.wireframeLinewidth,w.linewidth=u.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=v}return w}function b(T,u,v,E,w,I){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Qr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let L=e.update(T),O=T.material;if(Array.isArray(O)){let H=L.groups;for(let k=0,F=H.length;k<F;k++){let z=H[k],V=O[z.materialIndex];if(V&&V.visible){let W=M(T,V,E,I);T.onBeforeShadow(n,T,u,v,L,W,z),n.renderBufferDirect(v,null,L,W,T,z),T.onAfterShadow(n,T,u,v,L,W,z)}}}else if(O.visible){let H=M(T,O,E,I);T.onBeforeShadow(n,T,u,v,L,H,null),n.renderBufferDirect(v,null,L,H,T,null),T.onAfterShadow(n,T,u,v,L,H,null)}}let P=T.children;for(let L=0,O=P.length;L<O;L++)b(P[L],u,v,E,w,I)}function S(T){T.target.removeEventListener("dispose",S);for(let v in c){let E=c[v],w=T.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Rv(n,e){function t(){let D=!1,ee=new Vt,fe=null,ve=new Vt(0,0,0,0);return{setMask:function(Ee){fe!==Ee&&!D&&(n.colorMask(Ee,Ee,Ee,Ee),fe=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,Ie,st,de,gt){gt===!0&&(Ee*=de,Ie*=de,st*=de),ee.set(Ee,Ie,st,de),ve.equals(ee)===!1&&(n.clearColor(Ee,Ie,st,de),ve.copy(ee))},reset:function(){D=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,fe=null,ve=null,Ee=null;return{setReversed:function(Ie){if(ee!==Ie){let st=e.get("EXT_clip_control");Ie?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ee=Ie;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Ie){Ie?ce(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Ie){fe!==Ie&&!D&&(n.depthMask(Ie),fe=Ie)},setFunc:function(Ie){if(ee&&(Ie=Vf[Ie]),ve!==Ie){switch(Ie){case cl:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ie}},setLocked:function(Ie){D=Ie},setClear:function(Ie){Ee!==Ie&&(Ee=Ie,ee&&(Ie=1-Ie),n.clearDepth(Ie))},reset:function(){D=!1,fe=null,ve=null,Ee=null,ee=!1}}}function s(){let D=!1,ee=null,fe=null,ve=null,Ee=null,Ie=null,st=null,de=null,gt=null;return{setTest:function(Xe){D||(Xe?ce(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Xe){ee!==Xe&&!D&&(n.stencilMask(Xe),ee=Xe)},setFunc:function(Xe,Ue,St){(fe!==Xe||ve!==Ue||Ee!==St)&&(n.stencilFunc(Xe,Ue,St),fe=Xe,ve=Ue,Ee=St)},setOp:function(Xe,Ue,St){(Ie!==Xe||st!==Ue||de!==St)&&(n.stencilOp(Xe,Ue,St),Ie=Xe,st=Ue,de=St)},setLocked:function(Xe){D=Xe},setClear:function(Xe){gt!==Xe&&(n.clearStencil(Xe),gt=Xe)},reset:function(){D=!1,ee=null,fe=null,ve=null,Ee=null,Ie=null,st=null,de=null,gt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,_=[],x=null,g=!1,m=null,y=null,M=null,b=null,S=null,T=null,u=null,v=new He(0,0,0),E=0,w=!1,I=null,N=null,P=null,L=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,F=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=F>=2);let V=null,W={},J=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),X=new Vt().fromArray(J),he=new Vt().fromArray(ae);function te(D,ee,fe,ve){let Ee=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(D,Ie),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<fe;st++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ee+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ie}let ye={};ye[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Or),ge(!1),We(Wh),ce(n.CULL_FACE),pe(rr);function ce(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function je(D,ee){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ee&&f[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),f[n.DRAW_FRAMEBUFFER]=ee,f[n.READ_FRAMEBUFFER]=ee,!0):f[D]===ee?!1:(n.bindFramebuffer(D,ee),f[D]=ee,!0)}function Ne(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function $e(D,ee){let fe=_,ve=!1;if(D){fe=p.get(ee),fe===void 0&&(fe=[],p.set(ee,fe));let Ee=D.textures;if(fe.length!==Ee.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,st=Ee.length;Ie<st;Ie++)fe[Ie]=n.COLOR_ATTACHMENT0+Ie;fe.length=Ee.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function ct(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let ne={[ar]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};ne[df]=n.MIN,ne[ff]=n.MAX;let ue={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Yh]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[$h]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[Tf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(D,ee,fe,ve,Ee,Ie,st,de,gt,Xe){if(D===rr){g===!0&&(De(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),D!==cf){if(D!==m||Xe!==w){if((y!==ar||S!==ar)&&(n.blendEquation(n.FUNC_ADD),y=ar,S=ar),Xe)switch(D){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",D);break}else switch(D){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",D);break}M=null,b=null,T=null,u=null,v.set(0,0,0),E=0,m=D,w=Xe}return}Ee=Ee||ee,Ie=Ie||fe,st=st||ve,(ee!==y||Ee!==S)&&(n.blendEquationSeparate(ne[ee],ne[Ee]),y=ee,S=Ee),(fe!==M||ve!==b||Ie!==T||st!==u)&&(n.blendFuncSeparate(ue[fe],ue[ve],ue[Ie],ue[st]),M=fe,b=ve,T=Ie,u=st),(de.equals(v)===!1||gt!==E)&&(n.blendColor(de.r,de.g,de.b,gt),v.copy(de),E=gt),m=D,w=!1}function Se(D,ee){D.side===ki?De(n.CULL_FACE):ce(n.CULL_FACE);let fe=D.side===An;ee&&(fe=!fe),ge(fe),D.blending===ea&&D.transparent===!1?pe(rr):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ve=D.stencilWrite;o.setTest(ve),ve&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function We(D){D!==af?(ce(n.CULL_FACE),D!==N&&(D===Wh?n.cullFace(n.BACK):D===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),N=D}function Pe(D){D!==P&&(k&&n.lineWidth(D),P=D)}function Ve(D,ee,fe){D?(ce(n.POLYGON_OFFSET_FILL),(L!==ee||O!==fe)&&(L=ee,O=fe,a.getReversed()&&(ee=-ee,fe=-fe),n.polygonOffset(ee,fe))):De(n.POLYGON_OFFSET_FILL)}function le(D){D?ce(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Be(D){D===void 0&&(D=n.TEXTURE0+H-1),V!==D&&(n.activeTexture(D),V=D)}function U(D,ee,fe){fe===void 0&&(V===null?fe=n.TEXTURE0+H-1:fe=V);let ve=W[fe];ve===void 0&&(ve={type:void 0,texture:void 0},W[fe]=ve),(ve.type!==D||ve.texture!==ee)&&(V!==fe&&(n.activeTexture(fe),V=fe),n.bindTexture(D,ee||ye[D]),ve.type=D,ve.texture=ee)}function yt(){let D=W[V];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Qe(){try{n.compressedTexImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function _e(){try{n.texSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function ft(){try{n.texSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function A(){try{n.texStorage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function q(){try{n.texImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function oe(){try{n.texImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function be(D,ee){d[D]!==ee&&(n.pixelStorei(D,ee),d[D]=ee)}function Me(D){X.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function Q(D){he.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function se(D,ee){let fe=c.get(ee);fe===void 0&&(fe=new WeakMap,c.set(ee,fe));let ve=fe.get(D);ve===void 0&&(ve=n.getUniformBlockIndex(ee,D.name),n.uniformBlockBinding(ee,ve,ve),fe.set(D,ve))}function Te(D,ee,fe){let Ee=c.get(ee).get(D);l[Ee]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,fe),l[Ee]=fe)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,W={},f={},l={},p=new WeakMap,_=[],x=null,g=!1,m=null,y=null,M=null,b=null,S=null,T=null,u=null,v=new He(0,0,0),E=0,w=!1,I=null,N=null,P=null,L=null,O=null,X.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:De,bindFramebuffer:je,getBoundFramebuffer:Ne,drawBuffers:$e,useProgram:ct,setBlending:pe,setMaterial:Se,setFlipSided:ge,setCullFace:We,setLineWidth:Pe,setPolygonOffset:Ve,setScissorTest:le,activeTexture:Be,bindTexture:U,unbindTexture:yt,compressedTexImage2D:Qe,compressedTexImage3D:wt,texImage2D:q,texImage3D:oe,pixelStorei:be,getParameter:re,updateUBOMapping:se,uniformBlockBinding:Te,texStorage2D:R,texStorage3D:A,texSubImage2D:_e,texSubImage3D:ft,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ze,scissor:Me,viewport:Q,reset:ke}}function Pv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,d=new Set,f,p=new WeakMap,_=new Set,x=new FinalizationRegistry(R=>_.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return g?new OffscreenCanvas(R,A):Ra("canvas")}function y(R,A,q){let oe=1,re=Ze(R);if((re.width>q||re.height>q)&&(oe=q/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let be=Math.floor(oe*re.width),Me=Math.floor(oe*re.height);f===void 0&&(f=m(be,Me));let Q=A?m(be,Me):f;return Q.width=be,Q.height=Me,Q.getContext("2d").drawImage(R,0,0,be,Me),it("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+be+"x"+Me+")."),Q}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function M(R){return R.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,A,q,oe,re,be=!1){if(R!==null){if(n[R]!==void 0)return n[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8),q===n.UNSIGNED_SHORT&&Me&&(Q=Me.R16_EXT),q===n.SHORT&&Me&&(Q=Me.R16_SNORM_EXT)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),A===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8),q===n.UNSIGNED_SHORT&&Me&&(Q=Me.RG16_EXT),q===n.SHORT&&Me&&(Q=Me.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_SHORT&&Me&&(Q=Me.RGB16_EXT),q===n.SHORT&&Me&&(Q=Me.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),A===n.RGBA){let se=be?Ca:Pt.getTransfer(re);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=se===Ot?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Me&&(Q=Me.RGBA16_EXT),q===n.SHORT&&Me&&(Q=Me.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function u(R,A){let q;return R?A===null||A===Mi||A===lr?q=n.DEPTH24_STENCIL8:A===si?q=n.DEPTH32F_STENCIL8:A===ta&&(q=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===lr?q=n.DEPTH_COMPONENT24:A===si?q=n.DEPTH_COMPONENT32F:A===ta&&(q=n.DEPTH_COMPONENT16),q}function v(R,A){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==kn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function E(R){let A=new WeakRef(R);i.get(R).__ref=A,_.add(A),x.register(R,A,A)}function w(R){let A=i.get(R).__ref;A!==void 0&&(_.delete(A),x.unregister(A))}function I(R){P(R.target)}function N(R){L(R.target)}function P(R){R.removeEventListener("dispose",I),w(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",N),w(R),F(R)}function O(){for(let R of _){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):P(A))}_.clear(),d.clear()}function H(R){let A=i.get(R);if(A.__webglInit===void 0)return;let q=R.source,oe=p.get(q);if(oe){let re=oe[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&k(R),Object.keys(oe).length===0&&p.delete(q)}i.remove(R)}function k(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let q=R.source,oe=p.get(q);delete oe[A.__cacheKey],a.memory.textures--}function F(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&P(q),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let be=0;be<A.__webglFramebuffer[re].length;be++)n.deleteFramebuffer(A.__webglFramebuffer[re][be]);else n.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)n.deleteFramebuffer(A.__webglFramebuffer[re]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let oe=R.textures;for(let re=0,be=oe.length;re<be;re++){let Me=i.get(oe[re]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(oe[re])}i.remove(R)}let z=0;function V(){z=0}function W(){return z}function J(R){z=R}function ae(){let R=z;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function X(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function he(R,A){let q=i.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let oe=R.image;if(oe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(q,R,A);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function te(R,A){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){pe(q,R,A);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function ye(R,A){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){pe(q,R,A);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function ce(R,A){let q=i.get(R);if(R.version>0&&q.__version!==R.version){Se(q,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let De={[Un]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},je={[Zt]:n.NEAREST,[Wl]:n.NEAREST_MIPMAP_NEAREST,[nu]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Rf]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},Ne={[Df]:n.NEVER,[uu]:n.ALWAYS,[Nf]:n.LESS,[cu]:n.LEQUAL,[Uf]:n.EQUAL,[hu]:n.GEQUAL,[Ff]:n.GREATER,[Of]:n.NOTEQUAL};function $e(R,A){let q=A.magFilter,oe=A.minFilter;if(A.type===si&&A.format!==Di&&A.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((q!==Zt||oe!==Zt&&oe!==Wl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Zt,oe=oe!==Zt&&oe!==kn&&A.mipmaps.length>0?Wl:Zt),n.texParameteri(R,n.TEXTURE_WRAP_S,De[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,De[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,De[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,je[q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,je[oe]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zt||A.minFilter!==nu&&A.minFilter!==or||A.type===si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ct(R,A){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",I),E(A));let oe=A.source,re=p.get(oe);re===void 0&&(re={},p.set(oe,re));let be=X(A);if(be!==R.__cacheKey){re[be]===void 0&&(re[be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[be].usedTimes++;let Me=re[R.__cacheKey];Me!==void 0&&(re[R.__cacheKey].usedTimes--,Me.usedTimes===0&&k(A)),R.__cacheKey=be,R.__webglTexture=re[be].texture}return q}function ne(R,A,q){return Math.floor(Math.floor(R/q)/A)}function ue(R,A,q,oe){let be=R.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,oe,A.data);else{be.sort((ke,D)=>ke.start-D.start);let Me=0;for(let ke=1;ke<be.length;ke++){let D=be[Me],ee=be[ke],fe=D.start+D.count,ve=ne(ee.start,A.width,4),Ee=ne(D.start,A.width,4);ee.start<=fe+1&&ve===Ee&&ne(ee.start+ee.count-1,A.width,4)===ve?D.count=Math.max(D.count,ee.start+ee.count-D.start):(++Me,be[Me]=ee)}be.length=Me+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ke=0,D=be.length;ke<D;ke++){let ee=be[ke],fe=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ee=fe%A.width,Ie=Math.floor(fe/A.width),st=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Ie,st,de,q,oe,A.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function pe(R,A,q){let oe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(oe=n.TEXTURE_3D);let re=ct(R,A),be=A.source;t.bindTexture(oe,R.__webglTexture,n.TEXTURE0+q);let Me=i.get(be);if(be.version!==Me.__version||re===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let de=Pt.getPrimaries(Pt.workingColorSpace),gt=A.colorSpace===hs?null:Pt.getPrimaries(A.colorSpace),Xe=A.colorSpace===hs||de===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let se=y(A.image,!1,s.maxTextureSize);se=Fe(A,se);let Te=r.convert(A.format,A.colorSpace),ke=r.convert(A.type),D=T(A.internalFormat,Te,ke,A.normalized,A.colorSpace,A.isVideoTexture);$e(oe,A);let ee,fe=A.mipmaps,ve=A.isVideoTexture!==!0,Ee=Me.__version===void 0||re===!0,Ie=be.dataReady,st=v(A,se);if(A.isDepthTexture)D=u(A.format===Hi,A.type),Ee&&(ve?t.texStorage2D(n.TEXTURE_2D,1,D,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,D,se.width,se.height,0,Te,ke,null));else if(A.isDataTexture)if(fe.length>0){ve&&Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,fe[0].width,fe[0].height);for(let de=0,gt=fe.length;de<gt;de++)ee=fe[de],ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Te,ke,ee.data):t.texImage2D(n.TEXTURE_2D,de,D,ee.width,ee.height,0,Te,ke,ee.data);A.generateMipmaps=!1}else ve?(Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,se.width,se.height),Ie&&ue(A,se,Te,ke)):t.texImage2D(n.TEXTURE_2D,0,D,se.width,se.height,0,Te,ke,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ve&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,fe[0].width,fe[0].height,se.depth);for(let de=0,gt=fe.length;de<gt;de++)if(ee=fe[de],A.format!==Si)if(Te!==null)if(ve){if(Ie)if(A.layerUpdates.size>0){let Xe=Mu(ee.width,ee.height,A.format,A.type);for(let Ue of A.layerUpdates){let St=ee.data.subarray(Ue*Xe/ee.data.BYTES_PER_ELEMENT,(Ue+1)*Xe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ue,ee.width,ee.height,1,Te,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,Te,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,D,ee.width,ee.height,se.depth,0,ee.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,Te,ke,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,D,ee.width,ee.height,se.depth,0,Te,ke,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ve&&Ee&&t.texStorage2D(n.TEXTURE_2D,st,D,fe[0].width,fe[0].height);for(let de=0,gt=fe.length;de<gt;de++)ee=fe[de],A.format!==Si?Te!==null?ve?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Te,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,de,D,ee.width,ee.height,0,ee.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,Te,ke,ee.data):t.texImage2D(n.TEXTURE_2D,de,D,ee.width,ee.height,0,Te,ke,ee.data)}else if(A.isDataArrayTexture)if(ve){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,D,se.width,se.height,se.depth),Ie)if(A.layerUpdates.size>0){let de=Mu(se.width,se.height,A.format,A.type);for(let gt of A.layerUpdates){let Xe=se.data.subarray(gt*de/se.data.BYTES_PER_ELEMENT,(gt+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,se.width,se.height,1,Te,ke,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,ke,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,se.width,se.height,se.depth,0,Te,ke,se.data);else if(A.isData3DTexture)ve?(Ee&&t.texStorage3D(n.TEXTURE_3D,st,D,se.width,se.height,se.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,ke,se.data)):t.texImage3D(n.TEXTURE_3D,0,D,se.width,se.height,se.depth,0,Te,ke,se.data);else if(A.isFramebufferTexture){if(Ee)if(ve)t.texStorage2D(n.TEXTURE_2D,st,D,se.width,se.height);else{let de=se.width,gt=se.height;for(let Xe=0;Xe<st;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,D,de,gt,0,Te,ke,null),de>>=1,gt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),d.add(A),de.onpaint=St=>{let ln=St.changedElements;for(let di of d)ln.includes(di.image)&&(di.needsUpdate=!0)},de.requestPaint();return}let gt;try{gt=de.getElementImageDefaultSize(se)}catch(St){if(St.name!=="InvalidStateError")throw St;de.requestPaint();return}let Xe=Math.ceil(gt.width),Ue=Math.ceil(gt.height);if(Xe===0||Ue===0)return;(Ee||R.__width!==Xe||R.__height!==Ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xe,Ue,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Xe,R.__height=Ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:Xe,height:Ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Ee){let de=Ze(fe[0]);t.texStorage2D(n.TEXTURE_2D,st,D,de.width,de.height)}for(let de=0,gt=fe.length;de<gt;de++)ee=fe[de],ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Te,ke,ee):t.texImage2D(n.TEXTURE_2D,de,D,Te,ke,ee);A.generateMipmaps=!1}else if(ve){if(Ee){let de=Ze(se);t.texStorage2D(n.TEXTURE_2D,st,D,de.width,de.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,ke,se)}else t.texImage2D(n.TEXTURE_2D,0,D,Te,ke,se);M(A)&&A.mipmapsAutoUpdate===!0&&b(oe),Me.__version=be.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Se(R,A,q){if(A.image.length!==6)return;let oe=ct(R,A),re=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let be=i.get(re);if(re.version!==be.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);let Me=Pt.getPrimaries(Pt.workingColorSpace),Q=A.colorSpace===hs?null:Pt.getPrimaries(A.colorSpace),se=A.colorSpace===hs||Me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Te=A.isCompressedTexture||A.image[0].isCompressedTexture,ke=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Ue=0;Ue<6;Ue++)!Te&&!ke?D[Ue]=y(A.image[Ue],!0,s.maxCubemapSize):D[Ue]=ke?A.image[Ue].image:A.image[Ue],D[Ue]=Fe(A,D[Ue]);let ee=D[0],fe=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Ee=T(A.internalFormat,fe,ve,A.normalized,A.colorSpace),Ie=A.isVideoTexture!==!0,st=be.__version===void 0||oe===!0,de=re.dataReady,gt=v(A,ee);$e(n.TEXTURE_CUBE_MAP,A);let Xe;if(A.isDepthTexture){if(Ee=u(A.format===Hi,A.type),st)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,ee.width,ee.height,0,fe,ve,null)}else if(Te){Ie&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Ee,ee.width,ee.height);for(let Ue=0;Ue<6;Ue++){Xe=D[Ue].mipmaps;for(let St=0;St<Xe.length;St++){let ln=Xe[St];A.format!==Si?fe!==null?Ie?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,0,0,ln.width,ln.height,fe,ln.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,Ee,ln.width,ln.height,0,ln.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,0,0,ln.width,ln.height,fe,ve,ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St,Ee,ln.width,ln.height,0,fe,ve,ln.data)}}}else{if(Xe=A.mipmaps,Ie&&st){Xe.length>0&&gt++;let Ue=Ze(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Ee,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ke){Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,D[Ue].width,D[Ue].height,fe,ve,D[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,D[Ue].width,D[Ue].height,0,fe,ve,D[Ue].data);for(let St=0;St<Xe.length;St++){let di=Xe[St].image[Ue].image;Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,0,0,di.width,di.height,fe,ve,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,Ee,di.width,di.height,0,fe,ve,di.data)}}else{Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,fe,ve,D[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,fe,ve,D[Ue]);for(let St=0;St<Xe.length;St++){let ln=Xe[St];Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,0,0,fe,ve,ln.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,St+1,Ee,fe,ve,ln.image[Ue])}}}M(A)&&A.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),be.__version=re.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ge(R,A,q,oe,re,be){let Me=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),se=T(q.internalFormat,Me,Q,q.normalized,q.colorSpace),Te=i.get(A),ke=i.get(q);if(ke.__renderTarget=A,!Te.__hasExternalTextures){let D=Math.max(1,A.width>>be),ee=Math.max(1,A.height>>be);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,be,se,D,ee,A.depth,0,Me,Q,null):t.texImage2D(re,be,se,D,ee,0,Me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,ke.__webglTexture,0,wt(A)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,ke.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let oe=A.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,be=u(A.stencilBuffer,re),Me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),be,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),be,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,be,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{let oe=A.textures;for(let re=0;re<oe.length;re++){let be=oe[re],Me=r.convert(be.format,be.colorSpace),Q=r.convert(be.type),se=T(be.internalFormat,Me,Q,be.normalized,be.colorSpace);_e(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),se,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(R,A,q){let oe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(A.depthTexture);re.__renderTarget=A;let be=oe?A.depthTexture.image[0]:A.depthTexture.image;(!re.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),oe?ce(A.depthTexture,0):he(A.depthTexture,0);let Me=re.__webglTexture,Q=wt(A),se=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Te=A.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Di)_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,se,Me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Te,se,Me,0);else if(A.depthTexture.format===Hi)_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,se,Me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Te,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(R){let A=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),oe){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=oe}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)Pe(A.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Pe(A.__webglFramebuffer[0],R,0):Pe(A.__webglFramebuffer,R,0);else if(q){A.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[oe]),A.__webglDepthbuffer[oe]===void 0)A.__webglDepthbuffer[oe]=n.createRenderbuffer(),We(A.__webglDepthbuffer[oe],R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,be)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),We(A.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(R,A,q){let oe=i.get(R);A!==void 0&&ge(oe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ve(R)}function Be(R){let A=R.texture,q=i.get(R),oe=i.get(A);R.addEventListener("dispose",N),E(R);let re=R.textures,be=R.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=A.version,a.memory.textures++),be){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let se=0;se<A.mipmaps.length;se++)q.__webglFramebuffer[Q][se]=n.createFramebuffer()}else q.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)q.__webglFramebuffer[Q]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Me)for(let Q=0,se=re.length;Q<se;Q++){let Te=i.get(re[Q]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let se=re[Q];q.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let Te=r.convert(se.format,se.colorSpace),ke=r.convert(se.type),D=T(se.internalFormat,Te,ke,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),ee=wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),We(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(n.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ge(q.__webglFramebuffer[Q][se],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else ge(q.__webglFramebuffer[Q],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(A)?b(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Q=0,se=re.length;Q<se;Q++){let Te=re[Q],ke=i.get(Te),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ke.__webglTexture),$e(D,Te),ge(q.__webglFramebuffer,R,Te,n.COLOR_ATTACHMENT0+Q,D,0),M(Te)&&b(D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),$e(Q,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ge(q.__webglFramebuffer[se],R,A,n.COLOR_ATTACHMENT0,Q,se);else ge(q.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,Q,0);M(A)?b(Q):A.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ve(R)}function U(R){let A=R.textures;for(let q=0,oe=A.length;q<oe;q++){let re=A[q];if(M(re)&&re.mipmapsAutoUpdate===!0){let be=S(R),Me=i.get(re).__webglTexture;t.bindTexture(be,Me),b(be),t.unbindTexture()}}}let yt=[];function Qe(R){if(R.samples>0){if(_e(R)===!1){let A=R.textures,q=R.width,oe=R.height,re=n.COLOR_BUFFER_BIT,be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),Q=A.length>1;if(Q)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);let ke=i.get(A[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,re,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yt.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);let ke=i.get(A[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ft(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function Fe(R,A){let q=R.colorSpace,oe=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ea&&q!==hs&&(Pt.getTransfer(q)===Ot?(oe!==Si||re!==Zn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),A}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=J,this.setTexture2D=he,this.setTexture2DArray=te,this.setTexture3D=ye,this.setTextureCube=ce,this.rebindTextures=le,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=O}function Iv(n,e){function t(i,s=hs){let r,a=Pt.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===su)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===ou)return n.ALPHA;if(i===lu)return n.RGB;if(i===Si)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===lo)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc||i===rc||i===ac||i===co||i===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return r.COMPRESSED_R11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===co)return r.COMPRESSED_RG11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===vc||i===yc||i===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===Sc||i===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wc||i===Ac||i===ho||i===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gi({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,_=null,x=typeof XRWebGLBinding<"u",g=new Iu,m={},y=t.getContextAttributes(),M=null,b=null,S=[],T=[],u=new me,v=null,E=null,w=new Tn;w.viewport=new Vt;let I=new Tn;I.viewport=new Vt;let N=[w,I],P=new Vl,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let he=S[X];return he===void 0&&(he=new Vr,S[X]=he),he.getTargetRaySpace()},this.getControllerGrip=function(X){let he=S[X];return he===void 0&&(he=new Vr,S[X]=he),he.getGripSpace()},this.getHand=function(X){let he=S[X];return he===void 0&&(he=new Vr,S[X]=he),he.getHandSpace()};function H(X){let he=T.indexOf(X.inputSource);if(he===-1)return;let te=S[he];te!==void 0&&(te.update(X.inputSource,X.frame,c||a),te.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let X=0;X<S.length;X++){let he=T[X];he!==null&&(T[X]=null,S[X].disconnect(he))}L=null,O=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(M),p=null,f=null,d=null,s=null,b=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(u.width,u.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(u),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ye=null,ce=null;y.depth&&(ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?Hi:Di,ye=y.stencil?lr:Mi);let De={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Qn(f.textureWidth,f.textureHeight,{format:Si,type:Zn,depthTexture:new rs(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Si,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(X){for(let he=0;he<X.removed.length;he++){let te=X.removed[he],ye=T.indexOf(te);ye>=0&&(T[ye]=null,S[ye].disconnect(te))}for(let he=0;he<X.added.length;he++){let te=X.added[he],ye=T.indexOf(te);if(ye===-1){for(let De=0;De<S.length;De++)if(De>=T.length){T.push(te),ye=De;break}else if(T[De]===null){T[De]=te,ye=De;break}if(ye===-1)break}let ce=S[ye];ce&&ce.connect(te)}}function z(X,he){he===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(he.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let he=X.near,te=X.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(te=g.depthFar)),P.near=I.near=w.near=he,P.far=I.far=w.far=te,(L!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,O=P.far),P.layers.mask=X.layers.mask|6,w.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let ye=X.parent,ce=P.cameras;z(P,ye);for(let De=0;De<ce.length;De++)z(ce[De],ye);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),V(X,P,ye)};function V(X,he,te){te===null?X.matrix.copy(he.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(he.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(he.projectionMatrix),X.projectionMatrixInverse.copy(he.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(X){return m[X]};let W=null;function J(X,he){if(h=he.getViewerPose(c||a),_=he,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ye=!1;te.length!==P.cameras.length&&(P.cameras.length=0,ye=!0);for(let Ne=0;Ne<te.length;Ne++){let $e=te[Ne],ct=null;if(p!==null)ct=p.getViewport($e);else{let ue=d.getViewSubImage(f,$e);ct=ue.viewport,Ne===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let ne=N[Ne];ne===void 0&&(ne=new Tn,ne.layers.enable(Ne),ne.viewport=new Vt,N[Ne]=ne),ne.matrix.fromArray($e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray($e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ct.x,ct.y,ct.width,ct.height),Ne===0&&(P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ye===!0&&P.cameras.push(ne)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ne=d.getDepthInformation(te[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<te.length;Ne++){let $e=te[Ne].camera;if($e){let ct=m[$e];ct||(ct=new za,m[$e]=ct);let ne=d.getCameraImage($e);ct.sourceTexture=ne}}}}for(let te=0;te<S.length;te++){let ye=T[te],ce=S[te];ye!==null&&ce!==void 0&&ce.update(ye,he,c||a)}W&&W(X,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),_=null}let ae=new yp;ae.setAnimationLoop(J),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Nv=new Lt,Pp=new pt;Pp.set(-1,0,0,0,1,0,0,0,1);function Uv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,b=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,e,t,i){let s={},r={};function a(y,M){let b=M.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,M){let b=s[y.id];b===void 0&&(_(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let S=M.program;i.updateUBOMapping(y,S);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,u=b.length;T<u;T++){let v=b[T];if(Array.isArray(v))for(let E=0,w=v.length;E<w;E++)h(v[E],T,E,S);else h(v,T,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,b,S){if(f(y,M,b,S)===!0){let T=y.__offset,u=y.value;if(Array.isArray(u)){let v=0;for(let E=0;E<u.length;E++){let w=u[E],I=x(w,!0);d(w,y.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(u,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function f(y,M,b,S){let T=y.value,u=M+"_"+b;if(Array.isArray(T)){S[u]===void 0&&(S[u]=[]);let v=S[u],E=!1;for(let w=0;w<T.length;w++)p(T[w],v,w)===!0&&(E=!0);return E}return p(T,S,u)}function p(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let S=M[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function _(y){let M=y.uniforms,b=0,S=16;for(let u=0,v=M.length;u<v;u++){let E=Array.isArray(M[u])?M[u]:[M[u]];for(let w=0,I=E.length;w<I;w++){let N=E[w],P=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[u])||Array.isArray(N.value),O=b;for(let k=0,F=P.length;k<F;k++){let z=P[k],V=x(z,L),W=b%S,J=W%V.boundary,ae=W+J;b+=J,ae!==0&&S-ae<V.storage&&(b+=S-ae),k===0&&(O=b),b+=V.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((b-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let T=b%S;return T>0&&(b+=S-T),y.__size=b,y.__cache={},this}function x(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function Bv(){return Wi===null&&(Wi=new Da(Ov,16,16,Rs,bi),Wi.name="DFG_LUT",Wi.minFilter=kn,Wi.magFilter=kn,Wi.wrapS=Ii,Wi.wrapT=Ii,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Lc=class{constructor(e={}){let{canvas:t=zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Zn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let x=p,g=new Set([Kl,Jl,Zl]),m=new Set([Zn,Mi,ta,lr,ql,Yl]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,u=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,N=null,P=null,L=null,O=null;this._outputColorSpace=Gn;let H=0,k=0,F=null,z=-1,V=null,W=new Vt,J=new Vt,ae=null,X=new He(0),he=0,te=t.width,ye=t.height,ce=1,De=null,je=null,Ne=new Vt(0,0,te,ye),$e=new Vt(0,0,te,ye),ct=!1,ne=new Ms,ue=new Ml,pe=!1,Se=!1,ge=new Lt,We=new B,Pe=new Vt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Be(){return F===null?ce:1}let U=i;function yt(C,G){return t.getContext(C,G)}let Qe,wt,_e,ft,Fe,Ze,R,A,q,oe,re,be,Me,Q,se,Te,ke,D,ee,fe,ve,Ee,Ie;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),U===null){let G="webgl2";if(U=yt(G,C),U===null)throw yt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(C){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),rt("WebGLRenderer: "+C.message),C}function st(){Qe=new Z_(U),Qe.init(),ve=new Iv(U,Qe),wt=new B_(U,Qe,e,ve),_e=new Rv(U,Qe),wt.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),P=U.createFramebuffer(),L=U.createFramebuffer(),O=U.createFramebuffer(),ft=new j_(U),Fe=new mv,Ze=new Pv(U,Qe,_e,Fe,wt,ve,ft),R=new $_(w),A=new Km(U),Ee=new F_(U,A),q=new J_(U,A,ft,Ee),oe=new ex(U,q,A,Ee,ft),D=new Q_(U,wt,Ze),se=new z_(Fe),re=new pv(w,R,Qe,wt,Ee,se),be=new Uv(w,Fe),Me=new _v,Q=new Sv(Qe),ke=new U_(w,R,_e,oe,_,l),Te=new Cv(w,oe,wt),Ie=new Fv(U,ft,wt,_e),ee=new O_(U,Qe,ft),fe=new K_(U,Qe,ft),ft.programs=re.programs,w.capabilities=wt,w.extensions=Qe,w.properties=Fe,w.renderLists=Me,w.shadowMap=Te,w.state=_e,w.info=ft}x!==Zn&&(E=new nx(x,t.width,t.height,o,s,r));let de=new Lu(w,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Qe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Qe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C===void 0||C===ce||(ce=C,this.setSize(te,ye,!1))},this.getSize=function(C){return C.set(te,ye)},this.setSize=function(C,G,K=!0){if(de.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}te=C,ye=G,t.width=Math.floor(C*ce),t.height=Math.floor(G*ce),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(te*ce,ye*ce).floor()},this.setDrawingBufferSize=function(C,G,K){te=C,ye=G,ce=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(x===Zn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,G,K,$){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,G,K,$),_e.viewport(W.copy(Ne).multiplyScalar(Be()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,G,K,$){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,G,K,$),_e.scissor(J.copy($e).multiplyScalar(Be()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(C){_e.setScissorTest(ct=C)},this.setOpaqueSort=function(C){De=C},this.setTransparentSort=function(C){je=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let $=0;if(C){let Z=!1;if(F!==null){let Ce=F.texture.format;Z=g.has(Ce)}if(Z){let Ce=F.texture.type,qe=m.has(Ce),Re=ke.getClearColor(),ze=ke.getClearAlpha(),tt=Re.r,ut=Re.g,Rt=Re.b;qe?(y[0]=tt,y[1]=ut,y[2]=Rt,y[3]=ze,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=tt,M[1]=ut,M[2]=Rt,M[3]=ze,U.clearBufferiv(U.COLOR,0,M))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),E!==null&&E.dispose(),ke.dispose(),Me.dispose(),Q.dispose(),Ze.dispose(),Fe.dispose(),R.dispose(),oe.dispose(),q.dispose(),Ee.dispose(),Ie.dispose(),re.dispose(),de.dispose(),de.removeEventListener("sessionstart",ad),de.removeEventListener("sessionend",od),ks.stop()};function gt(C){C.preventDefault(),fu("WebGLRenderer: Context Lost."),I=!0}function Xe(){fu("WebGLRenderer: Context Restored."),I=!1;let C=ft.autoReset,G=Te.enabled,K=Te.autoUpdate,$=Te.needsUpdate,Z=Te.type;st(),ft.autoReset=C,Te.enabled=G,Te.autoUpdate=K,Te.needsUpdate=$,Te.type=Z}function Ue(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function St(C){let G=C.target;G.removeEventListener("dispose",St),ln(G)}function ln(C){di(C),Fe.remove(C)}function di(C){let G=Fe.get(C).programs;G!==void 0&&(G.forEach(function(K){re.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,$,Z,Ce){G===null&&(G=Ve);let qe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=M0(C,G,K,$,Z);_e.setMaterial($,qe);let ze=K.index,tt=1;if($.wireframe===!0){if(ze=q.getWireframeAttribute(K),ze===void 0)return;tt=2}let ut=K.drawRange,Rt=K.attributes.position,Je=ut.start*tt,Ct=(ut.start+ut.count)*tt;Ce!==null&&(Je=Math.max(Je,Ce.start*tt),Ct=Math.min(Ct,(Ce.start+Ce.count)*tt)),ze!==null?(Je=Math.max(Je,0),Ct=Math.min(Ct,ze.count)):Rt!=null&&(Je=Math.max(Je,0),Ct=Math.min(Ct,Rt.count));let Qt=Ct-Je;if(Qt<0||Qt===1/0)return;Ee.setup(Z,$,Re,K,ze);let kt,Gt=ee;if(ze!==null&&(kt=A.get(ze),Gt=fe,Gt.setIndex(kt)),Z.isMesh)$.wireframe===!0?(_e.setLineWidth($.wireframeLinewidth*Be()),Gt.setMode(U.LINES)):Gt.setMode(U.TRIANGLES);else if(Z.isLine){let Pn=$.linewidth;Pn===void 0&&(Pn=1),_e.setLineWidth(Pn*Be()),Z.isLineSegments?Gt.setMode(U.LINES):Z.isLineLoop?Gt.setMode(U.LINE_LOOP):Gt.setMode(U.LINE_STRIP)}else Z.isPoints?Gt.setMode(U.POINTS):Z.isSprite&&Gt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Pn=Z._multiDrawStarts,Ye=Z._multiDrawCounts,zn=Z._multiDrawCount,Nt=ze?A.get(ze).bytesPerElement:1,Vs=Fe.get($).currentProgram.getUniforms();for(let In=0;In<zn;In++)Vs.setValue(U,"_gl_DrawID",In),Gt.render(Pn[In]/Nt,Ye[In])}else if(Z.isInstancedMesh)Gt.renderInstances(Je,Qt,Z.count);else if(K.isInstancedBufferGeometry){let Pn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ye=Math.min(K.instanceCount,Pn);Gt.renderInstances(Je,Qt,Ye)}else Gt.render(Je,Qt)};function rd(C,G,K,$){N!==null&&C.isNodeMaterial&&N.setObject($,C),pe===!0&&se.setState(C,K,!1),C.transparent===!0&&C.side===ki&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,pa(C,G,$),C.side=Es,C.needsUpdate=!0,pa(C,G,$),C.side=ki):pa(C,G,$)}this.compile=function(C,G,K=null){K===null&&(K=C),N!==null&&N.renderStart(C,G,K),T=Q.get(K),T.init(G),v.push(T),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),C!==K&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,pe=se.init(this.clippingPlanes,Se),pe===!0&&se.setGlobalState(this.clippingPlanes,G),N!==null&&Te.render(T.state.shadowsArray,K,G);let $=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let qe=0;qe<Ce.length;qe++){let Re=Ce[qe];rd(Re,K,G,Z),$.add(Re)}else rd(Ce,K,G,Z),$.add(Ce)}),T=v.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(C,G,K=null){let $=this.compile(C,G,K);return new Promise(Z=>{function Ce(){if($.forEach(function(qe){let ze=Fe.get(qe).currentProgram;(ze===void 0||ze.isReady())&&$.delete(qe)}),$.size===0){Z(C);return}setTimeout(Ce,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let th=null;function v0(C){th&&th(C)}function ad(){ks.stop()}function od(){ks.start()}let ks=new yp;ks.setAnimationLoop(v0),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(C){th=C,de.setAnimationLoop(C),C===null?ks.stop():ks.start()},de.addEventListener("sessionstart",ad),de.addEventListener("sessionend",od),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,G);let K=de.enabled===!0&&de.isPresenting===!0,$=E!==null&&(F===null||K)&&E.begin(w,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,G,F),T=Q.get(C,v.length),T.init(G),T.state.textureUnits=Ze.getTextureUnits(),v.push(T),ge.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ue.setFromArrayCamera(G):ne.setFromProjectionMatrix(ge,li,G.reversedDepth),Se=this.localClippingEnabled,pe=se.init(this.clippingPlanes,Se),S=Me.get(C,u.length),S.init(),u.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let qe=w.xr.getDepthSensingMesh();qe!==null&&nh(qe,G,-1/0,w.sortObjects)}nh(C,G,0,w.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),w.sortObjects===!0&&S.sort(De,je),le=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,le&&ke.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),pe===!0&&se.beginShadows();let Z=T.state.shadowsArray;if(Te.render(Z,C,G),pe===!0&&se.endShadows(),($&&E.hasRenderPass())===!1){let qe=S.opaque,Re=S.transmissive;if(T.setupLights(),G.isArrayCamera){let ze=G.cameras;if(Re.length>0)for(let tt=0,ut=ze.length;tt<ut;tt++){let Rt=ze[tt];cd(qe,Re,C,Rt)}le&&ke.render(C);for(let tt=0,ut=ze.length;tt<ut;tt++){let Rt=ze[tt];ld(S,C,Rt,Rt.viewport)}}else Re.length>0&&cd(qe,Re,C,G),le&&ke.render(C),ld(S,C,G)}F!==null&&k===0&&(Ze.updateMultisampleRenderTarget(F),Ze.updateRenderTargetMipmap(F)),$&&E.end(w),C.isScene===!0&&C.onAfterRender(w,C,G),Ee.resetDefaultState(),z=-1,V=null,v.pop(),v.length>0?(T=v[v.length-1],Ze.setTextureUnits(T.state.textureUnits),pe===!0&&se.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,u.pop(),u.length>0?S=u[u.length-1]:S=null,N!==null&&N.renderEnd()};function nh(C,G,K,$){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let qe=G.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){$&&Pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ge);let Re=oe.update(C),ze=C.material;ze.visible&&S.push(C,Re,ze,K,Pe.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=G.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){let Re=oe.update(C),ze=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pe.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(C.matrixWorld).applyMatrix4(ge)),Array.isArray(ze)){let tt=Re.groups;for(let ut=0,Rt=tt.length;ut<Rt;ut++){let Je=tt[ut],Ct=ze[Je.materialIndex];Ct&&Ct.visible&&S.push(C,Re,Ct,K,Pe.z,Je,G)}}else ze.visible&&S.push(C,Re,ze,K,Pe.z,null,G)}}}let Ce=C.children;for(let qe=0,Re=Ce.length;qe<Re;qe++)nh(Ce[qe],G,K,$)}function ld(C,G,K,$){let{opaque:Z,transmissive:Ce,transparent:qe}=C;T.setupLightsView(K),pe===!0&&se.setGlobalState(w.clippingPlanes,K),$&&_e.viewport(W.copy($)),Z.length>0&&To(Z,G,K),Ce.length>0&&To(Ce,G,K),qe.length>0&&To(qe,G,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function cd(C,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Je=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Qn(1,1,{generateMipmaps:!0,type:Je?bi:Zn,minFilter:or,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ce=T.state.transmissionRenderTarget[$.id],qe=$.viewport||W;Ce.setSize(qe.z*w.transmissionResolutionScale,qe.w*w.transmissionResolutionScale);let Re=w.getRenderTarget(),ze=w.getActiveCubeFace(),tt=w.getActiveMipmapLevel();w.setRenderTarget(Ce),w.getClearColor(X),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),le&&ke.render(K);let ut=w.toneMapping;w.toneMapping=Vi;let Rt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),pe===!0&&se.setGlobalState(w.clippingPlanes,$),To(C,K,$),Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ct=0,Qt=G.length;Ct<Qt;Ct++){let kt=G[Ct],{object:Gt,geometry:Pn,material:Ye,group:zn}=kt;if(Ye.side===ki&&Gt.layers.test($.layers)){let Nt=Ye.side;Ye.side=An,Ye.needsUpdate=!0,hd(Gt,K,$,Pn,Ye,zn),Ye.side=Nt,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(Ze.updateMultisampleRenderTarget(Ce),Ze.updateRenderTargetMipmap(Ce))}w.setRenderTarget(Re,ze,tt),w.setClearColor(X,he),Rt!==void 0&&($.viewport=Rt),w.toneMapping=ut}function To(C,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Ce=C.length;Z<Ce;Z++){let qe=C[Z],{object:Re,geometry:ze,group:tt}=qe,ut=qe.material;ut.allowOverride===!0&&$!==null&&(ut=$),Re.layers.test(K.layers)&&hd(Re,G,K,ze,ut,tt)}}function hd(C,G,K,$,Z,Ce){N!==null&&Z.isNodeMaterial&&N.setObject(C,Z),C.onBeforeRender(w,G,K,$,Z,Ce),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(w,G,K,$,C,Ce),Z.transparent===!0&&Z.side===ki&&Z.forceSinglePass===!1?(Z.side=An,Z.needsUpdate=!0,w.renderBufferDirect(K,G,$,Z,C,Ce),Z.side=Es,Z.needsUpdate=!0,w.renderBufferDirect(K,G,$,Z,C,Ce),Z.side=ki):w.renderBufferDirect(K,G,$,Z,C,Ce),C.onAfterRender(w,G,K,$,Z,Ce)}function ud(C){let G=0;for(let K of C)K.texture!==null&&G++;return G}function pa(C,G,K){G.isScene!==!0&&(G=Ve);let $=Fe.get(C),Z=T.state.lights,Ce=T.state.shadowsArray,qe=Z.state.version,Re=re.getParameters(C,Z.state,Ce,G,K,T.state.lightProbeGridArray),ze=re.getProgramCacheKey(Re),tt=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let ut=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=R.get(C.envMap||$.environment,ut),$.envMapRotation=$.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",St),tt=new Map,$.programs=tt,$.programVariants=new Map);let Rt=tt.get(ze);if(Rt!==void 0){if($.currentProgram===Rt&&$.lightsStateVersion===qe)return fd(C,Re),Rt}else Re.uniforms=re.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,K,Re),C.onBeforeCompile(Re,w),Rt=re.acquireProgram(Re,ze),tt.set(ze,Rt),$.uniforms=Re.uniforms;let Je=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Je.clippingPlanes=se.uniform),fd(C,Re),$.needsLights=S0(C),$.lightsStateVersion=qe,$.needsLights&&(Je.ambientLightColor.value=Z.state.ambient,Je.sunLights.value=Z.state.sun,Je.sunLightShadows.value=Z.state.sunShadow,Je.directionalLights.value=Z.state.directional,Je.directionalLightShadows.value=Z.state.directionalShadow,Je.spotLights.value=Z.state.spot,Je.spotLightShadows.value=Z.state.spotShadow,Je.rectAreaLights.value=Z.state.rectArea,Je.ltc_1.value=Z.state.rectAreaLTC1,Je.ltc_2.value=Z.state.rectAreaLTC2,Je.pointLights.value=Z.state.point,Je.pointLightShadows.value=Z.state.pointShadow,Je.hemisphereLights.value=Z.state.hemi,Je.sunShadowMatrix.value=Z.state.sunShadowMatrix,Je.sunShadowCascade.value=Z.state.sunShadowCascade,Je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Je.spotLightMatrix.value=Z.state.spotLightMatrix,Je.spotLightMap.value=Z.state.spotLightMap,Je.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=ud(T.state.lightProbeGridArray),$.currentProgram=Rt,$.uniformsList=null,Rt}function y0(C,G,K,$,Z){let Ce=Fe.get(C),qe=Ce.currentProgram.id+","+$+","+Z,Re=Ce.programVariants.get(qe);return Re===void 0?(Re=pa(C,G,K),Ce.programVariants.set(qe,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=$,Ce.toneMapping=Z),Re}function dd(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=ia.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function fd(C,G){let K=Fe.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function M0(C,G,K,$,Z){G.isScene!==!0&&(G=Ve),Ze.resetTextureUnits();let Ce=G.fog,qe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Re=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Pt.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,tt=R.get($.envMap||qe,ze),ut=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Rt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Je=!!K.morphAttributes.position,Ct=!!K.morphAttributes.normal,Qt=!!K.morphAttributes.color,kt=Vi;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(kt=w.toneMapping);let Gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pn=Gt!==void 0?Gt.length:0,Ye=Fe.get($),zn=T.state.lights;if(pe===!0&&(Se===!0||C!==V)){let Wt=C===V&&$.id===z;se.setState($,C,Wt)}let Nt=!1,Vs=!1;$.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==zn.state.version||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==tt||$.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==ut||Ye.vertexTangents!==Rt||Ye.morphTargets!==Je||Ye.morphNormals!==Ct||Ye.morphColors!==Qt||Ye.morphTargetsCount!==Pn||Ye.numLightProbeGrids!==ud(T.state.lightProbeGridArray)?Nt=!0:(Ye.outputColorSpace!==Re||Ye.toneMapping!==kt)&&(Vs=!0):(Nt=!0,Ye.__version=$.version);let In=Ye.currentProgram;(Nt===!0||Vs===!0)&&(In=Vs===!0?y0($,G,Z,Re,kt):pa($,G,Z),N&&$.isNodeMaterial&&N.onUpdateProgram($,In,Ye));let wo=!1,gs=!1,Hs=!1,It=In.getUniforms(),Mn=Ye.uniforms;if(_e.useProgram(In.program)&&(wo=!0,gs=!0,Hs=!0),$.id!==z&&(z=$.id,gs=!0),wo||V!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(U,"projectionMatrix",C.projectionMatrix),It.setValue(U,"viewMatrix",C.matrixWorldInverse);let mn=It.map.cameraPosition;mn!==void 0&&mn.setValue(U,We.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&It.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,gs=!0,Hs=!0)}if(Ye.needsLights&&(zn.state.sunShadowMap.length>0&&It.setValue(U,"sunShadowMap",zn.state.sunShadowMap,Ze),zn.state.directionalShadowMap.length>0&&It.setValue(U,"directionalShadowMap",zn.state.directionalShadowMap,Ze),zn.state.spotShadowMap.length>0&&It.setValue(U,"spotShadowMap",zn.state.spotShadowMap,Ze),zn.state.pointShadowMap.length>0&&It.setValue(U,"pointShadowMap",zn.state.pointShadowMap,Ze)),Z.isSkinnedMesh){It.setOptional(U,Z,"bindMatrix"),It.setOptional(U,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),It.setValue(U,"boneTexture",Wt.boneTexture,Ze))}Z.isBatchedMesh&&(It.setOptional(U,Z,"batchingTexture"),It.setValue(U,"batchingTexture",Z._matricesTexture,Ze),It.setOptional(U,Z,"batchingIdTexture"),It.setValue(U,"batchingIdTexture",Z._indirectTexture,Ze),It.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(U,"batchingColorTexture",Z._colorsTexture,Ze));let fi=K.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&D.update(Z,K,In),(gs||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,It.setValue(U,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Mn.envMapIntensity.value=G.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Bv()),gs){if(It.setValue(U,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&b0(Mn,Hs),Ce&&$.fog===!0&&be.refreshFogUniforms(Mn,Ce),be.refreshMaterialUniforms(Mn,$,ce,ye,T.state.transmissionRenderTarget[C.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Wt=b,mn=0;for(let Ci of T.state.lightProbeGridArray)Ci.texture!==null&&(Wt.textures[mn]=Ci.texture,Wt.min[mn]=Ci.boundingBox.min,Wt.max[mn]=Ci.boundingBox.max,Wt.resolution[mn]=Ci.resolution,Wt.intensity[mn]=Ci.intensity,mn++);for(let Ci in Wt)Wt[Ci].length=mn;Mn.probesSH.value=Wt.textures,Mn.probesMin.value=Wt.min,Mn.probesMax.value=Wt.max,Mn.probesResolution.value=Wt.resolution,Mn.probesIntensity.value=Wt.intensity}ia.upload(U,dd(Ye),Mn,Ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ia.upload(U,dd(Ye),Mn,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(U,"center",Z.center),It.setValue(U,"modelViewMatrix",Z.modelViewMatrix),It.setValue(U,"normalMatrix",Z.normalMatrix),It.setValue(U,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Wt=$.uniformsGroups;for(let mn=0,Ci=Wt.length;mn<Ci;mn++){let md=Wt[mn];Ie.update(md,In),Ie.bind(md,In)}}return In}function b0(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function S0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,G,K){let $=Fe.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Fe.get(C.texture).__webglTexture=G,Fe.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=Fe.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,K=0){F=C,H=G,k=K;let $=null,Z=!1,Ce=!1;if(C){let Re=Fe.get(C);if(Re.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,Re.__webglFramebuffer),W.copy(C.viewport),J.copy(C.scissor),ae=C.scissorTest,_e.viewport(W),_e.scissor(J),_e.setScissorTest(ae),z=-1;return}else if(Re.__webglFramebuffer===void 0)Ze.setupRenderTarget(C);else if(Re.__hasExternalTextures)Ze.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ut=C.depthTexture;if(Re.__boundDepthTexture!==ut){if(ut!==null&&Fe.has(ut)&&(C.width!==ut.image.width||C.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(C)}}let ze=C.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ce=!0);let tt=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[G])?$=tt[G][K]:$=tt[G],Z=!0):C.samples>0&&Ze.useMultisampledRTT(C)===!1?$=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?$=tt[K]:$=tt,W.copy(C.viewport),J.copy(C.scissor),ae=C.scissorTest}else W.copy(Ne).multiplyScalar(ce).round(),J.copy($e).multiplyScalar(ce).round(),ae=ct;if(K!==0&&($=P),_e.bindFramebuffer(U.FRAMEBUFFER,$)&&_e.drawBuffers(C,$),_e.viewport(W),_e.scissor(J),_e.setScissorTest(ae),Z){let Re=Fe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,K)}else if(Ce){let Re=G;for(let ze=0;ze<C.textures.length;ze++){let tt=Fe.get(C.textures[ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ze,tt.__webglTexture,K,Re)}}else if(C!==null&&K!==0){let Re=Fe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,K)}z=-1};function pd(C){let G=Fe.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=wt.textureFormatReadable(C.format),G.__typeReadable=wt.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,K,$,Z,Ce,qe,Re=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe]),Array.isArray(ze)&&(ze=ze[0]),ze){let tt=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,ze);try{let ut=C.textures[Re],Rt=ut.format,Je=ut.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let Ct=pd(ut);if(Ct.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-$&&K>=0&&K<=C.height-Z&&U.readPixels(G,K,$,Z,ve.convert(Rt),ve.convert(Je),Ce)}finally{_e.bindFramebuffer(U.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,$,Z,Ce,qe,Re=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(G>=0&&G<=C.width-$&&K>=0&&K<=C.height-Z){let tt=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let ut=C.textures[Re],Rt=ut.format,Je=ut.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let Ct=pd(ut);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),U.readPixels(G,K,$,Z,ve.convert(Rt),ve.convert(Je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(U.READ_FRAMEBUFFER,tt);let kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await kf(U,kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qt),U.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let $=Math.pow(2,-K),Z=Math.floor(C.image.width*$),Ce=Math.floor(C.image.height*$),qe=G!==null?G.x:0,Re=G!==null?G.y:0;Ze.setTexture2D(C,0),_e.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,qe,Re,Z,Ce),_e.unbindTexture()},this.copyTextureToTexture=function(C,G,K=null,$=null,Z=0,Ce=0){let qe,Re,ze,tt,ut,Rt,Je,Ct,Qt,kt=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(K!==null)qe=K.max.x-K.min.x,Re=K.max.y-K.min.y,ze=K.isBox3?K.max.z-K.min.z:1,tt=K.min.x,ut=K.min.y,Rt=K.isBox3?K.min.z:0;else{let It=Math.pow(2,-Z);qe=Math.floor(C.width*It),Re=Math.floor(C.height*It),C.isDataArrayTexture?ze=kt.depth:C.isData3DTexture?ze=Math.floor(kt.depth*It):ze=1,tt=0,ut=0,Rt=0}$!==null?(Je=$.x,Ct=$.y,Qt=$.z):(Je=0,Ct=0,Qt=0);let Gt=ve.convert(G.format),Pn=ve.convert(G.type),Ye;G.isData3DTexture?(Ze.setTexture3D(G,0),Ye=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Ye=U.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Ye=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let zn=_e.getParameter(U.UNPACK_ROW_LENGTH),Nt=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),Vs=_e.getParameter(U.UNPACK_SKIP_PIXELS),In=_e.getParameter(U.UNPACK_SKIP_ROWS),wo=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,tt),_e.pixelStorei(U.UNPACK_SKIP_ROWS,ut),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,Rt);let gs=C.isDataArrayTexture||C.isData3DTexture,Hs=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let It=Fe.get(C),Mn=Fe.get(G),fi=Fe.get(It.__renderTarget),Wt=Fe.get(Mn.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,fi.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let mn=0;mn<ze;mn++)gs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,Z,Rt+mn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,Ce,Qt+mn)),U.blitFramebuffer(tt,ut,tt+qe,ut+Re,Je,Ct,Je+qe,Ct+Re,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Fe.has(C)){let It=Fe.get(C),Mn=Fe.get(G);_e.bindFramebuffer(U.READ_FRAMEBUFFER,L),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let fi=0;fi<ze;fi++)gs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.__webglTexture,Z,Rt+fi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,Z),Hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mn.__webglTexture,Ce,Qt+fi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mn.__webglTexture,Ce),Z!==0?U.blitFramebuffer(tt,ut,tt+qe,ut+Re,Je,Ct,Je+qe,Ct+Re,U.COLOR_BUFFER_BIT,U.NEAREST):Hs?U.copyTexSubImage3D(Ye,Ce,Je,Ct,Qt+fi,tt,ut,qe,Re):U.copyTexSubImage2D(Ye,Ce,Je,Ct,tt,ut,qe,Re);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hs?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ye,Ce,Je,Ct,Qt,qe,Re,ze,Gt,Pn,kt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ye,Ce,Je,Ct,Qt,kt.width,kt.height,ze,Gt,kt.data):U.texSubImage3D(Ye,Ce,Je,Ct,Qt,qe,Re,ze,Gt,Pn,kt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,Je,Ct,qe,Re,Gt,Pn,kt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,Je,Ct,kt.width,kt.height,Gt,kt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,Je,Ct,qe,Re,Gt,Pn,kt);_e.pixelStorei(U.UNPACK_ROW_LENGTH,zn),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Vs),_e.pixelStorei(U.UNPACK_SKIP_ROWS,In),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,wo),Ce===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Ye),_e.unbindTexture()},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&Ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ze.setTextureCube(C,0):C.isData3DTexture?Ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ze.setTexture2DArray(C,0):Ze.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){H=0,k=0,F=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Uc=class extends en{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yt;e.deleteAttribute("uv");let t=new Dt({side:An}),i=new Dt,s=new hi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new tn(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ks(e,i,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new tn(e,oa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new tn(e,oa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new tn(e,oa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new tn(e,oa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new tn(e,oa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new tn(e,oa(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oa(n){return new Ka({color:0,emissive:16777215,emissiveIntensity:n})}var Cn=n=>{let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}},Fc=n=>[1,3,5].map(e=>parseInt(n.substr(e,2),16)),Ip=n=>"#"+n.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),rn=(n,e,t)=>{let i=Fc(e);return Ip(Fc(n).map((s,r)=>s+(i[r]-s)*t))},Oc=n=>{let e=Fc(n);return .3*e[0]+.59*e[1]+.11*e[2]},ur=n=>{let e=new He(n),t={};return e.getHSL(t),"#"+new He().setHSL(t.h,Math.max(.78,t.s),Math.min(.6,Math.max(.4,t.l))).getHexString()},vn=()=>new Promise(n=>setTimeout(n,0)),Bt=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},En=class{constructor(e,t,i,s){this.w=e,this.h=t,this.R=Cn(i),this.c=Bt(e,t),this.b=Bt(e,t),this.x=this.c.getContext("2d"),this.y=this.b.getContext("2d"),s&&(this.x.fillStyle=s,this.x.fillRect(0,0,e,t)),this.y.fillStyle="#606060",this.y.fillRect(0,0,e,t);for(let r of[this.x,this.y])r.lineCap="round",r.lineJoin="round"}stroke(e,t,i,s={}){let r=this.R,a=Math.max(6,Math.min(s.n||30,Math.round(t/1.7))),o=Fc(i),l=s.j??26,c=s.dry??.35,h=t/a*1.9,d=e.at(-1)[0]-e[0][0],f=e.at(-1)[1]-e[0][1],p=Math.hypot(d,f)||1,_=-f/p,x=d/p,g=(s.curve??.1)*(r()-.5)*2*p,m=e.length-1;for(let y=0;y<a;y++){let M=(y+.5)/a-.5,b=(r()-.5)*2*l,S=1-4*M*M,T=(1-S)*.13+r()*.07,u=1-(1-S)*.16-(r()<c?r()*.42:r()*.08),v=(r()-.5)*h*.5;for(let E of[this.x,this.y]){let w=E==this.x;E.globalAlpha=(s.a??1)*(w?.95:.8),E.strokeStyle=w?Ip(o.map(N=>N+b)):`rgb(${[0,0,0].map(()=>Math.round(116+b*2.2+(Math.abs(M)>.34?56:0)))})`,E.lineWidth=h,E.beginPath();let I=0;for(let N=0;N<=10;N++){let P=T+(u-T)*N/10,L=P*m,O=Math.min(m-1,Math.floor(L)),H=L-O,k=g*4*P*(1-P),F=M*t*(.72+.28*Math.sin(P*Math.PI))+v+k,z=e[O][0]+(e[O+1][0]-e[O][0])*H+_*F,V=e[O][1]+(e[O+1][1]-e[O][1])*H+x*F;I++?E.lineTo(z,V):E.moveTo(z,V)}E.stroke()}}this.x.globalAlpha=this.y.globalAlpha=1}dab(e,t,i,s,r,a,o){let l=Math.cos(r)*i/2,c=Math.sin(r)*i/2;this.stroke([[e-l,t-c],[e+l,t+c]],s,a,o)}fill(e,{len:t=90,w:i=22,ang:s=()=>0,n:r,o:a}={}){r=r||Math.round(this.w*this.h/(t*i)*2.2);for(let o=0;o<r;o++){let l=this.R()*this.w,c=this.R()*this.h;this.dab(l,c,t*(.6+this.R()*.8),i*(.7+this.R()*.6),s(l,c),typeof e=="function"?e(l,c,this.R):e[Math.floor(this.R()*e.length)],a)}}mat(e={}){let t=Ut(this.c),i=Ut(this.b,0);return new Dt({map:t,bumpMap:i,bumpScale:e.bump??3,roughness:e.rough??.62,metalness:0,...e.x||{}})}},Ut=(n,e=1)=>{let t=new Oa(n);return e&&(t.colorSpace=Gn),t.anisotropy=8,t},Y=(n,e,t=0,i=0,s=0,r=1)=>{let a=new tn(n,e);return a.position.set(t,i,s),a.castShadow=!!r,a.receiveShadow=!0,a},Le=(n,e,t,i,s,r,a,o)=>Y(new Yt(n,e,t),i,s,r,a,o),ie=(n,e=.8,t={})=>new Dt({color:n,roughness:e,...t}),Kt=(n,e,t,i,s,r=.5,a=.7,o=1)=>{let l=new eo(e,t,0,r,a,1.6);return l.position.set(...i),l.target.position.set(...s),o&&(l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.camera.near=.5,l.shadow.camera.far=30),n.add(l,l.target),l};function Ti(n,e,t=9,i=512){let s=new En(i,i,e,n);return s.fill((r,a,o)=>rn(n,o()<.5?"#000000":"#ffffff",o()*t/100),{len:120,w:44,ang:()=>s.R()*6.3,n:260,o:{j:t*.6,n:20}}),s}function _o(n="#9a6a3f",e=1024){let t=new En(e,e,"par",n),i=e/8,s=e/2,r=t.x;for(let a=0;a<8;a++)for(let o=-1;o<3;o++){let l=o*s+a%2*s/2,c=t.R(),h=rn(n,c<.5?"#3d2413":"#e0b27c",Math.abs(c-.5)*.5);r.fillStyle=h,r.fillRect(a*i,l,i,s);for(let d=0;d<16;d++){r.strokeStyle=rn(h,"#2a1509",.12+t.R()*.2),r.globalAlpha=.5,r.lineWidth=1+t.R()*1.5;let f=a*i+t.R()*i;r.beginPath(),r.moveTo(f,l),r.bezierCurveTo(f+6,l+s*.3,f-6,l+s*.6,f+3,l+s),r.stroke()}r.globalAlpha=1,r.strokeStyle="#2c190d",r.lineWidth=2,r.strokeRect(a*i,l,i,s)}return t}var zv={};function ht(n="#c4912f"){return zv[n]??=(()=>{let e=new En(256,256,n,"#fff");e.fill(["#ffffff","#f4e6c4","#e8d3a0"],{len:40,w:14,ang:()=>e.R()*6,o:{j:30}});let t=Ut(e.b,0);return t.wrapS=t.wrapT=Un,new Dt({color:n,metalness:.92,roughness:.36,bumpMap:t,bumpScale:1.2,userData:{keep:1}})})()}function Is(n,e,t,i="or",s){let r=new Ge,a=Math.min(e,t),o=(i=="or"?.115:i=="fin"?.03:.06)*Math.max(a,.35),l=i=="or"?ht():i=="fin"?ie("#1c1a1e",.45):i=="bois"?ie("#6b4326",.55):ie("#f6f1e6",.6),c=(f,p,_,x,g,m)=>{let y=new Jt,M=e/2+p,b=t/2+p,S=e/2+f,T=t/2+f;y.moveTo(-M,-b),y.lineTo(M,-b),y.lineTo(M,b),y.lineTo(-M,b),y.closePath();let u=new $n;u.moveTo(-S,-T),u.lineTo(-S,T),u.lineTo(S,T),u.lineTo(S,-T),u.closePath(),y.holes.push(u);let v=Y(new un(y,{depth:x,bevelEnabled:!0,bevelSize:g,bevelThickness:g,bevelSegments:3}),m||l);return v.position.z=_,v};if(i=="or"){r.add(c(o*.05,o*.3,0,o*.18,o*.07),c(o*.42,o*1,0,o*.5,o*.14),c(o*.62,o*.8,o*.62,o*.06,o*.07));let f=new Ja(o*.24,o*.085,48,6,2,3);for(let[b,S]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let T=Y(f,l,b*(e/2+o*.7),S*(t/2+o*.7),o*.62);T.scale.z=.55,r.add(T)}let p=new an(o*.075,8,6),_=Math.round((e+t)*2/(o*.26)),x=new Ks(p,l,_),g=new Lt,m=e/2+o*.36,y=t/2+o*.36,M=4*(m+y);for(let b=0;b<_;b++){let S=b/_*M,T,u;S<2*m?(T=-m+S,u=-y):(S-=2*m)<2*y?(T=m,u=-y+S):(S-=2*y)<2*m?(T=m-S,u=y):(T=-m,u=y-(S-2*m)),x.setMatrixAt(b,g.makeTranslation(T,u,o*.28))}r.add(x)}else r.add(c(0,o,0,o*1.1,o*.12));let h=new Dt({map:n,roughness:i=="or"?.5:.75});s&&(h.bumpMap=n,h.bumpScale=s);let d=Y(new nt(e+o*.08,t+o*.08),h,0,0,o*.1,0);return r.add(d),r.userData={pic:d,w:e,h:t,m:o},r}var _t=(...n)=>new B(...n),dr=Math.PI*2,Gv={},us=n=>{let e=n.w&&n.w.im;if(!e)return Promise.resolve(Lp(n));let t=e;return Gv[t]??=new Promise(i=>{let s=new Image;s.onload=()=>{n.w.r=s.width/s.height;let r=Bt(s.width,s.height);r.getContext("2d").drawImage(s,0,0);let a=Ut(r);a.userData.keep=1,i(a)},s.onerror=()=>i(Lp(n)),/^http/.test(e)&&(s.crossOrigin="anonymous"),s.src=e})},Yi=n=>n.w?n.w.r:.7;function Lp(n){let e=Bt(420,600),t=e.getContext("2d");t.fillStyle="#f3ecdf",t.fillRect(0,0,420,600),t.fillStyle="#2a1c27",t.font="600 44px Fraunces";let i=90,s="";for(let r of n.t.split(" "))t.measureText(s+r).width>340&&(t.fillText(s,40,i),i+=54,s=""),s+=r+" ";return t.fillText(s,40,i),Ut(e)}var qi=(n,e,t)=>{n.position.copy(e),n.lookAt(t)},Du=(n,e,t,i,s,r,a="center")=>{let o=Bt(e,t),l=o.getContext("2d");s&&(l.fillStyle=s,l.fillRect(0,0,e,t)),l.fillStyle=r,l.textAlign=a,l.textBaseline="middle";let c=n.split(`
`);return c.forEach((h,d)=>{l.font=i[d]||i[0];let f=1;for(;l.measureText(h).width>e*.9&&f>.4;)f-=.05,l.font=(i[d]||i[0]).replace(/(\d+)px/,(p,_)=>Math.round(_*f)+"px");l.fillText(h,a=="center"?e/2:e*.06,t*(d+.5+(c.length>1?.15:0))/(c.length+(c.length>1?.3:0)))}),Ut(o)};async function Dp(n,e){let t=new en,i=Bt(4,512),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,512);[[0,"#0f1440"],[.45,"#2b2f7a"],[.7,"#b4536a"],[.86,"#f0a04b"],[1,"#f7cf86"]].forEach(S=>r.addColorStop(...S)),s.fillStyle=r,s.fillRect(0,0,4,512),t.background=Ut(i),t.environment=e,t.environmentIntensity=.22;let a=Ti("#e6d6b8","fac",5),o=a.mat({bump:2,rough:.9});[o.map,o.bumpMap].forEach(S=>{S.wrapS=S.wrapT=Un});let l=new Jt,c=20;for(let S=0;S<=c*8;S++){let T=S/(c*8)*dr,u=.3-.022*Math.pow(Math.abs(Math.sin(T*c/2)),.6)*1;S?l.lineTo(Math.cos(T)*u,Math.sin(T)*u):l.moveTo(Math.cos(T)*u,Math.sin(T)*u)}let h=new un(l,{depth:4.6,bevelEnabled:!1,steps:1});h.rotateX(-Math.PI/2);for(let S of[-2.35,-1.45,1.45,2.35])t.add(Y(h,o,S,.6,0),Le(.82,.16,.82,o,S,.66,0),Y(new At(.4,.31,.2,32),o,S,5.24,0),Le(.86,.16,.86,o,S,5.4,0));t.add(Le(6.2,.62,1.2,o,0,5.79,0),Le(6.5,.14,1.5,o,0,6.17,0));let d=new Jt;d.moveTo(-3.3,0),d.lineTo(3.3,0),d.lineTo(0,1.35);let f=Y(new un(d,{depth:1,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08}),o,0,6.28,-.5);t.add(f),t.add(Y(new nt(6.2,.5),new Dt({map:Du("MUS\xC9E DE VOTRE ANN\xC9E",1400,112,["600 70px Fraunces"],"#e2d1b0","#5b4630"),roughness:.9}),0,5.8,.61,0)),t.add(Le(7,6,.4,ie("#a98f6c",.95),0,3,-1.6));for(let S=0;S<4;S++)t.add(Le(6.6+S*.55,.16,2+S*.6,o,0,.5-S*.16,.2+S*.3));let p=Y(new nt(40,30),ie("#4a3f5c",.95),0,-.06,0,0);p.rotation.x=-Math.PI/2,t.add(p);let _=Bt(640,1500),x=_.getContext("2d");x.fillStyle="#1f2670",x.fillRect(0,0,640,1500),x.strokeStyle="#f3e9dc",x.lineWidth=6,x.beginPath(),x.moveTo(-20,520),x.lineTo(660,150),x.stroke(),x.beginPath(),x.arc(390,330,170,0,7),x.stroke(),x.fillStyle="#e8604a",x.beginPath(),x.arc(390,330,80,0,7),x.fill(),x.fillStyle="#f0b429",x.beginPath(),x.moveTo(70,640),x.lineTo(170,450),x.lineTo(270,640),x.fill(),x.fillStyle="#5fa8d3",x.save(),x.translate(545,110),x.rotate(.3),x.fillRect(-36,-36,72,72),x.restore(),x.lineWidth=13,x.strokeStyle="#f0b429";for(let S=0;S<3;S++){x.beginPath();for(let T=0;T<=40;T++)x.lineTo(60+T*4,130+S*34+Math.sin(T/40*9)*14);x.stroke()}x.fillStyle="#fff7ea",x.textAlign="center";let g=210;do x.font=`700 ${g-=6}px Fraunces`;while(x.measureText(n.nom).width>560);x.fillText(n.nom,320,870),x.fillStyle="#f0b429",x.font="italic 600 74px Fraunces",x.fillText("la r\xE9trospective",320,985),x.fillStyle="#fff7ea",x.font="700 200px Fraunces",x.fillText("2026",320,1190),x.font="500 30px Inter",x.fillText("Une seule vedette : vous",320,1290),x.fillText("Alloexpo",320,1400);let m=new nt(1.86,4.36,24,60),y=Y(m,new Dt({map:Ut(_),roughness:.85,side:2}),0,3.02,.55);t.add(y,Y(new At(.045,.045,2.2,12).rotateZ(Math.PI/2),ht(),0,5.22,.55),Y(new At(.04,.04,2.05,12).rotateZ(Math.PI/2),ht(),0,.84,.55));let M=m.attributes.position.array.slice(),b=ie("#a01f2c",.7);for(let S of[-1,1]){let T;for(let u=0;u<3;u++){let v=_t(S*(.95+u*.12),0,1.9+u*1);if(t.add(Y(new At(.028,.028,.8,12),ht(),v.x,.36,v.z),Y(new an(.06,16,12),ht(),v.x,.79,v.z),Y(new At(.16,.18,.04,24),ht(),v.x,0,v.z)),T){let E=_t(T.x,.7,T.z),w=_t(v.x,.7,v.z),I=E.clone().lerp(w,.5);I.y=.4,t.add(Y(new ti(new zi(E,I,w),20,.035,8),b))}T=v}}return t.add(new sn("#8f9be8","#e08a4a",.75)),Kt(t,"#ffd9a0",150,[-3.4,.4,5.5],[-.6,4.4,0],.6,.8),Kt(t,"#ffc37a",90,[3.4,.3,4.5],[1,4,0],.6,.8,0),Kt(t,"#fff1dc",60,[0,1,7],[0,3.2,.5],.3,.9,0),{s:t,cam(S,T,u){let v=1-Math.pow(1-Math.min(1,T/5),3);qi(S,_t(u.x*.9,1.15-u.y*.3,(n.land?16.4:13.6)-v*2.2),_t(0,n.land?3.6:3.35,0))},up(S){let T=m.attributes.position;for(let u=0;u<T.count;u++){let v=M[u*3],E=M[u*3+1],w=(2.18-E)/4.36;T.setZ(u,(Math.sin(S*1.5+E*2.1+v)*.07+Math.sin(S*2.3+v*4)*.025)*w*(1.05-w*.7))}T.needsUpdate=!0,m.computeVertexNormals()},off:0}}async function Nu(n,e){let t=new en;t.environment=e;let i=n.n,s=Cn(n.nom),r=n.salon?"#4a3a78":i==0?"#f4f3f0":i==1?"#ece6da":i<4?"#27506b":i<8?"#8f2f2b":i<15?"#2f5a45":"#6d1f26",a=Ti(r,"w"+i,7).mat({bump:1.4,rough:.95});for(let L of[a.map,a.bumpMap])L.wrapS=L.wrapT=Un,L.repeat.set(3,3);let o=_o(i<2?"#b9a88f":"#8a5a34").mat({bump:1,rough:i==1?.28:.5});for(let L of[o.map,o.bumpMap])L.wrapS=L.wrapT=Un,L.repeat.set(3,3);t.background=new He(rn(r,"#000000",.55));let l=[];if(i==0){t.environmentIntensity=.5,t.add(Y(new nt(26,14),a,0,2.5,-1,0));let L=Y(new nt(14,14),o,0,-1,4,0);L.rotation.x=-Math.PI/2,L.scale.x=2,t.add(L,Le(26,.18,.05,ie("#ffffff"),0,-.91,-.96));let O=ie("#c91f1a",.28,{metalness:.1}),H=ie("#17161a",.5),k=new Ge,F=[[0,-.55],[.17,-.55],[.19,-.5],[.19,.28],[.16,.38],[.07,.45],[.06,.52],[0,.52]].map(W=>new me(...W));k.add(Y(new as(F,40),O),Y(new At(.05,.05,.1,16),H,0,.55,0),Le(.24,.035,.05,H,.06,.63,0),Le(.22,.03,.05,H,.07,.58,0),Y(new At(.035,.035,.03,20).rotateX(1.57),ie("#f0f0f0",.3),0,.56,.06)),k.add(Y(new ti(new Bi([_t(-.04,.55,.02),_t(-.24,.5,.04),_t(-.27,.1,.06),_t(-.23,-.28,.08)]),30,.022,8),H),Y(new nt(.26,.34),new Dt({map:Du(`EXTINCTEUR
\xE0 eau, 6 L`,260,340,["700 34px Inter","500 26px Inter"],"#f5f0e4","#8c1512")}),0,-.02,.195,0)),k.position.set(n.land?-.45:-.62,.55,-.72),t.add(k),t.add(Y(new nt(.96,.44),new wn({map:Du(`Ceci n\u2019est pas une \u0153uvre
(on pr\xE9f\xE8re pr\xE9venir)`,960,440,["italic 600 78px Fraunces","500 52px Inter"],"#fffdf8","#2a1c27"),toneMapped:!1}),n.land?1:.66,.42,-.97));let z=new Ge;for(let W of[-1.1,1.1])z.add(Y(new At(.03,.03,1.9,12).rotateZ(1.57),new wn({color:"#ffffff"}),W,3.5,.2,0));t.add(z);let V=Kt(t,"#ffffff",42,[1.6,4.4,3.4],[0,.4,-1],.75,1);return t.add(new sn("#ffffff","#d8d0c4",1.5)),{s:t,cam(W,J,ae){qi(W,_t(ae.x*.7,.85,6.4-Math.min(1.1,J*.16)),_t(0,.75,-1))},up(W){let J=W%7>5&&Math.sin(W*37)>.2?.75:1;z.children.forEach(ae=>ae.material.color.setScalar(J)),V.intensity=42*J}}}let c=await Promise.all(n.v.map(L=>us(L.o))),h=Y(new nt(30,30),o,0,0,8,0);if(h.rotation.x=-Math.PI/2,t.add(h),i==1&&!n.salon){t.environmentIntensity=.16;let L=-6;t.add(Y(new nt(9,7),a,0,3.5,L,0));for(let ae of[-1,1]){let X=Y(new nt(24,7),a,ae*3.1,3.5,2,0);X.rotation.y=-ae*Math.PI/2,t.add(X);for(let he=0;he<5;he++)t.add(Le(.34,7,.5,ie("#e6dfd1",.9),ae*3,3.5,L+1.5+he*2.4));t.add(Le(.06,.22,20,ie("#d9cfbc"),ae*3.05,.11,2))}t.add(Y(new nt(9,24).rotateX(1.57),ie("#efe9dd"),0,7,2,0));let O=Yi(n.v[0].o),H=n.land?1.9:Math.min(1.62,2.2/Math.sqrt(O)),k=H*Math.sqrt(O),F=H/Math.sqrt(O),z=Is(c[0],k,F,"or",.6);z.position.set(0,2.3,L+.05),z.userData.x=n.v[0],t.add(z),l.push(z);for(let ae of[-1.1,-.37,.37,1.1])t.add(Y(new At(.02,.02,.62,10),ht(),ae,.35,L+1.7),Y(new an(.045,14,10),ht(),ae,.68,L+1.7),Y(new At(.11,.12,.03,20),ht(),ae,.02,L+1.7));for(let ae=0;ae<3;ae++){let X=_t(-1.1+ae*.735,.6,L+1.7),he=X.clone().setX(X.x+.735),te=X.clone().lerp(he,.5).setY(.33);t.add(Y(new ti(new zi(X,te,he),16,.026,8),ie("#8e1b28",.7)))}let V=ie("#3a2a20",.4);t.add(Le(1.7,.12,.5,V,0,.42,L+4.2),Le(.1,.4,.4,V,-.7,.2,L+4.2),Le(.1,.4,.4,V,.7,.2,L+4.2)),Kt(t,"#fff0d2",210,[0,6.6,L+3.6],[0,2.2,L],.3,.55),t.add(new sn("#c9d2e6","#a08a6a",1.15));let W=Y(new gn(1.75,5.6,40,1,!0),new wn({color:"#fff0cf",transparent:!0,opacity:.06,side:2,depthWrite:!1,blending:ls}),0,4.2,L+1.8,0);W.rotation.x=.62,t.add(W);let J=0;return{s:t,pick:l,tap(ae){return J=ae&&!J,J?n.v[0]:null},cam(ae,X,he){let te=1-Math.pow(1-Math.min(1,X/6),2);qi(ae,_t(he.x*1.1,1.75,7.5-te*(n.land?4.2:5)),_t(0,2.2-.05*te,L))}}}t.environmentIntensity=.3,t.add(Y(new nt(26,14),a,0,5,0,0));for(let L of[a.map,a.bumpMap])L.repeat.set(5,3);let d=n.v.map((L,O)=>({x:L,i:O,r:Yi(L.o)})),f=n.land?i<4?5:5.7:i<4?3:i<8?3.5:3.35,p=i>14?.2:i>7?.32:.42,_=n.land?4.3:n.salon?3.7:i<4?4:4.5,x=null,g=d.reduce((L,O)=>L+O.r,0),m=Cn("acc"+i);for(let L=0;L<(i<9?120:60);L++){if(L)for(let O=i-1;O>0;O--){let H=m()*(O+1)|0;[d[O],d[H]]=[d[H],d[O]]}for(let O=1;O<=Math.min(i,9);O++){let H=[],k=[],F=0,z=g;for(let te of d){let ye=z/(O-H.length);k.length&&H.length<O-1&&F+te.r/2>ye&&(H.push(k),z-=F,k=[],F=0),k.push(te),F+=te.r}H.push(k);let V=H.map(te=>(f-p*(te.length-1))/te.reduce((ye,ce)=>ye+ce.r,0)),W=V.reduce((te,ye)=>te+ye+p,0),J=Math.min(1,_/W),ae=0,X=9;H.forEach((te,ye)=>te.forEach(ce=>{let De=ce.r*(V[ye]*J)**2;ae+=De,X=Math.min(X,De)}));let he=ae+X*i*1.1;(!x||he>x.v)&&(x={v:he,rows:H,rh:V,H:W,sc:J})}}let{rows:y,rh:M,H:b,sc:S}=x,T=.72+b*S;if(y.forEach((L,O)=>{let H=M[O]*S,F=-(L.reduce((z,V)=>z+V.r*H,0)+p*S*(L.length-1))/2;T-=H/2,L.forEach(z=>{let V=z.r*H,W=.84,J=Is(c[z.i],V*W,H*W,i<8||z.i%4!=2?"or":"bois",.6);J.position.set(F+V/2,T+(s()-.5)*.03,.03),J.rotation.z=(s()-.5)*.012,J.userData.x=z.x,F+=V+p*S,t.add(J),l.push(J)}),T-=H/2+p*S}),t.add(Le(26,.42,.06,ie(rn(r,"#000000",.35),.6),0,.21,.02),Le(26,.05,.1,ie(rn(r,"#000000",.3),.6),0,.44,.03)),i>14){let L=ie("#a57747",.7),O=new Ge;for(let H of[-.2,.2])O.add(Le(.05,3.4,.05,L,H,1.7,0));for(let H=0;H<10;H++)O.add(Y(new At(.018,.018,.4,8).rotateZ(1.57),L,0,.25+H*.33,0));O.position.set(1.28,0,1),O.rotation.x=-.24,O.rotation.z=.04,t.add(O)}else{let L=ie("#2b1d18",.35);t.add(Le(1.5,.12,.46,L,0,.42,2),Le(.09,.4,.38,L,-.62,.2,2),Le(.09,.4,.38,L,.62,.2,2))}Kt(t,"#ffe9c8",215,[-1.7,6.6,4.6],[-.3,2,0],.5,.9),Kt(t,"#ffe1b5",85,[2.2,6.2,4],[.7,2,0],.5,.9,0),t.add(new sn("#fff2de","#5a3b28",.65));let u=(.72+b*S)/2+.25,v=null,E=0,w=_t(),I=_t(),N=_t(),P=_t();return{s:t,pick:l,tap(L){return v=v==L?null:L,v&&v.userData.x},cam(L,O,H,k){E+=((v?1:0)-E)*Math.min(1,k*3.2);let F=n.land?Math.max(7.6,f/.6,b*S*1.95):i<4?6.9:i<15?8.6:8.7;w.set(H.x*1.5+Math.sin(O*.22)*.25,u+.25-H.y*.4,F),I.set(H.x*.2,u,0),v&&(this.z=v);let z=this.z;if(z){let V=n.land?Math.max(z.userData.w/.5,z.userData.h/.5)+.4:Math.max(z.userData.w/.36,z.userData.h/(n.salon?.33:.37))+.4,W=n.land?0:-V*(n.salon?.115:.08);N.set(z.position.x+H.x*.4,z.position.y+W,V*1.1),P.set(z.position.x,z.position.y+W,0),w.lerp(N,E),I.lerp(P,E)}qi(L,w,I)}}}async function Np(n,e){let t=new en;t.environment=e,t.environmentIntensity=.35;let i=n.land,s=n.pig.slice(0,6),r=s.length,a=1024,o=Cn(n.nom+"f"),l=new Ge;t.add(l);let c=[],h=(x,g,m,y=0,M)=>{let b=m*x.h/x.w,S=Y(new nt(m,b,1,1),x.mat({bump:5,rough:.5,x:{transparent:!0,alphaTest:.45,side:2}}),0,y,g);if(S.customDepthMaterial=new os({depthPacking:na,map:S.material.map,alphaTest:.45}),l.add(S),M)S.material.transparent=!1,S.material.alphaTest=.5,S.material.alphaToCoverage=!0,S.material.bumpScale=2.5,S.receiveShadow=!1;else if(i){let T=Ut(x.nu||x.c),u=S.material.clone();u.map=T;for(let v of[-1,1]){let E=Y(S.geometry,u,v*m*.997,y,g);E.scale.x=-1,l.add(E),(S.userData.cotes??=[]).push(E)}S.userData.mt=u}return S},d=new En(a,a,n.nom+"s","#f59a7c");d.fill((x,g,m)=>{let y=g/a+(m()-.5)*.25;return y<.22?["#1f8f8a","#2aa79b","#3f7fc4"][m()*3|0]:y<.42?["#f06fa0","#ef8ab0","#8f6fd0"][m()*3|0]:y<.6?["#ff9d3c","#ffc23d","#f26d4f"][m()*3|0]:["#ffd95a","#ffe89a","#ff9d3c"][m()*3|0]},{len:150,w:34,ang:(x,g)=>Math.sin(x/210)*.35+Math.sin(g/130)*.2,o:{j:20}});for(let x=96;x>0;x-=17)for(let g=0;g<dr;g+=26/x)d.dab(700+Math.cos(g)*x,300+Math.sin(g)*x,44,17,g+1.57,x>75?"#d8232e":x>45?"#ff7a1f":"#ffe14a",{j:14});h(d,-5.2,11.5,1.1),await vn();let f=["#e8322b","#1f4fd0","#11a06a","#ff7a1f","#f04f9a","#7a34c0","#ffd21f"];for(let[x,g]of s.entries()){let m=new En(a,a,g.t+x),y=ur(g.c),M=x/Math.max(1,r),b=190,S=o()*6,T=9+o()*9,u=x%2?1:-1,v=V=>b+Math.sin(V/a*3.3*(1+o.k)+S)*T+u*(V/a-.5)*48;o.k=0,m.x.save(),m.x.beginPath(),m.x.moveTo(0,a);for(let V=0;V<=a;V+=16)m.x.lineTo(V,v(V)+12);m.x.lineTo(a,a),m.x.fillStyle=rn(y,"#000000",.25),m.x.fill(),m.x.restore();for(let V=0;V<640;V+=21)for(let W=-30;W<a+30;W+=46){let J=W+m.R()*46,ae=(v(J+20)-v(J-20))/40,X=m.R(),he=Math.sin(J/115+x*2)+Math.sin(V/70+J/260+x),te=he>1.25&&X<.75?f[(x*3+1)%7]:he<-1.3&&X<.7?f[(x*2+4)%7]:X<.1?"#fff1c9":rn(y,X<.5?"#ffffff":"#1b1440",m.R()*(X<.5?.28:.3)+(X<.5?0:V/2600));m.dab(J,v(J)+20+V+m.R()*20,60+m.R()*62,17+m.R()*13,Math.atan(ae)*(1-V/900)+.35*Math.sin(J/130+V/90+x)+(m.R()-.5)*.35,te,{j:20,curve:.22})}let E=[];for(let V=-20;V<=a+20;V+=40)E.push([V,v(V)+6]);for(let V=0;V<E.length-3;V+=3)m.stroke(E.slice(V,V+4),15,x%2?"#16246b":"#a3132f",{j:12,dry:.1});i&&(m.nu=Bt(a,a),m.nu.getContext("2d").drawImage(m.c,0,0));let w=m.x,I=u<0?430:330,N=v(I+130)+(r>4?40:70);w.save(),w.translate(I,N),w.rotate(Math.atan((v(I+300)-v(I))/300)*.8);let P=r>4?31:46,L=Oc(y)>120;w.lineJoin="round",w.strokeStyle=L?"#fff3d6":"#1a1433",w.fillStyle=L?"#1a1433":"#fff3d6";let O=(V,W,J,ae)=>{w.font=W;let X=Math.min(1,330/w.measureText(V).width);w.save(),w.scale(X,1),w.lineWidth=ae,w.strokeText(V,0,J),w.fillText(V,0,J),w.restore()};O(g.gs,`700 ${P}px Fraunces`,0,11),O(g.name.toLowerCase(),`italic 600 ${P*.64|0}px Fraunces`,P*.82,8),w.restore();let H=-4+x*(3.6/Math.max(1,r)),k=8.4-x*.35,F=(r>1?.195-.285*x/(r-1):.08)-.03,z=h(m,H,k,.45+F*(8.3-H)-k*(.5-b/a));z.userData={cotes:z.userData.cotes,mt:z.userData.mt,x:g,sil:v,y:z.position.y,k:0,cap:g.gs+", "+g.name.toLowerCase()+". "+(g.x.length>1?"Couleur offerte par ":"Gr\xE2ce \xE0 ")+g.x.map(V=>"\xAB "+n.short(V.t)+" \xBB").join(", ")+"."},c.push(z),await vn()}for(let[x,g]of[[0,-1],[1,1]]){let m=new En(768,1536,"tree"+x),y=x?420:330;for(let b=0;b<5;b++)m.stroke([[y+b*13-26,1500],[y+(x?-30:34)+b*10,950],[y+(x?26:-30)+b*8,480]],26,["#7a1fa0","#e8322b","#1f3fae"][b%3],{j:22});for(let b=0;b<4;b++)m.stroke([[y,700-b*60],[y+(b%2?200:-190),500-b*70]],20,"#7a1fa0");for(let b=0;b<330;b++){let S=m.R()*dr,T=Math.sqrt(m.R())*330;m.dab(384+Math.cos(S)*T,370+Math.sin(S)*T*.92,62,24,m.R()*3,["#0e8f5a","#1f4fd0","#e8322b","#0b6b57","#f7b21f","#22b573"][m.R()*6|0],{j:20})}let M=h(m,.9+x*.25,1.9,-.95-x*.3,1);M.position.x=g*(1.72-x*.05)}let p=new As("#fff0d0",2.6);p.position.set(3,5,6),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:22}),p.shadow.bias=-.002,p.shadow.radius=4,t.add(p,new sn("#ffffff","#ffd2b0",1.5)),t.background=new He("#1f8f8a");let _=null;return{s:t,pick:c,hit(x){for(let g of x.intersectObjects(c)){let m=g.uv.x*a;if((1-g.uv.y)*a>g.object.userData.sil(m)-4)return g.object}},tap(x){return _=_==x?null:x||null,_&&_.userData.x},cam(x,g,m){qi(x,_t(m.x*1.5+Math.sin(g*.35)*.4,.45-m.y*.4,8.8-Math.min(.7,g*.1)),_t(0,.1,-1))},up(x,g){l.children.forEach((m,y)=>{m.rotation.z=Math.sin(x*.5+y)*.004});for(let m of c){let y=m.userData;y.k+=((_==m?1:0)-y.k)*Math.min(1,g*7),m.position.y=y.y+y.k*.2;let M=_&&_!=m?.42:1,b=m.material.color.r+(M-m.material.color.r)*Math.min(1,g*6);m.material.color.setScalar(b),y.cotes&&(y.mt.color.setScalar(b),y.cotes.forEach(S=>S.position.y=m.position.y))}}}}async function Up(n,e){let t=new en;t.environment=e,t.environmentIntensity=.45,t.background=new He("#4c4234");let i=1024,s=new En(i,i,n.nom+"cu","#8f7a58"),r=Cn(n.nom+"c2"),a=s.x,o=5,l=[];for(let M=0;M<=o;M++)for(let b=0;b<=o;b++)l.push([(b+(b&&b<o?(r()-.5)*.72:0))/o*i,(M+(M&&M<o?(r()-.5)*.72:0))/o*i]);let c=[];for(let M=0;M<o;M++)for(let b=0;b<o;b++){let S=l[M*(o+1)+b],T=l[M*(o+1)+b+1],u=l[(M+1)*(o+1)+b+1],v=l[(M+1)*(o+1)+b],E=r();E<.2?c.push([S,T,u,v]):E<.6?c.push([S,T,u],[S,u,v]):c.push([S,T,v],[T,u,v])}let h=["#c9b184","#a58a5c","#7d6a4a","#5a4e3d","#d8c8a2","#8d8f86","#6b6f6a","#b5763f","#3a352e","#9fa58f"],d=M=>{M.lineCap="round",M.strokeStyle="#211a14",M.lineWidth=20,M.beginPath(),M.arc(0,0,350,0,7),M.stroke(),M.lineWidth=5,M.beginPath(),M.arc(0,0,306,0,7),M.stroke(),M.fillStyle="#211a14",M.textAlign="center",M.textBaseline="middle",M.font="700 78px Fraunces";for(let u=1;u<=12;u++){let v=u/12*dr-1.571;M.fillText(u,Math.cos(v)*250,Math.sin(v)*250)}for(let u=0;u<60;u++){let v=u/60*dr;M.lineWidth=u%5?4:11,M.beginPath(),M.moveTo(Math.cos(v)*306,Math.sin(v)*306),M.lineTo(Math.cos(v)*326,Math.sin(v)*326),M.stroke()}let b=n.min/60,S=b/12*dr-1.571,T=n.min%60/60*dr-1.571;M.lineWidth=26,M.beginPath(),M.moveTo(-Math.cos(S)*40,-Math.sin(S)*40),M.lineTo(Math.cos(S)*160,Math.sin(S)*160),M.stroke(),M.lineWidth=15,M.beginPath(),M.moveTo(0,0),M.lineTo(Math.cos(T)*265,Math.sin(T)*265),M.stroke(),M.beginPath(),M.arc(0,0,24,0,7),M.fillStyle="#a4401f",M.fill()};c.forEach((M,b)=>{let S=M.reduce((P,L)=>P+L[0],0)/M.length,T=M.reduce((P,L)=>P+L[1],0)/M.length,u=h[r()*h.length|0],v=r()*3.1;for(let P of[s.x,s.y])P.save(),P.beginPath(),M.forEach((L,O)=>O?P.lineTo(...L):P.moveTo(...L)),P.closePath(),P.clip();a.fillStyle=u,a.fillRect(0,0,i,i);for(let P=0;P<46;P++){let L=S+(s.R()-.5)*330,O=T+(s.R()-.5)*330,H=((L-S)*Math.cos(v)+(O-T)*Math.sin(v))/260;s.dab(L,O,58,19,v+1.57,rn(u,H>0?"#f4e6c0":"#231b14",Math.min(.6,Math.abs(H)*.9+s.R()*.1)),{j:12})}let E=Math.hypot(S-512,T-512);a.save(),a.globalAlpha=.94;let w=(r()-.5)*76,I=(r()-.5)*76;a.translate(512+w,512+I),a.rotate((r()-.5)*.62);let N=.86+r()*.42;a.scale(N*(r()<.25?.74:1),N),(r()>.09||E<200)&&d(a),a.restore();for(let P of[s.x,s.y])P.restore();a.strokeStyle="#1c1510",a.lineWidth=5,a.beginPath(),M.forEach((P,L)=>L?a.lineTo(...P):a.moveTo(...P)),a.closePath(),a.stroke()});for(let[M,b,S,T,u]of[[n.hm,250,905,-.12,92],["ENTR\xC9E",770,130,.1,74],["N\xBA "+String(n.n).padStart(3,"0"),180,150,-.2,58]]){a.save(),a.translate(b,S),a.rotate(T),a.fillStyle="#efe3c4",a.font=`700 ${u}px Fraunces`;let v=a.measureText(M).width+44;a.fillRect(-v/2,-u*.72,v,u*1.3),a.fillStyle="#1c1510",a.textAlign="center",a.textBaseline="middle",a.fillText(M,0,0),a.restore()}let f=s.mat({bump:4,rough:.7}),p=ie("#2d241b",.8),_=new Ge,x=9,g=3.55/i,m=[];t.add(_),c.forEach(M=>{let b=M.reduce((N,P)=>N+P[0],0)/M.length,S=M.reduce((N,P)=>N+P[1],0)/M.length,T=new Jt;M.forEach((N,P)=>{let L=(N[0]-b)*g*.985,O=-(N[1]-S)*g*.985;P?T.lineTo(L,O):T.moveTo(L,O)});let u=new un(T,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.012,bevelSegments:1}),v=u.attributes.uv,E=u.attributes.position;for(let N=0;N<v.count;N++)v.setXY(N,(E.getX(N)/g+b)/i,1-(-E.getY(N)/g+S)/i);let w=Y(u,[f,p]),I=(r()-.35)*2.1;w.userData={x:(b-i/2)*g,y:-(S-i/2)*g,d:I,a:(r()-.5)*.5,b:(r()-.5)*.5,r:r()*6},_.add(w),m.push(w)});let y=Ti("#6e6048","cub",16).mat({bump:3,rough:.95});return t.add(Y(new nt(28,18),y,0,0,-2.4,0)),Kt(t,"#ffe6bd",330,[-3.6,4.6,6.5],[0,0,0],.5,.8),Kt(t,"#9fb4c8",70,[4,-1,5],[0,0,0],.6,1,0),t.add(new sn("#f5e6c8","#3a3026",.8)),{s:t,cam(M,b,S){qi(M,_t(S.x*4.2+Math.sin(b*.42)*1.3,-S.y*1.8+Math.sin(b*.31)*.5,x),_t(0,0,0))},up(M){let b=Math.min(1,M/3),S=1-Math.pow(1-b,3),T=S*(.72+.28*Math.sin(M*.42));for(let u of m){let v=u.userData,E=v.d*T,w=(x-E)/x;u.position.set(v.x*w,v.y*w,E),u.scale.setScalar(w),u.rotation.set(v.a*T*.55+Math.sin(M*.6+v.r)*.02,v.b*T*.55,0)}}}}async function Fp(n,e){let t=new en;t.background=new He("#0d0a10");let i=(te,ye,ce,De)=>{let je=new En(768,768,ce,te),Ne=je.x,$e=je.R;je.fill(ye,{len:210,w:36,ang:(ct,ne)=>De+Math.sin(ct/150+ne/210)*.5,o:{j:30}});for(let ct=0;ct<115;ct++){let ne=$e()*768,ue=$e()*768,pe=De+($e()-.5)*.7,Se=60+$e()*230,ge=3+$e()*13,We=Math.cos(pe),Pe=Math.sin(pe);for(let Ve of[je.x,je.y])Ve.fillStyle=Ve==Ne?"#0c090e":"#202020",Ve.beginPath(),Ve.moveTo(ne,ue),Ve.lineTo(ne+We*Se*.5-Pe*ge,ue+Pe*Se*.5+We*ge),Ve.lineTo(ne+We*Se,ue+Pe*Se),Ve.lineTo(ne+We*Se*.5+Pe*ge*.4,ue+Pe*Se*.5-We*ge*.4),Ve.fill()}return je.mat({bump:6,rough:.9,x:{side:2}})};await vn();let s=i("#7d9a2c",["#8fae33","#5f7f2a","#c6b72e","#46632c"],"b",1.2),r=i("#c8451b",["#d9531e","#a8301a","#ee8a24","#7d1f1c"],"l",1),a=i("#47306b",["#553a80","#332052","#7a3f86","#22315e"],"r",2),o=(await vn(),0||i("#c79a2a",["#d3a52e","#a8761f","#7f5a20","#e2c04a"],"f",.1)),l=i("#1f3b3e",["#28494c","#16292d","#39605a"],"c",.2),c=(te,ye,ce,De,je)=>{let $e=[],ct=[],ne=[];for(let Se=0;Se<=16;Se++)for(let ge=0;ge<=16;ge++){let We=ge/16,Pe=Se/16,Ve=te.clone().lerp(ye,We),le=De.clone().lerp(ce,We);if(Ve.lerp(le,Pe),$e.push(Ve.x,Ve.y,Ve.z),ct.push(We,Pe),ge<16&&Se<16){let Be=Se*17+ge;ne.push(Be,Be+1,Be+16+2,Be,Be+16+2,Be+16+1)}}let ue=new zt;ue.setAttribute("position",new at($e,3)),ue.setAttribute("uv",new at(ct,2)),ue.setIndex(ne),ue.computeVertexNormals();let pe=Y(ue,je,0,0,0,0);t.add(pe)},h=_t(-1.75,-.25,-3.2),d=_t(1.35,.25,-3.2),f=_t(1.95,3.5,-3.2),p=_t(-1.05,4,-3.2),_=_t(-3.1,-1,5),x=_t(3.3,-.7,5),g=_t(3.7,6.6,5),m=_t(-3.9,5.9,5);c(h,d,f,p,s),c(_,h,p,m,r),c(d,x,g,f,a),c(_,x,d,h,o),c(p,f,g,m,l);let y=new Jt;y.moveTo(-.4,-.5),y.lineTo(.3,-.62),y.lineTo(.55,.55),y.lineTo(-.25,.72);let M=Y(new $a(y),new wn({color:"#f4e27a"}),.75,2.72,-3.17,0);t.add(M);let b=ie("#0c090e"),S=(te,ye,ce,De,je)=>{let Ne=Le(ce,De,.05,b,te,ye,-3.13);Ne.rotation.z=je,t.add(Ne)};S(.78,2.72,.07,1.3,.12),S(.78,2.72,.95,.07,-.1);let T=2.45,u=1.95,v=new Ge,E=ie("#b5854f",.75),w=Ti("#cdb892","lin",14).mat({bump:3,rough:1});v.add(Y(new Yt(u,T,.04),w));let I=.11;for(let te of[-1,1])v.add(Le(I,T+.08,.09,E,te*(u/2-I/2+.03),0,.05),Le(u+.08,I,.09,E,0,te*(T/2-I/2+.03),.05));v.add(Le(u,I*.8,.07,E,0,0,.05));let N=Y(new ti(new zi(_t(-u/2+.06,.48,.11),_t(0,.34,.12),_t(u/2-.06,.48,.11)),14,.008,6),ie("#888",.3,{metalness:1}));v.add(N);let P=Bt(900,720),L=Ut(P),O=Y(new nt(u*.92,u*.92*.8),new Dt({map:L,roughness:.95,side:2}),0,-.46,.13);O.rotation.z=.025,v.add(O);for(let te of[-1,1])v.add(Y(new an(.03,12,10),ie("#c3201c",.3),te*u*.41,.24,.15));let H=([te,ye])=>{let ce=P.getContext("2d");ce.fillStyle="#f4ecd8",ce.fillRect(0,0,900,720),ce.fillStyle="#c3201c",ce.textAlign="left",ce.font="italic 600 74px Fraunces",ce.fillText(te+" :",56,120),ce.fillStyle="#17110f";let De=128,je;do{De-=4,ce.font=`600 ${De}px Fraunces`,je=[];let Ne="";for(let $e of ye.split(" "))ce.measureText(Ne+$e).width>790&&(je.push(Ne),Ne=""),Ne+=$e+" ";je.push(Ne)}while(je.length*De*1.14>470);je.forEach((Ne,$e)=>ce.fillText(Ne,56,250+$e*De*1.14)),L.needsUpdate=!0};H(n.tone);let k=Bt(420,420),F=k.getContext("2d");F.translate(210,210),F.rotate(-.25),F.strokeStyle=F.fillStyle="#c3201c",F.lineWidth=12,F.strokeRect(-190,-66,380,132),F.font="800 78px Inter",F.textAlign="center",F.textBaseline="middle",F.fillText("REFUS\xC9",0,4);let z=Y(new nt(u*.6,u*.6),new Dt({map:Ut(k),transparent:!0}),-.12*u,.83,.11,0);v.add(z);let V=Bt(256,256),W=V.getContext("2d");W.font="190px sans-serif",W.textAlign="center",W.textBaseline="middle",W.fillText("\u{1F4A9}",128,138);let J=Y(new nt(.42,.42),new Dt({map:Ut(V),transparent:!0}),u*.3,.8,.14,0);v.add(J),v.position.set(-.05,1.42,-1.35),v.rotation.set(-.14,.07,-.055),t.add(v);let ae=new Ge,X=new hi("#ffd68a",46,0,1.5);X.castShadow=!0,X.shadow.mapSize.set(1024,1024),X.shadow.bias=-.004,X.shadow.radius=3,X.position.y=-1.72;let he=Y(new gn(.36,.3,24,1,!0),ie("#191318",.5,{side:2}),0,-1.5,0,0);return ae.add(Y(new At(.01,.01,1.5,6),ie("#000"),0,-.75,0,0),he,Y(new an(.085,16,12),new wn({color:"#fff3c4"}),0,-1.64,0,0),X),ae.position.set(.3,5.35,.6),t.add(ae,new sn("#8fa0d0","#b0662a",.75)),{s:t,say:H,cam(te,ye,ce){qi(te,_t(-.35+ce.x*1.2+Math.sin(ye*.3)*.15,1.75-ce.y*.4,8.6-Math.min(1,ye*.15)),_t(.05,1.95,-2)),te.rotateZ(.05+Math.sin(ye*.4)*.02)},up(te){ae.rotation.z=Math.sin(te*1.5)*.34,ae.rotation.x=Math.sin(te*1.1)*.1}}}async function Uu(n,e){let t=new en;t.environment=e,t.environmentIntensity=.34;let i=n.star.o,s=await us(i),r=Yi(i),a=Math.min(2.5,2.55/r),o=a*r,l=Ti("#1d3f35","meet",9).mat({bump:1.6,rough:.95});for(let g of[l.map,l.bumpMap])g.wrapS=g.wrapT=Un,g.repeat.set(3,3);t.add(Y(new nt(26,18),l,0,0,0,0)),t.background=new He("#10241e");let c=Is(s,o,a,"or",i.w?1.6:0);c.position.set(0,.05,.04),t.add(c),Kt(t,"#fff0d6",120,[.9,4.6,4.4],[0,0,0],.42,.9),Kt(t,"#ffdca8",26,[-3,1,4],[0,0,0],.6,1,0),t.add(new sn("#fff1dc","#12241d",.55));let h=i.w&&i.w.f,d=h||[.5,.45],f=_t((d[0]-.5)*o,(.5-d[1])*a+.05,0),p=_t(),_=_t(),x=h?Math.max(o*.3,.62)/.42:o*.62/.42;return{s:t,cam(g,m,y){let M=gu.smootherstep(m,2.5,20),b=Math.max(o*2.75,a*2.55)+1.1,S=b*Math.pow(x/b,M);p.set(f.x*M+y.x*(.9*(1-M)+.12)+Math.sin(m*.3)*.05,f.y*M-y.y*.3*(1-M*.7),S),_.set(f.x*M,f.y*M,0),qi(g,p,_)}}}async function Op(n,e){let t=new en;t.environment=e,t.environmentIntensity=.6,t.background=new He("#ded7c8");let i=n.closed.slice(0,7),s=i.length,r=await Promise.all(i.map(S=>us(S.o))),a=ie("#17151a",.45,{metalness:.5}),o=["#d8301f","#17151a","#f0b429","#1f4fa8","#fbf6ea"],l=Ti("#e9e2d3","mob",6).mat({bump:1.2,rough:1});t.add(Y(new nt(30,22),l,0,0,-1.9,0));let c=(S,T)=>{let u=new Jt;return u.moveTo(0,0),u.bezierCurveTo(S*.5,S*.05,S*.75,-S*.45,S*.42,-S),u.bezierCurveTo(S*.1,-S*1.25,-S*.42,-S*.85,-S*.38,-S*.42),u.bezierCurveTo(-S*.35,-S*.12,-S*.15,0,0,0),Y(new un(u,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,curveSegments:24}),ie(T,.42))},h=S=>Y(new At(.006,.006,S,5),a,0,-S/2,0),d=new Ge,f=[];d.position.y=3.6,t.add(d,Y(new At(.006,.006,4,5),a,0,5.6,0,0));let p=d,_=s>5?.82:s>3?.98:s>2?1.2:1.5,x=s>5?.82:s>3?1.02:s>1?1.5:2;for(let S=0;S<Math.max(1,s);S++){let T=new Ge,u=S%2?1:-1,v=.86-S%3*.08,E=s==1?.9:.5+S%2*.1;T.userData={sg:u,i:S},p.add(T);let w=S?_*.42:.12;S&&p.add(Object.assign(h(w),{})),T.position.y=-w;let I=new zi(_t(u*v,-.09,0),_t(0,.13,0),_t(-u*E,-.07,0));if(T.add(Y(new ti(I,24,.014,8),a),Y(new nn(.03,.008,6,14),a,0,.02,0)),i[S]){let P=Yi(i[S].o),L=x/Math.sqrt(P)*.92,O=L*P,H=new Ge,k=.1+S%2*.06;H.position.set(u*v,-.09,0),H.add(h(k));let F=Y(new Yt(O,L,.018),[a,a,a,a,new Dt({map:r[S],roughness:.55}),ie(o[S%5],.45)],0,-k-L/2,0);H.add(F),T.add(H),T.userData.p=H}let N=new Ge;if(N.position.set(-u*E,-.07,0),T.add(N),S==Math.max(1,s)-1){let P=c(.52,o[0]);P.position.y=-.1,N.add(h(.1),P)}else{let P=c(.2+.05*(S%3),o[S%4]);P.position.set(-u*0,-.07,0),P.rotation.z=u*.5;let L=new Ge;L.position.set(-u*E*.46,.035,0),L.add(h(.07),P),T.add(L)}f.push(T),p=N}let g=new Yn().setFromObject(d),m=(g.min.y+g.max.y)/2,y=g.max.y-g.min.y,M=(g.min.x+g.max.x)/2,b=new As("#fff3df",2.7);return b.position.set(-3.4,6.5,7),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),Object.assign(b.shadow.camera,{left:-5,right:5,top:6,bottom:-6,near:.5,far:26}),b.shadow.radius=7,b.shadow.bias=-.001,t.add(b,new sn("#ffffff","#cbbfa8",1.15)),{s:t,cam(S,T,u){qi(S,_t(M*.6+u.x*1.6,m+.35-u.y*.5,n.land?Math.max(7.6,y*1.85):Math.max(8,y*2.05)),_t(M*.8,m+.2,-.4))},up(S){f.forEach((T,u)=>{T.rotation.y=Math.sin(S*.34+u*1.3)*(.34-.02*u),T.rotation.z=Math.sin(S*.7+u*2)*.022,T.userData.p&&(T.userData.p.rotation.y=-T.rotation.y*.75+Math.sin(S*.5+u*2)*.26)})}}}var xo=class{constructor(e,t=1024,i=1024){this.S=e,this.w=t,this.h=i,this.R=Cn(e.nom+e.n+"d"),this.c=Bt(t,i),this.b=Bt(t,i),this.reset(),this.cols=e.pots||e.n?[...new Set([...e.pots||[],...e.pig.map(s=>s.c)].map(ur))]:["#e4e6e4"],this.m=e.pots?Math.max(5,e.n):e.n,this.i=0,this.n=0}reset(){let e=this.x=this.c.getContext("2d"),t=this.y=this.b.getContext("2d"),i=this.R;e.globalAlpha=t.globalAlpha=1,e.fillStyle="#e7dcc4",e.fillRect(0,0,this.w,this.h),t.fillStyle="#404040",t.fillRect(0,0,this.w,this.h);for(let s=0;s<this.w;s+=3)e.globalAlpha=.09,e.fillStyle=i()<.5?"#a08c66":"#fffaf0",e.fillRect(s,0,1.4,this.h),e.fillRect(0,s,this.w,1.4),t.globalAlpha=.25,t.fillStyle=s%2?"#333":"#505050",t.fillRect(s,0,1.5,this.h),t.fillRect(0,s,this.w,1.5);e.globalAlpha=t.globalAlpha=1;for(let s of[e,t])s.lineCap=s.lineJoin="round";this.p=null,this.n=0}blob(e,t,i,s){let{x:r,y:a}=this;r.fillStyle=s,r.beginPath(),r.ellipse(e,t,i,i*(.8+this.R()*.35),this.R()*3,0,7),r.fill();let o=a.createRadialGradient(e,t,0,e,t,i);o.addColorStop(0,"#f0f0f0"),o.addColorStop(.7,"#c8c8c8"),o.addColorStop(1,"#606060"),a.fillStyle=o,a.beginPath(),a.arc(e,t,i,0,7),a.fill()}to(e,t,i,s=1){let r=this.p,a=this.R;if(r){let o=Math.hypot(e-r[0],t-r[1]),l=Math.min(1,o/70),c=Math.max(1.6,(17-14*l)*s*(.75+a()*.5));this.lw=(this.lw||c)*.65+c*.35;let h=(r[0]+e)/2,d=(r[1]+t)/2,f=this.q||r,{x:p,y:_}=this;for(let[x,g,m]of[[p,rn(i,"#000000",.28),this.lw*1.16],[p,i,this.lw],[_,"#8a8a8a",this.lw*1.1],[_,"#e6e6e6",this.lw*.5]])x.strokeStyle=g,x.lineWidth=m,x.beginPath(),x.moveTo(f[0],f[1]),x.quadraticCurveTo(r[0],r[1],h,d),x.stroke();if(this.q=[h,d],a()<.1+l*.2)for(let x=0;x<1+a()*4;x++){let g=a()*7,m=(20+a()*90)*(.4+l);this.blob(e+Math.cos(g)*m,t+Math.sin(g)*m,(1+a()*a()*8)*s,i)}a()<.035&&this.blob(e,t,(8+a()*17)*s,i),this.n+=o}this.p=[e,t]}lift(){this.p=this.q=null,this.lw=0}*auto(e){let t=this.R,{w:i,h:s}=this,r=[...this.cols],a=[],o=this.m;for(let l=0;l<e;l++)a.push(o==0?this.cols[0]:t()<.16&&o>1?"#17131a":t()<.13&&o>1?"#fbf6ea":r[l%r.length]);for(let l of a){this.now=l;let c=t()*7,h=t()*i,d=t()*s,f=(t()-.5)*.3,p=70+t()*70,_=.5+t()*1;for(let x=0;x<p;x++){f+=(t()-.5)*.16,f*=.93,c+=f;let g=12+30*Math.abs(Math.sin(x*.09+t()));h+=Math.cos(c)*g,d+=Math.sin(c)*g,(h<-40||h>i+40||d<-40||d>s+40)&&(c+=2.2,h=Math.max(-40,Math.min(i+40,h)),d=Math.max(-40,Math.min(s+40,d))),this.to(h,d,l,_),yield[h,d]}this.lift()}}full(){let e=this.auto(this.m==0?14:this.m==1?16:Math.min(70,18+this.m*4));for(;!e.next().done;);return this}};async function Fu(n,e){let t=new en;t.environment=e,t.environmentIntensity=.55,t.background=new He("#241f22");let i=n.drip=new xo(n),s=Ut(i.c),r=Ut(i.b,0),a=_o("#6b4a31").mat({bump:1,rough:.65});for(let u of[a.map,a.bumpMap])u.wrapS=u.wrapT=Un,u.repeat.set(2,2);let o=new Ge;t.add(o);let l=Y(new nt(30,16),a,0,-.09,0,0);l.rotation.x=-1.571;let c=new ni({map:s,bumpMap:r,bumpScale:9,roughness:.42,clearcoat:.55,clearcoatRoughness:.25}),h=Y(new nt(3.7,3.7),c,0,.031,0,0);h.rotation.x=-1.571,t.add(l,Le(3.72,.06,3.72,ie("#e7dcc4"),0,0,0),h);let d=Cn(n.nom+"sp");for(let u=0;u<90;u++){let v=i.cols[d()*i.cols.length|0],E=d()*7,w=2+d()*1.3,I=Y(new qr(.012+d()*d()*.07,14),ie(v,.4),Math.cos(E)*w*1.1,-.085,Math.sin(E)*w,0);I.rotation.x=-1.571,(Math.abs(I.position.x)>1.88||Math.abs(I.position.z)>1.88)&&t.add(I)}let f=[],p=Math.min(8,i.cols.length),_=ie("#c9ccd0",.28,{metalness:.95});for(let u=0;u<p;u++){let v=new Ge,E=i.cols[u];v.add(Y(new At(.2,.2,.36,30,1,!0),new Dt({color:"#c9ccd0",metalness:.95,roughness:.28,side:2}),0,.18,0),Y(new At(.205,.205,.2,30,1,!0),ie(E,.5),0,.17,0),Y(new qr(.19,30).rotateX(-1.571),new ni({color:E,roughness:.12,clearcoat:1}),0,.32,0,0),Y(new nn(.2,.013,8,30).rotateX(1.571),_,0,.36,0));let w=Math.min(.66,3.75/p);v.position.set((u-(p-1)/2)*w,-.09,2.38),w<.5&&v.scale.setScalar(w/.5),v.userData.c=E,t.add(v),f.push(v)}let x=Y(new At(.012,.02,1,8),ie("#fff",.2),0,0,0,0);x.visible=!1,t.add(x);let g=0,m=i.auto(i.m==0?9:i.m==1?11:Math.min(40,12+i.m*3)),y=!1,M=0,b=new ir,S=(u,v,E)=>{if(u<0||v<0||u>1024||v>1024)return;x.visible=!0,x.material.color.set(E);let w=(u/1024-.5)*3.7,I=(v/1024-.5)*3.7;x.position.set(w,1.03,I),x.scale.y=2,M=.2};Kt(t,"#fff1da",150,[-3.2,5.6,1.6],[0,0,.2],.6,.8),Kt(t,"#ffd7a0",50,[3,4,-3],[0,0,0],.7,1,0),t.add(new sn("#fff4e4","#4a3526",.7));let T=(u,v)=>{b.setFromCamera(u,v);let E=b.intersectObject(h)[0];return E&&[E.uv.x*1024,(1-E.uv.y)*1024]};return{s:t,D:i,paint:!0,down(u,v){b.setFromCamera(u,v);let E=b.intersectObjects(f,!0)[0];if(E){let I=E.object;for(;!I.userData.c;)I=I.parent;return g=f.indexOf(I),y=!0,m=null,"pot"}let w=T(u,v);if(w)return y||(y=!0,m=null),i.lift(),i.to(w[0],w[1],i.cols[g],1.7),i.blob(w[0],w[1],10,i.cols[g]),"toile"},move(u,v){let E=T(u,v);E?(i.to(E[0],E[1],i.cols[g],1.7),S(E[0],E[1],i.cols[g])):i.lift()},upp(){i.lift()},clear(){i.reset(),m=null,y=!0},cam(u,v,E){qi(u,_t(E.x*.3,8.3,5.3),_t(0,0,.42))},up(u,v){if(m&&u>.5){let E;for(let w=0;w<Math.max(1,Math.min(30,v*340));w++)if(E=m.next(),E.done){m=null,i.fin=1;break}E&&E.value&&S(E.value[0],E.value[1],i.now)}M-=v,M<0&&(x.visible=!1),s.needsUpdate=r.needsUpdate=!0,f.forEach((E,w)=>{E.position.y+=((y&&w==g?.12:-.09)-E.position.y)*Math.min(1,v*8)})}}}var Vv=(...n)=>new B(...n),Ns=6.2832,On=(n="#dff3ff",e=.28)=>new ni({color:n,roughness:.05,transparent:!0,opacity:e,clearcoat:1,side:2,depthWrite:!1}),yn=n=>typeof n!="string"?n:n=="or"?ht():n=="fer"?ie("#b9bdc4",.28,{metalness:.95}):n=="verre"?On():n[0]=="*"?new wn({color:n.slice(1),toneMapped:!1}):n[0]=="~"?ie(n.slice(1),.95):ie(n,.5),vt=(n,e=0,t=0,i=0,s=0,r=0,a=0)=>(n.position.set(e,t,i),n.rotation.set(s,r,a),n),Ae=(n,e,t,i,...s)=>vt(Y(new Yt(n,e,t),yn(i)),...s),j=(n,e,t,i,...s)=>vt(Y(new At(n,e,t,30),yn(i)),...s),ot=(n,e,...t)=>vt(Y(new an(n,28,20),yn(e)),...t),mt=(n,e,t,i,s,r,a,o)=>{let l=ot(n,e,t,i,s);return l.scale.set(r,a,o),l},dn=(n,e,t,...i)=>vt(Y(new gn(n,e,28),yn(t)),...i),fn=(n,e,t,...i)=>vt(Y(new nn(n,e,12,48),yn(t)),...i),wi=(n,e,t,i,...s)=>vt(Y(new nn(n,e,12,40,t),yn(i)),...s),Ht=(n,e,...t)=>vt(Y(new as(n.map(i=>new me(...i)),40),yn(e)),...t),Et=(n,e,t,i=40)=>Y(new ti(new Bi(n.map(s=>Vv(...s))),i,e,10),yn(t)),ds=(n,e,t,...i)=>{let s=new Jt;return n(s),vt(Y(new un(s,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,curveSegments:28}),yn(t)),...i)},xe=(...n)=>{let e=new Ge;return e.add(...n.flat()),e},we=(n,e)=>[...Array(n)].map((t,i)=>e(i,i/n*Ns)),xt="#1b181d",et="#6b3f22",Ou="#f3ead2",ri="#f1e7cf",Ls=(n,e,t,i=.8)=>{let s=Bt(n,e);return t(s.getContext("2d"),n,e),ie("#ffffff",i,{map:Ut(s)})},Ds=({c:n,l:e=.5,g:t=.17,p:i=.28,n:s=.12,m:r=.12,e:a="pointe",q:o="fine",c2:l,sp:c})=>{let h=i+t*.8,d=e/2+.1,f=h+s+t*.35,p=xe(vt(Y(new yi(t,e-.1,10,24),yn(n)),0,h,0,0,0,1.571),we(4,_=>j(t*.32,t*.24,i+.06,l||n,(_%2?1:-1)*e*.36,i/2,(_>1?1:-1)*t*.55)),j(t*.55,t*.75,s+.2,n,d-.07,h+s*.5+.03,0,0,0,-.5),mt(t*.72,n,d+.03,f,0,1.05,.95,.9),mt(t*.42,l||n,d+.06+r*.6,f-.03,0,1+r*4,.8,.85),ot(t*.13,xt,d+.08+r*1.35,f,0),we(2,_=>ot(t*.11,xt,d+.1,f+.05,(_?1:-1)*t*.38)));for(let _ of[-1,1])p.add(a=="pointe"?dn(t*.24,t*.55,n,d-.02,f+t*.8,_*t*.42):a=="rond"?ot(t*.27,n,d-.02,f+t*.62,_*t*.48):a=="tombe"?mt(t*.35,l||n,d-.02,f-.02,_*t*.75,.5,1.5,.28):Et([[d-.03,f+t*.5,_*.05],[d-.12,f+.28,_*.12],[d-.02,f+.5,_*.16]],.018,et));return p.add(o=="fine"?Et([[-e/2-.1,h+.04,0],[-e/2-.24,h+.12,0],[-e/2-.3,h+.3,.02]],.022,n):o=="touffe"?mt(t*.7,n,-e/2-.24,h+.08,0,1.7,.8,.8):o=="crin"?Et([[-e/2-.08,h+.1,0],[-e/2-.24,h,0],[-e/2-.26,h-.26,0]],.045,l||n):ot(t*.35,n,-e/2-.12,h+.06,0)),c&&p.add(...we(26,_=>{let x=-.5+_*.37%1.5,g=_%2?1:-1;return mt(.021+.008*(_%3),"#2a1a14",-e*.48+_%7*e*.155,h+Math.sin(x)*t*.97,Math.cos(x)*t*.97*g,1.2,.9,.35)})),p},Us={chien:n=>Ds({c:"#2b1c18",c2:"#8a4a22",l:.72,g:.13,p:.14,n:.06,m:.17,e:"tombe"}),renard:()=>Ds({c:"#f4f3ee",l:.42,g:.15,p:.2,n:.04,m:.11,e:"pointe",q:"touffe"}),panthere:()=>Ds({c:"#9a5a30",l:.6,g:.15,p:.24,n:.04,m:.08,e:"rond",sp:1}),leopard:()=>Ds({c:"#d9a24a",l:.58,g:.14,p:.26,n:.06,m:.07,e:"rond",sp:1}),ours:n=>Ds({c:"#d8604f",c2:"#a83d38",l:.5,g:.24,p:.22,n:.02,m:.1,e:"rond",q:"courte"}),loup:()=>Ds({c:"#4a3a30",c2:"#241a18",l:.48,g:.16,p:.32,n:.18,m:.14,e:"pointe",q:"touffe"}),antilope:()=>Ds({c:"#8a4f28",c2:"#4a2a18",l:.44,g:.12,p:.4,n:.24,m:.11,e:"cornes",q:"courte"}),cheval:()=>{let n=Ds({c:"fer",c2:"#8f959e",l:.52,g:.16,p:.42,n:.28,m:.17,e:"pointe",q:"crin"});return n.add(...we(6,e=>Ae(.02,.11,.05,"or",.2+e*.03,.72+e*.05,0,0,0,-.6)),Ae(1,.04,.34,xt,0,0,0)),n},mouton:()=>xe(we(26,(n,e)=>ot(.1,"~#f3ecdc",Math.cos(e*2.4)*.24,.42+Math.sin(e*3.1)*.12,Math.sin(e*1.7)*.15)),mt(.24,"~#efe6d3",0,.42,0,1.35,.85,.85),we(4,n=>j(.035,.03,.26,"#8a7a66",(n%2?1:-1)*.18,.13,(n>1?1:-1)*.1)),mt(.12,"#cdbba0",.42,.48,0,1.25,.9,.8),we(2,n=>wi(.07,.024,4.4,"#a58a5e",.36,.55,(n?1:-1)*.12,0,1.57,0))),oiseau:()=>xe(j(.012,.018,.6,et,0,.3,0),j(.2,.22,.05,et,0,.02,0),mt(.16,"#d2432c",0,.7,0,1.35,.9,.85),ot(.1,"#f0b429",.2,.84,0),dn(.035,.14,xt,.33,.83,0,0,0,-1.571),ot(.018,xt,.25,.88,.07),ot(.018,xt,.25,.88,-.07),Et([[-.15,.72,0],[-.4,.86,.03],[-.62,.6,0],[-.6,.3,-.05]],.028,"#f0b429"),Et([[-.15,.7,.04],[-.36,.7,.08],[-.5,.44,.1]],.022,"#2f9d6b")),pic:()=>xe(j(.09,.12,.9,"~#6a4a30",-.12,.45,0),j(.03,.04,.36,"~#6a4a30",.05,.74,0,0,0,-1),mt(.1,xt,.1,.45,0,.9,1.8,.85),ot(.085,"#c7281f",.12,.68,0),dn(.022,.16,ri,-.02,.68,0,0,0,1.571),ot(.013,"#fff",.1,.7,.075)),dragon:()=>{let n=we(26,e=>[Math.sin(e*.52)*.28-0,.18+e*.028,Math.cos(e*.52)*.2]);return xe(Et(n,.055,"#b3261e",120),we(24,e=>dn(.028,.09,"or",n[e][0],n[e][1]+.08,n[e][2])),mt(.09,"#b3261e",n[25][0]+.04,n[25][1]+.06,n[25][2],1.5,1,1),we(2,e=>Et([[n[25][0],n[25][1]+.12,n[25][2]+(e?.05:-.05)],[n[25][0]-.12,n[25][1]+.26,n[25][2]+(e?.09:-.09)]],.013,"or")),ot(.06,"*#ffd36b",.35,.86,.2),j(.32,.36,.06,xt,0,.03,0))},avion:()=>xe(vt(Y(new yi(.075,.62,8,20),yn("#5a6a4a")),0,.55,0,0,0,1.571),Ae(.2,.018,1,"#6b7a55",.08,.54,0),Ae(.11,.015,.34,"#6b7a55",-.36,.57,0),Ae(.12,.15,.014,"#5a6a4a",-.37,.65,0),mt(.07,On("#bfe3ff",.5),.05,.63,0,1.4,.8,.8),dn(.05,.09,"#d8b03a",.43,.55,0,0,0,-1.571),Ae(.012,.42,.035,xt,.44,.55,0),we(2,n=>j(.075,.075,.005,"#27408c",.08,.552,(n?1:-1)*.33)),we(2,n=>j(.035,.035,.008,"#d2322a",.08,.553,(n?1:-1)*.33)),j(.012,.012,.42,"or",0,.25,0),j(.16,.18,.05,et,0,.02,0)),kepi:()=>xe(j(.27,.28,.26,"#24305e",0,.2,0),j(.285,.285,.07,"or",0,.1,0),j(.27,.27,.02,"#a02a22",0,.335,0),vt(Y(new At(.27,.3,.02,36,1,!1,-1.1,2.2),yn(xt)),0,.07,.12,.25,0,0),we(2,n=>dn(.04,.02,"or",(n-.5)*.12,.23,.28,1.571,0,0))),couronne:()=>xe(Ht([[.27,0],[.3,.02],[.3,.12],[.27,.14]],"or"),we(8,(n,e)=>[ot(.035,n%2?"#b3261e":"#1f4fa8",Math.cos(e)*.3,.07,Math.sin(e)*.3),dn(.05,.18,"or",Math.cos(e)*.29,.23,Math.sin(e)*.29),ot(.028,ri,Math.cos(e)*.29,.33,Math.sin(e)*.29)]).flat(),we(4,(n,e)=>Et([[Math.cos(e)*.28,.2,Math.sin(e)*.28],[Math.cos(e)*.24,.42,Math.sin(e)*.24],[0,.46,0]],.016,"or",16)),ot(.05,"or",0,.5,0),mt(.26,"#7c1c2a",0,.16,0,1,.85,1),j(.38,.4,.06,"~#7c1c2a",0,-.04,0)),couronneSilla:()=>xe(Ht([[.28,0],[.29,0],[.29,.08],[.28,.08]],"or"),we(5,n=>{let e=(n-2)*.55,t=Math.sin(e)*.28,i=Math.cos(e)*.28;return[j(.012,.012,.56,"or",t,.35,i),...we(3,s=>Ae(.18,.022,.012,"or",t,.28+s*.13,i,0,e,0)),...we(4,s=>mt(.028,"#2f9d6b",t+(s%2?.06:-.06)*Math.cos(e),.24+s*.09,i,1,1.4,.6))]}).flat(),j(.3,.34,.05,xt,0,-.03,0)),soleil:()=>xe(j(.2,.2,.06,"or",0,.58,0,1.571,0,0),we(24,(n,e)=>dn(.03,n%2?.24:.15,"or",Math.cos(e)*(n%2?.33:.29),.58+Math.sin(e)*(n%2?.33:.29),0,0,0,e-1.571)),we(2,n=>mt(.022,xt,(n-.5)*.13,.62,.045,1.5,.7,.5)),mt(.025,"or",0,.57,.05,.8,1.7,1),wi(.06,.01,2.2,"#7a4a10",0,.53,.04,0,0,3.6),j(.02,.02,.24,"or",0,.12,0),j(.16,.18,.05,et,0,.02,0)),perruque:()=>xe(mt(.17,"~#f5e4e6",0,.72,0,1,1.7,.95),mt(.19,"~#f2dadd",0,.48,0,1,.9,1),we(8,n=>vt(Y(new At(.05,.05,.14,18),yn("~#f7e9ea")),(n%2?1:-1)*.19,.3+(n>>1)*.1,.03,1.571,0,0)),mt(.05,"#e8578a",.08,.92,.13,1,1,1),Et([[0,.98,0],[.12,1.12,.02],[.24,1.08,0]],.018,"#6fb3d8"),j(.05,.07,.24,et,0,.14,0),j(.18,.2,.05,et,0,.02,0)),robe:n=>xe(Ht([[.42,0],[.44,.03],[.3,.3],[.12,.5],[.095,.58],[.15,.74],[.12,.82],[0,.84]],"~#e6cfa6"),Ht([[.445,.02],[.45,.06],[.43,.07]],"or"),we(9,e=>ot(.018,"#b3405a",Math.sin(e*.7-2.8)*(.36-e*.012),.12+e%4*.09,Math.cos(e*.7-2.8)*(.36-e*.012))),we(2,e=>mt(.07,"~#e6cfa6",(e?1:-1)*.17,.72,0,.9,1.3,.9)),j(.035,.045,.1,ri,0,.88,0)),botte:()=>xe(...[-.16,.16].map(n=>xe(j(.1,.085,.62,xt,-.08,.62,n),mt(.12,xt,.05,.3,n,1.7,.75,.8),Ae(.44,.17,.19,"#26222a",.03,.12,n),we(5,e=>Ae(.02,.012,.13,"fer",.01-0*e,.45+e*.09,n,0,0,0)).map(e=>(e.position.x=.02,e))))),cintre:()=>xe(wi(.05,.012,4.2,"fer",0,1.02,0,0,0,-.9),j(.012,.012,.1,"fer",0,.93,0),Et([[0,.9,0],[-.25,.78,0],[-.44,.68,0]],.022,et),Et([[0,.9,0],[.25,.78,0],[.44,.68,0]],.022,et),ds(n=>{n.moveTo(-.4,.68),n.quadraticCurveTo(0,.98,.4,.68),n.lineTo(.5,.06),n.quadraticCurveTo(.25,0,.1,.08),n.quadraticCurveTo(-.1,0,-.28,.08),n.quadraticCurveTo(-.42,0,-.5,.06)},.09,"~#7a2348",0,0,-.05)),bobine:n=>xe(j(.2,.2,.045,et,0,.03,0),j(.2,.2,.045,et,0,.55,0),j(.13,.13,.5,n,0,.29,0),we(9,e=>fn(.133,.012,n,0,.09+e*.05,0,1.571,0,0)),Et([[.13,.12,.05],[.3,.06,.15],[.36,.3,.12],[.33,.62,.06]],.007,n),j(.004,.014,.62,"fer",.33,.42,.06,0,0,.08)),parapluie:()=>xe(Ht([[0,.98],[.18,.94],[.36,.8],[.46,.62]],ie("#1f3f6e",.6,{side:2})),we(8,(n,e)=>Et([[0,.975,0],[Math.cos(e)*.24,.9,Math.sin(e)*.24],[Math.cos(e)*.46,.62,Math.sin(e)*.46]],.008,"fer",10)),j(.012,.012,.9,et,0,.55,0),wi(.06,.016,3.14,et,.06,.1,0,0,0,3.14),dn(.015,.08,"fer",0,1.02,0),we(7,(n,e)=>mt(.018,On("#8fd0ff",.8),Math.cos(e)*.52,.25+n%3*.12,Math.sin(e)*.4,1,1.7,1))),ombrelle:()=>xe(Ht([[0,.98],[.2,.92],[.38,.78],[.47,.62]],ie("#f3d9dc",.8,{side:2})),we(16,(n,e)=>ot(.03,"#e8a0b0",Math.cos(e)*.47,.61,Math.sin(e)*.47)),j(.011,.011,.98,ri,0,.5,0),ot(.03,"or",0,.02,0)),oreiller:()=>{let n=new an(.34,32,22),e=n.attributes.position,t=i=>Math.sign(i)*Math.pow(Math.abs(i),.5);for(let i=0;i<e.count;i++)e.setXYZ(i,t(e.getX(i)/.34)*.44,e.getY(i)*.42,t(e.getZ(i)/.34)*.29);return n.computeVertexNormals(),xe(vt(Y(n,yn("~#f7f1e4")),0,.16,0),mt(.3,"~#3c4a86",.02,.3,.02,1.05,.12,.42),Et([[-.3,.31,.1],[-.44,.24,-.1]],.008,xt),ds(i=>{i.absarc(0,0,.16,.6,5.3,!1),i.absarc(.09,.04,.13,5,.95,!0)},.03,"*#ffe08a",.12,.72,0),...we(3,i=>ot(.016,"*#fff3c4",-.22+i*.13,.6+i%2*.16,0)))},hautdeforme:()=>xe(j(.24,.21,.38,xt,0,.32,0),j(.38,.38,.025,xt,0,.12,0),j(.225,.22,.07,"#a01f2c",0,.18,0),j(.014,.014,.72,xt,.22,.5,.25,0,0,-.7),j(.016,.016,.09,ri,.48,.72,.25,0,0,-.7),mt(.075,"~#ffffff",-.02,.56,0,1,1.1,1),we(2,n=>mt(.035,"~#ffffff",(n-.5)*.09-.02,.72,0,.7,3,.5)),we(2,n=>ot(.01,"#c02a2a",(n-.5)*.06-.02,.6,.07))),chapiteau:()=>xe(...we(12,(n,e)=>{let t=Y(new At(.36,.36,.32,4,1,!0,e,Ns/12),ie(n%2?"#d2322a":"#fff6e2",.8,{side:2}));return t.position.y=.16,t}),...we(12,(n,e)=>{let t=Y(new At(.02,.42,.36,4,1,!0,e,Ns/12),ie(n%2?"#fff6e2":"#d2322a",.8,{side:2}));return t.position.y=.5,t}),j(.01,.01,.22,"or",0,.78,0),Ae(.14,.08,.006,"#f0b429",.07,.85,0)),chaudron:()=>xe(Ht([[0,.08],[.2,.1],[.32,.26],[.3,.42],[.24,.48],[.28,.52]],ie("#1d1b20",.5,{side:2})),j(.25,.25,.02,ie("#59b04a",.2,{emissive:"#3f9a35",emissiveIntensity:.6}),0,.46,0),we(5,(n,e)=>ot(.03+.012*(n%3),"*#8fe07a",Math.cos(e)*.13,.5+n%3*.05,Math.sin(e)*.12)),we(3,(n,e)=>j(.02,.025,.14,xt,Math.cos(e)*.18,.06,Math.sin(e)*.18)),j(.016,.016,1,et,.34,.5,-.12,0,0,-.18),dn(.09,.26,"~#c79a4a",.25,.05,-.12,0,0,-.18)),flambeau:()=>xe(Ht([[0,0],[.05,0],[.06,.3],[.1,.42],[.17,.5],[.15,.54],[0,.54]],ie("#5fa08c",.6)),fn(.17,.018,"or",0,.52,0,1.571,0,0),...[[.11,.22,"*#ffb52e"],[.075,.17,"*#ffe07a"]].map(([n,e,t],i)=>dn(n,e*1.7,t,0,.7+i*0,0)),mt(.11,"*#ffb52e",0,.6,0,1,.8,1)),robot:()=>xe(Ae(.46,.38,.36,"fer",0,.52,0),Ae(.38,.18,.02,xt,0,.55,.185),we(2,n=>ot(.045,"*#7fe3ff",(n-.5)*.18,.55,.2)),Ae(.2,.02,.02,"*#ff7a5a",0,.4,.19),j(.01,.01,.16,"fer",0,.79,0),ot(.035,"*#ff5a3a",0,.88,0),we(2,n=>j(.05,.05,.05,"or",(n?1:-1)*.25,.52,0,0,0,1.571)),j(.1,.14,.18,xt,0,.24,0),Ae(.4,.12,.28,"fer",0,.1,0)),cactus:()=>xe(Ht([[0,0],[.18,0],[.22,.22],[.2,.24]],"#b8562f"),vt(Y(new yi(.1,.48,8,18),yn("#4d8a4a")),0,.54,0),Et([[.08,.45,0],[.24,.45,0],[.26,.68,0]],.055,"#4d8a4a"),Et([[-.08,.56,0],[-.22,.56,0],[-.23,.74,0]],.048,"#4d8a4a"),ot(.05,"#e8578a",0,.9,0)),pilulier:()=>xe(j(.17,.17,.44,On("#e8862e",.6),0,.24,0),j(.18,.18,.1,"#ffffff",0,.5,0),j(.173,.173,.2,Ou,0,.24,0),we(6,(n,e)=>vt(Y(new yi(.032,.07,6,12),yn(["#d2322a","#f0b429","#27408c"][n%3])),Math.cos(e)*.3,.035,Math.sin(e)*.22+.1,1.571,e,0))),coeur:()=>xe(ds(n=>{n.moveTo(0,-.3),n.bezierCurveTo(-.55,.06,-.3,.42,0,.18),n.bezierCurveTo(.3,.42,.55,.06,0,-.3)},.16,"#c7281f",0,.55,-.08),Et([[-.06,.72,0],[-.1,.95,0],[-.24,.98,0]],.04,"#b3405a"),Et([[.07,.72,0],[.09,1,0],[.02,1.05,0]],.045,"#27408c"),j(.012,.012,.24,"or",0,.14,0),j(.15,.17,.05,et,0,.02,0)),longuevue:()=>xe(...[[.085,.3,-.22],[.07,.3,.04],[.055,.28,.28]].map(([n,e,t],i)=>j(n,n,e,i%2?et:"or",t*Math.cos(.4),.62+t*Math.sin(.4),0,0,0,1.571+.4)),...we(3,(n,e)=>j(.012,.014,.62,et,Math.cos(e)*.13,.29,Math.sin(e)*.13,Math.sin(e)*.42,0,-Math.cos(e)*.42))),carte:()=>{let n=Ls(512,360,(i,s,r)=>{i.fillStyle="#ead6a4",i.fillRect(0,0,s,r),i.fillStyle="#a9bf8a";for(let[a,o,l]of[[140,120,70],[330,210,92],[230,280,40]]){i.beginPath();for(let c=0;c<20;c++){let h=c/20*Ns,d=l*(1+.25*Math.sin(h*3+a));i.lineTo(a+Math.cos(h)*d,o+Math.sin(h)*d)}i.fill(),i.strokeStyle="#5a3a1a",i.lineWidth=3,i.closePath(),i.stroke()}i.setLineDash([12,9]),i.strokeStyle="#b3261e",i.lineWidth=5,i.beginPath(),i.moveTo(110,130),i.quadraticCurveTo(230,40,340,210),i.stroke(),i.setLineDash([]),i.font="700 46px serif",i.fillStyle="#b3261e",i.fillText("\u2715",322,228)}),e=Y(new nt(.86,.6,20,1),n),t=e.geometry.attributes.position;n.side=2;for(let i=0;i<t.count;i++){let s=t.getX(i);t.setZ(i,.09*Math.pow(Math.abs(s)/.43,3))}return e.geometry.computeVertexNormals(),xe(vt(e,0,.42,0,-.25,0,0),j(.04,.04,.7,"#ead6a4",-.42,.43,.1,-.25,0,0),j(.04,.04,.7,"#ead6a4",.42,.43,.1,-.25,0,0))},ciseaux:()=>xe(...[-1,1].map(n=>xe(Ae(.045,.62,.02,"fer",n*.09,.62,n*.012,0,0,-n*.3),fn(.1,.026,"#c7281f",-n*.15,.2,n*.012),Ae(.04,.2,.025,"#c7281f",-n*.06,.33,n*.012,0,0,-n*.35))),ot(.028,"or",0,.45,.02),ds(n=>{for(let e=0;e<40;e++){let t=e/40*Ns,i=.17+.07*Math.cos(t*5);e?n.lineTo(Math.cos(t)*i,Math.sin(t)*i):n.moveTo(i,0)}},.01,"~#1f56c4",.36,.3,-.06)),chevalet:n=>xe(...[-1,1].map(e=>j(.016,.018,1.05,et,e*.17,.5,0,0,0,e*.16)),j(.016,.018,1,et,0,.48,-.18,.36,0,0),Ae(.5,.03,.07,et,0,.3,.03),Ae(.46,.42,.025,Ou,0,.53,.03),Ae(.4,.36,.01,n,0,.53,.045),ot(.06,"#f0b429",.08,.6,.045)),nenuphar:()=>xe(j(.46,.46,.03,ie("#2f6f8a",.12),0,.015,0),...[[0,0,.24],[-.25,.14,.14],[.25,-.12,.13]].map(([n,e,t])=>vt(Y(new At(t,t,.012,36,1,!1,.3,5.7),yn("#3f8a52")),n,.04,e)),...we(16,(n,e)=>{let t=n<8?1:.6,i=mt(.08,n<8?"#f3bccd":"#fdeef2",Math.cos(e*2)*.1*t,.11+(1-t)*.12,Math.sin(e*2)*.1*t,.42,1.35,.2);return i.rotation.set(0,1.571-e*2,0),i.rotateX(.75*t),i}),ot(.035,"#f0b429",0,.14,0)),montagne:()=>{let n=(e,t,i,s)=>[vt(Y(new gn(e,t,6),ie("#6d7f94",.9,{flatShading:!0})),i,t/2,s),vt(Y(new gn(e*.4,t*.4,6),ie("#ffffff",.8,{flatShading:!0})),i,t*.805,s)];return xe(...n(.34,.72,0,0),...n(.24,.46,-.27,.08),...n(.22,.4,.28,.1),j(.5,.52,.05,"~#7a9a4f",0,0,0))},sapin:()=>xe(ot(.36,On("#e8f6ff",.18),0,.46,0),j(.25,.28,.12,et,0,.06,0),j(.29,.25,.05,"~#ffffff",0,.15,0),j(.025,.03,.1,et,0,.22,0),...we(3,n=>[dn(.16-n*.035,.2,"#2f6b4a",0,.33+n*.11,0),dn(.1-n*.025,.09,"~#ffffff",0,.4+n*.11,0)]).flat(),...we(12,(n,e)=>ot(.01,"#ffffff",Math.cos(e*3)*.25,.3+n*.035,Math.sin(e*2)*.22))),tasse:()=>xe(Ht([[0,.06],[.09,.06],[.17,.16],[.2,.32],[.19,.32],[.1,.1],[0,.1]],"#fbf6ee"),j(.18,.18,.01,"#6a3a1e",0,.27,0),wi(.075,.018,3.6,"#fbf6ee",.23,.21,0,0,0,-1.8),Ht([[0,.02],[.2,.03],[.33,.07],[.32,.08],[0,.05]],"#fbf6ee"),fn(.195,.008,"or",0,.32,0,1.571,0,0),...we(3,n=>Et([[-.06+n*.06,.36,0],[-.09+n*.06,.46,.02],[-.04+n*.06,.56,0]],.008,On("#ffffff",.5)))),canotier:()=>xe(j(.24,.25,.17,"~#e6c98a",0,.14,0),j(.44,.44,.03,"~#e6c98a",0,.05,0),j(.254,.256,.075,"#1f3a7a",0,.1,0),Ae(.03,.1,.08,"#1f3a7a",.25,.1,0)),crayon:n=>xe(vt(xe(j(.09,.09,.72,"#f0b429",0,.5,0),dn(.09,.18,ri,0,.95,0),dn(.034,.07,xt,0,1.01,0),j(.092,.092,.07,"fer",0,.12,0),j(.09,.09,.08,"#e88a94",0,.05,0)),0,.02,0,0,0,-.22),Et([[-.4,.02,.2],[-.2,.02,.05],[0,.02,.26],[.3,.02,.1],[.45,.02,.24]],.012,xt)),velo:()=>xe(...[-.3,.3].map(n=>xe(fn(.21,.014,xt,n,.22,0),...we(8,(e,t)=>j(.003,.003,.41,"fer",n,.22,0,0,0,t/2)))),Et([[-.3,.22,0],[-.14,.52,0],[.2,.52,0],[.3,.22,0]],.012,"#c7281f"),Et([[-.3,.22,0],[0,.2,0],[.2,.5,0]],.012,"#c7281f"),Et([[0,.2,0],[-.15,.56,0]],.012,"#c7281f"),mt(.05,et,-.16,.59,0,1.6,.5,.9),Et([[.2,.52,0],[.18,.64,0],[.26,.66,.1]],.01,"fer"),Et([[.18,.64,0],[.26,.66,-.1]],.01,"fer"),Ae(.13,.09,.12,"~#c79a5a",.32,.55,0)),fenetre:()=>xe(Ae(.62,.8,.05,"#ece6da",0,.55,0),Ae(.5,.68,.02,"*#a9d8f0",0,.55,.025),Ae(.03,.68,.04,"#ece6da",0,.55,.03),Ae(.5,.03,.04,"#ece6da",0,.55,.03),Ae(.72,.06,.14,"#d8d0c0",0,.13,.03),Et([[-.12,.18,.09],[-.13,.5,.12],[-.1,.7,.1]],.018,"#d2694a"),mt(.05,"#e8b89a",-.1,.77,.1,1,1.2,1),...we(2,n=>j(.008,.008,.5,et,.18+n*.12,.32,.12)),...we(4,n=>j(.006,.006,.12,et,.24,.14+n*.11,.12,0,0,1.571))),puzzle:n=>{let e=(t,i,s,r,a)=>ds(o=>{o.moveTo(-.15,-.15),o.lineTo(-.04,-.15),o.absarc(0,-.17,.05,2.6,.5,!0),o.lineTo(.15,-.15),o.lineTo(.15,-.04),o.absarc(.18,0,.05,-2.2,2.2,!1),o.lineTo(.15,.15),o.lineTo(-.15,.15)},.05,s,t,i,r,0,0,a);return xe(e(-.18,.32,"#27308c",0,0),e(.16,.32,"#f0b429",0,1.571),e(-.17,.66,"#d8432e",0,-1.571),e(.32,.78,"#2f9d6b",.05,.5),Ae(.8,.05,.26,et,0,.1,.02))},trousseau:()=>xe(fn(.17,.018,"fer",0,.88,0),...we(4,n=>{let e=(n-1.5)*.32;return vt(xe(fn(.07,.02,"or",0,-.1,0),j(.018,.018,.44,"or",0,-.37,0),Ae(.09,.03,.02,"or",.05,-.55,0),Ae(.07,.03,.02,"or",.04,-.48,0)),Math.sin(e)*.17,.88-Math.cos(e)*.17,(n-1.5)*.05,0,0,e)})),reverbere:()=>xe(Ht([[0,0],[.16,0],[.15,.06],[.05,.12],[.03,.2],[.025,.68],[.05,.7]],xt),Ht([[.05,.7],[.14,.92],[.13,.93]],On("#fff2c0",.4)),ot(.07,"*#ffdf8a",0,.82,0),dn(.17,.13,xt,0,1,0),ot(.025,xt,0,1.08,0),j(.012,.012,.24,xt,0,.62,0,0,0,1.571)),lumignon:()=>xe(...[[-.22,0,"#e0402f"],[.2,.06,"#2f7fd0"],[0,-.16,"#3fa86a"],[.02,.2,"#f0a32e"]].map(([n,e,t])=>[Ht([[0,0],[.1,0],[.13,.24],[.12,.24]],ie(t,.2,{emissive:t,emissiveIntensity:.55,side:2}),n,0,e),j(.07,.07,.08,ri,n,.05,e),mt(.022,"*#fff0b0",n,.14,e,1,2,1)]).flat()),manette:()=>xe(vt(xe(mt(.3,"#2b2d3a",0,0,0,1.1,.28,.62),...[-1,1].map(n=>mt(.13,"#2b2d3a",n*.27,-.02,.13,.9,.55,1.5)),Ae(.13,.02,.04,"#d9dbe2",-.18,.09,-.02),Ae(.04,.02,.13,"#d9dbe2",-.18,.09,-.02),...[["#d2322a",.2,-.08],["#f0b429",.26,-.01],["#2f9d6b",.14,-.01],["#3f7fd0",.2,.06]].map(([n,e,t])=>ot(.026,n,e,.085,t)),...[-1,1].map(n=>j(.045,.045,.05,xt,n*.08,.1,.1))),0,.42,0,.75,0,0),j(.02,.02,.3,"or",0,.18,-.02),j(.16,.18,.04,xt,0,.02,0)),clap:()=>{let n=Ls(512,90,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s),t.fillStyle="#17151a";for(let r=-1;r<8;r++)t.beginPath(),t.moveTo(r*90,s),t.lineTo(r*90+45,s),t.lineTo(r*90+90,0),t.lineTo(r*90+45,0),t.fill()}),e=Ls(512,340,(t,i,s)=>{t.fillStyle="#17151a",t.fillRect(0,0,i,s),t.fillStyle="#fff",t.font="700 58px Inter",t.fillText("SC\xC8NE 1",34,96),t.fillText("PRISE 27",34,186),t.fillRect(30,216,450,4),t.font="600 44px Inter",t.fillText("R\xE9al. : vous",34,290)});return xe(vt(Y(new Yt(.8,.52,.04),e),0,.3,0),vt(Y(new Yt(.8,.1,.04),n),0,.62,0),vt(Y(new Yt(.8,.1,.04),n),.02,.78,0,0,0,.24))},gateau:()=>xe(...[[.34,.16,"#f6c7d2",.1],[.26,.16,"#fdf3ea",.26],[.18,.16,"#cfe6df",.42]].map(([n,e,t,i])=>[j(n,n,e,t,0,i,0),...we(Math.round(n*46),(s,r)=>ot(.024,"#ffffff",Math.cos(r*1)*n,i+e/2,Math.sin(r)*n))]).flat(),ot(.045,"#c7281f",0,.54,0),j(.004,.004,.08,"#3b6b3a",.02,.6,0,0,0,-.3),Ht([[0,0],[.4,0],[.42,.02],[0,.02]],"or")),bague:()=>xe(Ae(.4,.18,.34,"#7c1c2a",0,.09,0),Ae(.4,.34,.05,"#7c1c2a",0,.34,-.17,-.25,0,0),Ae(.34,.04,.28,"~#f3e6d8",0,.18,0),fn(.12,.018,"or",0,.3,0),vt(Y(new Ya(.075),new ni({color:"#e8f7ff",roughness:.02,metalness:.1,clearcoat:1,envMapIntensity:3})),0,.46,0)),lettre:()=>xe(vt(Y(new Yt(.72,.02,.48),Ls(512,340,(n,e,t)=>{n.fillStyle="#f0e3c4",n.fillRect(0,0,e,t),n.strokeStyle="#4a3420",n.lineWidth=3;for(let i=0;i<9;i++){n.beginPath();for(let s=0;s<=60;s++)n.lineTo(40+s*(i==8?3:7),50+i*28+Math.sin(s*1.3+i*2)*5);n.stroke()}})),0,.22,0,.5,.1,0),j(.05,.05,.02,"#a01f2c",.24,.14,.2,.5,0,0),Ht([[0,0],[.1,0],[.11,.08],[.05,.13],[.05,.15]],ie("#22305c",.15),-.36,0,.25),vt(mt(.05,"~#ffffff",0,.36,0,.7,5.6,.12),-.3,.24,.2,0,.3,-.45)),loupe:()=>xe(fn(.23,.03,"or",0,.72,0),j(.22,.22,.012,On("#dff3ff",.35),0,.72,0,1.571,0,0),j(.035,.045,.42,et,0,.27,0),j(.04,.04,.05,"or",0,.47,0),j(.18,.2,.05,xt,0,.02,0)),scaphandre:()=>xe(ot(.28,"or",0,.56,0),...[[0,.28],[1.571,0],[-1.571,0]].map(([n])=>xe(vt(xe(fn(.12,.025,"#8a5a1a",0,0,.27),j(.115,.115,.02,On("#24465a",.8),0,0,.265,1.571,0,0),...we(3,e=>j(.008,.008,.23,"#8a5a1a",(e-1)*.06,0,.285))),0,.56,0,0,n,0))),Ht([[.2,.34],[.24,.3],[.4,.2],[.42,.12],[.1,.1]],"or"),...we(8,(n,e)=>ot(.024,"#8a5a1a",Math.cos(e)*.37,.23,Math.sin(e)*.37)),Et([[-.1,.8,-.15],[-.25,1,-.2],[-.5,.9,-.15]],.03,xt)),tablette:()=>xe(vt(Y(new Yt(.5,.66,.12),Ls(384,500,(n,e,t)=>{n.fillStyle="#c08a56",n.fillRect(0,0,e,t),n.fillStyle="#6a4022";for(let i=0;i<11;i++)for(let s=0;s<9;s++)if((s*7+i*5)%6){let r=30+s*38,a=34+i*42,o=(s*3+i)%3;n.beginPath(),o==0?(n.moveTo(r,a),n.lineTo(r+20,a),n.lineTo(r+10,a+24)):o==1?(n.moveTo(r,a),n.lineTo(r+26,a+8),n.lineTo(r,a+16)):(n.moveTo(r+4,a),n.lineTo(r+12,a),n.lineTo(r+8,a+26)),n.fill()}},.95)),0,.44,0,-.12,0,0),Ae(.6,.08,.3,et,0,.05,.02)),montgolfiere:()=>xe(...we(12,(n,e)=>{let t=Y(new an(.32,6,24,e,Ns/12,0,2.5),ie(n%2?"#27408c":"#f0b429",.6,{side:2}));return t.position.y=.78,t}),fn(.195,.014,"or",0,.525,0,1.571,0,0),...we(6,(n,e)=>j(.004,.004,.3,et,Math.cos(e)*.14,.38,Math.sin(e)*.14,Math.sin(e)*.3,0,-Math.cos(e)*.3)),Ht([[0,.12],[.09,.12],[.12,.25],[.11,.25]],"~#a8743c")),alambic:()=>xe(Ht([[0,.2],[.2,.24],[.26,.38],[.2,.52],[.08,.6],[.07,.7],[.12,.76],[.08,.84],[0,.86]],"#c9702f"),Et([[.08,.8,0],[.34,.82,0],[.46,.56,0],[.48,.34,0]],.026,"#c9702f"),Ht([[0,0],[.1,0],[.11,.16],[.04,.24],[.04,.3]],On("#ffe9a8",.45),.48,0,0),j(.08,.08,.08,"*#ffd23f",.48,.06,0),...we(3,(n,e)=>j(.014,.014,.26,xt,Math.cos(e)*.16,.12,Math.sin(e)*.16)),...we(4,(n,e)=>dn(.035,.13,"*#ff9a3d",Math.cos(e)*.06,.1,Math.sin(e)*.06))),pneu:()=>xe(fn(.3,.12,"#1c1b1f",0,.44,0),j(.2,.2,.14,"#f0c81e",0,.44,0,1.571,0,0),...we(5,(n,e)=>Ae(.05,.17,.16,xt,Math.cos(e)*.11,.44+Math.sin(e)*.11,0,0,0,e-1.571)),j(.045,.045,.18,"fer",0,.44,0,1.571,0,0),...we(22,(n,e)=>Ae(.035,.03,.2,"#2a292e",Math.cos(e)*.415,.44+Math.sin(e)*.415,0,0,0,e))),marteau:()=>xe(j(.03,.04,.8,et,0,.42,0,0,0,.28),Ae(.36,.13,.13,"fer",-.12,.82,0,0,0,.28),Ae(.05,.09,.14,"fer",.08,.89,0,0,0,.28),j(.2,.22,.06,xt,.1,.02,0),...we(3,n=>j(.012,.012,.2,"fer",.3+n*.05,.12-n*.02,.1,.3*n,0,.4))),gat:()=>xe(j(.52,.52,.014,On("#17151a",.72),0,.14,0),j(.15,.18,.3,ie("#17151a",.4),0,.29,0),fn(.52,.008,xt,0,.14,0,1.571,0,0),...we(9,n=>ot(.022,n%3?"#d9a441":"#b3405a",.17+.06*Math.sin(n*.35),.12-n*.045,.18)),j(.2,.22,.05,et,0,-.3,0),j(.03,.03,.4,et,0,-.08,0)),etagere:()=>xe(Ae(.82,.04,.24,et,0,.02,0),Ae(.82,.04,.24,et,0,.34,0),Ae(.82,.04,.24,et,0,.66,0),...[-.4,0,.4].map(n=>Ae(.03,.66,.24,et,n,.34,0)),Ae(.82,.66,.02,"#d27a3a",0,.34,-.11),...we(5,n=>Ae(.05,.2,.16,["#27308c","#a8321f","#2f6b52","#c98f3a","#4b2a63"][n],-.34+n*.06,.14,0)),Ht([[0,0],[.05,0],[.08,.1],[.03,.17],[.04,.2]],"#dfe9ee",.2,.04,0),...we(4,n=>Ae(.26,.035,.17,["#c98f3a","#a8321f","#dfd3b0","#27308c"][n],-.2,.385+n*.037,0,0,n*.1,0)),ot(.07,"or",.2,.43,0)),cloche:()=>xe(Ht([[0,.72],[.1,.7],[.17,.56],[.2,.34],[.3,.16],[.28,.15],[.18,.3]],ie("#4f8a72",.4,{metalness:.7,side:2})),wi(.07,.02,3.14,"#4f8a72",0,.72,0),ot(.05,"or",0,.16,0),...we(8,(n,e)=>ot(.02,"or",Math.cos(e)*.205,.36,Math.sin(e)*.205)),Ae(.6,.05,.1,et,0,.88,0),...[-.28,.28].map(n=>Ae(.05,.88,.08,et,n,.44,0))),arche:()=>xe(ds(n=>{n.moveTo(-.4,0),n.lineTo(-.24,0),n.lineTo(-.24,.4),n.absarc(0,.52,.27,3.6,-.46,!0),n.lineTo(.24,0),n.lineTo(.4,0),n.lineTo(.4,.95),n.lineTo(-.4,.95)},.14,"#e6cfa0",0,0,-.07),Ae(.84,.05,.2,"or",0,.98,0),...we(7,n=>dn(.05,.1,"#e6cfa0",(n-3)*.12,1.05,0)),...[-1,1].map(n=>j(.03,.035,.4,"#1f8f96",n*.24,.2,.1)),Ae(.9,.05,.3,et,0,-.02,0)),coffre:()=>xe(Ae(.7,.36,.42,"#8a3a22",0,.2,0),Ae(.76,.07,.48,"#6a2a18",0,.42,0),...we(3,n=>mt(.07,"#1d1a1e",(n-1)*.22,.2,.215,1.2,.9,.12)),...we(3,n=>mt(.035,"#efe4c9",(n-1)*.22,.2,.225,1.2,.9,.12)),...we(9,n=>ot(.014,ri,(n-4)*.08,.42,.245))),plume:n=>xe(...we(5,e=>{let t=(e-2)*.24,i=mt(.07,["#d2432c","#f4efe2","#2b2430","#f4efe2","#d2432c"][e],0,.38,0,.9,5,.14);return vt(xe(i,j(.006,.01,.8,ri,0,.38,.005)),Math.sin(t)*.05,.2,e*.01,0,0,-t)}),j(.05,.05,.18,"~#a8743c",0,.16,.02),...we(3,e=>fn(.055,.014,"#1f8f96",0,.1+e*.05,.02,1.571,0,0)),j(.18,.2,.05,et,0,.02,0)),palmier:()=>xe(j(.42,.45,.07,"~#ead6a0",0,.03,0),Et([[0,.05,0],[.06,.4,0],[-.02,.8,0]],.035,"~#8a5f38"),...we(8,(n,e)=>Et([[-.02,.8,0],[Math.cos(e)*.22-.02,.9,Math.sin(e)*.22],[Math.cos(e)*.42-.02,.7,Math.sin(e)*.42]],.026,"#3f8a4a",14)),...we(3,(n,e)=>ot(.045,"#6b3f22",Math.cos(e)*.06-.02,.75,Math.sin(e)*.06)),j(.46,.46,.02,ie("#3fa7bf",.15),0,0,0)),coquillage:()=>{let n=we(60,e=>{let t=e/60,i=.05+.26*t*t,s=t*17;return[Math.cos(s)*i,.72-t*.5,Math.sin(s)*i]});return xe(...we(58,e=>ot(.022+.105*Math.pow(e/60,1.4),e%4?"#f0cdb0":"#d99a78",...n[e])),mt(.12,"#f7b9a4",.3,.17,.08,1,.8,.6))},pot:()=>xe(Ht([[0,0],[.16,0],[.22,.28],[.25,.28],[.25,.34],[0,.32]],"#c0623a"),j(.21,.21,.02,"~#3b2618",0,.33,0),Et([[0,.33,0],[.02,.55,0],[0,.8,0]],.016,"#3f8a4a"),...we(7,(n,e)=>vt(mt(.09,n%2?"#4f9d5a":"#3f8a4a",0,0,0,1.7,.16,.7),Math.cos(e*2)*.13,.45+n*.055,Math.sin(e*2)*.13,0,-e*2,.4))),brosse:n=>xe(vt(xe(Ae(.1,.46,.04,et,0,.72,0),Ae(.46,.08,.07,"fer",0,.47,0),...we(16,e=>Ae(.027,.22,.06,e%5?n:"#17151a",-.215+e*.0287,.33,0,0,0,(e-8)*.006))),0,.02,0,-.12,0,.12),Ae(.72,.012,.2,n,.03,.1,.16,0,.1,0)),equerre:()=>xe(ds(n=>{n.moveTo(-.36,-.3),n.lineTo(.36,-.3),n.lineTo(-.36,.42);let e=new $n;e.moveTo(-.25,-.19),e.lineTo(-.25,.16),e.lineTo(.1,-.19),n.holes.push(e)},.03,On("#ffcf5a",.75),0,.42,0),Ae(.9,.024,.024,"*#ff5a4a",.02,.62,.1,0,0,.5),Ae(.7,.024,.024,"*#7fd0ff",.05,.5,.13,0,0,-.35),Ae(.7,.05,.2,xt,0,.06,0)),valise:()=>xe(Ae(.74,.48,.24,"#8a4f2a",0,.32,0),...[-1,1].map(n=>Ae(.05,.5,.26,"#5a3018",n*.25,.32,0)),wi(.09,.02,3.14,"#5a3018",0,.56,0),...[-1,1].map(n=>Ae(.06,.05,.03,"or",n*.25,.46,.13)),j(.09,.09,.005,"#d8432e",-.06,.36,.123,1.571,0,0),Ae(.17,.11,.005,"#5fa8d3",.1,.2,.123,0,0,.2),Ae(.15,.1,.005,"#f0b429",-.1,.2,.124,0,0,-.15)),lunettes:()=>xe(...[-1,1].map(n=>xe(fn(.16,.026,"#d2322a",n*.2,.42,.16),j(.155,.155,.012,On("#241a2a",.85),n*.2,.42,.16,1.571,0,0),Et([[n*.36,.44,.15],[n*.38,.46,-.1],[n*.36,.36,-.26]],.018,"#d2322a"))),wi(.05,.018,3.14,"#d2322a",0,.43,.16),Ae(.66,.2,.4,"#f3e6cc",0,.1,0)),glace:()=>xe(dn(.15,.52,"~#d9a05a",0,.32,0,3.1416,0,0),ot(.16,"#f6b6c6",0,.64,0),ot(.13,"#fdf1d8",.02,.84,0),ot(.04,"#c7281f",.03,.98,0),Et([[.12,.6,.1],[.14,.5,.1]],.025,"#f6b6c6"),j(.17,.2,.1,"fer",0,.05,0)),guitare:()=>xe(vt(xe(ds(n=>{n.moveTo(0,-.3),n.bezierCurveTo(-.34,-.32,-.3,.02,-.15,.04),n.bezierCurveTo(-.26,.12,-.2,.32,0,.3),n.bezierCurveTo(.2,.32,.26,.12,.15,.04),n.bezierCurveTo(.3,.02,.34,-.32,0,-.3)},.09,"#c9792f",0,.34,-.05),j(.07,.07,.01,xt,0,.42,.055,1.571,0,0),Ae(.06,.56,.03,"#3b2214",0,.84,.05),Ae(.1,.14,.03,"#3b2214",0,1.17,.05),Ae(.16,.03,.02,"#3b2214",0,.18,.06),...we(4,n=>Ae(.003,.92,.003,"fer",-.02+n*.013,.66,.075))),0,0,0,-.12,0,.1)),porteVoix:()=>xe(vt(xe(Ht([[.06,0],[.08,.2],[.24,.5],[.26,.5]],ie("#d2322a",.5,{side:2})),j(.065,.065,.12,"#ffffff",0,-.05,0),fn(.25,.016,"#ffffff",0,.5,0,1.571,0,0)),-.18,.42,0,0,0,-1.25),Ae(.04,.18,.05,xt,-.1,.3,0,0,0,.2),j(.015,.015,.22,"or",-.1,.14,0),j(.16,.18,.04,et,-.08,.02,0)),pellicule:()=>xe(j(.13,.13,.34,"#2b2a30",-.18,.2,0),j(.135,.135,.03,"fer",-.18,.38,0),j(.135,.135,.03,"fer",-.18,.02,0),j(.03,.03,.06,"fer",-.18,.42,0),j(.131,.131,.16,"#f0b429",-.18,.2,0),(()=>{let n=Ls(700,120,(i,s,r)=>{i.fillStyle="#2a1c18",i.fillRect(0,0,s,r);for(let a=0;a<26;a++)i.fillStyle="#f3e6cc",i.fillRect(8+a*27,6,14,12),i.fillRect(8+a*27,102,14,12);for(let a=0;a<5;a++)i.fillStyle=["#c98f3a","#7a5a40","#e0b27c","#a0663a","#d9a05a"][a],i.fillRect(14+a*138,26,120,68),i.fillStyle="#2a1c18",i.beginPath(),i.arc(74+a*138,60,18+a*2,0,7),i.fill()});n.side=2;let e=Y(new nt(.95,.24,40,1),n),t=e.geometry.attributes.position;for(let i=0;i<t.count;i++)t.setZ(i,Math.sin((t.getX(i)+.47)*7)*.07);return e.geometry.computeVertexNormals(),vt(e,.36,.2,.05)})()),flacon:n=>xe(Ae(.36,.34,.16,On("#f6d9a0",.45),0,.2,0),Ae(.3,.2,.11,On("#e8b04a",.6),0,.14,0),j(.05,.06,.08,"or",0,.41,0),ot(.075,On("#f6d9a0",.6),0,.52,0),Ae(.2,.12,.005,Ou,0,.2,.084),Et([[.05,.42,0],[.2,.46,.05],[.28,.4,.1]],.014,"#b3405a"),mt(.06,"#b3405a",.33,.37,.12,1,.8,.8)),casque:()=>xe(mt(.25,"fer",0,.42,0,1,.95,1.08),fn(.25,.025,"or",0,.36,0,1.571,0,0),wi(.255,.018,3.14,"or",0,.4,0,0,1.571,0),...[-1,1].map(n=>Et([[n*.22,.48,0],[n*.42,.54,0],[n*.46,.8,.03]],.045,ri)),...[-1,1].map(n=>dn(.03,.1,ri,n*.46,.84,.03)),j(.18,.2,.06,et,0,.08,0),j(.05,.05,.2,et,0,.18,0)),marbre:()=>xe(vt(Y(new er(.36),ie("#eee8dc",.75,{flatShading:!0})),0,.34,0),mt(.15,"#f7f2e8",.08,.66,.08,.85,1.1,.95),mt(.03,"#f7f2e8",.1,.64,.22,.8,1.6,1),j(.018,.018,.34,"fer",-.34,.52,.18,0,0,.9),j(.045,.045,.2,et,-.5,.65,.18,0,0,.9),...we(6,(n,e)=>vt(Y(new Za(.035),yn("#eee8dc")),Math.cos(e)*.45,.02,Math.sin(e)*.32+.05))),bougie:()=>xe(Ht([[0,0],[.22,0],[.24,.04],[.06,.05],[.05,.12],[.07,.13]],"or"),wi(.06,.014,5,"or",.25,.07,0),j(.045,.05,.46,ri,0,.34,0),Et([[.04,.55,.02],[.055,.48,.03],[.05,.4,.03]],.013,ri),j(.004,.004,.05,xt,0,.59,0),mt(.035,"*#ffc24a",0,.68,0,1,2.1,1),mt(.018,"*#fff3c4",0,.66,.02,1,1.8,1)),ticket:()=>xe(...we(3,n=>vt(Y(new Yt(.62,.3,.008),Ls(420,200,(e,t,i)=>{e.fillStyle=["#f4e8c8","#a9d0b8","#f0b9a6"][n],e.fillRect(0,0,t,i),e.fillStyle="#2a1c27",e.font="800 40px Inter",e.fillText(["M\xC9TRO","ENTR\xC9E","VALABLE 1 J"][n],26,66),e.font="600 26px Inter",e.fillText("Paris 2026",26,112),e.fillRect(26,140,250,8),e.beginPath(),e.arc(t,100,26,0,7),e.fillStyle="#8a7a66",e.fill()})),(n-1)*.12,.34+n*.11,n*.06,-.15,.1*n,(n-1)*.3)),Ae(.6,.12,.3,et,0,.06,0)),spirale:()=>xe(Et(we(90,n=>{let e=n/90,t=e*22,i=.03+.33*e;return[Math.cos(t)*i,.52+Math.sin(t)*i,(1-e)*.22]}),.018,"or",300),ot(.045,"#f3bccd",0,.52,.24),j(.012,.012,.2,"or",0,.1,.02),j(.17,.19,.05,"#27408c",0,.02,0)),gondole:()=>{let n=Y(new an(.5,40,14,0,Ns,1.571,1.571),ie("#17151a",.25,{side:2})),e=n.geometry.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t);e.setXYZ(t,i*1.15,e.getY(t)*.26+Math.pow(Math.abs(i)*2,4)*.24,e.getZ(t)*.22)}return n.geometry.computeVertexNormals(),n.position.y=.24,xe(n,Ae(.05,.2,.02,"fer",.6,.56,0),...we(4,t=>Ae(.07,.016,.02,"fer",.64,.5+t*.045,0)),Ae(.2,.1,.14,"#a01f2c",-.1,.26,0),j(.01,.01,.9,et,-.3,.55,.1,0,0,.6),j(.6,.6,.03,ie("#2f8f86",.12),0,.08,0))},eventail:n=>xe(...we(11,e=>{let t=(e-5)*.2;return vt(xe(Ae(.105,.36,.006,e%2?"#d8432e":"#f6e3c4",0,.52,0),Ae(.022,.38,.012,"#3b2214",0,.19,.006)),0,.08,e*.004,0,0,-t)}),ot(.028,"or",0,.08,.05),j(.16,.18,.05,et,0,.02,0)),chaine:()=>xe(...we(3,n=>{let e=fn(.1,.026,"#5a5d66",-.42+n*.15,.3+n*.05,0,0,n%2?1.571:0,0);return e.scale.x=1.35,e}),wi(.1,.026,4.2,"#5a5d66",.08,.48,0,0,0,.6),...we(2,n=>{let e=fn(.1,.026,"#5a5d66",.32+n*.15,.3-n*.08,0,0,n%2?1.571:0,0);return e.scale.x=1.35,e}),Ae(1.1,.08,.3,"#e8dfca",0,.04,0)),moulinPapier:n=>xe(...we(8,(e,t)=>vt(xe(ds(i=>{i.moveTo(0,0),i.quadraticCurveTo(.22,.05,.3,.2),i.lineTo(.05,.16)},.008,e%2?"#e8578a":"#5fa8d3")),0,.72,e*.004,0,0,t)),ot(.035,"or",0,.72,.06),j(.014,.014,.72,et,0,.36,-.02),j(.16,.18,.04,et,0,.02,0)),polaroid:n=>xe(...we(3,e=>vt(Y(new Yt(.4,.48,.01),Ls(300,360,(t,i,s)=>{t.fillStyle="#fbf8f0",t.fillRect(0,0,i,s);let r=t.createLinearGradient(0,20,0,270);r.addColorStop(0,["#f2a65a","#5fa8d3","#e8578a"][e]),r.addColorStop(1,["#7a2348","#1f3f6e","#f0b429"][e]),t.fillStyle=r,t.fillRect(20,20,260,250),t.fillStyle="rgba(20,16,24,.85)",t.beginPath(),t.arc(150,160-e*10,38,0,7),t.fill(),t.beginPath(),t.ellipse(150,280,80,70,0,3.14,6.29),t.fill()})),(e-1)*.24,.4+(e==1?.12:0),e==1?.05:0,-.12,0,(1-e)*.2)),Ae(.9,.05,.24,et,0,.1,0)),pyramide:()=>xe(vt(Y(new gn(.42,.52,4),ie("#d9b46a",.9,{flatShading:!0})),0,.3,0,0,.785,0),vt(Y(new gn(.1,.125,4),yn("or")),0,.5,0,0,.785,0),Ae(.8,.05,.8,"~#e6cf9a",0,.02,0),Et([[.34,.05,.36],[.2,.09,.42],[.3,.13,.4],[.16,.2,.4]],.02,"#2f8f5a"),ot(.03,"#2f8f5a",.15,.22,.4))};Us.fregate=()=>{let n=Y(new an(.4,32,12,0,Ns,1.571,1.571),ie(et,.6,{side:2}));n.scale.set(1.25,.5,.42),n.position.y=.32;let e=j(.4,.4,.012,"#8a5a34",0,.32,0);return e.scale.set(1.24,1,.41),xe(n,e,...we(3,t=>[j(.01,.014,.8-.12*Math.abs(t-1),et,(t-1)*.27,.7,0),...we(3,i=>{let s=Y(new nt(.3-i*.06,.17,8,1),ie("#f6efdc",.9,{side:2})),r=s.geometry.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,.06*Math.cos(r.getX(a)/(.15-i*.03)*1.4));return vt(s,(t-1)*.27+.02,.48+i*.2-.03*Math.abs(t-1),0,0,.9,0)})]).flat(),j(.008,.01,.36,et,.6,.45,0,0,0,-1.1),Ae(.12,.07,.004,"#d2322a",.33,1.1,0),Ae(.5,.05,.2,xt,0,.03,0),j(.02,.02,.1,"or",0,.1,0))};Us.reel=()=>{let n=e=>[j(.4,.4,.03,"fer",0,.46,e,1.571,0,0),...we(5,(t,i)=>j(.095,.095,.034,xt,Math.cos(i)*.23,.46+Math.sin(i)*.23,e,1.571,0,0)),j(.045,.045,.05,"or",0,.46,e,1.571,0,0)];return xe(...n(.09),...n(-.09),j(.31,.31,.15,xt,0,.46,0,1.571,0,0),Et([[.3,.46,0],[.4,.2,.02],[.32,.03,.12],[.1,.03,.24],[-.2,.05,.26]],.02,xt),Ae(.3,.05,.3,et,0,.02,0))};Us.sarcophage=()=>xe(Ht([[0,0],[.17,0],[.2,.1],[.24,.55],[.2,.72],[.14,.78],[.16,.9],[.12,1],[0,1.03]],"or"),...we(5,n=>fn(.215-0*n+.006*n,.012,n%2?"#1f4fa8":"#b3261e",0,.14+n*.09,0,1.571,0,0)),mt(.17,"#1f4fa8",0,.88,-.03,1.1,1,.8),mt(.1,"#e2b45a",0,.88,.09,.85,1.1,.6),...[-1,1].map(n=>mt(.018,xt,n*.04,.9,.145,1.5,.8,.5)),...[-1,1].map(n=>j(.02,.02,.34,"or",n*.07,.62,.23,0,0,n*.7)));var Ft=(...n)=>new B(...n),Hv=n=>n.map(e=>new me(...e)),Hn=(n,e,t=40)=>Y(new as(Hv(n),t),e),dt=(n,e,t,i,s=0,r=0,a=0,o=28)=>Y(new At(n,e,t,o),i,s,r,a),Bn=(n,e,t=0,i=0,s=0)=>Y(new an(n,28,20),e,t,i,s),fr=(n,e,t,i=40)=>Y(new ti(new Bi(n),i,e,10),t),Bu=(n="#ffffff",e=.25)=>new ni({color:n,roughness:.05,transparent:!0,opacity:e,clearcoat:1,side:2,depthWrite:!1}),pr=n=>new wn({color:n,toneMapped:!1}),bn=n=>ie(n||"#5a3420",.5),$i=()=>ie("#19161a",.4),Bp=()=>ie("#f1e7cf",.45),zu={horn:["Corne de licorne certifi\xE9e",()=>{let n=new Ge,e=[];n.add(Y(new gn(.075,1.15,24),Bp(),0,.68,0));for(let t=0;t<=150;t++){let i=t/150,s=.079*(1-i)+.002,r=i*44;e.push(Ft(Math.cos(r)*s,.11+i*1.12,Math.sin(r)*s))}return n.add(fr(e,.011,ie("#c9b68c",.5),300),dt(.13,.17,.1,ht(),0,.05,0),dt(.2,.22,.05,bn(),0,-.02,0)),n}],camera:["Appareil \xE0 remonter le temps",()=>{let n=new Ge,e=ie("#2a2226",.6);n.add(Le(.62,.42,.28,e,0,.72,0),Le(.64,.07,.3,ie("#b9bcc0",.3,{metalness:.9}),0,.94,0),dt(.05,.05,.05,ht(),.2,1,0),Le(.16,.09,.16,e,-.1,1,0));for(let[i,s]of[[.17,.17],[.14,.24]]){let r=dt(i,i,.1,$i(),0,.72,s);r.rotation.x=1.571,n.add(r)}let t=Bn(.11,ie("#2f5f9a",.08,{metalness:.4}),0,.72,.25);t.scale.z=.45,n.add(t);for(let i of[0,2.09,4.19]){let s=dt(.018,.022,.6,bn("#8a5a30"),Math.sin(i+.5)*.16,.24,Math.cos(i+.5)*.16);s.rotation.set(-Math.cos(i+.5)*.42,0,Math.sin(i+.5)*.42),n.add(s)}return n}],orrery:["Syst\xE8me solaire de poche",()=>{let n=new Ge;return n.add(dt(.2,.24,.06,bn(),0,.03,0),dt(.02,.03,.5,ht(),0,.3,0),Bn(.14,pr("#ffc63d"),0,.62,0)),[[.26,.045,"#5fa8d3",.4],[.38,.06,"#d8432e",2.4],[.5,.05,"#5aa66b",4.3]].forEach(([e,t,i,s],r)=>{let a=Y(new nn(e,.007,8,60),ht(),0,.62,0);a.rotation.x=1.571+.12*(r-1),n.add(a,Bn(t,ie(i,.4),Math.cos(s)*e,.62+(r-1)*-.12*Math.sin(s)*e,Math.sin(s)*e))}),n}],flask:["Science infuse",n=>{let e=new Ge,t=[[0,0],[.3,0],[.33,.05],[.1,.5],[.09,.85],[.12,.88]];return e.add(Hn([[0,.02],[.29,.02],[.31,.06],[.19,.3],[0,.3]],ie(n,.2,{emissive:n,emissiveIntensity:.35})),Hn(t,Bu("#dff3ff",.3)),Bn(.03,pr("#ffffff"),.06,.38,.05),Bn(.02,pr("#ffffff"),-.04,.47,.03),dt(.07,.08,.1,ie("#b98a58",.9),0,.9,0)),e}],books:["Livres lus (si, si)",()=>{let n=new Ge,e=Cn("b"),t=0;["#27308c","#a8321f","#2f6b52","#c98f3a","#4b2a63"].forEach((s,r)=>{let a=.1+e()*.06,o=.62-r*.05,l=new Ge;l.add(Le(o,a,.44,ie(s,.6)),Le(o-.02,a-.035,.42,ie("#f3ead2",.9),.025,0,.012)),l.position.y=t+a/2,l.rotation.y=(e()-.5)*.6,n.add(l),t+=a});let i=Y(new gn(.05,.5,12),ie("#fff7ea",.8),.05,t+.24,0);return i.rotation.z=-.35,i.scale.z=.25,n.add(i,dt(.07,.09,.1,$i(),-.03,t+.05,0)),n}],brushes:["Lumi\xE8re en pot",()=>{let n=new Ge;return n.add(Hn([[0,0],[.17,0],[.2,.1],[.17,.42],[.19,.46]],ie("#e6eef2",.25))),["#5f97d8","#e8578a","#f0b429","#2f9d6b","#d8432e"].forEach((e,t)=>{let i=new Ge,s=t*1.25;i.add(dt(.014,.02,.7,bn("#b0793f"),0,.35,0),dt(.024,.02,.09,ht(),0,.73,0),Y(new gn(.034,.16,12),ie(e,.5),0,.85,0)),i.position.set(Math.cos(s)*.06,.12,Math.sin(s)*.06),i.rotation.set(Math.sin(s)*.24,0,-Math.cos(s)*.24),n.add(i)}),n}],fruit:["Nature pas encore morte",()=>{let n=new Ge;return n.add(Hn([[0,0],[.14,0],[.12,.05],[.36,.2],[.4,.27],[.37,.27],[.1,.1],[0,.1]],ie("#dfe6ea",.3))),[["#c9341f",-.17,.3,.05],["#d9a520",.15,.3,.1],["#5f8f2f",0,.31,-.14],["#d8432e",.01,.47,.02]].forEach(([e,t,i,s])=>{let r=Bn(.14,ie(e,.35),t,i,s);r.scale.y=.92,n.add(r,dt(.008,.01,.07,bn("#3b2413"),t,i+.15,s))}),n}],bottle:["Temp\xEAte en bouteille",()=>{let n=new Ge,e=new Ge;e.add(Y(new yi(.24,.5,12,30).rotateZ(1.571),Bu("#cfeee6",.24)));let t=dt(.07,.1,.26,Bu("#cfeee6",.35),.58,0,0);t.rotation.z=-1.571;let i=dt(.07,.07,.1,ie("#a9784a",.9),.74,0,0);i.rotation.z=1.571;let s=Y(new an(.21,24,12,0,6.3,1.75,1.4),ie("#2f6f95",.25),0,.02,0);s.scale.x=2,e.add(t,i,s,Le(.3,.06,.1,bn("#7a3f20"),0,-.04,0));for(let[r,a]of[[-.07,.22],[.07,.27]])e.add(dt(.006,.006,a,bn(),r,a/2-.02,0),Le(.1,a*.55,.012,ie("#fff7ea",.9),r+.01,a*.55,.01));return e.position.y=.42,n.add(e,Le(.07,.24,.36,bn(),-.26,.12,0),Le(.07,.24,.36,bn(),.26,.12,0),Le(.62,.05,.12,bn(),0,.05,0)),n}],candle:["Chandelier de r\xE9serve",()=>{let n=new Ge;n.add(Hn([[0,0],[.22,0],[.2,.05],[.06,.1],[.04,.25],[.08,.3],[.035,.36],[.03,.55],[0,.55]],ht()));for(let e of[-.27,0,.27]){let t=e?.62:.72;e?n.add(fr([Ft(0,.45,0),Ft(e*.6,.4,0),Ft(e,.5,0),Ft(e,.58,0)],.018,ht())):n.add(dt(.02,.02,.2,ht(),0,.6,0));let i=Bn(.032,pr("#ffd36b"),e,t+.27,0);i.scale.y=1.8,n.add(dt(.065,.03,.05,ht(),e,t,0),dt(.034,.034,.2,Bp(),e,t+.11,0),i)}return n}],column:["Antiquit\xE9 fra\xEEchement cass\xE9e",()=>{let n=new Ge,e=ie("#e4dccb",.7),t=new Jt,i=16;for(let o=0;o<=i*6;o++){let l=o/(i*6)*6.283,c=.17-.016*Math.abs(Math.sin(l*i/2));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}let s=new un(t,{depth:.62,bevelEnabled:!1});s.rotateX(-1.571);let r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.5&&r.setY(o,r.getY(o)+r.getX(o)*.9);s.computeVertexNormals(),n.add(Le(.5,.08,.5,e,0,.04,0),dt(.2,.23,.07,e,0,.11,0),Y(s,e,0,.14,0));let a=Y(new er(.09),e,.24,.12,.22);return n.add(a),n}],amphora:["Amphore, vid\xE9e depuis",()=>{let n=new Ge,e=ie("#c4643a",.6),t=ie("#231a1a",.5);n.add(Hn([[0,0],[.12,0],[.1,.05],[.25,.34],[.27,.52],[.2,.68],[.09,.78],[.08,.94],[.14,.99],[.12,1]],e),Hn([[.258,.42],[.276,.5],[.27,.56]],t),Hn([[.15,.12],[.18,.17]],t));for(let i of[-1,1])n.add(fr([Ft(i*.08,.92,0),Ft(i*.25,.93,0),Ft(i*.29,.8,0),Ft(i*.2,.68,0)],.024,t));return n}],vase:["Porcelaine (ne pas \xE9ternuer)",()=>{let n=Bt(512,512),e=n.getContext("2d");e.fillStyle="#f6f5ee",e.fillRect(0,0,512,512),e.strokeStyle="#24449a",e.lineWidth=7;for(let i=0;i<4;i++){let s=64+i*128;e.beginPath(),e.moveTo(s,400),e.bezierCurveTo(s-50,320,s+60,260,s,150),e.stroke();for(let r=0;r<6;r++)e.fillStyle="#24449a",e.beginPath(),e.ellipse(s+(r%2?26:-24),360-r*34,20,9,r%2?-.6:.6,0,7),e.fill()}for(let i of[60,90,440,470])e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke();let t=new Ge;return t.add(Hn([[0,0],[.14,0],[.16,.04],[.28,.3],[.3,.5],[.22,.7],[.09,.8],[.08,.92],[.13,.98]],new ni({map:Ut(n),roughness:.15,clearcoat:1})),dt(.2,.24,.06,bn("#2b1712"),0,-.03,0)),t}],lantern:["Lanterne aux mille angles",()=>{let n=new Ge,e=new Jr(.28,1),t=new Ua(new Yr(e),new Xr({color:"#7a5a1c"})),i=Y(e,new Dt({color:"#1f9a95",emissive:"#26c0b0",emissiveIntensity:.55,flatShading:!0,roughness:.3}),0,.5,0);return t.position.y=.5,t.scale.setScalar(1.01),n.add(i,t,Y(new gn(.12,.16,8),ht(),0,.83,0),Y(new nn(.05,.012,8,20),ht(),0,.95,0),dt(.1,.2,.18,ht(),0,.12,0)),n}],drum:["Tambour diplomatique",()=>{let n=new Ge,e=bn("#7a3f1f"),t=ie("#efe0bf",.8);n.add(Hn([[0,0],[.18,0],[.13,.3],[.27,.75],[0,.75]],e),dt(.285,.285,.05,t,0,.76,0));for(let i=0;i<14;i++){let s=i/14*6.283,r=s+.224;n.add(fr([Ft(Math.cos(s)*.28,.74,Math.sin(s)*.28),Ft(Math.cos(r)*.15,.3,Math.sin(r)*.15)],.008,t,4))}return n}],canoe:["Souvenir d\u2019un long voyage",()=>{let n=new Ge,e=ie("#7d3f22",.6),t=new an(.5,40,16,0,6.3,1.571,1.571),i=t.attributes.position;for(let a=0;a<i.count;a++){let o=i.getX(a);i.setXYZ(a,o,i.getY(a)*.34+Math.pow(Math.abs(o)*2,3)*.16,i.getZ(a)*.28)}t.computeVertexNormals(),n.add(Y(t,ie("#7d3f22",.6,{side:2}),0,.42,0));let s=dt(.012,.012,.75,bn("#c39a63"),.05,.45,0);s.rotation.z=1.1;let r=Bn(.07,bn("#c39a63"),.38,.62,0);return r.scale.set(1.3,.8,.25),r.rotation.z=.47,n.add(s,r,Le(.05,.22,.2,e,-.2,.14,0),Le(.05,.22,.2,e,.2,.14,0),Le(.6,.04,.24,e,0,.02,0)),n}],form:["Silhouette en attente",n=>{let e=new Ge;e.add(dt(.18,.2,.04,bn(),0,.02,0),dt(.018,.018,.32,ht(),0,.18,0),Hn([[0,.3],[.17,.3],[.21,.42],[.13,.62],[.19,.82],[.17,.92],[.06,.98],[.055,1.05],[0,1.06]],ie(n,.75)),Bn(.035,ht(),0,1.09,0));let t=fr([Ft(-.12,.98,.14),Ft(0,.72,.2),Ft(.13,.6,.12)],.012,ie("#f6e14a",.6));return e.add(t),e}],bubble:["Pens\xE9e en l\u2019air",n=>{let e=new Jt;e.absellipse(0,.2,.42,.29,-1.2,4.2,!1),e.lineTo(-.3,-.28);let t=new Ge,i=new un(e,{depth:.09,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,curveSegments:40});t.add(Y(i,ie("#fffdf6",.5),0,.6,0));for(let s of[-.16,0,.16])t.add(Bn(.05,ie("#1a1720",.4),s,.8,.12));return t.add(dt(.012,.012,.42,ht(),-.05,.32,.02),dt(.14,.17,.05,ie(n,.5),-.05,.1,0)),t}],reel:["Bobine de cin\xE9ma",()=>{let n=new Ge,e=ie("#b9bdc4",.28,{metalness:.95}),t=new Jt;t.absarc(0,0,.4,0,6.283);for(let r=0;r<5;r++){let a=r*1.2566,o=new $n;o.absarc(Math.cos(a)*.23,Math.sin(a)*.23,.095,0,6.283,!0),t.holes.push(o)}let i=new un(t,{depth:.02,bevelEnabled:!1,curveSegments:40});n.add(Y(i,e,0,.46,.08),Y(i,e,0,.46,-.1));let s=dt(.3,.3,.15,$i(),0,.46,0);return s.rotation.x=1.571,n.add(s,fr([Ft(.3,.46,0),Ft(.4,.2,.02),Ft(.32,.03,.12),Ft(.1,.03,.24),Ft(-.2,.05,.26)],.02,$i()),Le(.3,.05,.3,bn(),0,.02,0)),n}],gramo:["Pavillon \xE0 bruit",()=>{let n=new Ge,e=Hn([[.03,0],[.04,.2],[.09,.4],[.2,.55],[.38,.64],[.4,.645]],ie("#d09a35",.25,{metalness:.9,side:2}));return e.position.set(-.05,.34,-.12),e.rotation.set(.75,0,.12),n.add(Le(.5,.2,.44,bn("#6b3a1e"),0,.1,0),dt(.2,.2,.02,$i(),0,.215,0),e,dt(.02,.02,.2,ht(),-.05,.3,-.12)),n}],neon:["N\xE9on, \xE0 brancher soi-m\xEAme",()=>{let n=new Ge;return n.add(Y(new nn(.3,.026,12,60),pr("#ff9a4d"),0,.62,0),Y(new nn(.17,.022,12,50),pr("#8fe3ff"),.06,.6,.05),dt(.012,.012,.3,$i(),0,.2,0),Le(.42,.1,.24,ie("#ececec",.4),0,.05,0),fr([Ft(.2,.05,.1),Ft(.34,.02,.2),Ft(.28,.02,.3),Ft(.05,.02,.28)],.01,$i())),n}],stack:["Manifeste en \xE9quilibre",()=>{let n=new Ge;n.add(Le(.4,.06,.4,ie("#17151a",.5),0,.03,0),Le(.26,.26,.26,ie("#1f4fa8",.5),0,.19,0));let e=Y(new gn(.18,.32,4),ie("#d8301f",.5),0,.48,0);e.rotation.y=.785,n.add(e,Bn(.13,ie("#f0b429",.4),0,.75,0));let t=Le(.72,.035,.05,ie("#17151a",.4),0,.9,0);return t.rotation.z=.2,n.add(t,Bn(.05,ie("#d8301f",.4),.34,1,0),Le(.09,.09,.09,ie("#fbf6ea",.5),-.33,.87,0)),n}],egg:["\u0152uf conceptuel",()=>{let n=new Ge,e=Hn([[0,0],[.14,.04],[.22,.18],[.2,.36],[.11,.52],[0,.58]],ie("#fbf4e4",.4));return e.position.y=.3,e.rotation.z=.16,n.add(Le(.42,.28,.42,ie("#ffffff",.6),0,.14,0),e),n}],spray:["Bombe, usage urbain",n=>{let e=new Ge;e.add(dt(.16,.16,.6,ie(n,.35),0,.3,0),Hn([[.16,.6],[.14,.67],[.07,.7],[.06,.74]],ie("#c9ccd0",.25,{metalness:.95})),dt(.05,.05,.09,ie("#fffdf6",.5),0,.78,0));for(let t=0;t<9;t++)e.add(Bn(.02+.016*(t%3),ie(n,.4),.16+t*.034,.8+Math.sin(t*2.1)*.05*(t/5),.02*(t%3)));return e}],tower:["Tour, permis en cours",()=>{let n=new Ge,e=ie("#a5a7a3",.85);for(let t=0;t<6;t++){let i=Le(.42-t*.05,.13,.42-t*.05,e,0,.09+t*.16,0);i.rotation.y=t*.24,n.add(i,dt(.08,.08,.05,ie("#d9c79a",.6),0,.17+t*.16,0))}return n}],globe:["Le monde, version d\u2019\xE9poque",()=>{let n=new En(512,256,"gl","#e2cf9f");n.fill(["#e2cf9f","#d8c18a","#ead9b0"],{len:60,w:16,o:{j:8}});for(let s=0;s<15;s++){let r=n.R()*512,a=50+n.R()*156;for(let o=0;o<22;o++)n.dab(r+(n.R()-.5)*92,a+(n.R()-.5)*54,30,14,n.R()*3,["#8a5a34","#a87440","#6f7a45"][s%3],{j:12})}let e=new Ge,t=Bn(.3,new Dt({map:Ut(n.c),roughness:.45}),0,.56,0);t.rotation.z=-.4;let i=Y(new nn(.35,.014,8,60,4.2),ht(),0,.56,0);return i.rotation.z=-2.4,e.add(t,i,Hn([[0,0],[.2,0],[.18,.04],[.04,.08],[.03,.22],[0,.22]],bn())),e}],lamp:["Projecteur sur soi-m\xEAme",n=>{let e=new Ge,t=new Ge,i=dt(.17,.12,.34,$i());i.rotation.x=1.571;let s=dt(.15,.15,.02,pr("#fff0b8"),0,0,.175);s.rotation.x=1.571,t.add(i,s,Le(.4,.03,.05,ht(),0,0,0)),t.position.set(0,.75,0),t.rotation.x=.2,e.add(t);for(let r of[-.2,.2])e.add(dt(.012,.012,.2,ht(),r,.66,0));return e.add(Le(.42,.02,.04,ht(),0,.56,0),dt(.02,.02,.55,$i(),0,.29,0),dt(.18,.2,.04,$i(),0,.02,0)),e}]};for(let n in Us)zu[n]=[n,Us[n]];var Wv=Object.keys(zu);var Xv=(n,e)=>{let t=Bt(560,250),i=t.getContext("2d");i.fillStyle="#e6cf9c",i.beginPath(),i.moveTo(60,8),i.lineTo(552,8),i.lineTo(552,242),i.lineTo(60,242),i.lineTo(8,180),i.lineTo(8,70),i.closePath(),i.fill(),i.strokeStyle="#8a5f2a",i.lineWidth=6,i.stroke(),i.fillStyle="#5a3a1a",i.beginPath(),i.arc(50,125,15,0,7),i.fill(),i.fillStyle="#2a1712",i.textAlign="center",i.textBaseline="middle";let s=[n],r=n.length/2;if(n.length>14){let l=[...n.matchAll(/ /g)].map(c=>c.index).sort((c,h)=>Math.abs(c-r)-Math.abs(h-r))[0];l&&(s=[n.slice(0,l),n.slice(l+1)])}let a=86;do i.font=`italic 600 ${a-=2}px Fraunces`;while(Math.max(...s.map(l=>i.measureText(l).width))>440);return s.forEach((l,c)=>i.fillText(l,308,125+(c-(s.length-1)/2)*a*1.12)),Y(new nt(e,e*250/560),new Dt({map:Ut(t),transparent:!0,alphaTest:.4,roughness:.9,side:2}))},vo=(n,e,t)=>{for(let i of[n.map,n.bumpMap])i&&(i.wrapS=i.wrapT=Un,i.repeat.set(e,t));return n};function Bc(n=["#176f7d","#1b3f8c","#f1e6cb","#d39a2f","#0f5a4a"]){let t=Bt(512,512),i=Bt(256*2,256*2),s=Cn("zel");for(let[r,a]of[[t.getContext("2d"),1],[i.getContext("2d"),0]]){r.fillStyle=a?"#d9ccb0":"#303030",r.fillRect(0,0,256*2,256*2);let o=c=>a?rn(n[c],s()<.5?"#000000":"#ffffff",s()*.2):"#c0c0c0",l=(c,h,d,f)=>{r.fillStyle=o(f),r.beginPath();for(let p=0;p<16;p++){let _=p*Math.PI/8,x=p%2?d*.765:d;r.lineTo(c+Math.cos(_)*x,h+Math.sin(_)*x)}r.fill()};for(let c=-1;c<3;c++)for(let h=-1;h<3;h++){let d=h*256+128,f=c*256+256/2;for(let x=0;x<4;x++){let g=x*Math.PI/2;r.save(),r.translate(d+Math.cos(g)*256/2,f+Math.sin(g)*256/2),r.rotate(g+Math.PI/4),r.fillStyle=o(3),r.fillRect(-19,-19,38,38),r.restore()}r.save(),r.translate(d+256/2,f+256/2),r.fillStyle=o(1),r.beginPath();let p=58,_=22;[[-_,-p],[_,-p],[_,-_],[p,-_],[p,_],[_,_],[_,p],[-_,p],[-_,_],[-p,_],[-p,-_],[-_,-_]].forEach(x=>r.lineTo(...x)),r.fill(),r.restore(),l(d,f,108,0),l(d,f,80,2),l(d,f,66,4),l(d,f,34,3)}}return new ni({map:Ut(t),bumpMap:Ut(i,0),bumpScale:2,roughness:.24,clearcoat:.6})}function qv(n,e,t=768,i=512){let s=new En(t,i,n,e[0]),r=s.x,a=s.R,o=[[0,e[1]],[16,e[2]],[26,e[3]],[66,e[2]],[76,e[0]]];for(let[c,h]of o)r.fillStyle=h,r.fillRect(c,c,t-2*c,i-2*c);let l=(c,h,d,f,p=1)=>{r.fillStyle=f,r.beginPath(),r.moveTo(c,h-d*p),r.lineTo(c+d,h),r.lineTo(c,h+d*p),r.lineTo(c-d,h),r.fill()};for(let c=46;c<t-20;c+=34)for(let h of[46,i-46])l(c,h,14,e[(c/34|0)%2?2:4]),l(c,h,6,e[1]);for(let c=80;c<i-60;c+=34)for(let h of[46,t-46])l(h,c,14,e[(c/34|0)%2?2:4]),l(h,c,6,e[1]);for(let c=0;c<5;c++)for(let h=0;h<9;h++){let d=112+h*(t-224)/8,f=108+c*(i-216)/4;l(d,f,20,e[(h+c)%2?3:4]),l(d,f,10,e[2])}for(let[c,h]of[[170,e[1]],[146,e[2]],[132,e[3]],[92,e[4]],[70,e[2]],[52,e[0]],[26,e[2]]])l(t/2,i/2,c,h,.95);for(let c=0;c<i;c+=2.5)r.globalAlpha=.1+a()*.1,r.fillStyle=a()<.5?"#000":"#fff",r.fillRect(0,c,t,1.2),s.y.fillStyle=`rgb(${[0,0,0].map(()=>90+c%5*22+a()*30|0)})`,s.y.fillRect(0,c,t,2.5);for(let c=0;c<9e3;c++)r.globalAlpha=.16,r.fillStyle=a()<.5?"#1a0a08":"#fff3d8",r.fillRect(a()*t,a()*i,2,3);return r.globalAlpha=1,s.mat({bump:3,rough:.98,x:{side:2}})}var Yv=[["#8f1f24","#1a2350","#f0dfb8","#1f3f6e","#d2902f"],["#1d3a66","#5a1218","#ecd9ae","#a5342a","#cf9b3a"],["#b8461f","#2a1a1a","#f1e1bd","#1f5f58","#7c1c2a"],["#4a1730","#d2902f","#efdcb4","#22556a","#b3402a"]];async function zp(n,e,t){let i=new en;i.environment=e,i.environmentIntensity=.2,i.background=new He("#14090c"),i.fog=new Hr("#2a1010",11,24);let s=t?Wv.map(le=>({k:le,x:null,c:"#c98f3a"})):n.v.map(le=>({k:le.o.ob[0],nom:le.o.ob[1],x:le,c:(n.pig.find(Be=>Be.t==le.o.g[0])||{c:"#9a7fb0"}).c})),r=s.length,a=()=>Bc(),o=vo(Ti("#7a1f20","lo",10).mat({bump:2,rough:.92}),2,2),l=new En(512,512,"ceder","#5a3018");l.fill(["#5a3018","#6c3c20","#48250f"],{len:200,w:14,ang:()=>1.571,o:{j:9}});let c=l.mat({bump:1.5,rough:.5}),h=1.3,d=2.75,f=-.42,p=-1.35,_=Math.cos(f)*h,x=d+Math.sin(f)*h,g=new Jt;g.moveTo(-11,0),g.lineTo(-_+.12,0),g.lineTo(-_+.12,x),g.absarc(0,d,h,Math.PI-f,f,!0),g.lineTo(_-.12,0),g.lineTo(11,0),g.lineTo(11,9.5),g.lineTo(-11,9.5);let m=new un(g,{depth:.35,bevelEnabled:!1,curveSegments:60}),y=m.attributes.uv;for(let le=0;le<y.count;le++)y.setXY(le,y.getX(le)*.35,y.getY(le)*.35);i.add(Y(m,o,0,0,p));let M=21,b=ie("#ecdcb6",.75),S=ie("#a02a22",.7);for(let le=0;le<M;le++){let Be=f+(Math.PI-2*f)*le/M,U=f+(Math.PI-2*f)*(le+1)/M-.012,yt=new Jt;yt.absarc(0,d,h-.02,Be,U,!1),yt.absarc(0,d,h+.42,U,Be,!0),i.add(Y(new un(yt,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.01,bevelSegments:1,curveSegments:6}),le%2?b:S,0,0,p+.35))}let T=Y(new nn(h+.47,.035,10,80,Math.PI-2*f),ht(),0,d,p+.42);T.rotation.z=f,i.add(T);let u=vo(a(),20.6,1.55);for(let le of[-1,1]){let Be=Y(new nt(10,1.75),u,le*(_+5.2),.875,p+.36);i.add(Be,Le(10,.07,.06,ht(),le*(_+5.2),1.78,p+.38));for(let U of[0,.24]){let yt=le*(_+.06+U);i.add(dt(.065,.07,1.75,ie("#e9ddc4",.35),yt,.98,p+.5),dt(.1,.11,.1,ht(),yt,.12,p+.5),dt(.13,.075,.22,ht(),yt,1.95,p+.5),Le(.27,.08,.27,b,yt,2.1,p+.5))}}i.add(Le(1.05,.12,.4,b,-(_+.2),2.2,p+.45),Le(1.05,.12,.4,b,_+.2,2.2,p+.45));let v=vo(Bc(["#a5342a","#17324f","#e8c878","#17324f","#1f6a63"]),24,.95);i.add(Y(new nt(22,.85),v,0,5.08,p+.37),Le(22,.07,.1,ht(),0,4.63,p+.4),Le(22,.07,.1,ht(),0,5.53,p+.4));for(let le=-14;le<=14;le++)i.add(Le(.16,.2,7,c,le*.72,6.15,1.6),Le(.05,.05,7,ht(),le*.72,6.03,1.6));i.add(Le(22,.1,7,ie("#1d3a4a",.8),0,6.3,1.6));let E=vo(Bc(["#1b3f8c","#176f7d","#f1e6cb","#d39a2f","#7c1c2a"]),6,5);i.add(Y(new nt(6,5.2),E,0,2.6,-3.6),Y(new nt(6,3),ie("#3a1512",.95),0,0,-2.5));let w=1.5,I=1.5,N=2.95,P=-3.5,L=Bt(256,256),O=L.getContext("2d"),H=O.createLinearGradient(0,0,0,256);H.addColorStop(0,"#ffd98a"),H.addColorStop(1,"#ff9a4a"),O.fillStyle=H,O.fillRect(0,0,256,256),["#d8301f","#1f8fb0","#f2b41f","#2f9d6b","#7a34c0"].forEach((le,Be)=>{for(let U=0;U<5;U++)O.fillStyle=le,O.globalAlpha=.78,O.beginPath(),O.arc(26+(Be+U)%5*51,26+U*51,19,0,7),O.fill()}),i.add(Y(new nt(w,I),new wn({map:Ut(L),toneMapped:!1}),0,N,P,0));for(let le=0;le<=10;le++)i.add(Le(.035,I,.04,c,-w/2+le*w/10,N,P+.05),Le(w,.035,.04,c,0,N-I/2+le*I/10,P+.07));i.add(Le(w+.25,.13,.12,c,0,N+I/2+.04,P+.05),Le(w+.25,.13,.12,c,0,N-I/2-.04,P+.05),Le(.13,I,.12,c,-w/2-.06,N,P+.05),Le(.13,I,.12,c,w/2+.06,N,P+.05));let k=[[3.9,.3,1.1,1.25],[3.45,.86,1,.2],[2.5,1.42,.95,-.78]],F=[];for(let le=0;le<4;le++)F.push(qv("r"+le,Yv[le])),await vn();let z=await Promise.all(s.map(le=>le.x?us(le.x.o):null));k.forEach(([le,Be,U,yt],Qe)=>{i.add(Le(le-.12,Be,U-.05,c,0,Be/2,yt));let wt=Y(new nt(le,U,1,1),F[Qe],0,Be+.012,yt);wt.rotation.x=-1.571;let _e=Y(new nt(le,Math.min(.66,Be+0)),F[(Qe+1)%4],0,Be-Math.min(.66,Be)/2+.012,yt+U/2+.012);i.add(wt,_e);let ft=ie("#ecd9ae",.95);for(let Fe=0;Fe<44;Fe++)i.add(dt(.007,.004,.09,ft,-le/2+.04+Fe*(le-.08)/43,Math.max(.045,Be-.66-.03),yt+U/2+.02,5))});let V=Y(new nt(24,9),vo(Bc(["#7a3b2a","#2b1a18","#c9a877","#2b1a18","#8d4a30"]),18,7),0,0,1.5);V.rotation.x=-1.571,i.add(V);let W=Y(new nt(3.6,2.3),F[3],-.35,.012,3.3);W.rotation.set(-1.571,0,.12),i.add(W);let J=(le,Be,U,yt,Qe,wt=1)=>{let _e=new an(.34,28,20),ft=_e.attributes.position;for(let Ze=0;Ze<ft.count;Ze++){let R=ft.getX(Ze)/.34,A=ft.getY(Ze)/.34,q=oe=>Math.sign(oe)*Math.pow(Math.abs(oe),.5);ft.setXYZ(Ze,q(R)*.32,q(A)*.27,ft.getZ(Ze)*.55)}_e.computeVertexNormals();let Fe=Y(_e,ie(yt,.85),le,Be,U);Fe.rotation.set(-.3,Qe,Qe*.5),Fe.scale.setScalar(wt),i.add(Fe);for(let[Ze,R]of[[1,1],[-1,1]]){let A=Bn(.035,ht(),0,0,0);A.position.set(Ze*.3,R*.25,0),Fe.add(A)}};J(-2.15,.35,.9,"#a5342a",.4,1.1),J(-2.2,.8,.65,"#d2902f",.7),J(2.15,.35,.85,"#1f5f7a",-.4,1.1),J(2.2,.82,.6,"#7c1c4a",-.6);let ae=[];[[-1.72,4.1,.7,.95,"#ffb13d"],[1.78,3.75,.6,1,"#ff5a3a"],[1.18,4.75,.1,.6,"#ffd36b"],[-.95,3.55,-2.3,.5,"#35c7c0"],[.98,3.25,-2.3,.5,"#7fb0ff"]].forEach(([le,Be,U,yt,Qe],wt)=>{let _e=new Ge,ft=new Ge;_e.position.set(le,6.1,U);let Fe=6.1-Be;_e.add(dt(.009,.009,Fe,ht(),0,-Fe/2,0,6),ft),ft.position.y=-Fe-.3*yt,ft.scale.setScalar(yt);let Ze=new Jr(.24,1),R=Y(Ze,new Dt({color:Qe,emissive:Qe,emissiveIntensity:1.5,flatShading:!0,roughness:.3}),0,0,0,0);ft.add(R);let A=new Yr(Ze),q=A.attributes.position;for(let re=0;re<q.count;re+=2){let be=Ft().fromBufferAttribute(q,re),Me=Ft().fromBufferAttribute(q,re+1),Q=dt(.009,.009,be.distanceTo(Me),ht(),0,0,0,5);Q.position.copy(be).add(Me).multiplyScalar(.505),Q.quaternion.setFromUnitVectors(Ft(0,1,0),Me.clone().sub(be).normalize()),Q.castShadow=!1,ft.add(Q)}ft.add(Y(new gn(.15,.2,10),ht(),0,.31,0,0),dt(.05,.09,.06,ht(),0,-.25,0),Bn(.035,ht(),0,-.31,0));let oe=new hi(Qe,wt<3?8:5,5.5,1.5);oe.position.set(0,-.35,.25),ft.add(oe),i.add(_e),ae.push(_e)});let X=[],he=[],te=t?10:r<=6?[Math.ceil(r/3),Math.ceil((r-Math.ceil(r/3))/2),0]:[Math.ceil(r*.38),Math.ceil(r*.35),0],ye=t?[10,9,r-19]:[te[0],te[1],r-te[0]-te[1]],ce=0;ye.forEach((le,Be)=>{let[U,yt,Qe,wt]=k[Be],_e=(U-.35)/Math.max(le,Be==2?1:2);for(let ft=0;ft<le;ft++){let Fe=s[ce],Ze=ce++,R=ur(Fe.c),A=zu[Fe.k][1](R),q=new Ge,oe=new Ge,re=le<3?[2.45,.98,1.5][Be]:Math.min((U-.8)/(le-1),1.3),be=(ft-(le-1)/2)*re+(le>2&&!t?[-.12,.2,-.1][Be]*re:0);A.updateMatrixWorld(!0);let Me=new Yn().setFromObject(A),Q=Me.getSize(Ft()),se=Be==2?1:.95,Te=Math.min(se/Q.y,Math.min(_e,1.5)*.8/Q.x,1.05/Q.z);A.position.set(-(Me.min.x+Me.max.x)/2*Te,-Me.min.y*Te,-(Me.min.z+Me.max.z)/2*Te),A.scale.setScalar(Te),q.add(A);let ke=yt+.02,D=Math.min(.34,_e*.36);oe.position.set(be,ke,wt-.06+(ft%2?.08:-.04));let ee=dt(D,D*1.08,.09,c,0,.045,0,8);if(oe.add(ee,dt(D*1.03,D*1.03,.02,ht(),0,.1,0,8)),q.position.y=.11,oe.add(q),he.push(q),z[Ze]){let Ee=Yi(Fe.x.o),Ie=Math.min(.62,_e*.6),st=Ie*Math.sqrt(Ee)*.9,de=Ie/Math.sqrt(Ee)*.9,gt=Is(z[Ze],st,de,"or"),Xe=ft%2?1:-1;gt.position.set(Xe*D*.95,de/2+.1,-.36),gt.rotation.set(-.12,-Xe*.16,0),oe.add(gt),q.position.x=ee.position.x=-Xe*D*.35}let fe=Math.min(.74,_e*.72),ve=Xv(Fe.nom||Fe.k,fe);ve.position.set(ft%2?.05:-.05,0,Qe/2+.1-(wt-.06-wt)),ve.position.z=Qe/2-(oe.position.z-wt)+.05,ve.position.y=-.1,ve.rotation.z=(ft%2?1:-1)*.07,oe.add(ve),oe.userData={x:Fe.x,cap:(Fe.nom||Fe.k)+". "+(Fe.x?"Rapport\xE9 de \xAB "+n.short(Fe.x.o.t)+" \xBB.":""),w:Math.max(.9,Math.min(_e,1.3)),h:1.05},i.add(oe),X.push(oe)}});let De=130,je=new Float32Array(De*3),Ne=Cn("dust");for(let le=0;le<De;le++)je.set([(Ne()-.5)*4.4,.6+Ne()*4.4,-1+Ne()*4.5],le*3);let $e=new zt;$e.setAttribute("position",new Nn(je,3));let ct=new js($e,new bs({color:"#ffd79a",size:.022,transparent:!0,opacity:.65,depthWrite:!1,blending:ls}));i.add(ct),Kt(i,"#ffe0ae",215,[-2.2,5.4,7.6],[0,1,.4],.24,1),Kt(i,"#ff9a5a",34,[3.6,3.4,5],[.3,1.2,0],.6,1,0);let ne=new hi("#ffb866",16,6,1.4);ne.position.set(0,3,-2.6),i.add(ne,new sn("#c99a86","#2a0e1c",.62));let ue=null,pe=null,Se=0,ge=Ft(),We=Ft(),Pe=Ft(),Ve=Ft();return{s:i,pick:X,tap(le){return ue=!le||ue==le?null:le,ue&&(pe=this.z=ue),ue&&ue.userData.x},cam(le,Be,U,yt){if(Se+=((ue?1:0)-Se)*Math.min(1,yt*3),ge.set(U.x*1.9+Math.sin(Be*.3)*.4,2.9-U.y*.6,11.9-Math.min(1,Be*.17)),We.set(U.x*.3,1.95,-.4),pe){let Qe=pe.position;Pe.set(Qe.x+U.x*.5,Qe.y+.75,Qe.z+Math.max(pe.userData.w/.4,2.7)),Ve.set(Qe.x,Qe.y+.36,Qe.z),ge.lerp(Pe,Se),We.lerp(Ve,Se)}le.position.copy(ge),le.lookAt(We)},up(le){he.forEach((Be,U)=>{Be.rotation.y=Math.sin(le*.5+U*1.7)*.45}),ae.forEach((Be,U)=>{Be.rotation.z=Math.sin(le*.7+U*1.4)*.03,Be.rotation.x=Math.cos(le*.6+U)*.02}),ct.rotation.y=Math.sin(le*.05)*.2,ct.position.y=Math.sin(le*.2)*.1}}}var Fs=(...n)=>new B(...n),Gu="#d0261c",zc="#17151a",Gp="#efe4c9",$v="#c98b2e",Gc=(n,e,t,i,s,r,a="left")=>{n.font=`900 ${r}px Inter`;let o=Math.min(1,s/n.measureText(e).width);n.save(),n.translate(t,i),n.scale(o,1.12),n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,0,0),n.restore()};function Zv(n,e,t,i){let s=new Ge,r=n.distanceTo(e),a=Math.round(r/t/1.05),o=t*.075;for(let[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(Le(o*2,r,o*2,i,l*t/2,r/2,c*t/2));for(let l=0;l<=a;l++){let c=l*r/a;for(let h of[-1,1])s.add(Le(t,o*1.4,o*1.4,i,0,c,h*t/2));for(let h of[-1,1])s.add(Le(o*1.4,o*1.4,t,i,h*t/2,c,0));if(l<a){let h=Math.hypot(t,r/a),d=Math.atan2(t,r/a)*(l%2?1:-1);for(let f of[-1,1]){let p=Le(o*1.2,h,o*1.2,i,0,c+r/a/2,f*t/2);p.rotation.z=d,s.add(p)}}}return s.position.copy(n),s.quaternion.setFromUnitVectors(Fs(0,1,0),e.clone().sub(n).normalize()),s}function kp(n,e,t,i){let s=new Jt;for(let a=0;a<e*4;a++){let o=a/(e*4)*6.2832,l=a%4<2?n:n*.82;a?s.lineTo(Math.cos(o)*l,Math.sin(o)*l):s.moveTo(Math.cos(o)*l,Math.sin(o)*l)}let r=new $n;r.absarc(0,0,n*.34,0,6.2832,!0),s.holes.push(r);for(let a=0;a<5;a++){let o=a*1.2566,l=new $n;l.absarc(Math.cos(o)*n*.57,Math.sin(o)*n*.57,n*.13,0,6.2832,!0),s.holes.push(l)}return Y(new un(s,{depth:t,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,curveSegments:20}),i)}async function Vp(n,e){let t=new en;t.environment=e,t.environmentIntensity=.42,t.background=new He("#ddd0b2");let i=new En(1024,1024,"papier","#e6d9bb");i.fill(["#e6d9bb","#e2d4b4","#eadfc5"],{len:160,w:60,ang:()=>i.R()*3,n:240,o:{j:4,n:14}});for(let W=0;W<2600;W++)i.x.globalAlpha=.13,i.x.fillStyle=i.R()<.6?"#6b5535":"#fff",i.x.fillRect(i.R()*1024,i.R()*1024,1+i.R()*3,1);i.x.globalAlpha=1,t.add(Y(new nt(28,20),i.mat({bump:.6,rough:1}),0,2.5,-1.15)),await vn();let s=ie(Gu,.6),r=ie(zc,.55),a=ie(Gp,.75),o=ie($v,.6),l=ie("#8d8a83",.7),c=(W,J,ae,X,he,te,ye,ce)=>{let De=Le(W,J,ae,X,he,te,ye);return De.rotation.z=ce,t.add(De),De},h=[],d=Y(new At(1.42,1.42,.07,80).rotateX(1.571),s,.72,3.42,-.8);t.add(d),h.push(c(5.6,.2,.06,r,-.1,2.5,-.62,.93),c(3.4,.07,.05,s,-1.05,3.3,-.55,.93),c(1.5,.5,.06,a,1.35,1.55,-.72,.93),c(.62,.62,.07,r,-1.72,4.55,-.6,.3),c(1.5,.09,.05,o,1.5,4.75,-.5,-.64),c(.95,.05,.05,r,-1.35,1.95,-.6,-.64),c(.34,.34,.06,o,1.86,2.5,-.5,.3));let f=Fs(-.5,-.1,-.05),p=Fs(1.72,4.72,-.05);t.add(Zv(f,p,.24,r));let _=kp(.42,15,.12,s),x=kp(.3,11,.12,r);_.position.set(-.36,.26,.1),x.position.set(.18,-.02,.1),t.add(_,x);let g=Y(new At(.13,.13,.1,28).rotateX(1.571),s,1.72,4.72,.14);t.add(g);let m=new Ge;m.add(Y(new At(.42,.09,.85,40,1,!0),ie(Gu,.45,{side:2}),0,.42,0),Y(new nn(.42,.022,10,50).rotateX(1.571),r,0,.85,0),Y(new At(.09,.09,.14,20),r,0,-.05,0)),m.position.set(-1.72,2.55,.2),m.rotation.z=-.62,t.add(m);let y=[];for(let W=0;W<3;W++){let J=Y(new nn(.42+W*.2,.022,8,40,1.15),W==1?s:r,-1.72,2.55,.2);J.rotation.z=.95-.575,J.scale.setScalar(1.9),y.push(J),t.add(J)}let M=n.wants.length,b=(W,J,ae,X,he)=>{t.add(Le(.36,J,.36,ae,W,-.12+J/2,.55));let te=Bt(300,260),ye=te.getContext("2d");ye.fillStyle=zc,Gc(ye,String(X),150,150,280,170,"center"),Gc(ye,he,150,235,280,58,"center"),t.add(Y(new nt(.62,.54),new wn({map:Ut(te),transparent:!0}),W,J+.2,.6,0))};b(-1.62,.62+Math.min(4,M)*.13,s,M,"PR\xC9VU"),b(-1.12,.05,r,0,"R\xC9ALIS\xC9");let S=n.wants.filter(W=>W.k>=0).slice(0,3),T=n.wants.filter(W=>W.k<0).slice(0,3),u=[],v=[],E=async(W,J)=>{let ae=W.o,X=Math.max(.62,Math.min(1.5,Yi(ae))),he=await us(ae),te=560,ye=Math.round(te/X),ce=ye+150,De=Bt(te,ce),je=De.getContext("2d"),Ne=W.k>=0,$e=he.image;je.fillStyle=Ne?Gp:"#b9b2a2",je.fillRect(0,0,te,ce);let ct=Math.max((te-28)/$e.width,(ye-14)/$e.height),ne=(te-28)/ct,ue=(ye-14)/ct;if(je.filter=Ne?"none":"grayscale(1) contrast(.8)",je.drawImage($e,($e.width-ne)/2,($e.height-ue)/2,ne,ue,14,14,te-28,ye-14),je.filter="none",!Ne){let We=je.getImageData(14,14,te-28,ye-14),Pe=We.data;for(let Ve=0;Ve<Pe.length;Ve+=4){let le=.3*Pe[Ve]+.59*Pe[Ve+1]+.11*Pe[Ve+2];Pe[Ve]=Pe[Ve+1]=Pe[Ve+2]=le*.8+40}je.putImageData(We,14,14)}je.fillStyle=Ne?Gu:zc,je.fillRect(0,ce-76,te,76),je.fillStyle=zc,Gc(je,n.short(ae.t).toUpperCase(),16,ye+48,te-32,44),je.fillStyle="#fff8e6",Gc(je,Ne?W.k?"ENCORE "+W.k+(W.k>1?" JOURS":" JOUR"):"DERNIER JOUR":"TROP TARD",te/2,ce-18,te-40,56,"center");let pe=J*Math.sqrt(te/ce),Se=pe*ce/te,ge=new Ge;if(ge.add(Y(new Yt(pe,Se,.05),[r,r,r,r,new Dt({map:Ut(De),roughness:.7}),r])),!Ne)for(let We of[-1,1]){let Pe=Le(Math.hypot(pe,Se)*.92,.05,.03,s,0,.06,.045);Pe.rotation.z=We*Math.atan2(Se,pe),ge.add(Pe)}return ge.userData={x:{o:ae},w:pe,h:Se,cap:n.short(ae.t)+", "+ae.l.split(/ – | \(/)[0].trim()+". "+(Ne?"Jusqu\u2019au "+n.day(ae.b)+".":"Ferm\xE9e le "+n.day(ae.b)+".")},u.push(ge),ge},w=[[1.5,S.length>1?.86:1.4],[.62,.3],[.1,.4]],I=S.length>1?1.22:1.62;for(let W=0;W<S.length;W++){let J=await E(S[W],I-W*.12),[ae,X]=S.length==1?[1.1,1.1]:w[W],he=f.y+(ae-f.x)*(p.y-f.y)/(p.x-f.x),te=new Ge;te.position.set(ae,he,.32+W*.12);let ye=W==0?X:X-.22;te.add(Y(new At(.012,.012,ye,6),r,0,-ye/2,0),Y(new nn(.055,.016,8,20),s,0,-ye-.03,0)),J.position.y=-ye-.08-J.userData.h/2,te.add(J),te.userData.i=W,t.add(te),v.push(te),await vn()}for(let W=0;W<T.length;W++){let J=await E(T[W],1),ae=[1.66,.86,1.25][W],X=[-.2,.14,.5][W];J.position.set(ae,.12+(W==2?.4:0),.62+W*.1),J.rotation.set(-.12,-.1,X),t.add(J),await vn()}let N=new As("#fff4e0",2.7);N.position.set(-4,8,7.5),N.castShadow=!0,N.shadow.mapSize.set(1536,1536),Object.assign(N.shadow.camera,{left:-5,right:5,top:6,bottom:-5,near:.5,far:24}),N.shadow.bias=-8e-4,N.shadow.normalBias=.02,N.shadow.radius=4,N.target.position.set(0,2,0),t.add(N,N.target,new sn("#ffffff","#d8b98a",1.15));let P=null,L=null,O=0,H=Fs(),k=Fs(),F=Fs(),z=Fs(),V=Fs();return{s:t,pick:u,tap(W){return P=!W||P==W?null:W,P&&(L=P),P&&P.userData.x},cam(W,J,ae,X){O+=((P?1:0)-O)*Math.min(1,X*3.2),H.set(ae.x*3+Math.sin(J*.32)*.7,2-ae.y*.8,11.7-Math.min(.8,J*.16)),k.set(0,1.82,0),L&&(L.getWorldPosition(V),F.set(V.x+ae.x*.5,V.y,V.z+Math.max(L.userData.w/.36,L.userData.h/.5)),z.copy(V),H.lerp(F,O),k.lerp(z,O)),W.position.copy(H),W.lookAt(k)},up(W){_.rotation.z=W*.35,x.rotation.z=-W*.55,g.rotation.z=-W,v.forEach((J,ae)=>{J.rotation.z=Math.sin(W*1.1+ae*1.8)*.045,J.children[2].rotation.y=Math.sin(W*.6+ae)*.16,J.position.y+=0}),y.forEach((J,ae)=>{let X=(W*.6+ae/3)%1;J.scale.setScalar(1.7+X*.9),J.visible=X<.86}),h.forEach((J,ae)=>{J.position.z+=Math.sin(W*.7+ae)*4e-4})}}}var Zi=800,Ji=1320,qt="#2b1822",Rn="#d9a53a",kc=6.2832,Hp=n=>{if(!n)return"0";let e="";for(let[t,i]of[[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])for(;n>=t;)e+=i,n-=t;return e},Os=class{constructor(){this.c=Bt(Zi,Ji),this.x=this.c.getContext("2d"),this.x.lineJoin=this.x.lineCap="round"}f(e,t,i=7,s=qt){let r=this.x;return r.beginPath(),t(r),e&&(r.fillStyle=e,r.fill()),i&&(r.strokeStyle=s,r.lineWidth=i,r.stroke()),this}c1(e,t,i,s,r=7,a){return this.f(s,o=>o.arc(e,t,i,0,7),r,a)}el(e,t,i,s,r,a=7,o=0){return this.f(r,l=>l.ellipse(e,t,i,s,o,0,7),a)}l(e,t=qt,i=7){return this.f(null,s=>{s.moveTo(...e[0]);for(let r=1;r+1<e.length;r+=2)s.quadraticCurveTo(...e[r],...e[r+1])},i,t)}},Jv=(n,e)=>{let t=n.x.createLinearGradient(0,150,0,1130);return e.forEach(i=>t.addColorStop(...i)),t},Wp=(n,e,t,i,s,r=1)=>{let a=[[e,1180],[e+t*150*r,1040],[e+t*40*r,900],[e-t*60*r,780],[e+t*30*r,660]];n.l(a,qt,20).l(a,i,10);for(let[o,l,c]of[[70,1050,.7],[95,960,-.5],[20,820,.9],[-5,740,-.8]])n.el(e+t*o*r,l,46*r,17*r,i,5,t*c);for(let[o,l,c]of[[30,650,46],[105,905,34]]){let h=e+t*o*r;for(let d=0;d<6;d++){let f=d/6*kc;n.el(h+Math.cos(f)*c*.62,l+Math.sin(f)*c*.62,c*.5,c*.3,s,4,f)}n.c1(h,l,c*.27,Rn,4)}},Kv=(n,e,t,i,s=28)=>{let r=n.x;for(let a=0;a<s;a++){let o=a/s*kc;r.beginPath(),r.moveTo(e,t),r.lineTo(e+Math.cos(o-.055)*1200,t+Math.sin(o-.055)*1200),r.lineTo(e+Math.cos(o+.055)*1200,t+Math.sin(o+.055)*1200),r.fillStyle=i,r.fill()}},Xp={fantome:{p:["#27304f","#8a86a8","rgba(255,245,220,.10)","#5c7a78","#d8d3e2"],y:430,mid:n=>{n.f("#c58f3a",e=>e.rect(170,330,460,620),9).f("#3a3658",e=>e.rect(215,375,370,530),7);for(let e=0;e<3;e++)n.l([[250,820-e*130],[400,790-e*130],[550,820-e*130]],"rgba(255,255,255,.14)",5)},sub:n=>{n.f("#fbf7ec",e=>{e.moveTo(250,1030),e.bezierCurveTo(250,760,270,430,400,425),e.bezierCurveTo(535,430,550,760,560,1030),e.quadraticCurveTo(520,985,485,1030),e.quadraticCurveTo(445,985,405,1032),e.quadraticCurveTo(365,985,325,1030),e.quadraticCurveTo(290,985,250,1030)},9).el(352,600,20,32,qt,0).el(452,600,20,32,qt,0).el(402,680,15,20,qt,0).l([[300,760],[320,880],[305,980]],"#cfc6b2",6).l([[495,760],[485,880],[500,980]],"#cfc6b2",6).el(318,660,24,13,"#f0b9b0",0).el(486,660,24,13,"#f0b9b0",0),n.f("#d9a53a",e=>e.rect(545,760,30,105),6).f("#ffcf5a",e=>{e.moveTo(560,750),e.quadraticCurveTo(528,715,560,672),e.quadraticCurveTo(592,715,560,750)},6)}},unique:{p:["#7c2438","#e8a35a","rgba(255,232,160,.34)","#3f6b57","#f6d9c4"],y:560,mid:n=>{n.f("#e9d9b8",e=>e.rect(265,890,270,200),9).f("#f6ead0",e=>e.rect(235,850,330,50),9).f("#cdb88e",e=>e.rect(300,935,200,110),5),n.x.font="700 58px Fraunces",n.x.textAlign="center",n.x.fillStyle=qt,n.x.fillText("1 / 1",400,1010)},sub:n=>{n.f("#ffe9a8",e=>{e.moveTo(400,820),e.lineTo(205,560),e.lineTo(290,430),e.lineTo(510,430),e.lineTo(595,560)},10).f("#fff8df",e=>{e.moveTo(400,820),e.lineTo(320,560),e.lineTo(365,430),e.lineTo(435,430),e.lineTo(480,560)},6).f("#f3c04e",e=>{e.moveTo(205,560),e.lineTo(290,430),e.lineTo(320,560)},6).f("#e09a35",e=>{e.moveTo(595,560),e.lineTo(510,430),e.lineTo(480,560)},6).f("#e9b04a",e=>{e.moveTo(205,560),e.lineTo(320,560),e.lineTo(400,820)},6).f("#c9822c",e=>{e.moveTo(595,560),e.lineTo(480,560),e.lineTo(400,820)},6);for(let[e,t,i]of[[190,400,26],[620,420,32],[560,300,20],[260,300,18]])n.f("#fff8df",s=>{for(let r=0;r<8;r++){let a=r/8*kc,o=r%2?i*.3:i;s.lineTo(e+Math.cos(a)*o,t+Math.sin(a)*o)}s.closePath()},4)}},periode:{pig:1,y:560,mid:(n,e)=>{for(let t=0;t<5;t++){let i=3.14*(1.12+t*.19),s=400+Math.cos(i)*285,r=640+Math.sin(i)*330,a=(t-2)/2.2;n.c1(s,r,46,qt,6),n.f("#fff3d2",o=>{o.arc(s,r,44,-1.571,1.571,a>0),o.ellipse(s,r,Math.abs(44*(1-Math.abs(a)*1.1))+1,44,0,1.571,-1.571,a>0)},0)}for(let t=0;t<4;t++)n.f(rn(e,t%2?"#ffffff":"#101030",.18+t*.05),i=>{i.moveTo(0,930+t*62);for(let s=0;s<=8;s++)i.quadraticCurveTo(s*100+50,(s%2?970:885)+t*62,s*100+100,930+t*62);i.lineTo(800,1320),i.lineTo(0,1320)},7)},sub:(n,e)=>{n.c1(400,680,205,"#fff3d2",10),n.f(rn(e,"#ffffff",.1),t=>{t.moveTo(400,475),t.bezierCurveTo(300,560,318,610,345,640),t.quadraticCurveTo(300,690,292,712),t.quadraticCurveTo(330,722,328,742),t.quadraticCurveTo(312,760,332,776),t.quadraticCurveTo(318,800,346,818),t.quadraticCurveTo(350,860,400,885),t.arc(400,680,205,1.571,-1.571,!0)},9),n.f(null,t=>{t.moveTo(372,655),t.quadraticCurveTo(405,640,436,662)},8).l([[380,668],[405,682],[428,668]],qt,6),n.el(470,760,34,20,rn(e,"#e8578a",.4),0)}},gardien:{p:["#142a3f","#3f6f7a","rgba(255,220,140,.16)","#6b7a3a","#e8b04a"],y:560,mid:n=>{for(let e of[-1,1]){let t=n.x;t.save(),t.translate(400,850),t.rotate(e*.72),n.f(Rn,i=>i.rect(-17,-330,34,560),8).c1(0,-385,70,Rn,8).c1(0,-385,34,"#24485a",7).f(Rn,i=>{i.rect(17,150,68,30),i.rect(17,200,52,30)},7),t.restore()}},sub:n=>{n.f("#8a5a34",e=>{e.moveTo(270,520),e.bezierCurveTo(200,800,250,1010,400,1030),e.bezierCurveTo(550,1010,600,800,530,520),e.quadraticCurveTo(400,440,270,520)},10).f("#d9b27a",e=>e.ellipse(400,850,105,150,0,0,7),7);for(let e=0;e<4;e++)for(let t=0;t<4-(e>2);t++)n.l([[322+t*48+e%2*18,770+e*52],[340+t*48+e%2*18,795+e*52],[358+t*48+e%2*18,770+e*52]],"#8a5a34",6);for(let e of[-1,1])n.f("#6d4426",t=>{t.moveTo(400+e*135,640),t.bezierCurveTo(400+e*235,760,400+e*200,930,400+e*120,980),t.quadraticCurveTo(400+e*150,800,400+e*135,640)},9).c1(400+e*68,610,66,"#fff3d2",9).c1(400+e*62,612,30,qt,0).c1(400+e*54,600,9,"#fff",0);n.f(Rn,e=>{e.moveTo(375,655),e.lineTo(425,655),e.lineTo(400,715)},7).f("#1f2670",e=>{e.moveTo(255,520),e.lineTo(275,395),e.quadraticCurveTo(400,350,525,395),e.lineTo(545,520),e.quadraticCurveTo(400,470,255,520)},9).f(Rn,e=>{e.moveTo(258,512),e.quadraticCurveTo(400,462,542,512),e.lineTo(546,545),e.quadraticCurveTo(400,495,254,545)},7).f(qt,e=>{e.moveTo(262,548),e.quadraticCurveTo(400,500,538,548),e.quadraticCurveTo(400,585,262,548)},6).c1(400,430,24,Rn,6)}},cariatide:{p:["#2f6f78","#f2cf96","rgba(255,250,225,.26)","#4f7a3f","#e8785a"],y:470,mid:n=>{n.f("#efe2c4",e=>e.rect(0,230,800,95),9);for(let e=0;e<9;e++)n.f("#d9c497",t=>t.rect(18+e*90,250,55,55),5)},sub:n=>{n.f("#f6ecd4",e=>{e.moveTo(300,1120),e.lineTo(320,760),e.quadraticCurveTo(400,720,480,760),e.lineTo(500,1120)},10);for(let e=-2;e<3;e++)n.l([[400+e*30,1115],[400+e*30,940],[400+e*27,765]],"#c9b385",8);n.f("#f6ecd4",e=>{e.moveTo(360,740),e.lineTo(365,650),e.lineTo(435,650),e.lineTo(440,740),e.quadraticCurveTo(400,770,360,740)},8).f("#b5532f",e=>{e.moveTo(270,600),e.bezierCurveTo(240,420,340,380,400,382),e.bezierCurveTo(470,380,560,420,530,600),e.bezierCurveTo(560,720,500,740,490,690),e.lineTo(310,690),e.bezierCurveTo(300,740,240,720,270,600)},10).f("#fbe3c8",e=>{e.moveTo(318,520),e.bezierCurveTo(330,450,470,450,482,520),e.bezierCurveTo(488,620,450,680,400,690),e.bezierCurveTo(350,680,312,620,318,520)},8);for(let e of[-1,1])n.l([[400+e*28,560],[400+e*48,546],[400+e*66,562]],qt,7).l([[400+e*26,528],[400+e*46,512],[400+e*70,526]],qt,5).el(400+e*52,610,20,11,"#f0a890",0);n.l([[402,560],[388,600],[404,612]],qt,5).f("#c7402f",e=>{e.moveTo(376,640),e.quadraticCurveTo(400,626,424,640),e.quadraticCurveTo(400,662,376,640)},4).f("#efe2c4",e=>{e.moveTo(230,325),e.lineTo(570,325),e.lineTo(520,400),e.quadraticCurveTo(400,372,280,400)},9)}},tour:{p:["#3f7fa6","#fbe0a6","rgba(255,255,255,.28)","#4f7a5a","#f4a261"],y:470,mid:n=>{n.f("#8fb58a",e=>{e.moveTo(0,960),e.quadraticCurveTo(200,820,430,940),e.quadraticCurveTo(620,1010,800,880),e.lineTo(800,1320),e.lineTo(0,1320)},8).f("#5f8f6a",e=>{e.moveTo(0,1060),e.quadraticCurveTo(260,960,480,1050),e.quadraticCurveTo(650,1110,800,1010),e.lineTo(800,1320),e.lineTo(0,1320)},8);for(let[e,t,i]of[[150,420,1],[650,560,.8],[640,310,.7]])n.f("#fff8e6",s=>{s.arc(e-46*i,t,34*i,1.571,4.7),s.arc(e,t-22*i,44*i,3.6,6),s.arc(e+50*i,t,34*i,-1.571,1.571),s.closePath()},6)},sub:n=>{for(let e=0;e<6;e++)n.f(["#c7402f","#fbe9c4"][e%2],t=>{let i=-200+e*66.6,s=i+66.6;t.moveTo(400,330),t.bezierCurveTo(400+i*1.35,340,400+i*1.2,620,400+i*.32,730),t.lineTo(400+s*.32,730),t.bezierCurveTo(400+s*1.2,620,400+s*1.35,340,400,330)},7);n.l([[340,735],[338,790],[345,850]],qt,6).l([[460,735],[462,790],[455,850]],qt,6).f("#c39a5a",e=>e.rect(320,850,160,130),9),n.l([[320,892],[400,892],[480,892]],qt,6).l([[320,936],[400,936],[480,936]],qt,6),n.x.font="800 34px Inter",n.x.textAlign="center",n.x.fillStyle="#a02018",n.x.fillText("FRAGILE",400,925)}},libre:{p:["#d8603f","#fbd58a","rgba(255,246,205,.4)","#3f6b57","#fbe9f0"],y:600,mid:n=>{n.c1(400,600,150,"#ffe08a",9).f("#7fa35f",e=>{e.moveTo(0,820),e.quadraticCurveTo(220,690,420,790),e.quadraticCurveTo(620,870,800,740),e.lineTo(800,1320),e.lineTo(0,1320)},9)},sub:n=>{n.f("#5a8a55",t=>{t.moveTo(0,930),t.quadraticCurveTo(250,840,800,950),t.lineTo(800,1320),t.lineTo(0,1320)},9).f("#f6e3b8",t=>{t.moveTo(250,1320),t.bezierCurveTo(330,1120,620,1110,520,1e3),t.bezierCurveTo(440,930,330,920,392,826),t.lineTo(418,828),t.bezierCurveTo(400,910,610,910,650,1010),t.bezierCurveTo(690,1130,520,1160,500,1320)},9);let e=(t,i,s)=>n.f(i,r=>{r.moveTo(400,500),r.bezierCurveTo(400+t*70*s,340,400+t*240*s,350,400+t*205*s,470),r.bezierCurveTo(400+t*190*s,540,400+t*60*s,530,400,510)},9).f(i,r=>{r.moveTo(400,512),r.bezierCurveTo(400+t*150*s,520,400+t*170*s,650,400+t*95*s,640),r.bezierCurveTo(400+t*40*s,630,400+t*15*s,570,400,512)},9).c1(400+t*150*s,440,24,"#fff3d2",6).c1(400+t*105*s,590,15,"#fff3d2",5);e(-1,"#27408c",1),e(1,"#27408c",1),n.el(400,525,13,72,qt,0).l([[396,460],[370,400],[345,395]],qt,6).l([[404,460],[430,400],[455,395]],qt,6)}}},la=(n,e,t={})=>{let i=Ut(n.c),s=new Dt({map:i,roughness:.72,alphaTest:.5,side:2,...t}),r=Y(new nt(2,3.3),s,0,0,e);return r.customDepthMaterial=new os({depthPacking:na,map:i,alphaTest:.5}),r},mr=(n,e,t,i,s,r)=>{n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()},qp=()=>{let n=new Os,e=n.x;n.f("#1f2670",t=>mr(t,0,0,Zi,Ji,46),0).f(null,t=>mr(t,34,34,Zi-68,Ji-68,30),10,Rn).f(null,t=>mr(t,58,58,Zi-116,Ji-116,22),4,Rn),e.save(),e.beginPath(),mr(e,64,64,Zi-128,Ji-128,20),e.clip();for(let t=0;t<12;t++)for(let i=0;i<8;i++){let s=60+i*110+t%2*55,r=80+t*110;n.f(null,a=>{a.moveTo(s,r-34),a.quadraticCurveTo(s+34,r,s,r+34),a.quadraticCurveTo(s-34,r,s,r-34)},4,"rgba(217,165,58,.55)")}return e.restore(),n.c1(400,660,205,"#1f2670",10,Rn).c1(400,660,150,null,8,"#f3e9dc").c1(400,660,72,"#e8604a",0).f("#f0b429",t=>{t.moveTo(225,860),t.lineTo(300,725),t.lineTo(375,860),t.closePath()},0).l([[215,770],[400,650],[590,540]],"#f3e9dc",8).f("#5fa8d3",t=>t.rect(530,505,48,48),0),n};async function Yp(n,e){let t=new en;t.environment=e,t.environmentIntensity=.4,t.background=new He("#0f2629");let i=Xp[n.arch.k]||Xp.libre,s=n.pig[0]?ur(n.pig[0].c):"#3f7fa6",r=i.pig?[rn(s,"#0d0d28",.55),rn(s,"#ffffff",.35),"rgba(255,255,255,.13)",rn(s,"#0d0d28",.3),"#fff3d2"]:i.p,a=new Ge;t.add(a);let o=new nt(24,11,260,1),l=o.attributes.position;for(let F=0;F<l.count;F++){let z=l.getX(F);l.setZ(F,Math.sin(z*4.2)*.16+Math.sin(z*9.1+1)*.05)}o.computeVertexNormals(),t.add(Y(o,ie("#17474a",.85),0,0,-2.1));let c=Bt(1024,732),h=c.getContext("2d"),d=Cn("etoiles");h.fillStyle=Rn;for(let F=0;F<70;F++){let z=d()*1024,V=d()*732,W=3+d()*7;h.beginPath();for(let J=0;J<8;J++){let ae=J/8*kc,X=J%2?W*.35:W;h.lineTo(z+Math.cos(ae)*X,V+Math.sin(ae)*X)}h.fill()}t.add(Y(new nt(14,10),new Dt({map:Ut(c),transparent:!0,metalness:.8,roughness:.35}),0,0,-1.86,0)),await vn();let f=.34,p=new Os;p.x.fillStyle=Jv(p,[[0,r[0]],[1,r[1]]]),p.x.fillRect(0,0,Zi,Ji),Kv(p,400,i.y,r[2]);let _=la(qp(),-f/2-.015,{metalness:.25,roughness:.45,alphaTest:.4});_.rotation.y=Math.PI,a.add(_,la(p,-f/2+.01));let x=new Os;i.mid(x,s),a.add(la(x,-f/2+.1)),await vn();let g=new Os;i.sub(g,s),a.add(la(g,-f/2+.2));let m=new Os;Wp(m,75,1,r[3],r[4]),Wp(m,725,-1,r[3],r[4]),a.add(la(m,-f/2+.29)),await vn();let y=new Os,M=y.x;y.f("#f4e6c6",F=>mr(F,0,0,Zi,Ji,46),0);for(let F=0;F<900;F++)M.globalAlpha=.06,M.fillStyle=d()<.5?"#8a6a3a":"#fff",M.fillRect(d()*Zi,d()*Ji,2+d()*5,1.5);M.globalAlpha=1;let b=F=>{F.moveTo(82,1105),F.lineTo(82,430),F.bezierCurveTo(82,230,230,150,400,150),F.bezierCurveTo(570,150,718,230,718,430),F.lineTo(718,1105),F.closePath()};M.save(),M.globalCompositeOperation="destination-out",M.beginPath(),b(M),M.fill(),M.restore(),y.f(null,b,18,Rn).f(null,b,5,qt).f(null,F=>mr(F,26,26,Zi-52,Ji-52,28),9,Rn).f(null,F=>mr(F,42,42,Zi-84,Ji-84,20),3,qt);for(let F of[-1,1]){let z=V=>400+F*V;y.l([[z(330),380],[z(345),150],[z(180),118],[z(110),105],[z(90),70]],Rn,9).l([[z(300),250],[z(330),130],[z(250),88]],Rn,6).el(z(300),120,34,14,r[3],4,F*.7).c1(z(332),92,20,r[4],4).el(z(330),205,30,12,r[3],4,F*1.3)}y.f("#fbf2da",F=>F.ellipse(400,92,82,58,0,0,7),7).f(null,F=>F.ellipse(400,92,70,47,0,0,7),4,Rn),M.textAlign="center",M.textBaseline="middle",M.fillStyle=qt;let S=72;do M.font=`700 ${S-=2}px Fraunces`;while(M.measureText(Hp(n.n)).width>118);M.fillText(Hp(n.n),400,96),y.f(r[3],F=>{F.moveTo(70,1150),F.quadraticCurveTo(400,1105,730,1150),F.lineTo(730,1262),F.quadraticCurveTo(400,1222,70,1262),F.closePath()},8).f(null,F=>{F.moveTo(88,1164),F.quadraticCurveTo(400,1122,712,1164),F.lineTo(712,1246),F.quadraticCurveTo(400,1206,88,1246),F.closePath()},4,Rn),M.fillStyle=Oc(r[3])>150?qt:"#fff6dc",S=74;do M.font=`700 ${S-=2}px Fraunces`;while(M.measureText(n.arch.t).width>560);M.fillText(n.arch.t,400,1186),a.add(la(y,f/2,{roughness:.6}));let T=ht();for(let F of[-1,1])a.add(Le(.03,3.12,f,T,F*.99,0,0));for(let F of[-1,1])a.add(Le(1.88,.03,f,T,0,F*1.64,0));let u=qp(),v=Ut(u.c),E=new Ge;for(let F=0;F<7;F++){let z=(F-3)*.24,V=Y(new nt(1.35,2.23),new Dt({map:v,alphaTest:.4,roughness:.5,side:2}),Math.sin(z)*2,-2.55+Math.cos(z)*2,-1.35+F*.025);V.rotation.z=-z,V.customDepthMaterial=new os({depthPacking:na,map:v,alphaTest:.4}),E.add(V)}t.add(E);let w=Y(new At(4.4,4.4,.2,60),ie("#4a1626",.85),0,-2.42,.3);t.add(w,Y(new nn(4.4,.05,10,90).rotateX(1.571),T,0,-2.33,.3));let I=[];for(let[F,z,V]of[[-1.62,1.05,1.25],[1.66,.75,1.55],[1.28,1.55,.9]]){let W=Us.bougie();W.position.set(F,-2.32,z),W.scale.setScalar(V),t.add(W);let J=new hi("#ffb45a",7*V,6,1.5);J.position.set(F,-2.32+.95*V,z+.1),t.add(J),I.push([J,7*V])}let N=70,P=new Float32Array(N*3);for(let F=0;F<N;F++)P.set([(d()-.5)*5,(d()-.5)*5,-1+d()*3],F*3);let L=new zt;L.setAttribute("position",new Nn(P,3));let O=new js(L,new bs({color:"#ffd98a",size:.028,transparent:!0,opacity:.7,depthWrite:!1,blending:ls}));t.add(O),Kt(t,"#fff0d2",150,[-2.6,3.8,5.6],[0,0,0],.42,.9),Kt(t,"#ffc98a",34,[3,1,5],[0,0,0],.6,1,0),t.add(new sn("#cfe6e0","#4a1a1a",.7));let H=0,k=1;return{s:t,pick:[a],carte:a,tap(){return k=k?0:1,null},cam(F,z,V){F.position.set(V.x*.8,.15-V.y*.5,8.3),F.lookAt(0,-.12,0)},up(F,z,V){F>1&&(H+=(k-H)*Math.min(1,z*3.4));let W=H;a.rotation.y=Math.PI*(1-W)+Math.sin(F*.6)*.2*W+V.x*.55,a.rotation.x=-V.y*.3+Math.sin(F*.45)*.035,a.position.set(0,.18+Math.sin(F*.8)*.045,.25+Math.sin(Math.PI*Math.min(1,Math.max(0,W)))*.7),a.scale.setScalar(.98),O.position.y=F*.06%1-.5,I.forEach(([J,ae],X)=>J.intensity=ae*(1+Math.sin(F*9+X*2)*.06+Math.sin(F*23+X)*.04))}}}var fs={neo:{t:"\u0152il classique",a:"classique",mv:"N\xE9oclassicisme",s:"Dessin net, mati\xE8res parfaites, aucune trace de pinceau. Ingres multipliait les \xE9tudes avant de poser un pli.",g:["Classicismes europ\xE9ens","Arts de la Renaissance","Histoire moderne (XVI-XVIIIe s.)","Baroque et rococo"],c:"#c9a24e"},imp:{t:"\u0152il impressionniste",a:"impressionniste",mv:"Impressionnisme",s:"Peindre l\u2019instant, vite, avant que la lumi\xE8re ne tourne. Le mouvement doit son nom \xE0 ce tableau, et \xE0 un critique qui se croyait dr\xF4le.",g:["Impressionnisme et \xE9volutions"],c:"#5f97d8"},rom:{t:"\u0152il romantique",a:"romantique",mv:"Romantisme",s:"Un homme de dos, un paysage immense : ce n\u2019est pas la montagne qu\u2019on peint, c\u2019est ce qu\u2019elle nous fait.",g:["Romantisme et symbolisme","Th\xE9\xE2tre, litt\xE9rature et fantastique","Musique"],c:"#4f7f96"},rea:{t:"\u0152il r\xE9aliste",a:"r\xE9aliste",mv:"R\xE9alisme",s:"Trois paysannes au travail, peintes comme des h\xE9ro\xEFnes. Au Salon de 1857, cela a beaucoup agac\xE9.",g:["R\xE9alisme et naturalisme","Photographie","Histoire contemporaine (XIX-XXIe s.)","Sciences et techniques"],c:"#a8653c"},exp:{t:"\u0152il incandescent",a:"incandescent",mv:"Postimpressionnisme",s:"Le ciel ne ressemble pas \xE0 \xE7a. Il fait cet effet-l\xE0, et c\u2019est tout le sujet.",g:["Art moderne d'avant-garde","Impressionnisme et \xE9volutions","Art moderne de transition"],c:"#f0b429"},art:{t:"\u0152il dor\xE9",a:"dor\xE9",mv:"S\xE9cession viennoise",s:"De vraies feuilles d\u2019or, et une fronti\xE8re abolie entre le tableau, le bijou et le papier peint.",g:["Arts d\xE9coratifs","Mode","Architecture et urbanisme"],c:"#d9a520"},fau:{t:"\u0152il fauve",a:"fauve",mv:"Fauvisme",s:"La couleur ne d\xE9crit plus, elle d\xE9cide. En 1905, un critique a cri\xE9 aux fauves ; ils ont gard\xE9 le nom.",g:["Art moderne d'avant-garde","Street art","Bande dessin\xE9e"],c:"#e0442c"},abs:{t:"\u0152il abstrait",a:"abstrait",mv:"Abstraction",s:"Plus de sujet : des formes et des couleurs, compos\xE9es comme de la musique. Kandinsky jouait d\u2019ailleurs du violoncelle.",g:["Art contemporain","Installation(s)","Art moderne de transition"],c:"#2f55c4"}},ku=[["neo","imp","La perfection ou l\u2019instant ?"],["rom","rea","Le vertige ou la terre ferme ?"],["exp","art","Le tourbillon ou l\u2019\xE9treinte ?"],["fau","abs","La ronde ou le compas ?"]];async function $p(n,e){let t=new en;t.environment=e,t.environmentIntensity=.34;let i=n.duels,s={},r={top:(...u)=>n.io.top(...s.t=u),cap:(...u)=>n.io.cap(...s.c=u),next:(...u)=>n.io.next(...s.n=u)};t.background=new He("#2b2140");let a=Ti("#4a3a78","duel",8).mat({bump:1.6,rough:.95}),o=_o("#7a5236").mat({bump:1,rough:.55});for(let[u,v]of[[a,5],[o,4]])for(let E of[u.map,u.bumpMap])E.wrapS=E.wrapT=Un,E.repeat.set(v,v);t.add(Y(new nt(26,20),a,0,2,0,0)),await vn();let l={};for(let u in fs){let v={w:i[u]},E=Yi(v);l[u]={o:i[u],r:E,tx:us(v)}}for(let u in l)l[u].tx=await l[u].tx;let c=n.land?5.4:3.3,h=n.land?4:4.35,d=.35,f=u=>{let E=u.map(N=>l[N].r),w=null,I=N=>{let P=N.map(k=>(c-.42*(k.length-1))/k.reduce((F,z)=>F+l[z].r,0)),L=P.reduce((k,F)=>k+F,0)+.42*(N.length-1),O=Math.min(1,h/L),H=N.reduce((k,F,z)=>k+F.reduce((V,W)=>V+l[W].r,0)*(P[z]*O)**2,0);if(!w||H>w.ar){let k=L*O/2,F=[];N.forEach((z,V)=>{let W=P[V]*O,ae=-(z.reduce((X,he)=>X+l[he].r*W,0)+.42*O*(z.length-1))/2;z.forEach(X=>{let he=l[X].r*W;F.push({k:X,w:he*.86,h:W*.86,x:ae+he/2,y:d+k-W/2}),ae+=he+.42*O}),k-=W+.42*O}),w={ar:H,P:F}}};return u.length==2?(I([u]),I([[u[0]],[u[1]]])):(I([u.slice(0,2),u.slice(2)]),I([[u[0],u[2]],[u[1],u[3]]])),w.P},p=[],_=0,x=[],g=null,m=0,y=[],M={s:t,pick:p,hold:1},b=u=>{p=M.pick=u.map((v,E)=>{let w=Is(l[v.k].tx,v.w,v.h,"or",.7);return w.position.set(v.x,v.y+5.5,.05),w.userData={k:v.k,...v,vy:0,d:E*.12,z:.05,s:1},t.add(w),w})},S=()=>{m=0,_<4?(b(f(ku[_].slice(0,2))),r.top(ku[_][2],_?"":"Pas de bonne r\xE9ponse, pas de note. Touchez celle que vous emporteriez chez vous."),r.cap("Duel "+(_+1)+" sur 4")):(b(f(x)),r.top("N\u2019en gardez qu\u2019une","Il n\u2019y a qu\u2019un clou au-dessus du canap\xE9."),r.cap("Le tour final")),r.next(null)},T=u=>{let v=fs[u],E=l[u].o;r.cap("<b>"+E.t+"</b><br>"+E.d+". "+E.m+"<br><em>"+v.mv+".</em> "+v.s,1)};return M.tap=u=>{if(!u||m)return null;m=1;let v=u.userData.k;return p.forEach(w=>{if(w!=u)w.userData.go=1,y.push(w);else{let I=w.userData,N=Math.min((n.land?4.6:2.75)/I.w,(n.land?3.6:2.3)/I.h);I.x=0,I.y=d+(n.land?0:.86),I.s=N,I.z=.3}}),_==4?(g=v,n.oeil=v,n.pots=x.map(w=>fs[w].c),n.duelFini&&n.duelFini(),r.top(fs[v].t,n.n?"":"Et sans mettre un pied au mus\xE9e de l\u2019ann\xE9e."),T(v),r.next("Que me conseille-t-on ?",1)):(x.push(v),r.top(ku[_][2],""),T(v),r.next(_==3?"Le tour final":"Duel suivant",()=>{y.push(...p),p.forEach(w=>w.userData.go=1),_++,S()})),null},M.start=()=>{s.t?(n.io.top(...s.t),n.io.cap(...s.c),n.io.next(...s.n)):S()},Kt(t,"#fff0d6",210,[-1.4,6.4,6.4],[0,.4,0],.5,.85),Kt(t,"#ffd9b0",60,[3,3,6],[0,0,0],.6,1,0),t.add(new sn("#efe6ff","#3a2a4a",.75)),M.cam=(u,v,E)=>{u.position.set(E.x*1.2+Math.sin(v*.25)*.2,.3-E.y*.4,8.8),u.lookAt(E.x*.15,.1,0)},M.up=(u,v)=>{for(let E of p){let w=E.userData;if(w.go)continue;if(w.d>0){w.d-=v;continue}let I=Math.min(1,v*5);E.position.x+=(w.x-E.position.x)*I,E.position.y+=(w.y-E.position.y)*I,E.position.z+=(w.z-E.position.z)*I,E.scale.setScalar(E.scale.x+(w.s-E.scale.x)*I),E.rotation.z=(E.position.y-w.y)*.03}for(let E of y){let w=E.userData;w.vy-=v*14,E.position.y+=w.vy*v,E.position.z+=v*1.4,E.rotation.z+=v*(w.x<0?.7:-.7),E.rotation.x+=v*.5,E.position.y<-9&&(E.visible=!1)}y=y.filter(E=>E.visible||(t.remove(E),0))},M}var bt=n=>document.getElementById(n),i0=/[?&]apercu\b/.test(location.search),Wc=new Date().toLocaleDateString("sv");!i0&&(Wc<"2026-12-25"||Wc>"2027-01-21")&&location.replace("../");var Zc=await(await fetch("expos.json?v=ce506a90")).json(),on=Zc.x,jv=Zc.duel,Zp=Zc.bl;await new Promise(n=>{let e=document.createElement("script");e.src="../admin.js?"+Date.now(),e.onload=e.onerror=n,document.head.append(e),setTimeout(n,4e3)});try{let n=window.ADM||{},e=/^\d{4}-\d\d-\d\d$/,t=(r,a)=>{for(let[o,l]of[["t","t"],["l","l"],["v","v"],["im","im"]])typeof a[o]=="string"&&(a[o]||o=="im")&&(r[l]=a[o]);for(let o of["a","b"])e.test(a[o]||"")&&(r[o]=a[o]);return Array.isArray(a.tg)&&a.tg.length&&(r.g=a.tg.map(String)),r},i=new Set(n.x||[]);for(let r of on)n.e&&n.e[r.id]&&t(r,n.e[r.id]);for(let r of n.a||[])r&&r.id&&r.t&&r.a<="2026-12-31"&&r.b>="2026-01-01"&&!on.some(a=>a.id==r.id)&&on.push(t({id:r.id,d:75,g:["Autres et inclassables"],v:"Paris",l:"",im:""},r));for(let r=on.length;r--;)(i.has(on[r].id)||on[r].b<"2026-01-01"||on[r].a>"2026-12-31")&&on.splice(r,1);let s=Zc.plus||{};for(let r of on){let a=s[r.id];a&&!r.w&&Object.assign(r,a),r.ob??=["ticket","Billet pr\xE9cieusement gard\xE9"],r.w??={t:"L\u2019affiche de l\u2019exposition",d:"",m:"",r:.7,p:1,im:/^img\//.test(r.im||"")?"../"+r.im:r.im||""}}}catch{}var s0=matchMedia("(prefers-reduced-motion:reduce)").matches,jt=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Qv=864e5,qu=n=>Date.parse(n+"T12:00:00Z"),r0=(n,e)=>Math.round((qu(e)-qu(n))/Qv),Mo=new Date().toLocaleDateString("sv"),Gs=(n,e,t)=>n>1?t||e+"s":e,vr=n=>{if(n.length<=32)return n;let e=n.split(/\. | : | – | - |, | \(|: /)[0];return e.length>=6&&e.length<=44?e:n.slice(0,38).replace(/\s\S*$/,"")+"\u2026"},Vc={Photographie:["Gris argentique","#6f7480"],"Art contemporain":["Blanc cube","#e6d9bd"],"Installation(s)":["Orange attention \xE0 la marche","#ec7a2c"],"Art moderne de transition":["Ocre h\xE9sitant","#c98f3a"],"Art moderne d'avant-garde":["Rouge manifeste","#d8432e"],"Impressionnisme et \xE9volutions":["Bleu nymph\xE9a","#5f97d8"],"R\xE9alisme et naturalisme":["Terre de labour","#8a5a3c"],"Romantisme et symbolisme":["Gris temp\xEAte","#4d6377"],"Baroque et rococo":["Or, encore de l\u2019or","#d9a520"],"Classicismes europ\xE9ens":["Marbre s\xE9v\xE8re","#b9b09c"],"Arts de la Renaissance":["Bleu madone","#2b4fa8"],"Histoire contemporaine (XIX-XXIe s.)":["S\xE9pia d\u2019archives","#a07a55"],"Histoire moderne (XVI-XVIIIe s.)":["Poudre de perruque","#dc9fa0"],"Arts et histoire du Moyen-\xE2ge":["Vert dragon","#2f7d5b"],"Arts et cultures d'Asie et d'Extr\xEAme-Orient":["Rouge laque","#b3261e"],"Arts et cultures d'Asie centrale":["Bleu Samarcande","#1c7fa6"],"Arts et cultures du Maghreb, du Moyen-Orient et de l'Islam":["Turquoise zellige","#1f9a95"],"Arts et cultures d'Afrique":["Indigo profond","#343a8f"],"Arts et civilisations pr\xE9colombiens":["Vert jade","#4c9a77"],"Arts et cultures primitives et indig\xE8nes":["Terre rouge","#a8472b"],"Arts et histoire antique":["Terre cuite","#cc6b42"],Mode:["Rose premier rang","#e8578a"],"Arts d\xE9coratifs":["Laiton 1925","#b98b2e"],"Architecture et urbanisme":["Gris b\xE9ton assum\xE9","#8d8f8c"],"Sciences et techniques":["Vert \xE9prouvette","#5aa66b"],Cin\u00E9ma:["Noir salle obscure","#3a3150"],Musique:["Cuivre d\u2019orchestre","#c0712f"],"Th\xE9\xE2tre, litt\xE9rature et fantastique":["Encre de nuit","#27308c"],"Bande dessin\xE9e":["Jaune phylact\xE8re","#f0b429"],"Street art":["Rose bombe","#ea4f86"],Sports:["Vert pelouse","#4f9d4a"],Transverse:["Bleu touche-\xE0-tout","#5fa8d3"],"Autres et inclassables":["Couleur sans nom","#9a7fb0"],\u00C9v\u00E8nement:["Jaune projecteur","#f6c83e"]},ey={"Installation(s)":"Installations","Art moderne de transition":"Art moderne","Art moderne d'avant-garde":"Avant-gardes","Impressionnisme et \xE9volutions":"Impressionnisme","R\xE9alisme et naturalisme":"R\xE9alisme","Romantisme et symbolisme":"Romantisme","Baroque et rococo":"Baroque","Classicismes europ\xE9ens":"Classicisme","Arts de la Renaissance":"Renaissance","Histoire contemporaine (XIX-XXIe s.)":"Histoire contemporaine","Histoire moderne (XVI-XVIIIe s.)":"Histoire moderne","Arts et histoire du Moyen-\xE2ge":"Moyen \xC2ge","Arts et cultures d'Asie et d'Extr\xEAme-Orient":"Asie","Arts et cultures d'Asie centrale":"Asie centrale","Arts et cultures du Maghreb, du Moyen-Orient et de l'Islam":"Maghreb et Moyen-Orient","Arts et cultures d'Afrique":"Afrique","Arts et civilisations pr\xE9colombiens":"Pr\xE9colombien","Arts et cultures primitives et indig\xE8nes":"Peuples autochtones","Arts et histoire antique":"Antiquit\xE9","Architecture et urbanisme":"Architecture","Sciences et techniques":"Sciences","Th\xE9\xE2tre, litt\xE9rature et fantastique":"Litt\xE9rature et th\xE9\xE2tre",Transverse:"Inclassable (assum\xE9)","Autres et inclassables":"Inclassable"},Yu=[["Aimable","Le vestiaire \xE9tait tr\xE8s bien tenu."],["P\xE9dant","Le propos se cherche. Moi, je cherchais la sortie."],["Dramatique","J\u2019ai vieilli entre la salle 2 et la salle 3."],["Pratique","Il y avait des bancs. C\u2019est d\xE9j\xE0 \xE7a."],["Na\xEFf","Ah, c\u2019\xE9tait \xE7a, l\u2019exposition ?"],["Lyrique","\xD4 boutique ! \xD4 lumi\xE8re ! \xD4 porte automatique !"],["Pr\xE9venant","Ne r\xE9veillez pas le gardien, il a choisi le bon camp."]],qn={n:"",v:[],w:[],me:1},Vu=null,_r=qn,Ke,Ei=[],pn=0,lt=null,ca=0,ty=n=>{let e=Math.floor(n/60),t=n%60;return(e?e+" h":"")+(t?e?" "+String(t).padStart(2,"0"):t+" min":"")};function ny(){let n=_r.v,e=n.length,t=h=>{let d={};return n.forEach(f=>{let p=h(f.o);d[p]=(d[p]||0)+1}),Object.entries(d).sort((f,p)=>p[1]-f[1])},i=t(h=>h.g[0]),s=t(h=>h.l.split(/[-–(]/)[0].replace(/ Valéry.*/,"").trim()),r=t(h=>h.v).filter(h=>h[0]!="France"),a=i.map(([h,d])=>({t:h,k:d,gs:ey[h]||h,x:n.filter(f=>f.o.g[0]==h).map(f=>f.o),name:(Vc[h]||Vc["Autres et inclassables"])[0],c:(Vc[h]||Vc["Autres et inclassables"])[1]})),o=h=>({"\u2764\uFE0F":4,"\u{1F929}":3,"\u{1F642}":1,"":1,"\u{1F914}":0,"\u{1F4A9}":-9}[h.e]??0)+(h.o.w?1.5:0),l=Vu&&n.includes(Vu)?Vu:e?[...n].sort((h,d)=>o(d)-o(h))[0]:null,c={nom:_r.n||"Vous",v:n,n:e,tags:i,ven:s,cit:r,pig:a,min:n.reduce((h,d)=>h+d.o.d,0),short:vr,tone:Yu[0],day:h=>new Date(qu(h)).toLocaleDateString("fr-FR",{day:"numeric",month:"long"}).replace(/^1 /,"1er "),star:l,nul:n.find(h=>h.e=="\u{1F4A9}"),closed:n.filter(h=>h.o.b<Mo),wants:_r.w.map(h=>({o:h,k:r0(Mo,h.b)})).sort((h,d)=>(h.k<0)-(d.k<0)||h.k-d.k)};return c.hm=ty(c.min),c.petit=e<4,c.duels=jv,c.land=da,c.arch=a0(c),c}var da=!1;function a0(n){let e=n.n,t=n.tags[0],i=(r,a,o)=>({k:r,t:a,p:o}),s=n.oeil&&fs[n.oeil];return e<4&&s?e==0?i("fantome","Fant\xF4me du mus\xE9e","Aucune trace de vous dans les salles en 2026, mais le gardien jure avoir senti un courant d\u2019air. Plut\xF4t "+s.a+", d\u2019apr\xE8s lui."):e==1?i("unique","Pi\xE8ce unique","Une seule exposition, et un \u0153il "+s.a+". En art, plus c\u2019est rare, plus c\u2019est cher : vous voil\xE0 hors de prix."):i("libre",s.t,e+" expositions choisies, un \u0153il "+s.a+". Vous avancez sans plan ni audioguide, et vous savez d\xE9j\xE0 ce qui vous arr\xEAte."):e?e==1?i("unique","Pi\xE8ce unique","Dans l\u2019art, plus c\u2019est rare, plus c\u2019est cher. Vous n\u2019avez vu qu\u2019une exposition en 2026 : vous \xEAtes donc hors de prix."):t[1]/e>=.6?i("periode","En pleine p\xE9riode","Picasso a eu sa p\xE9riode bleue. Vous, c\u2019est votre p\xE9riode \xAB "+t[0].toLowerCase()+" \xBB : "+t[1]+" expositions sur "+e+". \xC7a passera, ou pas."):e>=15?i("gardien","Gardien honoraire","Avec "+e+" expositions, on vous demande d\xE9j\xE0 o\xF9 sont les toilettes. Et vous savez r\xE9pondre."):n.ven[0][1]>=3?i("cariatide","Pilier de mus\xE9e",n.ven[0][1]+" expositions au m\xEAme endroit ("+n.ven[0][0]+"). \xC0 ce stade, vous soutenez le b\xE2timent."):n.cit.length>=3?i("tour","\u0152uvre itin\xE9rante",n.cit.length+" villes en 2026. La caisse est pr\xEAte, merci de ne pas empiler."):n.tags.length/e>=.75?i("curio","Cabinet de curiosit\xE9s","Pierre Loti avait log\xE9 une mosqu\xE9e et une salle gothique dans sa maison de Rochefort. Vous, "+n.tags.length+" genres en "+e+" expositions. Poussez les coussins."):i("libre","Promenade libre","Ni plan, ni audioguide, ni regret. Un classique, au meilleur sens du terme."):i("fantome","Fant\xF4me du mus\xE9e","Vous avez tir\xE9 la carte la plus discr\xE8te du jeu. Le gardien jure avoir senti un courant d\u2019air.")}var Ai=(n,e)=>`<div class="car"><b>${jt(_r.n||"Vous")}</b>, <em>${n}</em>, 2026<br>${e}</div>`,yr=n=>n.replace(/« /g,"\xAB\xA0").replace(/ ([»!?])/g,"\xA0$1").replace(/ : /g,"\xA0: ");function iy(){Ke=ny();let n=Ke.n,e=[],t=r=>typeof r=="function"?()=>yr(r()):()=>yr(r),i=(r,a,o,l,c,h={})=>e.push({sc:r,wall:a,fg:o,top:t(l),bot:t(c),...h});Ke.io=sy,i(Dp,"#0f1440","#fff7ea","",'<p class="p" style="margin:0 0 4cqw">Chaque ann\xE9e, les mus\xE9es consacrent des r\xE9trospectives \xE0 des artistes. Cette fois, le sujet, c\u2019est vous.</p><button class="btn" data-n>Entrer sans faire la queue</button>',{cls:"low",off:.035});let s=n==0?["Z\xE9ro exposition.","En 1958, Yves Klein invitait le Tout-Paris \xE0 visiter une galerie enti\xE8rement vide. Vous avez refait l\u2019\u0153uvre pendant douze mois. Il reste \xE0 garnir un peu.","Le Vide","Cube blanc, extincteur. Ne pas d\xE9clencher"]:n==1?["Une exposition. Une seule.","Le Facteur Cheval n\u2019a construit qu\u2019un palais, et personne ne lui a r\xE9clam\xE9 le deuxi\xE8me.","Salle d\u2019honneur","Trente m\xE8tres de parquet pour une seule \u0153uvre"]:n<4?[n+" expositions.","Vermeer peignait \xE0 peu pr\xE8s deux tableaux par an. \xC0 ce niveau, on ne parle plus de quantit\xE9, on parle de raret\xE9.","Cabinet particulier","Peu d\u2019\u0153uvres, beaucoup de mur"]:n<8?[n+" expositions.","Soit "+["une par trimestre","une toutes les dix semaines","une tous les deux mois","une toutes les sept semaines"][n-4]+". Chez un artiste, on appellerait \xE7a une production confidentielle, et tr\xE8s recherch\xE9e.","Galerie","Clous, fil et niveau \xE0 bulle"]:n<15?[n+" expositions.","Monet a peint une trentaine de fois la cath\xE9drale de Rouen. Vous, au moins, vous changez de sujet.","Grande galerie","On commence \xE0 manquer de clous"]:[n+" expositions.","Plus d\u2019une par mois, c\u2019est une relation s\xE9rieuse. On a d\xFB accrocher jusqu\u2019au plafond, comme au Salon du XIXe si\xE8cle.","Accrochage \xE0 touche-touche","Le mur demande gr\xE2ce"];if(i(Nu,n==0?"#e9e7e2":n==1?"#cfc6b6":n<4?"#1b3b52":n<8?"#6a201e":n<15?"#214332":"#4d141a",n<2?"#2a1c27":"#fff3df",`<h2>${s[0]}</h2><p class="p">${s[1]}${n?" "+(n>1?"Une \u0153uvre pour chacune.":"La voici en une \u0153uvre."):""}</p>`,`${n?`<p class="hint" id="cap">Touchez ${n>1?"un":"le"} cadre pour savoir ce que c\u2019est.</p>`:""}${Ai(s[2],s[3])}`),Ke.petit)return Ke.recs=Kp(Ke),Ke.duelFini=()=>{Ke.arch=a0(Ke),Ke.recs=Kp(Ke),Ke.drip=null;for(let[r,a]of ps)Ei.indexOf(r)>pn&&(ps.delete(r),a.then(Kc));Hc(pn+1)},i($p,"#2b2140","#fff7ea","",'<p class="hint" id="cap"></p><button class="btn" id="suite" hidden></button>'+Ai("Duel au salon","Huit chefs-d\u2019\u0153uvre, un seul canap\xE9"),{off:-.05}),Ke.recs.length&&i((r,a)=>Nu({...r,v:r.recs,n:r.recs.length,salon:1},a),"#2b2140","#fff7ea",()=>{let r=fs[Ke.oeil],a=Ke.recs.length;return`<h2>${a>1?"Elles vous attendent":"Elle vous attend"}</h2><p class="p">${a>1?"Encore ouvertes":"Encore ouverte"}${Ke.ou?" "+Ke.ou:""}${r?", et dans les cordes d\u2019un \u0153il "+r.a:""}. Comptez une petite heure, pause comprise.</p>`},()=>'<p class="hint" id="cap">Touchez une \u0153uvre pour en savoir plus.</p><button class="btn" id="env" hidden></button>'+Ai("Premi\xE8re visite conseill\xE9e","Choix du comit\xE9, qui vous veut du bien"),{conseil:1}),Jp(i),e;if(i(Np,"#17736f","#fff7e0",`<h2>${Ke.pig.length>1?"Votre paysage int\xE9rieur":"Un seul pigment, mais quel pigment"}</h2><p class="p">En 1905, un critique traite des peintres de \xAB fauves \xBB : leurs couleurs hurlaient. ${Ke.pig.length>1?"Voici les v\xF4tres : une colline par genre visit\xE9"+(Ke.pig.length>6?", les six premiers.":"."):"Voici la v\xF4tre, sans m\xE9lange ni demi-mesure."}</p>`,'<p class="hint" id="cap">Touchez une colline.</p>'+Ai("Collines apr\xE8s visite","Fa\xE7on fauvisme, 1905. "+Ke.pig.length+" "+Gs(Ke.pig.length,"pigment")+" \xE0 la sortie du tube")),n&&i(Up,"#3f3629","#f6ead0",`<h2>${Ke.hm} d\u2019expositions, sous tous les angles</h2><p class="p">C\u2019est la dur\xE9e estim\xE9e de ${n>1?"vos visites mises bout \xE0 bout":"votre visite"}. Si vous avez pris votre temps, l\u2019horloge ne dira rien, elle est d\xE9j\xE0 en morceaux.</p>`,`<p class="hint">Faites glisser pour tourner autour.</p>${Ai("L\u2019Horloge","Fa\xE7on cubisme, 1910")}`),Ke.nul&&i(Fp,"#120d16","#f4ecd8",`<h2>Le Salon des Refus\xE9s</h2><p class="p">De vous, \xAB ${jt(vr(Ke.nul.o.t))} \xBB n\u2019a obtenu qu\u2019un \u{1F4A9}. \xAB C\u2019est un peu court \xBB, aurait soupir\xE9 Cyrano. On pouvait dire bien des choses, en somme\u2026</p>`,`<button class="btn" id="ton">Varier le ton</button>${Ai("Tirade","Fa\xE7on expressionnisme, 1912. Mauvaise foi en sept tons")}`),n){let r=Ke.star.o,a=r.w,o=Ke.star.e=="\u2764\uFE0F";i(Uu,"#10241e","#f6efdf",`<h2>${n==1?"Votre pr\xE9f\xE9r\xE9e (et la seule)":o?"Votre coup de c\u0153ur":"Votre favorite"}</h2><p class="p">${n==1?"La comp\xE9tition n\u2019\xE9tait pas f\xE9roce, mais une victoire est une victoire.":"De toutes vos expositions, c\u2019est celle qui vous a le plus marqu\xE9."} On s\u2019approche, un peu plus que le gardien ne l\u2019autorise.</p>`,`<div class="hint"><span id="cnt"></span><div class="tr"><i id="tb"></i></div></div><div class="car"><b>${jt(a.t)}</b><br>${[a.d,a.m||(a.d?"":vr(r.t))].filter(Boolean).map(jt).join("<br>")}</div>`,{tick(l){let c=Math.min(1,l/27),h=bt("tb");h&&(h.style.transform=`scaleX(${c})`,bt("cnt").textContent=c<1?"Vous la regardez depuis "+Math.floor(l)+" "+Gs(Math.floor(l),"seconde")+".":"27 secondes : c\u2019est la moyenne au Metropolitan Museum. Vous pouvez dire \xAB hmm \xBB.")}})}if(Ke.closed.length){let r=Ke.closed.length;i(Op,"#cfc6b4","#2a1c27",`<h2>Tout cela ne tient plus qu\u2019\xE0 un fil</h2><p class="p">${r==n?n>1?"Vos "+n+" expositions ont ferm\xE9":"Votre exposition a ferm\xE9":r+" de vos "+n+" expositions "+(r>1?"ont":"a")+" ferm\xE9"}. Les \u0153uvres sont reparties, les murs sont repeints. Le fil, c\u2019est votre m\xE9moire.</p>`,Ai("\xC9quilibre pr\xE9caire","Fa\xE7on art cin\xE9tique, ann\xE9es 1930. T\xF4le, fil de fer, souvenirs"))}if(Ke.wants.length){let r=Ke.wants.length,a=Ke.wants.filter(o=>o.k>=0).length;i(Vp,"#c9b98f","#17151a",`<h2>${n?"Le plan n\u2019a pas \xE9t\xE9 tenu":"Le plan \xE9tait ambitieux"}</h2><p class="p">${r} ${Gs(r,"exposition inscrite","expositions inscrites")} au programme de vos envies, aucune r\xE9alis\xE9e. ${a?(a>1?a+" peuvent encore \xEAtre sauv\xE9es":"Une peut encore \xEAtre sauv\xE9e")+" : la grue s\u2019en occupe.":"La grue arrive trop tard, le comit\xE9 prend acte."}</p>`,`<p class="hint" id="cap">Touchez un panneau pour l\u2019examiner.</p>${Ai("Plan de rattrapage","Fa\xE7on constructivisme russe, 1922. Poutres et bonne volont\xE9")}`)}return Jp(i),e}function Jp(n){let e=Ke.n;Ke.arch.k=="curio"&&!Ke.petit?n(zp,"#3b1416","#fff1da",`<h2>${Ke.arch.t}</h2><p class="p">${Ke.arch.p}</p>`,'<p class="hint" id="cap">Touchez un souvenir pour l\u2019examiner.</p>'+Ai("Retour de voyages","Fa\xE7on Pierre Loti, Rochefort, vers 1900"),{off:-.035}):n(Yp,"#0f2629","#fff1da",()=>`<h2>Les cartes ont parl\xE9</h2><p class="p">${Ke.arch.p}</p>`,Ai("Arcane personnel","Fa\xE7on Art nouveau, 1900. Touchez la carte"),{off:-.05}),n(Fu,"#1b1719","#fff3df",()=>`<h2>${e||Ke.pots?"\xC0 vous de peindre":"Peinture \xE0 l\u2019eau"}</h2><p class="p">${Ke.pots?"Vos duels vous ont rapport\xE9 des pots"+(e?", vos expositions aussi":"")+". Choisissez une couleur, puis laissez couler avec le doigt.":e?Ke.pig.length>1?"Chaque genre visit\xE9 vous a rapport\xE9 un pot. Choisissez une couleur, puis laissez couler avec le doigt.":"Vos visites vous ont rapport\xE9 un pot, un seul. Laissez couler avec le doigt.":"Z\xE9ro exposition, z\xE9ro pigment. Il vous reste l\u2019eau du robinet, et un geste magnifique."}</p>`,`<div class="two"><button class="btn alt" id="again">Effacer</button><button class="btn" data-n>Signer l\u2019\u0153uvre</button></div>${Ai("Sans titre","Fa\xE7on expressionnisme abstrait")}`,{off:-.02}),n(null,"#fffaf1","#2a1c27","","",{shop:1})}function Kp(n){let e=fs[n.oeil],t=new Set(n.v.map(h=>h.o.id)),i=ms("expo_want",{}),s=[...Xn],r=n.n,a=on.filter(h=>!t.has(h.id)&&!h.nat&&h.g[0]!="\xC9v\xE8nement"&&h.b>=Mo&&h.a<=Mo&&r0(Mo,h.b)>1),o=h=>(i[h.id]?5:0)+(e?h.g.reduce((d,f)=>d+(e.g.includes(f)?3-e.g.indexOf(f)*.4:0),0):0)+(n.tags.some(d=>h.g.includes(d[0]))?1:0)+(h.w&&!h.w.p?1.2:0)+Cn(h.id)()*.5,l=h=>h.sort((d,f)=>o(f)-o(d)),c=s.length?l(a.filter(h=>s.some(d=>m0(h,d)))):l(a);return n.ou=!s.length||!c.length?"":s.length>1?"pr\xE8s de chez vous":s[0]=="Paris"?"\xE0 Paris et alentour":"\xE0 "+s[0],(c.length?c:l(a)).slice(0,3).map(h=>({o:h,e:""}))}var sy={top(n,e){let t=Bs.querySelector(".top");t&&(t.innerHTML=yr(`<h2>${n}</h2>${e?`<p class="p">${e}</p>`:""}`))},cap(n,e){let t=bt("cap");t&&(t.innerHTML=yr(n),t.classList.toggle("gr",!!e))},next(n,e){let t=bt("suite");t&&(t.hidden=!n,t.textContent=n||"",t.onclick=i=>{i.stopPropagation(),e===1?So():e&&e()})}},Sn=bt("stage"),Xc=bt("gl"),ha=bt("wipe"),Bs=bt("ui"),ui,o0,ai=new Tn(36,.5,.1,80),Ki={x:0,y:0},ji={x:0,y:0},zs=0,qc=0,Wn=null,l0=0;function ry(){ui=new Lc({canvas:Xc,antialias:!0,powerPreference:"high-performance"}),ui.setPixelRatio(yo=Math.min(2,devicePixelRatio||1)),ui.toneMapping=no,ui.toneMappingExposure=.62,ui.shadowMap.enabled=!0,ui.shadowMap.type=sr,o0=new sa(ui).fromScene(new Uc,.04).texture,Jc()}function Jc(){let n=Sn.clientWidth,e=Sn.clientHeight;ui.setSize(n,e,!1);let t=n/e;ai.aspect=t,ai.fov=da?Math.min(45,2*Math.atan(.315*Math.max(1,1.42/t))*180/Math.PI):2*Math.atan(Math.tan(22.5*Math.PI/180)*Math.max(1,.51/t))*180/Math.PI,h0()}var c0=()=>{let n=Sn.clientWidth>Sn.clientHeight*1.12,e=n!=da;return da=n,Sn.dataset.l=n?1:0,e};function h0(){let n=Sn.clientWidth,e=Sn.clientHeight,t=Wn?Wn.off??-.085:0;da?ai.setViewOffset(n,e,Wn&&Wn.cls=="low"?-.12*n:-.17*n,(Wn&&Wn.offl||0)*e,n,e):ai.setViewOffset(n,e,0,t*e,n,e),ai.updateProjectionMatrix()}function u0(n){if(l0=requestAnimationFrame(u0),!lt)return;let e=Math.min(.05,(n-qc)/1e3)*(window.__speed||1);qc=n,ju(e)}function ju(n){n>0&&zs>1&&Wu<400&&(Wu++,Hu+=n>.034?1:0,Wu%60==0&&(Hu>36&&yo>1&&(yo=Math.max(1,yo*.78),ui.setPixelRatio(yo),Jc()),Hu=0)),zs+=n,Ki.x+=(ji.x-Ki.x)*Math.min(1,n*4),Ki.y+=(ji.y-Ki.y)*Math.min(1,n*4);let e=s0&&!lt.paint&&Wn.sc!=Uu?6:zs;lt.up&&lt.up(e,n,Ki),lt.cam(ai,e,Ki,n),Wn.tick&&Wn.tick(zs),ui.render(lt.s,ai)}var ps=new Map,yo=0,Hu=0,Wu=0;function Kc(n){n.s.traverse(e=>{e.geometry&&e.geometry.dispose();for(let t of[].concat(e.material||[]))if(!t.userData.keep){for(let i of["map","bumpMap"])t[i]&&!t[i].userData.keep&&t[i].dispose();t.dispose()}}),n.s.background&&n.s.background.isTexture&&n.s.background.dispose()}function Hc(n){let e=Ei[n];if(!e||e.shop)return null;let t=ps.get(e);return t||(t=(async()=>{let i=await e.sc(Ke,o0);if(!ps.has(e))return Kc(i),i;let s=ai.clone();i.cam(s,0,{x:0,y:0},0);try{await ui.compileAsync(i.s,s)}catch{}let r=new Set;i.s.traverse(a=>{for(let o of[].concat(a.material||[]))for(let l of["map","bumpMap"])o[l]&&r.add(o[l])});for(let a of r)ui.initTexture(a),await vn();return i})(),ps.set(e,t)),t}function ay(){for(let[n,e]of ps){let t=Ei.indexOf(n);(t<0||Math.abs(t-pn)>1&&n.sc!=Fu)&&(ps.delete(n),e.then(i=>i!=lt&&Kc(i)))}}function oy(){lt=null}function d0(){lt=null;for(let[n,e]of ps)ps.delete(n),e.then(Kc)}var ly=n=>new Promise(e=>setTimeout(e,n));async function jp(n,e){let t=ha.width=Sn.clientWidth,i=ha.height=Sn.clientHeight,s=ha.getContext("2d");if(ha.style.opacity=1,s0||window.__fast){e?(s.fillStyle=n,s.fillRect(0,0,t,i)):ha.style.opacity=0;return}e||(s.fillStyle=n,s.fillRect(0,0,t,i),s.globalCompositeOperation="destination-out");let r=6,a=i/r*1.35,o=e?170:300,l=performance.now(),c=Cn(n+e),h=[...Array(r)].map(()=>c()*.3),d=[...Array(r)].map(()=>[...Array(22)].map(()=>[c(),c()])),f=Array(r).fill(0);await new Promise(p=>{let _=x=>{let g=Math.min(1,(x-l)/o);for(let m=0;m<r;m++){let y=Math.max(0,Math.min(1,(g*1.3-h[m])/1)),M=m%2?-1:1,b=f[m];f[m]=y,d[m].forEach(([S,T],u)=>{let v=(m+.5)*i/r+(u/21-.5)*a,E=Math.max(0,Math.min(1.1,y*1.25-S*.14)),w=Math.max(0,b*1.25-S*.14-.02);s.strokeStyle=e?rn(n,T<.5?"#000000":"#ffffff",T*.09):"#000",s.lineWidth=a/18,s.beginPath();let I=N=>M>0?N*t*1.05-10:t-N*t*1.05+10;s.moveTo(I(w),v),s.lineTo(I(E),v+(T-.5)*8),s.stroke()})}g<1?requestAnimationFrame(_):p()};requestAnimationFrame(_)}),s.globalCompositeOperation="source-over",e?(s.fillStyle=n,s.fillRect(0,0,t,i)):ha.style.opacity=0}async function fa(n){let e=++ca;pn=Math.max(0,Math.min(Ei.length-1,n));let t=Ei[pn];if(window.W.busy=1,cy(),Hc(pn),await jp(t.wall,!0),e!=ca)return;oy(),Wn=t,ji={x:0,y:0},Ki={x:0,y:0},t.z=0;for(let s of[Sn,document.body])s.style.setProperty("--wall",t.wall),s.style.setProperty("--fg",t.fg);if(bt("prog").innerHTML=Ei.map((s,r)=>`<i class="${r<=pn?"on":""}"></i>`).join(""),t.shop)Xc.style.visibility="hidden",Bs.className="ui shop",Bs.innerHTML=uy(),fy();else{Bs.className="ui "+(t.cls||""),Bs.innerHTML=`<div class="top">${t.top()}</div><div class="bot">${t.bot()}</div>`,Xc.style.visibility="visible";let s=performance.now(),r=await Hc(pn);if(window.W.attente=Math.round(performance.now()-s),e!=ca)return;lt=r,h0(),zs=0,qc=performance.now(),ju(0),lt.start&&lt.start();let a=bt("again");a&&(a.onclick=o=>{o.stopPropagation(),lt.clear()})}let i=bt("ton");if(i){let s=0;i.onclick=r=>{r.stopPropagation(),lt.say(Yu[++s%Yu.length])}}await ly(16),e==ca&&(await jp(t.wall,!1),e==ca&&(window.W.busy=0,ay(),setTimeout(()=>e==ca&&Hc(pn+1),350)))}var cy=()=>{bt("go0").hidden=!pn,bt("go0").classList.toggle("sh",pn==Ei.length-1),bt("go1").hidden=!pn||pn==Ei.length-1},hy=()=>{let n=[...new Set([...Ke.v,...Ke.recs||[],...Ke.wants].map(e=>e.o).filter(e=>e.w&&e.w.c))];return n.length?"\u0152uvres de votre visite : "+n.map(e=>jt(e.w.t)+", "+jt(e.w.c)).join(" ; ")+". ":""},uy=()=>yr(`<div class="top"><h2 class="sm">La sortie se fait par la boutique</h2><p class="p" style="margin-top:2cqw">Comme partout. Sauf qu\u2019ici, c\u2019est gratuit et que l\u2019artiste, c\u2019est vous.</p><div class="seg" role="group" aria-label="Format"><button data-f="a" class="on">Affiche</button><button data-f="c">Carte</button><button data-f="m">Magnet</button></div></div><div class="grow"><canvas id="po"></canvas></div><button class="btn red" id="dl">T\xE9l\xE9charger l\u2019affiche</button><details class="cre"><summary>Cr\xE9dits</summary>${hy()}Photographies : Didier Descouens, CC BY-SA 4.0 (La Dame \xE0 la licorne) ; MOSSOT, CC BY-SA 3.0 (L\u2019Inondation de Saint-Cloud) ; AlSepPhoenix, CC BY 4.0 (tapis de la Grande Galerie) ; Sailko, CC BY 3.0 (masque ha\xEFda) ; Jmax, CC BY-SA 4.0 (Osny). Images recadr\xE9es.</details>`);function dy(n){let e=n.w,t=n.h,i=Bt(e,t),s=i.getContext("2d");s.drawImage(n.c,0,0);let r=s.getImageData(0,0,e,t),a=n.b.getContext("2d").getImageData(0,0,e,t).data,o=r.data;for(let l=1;l<t-1;l++)for(let c=1;c<e-1;c++){let h=(l*e+c)*4,d=(a[h+4]-a[h-4]+(a[h+e*4]-a[h-e*4]))*-.16;o[h]+=d,o[h+1]+=d,o[h+2]+=d}return s.putImageData(r,0,0),i}function fy(){(!Ke.drip||!(Ke.drip.touched||Ke.drip.fin))&&(Ke.drip=new xo(Ke).full());let n=dy(Ke.drip),e=bt("po"),t=bt("dl"),i="a",s={a:"l\u2019affiche",c:"la carte postale",m:"le magnet"},r=()=>{py(e,i,n);let a=e.parentElement,o=Math.min(a.clientWidth/e.width,a.clientHeight/e.height);e.style.width=e.width*o+"px",e.style.height=e.height*o+"px",t.textContent="T\xE9l\xE9charger "+s[i],Bs.querySelectorAll(".seg button").forEach(l=>l.classList.toggle("on",l.dataset.f==i))};r(),Bs.querySelectorAll(".seg button").forEach(a=>a.onclick=()=>{i=a.dataset.f,r()}),t.onclick=()=>e.toBlob(async a=>{let o="retrospective-2026-"+$u(_r.n||"moi").replace(/[^a-z0-9]/g,"")+{a:"-affiche",c:"-carte",m:"-magnet"}[i]+".png",l=new File([a],o,{type:"image/png"});if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[l]}))try{await navigator.share({files:[l]});return}catch(h){if(h.name=="AbortError")return}let c=document.createElement("a");c.href=URL.createObjectURL(a),c.download=o,c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),5e3)})}function gr(n,e,t,i,s,r){do n.font=`${r?"italic ":""}${s} ${i}px Fraunces`,i-=2;while(n.measureText(e).width>t&&i>18);return i+2}function py(n,e,t){let[i,s]={a:[1080,1920],c:[1500,1050],m:[1080,1080]}[e];n.width=i,n.height=s;let r=n.getContext("2d"),a=Ke.n,o=_r.n||"Moi",l=64,c=(p,_,x,g)=>{let m=Math.max(x/t.width,g/t.height),y=x/m,M=g/m;r.imageSmoothingQuality="high",r.drawImage(t,(t.width-y)/2,(t.height-M)/2,y,M,p,_,x,g)};r.fillStyle="#fffaf1",r.fillRect(0,0,i,s),r.fillStyle="#2a1c27";let h=Ke.oeil?`${a} ${Gs(a,"exposition")}, un \u0153il ${fs[Ke.oeil].a}`:a?`${a} ${Gs(a,"exposition")}, ${Ke.pig.length} ${Gs(Ke.pig.length,"pigment")}`:"0 exposition, eau du robinet sur toile",d="alloexpo.github.io/expositions",f=Ke.arch.t;if(e=="c"){c(l,l,820,s-2*l);let p=l+820+56,_=i-p-l,x=l+gr(r,o,_,150,700)*.75;r.fillText(o,p,x),x+=70,r.fillStyle="#d8432e",gr(r,"R\xE9trospective 2026",_,60,600,1),r.fillText("R\xE9trospective 2026",p,x),r.fillStyle="#2a1c27",x=s-l-110,gr(r,f,_,44,600),r.fillText(f,p,x),r.font="500 25px Inter",r.fillText(h,p,x+44),r.font="500 23px Inter",r.fillStyle="#6f5f63",r.fillText(d,p,s-l)}else if(e=="m")c(0,0,i,s-230),gr(r,o,i*.5,120,700),r.fillText(o,l,s-100),r.fillStyle="#d8432e",r.font="italic 600 44px Fraunces",r.fillText("R\xE9trospective 2026",l,s-44),r.fillStyle="#2a1c27",r.textAlign="right",gr(r,f,i*.4,38,600),r.fillText(f,i-l,s-100),r.font="500 22px Inter",r.fillStyle="#6f5f63",r.fillText("Alloexpo",i-l,s-46),r.textAlign="left";else{c(l,l,i-2*l,1180);let p=gr(r,o,i-2*l,230,700),_=1180+l+40+p*.76;r.fillText(o,l-6,_),r.fillStyle="#d8432e",r.font="italic 600 76px Fraunces",r.fillText("R\xE9trospective 2026",l,_+62+p*.24),r.fillStyle="#2a1c27",gr(r,f,i-2*l,52,600),r.fillText(f,l,1920-l-112),r.font="500 31px Inter",r.fillText(h,l,1920-l-58),r.fillStyle="#6f5f63",r.font="500 27px Inter",r.fillText("Commissariat : "+o+". "+d,l,1920-l)}}var my=(n,e,t)=>yr(t?`<b>${jt(vr(n.t))}</b><br>${jt(n.l)}, jusqu\u2019au ${Ke.day(n.b)}.<br><em>${jt(n.w.t)}</em>${n.w.d?", "+jt(n.w.d):""}`:`<b>${jt(n.w.t)}</b><br>${[n.w.d,n.w.m].filter(Boolean).map(jt).join("<br>")}${n.w.d||n.w.m?"<br>":""}<em>${jt(vr(n.t))}</em>, ${jt(n.l.split(/ – | \(/)[0])}${e?" "+e:""}`),gy=(n,e)=>{let t=()=>{let i=ms("expo_want",{});n.textContent=i[e.id]?"Dans vos envies \u2713":"Ajouter \xE0 mes envies",n.classList.toggle("alt",!!i[e.id])};n.onclick=i=>{i.stopPropagation();let s=ms("expo_want",{});s[e.id]?delete s[e.id]:s[e.id]=1,ed("expo_want",s),t()},t()},So=()=>pn<Ei.length-1&&fa(pn+1),Qu=()=>pn&&fa(pn-1),ua=n=>{let e=Sn.getBoundingClientRect();return new me((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2)},Xu=new ir,Jn=null;Sn.addEventListener("pointerdown",n=>{if(!(eh!="w"||n.target.closest("button"))&&(Jn={x:n.clientX,y:n.clientY,m:0,px:ji.x,py:ji.y},lt&&lt.paint)){let e=lt.down(ua(n),ai);Jn.paint=e,e&&(lt.D.touched=1,Sn.setPointerCapture(n.pointerId))}});Sn.addEventListener("pointermove",n=>{if(Jn){let e=n.clientX-Jn.x,t=n.clientY-Jn.y;if(Jn.m=Math.max(Jn.m,Math.hypot(e,t)),Jn.paint){if(Jn.paint=="toile")for(let s of n.getCoalescedEvents?.()||[n])lt.move(ua(s),ai);return}let i=Sn.clientWidth;ji.x=Math.max(-1,Math.min(1,Jn.px-e/i*2.2)),ji.y=Math.max(-1,Math.min(1,Jn.py-t/i*1.6))}else if(n.pointerType=="mouse"&&!(lt&&lt.paint)){let e=ua(n);ji.x=e.x*.55,ji.y=e.y*-.35}});var f0=n=>{if(!Jn)return;let e=Jn;if(Jn=null,e.paint){lt&&lt.upp&&lt.upp();return}if(!(e.m>9||n.type=="pointercancel"||n.target.closest("button,canvas#po"))&&!(!Wn||Wn.shop&&ua(n).x>-.4)){if(lt&&lt.pick){Xu.setFromCamera(ua(n),ai);let t=lt.hit?lt.hit(Xu):(Xu.intersectObjects(lt.pick,!0)[0]||{}).object,i=bt("cap");if(lt.tap&&(t||lt.f)){for(;t&&!t.userData.x;)t=t.parent;i&&(i.dataset.d??=i.textContent);let s=lt.hit&&t&&t!=lt.f,r=lt.tap(lt.f&&!s?lt.f:t);if(lt.f=r?t:null,i){let a=r&&(r.o||r);i.classList.toggle("gr",!!(r&&a.w&&!(lt.f&&lt.f.userData.cap))),a?lt.f.userData.cap?i.textContent=yr(lt.f.userData.cap)+(r.e?" "+r.e:""):i.innerHTML=my(a,r.e,Wn.conseil):i.textContent=i.dataset.d;let o=bt("env");o&&(o.hidden=!a,a&&gy(o,a))}return}if(lt.hold)return}ua(n).x<-.4?Qu():So()}};Sn.addEventListener("pointerup",f0);Sn.addEventListener("pointercancel",f0);Bs.addEventListener("click",n=>{let e=n.target.closest("button");e&&"n"in e.dataset&&So()});bt("go1").onclick=So;bt("go0").onclick=Qu;addEventListener("keydown",n=>{if(!/INPUT/.test(n.target.tagName)){if(n.key=="Escape")return sd();eh=="w"&&(n.key=="ArrowRight"&&So(),n.key=="ArrowLeft"&&Qu())}});var Qp;addEventListener("resize",()=>{clearTimeout(Qp),Qp=setTimeout(()=>{if(!Ku||eh!="w")return;let n=c0();Jc(),n?(Ke.land=da,d0(),fa(pn)):Wn&&Wn.shop&&fa(pn)},150)});var $u=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");var ms=(n,e)=>{try{let t=JSON.parse(localStorage.getItem(n));return t&&typeof t=="object"?t:e}catch{return e}},ed=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},td=["\u2764\uFE0F","\u{1F929}","\u{1F642}","\u{1F914}","\u{1F4A9}"],Yc=new Map(on.map(n=>[n.id,n])),e0=ms("expo_rate",{}),_y=ms("expo_vote",{}),p0=n=>{let e=e0[n]!==void 0?e0[n]:_y[n];return td.includes(e)?e:""},xr=ms("expo_retro_vu",{n:"",v:{}});qn.v=Object.keys(xr.v||{}).filter(n=>Yc.has(n)).map(n=>({o:Yc.get(n),e:td.includes(xr.v[n])?xr.v[n]:""}));bt("nom").value=String(xr.n||"").slice(0,16);var jc=()=>ed("expo_retro_vu",{n:bt("nom").value.trim(),...bo?{c:[...Xn]}:{},v:Object.fromEntries(qn.v.map(n=>[n.o.id,n.e]))}),nd=new Set(on.filter(n=>n.pr).map(n=>n.v)),m0=(n,e)=>n.v=="France"||(e=="Paris"?n.pr??(n.v=="Paris"||nd.has(n.v)):n.v==e&&!n.pr),Zu=(()=>{let n={};for(let e of on)if(e.v!="France"){let t=e.pr||e.v=="Paris"||nd.has(e.v)?"Paris":e.v;n[t]=(n[t]||0)+1}return Object.entries(n).sort((e,t)=>t[1]-e[1])})(),xy=ms("expo_want",{}),id=on.filter(n=>p0(n.id)||qn.v.some(e=>e.o==n)),Ju=new Set(id),vy=n=>n.v=="France"?"":nd.has(n.v)||n.v=="Paris"?"Paris":n.v,Xn=new Set((Array.isArray(xr.c)?xr.c:[...id,...on.filter(n=>xy[n.id])].map(vy)).filter(n=>Zu.some(e=>e[0]==n))),bo=Array.isArray(xr.c)||Xn.size>0,$c={},yy=[["Vous y avez r\xE9agi. L\u2019avez-vous vue\xA0?",id],["Encore ouvertes",on.filter(n=>!Ju.has(n)&&n.b>=Wc).sort((n,e)=>n.b<e.b?-1:1)],["D\xE9j\xE0 d\xE9croch\xE9es",on.filter(n=>!Ju.has(n)&&n.b<Wc).sort((n,e)=>n.b<e.b?1:-1)]],My=n=>/^(https?:|data:image)/.test(n)?n:/^img\//.test(n)?"../"+n:"",t0=n=>Zp[n]?`<img alt="" src="${Zp[n]}">`:"",g0=n=>{let e=qn.v.find(i=>i.o==n),t=My(n.im||"");return`<div class="it${e?" seen":""}" data-i="${on.indexOf(n)}"><button class="ps" data-see aria-pressed="${!!e}" aria-label="Je l\u2019ai vue : ${jt(n.t)}">${n.svg||`<span>${jt(vr(n.t))}</span>`}${t?`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="${jt(t)}">`:""}<i>${e?"Vue":""}</i></button><b>${jt(vr(n.t))}</b><small>${jt(n.l.split(/ – | \(/)[0])}</small>${e?`<div class="ems">${td.map(i=>`<button class="em${e.e==i?" on":""}" data-e="${i}" aria-label="R\xE9action ${i}">${i}</button>`).join("")}</div>`:""}</div>`};bt("lst").addEventListener("error",n=>{n.target.tagName=="IMG"&&n.target.remove()},!0);var n0=18;function Qc(){let n=$u(bt("q").value.trim()),e=bt("lst");if(bt("vest").dataset.c=bo||n?1:0,bt("vil").innerHTML=`<button data-v="" class="${Xn.size?"":"on"}" aria-pressed="${!Xn.size}">Partout</button>`+Zu.map(([t])=>`<button data-v="${jt(t)}" class="${Xn.has(t)?"on":""}" aria-pressed="${Xn.has(t)}">${t0(t)}${jt(t)}</button>`).join(""),!bo&&!n){e.className="lst choix",e.innerHTML="<h3>Dans quelle ville, vos expositions&nbsp;?</h3>"+Zu.map(([t,i])=>`<button class="vb" data-v="${jt(t)}">${t0(t)}<b>${t=="Paris"?"Paris et alentours":jt(t)}</b><small>${i} ${Gs(i,"exposition")}</small></button>`).join("")+`<button class="vb tout" data-v=""><b>Partout en France</b><small>${on.length} expositions</small></button>`;return}e.className="lst",e.innerHTML=yy.map(([t,i],s)=>{let r=i.filter(o=>n?$u(o.t+" "+o.l+" "+o.v).includes(n):!Xn.size||Ju.has(o)&&s==0||[...Xn].some(l=>m0(o,l)));if(!r.length)return"";let a=n||$c[s]||r.length<=n0+6?r:r.slice(0,n0);return`<h3>${t}</h3>`+a.map(g0).join("")+(a.length<r.length?`<button class="plus" data-p="${s}">Voir les ${r.length-a.length} autres</button>`:"")}).join("")||`<p class="no">${n?"Aucune exposition ne correspond. Essayez un nom de lieu.":"Rien ici pour 2026. Essayez une autre ville."}</p>`}var _0=n=>{n?bo?Xn.has(n)?Xn.delete(n):Xn.add(n):(Xn.clear(),Xn.add(n)):Xn.clear(),bo=!0;for(let e in $c)delete $c[e];jc(),Qc(),bt("lst").scrollTop=0,bt("vil").querySelector(".on")?.scrollIntoView({block:"nearest",inline:"center"})};bt("vil").onclick=n=>{let e=n.target.closest("button");e&&_0(e.dataset.v)};var x0=()=>{let n=qn.v.length;bt("in").textContent=n?"Entrer avec "+n+" "+Gs(n,"exposition"):"Je d\xE9couvre sans rien cocher",bt("dur").textContent=n<4?"Parcours court : un petit jeu, trois id\xE9es de visites, environ 3 minutes.":"Parcours complet : une dizaine de salles, environ 5 minutes."};bt("lst").onclick=n=>{let e=n.target.closest("button");if(!e)return;if("v"in e.dataset)return _0(e.dataset.v);if("p"in e.dataset)return $c[e.dataset.p]=1,Qc();let t=e.closest(".it"),i=on[t.dataset.i],s=qn.v.findIndex(a=>a.o==i);"see"in e.dataset?s<0?qn.v.push({o:i,e:p0(i.id)}):qn.v.splice(s,1):qn.v[s].e=qn.v[s].e==e.dataset.e?"":e.dataset.e,t.outerHTML=g0(i);let r=bt("lst").querySelector(`[data-i="${on.indexOf(i)}"] ${"see"in e.dataset?"[data-see]":'[data-e="'+e.dataset.e+'"]'}`);r&&r.focus({preventScroll:!0}),jc(),x0()};bt("q").oninput=Qc;bt("nom").oninput=jc;var sd=()=>{location.href="../"};bt("vs").onclick=sd;bt("quit").onclick=sd;var eh="v",Ku=!1;bt("in").onclick=async()=>{let n=new Set(qn.v.map(i=>i.o.id)),e=ms("expo_want",{});qn.w=Object.keys(e).filter(i=>e[i]&&Yc.has(i)&&!n.has(i)).map(i=>Yc.get(i)),qn.n=bt("nom").value.trim(),jc();let t=ms("expo_retro26",{});if(i0||ed("expo_retro26",{...t,fait:1}),c0(),Ku)d0();else try{ry(),Ku=!0,l0=requestAnimationFrame(u0)}catch{bt("in").textContent="La 3D n\u2019est pas disponible sur cet appareil";return}eh="w",Sn.dataset.m="w",Jc(),_r=qn,Ei=iy(),fa(0)};document.addEventListener("visibilitychange",()=>{qc=performance.now()});Xc.addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()});Qc();x0();document.body.classList.add("pret");Promise.all(["700 40px Fraunces","italic 600 40px Fraunces","600 20px Fraunces","600 20px Inter","800 20px Inter","900 20px Inter"].map(n=>document.fonts.load(n)));window.W={at(n){let e=lt.pick[n].getWorldPosition(new B);return e.y+=.4,e.project(ai),[(e.x+1)/2,(1-e.y)/2]},show:fa,get rooms(){return Ei},get cur(){return pn},sim(n){for(let e=0;e<n*30;e++)zs+=1/30,lt&&lt.up&&lt.up(zs,1/30,Ki),lt&&lt.cam(ai,zs,Ki,1/30);lt&&ju(.001)},look(n,e){ji={x:n,y:e},Ki={x:n,y:e}},get A(){return lt},get S(){return Ke}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
