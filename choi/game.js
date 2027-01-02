var Mp=0,yu=1,wp=2;var er=1,Tp=2,na=3,ti=0,Sn=1,pn=2,gi=0,Ts=1,vo=2,_u=3,bu=4,ia=5;var nr=100,Ep=101,Ap=102,Rp=103,kp=104,sa=200,ra=201,Cp=202,Ip=203,ir=204,sr=205,Pp=206,Lp=207,Dp=208,Np=209,Fp=210,Up=211,Op=212,Bp=213,zp=214,kc=0,Cc=1,Ic=2,Fr=3,Pc=4,Lc=5,Dc=6,Nc=7,ih=0,Hp=1,Gp=2,Ci=0,Su=1,Mu=2,wu=3,rr=4,Tu=5,yo=6,Eu=7,nu="attached",Vp="detached",Au=300,ns=301,Es=302,ar=303,_o=304,Ti=1e3,Bn=1001,Ur=1002,Fe=1003,aa=1004;var bo=1005;var Be=1006,sh=1007;var xi=1008;var Gn=1009,Ru=1010,ku=1011,oa=1012,rh=1013,Yn=1014,vn=1015,Mn=1016,ah=1017,oh=1018,or=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,ei=1023,Ei=1026,Ii=1027,ch=1028,hh=1029,As=1030,lh=1031;var uh=1033,So=33776,Mo=33777,wo=33778,To=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,xh=37492,vh=37496,yh=37488,_h=37489,Eo=37490,bh=37491,Sh=37808,Mh=37809,wh=37810,Th=37811,Eh=37812,Ah=37813,Rh=37814,kh=37815,Ch=37816,Ih=37817,Ph=37818,Lh=37819,Dh=37820,Nh=37821,Fh=36492,Uh=36494,Oh=36495,Bh=36283,zh=36284,Ao=36285,Hh=36286;var qs=2300,Xs=2301,Ac=2302,iu=2303,su=2400,ru=2401,au=2402,Wp=2500;var Du=0,Ro=1,ca=2,qp=3200;var ko=0,Xp=1,is="",Ve="srgb",cn="srgb-linear",Ba="linear",Ee="srgb";var Rc=7680;var Kp=519,Yp=512,$p=513,Zp=514,Nu=515,Jp=516,jp=517,Fu=518,Uu=519,Ou=35044;var Bu="300 es",jn=2e3,Or=2001;function Jg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jg.Float16Array=Float16Array);function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){let i=Br("canvas");return i.style.display="block",i}var Ef={},zr=null;function za(...i){let t="THREE."+i.shift();zr?zr("log",t,...i):console.log(t,...i)}function tm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=tm(i);let t="THREE."+i.shift();if(zr)zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=tm(i);let t="THREE."+i.shift();if(zr)zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,Ut(...i))}function em(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nm={[kc]:kc,[Ic]:Dc,[Pc]:Pc,[Fr]:Lc,[Cc]:Cc,[Dc]:Ic,[Nc]:Nc,[Lc]:Fr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,Na=Math.PI/180,Ks=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function t0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function e0(i,t,e){return i!==t?(e-i)/(t-i):0}function Fa(i,t,e){return(1-e)*i+e*t}function n0(i,t,e,n){return Fa(i,t,1-Math.exp(-e*n))}function i0(i,t=1){return t-Math.abs(zu(i,t*2)-t)}function s0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function r0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function a0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function o0(i,t){return i+Math.random()*(t-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(Af=i);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l0(i){return i*Na}function u0(i){return i*Ks}function d0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function f0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function p0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),l=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*l,c*d,c*u,o*h);break;case"YZY":i.set(c*u,o*l,c*d,o*h);break;case"ZXZ":i.set(c*d,c*u,o*l,o*h);break;case"XZX":i.set(o*l,c*p,c*f,o*h);break;case"YXY":i.set(c*f,o*l,c*p,o*h);break;case"ZYZ":i.set(c*p,c*f,o*l,o*h);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ss={DEG2RAD:Na,RAD2DEG:Ks,generateUUID:vi,clamp:ie,euclideanModulo:zu,mapLinear:t0,inverseLerp:e0,lerp:Fa,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:a0,randFloat:o0,randFloatSpread:c0,seededRandom:h0,degToRad:l0,radToDeg:u0,isPowerOfTwo:d0,ceilPowerOfTwo:f0,floorPowerOfTwo:Co,setQuaternionFromProperEuler:p0,normalize:Gu,denormalize:Hu},st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],l=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==u||h!==f||l!==p){let m=c*u+h*f+l*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,c=c*g+u*o,h=h*g+f*o,l=l*g+p*o,d=d*g+v*o}else{c=c*g+u*o,h=h*g+f*o,l=l*g+p*o,d=d*g+v*o;let y=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=y,h*=y,l*=y,d*=y}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],l=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+l*d+c*f-h*u,t[e+1]=c*p+l*u+h*d-o*f,t[e+2]=h*p+l*f+o*u-c*d,t[e+3]=l*p-o*d-c*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*l*d+h*f*p,this._y=h*f*d-u*l*p,this._z=h*l*p+u*f*d,this._w=h*l*d-u*f*p;break;case"YXZ":this._x=u*l*d+h*f*p,this._y=h*f*d-u*l*p,this._z=h*l*p-u*f*d,this._w=h*l*d+u*f*p;break;case"ZXY":this._x=u*l*d-h*f*p,this._y=h*f*d+u*l*p,this._z=h*l*p+u*f*d,this._w=h*l*d-u*f*p;break;case"ZYX":this._x=u*l*d-h*f*p,this._y=h*f*d+u*l*p,this._z=h*l*p-u*f*d,this._w=h*l*d+u*f*p;break;case"YZX":this._x=u*l*d+h*f*p,this._y=h*f*d+u*l*p,this._z=h*l*p-u*f*d,this._w=h*l*d-u*f*p;break;case"XZY":this._x=u*l*d-h*f*p,this._y=h*f*d-u*l*p,this._z=h*l*p+u*f*d,this._w=h*l*d+u*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],l=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-s*o,this._w=a*l-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),l=Math.sin(h);c=Math.sin(c*h)/l,e=Math.sin(e*h)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),l=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*h+a*d-o*l,this.y=n+c*l+o*h-r*d,this.z=s+c*d+r*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new I,Rf=new Fn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],b=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*v+o*y+c*E,r[3]=a*m+o*_+c*T,r[6]=a*g+o*b+c*x,r[1]=h*v+l*y+d*E,r[4]=h*m+l*_+d*T,r[7]=h*g+l*b+d*x,r[2]=u*v+f*y+p*E,r[5]=u*m+f*_+p*T,r[8]=u*g+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*o*h-n*r*l+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],d=l*a-o*h,u=o*c-l*r,f=h*r-a*c,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*h-l*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(l*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Jt,kf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cn]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:kf,fromXYZ:Cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:kf,fromXYZ:Cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ae=m0();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Br("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var x0=0,Cl=new I,un=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Be,a=xi,o=ei,c=Gn,h=i.DEFAULT_ANISOTROPY,l=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=vi(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Au;un.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(l-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,b=(f+1)/2,E=(g+1)/2,T=(l+u)/4,x=(d+v)/4,S=(p+m)/4;return _>b&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=x/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-l)*(u-l));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(u-l)/y,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,l,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,l,d,u,f,p,v,m)}set(t,e,n,s,r,a,o,c,h,l,d,u,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=l,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*l,f=a*d,p=o*l,v=o*d;e[0]=c*l,e[4]=-c*d,e[8]=h,e[1]=f+p*h,e[5]=u-v*h,e[9]=-o*c,e[2]=v-u*h,e[6]=p+f*h,e[10]=a*c}else if(t.order==="YXZ"){let u=c*l,f=c*d,p=h*l,v=h*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*l,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*l,f=c*d,p=h*l,v=h*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*l,e[9]=v-u*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*l,f=a*d,p=o*l,v=o*d;e[0]=c*l,e[4]=p*h-f,e[8]=u*h+v,e[1]=c*d,e[5]=v*h+u,e[9]=f*h-p,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*l,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*l,e[9]=-o*l,e[2]=-h*l,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*c,f=a*h,p=o*c,v=o*h;e[0]=c*l,e[4]=-d,e[8]=h*l,e[1]=u*d+v,e[5]=a*l,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*l,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,y0)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ds.crossVectors(n,Vn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ds.crossVectors(n,Vn)),ds.normalize(),$o.crossVectors(Vn,ds),s[0]=ds.x,s[4]=$o.x,s[8]=Vn.x,s[1]=ds.y,s[5]=$o.y,s[9]=Vn.y,s[2]=ds.z,s[6]=$o.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],_=n[7],b=n[11],E=n[15],T=s[0],x=s[4],S=s[8],k=s[12],A=s[1],P=s[5],U=s[9],L=s[13],D=s[2],O=s[6],V=s[10],B=s[14],Q=s[3],X=s[7],J=s[11],ot=s[15];return r[0]=a*T+o*A+c*D+h*Q,r[4]=a*x+o*P+c*O+h*X,r[8]=a*S+o*U+c*V+h*J,r[12]=a*k+o*L+c*B+h*ot,r[1]=l*T+d*A+u*D+f*Q,r[5]=l*x+d*P+u*O+f*X,r[9]=l*S+d*U+u*V+f*J,r[13]=l*k+d*L+u*B+f*ot,r[2]=p*T+v*A+m*D+g*Q,r[6]=p*x+v*P+m*O+g*X,r[10]=p*S+v*U+m*V+g*J,r[14]=p*k+v*L+m*B+g*ot,r[3]=y*T+_*A+b*D+E*Q,r[7]=y*x+_*P+b*O+E*X,r[11]=y*S+_*U+b*V+E*J,r[15]=y*k+_*L+b*B+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],l=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=c*f-h*u,_=o*f-h*d,b=o*u-c*d,E=a*f-h*l,T=a*u-c*l,x=a*d-o*l;return e*(v*y-m*_+g*b)-n*(p*y-m*E+g*T)+s*(p*_-v*E+g*x)-r*(p*b-v*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],l=t[10];return e*(a*l-o*h)-n*(r*l-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,_=e*c-s*a,b=e*h-r*a,E=n*c-s*o,T=n*h-r*o,x=s*h-r*c,S=l*v-d*p,k=l*m-u*p,A=l*g-f*p,P=d*m-u*v,U=d*g-f*v,L=u*g-f*m,D=y*L-_*U+b*P+E*A-T*k+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(o*L-c*U+h*P)*O,t[1]=(s*U-n*L-r*P)*O,t[2]=(v*x-m*T+g*E)*O,t[3]=(u*T-d*x-f*E)*O,t[4]=(c*A-a*L-h*k)*O,t[5]=(e*L-s*A+r*k)*O,t[6]=(m*b-p*x-g*_)*O,t[7]=(l*x-u*b+f*_)*O,t[8]=(a*U-o*A+h*S)*O,t[9]=(n*A-e*U-r*S)*O,t[10]=(p*T-v*b+g*y)*O,t[11]=(d*b-l*T-f*y)*O,t[12]=(o*k-a*P-c*S)*O,t[13]=(e*P-n*k+s*S)*O,t[14]=(v*_-p*E-m*y)*O,t[15]=(l*E-d*_+u*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+n,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,l=a+a,d=o+o,u=r*h,f=r*l,p=r*d,v=a*l,m=a*d,g=o*d,y=c*h,_=c*l,b=c*d,E=n.x,T=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(f+b)*E,s[2]=(p-_)*E,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+_)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),c=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let h=1/a,l=1/o,d=1/c;return oi.elements[0]*=h,oi.elements[1]*=h,oi.elements[2]*=h,oi.elements[4]*=l,oi.elements[5]*=l,oi.elements[6]*=l,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=jn,c=!1){let h=this.elements,l=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Or)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,c=!1){let h=this.elements,l=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Or)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new I,oi=new Zt,v0=new I(0,0,0),y0=new I(1,1,1),ds=new I,$o=new I,Vn=new I,If=new Zt,Pf=new Fn,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_0=0,Lf=new I,Mr=new Fn,Bi=new Zt,Zo=new I,wa=new I,b0=new I,S0=new Fn,Df=new I(1,0,0),Nf=new I(0,1,0),Ff=new I(0,0,1),Uf={type:"added"},M0={type:"removed"},wr={type:"childadded",child:null},Il={type:"childremoved",child:null},Pl=!0,Ll=!0,He=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ri,n=new Fn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Jt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(wa,Zo,this.up):Bi.lookAt(Zo,wa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Bi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),wr.child=t,this.dispatchEvent(wr),wr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=t}};He.DEFAULT_UP=new I(0,1,0);var en=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&u>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=zu(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dl(a,r,t+1/3),this.g=Dl(a,r,t),this.b=Dl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=im[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ae.workingToColorSpace(Cn.copy(this),t),Math.round(ie(Cn.r*255,0,255))*65536+Math.round(ie(Cn.g*255,0,255))*256+Math.round(ie(Cn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=l<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Ve){ae.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Bs),ci.s===0&&(ci.h=Bs.h),Bs.s===0&&(Bs.h=ci.h);let n=Fa(ci.h,Bs.h,e),s=Fa(ci.s,Bs.s,e),r=Fa(ci.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Rt;Rt.NAMES=im;var Ga=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new I,zi=new I,Nl=new I,Hi=new I,Tr=new I,Er=new I,Of=new I,Fl=new I,Ul=new I,Ol=new I,Bl=new ge,zl=new ge,Hl=new ge,Wa=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),zi.subVectors(n,e),Nl.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(zi),c=hi.dot(Nl),h=zi.dot(zi),l=zi.dot(Nl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*c-o*l)*u,p=(a*l-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(o,Hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bl.setScalar(0),zl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Er.subVectors(r,n),Fl.subVectors(t,n);let c=Tr.dot(Fl),h=Er.dot(Fl);if(c<=0&&h<=0)return e.copy(n);Ul.subVectors(t,s);let l=Tr.dot(Ul),d=Er.dot(Ul);if(l>=0&&d<=l)return e.copy(s);let u=c*d-l*h;if(u<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(n).addScaledVector(Tr,a);Ol.subVectors(t,r);let f=Tr.dot(Ol),p=Er.dot(Ol);if(p>=0&&f<=p)return e.copy(r);let v=f*h-c*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Er,o);let m=l*p-f*d;if(m<=0&&d-l>=0&&f-p>=0)return Of.subVectors(r,s),o=(d-l)/(d-l+(f-p)),e.copy(s).addScaledVector(Of,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ta),jo.subVectors(this.max,Ta),Ar.subVectors(t.a,Ta),Rr.subVectors(t.b,Ta),kr.subVectors(t.c,Ta),!Gl(T0,Ar,Rr,kr,jo)))return!1;fs.subVectors(Rr,Ar),ps.subVectors(kr,Rr),zs.subVectors(Ar,kr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-zs.z,zs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,zs.z,0,-zs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-zs.y,zs.x,0];return Gl(e,Ar,Rr,kr,jo)?(Qo.crossVectors(fs,ps),e=[Qo.x,Qo.y,Qo.z],Gl(e,Ar,Rr,kr,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new I,new I,new I,new I,new I,new I,new I,new I],li=new I,Jo=new qn,Ar=new I,Rr=new I,kr=new I,fs=new I,ps=new I,zs=new I,Ta=new I,jo=new I,Qo=new I,Hs=new I,T0=[1,0,0,0,1,0,0,0,1];function Gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hs.fromArray(i,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),h=e.dot(Hs),l=n.dot(Hs);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var on=new I,tc=new st,E0=0,ze=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.array)}};var Wr=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},A0=new qn,Ea=new I,Vl=new I,zn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):A0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(Vl)),this.expandByPoint(Ea.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,Jn=new Zt,Wl=new He,Cr=new I,Wn=new qn,Aa=new qn,Si=new I,ec=new I,nc=new I,Te=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jg(t)?qr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,Wn.min),nc.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(ec.addVectors(Wn.min,Aa.min),nc.addVectors(Wn.max,Aa.max),Wn.expandByPoint(ec),Wn.expandByPoint(nc)):(Wn.expandByPoint(Aa.min),Wn.expandByPoint(Aa.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Si.fromBufferAttribute(o,h),c&&(Cr.fromBufferAttribute(t,h),Si.add(Cr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new I,c[k]=new I;let l=new I,d=new I,u=new I,f=new st,p=new st,v=new st,m=new I,g=new I;function y(k,A,P){h[k]=h[A]=h[P]=1,l.fromBufferAttribute(n,k),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),d.sub(l),u.sub(l),p.sub(f),v.sub(f);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(U),o[k].add(m),o[A].add(m),o[P].add(m),c[k].add(g),c[A].add(g),c[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let k=0,A=_.length;k<A;++k){let P=_[k],U=P.start,L=P.count;for(let D=U,O=Math.min(t.count,U+L);D<O;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new I,E=new I,T=new I,x=new I;function S(k){T.fromBufferAttribute(s,k),x.copy(T);let A=o[k];b.copy(A),b.sub(T.multiplyScalar(T.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,A);let U=E.dot(c[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,U)}for(let k=0,A=n.count;k<A;++k)h[k]&&S(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,h=new I,l=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(l),c.add(l),h.add(l),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,c){let h=o.array,l=o.itemSize,d=o.normalized,u=new h.constructor(c.length*l),f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*l;for(let g=0;g<l;g++)u[p++]=h[f++]}return new ze(u,l,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,d=h.length;l<d;l++){let u=h[l],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],d=r[h];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,l=a.length;h<l;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new I,Kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.data.array)}},ql=new I,k0=new I,C0=new Jt,ui=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ql.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,Un=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Ts,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ir,this.blendDst=sr,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new I,Xl=new I,ic=new I,sc=new I,xs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xl.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),sc.copy(this.origin).sub(Xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ic),o=sc.dot(this.direction),c=-sc.dot(ic),h=sc.lengthSq(),l=Math.abs(1-a*a),d,u,f,p;if(l>0)if(d=a*c-o,u=a*o-c,p=r*l,d>=0)if(u>=-p)if(u<=p){let v=1/l;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+h;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xl).addScaledVector(ic,u),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),l>=0?(r=(t.min.y-u.y)*l,a=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,a=(t.min.y-u.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,l=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,_=n.z-a.z,b=Math.abs(c),E=Math.abs(h),T=Math.abs(l),x,S,k,A,P,U,L,D,O,V,B,Q;if(b>=E&&b>=T?(k=c,U=d,O=p,Q=g,c>=0?(x=h,S=l,A=u,P=f,L=v,D=m,V=y,B=_):(x=l,S=h,A=f,P=u,L=m,D=v,V=_,B=y)):E>=T?(k=h,U=u,O=v,Q=y,h>=0?(x=l,S=c,A=f,P=d,L=m,D=p,V=_,B=g):(x=c,S=l,A=d,P=f,L=p,D=m,V=g,B=_)):(k=l,U=f,O=m,Q=_,l>=0?(x=c,S=h,A=d,P=u,L=p,D=v,V=g,B=y):(x=h,S=c,A=u,P=d,L=v,D=p,V=y,B=g)),k===0)return null;let X=x/k,J=S/k,ot=1/k,yt=A-X*U,zt=P-J*U,Y=L-X*O,bt=D-J*O,Ct=V-X*Q,Gt=B-J*Q,St=Ct*bt-Gt*Y,Vt=yt*Gt-zt*Ct,Ue=Y*zt-bt*yt;if(s){if(St<0||Vt<0||Ue<0)return null}else if((St<0||Vt<0||Ue<0)&&(St>0||Vt>0||Ue>0))return null;let qt=St+Vt+Ue;if(qt===0)return null;let re=ot*(St*U+Vt*O+Ue*Q);return(qt>0?re<0:re>0)?null:this.at(re/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zf=new Zt,Gs=new xs,rc=new zn,Hf=new I,ac=new I,oc=new I,cc=new I,Gf=new I,Vf=new I,Wf=new I,hc=new st,lc=new st,uc=new st,Kl=new ge,dc=new ge,qf=new I,fc=new I,jt=class extends He{constructor(t=new Te,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){dc.setScalar(0);for(let h=0,l=a.length;h<l;h++){let d=c[h];d!==0&&(Kl.fromBufferAttribute(a[h],e),o?dc.addScaledVector(Kl,d):dc.addScaledVector(Kl.sub(n),d))}n.add(dc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(rc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(rc,Hf)===null||Gs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,E=_;b<E;b+=3){let T=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);s=pc(this,g,t,n,h,l,d,T,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=pc(this,a,t,n,h,l,d,y,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,E=_;b<E;b+=3){let T=b,x=b+1,S=b+2;s=pc(this,g,t,n,h,l,d,T,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,_=m+1,b=m+2;s=pc(this,a,t,n,h,l,d,y,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function P0(i,t,e,n,s,r,a,o){let c;if(t.side===Sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ti,o),c===null)return null;fc.copy(o),fc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fc);return h<e.near||h>e.far?null:{distance:h,point:fc.clone(),object:i}}function pc(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,ac),i.getVertexAttribute("position",c,oc),i.getVertexAttribute("position",h,cc);let l=P0(i,t,e,n,ac,oc,cc,qf);if(l){let d=new I;Wa.getBarycoord(qf,ac,oc,cc,d),s&&(i.getVertexAttribute("uv",o,hc),i.getVertexAttribute("uv",c,lc),i.getVertexAttribute("uv",h,uc),l.uv=new st().addScaledVector(hc,d.x).addScaledVector(lc,d.y).addScaledVector(uc,d.z)),r&&(i.getVertexAttribute("uv1",o,hc),i.getVertexAttribute("uv1",c,lc),i.getVertexAttribute("uv1",h,uc),l.uv1=new st().addScaledVector(hc,d.x).addScaledVector(lc,d.y).addScaledVector(uc,d.z)),a&&(i.getVertexAttribute("normal",o,Gf),i.getVertexAttribute("normal",c,Vf),i.getVertexAttribute("normal",h,Wf),l.normal=new I().addScaledVector(Gf,d.x).addScaledVector(Vf,d.y).addScaledVector(Wf,d.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new I,materialIndex:0};Wa.getNormal(ac,oc,cc,u.normal),l.face=u,l.barycoord=d}return l}var Ra=new ge,Xf=new ge,Kf=new ge,Yf=new ge,ka=new ge,mc=new I,Yl=new zn,$f=new Zt,$l=new xs,qa=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(s),t.ray.intersectsSphere(Yl)!==!1&&($f.copy(s).invert(),$l.copy(t.ray).applyMatrix4($f),!(this.boundingBox!==null&&$l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$l)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ka.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ka),n.x=ka.x,n.y=ka.y,n.z=ka.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xf.fromBufferAttribute(s.attributes.skinIndex,t),Kf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ra.copy(e),e.set(0,0,0,0)):(Ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Kf.getComponent(r);if(a!==0){let o=Xf.getComponent(r);Yf.copy(Ra).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Yf,a)}}return e.isVector4&&(e.w=Ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},vs=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Fe,l=Fe,d,u){super(null,a,o,c,h,l,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zf=new Zt,L0=new Zt,Xa=class i{constructor(t=[],e=[]){this.uuid=vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:L0;Zf.multiplyMatrices(o,e[r]),Zf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vs(e,t,t,ei,vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Yi=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new Zt,Jf=new Zt,gc=[],jf=new qn,D0=new Zt,Ca=new jt,Ia=new zn,Ys=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),jf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Ia.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Jf.multiplyMatrices(n,Ir),Ca.matrixWorld=Jf,Ca.raycast(t,gc);for(let a=0,o=gc.length;a<o;a++){let c=gc[a];c.instanceId=r,c.object=this,e.push(c)}gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,ch,vn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new zn,N0=new st(.5,.5),xc=new I,ys=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],b=r[14],E=r[15];if(s[0].setComponents(h-a,f-l,g-p,E-y).normalize(),s[1].setComponents(h+a,f+l,g+p,E+y).normalize(),s[2].setComponents(h+o,f+d,g+v,E+_).normalize(),s[3].setComponents(h-o,f-d,g-v,E-_).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(h-c,f-u,g-m,E-b).normalize();else if(s[4].setComponents(h-c,f-u,g-m,E-b).normalize(),e===jn)s[5].setComponents(h+c,f+u,g+m,E+b).normalize();else if(e===Or)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=N0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xc.x=s.normal.x>0?t.max.x:t.min.x,xc.y=s.normal.y>0?t.max.y:t.min.y,xc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Zt,Bc=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends Un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zc=new I,Hc=new I,tp=new Zt,Pa=new xs,vc=new zn,Zl=new I,ep=new I,$s=class extends He{constructor(t=new Te,e=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zc.fromBufferAttribute(e,s-1),Hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zc.distanceTo(Hc);t.setAttribute("lineDistance",new de(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;tp.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(tp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=h){let g=l.getX(v),y=l.getX(v+1),_=yc(this,t,Pa,c,g,y,v);_&&e.push(_)}if(this.isLineLoop){let v=l.getX(p-1),m=l.getX(f),g=yc(this,t,Pa,c,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=h){let g=yc(this,t,Pa,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=yc(this,t,Pa,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(zc.fromBufferAttribute(o,s),Hc.fromBufferAttribute(o,r),e.distanceSqToSegment(zc,Hc,Zl,ep)>n)return;Zl.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Zl);if(!(h<t.near||h>t.far))return{distance:h,point:ep.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var np=new I,ip=new I,Ka=class extends $s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+np.distanceTo(ip);t.setAttribute("lineDistance",new de(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends $s{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},_s=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sp=new Zt,ou=new xs,_c=new zn,bc=new I,$i=class extends He{constructor(t=new Te,e=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;sp.copy(s).invert(),ou.copy(t.ray).applyMatrix4(sp);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let m=h.getX(p);bc.fromBufferAttribute(d,m),rp(bc,m,c,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)bc.fromBufferAttribute(d,p),rp(bc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rp(i,t,e,n,s,r,a){let o=ou.distanceSqToPoint(i);if(o<e){let c=new I;ou.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $a=class extends un{constructor(t=[],e=ns,n,s,r,a,o,c,h,l){super(t,e,n,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends un{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends un{constructor(t,e,n=Yn,s,r,a,o=Fe,c=Fe,h,l=Ei,d=1){if(l!==Ei&&l!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Za=class extends di{constructor(t,e=Yn,n=ns,s,r,a=Fe,o=Fe,c,h=Ei){let l={width:t,height:t,depth:1},d=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(d,2));function p(v,m,g,y,_,b,E,T,x,S,k){let A=b/x,P=E/S,U=b/2,L=E/2,D=T/2,O=x+1,V=S+1,B=0,Q=0,X=new I;for(let J=0;J<V;J++){let ot=J*P-L;for(let yt=0;yt<O;yt++){let zt=yt*A-U;X[v]=zt*y,X[m]=ot*_,X[g]=D,h.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=T>0?1:-1,l.push(X.x,X.y,X.z),d.push(yt/x),d.push(1-J/S),B+=1}}for(let J=0;J<S;J++)for(let ot=0;ot<x;ot++){let yt=u+ot+O*J,zt=u+ot+O*(J+1),Y=u+(ot+1)+O*(J+1),bt=u+(ot+1)+O*J;c.push(yt,zt,bt),c.push(zt,Y,bt),Q+=6}o.addGroup(f,Q,k),f+=Q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ja=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new I,l=new st;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),l.x=(a[u]/t+1)/2,l.y=(a[u+1]/t+1)/2,c.push(l.x,l.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],u=[],f=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function y(){let b=new I,E=new I,T=0,x=(e-t)/n;for(let S=0;S<=r;S++){let k=[],A=S/r,P=A*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,D=L*c+o,O=Math.sin(D),V=Math.cos(D);E.x=P*O,E.y=-A*n+m,E.z=P*V,d.push(E.x,E.y,E.z),b.set(O,x,V).normalize(),u.push(b.x,b.y,b.z),f.push(L,1-A),k.push(p++)}v.push(k)}for(let S=0;S<s;S++)for(let k=0;k<r;k++){let A=v[k][S],P=v[k+1][S],U=v[k+1][S+1],L=v[k][S+1];(t>0||k!==0)&&(l.push(A,P,L),T+=3),(e>0||k!==r-1)&&(l.push(P,U,L),T+=3)}h.addGroup(g,T,0),g+=T}function _(b){let E=p,T=new st,x=new I,S=0,k=b===!0?t:e,A=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=s;U++){let D=U/s*c+o,O=Math.cos(D),V=Math.sin(D);x.x=k*V,x.y=m*A,x.z=k*O,d.push(x.x,x.y,x.z),u.push(0,A,0),T.x=O*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),p++}for(let U=0;U<s;U++){let L=E+U,D=P+U;b===!0?l.push(D,D+1,L):l.push(D+1,D,L),S+=3}h.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let l=n[s],u=n[s+1]-l,f=(a-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new st:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new Zt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*l-f*d+this.aX,h=u*d+f*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gc=class extends Zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,d){let u=(a-r)/h-(o-r)/(h+l)+(o-a)/l,f=(o-a)/l-(c-a)/(l+d)+(c-o)/d;u*=l,f*=l,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ap=new I,op=new I,Jl=new Vu,jl=new Vu,Ql=new Vu,Ss=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,l;this.closed||o>0?h=s[(o-1)%r]:(op.subVectors(s[0],s[1]).add(s[0]),h=op);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ap),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Jl.initNonuniformCatmullRom(h.x,d.x,u.x,l.x,p,v,m),jl.initNonuniformCatmullRom(h.y,d.y,u.y,l.y,p,v,m),Ql.initNonuniformCatmullRom(h.z,d.z,u.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(h.x,d.x,u.x,l.x,this.tension),jl.initCatmullRom(h.y,d.y,u.y,l.y,this.tension),Ql.initCatmullRom(h.z,d.z,u.z,l.z,this.tension));return n.set(Jl.calc(c),jl.calc(c),Ql.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function F0(i,t){let e=1-i;return e*e*t}function U0(i,t){return 2*(1-i)*i*t}function O0(i,t){return i*i*t}function Ua(i,t,e,n){return F0(i,t)+U0(i,e)+O0(i,n)}function B0(i,t){let e=1-i;return e*e*e*t}function z0(i,t){let e=1-i;return 3*e*e*i*t}function H0(i,t){return 3*(1-i)*i*i*t}function G0(i,t){return i*i*i*t}function Oa(i,t,e,n,s){return B0(i,t)+z0(i,e)+H0(i,n)+G0(i,s)}var Qa=class extends Xn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends Xn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y),Oa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Xn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wc=class extends Xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Xn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(t,s.x,r.x,a.x),Ua(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(t,s.x,r.x,a.x),Ua(t,s.y,r.y,a.y),Ua(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],l=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(cp(o,c.x,h.x,l.x,d.x),cp(o,c.y,h.y,l.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Ss,CubicBezierCurve:Qa,CubicBezierCurve3:Vc,EllipseCurve:Zr,LineCurve:to,LineCurve3:Wc,QuadraticBezierCurve:eo,QuadraticBezierCurve3:qc,SplineCurve:no}),Xc=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends Xc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qa(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Zr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jr=class extends io{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function V0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=Y0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let l=o,d=c;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<c&&(c=p),f>l&&(l=f),p>d&&(d=p)}h=Math.max(l-o,d-c),h=h!==0?32767/h:0}return so(r,a,e,o,c,h,0),a}function sm(i,t,e,n,s){let r;if(s===rx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hp(a/n|0,i[a],i[a+1],r);return r&&jr(r,r.next)&&(ao(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||qe(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?q0(i,n,s,r):W0(i)){t.push(c.i,i.i,h.i),ao(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=X0(Zs(i),t),so(i,t,e,n,s,r,2)):a===2&&K0(i,t,e,n,s,r):so(Zs(i),t,e,n,s,r,1);break}}}function W0(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,l=Math.min(s,r,a),d=Math.min(o,c,h),u=Math.max(s,r,a),f=Math.max(o,c,h),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=u&&p.y>=d&&p.y<=f&&La(s,o,r,c,a,h,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function q0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,l=s.y,d=r.y,u=a.y,f=Math.min(o,c,h),p=Math.min(l,d,u),v=Math.max(o,c,h),m=Math.max(l,d,u),g=hu(f,p,t,e,n),y=hu(v,m,t,e,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&La(o,l,c,d,h,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&La(o,l,c,d,h,u,b.x,b.y)&&qe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&La(o,l,c,d,h,u,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&La(o,l,c,d,h,u,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function X0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&am(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function K0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nx(a,o)){let c=om(a,o);a=Zs(a,a.next),c=Zs(c,c.next),so(a,t,e,n,s,r,0),so(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=sm(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(ex(h))}s.sort($0);for(let r=0;r<s.length;r++)e=Z0(s[r],e);return e}function $0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Z0(i,t){let e=J0(i,t);if(!e)return t;let n=om(e,i);return Zs(n,n.next),Zs(e,e.next)}function J0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,l=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rm(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(d<l||d===l&&(e.x>a.x||e.x===a.x&&j0(a,e)))&&(a=e,l=d)}e=e.next}while(e!==o);return a}function j0(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Q0(i,t,e,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ex(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function La(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&rm(i,t,e,n,s,r,a,o)}function nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ix(i,t)&&(ro(i,t)&&ro(t,i)&&sx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||jr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function am(i,t,e,n){let s=Mc(qe(i,t,e)),r=Mc(qe(i,t,n)),a=Mc(qe(e,n,i)),o=Mc(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Sc(i,e,t)||r===0&&Sc(i,n,t)||a===0&&Sc(e,i,n)||o===0&&Sc(e,t,n))}function Sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mc(i){return i>0?1:i<0?-1:0}function ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&am(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function sx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function om(i,t){let e=lu(i.i,i.x,i.y),n=lu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hp(i,t,e,n){let s=lu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uu=class{static triangulate(t,e,n=2){return V0(t,e,n)}},Ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lp(t),up(n,t);let a=t.length;e.forEach(lp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,up(n,e[c]);let o=uu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function lp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function up(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var oo=class i extends Te{constructor(t=new Jr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ax,_,b=!1,E,T,x,S;if(g){_=g.getSpacedPoints(l),b=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(l,tt),T=new I,x=new I,S=new I}u||(m=0,f=0,p=0,v=0);let k=o.extractPoints(h),A=k.shape,P=k.holes;!Ws.isClockWise(A)&&(A=A.reverse());for(let tt=0,dt=P.length;tt<dt;tt++){let ht=P[tt];Ws.isClockWise(ht)&&(P[tt]=ht.reverse())}function L(tt){let ht=10000000000000001e-36,kt=tt[0];for(let xt=1;xt<=tt.length;xt++){let Qt=xt%tt.length,Ot=tt[Qt],ce=Ot.x-kt.x,pe=Ot.y-kt.y,Me=ce*ce+pe*pe,F=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(kt.x),Math.abs(kt.y)),rn=ht*F*F;if(Me<=rn){tt.splice(Qt,1),xt--;continue}kt=Ot}}L(A),P.forEach(L);let D=P.length,O=A;for(let tt=0;tt<D;tt++){let dt=P[tt];A=A.concat(dt)}function V(tt,dt,ht){return dt||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(dt,ht)}let B=A.length;function Q(tt,dt,ht){let kt,xt,Qt,Ot=tt.x-dt.x,ce=tt.y-dt.y,pe=ht.x-tt.x,Me=ht.y-tt.y,F=Ot*Ot+ce*ce,rn=Ot*Me-ce*pe;if(Math.abs(rn)>Number.EPSILON){let he=Math.sqrt(F),Ce=Math.sqrt(pe*pe+Me*Me),lt=dt.x-ce/he,Ze=dt.y+Ot/he,Xt=ht.x-Me/Ce,$t=ht.y+pe/Ce,R=((Xt-lt)*Me-($t-Ze)*pe)/(Ot*Me-ce*pe);kt=lt+Ot*R-tt.x,xt=Ze+ce*R-tt.y;let M=kt*kt+xt*xt;if(M<=2)return new st(kt,xt);Qt=Math.sqrt(M/2)}else{let he=!1;Ot>Number.EPSILON?pe>Number.EPSILON&&(he=!0):Ot<-Number.EPSILON?pe<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(Me)&&(he=!0),he?(kt=-ce,xt=Ot,Qt=Math.sqrt(F)):(kt=Ot,xt=ce,Qt=Math.sqrt(F/2))}return new st(kt/Qt,xt/Qt)}let X=[];for(let tt=0,dt=O.length,ht=dt-1,kt=tt+1;tt<dt;tt++,ht++,kt++)ht===dt&&(ht=0),kt===dt&&(kt=0),X[tt]=Q(O[tt],O[ht],O[kt]);let J=[],ot,yt=X.concat();for(let tt=0,dt=D;tt<dt;tt++){let ht=P[tt];ot=[];for(let kt=0,xt=ht.length,Qt=xt-1,Ot=kt+1;kt<xt;kt++,Qt++,Ot++)Qt===xt&&(Qt=0),Ot===xt&&(Ot=0),ot[kt]=Q(ht[kt],ht[Qt],ht[Ot]);J.push(ot),yt=yt.concat(ot)}let zt;if(m===0)zt=Ws.triangulateShape(O,P);else{let tt=[],dt=[];for(let ht=0;ht<m;ht++){let kt=ht/m,xt=f*Math.cos(kt*Math.PI/2),Qt=p*Math.sin(kt*Math.PI/2)+v;for(let Ot=0,ce=O.length;Ot<ce;Ot++){let pe=V(O[Ot],X[Ot],Qt);Vt(pe.x,pe.y,-xt),kt===0&&tt.push(pe)}for(let Ot=0,ce=D;Ot<ce;Ot++){let pe=P[Ot];ot=J[Ot];let Me=[];for(let F=0,rn=pe.length;F<rn;F++){let he=V(pe[F],ot[F],Qt);Vt(he.x,he.y,-xt),kt===0&&Me.push(he)}kt===0&&dt.push(Me)}}zt=Ws.triangulateShape(tt,dt)}let Y=zt.length,bt=p+v;for(let tt=0;tt<B;tt++){let dt=u?V(A[tt],yt[tt],bt):A[tt];b?(x.copy(E.normals[0]).multiplyScalar(dt.x),T.copy(E.binormals[0]).multiplyScalar(dt.y),S.copy(_[0]).add(x).add(T),Vt(S.x,S.y,S.z)):Vt(dt.x,dt.y,0)}for(let tt=1;tt<=l;tt++)for(let dt=0;dt<B;dt++){let ht=u?V(A[dt],yt[dt],bt):A[dt];b?(x.copy(E.normals[tt]).multiplyScalar(ht.x),T.copy(E.binormals[tt]).multiplyScalar(ht.y),S.copy(_[tt]).add(x).add(T),Vt(S.x,S.y,S.z)):Vt(ht.x,ht.y,d/l*tt)}for(let tt=m-1;tt>=0;tt--){let dt=tt/m,ht=f*Math.cos(dt*Math.PI/2),kt=p*Math.sin(dt*Math.PI/2)+v;for(let xt=0,Qt=O.length;xt<Qt;xt++){let Ot=V(O[xt],X[xt],kt);Vt(Ot.x,Ot.y,d+ht)}for(let xt=0,Qt=P.length;xt<Qt;xt++){let Ot=P[xt];ot=J[xt];for(let ce=0,pe=Ot.length;ce<pe;ce++){let Me=V(Ot[ce],ot[ce],kt);b?Vt(Me.x,Me.y+_[l-1].y,_[l-1].x+ht):Vt(Me.x,Me.y,d+ht)}}}Ct(),Gt();function Ct(){let tt=s.length/3;if(u){let dt=0,ht=B*dt;for(let kt=0;kt<Y;kt++){let xt=zt[kt];Ue(xt[2]+ht,xt[1]+ht,xt[0]+ht)}dt=l+m*2,ht=B*dt;for(let kt=0;kt<Y;kt++){let xt=zt[kt];Ue(xt[0]+ht,xt[1]+ht,xt[2]+ht)}}else{for(let dt=0;dt<Y;dt++){let ht=zt[dt];Ue(ht[2],ht[1],ht[0])}for(let dt=0;dt<Y;dt++){let ht=zt[dt];Ue(ht[0]+B*l,ht[1]+B*l,ht[2]+B*l)}}n.addGroup(tt,s.length/3-tt,0)}function Gt(){let tt=s.length/3,dt=0;St(O,dt),dt+=O.length;for(let ht=0,kt=P.length;ht<kt;ht++){let xt=P[ht];St(xt,dt),dt+=xt.length}n.addGroup(tt,s.length/3-tt,1)}function St(tt,dt){let ht=tt.length;for(;--ht>=0;){let kt=ht,xt=ht-1;xt<0&&(xt=tt.length-1);for(let Qt=0,Ot=l+m*2;Qt<Ot;Qt++){let ce=B*Qt,pe=B*(Qt+1),Me=dt+kt+ce,F=dt+xt+ce,rn=dt+xt+pe,he=dt+kt+pe;qt(Me,F,rn,he)}}}function Vt(tt,dt,ht){c.push(tt),c.push(dt),c.push(ht)}function Ue(tt,dt,ht){re(tt),re(dt),re(ht);let kt=s.length/3,xt=y.generateTopUV(n,s,kt-3,kt-2,kt-1);ye(xt[0]),ye(xt[1]),ye(xt[2])}function qt(tt,dt,ht,kt){re(tt),re(dt),re(kt),re(dt),re(ht),re(kt);let xt=s.length/3,Qt=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);ye(Qt[0]),ye(Qt[1]),ye(Qt[3]),ye(Qt[1]),ye(Qt[2]),ye(Qt[3])}function re(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function ye(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ox(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cu[s.type]().fromJSON(s)),new i(n,t.options)}},ax={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],l=t[s*3+1];return[new st(r,a),new st(o,c),new st(h,l)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],l=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-l)<Math.abs(a-h)?[new st(a,1-c),new st(h,1-d),new st(u,1-p),new st(v,1-g)]:[new st(o,1-c),new st(l,1-d),new st(f,1-p),new st(m,1-g)]}};function ox(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,l=c+1,d=t/o,u=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<l;g++){let y=g*u-a;for(let _=0;_<h;_++){let b=_*d-r;p.push(b,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let _=y+h*g,b=y+h*(g+1),E=y+1+h*(g+1),T=y+1+h*g;f.push(_,b,T),f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pi=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,l=[],d=new I,u=new I,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,b=a+_*o,E=t*Math.cos(b),T=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let k=S/e,A=s+k*r;d.x=-T*Math.cos(A),d.y=E,d.z=T*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(k+x,1-_),y.push(h++)}l.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=l[g][y+1],b=l[g][y],E=l[g+1][y],T=l[g+1][y+1];(g!==0||a>0)&&f.push(_,b,T),(g!==n-1||c<Math.PI)&&f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dp(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var cm={clone:cr,merge:In},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},je=class extends ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Js=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qr=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ux(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function fp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function dx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=t,o=2*e-n;break;case au:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ru:a=t,c=2*n-e;break;case au:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let E=0;E!==o;++E)r[E]=g*a[l+E]+y*a[h+E]+_*a[c+E]+b*a[d+E];return r}},Zc=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=(n-e)/(s-e),d=1-l;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[c+u]*l;return r}},Jc=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jc=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this.inTangents,d=this.outTangents;if(!l||!d){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*v+a[c+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[h+p],m=a[c+p],g=f*u+p*2,y=d[g],_=d[g+1],b=t*u+p*2,E=l[b],T=l[b+1],x=px(n,e,y,E,s);r[p]=hm(x,v,_,T,m)}return r}};function hm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function px(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Xs:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break;case iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Wt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Qg(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Wt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ac,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],l=t[o+1];if(h!==l&&(o!==1||h!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Xs;var Zi=class extends Hn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=qs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="color";var Ji=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ji.prototype.ValueTypeName="number";var Qc=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let l=h+o;h!==l;h+=4)Fn.slerpFlat(r,0,a,h-o,a,h,c);return r}},ji=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Hn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=qs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ms.prototype.ValueTypeName="vector";var ho=class{constructor(t="",e=-1,n=[],s=Wp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(gx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],h=[];c.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);let l=ux(c);c=fp(c,1,l),h=fp(h,1,l),!s&&c[0]===0&&(c.push(r),h.push(h[0])),a.push(new Ji(".morphTargetInfluences["+e[o].name+"]",c,h).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let h=t[o],l=h.name.match(r);if(l&&l.length>1){let d=l[1],u=s[d];u||(s[d]=u=[]),u.push(h)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function mx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return co;case"quaternion":return ji;case"bool":case"boolean":return Zi;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=mx(i.type);if(i.times===void 0){let n=[],s=[];dx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Da(i.settings)&&(e.settings={inTangents:gs(i.settings.inTangents,Float32Array),outTangents:gs(i.settings.outTangents,Float32Array)}),e}var wi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(gp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){let d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lm=new th,mi=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},du=class extends Error{constructor(t,e){super(t),this.response=e}},js=class extends mi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=wi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Wi[t]!==void 0){Wi[t].push({onLoad:e,onProgress:n,onError:s});return}Wi[t]=[],Wi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let l=Wi[t],d=h.body.getReader(),u=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,v=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:_,value:b})=>{if(_)g.close();else{v+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let T=0,x=l.length;T<x;T++){let S=l[T];S.onProgress&&S.onProgress(E)}g.enqueue(b),y()}},_=>{g.error(_)})}}});return new Response(m)}else throw new du(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return h.json();default:if(o==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{wi.add(`file:${t}`,h);let l=Wi[t];delete Wi[t];for(let d=0,u=l.length;d<u;d++){let f=l[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{let l=Wi[t];if(l===void 0)throw this.manager.itemError(t),h;delete Wi[t];for(let d=0,u=l.length;d<u;d++){let f=l[d];f.onError&&f.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,eh=class extends mi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Pr.get(a);d===void 0&&(d=[],Pr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Br("img");function c(){l(),e&&e(this);let d=Pr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Pr.delete(this),r.manager.itemEnd(t)}function h(d){l(),s&&s(d),wi.remove(`image:${t}`);let u=Pr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var lo=class extends mi{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new vs,o=new js(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(c){let h;try{h=r.parse(c)}catch(l){s!==void 0?s(l):Wt(l);return}r._applyTexData(a,h),e&&e(a,h)},n,s),a}createDataTexture(t){let e=new vs;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Bn,t.wrapT=e.wrapT!==void 0?e.wrapT:Bn,t.magFilter=e.magFilter!==void 0?e.magFilter:Be,t.minFilter=e.minFilter!==void 0?e.minFilter:Be,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=xi),e.mipmapCount===1&&(t.minFilter=Be),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},uo=class extends mi{constructor(t){super(t)}load(t,e,n,s){let r=new un,a=new eh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qs=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fo=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new Zt,xp=new I,vp=new I,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wc=new I,Tc=new Fn,Mi=new I,po=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wc,Tc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wc,Tc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new I,yp=new st,_p=new st,We=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,yp,_p),e.subVectors(_p,yp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fu=class extends ta{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ks*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},mo=class extends Qs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},pu=class extends ta{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends Qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ts=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mu=class extends ta{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},On=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var eu=new WeakMap,go=class extends mi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(h=>{eu.has(a)===!0?(s&&s(eu.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(h),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(h){return wi.add(`image-bitmap:${t}`,h),e&&e(h),r.manager.itemEnd(t),h}).catch(function(h){s&&s(h),eu.set(c,h),wi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});wi.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Dr=1,ea=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new We(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new We(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new We(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let c=new We(Lr,Dr,t,e);c.layers=this.layers,this.add(c);let h=new We(Lr,Dr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nh=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",xx=new RegExp("["+qu+"]","g"),Xu="[^"+qu+"]",vx="[^"+qu.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",Xu),_x=/(WCOD+)?/.source.replace("WCOD",vx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),Mx=new RegExp("^"+yx+_x+bx+Sx+"$"),wx=["material","materials","bones","map"],Ec=["__proto__","constructor","prototype"],gu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Mx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ec.includes(n)||Ec.includes(e.objectIndex)||Ec.includes(s)||Ec.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=gu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var bp=new Zt,xo=class{constructor(t,e,n=0,s=1/0){this.ray=new xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,n=[]){return xu(t,this,n,e),n.sort(Sp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xu(t[s],this,n,e);return n.sort(Sp),n}};function Sp(i,t){return i.distance-t.distance}function xu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xu(r[a],t,e,!0)}}var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var qi=Tx();function Tx(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):h<-14?(n[c]=1024>>-h-14,n[c|256]=1024>>-h-14|32768,s[c]=-h-1,s[c|256]=-h-1):h<=15?(n[c]=h+15<<10,n[c|256]=h+15<<10|32768,s[c]=13,s[c|256]=13):h<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,l=0;for(;(h&8388608)===0;)h<<=1,l-=8388608;h&=-8388609,l+=947912704,r[c]=h|l}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ex(i){Math.abs(i)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),i=ie(i,-65504,65504),qi.floatView[0]=i;let t=qi.uint32View[0],e=t>>23&511;return qi.baseTable[e]+((t&8388607)>>qi.shiftTable[e])}function Ax(i){let t=i>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[t]+(i&1023)]+qi.exponentTable[t],qi.floatView[0]}var ws=class{static toHalfFloat(t){return Ex(t)}static fromHalfFloat(t){return Ax(t)}};function Ku(i,t,e,n){let s=Rx(n);switch(e){case Pu:return i*t;case ch:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case As:return i*t*2/s.components*s.byteLength;case lh:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case So:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(t,8)/4;case dh:case ph:return Math.max(i,8)*Math.max(t,8)/2;case gh:case xh:case yh:case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vh:case Eo:case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fh:case Uh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bh:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ao:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rx(i){switch(i){case Gn:case Ru:return{byteLength:1,components:1};case oa:case ku:case Mn:return{byteLength:2,components:1};case ah:case oh:return{byteLength:2,components:4};case Yn:case rh:case vn:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cx(i){let t=new WeakMap;function e(c,h){let l=c.array,d=c.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,d),c.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,h,l){let d=h.array,u=h.updateRanges;if(i.bindBuffer(l,c),u.length===0)i.bufferSubData(l,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(l,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,h));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,h),l.version=c.version}}return{get:r,remove:a,update:o}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tv=`#define PI 3.141592653589793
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
} // validated`,ev=`vec3 transformedNormal = objectNormal;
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
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xv=`#ifdef USE_GRADIENTMAP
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
}`,vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sv=`#ifdef USE_ANISOTROPY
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
#endif`,Mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Rv=`uniform sampler2D dfgLUT;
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
}`,kv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zv=`#if defined( USE_POINTS_UV )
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
#endif`,Hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wv=`#if defined( USE_MORPHCOLORS )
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
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qv=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,My=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform float backgroundBlurriness;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,By=`#define DISTANCE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Xy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Yy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,c_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Ix,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Fx,aomap_fragment:Ux,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:zx,begin_vertex:Hx,beginnormal_vertex:Gx,bsdfs:Vx,iridescence_fragment:Wx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:$x,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:jx,color_vertex:Qx,common:tv,defaultnormal_vertex:ev,displacementmap_pars_vertex:nv,displacementmap_vertex:iv,emissivemap_fragment:sv,emissivemap_pars_fragment:rv,colorspace_fragment:av,colorspace_pars_fragment:ov,envmap_fragment:cv,envmap_common_pars_fragment:hv,envmap_pars_fragment:lv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Sv,envmap_vertex:dv,fog_vertex:fv,fog_pars_vertex:pv,fog_fragment:mv,fog_pars_fragment:gv,gradientmap_pars_fragment:xv,lightmap_pars_fragment:vv,lights_lambert_fragment:yv,lights_lambert_pars_fragment:_v,lights_pars_begin:bv,lights_toon_fragment:Mv,lights_toon_pars_fragment:wv,lights_phong_fragment:Tv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Av,lights_physical_pars_fragment:Rv,lights_fragment_begin:kv,lights_fragment_maps:Cv,lights_fragment_end:Iv,lightprobes_pars_fragment:Pv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Fv,map_fragment:Uv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:zv,metalnessmap_fragment:Hv,metalnessmap_pars_fragment:Gv,morphinstance_vertex:Vv,morphcolor_vertex:Wv,morphnormal_vertex:qv,morphtarget_pars_vertex:Xv,morphtarget_vertex:Kv,normal_fragment_begin:Yv,normal_fragment_maps:$v,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:jv,normalmap_pars_fragment:Qv,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ey,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:sy,packing:ry,premultiplied_alpha_fragment:ay,project_vertex:oy,dithering_fragment:cy,dithering_pars_fragment:hy,roughnessmap_fragment:ly,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:fy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:xy,skinning_vertex:vy,skinnormal_vertex:yy,specularmap_fragment:_y,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:My,transmission_fragment:wy,transmission_pars_fragment:Ty,uv_pars_fragment:Ey,uv_pars_vertex:Ay,uv_vertex:Ry,worldpos_vertex:ky,background_vert:Cy,background_frag:Iy,backgroundCube_vert:Py,backgroundCube_frag:Ly,cube_vert:Dy,cube_frag:Ny,depth_vert:Fy,depth_frag:Uy,distance_vert:Oy,distance_frag:By,equirect_vert:zy,equirect_frag:Hy,linedashed_vert:Gy,linedashed_frag:Vy,meshbasic_vert:Wy,meshbasic_frag:qy,meshlambert_vert:Xy,meshlambert_frag:Ky,meshmatcap_vert:Yy,meshmatcap_frag:$y,meshnormal_vert:Zy,meshnormal_frag:Jy,meshphong_vert:jy,meshphong_frag:Qy,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:c_,sprite_frag:h_},Lo=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:gi});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Be),new ea(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ea(1,10,null),this._boxMesh=new jt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ns||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=um(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xh(i,t,e){return new Lo(i,{minFilter:xi,generateMipmaps:t,type:Mn,colorSpace:cn,depthBuffer:e})}function ua(i,t,e){return new bn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Sn,blending:gi,depthTest:!1,depthWrite:!1})}function um(i){return ua(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dm(i){return ua(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l_=256,fm=256,u_=512,Zu=class{constructor(t){this._cubeMapGenerator=new qh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),l_),o=Math.min(2*a,fm),c=2/o,h=2/a,l=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xh(a,!1,!1),n.texture.minFilter=Be);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=d_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(l*l),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===Es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Co(s),fm),u_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function d_(){return ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Li={basic:{uniforms:In([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:In([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:In([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:In([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:In([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:In([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:In([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:In([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:In([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:In([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:In([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:In([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:In([Tt.lights,Tt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Li.physical={uniforms:In([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Vh={r:0,b:0,g:0},f_=new Zt,Lm=new Jt;Lm.set(-1,0,0,0,1,0,0,0,1);function p_(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,c,h,l=null,d=0,u=null,f=new WeakMap,p=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ns||x===Es||x===ar||x===_o)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let k=T.image;if(!(k&&(T.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;p===null&&(p=new Zu(i)),x.renderTarget=p.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let T=!1,x=v(E);x===null?_(a,o):x&&x.isColor&&(_(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,T){let x=v(T);x&&x.isCubeTexture?(h===void 0&&(h=new jt(new fi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:cr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,k,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Lm),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==Ee,(l!==x||d!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,l=x,d=x.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new jt(new Kn(2,2),new bn({name:"BackgroundMaterial",uniforms:cr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ae.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function _(E,T){E.getRGB(Vh,Wu(i)),e.buffers.color.setClear(Vh.r,Vh.g,Vh.b,T,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:g,addToRenderList:y,dispose:b}}function m_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,U,L,D,O){let V=!1,B=d(P,D,L,U);r!==B&&(r=B,h(r.object)),V=f(P,D,L,O),V&&p(P,D,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(P,U,L,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function l(P){return i.deleteVertexArray(P)}function d(P,U,L,D){let O=D.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let B=P.isInstancedMesh===!0?P.id:0,Q=V[B];Q===void 0&&(Q={},V[B]=Q);let X=Q[L.id];X===void 0&&(X={},Q[L.id]=X);let J=X[O];return J===void 0&&(J=u(c()),X[O]=J),J}function u(P){let U=[],L=[],D=[];for(let O=0;O<e;O++)U[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,U,L,D){let O=r.attributes,V=U.attributes,B=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let ot=O[X],yt=V[X];if(yt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(yt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(yt=P.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(P,U,L,D){let O={},V=U.attributes,B=0,Q=L.getAttributes();for(let X in Q)if(Q[X].location>=0){let ot=V[X];ot===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),O[X]=yt,B++}r.attributes=O,r.attributesNum=B,r.index=D}function v(){let P=r.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let L=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;L[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),O[P]!==U&&(i.vertexAttribDivisor(P,U),O[P]=U)}function y(){let P=r.newAttributes,U=r.enabledAttributes;for(let L=0,D=U.length;L<D;L++)U[L]!==P[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function _(P,U,L,D,O,V,B){B===!0?i.vertexAttribIPointer(P,U,L,O,V):i.vertexAttribPointer(P,U,L,D,O,V)}function b(P,U,L,D){v();let O=D.attributes,V=L.getAttributes(),B=U.defaultAttributeValues;for(let Q in V){let X=V[Q];if(X.location>=0){let J=O[Q];if(J===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ot=J.normalized,yt=J.itemSize,zt=t.get(J);if(zt===void 0)continue;let Y=zt.buffer,bt=zt.type,Ct=zt.bytesPerElement,Gt=bt===i.INT||bt===i.UNSIGNED_INT||J.gpuType===rh;if(J.isInterleavedBufferAttribute){let St=J.data,Vt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ue=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let qt=0;qt<X.locationSize;qt++)g(X.location+qt,St.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let qt=0;qt<X.locationSize;qt++)m(X.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let qt=0;qt<X.locationSize;qt++)_(X.location+qt,yt/X.locationSize,bt,ot,Vt*Ct,(Ue+yt/X.locationSize*qt)*Ct,Gt)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<X.locationSize;St++)m(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let St=0;St<X.locationSize;St++)_(X.location+St,yt/X.locationSize,bt,ot,yt*Ct,yt/X.locationSize*St*Ct,Gt)}}else if(B!==void 0){let ot=B[Q];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}y()}function E(){k();for(let P in n){let U=n[P];for(let L in U){let D=U[L];for(let O in D){let V=D[O];for(let B in V)l(V[B].object),delete V[B];delete D[O]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let L in U){let D=U[L];for(let O in D){let V=D[O];for(let B in V)l(V[B].object),delete V[B];delete D[O]}}delete n[P.id]}function x(P){for(let U in n){let L=n[U];for(let D in L){let O=L[D];if(O[P.id]===void 0)continue;let V=O[P.id];for(let B in V)l(V[B].object),delete V[B];delete O[P.id]}}}function S(P){for(let U in n){let L=n[U],D=P.isInstancedMesh===!0?P.id:0,O=L[D];if(O!==void 0){for(let V in O){let B=O[V];for(let Q in B)l(B[Q].object),delete B[Q];delete O[V]}delete L[D],Object.keys(L).length===0&&delete n[U]}}}function k(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function g_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,l){l!==0&&(i.drawArraysInstanced(n,c,h,l),e.update(h,n,l))}function o(c,h,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,l);let u=0;for(let f=0;f<l;f++)u+=h[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==vn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(Ut("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:E,samples:T}}function v_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=l(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?l(null):h();else{let y=r?0:n,_=y*4,b=g.clippingState||null;c.value=b,b=l(p,u,_,f);for(let E=0;E!==_;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=f;_!==v;++_,b+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var pm=256,y_=3,__=20,Dm=256,Nm=16,b_=3,S_=new I,M_=new Rt,Di=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=S_}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(M_));let m=new ea(n,s,l);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pm,Co(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Es?this._setSize(t.image.length===0?pm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xh(t,!1,!1),n=Math.log2(t)-y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Dm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function w_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function T_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function E_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${__}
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
	`)}function A_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ar||f===_o)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Lo(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ar||f===_o,v=f===ns||f===Es;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Di(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Di(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",l),m.texture):null}}}return u}function o(u,f){return f===ar?u.mapping=ns:f===_o&&(u.mapping=Es),u}function c(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function R_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function l(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,_=m.count>=65535?qr:Wr,b=new _(Math.ceil(y/3)*6,1),E=b.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,k=0;S<y;S+=3){let A=x[S+0],P=x[S+1],U=x[S+2];E[k++]=A,E[k++]=P,E[k++]=P,E[k++]=U,E[k++]=U,E[k++]=A}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let k=x+0,A=x+1,P=x+2;E[S++]=k,E[S++]=A,E[S++]=A,E[S++]=P,E[S++]=P,E[S++]=k}}b.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,b)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:h,update:l,getWireframeAttribute:u,dispose:f}}function C_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function h(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function l(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function I_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P_(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,u=n.get(o);if(u===void 0||u.count!==d){let k=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let b=o.attributes.position.count*_,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*d),x=new Ha(T,b,E,d);x.type=vn,x.needsUpdate=!0;let S=_*4;for(let A=0;A<d;A++){let P=m[A],U=g[A],L=y[A],D=b*E*4*A;for(let O=0;O<P.count;O++){let V=O*S;f===!0&&(s.fromBufferAttribute(P,O),T[D+V+0]=s.x,T[D+V+1]=s.y,T[D+V+2]=s.z,T[D+V+3]=0),p===!0&&(s.fromBufferAttribute(U,O),T[D+V+4]=s.x,T[D+V+5]=s.y,T[D+V+6]=s.z,T[D+V+7]=0),v===!0&&(s.fromBufferAttribute(L,O),T[D+V+8]=s.x,T[D+V+9]=s.y,T[D+V+10]=s.z,T[D+V+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new st(b,E)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function L_(i,t,e,n,s){let r=new WeakMap;function a(h){let l=s.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function c(h){let l=h.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var D_={[Su]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[rr]:"ACES_FILMIC_TONE_MAPPING",[yo]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function N_(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,l=new Te;l.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(l,d),f=new ts(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,_=[],b=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let S=0;S<_.length;S++){let k=_[S];k.setSize&&k.setSize(T,x)}},this.setEffects=function(T){_=T,b=_.length>0&&_[0].isRenderPass===!0;let x=a.width,S=a.height;_.length>0&&o===null&&(o=new dn(x,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(x,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&_.some(A=>A.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&h===null&&(h=new di(x,S),r===!0&&(h.format=Ii,h.type=or)),a.dispose(),a.depthTexture=k?h:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let A=0;A<_.length;A++){let P=_[A];P.setSize&&P.setSize(x,S),k&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(T,x){if(m||T.toneMapping===Ci&&_.length===0)return!1;if(y=x,x!==null){let S=x.width,k=x.height;(a.width!==S||a.height!==k)&&this.setSize(S,k)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ci,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let k=a,A=o;for(let P=0;P<_.length;P++){let U=_[P];U.enabled!==!1&&(U.render(T,A,k,S),U.needsSwap!==!1&&(k=A,A=A===o?c:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},ae.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");let P=D_[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,T.setRenderTarget(y),T.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),l.dispose(),d.dispose()}}var Fm=new un,Um=new di(1,1),Om=new Za(1),Bm=new Ha,zm=new Oc,Hm=new $a,mm=[],gm=[],xm=new Float32Array(16),vm=new Float32Array(9),ym=new Float32Array(4);function da(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mm[s];if(r===void 0&&(r=new Float32Array(s),mm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kh(i,t){let e=gm[t];e===void 0&&(e=new Int32Array(t),gm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;ym.set(n),i.uniformMatrix2fv(this.addr,!1,ym),gn(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),gn(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;xm.set(n),i.uniformMatrix4fv(this.addr,!1,xm),gn(e,n)}}function V_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function Yh(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yh(Um):r=Fm,e.setTexture2D(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zm,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yh(Om):r=Hm,e.setTextureCube(t||r,s)}function tb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bm,s)}function eb(i){switch(i){case 5126:return F_;case 35664:return U_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return q_;case 35669:case 35673:return X_;case 5125:return K_;case 36294:return Y_;case 36295:return $_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tb}}function nb(i,t){i.uniform1fv(this.addr,t)}function ib(i,t){let e=da(t,this.size,2);i.uniform2fv(this.addr,e)}function sb(i,t){let e=da(t,this.size,3);i.uniform3fv(this.addr,e)}function rb(i,t){let e=da(t,this.size,4);i.uniform4fv(this.addr,e)}function ab(i,t){let e=da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ob(i,t){let e=da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cb(i,t){let e=da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hb(i,t){i.uniform1iv(this.addr,t)}function lb(i,t){i.uniform2iv(this.addr,t)}function ub(i,t){i.uniform3iv(this.addr,t)}function db(i,t){i.uniform4iv(this.addr,t)}function fb(i,t){i.uniform1uiv(this.addr,t)}function pb(i,t){i.uniform2uiv(this.addr,t)}function mb(i,t){i.uniform3uiv(this.addr,t)}function gb(i,t){i.uniform4uiv(this.addr,t)}function xb(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yh(Um):a=Fm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vb(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zm,r[a])}function yb(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yh(Om):a=Hm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _b(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bm,r[a])}function bb(i){switch(i){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return cb;case 5124:case 35670:return hb;case 35667:case 35671:return lb;case 35668:case 35672:return ub;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return _b}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eb(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bb(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function _m(i,t){i.seq.push(t),i.map[t.id]=t}function Sb(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){_m(e,h===void 0?new Ju(o,i,t):new ju(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Qu(o),_m(e,d)),e=d}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Sb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mb=37297,wb=0;function Tb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sm=new Jt;function Eb(i){ae._getMatrix(Sm,ae.workingColorSpace,i);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tb(i.getShaderSource(t),o)}else return r}function Ab(i,t){let e=Eb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rb={[Su]:"Linear",[Mu]:"Reinhard",[wu]:"Cineon",[rr]:"ACESFilmic",[yo]:"AgX",[Eu]:"Neutral",[Tu]:"Custom"};function kb(i,t){let e=Rb[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new I;function Cb(){ae.getLuminanceCoefficients(Wh);let i=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Pb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Po(i){return i!==""}function wm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(i){return i.replace(Db,Nb)}function Nb(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return td(e)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(i){return i.replace(Fb,Ub)}function Ub(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Am(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ob={[er]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function Bb(i){return Ob[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[Es]:"ENVMAP_MODE_REFRACTION"};function Hb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function Vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[i.combine]||"ENVMAP_BLENDING_NONE"}function Wb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Bb(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Hb(e),d=Vb(e),u=Ib(e),f=Pb(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(v=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?te.tonemapping_pars_fragment:"",e.toneMapping!==Ci?kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ab("linearToOutputTexel",e.outputColorSpace),Cb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),a=td(a),a=wm(a,e),a=Tm(a,e),o=td(o),o=wm(o,e),o=Tm(o,e),a=Em(a),o=Em(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,_=g+m+o,b=bm(s,s.VERTEX_SHADER,y),E=bm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,b),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",D=P.trim(),O=U.trim(),V=L.trim(),B=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,E);else{let X=Mm(s,b,"vertex"),J=Mm(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+X+`
`+J)}else D!==""?Ut("WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(Q=!1);Q&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(E),x=new ha(s,p),S=Lb(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,Mb)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var qb=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nd(t),e.set(t,n)),n}},nd=class{constructor(t){this.id=qb++,this.code=t,this.usedTimes=0}};function Xb(i){return i===As||i===Eo||i===Ao}function Kb(i,t,e,n,s,r){let a=new Gr,o=new ed,c=new Set,h=[],l=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,S,k,A,P,U){let L=A.fog,D=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,V),Q=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ot=J!==void 0?J.length:0,yt=0;D.morphAttributes.position!==void 0&&(yt=1),D.morphAttributes.normal!==void 0&&(yt=2),D.morphAttributes.color!==void 0&&(yt=3);let zt,Y,bt,Ct;if(Q){let wt=Li[Q];zt=wt.vertexShader,Y=wt.fragmentShader}else{zt=x.vertexShader,Y=x.fragmentShader;let wt=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,wt,se),bt=wt.id,Ct=se.id}let Gt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,qt=!!x.map,re=!!x.matcap,ye=!!B,tt=ye&&B.isPMREMTexture===!0,dt=!!x.aoMap,ht=!!x.lightMap,kt=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,Qt=!!x.displacementMap,Ot=!!x.emissiveMap,ce=!!x.metalnessMap,pe=!!x.roughnessMap,Me=x.anisotropy>0,F=x.clearcoat>0,rn=x.diffuseRoughness>0,he=x.dispersion>0,Ce=x.retroreflectivity>0,lt=x.iridescence>0,Ze=x.sheen>0,Xt=x.transmission>0,$t=Me&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,et=rn&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,ut=lt&&!!x.iridescenceThicknessMap,pt=Ze&&!!x.sheenColorMap,$=Ze&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ft=!!x.specularColorMap,It=!!x.specularIntensityMap,C=Xt&&!!x.transmissionMap,K=Xt&&!!x.thicknessMap,nt=!!x.gradientMap,ct=!!x.alphaMap,_t=x.alphaTest>0,Mt=!!x.alphaHash,Kt=!!x.extensions,it=Ci;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let ne=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ft={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:Y,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:re,envMap:ye,envMapMode:ye&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?ne.length-1:null,envMapSize:tt?ne[0].width:null,aoMap:dt,lightMap:ht,bumpMap:kt,normalMap:xt,displacementMap:Qt,emissiveMap:Ot,normalMapObjectSpace:xt&&x.normalMapType===Xp,normalMapTangentSpace:xt&&x.normalMapType===ko,packedNormalMap:xt&&x.normalMapType===ko&&Xb(x.normalMap.format),metalnessMap:ce,roughnessMap:pe,anisotropy:Me,anisotropyMap:$t,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:rn,diffuseRoughnessMap:et,dispersion:he,retroreflection:Ce,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Ze,sheenColorMap:pt,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ft,specularIntensityMap:It,transmission:Xt,transmissionMap:C,thicknessMap:K,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Ts&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:Mt,combine:x.combine,mapUv:qt&&f(x.map.channel),aoMapUv:dt&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:kt&&f(x.bumpMap.channel),normalMapUv:xt&&f(x.normalMap.channel),displacementMapUv:Qt&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:ce&&f(x.metalnessMap.channel),roughnessMapUv:pe&&f(x.roughnessMap.channel),anisotropyMapUv:$t&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ft&&f(x.specularColorMap.channel),specularIntensityMapUv:It&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||Me),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(qt||ct),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)S.push(k),S.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=u[x.type],k;if(S){let A=Li[S];k=cm.clone(A.uniforms)}else k=x.uniforms;return k}function _(x,S){let k=l.get(S);return k!==void 0?++k.usedTimes:(k=new Wb(i,S,x,s),h.push(k),l.set(S,k)),k}function b(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),l.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:T}}function Yb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $b(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function km(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function c(u,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let _=o(u,f,p,v,m,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function h(u,f,p,v,m,g){let y=o(u,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function l(u,f){e.length>1&&e.sort(u||$b),n.length>1&&n.sort(f||Rm),s.length>1&&s.sort(f||Rm)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:d,sort:l}}function Zb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new km,i.set(n,[a])):s>=r.length?(a=new km,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Rt};break;case"SpotLight":e={position:new I,direction:new I,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function jb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qb=0;function tS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function eS(i){let t=new Jb,e=jb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Zt,a=new Zt;function o(h){let l=0,d=0,u=0,f=0,p=0,v=0,m=0,g=0,y=0,_=0,b=0,E=0,T=0,x=0,S=0,k=0;h.sort(tS);for(let P=0,U=h.length;P<U;P++){let L=h[P],D=L.color,O=L.intensity,V=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===As?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=D.r*O,d+=D.g*O,u+=D.b*O;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=B;let ot=X.getViewportCount();for(let yt=0;yt<ot;yt++)n.sunShadowMatrix[v+yt]=X.getMatrix(yt),n.sunShadowCascade[v+yt]=X._cascadeData[yt];v+=ot,p++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Q,m++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(D).multiplyScalar(O),Q.distance=V,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[y]=Q;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&k++),n.spotLightMatrix[y]=X.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=B,x++}y++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(D).multiplyScalar(O),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=Q,_++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=Q,g++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(O),Q.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[b]=Q,b++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==_||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-k,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=k,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=_,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Qb++)}function c(h,l){let d=0,u=0,f=0,p=0,v=0,m=0,g=l.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let b=h[y];if(b.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Cm(i){let t=new eS(i),e=[],n=[],s=[];function r(d){l.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function nS(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cm(i),t.set(s,[o])):r>=a.length?(o=new Cm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var iS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sS=`uniform sampler2D shadow_pass;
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
}`,rS=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],aS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Im=new Zt,Io=new I,$u=new I;function oS(i,t,e){let n=new ys,s=new st,r=new st,a=new ge,o=new Qr,c=new Yc,h={},l=e.maxTextureSize,d={[ti]:Sn,[Sn]:ti,[pn]:pn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:iS,fragmentShader:sS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(T,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Tp&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let k=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=T.length;D<O;D++){let V=T[D],B=V.shadow;if(B===void 0){Ut("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===na){if(V.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new dn(s.x,s.y,{format:As,type:Mn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new di(s.x,s.y,vn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe}else V.isPointLight?(B.map=new Lo(s.x),B.map.depthTexture=new Za(s.x,Yn)):(B.map=new dn(s.x,s.y),B.map.depthTexture=new di(s.x,s.y,Yn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Ei,this.type===er?(B.map.depthTexture.compareFunction=X?Fu:Nu,B.map.depthTexture.minFilter=Be,B.map.depthTexture.magFilter=Be):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);let ot=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let yt=0;yt<J;yt++){let zt=B.getCamera(yt);if(V.isPointLight){let Y=B.camera,bt=B.matrix,Ct=V.distance||Y.far;Ct!==Y.far&&(Y.far=Ct,Y.updateProjectionMatrix()),Io.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Io),$u.copy(Y.position),$u.add(rS[yt]),Y.up.copy(aS[yt]),Y.lookAt($u),Y.updateMatrixWorld(),bt.makeTranslation(-Io.x,-Io.y,-Io.z),Im.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Im,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(yt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=B.getFrustum(yt),b(x,S,zt,V,ot,this.type)}B.isPointLightShadow!==!0&&this.type===na&&y(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,A,P)};function y(T,x){let S=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new dn(s.x,s.y,{format:As,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,f,v,null)}function _(T,x,S,k){let A=null,P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,L=x.uuid,D=h[U];D===void 0&&(D={},h[U]=D);let O=D[L];O===void 0&&(O=A.clone(),D[L]=O,x.addEventListener("dispose",E)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,k===na?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=S}return A}function b(T,x,S,k,A,P){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===na)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let D=t.update(T),O=T.material;if(Array.isArray(O)){let V=D.groups;for(let B=0,Q=V.length;B<Q;B++){let X=V[B],J=O[X.materialIndex];if(J&&J.visible){let ot=_(T,J,k,P);T.onBeforeShadow(i,T,x,S,D,ot,X),i.renderBufferDirect(S,null,D,ot,T,X),T.onAfterShadow(i,T,x,S,D,ot,X)}}}else if(O.visible){let V=_(T,O,k,P);T.onBeforeShadow(i,T,x,S,D,V,null),i.renderBufferDirect(S,null,D,V,T,null),T.onAfterShadow(i,T,x,S,D,V,null)}}let L=T.children;for(let D=0,O=L.length;D<O;D++)b(L[D],x,S,k,A,P)}function E(T){T.target.removeEventListener("dispose",E);for(let S in h){let k=h[S],A=T.target.uuid;A in k&&(k[A].dispose(),delete k[A])}}}function cS(i,t){function e(){let C=!1,K=new ge,nt=null,ct=new ge(0,0,0,0);return{setMask:function(_t){nt!==_t&&!C&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){C=_t},setClear:function(_t,Mt,Kt,it,ne){ne===!0&&(_t*=it,Mt*=it,Kt*=it),K.set(_t,Mt,Kt,it),ct.equals(K)===!1&&(i.clearColor(_t,Mt,Kt,it),ct.copy(K))},reset:function(){C=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,nt=null,ct=null,_t=null;return{setReversed:function(Mt){if(K!==Mt){let Kt=t.get("EXT_clip_control");Mt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=Mt;let it=_t;_t=null,this.setClear(it)}},getReversed:function(){return K},setTest:function(Mt){Mt?St(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!C&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(K&&(Mt=nm[Mt]),ct!==Mt){switch(Mt){case kc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,K&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){C=!1,nt=null,ct=null,_t=null,K=!1}}}function s(){let C=!1,K=null,nt=null,ct=null,_t=null,Mt=null,Kt=null,it=null,ne=null;return{setTest:function(Ft){C||(Ft?St(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!C&&(i.stencilMask(Ft),K=Ft)},setFunc:function(Ft,wt,se){(nt!==Ft||ct!==wt||_t!==se)&&(i.stencilFunc(Ft,wt,se),nt=Ft,ct=wt,_t=se)},setOp:function(Ft,wt,se){(Mt!==Ft||Kt!==wt||it!==se)&&(i.stencilOp(Ft,wt,se),Mt=Ft,Kt=wt,it=se)},setLocked:function(Ft){C=Ft},setClear:function(Ft){ne!==Ft&&(i.clearStencil(Ft),ne=Ft)},reset:function(){C=!1,K=null,nt=null,ct=null,_t=null,Mt=null,Kt=null,it=null,ne=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,l={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,b=null,E=null,T=null,x=null,S=new Rt(0,0,0),k=0,A=!1,P=null,U=null,L=null,D=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Q>=2);let J=null,ot={},yt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Y=new ge().fromArray(yt),bt=new ge().fromArray(zt);function Ct(C,K,nt,ct){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(C,Mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<nt;Kt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(K+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let Gt={};Gt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Fr),xt(!1),Qt(yu),St(i.CULL_FACE),ht(gi);function St(C){l[C]!==!0&&(i.enable(C),l[C]=!0)}function Vt(C){l[C]!==!1&&(i.disable(C),l[C]=!1)}function Ue(C,K){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[C]===K?!1:(i.bindFramebuffer(C,K),u[C]=K,!0)}function qt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function re(C,K){let nt=p,ct=!1;if(C){nt=f.get(K),nt===void 0&&(nt=[],f.set(K,nt));let _t=C.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Kt=_t.length;Mt<Kt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=_t.length,ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(nt)}function ye(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let tt={[nr]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};tt[Rp]=i.MIN,tt[kp]=i.MAX;let dt={[sa]:i.ZERO,[ra]:i.ONE,[Cp]:i.SRC_COLOR,[ir]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[sr]:i.ONE_MINUS_SRC_ALPHA,[Np]:i.ONE_MINUS_DST_COLOR,[Lp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,K,nt,ct,_t,Mt,Kt,it,ne,Ft){if(C===gi){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),C!==ia){if(C!==g||Ft!==A){if((y!==nr||E!==nr)&&(i.blendEquation(i.FUNC_ADD),y=nr,E=nr),Ft)switch(C){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _u:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",C);break}_=null,b=null,T=null,x=null,S.set(0,0,0),k=0,g=C,A=Ft}return}_t=_t||K,Mt=Mt||nt,Kt=Kt||ct,(K!==y||_t!==E)&&(i.blendEquationSeparate(tt[K],tt[_t]),y=K,E=_t),(nt!==_||ct!==b||Mt!==T||Kt!==x)&&(i.blendFuncSeparate(dt[nt],dt[ct],dt[Mt],dt[Kt]),_=nt,b=ct,T=Mt,x=Kt),(it.equals(S)===!1||ne!==k)&&(i.blendColor(it.r,it.g,it.b,ne),S.copy(it),k=ne),g=C,A=!1}function kt(C,K){C.side===pn?Vt(i.CULL_FACE):St(i.CULL_FACE);let nt=C.side===Sn;K&&(nt=!nt),xt(nt),C.blending===Ts&&C.transparent===!1?ht(gi):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(C){P!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),P=C)}function Qt(C){C!==Mp?(St(i.CULL_FACE),C!==U&&(C===yu?i.cullFace(i.BACK):C===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),U=C}function Ot(C){C!==L&&(B&&i.lineWidth(C),L=C)}function ce(C,K,nt){C?(St(i.POLYGON_OFFSET_FILL),(D!==K||O!==nt)&&(D=K,O=nt,a.getReversed()&&(K=-K,nt=-nt),i.polygonOffset(K,nt))):Vt(i.POLYGON_OFFSET_FILL)}function pe(C){C?St(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Me(C){C===void 0&&(C=i.TEXTURE0+V-1),J!==C&&(i.activeTexture(C),J=C)}function F(C,K,nt){nt===void 0&&(J===null?nt=i.TEXTURE0+V-1:nt=J);let ct=ot[nt];ct===void 0&&(ct={type:void 0,texture:void 0},ot[nt]=ct),(ct.type!==C||ct.texture!==K)&&(J!==nt&&(i.activeTexture(nt),J=nt),i.bindTexture(C,K||Gt[C]),ct.type=C,ct.texture=K)}function rn(){let C=ot[J];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function lt(){try{i.texSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function H(){try{i.texImage2D(...arguments)}catch(C){Wt("WebGLState:",C)}}function et(){try{i.texImage3D(...arguments)}catch(C){Wt("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ut(C,K){d[C]!==K&&(i.pixelStorei(C,K),d[C]=K)}function pt(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function $(C){bt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),bt.copy(C))}function Z(C,K){let nt=h.get(K);nt===void 0&&(nt=new WeakMap,h.set(K,nt));let ct=nt.get(C);ct===void 0&&(ct=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,ct,ct),nt.set(C,ct))}function ft(C,K,nt){let _t=h.get(K).get(C);c[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),c[_t]=nt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},d={},J=null,ot={},u={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,_=null,b=null,E=null,T=null,x=null,S=new Rt(0,0,0),k=0,A=!1,P=null,U=null,L=null,D=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Vt,bindFramebuffer:Ue,getBoundFramebuffer:qt,drawBuffers:re,useProgram:ye,setBlending:ht,setMaterial:kt,setFlipSided:xt,setCullFace:Qt,setLineWidth:Ot,setPolygonOffset:ce,setScissorTest:pe,activeTexture:Me,bindTexture:F,unbindTexture:rn,compressedTexImage2D:he,compressedTexImage3D:Ce,texImage2D:H,texImage3D:et,pixelStorei:ut,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ft,texStorage2D:R,texStorage3D:M,texSubImage2D:lt,texSubImage3D:Ze,compressedTexSubImage2D:Xt,compressedTexSubImage3D:$t,scissor:pt,viewport:$,reset:It}}function hS(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,l=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Br("canvas")}function y(R,M,H){let et=1,j=$t(R);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(et*j.width),pt=Math.floor(et*j.height);u===void 0&&(u=g(ut,pt));let $=M?g(ut,pt):u;return $.width=ut,$.height=pt,$.getContext("2d").drawImage(R,0,0,ut,pt),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+pt+")."),$}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function _(R){return R.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,M,H,et,j,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&pt&&($=pt.R16_EXT),H===i.SHORT&&pt&&($=pt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),M===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&pt&&($=pt.RG16_EXT),H===i.SHORT&&pt&&($=pt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&pt&&($=pt.RGB16_EXT),H===i.SHORT&&pt&&($=pt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){let Z=ut?Ba:ae.getTransfer(j);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Z===Ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pt&&($=pt.RGBA16_EXT),H===i.SHORT&&pt&&($=pt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,M){let H;return R?M===null||M===Yn||M===or?H=i.DEPTH24_STENCIL8:M===vn?H=i.DEPTH32F_STENCIL8:M===oa&&(H=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yn||M===or?H=i.DEPTH_COMPONENT24:M===vn?H=i.DEPTH_COMPONENT32F:M===oa&&(H=i.DEPTH_COMPONENT16),H}function S(R,M){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==Be?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function k(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),v.register(R,M,M)}function A(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function P(R){L(R.target)}function U(R){D(R.target)}function L(R){R.removeEventListener("dispose",P),A(R),V(R),R.isVideoTexture&&l.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",U),A(R),Q(R)}function O(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):L(M))}p.clear(),d.clear()}function V(R){let M=n.get(R);if(M.__webglInit===void 0)return;let H=R.source,et=f.get(H);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(et).length===0&&f.delete(H)}n.remove(R)}function B(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let H=R.source,et=f.get(H);delete et[M.__cacheKey],a.memory.textures--}function Q(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&L(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ut=0;ut<M.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(M.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,ut=et.length;j<ut;j++){let pt=n.get(et[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(R)}let X=0;function J(){X=0}function ot(){return X}function yt(R){X=R}function zt(){let R=X;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function bt(R,M){let H=n.get(R);if(R.isVideoTexture&&Ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let et=R.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Ct(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ht(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Gt(R,M){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ht(H,R,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function St(R,M){let H=n.get(R);if(R.version>0&&H.__version!==R.version){kt(H,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let Vt={[Ti]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},Ue={[Fe]:i.NEAREST,[aa]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},qt={[Yp]:i.NEVER,[Uu]:i.ALWAYS,[$p]:i.LESS,[Nu]:i.LEQUAL,[Zp]:i.EQUAL,[Fu]:i.GEQUAL,[Jp]:i.GREATER,[jp]:i.NOTEQUAL};function re(R,M){let H=M.magFilter,et=M.minFilter;if(M.type===vn&&M.format!==Ei&&M.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((H!==Fe||et!==Fe&&et!==aa)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Fe,et=et!==Fe&&et!==Be&&M.mipmaps.length>0?aa:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,Vt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Vt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Vt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ue[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ue[et]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Fe||M.minFilter!==bo&&M.minFilter!==xi||M.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ye(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P),k(M));let et=M.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let ut=Y(M);if(ut!==R.__cacheKey){j[ut]===void 0&&(j[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[ut].usedTimes++;let pt=j[R.__cacheKey];pt!==void 0&&(j[R.__cacheKey].usedTimes--,pt.usedTimes===0&&B(M)),R.__cacheKey=ut,R.__webglTexture=j[ut].texture}return H}function tt(R,M,H){return Math.floor(Math.floor(R/H)/M)}function dt(R,M,H,et){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,et,M.data);else{ut.sort((It,C)=>It.start-C.start);let pt=0;for(let It=1;It<ut.length;It++){let C=ut[pt],K=ut[It],nt=C.start+C.count,ct=tt(K.start,M.width,4),_t=tt(C.start,M.width,4);K.start<=nt+1&&ct===_t&&tt(K.start+K.count-1,M.width,4)===ct?C.count=Math.max(C.count,K.start+K.count-C.start):(++pt,ut[pt]=K)}ut.length=pt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let It=0,C=ut.length;It<C;It++){let K=ut[It],nt=Math.floor(K.start/4),ct=Math.ceil(K.count/4),_t=nt%M.width,Mt=Math.floor(nt/M.width),Kt=ct,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Mt,Kt,it,H,et,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ht(R,M,H){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let j=ye(R,M),ut=M.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+H);let pt=n.get(ut);if(ut.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=ae.getPrimaries(ae.workingColorSpace),ne=M.colorSpace===is?null:ae.getPrimaries(M.colorSpace),Ft=M.colorSpace===is||it===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=y(M.image,!1,s.maxTextureSize);Z=Xt(M,Z);let ft=r.convert(M.format,M.colorSpace),It=r.convert(M.type),C=T(M.internalFormat,ft,It,M.normalized,M.colorSpace,M.isVideoTexture);re(et,M);let K,nt=M.mipmaps,ct=M.isVideoTexture!==!0,_t=pt.__version===void 0||j===!0,Mt=ut.dataReady,Kt=S(M,Z);if(M.isDepthTexture)C=x(M.format===Ii,M.type),_t&&(ct?e.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,ft,It,null));else if(M.isDataTexture)if(nt.length>0){ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,C,nt[0].width,nt[0].height);for(let it=0,ne=nt.length;it<ne;it++)K=nt[it],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ft,It,K.data):e.texImage2D(i.TEXTURE_2D,it,C,K.width,K.height,0,ft,It,K.data);M.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(i.TEXTURE_2D,Kt,C,Z.width,Z.height),Mt&&dt(M,Z,ft,It)):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,ft,It,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,C,nt[0].width,nt[0].height,Z.depth);for(let it=0,ne=nt.length;it<ne;it++)if(K=nt[it],M.format!==ei)if(ft!==null)if(ct){if(Mt)if(M.layerUpdates.size>0){let Ft=Ku(K.width,K.height,M.format,M.type);for(let wt of M.layerUpdates){let se=K.data.subarray(wt*Ft/K.data.BYTES_PER_ELEMENT,(wt+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,wt,K.width,K.height,1,ft,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,Z.depth,ft,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,K.width,K.height,Z.depth,0,K.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,Z.depth,ft,It,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,K.width,K.height,Z.depth,0,ft,It,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,C,nt[0].width,nt[0].height);for(let it=0,ne=nt.length;it<ne;it++)K=nt[it],M.format!==ei?ft!==null?ct?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ft,K.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,K.width,K.height,0,K.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,K.width,K.height,ft,It,K.data):e.texImage2D(i.TEXTURE_2D,it,C,K.width,K.height,0,ft,It,K.data)}else if(M.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,C,Z.width,Z.height,Z.depth),Mt)if(M.layerUpdates.size>0){let it=Ku(Z.width,Z.height,M.format,M.type);for(let ne of M.layerUpdates){let Ft=Z.data.subarray(ne*it/Z.data.BYTES_PER_ELEMENT,(ne+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,Z.width,Z.height,1,ft,It,Ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ft,It,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,ft,It,Z.data);else if(M.isData3DTexture)ct?(_t&&e.texStorage3D(i.TEXTURE_3D,Kt,C,Z.width,Z.height,Z.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ft,It,Z.data)):e.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,ft,It,Z.data);else if(M.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(i.TEXTURE_2D,Kt,C,Z.width,Z.height);else{let it=Z.width,ne=Z.height;for(let Ft=0;Ft<Kt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,C,it,ne,0,ft,It,null),it>>=1,ne>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),d.add(M),it.onpaint=se=>{let an=se.changedElements;for(let ri of d)an.includes(ri.image)&&(ri.needsUpdate=!0)},it.requestPaint();return}let ne;try{ne=it.getElementImageDefaultSize(Z)}catch(se){if(se.name!=="InvalidStateError")throw se;it.requestPaint();return}let Ft=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(Ft===0||wt===0)return;(_t||R.__width!==Ft||R.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ft,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ct&&_t){let it=$t(nt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,C,it.width,it.height)}for(let it=0,ne=nt.length;it<ne;it++)K=nt[it],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,It,K):e.texImage2D(i.TEXTURE_2D,it,C,ft,It,K);M.generateMipmaps=!1}else if(ct){if(_t){let it=$t(Z);e.texStorage2D(i.TEXTURE_2D,Kt,C,it.width,it.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,It,Z)}else e.texImage2D(i.TEXTURE_2D,0,C,ft,It,Z);_(M)&&M.mipmapsAutoUpdate===!0&&b(et),pt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function kt(R,M,H){if(M.image.length!==6)return;let et=ye(R,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let ut=n.get(j);if(j.version!==ut.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let pt=ae.getPrimaries(ae.workingColorSpace),$=M.colorSpace===is?null:ae.getPrimaries(M.colorSpace),Z=M.colorSpace===is||pt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,It=M.image[0]&&M.image[0].isDataTexture,C=[];for(let wt=0;wt<6;wt++)!ft&&!It?C[wt]=y(M.image[wt],!0,s.maxCubemapSize):C[wt]=It?M.image[wt].image:M.image[wt],C[wt]=Xt(M,C[wt]);let K=C[0],nt=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),_t=T(M.internalFormat,nt,ct,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,Kt=ut.__version===void 0||et===!0,it=j.dataReady,ne=S(M,K);re(i.TEXTURE_CUBE_MAP,M);let Ft;if(M.isDepthTexture){if(_t=x(M.format===Ii,M.type),Kt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,K.width,K.height,0,nt,ct,null)}else if(ft){Mt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,_t,K.width,K.height);for(let wt=0;wt<6;wt++){Ft=C[wt].mipmaps;for(let se=0;se<Ft.length;se++){let an=Ft[se];M.format!==ei?nt!==null?Mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,an.width,an.height,nt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,_t,an.width,an.height,0,an.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,an.width,an.height,nt,ct,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,_t,an.width,an.height,0,nt,ct,an.data)}}}else{if(Ft=M.mipmaps,Mt&&Kt){Ft.length>0&&ne++;let wt=$t(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(It){Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,C[wt].width,C[wt].height,nt,ct,C[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,C[wt].width,C[wt].height,0,nt,ct,C[wt].data);for(let se=0;se<Ft.length;se++){let ri=Ft[se].image[wt].image;Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,ri.width,ri.height,nt,ct,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,_t,ri.width,ri.height,0,nt,ct,ri.data)}}else{Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,nt,ct,C[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,nt,ct,C[wt]);for(let se=0;se<Ft.length;se++){let an=Ft[se];Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,nt,ct,an.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,_t,nt,ct,an.image[wt])}}}_(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ut.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xt(R,M,H,et,j,ut){let pt=r.convert(H.format,H.colorSpace),$=r.convert(H.type),Z=T(H.internalFormat,pt,$,H.normalized,H.colorSpace),ft=n.get(M),It=n.get(H);if(It.__renderTarget=M,!ft.__hasExternalTextures){let C=Math.max(1,M.width>>ut),K=Math.max(1,M.height>>ut);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,Z,C,K,M.depth,0,pt,$,null):e.texImage2D(j,ut,Z,C,K,0,pt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,It.__webglTexture,0,Ce(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,It.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,ut=x(M.stencilBuffer,j),pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(M),ut,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{let et=M.textures;for(let j=0;j<et.length;j++){let ut=et[j],pt=r.convert(ut.format,ut.colorSpace),$=r.convert(ut.type),Z=T(ut.internalFormat,pt,$,ut.normalized,ut.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(M),Z,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,M,H){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ut=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),et?St(M.depthTexture,0):bt(M.depthTexture,0);let pt=j.__webglTexture,$=Ce(M),Z=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ft=M.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Z,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Z,pt,0);else if(M.depthTexture.format===Ii)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Z,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Z,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(R){let M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Ot(M.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Ot(M.__webglFramebuffer[0],R,0):Ot(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),Qt(M.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Qt(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,M,H){let et=n.get(R);M!==void 0&&xt(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ce(R)}function Me(R){let M=R.texture,H=n.get(R),et=n.get(M);R.addEventListener("dispose",U),k(R);let j=R.textures,ut=R.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),ut){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[$][Z]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pt)for(let $=0,Z=j.length;$<Z;$++){let ft=n.get(j[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let Z=j[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let ft=r.convert(Z.format,Z.colorSpace),It=r.convert(Z.type),C=T(Z.internalFormat,ft,It,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),K=Ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)xt(H.__webglFramebuffer[$][Z],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else xt(H.__webglFramebuffer[$],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let $=0,Z=j.length;$<Z;$++){let ft=j[$],It=n.get(ft),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,It.__webglTexture),re(C,ft),xt(H.__webglFramebuffer,R,ft,i.COLOR_ATTACHMENT0+$,C,0),_(ft)&&b(C)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),re($,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)xt(H.__webglFramebuffer[Z],R,M,i.COLOR_ATTACHMENT0,$,Z);else xt(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,$,0);_(M)?b($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ce(R)}function F(R){let M=R.textures;for(let H=0,et=M.length;H<et;H++){let j=M[H];if(_(j)&&j.mipmapsAutoUpdate===!0){let ut=E(R),pt=n.get(j).__webglTexture;e.bindTexture(ut,pt),b(ut),e.unbindTexture()}}}let rn=[];function he(R){if(R.samples>0){if(lt(R)===!1){let M=R.textures,H=R.width,et=R.height,j=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),$=M.length>1;if($)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let It=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,j,i.NEAREST),c===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let It=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ze(R){let M=a.render.frame;l.get(R)!==M&&(l.set(R,M),R.update())}function Xt(R,M){let H=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==cn&&H!==is&&(ae.getTransfer(H)===Ee?(et!==ei||j!==Gn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),M}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=zt,this.resetTextureUnits=J,this.getTextureUnits=ot,this.setTextureUnits=yt,this.setTexture2D=bt,this.setTexture2DArray=Ct,this.setTexture3D=Gt,this.setTextureCube=St,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=lt,this.dispose=O}function lS(i,t){function e(n,s=is){let r,a=ae.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===ku)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===ei)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===As)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===So||n===Mo||n===wo||n===To)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===fh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===xh||n===vh||n===yh||n===_h||n===Eo||n===bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gh||n===xh)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yh)return r.COMPRESSED_R11_EAC;if(n===_h)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===Mh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===kh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ch)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ph)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fh||n===Uh||n===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fh)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bh||n===zh||n===Ao||n===Hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dS=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:uS,fragmentShader:dS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new id,g={},y=e.getContextAttributes(),_=null,b=null,E=[],T=[],x=new st,S=null,k=null,A=new We;A.viewport=new ge;let P=new We;P.viewport=new ge;let U=[A,P],L=new nh,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let bt=E[Y];return bt===void 0&&(bt=new Vr,E[Y]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Y){let bt=E[Y];return bt===void 0&&(bt=new Vr,E[Y]=bt),bt.getGripSpace()},this.getHand=function(Y){let bt=E[Y];return bt===void 0&&(bt=new Vr,E[Y]=bt),bt.getHandSpace()};function V(Y){let bt=T.indexOf(Y.inputSource);if(bt===-1)return;let Ct=E[bt];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,h||a),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<E.length;Y++){let bt=T[Y];bt!==null&&(T[Y]=null,E[Y].disconnect(bt))}D=null,O=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,b=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),k!==null){let Y=k.camera;Y.fov=k.fov,Y.zoom=k.zoom,Y.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Gt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?Ii:Ei,Gt=y.stencil?or:Yn);let Vt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new dn(u.textureWidth,u.textureHeight,{format:ei,type:Gn,depthTexture:new di(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new dn(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let bt=0;bt<Y.removed.length;bt++){let Ct=Y.removed[bt],Gt=T.indexOf(Ct);Gt>=0&&(T[Gt]=null,E[Gt].disconnect(Ct))}for(let bt=0;bt<Y.added.length;bt++){let Ct=Y.added[bt],Gt=T.indexOf(Ct);if(Gt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=T.length){T.push(Ct),Gt=Vt;break}else if(T[Vt]===null){T[Vt]=Ct,Gt=Vt;break}if(Gt===-1)break}let St=E[Gt];St&&St.connect(Ct)}}function X(Y,bt){bt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(bt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let bt=Y.near,Ct=Y.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),L.near=P.near=A.near=bt,L.far=P.far=A.far=Ct,(D!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,O=L.far),L.layers.mask=Y.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Gt=Y.parent,St=L.cameras;X(L,Gt);for(let Vt=0;Vt<St.length;Vt++)X(St[Vt],Gt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&Y.isPerspectiveCamera&&(k={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,L,Gt)};function J(Y,bt,Ct){Ct===null?Y.matrix.copy(bt.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(bt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(bt.projectionMatrix),Y.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let ot=null;function yt(Y,bt){if(l=bt.getViewerPose(h||a),p=bt,l!==null){let Ct=l.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Gt=!1;Ct.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let qt=0;qt<Ct.length;qt++){let re=Ct[qt],ye=null;if(f!==null)ye=f.getViewport(re);else{let dt=d.getViewSubImage(u,re);ye=dt.viewport,qt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(b))}let tt=U[qt];tt===void 0&&(tt=new We,tt.layers.enable(qt),tt.viewport=new ge,U[qt]=tt),tt.matrix.fromArray(re.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(re.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ye.x,ye.y,ye.width,ye.height),qt===0&&(L.matrix.copy(tt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(tt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let qt=d.getDepthInformation(Ct[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let qt=0;qt<Ct.length;qt++){let re=Ct[qt].camera;if(re){let ye=g[re];ye||(ye=new Ja,g[re]=ye);let tt=d.getCameraImage(re);ye.sourceTexture=tt}}}}for(let Ct=0;Ct<E.length;Ct++){let Gt=T[Ct],St=E[Ct];Gt!==null&&St!==void 0&&St.update(Gt,bt,h||a)}ot&&ot(Y,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let zt=new Pm;zt.setAnimationLoop(yt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},fS=new Zt,Gm=new Jt;Gm.set(-1,0,0,0,1,0,0,0,1);function pS(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Wu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),l(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,b=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(fS.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mS(i,t,e,n){let s={},r={};function a(y,_){let b=_.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,_){let b=s[y.id];b===void 0&&(p(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(y,E);let T=t.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function c(y){let _=i.createBuffer(),b=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function h(y){let _=s[y.id],b=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,x=b.length;T<x;T++){let S=b[T];if(Array.isArray(S))for(let k=0,A=S.length;k<A;k++)l(S[k],T,k,E);else l(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(y,_,b,E){if(u(y,_,b,E)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let k=0;k<x.length;k++){let A=x[k],P=v(A,!0);d(A,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function u(y,_,b,E){let T=y.value,x=_+"_"+b;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let S=E[x],k=!1;for(let A=0;A<T.length;A++)f(T[A],S,A)===!0&&(k=!0);return k}return f(T,E,x)}function f(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let E=_[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let _=y.uniforms,b=0,E=16;for(let x=0,S=_.length;x<S;x++){let k=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,P=k.length;A<P;A++){let U=k[A],L=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(_[x])||Array.isArray(U.value),O=b;for(let B=0,Q=L.length;B<Q;B++){let X=L[B],J=v(X,D),ot=b%E,yt=ot%J.boundary,zt=ot+yt;b+=yt,zt!==0&&E-zt<J.storage&&(b+=E-zt),B===0&&(O=b),b+=J.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((b-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let T=b%E;return T>0&&(b+=E-T),y.__size=b,y.__cache={},this}function v(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let _=y.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var gS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function xS(){return Pi===null&&(Pi=new vs(gS,16,16,As,Mn),Pi.name="DFG_LUT",Pi.minFilter=Be,Pi.magFilter=Be,Pi.wrapS=Bn,Pi.wrapT=Bn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var la=class{constructor(t={}){let{canvas:e=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([uh,lh,hh]),g=new Set([Gn,Yn,oa,or,ah,oh]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],S=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,L=null,D=null,O=null;this._outputColorSpace=Ve;let V=0,B=0,Q=null,X=-1,J=null,ot=new ge,yt=new ge,zt=null,Y=new Rt(0),bt=0,Ct=e.width,Gt=e.height,St=1,Vt=null,Ue=null,qt=new ge(0,0,Ct,Gt),re=new ge(0,0,Ct,Gt),ye=!1,tt=new ys,dt=new Bc,ht=!1,kt=!1,xt=new Zt,Qt=new I,Ot=new ge,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Me(){return Q===null?St:1}let F=n;function rn(w,N){return e.getContext(w,N)}let he,Ce,lt,Ze,Xt,$t,R,M,H,et,j,ut,pt,$,Z,ft,It,C,K,nt,ct,_t,Mt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let N="webgl2";if(F=rn(N,w),F===null)throw rn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(w){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Wt("WebGLRenderer: "+w.message),w}function Kt(){he=new R_(F),he.init(),ct=new lS(F,he),Ce=new x_(F,he,t,ct),lt=new cS(F,he),Ce.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),D=F.createFramebuffer(),O=F.createFramebuffer(),Ze=new I_(F),Xt=new Yb,$t=new hS(F,he,lt,Xt,Ce,ct,Ze),R=new A_(A),M=new Cx(F),_t=new m_(F,M),H=new k_(F,M,Ze,_t),et=new L_(F,H,M,_t,Ze),C=new P_(F,Ce,$t),Z=new v_(Xt),j=new Kb(A,R,he,Ce,_t,Z),ut=new pS(A,Xt),pt=new Zb,$=new nS(he),It=new p_(A,R,lt,et,p,c),ft=new oS(A,et,Ce),Mt=new mS(F,Ze,Ce,lt),K=new g_(F,he,Ze),nt=new C_(F,he,Ze),Ze.programs=j.programs,A.capabilities=Ce,A.extensions=he,A.properties=Xt,A.renderLists=pt,A.shadowMap=ft,A.state=lt,A.info=Ze}v!==Gn&&(k=new N_(v,e.width,e.height,o,s,r));let it=new sd(A,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(w){w===void 0||w===St||(St=w,this.setSize(Ct,Gt,!1))},this.getSize=function(w){return w.set(Ct,Gt)},this.setSize=function(w,N,q=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=w,Gt=N,e.width=Math.floor(w*St),e.height=Math.floor(N*St),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Ct*St,Gt*St).floor()},this.setDrawingBufferSize=function(w,N,q){Ct=w,Gt=N,St=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Gn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(qt)},this.setViewport=function(w,N,q,G){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,N,q,G),lt.viewport(ot.copy(qt).multiplyScalar(Me()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,N,q,G){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,N,q,G),lt.scissor(yt.copy(re).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(w){lt.setScissorTest(ye=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){Ue=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let W=!1;if(Q!==null){let mt=Q.texture.format;W=m.has(mt)}if(W){let mt=Q.texture.type,Pt=g.has(mt),gt=It.getClearColor(),At=It.getClearAlpha(),Ht=gt.r,Yt=gt.g,me=gt.b;Pt?(y[0]=Ht,y[1]=Yt,y[2]=me,y[3]=At,F.clearBufferuiv(F.COLOR,0,y)):(_[0]=Ht,_[1]=Yt,_[2]=me,_[3]=At,F.clearBufferiv(F.COLOR,0,_))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),k!==null&&k.dispose(),It.dispose(),pt.dispose(),$.dispose(),$t.dispose(),Xt.dispose(),R.dispose(),et.dispose(),H.dispose(),_t.dispose(),Mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",gf),it.removeEventListener("sessionend",xf),Fs.stop()};function ne(w){w.preventDefault(),za("WebGLRenderer: Context Lost."),P=!0}function Ft(){za("WebGLRenderer: Context Restored."),P=!1;let w=Ze.autoReset,N=ft.enabled,q=ft.autoUpdate,G=ft.needsUpdate,W=ft.type;Kt(),Ze.autoReset=w,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=G,ft.type=W}function wt(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let N=w.target;N.removeEventListener("dispose",se),an(N)}function an(w){ri(w),Xt.remove(w)}function ri(w){let N=Xt.get(w).programs;N!==void 0&&(N.forEach(function(q){j.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,W,mt){N===null&&(N=ce);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=Yg(w,N,q,G,W);lt.setMaterial(G,Pt);let At=q.index,Ht=1;if(G.wireframe===!0){if(At=H.getWireframeAttribute(q),At===void 0)return;Ht=2}let Yt=q.drawRange,me=q.attributes.position,Nt=Yt.start*Ht,le=(Yt.start+Yt.count)*Ht;mt!==null&&(Nt=Math.max(Nt,mt.start*Ht),le=Math.min(le,(mt.start+mt.count)*Ht)),At!==null?(Nt=Math.max(Nt,0),le=Math.min(le,At.count)):me!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,me.count));let Je=le-Nt;if(Je<0||Je===1/0)return;_t.setup(W,G,gt,q,At);let Ne,Ie=K;if(At!==null&&(Ne=M.get(At),Ie=nt,Ie.setIndex(Ne)),W.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*Me()),Ie.setMode(F.LINES)):Ie.setMode(F.TRIANGLES);else if(W.isLine){let An=G.linewidth;An===void 0&&(An=1),lt.setLineWidth(An*Me()),W.isLineSegments?Ie.setMode(F.LINES):W.isLineLoop?Ie.setMode(F.LINE_LOOP):Ie.setMode(F.LINE_STRIP)}else W.isPoints?Ie.setMode(F.POINTS):W.isSprite&&Ie.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let An=W._multiDrawStarts,Lt=W._multiDrawCounts,Dn=W._multiDrawCount,we=At?M.get(At).bytesPerElement:1,Us=Xt.get(G).currentProgram.getUniforms();for(let Rn=0;Rn<Dn;Rn++)Us.setValue(F,"_gl_DrawID",Rn),Ie.render(An[Rn]/we,Lt[Rn])}else if(W.isInstancedMesh)Ie.renderInstances(Nt,Je,W.count);else if(q.isInstancedBufferGeometry){let An=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,An);Ie.renderInstances(Nt,Je,Lt)}else Ie.render(Nt,Je)};function mf(w,N,q,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),ht===!0&&Z.setState(w,q,!1),w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,Ma(w,N,G),w.side=ti,w.needsUpdate=!0,Ma(w,N,G),w.side=pn):Ma(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,N,q),T=$.get(q),T.init(N),S.push(T),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),kt=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,kt),ht===!0&&Z.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(T.state.shadowsArray,q,N);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Pt=0;Pt<mt.length;Pt++){let gt=mt[Pt];mf(gt,q,N,W),G.add(gt)}else mf(mt,q,N,W),G.add(mt)}),T=S.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,N,q=null){let G=this.compile(w,N,q);return new Promise(W=>{function mt(){if(G.forEach(function(Pt){let At=Xt.get(Pt).currentProgram;(At===void 0||At.isReady())&&G.delete(Pt)}),G.size===0){W(w);return}setTimeout(mt,10)}he.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Tl=null;function Xg(w){Tl&&Tl(w)}function gf(){Fs.stop()}function xf(){Fs.start()}let Fs=new Pm;Fs.setAnimationLoop(Xg),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(w){Tl=w,it.setAnimationLoop(w),w===null?Fs.stop():Fs.start()},it.addEventListener("sessionstart",gf),it.addEventListener("sessionend",xf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(w,N);let q=it.enabled===!0&&it.isPresenting===!0,G=k!==null&&(Q===null||q)&&k.begin(A,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,Q),T=$.get(w,S.length),T.init(N),T.state.textureUnits=$t.getTextureUnits(),S.push(T),xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):tt.setFromProjectionMatrix(xt,jn,N.reversedDepth),kt=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,kt),E=pt.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&El(Pt,N,-1/0,A.sortObjects)}El(w,N,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Vt,Ue),pe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,pe&&It.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Z.beginShadows();let W=T.state.shadowsArray;if(ft.render(W,w,N),ht===!0&&Z.endShadows(),(G&&k.hasRenderPass())===!1){let Pt=E.opaque,gt=E.transmissive;if(T.setupLights(),N.isArrayCamera){let At=N.cameras;if(gt.length>0)for(let Ht=0,Yt=At.length;Ht<Yt;Ht++){let me=At[Ht];yf(Pt,gt,w,me)}pe&&It.render(w);for(let Ht=0,Yt=At.length;Ht<Yt;Ht++){let me=At[Ht];vf(E,w,me,me.viewport)}}else gt.length>0&&yf(Pt,gt,w,N),pe&&It.render(w),vf(E,w,N)}Q!==null&&B===0&&($t.updateMultisampleRenderTarget(Q),$t.updateRenderTargetMipmap(Q)),G&&k.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),_t.resetDefaultState(),X=-1,J=null,S.pop(),S.length>0?(T=S[S.length-1],$t.setTextureUnits(T.state.textureUnits),ht===!0&&Z.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function El(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Pt=N.isArrayCamera?dt:tt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){G&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let gt=et.update(w),At=w.material;At.visible&&E.push(w,gt,At,q,Ot.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Pt=N.isArrayCamera?dt:tt;if(!w.frustumCulled||w.intersectsFrustum(Pt)){let gt=et.update(w),At=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(At)){let Ht=gt.groups;for(let Yt=0,me=Ht.length;Yt<me;Yt++){let Nt=Ht[Yt],le=At[Nt.materialIndex];le&&le.visible&&E.push(w,gt,le,q,Ot.z,Nt,N)}}else At.visible&&E.push(w,gt,At,q,Ot.z,null,N)}}}let mt=w.children;for(let Pt=0,gt=mt.length;Pt<gt;Pt++)El(mt[Pt],N,q,G)}function vf(w,N,q,G){let{opaque:W,transmissive:mt,transparent:Pt}=w;T.setupLightsView(q),ht===!0&&Z.setGlobalState(A.clippingPlanes,q),G&&lt.viewport(ot.copy(G)),W.length>0&&Ko(W,N,q),mt.length>0&&Ko(mt,N,q),Pt.length>0&&Ko(Pt,N,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function yf(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Nt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new dn(1,1,{generateMipmaps:!0,type:Nt?Mn:Gn,minFilter:xi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let mt=T.state.transmissionRenderTarget[G.id],Pt=G.viewport||ot;mt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),At=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(Y),bt=A.getClearAlpha(),bt<1&&A.setClearColor(16777215,.5),A.clear(),pe&&It.render(q);let Yt=A.toneMapping;A.toneMapping=Ci;let me=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ht===!0&&Z.setGlobalState(A.clippingPlanes,G),Ko(w,q,G),$t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,Je=N.length;le<Je;le++){let Ne=N[le],{object:Ie,geometry:An,material:Lt,group:Dn}=Ne;if(Lt.side===pn&&Ie.layers.test(G.layers)){let we=Lt.side;Lt.side=Sn,Lt.needsUpdate=!0,_f(Ie,q,G,An,Lt,Dn),Lt.side=we,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&($t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,At,Ht),A.setClearColor(Y,bt),me!==void 0&&(G.viewport=me),A.toneMapping=Yt}function Ko(w,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,mt=w.length;W<mt;W++){let Pt=w[W],{object:gt,geometry:At,group:Ht}=Pt,Yt=Pt.material;Yt.allowOverride===!0&&G!==null&&(Yt=G),gt.layers.test(q.layers)&&_f(gt,N,q,At,Yt,Ht)}}function _f(w,N,q,G,W,mt){U!==null&&W.isNodeMaterial&&U.setObject(w,W),w.onBeforeRender(A,N,q,G,W,mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,N,q,G,w,mt),W.transparent===!0&&W.side===pn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,w,mt),W.side=ti,W.needsUpdate=!0,A.renderBufferDirect(q,N,G,W,w,mt),W.side=pn):A.renderBufferDirect(q,N,G,W,w,mt),w.onAfterRender(A,N,q,G,W,mt)}function bf(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function Ma(w,N,q){N.isScene!==!0&&(N=ce);let G=Xt.get(w),W=T.state.lights,mt=T.state.shadowsArray,Pt=W.state.version,gt=j.getParameters(w,W.state,mt,N,q,T.state.lightProbeGridArray),At=j.getProgramCacheKey(gt),Ht=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Yt),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",se),Ht=new Map,G.programs=Ht,G.programVariants=new Map);let me=Ht.get(At);if(me!==void 0){if(G.currentProgram===me&&G.lightsStateVersion===Pt)return Mf(w,gt),me}else gt.uniforms=j.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,gt),w.onBeforeCompile(gt,A),me=j.acquireProgram(gt,At),Ht.set(At,me),G.uniforms=gt.uniforms;let Nt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=Z.uniform),Mf(w,gt),G.needsLights=Zg(w),G.lightsStateVersion=Pt,G.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.sunLights.value=W.state.sun,Nt.sunLightShadows.value=W.state.sunShadow,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.sunShadowMatrix.value=W.state.sunShadowMatrix,Nt.sunShadowCascade.value=W.state.sunShadowCascade,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=bf(T.state.lightProbeGridArray),G.currentProgram=me,G.uniformsList=null,me}function Kg(w,N,q,G,W){let mt=Xt.get(w),Pt=mt.currentProgram.id+","+G+","+W,gt=mt.programVariants.get(Pt);return gt===void 0?(gt=Ma(w,N,q),mt.programVariants.set(Pt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=W),gt}function Sf(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ha.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Mf(w,N){let q=Xt.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Yg(w,N,q,G,W){N.isScene!==!0&&(N=ce),$t.resetTextureUnits();let mt=N.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,gt=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ae.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ht=R.get(G.envMap||Pt,At),Yt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,Je=!!q.morphAttributes.color,Ne=Ci;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ne=A.toneMapping);let Ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,An=Ie!==void 0?Ie.length:0,Lt=Xt.get(G),Dn=T.state.lights;if(ht===!0&&(kt===!0||w!==J)){let Oe=w===J&&G.id===X;Z.setState(G,w,Oe)}let we=!1,Us=!1;G.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Dn.state.version||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==Ht||G.fog===!0&&Lt.fog!==mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==Yt||Lt.vertexTangents!==me||Lt.morphTargets!==Nt||Lt.morphNormals!==le||Lt.morphColors!==Je||Lt.morphTargetsCount!==An||Lt.numLightProbeGrids!==bf(T.state.lightProbeGridArray)?we=!0:(Lt.outputColorSpace!==gt||Lt.toneMapping!==Ne)&&(Us=!0):(we=!0,Lt.__version=G.version);let Rn=Lt.currentProgram;(we===!0||Us===!0)&&(Rn=Us===!0?Kg(G,N,W,gt,Ne):Ma(G,N,W),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Rn,Lt));let Yo=!1,us=!1,Os=!1,Se=Rn.getUniforms(),xn=Lt.uniforms;if(lt.useProgram(Rn.program)&&(Yo=!0,us=!0,Os=!0),G.id!==X&&(X=G.id,us=!0),Yo||J!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",w.projectionMatrix),Se.setValue(F,"viewMatrix",w.matrixWorldInverse);let ln=Se.map.cameraPosition;ln!==void 0&&ln.setValue(F,Qt.setFromMatrixPosition(w.matrixWorld)),Ce.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Se.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,us=!0,Os=!0)}if(Lt.needsLights&&(Dn.state.sunShadowMap.length>0&&Se.setValue(F,"sunShadowMap",Dn.state.sunShadowMap,$t),Dn.state.directionalShadowMap.length>0&&Se.setValue(F,"directionalShadowMap",Dn.state.directionalShadowMap,$t),Dn.state.spotShadowMap.length>0&&Se.setValue(F,"spotShadowMap",Dn.state.spotShadowMap,$t),Dn.state.pointShadowMap.length>0&&Se.setValue(F,"pointShadowMap",Dn.state.pointShadowMap,$t)),W.isSkinnedMesh){Se.setOptional(F,W,"bindMatrix"),Se.setOptional(F,W,"bindMatrixInverse");let Oe=W.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Se.setValue(F,"boneTexture",Oe.boneTexture,$t))}W.isBatchedMesh&&(Se.setOptional(F,W,"batchingTexture"),Se.setValue(F,"batchingTexture",W._matricesTexture,$t),Se.setOptional(F,W,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",W._indirectTexture,$t),Se.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",W._colorsTexture,$t));let ai=q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&C.update(W,q,Rn),(us||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,Se.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(xn.envMapIntensity.value=N.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=xS()),us){if(Se.setValue(F,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&$g(xn,Os),mt&&G.fog===!0&&ut.refreshFogUniforms(xn,mt),ut.refreshMaterialUniforms(xn,G,St,Gt,T.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Oe=b,ln=0;for(let bi of T.state.lightProbeGridArray)bi.texture!==null&&(Oe.textures[ln]=bi.texture,Oe.min[ln]=bi.boundingBox.min,Oe.max[ln]=bi.boundingBox.max,Oe.resolution[ln]=bi.resolution,Oe.intensity[ln]=bi.intensity,ln++);for(let bi in Oe)Oe[bi].length=ln;xn.probesSH.value=Oe.textures,xn.probesMin.value=Oe.min,xn.probesMax.value=Oe.max,xn.probesResolution.value=Oe.resolution,xn.probesIntensity.value=Oe.intensity}ha.upload(F,Sf(Lt),xn,$t)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ha.upload(F,Sf(Lt),xn,$t),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Se.setValue(F,"center",W.center),Se.setValue(F,"modelViewMatrix",W.modelViewMatrix),Se.setValue(F,"normalMatrix",W.normalMatrix),Se.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Oe=G.uniformsGroups;for(let ln=0,bi=Oe.length;ln<bi;ln++){let Tf=Oe[ln];Mt.update(Tf,Rn),Mt.bind(Tf,Rn)}}return Rn}function $g(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Zg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,N,q){let G=Xt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xt.get(w.texture).__webglTexture=N,Xt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=Xt.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){Q=w,V=N,B=q;let G=null,W=!1,mt=!1;if(w){let gt=Xt.get(w);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),ot.copy(w.viewport),yt.copy(w.scissor),zt=w.scissorTest,lt.viewport(ot),lt.scissor(yt),lt.setScissorTest(zt),X=-1;return}else if(gt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(gt.__hasExternalTextures)$t.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&Xt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(mt=!0);let Ht=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?G=Ht[N][q]:G=Ht[N],W=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?G=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[q]:G=Ht,ot.copy(w.viewport),yt.copy(w.scissor),zt=w.scissorTest}else ot.copy(qt).multiplyScalar(St).round(),yt.copy(re).multiplyScalar(St).round(),zt=ye;if(q!==0&&(G=L),lt.bindFramebuffer(F.FRAMEBUFFER,G)&&lt.drawBuffers(w,G),lt.viewport(ot),lt.scissor(yt),lt.setScissorTest(zt),W){let gt=Xt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,q)}else if(mt){let gt=N;for(let At=0;At<w.textures.length;At++){let Ht=Xt.get(w.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Ht.__webglTexture,q,gt)}}else if(w!==null&&q!==0){let gt=Xt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}X=-1};function wf(w){let N=Xt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Ce.textureFormatReadable(w.format),N.__typeReadable=Ce.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,W,mt,Pt,gt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At){let Ht=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let Yt=w.textures[gt],me=Yt.format,Nt=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let le=wf(Yt);if(le.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-W&&F.readPixels(N,q,G,W,ct.convert(me),ct.convert(Nt),mt)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,W,mt,Pt,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-W){let Ht=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,At);let Yt=w.textures[gt],me=Yt.format,Nt=Yt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let le=wf(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,q,G,W,ct.convert(me),ct.convert(Nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);let Ne=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await em(F,Ne,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(Ne),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let G=Math.pow(2,-q),W=Math.floor(w.image.width*G),mt=Math.floor(w.image.height*G),Pt=N!==null?N.x:0,gt=N!==null?N.y:0;$t.setTexture2D(w,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Pt,gt,W,mt),lt.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,W=0,mt=0){let Pt,gt,At,Ht,Yt,me,Nt,le,Je,Ne=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(q!==null)Pt=q.max.x-q.min.x,gt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Yt=q.min.y,me=q.isBox3?q.min.z:0;else{let Se=Math.pow(2,-W);Pt=Math.floor(w.width*Se),gt=Math.floor(w.height*Se),w.isDataArrayTexture?At=Ne.depth:w.isData3DTexture?At=Math.floor(Ne.depth*Se):At=1,Ht=0,Yt=0,me=0}G!==null?(Nt=G.x,le=G.y,Je=G.z):(Nt=0,le=0,Je=0);let Ie=ct.convert(N.format),An=ct.convert(N.type),Lt;N.isData3DTexture?($t.setTexture3D(N,0),Lt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Lt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Lt=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Dn=lt.getParameter(F.UNPACK_ROW_LENGTH),we=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),Us=lt.getParameter(F.UNPACK_SKIP_PIXELS),Rn=lt.getParameter(F.UNPACK_SKIP_ROWS),Yo=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Ne.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ne.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,me);let us=w.isDataArrayTexture||w.isData3DTexture,Os=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Se=Xt.get(w),xn=Xt.get(N),ai=Xt.get(Se.__renderTarget),Oe=Xt.get(xn.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,ai.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ln=0;ln<At;ln++)us&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,W,me+ln),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(N).__webglTexture,mt,Je+ln)),F.blitFramebuffer(Ht,Yt,Ht+Pt,Yt+gt,Nt,le,Nt+Pt,le+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Xt.has(w)){let Se=Xt.get(w),xn=Xt.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,D),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let ai=0;ai<At;ai++)us?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.__webglTexture,W,me+ai):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,W),Os?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xn.__webglTexture,mt,Je+ai):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xn.__webglTexture,mt),W!==0?F.blitFramebuffer(Ht,Yt,Ht+Pt,Yt+gt,Nt,le,Nt+Pt,le+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Os?F.copyTexSubImage3D(Lt,mt,Nt,le,Je+ai,Ht,Yt,Pt,gt):F.copyTexSubImage2D(Lt,mt,Nt,le,Ht,Yt,Pt,gt);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Os?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Lt,mt,Nt,le,Je,Pt,gt,At,Ie,An,Ne.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,mt,Nt,le,Je,Ne.width,Ne.height,At,Ie,Ne.data):F.texSubImage3D(Lt,mt,Nt,le,Je,Pt,gt,At,Ie,An,Ne):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Nt,le,Pt,gt,Ie,An,Ne.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Nt,le,Ne.width,Ne.height,Ie,Ne.data):F.texSubImage2D(F.TEXTURE_2D,mt,Nt,le,Pt,gt,Ie,An,Ne);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Dn),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Us),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Yo),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),lt.unbindTexture()},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){V=0,B=0,Q=null,lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var wn={KeyW:1,KeyA:2,KeyS:4,KeyD:8,Lmb:16,Rmb:32,KeyQ:64,KeyE:128},ks={Kamae:0,Seme:1,Strike:2,Zanshin:3,Guard:4,Recover:5,Choice:6,Stun:7},fa={Fwd:1,Left:2,Back:3,Right:4},rd={Ready:0,Fight:1,Encho:2,Yame:3,Over:4},$n={Pending:0,Whiff:1,Blocked:2,Perfect:3,Landed:4},Xe={Place:1,Blade:2,Hasuji:4,KiKenTai:8,Zanshin:16,Aiuchi:32},Bt=Object.fromEntries(["None","Hajime","Yame","SemeOn","Strike","Change","Feint","Clash","Perfect","Hit","Whiff","Stamp","StepSmall","Dodge","Locked","Exhausted","Harai","CounterGo","Judge","Ippon","Hansoku","Encho","Over","GuardUp","GuardMiss","Wakare"].map((i,t)=>[i,t])),fe=Object.fromEntries(["Pelvis","Chest","Neck","Head","ShL","ElL","HaL","ShR","ElR","HaR","HipL","KnL","AnL","ToL","HipR","KnR","AnR","ToR","Butt","Tsuba","Tip","Edge","Fwd"].map((i,t)=>[i,t])),hr=23;async function Vm(i){let{instance:t}=await WebAssembly.instantiate(i,{env:{kd_sinf:Math.sin,kd_cosf:Math.cos,kd_atan2f:Math.atan2,kd_acosf:Math.acos}}),e=t.exports;e.__wasm_call_ctors?.();let n=(a,o)=>new Float32Array(e.memory.buffer,a,o),s=a=>{let o=new Uint8Array(e.memory.buffer),c=a;for(;o[c];)c++;return new TextDecoder().decode(o.subarray(a,c))},r=(a,o)=>{let c=12+o*24;return{act:a[c],actT:a[c+1],sta:a[c+2],exhausted:a[c+3]>0,ringX:a[c+4],ringY:a[c+5],line:a[c+6],contact:a[c+7],dirX:a[c+8],dirY:a[c+9],guard:a[c+10],guardRise:a[c+11],lock:a[c+12],ippon:a[c+13],hansoku:a[c+14],step:a[c+15],counter:a[c+16]>0,resolved:a[c+17]>0,x:a[c+18],z:a[c+19]}};return{start:e.kd_start,key:e.kd_key,mouse:e.kd_mouse,step:e.kd_step,camera:e.kd_camera,matchSeconds:e.kd_match_seconds,pose:()=>n(e.kd_pose(),2*hr*3),state:()=>{let a=n(e.kd_state(),80);return{phase:a[0],phaseT:a[1],clock:a[2],winner:a[3],gap:a[4],cam:[a[5],a[6],a[7]],look:[a[8],a[9],a[10]],fov:a[11],f:[r(a,0),r(a,1)]}},input:()=>{let[a,o,c,h]=n(e.kd_input(),4);return{held:a,pressed:o,dx:c,dy:h}},event:()=>{let a=e.kd_event();if(!a)return null;let[o,c,h,l]=new Int32Array(e.memory.buffer,a,4);return{type:o,who:c,a:h,b:l}},judge:a=>{let[o,c,h,l,d,u,f,p,v]=n(e.kd_judge(a),9);return{line:o,technique:c,flags:h,result:l,blade:d,special:u,age:f,side:p,against:v}},reel:a=>Array.from({length:a?e.kd_reel_pick(a):e.kd_reel_all()},(o,c)=>{let[h,l,d,u,f,p,v,m,g,y,_,b,E,T,x,S,k,A,P]=n(e.kd_reel_what(c),19);return{i:c,kind:h,who:l,line:d,technique:u,special:f,flags:p,count:v,clock:m,bladeAt:g,aim:y,foot:_,broke:b,need:E,from:T,ready:x,began:S,to:k,side:A,against:P}}),reelExport:a=>{let o=e.kd_reel_export(a);return o?new Uint8Array(e.memory.buffer,e.kd_reel_buffer(),o).slice():null},reelImport:a=>!a||a.length>4e4?!1:(new Uint8Array(e.memory.buffer,e.kd_reel_buffer(),a.length).set(a),e.kd_reel_import(a.length)===1),reelSeek:e.kd_reel_seek,reelOpen:e.kd_reel_open,reelStep:e.kd_reel_step,reelClose:e.kd_reel_close,demo:e.kd_demo,demoTime:e.kd_demo_t,feed:e.kd_feed,gap:e.kd_gap,record:e.kd_record,demos:()=>Array.from({length:e.kd_demo_count()},(a,o)=>({name:s(e.kd_demo_name(o)),note:s(e.kd_demo_note(o))})),callName:a=>s(e.kd_call_name(a)),lineName:a=>s(e.kd_line_name(a)),counterName:a=>s(e.kd_counter_name(a)),strokeName:(a,o,c,h,l)=>s(e.kd_stroke_name(a,o,c,h,l)),counterIndex:e.kd_counter_index,rankName:a=>s(e.kd_rank_name(a)),drag:a=>[e.kd_drag_x(a),e.kd_drag_y(a)],tuning:()=>Array.from({length:e.kd_tune_count()},(a,o)=>({i:o,key:s(e.kd_tune_key(o)),label:s(e.kd_tune_label(o)),lo:e.kd_tune_lo(o),hi:e.kd_tune_hi(o),value:e.kd_tune_get(o)})),setTuning:e.kd_tune_set}}var vS=new Float64Array(1),LT=new Int32Array(vS.buffer);function ad(i,t){if(t===Du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ca||t===Ro){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ca)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Wm(i){let t=new Map,e=new Map,n=i.clone();return qm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)qm(i.children[n],t.children[n],e)}var $h=class extends mi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new fd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new Zh(e,oe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Zh(e,oe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ad(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=es.extractUrlBase(t);a=es.resolveURL(h,this.path)}else a=es.extractUrlBase(t);this.manager.itemStart(t);let o=function(h){s?s(h):console.error(h),r.manager.itemError(t),r.manager.itemEnd(t)},c=new js(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(h){try{r.parse(h,a,function(l){e(l),r.manager.itemEnd(t)},o)}catch(l){o(l)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Zm){try{a[oe.KHR_BINARY_GLTF]=new Rd(t)}catch(d){s&&s(d);return}r=JSON.parse(a[oe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Nd(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let d=this.pluginCallbacks[l](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let d=r.extensionsUsed[l],u=r.extensionsRequired||[];switch(d){case oe.KHR_MATERIALS_UNLIT:a[d]=new ud;break;case oe.KHR_DRACO_MESH_COMPRESSION:a[d]=new kd(r,this.dracoLoader);break;case oe.KHR_TEXTURE_TRANSFORM:a[d]=new Cd;break;case oe.KHR_MESH_QUANTIZATION:a[d]=new Id;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function yS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Ke(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var oe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(t){this.parser=t,this.name=oe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],h,l=new Rt(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],cn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new On(l),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new tr(l),h.distance=d;break;case"spot":h=new mo(l),h.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),Ni(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(h),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},ud=class{constructor(){this.name=oe.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(t,e,n){let s=[];t.color=new Rt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],cn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ve))}return Promise.all(s)}},dd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new st(r,r)}return Promise.all(s)}},pd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},md=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},xd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Rt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],cn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ve)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},vd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},yd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Rt().setRGB(r[0],r[1],r[2],cn),Promise.all(s)}},_d=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_IOR}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},bd=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Rt().setRGB(r[0],r[1],r[2],cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ve)),Promise.all(s)}},Sd=class{constructor(t){this.parser=t,this.name=oe.EXT_MATERIALS_BUMP}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Md=class{constructor(t){this.parser=t,this.name=oe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?je:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wd=class{constructor(t){this.parser=t,this.name=oe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Td=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(c=h)}return n.loadTextureImage(t,a.source,c)}},Ed=class{constructor(t){this.parser=t,this.name=oe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let h=n.options.manager.getHandler(o.uri);h!==null&&(c=h)}return n.loadTextureImage(t,a.source,c)}},Zh=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,h=s.byteLength||0,l=s.count,d=s.byteStride,u=new Uint8Array(o,c,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(l,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(l*d);return a.decodeGltfBuffer(new Uint8Array(f),l,d,u,s.mode,s.filter),f})})}else return null}},Ad=class{constructor(t){this.name=oe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==ni.TRIANGLES&&h.mode!==ni.TRIANGLE_STRIP&&h.mode!==ni.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let h in a)o.push(this.parser.getDependency("accessor",a[h]).then(l=>(c[h]=l,c[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(h=>{let l=h.pop(),d=l.isGroup?l.children:[l],u=h[0].count,f=[];for(let p of d){let v=new Zt,m=new I,g=new Fn,y=new I(1,1,1),_=new Ys(p.geometry,p.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&y.fromBufferAttribute(c.SCALE,E),_.setMatrixAt(E,v.compose(m,g,y));let b=null;for(let E in c)if(E==="_COLOR_0"){let T=c[E];_.instanceColor=new Yi(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(b===null){let x=_.geometry;b=new Te,b.name=x.name;for(let S in x.attributes)b.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)b.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)b.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),_.geometry=b}let T=c[E];b.setAttribute(E,new Yi(T.array,T.itemSize,T.normalized))}He.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return l.isGroup?(l.clear(),l.add(...f),l):f[0]}))}},Zm="glTF",Do=12,Xm={JSON:1313821514,BIN:5130562},Rd=class{constructor(t){this.name=oe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Zm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Do,r=new DataView(t,Do),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Xm.JSON){let h=new Uint8Array(t,Do+a,o);this.content=n.decode(h)}else if(c===Xm.BIN){let h=Do+a;this.body=t.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=oe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},h={};for(let l in a){let d=Ld[l]||l.toLowerCase();o[d]=a[l]}for(let l in t.attributes){let d=Ld[l]||l.toLowerCase();if(a[l]!==void 0){let u=n.accessors[t.attributes[l]],f=pa[u.componentType];h[d]=f.name,c[d]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(l){return new Promise(function(d,u){s.decodeDracoFile(l,function(f){for(let p in f.attributes){let v=f.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}d(f)},o,h,cn,u)})})}},Cd=class{constructor(){this.name=oe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Id=class{constructor(){this.name=oe.KHR_MESH_QUANTIZATION}},Jh=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,h=o*3,l=s-e,d=(n-e)/l,u=d*d,f=u*d,p=t*h,v=p-h,m=-2*f+3*u,g=f-u,y=1-m,_=g-u+d;for(let b=0;b!==o;b++){let E=a[v+b+o],T=a[v+b+c]*l,x=a[p+b+o],S=a[p+b]*l;r[b]=y*E+_*T+m*x+g*S}return r}},_S=new Fn,Pd=class extends Jh{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return _S.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:Fe,9729:Be,9984:aa,9985:sh,9986:bo,9987:xi},Ym={33071:Bn,33648:Ur,10497:Ti},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bS={CUBICSPLINE:void 0,LINEAR:Xs,STEP:qs},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function lr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ni(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function MS(i,t,e){let n=!1,s=!1,r=!1;for(let h=0,l=t.length;h<l;h++){let d=t[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let h=0,l=t.length;h<l;h++){let d=t[h];if(n){let u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(h){let l=h[0],d=h[1],u=h[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function wS(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TS(i){let t,e=i.extensions&&i.extensions[oe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+hd(e.attributes):t=i.indices+":"+hd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+hd(i.targets[n]);return t}function hd(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Dd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ES(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var AS=new Zt,Nd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new yS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return lr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[h,l]of a.children.entries())r(l,o.children[h])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[oe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(es.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=od[s.type],o=pa[s.componentType],c=s.normalized===!0,h=new o(s.count*a);return Promise.resolve(new ze(h,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=od[s.type],h=pa[s.componentType],l=h.BYTES_PER_ELEMENT,d=l*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(f&&f!==d){let g=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=e.cache.get(y);_||(v=new h(o,g*f,s.count*f/l),_=new Xr(v,f/l),e.cache.add(y,_)),m=new Kr(_,c,u%f/l,p)}else o===null?v=new h(s.count*c):v=new h(o,u,s.count*c),m=new ze(v,c,p);if(s.sparse!==void 0){let g=od.SCALAR,y=pa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,E=new y(a[1],_,s.sparse.count*g),T=new h(a[2],b,s.sparse.count*c);o!==null&&(m=new ze(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=E.length;x<S;x++){let k=E[x];if(m.setX(k,T[x*c]),c>=2&&m.setY(k,T[x*c+1]),c>=3&&m.setZ(k,T[x*c+2]),c>=4&&m.setW(k,T[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let h=this.loadImageSource(e,n).then(function(l){l.flipY=!1,l.name=a.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return l.magFilter=Km[u.magFilter]||Be,l.minFilter=Km[u.minFilter]||xi,l.wrapS=Ym[u.wrapS]||Ti,l.wrapT=Ym[u.wrapT]||Ti,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Fe&&l.minFilter!==Be,s.associations.set(l,{textures:t}),l}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",h=!1,l;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){e.parse(u,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){h=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");l=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let v=f;e.isImageBitmapLoader===!0&&(v=function(m){let g=new un(m);g.needsUpdate=!0,f(g)}),e.load(es.resolveURL(u,r.path),v,void 0,p)})})}let d=l.then(function(u){return h===!0&&o.revokeObjectURL(c),Ni(u,a),u.userData.mimeType=a.mimeType||ES(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=d,d}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[oe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[oe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[oe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _s,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $r,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ke}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},h=[];if(c[oe.KHR_MATERIALS_UNLIT]){let d=s[oe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),h.push(d.extendParams(o,r,e))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Rt(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],cn),o.opacity=u[3]}d.baseColorTexture!==void 0&&h.push(e.assignTexture(o,"map",d.baseColorTexture,Ve)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),h.push(e.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=pn);let l=r.alphaMode||cd.OPAQUE;if(l===cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===cd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==fn&&(h.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new st(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==fn&&(h.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==fn){let d=r.emissiveFactor;o.emissive=new Rt().setRGB(d[0],d[1],d[2],cn)}return r.emissiveTexture!==void 0&&a!==fn&&h.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ve)),Promise.all(h).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ni(d,r),e.associations.set(d,{materials:t}),r.extensions&&lr(s,d,r),d})}createUniqueName(t){let e=Pe.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return $m(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let h=t[o],l=TS(h),d=s[l];if(d)a.push(d.promise);else{let u;h.extensions&&h.extensions[oe.KHR_DRACO_MESH_COMPRESSION]?u=r(h):u=$m(new Te,h,e),h.mode===ni.TRIANGLE_STRIP?u=u.then(f=>ad(f,Ro)):h.mode===ni.TRIANGLE_FAN&&(u=u.then(f=>ad(f,ca))),s[l]={primitive:h,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,h=a.length;c<h;c++){let l=a[c].material===void 0?SS(this.cache):this.getDependency("material",a[c].material);o.push(l)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let h=c.slice(0,c.length-1),l=c[c.length-1],d=[];for(let f=0,p=l.length;f<p;f++){let v=l[f],m=a[f],g,y=h[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&b?new qa(v,y):new jt(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ni.LINES)g=new Ka(v,y);else if(m.mode===ni.LINE_STRIP)g=new $s(v,y);else if(m.mode===ni.LINE_LOOP)g=new Ya(v,y);else if(m.mode===ni.POINTS)g=new $i(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&wS(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Ni(g,r),m.extensions&&lr(s,g,m),e.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return r.extensions&&lr(s,d[0],r),d[0];let u=new en;r.extensions&&lr(s,u,r),e.associations.set(u,{meshes:t});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new We(ss.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new ts(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ni(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let h=0,l=a.length;h<l;h++){let d=a[h];if(d){o.push(d);let u=new Zt;r!==null&&u.fromArray(r.array,h*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new Xa(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],h=[],l=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],p=s.samplers[f.sampler],v=f.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),h.push(p),l.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(h),Promise.all(l)]).then(function(d){let u=d[0],f=d[1],p=d[2],v=d[3],m=d[4],g=[];for(let _=0,b=u.length;_<b;_++){let E=u[_],T=f[_],x=p[_],S=v[_],k=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let A=n._createAnimationTracks(E,T,x,S,k);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}let y=new ho(r,void 0,g);return Ni(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,h=s.weights.length;c<h;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let h=0,l=o.length;h<l;h++)a.push(n.getDependency("node",o[h]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(h){let l=h[0],d=h[1],u=h[2];u!==null&&l.traverse(function(f){f.isSkinnedMesh&&f.bind(u,AS)});for(let f=0,p=d.length;f<p;f++)l.add(d[f]);if(l.userData.pivot!==void 0&&d.length>0){let f=l.userData.pivot,p=d[0];l.pivot=new I().fromArray(f),l.position.x-=f[0],l.position.y-=f[1],l.position.z-=f[2],p.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){o.push(h)}),this.nodeCache[t]=Promise.all(o).then(function(h){let l;if(r.isBone===!0?l=new Yr:h.length>1?l=new en:h.length===1?l=h[0]:l=new He,l!==h[0])for(let d=0,u=h.length;d<u;d++)l.add(h[d]);if(r.name&&(l.userData.name=r.name,l.name=a),Ni(l,r),r.extensions&&lr(n,l,r),r.matrix!==void 0){let d=new Zt;d.fromArray(r.matrix),l.applyMatrix4(d)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);if(!s.associations.has(l))s.associations.set(l,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(l);s.associations.set(l,{...d})}return s.associations.get(l).nodes=t,l}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&lr(e,r,n);let a=n.nodes||[],o=[];for(let c=0,h=a.length;c<h;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let l=0,d=c.length;l<d;l++){let u=c[l];u.parent!==null?r.add(Wm(u)):r.add(u)}let h=l=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof Un||u instanceof un)&&d.set(u,f);return l.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=h(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function h(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Cs[r.path]===Cs.weights?(h(t),t.isGroup&&t.children.forEach(h)):c.push(o);let l;switch(Cs[r.path]){case Cs.weights:l=Ji;break;case Cs.rotation:l=ji;break;case Cs.translation:case Cs.scale:l=Ms;break;default:n.itemSize===1?l=Ji:l=Ms;break}let d=s.interpolation!==void 0?bS[s.interpolation]:Xs,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let v=new l(c[f]+"."+Cs[r.path],e.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Dd(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof ji?Pd:Jh;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RS(i,t,e){let n=t.attributes,s=new qn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,h=o.max;if(c!==void 0&&h!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(h[0],h[1],h[2])),o.normalized){let l=Dd(pa[o.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new I,c=new I;for(let h=0,l=r.length;h<l;h++){let d=r[h];if(d.POSITION!==void 0){let u=e.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let v=Dd(pa[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function $m(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ld[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return ae.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),Ni(i,t),RS(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?MS(i,t.targets,e):i})}var jh=class extends lo{constructor(t){super(t),this.type=Mn}parse(t){let a=function(S,k){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(k||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(k||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(k||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(k||""))}},d=function(S,k,A){k=k||1024;let U=S.pos,L=-1,D=0,O="",V=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));for(;0>(L=V.indexOf(`
`))&&D<k&&U<S.byteLength;)O+=V,D+=V.length,U+=128,V=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));return-1<L?(A!==!1&&(S.pos+=D+L+1),O+V.slice(0,L)):!1},u=function(S){let k=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,V;for((S.pos>=S.byteLength||!(O=d(S)))&&a(1,"no header found"),(V=O.match(k))||a(3,"bad initial token"),D.valid|=1,D.programtype=V[1],D.string+=O+`
`;O=d(S),O!==!1;){if(D.string+=O+`
`,O.charAt(0)==="#"){D.comments+=O+`
`;continue}if((V=O.match(A))&&(D.gamma=parseFloat(V[1])),(V=O.match(P))&&(D.exposure=parseFloat(V[1])),(V=O.match(U))&&(D.valid|=2,D.format=V[1]),(V=O.match(L))&&(D.valid|=4,D.height=parseInt(V[1],10),D.width=parseInt(V[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},f=function(S,k,A){let P=k;if(P<8||P>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);P!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let U=new Uint8Array(4*k*A);U.length||a(4,"unable to allocate buffer space");let L=0,D=0,O=4*P,V=new Uint8Array(4),B=new Uint8Array(O),Q=A;for(;Q>0&&D<S.byteLength;){D+4>S.byteLength&&a(1),V[0]=S[D++],V[1]=S[D++],V[2]=S[D++],V[3]=S[D++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=P)&&a(3,"bad rgbe scanline format");let X=0,J;for(;X<O&&D<S.byteLength;){J=S[D++];let yt=J>128;if(yt&&(J-=128),(J===0||X+J>O)&&a(3,"bad scanline data"),yt){let zt=S[D++];for(let Y=0;Y<J;Y++)B[X++]=zt}else B.set(S.subarray(D,D+J),X),X+=J,D+=J}let ot=P;for(let yt=0;yt<ot;yt++){let zt=0;U[L]=B[yt+zt],zt+=P,U[L+1]=B[yt+zt],zt+=P,U[L+2]=B[yt+zt],zt+=P,U[L+3]=B[yt+zt],L+=4}Q--}return U},p=function(S,k,A,P){let U=S[k+3],L=Math.pow(2,U-128)/255;A[P+0]=S[k+0]*L,A[P+1]=S[k+1]*L,A[P+2]=S[k+2]*L,A[P+3]=1},v=function(S,k,A,P){let U=S[k+3],L=Math.pow(2,U-128)/255;A[P+0]=ws.toHalfFloat(Math.min(S[k+0]*L,65504)),A[P+1]=ws.toHalfFloat(Math.min(S[k+1]*L,65504)),A[P+2]=ws.toHalfFloat(Math.min(S[k+2]*L,65504)),A[P+3]=ws.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=u(m),y=g.width,_=g.height,b=f(m.subarray(m.pos),y,_),E,T,x;switch(this.type){case vn:x=b.length/4;let S=new Float32Array(x*4);for(let A=0;A<x;A++)p(b,A*4,S,A*4);E=S,T=vn;break;case Mn:x=b.length/4;let k=new Uint16Array(x*4);for(let A=0;A<x;A++)v(b,A*4,k,A*4);E=k,T=Mn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:_,data:E,header:g.string,gamma:g.gamma,exposure:g.exposure,type:T,colorSpace:cn,minFilter:Be,magFilter:Be,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};function kS(i,t){i.onBeforeCompile=e=>{e.uniforms.sangMax={value:t},e.vertexShader=`attribute vec4 color_1;
varying vec3 vSang;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSang = color_1.rgb;`),e.fragmentShader=`uniform float sangMax;
varying vec3 vSang;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        #ifdef USE_COLOR_ALPHA
          float keVan = vColor.a, rongVan = max( fwidth( keVan ), 1e-4 );
          diffuseColor.rgb *= 1.0 - 0.8 * clamp( ( max( 0.035, rongVan ) - keVan ) / rongVan, 0.0, 1.0 ) * min( 1.0, 0.035 / rongVan );
        #endif`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
  #if defined( RE_IndirectDiffuse )
    irradiance = vSang * vSang * sangMax * PI;
  #endif`).replace("#include <lights_fragment_end>",`float sangTai = clamp( dot( vSang * vSang * sangMax, vec3( 0.6 ) ), 0.0, 1.0 );
  radiance *= mix( 0.25, 1.0, sangTai );
#include <lights_fragment_end>`).replace("#include <opaque_fragment>",`outgoingLight = max( mix( vec3( dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) ), outgoingLight, 1.28 ), 0.0 );
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"sang-nuong"}var CS=[[/^den_den_tran/,16774368,2.5],[/^den_led_do/,16722452,2],[/^den_led_trang/,16054527,1.6],[/^den_led_vang/,16756768,1.8],[/^den_led_luc/,2162544,.9],[/^den_den_long_do/,16726552,1.6],[/^den_nen/,16751168,3],[/^den_kinh_mo/,14675711,.5],[/^den_(than|lua)/,16734740,3]];function IS(i){let t=new bn({transparent:!0,depthWrite:!1,side:pn,blending:vo,uniforms:{map:{value:i},t:{value:0}},vertexShader:"varying vec2 vU; varying vec3 vP; void main() { vU = uv; vec4 p = modelMatrix * vec4( position, 1.0 ); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`uniform sampler2D map; uniform float t; varying vec2 vU; varying vec3 vP;
      void main() { float k = floor( vP.x * 0.2 + 7.0 ) * 1.7 + floor( vP.z * 0.2 + 7.0 ) * 2.9, cao = 1.0 - vU.y; vec2 u = vU;
        u.x += cao * cao * ( 0.10 * sin( t * 7.0 + k + cao * 5.0 ) + 0.05 * sin( t * 13.0 + k * 2.0 + cao * 11.0 ) );
        u.y = 1.0 - cao * ( 1.06 + 0.10 * sin( t * 9.0 + k ) + 0.06 * sin( t * 17.0 + k * 3.0 ) );
        vec4 c = u.y < 0.0 || u.x < 0.0 || u.x > 1.0 ? vec4( 0.0 ) : texture2D( map, u );
        gl_FragColor = vec4( c.rgb * c.a * 0.75, 1.0 );
        #include <colorspace_fragment>
      }`});return t.name="lua_chay",t.map=i,t}function PS({hop:i,so:t=800,mau:e=[1,1,1],co:n=.03,roi:s=.7,gio:r=.35}){let[a,o,c,h,l,d]=i,u=new Float32Array(t*3),f=new Te;for(let m=0;m<t;m++)u[m*3]=Math.random(),u[m*3+1]=Math.random(),u[m*3+2]=Math.random();f.setAttribute("position",new ze(u,3));let p=new bn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},a:{value:new I(a,o,c)},b:{value:new I(h-a,l-o,d-c)},mau:{value:new Rt(...e)},co:{value:n},cao:{value:720},roi:{value:s},gio:{value:r}},vertexShader:`uniform float t, co, cao, roi, gio; uniform vec3 a, b; varying float mo;
      void main() { float k = fract( position.x * 91.7 + position.z * 37.3 ); vec3 p = position;
        p.y = fract( p.y - t * roi * ( 0.7 + 0.6 * k ) / b.y ); mo = smoothstep( 0.0, 0.08, p.y ) * smoothstep( 1.0, 0.9, p.y );
        p.x = fract( p.x + t * gio / b.x + 0.35 / b.x * sin( t * ( 0.6 + k ) + k * 40.0 ) ); p.z = fract( p.z + 0.3 / b.z * cos( t * ( 0.5 + k ) + k * 70.0 ) );
        vec4 q = viewMatrix * vec4( a + p * b, 1.0 ); gl_Position = projectionMatrix * q; gl_PointSize = clamp( co * ( 0.6 + 0.8 * k ) * projectionMatrix[1][1] * cao * 0.5 / max( -q.z, 0.1 ), 1.0, 40.0 ); }`,fragmentShader:`uniform vec3 mau; varying float mo; void main() { float d = length( gl_PointCoord - 0.5 ) * 2.0; gl_FragColor = vec4( mau, mo * ( 1.0 - smoothstep( 0.35, 1.0, d ) ) * 0.9 );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),v=new $i(f,p);return v.name="hat_roi",v.frustumCulled=!1,v.onBeforeRender=m=>{p.uniforms.t.value=performance.now()/1e3,p.uniforms.cao.value=m.domElement.height},v}async function Jm(i,t,e,n,{bong:s=2048,tai:r}={}){let[a,o,c]=await Promise.all([fetch(`${e}/${n}.json`).then(y=>{if(!y.ok)throw new Error(`Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c c\u1EA3nh ${n}`);return y.json()}),new $h().loadAsync(`${e}/${n}.glb`,y=>r?.(y.lengthComputable?y.loaded/y.total:1-Math.exp(-y.loaded/8e6))),new jh().loadAsync(`${e}/${n}.hdr`)]),h=o.scene,l={env:i.environment,k:i.environmentIntensity,nen:i.background,fog:i.fog,phoi:t.toneMappingExposure,tm:t.toneMapping},d=t.capabilities.getMaxAnisotropy(),u=new Set;h.traverse(y=>{if(!y.isMesh)return;let _=y.material,b=/^(giay|den)_/.test(_.name);if(y.receiveShadow=!b,y.castShadow=!_.name.startsWith("den_")&&!/^(vach|go_san|go_deck|soi|reu|khe_san|ke_mau|troi_|tuyet|co_|la_thong|toi_xa)/.test(_.name),_.name.startsWith("den_lua")){y.material=_.userData.lua??=IS(_.map),y.castShadow=!1,y.onBeforeRender=()=>{y.material.uniforms.t.value=performance.now()/1e3};return}if(_.name.startsWith("troi_")){y.material=_.userData.troi??=new fn({map:_.map,fog:!1,side:pn,name:_.name}),y.material.color.setScalar(a.sang_troi??1),y.castShadow=y.receiveShadow=!1,y.frustumCulled=!1;return}if(u.has(_))return;u.add(_);let E=a.mau_phu?.[_.name.replace(/_g$/,"")];E&&_.color.setRGB(...E);for(let T of[_.map,_.normalMap,_.roughnessMap])T&&(T.anisotropy=d);if((_.transparent||_.alphaTest)&&(_.transparent=!1,_.depthWrite=!0,_.alphaTest=.45,_.side=pn),_.name.startsWith("den_")){let T=CS.find(([x])=>x.test(_.name));_.emissive.set(T?.[1]??16756832),_.emissiveIntensity=T?.[2]??1.6,_.emissiveMap=_.map}else _.name.startsWith("giay_")&&(_.emissive.setRGB(...a.mau_giay??[1,.871,.687]),_.emissiveIntensity=a.giay??2.2,_.emissiveMap=_.map);a.bong_san!=null&&/^(go_san|go_deck)/.test(_.name)&&(_.roughness=a.bong_san,_.roughnessMap=null),_.name.startsWith("ke_mau")&&(_.polygonOffset=!0,_.polygonOffsetFactor=-1),/^(muc|chu_)/.test(_.name)&&(_.polygonOffset=!0,_.polygonOffsetFactor=-4,_.polygonOffsetUnits=-4),_.name.startsWith("vach_")&&(_.emissive.setRGB(...a.mau_vach??[1,1,1]),_.emissiveIntensity=.16,_.polygonOffset=!0,_.polygonOffsetFactor=-2),y.geometry.attributes.color_1&&kS(_,a.sang_max)}),i.add(h);let f=a.hat_roi?PS(a.hat_roi):null;f&&i.add(f);let p=new Di(t);c.mapping=ar;let v=p.fromEquirectangular(c),m=v.texture;c.dispose(),p.dispose(),i.environment=m,i.environmentIntensity=1,i.background=new Rt(...a.nen??a.suong?.mau??[.02,.016,.012]),i.fog=a.suong?new Ga(new Rt(...a.suong.mau),a.suong.day):null,t.toneMapping=yo,t.toneMappingExposure=a.phoi_web??1.6;let g=null;if(a.mat_troi){let y=a.mat_troi,_=a.ban_kinh_bong??9;g=new On(new Rt(...y.mau),y.manh),g.position.fromArray(y.huong).multiplyScalar(30),g.castShadow=!0,g.shadow.mapSize.set(s,s),Object.assign(g.shadow.camera,{left:-_,right:_,top:_,bottom:-_,near:1,far:60}),g.shadow.bias=-4e-4,g.shadow.normalBias=.05,g.shadow.radius=3,i.add(g,g.target)}return{root:h,sun:g,info:a,go(){i.remove(h),f&&(i.remove(f),f.geometry.dispose(),f.material.dispose()),g&&(i.remove(g,g.target),g.dispose());let y=new Set;h.traverse(_=>{if(_.isMesh){_.geometry.dispose();for(let b of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"])_.material[b]&&y.add(_.material[b]);_.material.dispose()}}),y.forEach(_=>_.dispose()),v.dispose(),i.environment=l.env,i.environmentIntensity=l.k,i.background=l.nen,i.fog=l.fog,t.toneMappingExposure=l.phoi,t.toneMapping=l.tm}}}var ga=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new fi;t.deleteAttribute("uv");let e=new ke({side:Sn}),n=new ke,s=new tr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ys(t,n,6),o=new He;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new jt(t,ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new jt(t,ma(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let l=new jt(t,ma(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let d=new jt(t,ma(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new jt(t,ma(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new jt(t,ma(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ma(i){return new Js({color:0,emissive:16777215,emissiveIntensity:i})}function LS(i){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function jm(i,t,e,n,s){let r=document.createElement("canvas"),a=document.createElement("canvas");r.width=r.height=a.width=a.height=t;let o=r.getContext("2d"),c=a.getContext("2d"),h=LS(n),l=t/e;for(let d=0;d<e;d++){let u=-h()*t;for(;u<t;){let f=t*(.55+h()*.5),p=s[2]+(h()-.5)*9,v=s[0]+(h()-.5)*7;o.fillStyle=`hsl(${v} ${s[1]}% ${p}%)`,o.fillRect(d*l,u,l,f);let m=105+h()*40;c.fillStyle=`rgb(${m},${m},${m})`,c.fillRect(d*l,u,l,f);for(let g=0;g<46;g++){let y=d*l+h()*l,_=h()*.13,b=.4+h()*1.6;o.strokeStyle=h()<.75?`rgba(58,30,10,${_})`:`rgba(255,220,170,${_*.6})`,o.lineWidth=b,o.beginPath(),o.moveTo(y,u);let E=(h()-.5)*8,T=(h()-.5)*8;o.save(),o.beginPath(),o.rect(d*l,u,l,f),o.clip(),o.beginPath(),o.moveTo(y,u),o.bezierCurveTo(y+E,u+f*.33,y+T,u+f*.66,y+E*.4,u+f),o.stroke(),o.restore()}o.fillStyle="rgba(20,9,3,.75)",o.fillRect(d*l,u,l,1.6),c.fillStyle="#fff",c.fillRect(d*l,u,l,2),u+=f}o.fillStyle="rgba(20,9,3,.8)",o.fillRect(d*l,0,1.6,t),c.fillStyle="#fff",c.fillRect(d*l,0,2,t)}return[r,a].map((d,u)=>{let f=new bs(d);return f.wrapS=f.wrapT=Ti,f.anisotropy=i.capabilities.getMaxAnisotropy(),u===0&&(f.colorSpace=Ve),f})}function Qm(i,t){let e={environment:i.environment,environmentIntensity:i.environmentIntensity,background:i.background,fog:i.fog},n=[t.toneMapping,t.toneMappingExposure],s=new en;i.add(s),t.toneMapping=rr,t.toneMappingExposure=1.02;let r=new Di(t),a=new ga,o=r.fromScene(a,.04);r.dispose(),a.dispose(),i.environment=o.texture,i.environmentIntensity=.3,i.background=new Rt(1314828),i.fog=new Va(1774606,14,34);let[c,h]=jm(t,2048,16,77,[25,44,33]);for(let k of[c,h])k.repeat.set(9,9);let l=new jt(new Kn(18,18),new je({map:c,roughnessMap:h,bumpMap:h,bumpScale:-.6,roughness:.78,clearcoat:.28,clearcoatRoughness:.36,envMapIntensity:.9}));l.rotation.x=-Math.PI/2,l.material.userData.planks=!0,l.receiveShadow=!0,s.add(l);let d=new ke({color:15855074,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2}),u=(k,A,P,U,L=0)=>{let D=new jt(new Kn(P,U),d);D.rotation.set(-Math.PI/2,0,L),D.position.set(k,.002,A),D.receiveShadow=!0,s.add(D)};for(let k of[-1,1])u(0,5*k,10.08,.08),u(5*k,0,.08,10),u(0,1.4*k,.5,.05);u(0,0,.3,.05,Math.PI/4),u(0,0,.3,.05,-Math.PI/4);let[f,p]=jm(t,1024,8,5,[24,40,24]),v=new ke({color:4861724,roughness:.62}),m=new ke({map:f,roughnessMap:p,roughness:.8});m.userData.planks=!0;let g=new ke({color:7299146,roughness:.95}),y=new ke({color:14272676,emissive:16767392,emissiveIntensity:.26,roughness:1}),_=(k,A,P,U,L,D,O,V=0)=>{let B=new jt(new fi(k,A,P),O);return B.position.set(U,L,D),B.rotation.y=V,B.castShadow=B.receiveShadow=!0,s.add(B),B},b=9;for(let k=0;k<4;k++){let A=new en;A.rotation.y=k*Math.PI/2,s.add(A);let P=(L,D,O,V,B,Q,X,J=!0)=>{let ot=new jt(new fi(L,D,O),X);return ot.position.set(V,B,Q),ot.receiveShadow=!0,ot.castShadow=J,A.add(ot),ot};P(18,1,.1,0,.5,-b,m),P(18,.12,.16,0,1.05,-b+.02,v),P(18,.18,.2,0,3.05,-b+.02,v),P(18,1.7,.1,0,3.95,-b,g);for(let L=-4;L<=4;L++)P(.18,4.8,.22,L*2.25,2.4,-b+.04,v);let U=k!==2;for(let L=-4;L<4;L++){let D=L*2.25+1.125;if(P(2.07,1.9,.03,D,2.05,-b,U?y:m,!1),!!U){for(let O=1;O<6;O++)P(.022,1.9,.045,D-1.035+O*.345,2.05,-b+.02,v,!1);for(let O=1;O<5;O++)P(2.07,.022,.045,D,1.1+O*.38,-b+.02,v,!1);P(.05,1.9,.06,D,2.05,-b+.02,v,!1)}}}_(1.5,.05,.36,0,3.35,8.72,v),_(.9,.42,.24,0,3.6,8.74,new ke({color:12160860,roughness:.6})),_(1.05,.05,.36,0,3.84,8.74,v);let E=new ke({color:13081173,roughness:.5});for(let k of[.45,1.15])_(1.8,.05,.12,-4.2,k,8.8,v);for(let k=0;k<7;k++){let A=new jt(new _n(.012,.015,1.18,10),E);A.position.set(-4.95+k*.25,.78,8.72),A.rotation.x=.08,A.castShadow=!0,s.add(A)}for(let k=-3;k<=3;k++)_(18,.26,.2,0,4.75,k*2.6,v);let T=new jt(new Kn(18,18),new ke({color:3351066,roughness:1}));T.rotation.x=Math.PI/2,T.position.y=4.95,s.add(T),s.add(new fo(16770758,4861724,.55));let x=new On(16768174,3.1);x.position.set(-6.5,7.5,3.5),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),Object.assign(x.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),x.shadow.bias=-4e-4,x.shadow.normalBias=.035,x.shadow.radius=5,s.add(x,x.target);let S=new On(12374783,.9);return S.position.set(6,4,-6),s.add(S),{root:s,sun:x,follow(k,A){x.target.position.set(k,0,A),x.position.set(k-6.5,7.5,A+3.5)},go(){i.remove(s),x.dispose(),o.dispose();let k=new Set;s.traverse(A=>{A.isMesh&&(A.geometry.dispose(),k.add(A.material))});for(let A of k){for(let P of["map","roughnessMap","bumpMap"])A[P]?.dispose();A.dispose()}Object.assign(i,e),[t.toneMapping,t.toneMappingExposure]=n}}}var Ud={cao:{name:"Cao",px:8.3,dpr:2,shadow:2048,every:1,samples:4,height:900},vua:{name:"V\u1EEBa",px:2.1,dpr:1.25,shadow:1024,every:1,samples:4,height:720},thap:{name:"Th\u1EA5p",px:.95,dpr:.8,shadow:1024,every:2,samples:2,height:540},nhe:{name:"R\u1EA5t nh\u1EB9",px:.55,dpr:.65,shadow:512,every:2,samples:0,height:400,plain:!0}},ur=["cao","vua","thap","nhe"],rs=[{id:"tudong",name:"T\u1EF1 \u0111\u1ED9ng"},...ur.map(i=>({id:i,name:Ud[i].name}))],DS=1/48,NS=1/57,Qh=class{constructor({renderer:t,store:e,apply:n,calm:s,changed:r}){Object.assign(this,{renderer:t,store:e,apply:n,calm:s,changed:r,fps:60});let a=e.get("quality",{});this.choice=rs.some(o=>o.id===a.choice)?a.choice:"tudong",this.at=ur.includes(a.at)?a.at:this.guess(),this.ceiling=a.day>Date.now()/864e5-7?a.ceiling??0:0,this.moves=[],this.long=0,this.held=!1,this.clear()}guess(){let t=this.renderer.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));return/swiftshader|llvmpipe|software|basic render/i.test(n)?"nhe":navigator.hardwareConcurrency<=2?"thap":"vua"}get auto(){return this.choice==="tudong"}get id(){return this.auto?this.at:this.choice}get level(){return Ud[this.id]}ratio(t,e){let n=this.level;return Math.min(devicePixelRatio,n.dpr,Math.sqrt(n.px*1e6/(t*e)))}label(){return this.auto?`\u0110ang \u1EDF m\u1EE9c ${this.level.name.toLowerCase()}, ${Math.round(this.fps)} h\xECnh m\u1ED7i gi\xE2y`:`${Math.round(this.fps)} h\xECnh m\u1ED7i gi\xE2y`}set(t){this.choice=t,this.ceiling=0,this.moves=[],this.held=!1,this.save(),this.use()}save(){this.store.set("quality",{choice:this.choice,at:this.at,ceiling:this.ceiling,day:Date.now()/864e5})}use(){this.clear(),this.apply(this.level),this.changed?.()}clear(){this.sum=this.n=this.good=0,this.wait=1}tick(t){if(this.long=t>.25?this.long+1:0,t<=0||this.long&&this.long<4||(this.fps+=(1/t-this.fps)*.05,!this.auto||this.held)||(this.wait-=t)>0||(this.sum+=t,this.n++,this.sum<1.2))return;let e=this.sum/this.n,n=ur.indexOf(this.at);if(this.sum=this.n=0,e>DS){this.good=0;let s=r=>Math.abs(r-1/30)<.0012;if(this.moves.length>=2&&s(e)&&this.moves.every(r=>s(r.each))){this.at=this.moves[0].at,this.ceiling=0,this.held=!0,this.save(),this.use();return}if(n===ur.length-1||Ud[ur[n+1]].plain&&!this.calm())return;this.moves.push({at:this.at,each:e}),this.ceiling=n+1,this.at=ur[n+1],this.save(),this.use()}else{if(this.moves=[],e>NS||n<=this.ceiling||!this.calm()){this.good=0;return}++this.good>=4&&(this.at=ur[n-1],this.save(),this.use())}}},FS=`#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {`,Fd="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";{let i=te.lights_fragment_begin,t=i.indexOf(FS),e=i.indexOf(Fd,t);if(t<0||e<0)throw new Error("three.js \u0111\xE3 \u0111\u1ED5i ph\u1EA7n t\xEDnh n\u1EAFng, xem l\u1EA1i quality.js");let n="directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ]";te.lights_fragment_begin=i.slice(0,e)+`#if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 0
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( ${n} ) : 1.0;
		#endif
		#if NUM_DIR_LIGHT_SHADOWS != 2 || UNROLLED_LOOP_INDEX != 1
		${Fd}
		#endif`+i.slice(e+Fd.length)}var tl=class{constructor(t,e,n,s){Object.assign(this,{scene:t,stage:e,sun:e.sun,tick:0,every:1,at:new I,dir:e.sun.position.clone().normalize()}),this.casters=[],e.root.traverse(a=>{a.isMesh&&a.castShadow&&(a.layers.enable(1),this.casters.push(a))}),this.sun.shadow.camera.layers.set(1),this.sun.shadow.autoUpdate=!1;let r=this.twin=new On(16777215,0);r.castShadow=!0,r.shadow.radius=2.5,r.shadow.bias=-4e-4,r.shadow.normalBias=.03,Object.assign(r.shadow.camera,{near:1,far:26}),t.add(r,r.target),this.size(1024),this.follow(0,0,3.4),this.bake(n,s)}bake(t,e){for(let s of this.casters)s.castShadow=!0;this.sun.shadow.needsUpdate=!0;let n=new dn(1,1);t.setRenderTarget(n),t.render(this.scene,e),t.setRenderTarget(null),n.dispose();for(let s of this.casters)s.castShadow=!1}size(t){let e=this.twin.shadow;e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map?.dispose(),e.map=null)}follow(t,e,n){this.at.set(t,.9,e),this.twin.target.position.copy(this.at),this.twin.position.copy(this.dir).multiplyScalar(13).add(this.at);let s=this.twin.shadow.camera;Math.abs(s.right-n)>.05&&(s.left=s.bottom=-n,s.right=s.top=n,s.updateProjectionMatrix()),this.twin.shadow.autoUpdate=!1,this.twin.shadow.needsUpdate=this.tick++%this.every===0}go(){this.scene.remove(this.twin,this.twin.target),this.twin.dispose()}};var Is=[{id:"san1",name:"V\xF5 \u0111\u01B0\u1EDDng g\u1ED7 c\u1ED5",group:"trong",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:7.6},{id:"san3",name:"V\xF5 \u0111\u01B0\u1EDDng l\xE0ng m\xF9a \u0111\xF4ng",group:"trong",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:6.4,anime:{lit:[1,1.02,1.12],shade:[.74,.79,1.08],shine:[.62,.76,1,.45],sky:[.42,.56,.86],fire:[.45,.8,1.18],figLit:[.96,.98,1.03],figShade:[.52,.55,.86]}},{id:"san4",name:"Nh\xE0 th\u1EC3 ch\u1EA5t tr\u01B0\u1EDDng h\u1ECDc",group:"trong",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:7.6},{id:"san5",name:"\u0110\u1EA1i h\u1ED9i",group:"trong",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:7.6},{id:"san2",name:"S\xE0n g\u1ED7 gi\u1EEFa r\u1EEBng tuy\u1EBFt t\xF9ng",group:"ngoai",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:6.9},{id:"san6",name:"B\xE3i c\u1ECF th\xE0nh c\u1ED5",group:"ngoai",floor:"c\u1ECF",ranked:!1,ready:!0,roam:7.6},{id:"san7",name:"R\u1EEBng tr\xFAc",group:"ngoai",floor:"s\xE0n g\u1ED7",ranked:!0,ready:!0,roam:7.6},{id:"san8",name:"S\xE2n \u0111\xECnh l\xE0ng Vi\u1EC7t",group:"ngoai",floor:"g\u1EA1ch \u0111\u1ECF",ranked:!1,ready:!0,roam:7.6},{id:"san9",name:"S\xE2n tuy\u1EBFt \u0111\xEAm \u0111u\u1ED1c",group:"ngoai",floor:"tuy\u1EBFt n\u1EC7n",ranked:!1,ready:!0,roam:7.2,anime:{lit:[.68,.75,.94],shade:[.34,.42,.78],haze:[.16,.23,.44,.014],sky:[.13,.2,.42],fire:[.6,.85,1.75],figLit:[.94,.96,1.02],figShade:[.46,.5,.84]}}],US=[{id:"sanh",name:"S\u1EA3nh",roam:6.9},{id:"tap",name:"Ph\xF2ng t\u1EADp",roam:5.1},{id:"hoc",name:"Ph\xF2ng h\u1ECDc",roam:3.3},{id:"thaydo",name:"Ph\xF2ng thay \u0111\u1ED3",roam:3.3}].map(i=>({...i,ready:!0})),ii={id:"dojo",name:"S\xE0n t\u1EADp \u0111\u01A1n gi\u1EA3n",roam:7.6},OS=25,el=class{constructor({scene:t,renderer:e,camera:n,root:s="../canh",screen:r,only:a=null}){Object.assign(this,{scene:t,renderer:e,camera:n,root:s,screen:r,only:a,now:null,stage:null,shade:null,look:null,depth:null,shadow:1024,every:1,wanted:null,loading:!1,queue:Promise.resolve()})}get id(){return this.now?.id??null}use(t){return this.only&&(t=this.only),this.wanted=t,this.queue=this.queue.then(()=>t===this.wanted&&t!==this.id?this.load(t):this.id)}async load(t){let e=[...Is,...US].find(n=>n.id===t&&n.ready);if(this.drop(),e){this.loading=!0,this.screen.show(e.name);try{this.stage=await this.fetch(e),this.now=e,this.camera.updateMatrixWorld(),this.shadows(),this.stage.sun&&(this.shade=new tl(this.scene,this.stage,this.renderer,this.camera)),this.tune(this.shadow,this.every),this.look?.court(),await(this.look?.compile()??this.renderer.compileAsync(this.scene,this.camera))}catch(n){console.warn("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c s\xE2n",e.id,n),this.drop()}this.loading=!1}return this.now||(this.stage=Qm(this.scene,this.renderer),this.now=ii,this.shadows(),this.look?.court(),e&&this.screen.fail(e.name)),this.screen.hide(),this.id}shadows(){let t=this.depth=new Qr;this.stage.root.traverse(e=>{e.isMesh&&e.castShadow&&!(e.material.alphaTest>0)&&(e.customDepthMaterial=t)})}drop(){this.depth?.dispose(),this.depth=null,this.look?.strip(),this.shade?.go(),this.stage?.go(),this.shade=this.stage=this.now=null}tune(t,e){Object.assign(this,{shadow:t,every:e}),this.shade&&(this.shade.size(t),this.shade.every=e)}fetch(t){return new Promise((e,n)=>{let s,r=!1,a=()=>{clearTimeout(s),s=setTimeout(()=>{r=!0,n(new Error("m\u1EA1ng \u0111\u1EE9ng"))},OS*1e3)};a(),Jm(this.scene,this.renderer,this.root,t.id,{tai:o=>{a(),r||this.screen.progress(o)}}).then(o=>{clearTimeout(s),r?o.go():e(o)},o=>{clearTimeout(s),n(o)})})}follow(t,e){let n=(t.x+e.x)/2,s=(t.z+e.z)/2;this.stage?.follow?.(n,s),this.shade?.follow(n,s,Math.max(3.2,Math.hypot(t.x-e.x,t.z-e.z)/2+2))}hold(t){let e=this.now?.roam??7.6;t.x=Math.min(e,Math.max(-e,t.x)),t.z=Math.min(e,Math.max(-e,t.z))}blocked(t,e,n,s=this.camera){let r=s.position,a=new I(t,e,n).sub(r),o=a.length(),c=new xo(r,a.normalize(),0,o-.05).intersectObject(this.stage.root,!0)[0];return c?`${c.object.material.name||c.object.name} c\xE1ch ${c.distance.toFixed(2)} m`:null}};var BS=new ts(-1,1,1,-1,0,1),Od=class extends Te{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}},zS=new Od,nl=class{constructor(t){this._mesh=new jt(zS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Bd={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new st(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var as=[{id:"that",name:"T\u1EA3 th\u1EF1c"},{id:"anime",name:"Anime"}],HS="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",tg=(i,t)=>new bn({uniforms:i,vertexShader:HS,fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:gi}),No={key:{value:new I(.5,.7,.5)},lit:{value:new Rt(1,1,1)},shade:{value:new Rt(.6,.6,.85)}},GS=i=>{let t=new Rt;return t.setRGB((i>>16)/255,(i>>8&255)/255,(i&255)/255,cn),t};function eg(i,{gloss:t=0,side:e=ti,vertexColors:n=!1}={}){return new bn({side:e,vertexColors:n,toneMapped:!1,blending:gi,uniforms:{...No,base:{value:GS(i)},gloss:{value:t}},vertexShader:`varying vec3 vN, vV, vC;
      void main(){ vec4 p = modelViewMatrix * vec4( position, 1.0 ); vN = normalMatrix * normal; vV = -p.xyz;
        #ifdef USE_COLOR
          vC = color;
        #else
          vC = vec3( 1.0 );
        #endif
        gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 key, lit, shade, base; uniform float gloss; varying vec3 vN, vV, vC;
      void main(){
        vec3 n = normalize( vN ) * ( gl_FrontFacing ? 1.0 : -1.0 ), v = normalize( vV );
        vec3 sun = normalize( ( viewMatrix * vec4( key, 0.0 ) ).xyz );
        vec3 l = normalize( sun * vec3( 1.0, 1.0, 0.45 ) + vec3( 0.0, 0.35, 0.55 ) ); // h\u1ECDa s\u0129 xoay \u0111\xE8n m\u1ED9t ch\xFAt \u0111\u1EC3 m\u1EB7t kh\xF4ng bao gi\u1EDD t\u1ED1i h\u1EBFt
        float d = dot( n, l ), w = fwidth( d ) + 0.012;
        float k = smoothstep( 0.27 - w, 0.27 + w, d ), deep = 1.0 - smoothstep( -0.42 - w, -0.42 + w, d );
        vec3 c = base * step( 0.45, vC.r ) + base * vec3( 0.55, 0.42, 0.45 ) * ( 1.0 - step( 0.45, vC.r ) );
        vec3 dark = c * shade; dark *= 1.0 - 0.16 * deep;
        c = mix( dark, c * lit, k );
        float rim = smoothstep( 0.70, 0.74, 1.0 - max( dot( n, v ), 0.0 ) ) * step( 0.05, dot( n, sun ) );
        c = mix( c, min( c * 1.25 + 0.16, 1.0 ), rim * 0.8 );
        float h = dot( n, normalize( l + v ) ); c = mix( c, vec3( 1.0, 0.98, 0.93 ), gloss * smoothstep( 0.965, 0.972, h ) );
        gl_FragColor = vec4( c, 0.0 );
      }`})}var xa={litS:{value:new I},shadeS:{value:new I},haze:{value:new ge},shine:{value:new ge},fire:{value:new I},keyS:No.key},VS=/^(la_|co_hoi|duong_xi|rom|mai_rom|toi_xa|toi_kin)/,WS=/^(giay_|den_|muc|chu_|bang_|co_truong|khan)/,qS=/^(gach|ngoi|mai_ton)/,XS=/^(vo_[^g]|vo$|vo_g$|da_g$|da$|da_g|reu|dat|soi|tuyet|cay_|co_san)/,zd=/^(go_san|go_deck)/,KS=/^(soi|tuyet|co_san|reu|dat_co|da_nguoi|toc|ao_khan)/;function YS(i,t,e,n){let s=WS.test(i.name)?"hinh":VS.test(i.name)?"la":qS.test(i.name)?"khe":XS.test(i.name)?"hai":i.userData.planks?"van":"phang",r=n&&/^khe_san/.test(i.name),a=/^gach/.test(i.name),o=/^(la_co|co_san|co_hoi|reu)/.test(i.name),c=i.userData.planks||r||zd.test(i.name),h=/^go_/.test(i.name),l=/^(giay_|den_)/.test(i.name),d=i.userData.baked;r&&(s="phang");let u=new Js({map:r?n.map:i.map,color:r?n.color:i.color,vertexColors:i.vertexColors,alphaTest:i.alphaTest,side:i.side,polygonOffset:i.polygonOffset,polygonOffsetFactor:i.polygonOffsetFactor,polygonOffsetUnits:i.polygonOffsetUnits,toneMapped:!1,fog:!1});u.name=i.name;let f=l&&i.emissive?i.emissive:null;return u.onBeforeCompile=p=>{Object.assign(p.uniforms,xa,{num:{value:t+(s==="la"||l||KS.test(i.name)?.5:0)},sangMax:{value:e?.sang_max??1},glow:{value:f??new Rt(0,0,0)}}),d&&(p.vertexShader=`attribute vec4 color_1;
varying vec3 vSang;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSang = color_1.rgb;`)),p.vertexShader=`varying float vFar; varying vec3 vAt;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vFar = length( mvPosition.xyz ); vAt = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),p.fragmentShader=`uniform vec3 litS, shadeS, keyS, glow, fire; uniform vec4 haze, shine; uniform float num, sangMax; varying float vFar; varying vec3 vAt; ${d?"varying vec3 vSang;":""} float seam = 0.0;
      float lum( vec3 c ){ return dot( c, vec3( 0.299, 0.587, 0.114 ) ); }
`+p.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
          vec4 sharp = texture2D( map, vMapUv );
          vec3 local = ${s==="hinh"?"sharp.rgb":`textureLod( map, vMapUv, ${{la:"4.0",van:"4.0",khe:"12.0",hai:"12.0",phang:"12.0"}[s]} ).rgb`};
          ${s==="khe"||s==="van"?"seam = 1.0 - smoothstep( 0.42, 0.62, lum( texture2D( map, vMapUv, 1.0 ).rgb ) / max( lum( textureLod( map, vMapUv, 5.0 ).rgb ), 1e-3 ) );":""}
          ${s==="hai"?"float spot = lum( textureLod( map, vMapUv, 3.5 ).rgb ) / max( lum( local ), 1e-3 ), ws = max( fwidth( spot ) * 0.7, 0.02 ); local *= mix( 0.74, 1.0, smoothstep( 0.86 - ws, 0.86 + ws, spot ) );":""}
          diffuseColor *= vec4( local, sharp.a );
        #endif`).replace("#include <color_fragment>",`#include <color_fragment>
        #ifdef USE_COLOR_ALPHA
          float ke = vColor.a, rong = max( fwidth( ke ), 1e-4 );
          seam = max( seam, clamp( ( max( 0.030, rong ) - ke ) / rong, 0.0, 1.0 ) * min( 1.0, 0.05 / rong ) );
        #endif`).replace("#include <lights_lambert_fragment>",`#include <lights_lambert_fragment>
  material.diffuseColor = vec3( 1.0 );`).replace("#include <opaque_fragment>",`
        vec3 base = pow( max( diffuseColor.rgb, 0.0 ), vec3( 0.4545 ) );
        float v = lum( base ); base = max( mix( vec3( v ), base, ${c?"0.94":h?"0.98":a?"0.86":"1.22"} ), 0.0 ); base *= ( ${c?"0.34 + 0.80 * pow( v, 0.90 )":"0.14 + 0.94 * pow( v, 0.86 )"} ) / max( v, 0.02 );
        float lit = 0.0;
        #if NUM_DIR_LIGHTS > 0
          float nl = saturate( dot( normal, directionalLights[ 0 ].direction ) ), nz = ${o?"max( nl, 0.5 )":"nl"};
          float open = reflectedLight.directDiffuse.g / max( nl * directionalLights[ 0 ].color.g * RECIPROCAL_PI, 1e-4 );
          float w = clamp( fwidth( open ) * 0.75, 0.03, 0.45 ), wn = clamp( fwidth( nz ), 0.01, 0.2 );
          lit = smoothstep( 0.5 - w, 0.5 + w, open ) * smoothstep( 0.12 - wn, 0.12 + wn, nz );${o?" if ( nl < 0.02 ) lit = 1.0;":""}
        #endif
        vec3 up = inverseTransformDirection( normal, viewMatrix );
        float face = ${o?"1.0;":"up.y > 0.6 ? 1.0 : up.y < -0.6 ? 0.80 : ( dot( up.xz, keyS.xz ) > 0.0 ? 0.95 : 0.87 );"}
        ${a?"if ( up.y > 0.6 ) { vec2 g = abs( fract( vAt.xz / 0.3 ) - 0.5 ) * 0.3, gw = max( fwidth( vAt.xz ), 1e-4 ), e = clamp( ( max( vec2( 0.004 ), gw ) - ( 0.15 - g ) ) / gw, 0.0, 1.0 ) * min( vec2( 1.0 ), 0.010 / gw ); seam = max( e.x, e.y ); base *= 0.95 + 0.09 * fract( sin( dot( floor( vAt.xz / 0.3 + 0.0 ), vec2( 12.9, 78.2 ) ) ) * 437.5 ); }":""}
        vec3 dark = base * shadeS * face;
        ${d?`vec3 bake = vSang * vSang * sangMax; float bl = lum( bake );
        dark *= mix( fire.y, fire.z, smoothstep( 0.02, 0.7, bl ) ) * mix( vec3( 1.0 ), min( bake / max( bl, 1e-3 ), 1.8 ), fire.x * smoothstep( 0.0, 0.2, bl ) );`:""}
        vec3 c = mix( dark, base * litS + 0.035, lit );
        c = mix( c, c * vec3( 0.46, 0.36, 0.44 ), seam * ( 1.0 - smoothstep( 7.0, 22.0, vFar ) ) * 0.9 );
        ${l?"c = mix( vec3( 1.0, 0.985, 0.94 ), pow( max( glow, 0.0 ), vec3( 0.4545 ) ), 0.35 ) * mix( 0.62, 1.0, smoothstep( 0.30, 0.45, v ) );":""}
        ${r?"c *= mix( vec3( 0.52, 0.42, 0.48 ), vec3( 0.93 ), smoothstep( 2.5, 8.0, vFar ) );":""}
        ${c?"c = mix( c, shine.rgb, shine.w * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 ) );":""}
        c = mix( c, haze.rgb, 1.0 - exp( -haze.w * haze.w * vFar * vFar ) );
        gl_FragColor = vec4( min( c, 1.0 ), num );`).replace(/#include <(tonemapping_fragment|colorspace_fragment|fog_fragment|premultiplied_alpha_fragment|dithering_fragment)>/g,"")},u.customProgramCacheKey=()=>`phang-${s}-${l}-${!!d}-${c}-${h}-${!!r}-${a}-${o}`,u}function $S(i,t){let e=new fn({map:i.map,side:i.side,toneMapped:!1,fog:!1});return e.onBeforeCompile=n=>{n.uniforms.num={value:t+.5},n.fragmentShader=`uniform float num;
`+n.fragmentShader.replace("#include <map_fragment>","vec3 k = pow( textureLod( map, vMapUv, 2.0 ).rgb, vec3( 0.4545 ) ); float v = dot( k, vec3( 0.299, 0.587, 0.114 ) ); k = mix( vec3( v ), k, 1.3 );").replace("#include <opaque_fragment>","gl_FragColor = vec4( min( k * 1.08, 1.0 ), num );").replace(/#include <(tonemapping_fragment|colorspace_fragment|fog_fragment|premultiplied_alpha_fragment|dithering_fragment)>/g,"")},e.customProgramCacheKey=()=>"troi-phang",e}var ZS={trong:{lit:[1.12,1.07,.96],shade:[.93,.92,1],haze:[.93,.95,.98,0],shine:[.97,.98,1,.4],fire:[.18,.84,1.05],sky:[.7,.86,.98]},ngoai:{lit:[1.1,1.06,.95],shade:[.66,.68,.96],haze:[.8,.92,.95,.018],shine:[.8,.92,1,.18],fire:[.18,.84,1.05],sky:[.74,.9,.98]}};function sl(){let i=new jt(new ja(1,28),new fn({color:1708080,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1,fog:!1,blending:ia,blendSrc:ir,blendDst:sr,blendSrcAlpha:sa,blendDstAlpha:ra}));return i.rotation.x=-Math.PI/2,i.renderOrder=1,i.visible=!1,i}var JS=`uniform sampler2D tFrom; uniform vec2 dir; uniform float cut;
void main(){
  vec3 c = vec3( 0.0 ); float n = 0.0;
  for ( int i = -7; i <= 7; i ++ ) { float w = exp( -float( i * i ) / 18.0 ); c += max( texture2D( tFrom, vUv + dir * float( i ) ).rgb - cut, 0.0 ) * w; n += w; }
  gl_FragColor = vec4( c / n / ( 1.0 - cut ), 1.0 );
}`,jS=`uniform sampler2D tScene, tDepth, tGlow; uniform vec2 px; uniform float near, far, burst, seed, aspect;
float D( vec2 o ){ return texture2D( tDepth, vUv + o * px ).x; }
float N( vec2 o ){ return texture2D( tScene, vUv + o * px ).a; }
float Z( float d ){ return near * far / ( far - d * ( far - near ) ); }
float hash( float x ){ return fract( sin( x * 91.345 + seed * 7.13 ) * 47453.5453 ); }
float other( float a, float b ){ return step( 0.75, abs( a - b ) ) * step( abs( fract( a ) - 0.5 ), 0.5 ); }
float plain( float a ){ return 1.0 - step( abs( fract( a ) - 0.5 ), 0.2 ); }
void main(){
  vec4 s = texture2D( tScene, vUv );
  vec3 c = clamp( s.rgb, 0.0, 1.0 );
  // \u0110\u1ED9 s\xE2u tr\xEAn m\u1ED9t m\u1EB7t ph\u1EB3ng thay \u0111\u1ED5i \u0111\u1EC1u, ch\u1ED7 n\xE0o g\xE3y l\xE0 c\xF3 m\xE9p. Xa th\xEC n\xE9t m\u1EA3nh l\u1EA1i. Ch\u1EC9 k\u1EBB ph\xEDa xa c\u1EE7a m\xE9p, n\xEAn thanh shinai m\u1EA3nh v\u1EABn gi\u1EEF tr\u1ECDn m\xE0u tre.
  float d = D( vec2( 0.0 ) ), near0 = min( min( D( vec2( 2.0, 0.0 ) ), D( vec2( -2.0, 0.0 ) ) ), min( D( vec2( 0.0, 2.0 ) ), D( vec2( 0.0, -2.0 ) ) ) );
  float zn = Z( min( d, near0 ) ), z = Z( d ), m = z * z * ( far - near ) / ( near * far );
  float r = clamp( 8.0 / zn, 0.85, 2.3 ), t = r * 0.7071;
  float bend = max( 0.0, 2.0 * d - min( min( D( vec2( r, 0.0 ) ) + D( vec2( -r, 0.0 ) ), D( vec2( 0.0, r ) ) + D( vec2( 0.0, -r ) ) ), min( D( vec2( t, t ) ) + D( vec2( -t, -t ) ), D( vec2( t, -t ) ) + D( vec2( -t, t ) ) ) ) );
  float who = 1.0 - min( 1.0, min( s.a, min( min( N( vec2( r, 0.0 ) ), N( vec2( -r, 0.0 ) ) ), min( N( vec2( 0.0, r ) ), N( vec2( 0.0, -r ) ) ) ) ) );
  float ink = smoothstep( 0.022, 0.05, bend * m ) * who;
  // N\xE9t m\u1EA3nh c\u1EE7a s\xE2n: m\u1ED9t \u0111i\u1EC3m \u1EA3nh, \u1EDF m\xE9p v\u1EADt v\xE0 \u1EDF ch\u1ED7 hai ch\u1EA5t li\u1EC7u g\u1EB7p nhau.
  float e = 0.8, a1 = N( vec2( e, 0.0 ) ), a2 = N( vec2( -e, 0.0 ) ), a3 = N( vec2( 0.0, e ) ), a4 = N( vec2( 0.0, -e ) );
  float ok = plain( s.a ) * plain( a1 ) * plain( a2 ) * plain( a3 ) * plain( a4 ) * ( 1.0 - who );
  float bend1 = max( 0.0, 2.0 * d - min( D( vec2( 1.0, 0.0 ) ) + D( vec2( -1.0, 0.0 ) ), D( vec2( 0.0, 1.0 ) ) + D( vec2( 0.0, -1.0 ) ) ) ) * m;
  float line = max( min( 1.0, 0.5 * ( other( s.a, a1 ) + other( s.a, a2 ) + other( s.a, a3 ) + other( s.a, a4 ) ) ) * ok, smoothstep( 0.05, 0.11, bend1 / ( 1.0 + zn * 0.15 ) ) * ok );
  c = mix( c, c * vec3( 0.40, 0.31, 0.40 ), line * 0.85 * ( 1.0 - 0.8 * smoothstep( 7.0, 20.0, zn ) ) );
  c = mix( c, vec3( 0.075, 0.05, 0.10 ), ink * 0.96 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - texture2D( tGlow, vUv ).rgb * 0.22 );
  // N\xE9t t\u1ED1c \u0111\u1ED9 d\u1ED3n v\xE0o gi\u1EEFa m\xE0n h\xECnh, ch\u1EC9 \u1EDF ngo\xE0i r\xECa \u0111\u1EC3 kh\xF4ng che shinai
  if ( burst > 0.0 ) {
    vec2 m = ( vUv - 0.5 ) * vec2( aspect, 1.0 ); float ang = atan( m.y, m.x ) * 28.0, id = floor( ang ), far0 = length( m );
    float on = step( 0.42, hash( id ) ) * smoothstep( 0.5, 0.1, abs( fract( ang ) - 0.5 ) / ( 0.35 + hash( id + 3.0 ) ) );
    c = mix( c, vec3( 1.0, 0.99, 0.96 ), on * smoothstep( 0.52 + 0.22 * hash( id + 9.0 ), 0.95, far0 ) * burst * 0.8 );
  }
  gl_FragColor = vec4( c, 1.0 );
}`,il=class{constructor({renderer:t,scene:e,camera:n,figures:s,courts:r}){Object.assign(this,{renderer:t,scene:e,camera:n,figures:s,courts:r,id:"that",rt:null,burst:0,samples:4,height:720,size:new st}),this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),r.look=this}get on(){return this.id==="anime"}async set(t){this.id=t==="anime"&&this.able?"anime":"that",this.on&&!this.rt&&this.build(),!this.on&&this.rt&&this.drop();for(let e of this.figures)e.cel(this.on);return this.court(),await this.compile(),this.id}court(){let{stage:t,shade:e}=this.courts;if(this.burst=0,this.strip(),e&&(e.twin.shadow.radius=this.on?1:2.5),!t||(t.sun&&(t.sun.shadow.radius=this.on?1.2:3,No.key.value.copy(t.sun.position).sub(t.sun.target.position).normalize()),!this.on))return;let n=!!t.info?.suong,s={...ZS[n?"ngoai":"trong"],...this.courts.now?.anime};xa.litS.value.set(...s.lit),xa.shadeS.value.set(...s.shade),xa.haze.value.set(...s.haze),xa.shine.value.set(...s.shine),xa.fire.value.set(...s.fire),No.lit.value.setRGB(...s.figLit??[1.03,1,.95]),No.shade.value.setRGB(...s.figShade??[.62,.6,.82]),this.real={background:this.scene.background,meshes:[]},this.scene.background=new Rt().setRGB(...s.sky,cn);let r=null;t.root.traverse(c=>{c.isMesh&&zd.test(c.material.name??"")&&(r??=c.material)});let a=c=>zd.test(c)||/^(khe_san|vach|ke_mau|gach)/.test(c),o=this.made=new Map;t.root.traverse(c=>{let h=c.material;if(!(!c.isMesh||!h||Array.isArray(h)||h.isShaderMaterial&&!/^troi_/.test(h.name))){if(!o.has(h)){let l=a(h.name)?1:o.size+2;h.userData.baked=!!c.geometry.attributes.color_1,o.set(h,/^troi_/.test(h.name)?$S(h,l):YS(h,l,t.info,r))}this.real.meshes.push([c,h]),c.material=o.get(h)}})}strip(){if(this.real){for(let[t,e]of this.real.meshes)t.material=e;for(let t of this.made.values())t.dispose();this.scene.background?.isColor&&(this.scene.background=this.real.background),this.real=this.made=null}}compile(){this.renderer.setRenderTarget(this.on?this.rt:null);let t=this.renderer.compileAsync(this.scene,this.camera);return this.renderer.setRenderTarget(null),t}tune({samples:t,height:e}){let n=t!==this.samples;Object.assign(this,{samples:t,height:e}),this.rt&&n&&(this.drop(),this.build()),this.w=0}build(){let t=new di(4,4,Yn);this.rt=new dn(4,4,{type:Mn,samples:this.samples,depthTexture:t});let e=()=>new dn(4,4,{depthBuffer:!1});[this.glowA,this.glowB]=[e(),e()],this.glow=tg({tFrom:{value:null},dir:{value:new st},cut:{value:0}},JS),this.final=tg({tScene:{value:this.rt.texture},tDepth:{value:t},tGlow:{value:this.glowB.texture},px:{value:new st},near:{value:.05},far:{value:200},burst:{value:0},seed:{value:0},aspect:{value:1}},jS),this.last=new dn(4,4,{depthBuffer:!1}),this.smooth=new bn({uniforms:{tDiffuse:{value:this.last.texture},resolution:{value:new st}},vertexShader:Bd.vertexShader,fragmentShader:Bd.fragmentShader,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:gi}),this.quad=new nl,this.w=0}drop(){this.rt.depthTexture.dispose();for(let t of[this.rt,this.glowA,this.glowB,this.last,this.glow,this.final,this.smooth])t.dispose();this.quad.dispose(),this.rt=null}hit(){this.on&&(this.burst=1,this.final.uniforms.seed.value=Math.random()*10)}render(t,e){let n=this.renderer,s=n.getPixelRatio();if(!this.on){e((h,l,d,u)=>{n.setViewport(h,l,d,u),n.setScissor(h,l,d,u)});return}n.getDrawingBufferSize(this.size);let{x:r,y:a}=this.size;if(this.w!==r||this.h!==a){this.w=r,this.h=a,this.rt.setSize(r,a);let h=Math.min(a,this.height),l=Math.max(90,Math.round(h/4)),d=Math.round(r*l/a);this.last.setSize(r,a),this.smooth.uniforms.resolution.value.set(1/r,1/a),this.glowA.setSize(d,l),this.glowB.setSize(d,l);let u=Math.max(.7,a/900);this.final.uniforms.px.value.set(u/r,u/a),this.final.uniforms.aspect.value=r/a}this.rt.viewport.set(0,0,r,a),this.rt.scissor.set(0,0,r,a),this.rt.scissorTest=!1,n.setRenderTarget(this.rt),e((h,l,d,u)=>{let f=[h,l,d,u].map(p=>Math.round(p*s));this.rt.viewport.set(...f),this.rt.scissor.set(...f),this.rt.scissorTest=!0,n.setRenderTarget(this.rt)});let o=(h,l)=>{this.quad.material=h,n.setRenderTarget(l),this.quad.render(n)},c=this.glow.uniforms;c.tFrom.value=this.rt.texture,c.cut.value=.9,c.dir.value.set(1.4/this.glowA.width,0),o(this.glow,this.glowA),c.tFrom.value=this.glowA.texture,c.cut.value=0,c.dir.value.set(0,1.4/this.glowA.height),o(this.glow,this.glowB),this.burst=Math.max(0,this.burst-t/.32),this.final.uniforms.burst.value=this.burst,o(this.final,this.last),o(this.smooth,null)}};var Ps=new I(0,1,0);function QS(i,t,{flat:e=1,bulge:n=0,rows:s=18,cols:r=28}={}){let a=[],c=new Te,h=[],l=[];for(let u=0;u<=6;u++){let f=u/6*Math.PI/2;a.push([0,-Math.cos(f)*i,Math.sin(f)*i])}for(let u=1;u<s;u++){let f=u/s;a.push([f,0,i+(t-i)*f+n*Math.sin(Math.PI*f)])}for(let u=0;u<=6;u++){let f=u/6*Math.PI/2;a.push([1,Math.sin(f)*t,Math.cos(f)*t])}let d=[];for(let[u,f,p]of a)for(let v=0;v<=r;v++){let m=v/r*Math.PI*2;h.push(Math.cos(m)*p,u,Math.sin(m)*p*e),d.push(f)}for(let u=0;u<a.length-1;u++)for(let f=0;f<r;f++){let p=u*(r+1)+f,v=p+r+1;l.push(p,v,p+1,v,v+1,p+1)}return c.setAttribute("position",new de(h,3)),c.setIndex(l),c.userData={caps:d},c}function tM(i,t){let e=i.attributes.position,n=i.userData.caps;for(let s=0;s<e.count;s++)e.setY(s,e.getY(s)*t+n[s]);return e.needsUpdate=!0,i.computeVertexNormals(),i}var eM=[["ShL","ElL",.052,.04,.3,{bulge:.004}],["ElL","HaL",.041,.027,.29,{bulge:.006}],["ShR","ElR",.052,.04,.3,{bulge:.004}],["ElR","HaR",.041,.027,.29,{bulge:.006}],["HipL","KnL",.086,.056,.43,{bulge:.006}],["KnL","AnL",.055,.036,.42,{bulge:.012}],["HipR","KnR",.086,.056,.43,{bulge:.006}],["KnR","AnR",.055,.036,.42,{bulge:.012}],["Neck","Head",.056,.052,.13,{}]];function nM(){let i=[[-.09,.1,.075],[-.05,.158,.112],[.02,.168,.118],[.12,.146,.104],[.22,.15,.106],[.33,.176,.118],[.42,.186,.112],[.475,.172,.092],[.515,.118,.072],[.545,.062,.056]],t=h=>new Ss(i.map(l=>new I(l[h],l[0],0))),e=t(1),n=t(2),s=40,r=40,a=[],o=[];for(let h=0;h<=s;h++){let l=e.getPoint(h/s),d=n.getPoint(h/s);for(let u=0;u<=r;u++){let f=u/r*Math.PI*2,p=2.4,v=Math.cos(f),m=Math.sin(f);a.push(Math.sign(v)*Math.abs(v)**(2/p)*l.x,l.y,Math.sign(m)*Math.abs(m)**(2/p)*d.x)}}for(let h=0;h<s;h++)for(let l=0;l<r;l++){let d=h*(r+1)+l,u=d+r+1;o.push(d,u,d+1,u,u+1,d+1)}let c=new Te;return c.setAttribute("position",new de(a,3)),c.setIndex(o),c.computeVertexNormals(),c}function iM(){let i=new pi(1,40,32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=ss.smoothstep(-s,.05,1);n*=.078*(1-.26*a);let o=r<0?1:0;r=r*.098*(1-.16*a)-.012*a-o*.006*Math.exp(-((s-.05)**2)*22)*Math.exp(-((n*40)**2))*3,t.setXYZ(e,n,s*.118,r)}return i.computeVertexNormals(),i}function ng(){let i=new Jr;i.moveTo(-.03,.045),i.bezierCurveTo(-.036,-.05,-.046,-.12,-.038,-.185),i.bezierCurveTo(-.02,-.215,.022,-.215,.034,-.178),i.bezierCurveTo(.04,-.1,.03,-.04,.03,.045),i.bezierCurveTo(.022,.075,-.022,.075,-.03,.045);let t=new oo(i,{depth:.03,bevelEnabled:!0,bevelSize:.01,bevelThickness:.012,bevelSegments:5,curveSegments:20});return t.rotateX(Math.PI/2),t}function sM(){let i=new en,t=new je({color:13081173,roughness:.42,clearcoat:.25,clearcoatRoughness:.5}),e=new ke({color:15327954,roughness:.82}),n=new je({color:2758416,roughness:.3,clearcoat:.6}),s=new ke({color:14266940,roughness:.6}),r=.3,a=1.135,o=60,c=48,h=[],l=[],d=[];for(let m=0;m<=o;m++){let g=m/o,y=r+(a-r)*g,_=.0142-.0035*g+.0012*Math.sin(Math.PI*Math.min(1,g*2.2)),b=Math.max(...[.16,.42,.66,.88].map(E=>Math.exp(-(((g-E)/.006)**2))));for(let E=0;E<=c;E++){let T=E/c*Math.PI*2,x=Math.abs(Math.sin(2*T))**.35,S=_*(.7+.3*x)+b*8e-4;h.push(Math.cos(T)*S,y,Math.sin(T)*S);let k=(.35+.65*x)*(1-.35*b)*(.92+.08*Math.sin(T*9+y*40));d.push(k,k*.98,k*.94)}}for(let m=0;m<o;m++)for(let g=0;g<c;g++){let y=m*(c+1)+g,_=y+c+1;l.push(y,_,y+1,_,_+1,y+1)}let u=new Te;u.setAttribute("position",new de(h,3)),u.setAttribute("color",new de(d,3)),u.setIndex(l),u.computeVertexNormals(),t.vertexColors=!0;let f=(m,g,y=0)=>{let _=new jt(m,g);return _.position.y=y,_.castShadow=!0,i.add(_),_};f(u,t),f(new _n(.0155,.015,.29,24),e,.145),f(new pi(.015,20,12),e,.002),f(new _n(.041,.041,.007,48),n,.297).geometry.translate(0,0,0),f(new _n(.0205,.0215,.012,32),e,.306),f(new _n(.0112,.0125,.05,20),e,1.15),f(new pi(.0112,20,12),e,1.174),f(new _n(.014,.0142,.016,20),e,.92);let v=f(new _n(.0013,.0013,.85,6),s,.72);return v.position.z=.0138,i}var va=class{constructor(t,{clay:e,ribbon:n,flat:s}){this.group=new en,t.add(this.group);let r=new je({color:e,roughness:.72,sheen:.35,sheenRoughness:.6,sheenColor:new Rt(16777215)}),a=new je({color:new Rt(e).multiplyScalar(.62),roughness:.6});this.ink=new Map([[r,s],[a,s]]);let o=(u,f=r)=>{let p=new jt(u,f);return p.castShadow=p.receiveShadow=!0,this.group.add(p),p};this.limbs=eM.map(([u,f,p,v,m,g])=>({a:fe[u],b:fe[f],len:m,m:o(tM(QS(p,v,g),m))})),this.balls=[["ShL",.056],["ShR",.056],["ElL",.0415],["ElR",.0415],["KnL",.0565],["KnR",.0565]].map(([u,f])=>({j:fe[u],m:o(new pi(f,24,18),a)})),this.torso=o(nM()),this.head=o(iM());let c=new pi(1,24,16);c.scale(.036,.046,.041),this.hands=[o(c),o(c)],this.feet=[o(ng()),o(ng())],this.feet[0].scale.x=-1,this.under=[sl(),sl(),sl()],this.group.add(...this.under);let h=new Kn(.045,.34,1,8);this.ribbon=new jt(h,new ke({color:n,roughness:.8,side:pn})),this.ribbon.castShadow=!0,this.group.add(this.ribbon),this.sword=sM(),this.grip=[this.sword.children[1],this.sword.children[2]],this.armsHidden=!1,this.group.add(this.sword),this.v=Array.from({length:hr},()=>new I);let l=14;this.trailN=l,this.trailGeo=new Te,this.trailGeo.setAttribute("position",new ze(new Float32Array(l*2*3),3)),this.trailGeo.setAttribute("color",new ze(new Float32Array(l*2*4),4));let d=[];for(let u=0;u<l-1;u++)d.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);this.trailGeo.setIndex(d),this.trail=new jt(this.trailGeo,new fn({vertexColors:!0,transparent:!0,depthWrite:!1,side:pn})),this.trail.frustumCulled=!1,t.add(this.trail),this.hist=[],this.thin=new I}cel(t){this.anime=t,this.trail.material.blending=t?ia:Ts,Object.assign(this.trail.material,{blendSrc:ir,blendDst:sr,blendSrcAlpha:sa,blendDstAlpha:ra});for(let e of this.under)e.visible=t;this.group.traverse(e=>{if(!e.isMesh||this.under.includes(e))return;e.userData.real??=e.material;let n=e.userData.real;t&&(n.userData.cel??=eg(this.ink.get(n)??n.color.getHex(),{gloss:n.clearcoat?1:0,side:n.side,vertexColors:n.vertexColors})),e.material=t?n.userData.cel:n})}update(t,e,n,s,r){let a=this.v;for(let y=0;y<hr;y++)a[y].fromArray(t,(e*hr+y)*3);let o=new Fn,c=new I,h=new Zt,l=new I,d=new I,u=new I;for(let y of this.limbs){c.subVectors(a[y.b],a[y.a]);let _=c.length();y.m.position.copy(a[y.a]),y.m.quaternion.setFromUnitVectors(Ps,c.multiplyScalar(1/_)),y.m.scale.set(1,_/y.len,1)}for(let y of this.balls)y.m.position.copy(a[y.j]);let f=(y,_,b)=>{d.copy(_).normalize(),u.copy(b).multiplyScalar(-1),l.crossVectors(d,u).normalize(),u.crossVectors(l,d),h.makeBasis(l,d,u),y.quaternion.setFromRotationMatrix(h)};if(c.subVectors(a[fe.Chest],a[fe.Pelvis]),this.torso.position.copy(a[fe.Pelvis]),f(this.torso,c,a[fe.Fwd]),this.head.position.copy(a[fe.Head]).addScaledVector(Ps,.012),f(this.head,Ps,a[fe.Fwd]),this.head.visible=!s,this.limbs[8].m.visible=!s,s&&r){let y=(E,T)=>{let x=new I().subVectors(T,E),S=Math.min(1,Math.max(0,new I().subVectors(r,E).dot(x)/x.lengthSq()));return r.distanceTo(new I().copy(E).addScaledVector(x,S))},_=Math.min(y(a[fe.ElL],a[fe.HaL]),y(a[fe.ElR],a[fe.HaR]));Math.max(a[fe.HaL].y,a[fe.HaR].y)>r.y-.05||_<.32?this.armsHidden=!0:_>.38&&(this.armsHidden=!1)}else this.armsHidden=!1;let p=!this.armsHidden;for(let y=0;y<4;y++)this.limbs[y].m.visible=p;for(let y=0;y<4;y++)this.balls[y].m.visible=p;for(let y of this.hands)y.visible=p;for(let y of this.grip)y.visible=p;this.ribbon.position.copy(a[fe.Pelvis]).addScaledVector(a[fe.Fwd],-.128).addScaledVector(Ps,.1),f(this.ribbon,Ps,a[fe.Fwd]);let v=new I().subVectors(a[fe.Tip],a[fe.Butt]).normalize();if([fe.HaL,fe.HaR].forEach((y,_)=>{this.hands[_].position.copy(a[y]),this.hands[_].quaternion.setFromUnitVectors(Ps,v)}),[["AnL","ToL"],["AnR","ToR"]].forEach(([y,_],b)=>{let E=this.feet[b];c.subVectors(a[fe[_]],a[fe[y]]);let T=Math.atan2(c.y,Math.hypot(c.x,c.z))+.2966;E.position.copy(a[fe[y]]).addScaledVector(Ps,-.045),E.quaternion.setFromAxisAngle(Ps,Math.atan2(-a[fe.Fwd].x,-a[fe.Fwd].z)).multiply(o.setFromAxisAngle(new I(1,0,0),T))}),this.anime){let[y,_,b]=this.under;[y,_].forEach((E,T)=>{let x=this.feet[T].position;E.position.set(x.x+a[fe.Fwd].x*.07,.006,x.z+a[fe.Fwd].z*.07),E.scale.setScalar(Math.max(.02,.17-Math.max(0,x.y-.03)*.5))}),b.position.set((y.position.x+_.position.x)/2,.005,(y.position.z+_.position.z)/2),b.scale.setScalar(.27)}this.sword.position.copy(a[fe.Butt]),d.copy(v),u.copy(a[fe.Edge]).multiplyScalar(-1),l.crossVectors(d,u).normalize(),u.crossVectors(l,d),this.sword.quaternion.setFromRotationMatrix(h.makeBasis(l,d,u)),this.hist.unshift([a[fe.Tip].clone(),new I().lerpVectors(a[fe.Tsuba],a[fe.Tip],.62),n?1:0]),this.hist.length>this.trailN&&this.hist.pop();let m=this.trailGeo.attributes.position,g=this.trailGeo.attributes.color;for(let y=0;y<this.trailN;y++){let _=this.hist[Math.min(y,this.hist.length-1)];this.anime&&this.thin.lerpVectors(_[0],_[1],.62*(1-y/(this.trailN-1)));let b=this.anime?this.thin:_[1];m.setXYZ(y*2,_[0].x,_[0].y,_[0].z),m.setXYZ(y*2+1,b.x,b.y,b.z);let E=_[2]*(this.anime?.62:.26*(1-y/(this.trailN-1)));g.setXYZW(y*2,1,.95,.85,E),g.setXYZW(y*2+1,1,.95,.85,E*(this.anime?1:.15))}m.needsUpdate=g.needsUpdate=!0}};var rl=192,Hd=6,rM="#e6cf9c";function ig(i,t=5.5,e=72){let n=new Ss(i.map(([c,h])=>new I(c,h,0)),!1,"centripetal"),s=44,r=[],a=[],o=[];for(let c=0;c<=s;c++){let h=n.getPoint(c/s),l=Math.max(h.x,1e-4);for(let d=0;d<=e;d++){let u=d/e*Math.PI*2,f=Math.cos(u),p=Math.sin(u),v=(Math.abs(f)**t+Math.abs(p)**t)**(-1/t);r.push(l*v*f,h.y,l*v*p),a.push(.5+l*v*f/2,.5-l*v*p/2)}}for(let c=0;c<s;c++)for(let h=0;h<e;h++){let l=c*(e+1)+h,d=l+e+1;o.push(l,d,l+1,d,d+1,l+1)}return aM(r,a,o)}function aM(i,t,e){let n=new Te;return n.setAttribute("position",new de(i,3)),n.setAttribute("uv",new de(t,2)),n.setIndex(e),n.computeVertexNormals(),n}function oM(i){let e=()=>{let d=document.createElement("canvas");return d.width=d.height=512,[d,d.getContext("2d")]},[n,s]=e(),[r,a]=e();s.fillStyle="#26262a",s.fillRect(0,0,512,512);let o=i.charCodeAt(0)*7919,c=()=>(o=o*48271%2147483647)/2147483647;for(let d=0;d<420;d++){s.strokeStyle=`rgba(${c()>.5?"225,222,214":"12,12,13"},${.03+c()*.09})`,s.lineWidth=.6+c()*1.3;let u=c()*512,f=c()*512,p=8+c()*70,v=-.5+c()*.5;s.beginPath(),s.moveTo(u,f),s.lineTo(u+Math.cos(v)*p,f+Math.sin(v)*p),s.stroke()}a.fillStyle="#000",a.fillRect(0,0,512,512);for(let[d,u]of[[s,rM],[a,"#fff"]]){d.font='400 270px "EB Garamond","Palatino Linotype","Book Antiqua",Palatino,"Noto Serif",serif',d.textAlign="center",d.textBaseline="alphabetic";let f=d.measureText(i),p=512/2+(f.actualBoundingBoxAscent-f.actualBoundingBoxDescent)/2;d.fillStyle=u,d.fillText(i,512/2,p)}let h=new bs(n),l=new bs(r);return h.colorSpace=Ve,h.anisotropy=l.anisotropy=8,{map:h,light:l}}var sg={};function rg(){let i=document.createElement("canvas"),t=new la({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.toneMapping=rr,t.toneMappingExposure=1.15;let e=new Ki,n=new Di(t);e.environment=n.fromScene(new ga,.03).texture,e.environmentIntensity=.55;let s=new On(16768174,3.2);s.position.set(-3,5,1.5);let r=new On(12374783,1.4);r.position.set(3,2.5,-3),e.add(s,r);let a=new We(31,1,.1,20),o=v=>{t.setSize(v,v,!1),t.render(e,a);let m=document.createElement("canvas");return m.width=m.height=v,m.getContext("2d").drawImage(i,0,0),m},c=new ke({metalness:.78,roughness:.5,emissive:16747038}),h=new ke({color:6244908,metalness:.95,roughness:.55}),l=new fn({color:0,toneMapped:!1}),d=new jt(ig([[.99,-.3],[1,0],[.985,.08],[.9,.46],[.865,.57],[.8,.625],[.7,.625],[.45,.6],[.2,.585],[0,.58]]),c),u=new jt(ig([[1.15,-.22],[1.19,-.1],[1.185,.02],[1.15,.07],[1.1,.07],[1.07,.03],[1.06,-.12]],6.5),h),f=new jt(new Kn(2.1,2.1).rotateX(-Math.PI/2),l);f.position.y=-.1;let p=new en;p.add(d,u,f),e.add(p),a.position.set(0,4.3,2.9),a.lookAt(0,.12,0);for(let v of"WASDQE"){let{map:m,light:g}=oM(v);c.map=m,c.bumpMap=g,c.bumpScale=-1.2,c.emissiveMap=g,c.needsUpdate=!0,sg[v]=Array.from({length:Hd},(y,_)=>{let b=_/(Hd-1);return d.position.y=-.34*b,c.emissiveIntensity=.05+1.5*b,l.color.setRGB(.85*b,.33*b,.06*b),o(rl)}),m.dispose(),g.dispose()}e.remove(p),e.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),n.dispose(),t.dispose(),t.forceContextLoss()}var cM=.1,Fo=class{constructor(t,e,n=!1){this.el=document.createElement("canvas"),this.el.width=this.el.height=rl,this.el.className="cap",this.el.dataset.key=t,e.append(this.el),this.cx=this.el.getContext("2d"),this.frames=sg[t],this.sticky=n,this.reset()}reset(){this.p=0,this.min=0,this.pop=0,this.shown=-1,this.paint()}paint(){let t=Math.round(this.p*(Hd-1));t!==this.shown&&(this.shown=t,this.cx.clearRect(0,0,rl,rl),this.cx.drawImage(this.frames[t],0,0)),this.el.style.opacity=(this.sticky?1:.35+.2*Math.min(1,this.p)).toFixed(2),this.el.classList.toggle("down",this.p>.5),this.el.style.transform=`scale(${(1-.04*this.p+.1*this.pop).toFixed(3)})`}update(t,e,n){n&&(this.min=cM,this.p>.5&&(this.p=.3)),this.min-=t;let s=e||this.min>0;this.p+=((s?1:0)-this.p)*(1-Math.exp(-t*(s?48:22))),this.pop*=Math.exp(-t*11),this.paint()}},al=class{constructor(){let t=e=>document.querySelector(e);this.box=t("#inputs"),this.caps=Object.fromEntries([..."WASD"].map(e=>[e,new Fo(e,t("#keys"))])),this.q=new Fo("Q",t("#cap-q"),!0),this.e=new Fo("E",t("#cap-e"),!0),this.reset()}reset(){for(let t of[...Object.values(this.caps),this.q,this.e])t.reset()}double(t){let e=this.caps[" WASD"[t]];e&&(e.pop=1)}update(t,e){let n=r=>(e.held&r)!==0,s=r=>(e.pressed&r)!==0;for(let r of"WASD")this.caps[r].update(t,n(wn["Key"+r]),s(wn["Key"+r]));this.q.update(t,n(wn.KeyQ),s(wn.KeyQ)),this.e.update(t,n(wn.KeyE),s(wn.KeyE))}};var Qe,Uo,cl;function Gd(){if(!Qe){Qe=new AudioContext,Uo=Qe.createDynamicsCompressor();let i=Qe.createGain();i.gain.value=.7,Uo.connect(i),i.connect(Qe.destination),cl=Qe.createBuffer(1,Qe.sampleRate,Qe.sampleRate);let t=cl.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Qe.resume()}function os(i,t,e,n,s="bandpass",r=0){let a=Qe.currentTime+r,o=Qe.createBufferSource(),c=Qe.createBiquadFilter(),h=Qe.createGain();o.buffer=cl,c.type=s,c.frequency.value=i,c.Q.value=t,h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(c).connect(h).connect(Uo),o.start(a,Math.random()*.5),o.stop(a+n)}function ol(i,t,e,n,s="sine"){let r=Qe.currentTime,a=Qe.createOscillator(),o=Qe.createGain();a.type=s,a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(t,r+n),o.gain.setValueAtTime(e,r),o.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(Uo),a.start(r),a.stop(r+n)}var dr=i=>(...t)=>{Qe&&Qe.state==="running"&&i(...t)},tn={clash:dr((i=1)=>{os(2300,5,1.5*i,.07),os(3700,9,.9*i,.05),os(980,7,.8*i,.09)}),hit:dr(i=>{os(1500,3,1.7,.09),os(620,4,1.3,.12),i&&os(2900,7,1,.06),ol(190,90,.5,.12)}),stamp:dr(()=>{ol(105,44,1.1,.2),os(230,1.4,.9,.1),os(1200,1,.12,.03)}),step:dr(()=>os(420,.8,.05,.06)),swish:dr(()=>{let i=Qe.currentTime,t=Qe.createBufferSource(),e=Qe.createBiquadFilter(),n=Qe.createGain();t.buffer=cl,e.type="bandpass",e.Q.value=1.2,e.frequency.setValueAtTime(500,i),e.frequency.exponentialRampToValueAtTime(2400,i+.16),n.gain.setValueAtTime(1e-4,i),n.gain.exponentialRampToValueAtTime(.22,i+.11),n.gain.exponentialRampToValueAtTime(1e-4,i+.22),t.connect(e).connect(n).connect(Uo),t.start(i),t.stop(i+.24)}),lock:dr(()=>ol(140,110,.25,.09,"triangle")),whistle:dr(()=>{ol(520,500,.12,.5,"triangle")})};var hl=i=>document.querySelector(i),hM=["","Ippon th\u1EE9 nh\u1EA5t","Ippon th\u1EE9 hai"];var ll=class{constructor(t,{name:e,lack:n,cut:s}){Object.assign(this,{core:t,name:e,lack:n,cut:s,on:!1,shots:[],n:0,t:0,rel:0})}open(t){this.shots=[];for(let e of this.core.reel(4)){let n=e.technique>0?1.75:1.25,s=e.line===1;this.shots.push({m:e,shot:this.shots.length%2?0:1,lead:n,slow:!1,until:e.kind===0?.7:.85}),e.kind===0&&this.shots.push({m:e,shot:s?e.count===2?3:2:4,lead:.42,slow:!0,until:.52})}return this.who=t,this.shots.length?(this.on=!0,this.n=-1,this.held=.5,document.body.classList.add("reel"),this.next(),!0):!1}next(){if(++this.n>=this.shots.length){this.close();return}let t=this.shots[this.n],e=t.m;this.t=0,this.rel=-t.lead,this.core.reelOpen(e.i,t.shot,t.lead),this.cut();let n=Math.floor(e.clock/60),s=String(Math.floor(e.clock%60)).padStart(2,"0");hl("#reel-name").textContent=this.name(e);let r=e.kind===0?hM[e.count]:e.kind===3?"Hai b\xEAn c\xF9ng tr\xFAng, kh\xF4ng ai \u0111\u01B0\u1EE3c \u0111i\u1EC3m":`${e.kind===1?"Ph\u1EA3n \u0111\xF2n tr\xFAng":"Su\xFDt \u0111\u01B0\u1EE3c"}, ${this.lack(e.flags)}`;hl("#reel-what").textContent=`${this.who[e.who]}. ${r}. ${e.clock>.01?`C\xF2n ${n}:${s}`:"Encho"}`,hl("#reel").dataset.who=e.who?"white":"red"}step(t){let e=this.shots[this.n];this.t+=t,this.held-=t,this.rel=this.core.reelStep(t,e.slow?1:0);let n=(e.until-this.rel)/(e.slow?.45:1);hl("#reel-dip").style.opacity=Math.max(0,1-this.t/.16,1-n/.16).toFixed(2),this.rel>=e.until&&this.next()}skip(){this.on&&this.held<=0&&this.close()}close(){this.on=!1,document.body.classList.remove("reel"),this.core.reelClose(),this.cut(),this.done?.()}};function Oo(i,t){i.replaceChildren(...t.map(([e,n,s])=>{let r=document.createElement(s?"button":"div");for(let a of e.split(" ")){let o=document.createElement("kbd");o.textContent=a,r.append(o)}return r.append(n),s&&(r.onclick=s),r}))}var nn=i=>document.querySelector(i),cs=(i,t="",e="")=>{let n=document.createElement(i);return n.className=t,n.textContent=e,n},Vd=(i,t=1)=>i.toFixed(t).replace(".",","),lM=["","tr\xFAng gi\u1EEFa men","tr\xFAng c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7","tr\xFAng c\u1ED5 tay tr\xE1i c\u1EE7a \u0111\u1ED1i th\u1EE7","tr\xFAng dou b\xEAn ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7","tr\xFAng dou b\xEAn tr\xE1i c\u1EE7a \u0111\u1ED1i th\u1EE7","tr\xFAng h\u1ECDng"],Wd=[0,1,2,4],uM=.3,qd=1/60,ul=class{constructor(t,{name:e,cut:n}){Object.assign(this,{core:t,name:e,cut:n,on:!1,list:[],n:0,rel:0,play:!1,view:0});let s=nn("#rv-bar"),r=a=>{let o=s.getBoundingClientRect(),c=this.list[this.n];this.play=!1,this.seek(c.from+(c.to-c.from)*Math.min(1,Math.max(0,(a.clientX-o.left)/o.width)))};s.onpointerdown=a=>{s.setPointerCapture(a.pointerId),r(a),s.onpointermove=r},s.onpointerup=()=>{s.onpointermove=null}}five(t){let e=s=>(t.flags&s)!==0,n=Math.round(Math.abs(t.foot)*1e3);return[["\u0110\xFAng ch\u1ED7",e(Xe.Place),t.line===1&&t.side===1?"tr\xFAng men b\xEAn ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7":t.line===1&&t.side===2?"tr\xFAng men b\xEAn tr\xE1i c\u1EE7a \u0111\u1ED1i th\u1EE7":lM[t.line]],["\u0110\xFAng ph\u1EA7n ki\u1EBFm",e(Xe.Blade),`c\xE1ch m\u0169i ki\u1EBFm ${Math.round(Math.max(0,1-t.bladeAt)*88)} cm`],["\u0110\xFAng h\u01B0\u1EDBng l\u01B0\u1EE1i",e(Xe.Hasuji),Math.abs(t.aim)<.5?"kh\xF4ng l\u1EC7ch":`l\u1EC7ch ${Vd(Math.abs(t.aim),0)} \u0111\u1ED9`],["Kh\xED, ki\u1EBFm, th\xE2n c\xF9ng l\xFAc",e(Xe.KiKenTai),n<1?"ch\xE2n d\u1EADm \u0111\xFAng l\xFAc ch\u1EA1m":`ch\xE2n d\u1EADm ${t.foot>0?"sau":"tr\u01B0\u1EDBc"} ki\u1EBFm ${n} ms`],["Zanshin",e(Xe.Zanshin),t.broke>=0?`m\u1EA5t th\u1EBF sau ${Vd(t.broke)} gi\xE2y`:t.kind===0||e(Xe.Zanshin)?"gi\u1EEF tr\u1ECDn":"ch\u01B0a gi\u1EEF \u0111\u1EE7"]]}verdict(t){return t.kind===0?["V\xEC sao \u0111\xF2n n\xE0y \u0111\u01B0\u1EE3c t\xEDnh",t.count>1?"Ippon th\u1EE9 hai":"Ippon th\u1EE9 nh\u1EA5t"]:t.kind===3?["Hai b\xEAn c\xF9ng tr\xFAng","Tr\xFAng c\xF9ng l\xFAc, kh\xF4ng ai \u0111\u01B0\u1EE3c \u0111i\u1EC3m"]:["V\xEC sao \u0111\xF2n n\xE0y kh\xF4ng t\xEDnh",`Tr\xFAng nh\u01B0ng kh\xF4ng t\xEDnh: thi\u1EBFu ${this.five(t).filter(([,n])=>!n).map(([n])=>n.toLowerCase()).join(", ")}`]}open({title:t,sub:e,seconds:n,who:s,actions:r,list:a=null,don:o=!1,note:c=""}){this.held=.35,this.list=a??this.core.reel(),this.seconds=n,this.on=!0,this.who=s,this.don=o,this.saved=new Set,this.note=c,nn("#rv-title").textContent=t,nn("#rv-sub").textContent=e,nn("#rv-list").replaceChildren(...this.list.map((u,f)=>{let p=cs("button",u.who?"white":"red"),v=Math.max(0,n-u.clock);return p.append(cs("b","",`${this.name(u)}, ${u.clock>.01?`${Math.floor(v/60)}:${String(Math.floor(v%60)).padStart(2,"0")}`:"encho"}`),cs("span","",`${s[u.who]}. ${this.verdict(u)[1]}`)),p.onclick=()=>this.pick(f),p})),nn("#rv-none").hidden=this.list.length>0,nn("#rv-why").hidden=nn("#rv-time").hidden=nn("#rv-head").hidden=!this.list.length,this.actions=r;let l=this.list.length>0;this.paintHints(),Oo(nn("#rv-play"),l?[["Space","Ch\u1EA1y, d\u1EEBng",()=>this.key("Space")],["C","\u0110\u1ED5i g\xF3c",()=>this.key("KeyC")]]:[]),nn("#review").hidden=!1,document.body.classList.add("review");let d=this.list.findLastIndex(u=>u.kind===0);l&&this.pick(d>=0?d:0)}paintHints(){let t=this.list.length>0,e=this.list[this.n];Oo(nn("#rv-hints"),[...t?[["\u2190 \u2192","Tua t\u1EEBng khung"]]:[],...t&&!this.don&&this.actions.save?[["L",this.saved.has(e?.i)?"\u0110\xE3 l\u01B0u":"L\u01B0u v\xE0o Nh\u1EADt k\xFD",()=>this.key("KeyL")]]:[],...this.don?[]:[["R","\u0110\u1EA5u l\u1EA1i",this.actions.again]],["F",this.don?"V\u1EC1 Nh\u1EADt k\xFD":"V\u1EC1 m\xE0n h\xECnh ch\xEDnh",this.actions.quit]]),this.note&&(nn("#rv-sub").textContent=this.note)}pick(t){this.n=(t+this.list.length)%this.list.length;let e=this.list[this.n],[n]=this.verdict(e);[...nn("#rv-list").children].forEach((o,c)=>o.classList.toggle("on",c===this.n)),nn("#rv-list").children[this.n].scrollIntoView({block:"nearest"}),nn("#rv-why h2").textContent=n,nn("#rv-five").replaceChildren(...this.five(e).map(([o,c,h])=>{let l=cs("div",c?"":"lack");return l.append(cs("i","",c?"\u0111\u1EA1t":"thi\u1EBFu"),cs("b","",o),cs("span","",h)),l}));let s=e.broke>=0?e.broke:e.need,r=e.to-e.from,a=[[e.ready,e.technique?"\u0110\u1EE1":"Seme","calm"],[e.began,"Ra \u0111\xF2n","act"],[0,"Zanshin","zan"],[Math.min(s,e.to),e.broke>=0?"M\u1EA5t th\u1EBF":"V\u1EC1 th\u1EBF","rest"]];e.ready-e.from>.05&&a.unshift([e.from,"Th\u1EE7 th\u1EBF","rest"]),nn("#rv-bar").replaceChildren(...a.map(([o,c,h],l)=>{let d=a[l+1]?.[0]??e.to,u=cs("div",h+(d-o<r*.09?" slim":""));return u.style.left=`${(o-e.from)/r*100}%`,u.style.width=`calc(${(d-o)/r*100}% - 3px)`,u.append(cs("span","",c)),u}).filter(o=>parseFloat(o.style.width.slice(5))>0)),nn("#rv-hit").style.left=`${-e.from/r*100}%`,(!this.don||!this.note)&&this.core.reelOpen(e.i,Wd[this.view],-e.from),this.cut(),this.paintHints(),this.play=!0,this.seek(Math.max(e.from,e.began-.35))}seek(t){let e=this.list[this.n];this.rel=Math.min(e.to-.02,Math.max(e.from+.02,t)),this.core.reelSeek(this.rel,Wd[this.view]),nn("#rv-now").style.left=`${(this.rel-e.from)/(e.to-e.from)*100}%`,nn("#rv-now span").textContent=Math.abs(this.rel)<qd*.6?"Ch\u1EA1m":`${this.rel<0?"tr\u01B0\u1EDBc":"sau"} ch\u1EA1m ${Vd(Math.abs(this.rel),2)} gi\xE2y`}step(t){if(this.on&&(this.held-=t),!this.on||!this.list.length||!this.play)return;let e=this.list[this.n],n=this.rel+t*uM;n>=e.to-.03?(this.cut(),this.seek(Math.max(e.from,e.began-.35))):this.seek(n)}key(t,e=!1){if(!e&&this.held<=0){if(t==="KeyF"||t==="Escape")return this.actions.quit(),!0;if(t==="KeyR"&&!this.don)return this.actions.again(),!0}if(!this.list.length)return!1;if(t==="ArrowLeft"||t==="ArrowRight"||t==="KeyA"||t==="KeyD"){let n=t==="ArrowLeft"||t==="KeyA"?-1:1;return this.play=!1,this.cut(),this.seek((Math.round(this.rel/qd)+n)*qd),!0}if(e)return!1;if(t==="KeyW"||t==="ArrowUp")return this.pick(this.n-1),!0;if(t==="KeyS"||t==="ArrowDown")return this.pick(this.n+1),!0;if(t==="Space")return this.play=!this.play,!0;if(t==="KeyC")return this.view=(this.view+1)%Wd.length,this.seek(this.rel),!0;if(t==="KeyL"&&!this.don&&this.actions.save){let n=this.list[this.n];if(!this.saved.has(n.i)){let s=this.actions.save(n);s===!0?(this.saved.add(n.i),this.note=""):this.note=s||"",this.paintHints()}return!0}return!1}close(){this.on&&(this.on=!1,nn("#review").hidden=!0,document.body.classList.remove("review"),this.core.reelClose(),this.cut())}};var Xd={play:null};var Yd="kendo-nhat-ky";function Bo(){return{v:1,fighter:{name:"",sex:"nam",hair:0,hairColor:0,build:1,level:0},points:{total:0,single:0,team:0,study:0},single:{wins:0,losses:0,draws:0},team:{wins:0,losses:0,draws:0},streak:{current:0,best:0},records:{ippon:0,shutouts:0},study:{studyPoints:0,passed:{},diffPass:{easy:0,medium:0,hard:0},practiceAwarded:{},practiceCorrect:0,shinStreak:0,shinBest:0,advStreak90:0,advStreak95:0,shogo:{},danFail:null,rankAwarded:{}},badges:[],book:{page:1,read:[],marks:[]},techniques:{},practice:{reps:20,speed:.7,cue:!0,slow:!0,keys:!0},matches:[],moves:[],style:{strikes:{men:0,kote:0,dou:0,tsuki:0,hiki:0},ippon:{men:0,kote:0,dou:0,tsuki:0,hiki:0},guardTries:0,guardOk:0,guardPerfect:0,semeSeconds:0,semeCount:0,lack:{blade:0,hasuji:0,kikentai:0,zanshin:0}},owned:[],outfit:{keikogi:"keikogi-navy",hakama:"hakama-navy",men:"men-navy",kote:"kote-navy",do:"do-black",tare:"tare-navy"},outfits:[],shinai:"bamboo",settings:{}}}var Kd=i=>i!==null&&typeof i=="object"&&!Array.isArray(i);function ag(i,t){if(Array.isArray(i))return Array.isArray(t)?t:i;if(Kd(i)){if(!Kd(t))return i;let e={...i};for(let n of Object.keys(t))e[n]=n in i?ag(i[n],t[n]):t[n];return e}return i===null?t===void 0?null:t:typeof t!=typeof i||typeof i=="number"&&!Number.isFinite(t)?i:t}function og(i){let t=null;try{t=typeof i=="string"?JSON.parse(i):i}catch{t=null}if(!Kd(t))return Bo();let e=ag(Bo(),t);return e.v=1,e}var dl=["9 Kyu","8 Kyu","7 Kyu","6 Kyu","5 Kyu","4 Kyu","3 Kyu","2 Kyu","1 Kyu","1 Dan","2 Dan","3 Dan"];var dM=(i,t,e)=>i<t?t:i>e?e:i;function zo(i){let t=Math.max(0,i),e=dM(Math.floor(t/100),0,dl.length-1);return{index:e,name:dl[e],inTier:e>=dl.length-1?100:t-e*100,toNext:e>=dl.length-1?0:(e+1)*100-t,total:t}}function Ho({won:i,shutout:t,mine:e,opp:n}){if(i==null)return 0;let s=0;if(i){s+=25;let r=(n||0)-(e||0);r>0&&(s+=Math.min(15,r*5)),t&&(s+=5)}else{s-=15;let r=(e||0)-(n||0);r>0&&(s-=Math.min(15,r*5))}return s}var z=(i,t="",e="")=>{let n=document.createElement(i);return n.className=t,e&&(n.textContent=e),n},Ge=i=>`calc(${i} * var(--u))`;function Le(i,t,e,n){return i.style.left=Ge(t),i.style.top=Ge(e),n&&(i.style.width=Ge(n)),i}function Ls(i,t="",e=""){let n=z("header","man-head"),s=z("h2","",i);return t&&s.append(z("em","",t)),n.append(s),e&&n.append(z("p","man-sub",e)),n}function Zn(i){let t=z("div","hints man-hints");return Oo(t,i),t}var Fi=class{constructor(t,{x:e=96,y:n=220,w:s=640,gap:r=74,size:a=38}={}){this.rows=t,this.i=Math.max(0,t.findIndex(o=>!o.locked)),this.box=Le(z("nav","man-menu"),e,n,s),this.box.style.setProperty("--row-gap",Ge(r)),this.box.style.setProperty("--row-size",Ge(a)),this.els=t.map((o,c)=>{let h=z("div","man-row"+(o.locked?" locked":""));h.dataset.key=o.key??"";let l=z("div","man-line");return l.append(z("span","man-name",o.name)),o.value&&l.append(z("span","man-value","")),o.right&&l.append(z("span","man-right",o.right)),h.append(l),(o.sub||o.subFn)&&(h.classList.add("has-sub"),h.append(z("p","man-row-sub",o.sub??""))),h.onmouseenter=()=>this.focus(c),h.onclick=()=>{this.focus(c),this.confirm()},this.box.append(h),h}),this.paint()}focus(t){return typeof t=="string"&&(t=this.rows.findIndex(e=>e.key===t)),t<0||t>=this.rows.length?!1:(this.i=t,this.paint(),!0)}get row(){return this.rows[this.i]}paint(){this.els.forEach((t,e)=>{let n=this.rows[e],s=e===this.i;t.classList.toggle("on",s);let r=t.querySelector(".man-value");r&&(r.textContent=n.value?n.plainValue?n.value():`\u2039 ${n.value()} \u203A`:"");let a=t.querySelector(".man-right");a&&n.rightFn&&(a.textContent=n.rightFn());let o=t.querySelector(".man-row-sub");o&&n.subFn&&(o.textContent=n.subFn())})}move(t){let e=this.i;for(let n=0;n<this.rows.length&&(e=(e+t+this.rows.length)%this.rows.length,!!this.els[e].hidden);n++);this.focus(e)}confirm(){let t=this.row;t&&!t.locked&&t.action?.()}change(t){let e=this.row;e?.change&&!e.locked&&(e.change(t),this.paint())}key(t){return t.code==="KeyW"||t.code==="ArrowUp"?(this.move(-1),!0):t.code==="KeyS"||t.code==="ArrowDown"?(this.move(1),!0):t.code==="KeyA"||t.code==="ArrowLeft"?(this.change(-1),!0):t.code==="KeyD"||t.code==="ArrowRight"?(this.change(1),!0):(t.code==="KeyF"||t.code==="Enter")&&!t.repeat?(this.confirm(),!0):!1}};var $d={play:null},ya={Pelvis:[0,.95,0],Chest:[0,1.3,.01],Neck:[0,1.47,0],Head:[0,1.62,.02],ShL:[-.18,1.42,0],ElL:[-.24,1.15,-.02],HaL:[-.22,.93,.1],ShR:[.18,1.42,0],ElR:[.24,1.15,-.02],HaR:[.24,.89,.04],HipL:[-.09,.92,0],KnL:[-.1,.5,.02],AnL:[-.1,.08,-.02],ToL:[-.11,.03,.17],HipR:[.09,.92,0],KnR:[.1,.5,.02],AnR:[.1,.08,-.02],ToR:[.11,.03,.17],Butt:[-.22,1.07,.39],Tsuba:[-.22,.94,.12],Tip:[-.22,.55,-.67],Edge:[0,-.9,.44],Fwd:[0,0,1]},cg=new Set(["Edge","Fwd"]);function hg(i,t,e,n=0,s=0){let r=new Float32Array(hr*3),a=Math.sin(e),o=Math.cos(e),c=(u,[f,p,v])=>{let m=fe[u]*3;cg.has(u)?(r[m]=f*o-v*a,r[m+1]=p,r[m+2]=-f*a-v*o):(r[m]=i+f*o-v*a,r[m+1]=p,r[m+2]=t-f*a-v*o)},h=n/.62*Math.PI,l=n>0,d=l?Math.abs(Math.sin(h))*.01:Math.sin(s*1.6)*.004;for(let[u,f]of Object.entries(ya)){let p=[...f];cg.has(u)||(p[1]+=d),c(u,p)}if(l){for(let[p,v]of[["L",0],["R",Math.PI]]){let m=Math.sin(h+v),g=Math.max(0,Math.cos(h+v))*.05,y=[...ya["An"+p]];y[2]+=m*.31,y[1]+=g,c("An"+p,y);let _=[...ya["To"+p]];_[2]+=m*.31,_[1]+=g*.7,c("To"+p,_);let b=[...ya["Kn"+p]];b[2]+=m*.16+g*.6,c("Kn"+p,b)}let u=[...ya.HaR];u[2]+=Math.sin(h)*.14,c("HaR",u);let f=[...ya.ElR];f[2]+=Math.sin(h)*.07,c("ElR",f)}return r}var hn=(i,t,e,n,s,r,a,o,c,h,l,d,u={})=>({id:i,name:t,kanji:e,group:n,line:s,counter:r,special:a,side:0,then:null,drag:o,foot:c,text:d,page:h,demo:l,...u}),yi=[hn("men","Men","\u9762","\u0110\xF2n c\u01A1 b\u1EA3n",1,-1,0,"k\xE9o l\xEAn","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",11,"Men","Gi\u01A1 ki\u1EBFm qua \u0111\u1EA7u t\u1EDBi khi th\u1EA5y men \u0111\u1ED1i th\u1EE7 gi\u1EEFa hai tay, d\u1EADm b\u01B0\u1EDBc v\xE0 ch\xE9m th\u1EB3ng xu\u1ED1ng gi\u1EEFa men trong m\u1ED9t nh\u1ECBp li\u1EC1n."),hn("migi-men","Migi-men","\u53F3\u9762","\u0110\xF2n c\u01A1 b\u1EA3n",1,-1,0,"k\xE9o l\xEAn","gi\u1EEF A, b\u01B0\u1EDBc ch\u1EBFch tr\xE1i",11,"Migi-men","B\u01B0\u1EDBc ch\u1EBFch tr\xE1i, gi\u01A1 th\u1EB3ng qua \u0111\u1EA7u, l\u1EADt c\u1ED5 tay tr\xEAn \u0111\u1EA7u r\u1ED3i ch\xE9m ch\xE9o xu\u1ED1ng men ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7. Tay tr\xE1i v\u1EABn \u1EDF gi\u1EEFa th\xE2n.",{side:1}),hn("hidari-men","Hidari-men","\u5DE6\u9762","\u0110\xF2n c\u01A1 b\u1EA3n",1,-1,0,"k\xE9o l\xEAn","gi\u1EEF D, b\u01B0\u1EDBc ch\u1EBFch ph\u1EA3i",11,"Hidari-men","B\u01B0\u1EDBc ch\u1EBFch ph\u1EA3i, l\u1EADt c\u1ED5 tay tr\xEAn \u0111\u1EA7u r\u1ED3i ch\xE9m ch\xE9o xu\u1ED1ng men tr\xE1i c\u1EE7a \u0111\u1ED1i th\u1EE7.",{side:2}),hn("kote","Kote","\u5C0F\u624B","\u0110\xF2n c\u01A1 b\u1EA3n",2,-1,0,"k\xE9o ch\xE9o tr\xE1i l\xEAn","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",13,"Kote","Gi\u01A1 v\u1EEBa \u0111\u1EE7 th\u1EA5y c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7 qua gi\u1EEFa hai tay, ch\xE9m th\u1EB3ng xu\u1ED1ng, tay tr\xE1i d\u1EEBng ngang r\u1ED1n."),hn("dou","Dou","\u80F4","\u0110\xF2n c\u01A1 b\u1EA3n",4,-1,0,"k\xE9o ngang tr\xE1i","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",15,"Dou","Gi\u01A1 nh\u01B0 men, l\u1EADt c\u1ED5 tay tr\xEAn \u0111\u1EA7u r\u1ED3i ch\xE9m ch\xE9o 45 \u0111\u1ED9 v\xE0o h\xF4ng ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7."),hn("hidari-dou","Hidari-dou","\u5DE6\u80F4","\u0110\xF2n c\u01A1 b\u1EA3n",5,-1,0,"k\xE9o ngang ph\u1EA3i","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",15,"Gyaku-dou","Gi\u01A1 nh\u01B0 men, l\u1EADt c\u1ED5 tay sang b\xEAn kia r\u1ED3i ch\xE9m ch\xE9o v\xE0o h\xF4ng tr\xE1i c\u1EE7a \u0111\u1ED1i th\u1EE7."),hn("tsuki","Tsuki","\u7A81\u304D","\u0110\xF2n c\u01A1 b\u1EA3n",6,-1,0,"k\xE9o xu\u1ED1ng","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",17,"Tsuki","Kh\xF4ng gi\u01A1 ki\u1EBFm. \u0110\u01B0a c\u1EA3 th\xE2n t\u1EDBi, m\u0169i ki\u1EBFm v\xE0o gi\u1EEFa h\u1ECDng, r\u1ED3i v\u1EC1 chudan ngay v\xE0 gi\u1EEF kho\u1EA3ng c\xE1ch."),hn("kote-men","Kote-men","\u5C0F\u624B\u9762","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",2,-1,0,"k\xE9o ch\xE9o tr\xE1i l\xEAn, r\u1ED3i k\xE9o l\xEAn","gi\u1EEF W c\u1EA3 hai \u0111\xF2n",19,null,"\u0110\xE1nh kote tr\u01B0\u1EDBc, b\u01B0\u1EDBc ti\u1EBFp v\xE0 \u0111\xE1nh men ngay, kh\xF4ng ng\u1EEBng gi\u1EEFa hai \u0111\xF2n.",{then:1}),hn("debana-men","Debana-men","\u51FA\u7AEF\u9762","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",1,-1,1,"k\xE9o l\xEAn, ngay khi h\u1ECD nh\xEDch","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",20,null,"\u0110\u1ED1i th\u1EE7 v\u1EEBa nh\xEDch l\xEAn \u0111\u1ECBnh \u0111\xE1nh th\xEC \u0111\xE1nh men tr\u01B0\u1EDBc, \u0111\xFAng l\xFAc \u0111\xF2n c\u1EE7a h\u1ECD m\u1EDBi b\u1EAFt \u0111\u1EA7u."),hn("debana-kote","Debana-kote","\u51FA\u7AEF\u5C0F\u624B","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",2,-1,1,"k\xE9o ch\xE9o tr\xE1i l\xEAn, ngay khi tay h\u1ECD nh\u1EA5c","gi\u1EEF W, d\u1EADm v\u1EC1 tr\u01B0\u1EDBc",20,null,"\u0110\u1ED1i th\u1EE7 v\u1EEBa nh\u1EA5c tay \u0111\u1EC3 \u0111\xE1nh th\xEC kote h\u1EDF ra. \u0110\xE1nh ng\u1EAFn, \u0111\xE1nh ngay l\xFAc \u0111\xF3, kh\xF4ng \u0111\u1EE3i th\u1EA5y \u0111\xF2n."),hn("hiki-men","Hiki-men","\u5F15\u304D\u9762","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",1,-1,4,"k\xE9o l\xEAn","gi\u1EEF S, v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh",21,"Hiki-men","T\u1EEB c\u1EF1 ly s\xE1t, v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh men, m\u0169i ki\u1EBFm v\u1EABn h\u01B0\u1EDBng v\u1EC1 \u0111\u1ED1i th\u1EE7 khi ra xa."),hn("hiki-kote","Hiki-kote","\u5F15\u304D\u5C0F\u624B","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",2,-1,4,"k\xE9o ch\xE9o tr\xE1i l\xEAn","gi\u1EEF S, v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh",21,null,"T\u1EEB c\u1EF1 ly s\xE1t, v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh kote, m\u0169i ki\u1EBFm v\u1EABn h\u01B0\u1EDBng v\u1EC1 \u0111\u1ED1i th\u1EE7 khi ra xa."),hn("hiki-dou","Hiki-dou","\u5F15\u304D\u80F4","Shikake waza, ch\u1EE7 \u0111\u1ED9ng",4,-1,4,"k\xE9o ngang tr\xE1i","gi\u1EEF S, v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh",21,null,"T\u1EEB c\u1EF1 ly s\xE1t, v\u1EEBa l\xF9i v\u1EEBa ch\xE9m dou, m\u0169i ki\u1EBFm v\u1EABn h\u01B0\u1EDBng v\u1EC1 \u0111\u1ED1i th\u1EE7 khi ra xa."),hn("men-kaeshi-men","Men-kaeshi-men","\u9762\u8FD4\u3057\u9762","Oji waza, ph\u1EA3n \u0111\xF2n",1,0,0,"chu\u1ED9t ph\u1EA3i k\xE9o l\xEAn, r\u1ED3i Q","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Men-kaeshi-men","\u0110\u1EE1 men b\u1EB1ng m\u1EB7t b\xEAn c\u1EE7a shinai, l\u1EADt c\u1ED5 tay r\u1ED3i \u0111\xE1nh l\u1EA1i men."),hn("men-kaeshi-dou","Men-kaeshi-dou","\u9762\u8FD4\u3057\u80F4","Oji waza, ph\u1EA3n \u0111\xF2n",4,1,0,"chu\u1ED9t ph\u1EA3i k\xE9o l\xEAn, r\u1ED3i E","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Men-kaeshi-dou","\u0110\u1EE1 men b\u1EB1ng m\u1EB7t b\xEAn c\u1EE7a shinai, l\u1EADt c\u1ED5 tay, b\u01B0\u1EDBc ch\u1EBFch r\u1ED3i ch\xE9m dou."),hn("kote-kaeshi-kote","Kote-kaeshi-kote","\u5C0F\u624B\u8FD4\u3057\u5C0F\u624B","Oji waza, ph\u1EA3n \u0111\xF2n",2,2,0,"chu\u1ED9t ph\u1EA3i k\xE9o ch\xE9o tr\xE1i l\xEAn, r\u1ED3i Q","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Kote-kaeshi-kote","\u0110\u1EE1 kote, l\u1EADt c\u1ED5 tay r\u1ED3i \u0111\xE1nh l\u1EA1i kote."),hn("kote-suriage-men","Kote-suriage-men","\u5C0F\u624B\u647A\u308A\u4E0A\u3052\u9762","Oji waza, ph\u1EA3n \u0111\xF2n",1,3,0,"chu\u1ED9t ph\u1EA3i k\xE9o ch\xE9o tr\xE1i l\xEAn, r\u1ED3i E","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Kote-suriage-men","Vu\u1ED1t ki\u1EBFm l\xEAn cho \u0111\xF2n kote tr\u01B0\u1EE3t \u0111i, r\u1ED3i \u0111\xE1nh men li\u1EC1n trong c\xF9ng nh\u1ECBp."),hn("dou-uchiotoshi-men","Dou-uchiotoshi-men","\u80F4\u6253\u3061\u843D\u3068\u3057\u9762","Oji waza, ph\u1EA3n \u0111\xF2n",1,6,0,"chu\u1ED9t ph\u1EA3i k\xE9o ngang tr\xE1i, r\u1ED3i Q","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Dou-uchiotoshi-men","G\u1EA1t \u0111\xF2n dou xu\u1ED1ng ph\xEDa tr\u01B0\u1EDBc, r\u1ED3i \u0111\xE1nh men khi ki\u1EBFm h\u1ECD c\xF2n \u1EDF th\u1EA5p."),hn("dou-kaeshi-men","Dou-kaeshi-men","\u80F4\u8FD4\u3057\u9762","Oji waza, ph\u1EA3n \u0111\xF2n",1,7,0,"chu\u1ED9t ph\u1EA3i k\xE9o ngang tr\xE1i, r\u1ED3i E","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Dou-kaeshi-men","\u0110\u1EE1 dou, l\u1EADt c\u1ED5 tay r\u1ED3i \u0111\xE1nh men."),hn("tsuki-suriage-men-phai","Tsuki-suriage-men","\u7A81\u304D\u647A\u308A\u4E0A\u3052\u9762","Oji waza, ph\u1EA3n \u0111\xF2n",1,11,0,"chu\u1ED9t ph\u1EA3i k\xE9o xu\u1ED1ng, r\u1ED3i E","t\u1EF1 b\u01B0\u1EDBc ch\u1EBFch theo \u0111\xF2n",20,"Tsuki-suriage-men","Vu\u1ED1t ch\u1EBFch l\xEAn cho m\u0169i ki\u1EBFm tr\u01B0\u1EE3t qua vai, r\u1ED3i \u0111\xE1nh men.")],fl=i=>yi.find(t=>t.id===i)??null;function lg(i){let t=(i??[]).slice(-20).filter(e=>e===31).length;return t>=18?5:t>=14?4:t>=10?3:t>=6?2:t>=3?1:0}var ug={title:"Kendo \u2014 S\xE1ch h\u01B0\u1EDBng d\u1EABn k\u0129 thu\u1EADt",pages:[{n:1,title:"KENDO \u2014 S\xE1ch h\u01B0\u1EDBng d\u1EABn k\u0129 thu\u1EADt",kicker:"B\xECa",html:`<figure class="book-fig cover"><img loading="lazy" decoding="async" src="assets/book/cover.webp" alt="B\xECa s\xE1ch Kendo"></figure><p><strong>KENDO \u2014 S\xE1ch h\u01B0\u1EDBng d\u1EABn k\u0129 thu\u1EADt</strong></p>
<p><em>Ki\u1EBFm \u0111\u1EA1o \u2014 con \u0111\u01B0\u1EDDng c\u1EE7a ki\u1EBFm.</em></p>
<p>S\xE1ch n\xE0y d\u1EA1y kendo t\u1EEB nh\u1EEFng \u0111i\u1EC1u \u0111\u1EA7u ti\xEAn: c\xE1ch ch\xE0o, c\xE1ch c\u1EA7m ki\u1EBFm, c\xE1ch \u0111\u1EE9ng, c\xE1ch b\u01B0\u1EDBc, r\u1ED3i t\u1EDBi b\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n <strong>men</strong> (\u0111\xE1nh \u0111\u1EA7u), <strong>kote</strong> (\u0111\xE1nh c\u1ED5 tay), <strong>do</strong> (ch\xE9m h\xF4ng), <strong>tsuki</strong> (\u0111\xE2m h\u1ECDng), v\xE0 sau \u0111\xF3 l\xE0 nh\u1EEFng k\u0129 thu\u1EADt n\xE2ng cao, lu\u1EADt thi \u0111\u1EA5u, c\xE1ch luy\u1EC7n t\u1EADp.</p>
<p>M\u1ED7i \u0111\xF2n \u0111\u1EC1u \u0111i theo c\xF9ng m\u1ED9t tr\xECnh t\u1EF1: \u0111\u1EE9ng th\u1EBF <strong>chudan</strong> \u2192 gi\u01A1 ki\u1EBFm <strong>furikaburi</strong> \u2192 b\u01B0\u1EDBc d\u1EADm <strong>fumikomi</strong> \u2192 ch\u1EA1m \u0111\xF2n <strong>datotsu</strong> \u2192 gi\u1EEF c\u1EA3nh gi\xE1c <strong>zanshin</strong>. H\u1ECDc \u0111\xFAng tr\xECnh t\u1EF1 n\xE0y th\xEC \u0111\xF2n n\xE0o c\u0169ng c\xF3 g\u1ED1c, kh\xF4ng ph\u1EA3i vung ki\u1EBFm theo c\u1EA3m gi\xE1c.</p>
<p>S\xE1ch d\xF9ng ti\u1EBFng Vi\u1EC7t, thu\u1EADt ng\u1EEF Nh\u1EADt k\xE8m ch\u1EEF kanji v\xE0 gi\u1EA3i ngh\u0129a \u1EDF l\u1EA7n \u0111\u1EA7u xu\u1EA5t hi\u1EC7n. Thu\u1EADt ng\u1EEF gi\u1EEF nguy\xEAn ti\u1EBFng Nh\u1EADt v\xEC \u0111\xF3 l\xE0 ng\xF4n ng\u1EEF chung c\u1EE7a ng\u01B0\u1EDDi t\u1EADp kendo \u1EDF m\u1ECDi n\u01B0\u1EDBc \u2014 v\xE0o v\xF5 \u0111\u01B0\u1EDDng n\xE0o, nghe <strong>hajime</strong> l\xE0 bi\u1EBFt b\u1EAFt \u0111\u1EA7u, nghe <strong>men</strong> l\xE0 bi\u1EBFt \u0111\xE1nh \u0111\u1EA7u.</p>
<p>S\xE1ch d\xE0nh cho ng\u01B0\u1EDDi m\u1EDBi b\u1EAFt \u0111\u1EA7u, nh\u01B0ng ng\u01B0\u1EDDi \u0111\xE3 t\u1EADp c\u0169ng c\xF3 th\u1EC3 d\xF9ng \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu l\u1EA1i t\u01B0 th\u1EBF c\u1EE7a m\xECnh. \u0110\u1ECDc k\u0129 t\u1EEBng trang, xem video minh h\u1ECDa \u1EDF nh\u1EEFng trang c\xF3 g\u1EAFn video, r\u1ED3i ra s\xE2n t\u1EADp th\u1EED t\u1EEBng b\u01B0\u1EDBc m\u1ED9t. Kendo kh\xF4ng h\u1ECDc b\u1EB1ng m\u1EAFt \u2014 h\u1ECDc b\u1EB1ng ch\xE2n, b\u1EB1ng tay, b\u1EB1ng m\u1ED3 h\xF4i tr\xEAn s\xE0n t\u1EADp.</p>`,video:[]},{n:2,title:"Kendo l\xE0 g\xEC",kicker:"Nh\u1EADp m\xF4n",html:`<p><strong>Kendo</strong> (\u5263\u9053, ki\u1EBFm \u0111\u1EA1o \u2014 &quot;con \u0111\u01B0\u1EDDng c\u1EE7a ki\u1EBFm&quot;) l\xE0 m\xF4n v\xF5 d\xF9ng ki\u1EBFm tre <strong>shinai</strong> (\u7AF9\u5200) \u0111\u1EA5u v\u1EDBi nhau trong b\u1ED9 gi\xE1p <strong>bogu</strong> (\u9632\u5177). Ng\u01B0\u1EDDi t\u1EADp g\u1ECDi l\xE0 <strong>kendoka</strong>.</p>
<h3>T\u1EEB kenjutsu t\u1EDBi kendo</h3>
<p>Kendo b\u1EAFt ngu\u1ED3n t\u1EEB <strong>kenjutsu</strong> (\u5263\u8853, thu\u1EADt d\xF9ng ki\u1EBFm) \u2014 k\u0129 thu\u1EADt ki\u1EBFm th\u1EADt c\u1EE7a c\xE1c v\xF5 s\u0129 Nh\u1EADt x\u01B0a. Khi ki\u1EBFm th\u1EADt kh\xF4ng c\xF2n d\xF9ng trong chi\u1EBFn \u0111\u1EA5u n\u1EEFa, ng\u01B0\u1EDDi ta thay b\u1EB1ng ki\u1EBFm tre v\xE0 gi\xE1p b\u1EA3o v\u1EC7, bi\u1EBFn k\u0129 thu\u1EADt chi\u1EBFn \u0111\u1EA5u th\xE0nh m\u1ED9t m\xF4n luy\u1EC7n t\u1EADp an to\xE0n m\xE0 v\u1EABn gi\u1EEF \u0111\u01B0\u1EE3c tinh th\u1EA7n c\u1EE7a ki\u1EBFm. Kendo hi\u1EC7n \u0111\u1EA1i l\xE0 m\xF4n v\xF5 \u0111\u1EA1o: luy\u1EC7n ki\u1EBFm \u0111\u1EC3 luy\u1EC7n ng\u01B0\u1EDDi.</p>
<h3>Tinh th\u1EA7n c\u1EE7a kendo</h3>
<p>Kendo d\u1EA1y b\u1ED1n \u0111i\u1EC1u g\u1EAFn l\xE0m m\u1ED9t, g\u1ECDi l\xE0 <strong>ki-ken-tai-ichi</strong> (\u6C17\u5263\u4F53\u4E00\u81F4, kh\xED \u2013 ki\u1EBFm \u2013 th\u1EC3 nh\u1EA5t nh\u01B0): kh\xED th\u1EBF (<strong>ki</strong>), \u0111\u01B0\u1EDDng ki\u1EBFm (<strong>ken</strong>) v\xE0 th\xE2n th\u1EC3 (<strong>tai</strong>) ph\u1EA3i c\xF9ng t\u1EDBi m\u1ED9t l\xFAc. \u0110\xF2n ch\u1EC9 c\xF3 gi\xE1 tr\u1ECB khi c\u1EA3 ba h\u1EE3p l\u1EA1i \u2014 ki\u1EBFm ch\u1EA1m \u0111\xFAng ch\u1ED7 m\xE0 kh\xED th\u1EBF v\xE0 b\u01B0\u1EDBc ch\xE2n kh\xF4ng \u0111i c\xF9ng th\xEC ch\u01B0a ph\u1EA3i l\xE0 m\u1ED9t \u0111\xF2n t\u1ED1t.</p>
<p>Tr\xEAn h\u1EBFt l\xE0 <strong>rei</strong> (\u793C, l\u1EC5): ch\xE0o th\u1EA7y, ch\xE0o b\u1EA1n t\u1EADp, ch\xE0o \u0111\u1ED1i th\u1EE7 tr\u01B0\u1EDBc v\xE0 sau m\u1ED7i l\u1EA7n \u0111\u1EA5u. L\u1EC5 kh\xF4ng ph\u1EA3i h\xECnh th\u1EE9c cho c\xF3 \u2014 \u0111\xF3 l\xE0 c\xE1ch ng\u01B0\u1EDDi t\u1EADp nh\u1EAFc m\xECnh r\u1EB1ng \u0111\u1ED1i th\u1EE7 kh\xF4ng ph\u1EA3i k\u1EBB th\xF9 m\xE0 l\xE0 ng\u01B0\u1EDDi gi\xFAp m\xECnh ti\u1EBFn b\u1ED9.</p>
<h3>Kendo \u0111\u1EC3 l\xE0m g\xEC</h3>
<p>Kendo r\xE8n th\xE2n th\u1EC3 kh\u1ECFe m\u1EA1nh, ph\u1EA3n x\u1EA1 nhanh, m\u1EAFt nh\xECn tinh; r\xE8n t\xEDnh k\u1EC9 lu\u1EADt, b\xECnh t\u0129nh tr\u01B0\u1EDBc \xE1p l\u1EF1c v\xE0 t\xF4n tr\u1ECDng ng\u01B0\u1EDDi kh\xE1c. Ng\u01B0\u1EDDi ta t\u1EADp kendo c\u1EA3 \u0111\u1EDDi \u2014 c\xE0ng t\u1EADp l\xE2u c\xE0ng th\u1EA5y m\xECnh c\xF2n nhi\u1EC1u \u0111i\u1EC1u ch\u01B0a bi\u1EBFt. S\xE1ch n\xE0y l\xE0 b\u01B0\u1EDBc \u0111\u1EA7u ti\xEAn tr\xEAn con \u0111\u01B0\u1EDDng \u0111\xF3.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/ots-scene.webp" alt="C\u1EA3nh v\xF5 \u0111\u01B0\u1EDDng nh\xECn t\u1EEB sau l\u01B0ng ng\u01B0\u1EDDi ch\u01A1i"><figcaption>C\u1EA3nh v\xF5 \u0111\u01B0\u1EDDng nh\xECn t\u1EEB sau l\u01B0ng ng\u01B0\u1EDDi ch\u01A1i</figcaption></figure>
<p><em>V\xF5 \u0111\u01B0\u1EDDng nh\xECn t\u1EEB sau l\u01B0ng ng\u01B0\u1EDDi ch\u01A1i: l\u01B0ng ki\u1EBFm s\u0129 ch\xE0m \u1EDF ti\u1EC1n c\u1EA3nh, \u0111\u1ED1i th\u1EE7 tr\u1EAFng ph\xEDa xa. Art anime theo style game KENDO FIGHT.</em></p>`,video:[{id:"2m5eQtLKM_E",title:"NHK Sports Japan Evolution of Kendo",channel:"Tulsa Kendo Dojo Shin Sou Fu Kan",shows:"Phim t\xE0i li\u1EC7u NHK gi\u1EDBi thi\u1EC7u t\u1ED5ng quan kendo: l\u1ECBch s\u1EED, tri\u1EBFt l\xFD, ng\u01B0\u1EDDi th\u1EADt t\u1EADp luy\u1EC7n v\xE0 thi \u0111\u1EA5u v\u1EDBi shinai v\xE0 bogu."}]},{n:3,title:"L\u1EC5 nghi \u2014 Rei v\xE0 Sonkyo",kicker:"Nh\u1EADp m\xF4n",html:`<p>Trong kendo, l\u1EC5 nghi kh\xF4ng ph\u1EA3i ph\u1EA7n ph\u1EE5 \u2014 \u0111\xF3 l\xE0 ph\u1EA7n b\u1EAFt \u0111\u1EA7u v\xE0 k\u1EBFt th\xFAc c\u1EE7a m\u1ECDi l\u1EA7n g\u1EB7p ki\u1EBFm. Ng\u01B0\u1EDDi m\u1EDBi h\u1ECDc kendo th\xEC h\u1ECDc ch\xE0o tr\u01B0\u1EDBc khi h\u1ECDc \u0111\xE1nh.</p>
<h3>Rei \u2014 ch\xE0o \u0111\u1EE9ng</h3>
<p><strong>Rei</strong> (\u793C) l\xE0 c\xE1i c\xFAi ch\xE0o. Khi ch\xE0o \u0111\u1EE9ng, c\xFAi kho\u1EA3ng 30\xB0 t\u1EEB h\xF4ng, l\u01B0ng gi\u1EEF th\u1EB3ng, m\u1EAFt v\u1EABn h\u01B0\u1EDBng v\u1EC1 ph\xEDa \u0111\u1ED1i th\u1EE7. Ki\u1EBFm c\u1EA7m d\u1ECDc b\xEAn ng\u01B0\u1EDDi. C\xFAi \u0111\u1EA7u qu\xE1 s\xE2u ho\u1EB7c g\u1EADp l\u01B0ng \u0111\u1EC1u sai \u2014 ch\xE0o trong kendo l\xE0 c\xFAi ng\u01B0\u1EDDi m\xE0 v\u1EABn gi\u1EEF \u0111\u01B0\u1EE3c t\u01B0 th\u1EBF s\u1EB5n s\xE0ng.</p>
<p>Ch\xE0o khi b\u01B0\u1EDBc v\xE0o v\xF5 \u0111\u01B0\u1EDDng, ch\xE0o th\u1EA7y, ch\xE0o b\u1EA1n t\u1EADp, ch\xE0o \u0111\u1ED1i th\u1EE7 tr\u01B0\u1EDBc tr\u1EADn v\xE0 sau tr\u1EADn. Tr\u1EADn \u0111\u1EA5u b\u1EAFt \u0111\u1EA7u b\u1EB1ng ch\xE0o v\xE0 k\u1EBFt th\xFAc b\u1EB1ng ch\xE0o.</p>
<h3>Sonkyo \u2014 ng\u1ED3i x\u1ED5m ch\xE0o</h3>
<p><strong>Sonkyo</strong> (\u8E72\u8E1E) l\xE0 t\u01B0 th\u1EBF ng\u1ED3i x\u1ED5m ch\xE0o tr\u01B0\u1EDBc khi \u0111\u1EA5u. Ng\u01B0\u1EDDi t\u1EADp ng\u1ED3i x\u1ED5m xu\u1ED1ng, l\u01B0ng gi\u1EEF th\u1EB3ng, ki\u1EBFm d\u1EF1ng d\u1ECDc tr\u01B0\u1EDBc m\u1EB7t, m\u1EAFt nh\xECn \u0111\u1ED1i th\u1EE7. Khi \u0111\u1EE9ng l\xEAn, \u0111\u1EE9ng nh\u01B0 c\xF3 s\u1EE3i d\xE2y k\xE9o t\u1EEB \u0111\u1EC9nh \u0111\u1EA7u l\xEAn \u2014 th\xE2n th\u1EB3ng, kh\xF4ng ch\xFAi v\u1EC1 tr\u01B0\u1EDBc.</p>
<p>Sonkyo l\xE0 l\xFAc hai b\xEAn nh\xECn nhau l\u1EA7n cu\u1ED1i tr\u01B0\u1EDBc khi v\xE0o tr\u1EADn: ki\u1EC3m tra t\u01B0 th\u1EBF c\u1EE7a m\xECnh, \u0111\u1ECDc t\u01B0 th\u1EBF c\u1EE7a \u0111\u1ED1i th\u1EE7, gi\u1EEF h\u01A1i th\u1EDF \u0111\u1EC1u.</p>
<h3>V\xEC sao l\u1EC5 quan tr\u1ECDng</h3>
<ul>
<li>L\u1EC5 nh\u1EAFc ng\u01B0\u1EDDi t\u1EADp r\u1EB1ng \u0111\u1ED1i th\u1EE7 l\xE0 ng\u01B0\u1EDDi gi\xFAp m\xECnh luy\u1EC7n t\u1EADp, kh\xF4ng ph\u1EA3i k\u1EBB th\xF9.</li>
<li>L\u1EC5 bu\u1ED9c ng\u01B0\u1EDDi t\u1EADp b\xECnh t\u0129nh l\u1EA1i tr\u01B0\u1EDBc khi c\u1EA7m ki\u1EBFm \u2014 ng\u01B0\u1EDDi n\xF3ng v\u1ED9i kh\xF4ng \u0111\xE1nh \u0111\u01B0\u1EE3c \u0111\xF2n t\u1ED1t.</li>
<li>L\u1EC5 gi\u1EEF an to\xE0n: ch\xE0o xong, hai b\xEAn \u0111\u1EC1u bi\u1EBFt tr\u1EADn \u0111\u1EA5u b\u1EAFt \u0111\u1EA7u, kh\xF4ng ai \u0111\xE1nh l\xE9n.</li>
<li>L\u1EC5 l\xE0 th\u01B0\u1EDBc \u0111o c\u1EE7a ng\u01B0\u1EDDi t\u1EADp: k\u0129 thu\u1EADt c\xF3 th\u1EC3 gi\u1ECFi d\u1EA7n theo n\u0103m th\xE1ng, nh\u01B0ng th\xE1i \u0111\u1ED9 trong l\u1EC5 nghi cho th\u1EA5y ng\u01B0\u1EDDi \u0111\xF3 hi\u1EC3u kendo t\u1EDBi \u0111\xE2u.</li>
</ul>
<p>T\u1EADp ch\xE0o cho \u0111\xFAng ngay t\u1EEB \u0111\u1EA7u. M\u1ED9t c\xE1i ch\xE0o c\u1EA9u th\u1EA3 th\xEC \u0111\xF2n \u0111\xE1nh sau \u0111\xF3 c\u0169ng kh\xF3 m\xE0 ngay ng\u1EAFn \u0111\u01B0\u1EE3c.</p>`,video:[{id:"LLByUy_1crM",title:"Kendo Basics: Manners & Etiquette - The Kendo Show",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher th\u1ECB ph\u1EA1m reiho: ch\xE0o \u0111\u1EE9ng, ch\xE0o qu\u1EF3, seiza v\xE0 sonkyo khi b\u1EAFt \u0111\u1EA7u/k\u1EBFt th\xFAc bu\u1ED5i t\u1EADp."}]},{n:4,title:"Shinai \u2014 ki\u1EBFm tre",kicker:"D\u1EE5ng c\u1EE5",html:`<p><strong>Shinai</strong> (\u7AF9\u5200) l\xE0 ki\u1EBFm tre d\xF9ng trong kendo, thay cho ki\u1EBFm th\u1EADt. Nh\u1EDD shinai m\xE0 ng\u01B0\u1EDDi t\u1EADp c\xF3 th\u1EC3 \u0111\xE1nh nhau h\u1EBFt s\u1EE9c m\xE0 v\u1EABn an to\xE0n \u2014 nh\u01B0ng &quot;an to\xE0n&quot; ch\u1EC9 \u0111\xFAng khi shinai c\xF2n t\u1ED1t. Ki\u1EBFm n\u1EE9t, nan tre x\u01B0\u1EDBc th\xEC ph\u1EA3i s\u1EEDa ho\u1EB7c thay ngay, v\xEC nan g\xE3y c\xF3 th\u1EC3 \u0111\xE2m xuy\xEAn qua l\u01B0\u1EDBi m\u1EB7t n\u1EA1.</p>
<h3>C\u1EA5u t\u1EA1o</h3>
<p>Shinai g\u1ED3m 4 nan tre (<strong>take</strong>) bu\u1ED9c l\u1EA1i \u1EDF 3 \u0111i\u1EC3m. C\xE1c b\u1ED9 ph\u1EADn c\u1EA7n nh\u1EDB:</p>
<ul>
<li><strong>Tsuka</strong> (\u67C4): chu\xF4i ki\u1EBFm, b\u1ECDc da \u0111\u1EC3 c\u1EA7m.</li>
<li><strong>Tsuba</strong> (\u9354): t\u1EA5m ch\u1EAFn tay tr\xF2n, n\u1EB1m gi\u1EEFa chu\xF4i v\xE0 th\xE2n ki\u1EBFm.</li>
<li><strong>Sakigawa</strong> (\u5148\u9769): \u0111\u1EA7u b\u1ECDc da \u1EDF m\u0169i ki\u1EBFm.</li>
<li><strong>Nakayui</strong> (\u4E2D\u7D50): d\xE2y bu\u1ED9c c\xE1ch \u0111\u1EA7u ki\u1EBFm kho\u1EA3ng m\u1ED9t ph\u1EA7n t\u01B0 chi\u1EC1u d\xE0i.</li>
<li><strong>Tsuru</strong> (\u5F26): s\u1EE3i d\xE2y ch\u1EA1y d\u1ECDc s\u1ED1ng ki\u1EBFm, n\u1EB1m \u1EDF m\u1EB7t tr\xEAn khi c\u1EA7m \u0111\xFAng.</li>
<li><strong>Datotsu-bu</strong> (\u6253\u7A81\u90E8): ph\u1EA7n \u0111\xE1nh h\u1EE3p l\u1EC7 c\u1EE7a ki\u1EBFm \u2014 \u0111o\u1EA1n t\u1EEB \u0111\u1EA7u ki\u1EBFm t\u1EDBi kho\u1EA3ng nakayui. Ch\u1EC9 \u0111\xF2n ch\u1EA1m b\u1EB1ng ph\u1EA7n n\xE0y m\u1EDBi \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m.</li>
</ul>
<h3>K\xEDch c\u1EE1 chu\u1EA9n</h3>
<ul>
<li>Ki\u1EBFm m\u1ED9t tay ki\u1EC3u th\u01B0\u1EDDng (<strong>itto</strong>): ng\u01B0\u1EDDi l\u1EDBn d\xE0i t\u1ED1i \u0111a 120 cm.</li>
<li>Ki\u1EBFm d\xE0i c\u1EE7a ng\u01B0\u1EDDi \u0111\xE1nh hai ki\u1EBFm (<strong>daito</strong>): t\u1ED1i \u0111a 114 cm, nh\u1EB9 h\u01A1n ki\u1EBFm itto \u0111\u1EC3 c\u1EA7m m\u1ED9t tay \u0111\u01B0\u1EE3c.</li>
<li>Ki\u1EBFm ng\u1EAFn (<strong>shoto</strong>): t\u1ED1i \u0111a 62 cm.</li>
</ul>
<p>K\xEDch c\u1EE1 c\xF2n chia theo l\u1EE9a tu\u1ED5i v\xE0 gi\u1EDBi t\xEDnh \u2014 ng\u01B0\u1EDDi m\u1EDBi t\u1EADp n\xEAn h\u1ECFi th\u1EA7y \u0111\u1EC3 ch\u1ECDn \u0111\xFAng c\u1EE1 c\u1EE7a m\xECnh, kh\xF4ng d\xF9ng ki\u1EBFm qu\xE1 d\xE0i hay qu\xE1 n\u1EB7ng.</p>
<h3>Gi\u1EEF g\xECn shinai</h3>
<ul>
<li>Ki\u1EC3m tra tr\u01B0\u1EDBc m\u1ED7i l\u1EA7n t\u1EADp: nan tre c\xF3 n\u1EE9t kh\xF4ng, d\xE2y c\xF3 l\u1ECFng kh\xF4ng, sakigawa c\xF3 r\xE1ch kh\xF4ng.</li>
<li>Tre kh\xF4 th\xEC gi\xF2n \u2014 b\u1EA3o qu\u1EA3n n\u01A1i tho\xE1ng, tr\xE1nh n\u1EAFng g\u1EAFt v\xE0 \u1EA9m \u01B0\u1EDBt.</li>
<li>Ki\u1EBFm c\u1EE7a m\xECnh th\xEC t\u1EF1 gi\u1EEF: kh\xF4ng m\u01B0\u1EE3n ki\u1EBFm ng\u01B0\u1EDDi kh\xE1c khi ch\u01B0a h\u1ECFi, kh\xF4ng d\xF9ng ki\u1EBFm \u0111\u1EC3 g\xF5 s\xE0n hay ch\u1ED1ng xu\u1ED1ng \u0111\u1EA5t.</li>
</ul>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/shinai.webp" alt="Shinai \u2014 ki\u1EBFm tre"><figcaption>Shinai \u2014 ki\u1EBFm tre</figcaption></figure>
<p><em>Shinai g\u1ED3m 4 nan tre bu\u1ED9c 3 \u0111i\u1EC3m: chu\xF4i b\u1ECDc da (tsuka), ch\u1EAFn tay (tsuba), \u0111\u1EA7u b\u1ECDc da (sakigawa), d\xE2y bu\u1ED9c (nakayui) v\xE0 d\xE2y d\u1ECDc s\u1ED1ng ki\u1EBFm (tsuru).</em></p>`,video:[{id:"clFWx9AqGiU",title:"\u6C60\u7530\u9F8D\u30CE\u4ECB\u9078\u624B\u306E\u7AF9\u5200\u9078\u3073\uFF01\u597D\u307F\u306E\u7AF9\u5200\u306F\uFF1F",channel:"BUSHIZO TV",shows:"Nh\xE0 v\xF4 \u0111\u1ECBch Ikeda Ryunosuke chia s\u1EBB c\xE1ch ch\u1ECDn shinai: c\u1EA5u t\u1EA1o, \u0111\u1ED9 d\xE0i, tr\u1ECDng t\xE2m, c\u1EA3m gi\xE1c c\u1EA7m \u2014 quay th\u1EADt v\u1EDBi shinai tr\xEAn tay (ti\u1EBFng Nh\u1EADt)."}]},{n:5,title:"Bogu \u2014 b\u1ED9 gi\xE1p",kicker:"D\u1EE5ng c\u1EE5",html:`<p><strong>Bogu</strong> (\u9632\u5177) l\xE0 b\u1ED9 gi\xE1p b\u1EA3o v\u1EC7 c\u1EE7a kendo, g\u1ED3m b\u1ED1n ph\u1EA7n: <strong>men</strong> (m\u1EB7t n\u1EA1), <strong>kote</strong> (g\u0103ng tay), <strong>do</strong> (gi\xE1p th\xE2n), <strong>tare</strong> (v\xE1y eo). M\u1EB7c \u0111\u1EE7 bogu th\xEC \u0111\xF2n shinai \u0111\xE1nh v\xE0o ng\u01B0\u1EDDi ch\u1EC9 c\xF2n l\xE0 ti\u1EBFng &quot;ch\xE1t&quot; v\xE0 l\u1EF1c va ch\u1EA1m v\u1EEBa ph\u1EA3i \u2014 nh\u01B0ng bogu ch\u1EC9 b\u1EA3o v\u1EC7 khi m\u1EB7c \u0111\xFAng v\xE0 bu\u1ED9c ch\u1EB7t.</p>
<h3>Men \u2014 m\u1EB7t n\u1EA1</h3>
<p><strong>Men</strong> (\u9762) b\u1EA3o v\u1EC7 \u0111\u1EA7u v\xE0 c\u1ED5 h\u1ECDng:</p>
<ul>
<li><strong>Mengane</strong> (\u9762\u91D1): l\u01B0\u1EDBi th\xE9p s\u01A1n m\xE0i \u1EDF m\u1EB7t tr\u01B0\u1EDBc, g\u1ED3m c\xE1c thanh ngang. Khe <strong>monomi</strong> (\u7269\u898B) \u2014 khe gi\u1EEFa c\xE1c thanh ngang \u1EDF t\u1EA7m m\u1EAFt \u2014 r\u1ED9ng h\u01A1n c\xE1c khe kh\xE1c \u0111\u1EC3 nh\xECn ra ngo\xE0i.</li>
<li><strong>Men-buton</strong> (\u9762\u5E03\u56E3): \u0111\u1EC7m ch\u1EA7n b\xF4ng ph\u1EE7 \u0111\u1EC9nh \u0111\u1EA7u v\xE0 hai b\xEAn vai, v\u1EA3i may ch\u1EA7n h\xECnh thoi.</li>
<li><strong>Men-dare</strong> (\u9762\u5782\u308C): hai v\u1EA1t vai c\u1EE9ng, x\xF2e r\u1ED9ng sang hai b\xEAn.</li>
<li><strong>Tsuki-dare</strong> (\u7A81\u5782): v\u1EA1t d\xE0y b\u1EA3o v\u1EC7 c\u1ED5 h\u1ECDng d\u01B0\u1EDBi c\u1EB1m.</li>
<li><strong>Men-himo</strong> (\u9762\u7D10): d\xE2y ch\xE0m \u0111\u1EADm bu\u1ED9c n\xFAt sau g\xE1y, nhi\u1EC1u s\u1EE3i bu\xF4ng d\xE0i xu\u1ED1ng l\u01B0ng.</li>
</ul>
<p>D\u01B0\u1EDBi men c\xF2n \u0111\u1ED9i kh\u0103n <strong>tenugui</strong> (\u624B\u62ED\u3044), v\u1EA3i kh\u0103n l\xF3 ra \u1EDF \u0111\u1EC9nh men.</p>
<h3>Kote \u2014 g\u0103ng tay</h3>
<p><strong>Kote</strong> (\u5C0F\u624B) l\xE0 g\u0103ng \u0111\u1EC7m d\xE0y b\u1EA3o v\u1EC7 tay v\xE0 c\u1ED5 tay:</p>
<ul>
<li><strong>Kobushi</strong> (\u62F3): \u0111\u1EC7m mu b\xE0n tay.</li>
<li><strong>Te-no-uchi</strong> (\u624B\u306E\u5185): l\xF2ng b\xE0n tay b\u1EB1ng da.</li>
<li><strong>Namako</strong> (\u6D77\u9F20): v\xF2ng \u0111\u1EC7m \u1EDF c\u1ED5 tay.</li>
</ul>
<p>Kote l\xE0 n\u01A1i b\u1ECB \u0111\xE1nh nhi\u1EC1u nh\u1EA5t \u2014 c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7 l\xE0 m\u1EE5c ti\xEAu h\u1EE3p l\u1EC7, n\xEAn kote ph\u1EA3i v\u1EEBa tay, \u0111\u1EC7m c\xF2n d\xE0y.</p>
<h3>Do \u2014 gi\xE1p th\xE2n</h3>
<p><strong>Do</strong> (\u80F4) l\xE0 gi\xE1p th\xE2n cong, ph\u1ED3ng \u1EDF b\u1EE5ng \u0111\u1EC3 l\xE0m l\u1EC7ch l\u1EF1c \u0111\xF2n. Ph\u1EA7n tr\xEAn l\xE0 <strong>mune</strong> (\u80F8, t\u1EA5m ng\u1EF1c), th\u01B0\u1EDDng c\xF3 th\xEAu hoa v\u0103n. D\xE2y <strong>do-himo</strong> (\u80F4\u7D10) bu\u1ED9c ch\xE9o vai v\xE0 th\u1EAFt n\u01A1 ph\u1EB3ng sau l\u01B0ng.</p>
<h3>Tare \u2014 v\xE1y eo</h3>
<p><strong>Tare</strong> (\u5782\u308C) l\xE0 \u0111ai eo v\u1EDBi 5 t\u1EA5m v\u1EA3i: 3 t\u1EA5m l\u1EDBn ngo\xE0i (<strong>o-dare</strong>, \u5927\u5782) v\xE0 2 t\u1EA5m nh\u1ECF trong (<strong>ko-dare</strong>, \u5C0F\u5782). T\u1EA5m gi\u1EEFa g\u1EAFn <strong>zekken</strong> (\u30BC\u30C3\u30B1\u30F3) \u2014 th\u1EBB t\xEAn v\u1EA3i \u0111en, ch\u1EEF tr\u1EAFng vi\u1EBFt d\u1ECDc t\xEAn v\xF5 \u0111\u01B0\u1EDDng v\xE0 t\xEAn ng\u01B0\u1EDDi m\u1EB7c.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/p2-front.webp" alt="Bogu nh\xECn t\u1EEB tr\u01B0\u1EDBc"><figcaption>Bogu nh\xECn t\u1EEB tr\u01B0\u1EDBc</figcaption></figure>
<p><em>Bogu nh\xECn t\u1EEB tr\u01B0\u1EDBc: men c\xF3 l\u01B0\u1EDBi mengane, kote tr\u1EAFng, do \u0111en, tare v\u1EDBi zekken. Art anime theo style game.</em></p>`,video:[]},{n:6,title:"Keikogi, hakama v\xE0 th\u1EE9 t\u1EF1 m\u1EB7c",kicker:"D\u1EE5ng c\u1EE5",html:`<p>D\u01B0\u1EDBi l\u1EDBp gi\xE1p bogu l\xE0 qu\u1EA7n \xE1o t\u1EADp: \xE1o <strong>kendogi</strong> v\xE0 qu\u1EA7n <strong>hakama</strong>. M\u1EB7c \u0111\xFAng th\u1EE9 t\u1EF1 th\xEC c\xE1c l\u1EDBp \xF4m nhau v\u1EEBa v\u1EB7n, kh\xF4ng c\u1ED9m, kh\xF4ng tu\u1ED9t khi v\u1EADn \u0111\u1ED9ng m\u1EA1nh.</p>
<h3>Kendogi \u2014 \xE1o t\u1EADp</h3>
<p><strong>Kendogi</strong> (\u5263\u9053\u7740) l\xE0 \xE1o kho\xE1c cotton d\xE0y, may ch\u1EA7n ki\u1EC3u <strong>sashiko</strong>, nhu\u1ED9m ch\xE0m (<strong>aizome</strong>) th\xE0nh m\xE0u xanh navy \u0111\u1EADm. V\u1EA1t tr\xE1i ch\u1ED3ng l\xEAn v\u1EA1t ph\u1EA3i, bu\u1ED9c b\u1EB1ng d\xE2y himo. Tay \xE1o r\u1ED9ng \u0111\u1EC3 tay c\u1EED \u0111\u1ED9ng tho\u1EA3i m\xE1i khi vung ki\u1EBFm.</p>
<h3>Hakama \u2014 qu\u1EA7n t\u1EADp</h3>
<p><strong>Hakama</strong> (\u88B4) l\xE0 qu\u1EA7n \u1ED1ng r\u1ED9ng chia hai ch\xE2n, d\xE0i t\u1EDBi m\u1EAFt c\xE1 ch\xE2n, m\xE0u ch\xE0m navy (c\u0169ng c\xF3 m\xE0u \u0111en ho\u1EB7c tr\u1EAFng). Hakama c\xF3 \u0111\xFAng 7 n\u1EBFp g\u1EA5p: 5 n\u1EBFp tr\u01B0\u1EDBc v\xE0 2 n\u1EBFp sau. N\u0103m n\u1EBFp tr\u01B0\u1EDBc t\u01B0\u1EE3ng tr\u01B0ng cho n\u0103m \u0111\u1EE9c: nh\xE2n, ngh\u0129a, l\u1EC5, tr\xED, t\xEDn \u2014 m\u1EB7c hakama l\xE0 nh\u1EAFc m\xECnh gi\u1EEF n\u0103m \u0111\u1EE9c \u0111\xF3.</p>
<p>Sau l\u01B0ng hakama c\xF3 t\u1EA5m c\u1EE9ng <strong>koshiita</strong> (\u8170\u677F) gi\u1EEF d\xE1ng l\u01B0ng, d\xE2y himo bu\u1ED9c n\u01A1 sau eo, \u0111\u1EA7u d\xE2y bu\xF4ng xu\u1ED1ng.</p>
<h3>Th\u1EE9 t\u1EF1 m\u1EB7c bogu</h3>
<p>M\u1EB7c theo \u0111\xFAng th\u1EE9 t\u1EF1 sau, l\u1EDBp n\xE0o c\u0169ng ph\u1EA3i ch\u1EC9nh ngay ng\u1EAFn tr\u01B0\u1EDBc khi m\u1EB7c l\u1EDBp ti\u1EBFp theo:</p>
<ol>
<li><strong>Tare</strong> (\u5782\u308C) \u2014 th\u1EAFt \u0111ai eo tr\u01B0\u1EDBc.</li>
<li><strong>Do</strong> (\u80F4) \u2014 m\u1EB7c gi\xE1p th\xE2n, bu\u1ED9c do-himo.</li>
<li><strong>Tenugui</strong> (\u624B\u62ED\u3044) \u2014 qu\u1EA5n kh\u0103n l\xEAn \u0111\u1EA7u.</li>
<li><strong>Men</strong> (\u9762) \u2014 \u0111\u1ED9i m\u1EB7t n\u1EA1, bu\u1ED9c men-himo sau g\xE1y.</li>
<li><strong>Kote tr\xE1i</strong> (\u5DE6\u5C0F\u624B) \u2014 \u0111eo g\u0103ng tay tr\xE1i tr\u01B0\u1EDBc.</li>
<li><strong>Kote ph\u1EA3i</strong> (\u53F3\u5C0F\u624B) \u2014 \u0111eo g\u0103ng tay ph\u1EA3i sau c\xF9ng.</li>
</ol>
<p>V\xEC sao kote ph\u1EA3i m\u1EB7c sau c\xF9ng? Tay ph\u1EA3i c\u1EA7m ki\u1EBFm \u1EDF g\u1EA7n tsuba v\xE0 si\u1EBFt ch\u1EB7t l\xFAc ch\u1EA1m \u0111\xF2n, n\xEAn \u0111eo sau \u0111\u1EC3 ch\u1EC9nh cho v\u1EEBa tay nh\u1EA5t. Th\xE1o ra th\xEC l\xE0m ng\u01B0\u1EE3c l\u1EA1i: kote ph\u1EA3i, kote tr\xE1i, men, tenugui, do, tare.</p>
<h3>Ki\u1EC3m tra tr\u01B0\u1EDBc khi v\xE0o s\xE2n</h3>
<ul>
<li>D\xE2y men-himo bu\u1ED9c ch\u1EB7t ch\u01B0a, n\xFAt c\xF3 n\u1EB1m sau g\xE1y kh\xF4ng.</li>
<li>Do-himo c\xF3 th\u1EAFt ph\u1EB3ng sau l\u01B0ng kh\xF4ng, tare c\xF3 l\u1EC7ch kh\xF4ng.</li>
<li>Kote c\xF3 v\u1EEBa tay kh\xF4ng, l\xF2ng b\xE0n tay da c\xF3 n\u1EB1m \u0111\xFAng ch\u1ED7 kh\xF4ng.</li>
<li>Shinai ki\u1EC3m tra xong ch\u01B0a (xem trang 4).</li>
</ul>
<p>M\u1EB7c \u0111\u1ED3 c\u1EA9u th\u1EA3 th\xEC t\u1EADp c\u0169ng c\u1EA9u th\u1EA3 \u2014 ch\u1EC9nh \u0111\u1ED3 xong r\u1ED3i m\u1EDBi c\u1EA7m ki\u1EBFm.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/p1-back.webp" alt="Bogu nh\xECn t\u1EEB sau l\u01B0ng"><figcaption>Bogu nh\xECn t\u1EEB sau l\u01B0ng</figcaption></figure>
<p><em>Nh\xECn t\u1EEB sau l\u01B0ng: d\xE2y himo ch\xE0m bu\u1ED9c sau g\xE1y bu\xF4ng d\xE0i xu\u1ED1ng l\u01B0ng, do-himo th\u1EAFt sau l\u01B0ng, n\u01A1 hakama sau eo, koshiita. Art anime theo style game.</em></p>`,video:[]},{n:7,title:"Shisei v\xE0 Chudan-no-kamae",kicker:"T\u01B0 th\u1EBF",html:`<p>M\u1ECDi \u0111\xF2n trong kendo \u0111\u1EC1u b\u1EAFt \u0111\u1EA7u t\u1EEB m\u1ED9t t\u01B0 th\u1EBF \u0111\u1EE9ng \u0111\xFAng. T\u01B0 th\u1EBF sai th\xEC \u0111\xF2n sai theo \u2014 t\u1EADp \u0111\xF2n tr\u01B0\u1EDBc khi \u0111\u1EE9ng \u0111\xFAng l\xE0 x\xE2y nh\xE0 kh\xF4ng c\xF3 m\xF3ng.</p>
<h3>Shisei \u2014 t\u01B0 th\u1EBF \u0111\u1EE9ng</h3>
<p><strong>Shisei</strong> (\u59FF\u52E2) l\xE0 t\u01B0 th\u1EBF \u0111\u1EE9ng chung: l\u01B0ng th\u1EB3ng, c\u1ED9t s\u1ED1ng vu\xF4ng g\xF3c v\u1EDBi s\xE0n trong m\u1ECDi l\xFAc; vai th\u1EA3 l\u1ECFng, h\u1EA1 th\u1EA5p; h\xF4ng vu\xF4ng v\u1EC1 ph\xEDa tr\u01B0\u1EDBc. Ng\u01B0\u1EDDi \u0111\u1EE9ng \u0111\xFAng th\xEC nh\xECn \u0111\xE3 th\u1EA5y v\u1EEFng \u2014 kh\xF4ng g\u1ED3ng, kh\xF4ng khom, kh\xF4ng nghi\xEAng.</p>
<p>C\xE1ch c\u1EA7m ki\u1EBFm (<strong>tenouchi</strong>, \u624B\u306E\u5185): si\u1EBFt b\u1EB1ng ng\xF3n \xFAt v\xE0 ng\xF3n \xE1p \xFAt, c\xE1c ng\xF3n c\xF2n l\u1EA1i th\u1EA3 l\u1ECFng \u2014 nh\u01B0 c\u1EA7m qu\u1EA3 tr\u1EE9ng m\xE0 kh\xF4ng b\xF3p v\u1EE1. Tay ph\u1EA3i ch\u1EC9 si\u1EBFt ch\u1EB7t l\xFAc ch\u1EA1m \u0111\xF2n. Hai tay tr\xEAn chu\xF4i kh\xF4ng \u0111\u1ED5i v\u1ECB tr\xED khi vung ki\u1EBFm \u2014 ch\u1EC9 xoay c\u1ED5 tay.</p>
<h3>Chudan-no-kamae \u2014 th\u1EBF gi\u1EEFa</h3>
<p><strong>Chudan-no-kamae</strong> (\u4E2D\u6BB5\u306E\u69CB\u3048) l\xE0 th\u1EBF \u0111\u1EE9ng g\u1ED1c c\u1EE7a m\u1ECDi \u0111\xF2n, m\u1ECDi b\u01B0\u1EDBc di chuy\u1EC3n. \u0110\u1EE9ng \u0111\xFAng chudan:</p>
<ul>
<li><strong>Ch\xE2n:</strong> ch\xE2n ph\u1EA3i tr\u01B0\u1EDBc, ch\xE2n tr\xE1i sau; m\u0169i ch\xE2n tr\xE1i ngang g\xF3t ch\xE2n ph\u1EA3i; hai b\xE0n ch\xE2n song song, c\xF9ng h\u01B0\u1EDBng v\u1EC1 tr\u01B0\u1EDBc. <strong>G\xF3t ch\xE2n tr\xE1i h\u01A1i nh\u1EA5c kh\u1ECFi s\xE0n</strong>, g\u1ED1i tr\xE1i th\u1EB3ng nh\u01B0ng kh\xF4ng kh\xF3a c\u1EE9ng. Tr\u1ECDng l\u01B0\u1EE3ng chia \u0111\u1EC1u hai ch\xE2n, tr\u1ECDng t\xE2m n\u1EB1m gi\u1EEFa hai ch\xE2n.</li>
<li><strong>Tay:</strong> ki\u1EBFm c\u1EA7m tr\u01B0\u1EDBc eo, cao ngang r\u1ED1n. Tay tr\xE1i n\u1EAFm cu\u1ED1i chu\xF4i (<strong>tsuka-gashira</strong>) c\xE1ch th\xE2n kho\u1EA3ng m\u1ED9t n\u1EAFm tay; tay ph\u1EA3i g\u1EA7n tsuba nh\u01B0ng kh\xF4ng ch\u1EA1m tsuba; hai tay c\xE1ch nhau m\u1ED9t t\u1EDBi m\u1ED9t n\u1EAFm r\u01B0\u1EE1i tay. Ch\u1EEF V gi\u1EEFa ng\xF3n c\xE1i v\xE0 ng\xF3n tr\u1ECF c\u1EE7a c\u1EA3 hai tay n\u1EB1m tr\xEAn \u0111\u1EC9nh chu\xF4i; d\xE2y <strong>tsuru</strong> \u1EDF m\u1EB7t tr\xEAn c\u1EE7a ki\u1EBFm.</li>
<li><strong>Kensen:</strong> \u0111\u1EA7u ki\u1EBFm (<strong>kensen</strong>, \u5263\u5148) ch\u0129a v\xE0o c\u1ED5 h\u1ECDng \u0111\u1ED1i th\u1EE7, \u0111\xFAng \u0111\u01B0\u1EDDng gi\u1EEFa, trong kho\u1EA3ng t\u1EEB h\u1ECDng t\u1EDBi l\xF4ng m\xE0y.</li>
<li><strong>Khu\u1EF7u tay:</strong> c\u1EB3ng tay tr\xE1i kh\xF4ng ch\u1EA1m v\xE0o do \u2014 ph\u1EA3i h\u1EDF ra \u0111\u1EC3 tay tr\xE1i c\xF2n ph\xE1t l\u1EF1c \u0111\u01B0\u1EE3c.</li>
</ul>
<h3>V\xEC sao chudan l\xE0 th\u1EBF g\u1ED1c</h3>
<p>Chudan v\u1EEBa th\u1EE7 v\u1EEBa c\xF4ng: kensen ch\u0129a h\u1ECDng khi\u1EBFn \u0111\u1ED1i th\u1EE7 kh\xF3 v\xE0o, m\xE0 m\xECnh th\xEC \u0111\xE1nh \u0111\u01B0\u1EE3c c\u1EA3 b\u1ED1n m\u1EE5c ti\xEAu \u2014 men, kote, do, tsuki \u2014 ch\u1EC9 b\u1EB1ng m\u1ED9t b\u01B0\u1EDBc lao l\xEAn. Ng\u01B0\u1EDDi m\u1EDBi t\u1EADp n\xEAn \u0111\u1EE9ng chudan cho t\u1EDBi khi th\xE0nh ph\u1EA3n x\u1EA1 r\u1ED3i m\u1EDBi h\u1ECDc c\xE1c th\u1EBF kh\xE1c.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/p1-chudan.webp" alt="T\u01B0 th\u1EBF chudan nh\xECn ngang"><figcaption>T\u01B0 th\u1EBF chudan nh\xECn ngang</figcaption></figure>
<p><em>Chudan-no-kamae nh\xECn ngang: ch\xE2n ph\u1EA3i tr\u01B0\u1EDBc, g\xF3t tr\xE1i h\u01A1i nh\u1EA5c, ki\u1EBFm ngang r\u1ED1n, \u0111\u1EA7u ki\u1EBFm ch\u0129a v\u1EC1 tr\u01B0\u1EDBc. Art anime theo style game.</em></p>`,video:[{id:"0Hat0im3zt0",title:"Kendo Basics: Fighting Stance, or Kamae and Sonkyo - The Kendo Show",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher th\u1ECB ph\u1EA1m chudan-no-kamae: v\u1ECB tr\xED ch\xE2n, tay c\u1EA7m shinai, m\u0169i ki\u1EBFm h\u01B0\u1EDBng h\u1ECDng \u0111\u1ED1i th\u1EE7, v\xE0 c\xE1ch \u0111\u1EE9ng l\xEAn t\u1EEB sonkyo."}]},{n:8,title:"Ashi-sabaki v\xE0 Fumikomi",kicker:"T\u01B0 th\u1EBF",html:`<p>Kendo \u0111\xE1nh b\u1EB1ng ch\xE2n tr\u01B0\u1EDBc khi \u0111\xE1nh b\u1EB1ng ki\u1EBFm. B\u01B0\u1EDBc ch\xE2n \u0111\xFAng th\xEC \u0111\xF2n m\u1EDBi t\u1EDBi \u0111\xFAng l\xFAc, \u0111\xFAng ch\u1ED7; b\u01B0\u1EDBc ch\xE2n sai th\xEC ki\u1EBFm c\xF3 nhanh c\u0169ng h\u1EE5t.</p>
<h3>Ashi-sabaki \u2014 c\xE1ch di chuy\u1EC3n ch\xE2n</h3>
<p><strong>Ashi-sabaki</strong> (\u8DB3\u3055\u3070\u304D) l\xE0 c\xE1ch di chuy\u1EC3n ch\xE2n trong kendo. Ba c\xE1ch c\u01A1 b\u1EA3n:</p>
<ul>
<li><strong>Okuri-ashi</strong> (\u9001\u308A\u8DB3): b\u01B0\u1EDBc tr\u01B0\u1EE3t \u2014 ch\xE2n l\u01B0\u1EDBt tr\xEAn s\xE0n, ch\xE2n ph\u1EA3i lu\xF4n \u1EDF tr\u01B0\u1EDBc ch\xE2n tr\xE1i, hai ch\xE2n kh\xF4ng bao gi\u1EDD b\u1EAFt ch\xE9o nhau. \u0110\xE2y l\xE0 c\xE1ch di chuy\u1EC3n ch\xEDnh, d\xF9ng \u0111\u1EC3 ti\u1EBFn, l\xF9i v\xE0 gi\u1EEF kho\u1EA3ng c\xE1ch.</li>
<li><strong>Suri-ashi</strong> (\u647A\u308A\u8DB3): b\u01B0\u1EDBc tr\u01B0\u1EE3t s\xE1t s\xE0n, ch\xE2n g\u1EA7n nh\u01B0 kh\xF4ng nh\u1EA5c kh\u1ECFi m\u1EB7t \u0111\u1EA5t \u2014 d\xF9ng khi di chuy\u1EC3n ch\u1EADm, gi\u1EEF th\u1EBF.</li>
<li><strong>Hiraki-ashi</strong> (\u958B\u304D\u8DB3): b\u01B0\u1EDBc ch\xE9o sang tr\xE1i ho\u1EB7c sang ph\u1EA3i khi \u0111i v\xF2ng quanh \u0111\u1ED1i th\u1EE7.</li>
</ul>
<p>D\xF9 di chuy\u1EC3n ki\u1EC3u n\xE0o, g\xF3t ch\xE2n tr\xE1i v\u1EABn h\u01A1i nh\u1EA5c, kensen gi\u1EEF v\u1EEFng \u1EDF h\u1ECDng \u0111\u1ED1i th\u1EE7, th\xE2n kh\xF4ng nh\u1EA5p nh\xF4 l\xEAn xu\u1ED1ng.</p>
<h3>Fumikomi \u2014 b\u01B0\u1EDBc d\u1EADm lao</h3>
<p><strong>Fumikomi</strong> (\u8E0F\u307F\u8FBC\u307F) l\xE0 b\u01B0\u1EDBc d\u1EADm lao v\u1EC1 tr\u01B0\u1EDBc, \u0111i k\xE8m v\u1EDBi \u0111\xF2n \u0111\xE1nh:</p>
<ul>
<li><strong>Ch\xE2n tr\xE1i \u0111\u1EA1p s\xE0n b\u1EB1ng m\u0169i ch\xE2n</strong>, \u0111\u1EA9y ng\u01B0\u1EDDi lao v\u1EC1 tr\u01B0\u1EDBc.</li>
<li><strong>Ch\xE2n ph\u1EA3i d\u1EADm xu\u1ED1ng ph\u1EB3ng</strong> \u2014 c\u1EA3 b\xE0n ch\xE2n ch\u1EA1m s\xE0n c\xF9ng l\xFAc, t\u1EA1o ti\u1EBFng d\u1EADm r\xF5 r\xE0ng.</li>
<li>Th\xE2n lao th\u1EA5p v\u1EC1 tr\u01B0\u1EDBc, ch\xE2n tr\xE1i du\u1ED7i d\xE0i ph\xEDa sau, ch\u1EC9 m\u0169i ch\xE2n ch\u1EA1m s\xE0n.</li>
</ul>
<p>Fumikomi kh\xF4ng ph\u1EA3i b\u01B0\u1EDBc d\xE0i cho c\xF3 \u2014 \u0111\xF3 l\xE0 ngu\u1ED3n l\u1EF1c c\u1EE7a \u0111\xF2n. L\u1EF1c t\u1EEB ch\xE2n tr\xE1i \u0111\u1EA1p, truy\u1EC1n qua h\xF4ng, qua vai, t\u1EDBi ki\u1EBFm. \u0110\xF2n men m\xE0 thi\u1EBFu fumikomi th\xEC ch\u1EC9 c\xF2n c\xE1nh tay vung, y\u1EBFu v\xE0 ch\u1EADm.</p>
<h3>T\u1EADp b\u01B0\u1EDBc ch\xE2n</h3>
<ul>
<li>T\u1EADp okuri-ashi kh\xF4ng ki\u1EBFm tr\u01B0\u1EDBc: tr\u01B0\u1EE3t ch\xE2n tr\xEAn s\xE0n, gi\u1EEF l\u01B0ng th\u1EB3ng, gi\u1EEF hai ch\xE2n kh\xF4ng b\u1EAFt ch\xE9o.</li>
<li>T\u1EADp fumikomi t\u1EA1i ch\u1ED7: \u0111\u1EA1p m\u0169i ch\xE2n tr\xE1i, d\u1EADm ph\u1EB3ng ch\xE2n ph\u1EA3i, nghe ti\u1EBFng d\u1EADm \u0111\u1EC1u.</li>
<li>T\u1EADp fumikomi k\xE8m vung ki\u1EBFm ch\u1EADm, r\u1ED3i nhanh d\u1EA7n \u2014 ch\xE2n t\u1EDBi c\xF9ng l\xFAc v\u1EDBi ki\u1EBFm ch\u1EA1m m\u1EE5c ti\xEAu. Ch\xE2n t\u1EDBi tr\u01B0\u1EDBc th\xEC \u0111\xF2n non; ki\u1EBFm t\u1EDBi tr\u01B0\u1EDBc th\xEC \u0111\xF2n kh\xF4ng c\xF3 l\u1EF1c.</li>
</ul>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/fumikomi-real.webp" alt="\u1EA2nh th\u1EADt: b\u01B0\u1EDBc d\u1EADm fumikomi"><figcaption>\u1EA2nh th\u1EADt: b\u01B0\u1EDBc d\u1EADm fumikomi</figcaption></figure>
<p><em>\u1EA2nh th\u1EADt: ch\xE2n ph\u1EA3i d\u1EADm ph\u1EB3ng ph\xEDa tr\u01B0\u1EDBc, ch\xE2n tr\xE1i du\u1ED7i d\xE0i ph\xEDa sau ch\u1EC9 m\u0169i ch\xE2n ch\u1EA1m s\xE0n. Ngu\u1ED3n: \u1EA3nh t\u01B0 li\u1EC7u t\u1EADp luy\u1EC7n kendo.</em></p>`,video:[{id:"oSp56_K1q7Y",title:"Tip of the Week - Fumikomi",channel:"KendoWorld",shows:"Th\u1ECB ph\u1EA1m fumikomi (b\u01B0\u1EDBc d\u1EADm): c\xE1ch d\u1EADm ch\xE2n ph\u1EA3i, ph\u1ED1i h\u1EE3p ch\xE2n-tr\xE1i v\xE0 nh\xE1t ch\xE9m, k\xE8m l\u1ED7i th\u01B0\u1EDDng g\u1EB7p \u1EDF m\u1ECDi tr\xECnh \u0111\u1ED9."}]},{n:9,title:"Maai \u2014 kho\u1EA3ng c\xE1ch",kicker:"Kho\u1EA3ng c\xE1ch v\xE0 \xE9p",html:`<p><strong>Maai</strong> (\u9593\u5408\u3044) l\xE0 kho\u1EA3ng c\xE1ch gi\u1EEFa hai ki\u1EBFm s\u0129 \u2014 v\xE0 l\xE0 m\u1ED9t trong nh\u1EEFng kh\xE1i ni\u1EC7m quan tr\u1ECDng nh\u1EA5t c\u1EE7a kendo. \u0110\xF2n \u0111\xE1nh \u0111\xFAng k\u0129 thu\u1EADt m\xE0 sai kho\u1EA3ng c\xE1ch th\xEC v\u1EABn h\u1EE5t; \u0111\xF2n \u0111\xE1nh \u0111\xFAng kho\u1EA3ng c\xE1ch th\xEC n\u1EEDa k\u0129 thu\u1EADt c\u0169ng c\xF3 th\u1EC3 tr\xFAng.</p>
<h3>Ba kho\u1EA3ng c\xE1ch</h3>
<ul>
<li><strong>Toma</strong> (\u9060\u9593, kho\u1EA3ng xa): \u0111\u1EE9ng ngo\xE0i t\u1EA7m \u0111\xE1nh. \u0110\xF2n n\xE0o t\u1EEB \u0111\xE2y c\u0169ng h\u1EE5t \u2014 tr\u1EEB \u0111\xF2n c\u1EE7a ng\u01B0\u1EDDi \u0111\xE1nh <strong>jodan</strong> (xem trang 22), v\u1ED1n \u0111\xE1nh \u0111\u01B0\u1EE3c t\u1EEB xa h\u01A1n. Toma l\xE0 l\xFAc quan s\xE1t, gi\u1EEF th\u1EBF, ch\u1EDD th\u1EDDi c\u01A1.</li>
<li><strong>Issoku-itto-no-maai</strong> (\u4E00\u8DB3\u4E00\u5200\u306E\u9593\u5408\u3044, kho\u1EA3ng m\u1ED9t b\u01B0\u1EDBc \u2013 m\u1ED9t ki\u1EBFm): kho\u1EA3ng c\xE1ch chu\u1EA9n c\u1EE7a kendo \u2014 ch\u1EC9 c\u1EA7n m\u1ED9t b\u01B0\u1EDBc <strong>fumikomi</strong> l\xE0 ki\u1EBFm t\u1EDBi \u0111\u1ED1i th\u1EE7. \u0110\xE2y l\xE0 kho\u1EA3ng c\xE1ch c\u1EE7a h\u1EA7u h\u1EBFt c\xE1c \u0111\xF2n trong s\xE1ch n\xE0y.</li>
<li><strong>Chika-ma</strong> (\u8FD1\u9593, kho\u1EA3ng g\u1EA7n): \u0111\u1EE9ng s\xE1t nhau, ki\u1EBFm g\u1EA7n nh\u01B0 ch\u1EA1m nhau. \u1EDE \u0111\xE2y ch\u1EC9 c\xF2n \u0111\xF2n nhanh, \u0111\xF2n ng\u1EAFn v\xE0 <strong>tsuki</strong> l\xE0 hi\u1EC7u qu\u1EA3; \u0111\xF2n vung l\u1EDBn kh\xF4ng c\xF2n ch\u1ED7 \u0111\u1EC3 vung.</li>
</ul>
<p>Khi hai b\xEAn \xE1p s\xE1t t\u1EDBi m\u1EE9c tsuba ch\u1EA1m nhau, g\u1ECDi l\xE0 <strong>tsubazeriai</strong> (\u9354\u305C\u308A\u5408\u3044). T\u1EEB tsubazeriai ch\u1EC9 n\xEAn \u0111\xE1nh \u0111\xF2n r\xFAt lui (<strong>hiki-waza</strong>, trang 21) ho\u1EB7c t\xE1ch ra l\u1EA5y l\u1EA1i kho\u1EA3ng c\xE1ch \u2014 vung ki\u1EBFm l\u1EDBn \u1EDF kho\u1EA3ng n\xE0y l\xE0 t\u1EF1 l\u1ED9 s\u01A1 h\u1EDF.</p>
<h3>C\xE1ch c\u1EA3m nh\u1EADn kho\u1EA3ng c\xE1ch</h3>
<ul>
<li>Kho\u1EA3ng c\xE1ch kh\xF4ng \u0111o b\u1EB1ng m\u1EAFt m\xE0 \u0111o b\u1EB1ng ch\xE2n: t\u1EEB issoku-itto-no-maai, m\u1ED9t b\u01B0\u1EDBc fumikomi l\xE0 t\u1EDBi \u2014 n\u1EBFu b\u01B0\u1EDBc m\u1ED9t b\u01B0\u1EDBc m\xE0 ki\u1EBFm ch\u01B0a t\u1EDBi, b\u1EA1n \u0111ang \u1EDF toma.</li>
<li>Kensen l\xE0 th\u01B0\u1EDBc \u0111o: ch\u0129a kensen v\xE0o h\u1ECDng \u0111\u1ED1i th\u1EE7, c\u1EA3m nh\u1EADn \u0111\u1EA7u ki\u1EBFm c\u1EE7a \u0111\u1ED1i th\u1EE7 \u0111ang \u1EDF \u0111\xE2u so v\u1EDBi m\xECnh.</li>
<li>Lu\xF4n di chuy\u1EC3n b\u1EB1ng okuri-ashi \u0111\u1EC3 gi\u1EEF kho\u1EA3ng c\xE1ch, kh\xF4ng \u0111\u1EE9ng y\xEAn ch\u1EDD \u0111\u1ED1i th\u1EE7 t\u1EF1 t\u1EDBi.</li>
<li>Kho\u1EA3ng c\xE1ch thay \u0111\u1ED5i theo t\u1EEBng ng\u01B0\u1EDDi: ng\u01B0\u1EDDi cao, tay d\xE0i, ki\u1EBFm d\xE0i th\xEC maai c\u1EE7a h\u1ECD kh\xE1c m\xECnh. V\xE0o s\xE2n v\u1EDBi ng\u01B0\u1EDDi l\u1EA1, d\xE0nh v\xE0i nh\u1ECBp \u0111\u1EA7u \u0111\u1EC3 \u0111o kho\u1EA3ng c\xE1ch c\u1EE7a h\u1ECD.</li>
</ul>
<p>Ng\u01B0\u1EDDi gi\u1ECFi kendo kh\xF4ng ph\u1EA3i ng\u01B0\u1EDDi vung ki\u1EBFm nhanh nh\u1EA5t \u2014 l\xE0 ng\u01B0\u1EDDi lu\xF4n \u0111\u1EE9ng \u1EDF \u0111\xFAng kho\u1EA3ng c\xE1ch khi ra \u0111\xF2n.</p>`,video:[{id:"dK38SEbYjkk",title:"Why Nobody Teaches Kendo Distance Control Like THIS. - \u9593\u5408\u3044",channel:"Nito Kendo Laboratory @ Silicon Valley",shows:"Gi\u1EA3ng + th\u1ECB ph\u1EA1m maai v\u1EDBi b\u1EA1n t\u1EADp trong dojo: issoku-itto, to-ma, chika-ma, kho\u1EA3ng c\xE1ch t\xE2m l\xFD v\xE0 4 b\xE0i drill \u0111o kho\u1EA3ng c\xE1ch b\u1EB1ng shinai."}]},{n:10,title:"Seme \u2014 \xE9p \u0111\u1ED1i th\u1EE7",kicker:"Kho\u1EA3ng c\xE1ch v\xE0 \xE9p",html:`<p><strong>Seme</strong> (\u653B\u3081) l\xE0 \xE9p \u0111\u1ED1i th\u1EE7 \u2014 d\u1ED3n kh\xED th\u1EBF, d\u1ED3n ki\u1EBFm, d\u1ED3n b\u01B0\u1EDBc ch\xE2n v\u1EC1 ph\xEDa \u0111\u1ED1i th\u1EE7 cho t\u1EDBi khi \u0111\u1ED1i th\u1EE7 ph\u1EA3i \u0111\u1ED9ng \u0111\u1EADy, l\u1ED9 s\u01A1 h\u1EDF, r\u1ED3i \u0111\xE1nh v\xE0o s\u01A1 h\u1EDF \u0111\xF3. Ng\u01B0\u1EDDi m\u1EDBi t\u1EADp th\u01B0\u1EDDng ch\u1EC9 bi\u1EBFt ch\u1EDD \u0111\u1ED1i th\u1EE7 \u0111\xE1nh r\u1ED3i \u0111\u1EE1; ng\u01B0\u1EDDi bi\u1EBFt seme th\xEC t\u1EF1 t\u1EA1o ra th\u1EDDi c\u01A1 cho m\xECnh.</p>
<h3>\xC9p l\xE0 g\xEC</h3>
<p>\xC9p kh\xF4ng ph\u1EA3i l\xE0 m\u1ED9t \u0111\xF2n \u0111\xE1nh. Khi \xE9p, b\u1EA1n b\u01B0\u1EDBc nh\u1ECF b\u1EB1ng okuri-ashi v\u1EC1 tr\u01B0\u1EDBc, kensen \u1EA5n v\u1EC1 ph\xEDa h\u1ECDng v\xE0 \u0111\u01B0\u1EDDng gi\u1EEFa c\u1EE7a \u0111\u1ED1i th\u1EE7, tr\u1ECDng l\u01B0\u1EE3ng d\u1ED3n v\u1EC1 tr\u01B0\u1EDBc, ki\u1EBFm gi\u1EEF v\u1EEFng kh\xF4ng rung. \u0110\u1ED1i th\u1EE7 c\u1EA3m th\u1EA5y b\u1ECB d\u1ED3n s\u1EBD ph\u1EA3i l\xE0m g\xEC \u0111\xF3 \u2014 l\xF9i, \u0111\u1EE1, ho\u1EB7c \u0111\xE1nh v\u1ED9i \u2014 v\xE0 ch\xEDnh l\xFAc \u0111\xF3 s\u01A1 h\u1EDF xu\u1EA5t hi\u1EC7n.</p>
<h3>Ba t\u1EA7ng c\u1EE7a seme</h3>
<p>Seme c\xF3 ba t\u1EA7ng, t\u1EEB ngo\xE0i v\xE0o trong:</p>
<ul>
<li><strong>Ki o korosu</strong> (di\u1EC7t kh\xED): \xE9p b\u1EB1ng kh\xED th\u1EBF \u2014 kiai, \xE1nh m\u1EAFt, b\u01B0\u1EDBc ch\xE2n d\u1ED3n d\u1EADp l\xE0m \u0111\u1ED1i th\u1EE7 ch\xF9n l\u1EA1i.</li>
<li><strong>Waza o korosu</strong> (di\u1EC7t k\u0129): \xE9p \u0111\u1EC3 \u0111\u1ED1i th\u1EE7 kh\xF4ng ra \u0111\u01B0\u1EE3c \u0111\xF2n \u2014 m\u1ED7i l\u1EA7n \u0111\u1ED1i th\u1EE7 v\u1EEBa kh\u1EDFi \u0111\xF2n th\xEC kensen c\u1EE7a b\u1EA1n \u0111\xE3 ch\u1EB7n s\u1EB5n \u0111\u01B0\u1EDDng \u0111\xF3.</li>
<li><strong>Ken o korosu</strong> (di\u1EC7t ki\u1EBFm): \xE9p b\u1EB1ng ki\u1EBFm \u2014 kensen c\u1EE7a b\u1EA1n \u0111\xE8 l\xEAn \u0111\u01B0\u1EDDng gi\u1EEFa, kh\u1ED1ng ch\u1EBF ki\u1EBFm \u0111\u1ED1i th\u1EE7, khi\u1EBFn ki\u1EBFm c\u1EE7a h\u1ECD kh\xF4ng c\xF2n t\u1EF1 do.</li>
</ul>
<p>Ba t\u1EA7ng n\xE0y \u0111i c\xF9ng nhau: kh\xED th\u1EBF m\u1EDF \u0111\u01B0\u1EDDng, ki\u1EBFm kh\u1ED1ng ch\u1EBF, v\xE0 \u0111\xF2n k\u1EBFt th\xFAc khi \u0111\u1ED1i th\u1EE7 m\u1EA5t th\u1EBF.</p>
<h3>Kuzushi, tame v\xE0 kiai</h3>
<ul>
<li><strong>Kuzushi</strong> (\u5D29\u3057, ph\xE1 th\u1EBF): tr\u1EA1ng th\xE1i \u0111\u1ED1i th\u1EE7 m\u1EA5t th\u1EBF \u2014 m\u1EA5t th\u0103ng b\u1EB1ng, m\u1EA5t nh\u1ECBp, m\u1EA5t b\xECnh t\u0129nh. \u0110\xF2n \u0111\xE1nh v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 kuzushi th\xEC d\u1EC5 tr\xFAng nh\u1EA5t.</li>
<li><strong>Tame</strong> (\u6E9C\u3081): gi\u1EEF l\u1EA1i m\u1ED9t nh\u1ECBp \u2014 \xE9p t\u1EDBi, d\u1EEBng l\u1EA1i m\u1ED9t ch\xFAt \u0111\u1EC3 \u0111\u1ED1i th\u1EE7 l\u1ED9 s\u01A1 h\u1EDF, r\u1ED3i m\u1EDBi \u0111\xE1nh. Ng\u01B0\u1EDDi \u0111\xE1nh v\u1ED9i th\u01B0\u1EDDng \u0111\xE1nh v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 c\xF2n v\u1EEFng.</li>
<li><strong>Kiai</strong> (\u6C17\u5408): ti\u1EBFng h\xE9t l\xFAc ra \u0111\xF2n. Kiai kh\xF4ng ph\u1EA3i h\xE9t cho to \u2014 \u0111\xF3 l\xE0 l\xFAc kh\xED th\u1EBF d\u1ED3n h\u1EBFt ra ngo\xE0i c\xF9ng v\u1EDBi \u0111\xF2n. \u0110\xF2n kh\xF4ng c\xF3 kiai th\xEC thi\u1EBFu kh\xED, kh\xF3 \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m (xem trang 24).</li>
</ul>
<p>T\u1EADp seme: \u0111\u1EE9ng \u1EDF issoku-itto-no-maai, b\u01B0\u1EDBc nh\u1ECF v\u1EC1 tr\u01B0\u1EDBc, kensen kh\xF4ng rung, gi\u1EEF ba nh\u1ECBp th\u1EDF r\u1ED3i m\u1EDBi \u0111\xE1nh. \xC9p m\xE0 ki\u1EBFm rung, vai g\u1ED3ng, b\u01B0\u1EDBc ch\xE2n lo\u1EA1n th\xEC kh\xF4ng ph\u1EA3i seme \u2014 \u0111\xF3 l\xE0 d\u1ECDa su\xF4ng.</p>`,video:[]},{n:11,title:"Men \u2014 b\u1ED5 \u0111\u1EA7u (ph\u1EA7n 1)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p><strong>Men-uchi</strong> (\u9762\u6253\u3061) l\xE0 \u0111\xF2n b\u1ED5 v\xE0o \u0111\u1EA7u \u0111\u1ED1i th\u1EE7 \u2014 \u0111\xF2n c\u01A1 b\u1EA3n nh\u1EA5t, c\u0169ng l\xE0 \u0111\xF2n ghi \u0111i\u1EC3m nhi\u1EC1u nh\u1EA5t trong thi \u0111\u1EA5u. H\u1ECDc men cho \u0111\xFAng th\xEC c\xE1c \u0111\xF2n kh\xE1c \u0111\u1EC1u c\xF3 g\u1ED1c \u0111\u1EC3 h\u1ECDc theo, v\xEC men ch\u1EE9a \u0111\u1EE7 c\u1EA3 n\u0103m b\u01B0\u1EDBc c\u1EE7a m\u1ED9t \u0111\xF2n kendo.</p>
<p>M\u1EE5c ti\xEAu c\u1EE7a men l\xE0 \u0111\u1EC9nh gi\u1EEFa c\u1EE7a men \u0111\u1ED1i th\u1EE7. \u0110\xF2n b\u1ED5 xu\u1ED1ng t\u1EEB tr\xEAn cao, hai tay c\xF9ng \u0111\u1EA9y ki\u1EBFm, k\xE8m b\u01B0\u1EDBc d\u1EADm fumikomi v\xE0 ti\u1EBFng kiai l\xFAc ch\u1EA1m \u0111\xF2n.</p>
<h3>C\xE1c b\u01B0\u1EDBc ra \u0111\xF2n</h3>
<h4>1. Chudan-no-kamae \u2014 \u0111\u1EE9ng th\u1EBF</h4>
<p>B\u1EAFt \u0111\u1EA7u t\u1EEB <strong>chudan-no-kamae</strong> (\u4E2D\u6BB5\u306E\u69CB\u3048) \u1EDF kho\u1EA3ng <strong>issoku-itto-no-maai</strong>: ch\xE2n ph\u1EA3i tr\u01B0\u1EDBc, g\xF3t tr\xE1i nh\u1EA5c, kensen ch\u0129a h\u1ECDng \u0111\u1ED1i th\u1EE7, tay tr\xE1i c\xE1ch th\xE2n m\u1ED9t n\u1EAFm tay. \u0110\u1EEBng v\u1ED9i \u0111\xE1nh t\u1EEB toma \u2014 m\u1ED9t b\u01B0\u1EDBc fumikomi kh\xF4ng t\u1EDBi th\xEC \u0111\xF2n h\u1EE5t, m\xE0 h\u1EE5t th\xEC l\u1ED9 s\u01A1 h\u1EDF l\u1EDBn. \u0110\u1EE3i \u0111\xFAng kho\u1EA3ng c\xE1ch, ho\u1EB7c d\xF9ng seme \xE9p \u0111\u1ED1i th\u1EE7 v\xE0o \u0111\xFAng kho\u1EA3ng c\xE1ch r\u1ED3i m\u1EDBi ra \u0111\xF2n.</p>
<h4>2. Furikaburi \u2014 gi\u01A1 ki\u1EBFm</h4>
<p><strong>Furikaburi</strong> (\u632F\u308A\u304B\u3076\u308A) l\xE0 gi\u01A1 ki\u1EBFm l\xEAn: hai tay gi\u01A1 l\xEAn t\u1EDBi khi n\u1EAFm tay tr\xE1i cao h\u01A1n tr\xE1n kho\u1EA3ng m\u1ED9t n\u1EAFm tay, ki\u1EBFm nghi\xEAng kho\u1EA3ng 45\xB0 l\xEAn v\xE0 ra sau. \u0110\u1EA7u kh\xF4ng c\xFAi v\u1EC1 tr\u01B0\u1EDBc, ng\xF3n c\xE1i tay tr\xE1i lu\xF4n \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa c\u01A1 th\u1EC3. Ch\xE2n gi\u1EEF nguy\xEAn chudan \u2014 kh\xF4ng \u0111\u1ED5i ch\xE2n khi gi\u01A1 ki\u1EBFm.</p>
<p>Gi\u01A1 v\u1EEBa \u0111\u1EE7 th\xF4i: gi\u01A1 qu\xE1 cao th\xEC ki\u1EBFm \u0111i \u0111\u01B0\u1EDDng d\xE0i, \u0111\xF2n ch\u1EADm; gi\u01A1 qu\xE1 th\u1EA5p th\xEC kh\xF4ng \u0111\u1EE7 l\u1EF1c b\u1ED5 xu\u1ED1ng.</p>
<h4>3. Fumikomi \u2014 b\u01B0\u1EDBc d\u1EADm lao</h4>
<p><strong>Fumikomi</strong> (\u8E0F\u307F\u8FBC\u307F): ch\xE2n tr\xE1i \u0111\u1EA1p s\xE0n b\u1EB1ng m\u0169i ch\xE2n \u0111\u1EA9y ng\u01B0\u1EDDi lao v\u1EC1 tr\u01B0\u1EDBc, ch\xE2n ph\u1EA3i d\u1EADm xu\u1ED1ng ph\u1EB3ng \u2014 c\u1EA3 b\xE0n ch\xE2n ch\u1EA1m s\xE0n. Th\xE2n lao th\u1EA5p v\u1EC1 tr\u01B0\u1EDBc, ch\xE2n tr\xE1i du\u1ED7i d\xE0i ph\xEDa sau.</p>
<h4>4. Datotsu \u2014 ch\u1EA1m \u0111\xF2n</h4>
<p><strong>Datotsu</strong> (\u6253\u7A81): t\u1EEB furikaburi b\u1ED5 xu\u1ED1ng \u2014 hai tay ch\u1EE5m l\u1EA1i c\xF9ng \u0111\u1EA9y xu\u1ED1ng, kensen \u0111\xE1p \u0111\xFAng \u0111\u1EC9nh gi\u1EEFa men \u0111\u1ED1i th\u1EE7. Tay ph\u1EA3i ch\u1EC9 si\u1EBFt ch\u1EB7t l\xFAc n\xE0y. H\xE9t <strong>kiai</strong> (\u6C17\u5408) \u0111\xFAng l\xFAc ki\u1EBFm ch\u1EA1m m\u1EE5c ti\xEAu. \u0110\xF2n ch\u1EA1m b\u1EB1ng <strong>datotsu-bu</strong> c\u1EE7a shinai, \u0111\u01B0\u1EDDng ki\u1EBFm th\u1EB3ng, kh\xF4ng ch\xE9m ch\xE9o.</p>
<h4>5. Zanshin \u2014 gi\u1EEF c\u1EA3nh gi\xE1c</h4>
<p><strong>Zanshin</strong> (\u6B8B\u5FC3): sau khi ch\xE9m tr\xFAng, b\u0103ng qua \u0111\u1ED1i th\u1EE7 (<strong>nukeru</strong>, \u629C\u3051\u308B) r\u1ED3i v\u1EABn gi\u1EEF c\u1EA3nh gi\xE1c \u2014 th\xE2n v\u1EABn h\u01B0\u1EDBng v\u1EC1 ph\xEDa \u0111\u1ED1i th\u1EE7, ki\u1EBFm s\u1EB5n s\xE0ng. Xoay ng\u01B0\u1EDDi tr\xEAn ch\xE2n ph\u1EA3i \u0111\u1EC3 quay l\u1EA1i \u0111\u1ED1i m\u1EB7t, r\u1ED3i l\xF9i hai b\u01B0\u1EDBc nh\u1ECF okuri-ashi v\u1EC1 v\u1ECB tr\xED c\u0169, v\u1EC1 chudan.</p>
<h3>S\u01A1 \u0111\u1ED3 t\u1EEBng b\u01B0\u1EDBc</h3>
<p>Nh\xECn to\xE0n b\u1ED9 \u0111\xF2n men nh\u01B0 m\u1ED9t \u0111\u01B0\u1EDDng th\u1EB3ng duy nh\u1EA5t, kh\xF4ng ph\u1EA3i n\u0103m vi\u1EC7c r\u1EDDi nhau:</p>
<p>\`\`<code> chudan (kensen \u1EDF h\u1ECDng, g\xF3t tr\xE1i nh\u1EA5c) \u2192 furikaburi (n\u1EAFm tr\xE1i tr\xEAn tr\xE1n, ki\u1EBFm 45\xB0 ra sau) \u2192 fumikomi (tr\xE1i \u0111\u1EA1p m\u0169i ch\xE2n, ph\u1EA3i d\u1EADm ph\u1EB3ng) \u2192 datotsu (hai tay ch\u1EE5m, kensen \u0111\xE1p \u0111\u1EC9nh men + kiai) \u2192 zanshin (b\u0103ng qua, xoay tr\xEAn ch\xE2n ph\u1EA3i, l\xF9i 2 b\u01B0\u1EDBc, v\u1EC1 chudan) </code>\`\`</p>
<p>Nh\u1ECBp c\u1EE7a \u0111\xF2n: gi\u01A1 ki\u1EBFm l\xE0 h\xEDt v\xE0o, b\u1ED5 xu\u1ED1ng l\xE0 th\u1EDF ra c\xF9ng ti\u1EBFng kiai. Gi\u01A1 ch\u1EADm, b\u1ED5 nhanh \u2014 ng\u01B0\u1EDDi m\u1EDBi hay l\xE0m ng\u01B0\u1EE3c l\u1EA1i, gi\u01A1 v\u1ED9i r\u1ED3i b\u1ED5 ch\u1EADm, \u0111\xF2n v\u1EEBa l\u1ED9 v\u1EEBa y\u1EBFu. T\u1EADp men ch\u1EADm m\u01B0\u1EDDi l\u1EA7n \u0111\xFAng c\xF2n h\u01A1n t\u1EADp nhanh m\u1ED9t tr\u0103m l\u1EA7n sai: khi \u0111\xE3 \u0111\xFAng, t\u1ED1c \u0111\u1ED9 t\u1EF1 \u0111\u1EBFn theo.</p>
<h3>Khi n\xE0o \u0111\xE1nh men</h3>
<p>Men \u0111\xE1nh khi \u0111\u1ED1i th\u1EE7 v\u1EEBa l\u1ED9 \u0111\u1EC9nh \u0111\u1EA7u: l\xFAc \u0111\u1ED1i th\u1EE7 gi\u01A1 ki\u1EBFm l\xEAn \u0111\xE1nh m\xECnh, l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa \u0111\xE1nh h\u1EE5t, ho\u1EB7c l\xFAc m\xECnh \u0111\xE3 \xE9p (seme) l\xE0m \u0111\u1ED1i th\u1EE7 l\xF9i v\xE0 m\u1EA5t th\u1EBF. \u0110\u1EEBng \u0111\xE1nh men v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 \u0111ang th\u1EE7 v\u1EEFng \u1EDF chudan \u2014 kensen c\u1EE7a h\u1ECD \u0111ang ch\u0129a v\xE0o h\u1ECDng m\xECnh, \u0111\xF2n men c\u1EE7a m\xECnh ph\u1EA3i \u0111i qua ki\u1EBFm c\u1EE7a h\u1ECD m\u1EDBi t\u1EDBi \u0111\u01B0\u1EE3c.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/rig-sheet1.webp" alt="S\u01A1 \u0111\u1ED3 c\xE1c b\u01B0\u1EDBc men"><figcaption>S\u01A1 \u0111\u1ED3 c\xE1c b\u01B0\u1EDBc men</figcaption></figure>
<p><em>S\u01A1 \u0111\u1ED3 anime: chudan \u2192 gi\u01A1 ki\u1EBFm (furikaburi) \u2192 b\u1ED5 men. T\u01B0 th\u1EBF theo POSES-STUDY.</em></p>`,video:[{id:"JhicK0xKXsU",title:"Improve Your Men Strikes in 3 Simple Steps | Kendo Lesson",channel:"KendoStar - The Kendo Show",shows:"3 b\xE0i t\u1EADp c\u1EA3i thi\u1EC7n men-uchi: ph\u1ED1i h\u1EE3p ki\u1EBFm-th\xE2n (ken-tai-itchi), gi\u01A1 ki\u1EBFm, b\u01B0\u1EDBc v\xE0o v\xE0 ch\xE9m \u0111\u1EA7u v\u1EDBi kiai."}]},{n:12,title:"Men \u2014 b\u1ED5 \u0111\u1EA7u (ph\u1EA7n 2)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p>\u0110\xF2n men nh\xECn th\xEC \u0111\u01A1n gi\u1EA3n \u2014 gi\u01A1 ki\u1EBFm l\xEAn, b\u1ED5 xu\u1ED1ng \u2014 nh\u01B0ng ph\u1EA7n l\u1EDBn l\u1ED7i c\u1EE7a ng\u01B0\u1EDDi m\u1EDBi \u0111\u1EC1u n\u1EB1m \u1EDF \u0111\xF2n n\xE0y. Trang n\xE0y \u0111\u1ED1i chi\u1EBFu l\u1EA1i nh\u1EEFng \u0111i\u1EC3m ph\u1EA3i nh\u1EDB v\xE0 nh\u1EEFng l\u1ED7i hay g\u1EB7p nh\u1EA5t.</p>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>\u0110\xFAng kho\u1EA3ng c\xE1ch m\u1EDBi \u0111\xE1nh:</strong> men ch\u1EC9 \u0111\xE1nh t\u1EEB issoku-itto-no-maai. \u0110\xE1nh t\u1EEB toma l\xE0 t\u1EF1 h\u1EE5t, t\u1EF1 l\u1ED9 s\u01A1 h\u1EDF.</li>
<li><strong>Gi\u01A1 v\u1EEBa \u0111\u1EE7:</strong> n\u1EAFm tay tr\xE1i cao h\u01A1n tr\xE1n m\u1ED9t n\u1EAFm tay, ki\u1EBFm nghi\xEAng kho\u1EA3ng 45\xB0 ra sau. Gi\u01A1 qu\xE1 cao l\xE0m \u0111\xF2n ch\u1EADm; gi\u01A1 qu\xE1 th\u1EA5p l\xE0m \u0111\xF2n y\u1EBFu.</li>
<li><strong>Ch\xE2n v\xE0 ki\u1EBFm c\xF9ng t\u1EDBi:</strong> fumikomi d\u1EADm xu\u1ED1ng \u0111\xFAng l\xFAc kensen ch\u1EA1m men. Ch\xE2n t\u1EDBi tr\u01B0\u1EDBc th\xEC \u0111\xF2n non; ki\u1EBFm t\u1EDBi tr\u01B0\u1EDBc th\xEC \u0111\xF2n kh\xF4ng c\xF3 l\u1EF1c.</li>
<li><strong>Hai tay c\xF9ng \u0111\u1EA9y:</strong> hai tay ch\u1EE5m l\u1EA1i \u0111\u1EA9y xu\u1ED1ng, kh\xF4ng ph\u1EA3i tay ph\u1EA3i k\xE9o, tay tr\xE1i \u0111\u1EA9y l\u1EC7ch nhau.</li>
<li><strong>Zanshin sau \u0111\xF2n:</strong> \u0111\xE1nh tr\xFAng r\u1ED3i b\u0103ng qua, xoay tr\xEAn ch\xE2n ph\u1EA3i, v\u1EC1 chudan \u2014 kh\xF4ng \u0111\u1EE9ng l\u1EA1i ng\u1EAFm \u0111\xF2n c\u1EE7a m\xECnh.</li>
</ul>
<h3>L\u1ED7i th\u01B0\u1EDDng g\u1EB7p</h3>
<ul>
<li><strong>C\xFAi \u0111\u1EA7u khi gi\u01A1 ki\u1EBFm.</strong> \u0110\u1EA7u c\xFAi xu\u1ED1ng th\xEC m\u1EAFt r\u1EDDi kh\u1ECFi \u0111\u1ED1i th\u1EE7, l\u01B0ng g\xF9, \u0111\xF2n m\u1EA5t ph\u01B0\u01A1ng h\u01B0\u1EDBng. <em>C\xE1ch s\u1EEDa:</em> gi\u01A1 ki\u1EBFm m\xE0 gi\u1EEF \u0111\u1EA7u th\u1EB3ng, m\u1EAFt nh\xECn h\u1ECDng \u0111\u1ED1i th\u1EE7 su\u1ED1t qu\xE1 tr\xECnh \u2014 t\u1EADp furikaburi ch\u1EADm tr\u01B0\u1EDBc g\u01B0\u01A1ng ho\u1EB7c tr\u01B0\u1EDBc b\u1EA1n t\u1EADp \u0111\u1EC3 ki\u1EC3m tra.</li>
<li><strong>\u0110\u1ED5i ch\xE2n khi gi\u01A1 ki\u1EBFm.</strong> Gi\u01A1 ki\u1EBFm m\xE0 ch\xE2n tr\xE1i b\u01B0\u1EDBc l\xEAn tr\u01B0\u1EDBc th\xEC fumikomi kh\xF4ng c\xF2n l\u1EF1c \u0111\u1EA9y. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp ri\xEAng furikaburi t\u1EA1i ch\u1ED7 \u2014 ch\xE2n gi\u1EEF nguy\xEAn chudan, ch\u1EC9 hai tay gi\u01A1 l\xEAn.</li>
<li><strong>B\u1ED5 ch\xE9o thay v\xEC b\u1ED5 th\u1EB3ng.</strong> Ki\u1EBFm \u0111i ch\xE9o th\xEC kensen tr\u01B0\u1EE3t kh\u1ECFi \u0111\u1EC9nh men, \u0111\xF2n kh\xF4ng tr\xFAng \u0111\u01B0\u1EDDng gi\u1EEFa. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp shomen-suburi (trang 26) nhi\u1EC1u l\u1EA7n, gi\u1EEF ki\u1EBFm \u0111i th\u1EB3ng tr\xEAn \u0111\u01B0\u1EDDng gi\u1EEFa.</li>
<li><strong>Qu\xEAn zanshin.</strong> \u0110\xE1nh tr\xFAng r\u1ED3i \u0111\u1EE9ng y\xEAn, h\u1EA1 ki\u1EBFm, quay l\u01B0ng l\u1EA1i \u2014 \u0111\u1ED1i th\u1EE7 ph\u1EA3n \u0111\xF2n ngay. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp men th\xE0nh m\u1ED9t chu\u1ED7i kh\xF4ng ng\u1EAFt: \u0111\xE1nh \u2192 b\u0103ng qua \u2192 xoay tr\xEAn ch\xE2n ph\u1EA3i \u2192 l\xF9i hai b\u01B0\u1EDBc \u2192 chudan. Kh\xF4ng d\u1EEBng gi\u1EEFa chu\u1ED7i.</li>
</ul>
<h3>\u0110\u1ED1i chi\u1EBFu v\u1EDBi \u1EA3nh th\u1EADt</h3>
<p>Xem \u1EA3nh <strong>men-strike-real.jpg</strong>: ng\u01B0\u1EDDi \u0111\xE1nh lao v\u1EC1 tr\u01B0\u1EDBc, hai tay gi\u01A1 cao c\xF9ng \u0111\u1EA9y ki\u1EBFm xu\u1ED1ng men \u0111\u1ED1i th\u1EE7, ch\xE2n tr\xE1i du\u1ED7i d\xE0i ph\xEDa sau. So t\u01B0 th\u1EBF c\u1EE7a m\xECnh v\u1EDBi \u1EA3nh \u0111\xF3: l\u01B0ng c\xF3 th\u1EB3ng kh\xF4ng, ch\xE2n tr\xE1i c\xF3 du\u1ED7i kh\xF4ng, hai tay c\xF3 ch\u1EE5m kh\xF4ng. Ch\u1ED7 n\xE0o kh\xE1c th\xEC s\u1EEDa ch\u1ED7 \u0111\xF3.</p>
<h3>T\u1EF1 ki\u1EC3m tra sau m\u1ED7i l\u1EA7n t\u1EADp men</h3>
<ul>
<li>Kensen l\xFAc ch\u1EA1m \u0111\xF2n c\xF3 \u0111\xE1p \u0111\xFAng \u0111\u1EC9nh gi\u1EEFa men kh\xF4ng, hay tr\u01B0\u1EE3t sang m\u1ED9t b\xEAn?</li>
<li>Ti\u1EBFng fumikomi v\xE0 ti\u1EBFng ki\u1EBFm ch\u1EA1m c\xF3 c\xF9ng m\u1ED9t nh\u1ECBp kh\xF4ng, hay ch\xE2n t\u1EDBi tr\u01B0\u1EDBc, ki\u1EBFm t\u1EDBi sau?</li>
<li>Sau \u0111\xF2n, m\xECnh c\xF3 b\u0103ng qua v\xE0 xoay tr\xEAn ch\xE2n ph\u1EA3i kh\xF4ng, hay \u0111\u1EE9ng l\u1EA1i t\u1EA1i ch\u1ED7?</li>
<li>Tay ph\u1EA3i c\xF3 si\u1EBFt \u0111\xFAng l\xFAc ch\u1EA1m \u0111\xF2n kh\xF4ng, hay si\u1EBFt t\u1EEB l\xFAc gi\u01A1 ki\u1EBFm l\xE0m c\xE1nh tay c\u1EE9ng l\u1EA1i?</li>
</ul>
<p>N\u1EBFu m\u1ED9t trong b\u1ED1n c\xE2u tr\u1EA3 l\u1EDDi l\xE0 &quot;kh\xF4ng&quot;, t\u1EADp l\u1EA1i men ch\u1EADm m\u01B0\u1EDDi l\u1EA7n, ch\u1EC9 s\u1EEDa \u0111\xFAng \u0111i\u1EC3m \u0111\xF3. S\u1EEDa m\u1ED9t \u0111i\u1EC3m m\u1ED7i l\u1EA7n \u2014 s\u1EEDa nhi\u1EC1u \u0111i\u1EC3m c\xF9ng l\xFAc th\xEC kh\xF4ng \u0111i\u1EC3m n\xE0o s\u1EEDa xong.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/men-strike-real.webp" alt="\u1EA2nh th\u1EADt: \u0111\xF2n men trong thi \u0111\u1EA5u"><figcaption>\u1EA2nh th\u1EADt: \u0111\xF2n men trong thi \u0111\u1EA5u</figcaption></figure>
<p><em>\u1EA2nh th\u1EADt: ki\u1EBFm s\u0129 lao l\xEAn b\u1ED5 men trong tr\u1EADn \u0111\u1EA5u. Ngu\u1ED3n: \u1EA3nh t\u01B0 li\u1EC7u thi \u0111\u1EA5u kendo.</em></p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/fumikomi-real.webp" alt="\u1EA2nh th\u1EADt: b\u01B0\u1EDBc d\u1EADm fumikomi"><figcaption>\u1EA2nh th\u1EADt: b\u01B0\u1EDBc d\u1EADm fumikomi</figcaption></figure>
<p><em>\u1EA2nh th\u1EADt: ch\xE2n ph\u1EA3i d\u1EADm ph\u1EB3ng ph\xEDa tr\u01B0\u1EDBc, ch\xE2n tr\xE1i du\u1ED7i d\xE0i ph\xEDa sau ch\u1EC9 m\u0169i ch\xE2n ch\u1EA1m s\xE0n. Ngu\u1ED3n: \u1EA3nh t\u01B0 li\u1EC7u t\u1EADp luy\u1EC7n kendo.</em></p>`,video:[]},{n:13,title:"Kote \u2014 \u0111\xE1nh c\u1ED5 tay (ph\u1EA7n 1)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p><strong>Kote-uchi</strong> (\u5C0F\u624B\u6253\u3061) l\xE0 \u0111\xF2n \u0111\xE1nh v\xE0o c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7 \u2014 c\u1ED5 tay c\u1EA7m ki\u1EBFm, b\xEAn g\u1EA7n m\xECnh. Kote l\xE0 \u0111\xF2n nhanh nh\u1EA5t trong b\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n, hay d\xF9ng \u0111\u1EC3 m\u1EDF \u0111\xF2n cho \u0111\xF2n ti\u1EBFp theo, ho\u1EB7c \u0111\xE1nh v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa gi\u01A1 ki\u1EBFm l\xEAn.</p>
<p>\u0110i\u1EC3m kh\xE1c bi\u1EC7t l\u1EDBn nh\u1EA5t c\u1EE7a kote so v\u1EDBi men: <strong>kote vung nh\u1ECF, kh\xF4ng gi\u01A1 cao nh\u01B0 men.</strong> Ng\u01B0\u1EDDi m\u1EDBi hay m\u1EAFc l\u1ED7i gi\u01A1 ki\u1EBFm l\xEAn cao nh\u01B0 \u0111\xE1nh men r\u1ED3i m\u1EDBi \u0111\xE1nh kote \u2014 l\xE0m v\u1EADy th\xEC \u0111\xF2n ch\u1EADm, \u0111\u1ED1i th\u1EE7 k\u1ECBp r\xFAt tay v\u1EC1, m\xE0 c\u1ED5 tay m\xECnh c\u0169ng l\u1ED9 ra.</p>
<h3>C\xE1c b\u01B0\u1EDBc ra \u0111\xF2n</h3>
<h4>1. Chudan-no-kamae \u2014 \u0111\u1EE9ng th\u1EBF</h4>
<p>B\u1EAFt \u0111\u1EA7u t\u1EEB <strong>chudan-no-kamae</strong> (\u4E2D\u6BB5\u306E\u69CB\u3048) \u1EDF kho\u1EA3ng <strong>issoku-itto-no-maai</strong>, g\u1EA7n h\u01A1n men m\u1ED9t ch\xFAt v\xEC m\u1EE5c ti\xEAu kote \u1EDF th\u1EA5p v\xE0 g\u1EA7n. Kensen v\u1EABn ch\u0129a h\u1ECDng \u0111\u1ED1i th\u1EE7, gi\u1EEF \u0111\u01B0\u1EDDng gi\u1EEFa cho t\u1EDBi l\xFAc ra \u0111\xF2n.</p>
<h4>2. Furikaburi nh\u1ECF \u2014 gi\u01A1 ki\u1EBFm \xEDt</h4>
<p>Gi\u01A1 ki\u1EBFm \xEDt h\u01A1n men nhi\u1EC1u: ch\u1EC9 nh\u1EA5c kensen l\xEAn v\u1EEBa \u0111\u1EE7 \u0111\u1EC3 \u0111\xE1nh xu\u1ED1ng c\u1ED5 tay, kh\xF4ng gi\u01A1 hai tay l\xEAn qu\xE1 tr\xE1n. Hai tay v\u1EABn gi\u1EEF tr\xEAn chu\xF4i, ch\u1EC9 xoay c\u1ED5 tay \u0111\u1EC3 \u0111\u01B0a ki\u1EBFm l\xEAn. Ch\xE2n gi\u1EEF nguy\xEAn chudan.</p>
<h4>3. Fumikomi \u2014 b\u01B0\u1EDBc d\u1EADm lao</h4>
<p><strong>Fumikomi</strong> (\u8E0F\u307F\u8FBC\u307F) nh\u01B0 men: ch\xE2n tr\xE1i \u0111\u1EA1p m\u0169i ch\xE2n, ch\xE2n ph\u1EA3i d\u1EADm ph\u1EB3ng, th\xE2n lao th\u1EA5p v\u1EC1 tr\u01B0\u1EDBc. V\xEC kote \u0111\xE1nh \u1EDF t\u1EA7m g\u1EA7n n\xEAn b\u01B0\u1EDBc fumikomi c\u0169ng ng\u1EAFn h\u01A1n men m\u1ED9t ch\xFAt \u2014 lao qu\xE1 xa th\xEC ki\u1EBFm v\u01B0\u1EE3t qua c\u1ED5 tay \u0111\u1ED1i th\u1EE7.</p>
<h4>4. Datotsu \u2014 ch\u1EA1m \u0111\xF2n</h4>
<p><strong>Datotsu</strong> (\u6253\u7A81): tay du\u1ED7i v\u1EC1 tr\u01B0\u1EDBc v\xE0 xu\u1ED1ng, kensen h\u1EA1 xu\u1ED1ng c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7, th\xE2n h\u01A1i lao theo \u0111\xF2n. Ki\u1EBFm ch\u1EA1m b\u1EB1ng <strong>datotsu-bu</strong>, \u0111\u01B0\u1EDDng ki\u1EBFm g\u1ECDn, kh\xF4ng vung v\xF2ng. H\xE9t <strong>kiai</strong> (\u6C17\u5408) l\xFAc ch\u1EA1m \u0111\xF2n.</p>
<h4>5. Zanshin \u2014 gi\u1EEF c\u1EA3nh gi\xE1c</h4>
<p><strong>Zanshin</strong> (\u6B8B\u5FC3): nh\u01B0 men \u2014 b\u0103ng qua \u0111\u1ED1i th\u1EE7 (<strong>nukeru</strong>), xoay ng\u01B0\u1EDDi tr\xEAn ch\xE2n ph\u1EA3i, l\xF9i hai b\u01B0\u1EDBc okuri-ashi v\u1EC1 chudan. Kote \u0111\xE1nh nhanh n\xEAn c\xE0ng d\u1EC5 qu\xEAn zanshin; \u0111\xE1nh xong m\xE0 h\u1EA1 ki\u1EBFm ngay th\xEC \u0111\u1ED1i th\u1EE7 ph\u1EA3n men v\xE0o \u0111\u1EA7u m\xECnh.</p>
<h3>S\u01A1 \u0111\u1ED3 t\u1EEBng b\u01B0\u1EDBc</h3>
<p>\`\`<code> chudan (kensen \u1EDF h\u1ECDng, \u0111\u1EE9ng g\u1EA7n h\u01A1n men m\u1ED9t ch\xFAt) \u2192 gi\u01A1 \xEDt (kensen ch\u1EC9 nh\u1EA5c v\u1EEBa \u0111\u1EE7, n\u1EAFm tr\xE1i kh\xF4ng qu\xE1 tr\xE1n) \u2192 fumikomi ng\u1EAFn (tr\xE1i \u0111\u1EA1p, ph\u1EA3i d\u1EADm ph\u1EB3ng, th\xE2n lao theo) \u2192 datotsu (tay du\u1ED7i tr\u01B0\u1EDBc\u2013xu\u1ED1ng, kensen h\u1EA1 v\xE0o c\u1ED5 tay ph\u1EA3i + kiai) \u2192 zanshin (b\u0103ng qua, xoay tr\xEAn ch\xE2n ph\u1EA3i, l\xF9i 2 b\u01B0\u1EDBc, v\u1EC1 chudan) </code>\`\`</p>
<h3>Khi n\xE0o \u0111\xE1nh kote</h3>
<p>Kote \u0111\xE1nh khi c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7 l\u1ED9 ra \u2014 r\xF5 nh\u1EA5t l\xE0 l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa gi\u01A1 ki\u1EBFm l\xEAn \u0111\xE1nh men: tay h\u1ECD gi\u01A1 cao, c\u1ED5 tay ph\u01A1i ra, m\xE0 \u0111\xF2n men c\u1EE7a h\u1ECD th\xEC ch\u01B0a xu\u1ED1ng k\u1ECBp. \u0110\xE1nh kote v\xE0o \u0111\xFAng l\xFAc \u0111\xF3 g\u1ECDi l\xE0 <strong>debana-kote</strong> (xem trang 20) v\xE0 l\xE0 m\u1ED9t trong nh\u1EEFng \u0111\xF2n \u0111\u1EB9p nh\u1EA5t c\u1EE7a kendo.</p>
<p>Kote c\u0169ng hay d\xF9ng \u0111\u1EC3 m\u1EDF \u0111\xF2n: \u0111\xE1nh kote l\xE0m \u0111\u1ED1i th\u1EE7 h\u1EA1 tay xu\u1ED1ng \u0111\u1EE1, r\u1ED3i b\u1ED5 men ngay sau \u0111\xF3 (xem trang 19). V\xEC v\u1EADy ng\u01B0\u1EDDi t\u1EADp kote gi\u1ECFi th\u01B0\u1EDDng l\xE0 ng\u01B0\u1EDDi c\xF3 nhi\u1EC1u \u0111\xF2n ti\u1EBFp theo \u2014 kote \xEDt khi \u0111i m\u1ED9t m\xECnh.</p>`,video:[{id:"F1gn0cU0898",title:"Kendo Tip of the Week: Making Kote Ippon!",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher th\u1ECB ph\u1EA1m kote-uchi: debana-kote khi \u0111\u1ED1i th\u1EE7 v\u1EEBa nh\u1EA5c ki\u1EBFm v\xE0 shikake-kote sau khi d\u1ECDa men, c\xE1ch \u0111\xE1nh \u0111\xFAng g\xF3c c\u1ED5 tay."}]},{n:14,title:"Kote \u2014 \u0111\xE1nh c\u1ED5 tay (ph\u1EA7n 2)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p>Kote l\xE0 \u0111\xF2n nhanh nh\u01B0ng c\u0169ng l\xE0 \u0111\xF2n d\u1EC5 sai nh\u1EA5t \u1EDF ng\u01B0\u1EDDi m\u1EDBi \u2014 sai v\xEC vung qu\xE1 to, sai v\xEC \u0111\xE1nh h\u1EE5t c\u1ED5 tay, sai v\xEC qu\xEAn m\u1EA5t tay m\xECnh c\u0169ng \u0111ang l\u1ED9 ra.</p>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Vung nh\u1ECF:</strong> kote kh\xF4ng gi\u01A1 cao nh\u01B0 men. Gi\u01A1 \xEDt, \u0111\xE1nh nhanh \u2014 \u0111\xF3 l\xE0 to\xE0n b\u1ED9 \u01B0u th\u1EBF c\u1EE7a \u0111\xF2n n\xE0y.</li>
<li><strong>\u0110\xFAng m\u1EE5c ti\xEAu:</strong> c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7, b\xEAn g\u1EA7n m\xECnh. \u0110\xE1nh v\xE0o c\u1EB3ng tay hay v\xE0o tsuba \u0111\u1EC1u kh\xF4ng t\xEDnh \u0111i\u1EC3m.</li>
<li><strong>T\u1EA7m g\u1EA7n h\u01A1n men:</strong> \u0111\u1EE9ng g\u1EA7n h\u01A1n m\u1ED9t ch\xFAt so v\u1EDBi khi \u0111\xE1nh men; lao qu\xE1 xa th\xEC ki\u1EBFm v\u01B0\u1EE3t qua m\u1EE5c ti\xEAu.</li>
<li><strong>Th\xE2n lao theo:</strong> tay du\u1ED7i v\u1EC1 tr\u01B0\u1EDBc\u2013xu\u1ED1ng, th\xE2n h\u01A1i lao theo \u0111\xF2n \u2014 kh\xF4ng ch\u1EC9 d\xF9ng c\u1ED5 tay v\u1EA9y ki\u1EBFm.</li>
<li><strong>Kote m\u1EDF \u0111\xF2n:</strong> kote hay d\xF9ng l\xE0m \u0111\xF2n \u0111\u1EA7u trong <strong>nidan-waza</strong> (\u4E8C\u6BB5\u306E\u6280, \u0111\xF2n hai nh\u1ECBp) \u2014 v\xED d\u1EE5 kote r\u1ED3i men (xem trang 19).</li>
</ul>
<h3>L\u1ED7i th\u01B0\u1EDDng g\u1EB7p</h3>
<ul>
<li><strong>Gi\u01A1 cao nh\u01B0 men.</strong> Gi\u01A1 hai tay l\xEAn qu\xE1 tr\xE1n r\u1ED3i m\u1EDBi \u0111\xE1nh kote th\xEC \u0111\xF2n ch\u1EADm nh\u01B0 men m\xE0 m\u1EE5c ti\xEAu l\u1EA1i nh\u1ECF h\u01A1n \u2014 \u0111\u1ED1i th\u1EE7 r\xFAt tay l\xE0 h\u1EE5t. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp kote ch\u1EADm, gi\u1EEF n\u1EAFm tay tr\xE1i kh\xF4ng v\u01B0\u1EE3t qu\xE1 t\u1EA7m tr\xE1n; c\u1EA3m nh\u1EADn kensen ch\u1EC9 nh\u1EA5c l\xEAn v\u1EEBa \u0111\u1EE7 r\u1ED3i h\u1EA1 xu\u1ED1ng.</li>
<li><strong>Ch\u1EC9 v\u1EA9y c\u1ED5 tay, kh\xF4ng lao th\xE2n.</strong> \u0110\xF2n ch\u1EC9 d\xF9ng tay th\xEC nh\u1EB9, kh\xF4ng \u0111\u1EE7 l\u1EF1c, kh\xF4ng c\xF3 kiai \u0111i c\xF9ng. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp kote k\xE8m fumikomi \u2014 ch\xE2n d\u1EADm xu\u1ED1ng \u0111\xFAng l\xFAc ki\u1EBFm ch\u1EA1m c\u1ED5 tay, th\xE2n lao theo.</li>
<li><strong>\u0110\xE1nh v\xE0o tsuba ho\u1EB7c c\u1EB3ng tay.</strong> M\u1EE5c ti\xEAu nh\u1ECF n\xEAn d\u1EC5 \u0111\xE1nh l\u1EC7ch. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp \u0111\xE1nh v\xE0o kote c\u1EE7a b\u1EA1n t\u1EADp \u0111\u1EE9ng y\xEAn tr\u01B0\u1EDBc, r\u1ED3i m\u1EDBi t\u1EADp khi b\u1EA1n t\u1EADp di chuy\u1EC3n; m\u1EAFt nh\xECn \u0111\xFAng c\u1ED5 tay ph\u1EA3i, kh\xF4ng nh\xECn chung chung v\xE0o tay \u0111\u1ED1i th\u1EE7.</li>
<li><strong>Qu\xEAn zanshin v\xEC \u0111\xF2n qu\xE1 nhanh.</strong> \u0110\xE1nh xong h\u1EA1 ki\u1EBFm ngay, \u0111\u1ED1i th\u1EE7 ph\u1EA3n men. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp kote th\xE0nh chu\u1ED7i \u0111\u1EA7y \u0111\u1EE7 nh\u01B0 men \u2014 \u0111\xE1nh, b\u0103ng qua, xoay, l\xF9i v\u1EC1 chudan \u2014 kh\xF4ng c\u1EAFt ng\u1EAFn chu\u1ED7i ch\u1EC9 v\xEC \u0111\xF2n nhanh.</li>
</ul>
<h3>T\u1EADp kote th\u1EBF n\xE0o</h3>
<ul>
<li><strong>T\u1EADp v\u1EDBi b\u1EA1n t\u1EADp \u0111\u1EE9ng y\xEAn tr\u01B0\u1EDBc:</strong> b\u1EA1n t\u1EADp gi\u01A1 ki\u1EBFm \u1EDF chudan, m\xECnh \u0111\xE1nh kote ch\u1EADm nhi\u1EC1u l\u1EA7n, d\u1EEBng l\u1EA1i \u1EDF l\xFAc ch\u1EA1m \u0111\xF2n \u0111\u1EC3 ki\u1EC3m tra kensen c\xF3 \u0111\xFAng c\u1ED5 tay ph\u1EA3i kh\xF4ng.</li>
<li><strong>T\u1EADp v\u1EDBi b\u1EA1n t\u1EADp gi\u01A1 ki\u1EBFm l\xEAn xu\u1ED1ng:</strong> b\u1EA1n t\u1EADp gi\u01A1 ki\u1EBFm nh\u01B0 \u0111\xE1nh men r\u1ED3i h\u1EA1 xu\u1ED1ng, m\xECnh \u0111\xE1nh kote v\xE0o l\xFAc tay h\u1ECD v\u1EEBa gi\u01A1 l\xEAn \u2014 t\u1EADp \u0111\u1ECDc th\u1EDDi c\u01A1, kh\xF4ng ch\u1EC9 t\u1EADp tay.</li>
<li><strong>T\u1EADp kote r\u1ED3i men:</strong> \u0111\xE1nh kote xong, kh\xF4ng d\u1EEBng l\u1EA1i, b\u1ED5 men ngay \u2014 t\u1EADp \u0111\xF2n hai nh\u1ECBp t\u1EEB s\u1EDBm \u0111\u1EC3 kote th\xE0nh \u0111\xF2n m\u1EDF ch\u1EE9 kh\xF4ng ph\u1EA3i \u0111\xF2n \u0111\u01A1n l\u1EBB.</li>
<li><strong>T\u1EADp kote c\u1EA3 hai b\xEAn?</strong> Kh\xF4ng \u2014 m\u1EE5c ti\xEAu h\u1EE3p l\u1EC7 l\xE0 c\u1ED5 tay ph\u1EA3i c\u1EE7a \u0111\u1ED1i th\u1EE7 (tay c\u1EA7m ki\u1EBFm \u1EDF g\u1EA7n tsuba). C\u1ED5 tay tr\xE1i kh\xF4ng ph\u1EA3i m\u1EE5c ti\xEAu, v\xEC v\u1EADy kh\xF4ng t\u1EADp \u0111\xE1nh v\xE0o \u0111\xF3.</li>
</ul>`,video:[]},{n:15,title:"Do \u2014 ch\xE9m h\xF4ng (ph\u1EA7n 1)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p><strong>Do-uchi</strong> (\u80F4\u6253\u3061) l\xE0 \u0111\xF2n ch\xE9m v\xE0o h\xF4ng \u0111\u1ED1i th\u1EE7 \u2014 ph\u1EA7n d\u01B0\u1EDBi b\xEAn h\xF4ng c\u1EE7a gi\xE1p <strong>do</strong> (\u80F4). Do l\xE0 \u0111\xF2n m\u1EA1nh, \u0111\u1EB9p m\u1EAFt, nh\u01B0ng c\u0169ng l\xE0 \u0111\xF2n ch\u1EADm nh\u1EA5t trong b\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n v\xEC ph\u1EA3i xoay th\xE2n theo \u0111\u01B0\u1EDDng ch\xE9m. Ng\u01B0\u1EDDi m\u1EDBi n\xEAn h\u1ECDc men v\xE0 kote v\u1EEFng r\u1ED3i m\u1EDBi h\u1ECDc do.</p>
<p>\u0110i\u1EC3m kh\xE1c bi\u1EC7t l\u1EDBn nh\u1EA5t c\u1EE7a do: <strong>do ch\xE9m ch\xE9o, kh\xF4ng b\u1ED5 th\u1EB3ng \u0111\u1EE9ng nh\u01B0 men.</strong> \u0110\u01B0\u1EDDng ki\u1EBFm \u0111i ch\xE9o t\u1EEB tr\xEAn xu\u1ED1ng \u2014 t\u1EEB ph\u1EA3i tr\xEAn xu\u1ED1ng tr\xE1i d\u01B0\u1EDBi, ho\u1EB7c ng\u01B0\u1EE3c l\u1EA1i theo b\xEAn \u0111\xE1nh \u2014 v\xE0 kensen \u0111\xE1p v\xE0o ph\u1EA7n d\u01B0\u1EDBi b\xEAn h\xF4ng \u0111\u1ED1i th\u1EE7.</p>
<h3>C\xE1c b\u01B0\u1EDBc ra \u0111\xF2n</h3>
<h4>1. Chudan-no-kamae \u2014 \u0111\u1EE9ng th\u1EBF</h4>
<p>B\u1EAFt \u0111\u1EA7u t\u1EEB <strong>chudan-no-kamae</strong> (\u4E2D\u6BB5\u306E\u69CB\u3048) \u1EDF kho\u1EA3ng <strong>issoku-itto-no-maai</strong>. V\xEC do ph\u1EA3i xoay th\xE2n n\xEAn c\u1EA7n \u0111\u1EE9ng v\u1EEFng h\u01A1n men: tr\u1ECDng t\xE2m gi\u1EEF gi\u1EEFa hai ch\xE2n, vai th\u1EA3 l\u1ECFng, s\u1EB5n s\xE0ng xoay h\xF4ng.</p>
<h4>2. Furikaburi \u2014 gi\u01A1 ki\u1EBFm</h4>
<p>Gi\u01A1 ki\u1EBFm l\xEAn nh\u01B0 men: n\u1EAFm tay tr\xE1i cao h\u01A1n tr\xE1n kho\u1EA3ng m\u1ED9t n\u1EAFm tay, ki\u1EBFm nghi\xEAng kho\u1EA3ng 45\xB0 l\xEAn v\xE0 ra sau. Nh\u01B0ng h\u01B0\u1EDBng gi\u01A1 h\u01A1i l\u1EC7ch sang b\xEAn s\u1EBD ch\xE9m \u2014 chu\u1EA9n b\u1ECB cho \u0111\u01B0\u1EDDng ch\xE9m ch\xE9o. \u0110\u1EA7u kh\xF4ng c\xFAi, ch\xE2n gi\u1EEF nguy\xEAn chudan.</p>
<h4>3. Fumikomi \u2014 b\u01B0\u1EDBc d\u1EADm lao</h4>
<p><strong>Fumikomi</strong> (\u8E0F\u307F\u8FBC\u307F): ch\xE2n tr\xE1i \u0111\u1EA1p m\u0169i ch\xE2n, ch\xE2n ph\u1EA3i d\u1EADm ph\u1EB3ng, th\xE2n lao v\u1EC1 tr\u01B0\u1EDBc. Kh\xE1c men \u1EDF ch\u1ED7 th\xE2n b\u1EAFt \u0111\u1EA7u xoay nh\u1EB9 theo h\u01B0\u1EDBng ch\xE9m ngay t\u1EEB b\u01B0\u1EDBc n\xE0y.</p>
<h4>4. Datotsu \u2014 ch\u1EA1m \u0111\xF2n</h4>
<p><strong>Datotsu</strong> (\u6253\u7A81): ch\xE9m ch\xE9o t\u1EEB tr\xEAn xu\u1ED1ng, kensen \u0111\xE1p v\xE0o ph\u1EA7n d\u01B0\u1EDBi b\xEAn h\xF4ng c\u1EE7a do \u0111\u1ED1i th\u1EE7; th\xE2n xoay nh\u1EB9 theo \u0111\u01B0\u1EDDng ch\xE9m, h\xF4ng \u0111\u1EA9y theo ki\u1EBFm. Tay ph\u1EA3i si\u1EBFt ch\u1EB7t l\xFAc ch\u1EA1m \u0111\xF2n, h\xE9t <strong>kiai</strong> (\u6C17\u5408). \u0110\xF2n ch\u1EA1m b\u1EB1ng <strong>datotsu-bu</strong>, \u0111\u01B0\u1EDDng ki\u1EBFm ch\xE9o r\xF5 r\xE0ng \u2014 b\u1ED5 th\u1EB3ng \u0111\u1EE9ng v\xE0o h\xF4ng l\xE0 sai \u0111\u01B0\u1EDDng ki\u1EBFm.</p>
<h4>5. Zanshin \u2014 gi\u1EEF c\u1EA3nh gi\xE1c</h4>
<p><strong>Zanshin</strong> (\u6B8B\u5FC3): b\u0103ng qua \u0111\u1ED1i th\u1EE7 (<strong>nukeru</strong>), xoay ng\u01B0\u1EDDi tr\xEAn ch\xE2n ph\u1EA3i, l\xF9i hai b\u01B0\u1EDBc okuri-ashi v\u1EC1 chudan. V\xEC do xoay th\xE2n nhi\u1EC1u n\xEAn sau \u0111\xF2n c\xE0ng d\u1EC5 m\u1EA5t h\u01B0\u1EDBng \u2014 xoay ng\u01B0\u1EDDi v\u1EC1 \u0111\xFAng h\u01B0\u1EDBng \u0111\u1ED1i th\u1EE7 tr\u01B0\u1EDBc khi l\xF9i.</p>
<h3>S\u01A1 \u0111\u1ED3 t\u1EEBng b\u01B0\u1EDBc</h3>
<p>\`\`<code> chudan (\u0111\u1EE9ng v\u1EEFng, tr\u1ECDng t\xE2m gi\u1EEFa hai ch\xE2n) \u2192 furikaburi (n\u1EAFm tr\xE1i tr\xEAn tr\xE1n, ki\u1EBFm 45\xB0 ra sau, h\u01A1i l\u1EC7ch sang b\xEAn ch\xE9m) \u2192 fumikomi (tr\xE1i \u0111\u1EA1p, ph\u1EA3i d\u1EADm ph\u1EB3ng, th\xE2n b\u1EAFt \u0111\u1EA7u xoay theo h\u01B0\u1EDBng ch\xE9m) \u2192 datotsu (ch\xE9m ch\xE9o xu\u1ED1ng, kensen \u0111\xE1p h\xF4ng d\u01B0\u1EDBi + kiai, h\xF4ng \u0111\u1EA9y theo) \u2192 zanshin (b\u0103ng qua, xoay tr\xEAn ch\xE2n ph\u1EA3i v\u1EC1 \u0111\xFAng h\u01B0\u1EDBng, l\xF9i 2 b\u01B0\u1EDBc, v\u1EC1 chudan) </code>\`\`</p>
<h3>Khi n\xE0o \u0111\xE1nh do</h3>
<p>Do \u0111\xE1nh khi h\xF4ng \u0111\u1ED1i th\u1EE7 l\u1ED9 ra \u2014 r\xF5 nh\u1EA5t l\xE0 l\xFAc \u0111\u1ED1i th\u1EE7 gi\u01A1 ki\u1EBFm l\xEAn \u0111\xE1nh men: hai tay h\u1ECD gi\u01A1 cao, th\xE2n m\u1EDF ra, h\xF4ng d\u01B0\u1EDBi ph\u01A1i ra b\xEAn c\u1EA1nh. \u0110\xE1nh do v\xE0o \u0111\xFAng l\xFAc \u0111\xF3 th\xEC \u0111\u1ED1i th\u1EE7 kh\xF3 \u0111\u1EE1 v\xEC tay h\u1ECD \u0111ang \u1EDF tr\xEAn cao.</p>
<p>Do c\u0169ng hi\u1EC7u qu\u1EA3 sau khi m\xECnh \u0111\xE3 \xE9p \u0111\u1ED1i th\u1EE7 m\u1EA5t th\u1EBF, ho\u1EB7c sau m\u1ED9t \u0111\xF2n gi\u1EA3 men: \u0111\u1ED1i th\u1EE7 gi\u01A1 tay \u0111\u1EE1 men l\xEAn cao, h\xF4ng l\u1ED9 ra \u2014 ch\xE9m do ch\xE9o v\xE0o h\xF4ng d\u01B0\u1EDBi. Ng\u01B0\u1EE3c l\u1EA1i, \u0111\u1EEBng \u0111\xE1nh do v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 \u0111ang th\u1EE7 v\u1EEFng \u1EDF chudan \u2014 ki\u1EBFm c\u1EE7a h\u1ECD \u0111ang \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa, s\u1EB5n s\xE0ng ch\u1EB7n \u0111\u01B0\u1EDDng ch\xE9m c\u1EE7a m\xECnh.</p>`,video:[{id:"1R9o-_GoBsM",title:"Kendo Milestone Series: Do Strike for the Intermediate",channel:"Kendo Guide (Hiro)",shows:"Hiro Imafuji th\u1ECB ph\u1EA1m do-uchi: gi\u01A1 ki\u1EBFm nh\u01B0 men r\u1ED3i xoay c\u1ED5 tay ch\xE9m ch\xE9o xu\u1ED1ng h\xF4ng ph\u1EA3i \u0111\u1ED1i th\u1EE7, b\u01B0\u1EDBc ch\xE9o v\xE0 tho\xE1t th\xE2n."}]},{n:16,title:"Do \u2014 ch\xE9m h\xF4ng (ph\u1EA7n 2)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p>Do l\xE0 \u0111\xF2n d\u1EC5 \u0111\xE1nh h\u1EE5t nh\u1EA5t trong b\u1ED1n \u0111\xF2n \u2014 m\u1EE5c ti\xEAu \u1EDF b\xEAn h\xF4ng, \u0111\u01B0\u1EDDng ki\u1EBFm ch\xE9o, l\u1EA1i ph\u1EA3i xoay th\xE2n. \u0110\xE1nh do m\xE0 kh\xF4ng xoay h\xF4ng th\xEC ch\u1EC9 c\xF2n c\xE1nh tay v\u1EDBi t\u1EDBi, \u0111\xF2n y\u1EBFu v\xE0 tr\u01B0\u1EE3t.</p>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Ch\xE9m ch\xE9o:</strong> \u0111\u01B0\u1EDDng ki\u1EBFm \u0111i ch\xE9o t\u1EEB tr\xEAn xu\u1ED1ng, kh\xF4ng b\u1ED5 th\u1EB3ng \u0111\u1EE9ng. B\u1ED5 th\u1EB3ng th\xEC kensen kh\xF4ng \u0111\xE1p \u0111\u01B0\u1EE3c v\xE0o h\xF4ng d\u01B0\u1EDBi.</li>
<li><strong>\u0110\xE1p h\xF4ng d\u01B0\u1EDBi:</strong> m\u1EE5c ti\xEAu l\xE0 ph\u1EA7n d\u01B0\u1EDBi b\xEAn h\xF4ng c\u1EE7a do \u0111\u1ED1i th\u1EE7 \u2014 \u0111\xE1nh v\xE0o ph\u1EA7n tr\xEAn gi\xE1p do th\xEC kh\xF4ng \u0111\xFAng ch\u1ED7.</li>
<li><strong>Xoay h\xF4ng theo ki\u1EBFm:</strong> l\u1EF1c c\u1EE7a do \u0111\u1EBFn t\u1EEB h\xF4ng xoay, kh\xF4ng ph\u1EA3i t\u1EEB c\xE1nh tay. Th\xE2n xoay nh\u1EB9 theo \u0111\u01B0\u1EDDng ch\xE9m, h\xF4ng \u0111\u1EA9y theo ki\u1EBFm.</li>
<li><strong>Ch\u1EADm nh\u01B0ng ch\u1EAFc:</strong> do ch\u1EADm h\u01A1n men v\xE0 kote \u2014 ch\u1EC9 \u0111\xE1nh khi \u0111\xE3 th\u1EA5y r\xF5 s\u01A1 h\u1EDF \u1EDF h\xF4ng \u0111\u1ED1i th\u1EE7, v\xED d\u1EE5 l\xFAc \u0111\u1ED1i th\u1EE7 gi\u01A1 ki\u1EBFm \u0111\xE1nh men v\xE0 h\xF4ng l\u1ED9 ra. \u0110\xE1nh do v\u1ED9i th\xEC \u0111\u1ED1i th\u1EE7 k\u1ECBp \u0111\xE1nh men tr\u01B0\u1EDBc.</li>
<li><strong>Zanshin c\u1EA9n th\u1EADn:</strong> do xoay th\xE2n nhi\u1EC1u n\xEAn sau \u0111\xF2n d\u1EC5 m\u1EA5t h\u01B0\u1EDBng \u2014 xoay ng\u01B0\u1EDDi tr\xEAn ch\xE2n ph\u1EA3i v\u1EC1 \u0111\xFAng h\u01B0\u1EDBng \u0111\u1ED1i th\u1EE7 r\u1ED3i m\u1EDBi l\xF9i.</li>
</ul>
<h3>L\u1ED7i th\u01B0\u1EDDng g\u1EB7p</h3>
<ul>
<li><strong>B\u1ED5 th\u1EB3ng \u0111\u1EE9ng nh\u01B0 men.</strong> Ki\u1EBFm \u0111i th\u1EB3ng xu\u1ED1ng th\xEC ch\u1EC9 ch\u1EA1m m\xE9p tr\xEAn c\u1EE7a do, tr\u01B0\u1EE3t \u0111i, kh\xF4ng tr\xFAng h\xF4ng d\u01B0\u1EDBi. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp do ch\u1EADm, d\u1EEBng l\u1EA1i \u1EDF l\xFAc ch\u1EA1m \u0111\xF2n \u0111\u1EC3 ki\u1EC3m tra: kensen c\xF3 \u0111ang \u1EDF h\xF4ng d\u01B0\u1EDBi kh\xF4ng, \u0111\u01B0\u1EDDng ki\u1EBFm c\xF3 ch\xE9o kh\xF4ng.</li>
<li><strong>Kh\xF4ng xoay h\xF4ng, ch\u1EC9 d\xF9ng tay.</strong> \u0110\xF2n y\u1EBFu, kh\xF4ng \u0111\u1EE7 l\u1EF1c, kh\xF4ng c\xF3 kiai \u0111i c\xF9ng. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp ch\xE9m do kh\xF4ng c\u1EA7n tr\xFAng m\u1EE5c ti\xEAu tr\u01B0\u1EDBc \u2014 ch\u1EC9 t\u1EADp xoay h\xF4ng theo ki\u1EBFm, c\u1EA3m nh\u1EADn l\u1EF1c t\u1EEB ch\xE2n tr\xE1i qua h\xF4ng t\u1EDBi ki\u1EBFm.</li>
<li><strong>\u0110\xE1nh do khi \u0111\u1ED1i th\u1EE7 c\xF2n v\u1EEFng.</strong> Do ch\u1EADm n\xEAn \u0111\xE1nh l\xFAc \u0111\u1ED1i th\u1EE7 \u0111ang th\u1EE7 k\xEDn th\xEC \u0111\u1ED1i th\u1EE7 k\u1ECBp \u0111\u1EE1 ho\u1EB7c ph\u1EA3n men. <em>C\xE1ch s\u1EEDa:</em> ch\u1EC9 \u0111\xE1nh do khi \u0111\xE3 th\u1EA5y h\xF4ng l\u1ED9 \u2014 l\xFAc \u0111\u1ED1i th\u1EE7 gi\u01A1 ki\u1EBFm l\xEAn, l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa \u0111\xE1nh h\u1EE5t, ho\u1EB7c sau khi m\xECnh \u0111\xE3 \xE9p (seme) l\xE0m \u0111\u1ED1i th\u1EE7 m\u1EA5t th\u1EBF.</li>
<li><strong>M\u1EA5t h\u01B0\u1EDBng sau \u0111\xF2n.</strong> Xoay th\xE2n nhi\u1EC1u n\xEAn sau khi ch\xE9m xong quay l\u01B0ng v\u1EC1 ph\xEDa \u0111\u1ED1i th\u1EE7. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp chu\u1ED7i \u0111\u1EA7y \u0111\u1EE7 \u2014 ch\xE9m, b\u0103ng qua, xoay tr\xEAn ch\xE2n ph\u1EA3i, l\xF9i v\u1EC1 chudan \u2014 v\xE0 nh\u1EDD b\u1EA1n t\u1EADp nh\u1EAFc m\u1ED7i l\u1EA7n m\xECnh quay sai h\u01B0\u1EDBng.</li>
</ul>
<h3>T\u1EADp do th\u1EBF n\xE0o</h3>
<ul>
<li><strong>T\u1EADp xoay h\xF4ng kh\xF4ng c\u1EA7n m\u1EE5c ti\xEAu tr\u01B0\u1EDBc:</strong> \u0111\u1EE9ng \u1EDF chudan, gi\u01A1 ki\u1EBFm, ch\xE9m ch\xE9o xu\u1ED1ng trong kh\xF4ng kh\xED, c\u1EA3m nh\u1EADn l\u1EF1c t\u1EEB ch\xE2n tr\xE1i qua h\xF4ng t\u1EDBi ki\u1EBFm \u2014 khi n\xE0o th\u1EA5y h\xF4ng d\u1EABn ki\u1EBFm \u0111i ch\u1EE9 kh\xF4ng ph\u1EA3i tay k\xE9o ki\u1EBFm \u0111i th\xEC m\u1EDBi t\u1EADp v\u1EDBi m\u1EE5c ti\xEAu.</li>
<li><strong>T\u1EADp v\u1EDBi b\u1EA1n t\u1EADp \u0111\u1EE9ng nghi\xEAng:</strong> b\u1EA1n t\u1EADp \u0111\u1EE9ng nghi\xEAng ng\u01B0\u1EDDi \u0111\u1EC3 l\u1ED9 h\xF4ng, m\xECnh ch\xE9m do ch\u1EADm nhi\u1EC1u l\u1EA7n, d\u1EEBng l\u1EA1i \u1EDF l\xFAc ch\u1EA1m \u0111\xF2n \u0111\u1EC3 ki\u1EC3m tra kensen c\xF3 \u0111\xFAng h\xF4ng d\u01B0\u1EDBi kh\xF4ng.</li>
<li><strong>T\u1EADp do sau \u0111\xF2n gi\u1EA3 men:</strong> gi\u01A1 nh\u01B0 men, b\u1EA1n t\u1EADp gi\u01A1 tay \u0111\u1EE1 l\xEAn cao, m\xECnh ch\xE9m do ngay \u2014 t\u1EADp \u0111\u1ECDc s\u01A1 h\u1EDF \u1EDF h\xF4ng, kh\xF4ng ch\u1EC9 t\u1EADp \u0111\u01B0\u1EDDng ki\u1EBFm.</li>
</ul>`,video:[]},{n:17,title:"Tsuki \u2014 \u0111\xE2m h\u1ECDng (ph\u1EA7n 1)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p><strong>Tsuki</strong> (\u7A81\u304D) l\xE0 \u0111\xF2n \u0111\xE2m th\u1EB3ng v\xE0o h\u1ECDng \u0111\u1ED1i th\u1EE7 \u2014 ph\u1EA7n <strong>nodo</strong> \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7 b\u1EDFi v\u1EA1t <strong>tsuki-dare</strong> c\u1EE7a men. Tsuki l\xE0 \u0111\xF2n nguy hi\u1EC3m nh\u1EA5t trong b\u1ED1n \u0111\xF2n: nhanh, kh\xF3 \u0111\u1EE1, nh\u01B0ng c\u0169ng r\u1EE7i ro cao nh\u1EA5t. Ng\u01B0\u1EDDi m\u1EDBi ch\u01B0a n\xEAn t\u1EADp tsuki cho t\u1EDBi khi men, kote, do \u0111\xE3 v\u1EEFng v\xE0 th\u1EA7y cho ph\xE9p.</p>
<p>\u0110i\u1EC3m kh\xE1c bi\u1EC7t l\u1EDBn nh\u1EA5t c\u1EE7a tsuki: <strong>kh\xF4ng gi\u01A1 ki\u1EBFm, kh\xF4ng h\u1EA1 kensen \u2014 \u0111\xE2m th\u1EB3ng t\u1EEB chudan.</strong> Gi\u01A1 ki\u1EBFm l\xEAn r\u1ED3i m\u1EDBi \u0111\xE2m th\xEC \u0111\u1ED1i th\u1EE7 th\u1EA5y tr\u01B0\u1EDBc, m\xE0 h\u1EA1 kensen xu\u1ED1ng th\xEC m\u1EA5t \u0111\u01B0\u1EDDng gi\u1EEFa, t\u1EF1 l\u1ED9 s\u01A1 h\u1EDF.</p>
<h3>C\xE1c b\u01B0\u1EDBc ra \u0111\xF2n</h3>
<h4>1. Chudan-no-kamae \u2014 \u0111\u1EE9ng th\u1EBF</h4>
<p>B\u1EAFt \u0111\u1EA7u t\u1EEB <strong>chudan-no-kamae</strong> (\u4E2D\u6BB5\u306E\u69CB\u3048) \u1EDF kho\u1EA3ng g\u1EA7n \u2014 tsuki ch\u1EC9 hi\u1EC7u qu\u1EA3 \u1EDF t\u1EA7m g\u1EA7n (<strong>chika-ma</strong>). Kensen \u0111\xE3 ch\u0129a s\u1EB5n v\xE0o h\u1ECDng \u0111\u1ED1i th\u1EE7 ngay t\u1EEB th\u1EBF \u0111\u1EE9ng; tsuki kh\xF4ng c\u1EA7n gi\u01A1 ki\u1EBFm v\xEC ki\u1EBFm \u0111\xE3 \u1EDF \u0111\xFAng \u0111\u01B0\u1EDDng \u0111\xE2m.</p>
<h4>2. Kh\xF4ng furikaburi \u2014 gi\u1EEF nguy\xEAn ki\u1EBFm</h4>
<p>Tsuki kh\xF4ng c\xF3 b\u01B0\u1EDBc gi\u01A1 ki\u1EBFm. Gi\u1EEF kensen \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa, kh\xF4ng nh\u1EA5c l\xEAn, kh\xF4ng h\u1EA1 xu\u1ED1ng. Tay tr\xE1i s\u1EB5n s\xE0ng \u0111\u1EA9y, tay ph\u1EA3i d\u1EABn h\u01B0\u1EDBng.</p>
<h4>3. Fumikomi \u2014 b\u01B0\u1EDBc l\u1EDBn v\xE0o</h4>
<p><strong>Fumikomi</strong> (\u8E0F\u307F\u8FBC\u307F): t\u1EEB chudan b\u01B0\u1EDBc ch\xE2n ph\u1EA3i v\xE0o m\u1ED9t b\u01B0\u1EDBc l\u1EDBn, ch\xE2n tr\xE1i \u0111\u1EA1p m\u0169i ch\xE2n \u0111\u1EA9y ng\u01B0\u1EDDi v\u1EC1 tr\u01B0\u1EDBc. H\xF4ng \u0111\u1EA9y v\u1EC1 tr\u01B0\u1EDBc gi\u1EEF th\u0103ng b\u1EB1ng \u2014 th\xE2n kh\xF4ng ch\xFAi, kh\xF4ng ng\u1EEDa.</p>
<h4>4. Datotsu \u2014 \u0111\xE2m th\u1EB3ng</h4>
<p><strong>Datotsu</strong> (\u6253\u7A81): tay tr\xE1i \u0111\u1EA9y chu\xF4i v\u1EC1 tr\u01B0\u1EDBc, tay ph\u1EA3i d\u1EABn h\u01B0\u1EDBng, \u0111\xE2m th\u1EB3ng v\xE0o h\u1ECDng \u0111\u1ED1i th\u1EE7. Ki\u1EBFm \u0111i th\u1EB3ng tr\xEAn \u0111\u01B0\u1EDDng gi\u1EEFa, kh\xF4ng v\xF2ng, kh\xF4ng l\u1EC7ch. \u0110\u01B0a ch\xE2n tr\xE1i l\xEAn ngay sau \u0111\xF3 \u0111\u1EC3 gi\u1EEF th\u1EBF \u0111\u1EE9ng v\u1EEFng. H\xE9t <strong>kiai</strong> (\u6C17\u5408) l\xFAc ch\u1EA1m \u0111\xF2n.</p>
<h4>5. Zanshin \u2014 gi\u1EEF c\u1EA3nh gi\xE1c</h4>
<p><strong>Zanshin</strong> (\u6B8B\u5FC3): sau khi \u0111\xE2m, r\xFAt ki\u1EBFm v\u1EC1 v\xE0 gi\u1EEF c\u1EA3nh gi\xE1c \u2014 kh\xF4ng \u0111\u1EE9ng s\xE1t \u0111\u1ED1i th\u1EE7 qu\xE1 l\xE2u, l\xF9i v\u1EC1 chudan \u1EDF kho\u1EA3ng c\xE1ch an to\xE0n. Tsuki \u0111\u01B0a ng\u01B0\u1EDDi v\xE0o r\u1EA5t g\u1EA7n \u0111\u1ED1i th\u1EE7 n\xEAn sau \u0111\xF2n c\xE0ng ph\u1EA3i c\u1EA9n th\u1EADn.</p>
<h3>S\u01A1 \u0111\u1ED3 t\u1EEBng b\u01B0\u1EDBc</h3>
<p>\`\`<code> chudan \u1EDF t\u1EA7m g\u1EA7n (kensen \u0111\xE3 ch\u0129a h\u1ECDng, kh\xF4ng gi\u01A1, kh\xF4ng h\u1EA1) \u2192 gi\u1EEF nguy\xEAn ki\u1EBFm (tay tr\xE1i s\u1EB5n s\xE0ng \u0111\u1EA9y, tay ph\u1EA3i d\u1EABn h\u01B0\u1EDBng) \u2192 fumikomi l\u1EDBn (ch\xE2n ph\u1EA3i b\u01B0\u1EDBc v\xE0o, tr\xE1i \u0111\u1EA1p, h\xF4ng \u0111\u1EA9y v\u1EC1 tr\u01B0\u1EDBc) \u2192 datotsu (tay tr\xE1i \u0111\u1EA9y, tay ph\u1EA3i d\u1EABn h\u01B0\u1EDBng, \u0111\xE2m th\u1EB3ng h\u1ECDng + kiai) \u2192 zanshin (r\xFAt ki\u1EBFm, ch\xE2n tr\xE1i \u0111\u01B0a l\xEAn, l\xF9i v\u1EC1 chudan an to\xE0n) </code>\`\`</p>
<h3>Khi n\xE0o \u0111\xE1nh tsuki</h3>
<p>Tsuki \u0111\xE1nh khi \u0111\u1ED1i th\u1EE7 \u1EDF t\u1EA7m g\u1EA7n v\xE0 kensen c\u1EE7a h\u1ECD v\u1EEBa r\u1EDDi kh\u1ECFi \u0111\u01B0\u1EDDng gi\u1EEFa \u2014 l\xFAc \u0111\xF3 h\u1ECDng h\u1ECD m\u1EDF ra. M\u1ED9t th\u1EDDi c\u01A1 hay g\u1EB7p l\xE0 l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa gi\u01A1 ki\u1EBFm l\xEAn \u0111\xE1nh men: ki\u1EBFm h\u1ECD \u0111i l\xEAn, \u0111\u01B0\u1EDDng gi\u1EEFa tr\u1ED1ng, \u0111\xE2m th\u1EB3ng v\xE0o h\u1ECDng tr\u01B0\u1EDBc khi \u0111\xF2n men c\u1EE7a h\u1ECD xu\u1ED1ng k\u1ECBp.</p>
<p>Tsuki c\u0169ng d\xF9ng \u0111\u1EC3 tr\u1EEBng ph\u1EA1t \u0111\u1ED1i th\u1EE7 \u0111\u1EE9ng qu\xE1 g\u1EA7n m\xE0 kh\xF4ng th\u1EE7: \u1EDF chika-ma, \u0111\u1ED1i th\u1EE7 \xE1p s\xE1t nh\u01B0ng kensen kh\xF4ng c\xF2n ch\u0129a v\xE0o m\xECnh \u2014 \u0111\xE2m th\u1EB3ng m\u1ED9t c\xE1i r\u1ED3i l\xF9i v\u1EC1. Ng\u01B0\u1EE3c l\u1EA1i, \u0111\u1EEBng \u0111\xE2m tsuki v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 \u0111ang th\u1EE7 v\u1EEFng \u1EDF chudan v\u1EDBi kensen ch\u0129a th\u1EB3ng v\xE0o h\u1ECDng m\xECnh \u2014 ki\u1EBFm c\u1EE7a h\u1ECD \u0111ang ch\u1EB7n \u0111\xFAng \u0111\u01B0\u1EDDng \u0111\xE2m c\u1EE7a m\xECnh.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/tsuki.webp" alt="\u0110\xF2n tsuki \u2014 \u0111\xE2m th\u1EB3ng h\u1ECDng"><figcaption>\u0110\xF2n tsuki \u2014 \u0111\xE2m th\u1EB3ng h\u1ECDng</figcaption></figure>
<p><em>Tsuki: ki\u1EBFm \u0111\xE2m th\u1EB3ng v\u1EC1 tr\u01B0\u1EDBc ngang h\u1ECDng, kh\xF4ng gi\u01A1 ki\u1EBFm l\xEAn, tay tr\xE1i \u0111\u1EA9y, ch\xE2n ph\u1EA3i b\u01B0\u1EDBc v\xE0o. Art anime theo style game.</em></p>`,video:[{id:"iPlhkF4I4yQ",title:"The Basics of Tsuki",channel:"Ryosuke Nakatake",shows:"Th\u1ECB ph\u1EA1m tsuki c\u01A1 b\u1EA3n: du\u1ED7i c\u1EA3 hai tay \u0111\xE2m th\u1EB3ng v\xE0o tsuki-dare (ph\u1EA7n b\u1EA3o v\u1EC7 h\u1ECDng), b\u01B0\u1EDBc v\xE0o b\u1EB1ng h\xF4ng, r\u1ED3i thu v\u1EC1 kamae."}]},{n:18,title:"Tsuki \u2014 \u0111\xE2m h\u1ECDng (ph\u1EA7n 2)",kicker:"B\u1ED1n \u0111\xF2n c\u01A1 b\u1EA3n",html:`<p>Tsuki l\xE0 \u0111\xF2n duy nh\u1EA5t trong b\u1ED1n \u0111\xF2n \u0111\xE1nh v\xE0o m\u1ED9t m\u1EE5c ti\xEAu m\u1EC1m \u2014 h\u1ECDng. V\xEC v\u1EADy tsuki c\xF3 th\xEAm m\u1ED9t ph\u1EA7n m\xE0 ba \u0111\xF2n kia kh\xF4ng c\xF3: an to\xE0n. \u0110\xE1nh tsuki m\xE0 kh\xF4ng ki\u1EC3m so\xE1t \u0111\u01B0\u1EE3c l\u1EF1c th\xEC kh\xF4ng ph\u1EA3i l\xE0 \u0111\xF2n gi\u1ECFi, m\xE0 l\xE0 \u0111\xF2n g\xE2y nguy hi\u1EC3m cho b\u1EA1n t\u1EADp.</p>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Kh\xF4ng gi\u01A1, kh\xF4ng h\u1EA1 kensen:</strong> t\u1EEB chudan \u0111\xE2m th\u1EB3ng v\u1EC1 tr\u01B0\u1EDBc. Gi\u01A1 l\xEAn hay h\u1EA1 xu\u1ED1ng \u0111\u1EC1u l\xE0m m\u1EA5t \u0111\u01B0\u1EDDng gi\u1EEFa v\xE0 b\xE1o tr\u01B0\u1EDBc \u0111\xF2n \u0111\xE1nh.</li>
<li><strong>Tay tr\xE1i \u0111\u1EA9y, tay ph\u1EA3i d\u1EABn h\u01B0\u1EDBng:</strong> l\u1EF1c \u0111\xE2m \u0111\u1EBFn t\u1EEB tay tr\xE1i \u0111\u1EA9y chu\xF4i; tay ph\u1EA3i ch\u1EC9 gi\u1EEF h\u01B0\u1EDBng cho ki\u1EBFm \u0111i th\u1EB3ng.</li>
<li><strong>Ch\u1EC9 \u0111\xE1nh \u1EDF t\u1EA7m g\u1EA7n:</strong> tsuki hi\u1EC7u qu\u1EA3 \u1EDF chika-ma. \u0110\xE1nh t\u1EEB xa th\xEC ph\u1EA3i lao qu\xE1 d\xE0i, \u0111\u1ED1i th\u1EE7 k\u1ECBp \u0111\u1EE1 ho\u1EB7c tr\xE1nh.</li>
<li><strong>H\xF4ng \u0111\u1EA9y v\u1EC1 tr\u01B0\u1EDBc:</strong> b\u01B0\u1EDBc ch\xE2n ph\u1EA3i v\xE0o, h\xF4ng \u0111\u1EA9y theo, ch\xE2n tr\xE1i \u0111\u01B0a l\xEAn ngay sau \u0111\xF3 \u2014 gi\u1EEF th\u0103ng b\u1EB1ng, kh\xF4ng ch\xFAi ng\u01B0\u1EDDi v\xE0o \u0111\u1ED1i th\u1EE7.</li>
<li><strong>Ki\u1EC3m so\xE1t l\u1EF1c:</strong> \u0111\xE2m \u0111\u1EE7 \u0111\u1EC3 ch\u1EA1m \u0111\xEDch, kh\xF4ng \u0111\xE2m m\u1EA1nh qu\xE1 m\u1EE9c. B\u1EA1n t\u1EADp tin t\u01B0\u1EDFng m\xECnh th\xEC m\u1EDBi d\xE1m \u0111\u1EE9ng cho m\xECnh t\u1EADp tsuki.</li>
</ul>
<h3>L\u1ED7i th\u01B0\u1EDDng g\u1EB7p</h3>
<ul>
<li><strong>Gi\u01A1 ki\u1EBFm tr\u01B0\u1EDBc khi \u0111\xE2m.</strong> Gi\u01A1 l\xEAn r\u1ED3i \u0111\xE2m xu\u1ED1ng th\xEC kh\xF4ng c\xF2n l\xE0 tsuki \u2014 \u0111\u1ED1i th\u1EE7 th\u1EA5y tr\u01B0\u1EDBc v\xE0 \u0111\u1EE1 \u0111\u01B0\u1EE3c, m\xE0 \u0111\u01B0\u1EDDng ki\u1EBFm c\u0169ng kh\xF4ng c\xF2n th\u1EB3ng. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp tsuki ch\u1EADm t\u1EEB chudan, gi\u1EEF kensen tr\xEAn \u0111\u01B0\u1EDDng gi\u1EEFa su\u1ED1t qu\xE1 tr\xECnh; nh\u1EDD b\u1EA1n t\u1EADp nh\u1EAFc m\u1ED7i l\u1EA7n kensen r\u1EDDi kh\u1ECFi \u0111\u01B0\u1EDDng gi\u1EEFa.</li>
<li><strong>H\u1EA1 kensen r\u1ED3i m\u1EDBi \u0111\xE2m.</strong> H\u1EA1 \u0111\u1EA7u ki\u1EBFm xu\u1ED1ng r\u1ED3i h\u1EA5t l\xEAn th\xEC \u0111\xF2n ch\u1EADm v\xE0 l\u1ED9. <em>C\xE1ch s\u1EEDa:</em> nh\u01B0 tr\xEAn \u2014 kensen kh\xF4ng r\u1EDDi \u0111\u01B0\u1EDDng gi\u1EEFa, d\xF9 ch\u1EC9 m\u1ED9t ch\xFAt.</li>
<li><strong>\u0110\xE2m qu\xE1 m\u1EA1nh, m\u1EA5t ki\u1EC3m so\xE1t.</strong> \u0110\xE2m h\u1EBFt s\u1EE9c v\xE0o h\u1ECDng b\u1EA1n t\u1EADp l\xE0 nguy hi\u1EC3m, d\xF9 c\xF3 bogu b\u1EA3o v\u1EC7. <em>C\xE1ch s\u1EEDa:</em> t\u1EADp tsuki v\u1EDBi l\u1EF1c v\u1EEBa \u0111\u1EE7 tr\u01B0\u1EDBc, t\u0103ng d\u1EA7n theo s\u1EF1 cho ph\xE9p c\u1EE7a th\u1EA7y; d\u1EEBng ngay khi b\u1EA1n t\u1EADp n\xF3i \u0111au.</li>
<li><strong>Ch\xFAi ng\u01B0\u1EDDi v\u1EC1 tr\u01B0\u1EDBc, m\u1EA5t th\u0103ng b\u1EB1ng.</strong> Lao qu\xE1 m\u1EA1nh m\xE0 ch\xE2n tr\xE1i kh\xF4ng \u0111\u01B0a l\xEAn k\u1ECBp th\xEC ng\u01B0\u1EDDi ch\xFAi v\xE0o \u0111\u1ED1i th\u1EE7, kh\xF4ng r\xFAt v\u1EC1 \u0111\u01B0\u1EE3c. <em>C\xE1ch s\u1EEDa:</em> b\u01B0\u1EDBc ch\xE2n ph\u1EA3i v\u1EEBa \u0111\u1EE7, ch\xE2n tr\xE1i \u0111\u01B0a l\xEAn ngay sau \u0111\xF3, h\xF4ng gi\u1EEF th\u1EB3ng \u2014 t\u1EADp b\u01B0\u1EDBc kh\xF4ng c\u1EA7n \u0111\xE2m tr\u01B0\u1EDBc, r\u1ED3i m\u1EDBi th\xEAm ki\u1EBFm.</li>
</ul>
<h3>An to\xE0n khi t\u1EADp tsuki</h3>
<ul>
<li>Ch\u1EC9 t\u1EADp tsuki khi th\u1EA7y cho ph\xE9p v\xE0 b\u1EA1n t\u1EADp \u0111\xE3 m\u1EB7c bogu \u0111\u1EA7y \u0111\u1EE7, men bu\u1ED9c ch\u1EB7t.</li>
<li>Kh\xF4ng \u0111\xE2m tsuki v\xE0o ng\u01B0\u1EDDi ch\u01B0a m\u1EB7c bogu, kh\xF4ng \u0111\xE2m v\xE0o tr\u1EBB nh\u1ECF khi ch\u01B0a \u0111\u01B0\u1EE3c h\u01B0\u1EDBng d\u1EABn ri\xEAng.</li>
<li>Ki\u1EC3m tra sakigawa (\u0111\u1EA7u b\u1ECDc da c\u1EE7a shinai) tr\u01B0\u1EDBc khi t\u1EADp \u2014 sakigawa r\xE1ch th\xEC \u0111\u1EA7u ki\u1EBFm tre c\xF3 th\u1EC3 g\xE2y th\u01B0\u01A1ng t\xEDch.</li>
<li>Trong thi \u0111\u1EA5u, tsuki c\xF3 quy \u0111\u1ECBnh ri\xEAng theo t\u1EEBng gi\u1EA3i \u2014 h\u1ECFi th\u1EA7y tr\u01B0\u1EDBc khi d\xF9ng tsuki trong tr\u1EADn.</li>
</ul>`,video:[]},{n:19,title:"Harai v\xE0 Nidan-waza",kicker:"K\u0129 thu\u1EADt n\xE2ng cao",html:`<p>Khi \u0111\u1ED1i th\u1EE7 \u0111\xE3 quen v\u1EDBi \u0111\xF2n men th\u1EB3ng c\u1EE7a b\u1EA1n, \u0111\xF2n th\u1EB3ng kh\xF4ng c\xF2n tr\xFAng n\u1EEFa \u2014 l\xFAc \u0111\xF3 c\u1EA7n \u0111\xF2n hai nh\u1ECBp: g\u1EA1t ki\u1EBFm \u0111\u1ED1i th\u1EE7 \u0111i r\u1ED3i \u0111\xE1nh, ho\u1EB7c gi\u1EA3 \u0111\xE1nh ch\u1ED7 n\xE0y r\u1ED3i \u0111\xE1nh th\u1EADt ch\u1ED7 kh\xE1c.</p>
<h3>Harai-men \u2014 g\u1EA1t r\u1ED3i b\u1ED5 men</h3>
<p><strong>Harai-men</strong> (\u6255\u3044\u9762) l\xE0 g\u1EA1t ki\u1EBFm \u0111\u1ED1i th\u1EE7 sang b\xEAn r\u1ED3i b\u1ED5 men ngay. Hai nh\u1ECBp nhanh n\u1ED1i nhau:</p>
<ol>
<li><strong>Harai</strong> (\u6255\u3044, g\u1EA1t): ch\u1EA1m c\u1EA1nh ki\u1EBFm c\u1EE7a m\xECnh v\xE0o ki\u1EBFm \u0111\u1ED1i th\u1EE7, g\u1EA1t ki\u1EBFm h\u1ECD sang b\xEAn. Chuy\u1EC3n \u0111\u1ED9ng nh\u1ECF, tay gi\u1EEF \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa \u2014 kh\xF4ng vung l\u1EDBn.</li>
<li><strong>Men</strong> (\u9762): ngay sau khi ki\u1EBFm \u0111\u1ED1i th\u1EE7 b\u1ECB g\u1EA1t \u0111i, b\u1ED5 men lu\xF4n \u2014 kh\xF4ng gi\u01A1 cao l\u1EA1i t\u1EEB \u0111\u1EA7u, kh\xF4ng d\u1EEBng l\u1EA1i gi\u1EEFa hai nh\u1ECBp.</li>
</ol>
<p>Harai hi\u1EC7u qu\u1EA3 khi \u0111\u1ED1i th\u1EE7 gi\u1EEF ki\u1EBFm ch\u1EB7t \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa v\xE0 kh\xF4ng ch\u1ECBu \u0111\u1ED9ng \u0111\u1EADy. G\u1EA1t m\u1ED9t c\xE1i l\xE0m ki\u1EBFm h\u1ECD l\u1EC7ch \u0111i, \u0111\u01B0\u1EDDng v\xE0o men m\u1EDF ra.</p>
<h3>Nidan-waza \u2014 \u0111\xF2n hai nh\u1ECBp</h3>
<p><strong>Nidan-waza</strong> (\u4E8C\u6BB5\u306E\u6280) l\xE0 \u0111\xF2n hai nh\u1ECBp: \u0111\xF2n \u0111\u1EA7u l\xE0 gi\u1EA3 ho\u1EB7c l\xE0 \u0111\xF2n m\u1EDF, \u0111\xF2n sau m\u1EDBi l\xE0 \u0111\xF2n th\u1EADt. Nguy\xEAn t\u1EAFc l\xE0 d\u1EE5 \u0111\u1ED1i th\u1EE7 \u0111\u1EE1 nh\u1EA7m ch\u1ED7, r\u1ED3i \u0111\xE1nh v\xE0o ch\u1ED7 v\u1EEBa l\u1ED9 ra.</p>
<ul>
<li><strong>Gi\u1EA3 men \u2192 kote th\u1EADt:</strong> b\u1EAFt \u0111\u1EA7u gi\u01A1 ki\u1EBFm nh\u01B0 \u0111\xE1nh men (<strong>furikaburi</strong>), d\u1EE5 \u0111\u1ED1i th\u1EE7 gi\u01A1 tay \u0111\u1EE1 men \u2014 r\u1ED3i d\u1EEBng gi\u1EEFa ch\u1EEBng, h\u1EA1 ki\u1EBFm \u0111\xE1nh kote v\xE0o c\u1ED5 tay v\u1EEBa gi\u01A1 l\xEAn. \u0110\xE2y l\xE0 nidan-waza kinh \u0111i\u1EC3n nh\u1EA5t, hay g\u1EB7p trong thi \u0111\u1EA5u.</li>
<li><strong>Kote \u2192 men:</strong> \u0111\xE1nh kote th\u1EADt l\xE0m \u0111\u1ED1i th\u1EE7 h\u1EA1 tay xu\u1ED1ng \u0111\u1EE1, r\u1ED3i b\u1ED5 men ngay sau \u0111\xF3. \u0110\xF2n \u0111\u1EA7u c\xF3 th\u1EC3 tr\xFAng ho\u1EB7c kh\xF4ng \u2014 quan tr\u1ECDng l\xE0 \u0111\xF2n sau t\u1EDBi \u0111\xFAng l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa \u0111\u1ED9ng \u0111\u1EADy.</li>
<li><strong>Gi\u1EA3 men \u2192 do th\u1EADt:</strong> gi\u01A1 nh\u01B0 men, \u0111\u1ED1i th\u1EE7 \u0111\u1EE1 l\xEAn cao, h\xF4ng l\u1ED9 ra \u2014 ch\xE9m do ch\xE9o v\xE0o h\xF4ng d\u01B0\u1EDBi.</li>
</ul>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Nh\u1ECBp hai ph\u1EA3i nhanh:</strong> kho\u1EA3ng tr\u1ED1ng sau khi \u0111\u1ED1i th\u1EE7 \u0111\u1EE1 nh\u1EA7m ch\u1EC9 t\u1ED3n t\u1EA1i trong ch\u1EDBp m\u1EAFt. Ch\u1EADm m\u1ED9t nh\u1ECBp l\xE0 \u0111\u1ED1i th\u1EE7 \u0111\xE3 v\u1EC1 l\u1EA1i th\u1EBF th\u1EE7.</li>
<li><strong>\u0110\xF2n gi\u1EA3 ph\u1EA3i gi\u1ED1ng th\u1EADt:</strong> gi\u1EA3 men m\xE0 gi\u01A1 n\u1EEDa v\u1EDDi th\xEC \u0111\u1ED1i th\u1EE7 kh\xF4ng tin, kh\xF4ng \u0111\u1EE1 nh\u1EA7m. B\u1EAFt \u0111\u1EA7u \u0111\xF2n gi\u1EA3 nh\u01B0 \u0111\xF2n th\u1EADt, r\u1ED3i h\u1EE7y gi\u1EEFa ch\u1EEBng.</li>
<li><strong>Zanshin sau \u0111\xF2n th\u1EADt:</strong> \u0111\xF2n hai nh\u1ECBp c\xE0ng d\u1EC5 qu\xEAn zanshin v\xEC ng\u01B0\u1EDDi \u0111\xE1nh m\u1EA3i nh\xECn xem \u0111\xF2n gi\u1EA3 c\xF3 l\u1EEBa \u0111\u01B0\u1EE3c kh\xF4ng. \u0110\xE1nh xong v\u1EABn b\u0103ng qua, xoay, v\u1EC1 chudan.</li>
<li><strong>Kh\xF4ng l\u1EA1m d\u1EE5ng:</strong> \u0111\xF2n hai nh\u1ECBp ch\u1EC9 hi\u1EC7u qu\u1EA3 khi \u0111\u1ED1i th\u1EE7 \u0111\xE3 quen v\u1EDBi \u0111\xF2n th\u1EB3ng c\u1EE7a m\xECnh. D\xF9ng li\xEAn t\u1EE5c th\xEC \u0111\u1ED1i th\u1EE7 \u0111\u1ECDc \u0111\u01B0\u1EE3c, ch\u1EDD s\u1EB5n \u0111\xF2n th\u1EE9 hai.</li>
</ul>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/harai.webp" alt="Harai-men \u2014 g\u1EA1t ki\u1EBFm r\u1ED3i b\u1ED5"><figcaption>Harai-men \u2014 g\u1EA1t ki\u1EBFm r\u1ED3i b\u1ED5</figcaption></figure>
<p><em>Harai: ng\u01B0\u1EDDi ch\xE0m g\u1EA1t ki\u1EBFm \u0111\u1ED1i th\u1EE7 tr\u1EAFng sang b\xEAn b\u1EB1ng c\u1EA1nh ki\u1EBFm, hai ki\u1EBFm ch\u1EA1m nhau \u1EDF gi\u1EEFa, chu\u1EA9n b\u1ECB b\u1ED5 men. Art anime theo style game.</em></p>`,video:[{id:"-m16eXThJX0",title:"Tips for taking the center Better Harai Waza",channel:"Kendo Tips",shows:"Th\u1ECB ph\u1EA1m harai-waza: g\u1EA1t shinai \u0111\u1ED1i th\u1EE7 kh\u1ECFi \u0111\u01B0\u1EDDng gi\u1EEFa \u0111\u1EC3 m\u1EDF trung t\xE2m r\u1ED3i \u0111\xE1nh men ngay, k\xE8m ph\xE2n bi\u1EC7t harai v\xE0 suriage."},{id:"obnajYBcuh0",title:"Kote Men: How to Make Effective Nidan-waza | Kendo Lesson",channel:"KendoStar - The Kendo Show",shows:"Th\u1ECB ph\u1EA1m kote-men: \u0111\xF2n kote \u0111\u1EA7u \u0111\xE1nh th\u1EADt c\xF3 \xFD \u0111\u1ED3 r\u1ED3i n\u1ED1i men, c\xE1ch x\u1EED l\xFD khi \u0111\xF2n \u0111\u1EA7u b\u1ECB ch\u1EB7n v\xE0 n\u1ED1i \u0111\xF2n ti\u1EBFp theo."}]},{n:20,title:"Debana v\xE0 Oji-waza",kicker:"K\u0129 thu\u1EADt n\xE2ng cao",html:`<p>C\xF3 hai l\xFAc ra \u0111\xF2n t\u1ED1t nh\u1EA5t trong kendo: l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa b\u1EAFt \u0111\u1EA7u \u0111\xE1nh, v\xE0 l\xFAc \u0111\u1ED1i th\u1EE7 v\u1EEBa \u0111\xE1nh xong. Trang n\xE0y n\xF3i v\u1EC1 c\u1EA3 hai.</p>
<h3>Debana \u2014 \u0111\xE1nh v\xE0o l\xFAc \u0111\u1ED1i th\u1EE7 kh\u1EDFi \u0111\xF2n</h3>
<p><strong>Debana</strong> (\u51FA\u3070\u306A) l\xE0 \u0111\xE1nh ngay khi \u0111\u1ED1i th\u1EE7 v\u1EEBa kh\u1EDFi \u0111\xF2n \u2014 v\u1EEBa gi\u01A1 ki\u1EBFm l\xEAn, ch\u01B0a k\u1ECBp \u0111\xE1nh xu\u1ED1ng. L\xFAc \u0111\xF3 \u0111\u1ED1i th\u1EE7 \u0111ang d\u1ED3n s\u1EE9c v\xE0o \u0111\xF2n c\u1EE7a m\xECnh, kh\xF4ng c\xF2n ph\xF2ng th\u1EE7, m\xE0 \u0111\xF2n c\u1EE7a m\xECnh th\xEC t\u1EDBi tr\u01B0\u1EDBc.</p>
<p>Debana kh\xF3 v\xEC c\u1EA7n \u0111\u1ECDc \u0111\u01B0\u1EE3c \xFD \u0111\u1ECBnh c\u1EE7a \u0111\u1ED1i th\u1EE7: th\u1EA5y vai \u0111\u1ED1i th\u1EE7 v\u1EEBa nh\u1EA5c, ki\u1EBFm v\u1EEBa \u0111\u1ED9ng l\xE0 \u0111\xE1nh ngay. \u0110\xE1nh s\u1EDBm qu\xE1 th\xEC \u0111\u1ED1i th\u1EE7 ch\u01B0a kh\u1EDFi \u0111\xF2n \u2014 \u0111\xF3 ch\u1EC9 l\xE0 \u0111\xF2n th\u01B0\u1EDDng. \u0110\xE1nh mu\u1ED9n qu\xE1 th\xEC \u0111\xF2n c\u1EE7a \u0111\u1ED1i th\u1EE7 \u0111\xE3 xu\u1ED1ng tr\u01B0\u1EDBc \u2014 hai \u0111\xF2n ch\u1EA1m nhau c\xF9ng l\xFAc (<strong>ai-uchi</strong>) th\xEC kh\xF4ng b\xEAn n\xE0o \u0111\u01B0\u1EE3c \u0111i\u1EC3m.</p>
<p>C\xE1ch t\u1EADp debana: nh\u1EDD b\u1EA1n t\u1EADp gi\u01A1 ki\u1EBFm \u0111\xE1nh men ch\u1EADm, m\xECnh \u0111\xE1nh kote ho\u1EB7c men v\xE0o \u0111\xFAng l\xFAc b\u1EA1n t\u1EADp v\u1EEBa b\u1EAFt \u0111\u1EA7u gi\u01A1. T\u1EADp ch\u1EADm r\u1ED3i nhanh d\u1EA7n.</p>
<h3>Oji-waza \u2014 \u0111\xF2n ph\u1EA3n c\xF4ng</h3>
<p><strong>Oji-waza</strong> (\u5FDC\u3058\u6280) l\xE0 \u0111\xF2n ph\u1EA3n c\xF4ng: \u0111\u1EE1 \u0111\xF2n c\u1EE7a \u0111\u1ED1i th\u1EE7 r\u1ED3i \u0111\xE1nh tr\u1EA3 ngay. B\u1ED1n k\u0129 thu\u1EADt ph\u1EA3n c\xF4ng th\u01B0\u1EDDng g\u1EB7p:</p>
<ul>
<li><strong>Nuki</strong> (\u629C\u304D, tr\xE1nh): n\xE9 \u0111\xF2n c\u1EE7a \u0111\u1ED1i th\u1EE7 b\u1EB1ng c\xE1ch l\xF9i ho\u1EB7c xoay th\xE2n, r\u1ED3i \u0111\xE1nh tr\u1EA3 v\xE0o ch\u1ED7 v\u1EEBa l\u1ED9 ra. V\xED d\u1EE5: \u0111\u1ED1i th\u1EE7 b\u1ED5 men, m\xECnh xoay ng\u01B0\u1EDDi tr\xE1nh r\u1ED3i \u0111\xE1nh do.</li>
<li><strong>Suriage</strong> (\u3059\u308A\u4E0A\u3052, h\u1EA5t l\xEAn): tr\u01B0\u1EE3t ki\u1EBFm c\u1EE7a m\xECnh d\u1ECDc theo ki\u1EBFm \u0111\u1ED1i th\u1EE7, h\u1EA5t ki\u1EBFm h\u1ECD l\xEAn, r\u1ED3i \u0111\xE1nh men ngay. Hi\u1EC7u qu\u1EA3 khi \u0111\u1ED1i th\u1EE7 \u0111\xE1nh men th\u1EB3ng v\xE0o m\xECnh.</li>
<li><strong>Kaeshi</strong> (\u8FD4\u3057, tr\u1EA3 l\u1EA1i): \u0111\u1EE1 \u0111\xF2n c\u1EE7a \u0111\u1ED1i th\u1EE7 r\u1ED3i tr\u1EA3 \u0111\xF2n ngay v\xE0o m\u1EE5c ti\xEAu v\u1EEBa m\u1EDF ra. V\xED d\u1EE5: \u0111\u1EE1 men r\u1ED3i tr\u1EA3 do, \u0111\u1EE1 kote r\u1ED3i tr\u1EA3 men.</li>
<li><strong>Uchiotoshi</strong> (\u6253\u3061\u843D\u3068\u3057, \u0111\xE1nh r\u01A1i): \u0111\xE1nh m\u1EA1nh v\xE0o ki\u1EBFm \u0111\u1ED1i th\u1EE7 l\xE0m ki\u1EBFm h\u1ECD r\u01A1i xu\u1ED1ng, r\u1ED3i \u0111\xE1nh men v\xE0o l\xFAc h\u1ECD m\u1EA5t ki\u1EBFm.</li>
</ul>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Ph\u1EA3n c\xF4ng ph\u1EA3i nhanh:</strong> c\u1EEDa s\u1ED5 ph\u1EA3n \u0111\xF2n sau khi \u0111\u1EE1 ch\u1EC9 m\u1EDF trong ch\u1ED1c l\xE1t. \u0110\u1EE1 xong m\xE0 d\u1EEBng l\u1EA1i suy ngh\u0129 th\xEC \u0111\u1ED1i th\u1EE7 \u0111\xE3 v\u1EC1 th\u1EBF th\u1EE7.</li>
<li><strong>\u0110\u1EE1 nh\u1ECF, kh\xF4ng vung l\u1EDBn:</strong> \u0111\u1EE1 \u0111\xF2n b\u1EB1ng chuy\u1EC3n \u0111\u1ED9ng nh\u1ECF, tay gi\u1EEF \u1EDF \u0111\u01B0\u1EDDng gi\u1EEFa. Vung l\u1EDBn \u0111\u1EC3 \u0111\u1EE1 th\xEC ch\xEDnh m\xECnh l\u1ED9 s\u01A1 h\u1EDF.</li>
<li><strong>\u0110\u1EE1 xong ph\u1EA3i \u0111\xE1nh:</strong> ch\u1EC9 \u0111\u1EE1 m\xE0 kh\xF4ng \u0111\xE1nh tr\u1EA3 th\xEC \u0111\u1ED1i th\u1EE7 \u0111\xE1nh ti\u1EBFp. Oji-waza l\xE0 \u0111\u1EE1 + \u0111\xE1nh, kh\xF4ng ph\u1EA3i ch\u1EC9 \u0111\u1EE1.</li>
<li><strong>Debana v\xE0 oji-waza c\u1EA7n \u0111\u1ECDc \u0111\u1ED1i th\u1EE7:</strong> c\u1EA3 hai \u0111\u1EC1u b\u1EAFt \u0111\u1EA7u t\u1EEB vi\u1EC7c nh\xECn ra \xFD \u0111\u1ECBnh c\u1EE7a \u0111\u1ED1i th\u1EE7. T\u1EADp nh\xECn vai, nh\xECn ki\u1EBFm, nh\xECn b\u01B0\u1EDBc ch\xE2n c\u1EE7a \u0111\u1ED1i th\u1EE7 \u2014 kh\xF4ng nh\xECn v\xE0o m\u1EAFt h\u1ECD.</li>
</ul>`,video:[{id:"h17FsYasHTo",title:"[THE KENDO SHOW] - Debana Waza (Debana Men & Debana Kote)",channel:"KendoStar - The Kendo Show",shows:"Th\u1ECB ph\u1EA1m debana-men v\xE0 debana-kote: \u0111\xE1nh ngay kho\u1EA3nh kh\u1EAFc \u0111\u1ED1i th\u1EE7 v\u1EEBa b\u1EAFt \u0111\u1EA7u nh\u1EA5c ki\u1EBFm t\u1EA5n c\xF4ng."},{id:"1iagyTB51fw",title:"E-BOGU Kendo Principles VI - Bokuto Ni Yoru Kendo Kihon Waza Keiko Ho",channel:"ebogucom",shows:"Chu\u1ED7i 9 kata c\u01A1 b\u1EA3n c\u1EE7a AJKF b\u1EB1ng bokuto (Taro Ariga th\u1ECB ph\u1EA1m, thuy\u1EBFt minh ti\u1EBFng Anh): bao qu\xE1t nuki-waza (k.5 men nuki-do), suriage-waza (k.6 kote suriage-men), kaeshi-waza (k.8 men kaeshi-do) v\xE0 uchiotoshi-waza (k.9 do uchiotoshi-men), k\xE8m v\xED d\u1EE5 \u0111\xFAng/sai quay ch\u1EADm."}]},{n:21,title:"Hiki-waza \u2014 \u0111\xE1nh khi l\xF9i",kicker:"K\u0129 thu\u1EADt n\xE2ng cao",html:`<p>Khi hai b\xEAn \xE1p s\xE1t t\u1EDBi m\u1EE9c tsuba ch\u1EA1m nhau (<strong>tsubazeriai</strong>, \u9354\u305C\u308A\u5408\u3044), ki\u1EBFm kh\xF4ng c\xF2n ch\u1ED7 \u0111\u1EC3 vung l\u1EDBn. L\xFAc \u0111\xF3 c\xF3 hai l\u1EF1a ch\u1ECDn: t\xE1ch ra l\u1EA5y l\u1EA1i kho\u1EA3ng c\xE1ch, ho\u1EB7c \u0111\xE1nh ngay khi v\u1EEBa t\xE1ch ra \u2014 \u0111\xF3 l\xE0 <strong>hiki-waza</strong>.</p>
<p><strong>Hiki-waza</strong> (\u5F15\u304D\u6280) l\xE0 \u0111\xF2n \u0111\xE1nh trong l\xFAc l\xF9i ho\u1EB7c tho\xE1t kh\u1ECFi tsubazeriai. Ng\u01B0\u1EDDi \u0111\xE1nh v\u1EEBa l\xF9i v\u1EEBa vung ki\u1EBFm: b\u01B0\u1EDBc ch\xE2n l\xF9i t\u1EA1o kho\u1EA3ng tr\u1ED1ng, ki\u1EBFm vung ra trong kho\u1EA3ng tr\u1ED1ng \u0111\xF3.</p>
<h3>C\xE1c \u0111\xF2n hiki th\u01B0\u1EDDng g\u1EB7p</h3>
<ul>
<li><strong>Hiki-men</strong> (\u5F15\u304D\u9762): l\xF9i kh\u1ECFi tsubazeriai r\u1ED3i b\u1ED5 men.</li>
<li><strong>Hiki-kote</strong> (\u5F15\u304D\u5C0F\u624B): l\xF9i r\u1ED3i \u0111\xE1nh kote v\xE0o c\u1ED5 tay \u0111\u1ED1i th\u1EE7.</li>
<li><strong>Hiki-do</strong> (\u5F15\u304D\u80F4): l\xF9i r\u1ED3i ch\xE9m do ch\xE9o v\xE0o h\xF4ng.</li>
</ul>
<p>C\u1EA3 ba \u0111\u1EC1u chung m\u1ED9t nguy\xEAn t\u1EAFc: ch\xE2n l\xF9i tr\u01B0\u1EDBc, ki\u1EBFm theo sau \u2014 kh\xF4ng ph\u1EA3i ki\u1EBFm vung tr\u01B0\u1EDBc r\u1ED3i ch\xE2n m\u1EDBi l\xF9i.</p>
<h3>C\xE1ch th\u1EF1c hi\u1EC7n</h3>
<ol>
<li>T\u1EEB tsubazeriai, hai tay \u0111\u1EA9y nh\u1EB9 ki\u1EBFm \u0111\u1ED1i th\u1EE7 ra \u0111\u1EC3 t\u1EA1o kho\u1EA3ng tr\u1ED1ng.</li>
<li>B\u01B0\u1EDBc l\xF9i nhanh b\u1EB1ng okuri-ashi \u2014 ch\xE2n tr\xE1i l\xF9i tr\u01B0\u1EDBc, ch\xE2n ph\u1EA3i theo sau, kh\xF4ng b\u1EAFt ch\xE9o ch\xE2n.</li>
<li>Ngay khi kho\u1EA3ng tr\u1ED1ng v\u1EEBa \u0111\u1EE7, vung ki\u1EBFm \u0111\xE1nh v\xE0o m\u1EE5c ti\xEAu \u2014 men th\xEC gi\u01A1 nh\u1ECF r\u1ED3i b\u1ED5, kote th\xEC vung nh\u1ECF, do th\xEC ch\xE9m ch\xE9o.</li>
<li>Sau \u0111\xF2n, gi\u1EEF zanshin v\xE0 l\xF9i v\u1EC1 kho\u1EA3ng c\xE1ch an to\xE0n, v\u1EC1 chudan.</li>
</ol>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li><strong>Ch\u1EC9 \u0111\xE1nh khi \u0111\xE3 c\xF3 kho\u1EA3ng tr\u1ED1ng:</strong> vung ki\u1EBFm l\xFAc c\xF2n d\xEDnh s\xE1t \u0111\u1ED1i th\u1EE7 th\xEC ki\u1EBFm kh\xF4ng \u0111i \u0111\u01B0\u1EE3c, \u0111\xF2n kh\xF4ng c\xF3 l\u1EF1c.</li>
<li><strong>L\xF9i nhanh, \u0111\xE1nh nhanh:</strong> \u0111\u1ED1i th\u1EE7 c\u0169ng \u0111ang t\xE1ch ra \u2014 ch\u1EADm m\u1ED9t nh\u1ECBp l\xE0 h\u1ECD \u0111\xE3 v\u1EC1 th\u1EBF th\u1EE7, \u0111\xF2n c\u1EE7a m\xECnh th\xE0nh \u0111\xF2n mu\u1ED9n.</li>
<li><strong>Kh\xF4ng l\xF9i qu\xE1 xa:</strong> l\xF9i v\u1EEBa \u0111\u1EE7 \u0111\u1EC3 vung ki\u1EBFm. L\xF9i qu\xE1 xa th\xEC \u0111\xF2n kh\xF4ng t\u1EDBi, m\xE0 m\xECnh l\u1EA1i t\u1EF1 \u0111\u01B0a m\xECnh v\u1EC1 toma.</li>
<li><strong>Hiki-waza l\xE0 \u0111\xF2n h\u1EE3p l\u1EC7 trong thi \u0111\u1EA5u:</strong> \u0111\xF2n \u0111\xE1nh khi l\xF9i v\u1EABn \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m n\u1EBFu \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n c\u1EE7a <strong>yuko-datotsu</strong> (xem trang 24) \u2014 \u0111\xFAng m\u1EE5c ti\xEAu, \u0111\xFAng ph\u1EA7n ki\u1EBFm, c\xF3 kiai, c\xF3 zanshin.</li>
<li><strong>\u0110\u1EEBng d\xF9ng hiki-waza \u0111\u1EC3 ch\u1EA1y:</strong> l\xF9i \u0111\u1EC3 \u0111\xE1nh kh\xE1c v\u1EDBi l\xF9i \u0111\u1EC3 tr\u1ED1n. L\xF9i m\xE0 kh\xF4ng \u0111\xE1nh th\xEC ch\u1EC9 l\xE0 b\u1ECF kho\u1EA3ng c\xE1ch \u2014 \u0111\u1ED1i th\u1EE7 s\u1EBD \xE9p t\u1EDBi ngay.</li>
</ul>`,video:[{id:"H1i3PlbTIOM",title:"Kendo Techniques: Hikiwaza - The Kendo Show",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher v\xE0 Max Davies th\u1ECB ph\u1EA1m tsubazeriai v\xE0 hiki-waza: hiki-men, hiki-kote, hiki-do khi l\xF9i ra kh\u1ECFi th\u1EBF \xE1p s\xE1t."}]},{n:22,title:"Jodan \u2014 th\u1EBF tr\xEAn",kicker:"K\u0129 thu\u1EADt n\xE2ng cao",html:`<p><strong>Jodan-no-kamae</strong> (\u4E0A\u6BB5\u306E\u69CB\u3048) l\xE0 th\u1EBF ki\u1EBFm gi\u01A1 tr\xEAn \u0111\u1EA7u, kh\xE1c h\u1EB3n chudan. Jodan l\xE0 th\u1EBF t\u1EA5n c\xF4ng: ng\u01B0\u1EDDi \u0111\u1EE9ng jodan lu\xF4n r\xECnh \u0111\xE1nh, kh\xF4ng ch\u1EDD \u0111\u1EE3i. Tinh th\u1EA7n c\u1EE7a jodan g\u1ECDi l\xE0 &quot;th\u1EBF l\u1EEDa&quot; \u2014 \xE1p \u0111\u1EA3o, kh\xF4ng l\xF9i, kh\xF4ng s\u1EE3 h\xE3i.</p>
<h3>Hidari-jodan \u2014 th\u1EBF chu\u1EA9n</h3>
<p><strong>Hidari-jodan</strong> (\u5DE6\u4E0A\u6BB5) l\xE0 th\u1EBF jodan chu\u1EA9n, d\xF9ng trong s\xE1ch n\xE0y:</p>
<ul>
<li><strong>Ch\xE2n tr\xE1i tr\u01B0\u1EDBc, ch\xE2n ph\u1EA3i sau</strong> \u2014 ng\u01B0\u1EE3c v\u1EDBi chudan. Tr\u1ECDng l\u01B0\u1EE3ng h\u01A1i d\u1ED3n v\u1EC1 tr\u01B0\u1EDBc.</li>
<li><strong>Ki\u1EBFm gi\u01A1 tr\xEAn \u0111\u1EA7u</strong>, \u0111\u1EA7u ki\u1EBFm nghi\xEAng kho\u1EA3ng 45\xB0 ra sau, \u0111u\xF4i chu\xF4i c\xE1ch tr\xE1n kho\u1EA3ng m\u1ED9t n\u1EAFm tay.</li>
<li>Tay tr\xE1i \u1EDF tr\u01B0\u1EDBc tr\xE1n tr\xE1i, tay ph\u1EA3i \u1EDF tr\xEAn \u0111\u1EA7u; c\u1EA3 hai tay si\u1EBFt ch\u1EB7t.</li>
</ul>
<p>C\xF2n c\xF3 <strong>migi-jodan</strong> (\u53F3\u4E0A\u6BB5, ch\xE2n ph\u1EA3i tr\u01B0\u1EDBc) nh\u01B0ng hi\u1EBFm, ch\u1EC9 d\xF9ng tho\xE1ng qua \u2014 ng\u01B0\u1EDDi m\u1EDBi ch\u1EC9 c\u1EA7n h\u1ECDc hidari-jodan.</p>
<h3>\u0110\xF2n c\u1EE7a jodan</h3>
<ul>
<li><strong>Katate-men</strong> (\u7247\u624B\u9762): \u0111\xF2n \u0111\u1EB7c tr\u01B0ng c\u1EE7a jodan \u2014 \u0111\xE1nh men b\u1EB1ng <strong>m\u1ED9t tay tr\xE1i</strong>. Tay ph\u1EA3i \u0111\u1EA9y v\xE0o chu\xF4i \u0111\u1EC3 t\u0103ng t\u1ED1c r\u1ED3i bu\xF4ng v\u1EC1 v\xF9ng do ngay sau khi ki\u1EBFm r\u1EDDi tay. \u0110\u1ED3ng th\u1EDDi ch\xE2n tr\xE1i fumikomi, ch\xE2n ph\u1EA3i k\xE9o theo sau. T\u1EA7m \u0111\xE1nh xa h\u01A1n men hai tay, t\u1ED1c \u0111\u1ED9 nhanh h\u01A1n.</li>
<li><strong>Katate-kote</strong> (\u7247\u624B\u5C0F\u624B): \u0111\xE1nh kote m\u1ED9t tay. Mu\u1ED1n ch\u1EAFc th\xEC \u0111\u01B0a kensen \u0111\u1ED1i th\u1EE7 v\xE0o v\xF2ng tr\xF2n t\u1EA1o b\u1EDFi hai tay v\xE0 chu\xF4i ki\u1EBFm c\u1EE7a m\xECnh r\u1ED3i m\u1EDBi \u0111\xE1nh.</li>
<li><strong>Tsuki:</strong> kh\xF4ng \u0111\xE1nh \u0111\u01B0\u1EE3c t\u1EEB jodan v\xEC ki\u1EBFm \u0111ang \u1EDF tr\xEAn \u0111\u1EA7u.</li>
<li><strong>Do:</strong> \u0111\xE1nh \u0111\u01B0\u1EE3c nh\u01B0ng ch\u1EADm h\u01A1n v\xEC ph\u1EA3i h\u1EA1 ki\u1EBFm xu\u1ED1ng.</li>
</ul>
<h3>\u0110i\u1EC3m m\u1EA1nh v\xE0 \u0111i\u1EC3m y\u1EBFu</h3>
<ul>
<li><strong>\u0110i\u1EC3m m\u1EA1nh:</strong> t\u1EA7m men xa h\u01A1n, katate-men nhanh h\u01A1n men hai tay; men c\u1EE7a m\xECnh kh\xF3 b\u1ECB \u0111\xE1nh v\xEC ki\u1EBFm \u0111\xE3 \u1EDF tr\xEAn \u0111\u1EA7u che ch\u1EAFn.</li>
<li><strong>\u0110i\u1EC3m y\u1EBFu:</strong> c\u1EA3 hai kote \u0111\u1EC1u l\u1ED9 ra v\xEC tay gi\u01A1 cao qu\xE1 vai; tsuki v\xE0 do c\u1EE7a m\xECnh d\u1EC5 b\u1ECB \u0111\xE1nh h\u01A1n; kh\xF4ng c\xF2n kensen che ch\u1EAFn \u0111\u01B0\u1EDDng gi\u1EEFa \u2014 ch\u1EC9 c\xF2n maai v\xE0 seme \u0111\u1EC3 t\u1EF1 v\u1EC7; ph\xE1n \u0111o\xE1n kho\u1EA3ng c\xE1ch kh\xF3 h\u01A1n v\xEC th\u1EBF \u0111\u1EE9ng kh\xE1c h\u1EB3n chudan.</li>
</ul>
<p>Ng\u01B0\u1EDDi \u0111\xE1nh jodan ph\u1EA3i ch\u1EA5p nh\u1EADn \u0111\xE1nh \u0111\u1ED5i: l\u1EA5y t\u1ED1c \u0111\u1ED9 v\xE0 t\u1EA7m xa c\u1EE7a katate-men \u0111\u1EC3 \u0111\u1ED5i l\u1EA5y vi\u1EC7c kote, tsuki, do c\u1EE7a m\xECnh \u0111\u1EC1u h\u1EDF. V\xEC v\u1EADy jodan ch\u1EC9 d\xE0nh cho ng\u01B0\u1EDDi \u0111\xE3 v\u1EEFng chudan v\xE0 hi\u1EC3u r\xF5 maai \u2014 kh\xF4ng ph\u1EA3i th\u1EBF \u0111\u1EC3 ng\u01B0\u1EDDi m\u1EDBi b\u1EAFt \u0111\u1EA7u.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/p1-back-jodan.webp" alt="Jodan nh\xECn t\u1EEB sau l\u01B0ng"><figcaption>Jodan nh\xECn t\u1EEB sau l\u01B0ng</figcaption></figure>
<p><em>Hidari-jodan nh\xECn t\u1EEB sau l\u01B0ng: ki\u1EBFm gi\u01A1 tr\xEAn \u0111\u1EA7u, d\xE2y himo v\xE0 koshiita v\u1EABn th\u1EA5y r\xF5. Art anime theo style game.</em></p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/jodan-side.webp" alt="Hidari-jodan nh\xECn ngang"><figcaption>Hidari-jodan nh\xECn ngang</figcaption></figure>
<p><em>Hidari-jodan nh\xECn ngang: ch\xE2n tr\xE1i tr\u01B0\u1EDBc \u0111\u1EB7t ph\u1EB3ng, ch\xE2n ph\u1EA3i sau nh\u1EA5c g\xF3t, ki\u1EBFm gi\u01A1 tr\xEAn \u0111\u1EA7u nghi\xEAng 45\xB0 ra sau, tay tr\xE1i tr\u01B0\u1EDBc tr\xE1n. Art anime theo style game.</em></p>`,video:[{id:"HKR_dZoMtEA",title:"Chiba Masashi \u23AA\u5343\u8449\u4EC1 ",channel:"Kendo Jidai International",shows:"Chiba Masashi (Hanshi 8-dan, 3 l\u1EA7n v\xF4 \u0111\u1ECBch to\xE0n Nh\u1EADt) th\u1ECB ph\u1EA1m jodan-no-kamae: ch\xE2n tr\xE1i l\xEAn tr\u01B0\u1EDBc, tay tr\xE1i c\xE1ch tr\xE1n 1-2 n\u1EAFm tay, katate-men m\u1ED9t tay, \u0111e d\u1ECDa kote \u0111\u1EC3 m\u1EDF men, k\xE8m quay ch\u1EADm (ph\u1EE5 \u0111\u1EC1 ti\u1EBFng Anh)."}]},{n:23,title:"Nitou \u2014 hai ki\u1EBFm",kicker:"K\u0129 thu\u1EADt n\xE2ng cao",html:`<p><strong>Nitou</strong> (\u4E8C\u5200) l\xE0 th\u1EBF \u0111\xE1nh hai ki\u1EBFm c\xF9ng l\xFAc: m\u1ED9t ki\u1EBFm d\xE0i, m\u1ED9t ki\u1EBFm ng\u1EAFn. G\u1ED1c c\u1EE7a nitou l\xE0 tr\u01B0\u1EDDng ph\xE1i <strong>Niten Ichi-ryu</strong> (\u4E8C\u5929\u4E00\u6D41, Nh\u1ECB Thi\xEAn Nh\u1EA5t L\u01B0u) c\u1EE7a <strong>Miyamoto Musashi</strong> (\u5BAE\u672C\u6B66\u8535). Kendo hi\u1EC7n \u0111\u1EA1i c\xF4ng nh\u1EADn nitou l\xE0 m\u1ED9t th\u1EBF \u0111\xE1nh h\u1EE3p l\u1EC7.</p>
<h3>Hai thanh ki\u1EBFm</h3>
<ul>
<li><strong>Daito</strong> (\u5927\u5200, ki\u1EBFm d\xE0i): d\xE0i t\u1ED1i \u0111a 114 cm, nh\u1EB9 h\u01A1n ki\u1EBFm th\u01B0\u1EDDng \u0111\u1EC3 c\u1EA7m m\u1ED9t tay \u0111\u01B0\u1EE3c \u2014 c\u1EA7m tay <strong>ph\u1EA3i</strong>.</li>
<li><strong>Shoto</strong> (\u5C0F\u5200, ki\u1EBFm ng\u1EAFn): d\xE0i t\u1ED1i \u0111a 62 cm \u2014 c\u1EA7m tay <strong>tr\xE1i</strong>.</li>
</ul>
<p>C\u0169ng c\xF3 c\xE1ch c\u1EA7m ng\u01B0\u1EE3c (<strong>gyaku-nitou</strong>, tay tr\xE1i c\u1EA7m daito) nh\u01B0ng s\xE1ch n\xE0y ch\u1EC9 n\xF3i c\xE1ch chu\u1EA9n: daito ph\u1EA3i, shoto tr\xE1i.</p>
<h3>C\xE1ch \u0111\xE1nh</h3>
<p>Th\u1EBF \u0111\xE1nh nitou: daito ch\u0129a v\u1EC1 h\u1ECDng v\xE0 \u0111\u01B0\u1EDDng gi\u1EEFa c\u1EE7a \u0111\u1ED1i th\u1EE7 (nh\u01B0 chudan m\u1ED9t tay), shoto c\u1EA7m th\u1EA5p g\u1EA7n ng\u01B0\u1EDDi \u0111\u1EC3 th\u1EE7. Nguy\xEAn t\u1EAFc l\xE0 <strong>m\u1ED9t ki\u1EBFm kh\u1ED1ng ch\u1EBF ki\u1EBFm \u0111\u1ED1i th\u1EE7, ki\u1EBFm c\xF2n l\u1EA1i \u0111\xE1nh</strong>:</p>
<ul>
<li><strong>Daito</strong> \u0111\xE1nh men, do, kote b\u1EB1ng m\u1ED9t tay.</li>
<li><strong>Shoto</strong> \u0111\xE1nh kote v\xE0 tsuki \u1EDF t\u1EA7m g\u1EA7n; shoto \u0111\u1EE1 (parry) r\u1EA5t m\u1EA1nh v\xEC lu\xF4n s\u1EB5n \u1EDF g\u1EA7n ng\u01B0\u1EDDi.</li>
<li>L\xFAc \xE1p s\xE1t (<strong>tsubazeriai</strong>), hai ki\u1EBFm b\u1EAFt ch\xE9o: shoto d\u01B0\u1EDBi, daito tr\xEAn.</li>
</ul>
<p>Nghi l\u1EC5 c\u0169ng kh\xE1c: l\xFAc c\u1EA7m ki\u1EBFm ch\u1EDD (<strong>sageto</strong>), c\u1EA7m c\u1EA3 hai ki\u1EBFm b\u1EB1ng tay tr\xE1i; r\xFAt ki\u1EBFm th\xEC tay ph\u1EA3i r\xFAt ki\u1EBFm cho tay tr\xE1i tr\u01B0\u1EDBc, r\u1ED3i m\u1EDBi r\xFAt ki\u1EBFm c\xF2n l\u1EA1i; tra ki\u1EBFm l\xE0m ng\u01B0\u1EE3c l\u1EA1i.</p>
<h3>Lu\u1EADt ri\xEAng c\u1EE7a nitou</h3>
<p>Lu\u1EADt quan tr\u1ECDng nh\u1EA5t: <strong>\u0111\xF2n b\u1EB1ng shoto ch\u1EC9 t\xEDnh \u0111i\u1EC3m khi ng\u01B0\u1EDDi \u0111\xE1nh \u0111ang kh\u1ED1ng ch\u1EBF ki\u1EBFm \u0111\u1ED1i th\u1EE7 b\u1EB1ng daito v\xE0 tay du\u1ED7i \u0111\u1EE7 d\xE0i</strong>. \u0110\xF2n shoto t\u1EEB tsubazeriai (\xE1p s\xE1t) kh\xF4ng t\xEDnh \u0111i\u1EC3m, v\u1EC1 nguy\xEAn t\u1EAFc.</p>
<p>Ngo\xE0i ra: n\u1EBFu m\u1ED9t ki\u1EBFm c\u1EE7a ng\u01B0\u1EDDi \u0111\xE1nh nitou b\u1ECB g\xE3y m\xE0 kh\xF4ng c\xF3 ki\u1EBFm thay, ng\u01B0\u1EDDi \u0111\xF3 b\u1ECB x\u1EED thua tr\u1EADn.</p>
<h3>\u0110i\u1EC3m c\u1EA7n nh\u1EDB</h3>
<ul>
<li>Nitou m\u1EA1nh \u1EDF kh\u1EA3 n\u0103ng v\u1EEBa th\u1EE7 v\u1EEBa c\xF4ng c\xF9ng l\xFAc \u2014 nh\u01B0ng m\u1ED7i ki\u1EBFm ch\u1EC9 d\xF9ng m\u1ED9t tay n\xEAn \u0111\xF2n kh\xF4ng m\u1EA1nh b\u1EB1ng \u0111\xF2n hai tay.</li>
<li>Ng\u01B0\u1EDDi \u0111\xE1nh nitou ph\u1EA3i luy\u1EC7n c\u1EA3 hai tay \u0111\u1ED9c l\u1EADp \u2014 tay ph\u1EA3i v\xE0 tay tr\xE1i l\xE0m hai vi\u1EC7c kh\xE1c nhau c\xF9ng m\u1ED9t l\xFAc.</li>
<li>G\u1EB7p \u0111\u1ED1i th\u1EE7 nitou th\xEC \u0111\u1EEBng ch\u1EC9 nh\xECn m\u1ED9t ki\u1EBFm \u2014 ki\u1EBFm c\xF2n l\u1EA1i lu\xF4n c\xF3 th\u1EC3 \u0111\xE1nh v\xE0o l\xFAc m\xECnh kh\xF4ng \u0111\u1EC3 \xFD.</li>
</ul>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/nitou.webp" alt="Th\u1EBF nitou \u2014 hai ki\u1EBFm"><figcaption>Th\u1EBF nitou \u2014 hai ki\u1EBFm</figcaption></figure>
<p><em>Nitou: tay ph\u1EA3i c\u1EA7m daito (ki\u1EBFm d\xE0i) ch\u0129a v\u1EC1 tr\u01B0\u1EDBc, tay tr\xE1i c\u1EA7m shoto (ki\u1EBFm ng\u1EAFn) th\u1EA5p g\u1EA7n ng\u01B0\u1EDDi. Art anime theo style game.</em></p>`,video:[{id:"Gr9CLAPPOA0",title:"Kendo Nito-Ryu [Two Swords] (Full Version) KENDO PRINCIPLES 4",channel:"KOBY PICTURES",shows:"Matthew Raymond (5-dan, tuy\u1EC3n Canada) th\u1ECB ph\u1EA1m nitou \u0111\u1EA7y \u0111\u1EE7: kamae jodan daito/shoto, kho\u1EA3ng c\xE1ch, men/kote/do/tsuki hai ki\u1EBFm, debana v\xE0 hiki-waza hai ki\u1EBFm (thuy\u1EBFt minh ti\u1EBFng Anh)."}]},{n:24,title:"Lu\u1EADt thi \u0111\u1EA5u (1) \u2014 \u0110\xF2n h\u1EE3p l\u1EC7",kicker:"Lu\u1EADt thi \u0111\u1EA5u",html:`<p>Thi \u0111\u1EA5u kendo g\u1ECDi l\xE0 <strong>shiai</strong> (\u8A66\u5408). Hi\u1EC3u lu\u1EADt gi\xFAp ng\u01B0\u1EDDi xem hi\u1EC3u v\xEC sao c\xF3 \u0111\xF2n \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m, c\xF3 \u0111\xF2n kh\xF4ng \u2014 v\xE0 gi\xFAp ng\u01B0\u1EDDi \u0111\u1EA5u bi\u1EBFt m\xECnh c\u1EA7n l\xE0m g\xEC \u0111\u1EC3 ghi \u0111i\u1EC3m.</p>
<h3>Sanbon-shobu \u2014 th\u1EAFng hai \u0111i\u1EC3m</h3>
<p><strong>Sanbon-shobu</strong> (\u4E09\u672C\u52DD\u8CA0) l\xE0 th\u1EC3 th\u1EE9c chu\u1EA9n: ai ghi <strong>2 ippon</strong> (\u0111i\u1EC3m) tr\u01B0\u1EDBc th\xEC th\u1EAFng. H\u1EBFt gi\u1EDD m\xE0 m\u1ED9t b\xEAn c\xF3 1 ippon th\xEC b\xEAn \u0111\xF3 th\u1EAFng. H\xF2a 0\u20130 ho\u1EB7c 1\u20131 th\xEC \u0111\u1EA5u hi\u1EC7p ph\u1EE5 (xem trang 25).</p>
<h3>Yuko-datotsu \u2014 \u0111\xF2n h\u1EE3p l\u1EC7</h3>
<p><strong>Yuko-datotsu</strong> (\u6709\u52B9\u6253\u7A81) l\xE0 \u0111\xF2n \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m. M\u1ED9t \u0111\xF2n ch\u1EC9 th\xE0nh ippon khi \u0111\u1EE7 m\u1ECDi \u0111i\u1EC1u ki\u1EC7n sau:</p>
<ul>
<li><strong>\u0110\xFAng m\u1EE5c ti\xEAu:</strong> ch\u1EC9 b\u1ED1n ch\u1ED7 \u0111\u01B0\u1EE3c t\xEDnh \u2014 <strong>men</strong> (\u9762, \u0111\u1EA7u), <strong>kote</strong> (\u5C0F\u624B, c\u1ED5 tay), <strong>do</strong> (\u80F4, h\xF4ng), <strong>tsuki</strong> (\u7A81\u304D, h\u1ECDng). \u0110\xE1nh v\xE0o ch\u1ED7 kh\xE1c kh\xF4ng t\xEDnh \u0111i\u1EC3m.</li>
<li><strong>\u0110\xFAng ph\u1EA7n ki\u1EBFm:</strong> \u0111\xF2n ch\u1EA1m b\u1EB1ng <strong>datotsu-bu</strong> (\u6253\u7A81\u90E8) c\u1EE7a shinai \u2014 \u0111o\u1EA1n t\u1EEB \u0111\u1EA7u ki\u1EBFm t\u1EDBi kho\u1EA3ng nakayui. Ch\u1EA1m b\u1EB1ng chu\xF4i hay th\xE2n ki\u1EBFm th\xEC kh\xF4ng t\xEDnh.</li>
<li><strong>\u0110\xFAng hasuji:</strong> \u0111\u01B0\u1EDDng ki\u1EBFm \u0111\xFAng \u2014 men b\u1ED5 th\u1EB3ng, do ch\xE9m ch\xE9o, tsuki \u0111\xE2m th\u1EB3ng. \u0110\u01B0\u1EDDng ki\u1EBFm l\u1EC7ch th\xEC kh\xF4ng t\xEDnh.</li>
<li><strong>\u0110\xFAng t\u01B0 th\u1EBF:</strong> th\xE2n th\u1EC3 ngay ng\u1EAFn l\xFAc ch\u1EA1m \u0111\xF2n, kh\xF4ng xi\xEAu v\u1EB9o, kh\xF4ng m\u1EA5t th\u0103ng b\u1EB1ng.</li>
<li><strong>C\xF3 kiai:</strong> h\xE9t kiai l\xFAc ch\u1EA1m \u0111\xF2n, th\u1EC3 hi\u1EC7n kh\xED th\u1EBF.</li>
<li><strong>C\xF3 zanshin:</strong> sau \u0111\xF2n v\u1EABn gi\u1EEF c\u1EA3nh gi\xE1c, kh\xF4ng quay l\u01B0ng, kh\xF4ng h\u1EA1 ki\u1EBFm ngay.</li>
</ul>
<h3>Ki-ken-tai-ichi \u2014 ba th\u1EE9 h\u1EE3p l\xE0m m\u1ED9t</h3>
<p>T\u1EA5t c\u1EA3 c\xE1c \u0111i\u1EC1u ki\u1EC7n tr\xEAn g\xF3i l\u1EA1i trong m\u1ED9t nguy\xEAn t\u1EAFc: <strong>ki-ken-tai-ichi</strong> (\u6C17\u5263\u4F53\u4E00\u81F4, kh\xED \u2013 ki\u1EBFm \u2013 th\u1EC3 nh\u1EA5t nh\u01B0). Kh\xED th\u1EBF (<strong>ki</strong>), \u0111\u01B0\u1EDDng ki\u1EBFm (<strong>ken</strong>) v\xE0 th\xE2n th\u1EC3 (<strong>tai</strong>) ph\u1EA3i c\xF9ng t\u1EDBi m\u1ED9t l\xFAc. Ki\u1EBFm ch\u1EA1m \u0111\xFAng ch\u1ED7 m\xE0 b\u01B0\u1EDBc ch\xE2n ch\u01B0a t\u1EDBi, hay kh\xED th\u1EBF ch\u01B0a \u0111\u1EE7, th\xEC tr\u1ECDng t\xE0i kh\xF4ng gi\u01A1 c\u1EDD.</p>
<p>V\xEC v\u1EADy trong thi \u0111\u1EA5u, \u0111\xF2n \u0111\xE1nh m\u1EA1nh ch\u01B0a ch\u1EAFc \u0111\u01B0\u1EE3c \u0111i\u1EC3m \u2014 \u0111\xF2n \u0111\xE1nh \u0111\xFAng l\xFAc, \u0111\xFAng t\u01B0 th\u1EBF, \u0111\u1EE7 kh\xED th\u1EBF m\u1EDBi \u0111\u01B0\u1EE3c \u0111i\u1EC3m. Ng\u01B0\u1EDDi m\u1EDBi xem thi \u0111\u1EA5u hay th\u1EAFc m\u1EAFc &quot;sao \u0111\xF2n \u0111\xF3 tr\xFAng m\xE0 kh\xF4ng t\xEDnh&quot; \u2014 c\xE2u tr\u1EA3 l\u1EDDi th\u01B0\u1EDDng n\u1EB1m \u1EDF m\u1ED9t trong s\xE1u \u0111i\u1EC1u ki\u1EC7n tr\xEAn.</p>`,video:[{id:"wdSilmaKFL4",title:"Kenshiro MATSUZAKI -eK Ryusuke NATSUMEDA - 71st All Japan KENDO Championship - Final 63",channel:"\u5168\u65E5\u672C\u5263\u9053\u9023\u76DF (All Japan Kendo Federation)",shows:"Chung k\u1EBFt gi\u1EA3i v\xF4 \u0111\u1ECBch to\xE0n Nh\u1EADt l\u1EA7n 71 (Budokan, 03/11/2023): Matsuzaki Kenshiro vs Natsumeda Ryusuke, th\u1EA5y r\xF5 rei, sonkyo, tr\u1ECDng t\xE0i shinpan v\xE0 ippon kote quy\u1EBFt \u0111\u1ECBnh \u1EDF encho."}]},{n:25,title:"Lu\u1EADt thi \u0111\u1EA5u (2) \u2014 L\u1ED7i, hi\u1EC7p ph\u1EE5 v\xE0 tr\u1ECDng t\xE0i",kicker:"Lu\u1EADt thi \u0111\u1EA5u",html:`<h3>Hansoku v\xE0 jogai \u2014 l\u1ED7i</h3>
<ul>
<li><strong>Hansoku</strong> (\u53CD\u5247): l\u1ED7i trong tr\u1EADn \u2014 v\xED d\u1EE5 n\u1EAFm ki\u1EBFm \u0111\u1ED1i th\u1EE7, x\xF4 \u0111\u1EA9y, \u0111\xE1nh sau khi tr\u1ECDng t\xE0i \u0111\xE3 d\u1EEBng tr\u1EADn. Ph\u1EA1m l\u1ED7i th\xEC b\u1ECB ph\u1EA1t theo quy \u0111\u1ECBnh c\u1EE7a gi\u1EA3i.</li>
<li><strong>Jogai</strong> (\u5834\u5916): b\u01B0\u1EDBc ra ngo\xE0i s\xE2n. B\u01B0\u1EDBc h\u1EB3n ra ngo\xE0i bi\xEAn th\xEC t\xEDnh m\u1ED9t l\u1ED7i; l\u1ED7i l\u1EA7n hai th\xEC \u0111\u1ED1i th\u1EE7 \u0111\u01B0\u1EE3c m\u1ED9t ippon. V\xEC v\u1EADy qu\u1EA3n l\xFD kho\u1EA3ng c\xE1ch kh\xF4ng ch\u1EC9 \u0111\u1EC3 \u0111\xE1nh tr\xFAng \u2014 c\xF2n \u0111\u1EC3 kh\xF4ng b\u1ECB \xE9p ra kh\u1ECFi s\xE2n.</li>
</ul>
<h3>Encho v\xE0 hantei \u2014 hi\u1EC7p ph\u1EE5 v\xE0 x\u1EED th\u1EAFng</h3>
<p>H\xF2a 0\u20130 ho\u1EB7c 1\u20131 sau gi\u1EDD thi \u0111\u1EA5u ch\xEDnh th\xEC \u0111\u1EA5u hi\u1EC7p ph\u1EE5 <strong>encho</strong> (\u5EF6\u9577): ai ghi ippon tr\u01B0\u1EDBc th\xEC th\u1EAFng ngay (sudden-death). H\u1EBFt encho m\xE0 v\u1EABn h\xF2a th\xEC tr\u1ECDng t\xE0i x\u1EED th\u1EAFng b\u1EB1ng <strong>hantei</strong> (\u5224\u5B9A) \u2014 quy\u1EBFt \u0111\u1ECBnh theo th\u1EBF tr\u1EADn: b\xEAn n\xE0o \xE9p t\u1ED1t h\u01A1n, kh\xED th\u1EBF t\u1ED1t h\u01A1n, \u0111\xF2n s\u1EAFc h\u01A1n trong c\u1EA3 tr\u1EADn th\xEC th\u1EAFng.</p>
<h3>Tr\u1ECDng t\xE0i v\xE0 s\xE2n \u0111\u1EA5u</h3>
<ul>
<li>Tr\u1EADn \u0111\u1EA5u c\xF3 <strong>3 tr\u1ECDng t\xE0i</strong> (<strong>shinpan</strong>, \u5BE9\u5224): m\u1ED9t tr\u1ECDng t\xE0i ch\xEDnh v\xE0 hai tr\u1ECDng t\xE0i ph\u1EE5. Khi c\xF3 ippon, tr\u1ECDng t\xE0i gi\u01A1 c\u1EDD: <strong>c\u1EDD \u0111\u1ECF</strong> cho m\u1ED9t b\xEAn, <strong>c\u1EDD tr\u1EAFng</strong> cho b\xEAn kia. C\u1EA7n \xEDt nh\u1EA5t hai trong ba tr\u1ECDng t\xE0i \u0111\u1ED3ng \xFD th\xEC ippon m\u1EDBi \u0111\u01B0\u1EE3c c\xF4ng nh\u1EADn.</li>
<li><strong>S\xE2n \u0111\u1EA5u</strong> r\u1ED9ng kho\u1EA3ng 9\u201311 m, c\xF3 v\u1EA1ch bi\xEAn r\xF5 r\xE0ng v\xE0 hai v\u1EA1ch xu\u1EA5t ph\xE1t cho hai b\xEAn \u0111\u1EE9ng l\xFAc b\u1EAFt \u0111\u1EA7u.</li>
<li><strong>Th\u1EDDi gian tr\u1EADn \u0111\u1EA5u chu\u1EA9n l\xE0 5 ph\xFAt.</strong> T\xF9y t\u1EEBng gi\u1EA3i m\xE0 th\u1EDDi gian c\xF3 th\u1EC3 kh\xE1c \u2014 h\u1ECFi ban t\u1ED5 ch\u1EE9c tr\u01B0\u1EDBc khi \u0111\u1EA5u.</li>
</ul>
<h3>Tr\xECnh t\u1EF1 m\u1ED9t tr\u1EADn \u0111\u1EA5u</h3>
<ol>
<li>Hai b\xEAn v\xE0o s\xE2n, ch\xE0o nhau (<strong>rei</strong>), ng\u1ED3i x\u1ED5m ch\xE0o (<strong>sonkyo</strong>).</li>
<li>Tr\u1ECDng t\xE0i h\xF4 b\u1EAFt \u0111\u1EA7u, hai b\xEAn v\xE0o chudan.</li>
<li>\u0110\u1EA5u cho t\u1EDBi khi c\xF3 ippon: tr\u1ECDng t\xE0i d\u1EEBng tr\u1EADn, c\xF4ng b\u1ED1 \u0111\xF2n ghi \u0111i\u1EC3m, hai b\xEAn v\u1EC1 v\u1ECB tr\xED, ch\xE0o ng\u1EAFn r\u1ED3i \u0111\u1EA5u ti\u1EBFp.</li>
<li>H\u1EBFt tr\u1EADn: hai b\xEAn ch\xE0o nhau, ch\xE0o tr\u1ECDng t\xE0i, r\u1EDDi s\xE2n.</li>
</ol>
<p>Trong su\u1ED1t tr\u1EADn \u0111\u1EA5u, nghe hi\u1EC7u l\u1EC7nh c\u1EE7a tr\u1ECDng t\xE0i v\xE0 d\u1EEBng l\u1EA1i ngay khi tr\u1ECDng t\xE0i h\xF4 d\u1EEBng \u2014 \u0111\xE1nh ti\u1EBFp sau hi\u1EC7u l\u1EC7nh d\u1EEBng l\xE0 l\u1ED7i hansoku.</p>`,video:[]},{n:26,title:"Luy\u1EC7n t\u1EADp \u2014 Suburi",kicker:"Luy\u1EC7n t\u1EADp",html:`<p><strong>Suburi</strong> (\u7D20\u632F\u308A) l\xE0 t\u1EADp vung ki\u1EBFm m\u1ED9t m\xECnh, kh\xF4ng c\xF3 \u0111\u1ED1i th\u1EE7. Nghe th\xEC \u0111\u01A1n \u0111i\u1EC7u, nh\u01B0ng suburi l\xE0 c\xE1ch nhanh nh\u1EA5t \u0111\u1EC3 s\u1EEDa t\u01B0 th\u1EBF, r\xE8n s\u1EE9c b\u1EC1n v\xE0 bi\u1EBFn \u0111\xF2n \u0111\xE1nh th\xE0nh ph\u1EA3n x\u1EA1. Ng\u01B0\u1EDDi t\u1EADp kendo l\xE2u n\u0103m v\u1EABn t\u1EADp suburi m\u1ED7i ng\xE0y.</p>
<h3>C\xE1c ki\u1EC3u suburi</h3>
<ul>
<li><strong>Shomen-suburi</strong> (\u6B63\u9762\u7D20\u632F\u308A): vung men th\u1EB3ng \u2014 gi\u01A1 ki\u1EBFm l\xEAn (<strong>furikaburi</strong>) r\u1ED3i b\u1ED5 xu\u1ED1ng \u0111\u01B0\u1EDDng gi\u1EEFa, k\xE8m b\u01B0\u1EDBc fumikomi. \u0110\xE2y l\xE0 ki\u1EC3u suburi c\u01A1 b\u1EA3n nh\u1EA5t, t\u1EADp nhi\u1EC1u nh\u1EA5t.</li>
<li><strong>Sayu-men</strong> (\u5DE6\u53F3\u9762): vung men sang tr\xE1i r\u1ED3i sang ph\u1EA3i xen k\u1EBD, t\u1EADp kh\u1EA3 n\u0103ng \u0111\u1ED5i h\u01B0\u1EDBng v\xE0 gi\u1EEF th\u0103ng b\u1EB1ng khi xoay th\xE2n.</li>
<li><strong>Zengo</strong> (\u524D\u5F8C): vung men ti\u1EBFn l\xEAn r\u1ED3i l\xF9i v\u1EC1, t\u1EADp ph\u1ED1i h\u1EE3p b\u01B0\u1EDBc ch\xE2n v\u1EDBi \u0111\xF2n \u0111\xE1nh.</li>
<li><strong>Haya-suburi</strong> (\u65E9\u7D20\u632F\u308A): vung nhanh li\xEAn t\u1EE5c nhi\u1EC1u l\u1EA7n kh\xF4ng ngh\u1EC9, r\xE8n s\u1EE9c b\u1EC1n v\xE0 t\u1ED1c \u0111\u1ED9.</li>
</ul>
<h3>M\u1EE5c \u0111\xEDch c\u1EE7a suburi</h3>
<ul>
<li><strong>S\u1EEDa t\u01B0 th\u1EBF:</strong> t\u1EADp m\u1ED9t m\xECnh th\xEC nh\xECn \u0111\u01B0\u1EE3c tay m\xECnh, ch\xE2n m\xECnh, l\u01B0ng m\xECnh \u2014 sai ch\u1ED7 n\xE0o s\u1EEDa ngay ch\u1ED7 \u0111\xF3.</li>
<li><strong>R\xE8n th\u1EC3 l\u1EF1c:</strong> vung ki\u1EBFm li\xEAn t\u1EE5c v\u1EDBi fumikomi l\xE0 v\u1EADn \u0111\u1ED9ng to\xE0n th\xE2n, r\xE8n ch\xE2n, h\xF4ng, vai v\xE0 h\u01A1i th\u1EDF.</li>
<li><strong>T\u1EA1o ph\u1EA3n x\u1EA1:</strong> vung \u0111\u1EE7 nhi\u1EC1u l\u1EA7n th\xEC tay t\u1EF1 bi\u1EBFt \u0111\u01B0\u1EDDng \u0111i c\u1EE7a ki\u1EBFm, kh\xF4ng c\u1EA7n ngh\u0129 n\u1EEFa \u2014 l\xFAc \u0111\u1EA5u th\u1EADt, \u0111\u1EA7u \xF3c r\u1EA3nh \u0111\u1EC3 \u0111\u1ECDc \u0111\u1ED1i th\u1EE7.</li>
</ul>
<h3>C\xE1ch t\u1EADp \u0111\xFAng</h3>
<ul>
<li><strong>Ch\u1EADm tr\u01B0\u1EDBc, nhanh sau:</strong> t\u1EADp ch\u1EADm \u0111\u1EC3 \u0111\xFAng t\u01B0 th\u1EBF, r\u1ED3i m\u1EDBi t\u0103ng t\u1ED1c. Vung nhanh m\xE0 sai th\xEC ch\u1EC9 l\xE0 t\u1EADp sai nhanh h\u01A1n.</li>
<li><strong>\u0110\u1EE7 s\u1ED1 l\u1EA7n:</strong> m\u1ED7i ki\u1EC3u suburi t\u1EADp th\xE0nh \u0111\u1EE3t \u2014 v\xED d\u1EE5 10 l\u1EA7n, 20 l\u1EA7n, r\u1ED3i ngh\u1EC9, r\u1ED3i t\u1EADp ti\u1EBFp. \u0110\u1EB7t m\u1EE5c ti\xEAu s\u1ED1 l\u1EA7n r\xF5 r\xE0ng cho m\u1ED7i l\u1EA7n t\u1EADp.</li>
<li><strong>K\xE8m fumikomi:</strong> suburi kh\xF4ng ch\u1EC9 vung tay \u2014 m\u1ED7i l\u1EA7n vung \u0111\u1EC1u k\xE8m b\u01B0\u1EDBc d\u1EADm, ti\u1EBFng d\u1EADm \u0111\u1EC1u, th\xE2n lao v\u1EC1 tr\u01B0\u1EDBc.</li>
<li><strong>K\xE8m kiai:</strong> h\xE9t kiai m\u1ED7i l\u1EA7n b\u1ED5 xu\u1ED1ng, t\u1EADp h\u01A1i th\u1EDF \u0111i c\xF9ng \u0111\xF2n.</li>
<li><strong>K\u1EBFt th\xFAc b\u1EB1ng zanshin:</strong> sau m\u1ED7i l\u1EA7n vung, gi\u1EEF ki\u1EBFm s\u1EB5n s\xE0ng m\u1ED9t nh\u1ECBp r\u1ED3i m\u1EDBi vung l\u1EA7n sau \u2014 kh\xF4ng h\u1EA1 ki\u1EBFm bu\xF4ng th\xF5ng gi\u1EEFa hai l\u1EA7n vung.</li>
</ul>
<p>Suburi t\u1EADp m\u1ED9t m\xECnh, nh\u01B0ng \u0111\u1EEBng t\u1EADp c\u1EA9u th\u1EA3 v\xEC kh\xF4ng ai nh\xECn \u2014 ch\xEDnh l\xFAc kh\xF4ng ai nh\xECn m\u1EDBi l\xE0 l\xFAc t\u01B0 th\u1EBF th\u1EADt c\u1EE7a m\xECnh l\u1ED9 ra.</p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/suburi.webp" alt="T\u1EADp suburi \u2014 gi\u01A1 ki\u1EBFm furikaburi"><figcaption>T\u1EADp suburi \u2014 gi\u01A1 ki\u1EBFm furikaburi</figcaption></figure>
<p><em>Suburi: t\u01B0 th\u1EBF furikaburi \u2014 hai n\u1EAFm tay tr\xEAn tr\xE1n, ki\u1EBFm 45\xB0 ra sau, \u0111\u1EA7u kh\xF4ng c\xFAi, l\u01B0ng th\u1EB3ng. Art anime theo style game.</em></p>`,video:[{id:"JrTLNqbfrnw",title:"Kendo Basics: Kendo Suburi (Practice Swings) - The Kendo Show",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher th\u1ECB ph\u1EA1m suburi: vung ki\u1EBFm l\u1EDBn (shomen), vung ch\xE9o sayu-men, vung nhanh haya-suburi, k\xE8m nh\u1ECBp ch\xE2n v\xE0 kiai."}]},{n:27,title:"Luy\u1EC7n t\u1EADp \u2014 Kirikaeshi v\xE0 Keiko",kicker:"Luy\u1EC7n t\u1EADp",html:`<h3>Kirikaeshi \u2014 t\u1EADp \u0111\xE1nh li\xEAn t\u1EE5c</h3>
<p><strong>Kirikaeshi</strong> (\u5207\u308A\u8FD4\u3057) l\xE0 b\xE0i t\u1EADp \u0111\xE1nh men li\xEAn t\u1EE5c v\u1EDBi b\u1EA1n t\u1EADp \u0111\u1EE1 s\u1EB5n. Ng\u01B0\u1EDDi t\u1EADp \u0111\xE1nh men th\u1EB3ng nhi\u1EC1u l\u1EA7n trong l\xFAc ti\u1EBFn l\xEAn, r\u1ED3i \u0111\xE1nh men sang hai b\xEAn (<strong>sayu-men</strong>) trong l\xFAc l\xF9i v\u1EC1. B\u1EA1n t\u1EADp \u0111\u1EE9ng y\xEAn \u0111\u1EE1 b\u1EB1ng ki\u1EBFm, kh\xF4ng \u0111\xE1nh tr\u1EA3.</p>
<p>Kirikaeshi r\xE8n c\xF9ng l\xFAc nhi\u1EC1u th\u1EE9: s\u1EE9c b\u1EC1n (\u0111\xE1nh li\xEAn t\u1EE5c kh\xF4ng ngh\u1EC9), h\u01A1i th\u1EDF (h\xEDt v\xE0o l\xFAc gi\u01A1 ki\u1EBFm, th\u1EDF ra l\xFAc b\u1ED5 xu\u1ED1ng), b\u01B0\u1EDBc ch\xE2n (ti\u1EBFn \u2013 l\xF9i \u0111\u1EC1u nh\u1ECBp), v\xE0 \u0111\u1ED9 ch\xEDnh x\xE1c (\u0111\xE1nh tr\xFAng c\xF9ng m\u1ED9t ch\u1ED7 tr\xEAn ki\u1EBFm \u0111\u1EE1 nhi\u1EC1u l\u1EA7n). \u0110\xE2y l\xE0 b\xE0i t\u1EADp g\u1EA7n nh\u01B0 bu\u1ED5i t\u1EADp n\xE0o c\u0169ng c\xF3 \u2014 ng\u01B0\u1EDDi m\u1EDBi t\u1EADp kirikaeshi ch\u1EADm, ng\u01B0\u1EDDi l\xE2u n\u0103m t\u1EADp nhanh v\xE0 m\u1EA1nh h\u01A1n.</p>
<p>T\u1EADp kirikaeshi \u0111\xFAng: m\u1ED7i l\u1EA7n b\u1ED5 xu\u1ED1ng \u0111\u1EC1u k\xE8m fumikomi v\xE0 kiai; tay kh\xF4ng r\u1EDDi chu\xF4i; l\u01B0ng gi\u1EEF th\u1EB3ng su\u1ED1t b\xE0i t\u1EADp; kh\xF4ng c\xFAi \u0111\u1EA7u khi m\u1EC7t.</p>
<h3>Keiko \u2014 c\xE1c h\xECnh th\u1EE9c luy\u1EC7n t\u1EADp</h3>
<p><strong>Keiko</strong> (\u7A3D\u53E4) l\xE0 luy\u1EC7n t\u1EADp chung v\u1EDBi b\u1EA1n t\u1EADp ho\u1EB7c v\u1EDBi th\u1EA7y. C\xE1c h\xECnh th\u1EE9c th\u01B0\u1EDDng g\u1EB7p:</p>
<ul>
<li><strong>Kihon-geiko</strong> (\u57FA\u672C\u7A3D\u53E4): t\u1EADp k\u0129 thu\u1EADt c\u01A1 b\u1EA3n \u2014 t\u1EEBng \u0111\xF2n men, kote, do, tsuki t\u1EADp ri\xEAng v\u1EDBi b\u1EA1n t\u1EADp \u0111\u1EE9ng \u0111\u1EE1.</li>
<li><strong>Kakarigeiko</strong> (\u639B\u304B\u308A\u7A3D\u53E4): t\u1EADp t\u1EA5n c\xF4ng li\xEAn t\u1EE5c \u2014 ng\u01B0\u1EDDi t\u1EADp \u0111\xE1nh h\u1EBFt s\u1EE9c, li\xEAn t\u1EE5c, kh\xF4ng d\u1EEBng; b\u1EA1n t\u1EADp ch\u1EC9 \u0111\u1EE1 v\xE0 l\xF9i. R\xE8n s\u1EE9c b\u1EC1n, t\u1ED1c \u0111\u1ED9 v\xE0 kh\xED th\u1EBF t\u1EA5n c\xF4ng.</li>
<li><strong>Jigeiko</strong> (\u5730\u7A3D\u53E4): \u0111\u1EA5u t\u1EF1 do v\u1EDBi b\u1EA1n t\u1EADp \u2014 hai b\xEAn t\u1EF1 do d\xF9ng m\u1ECDi \u0111\xF2n \u0111\xE3 h\u1ECDc, nh\u01B0 \u0111\u1EA5u th\u1EADt nh\u01B0ng kh\xF4ng t\xEDnh \u0111i\u1EC3m. \u0110\xE2y l\xE0 l\xFAc \xE1p d\u1EE5ng nh\u1EEFng g\xEC \u0111\xE3 t\u1EADp v\xE0o t\xECnh hu\u1ED1ng th\u1EADt.</li>
<li><strong>Shiai-geiko</strong> (\u8A66\u5408\u7A3D\u53E4): \u0111\u1EA5u t\u1EADp theo lu\u1EADt thi \u0111\u1EA5u \u2014 c\xF3 tr\u1ECDng t\xE0i, t\xEDnh ippon, t\xEDnh gi\u1EDD. D\xF9ng \u0111\u1EC3 l\xE0m quen v\u1EDBi \xE1p l\u1EF1c thi \u0111\u1EA5u tr\u01B0\u1EDBc khi v\xE0o gi\u1EA3i th\u1EADt.</li>
</ul>
<h3>T\u1EADp th\u1EBF n\xE0o cho ti\u1EBFn b\u1ED9</h3>
<ul>
<li>T\u1EADp c\u01A1 b\u1EA3n nhi\u1EC1u h\u01A1n t\u1EADp \u0111\u1EA5u t\u1EF1 do: kihon-geiko v\xE0 kirikaeshi l\xE0 n\u1EC1n \u2014 n\u1EC1n y\u1EBFu th\xEC \u0111\u1EA5u t\u1EF1 do ch\u1EC9 l\xE0 vung ki\u1EBFm lo\u1EA1n.</li>
<li>Sau m\u1ED7i l\u1EA7n jigeiko, ngh\u0129 l\u1EA1i m\u1ED9t \u0111i\u1EC1u l\xE0m t\u1ED1t v\xE0 m\u1ED9t \u0111i\u1EC1u c\u1EA7n s\u1EEDa \u2014 kh\xF4ng c\u1EA7n nhi\u1EC1u, m\u1ED7i l\u1EA7n m\u1ED9t \u0111i\u1EC1u.</li>
<li>T\u1EADp v\u1EDBi nhi\u1EC1u b\u1EA1n t\u1EADp kh\xE1c nhau: ng\u01B0\u1EDDi cao, ng\u01B0\u1EDDi th\u1EA5p, ng\u01B0\u1EDDi nhanh, ng\u01B0\u1EDDi m\u1EA1nh \u2014 m\u1ED7i ng\u01B0\u1EDDi d\u1EA1y m\xECnh m\u1ED9t \u0111i\u1EC1u kh\xE1c nhau.</li>
<li>Nghe th\u1EA7y s\u1EEDa: th\u1EA7y nh\xECn th\u1EA5y l\u1ED7i c\u1EE7a m\xECnh m\xE0 m\xECnh kh\xF4ng t\u1EF1 th\u1EA5y \u0111\u01B0\u1EE3c. S\u1EEDa ngay l\xFAc th\u1EA7y n\xF3i, \u0111\u1EEBng \u0111\u1EC3 th\xE0nh th\xF3i quen sai.</li>
</ul>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/rig-sheet2.webp" alt="S\u01A1 \u0111\u1ED3 c\xE1c t\u01B0 th\u1EBF t\u1EADp"><figcaption>S\u01A1 \u0111\u1ED3 c\xE1c t\u01B0 th\u1EBF t\u1EADp</figcaption></figure>
<p><em>S\u01A1 \u0111\u1ED3 anime c\xE1c t\u01B0 th\u1EBF: chudan, gi\u01A1 ki\u1EBFm, b\u1ED5 men, \u0111\u1EE1, \xE9p. T\u01B0 th\u1EBF theo POSES-STUDY.</em></p>
<figure class="book-fig"><img loading="lazy" decoding="async" src="assets/book/keiko.webp" alt="C\u1EA3nh t\u1EADp luy\u1EC7n trong v\xF5 \u0111\u01B0\u1EDDng"><figcaption>C\u1EA3nh t\u1EADp luy\u1EC7n trong v\xF5 \u0111\u01B0\u1EDDng</figcaption></figure>
<p><em>Keiko trong v\xF5 \u0111\u01B0\u1EDDng: hai c\u1EB7p ki\u1EBFm s\u0129 \u0111\u1EA5u t\u1EADp, sensei \u0111\u1EE9ng xem. Art anime theo style game.</em></p>`,video:[{id:"BJIupVeRZZg",title:"Kendo Techniques: Basic Cutting Exercise - Kirikaeshi - The Kendo Show",channel:"KendoStar - The Kendo Show",shows:"Andy Fisher v\xE0 Max Davies th\u1ECB ph\u1EA1m kirikaeshi: men gi\u1EEFa r\u1ED3i sayu-men tr\xE1i-ph\u1EA3i li\xEAn t\u1EE5c ti\u1EBFn/l\xF9i, ng\u01B0\u1EDDi \u0111\u1EE1 (motodachi) nh\u1EADn \u0111\xF2n \u0111\xFAng c\xE1ch."}]},{n:28,title:"T\u1EF1 ki\u1EC3m tra",kicker:"\xD4n t\u1EADp",html:`<p>T\xE1m c\xE2u h\u1ECFi d\u01B0\u1EDBi \u0111\xE2y gi\xFAp b\u1EA1n ki\u1EC3m tra l\u1EA1i nh\u1EEFng g\xEC \u0111\xE3 \u0111\u1ECDc trong s\xE1ch. Tr\u1EA3 l\u1EDDi b\u1EB1ng tr\xED nh\u1EDB tr\u01B0\u1EDBc, r\u1ED3i m\u1EDBi l\u1EADt l\u1EA1i c\xE1c trang \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu. \u0110\xE1p \xE1n kh\xF4ng in \u1EDF trang n\xE0y \u2014 b\u1EA5m n\xFAt &quot;Xem \u0111\xE1p \xE1n&quot; \u0111\u1EC3 hi\u1EC7n \u0111\xE1p \xE1n.</p>
<h3>C\xE2u h\u1ECFi</h3>
<p><strong>1. Maai \u2014 kho\u1EA3ng c\xE1ch</strong></p>
<p>Ba kho\u1EA3ng c\xE1ch trong kendo l\xE0 g\xEC? Kho\u1EA3ng c\xE1ch n\xE0o l\xE0 kho\u1EA3ng c\xE1ch chu\u1EA9n \u0111\u1EC3 ra \u0111\xF2n, v\xE0 v\xEC sao?</p>
<p><strong>2. Chudan-no-kamae \u2014 th\u1EBF gi\u1EEFa</strong></p>
<p>K\u1EC3 ba \u0111i\u1EC3m ph\u1EA3i \u0111\xFAng trong t\u01B0 th\u1EBF chudan: v\u1ECB tr\xED ch\xE2n, v\u1ECB tr\xED tay, v\xE0 h\u01B0\u1EDBng c\u1EE7a kensen.</p>
<p><strong>3. Fumikomi \u2014 b\u01B0\u1EDBc d\u1EADm lao</strong></p>
<p>Ch\xE2n tr\xE1i v\xE0 ch\xE2n ph\u1EA3i l\xE0m g\xEC kh\xE1c nhau trong fumikomi? V\xEC sao b\u01B0\u1EDBc n\xE0y quan tr\u1ECDng v\u1EDBi l\u1EF1c c\u1EE7a \u0111\xF2n?</p>
<p><strong>4. Yuko-datotsu \u2014 \u0111\xF2n h\u1EE3p l\u1EC7</strong></p>
<p>M\u1ED9t \u0111\xF2n mu\u1ED1n \u0111\u01B0\u1EE3c t\xEDnh \u0111i\u1EC3m trong thi \u0111\u1EA5u ph\u1EA3i \u0111\u1EE7 nh\u1EEFng \u0111i\u1EC1u ki\u1EC7n n\xE0o? K\u1EC3 \xEDt nh\u1EA5t b\u1ED1n \u0111i\u1EC1u ki\u1EC7n.</p>
<p><strong>5. Jodan \u2014 th\u1EBF tr\xEAn</strong></p>
<p>Ng\u01B0\u1EDDi \u0111\xE1nh jodan d\xF9ng \u0111\xF2n men n\xE0o, \u0111\xE1nh b\u1EB1ng m\u1EA5y tay? K\u1EC3 hai \u0111i\u1EC3m y\u1EBFu c\u1EE7a th\u1EBF jodan.</p>
<p><strong>6. Nitou \u2014 hai ki\u1EBFm</strong></p>
<p>Trong nitou, ki\u1EBFm n\xE0o c\u1EA7m tay ph\u1EA3i, ki\u1EBFm n\xE0o c\u1EA7m tay tr\xE1i? \u0110\xF2n b\u1EB1ng ki\u1EBFm ng\u1EAFn ch\u1EC9 t\xEDnh \u0111i\u1EC3m khi n\xE0o?</p>
<p><strong>7. Hansoku v\xE0 jogai \u2014 l\u1ED7i</strong></p>
<p>Jogai l\xE0 l\u1ED7i g\xEC? B\u01B0\u1EDBc ra ngo\xE0i s\xE2n l\u1EA7n th\u1EE9 hai th\xEC b\u1ECB ph\u1EA1t th\u1EBF n\xE0o?</p>
<p><strong>8. Zanshin \u2014 gi\u1EEF c\u1EA3nh gi\xE1c</strong></p>
<p>Zanshin l\xE0 g\xEC? Sau khi \u0111\xE1nh tr\xFAng, ng\u01B0\u1EDDi \u0111\xE1nh ph\u1EA3i l\xE0m g\xEC tr\u01B0\u1EDBc khi v\u1EC1 l\u1EA1i chudan?</p>`,video:[]},{n:29,title:"Trang cu\u1ED1i \u2014 N\u0103m \u0111i\u1EC1u nh\u1EDB nh\u1EA5t",kicker:"K\u1EBFt",html:`<h3>N\u0103m \u0111i\u1EC1u nh\u1EDB nh\u1EA5t</h3>
<ol>
<li><strong>L\u1EC5 tr\u01B0\u1EDBc, ki\u1EBFm sau.</strong> Ch\xE0o \u0111\xE0ng ho\xE0ng, gi\u1EEF th\xE1i \u0111\u1ED9 \u0111\xFAng \u2014 kendo b\u1EAFt \u0111\u1EA7u t\u1EEB l\u1EC5 nghi, kh\xF4ng b\u1EAFt \u0111\u1EA7u t\u1EEB \u0111\xF2n \u0111\xE1nh.</li>
<li><strong>Chudan l\xE0 g\u1ED1c c\u1EE7a m\u1ECDi th\u1EE9.</strong> \u0110\u1EE9ng \u0111\xFAng chudan th\xEC men, kote, do, tsuki \u0111\u1EC1u c\xF3 g\u1ED1c; \u0111\u1EE9ng sai th\xEC \u0111\xF2n n\xE0o c\u0169ng sai theo.</li>
<li><strong>Ch\xE2n \u0111\xE1nh tr\u01B0\u1EDBc ki\u1EBFm.</strong> Fumikomi \u0111\u01B0a th\xE2n t\u1EDBi, ki\u1EBFm theo sau \u2014 ch\xE2n t\u1EDBi c\xF9ng l\xFAc v\u1EDBi ki\u1EBFm ch\u1EA1m m\u1EE5c ti\xEAu th\xEC \u0111\xF2n m\u1EDBi c\xF3 l\u1EF1c.</li>
<li><strong>Kh\xED \u2013 ki\u1EBFm \u2013 th\u1EC3 h\u1EE3p l\xE0m m\u1ED9t.</strong> \u0110\xF2n ch\u1EC9 c\xF3 gi\xE1 tr\u1ECB khi kh\xED th\u1EBF, \u0111\u01B0\u1EDDng ki\u1EBFm v\xE0 th\xE2n th\u1EC3 c\xF9ng t\u1EDBi m\u1ED9t l\xFAc \u2014 \u0111\xF3 l\xE0 ki-ken-tai-ichi.</li>
<li><strong>\u0110\xE1nh xong ch\u01B0a xong.</strong> Zanshin sau \u0111\xF2n m\u1EDBi l\xE0 ph\u1EA7n ho\xE0n th\xE0nh c\u1EE7a \u0111\xF2n \u2014 b\u0103ng qua, xoay ng\u01B0\u1EDDi, v\u1EC1 chudan, v\u1EABn gi\u1EEF c\u1EA3nh gi\xE1c.</li>
</ol>
<h3>L\u1EDDi k\u1EBFt</h3>
<p>S\xE1ch n\xE0y ch\u1EC9 l\xE0 b\u1EA3n \u0111\u1ED3 \u2014 con \u0111\u01B0\u1EDDng th\xEC ph\u1EA3i t\u1EF1 \u0111i b\u1EB1ng ch\xE2n c\u1EE7a m\xECnh. \u0110\u1ECDc xong, h\xE3y ra s\xE2n, m\u1EB7c bogu, c\u1EA7m shinai l\xEAn v\xE0 t\u1EADp t\u1EEBng b\u01B0\u1EDBc m\u1ED9t: \u0111\u1EE9ng chudan, b\u01B0\u1EDBc okuri-ashi, d\u1EADm fumikomi, vung shomen-suburi. T\u1EADp ch\u1EADm cho \u0111\xFAng, r\u1ED3i nhanh d\u1EA7n. H\u1ECFi th\u1EA7y khi ch\u01B0a hi\u1EC3u, nh\u1EDD b\u1EA1n t\u1EADp nh\xECn gi\xFAp t\u01B0 th\u1EBF c\u1EE7a m\xECnh.</p>
<p>Kendo l\xE0 con \u0111\u01B0\u1EDDng d\xE0i. Ng\u01B0\u1EDDi \u0111i nhanh ch\u01B0a ch\u1EAFc \u0111i xa \u2014 ng\u01B0\u1EDDi \u0111i \u0111\u1EC1u, \u0111i \u0111\xFAng, m\u1EDBi l\xE0 ng\u01B0\u1EDDi \u0111i xa nh\u1EA5t.</p>
<h3>Ngu\u1ED3n tham kh\u1EA3o</h3>
<ul>
<li>FIK, <em>Regulations of Kendo Shiai and Shinpan</em> \u2014 lu\u1EADt thi \u0111\u1EA5u v\xE0 tr\u1ECDng t\xE0i c\u1EE7a Li\xEAn \u0111o\xE0n Kendo Qu\u1ED1c t\u1EBF.</li>
<li>T\xE0i li\u1EC7u t\u01B0 th\u1EBF chu\u1EA9n: <em>POSES-STUDY.md</em> (chudan, furikaburi, fumikomi, men/kote/do/tsuki, zanshin, harai, jodan, nitou).</li>
<li>T\xE0i li\u1EC7u d\u1EE5ng c\u1EE5: <em>ATTIRE-STUDY.md</em> (shinai, bogu, keikogi, hakama, th\u1EE9 t\u1EF1 m\u1EB7c).</li>
<li>Video minh h\u1ECDa: c\xE1c video k\u0129 thu\u1EADt trong s\xE1ch l\u1EA5y t\u1EEB YouTube. M\u1ED7i video g\u1EAFn v\xE0o trang n\xE0o th\xEC ghi r\xF5 t\xEAn k\xEAnh v\xE0 \u0111\u01B0\u1EDDng d\u1EABn ngay d\u01B0\u1EDBi video \u0111\xF3, \u0111\u1EC3 ng\u01B0\u1EDDi \u0111\u1ECDc bi\u1EBFt ngu\u1ED3n v\xE0 xem th\xEAm \u0111\u01B0\u1EE3c.</li>
</ul>`,video:[]}]};var Zd=[{id:"tudo",name:"\u0110\xE1nh c\u1ECDc r\u01A1m t\u1EF1 do"},{id:"do",name:"T\u1EADp \u0111\u1EE1, c\u1ECDc thay b\u1EB1ng ng\u01B0\u1EDDi m\xE1y"},{id:"bophap",name:"B\u1ED9 ph\xE1p v\xE0 fumikomi"},{id:"suburi",name:"Suburi 100 l\u01B0\u1EE3t"}],pg=i=>Zd.find(t=>t.id===i)?.name??i;function ml(i,t="at"){return Object.entries(i.data.techniques??{}).filter(([,e])=>e?.saved).map(([e,n])=>({tech:fl(e),rec:n})).filter(e=>e.tech).sort((e,n)=>String(n.rec[t]||n.rec.at||n.rec.savedAt||"").localeCompare(String(e.rec[t]||e.rec.at||e.rec.savedAt||"")))}function Qd(i,t){let e=i.data.techniques??(i.data.techniques={});return e[t]??(e[t]={saved:!1,savedAt:"",note:"",noteAt:"",tries:0,full:0,last:[],at:""})}function dg(i){if(!i)return"";let t=new Date(i),e=new Date,n=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),s=Math.round((n(e)-n(t))/864e5);return s<=0?"h\xF4m nay":s===1?"h\xF4m qua":s<7?`${s} ng\xE0y tr\u01B0\u1EDBc`:`${t.getDate()}/${t.getMonth()+1}`}var Go=[{key:"reps",name:"S\u1ED1 l\u01B0\u1EE3t",values:[5,10,20,30,50,0],show:i=>i===0?"kh\xF4ng gi\u1EDBi h\u1EA1n":String(i)},{key:"speed",name:"Nh\u1ECBp c\u1ECDc",values:[.5,.7,1],show:i=>i===1?"th\u1EADt, 1\xD7":`ch\u1EADm, ${String(i).replace(".",",")}\xD7`},{key:"cue",name:"B\xE1o h\u01B0\u1EDBng",values:[!0,!1],show:i=>i?"c\xF3":"kh\xF4ng"},{key:"slow",name:"Quay ch\u1EADm khi h\u1ECFng",values:[!0,!1],show:i=>i?"c\xF3":"kh\xF4ng"},{key:"keys",name:"Hi\u1EC7n ph\xEDm \u0111ang b\u1EA5m",values:[!0,!1],show:i=>i?"c\xF3":"kh\xF4ng"}];function mg(i){let t=i.section("14");t.append(Ls("Ph\xF2ng t\u1EADp","\u7A3D\u53E4")),i.p14={col:0,i:0,lastLeft:0,left:[]},i.p14savedLabel=Le(z("p","man-group","T\u1EEB Nh\u1EADt k\xFD c\u1EE7a t\xF4i"),96,203),i.p14saved=Le(z("div","p14-list"),96,239,500),i.p14drillLabel=Le(z("p","man-group","B\xE0i n\u1EC1n"),96,492),i.p14drills=Le(z("div","p14-list"),96,525,500),i.p14setLabel=Le(z("p","man-group","B\xE0i n\xE0y"),1354,252),i.p14settings=Le(z("div","p14-settings"),1354,282,470),t.append(i.p14savedLabel,i.p14saved,i.p14drillLabel,i.p14drills,i.p14setLabel,i.p14settings),t.append(Zn([["N","M\u1EDF Nh\u1EADt k\xFD"],["F","B\u1EAFt \u0111\u1EA7u"],["Esc","V\u1EC1 s\u1EA3nh"]]))}function Ds(i){let t=ml(i,"savedAt").slice(0,6),e=[...t.length?t.map(({tech:c,rec:h})=>({kind:"tech",id:c.id,name:c.name,right:`${h.tries??0} l\u01B0\u1EE3t`,sub:c.drag})):[{kind:"empty",id:"empty",name:"Ch\u01B0a l\u01B0u k\u0129 thu\u1EADt n\xE0o",sub:"F m\u1EDF th\u01B0 vi\u1EC7n k\u0129 thu\u1EADt"}],...Zd.map(c=>({kind:"drill",id:c.id,name:c.name}))];i.p14.left=e,i.p14.i=Math.min(i.p14.i,(i.p14.col===0?e.length:Go.length)-1);let n=(c,h)=>{let l=i.p14.col===0&&i.p14.i===h,d=z("div","man-row p14-row"+(l?" on":"")+(l&&c.sub?" has-sub":"")),u=z("div","man-line");if(u.append(z("span","man-name",c.name)),c.right){let f=z("span","man-right",c.right);f.style.color="var(--gold)",u.append(f)}return d.append(u),c.sub&&d.append(z("p","man-row-sub",c.sub)),d.onmouseenter=()=>{i.p14.col=0,i.p14.i=h,i.p14.lastLeft=h,Ds(i)},d.onclick=()=>gg(i),d},s=e.length-Zd.length;i.p14saved.replaceChildren(...e.slice(0,s).map(n));let r=98+60*(Math.min(s,3)-1);i.p14saved.style.height=Ge(r),i.p14saved.style.overflow="hidden";let a=i.p14.col===0?i.p14.i:i.p14.lastLeft;if(a<s){let c=a===0?0:98+60*(a-1);i.p14saved.scrollTop=Math.max(0,c+(a===0?98:60)-r)}let o=239+r+35;i.p14drillLabel.style.top=Ge(o),i.p14drills.style.top=Ge(o+33),i.p14drills.replaceChildren(...e.slice(s).map((c,h)=>n(c,s+h))),i.p14settings.replaceChildren(...Go.map((c,h)=>{let l=i.p14.col===1&&i.p14.i===h,d=z("div","p14-set"+(l?" on":""));return d.append(z("span","p14-set-name",c.name),z("span","p14-set-value",`\u2039 ${c.show(i.data.practice[c.key])} \u203A`)),d.onmouseenter=()=>{i.p14.col=1,i.p14.i=h,Ds(i)},d.onclick=()=>Jd(i,h,1),d}))}function Jd(i,t,e){let n=Go[t],s=i.data.practice[n.key],r=Math.max(0,n.values.indexOf(s)),a=n.values[(r+e+n.values.length)%n.values.length];i.save({practice:{[n.key]:a}}),Ds(i)}function gg(i){let t=i.p14.left[i.p14.col===0?i.p14.i:i.p14.lastLeft];if(!t||t.kind==="empty"){i.go("17");return}i.go("15",t.kind==="tech"?{technique:t.id}:{drill:t.id})}function xg(i,t){let e=Go.findIndex(s=>s.key===t);if(e>=0)return i.p14.col=1,i.p14.i=e,Ds(i),!0;let n=i.p14.left.findIndex(s=>s.id===t);return n>=0?(i.p14.col=0,i.p14.i=n,i.p14.lastLeft=n,Ds(i),!0):!1}function vg(i,t){let e=i.p14.left.length+Go.length,n=i.p14.col===0?i.p14.i:i.p14.left.length+i.p14.i,s=r=>{let a=(n+r+e)%e;a<i.p14.left.length?(i.p14.col=0,i.p14.i=a,i.p14.lastLeft=a):(i.p14.col=1,i.p14.i=a-i.p14.left.length),Ds(i)};return t.code==="KeyW"||t.code==="ArrowUp"?(s(-1),!0):t.code==="KeyS"||t.code==="ArrowDown"?(s(1),!0):t.code==="KeyA"||t.code==="ArrowLeft"?(i.p14.col===1&&Jd(i,i.p14.i,-1),!0):t.code==="KeyD"||t.code==="ArrowRight"?(i.p14.col===1&&Jd(i,i.p14.i,1),!0):(t.code==="KeyF"||t.code==="Enter")&&!t.repeat?(gg(i),!0):t.code==="KeyN"&&!t.repeat?(i.go("16"),!0):!1}function yg(i){let t=i.section("15","man-plain"),e=Le(z("div","p15-top"),560,30,800);i.p15title=z("div","p15-title",""),i.p15count=z("div","p15-count",""),i.p15task=z("div","p15-task",""),e.append(i.p15title,i.p15count,i.p15task),i.p15recent=Le(z("div","p15-recent"),1450,170,374);let n=Le(z("div","p15-bottom"),460,838,1e3);i.p15sentence=z("div","p15-sentence",""),i.p15sub=z("div","p15-sub",""),n.append(i.p15sentence,i.p15sub),i.p15summary=Le(z("div","p15-summary"),660,330,600),i.p15summary.hidden=!0,t.append(e,i.p15recent,n,i.p15summary)}function _g(i,t){i.p15title.textContent=t.title,i.p15count.textContent=t.target===1/0?`l\u01B0\u1EE3t ${t.done}, \u0111\u1EA1t ${t.full}`:`l\u01B0\u1EE3t ${Math.min(t.done+(t.summary?0:1),t.target)} / ${t.target}, \u0111\u1EA1t ${t.full}`,i.p15task.textContent=t.task??"",i.p15sentence.textContent=t.sentenceT>0?t.sentence:"",i.p15sub.textContent=t.sentenceT>0?t.sub??"":"",i.p15recent.replaceChildren(...t.recent.slice(-5).reverse().map(e=>{let n=z("div","p15-rep"),s=z("span","p15-dots");for(let r=0;r<5;r++)s.append(z("i",e.flags>>r&1?"on":""));return n.append(s,z("span","p15-word",e.word)),n})),i.p15summary.hidden=!t.summary,t.summary&&i.p15summary.replaceChildren(z("div","p15-sum-title","Xong b\xE0i"),z("p","man-note",`\u0110\u1EA1t ${t.full} tr\xEAn ${t.done} l\u01B0\u1EE3t.`),z("p","man-note",t.topError?`L\u1ED7i hay g\u1EB7p nh\u1EA5t: ${t.topError}`:"Kh\xF4ng c\xF3 l\u1ED7i n\xE0o n\u1ED5i b\u1EADt."),z("p","man-note","F T\u1EADp l\u1EA1i \xB7 Esc V\u1EC1 ph\xF2ng t\u1EADp"))}var fg=i=>(ug.pages[i-1]?.title??"").replaceAll(" \u2014 ",", ");function pM(i){let t=Le(z("div","paper-book"),330,92,1240),e=z("div","paper-page left"),n=z("div","paper-page right");return t.append(e,n,z("div","paper-spine")),i.append(t),{left:e,right:n}}function mM(i){let t=z("span","p15-dots");for(let e=0;e<5;e++)t.append(z("i",i>>e&1?"on":""));return t}var jd=i=>{let t=new Date(i);return`${t.getDate()}/${t.getMonth()+1}`},bg=["K\u0129 thu\u1EADt \u0111\xE3 l\u01B0u","C\xE1c tr\u1EADn \u0111\xE3 \u0111\u1EA5u","Trang s\xE1ch \u0111\xE1nh d\u1EA5u","Ng\xE0y th\xE1ng t\u1EADp"];function Sg(i){let t=i.section("16","man-plain"),{left:e,right:n}=pM(t);i.j16left=e,i.j16right=n;let s=Le(z("div","book-nav"),60,175,240);s.append(z("div","book-nav-title","Nh\u1EADt k\xFD c\u1EE7a t\xF4i")),i.j16tabs=bg.map((r,a)=>{let o=z("div","book-nav-item",r);return o.onclick=()=>{i.j16.page=a,i.j16.i=0,Pn(i)},s.append(o),o}),t.append(s),i.j16hints=z("div"),t.append(i.j16hints),i.j16={page:0,i:0,editing:!1,deleteArmed:null,month:0,noteTimer:0}}function Mg(i){let t=i.j16.page;return t===0?ml(i):t===1?[...i.data.matches??[],...i.data.moves??[]]:t===2?[...i.data.book.marks??[]].sort((e,n)=>e-n):[]}function Pn(i){let t=i.j16,e=Mg(i);t.i=Math.max(0,Math.min(t.i,Math.max(0,e.length-1))),i.j16tabs.forEach((o,c)=>o.classList.toggle("on",c===t.page));let n=i.j16left,s=i.j16right;n.replaceChildren(z("h2","paper-title",bg[t.page])),s.replaceChildren();let r=z("div","paper-list");n.append(r),t.page===0?gM(i,e,r,s):t.page===1?vM(i,e,r,s):t.page===2?yM(i,e,r,s):_M(i,r,s);let a=[[["A D","Trang tr\u01B0\u1EDBc"],["F","T\u1EADp"],["B","S\xE1ch"],["T","Th\u01B0 vi\u1EC7n"],["Esc","V\u1EC1 s\u1EA3nh"]],[["A D","Trang"],["F","M\u1EDF \u0111\xF2n"],["Esc","V\u1EC1 s\u1EA3nh"]],[["A D","Trang"],["F","M\u1EDF trang"],["Esc","V\u1EC1 s\u1EA3nh"]],[["A D","Trang"],["W S","Th\xE1ng"],["Esc","V\u1EC1 s\u1EA3nh"]]][t.page];i.j16hints.replaceChildren(Zn(a))}function pl(i,t,e,n,s){let r=z("div","paper-row"+(n?" on":"")),a=z("div","paper-row-main");return a.append(z("div","paper-row-name",i)),t&&a.append(z("div","paper-row-sub",t)),r.append(a),e&&r.append(z("div","paper-row-right",e)),s&&(r.onclick=s),r}function gM(i,t,e,n){let s=i.j16;t.length||e.append(z("p","paper-note","Ch\u01B0a l\u01B0u k\u0129 thu\u1EADt n\xE0o")),t.forEach(({tech:_,rec:b},E)=>{e.append(pl(_.name,_.drag,dg(b.at||b.savedAt),E===s.i,()=>{s.i=E,Pn(i)}))});let r=z("div","paper-foot-row"),a=z("kbd","","T");r.append(a,z("span","","Th\xEAm t\u1EEB th\u01B0 vi\u1EC7n k\u0129 thu\u1EADt")),r.onclick=()=>i.go("17",{technique:t[s.i]?.tech.id,from:"16"}),i.j16left.append(r);let o=t[s.i];if(!o){n.append(z("p","paper-note","L\u01B0u m\u1ED9t k\u0129 thu\u1EADt t\u1EEB th\u01B0 vi\u1EC7n, n\xF3 s\u1EBD n\u1EB1m \u1EDF \u0111\xE2y c\xF9ng ghi ch\xFA c\u1EE7a b\u1EA1n."));return}let{tech:c,rec:h}=o,l=z("div","paper-detail-head");l.append(z("span","paper-detail-name",c.name),z("span","paper-kanji",c.kanji)),n.append(l,z("p","paper-text",c.text));let d=z("div","paper-rows"),u=(_,b)=>{let E=z("div","paper-kv");E.append(z("span","paper-k",_)),typeof b=="string"?E.append(z("span","paper-v",b)):E.append(b),d.append(E)};u("K\xE9o chu\u1ED9t",c.drag),u("Ch\xE2n",c.foot),u("\u0110\xE3 t\u1EADp",`${h.tries??0} l\u01B0\u1EE3t, tr\xFAng \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n ${h.full??0}`);let f=lg(h.last??[]),p=z("span","paper-mastery");for(let _=0;_<5;_++)p.append(z("i",_<f?"on":""));p.append(z("span","",h.at?`t\u1EADp g\u1EA7n nh\u1EA5t ${dg(h.at)}`:"ch\u01B0a t\u1EADp")),u("Thu\u1EA7n th\u1EE5c",p),n.append(d),n.append(z("p","paper-note-label",`Ghi ch\xFA c\u1EE7a t\xF4i${h.noteAt?", "+jd(h.noteAt):""}`));let v=z("div","paper-note-edit");v.textContent=h.note||"",v.dataset.empty=h.note?"":"Ch\u01B0a ghi g\xEC. Enter \u0111\u1EC3 vi\u1EBFt.",v.onclick=()=>tf(i),v.oninput=()=>{v.textContent.length>400&&(v.textContent=v.textContent.slice(0,400)),clearTimeout(s.noteTimer),s.noteTimer=setTimeout(()=>wg(i,!1),1e3)},i.j16note=v,n.append(v),s.deleteArmed===c.id&&n.append(z("p","paper-warn","B\u1EA5m Delete l\u1EA7n n\u1EEFa \u0111\u1EC3 b\u1ECF l\u01B0u. S\u1ED1 l\u01B0\u1EE3t \u0111\xE3 t\u1EADp v\u1EABn gi\u1EEF."));let m=z("div","paper-foot-row right"),g=z("span","paper-foot-item");g.append(z("kbd","","F"),z("span","big","T\u1EADp ngay tr\xEAn c\u1ECDc r\u01A1m")),g.onclick=()=>i.go("15",{technique:c.id});let y=z("span","paper-foot-item");y.append(z("kbd","","B"),z("span","","M\u1EDF trang s\xE1ch")),y.onclick=()=>i.go("18",{page:c.page}),m.append(g,y),n.append(m)}function tf(i){let t=i.j16;if(t.page!==0||!i.j16note)return!1;t.editing=!0;let e=i.j16note;e.contentEditable="true",e.focus();let n=getSelection(),s=document.createRange();return s.selectNodeContents(e),s.collapse(!1),n.removeAllRanges(),n.addRange(s),!0}function wg(i,t=!0){let e=i.j16,n=ml(i)[e.i];!n||!i.j16note||(n.rec.note=i.j16note.textContent.slice(0,400).trim(),n.rec.noteAt=new Date().toISOString(),i.persist(),t&&Pn(i))}function xM(i){i.j16.editing=!1,clearTimeout(i.j16.noteTimer),wg(i,!1),i.j16note&&(i.j16note.contentEditable="false",i.j16note.blur()),Pn(i)}function Tg(i,t){if(t==="note")return tf(i);let e=ml(i).findIndex(n=>n.tech.id===t);return e>=0?(i.j16.page=0,i.j16.i=e,Pn(i),!0):!1}function vM(i,t,e,n){let s=i.j16,r=i.data.matches??[],a=i.data.moves??[];r.length||e.append(z("p","paper-note","Ch\u01B0a \u0111\u1EA5u tr\u1EADn n\xE0o")),r.forEach((h,l)=>{e.append(pl(`${h.opp?.name??"\u0110\u1ED1i th\u1EE7"}  ${h.score?.[0]??0}:${h.score?.[1]??0}`,`${i.ctx.core.rankName(h.opp?.rank??0)}, ${jd(h.at)}${h.delta?`, ${h.delta>0?"+":""}${h.delta} \u0111i\u1EC3m`:""}`,"",l===s.i,()=>{s.i=l,Pn(i)}))}),a.length&&(e.append(z("p","paper-note-label","\u0110\xF2n \u0111\xE3 l\u01B0u")),a.forEach((h,l)=>{let d=r.length+l;e.append(pl(h.title||"\u0110\xF2n \u0111\xE3 l\u01B0u",jd(h.at),"",d===s.i,()=>{s.i=d,Pn(i)}))}));let o=r[Math.min(s.i,Math.max(0,r.length-1))];if(!o){n.append(z("p","paper-note","\u0110\u1EA5u m\u1ED9t tr\u1EADn, c\xE1c \u0111\xF2n c\u1EE7a tr\u1EADn s\u1EBD n\u1EB1m \u1EDF \u0111\xE2y."));return}n.append(z("div","paper-detail-name",`${o.opp?.name??"\u0110\u1ED1i th\u1EE7"}  ${o.score?.[0]??0}:${o.score?.[1]??0}`));let c=z("div","paper-strikes");(o.strikes??[]).length||c.append(z("p","paper-note","Tr\u1EADn n\xE0y kh\xF4ng c\xF3 \u0111\xF2n n\xE0o tr\xFAng."));for(let h of o.strikes??[]){let l=z("div","paper-strike"),d=i.ctx.core.strokeName(h.line,h.technique,h.special,h.side,h.against??0),u=a.some(f=>f.title===d&&f.flags===h.flags);l.append(z("span","",`${h.who?"H\u1ECD":"B\u1EA1n"}: ${d}${u?" \xB7 \u0111\xE3 l\u01B0u":""}`),mM(h.flags)),c.append(l)}n.append(c),s.deleteArmed&&n.append(z("p","paper-warn","B\u1EA5m Delete l\u1EA7n n\u1EEFa \u0111\u1EC3 x\xF3a \u0111\xF2n n\xE0y."))}function yM(i,t,e,n){let s=i.j16;t.length||e.append(z("p","paper-note","Ch\u01B0a \u0111\xE1nh d\u1EA5u trang n\xE0o. Trong s\xE1ch, b\u1EA5m L \u0111\u1EC3 \u0111\xE1nh d\u1EA5u.")),t.forEach((a,o)=>{e.append(pl(fg(a),`Trang ${a}`,"",o===s.i,()=>{s.i=o,Pn(i)}))});let r=t[s.i];r&&n.append(z("div","paper-detail-name",fg(r)),z("p","paper-text",`Trang ${r} trong s\xE1ch k\u0129 thu\u1EADt.`),z("p","paper-note","F m\u1EDF trang n\xE0y."))}function _M(i,t,e){let n=i.j16,s=new Date,r=new Date(s.getFullYear(),s.getMonth()+n.month,1),a=r.getFullYear(),o=r.getMonth();t.append(z("p","paper-note-label",`Th\xE1ng ${o+1} n\u0103m ${a}`));let c={},h=p=>{if(!p)return;let v=new Date(p);v.getFullYear()===a&&v.getMonth()===o&&(c[v.getDate()]=(c[v.getDate()]??0)+1)};for(let p of i.data.matches??[])h(p.at);for(let p of Object.values(i.data.techniques??{}))h(p.at);let l=z("div","paper-cal");for(let p of["T2","T3","T4","T5","T6","T7","CN"])l.append(z("span","paper-cal-head",p));let d=(r.getDay()+6)%7,u=new Date(a,o+1,0).getDate();for(let p=0;p<d;p++)l.append(z("span",""));for(let p=1;p<=u;p++){let v=z("span","paper-cal-day"+(p===s.getDate()&&n.month===0?" today":""),String(p));if(c[p]){let m=z("i","paper-cal-dot");m.style.opacity=Math.min(1,.35+c[p]*.2),v.append(m)}l.append(v)}t.append(l);let f=Object.values(c).reduce((p,v)=>p+v,0);e.append(z("p","paper-text",f?`Th\xE1ng n\xE0y c\xF3 ${f} l\u1EA7n t\u1EADp ho\u1EB7c \u0111\u1EA5u \u0111\u01B0\u1EE3c ghi l\u1EA1i.`:"Th\xE1ng n\xE0y ch\u01B0a c\xF3 l\u1EA7n t\u1EADp n\xE0o \u0111\u01B0\u1EE3c ghi l\u1EA1i."),z("p","paper-note","Ch\u1EA5m m\u1EF1c \u0111\u1EADm theo s\u1ED1 l\u01B0\u1EE3t trong ng\xE0y. W S \u0111\u1ED5i th\xE1ng."))}function ef(i,t){let e=i.j16;if(e.editing)return t.isComposing?!1:t.code==="Escape"||t.code==="Enter"?(xM(i),!0):!1;if(t.code==="Escape"&&!t.repeat)return i.go("03"),!0;if(t.code==="KeyA"||t.code==="ArrowLeft")return e.page=Math.max(0,e.page-1),e.i=0,Pn(i),!0;if(t.code==="KeyD"||t.code==="ArrowRight")return e.page=Math.min(3,e.page+1),e.i=0,Pn(i),!0;let n=Mg(i);if(t.code==="KeyW"||t.code==="ArrowUp")return e.page===3?e.month--:e.i=Math.max(0,e.i-1),Pn(i),!0;if(t.code==="KeyS"||t.code==="ArrowDown")return e.page===3?e.month++:e.i=Math.min(Math.max(0,n.length-1),e.i+1),Pn(i),!0;if(e.page===0){let s=n[e.i];if(t.code==="Enter"&&!t.repeat)return tf(i);if(t.code==="KeyF"&&!t.repeat&&s)return i.go("15",{technique:s.tech.id}),!0;if(t.code==="KeyB"&&!t.repeat&&s)return i.go("18",{page:s.tech.page}),!0;if(t.code==="KeyT"&&!t.repeat)return i.go("17",{technique:s?.tech.id,from:"16"}),!0;if(t.code==="Delete"&&s)return e.deleteArmed===s.tech.id?(s.rec.saved=!1,e.deleteArmed=null,i.persist()):e.deleteArmed=s.tech.id,Pn(i),!0}if(e.page===1&&t.code==="KeyF"&&!t.repeat){let s=i.data.matches??[],r=i.data.moves??[];if(e.i>=s.length&&r[e.i-s.length])return i.go("don",{id:r[e.i-s.length].id}),!0;let a=s[e.i],o=r.find(c=>(a?.strikes??[]).some(h=>i.ctx.core.strokeName(h.line,h.technique,h.special,h.side,h.against??0)===c.title&&h.flags===c.flags));return o&&i.go("don",{id:o.id}),!0}if(e.page===1&&t.code==="Delete"){let s=i.data.matches??[],r=i.data.moves??[],a=r[e.i-s.length];if(a)return e.deleteArmed===a.id?(i.data.moves=r.filter(o=>o.id!==a.id),e.deleteArmed=null,i.persist()):e.deleteArmed=a.id,Pn(i),!0}return e.page===2&&(t.code==="KeyF"||t.code==="Enter")&&!t.repeat&&n[e.i]?(i.go("18",{page:n[e.i]}),!0):!1}function Eg(i){let t=i.section("17");t.append(Ls("Th\u01B0 vi\u1EC7n k\u0129 thu\u1EADt","\u6280")),i.libList=Le(z("div","lib-list"),96,205,470),i.libDetail=Le(z("div","lib-detail"),1354,140,470),t.append(i.libList,i.libDetail),t.append(Zn([["L","L\u01B0u v\xE0o Nh\u1EADt k\xFD"],["F","T\u1EADp ngay"],["B","M\u1EDF trang s\xE1ch"],["Esc","L\xF9i"]])),i.lib={i:0,from:"03"}}function fr(i){let t=[...new Set(yi.map(h=>h.group))],e=[];for(let h of t){let l=yi.filter(u=>u.group===h),d=z("div","lib-group");d.append(z("span","",h),z("span","lib-count",String(l.length))),e.push(d);for(let u of l){let f=yi.indexOf(u),p=i.data.techniques?.[u.id],v=z("div","lib-row"+(f===i.lib.i?" on":""));v.append(z("span","",u.name)),p?.saved&&v.append(z("span","lib-saved","\u0111\xE3 l\u01B0u")),v.onclick=()=>{i.lib.i=f,fr(i)},v.dataset.i=f,e.push(v)}}i.libList.replaceChildren(...e),i.libList.querySelector(`[data-i="${i.lib.i}"]`)?.scrollIntoView({block:"nearest"});let n=yi[i.lib.i],s=i.data.techniques?.[n.id],r=z("div","lib-detail-head");r.append(z("span","lib-name",n.name),z("span","lib-kanji",n.kanji));let a=z("div","lib-rows"),o=(h,l)=>{let d=z("div","lib-kv");d.append(z("span","lib-k",h),z("span","lib-v",l)),a.append(d)};o("K\xE9o chu\u1ED9t",n.drag),o("Ch\xE2n",n.foot),o("Trong s\xE1ch",`trang ${n.page}`),s?.tries&&o("\u0110\xE3 t\u1EADp",`${s.tries} l\u01B0\u1EE3t, \u0111\u1EA1t ${s.full??0}`);let c=z("div","lib-foot");c.append(z("kbd","","\u2190 \u2192"),z("span","",n.demo?"Tua \u0111\u1ED9ng t\xE1c m\u1EABu, ch\u1EADm 0,25\xD7":"Ch\u01B0a c\xF3 \u0111\u1ED9ng t\xE1c m\u1EABu")),i.libDetail.replaceChildren(r,z("p","lib-text",n.text),a,c),i.ctx.librarySelect?.(n)}function nf(i,t){let e=yi.findIndex(n=>n.id===t);return e<0?!1:(i.lib.i=e,fr(i),!0)}function Ag(i,t){let e=yi[i.lib.i];if(t.code==="Escape"&&!t.repeat)return i.go(i.lib.from??"03"),!0;if(t.code==="KeyW"||t.code==="ArrowUp")return i.lib.i=(i.lib.i+yi.length-1)%yi.length,fr(i),!0;if(t.code==="KeyS"||t.code==="ArrowDown")return i.lib.i=(i.lib.i+1)%yi.length,fr(i),!0;if(t.code==="ArrowLeft"||t.code==="KeyA")return i.ctx.libraryScrub?.(-1),!0;if(t.code==="ArrowRight"||t.code==="KeyD")return i.ctx.libraryScrub?.(1),!0;if(t.code==="KeyL"&&!t.repeat){let n=Qd(i,e.id);return n.saved=!n.saved,n.saved&&(n.savedAt=new Date().toISOString()),i.persist(),fr(i),!0}return(t.code==="KeyF"||t.code==="Enter")&&!t.repeat?(i.go("15",{technique:e.id}),!0):t.code==="KeyB"&&!t.repeat?(i.go("18",{page:e.page}),!0):!1}var pr=[{go:"05",name:"S\xE2n \u0111\u1EA5u",x:0,z:0},{go:"14",name:"Ph\xF2ng t\u1EADp",x:-6,z:-5.9},{go:"16",name:"Nh\u1EADt k\xFD c\u1EE7a t\xF4i",x:-5.9,z:-2.2},{go:"18",name:"H\u1ECDc v\xE0 Thi",x:-3.6,z:7},{go:"22",name:"Ph\xF2ng thay \u0111\u1ED3",x:6.9,z:-1.8},{go:"24",name:"Kh\xE1n \u0111\xE0i",x:3.6,z:7},{go:"26",name:"C\xE2u l\u1EA1c b\u1ED9",x:7,z:6},{go:"27",name:"B\u1EA3ng t\xEAn c\u1EE7a t\xF4i",x:-4.1,z:-7.1}],Rg={14:["Ph\xF2ng t\u1EADp","\u7A3D\u53E4"],16:["Nh\u1EADt k\xFD c\u1EE7a t\xF4i","\u65E5\u8A8C"],18:["H\u1ECDc v\xE0 Thi","\u5B66"],19:["Ph\xF2ng thi","\u5BE9\u67FB"],22:["Ph\xF2ng thay \u0111\u1ED3","\u66F4\u8863\u5BA4"],24:["Kh\xE1n \u0111\xE0i","\u89B3\u5BA2\u5E2D"],26:["C\xE2u l\u1EA1c b\u1ED9","\u540C\u597D\u4F1A"],27:["B\u1EA3ng t\xEAn c\u1EE7a t\xF4i","\u9053\u5834\u540D\u672D"],29:["C\xE0i \u0111\u1EB7t","\u8A2D\u5B9A"]},kg=[{name:"L\xE1 \u0110\u1ECF",base:2,style:"Th\u1EBF chudan, hay \u0111\xE1nh men th\u1EB3ng",shinai:"tre th\u01B0\u1EDDng",best:"men"},{name:"S\xF3i L\u1EB7ng",base:4,style:"Th\u1EBF chudan, hay \u0111\u1EE3i r\u1ED3i ph\u1EA3n",shinai:"carbon",best:"kote"},{name:"H\u1ED5 S\u1EAFt",base:6,style:"Th\u1EBF jodan, \xE9p t\u1EEB tr\xEAn xu\u1ED1ng",shinai:"dobari",best:"men"},{name:"R\u1ED3ng \u0110en",base:9,style:"Th\u1EBF chudan, seme r\u1EA5t n\u1EB7ng",shinai:"koto",best:"tsuki"},{name:"Di\u1EC7c Xanh",base:3,style:"Th\u1EBF chudan, hay l\xE1ch r\u1ED3i dou",shinai:"tre th\u01B0\u1EDDng",best:"dou"},{name:"C\xE1o X\xE1m",base:5,style:"Th\u1EBF chudan, hay \u0111\xF2n gi\u1EA3",shinai:"tre hun kh\xF3i",best:"kote-men"},{name:"\u01AFng \u0110\xEAm",base:7,style:"Th\u1EBF chudan, debana nhanh",shinai:"carbon",best:"debana-men"},{name:"Tr\xE2u \u0110\xE1",base:1,style:"Th\u1EBF chudan, \u0111\u1EE9ng ch\u1EAFc ch\u1EDD",shinai:"dobari",best:"dou"},{name:"H\u1EA1c Tr\u1EAFng",base:8,style:"Th\u1EBF chudan, hay \u0111\u1EE3i r\u1ED3i ph\u1EA3n",shinai:"carbon",best:"men-kaeshi-dou"}],bM={bamboo:"tre th\u01B0\u1EDDng",carbon:"carbon",dobari:"dobari",koto:"koto",smoked:"tre hun kh\xF3i"},gl=class{constructor(t){this.ctx=t,this.screen="01",this.data=Bo(),this.blocked=!1;try{let e=localStorage.getItem(Yd);this.data=e?og(e):Bo()}catch{this.blocked=!0}this.menus={},this.sections={},this.lobbyState={x:0,z:4.2,yaw:0,camYaw:0,camPitch:.12,near:null,dist:0,idle:0,speed:0,vx:0,vz:0},this.keys=new Set,this.tab=!1,this.back={29:"01",13:null},this.vs={mode:"hang",court:"san1",rank:4,minutes:3,opponent:kg[0]},this.courtPick={from:"san1",dwell:0,shown:null},this.build()}persist(){try{localStorage.setItem(Yd,JSON.stringify(this.data))}catch{this.blocked=!0}return this.data}save(t){if(t){for(let[e,n]of Object.entries(t))this.data[e]=n&&typeof n=="object"&&!Array.isArray(n)&&this.data[e]&&typeof this.data[e]=="object"?{...this.data[e],...n}:n;this.persist()}return this.data}get rank(){return zo(this.data.points.total)}section(t,e=""){let n=z("section","man "+e);return n.dataset.man=t,n.hidden=!0,document.body.append(n),this.sections[t]=n,n}build(){this.build01(),this.buildLobby(),this.build05(),this.build06(),this.build13(),this.build31();for(let t of["18","19","22","24","26","27"])this.buildRoom(t);mg(this),yg(this),Sg(this),Eg(this),this.build29()}qualityRows(){let{quality:t,look:e,setLook:n}=this.ctx;return[{key:"goc",name:"G\xF3c nh\xECn",value:()=>this.ctx.first()?"Th\u1EE9 nh\u1EA5t":"Sau vai",change:()=>this.ctx.setFirst(!this.ctx.first())},{key:"goc-mo",name:"G\xF3c m\u1EDF th\u1EE9 nh\u1EA5t",value:()=>`${this.ctx.fovFirst()}\xB0`,change:s=>this.ctx.setFovFirst(this.ctx.fovFirst()+s*5)},{key:"look",name:"Ki\u1EC3u h\xECnh",value:()=>as.find(s=>s.id===e.id)?.name??e.id,change:s=>{let r=as.findIndex(a=>a.id===e.id);n(as[(r+s+as.length)%as.length].id)}},{key:"quality",name:"Ch\u1EA5t l\u01B0\u1EE3ng h\xECnh",value:()=>rs.find(s=>s.id===t.choice)?.name??t.choice,subFn:()=>t.label(),change:s=>{let r=rs.findIndex(a=>a.id===t.choice);t.set(rs[(r+s+rs.length)%rs.length].id)}}]}build01(){let t=this.section("01","right"),e=Le(z("div"),1090,238,700);e.append(z("h1","man-title","Nh\u1EADt k\xFD Kendo"),z("p","man-english","Kendo Diary")),t.append(e);let n=new Fi([{key:"enter",name:"V\xE0o v\xF5 \u0111\u01B0\u1EDDng",subFn:()=>this.data.fighter.name?`${this.data.fighter.name}, ${this.rank.name}. L\u1EA7n tr\u01B0\u1EDBc d\u1EEBng \u1EDF trang ${this.data.book.page}`:"B\u1EAFt \u0111\u1EA7u t\u1EEB 9 Kyu",action:()=>this.go((this.data.fighter.name,"03"))},{key:"new",name:"T\u1EA1o ki\u1EBFm s\u0129 kh\xE1c",sub:"L\xE0m \u1EDF \u0111\u1EE3t sau",locked:!0},{key:"settings",name:"C\xE0i \u0111\u1EB7t",action:()=>{this.back[29]="01",this.go("29")}},{key:"quit",name:"Tho\xE1t",sub:window.opener?"":"L\xE0m \u1EDF \u0111\u1EE3t sau",locked:!window.opener,action:()=>window.close()}],{x:1090,y:470,w:600,gap:70,size:38});this.menus["01"]=n,t.append(n.box),this.blocked&&t.append(Le(z("p","man-note","Tr\xECnh duy\u1EC7t \u0111ang ch\u1EB7n l\u01B0u, ti\u1EBFn \u0111\u1ED9 s\u1EBD m\u1EA5t khi \u0111\xF3ng trang."),1090,860,600));let s=new Fi(this.qualityRows(),{x:96,y:820,w:520,gap:56,size:26});this.menus["01q"]=s,t.append(s.box),t.append(Zn([["\u2191\u2193","Ch\u1ECDn"],["F","V\xE0o"]]))}buildLobby(){for(let e of["03","04"]){let n=this.section(e,"man-plain"),s=z("div","lobby-name");s.append(z("b","",""),z("span","","")),n.append(s),n.append(Zn(e==="03"?[["Tab","Nh\xECn quanh"],["N","Nh\u1EADt k\xFD"],["Esc","T\u1EA1m d\u1EEBng"]]:[["Tab","Th\u1EA3 ra \u0111\u1EC3 \u0111i ti\u1EBFp"]]))}let t=z("div","lobby-near");t.append(z("div","big",""),z("div","small","")),this.sections["03"].append(t),this.nearBox=t,this.nearLabel=z("div","door-label near"),this.nearLabel.hidden=!0,this.sections["03"].append(this.nearLabel),this.doorLabels=pr.map((e,n)=>{let s=z("div","door-label");return s.append(z("b","",String(n+1)),z("span","",e.name)),this.sections["04"].append(s),s})}build05(){let t=this.section("05");t.append(Ls("S\xE2n \u0111\u1EA5u","\u8A66\u5408\u5834"));let e=new Fi([{key:"hang",name:"\u0110\u1EA5u h\u1EA1ng",rightFn:()=>`${this.rank.name}, ${this.rank.inTier}/100`,sub:"\u0110\u1ED1i th\u1EE7 ngang h\u1EA1ng. Th\u1EAFng thua t\xEDnh v\xE0o h\u1EA1ng 9 Kyu t\u1EDBi 3 Dan",action:()=>this.toVs("hang")},{key:"musashi",name:"\u0110\u1EA5u Musashi hai ki\u1EBFm",locked:!0,rightFn:()=>this.rank.index<6?"M\u1EDF \u1EDF 3 Kyu":"Ch\u01B0a c\xF3 h\xECnh hai ki\u1EBFm",sub:"M\u1EDF \u1EDF 3 Kyu"},{key:"team",name:"\u0110\u1EA5u \u0111\u1ED9i",locked:!0,right:"3v3, 5v5",sub:"L\xE0m \u1EDF \u0111\u1EE3t sau"},{key:"two",name:"Hai ng\u01B0\u1EDDi chung m\xE1y",locked:!0,sub:"Ch\u01B0a ch\u1ED1t ph\xEDm"},{key:"giaohuu",name:"Giao h\u1EEFu v\u1EDBi m\xE1y",sub:"Ch\u1ECDn s\xE2n, ch\u1ECDn h\u1EA1ng \u0111\u1ED1i th\u1EE7, kh\xF4ng t\xEDnh \u0111i\u1EC3m",action:()=>this.go("31")},{key:"online",name:"\u0110\u1EA5u qua m\u1EA1ng",locked:!0,right:"L\xE0m sau c\xF9ng",sub:"L\xE0m sau c\xF9ng"}],{x:96,y:218,w:640,gap:74,size:38});this.menus["05"]=e,t.append(e.box);let n=Le(z("div"),96,800,760);n.append(z("p","man-note","Hai ippon th\u1EAFng tr\u1EADn. Kh\xF4ng c\xF3 thanh m\xE1u."));let s=z("p","man-note","3 ph\xFAt, h\xF2a th\xEC v\xE0o encho, ai ghi tr\u01B0\u1EDBc th\u1EAFng. Hai l\u1ED7i hansoku th\xEC \u0111\u1ED1i th\u1EE7 \u0111\u01B0\u1EE3c m\u1ED9t ippon.");s.style.fontSize=Ge(22),n.append(s),t.append(n),t.append(Zn([["\u2191\u2193","Ch\u1ECDn"],["F","Ti\u1EBFp"],["Esc","V\u1EC1 s\u1EA3nh"]]))}toVs(t,e){let n=Is.filter(r=>r.ready&&r.ranked);this.vs.mode=t,this.vs.court=e??(n.length?n[Math.floor(Math.random()*n.length)].id:"san1"),this.vs.minutes=3;let s=this.rank.index;this.vs.rank=t==="hang"?Math.min(11,Math.max(0,s+[-1,0,1][Math.floor(Math.random()*3)])):this.data.settings.oppRank??s,this.vs.opponent=kg.reduce((r,a)=>Math.abs(a.base-this.vs.rank)<Math.abs(r.base-this.vs.rank)?a:r),this.go("06")}build06(){let t=this.section("06","man-plain");this.vsBox=z("div"),this.vsBox.style.inset="0",t.append(this.vsBox);let e=new Fi([{key:"minutes",plainValue:!0,name:"Th\u1EDDi gian",value:()=>`${this.vs.minutes} ph\xFAt`,change:n=>{this.vs.mode!=="hang"&&(this.vs.minutes=this.vs.minutes===3?5:3)}},{key:"scoring",plainValue:!0,name:"C\xE1ch t\xEDnh",value:()=>"hai ippon"},{key:"camera",plainValue:!0,name:"G\xF3c m\xE1y",value:()=>this.ctx.cameraSide()<0?"ch\u1EBFch b\xEAn ph\u1EA3i":"ch\u1EBFch b\xEAn tr\xE1i",change:()=>this.ctx.flipCamera()},{key:"win",plainValue:!0,name:"N\u1EBFu th\u1EAFng",value:()=>this.vs.mode==="hang"?`+${Ho({won:!0,shutout:!1,mine:this.rank.index,opp:this.vs.rank})} \u0111i\u1EC3m`:"kh\xF4ng t\xEDnh \u0111i\u1EC3m"}],{x:519,y:800,w:860,gap:0,size:22});e.box.style.flexDirection="row",e.box.style.gap=Ge(70),e.box.style.left=Ge(541),e.box.style.top=Ge(813),e.box.style.width="auto",e.box.style.transform="none",e.els.forEach((n,s)=>{s===e.els.length-1&&(n.style.marginLeft=Ge(28)),n.style.height="auto",n.style.padding="0",n.style.flex="none",n.style.width=Ge(150);let r=n.querySelector(".man-line");r.style.flexDirection="column",r.style.alignItems="flex-start",r.style.justifyContent="flex-start",r.style.gap=Ge(3),r.style.paddingRight="0";let a=n.querySelector(".man-name");a.style.fontSize=Ge(22),a.style.color="var(--faint)";let o=n.querySelector(".man-value");o&&(o.style.fontSize=Ge(32),o.style.lineHeight="1.25",o.style.color="var(--paper)")}),this.menus["06"]=e,t.append(e.box),t.append(Zn([["A D","\u0110\u1ED5i th\u1EDDi gian"],["T","\u0110\u1ED5i trang b\u1ECB"],["F","V\xE0o v\u1EA1ch"]]))}paint06(){let t=this.data,e=this.rank,n=this.vs.opponent,s=Object.entries(t.style.ippon).sort((c,h)=>h[1]-c[1])[0],r=t.matches.filter(c=>c.opp?.name===n.name),a=r.length?`${r.filter(c=>c.score[0]>c.score[1]).length} th\u1EAFng, ${r.filter(c=>c.score[0]<c.score[1]).length} thua`:"ch\u01B0a c\xF3",o=(c,h,l,d,u,f)=>{let p=Le(z("div"),c,160,520);p.style.position="absolute",f&&(p.style.textAlign="right"),p.append(z("div","vs-name",h),z("div","vs-rank",l),z("div","vs-style",d));let v=z("div");v.style.marginTop=Ge(34),v.style.display="grid",v.style.gap=Ge(12);for(let[m,g]of u){let y=z("div","vs-row");f&&(y.style.justifyContent="flex-end"),y.append(z("span","",m),z("span","",g)),v.append(y)}return p.append(v),p};this.vsBox.replaceChildren(o(96,t.fighter.name||"Ki\u1EBFm s\u0129",e.name,"Th\u1EBF chudan",[["Shinai",bM[t.shinai]??t.shinai],["Hay ghi b\u1EB1ng",s&&s[1]>0?s[0]:"ch\u01B0a c\xF3"],["Chu\u1ED7i",t.streak.current>0?`th\u1EAFng ${t.streak.current}`:"ch\u01B0a c\xF3"]],!1),o(1304,n.name,this.ctx.core.rankName(this.vs.rank),n.style,[["Shinai",n.shinai],["Hay ghi b\u1EB1ng",n.best],["G\u1EB7p b\u1EA1n",a]],!0)),this.menus["06"].paint()}build13(){let t=this.section("13","center"),e=Le(z("div"),730,250,700);e.append(z("h2","vs-name","T\u1EA1m d\u1EEBng"),z("p","man-sub","")),this.pauseSub=e.querySelector(".man-sub"),t.append(e),this.pauseFrom="tran";let n=new Fi([{key:"resume",name:"Ti\u1EBFp t\u1EE5c",action:()=>this.ctx.resume()},{key:"keys",name:"Xem l\u1EA1i c\xE1ch b\u1EA5m",action:()=>this.showKeys()},{key:"settings",name:"C\xE0i \u0111\u1EB7t",action:()=>{this.back[29]="13",this.go("29")}},{key:"again",name:"\u0110\xE1nh l\u1EA1i t\u1EEB \u0111\u1EA7u",subFn:()=>this.ctx.matchInfo().mode==="hang"?"\u0110\u1EA5u h\u1EA1ng kh\xF4ng \u0111\xE1nh l\u1EA1i \u0111\u01B0\u1EE3c":"",action:()=>{this.ctx.matchInfo().mode!=="hang"&&this.ctx.restart()}},{key:"quit",name:"B\u1ECF tr\u1EADn",subFn:()=>this.pauseFrom!=="tran"?"":this.ctx.matchInfo().mode==="hang"?`T\xEDnh l\xE0 thua, tr\u1EEB ${Math.abs(Ho({won:!1,shutout:!1,mine:this.rank.index,opp:this.vs.rank}))} \u0111i\u1EC3m${this.quitArmed?". B\u1EA5m F l\u1EA7n n\u1EEFa \u0111\u1EC3 b\u1ECF":""}`:"V\u1EC1 m\xE0n ch\u1ECDn ki\u1EC3u \u0111\u1EA5u",action:()=>{if(this.pauseFrom==="practice"){this.ctx.abandonPractice();return}if(this.pauseFrom==="lobby"){this.go("01");return}if(this.ctx.matchInfo().mode==="hang"&&!this.quitArmed){this.quitArmed=!0,n.paint();return}this.quitArmed=!1,this.ctx.abandon()}},...this.qualityRows()],{x:730,y:390,w:620,gap:72,size:36});this.menus[13]=n,t.append(n.box),this.keysBox=Le(z("div","man-note"),730,390,700),this.keysBox.hidden=!0,t.append(this.keysBox),t.append(Zn([["Esc","Ti\u1EBFp t\u1EE5c"]]))}showKeys(){let t=document.querySelector("#menu .keys");this.keysBox.replaceChildren(z("p","","C\xE1ch b\u1EA5m"),t?t.cloneNode(!0):z("p","","ch\u01B0a c\xF3")),this.keysBox.hidden=!1,this.menus[13].box.hidden=!0}build31(){let t=this.section("31");t.append(Ls("Ch\u1ECDn s\xE2n","\u8A66\u5408\u5834"));let e=[],n=190;for(let o of["trong","ngoai"]){let c=Le(z("p","man-group",o==="trong"?"Trong nh\xE0":"Ngo\xE0i tr\u1EDDi"),96,n+8);t.append(c),n+=44;for(let h of Is.filter(l=>l.group===o))e.push({key:h.id,name:h.name,locked:!h.ready,court:h,rightFn:()=>h.ready?this.courtPick.shown===h.id&&this.ctx.courts.loading?"\u0110ang m\u1EDF":h.ranked?h.floor:"ch\u1EC9 \u0111\u1EA5u t\u1EF1 do":"\u0111ang d\u1EF1ng",y:n}),n+=56;n+=18}let s=new Fi(e,{x:96,y:0,w:640,gap:56,size:31});s.els.forEach((o,c)=>{o.style.position="absolute",o.style.top=Ge(e[c].y),o.style.left="0",o.style.right="0"}),s.box.style.top="0",s.box.style.height=Ge(900);let r=s.confirm.bind(s);s.confirm=()=>{let o=s.row?.court;o?.ready&&(this.save({settings:{...this.data.settings,court:o.id}}),this.toVs("giaohuu",o.id))},this.menus[31]=s,t.append(s.box);let a=Le(z("div","court-floor"),1266,750,560);a.style.textAlign="right",this.courtFloor=z("p","man-note",""),a.append(z("p","man-group","N\u1EC1n"),this.courtFloor,z("p","man-note","M\u1ECDi s\xE2n c\xF9ng c\u1EE1, c\xF9ng lu\u1EADt. Ch\u1EC9 kh\xE1c c\u1EA3nh, \xE1nh s\xE1ng v\xE0 ti\u1EBFng.")),t.append(a),t.append(Zn([["W S","Ch\u1ECDn"],["R","Ng\u1EABu nhi\xEAn"],["F","L\u1EA5y s\xE2n n\xE0y"],["Esc","L\xF9i"]]))}buildRoom(t){let e=this.section(t),[n,s]=Rg[t];e.append(Ls(n,s)),e.append(Le(z("p","man-note","Ph\xF2ng n\xE0y l\xE0m \u1EDF \u0111\u1EE3t sau."),96,240,700)),e.querySelector(".man-note").style.fontSize=Ge(26),e.append(Zn([["Esc","V\u1EC1 s\u1EA3nh"]]))}build29(){let t=this.section("29");t.append(Ls("C\xE0i \u0111\u1EB7t","\u8A2D\u5B9A")),t.append(Le(z("p","man-note","Ph\xF2ng n\xE0y l\xE0m \u1EDF \u0111\u1EE3t sau."),96,240,700));let e=new Fi(this.qualityRows(),{x:96,y:340,w:640,gap:72,size:32});this.menus[29]=e,t.append(e.box),t.append(Zn([["A D","\u0110\u1ED5i"],["Esc","L\xF9i"]]))}go(t,e={}){let n=this.screen;if(t==="03"&&n!=="03"&&n!=="04"){let r=pr.find(a=>a.go===n);if(r&&n!=="01"){let a=Math.hypot(r.x,r.z)||1;this.lobbyState.x=r.x-r.x/a*1.2,this.lobbyState.z=r.z-r.z/a*1.2,this.lobbyState.camYaw=Math.atan2(-r.x,-r.z)+Math.PI,this.lobbyState.yaw=this.lobbyState.camYaw}this.ctx.enterLobby()}(n==="03"||n==="04")&&t!=="03"&&t!=="04"&&this.ctx.leaveLobby(),n==="15"&&t!=="15"&&this.ctx.exitPractice(),this.screen=t,document.body.dataset.man=t;for(let[r,a]of Object.entries(this.sections))a.hidden=r!==t;if(t!=="12"&&t!=="don"&&(document.querySelector("#review").hidden=!0),document.querySelector("#menu").hidden=!0,t==="01"&&(this.ctx.backgroundDemo(),this.menus["01"].paint()),t==="05"&&(this.ctx.backgroundCourt(this.data.settings.court??"san1"),this.menus["05"].paint()),t==="06"&&(e.mode&&(this.vs.mode=e.mode),e.court&&(this.vs.court=e.court),this.paint06(),this.ctx.backgroundCourt(this.vs.court)),t==="13"){this.quitArmed=!1,this.keysBox.hidden=!0,this.menus[13].box.hidden=!1;let r=this.ctx.matchInfo();this.pauseSub.textContent=this.pauseFrom==="practice"?this.ctx.practiceInfo():r.inMatch?`${r.score[0]}:${r.score[1]}, c\xF2n ${Math.floor(r.clock/60)}:${String(Math.floor(r.clock%60)).padStart(2,"0")}`:"";let a=this.menus[13];a.els.forEach((o,c)=>{let h=a.rows[c].key;o.hidden=this.pauseFrom==="practice"?!["resume","settings","quit"].includes(h):this.pauseFrom==="lobby"?!["resume","settings","quit"].includes(h):!1,h==="quit"&&(o.querySelector(".man-name").textContent=this.pauseFrom==="practice"?"Th\xF4i t\u1EADp":this.pauseFrom==="lobby"?"V\u1EC1 m\xE0n m\u1EDF \u0111\u1EA7u":"B\u1ECF tr\u1EADn")}),a.i=0,a.paint()}if(t==="14"&&(this.ctx.enterRoom("tap"),Ds(this)),t==="15"&&this.ctx.enterPractice(e),t==="16"&&(this.ctx.enterRoom("dojo"),Pn(this)),t==="17"&&(this.lib.from=e.from??(n==="17"?this.lib.from:n),e.technique&&nf(this,e.technique),this.ctx.enterLibrary(e),fr(this)),t==="31"){this.courtPick.from=this.ctx.courts.id??this.data.settings.court??"san1",this.courtPick.dwell=0,this.courtPick.shown=null;let r=this.data.settings.court;r&&this.menus[31].focus(r),this.ctx.courtScreen(!0)}else n==="31"&&this.ctx.courtScreen(!1);t==="tran"&&this.ctx.enterMatch({...this.vs,...e}),t==="don"&&this.ctx.openDon(e.id);let s=document.querySelector("#fade");s&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.style.opacity="0.55",setTimeout(()=>{s.style.opacity="0"},60))}focus(t){return this.screen==="14"?xg(this,t):this.screen==="16"?Tg(this,t):this.screen==="17"?nf(this,t):(this.menus[this.screen]??this.menus[this.screen+"q"])?.focus(t)??!1}paintPractice(t){_g(this,t)}get lobby(){let t=this.lobbyState;return{x:t.x,z:t.z,yaw:t.yaw,near:t.near}}get doors(){return pr.map(({go:t,name:e,x:n,z:s})=>({go:t,name:e,x:n,z:s}))}get courts(){return Is}warp(t,e){this.lobbyState.x=t,this.lobbyState.z=e}keyDown(t){let e=this.screen;if(e==="tran"||e==="12"||e==="don")return!1;if(e==="16"&&this.j16?.editing)return ef(this,t);if(["KeyQ","KeyE"].includes(t.code))return!1;if(e==="16")return ef(this,t);if(e==="17")return Ag(this,t);if(e==="03"||e==="04")return this.lobbyKey(t,!0);if(t.code==="Escape"&&!t.repeat)return e==="13"?(this.keysBox.hidden?this.ctx.resume():(this.keysBox.hidden=!0,this.menus[13].box.hidden=!1),!0):e==="29"?(this.go(this.back[29]??"01"),!0):e==="31"?(this.ctx.backgroundCourt(this.courtPick.from),this.go("05"),!0):e==="06"?(this.go("05"),!0):e==="05"||Rg[e]||e==="16"?(this.go("03"),!0):!1;if(e==="06"){if(t.code==="KeyT"&&!t.repeat)return this.go("22"),!0;if((t.code==="KeyF"||t.code==="Enter")&&!t.repeat)return this.go("tran"),!0;if(this.vs.mode==="giaohuu"&&(t.code==="KeyA"||t.code==="KeyD")&&this.menus["06"].row?.key==="scoring")return this.vs.rank=Math.min(11,Math.max(0,this.vs.rank+(t.code==="KeyD"?1:-1))),this.save({settings:{...this.data.settings,oppRank:this.vs.rank}}),this.paint06(),!0}if(e==="31"&&t.code==="KeyR"&&!t.repeat){let s=Is.filter(a=>a.ready),r=s[Math.floor(Math.random()*s.length)];return r&&this.menus[31].focus(r.id),!0}return e==="14"?vg(this,t):!!(this.menus[e]?.key(t)||e==="01"&&this.menus["01q"].key(t))}lobbyKey(t,e){let n=this.lobbyState;if(t.code==="Tab")return t.preventDefault(),e&&!this.tab&&(this.tab=!0,this.go("04")),!0;if(e?this.keys.add(t.code):this.keys.delete(t.code),!e)return!0;if(t.code.startsWith("Digit")){let s=pr[Number(t.code.slice(5))-1];if(s)return this.tab=!1,this.go(s.go),!0}return t.code==="KeyN"?(this.go("16"),!0):t.code==="Escape"&&!t.repeat?(this.pauseFrom="lobby",this.ctx.pauseLobby(),!0):t.code==="KeyF"&&!t.repeat&&n.near?(this.go(n.near),!0):["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)}keyUp(t){return t.code==="Tab"&&this.tab?(this.tab=!1,this.screen==="04"&&this.go("03"),!0):(this.keys.delete(t.code),!1)}step(t){if(this.screen==="17"&&this.ctx.libraryTick?.(t),this.screen==="31"){let g=this.menus[31].row?.court;this.courtFloor.textContent=g?g.floor:"",g?.ready&&this.courtPick.shown!==g.id?(this.courtPick.dwell+=t,this.courtPick.dwell>=.35&&(this.courtPick.shown=g.id,this.ctx.backgroundCourt(g.id),this.menus[31].paint())):g?.ready?this.menus[31].paint():this.courtPick.dwell=0;return}if(this.screen!=="03"&&this.screen!=="04")return;let e=this.lobbyState,n=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),s=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),r=Math.sin(e.camYaw),a=Math.cos(e.camYaw),o=-r*n+a*s,c=-a*n-r*s,h=Math.hypot(o,c);h>0&&(o/=h,c/=h);let l=h>0?1.6:0;if(e.speed+=Math.min(1,t/.15)*(l-e.speed),h>0){let y=Math.atan2(-o,-c)-e.yaw;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;e.yaw+=Math.max(-540*Math.PI/180*t,Math.min(540*Math.PI/180*t,y)),e.idle=0}else e.idle+=t;let d=Math.max(-6.7,Math.min(6.7,e.x+o*e.speed*t)),u=Math.max(-6.7,Math.min(6.7,e.z+c*e.speed*t)),f=[[0,0,.6],[-6,-5.9,.7]],p=[[-6.4,-3,-5.4,-1.4],[6.5,-3.6,7.2,0],[2.9,-7.2,5.5,-6.7]];for(let[g,y,_]of f){let b=d-g,E=u-y,T=Math.hypot(b,E);T>.001&&T<_&&(d=g+b/T*_,u=y+E/T*_)}for(let[g,y,_,b]of p)if(d>g&&d<_&&u>y&&u<b){let E=[[d-g,g,u],[_-d,_,u],[u-y,d,y],[b-u,d,b]].sort((T,x)=>T[0]-x[0]);d=E[0][1],u=E[0][2]}e.dist+=Math.hypot(d-e.x,u-e.z),e.x=d,e.z=u;let v=null,m=1e9;for(let g of pr){let y=Math.hypot(g.x-e.x,g.z-e.z),_=g.go==="05"?3:1.9;y<=_&&y<m&&(m=y,v=g)}e.near=v?.go??null;for(let g of["03","04"]){let y=this.sections[g].querySelector(".lobby-name");y.children[0].textContent=this.data.fighter.name||"Ki\u1EBFm s\u0129",y.children[1].textContent=this.rank.name,y.style.opacity=e.idle>3?"0.25":"1"}this.nearBox.children[0].textContent=v?`F V\xE0o ${v.name}`:"",this.nearLabel.textContent=v?v.name:"",this.nearLabel.hidden=!v,this.nearBox.children[1].textContent=v?.go==="05"?"Hai ki\u1EBFm s\u0129 \u0111ang ch\u1EDD b\u1EA1n":"",this.ctx.lobbyFrame(this)}walkerJoints(){let t=this.lobbyState;if($d.play&&t.speed<.05){let e=$d.play({dt:0,player:{x:t.x,z:t.z,yaw:t.yaw},idle:t.idle,near:t.near});if(e)return e}return hg(t.x,t.z,t.yaw,t.speed>.05?t.dist:0,t.idle)}paintNear(t){let e=pr.find(s=>s.go===this.lobbyState.near);if(!e){this.nearLabel.hidden=!0;return}let n=t(e.x,1.6,e.z);this.nearLabel.style.left=`${n.x}px`,this.nearLabel.style.top=`${n.y}px`,this.nearLabel.hidden=!1}paintDoors(t){let e=pr.map((a,o)=>{let c=this.doorLabels[o],h=t(a.x,1.6,a.z),l=c.offsetWidth/2+8;return h.x=Math.max(l,Math.min(innerWidth-l,h.x)),c.classList.toggle("near",this.lobbyState.near===a.go),{e:c,x:h.x,y:h.y}}),n=this.sections["04"].querySelector(".lobby-name"),s=n.offsetLeft+n.offsetWidth+16,r=n.offsetTop+n.offsetHeight+22;for(let a of e)a.x-a.e.offsetWidth/2<s&&a.y<r&&(a.y=r);e.sort((a,o)=>a.y-o.y);for(let a=0;a<e.length;a++){for(let o=0;o<a;o++)Math.abs(e[a].x-e[o].x)<280&&e[a].y-e[o].y<38&&(e[a].y=e[o].y+38);e[a].y=Math.min(innerHeight-60,e[a].y),e[a].e.style.left=`${e[a].x}px`,e[a].e.style.top=`${e[a].y}px`}}};var Et=i=>document.querySelector(i);Et("#ban-dung").textContent="B\u1EA3n d\u1EF1ng "+(new URL(import.meta.url).searchParams.get("v")??"0123456789");var Ln=new URLSearchParams(location.search),_i=Ln.has("kiem"),Tn=!(Ln.get("ban")==="thu"||_i&&!Ln.has("man")),Sa={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("kendo-thu-"+i))??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem("kendo-thu-"+i,JSON.stringify(t))}catch{}}},Ng=i=>{let t=2166136261;for(let e of new Uint8Array(i))t^=e,t=Math.imul(t,16777619);return t>>>0},rf=await fetch(new URL("./kendo.wasm"+new URL(import.meta.url).search,import.meta.url)).then(i=>{if(!i.ok)throw new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c kendo.wasm");return i.arrayBuffer()}),rt=await Vm(rf),Ns=Et("#view"),si=(()=>{try{return new la({canvas:Ns,antialias:!0,powerPreference:"high-performance"})}catch{throw new Error("tr\xECnh duy\u1EC7t \u0111ang t\u1EAFt \u0111\u1ED3 h\u1ECDa 3D. B\u1EADt m\u1EE5c t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng (hardware acceleration) trong c\xE0i \u0111\u1EB7t tr\xECnh duy\u1EC7t r\u1ED3i m\u1EDF l\u1EA1i.")}})();si.shadowMap.enabled=!0;si.shadowMap.type=er;var Oi=new Ki,xe=new We(65,1,.05,200),De=new el({scene:Oi,renderer:si,camera:xe,only:Ln.get("canh"),screen:{show(i){Et("#loading").hidden=!1,Et("#loading-court").textContent=i,Et("#loading-text").textContent="\u0110ang m\u1EDF",this.progress(0)},progress(i){Et("#loading-bar i").style.transform=`scaleX(${Math.min(1,i).toFixed(3)})`},hide(){Et("#loading").hidden=!0},fail(i){Et("#court-note").textContent=`Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c ${i}, \u0111ang d\xF9ng ${ii.name.toLowerCase()}.`,Et("#court").value=ii.id}}}),Re=[new va(Oi,{clay:12170928,flat:15789026,ribbon:11739933}),new va(Oi,{clay:7172214,flat:5924496,ribbon:15855076})],ls=new il({renderer:si,scene:Oi,camera:xe,figures:Re,courts:De}),yn=new va(Oi,{clay:11051674,flat:15262420,ribbon:11739933});yn.group.visible=yn.trail.visible=!1;var at=null,_e=null,ee=null,be=null,$e=new Qh({renderer:si,store:Sa,calm:()=>!ve||!!Ae.review.on,apply(i){of(),De.tune(i.shadow,i.every),ls.tune(i),af()},changed(){for(let i of document.querySelectorAll(".quality"))i.value=$e.choice;Et("#court-note").textContent=$e.level.plain?"M\u1EE9c h\xECnh R\u1EA5t nh\u1EB9 d\xF9ng s\xE0n \u0111\u01A1n gi\u1EA3n thay cho s\xE2n \u0111\xE3 ch\u1ECDn.":""}});_i&&($e.choice=Ln.get("hinh")??"cao");var af=()=>De.use($e.level.plain?ii.id:vt.court);function of(){si.setPixelRatio($e.ratio(innerWidth,innerHeight)),si.setSize(innerWidth,innerHeight,!1),xe.aspect=innerWidth/innerHeight,xe.updateProjectionMatrix()}addEventListener("resize",()=>{of(),_i&&wl(0,!0)});var cf={dau:{id:0,name:"\u0110\u1EA5u v\u1EDBi m\xE1y"},do:{id:1,name:"T\u1EADp \u0111\u1EE1"},danh:{id:2,name:"T\u1EADp \u0111\xE1nh"},xem:{id:3,name:"Xem hai m\xE1y \u0111\u1EA5u"},dongtac:{id:2,name:"Xem t\u1EEBng \u0111\u1ED9ng t\xE1c"}},Fg=Sa.get("opt",{}),vt=Object.assign({rank:3,rank2:6,side:-1,cam:2,zoom:1,first:!1,fovFirst:75,hint:!0,minutes:3,nitou:!1,keys:!0,court:"san1",fps:!1,look:"that"},Fg);Fg.cam!==2&&(vt.side=-1,vt.cam=2);var En=()=>Sa.set("opt",vt);En();var hf=rt.tuning(),Ug=Object.fromEntries(hf.map(i=>[i.key,i.value])),mr=Sa.get("tune",{}),xl={...Ug},lf=(i,t)=>{rt.setTuning(i.i,t),xl[i.key]=t};for(let i of hf)i.key in mr&&lf(i,mr[i.key]);var vl=Et("#rank"),yl=Et("#rank2");for(let i of[vl,yl])for(let t=0;t<12;t++)i.append(new Option(rt.rankName(t),t));vl.value=vt.rank;yl.value=vt.rank2;Et("#minutes").value=vt.minutes;Et("#nitou").checked=vt.nitou;Et("#hint").checked=vt.hint;Et("#show-keys").checked=vt.keys;vl.onchange=()=>{vt.rank=+vl.value,En()};yl.onchange=()=>{vt.rank2=+yl.value,En()};Et("#minutes").onchange=i=>{vt.minutes=+i.target.value,En()};var _l=Et("#court");_l.append(...[...Is.filter(i=>i.ready),ii].map(i=>new Option(i.name,i.id)));_l.value=vt.court;_l.onchange=()=>{vt.court=_l.value,En(),$e.level.plain||(Et("#court-note").textContent=""),af()};for(let i of document.querySelectorAll(".quality"))i.append(...rs.map(t=>new Option(t.name,t.id))),i.value=$e.choice,i.onchange=()=>$e.set(i.value);var Sl=i=>{for(let t of document.querySelectorAll(".look"))t.value=i;return De.queue=De.queue.then(async()=>(await ls.set(i),document.body.classList.toggle("anime",ls.on),De.id))};for(let i of document.querySelectorAll(".look"))i.append(...as.map(t=>new Option(t.name,t.id))),i.onchange=()=>{vt.look=i.value,En(),Sl(vt.look)};Et("#show-fps").checked=vt.fps;Et("#show-fps").onchange=i=>{vt.fps=i.target.checked,En()};Et("#nitou").onchange=i=>{vt.nitou=i.target.checked,En()};Et("#show-keys").onchange=i=>{vt.keys=i.target.checked,En()};Et("#hint").onchange=i=>{vt.hint=i.target.checked,En()};function Og(){Et("#tuning").replaceChildren(...rt.tuning().map(t=>{let e=document.createElement("label"),n=document.createElement("span"),s=document.createElement("output"),r=document.createElement("input");n.textContent=t.label,Object.assign(r,{type:"range",min:t.lo,max:t.hi,step:t.key==="swapDou"?1:(t.hi-t.lo)/100,value:t.value});let a=()=>{s.textContent=(+r.value).toFixed(t.hi>10?0:2)};return r.oninput=()=>{lf(t,+r.value),mr[t.key]=+r.value,Sa.set("tune",mr),a()},a(),e.append(n,s,r),e}))}Og();Et("#tune-reset").onclick=()=>{for(let i of hf)lf(i,Ug[i.key]);for(let i in mr)delete mr[i];Sa.set("tune",mr),Og()};var sn="dau",ve=!1,Ye=!0,bl=0,vr=()=>rt.camera(vt.side,vt.zoom,vt.first?1:0,vt.fovFirst),uf=()=>{for(let t of document.querySelectorAll("select.goc"))t.value=vt.first?"mat":"vai";let i=document.querySelector("input.goc-mo");i&&(i.value=vt.fovFirst)},df=i=>{vt.first=i,En(),uf(),vr()};for(let i of document.querySelectorAll("select.goc"))i.onchange=()=>df(i.value==="mat");for(let i of document.querySelectorAll("input.goc-mo"))i.oninput=()=>{vt.fovFirst=Math.min(90,Math.max(65,+i.value)),En(),vr()};uf();function _r(i){ee&&!ee.entering&&Gg(),rt.feed?.(0),rt.record?.(0);for(let t of Re)t.group.visible=t.trail.visible=!0;if(ls.burst=0,sn=i,Et("#moves").hidden=i!=="dongtac",i==="dongtac"){Ui.open();return}rt.matchSeconds(vt.minutes*60),rt.start(cf[i].id,vt.rank,vt.rank2,_i?+(Ln.get("hat")??12345):Math.random()*1e9|0,vt.nitou&&i!=="xem"?1:0),vr();for(let t of Re)t.hist.length=0;ve=!0,Ye=!1,Et("#menu").hidden=!0,Et("#pause").hidden=!0,Dt.reset(),Ae.reset(),Gd(),i!=="xem"&&!_i&&Wo()}var Ui={items:rt.demos(),i:0,slow:!0,length:1,side:new We(30,1,.05,200),front:new We(30,1,.05,200),mid:new I,at:new I,open(){ve=!0,Ye=!1,Dt.reset(),Et("#menu").hidden=!0,Et("#pause").hidden=!0,Et("#move-list").replaceChildren(...this.items.map((i,t)=>{let e=document.createElement("button");return e.textContent=i.name,e.onclick=()=>{this.play(t,!0),e.blur()},e})),this.play(this.i,!0),Gd()},play(i,t){for(this.i=i,this.slow=t,this.length=rt.demo(i);rt.event(););for(let e of Re)e.hist.length=0;Et("#move-name").textContent=this.items[i].name,Et("#move-note").textContent=this.items[i].note,Et("#move-speed").textContent=t?"Ch\u1EADm b\u1ED1n l\u1EA7n":"T\u1ED1c \u0111\u1ED9 th\u1EADt",[...Et("#move-list").children].forEach((e,n)=>e.classList.toggle("on",n===i)),this.fresh=!0},tick(){rt.demoTime()>=this.length&&this.play(this.i,!this.slow)},speed(){return this.slow?.25:1},draw(i,t,e){let[n,s]=i.f,r=this.fresh?1:Math.min(1,t*5);this.fresh=!1,this.mid.lerp(new I((n.x+s.x)/2,0,(n.z+s.z)/2),r),this.at.lerp(new I(n.x,0,n.z),Math.min(1,r*2));let a=innerWidth,o=innerHeight,c=Math.round(a*.6),h=Et("#move-list").offsetWidth,l=Math.max(2.5,Math.max(3.1,Math.abs(n.z-s.z)+1.5)/((c-h)/o))/2;this.zoom=ss.lerp(this.zoom??5,Math.min(l/Math.tan(Math.PI/12),De.now.roam-this.mid.x),r),this.side.fov=ss.radToDeg(2*Math.atan(l/this.zoom)),this.side.position.copy(this.mid).add(new I(this.zoom,1.25,0)),this.side.aspect=c/o,this.side.lookAt(this.mid.x,1.02,this.mid.z),this.side.setViewOffset(c,o,-h/2,0,c,o),this.front.position.copy(this.at).add(new I(0,1.35,-4.7)),this.front.aspect=(a-c)/o,this.front.lookAt(this.at.x,1.02,this.at.z),si.setScissorTest(!0);for(let[d,u,f]of[[this.side,0,c],[this.front,c,a-c]]){let p=d===this.front;Re[1].group.visible=Re[1].trail.visible=!p,d.updateProjectionMatrix(),e(u,0,f,o),si.render(Oi,d)}Re[1].group.visible=Re[1].trail.visible=!0,si.setScissorTest(!1),si.setViewport(0,0,a,o)}};function Wo(){try{Ns.requestPointerLock({unadjustedMovement:!0})?.catch?.(()=>Ns.requestPointerLock()?.catch?.(()=>{}))}catch{}}function _a(){for(let i of Object.values(wn))rt.key(i,0);qo.reset()}function Vo(){!ve||Ye||(Ye=!0,_a(),Tn&&at?(at.pauseFrom=ee?"practice":"tran",at.go("13")):(Et("#pause").hidden=!1,Et("#pause-title").textContent=cf[sn].name),document.pointerLockElement&&document.exitPointerLock())}var yr=()=>sn==="xem"||sn==="dongtac";function Bg(){if(Et("#pause").hidden=!0,Tn&&at&&at.pauseFrom==="lobby"){at.go("03");return}if(Tn&&at&&at.pauseFrom==="practice"&&ee){Ye=!1,at.screen="15",document.body.dataset.man="15";for(let[i,t]of Object.entries(at.sections))t.hidden=i!=="15";_i||Wo();return}if(Ye=!1,Tn&&at){at.screen="tran";for(let i of Object.values(at.sections))i.hidden=!0}!yr()&&!_i&&Wo()}function Ml(){ve=!1,Ae.reset(),Et("#moves").hidden=!0,Ye=!0,_a(),Et("#pause").hidden=!0,document.pointerLockElement&&document.exitPointerLock(),Tn&&at?at.go("01"):Et("#menu").hidden=!1}document.querySelectorAll("[data-mode]").forEach(i=>{i.onclick=()=>_r(i.dataset.mode)});Et("#moves-quit").onclick=Ml;Et("#resume").onclick=Bg;Et("#again").onclick=()=>_r(sn);Et("#quit").onclick=Ml;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&ve&&!Ye&&!yr()&&!Dt.over&&!ee?.summary&&Vo()});addEventListener("blur",()=>{ee?.held.clear(),at&&at.keyUp({code:"Tab"}),!Ln.has("kiem")&&ve&&!Dt.over&&sn!=="dongtac"&&Vo()});var ba=()=>ve&&!Ye;addEventListener("keydown",i=>{if(Tn&&at&&!["tran","12","don","15"].includes(at.screen)){at.keyDown(i)&&i.preventDefault();return}if(ee?.replay){ff(),i.preventDefault();return}if(ee?.summary){i.preventDefault(),(i.code==="KeyF"||i.code==="Enter")&&!i.repeat?Vg(ee.data):i.code==="Escape"&&!i.repeat&&at.go("14");return}if(ee?.held.add(i.code),Ae.review.on){Ae.review.key(i.code,i.repeat)&&i.preventDefault();return}if(i.code==="Escape"&&ba()&&!yr()){Vo();return}if(Ae.busy()){["KeyF","Space","Enter","Escape"].includes(i.code)&&(i.preventDefault(),i.repeat||Ae.skip());return}if(i.code==="Escape"&&yr()){sn==="xem"?Vo():Ml();return}if(sn==="dongtac"&&ve){let t=Ui.items.length;if(i.code==="ArrowDown")Ui.play((Ui.i+1)%t,!0);else if(i.code==="ArrowUp")Ui.play((Ui.i+t-1)%t,!0);else return;i.preventDefault();return}if(ba()){if(wn[i.code]){i.preventDefault(),i.repeat||rt.key(wn[i.code],1);return}i.repeat||(i.code==="KeyC"&&(vt.side=-vt.side,En(),vr()),i.code==="KeyV"&&df(!vt.first),i.code==="KeyH"&&(vt.hint=!vt.hint,Et("#hint").checked=vt.hint,En()),i.code==="KeyP"&&Vo())}});addEventListener("keyup",i=>{ee?.held.delete(i.code),at&&at.keyUp(i)&&i.preventDefault(),wn[i.code]&&rt.key(wn[i.code],0)});addEventListener("contextmenu",i=>{(i.target===Ns||ba())&&i.preventDefault()});Ns.addEventListener("mousedown",i=>{if(ee?.replay){ff();return}if(!ee?.summary){if(Ae.busy()){Ae.skip();return}ba()&&(i.preventDefault(),!yr()&&!_i&&!document.pointerLockElement&&Wo(),i.button===0&&rt.key(wn.Lmb,1),i.button===2&&rt.key(wn.Rmb,1))}});addEventListener("mouseup",i=>{i.button===0&&rt.key(wn.Lmb,0),i.button===2&&rt.key(wn.Rmb,0)});addEventListener("mousemove",i=>{if(Tn&&at?.screen==="17"&&be&&i.buttons&1){be.yaw-=i.movementX*.005,be.pitch=Math.max(.02,Math.min(1.1,be.pitch+i.movementY*.004));return}ba()&&!yr()&&rt.mouse(i.movementX/innerHeight,-i.movementY/innerHeight)});Ns.addEventListener("wheel",i=>{i.preventDefault(),!vt.first&&(vt.zoom=Math.min(1.45,Math.max(.9,vt.zoom+Math.sign(i.deltaY)*.05)),En(),vr())},{passive:!1});await Promise.race([document.fonts.load('400 40px "EB Garamond"',"WASDQE").catch(()=>{}),new Promise(i=>setTimeout(i,3e3))]);rg();var qo=new al,Dt={over:!1,noteT:0,tickT:0,bigT:0,pick:-1,pickT:0,pair:[-1,-1],pull:Et("#pull"),rim:Et("#rim"),ring:Et("#ring"),arc:Et("#arc"),dot:Et("#dot"),tick:Et("#tick"),tickName:Et("#tick-name"),lock:Et("#locked"),shade:Et("#shade"),marks:[[],[]],choice:Et("#choice"),note:Et("#note"),big:Et("#big"),hint:Et("#cue"),reset(){this.over=!1,this.noteT=this.tickT=this.bigT=this.pickT=0,this.pick=-1,this.marks=[[],[]],this.shade.className="",qo.reset(),this.note.className="",this.big.className=""},showTick(i,t,e,n){let s=Math.atan2(-t,i)*180/Math.PI;this.tick.style.transform=`rotate(${s}deg)`,this.tick.dataset.kind=n,this.tickName.textContent=e;let r=innerHeight,a=.155*r;this.tickName.style.transform=`translate(-50%,-50%) translate(${i*a}px,${-t*a*.92}px)`,this.tickT=n==="guard"?.3:.5},say(i,t,e=2.6){this.note.textContent=i,this.note.className="on "+t,this.noteT=e},shout(i,t,e,n=1.9,s=[]){Et("#big-main").textContent=i,Et("#big-sub").textContent=t??"",Et("#five").replaceChildren(...s.map(r=>{let a=document.createElement("span");return a.textContent=r,a})),this.big.className=`on ${e}`,this.shade.className="on",this.bigT=n}},hs=0,Ae={wait:-1,show:null,winner:0,reel:new ll(rt,{name:i=>rt.strokeName(i.line,i.technique,i.special,i.side,i.against??0),lack:i=>zg(i).join(", ")||"\u0111\u1EE7 c\u1EA3 n\u0103m \u0111i\u1EC1u ki\u1EC7n",cut:()=>{for(let i of Re)i.hist.length=0;Dt.big.className=Dt.shade.className=""}}),review:new ul(rt,{name:i=>rt.strokeName(i.line,i.technique,i.special,i.side,i.against??0),cut:()=>{for(let i of Re)i.hist.length=0}}),busy(){return ve&&(this.reel.on||!!this.show)},reset(){this.wait=-1,this.show=null,this.reel.done=null,this.reel.on&&this.reel.close(),this.review.close()},begin(i){this.winner=i,this.wait=1.9},open(i){return this.reel.done=i,this.reel.open(sn==="xem"?["\u0110\u1ECF","Tr\u1EAFng"]:["B\u1EA1n","\u0110\u1ED1i th\u1EE7"])},celebrate(){let i=rt.state();this.show=Xd.play?.({winner:this.winner,mine:sn!=="xem"&&this.winner===hs,score:[i.f[0].ippon,i.f[1].ippon],last:this.reel.shots.at(-1)?.m??null,scene:Oi,camera:xe,figs:Re,core:rt})??null,this.show||this.panel()},skip(){this.reel.on?this.reel.skip():this.show&&(this.show.skip?.(),this.show=null,this.panel())},step(i){this.wait>0&&(this.wait-=i)<=0&&!this.open(()=>this.celebrate())&&this.celebrate(),this.review.step(i),this.show&&this.show.step(i)&&(this.show=null,this.panel())},panel(){let i=rt.state(),t=this.winner,e=sn==="xem",n=e?`${Math.max(i.f[0].ippon,i.f[1].ippon)}:${Math.min(i.f[0].ippon,i.f[1].ippon)}`:`${i.f[0].ippon}:${i.f[1].ippon}`;if(this.review.open({title:`${e?t===0?"\u0110\u1ECF th\u1EAFng":"Tr\u1EAFng th\u1EAFng":t===0?"Th\u1EAFng":"Thua"} ${n}`,sub:e?`\u0110\u1ECF ${rt.rankName(vt.rank2)} g\u1EB7p tr\u1EAFng ${rt.rankName(vt.rank)}. Hai m\xE1y \u0111\u1EA5u, ${vt.minutes} ph\xFAt.`:`\u0110\u1ED1i th\u1EE7 ${rt.rankName(vt.rank)}. \u0110\u1EA5u v\u1EDBi m\xE1y, ${vt.minutes} ph\xFAt.`,seconds:vt.minutes*60,who:e?["\u0110\u1ECF","Tr\u1EAFng"]:["B\u1EA1n","\u0110\u1ED1i th\u1EE7"],actions:Tn&&_e?{again:()=>{Ae.reset(),at.go("tran",_e.mode==="hang"?{..._e,rank:void 0}:_e)},quit:()=>{Ae.reset(),ve=!1,at.go("05")},save:Lg}:{again:()=>_r(sn),quit:Ml,save:Lg}}),document.pointerLockElement&&document.exitPointerLock(),Tn&&at){at.screen="12";for(let s of Object.values(at.sections))s.hidden=!0}}},zg=i=>[[Xe.Blade,"tr\xFAng g\u1ED1c ki\u1EBFm v\xEC \u0111\u1EE9ng qu\xE1 g\u1EA7n"],[Xe.Hasuji,"l\u01B0\u1EE1i ki\u1EBFm l\u1EC7ch h\u01B0\u1EDBng"],[Xe.KiKenTai,"ki\u1EBFm v\xE0 ch\xE2n kh\xF4ng c\xF9ng l\xFAc"],[Xe.Zanshin,"thi\u1EBFu zanshin"]].filter(([t])=>!(i&t)).map(([,t])=>t),SM=["","Men","Kote","Kote","Dou","Dou","Tsuki"],MM=["\u30CF","\u30E1","\u30B3","\u30B3","\u30C9","\u30C9","\u30C4"],wM=["\u0111\xFAng ch\u1ED7","\u0111\xFAng ph\u1EA7n ki\u1EBFm","\u0111\xFAng h\u01B0\u1EDBng l\u01B0\u1EE1i","kh\xED, ki\u1EBFm, th\xE2n c\xF9ng l\xFAc","zanshin"];function TM(i){if(i.result===$n.Whiff)return i.flags&Xe.Blade?"H\u1EE5t, m\u0169i ki\u1EBFm l\u1EC7ch kh\u1ECFi \u0111\u1ED1i th\u1EE7":"H\u1EE5t, ki\u1EBFm ch\u01B0a t\u1EDBi";if(i.result===$n.Blocked)return"B\u1ECB \u0111\u1EE1";if(i.result===$n.Perfect)return"B\u1ECB \u0111\u1EE1 ho\xE0n h\u1EA3o";if(i.flags&Xe.Aiuchi)return"Hai b\xEAn c\xF9ng tr\xFAng, kh\xF4ng ai \u0111\u01B0\u1EE3c \u0111i\u1EC3m";let t=zg(i.flags);return t.length?"Tr\xFAng nh\u01B0ng "+t.join(", "):""}function EM(i){i.type===Bt.Dodge&&qo.double(i.a)}function AM(i){if(Ae.review.on)return;if(sn==="dongtac"||Ae.reel.on){(i.type===Bt.Strike||i.type===Bt.CounterGo)&&tn.swish(),i.type===Bt.Hit&&tn.hit((i.b&15)===15),(i.type===Bt.Perfect||i.type===Bt.Clash)&&tn.clash(1),i.type===Bt.Stamp&&tn.stamp(),i.type===Bt.StepSmall&&tn.step();return}if(ee&&ve){LM(i);return}let t=i.who===hs&&sn!=="xem";switch(i.who===hs&&EM(i),_e&&t&&GM(i),i.type){case Bt.Wakare:Dt.shout("Wakare","\xC1p s\xE1t qu\xE1 l\xE2u, hai b\xEAn t\xE1ch ra","mid",1);break;case Bt.Hajime:Dt.shout("Hajime","","mid",.9),tn.whistle();break;case Bt.Strike:if(tn.swish(),t){let[e,n]=rt.drag(i.a);Dt.showTick(e,n,rt.lineName(i.a),"strike")}break;case Bt.Change:if(t){let[e,n]=rt.drag(i.a);Dt.showTick(e,n,rt.lineName(i.a),"strike")}break;case Bt.Feint:t&&Dt.say("\u0110\xF2n gi\u1EA3","dim",.9);break;case Bt.GuardUp:if(t){let[e,n]=rt.drag(i.a);Dt.showTick(e,n,"\u0110\u1EE1 "+rt.lineName(i.a).toLowerCase(),"guard")}break;case Bt.Clash:tn.clash(1),t&&Dt.say("\u0110\u1EE1 \u0111\u01B0\u1EE3c","good",1.2);break;case Bt.Perfect:tn.clash(1.4),bl=.07;break;case Bt.CounterGo:tn.swish(),t&&(Dt.pick=i.a===Dt.pair[0]?0:1,Dt.pickT=.42);break;case Bt.Hit:{let e=(i.b&15)===15;tn.hit(e),e&&(bl=.085,sn!=="dongtac"&&ls.hit());break}case Bt.Stamp:tn.stamp();break;case Bt.StepSmall:tn.step();break;case Bt.Harai:tn.clash(.6),t&&Dt.say("Harai, ki\u1EBFm \u0111\u1ED1i th\u1EE7 l\u1EC7ch ra","good",1.2);break;case Bt.Locked:t&&tn.lock();break;case Bt.GuardMiss:t&&Dt.say(i.a===1?"\u0110\u1EE1 mu\u1ED9n":"\u0110\u1EE1 h\u1EE5t, \u0111\u1EE1 qu\xE1 s\u1EDBm","bad",1.6);break;case Bt.Judge:if(t){let e=rt.judge(hs),n=TM(e);n&&Dt.say(`${rt.strokeName(e.line,e.technique,e.special,e.side,e.against??0)}. ${n}`,"dim")}break;case Bt.Ippon:{let e=rt.judge(i.who),n=i.who===0?"red":"white",s=SM[i.a],r=i.a?rt.strokeName(i.a,i.b,e.special,e.side,e.against??0):"";Dt.marks[i.who].push(MM[i.a]),Dt.shout(`${s||"Ippon"} ari`,i.a?r===s?"\u0110\u1EE7 c\u1EA3 n\u0103m \u0111i\u1EC1u ki\u1EC7n":`${r}, \u0111\u1EE7 c\u1EA3 n\u0103m \u0111i\u1EC1u ki\u1EC7n`:"\u0110\u1ED1i th\u1EE7 ph\u1EA1m l\u1ED7i hai l\u1EA7n",n,2.1,i.a?wM:[]),tn.whistle();break}case Bt.Hansoku:Dt.shout("Hansoku","Ra kh\u1ECFi s\xE2n",i.who===0?"red":"white");break;case Bt.Encho:Dt.shout("Encho","Ai ghi \u0111i\u1EC3m tr\u01B0\u1EDBc th\u1EAFng","mid");break;case Bt.Over:Dt.over=!0,qg(i.who),Ae.begin(i.who);break}}var Cg=2*Math.PI*49.8;function RM(i,t){let e=i.f[hs],n=i.f[1-hs],s=sn==="xem",r=sn==="do"||sn==="danh",a=Math.floor(i.clock/60),o=Math.floor(i.clock%60);Et("#clock").textContent=r?"T\u1EADp":i.phase===rd.Encho?"Encho":`${a}:${String(o).padStart(2,"0")}`;for(let[v,m]of[["#red",e],["#white",n]]){let g=Et(v),y=Dt.marks[v==="#red"?0:1],_=`${m.ippon}/${m.hansoku}/${r}`;if(g.dataset.k!==_){g.dataset.k=_;let b=(E,T,x)=>{let S=document.createElement(E);return S.className=T,S.textContent=x,S};g.replaceChildren(...Array.from({length:m.hansoku},()=>b("b","","")),...r?[b("i","count",m.ippon)]:[...y.map(E=>b("em","",E)),...[0,1].map(E=>b("i",E<m.ippon?"got":"",""))])}}let c=innerHeight,h=xl.ringRadius,l=e.act===ks.Seme&&!s;if(Dt.ring.classList.toggle("on",l),Dt.ring.classList.toggle("spent",e.exhausted),l){let v=h*c*2*1.1111111111111112;Dt.ring.style.width=Dt.ring.style.height=v+"px",Dt.arc.style.strokeDasharray=`${Cg*e.sta/100} ${Cg}`,Dt.dot.style.transform=`translate(${e.ringX*c}px,${-e.ringY*c}px)`,Dt.pull.setAttribute("x2",50+e.ringX/h*45),Dt.pull.setAttribute("y2",50-e.ringY/h*45),Dt.rim.style.opacity=(.55+.45*Math.min(1,Math.hypot(e.ringX,e.ringY)/h)).toFixed(2)}let d=e.lock>0||e.exhausted&&e.act===ks.Seme;Dt.lock.classList.toggle("on",!s&&d),Et("#who").hidden=!s,qo.update(t,rt.input());let u=e.act===ks.Choice&&!s;Dt.pickT-=t,u&&(Dt.pick=-1,Dt.pickT=0);let f=!u&&Dt.pickT>0?Dt.pick:-1;if(Dt.choice.classList.toggle("on",u||f>=0),Dt.choice.dataset.pick=f,qo.box.hidden=r?!at.data.practice.keys:!vt.keys,u){Dt.pair=[rt.counterIndex(e.guard,0),rt.counterIndex(e.guard,1)],Et("#cq").textContent=rt.counterName(Dt.pair[0]),Et("#ce").textContent=rt.counterName(Dt.pair[1]);let v=e.guard===6;document.querySelector("#choice .q small").textContent=v?"l\xE1ch tr\xE1i, ho\u1EB7c k\xE9o tr\xE1i":"ho\u1EB7c k\xE9o tr\xE1i",document.querySelector("#choice .e small").textContent=v?"l\xE1ch ph\u1EA3i, ho\u1EB7c k\xE9o ph\u1EA3i":"ho\u1EB7c k\xE9o ph\u1EA3i",Et("#choice-bar").style.transform=`scaleX(${Math.max(0,1-e.actT/xl.tChoice)})`}Dt.tickT-=t,u&&(Dt.tickT=0),Dt.tick.classList.toggle("on",Dt.tickT>0),Dt.tickName.classList.toggle("on",Dt.tickT>0),Dt.noteT-=t,Dt.noteT<=0&&Dt.note.classList.remove("on"),Dt.bigT-=t,Dt.bigT<=0&&(Dt.big.classList.remove("on"),Dt.shade.classList.remove("on"));let p=!1;if(sn==="do"&&(r?at.data.practice.cue:vt.hint)&&n.act===ks.Strike&&!n.resolved&&n.actT>.08){let v=n.contact-n.actT,m=.08*(1+1.5*(1-e.sta/100)),[g,y]=rt.drag(n.line);Dt.hint.style.transform=`rotate(${Math.atan2(-y,g)*180/Math.PI}deg)`,Dt.hint.classList.toggle("now",v<m+xl.tPerfect+.02&&v>m+.01),p=e.act!==ks.Guard}Dt.hint.classList.toggle("on",p)}Ns.addEventListener("webglcontextrestored",()=>{De.queue=De.queue.then(()=>De.load(De.id))});var ue=(()=>{let i=new en,t=new ke({color:13215850,roughness:.95}),e=new ke({color:7031340,roughness:.85}),n=(d,u,f,p,v)=>{let m=new jt(d,u);return m.position.set(f,p,v),m.castShadow=m.receiveShadow=!0,i.add(m),m};n(new _n(.055,.07,1.62,12),e,0,.81,-.06),n(new pi(.145,20,16),t,0,1.48,0).scale.set(1,1.12,1);let r=n(new _n(.035,.035,.58,10),t,0,1,.02);r.rotation.z=Math.PI/2,n(new _n(.17,.2,.72,16),t,0,.78,0),n(new _n(.3,.36,.08,16),e,0,.04,0);let a=70,o=new Float32Array(a*3),c=new Float32Array(a*3),h=new Te;h.setAttribute("position",new ze(o,3));let l=new $i(h,new _s({color:14928269,size:.02}));return l.frustumCulled=!1,l.visible=!1,Oi.add(l),i.visible=!1,Oi.add(i),{group:i,points:l,pos:o,vel:c,life:0,wobble:0,wobbleT:0,hit(){this.wobble=1,this.wobbleT=0,this.life=.55,this.points.visible=!0;let d=this.group.position;for(let u=0;u<a;u++)o.set([d.x,1.1+Math.random()*.5,d.z],u*3),c.set([(Math.random()-.5)*1.6,Math.random()*1.4,(Math.random()-.5)*1.6],u*3);h.attributes.position.needsUpdate=!0}}})();function kM(i,t){if(!ue.group.visible&&ue.life<=0)return;let[e,n]=t.f;if(ue.group.position.set(n.x,0,n.z),ue.group.rotation.y=Math.atan2(e.x-n.x,e.z-n.z),ue.wobble>0?(ue.wobbleT+=i,ue.wobble=Math.max(0,1-ue.wobbleT/.4),ue.group.rotation.x=Math.sin(ue.wobbleT*42)*.07*ue.wobble,ue.group.rotation.z=Math.cos(ue.wobbleT*37)*.05*ue.wobble):ue.group.rotation.x=ue.group.rotation.z=0,ue.life>0){ue.life-=i;for(let s=0;s<ue.pos.length;s+=3)ue.vel[s+1]-=3.2*i,ue.pos[s]+=ue.vel[s]*i,ue.pos[s+1]=Math.max(.01,ue.pos[s+1]+ue.vel[s+1]*i),ue.pos[s+2]+=ue.vel[s+2]*i;ue.points.geometry.attributes.position.needsUpdate=!0,ue.points.visible=ue.life>0}}var Hg=[{name:"B\u01B0\u1EDBc nh\u1ECF W",ok:(i,t)=>i.type===Bt.StepSmall&&t.held.has("KeyW")},{name:"\u0110\xFAp A l\xE1ch tr\xE1i",ok:i=>i.type===Bt.Dodge&&i.a===fa.Left},{name:"\u0110\xFAp D l\xE1ch ph\u1EA3i",ok:i=>i.type===Bt.Dodge&&i.a===fa.Right},{name:"\u0110\xFAp S l\xF9i s\xE2u",ok:i=>i.type===Bt.Dodge&&i.a===fa.Back},{name:"\u0110\xFAp S r\u1ED3i W ngay",ok:null}];function CM(){let i=ee,t=Object.entries(i.errors).sort((e,n)=>n[1]-e[1])[0];return{title:i.title,target:i.target,done:i.done,full:i.full,recent:i.recent,sentence:i.sentence,sub:i.sub,sentenceT:i.sentenceT,summary:i.summary,task:i.drill==="bophap"?`Vi\u1EC7c ${i.taskI+1}/5: ${Hg[i.taskI].name} (${i.taskCount}/3)`:"",topError:t?t[0]:""}}var Xo=()=>at?.paintPractice(CM());function gr(i,t=""){ee.sentence=i,ee.sub=t,ee.sentenceT=2.2,Xo()}function xr({flags:i,dat:t,sentence:e,word:n,result:s}){let r=ee;r.done++,t&&r.full++;let a=t?31:i===31?30:i;if(r.recent.push({flags:a,word:n}),t||(r.errors[e]=(r.errors[e]??0)+1),r.tech){let o=Qd(at,r.tech.id);o.tries=(o.tries??0)+1,o.full=(o.full??0)+(t?1:0),o.last=[...o.last??[],a].slice(-20),o.at=new Date().toISOString(),at.persist()}if(gr(e,t?"\u0111\u1EE7 5 \u0111i\u1EC1u ki\u1EC7n":""),r.done>=r.target){r.summary=!0,_a(),document.pointerLockElement&&document.exitPointerLock(),Xo();return}if(at.data.practice.slow&&s===$n.Landed&&!t&&(r.tech||r.drill==="tudo")){let o=rt.reel().filter(c=>c.who===0).at(-1);o&&(r.replay={t:0,until:.55},Re[1].group.visible=Re[1].trail.visible=!0,ue.group.visible=!1,rt.reelOpen(o.i,4,.95))}}function IM(i){let t=ee;t.replay.t+=i,(rt.reelStep(i,1)>=t.replay.until||t.replay.t>1.6)&&ff()}function ff(){if(ee?.replay){ee.replay=null,rt.reelClose(),Re[1].group.visible=Re[1].trail.visible=ee.feeder,ue.group.visible=ee.post;for(let i of Re)i.hist.length=0}}function sf(i,t,e){let n=i.flags;return e?[t.side===1?"Gi\u1EEF A \u0111\u1EC3 v\xE0o men ph\u1EA3i":"Gi\u1EEF D \u0111\u1EC3 v\xE0o men tr\xE1i","sai ph\xEDa"]:n&Xe.Place?n&Xe.Blade?n&Xe.Hasuji?n&Xe.KiKenTai?n&Xe.Zanshin?t?.special===1?["\u0110\u1EE3i h\u1ECD nh\xEDch r\u1ED3i \u0111\xE1nh tr\u01B0\u1EDBc, \u0111\u1EEBng \u0111\xE1nh l\xFAc h\u1ECD \u0111\u1EE9ng y\xEAn","\u0111\xE1nh s\u1EDBm"]:t?.special===4?["Gi\u1EEF S \u0111\u1EC3 v\u1EEBa l\xF9i v\u1EEBa \u0111\xE1nh","ch\u01B0a l\xF9i"]:["\u0110\u1EE7 n\u0103m \u0111i\u1EC1u ki\u1EC7n, gi\u1EEF y nh\u01B0 v\u1EADy","\u0111\u1EE7 5 \u0111i\u1EC1u ki\u1EC7n"]:["Gi\u1EEF th\u1EBF th\xEAm n\u1EEDa gi\xE2y, \u0111\u1EEBng b\u1EA5m chu\u1ED9t hay quay l\u1EA1i ngay","thi\u1EBFu zanshin"]:["Ch\xE2n ch\u01B0a v\xE0o c\xF9ng ki\u1EBFm, gi\u1EEF ph\xEDm h\u01B0\u1EDBng khi \u0111\xE1nh","ch\xE2n ch\u1EADm"]:["L\u01B0\u1EE1i ki\u1EBFm l\u1EC7ch, \u0111\u1EC3 m\u0169i ki\u1EBFm v\u1EC1 gi\u1EEFa r\u1ED3i m\u1EDBi k\xE9o","l\u1EC7ch l\u01B0\u1EE1i"]:["\u0110\u1EE9ng g\u1EA7n qu\xE1, \u0111\xE1nh t\u1EEB xa h\u01A1n \u0111\u1EC3 tr\xFAng b\u1EB1ng \u0111\u1EA7u ki\u1EBFm","g\u1EA7n qu\xE1"]:i.result===$n.Whiff?["Xa qu\xE1, ti\u1EBFn th\xEAm n\u1EEDa b\u01B0\u1EDBc r\u1ED3i \u0111\xE1nh","xa qu\xE1"]:i.result===$n.Blocked||i.result===$n.Perfect?["\u0110\xF2n b\u1ECB \u0111\u1EE1, \u0111\u1ED5i nh\u1ECBp r\u1ED3i \u0111\xE1nh l\u1EA1i","b\u1ECB \u0111\u1EE1"]:["Ch\u01B0a \u0111\xFAng ch\u1ED7, nh\u1EAFm gi\u1EEFa m\u1EE5c ti\xEAu r\u1ED3i \u0111\xE1nh","l\u1EC7ch ch\u1ED7"]}function PM(i){let t=ee,e=t.tech;if(!e){let h=(i.flags&31)===31,[l,d]=sf(i,null,!1);xr({flags:i.flags,dat:h,sentence:l,word:d,result:i.result});return}if(e.id==="kote-men"){if(i.line===2){t.pending={flags:i.flags,result:i.result,at:t.time,hitAt:t.lastHitAt??t.time},gr("Kote r\u1ED3i, men ngay");return}if(i.line===1&&t.pending){let h=(t.lastStrikeAt??t.time)-t.pending.hitAt,l=t.pending.flags&i.flags,d=(l&31)===31&&h<=.8;t.pending=null;let[u,f]=d?["\u0110\u1EE7 n\u0103m \u0111i\u1EC1u ki\u1EC7n, gi\u1EEF y nh\u01B0 v\u1EADy","\u0111\u1EE7 5 \u0111i\u1EC1u ki\u1EC7n"]:h>.8&&(l&31)===31?["Men v\xE0o mu\u1ED9n, n\u1ED1i ngay sau kote","n\u1ED1i mu\u1ED9n"]:sf({...i,flags:l},e,!1);xr({flags:l,dat:d,sentence:u,word:f,result:i.result});return}gr(`B\xE0i n\xE0y l\xE0 ${e.name}`);return}let n=e.counter<0||i.technique===e.counter+1;if(i.line!==e.line||!n){gr(`B\xE0i n\xE0y l\xE0 ${e.name}`);return}let s=e.side!==0&&i.side!==e.side,r=e.special===0||i.special===e.special,a=(i.flags&31)===31&&r&&!s,[o,c]=a?["\u0110\u1EE7 n\u0103m \u0111i\u1EC1u ki\u1EC7n, gi\u1EEF y nh\u01B0 v\u1EADy","\u0111\u1EE7 5 \u0111i\u1EC1u ki\u1EC7n"]:sf(i,e,s);xr({flags:i.flags,dat:a,sentence:o,word:c,result:i.result})}function LM(i){let t=ee;if((i.type===Bt.Strike||i.type===Bt.CounterGo)&&tn.swish(),i.type===Bt.Hit&&(tn.hit((i.b&15)===15),i.who===0&&(t.lastHitAt=t.time,t.post&&ue.hit())),(i.type===Bt.Perfect||i.type===Bt.Clash)&&tn.clash(1),i.type===Bt.Stamp&&tn.stamp(),i.type===Bt.StepSmall&&tn.step(),!(t.replay||t.summary)){if(i.who===0&&i.type===Bt.Strike){t.lastStrikeAt=t.time,t.drill==="suburi"&&xr({flags:31,dat:!0,sentence:"\u0110\u1EE7 n\u0103m \u0111i\u1EC1u ki\u1EC7n, gi\u1EEF y nh\u01B0 v\u1EADy",word:"suburi",result:$n.Whiff});return}if(t.drill==="bophap"&&i.who===0){let e=Hg[t.taskI],n=!1;if(t.taskI===4){if(i.type===Bt.Dodge&&i.a===fa.Back){t.taskStage=t.time,gr("L\xF9i r\u1ED3i, W ngay");return}n=t.taskStage!=null&&t.time-t.taskStage<=.7&&(i.type===Bt.StepSmall&&t.held.has("KeyW")||i.type===Bt.Dodge&&i.a===fa.Fwd),n&&(t.taskStage=null)}else n=e.ok(i,t);n?(t.done++,t.full++,t.taskCount++,t.taskCount>=3&&(t.taskCount=0,t.taskI=Math.min(4,t.taskI+1)),t.done>=t.target&&(t.summary=!0,_a(),document.pointerLockElement&&document.exitPointerLock()),gr(t.summary?"Xong b\u1ED9 ph\xE1p":`\u0110\u01B0\u1EE3c, ${e.name.toLowerCase()}`),Xo()):(i.type===Bt.Dodge||i.type===Bt.StepSmall)&&gr(`Vi\u1EC7c n\xE0y l\xE0 ${e.name.toLowerCase()}`);return}if(t.drill==="do"&&i.who===0){i.type===Bt.Clash||i.type===Bt.Perfect?xr({flags:31,dat:!0,sentence:"\u0110\u1EE7 n\u0103m \u0111i\u1EC1u ki\u1EC7n, gi\u1EEF y nh\u01B0 v\u1EADy",word:"\u0111\u1EE1 \u0111\u01B0\u1EE3c",result:$n.Blocked}):i.type===Bt.GuardMiss&&xr({flags:0,dat:!1,sentence:i.a===1?"\u0110\u1EE1 mu\u1ED9n, k\xE9o theo h\u01B0\u1EDBng \u0111\xF2n s\u1EDBm h\u01A1n":"\u0110\u1EE1 h\u1EE5t, \u0111\u1EE3i ki\u1EBFm h\u1ECD t\u1EDBi g\u1EA7n h\u01A1n",word:"\u0111\u1EE1 h\u1EE5t",result:$n.Whiff});return}i.type===Bt.Judge&&i.who===0&&t.drill!=="do"&&t.drill!=="bophap"&&t.drill!=="suburi"&&PM(rt.judge(0))}}function DM(i,t){let e=ee;if(e.time+=i*t,e.sentenceT>0&&(e.sentenceT-=i)<=0&&Xo(),e.pending&&e.time-e.pending.at>3&&!e.summary){let n=e.pending.flags;e.pending=null,xr({flags:n,dat:!1,sentence:"Thi\u1EBFu \u0111\xF2n men n\u1ED1i ti\u1EBFp, \u0111\xE1nh men ngay sau kote",word:"thi\u1EBFu men",result:$n.Whiff})}}function Gg(){ee=null,ue.group.visible=!1,ue.points.visible=!1,Re[1].group.visible=Re[1].trail.visible=!0,rt.feed?.(0),rt.record?.(0)}async function Vg(i={}){let t=i.technique?fl(i.technique):null,e=i.drill??null,n=e==="do"||t&&(t.counter>=0||t.special===1),s=t?t.counter>=0?{men:1,kote:2,dou:4,tsuki:6}[t.id.split("-")[0]]??0:t.special===1?1:0:0;ee={entering:!0,data:i,tech:t,drill:e,feeder:n,post:!n&&e!=="bophap",title:t?.name??pg(e),target:e==="suburi"?100:e==="bophap"?15:at.data.practice.reps||1/0,done:0,full:0,recent:[],sentence:"",sub:"",sentenceT:0,summary:!1,replay:null,pending:null,errors:{},time:0,taskI:0,taskCount:0,taskStage:null,held:new Set,lastHitAt:-9,lastStrikeAt:-9},_e=null,vt.rank=vt.rank2=at.rank.index,yn.group.visible=yn.trail.visible=!1,await De.use($e.level.plain?ii.id:i.court??at.data.settings.court??"san1"),ee&&(_r(n?"do":"danh"),ee.entering=!1,rt.feed(s),rt.record(1),t?.special===4&&rt.gap(1.2),Re[1].group.visible=Re[1].trail.visible=n,ue.group.visible=ee.post,Xo())}function pf(){if(be)for(be.demo>=0?(be.length=rt.demo(be.demo),be.t=0):(rt.start(2,0,0,1,0),be.length=0,be.t=0),rt.camera(vt.side,1.15,0,vt.fovFirst);rt.event(););}async function NM(i={}){ve=!1,Ye=!0,yn.group.visible=yn.trail.visible=!1;for(let t of Re)t.group.visible=t.trail.visible=!0,t.hist.length=0;ue.group.visible=!1,be={id:null,demo:-1,t:0,length:0,yaw:.65,pitch:.3,dist:5.4},await De.use($e.level.plain?ii.id:at.data.settings.court||"san1"),be&&be.id&&be.demo===-1&&!be.length&&pf()}function FM(i){!be||be.id===i.id||(be.id=i.id,be.demo=i.demo?rt.demos().indexOf(i.demo):-1,pf())}function UM(i){if(!(!be||be.demo<0))for(be.t+=i*.25,be.length&&be.t>=be.length&&pf();rt.event(););}function OM(i){if(!(!be||be.demo<0)){be.t=Math.max(0,Math.min(be.length,be.t+i/60)),rt.demo(be.demo);for(let t=be.t;t>0;t-=.1)rt.step(Math.min(.1,t));for(;rt.event(););}}function BM(i){let t=rt.state(),e=(t.f[0].x+t.f[1].x)/2,n=(t.f[0].z+t.f[1].z)/2,{yaw:s,pitch:r,dist:a}=be??{yaw:.65,pitch:.3,dist:5.4};xe.position.set(e+a*Math.sin(s)*Math.cos(r),1.1+a*Math.sin(r),n+a*Math.cos(s)*Math.cos(r)),xe.fov=50,xe.updateProjectionMatrix(),xe.lookAt(e,1,n)}function zM(i){let t=at.screen;if(t==="17")return BM(i);if(t==="16"){xe.position.set(0,2.3,2.9),xe.fov=50,xe.updateProjectionMatrix(),xe.lookAt(0,0,-1.2);return}let e=De.stage?.info?.may?.[0];e?(xe.position.fromArray(e.vi_tri),xe.fov=e.goc,xe.updateProjectionMatrix(),xe.lookAt(...e.nhin)):(xe.position.set(2,1.9,3.4),xe.fov=58,xe.updateProjectionMatrix(),xe.lookAt(-.35,1.05,-2.6))}var Ig=performance.now(),Pg=0;function Wg(i){requestAnimationFrame(Wg);let t=(i-Ig)/1e3,e=Math.min(.1,t);Ig=i;let n=(i-Pg)/1e3;if(!De.loading&&document.visibilityState==="visible"&&$e.tick(t),n>.5){Pg=i;for(let s of document.querySelectorAll(".quality-now"))s.textContent=$e.label();Et("#fps").hidden=!(vt.fps&&ve),Et("#fps").textContent=Math.round($e.fps)}wl(e,!0)}function wl(i,t){if(De.loading)return;Tn&&at&&at.screen!=="tran"&&at.step(i),_e&&ve&&!Ye&&rt.state().f[hs].act===ks.Seme&&(_e.style.semeSeconds+=i);let e=ve&&sn==="dongtac"?Ui.speed():ee&&ve?at.data.practice.speed:at?.screen==="17"?.25:Ln.has("cham")?+Ln.get("cham"):1;ee?.replay&&ve&&!Ye?IM(i):(!Ye||!ve)&&(Ae.reel.on?Ae.reel.step(i):Ae.review.on||(bl>0?bl-=i:rt.step(i*e))),ee&&ve&&!Ye&&DM(i,e);for(let a;a=rt.event();)ve&&AM(a);!ve&&rt.state().phase===rd.Over&&(!Tn||at?.screen==="01")&&rt.start(3,vt.rank,vt.rank2,Math.random()*1e9|0,0),ve&&!Ye&&Ae.step(i);let n=rt.state(),s=rt.pose();xe.position.fromArray(n.cam),De.hold(xe.position),xe.fov=n.fov*(xe.aspect<1.2?1.25:1),xe.updateProjectionMatrix(),xe.lookAt(...n.look),Re.forEach((a,o)=>a.update(s,o,n.f[o].act===ks.Strike&&n.f[o].actT>n.f[o].contact*.62,vt.first&&o===hs&&ve&&!Ae.reel.on&&!Ae.review.on,xe.position)),Tn&&at&&(at.screen==="03"||at.screen==="04")&&VM(i),Tn&&at&&["14","16","17","18","19","20","21"].includes(at.screen)&&zM(i),Ae.show?.frame&&Ae.show.frame(xe),ee&&kM(i,n),De.follow(n.f[0],n.f[1]);let r=ve&&sn==="dongtac";ve&&!r&&!Ae.reel.on&&!Ae.review.on&&RM(n,i),document.body.classList.toggle("show",r),document.body.classList.toggle("play",ve),document.body.classList.toggle("locked",ba()&&!yr()&&!Dt.over),t&&ls.render(i,a=>{r?Ui.draw(n,i,a):si.render(Oi,xe)}),r&&!Ye&&Ui.tick()}var HM=()=>({strikes:{men:0,kote:0,dou:0,tsuki:0,hiki:0},ippon:{men:0,kote:0,dou:0,tsuki:0,hiki:0},guardTries:0,guardOk:0,guardPerfect:0,semeSeconds:0,semeCount:0,lack:{blade:0,hasuji:0,kikentai:0,zanshin:0}});function GM(i){let t=_e.style,e=["","men","kote","kote","dou","dou","tsuki"][i.a];if(i.type===Bt.SemeOn&&t.semeCount++,i.type===Bt.Strike&&e&&t.strikes[e]++,i.type===Bt.Ippon&&e&&t.ippon[e]++,i.type===Bt.GuardUp&&t.guardTries++,i.type===Bt.Clash&&t.guardOk++,i.type===Bt.Perfect&&t.guardPerfect++,i.type===Bt.Judge){let n=rt.judge(hs);n.result===$n.Landed&&(n.flags&Xe.Blade||t.lack.blade++,n.flags&Xe.Hasuji||t.lack.hasuji++,n.flags&Xe.KiKenTai||t.lack.kikentai++,n.flags&Xe.Zanshin||t.lack.zanshin++)}}function qg(i,t=!1){if(!Tn||!at||!_e||_e.recorded||_e.mode==="xem")return;_e.recorded=!0;let e=rt.state(),n=at.data,s=[e.f[0].ippon,e.f[1].ippon],r=t?!1:s[0]>s[1]?!0:s[0]<s[1]?!1:null,a=zo(n.points.total).index,o=_e.mode==="hang"?Ho({won:r,shutout:r===!0&&s[1]===0,mine:a,opp:_e.rank}):0,c=rt.reel().map(({i:l,from:d,ready:u,began:f,to:p,...v})=>v);n.matches.unshift({at:new Date().toISOString(),mode:_e.mode,opp:{name:_e.opponent?.name??"\u0110\u1ED1i th\u1EE7",rank:_e.rank},score:s,seconds:Math.round(_e.minutes*60-Math.max(0,e.clock)),delta:o,court:_e.court,strikes:c}),n.matches=n.matches.slice(0,50),r===!0?(n.single.wins++,n.streak.current++):r===!1?(n.single.losses++,n.streak.current=0):n.single.draws++,n.streak.best=Math.max(n.streak.best,n.streak.current),_e.mode==="hang"&&(n.points.total=Math.max(0,n.points.total+o),n.points.single+=o,n.records.ippon+=s[0],r===!0&&s[1]===0&&n.records.shutouts++);let h=_e.style;for(let l of Object.keys(n.style.strikes))n.style.strikes[l]+=h.strikes[l];for(let l of Object.keys(n.style.ippon))n.style.ippon[l]+=h.ippon[l];for(let l of["guardTries","guardOk","guardPerfect","semeCount"])n.style[l]+=h[l];n.style.semeSeconds+=Math.round(h.semeSeconds);for(let l of Object.keys(n.style.lack))n.style.lack[l]+=h.lack[l];at.persist(),_e.delta=o}function VM(i){let t=at.lobbyState;yn.group.visible=!0,yn.update(at.walkerJoints(),0,!1,!1);let e=2.7,n=.62,s=Math.sin(t.camYaw),r=Math.cos(t.camYaw);xe.position.set(Math.max(-6.9,Math.min(6.9,t.x+s*e+r*n)),1.75,Math.max(-6.9,Math.min(6.9,t.z+r*e-s*n))),xe.fov=50,xe.updateProjectionMatrix(),xe.lookAt(t.x-s*2,1.35+Math.tan(t.camPitch)*2,t.z-r*2);let a=(o,c,h)=>{let l=new I(o,c,h).project(xe);return{x:Math.max(70,Math.min(innerWidth-190,(l.x*.5+.5)*innerWidth)),y:Math.max(70,Math.min(innerHeight-90,(-l.y*.5+.5)*innerHeight))}};at.screen==="04"&&at.paintDoors(a),at.screen==="03"&&at.paintNear(a)}Ns.addEventListener("mousedown",i=>{Tn&&at&&(at.screen==="03"||at.screen==="04")&&!_i&&Wo()});addEventListener("mousemove",i=>{Tn&&at&&(at.screen==="03"||at.screen==="04")&&document.pointerLockElement&&(at.lobbyState.camYaw-=i.movementX/innerHeight*1.6,at.lobbyState.camPitch=Math.max(-20*Math.PI/180,Math.min(25*Math.PI/180,at.lobbyState.camPitch+i.movementY/innerHeight)))});var WM=i=>{let t="";for(let e=0;e<i.length;e+=8192)t+=String.fromCharCode(...i.subarray(e,e+8192));return btoa(t)},qM=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0));function Lg(i){if(!at)return"Ch\u01B0a l\u01B0u \u0111\u01B0\u1EE3c";let t=at.data.moves??(at.data.moves=[]);if(t.length>=60)return"Nh\u1EADt k\xFD \u0111\xE3 \u0111\u1EE7 60 \u0111\xF2n, x\xF3a b\u1EDBt r\u1ED3i l\u01B0u";let e=rt.reelExport(i.i);if(!e)return"Ch\u01B0a l\u01B0u \u0111\u01B0\u1EE3c \u0111\xF2n n\xE0y";let{i:n,...s}=i,r={id:`don-${Date.now()}-${t.length}`,at:new Date().toISOString(),title:rt.strokeName(i.line,i.technique,i.special,i.side,i.against??0),rank:_e?.rank??vt.rank,opp:_e?.opponent?.name??"\u0110\u1ED1i th\u1EE7",...s,wasm:Ng(rf),data:WM(e)};t.unshift(r);try{localStorage.setItem("kendo-nhat-ky",JSON.stringify(at.data))}catch{return t.shift(),"M\xE1y h\u1EBFt ch\u1ED7 l\u01B0u"}return!0}function XM(i){let t=(at.data.moves??[]).find(c=>c.id===i);if(!t){at.go("16");return}ve=!1,Ye=!0,Ae.reset();let{data:e,wasm:n,...s}=t,r=n!==Ng(rf),a=null,o="";r?(a=[{...s,i:0}],o="\u0110\xF2n n\xE0y l\u01B0u t\u1EEB b\u1EA3n c\u0169 c\u1EE7a tr\u1EADn \u0111\u1EA5u n\xEAn kh\xF4ng tua l\u1EA1i \u0111\u01B0\u1EE3c."):rt.reelImport(qM(e))?a=rt.reel():(a=[{...s,i:0}],o="\u0110\xF2n n\xE0y l\u01B0u t\u1EEB b\u1EA3n c\u0169 c\u1EE7a tr\u1EADn \u0111\u1EA5u n\xEAn kh\xF4ng tua l\u1EA1i \u0111\u01B0\u1EE3c."),Ae.review.open({title:t.title,sub:`\u0110\u1ED1i th\u1EE7 ${t.opp??""}.`,seconds:vt.minutes*60,who:["B\u1EA1n","\u0110\u1ED1i th\u1EE7"],list:a,don:!0,note:o,actions:{quit:()=>{Ae.reset(),at.go("16")},again:()=>{}}}),at.screen="don";for(let c of Object.values(at.sections))c.hidden=!0}var Dg=De.screen,KM={core:rt,courts:De,quality:$e,look:ls,setLook:Sl,cameraSide:()=>vt.side,first:()=>vt.first,setFirst:df,fovFirst:()=>vt.fovFirst,setFovFirst:i=>{vt.fovFirst=Math.min(90,Math.max(65,i)),En(),uf(),vr()},flipCamera:()=>{vt.side=-vt.side,En(),vr()},backgroundDemo(){ve=!1,Ye=!0,yn.group.visible=yn.trail.visible=!1;for(let i of Re)i.group.visible=i.trail.visible=!0;rt.start(3,7,8,_i?+(Ln.get("hat")??46):11,0),rt.camera(vt.side,1.15,0,vt.fovFirst);for(let i of Re)i.hist.length=0},backgroundCourt(i){ve=!1,Ye=!0,yn.group.visible=yn.trail.visible=!1;for(let t of Re)t.group.visible=t.trail.visible=!0;rt.start(2,0,0,1,0),rt.camera(vt.side,1.15,0,vt.fovFirst);for(let t of Re)t.hist.length=0;De.use($e.level.plain?ii.id:i)},enterLobby(){ve=!1,Ye=!0;for(let i of Re)i.group.visible=i.trail.visible=!0;rt.start(2,0,0,1,0);for(let i of Re)i.hist.length=0;De.use($e.level.plain?ii.id:"sanh")},leaveLobby(){yn.group.visible=yn.trail.visible=!1,document.pointerLockElement&&document.exitPointerLock()},lobbyFrame(){},pauseLobby(){at.pauseFrom="lobby",at.go("13")},courtScreen(i){De.screen=i?{show(){},progress(){},hide(){},fail(t){Dg.fail(t)}}:Dg},matchInfo(){let i=rt.state();return{inMatch:ve,mode:ee?"tap":_e?.mode??null,score:[i.f[0].ippon,i.f[1].ippon],clock:i.clock}},resume:Bg,restart:()=>{Ae.reset(),at.go("tran",_e)},abandon(){_e?.mode==="hang"&&qg(1,!0),ve=!1,Ye=!0,Ae.reset(),_a(),at.go("05")},async enterMatch(i){let t=i.mode??"hang";_e={mode:t,rank:i.rank??at.vs.rank,rank2:i.rank2??zo(at.data.points.total).index,court:i.court??at.vs.court,opponent:i.opponent??at.vs.opponent,minutes:i.minutes??at.vs.minutes,recorded:!1,style:HM()},vt.rank=_e.rank,vt.rank2=_e.rank2,vt.minutes=_e.minutes,vt.court=_e.court,yn.group.visible=yn.trail.visible=!1,await De.use($e.level.plain?ii.id:_e.court),_r(t==="xem"?"xem":"dau")},openDon(i){XM(i)},enterRoom(i){ve=!1,Ye=!0,yn.group.visible=yn.trail.visible=!1;for(let t of Re)t.group.visible=t.trail.visible=!1;ue.group.visible=!1,rt.start(2,0,0,1,0),rt.camera(vt.side,1.15,0,vt.fovFirst);for(let t of Re)t.hist.length=0;De.use($e.level.plain?ii.id:i)},enterPractice(i){Vg(i)},enterLibrary(i){NM(i)},librarySelect(i){FM(i)},libraryScrub(i){OM(i)},libraryTick(i){UM(i)},exitPractice(){ee&&(Gg(),ve=!1,Ye=!0,_a(),document.pointerLockElement&&document.exitPointerLock())},abandonPractice(){at.go("14")},practiceInfo(){return ee?`${ee.title}, l\u01B0\u1EE3t ${ee.done}, \u0111\u1EA1t ${ee.full}`:""}};rt.start(3,7,8,11,0);rt.camera(vt.side,1.15,0,vt.fovFirst);of();De.tune($e.level.shadow,$e.level.every);ls.tune($e.level);await Sl(as.some(i=>i.id===Ln.get("kieu"))?Ln.get("kieu"):vt.look);await af();Tn?(at=new gl(KM),at.go(Ln.get("man")??"01")):Et("#menu").hidden=!1;_i?wl(.02,!0):requestAnimationFrame(Wg);Et("#device-note").hidden=!(navigator.maxTouchPoints>0&&!matchMedia("(any-pointer:fine)").matches);Ln.has("che-do")&&cf[Ln.get("che-do")]&&_r(Ln.get("che-do"));window.kendo={core:rt,courts:De,camera:xe,ui:at,start:_r,advance:wl,moves:Ui,after:Ae,celebration:Xd,quality:$e,look:ls,setLook:Sl,fps:()=>Math.round($e.fps)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
