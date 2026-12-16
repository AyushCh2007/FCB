"use strict";(()=>{var Ic=0,$o=1,Lc=2;var js=1,Dc=2,ji=3,ni=0,Ie=1,Ve=2,mi=0,Qi=1,Ko=2,jo=3,Qo=4,Nc=5;var gi=100,Uc=101,Fc=102,Oc=103,Bc=104,kc=200,zc=201,Vc=202,Gc=203,tl=204,el=205,Hc=206,Wc=207,Xc=208,qc=209,Yc=210,Zc=211,Jc=212,$c=213,Kc=214,kr=0,zr=1,Vr=2,ki=3,Gr=4,Hr=5,Wr=6,Xr=7,xa=0,jc=1,Qc=2,Mn=0,nl=1,il=2,sl=3,rl=4,al=5,ol=6,ll=7;var cl=300,_i=301,ts=302,ya=303,va=304,zi=1e3,$e=1001,Vi=1002,Ee=1003,th=1004;var Qs=1005;var ze=1006,Ma=1007;var kn=1008;var Ge=1009,hl=1010,ul=1011,es=1012,Sa=1013,cn=1014,Qe=1015,hn=1016,ba=1017,Ta=1018,xi=1020,dl=35902,fl=35899,pl=1021,ml=1022,un=1023,Nn=1026,zn=1027,wa=1028,Aa=1029,ii=1030,Ea=1031;var Ca=1033,tr=33776,er=33777,nr=33778,ir=33779,Ra=35840,Pa=35841,Ia=35842,La=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,sr=37490,Ba=37491,ka=37808,za=37809,Va=37810,Ga=37811,Ha=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,$a=37819,Ka=37820,ja=37821,Qa=36492,to=36494,eo=36495,no=36283,io=36284,rr=36285,so=36286;var vs=2300,qr=2301,Or=2302,Oo=2303,Bo=2400,ko=2401,zo=2402;var eh=3200;var ar=0,nh=1,Vn="",Re="srgb",Ms="srgb-linear",Ss="linear",ce="srgb";var Br=7680;var ih=519,sh=512,rh=513,ah=514,gl=515,oh=516,lh=517,_l=518,xl=519,ch=35044;var yl="300 es",Ke=2e3,Gi=2001;function du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hh(){let i=Hi("canvas");return i.style.display="block",i}var Kl={},Wi=null;function vl(...i){let t="THREE."+i.shift();Wi?Wi("log",t,...i):console.log(t,...i)}function uh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=uh(i);let t="THREE."+i.shift();if(Wi)Wi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=uh(i);let t="THREE."+i.shift();if(Wi)Wi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ms(...i){let t=i.join(" ");t in Kl||(Kl[t]=!0,Xt(...i))}function dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fh={[kr]:kr,[Vr]:Wr,[Gr]:Gr,[ki]:Hr,[zr]:zr,[Wr]:Vr,[Xr]:Xr,[Hr]:ki},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=1234567,gs=Math.PI/180,Xi=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ml(i,t){return(i%t+t)%t}function pu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mu(i,t,e){return i!==t?(e-i)/(t-i):0}function _s(i,t,e){return(1-e)*i+e*t}function gu(i,t,e,n){return _s(i,t,1-Math.exp(-e*n))}function _u(i,t=1){return t-Math.abs(Ml(i,t*2)-t)}function xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mu(i,t){return i+Math.random()*(t-i)}function Su(i){return i*(.5-Math.random())}function bu(i){i!==void 0&&(jl=i);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tu(i){return i*gs}function wu(i){return i*Xi}function Au(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cu(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ph(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mh(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Sn={DEG2RAD:gs,RAD2DEG:Xi,generateUUID:yi,clamp:ne,euclideanModulo:Ml,mapLinear:pu,inverseLerp:mu,lerp:_s,damp:gu,pingpong:_u,smoothstep:xu,smootherstep:yu,randInt:vu,randFloat:Mu,randFloatSpread:Su,seededRandom:bu,degToRad:Tu,radToDeg:wu,isPowerOfTwo:Au,ceilPowerOfTwo:Eu,floorPowerOfTwo:Sl,setQuaternionFromProperEuler:Cu,normalize:mh,denormalize:ph},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*M;m<0&&(u=-u,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);p=Math.sin(p*b)/A,o=Math.sin(o*b)/A,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+M*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+M*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new q,Ql=new gn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],M=s[0],m=s[3],p=s[6],b=s[1],A=s[4],v=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*M+o*b+c*R,r[3]=a*m+o*A+c*E,r[6]=a*p+o*v+c*_,r[1]=l*M+h*b+d*R,r[4]=l*m+h*A+d*E,r[7]=l*p+h*v+d*_,r[2]=u*M+f*b+g*R,r[5]=u*m+f*A+g*E,r[8]=u*p+f*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=d*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,e)),this}rotate(t){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mo=new Ht,tc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Ss:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:t,whitePoint:n,transfer:Ss,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var re=Ru();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Si,Yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=Hi("canvas")),Si.width=t.width,Si.height=t.height;let s=Si.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pu=0,qi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Iu=0,_o=new q,Oe=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$e,s=$e,r=ze,a=kn,o=un,c=Ge,l=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=yi(),this.name="",this.source=new qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case $e:t.x=t.x<0?0:1;break;case Vi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case $e:t.y=t.y<0?0:1;break;case Vi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=cl;Oe.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,v=(f+1)/2,R=(p+1)/2,E=(h+u)/4,_=(d+M)/4,S=(g+m)/4;return A>v&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=_/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-M)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bs=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,M,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,g,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),a=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,M=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-M*l,e[9]=-o*c,e[2]=M-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,M=l*d;e[0]=u+M*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,M=l*d;e[0]=u-M*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,M=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+M,e[1]=c*d,e[5]=M*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=M-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lu,t,Du)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Wn.crossVectors(n,He),Wn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Wn.crossVectors(n,He)),Wn.normalize(),pr.crossVectors(He,Wn),s[0]=Wn.x,s[4]=pr.x,s[8]=He.x,s[1]=Wn.y,s[5]=pr.y,s[9]=He.y,s[2]=Wn.z,s[6]=pr.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],b=n[3],A=n[7],v=n[11],R=n[15],E=s[0],_=s[4],S=s[8],W=s[12],O=s[1],V=s[5],H=s[9],ot=s[13],N=s[2],nt=s[6],at=s[10],X=s[14],Y=s[3],j=s[7],st=s[11],et=s[15];return r[0]=a*E+o*O+c*N+l*Y,r[4]=a*_+o*V+c*nt+l*j,r[8]=a*S+o*H+c*at+l*st,r[12]=a*W+o*ot+c*X+l*et,r[1]=h*E+d*O+u*N+f*Y,r[5]=h*_+d*V+u*nt+f*j,r[9]=h*S+d*H+u*at+f*st,r[13]=h*W+d*ot+u*X+f*et,r[2]=g*E+M*O+m*N+p*Y,r[6]=g*_+M*V+m*nt+p*j,r[10]=g*S+M*H+m*at+p*st,r[14]=g*W+M*ot+m*X+p*et,r[3]=b*E+A*O+v*N+R*Y,r[7]=b*_+A*V+v*nt+R*j,r[11]=b*S+A*H+v*at+R*st,r[15]=b*W+A*ot+v*X+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],M=t[7],m=t[11],p=t[15],b=c*f-l*u,A=o*f-l*d,v=o*u-c*d,R=a*f-l*h,E=a*u-c*h,_=a*d-o*h;return e*(M*b-m*A+p*v)-n*(g*b-m*R+p*E)+s*(g*A-M*R+p*_)-r*(g*v-M*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],M=t[13],m=t[14],p=t[15],b=e*o-n*a,A=e*c-s*a,v=e*l-r*a,R=n*c-s*o,E=n*l-r*o,_=s*l-r*c,S=h*M-d*g,W=h*m-u*g,O=h*p-f*g,V=d*m-u*M,H=d*p-f*M,ot=u*p-f*m,N=b*ot-A*H+v*V+R*O-E*W+_*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/N;return t[0]=(o*ot-c*H+l*V)*nt,t[1]=(s*H-n*ot-r*V)*nt,t[2]=(M*_-m*E+p*R)*nt,t[3]=(u*E-d*_-f*R)*nt,t[4]=(c*O-a*ot-l*W)*nt,t[5]=(e*ot-s*O+r*W)*nt,t[6]=(m*v-g*_-p*A)*nt,t[7]=(h*_-u*v+f*A)*nt,t[8]=(a*H-o*O+l*S)*nt,t[9]=(n*O-e*H-r*S)*nt,t[10]=(g*E-M*v+p*b)*nt,t[11]=(d*v-h*E-f*b)*nt,t[12]=(o*W-a*V-c*S)*nt,t[13]=(e*V-n*W+s*S)*nt,t[14]=(M*A-g*R-m*b)*nt,t[15]=(h*R-d*A+u*b)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,M=a*h,m=a*d,p=o*d,b=c*l,A=c*h,v=c*d,R=n.x,E=n.y,_=n.z;return s[0]=(1-(M+p))*R,s[1]=(f+v)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+A)*_,s[9]=(m-b)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bi.set(s[0],s[1],s[2]).length(),o=bi.set(s[4],s[5],s[6]).length(),c=bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let l=1/a,h=1/o,d=1/c;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ke,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===Ke)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Gi)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===Ke)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Gi)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bi=new q,en=new ue,Lu=new q(0,0,0),Du=new q(1,1,1),Wn=new q,pr=new q,He=new q,nc=new ue,ic=new gn,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nu=0,sc=new q,Ti=new gn,En=new ue,mr=new q,ls=new q,Uu=new q,Fu=new gn,rc=new q(1,0,0),ac=new q(0,1,0),oc=new q(0,0,1),lc={type:"added"},Ou={type:"removed"},wi={type:"childadded",child:null},xo={type:"childremoved",child:null},Pe=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new _n,n=new gn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ht}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(oc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ls,mr,this.up):En.lookAt(mr,ls,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(En),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),wi.child=t,this.dispatchEvent(wi),wi.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new q(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bu={type:"move"},Yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Ml(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yo(a,r,t+1/3),this.g=yo(a,r,t),this.b=yo(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return re.workingToColorSpace(Ue.copy(this),t),Math.round(ne(Ue.r*255,0,255))*65536+Math.round(ne(Ue.g*255,0,255))*256+Math.round(ne(Ue.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Re){re.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(gr);let n=_s(Xn.h,gr.h,e),s=_s(Xn.s,gr.s,e),r=_s(Xn.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new $t;$t.NAMES=gh;var ui=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},nn=new q,Cn=new q,vo=new q,Rn=new q,Ai=new q,Ei=new q,cc=new q,Mo=new q,So=new q,bo=new q,To=new me,wo=new me,Ao=new me,Jn=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),Cn.subVectors(n,e),vo.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(Cn),c=nn.dot(vo),l=Cn.dot(Cn),h=Cn.dot(vo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(a,Rn.y),c.addScaledVector(o,Rn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return To.setScalar(0),wo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(Ao,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),Cn.subVectors(t,e),nn.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),nn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ei.subVectors(r,n),Mo.subVectors(t,n);let c=Ai.dot(Mo),l=Ei.dot(Mo);if(c<=0&&l<=0)return e.copy(n);So.subVectors(t,s);let h=Ai.dot(So),d=Ei.dot(So);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ai,a);bo.subVectors(t,r);let f=Ai.dot(bo),g=Ei.dot(bo);if(g>=0&&f<=g)return e.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ei,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return cc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(cc,o);let p=1/(m+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},je=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),xr.subVectors(this.max,cs),Ci.subVectors(t.a,cs),Ri.subVectors(t.b,cs),Pi.subVectors(t.c,cs),qn.subVectors(Ri,Ci),Yn.subVectors(Pi,Ri),oi.subVectors(Ci,Pi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-oi.z,oi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,oi.z,0,-oi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-oi.y,oi.x,0];return!Eo(e,Ci,Ri,Pi,xr)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,Ci,Ri,Pi,xr))?!1:(yr.crossVectors(qn,Yn),e=[yr.x,yr.y,yr.z],Eo(e,Ci,Ri,Pi,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new q,new q,new q,new q,new q,new q,new q,new q],sn=new q,_r=new je,Ci=new q,Ri=new q,Pi=new q,qn=new q,Yn=new q,oi=new q,cs=new q,xr=new q,yr=new q,li=new q;function Eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ve=new q,vr=new xt,ku=0,an=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ph(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mh(t,this.array)}};var ws=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},zu=new je,hs=new q,Co=new q,$n=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Co)),this.expandByPoint(hs.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vu=0,Je=new ue,Ro=new Pe,Ii=new q,We=new je,us=new je,we=new q,on=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?As:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(We.min,us.min),We.expandByPoint(we),we.addVectors(We.max,us.max),We.expandByPoint(we)):(We.expandByPoint(us.min),We.expandByPoint(us.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)we.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),we.add(Ii)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new q,c[W]=new q;let h=new q,d=new q,u=new q,f=new xt,g=new xt,M=new xt,m=new q,p=new q;function b(W,O,V){l[W]=l[O]=l[V]=1,h.fromBufferAttribute(n,W),d.fromBufferAttribute(n,O),u.fromBufferAttribute(n,V),f.fromBufferAttribute(r,W),g.fromBufferAttribute(r,O),M.fromBufferAttribute(r,V),d.sub(h),u.sub(h),g.sub(f),M.sub(f);let H=1/(g.x*M.y-M.x*g.y);isFinite(H)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(H),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(H),o[W].add(m),o[O].add(m),o[V].add(m),c[W].add(p),c[O].add(p),c[V].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let W=0,O=A.length;W<O;++W){let V=A[W],H=V.start,ot=V.count;for(let N=H,nt=H+ot;N<nt;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new q,R=new q,E=new q,_=new q;function S(W){E.fromBufferAttribute(s,W),_.copy(E);let O=o[W];v.copy(O),v.sub(E.multiplyScalar(E.dot(O))).normalize(),R.crossVectors(_,O);let H=R.dot(c[W])<0?-1:1;a.setXYZW(W,v.x,v.y,v.z,H)}for(let W=0,O=n.count;W<O;++W)l[W]&&S(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,d=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new an(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Po=new q,Gu=new q,Hu=new Ht,rn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Po.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Po),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hu.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wu=0,Un=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Qi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new q,Io=new q,Mr=new q,Sr=new q,$r=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=Sr.dot(this.direction),c=-Sr.dot(Mr),l=Sr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Io).addScaledVector(Mr,u),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,p=n.x-a.x,b=n.y-a.y,A=n.z-a.z,v=Math.abs(c),R=Math.abs(l),E=Math.abs(h),_,S,W,O,V,H,ot,N,nt,at,X,Y;if(v>=R&&v>=E?(W=c,H=d,nt=g,Y=p,c>=0?(_=l,S=h,O=u,V=f,ot=M,N=m,at=b,X=A):(_=h,S=l,O=f,V=u,ot=m,N=M,at=A,X=b)):R>=E?(W=l,H=u,nt=M,Y=b,l>=0?(_=h,S=c,O=f,V=d,ot=m,N=g,at=A,X=p):(_=c,S=h,O=d,V=f,ot=g,N=m,at=p,X=A)):(W=h,H=f,nt=m,Y=A,h>=0?(_=c,S=l,O=d,V=u,ot=g,N=M,at=p,X=b):(_=l,S=c,O=u,V=d,ot=M,N=g,at=b,X=p)),W===0)return null;let j=_/W,st=S/W,et=1/W,Mt=O-j*H,Ut=V-st*H,it=ot-j*nt,bt=N-st*nt,Et=at-j*Y,J=X-st*Y,L=Et*bt-J*it,P=Mt*J-Ut*Et,C=it*Ut-bt*Mt;if(s){if(L<0||P<0||C<0)return null}else if((L<0||P<0||C<0)&&(L>0||P>0||C>0))return null;let F=L+P+C;if(F===0)return null;let ct=et*(L*H+P*nt+C*Y);return(F>0?ct<0:ct>0)?null:this.at(ct/F,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hc=new ue,ci=new $r,br=new $n,uc=new q,Tr=new q,wr=new q,Ar=new q,Lo=new q,Er=new q,dc=new q,Cr=new q,ge=class extends Pe{constructor(t=new on,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Lo.fromBufferAttribute(d,t),a?Er.addScaledVector(Lo,h):Er.addScaledVector(Lo.sub(e),h))}e.add(Er)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(br.containsPoint(ci.origin)===!1&&(ci.intersectSphere(br,uc)===null||ci.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),ci.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,R=A;v<R;v+=3){let E=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=Rr(this,p,t,n,l,h,d,E,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let b=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);s=Rr(this,a,t,n,l,h,d,b,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,R=A;v<R;v+=3){let E=v,_=v+1,S=v+2;s=Rr(this,p,t,n,l,h,d,E,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let b=m,A=m+1,v=m+2;s=Rr(this,a,t,n,l,h,d,b,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xu(i,t,e,n,s,r,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ni,o),c===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cr);return l<e.near||l>e.far?null:{distance:l,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Tr),i.getVertexPosition(c,wr),i.getVertexPosition(l,Ar);let h=Xu(i,t,e,n,Tr,wr,Ar,dc);if(h){let d=new q;Jn.getBarycoord(dc,Tr,wr,Ar,d),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,c,l,d,new xt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,c,l,d,new xt)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,c,l,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new q,materialIndex:0};Jn.getNormal(Tr,wr,Ar,u.normal),h.face=u,h.barycoord=d}return h}var Es=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ee,h=Ee,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Li=new ue,fc=new ue,Pr=[],pc=new je,qu=new ue,ds=new ge,fs=new $n,Rs=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),pc.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(pc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),fs.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),t.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Li),fc.multiplyMatrices(n,Li),ds.matrixWorld=fc,ds.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){let c=Pr[a];c.instanceId=r,c.object=this,e.push(c)}Pr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,wa,Qe));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hi=new $n,Yu=new xt(.5,.5),Ir=new q,Kn=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],M=r[9],m=r[10],p=r[11],b=r[12],A=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-b).normalize(),s[1].setComponents(l+a,f+h,p+g,R+b).normalize(),s[2].setComponents(l+o,f+d,p+M,R+A).normalize(),s[3].setComponents(l-o,f-d,p-M,R-A).normalize(),n)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,f-u,p-m,R-v).normalize();else if(s[4].setComponents(l-c,f-u,p-m,R-v).normalize(),e===Ke)s[5].setComponents(l+c,f+u,p+m,R+v).normalize();else if(e===Gi)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=Yu.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new ue,Kr=class i{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kn),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ps=class extends Oe{constructor(t=[],e=_i,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends Oe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Oe{constructor(t,e,n=cn,s,r,a,o=Ee,c=Ee,l,h=Nn,d=1){if(h!==Nn&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ls=class extends Fn{constructor(t,e=cn,n=_i,s,r,a=Ee,o=Ee,c,l=Nn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ds=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function g(M,m,p,b,A,v,R,E,_,S,W){let O=v/_,V=R/S,H=v/2,ot=R/2,N=E/2,nt=_+1,at=S+1,X=0,Y=0,j=new q;for(let st=0;st<at;st++){let et=st*V-ot;for(let Mt=0;Mt<nt;Mt++){let Ut=Mt*O-H;j[M]=Ut*b,j[m]=et*A,j[p]=N,l.push(j.x,j.y,j.z),j[M]=0,j[m]=0,j[p]=E>0?1:-1,h.push(j.x,j.y,j.z),d.push(Mt/_),d.push(1-st/S),X+=1}}for(let st=0;st<S;st++)for(let et=0;et<_;et++){let Mt=u+et+nt*st,Ut=u+et+nt*(st+1),it=u+(et+1)+nt*(st+1),bt=u+(et+1)+nt*st;c.push(Mt,Ut,bt),c.push(Ut,it,bt),Y+=6}o.addGroup(f,Y,W),f+=Y,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xt:new q);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,c=new ue;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zi=class extends qe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jr=class extends Zi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var gc=new q,_c=new q,Do=new Tl,No=new Tl,Uo=new Tl,Qr=class extends qe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(_c.subVectors(s[0],s[1]).add(s[0]),l=_c);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Do.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,M,m),No.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,M,m),Uo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),No.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Uo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Do.calc(c),No.calc(c),Uo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Zu(i,t){let e=1-i;return e*e*t}function Ju(i,t){return 2*(1-i)*i*t}function $u(i,t){return i*i*t}function xs(i,t,e,n){return Zu(i,t)+Ju(i,e)+$u(i,n)}function Ku(i,t){let e=1-i;return e*e*e*t}function ju(i,t){let e=1-i;return 3*e*e*i*t}function Qu(i,t){return 3*(1-i)*i*i*t}function td(i,t){return i*i*i*t}function ys(i,t,e,n,s){return Ku(i,t)+ju(i,e)+Qu(i,n)+td(i,s)}var Ns=class extends qe{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends qe{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y),ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends qe{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends qe{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends qe{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends qe{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y),xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(xc(o,c.x,l.x,h.x,d.x),xc(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:jr,CatmullRomCurve3:Qr,CubicBezierCurve:Ns,CubicBezierCurve3:ta,EllipseCurve:Zi,LineCurve:Us,LineCurve3:ea,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:na,SplineCurve:Os}),ia=class extends qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yn=class extends ia{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Us(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fs(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ns(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Zi(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bs=class extends yn{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yn().fromJSON(s))}return this}};function ed(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_h(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ad(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,d=c;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ks(r,a,e,o,c,l,0),a}function _h(i,t,e,n,s){let r;if(s===_d(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yc(a/n|0,i[a],i[a+1],r);return r&&Ji(r,r.next)&&(Vs(r),r=r.next),r}function di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ji(e,e.next)||xe(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ud(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?id(i,n,s,r):nd(i)){t.push(c.i,i.i,l.i),Vs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=sd(di(i),t),ks(i,t,e,n,s,r,2)):a===2&&rd(i,t,e,n,s,r):ks(di(i),t,e,n,s,r,1);break}}}function nd(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ps(s,o,r,c,a,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function id(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),M=Math.max(o,c,l),m=Math.max(h,d,u),p=Go(f,g,t,e,n),b=Go(M,m,t,e,n),A=i.prevZ,v=i.nextZ;for(;A&&A.z>=p&&v&&v.z<=b;){if(A.x>=f&&A.x<=M&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ps(o,h,c,d,l,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=f&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ps(o,h,c,d,l,u,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=M&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ps(o,h,c,d,l,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ps(o,h,c,d,l,u,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ji(n,s)&&yh(n,e,e.next,s)&&zs(n,s)&&zs(s,n)&&(t.push(n.i,e.i,s.i),Vs(e),Vs(e.next),e=i=s),e=e.next}while(e!==i);return di(e)}function rd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pd(a,o)){let c=vh(a,o);a=di(a,a.next),c=di(c,c.next),ks(a,t,e,n,s,r,0),ks(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ad(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=_h(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(fd(l))}s.sort(od);for(let r=0;r<s.length;r++)e=ld(s[r],e);return e}function od(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ld(i,t){let e=cd(i,t);if(!e)return t;let n=vh(e,i);return di(n,n.next),di(e,e.next)}function cd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ji(i,e))return e;do{if(Ji(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&xh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);zs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&hd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function hd(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function ud(i,t,e,n){let s=i;do s.z===0&&(s.z=Go(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dd(s)}function dd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Go(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ps(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xh(i,t,e,n,s,r,a,o)}function pd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!md(i,t)&&(zs(i,t)&&zs(t,i)&&gd(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Ji(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ji(i,t){return i.x===t.x&&i.y===t.y}function yh(i,t,e,n){let s=Dr(xe(i,t,e)),r=Dr(xe(i,t,n)),a=Dr(xe(e,n,i)),o=Dr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Lr(i,e,t)||r===0&&Lr(i,n,t)||a===0&&Lr(e,i,n)||o===0&&Lr(e,t,n))}function Lr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Dr(i){return i>0?1:i<0?-1:0}function md(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function gd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vh(i,t){let e=Ho(i.i,i.x,i.y),n=Ho(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yc(i,t,e,n){let s=Ho(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ho(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _d(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wo=class{static triangulate(t,e,n=2){return ed(t,e,n)}},pn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vc(t),Mc(n,t);let a=t.length;e.forEach(vc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Mc(n,e[c]);let o=Wo.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function vc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gs=class i extends on{constructor(t=new Bs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:xd,A,v=!1,R,E,_,S;if(p){A=p.getSpacedPoints(h),v=!0,u=!1;let T=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,T),E=new q,_=new q,S=new q}u||(m=0,f=0,g=0,M=0);let W=o.extractPoints(l),O=W.shape,V=W.holes;if(!pn.isClockWise(O)){O=O.reverse();for(let T=0,G=V.length;T<G;T++){let I=V[T];pn.isClockWise(I)&&(V[T]=I.reverse())}}function ot(T){let I=10000000000000001e-36,K=T[0];for(let Z=1;Z<=T.length;Z++){let ht=Z%T.length,ut=T[ht],B=ut.x-K.x,z=ut.y-K.y,_t=B*B+z*z,U=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(K.x),Math.abs(K.y)),Kt=I*U*U;if(_t<=Kt){T.splice(ht,1),Z--;continue}K=ut}}ot(O),V.forEach(ot);let N=V.length,nt=O;for(let T=0;T<N;T++){let G=V[T];O=O.concat(G)}function at(T,G,I){return G||Yt("ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(G,I)}let X=O.length;function Y(T,G,I){let K,Z,ht,ut=T.x-G.x,B=T.y-G.y,z=I.x-T.x,_t=I.y-T.y,U=ut*ut+B*B,Kt=ut*_t-B*z;if(Math.abs(Kt)>Number.EPSILON){let Jt=Math.sqrt(U),ee=Math.sqrt(z*z+_t*_t),yt=G.x-B/Jt,oe=G.y+ut/Jt,Vt=I.x-_t/ee,qt=I.y+z/ee,w=((Vt-yt)*_t-(qt-oe)*z)/(ut*_t-B*z);K=yt+ut*w-T.x,Z=oe+B*w-T.y;let x=K*K+Z*Z;if(x<=2)return new xt(K,Z);ht=Math.sqrt(x/2)}else{let Jt=!1;ut>Number.EPSILON?z>Number.EPSILON&&(Jt=!0):ut<-Number.EPSILON?z<-Number.EPSILON&&(Jt=!0):Math.sign(B)===Math.sign(_t)&&(Jt=!0),Jt?(K=-B,Z=ut,ht=Math.sqrt(U)):(K=ut,Z=B,ht=Math.sqrt(U/2))}return new xt(K/ht,Z/ht)}let j=[];for(let T=0,G=nt.length,I=G-1,K=T+1;T<G;T++,I++,K++)I===G&&(I=0),K===G&&(K=0),j[T]=Y(nt[T],nt[I],nt[K]);let st=[],et,Mt=j.concat();for(let T=0,G=N;T<G;T++){let I=V[T];et=[];for(let K=0,Z=I.length,ht=Z-1,ut=K+1;K<Z;K++,ht++,ut++)ht===Z&&(ht=0),ut===Z&&(ut=0),et[K]=Y(I[K],I[ht],I[ut]);st.push(et),Mt=Mt.concat(et)}let Ut;if(m===0)Ut=pn.triangulateShape(nt,V);else{let T=[],G=[];for(let I=0;I<m;I++){let K=I/m,Z=f*Math.cos(K*Math.PI/2),ht=g*Math.sin(K*Math.PI/2)+M;for(let ut=0,B=nt.length;ut<B;ut++){let z=at(nt[ut],j[ut],ht);P(z.x,z.y,-Z),K===0&&T.push(z)}for(let ut=0,B=N;ut<B;ut++){let z=V[ut];et=st[ut];let _t=[];for(let U=0,Kt=z.length;U<Kt;U++){let Jt=at(z[U],et[U],ht);P(Jt.x,Jt.y,-Z),K===0&&_t.push(Jt)}K===0&&G.push(_t)}}Ut=pn.triangulateShape(T,G)}let it=Ut.length,bt=g+M;for(let T=0;T<X;T++){let G=u?at(O[T],Mt[T],bt):O[T];v?(_.copy(R.normals[0]).multiplyScalar(G.x),E.copy(R.binormals[0]).multiplyScalar(G.y),S.copy(A[0]).add(_).add(E),P(S.x,S.y,S.z)):P(G.x,G.y,0)}for(let T=1;T<=h;T++)for(let G=0;G<X;G++){let I=u?at(O[G],Mt[G],bt):O[G];v?(_.copy(R.normals[T]).multiplyScalar(I.x),E.copy(R.binormals[T]).multiplyScalar(I.y),S.copy(A[T]).add(_).add(E),P(S.x,S.y,S.z)):P(I.x,I.y,d/h*T)}for(let T=m-1;T>=0;T--){let G=T/m,I=f*Math.cos(G*Math.PI/2),K=g*Math.sin(G*Math.PI/2)+M;for(let Z=0,ht=nt.length;Z<ht;Z++){let ut=at(nt[Z],j[Z],K);P(ut.x,ut.y,d+I)}for(let Z=0,ht=V.length;Z<ht;Z++){let ut=V[Z];et=st[Z];for(let B=0,z=ut.length;B<z;B++){let _t=at(ut[B],et[B],K);v?P(_t.x,_t.y+A[h-1].y,A[h-1].x+I):P(_t.x,_t.y,d+I)}}}Et(),J();function Et(){let T=s.length/3;if(u){let G=0,I=X*G;for(let K=0;K<it;K++){let Z=Ut[K];C(Z[2]+I,Z[1]+I,Z[0]+I)}G=h+m*2,I=X*G;for(let K=0;K<it;K++){let Z=Ut[K];C(Z[0]+I,Z[1]+I,Z[2]+I)}}else{for(let G=0;G<it;G++){let I=Ut[G];C(I[2],I[1],I[0])}for(let G=0;G<it;G++){let I=Ut[G];C(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(T,s.length/3-T,0)}function J(){let T=s.length/3,G=0;L(nt,G),G+=nt.length;for(let I=0,K=V.length;I<K;I++){let Z=V[I];L(Z,G),G+=Z.length}n.addGroup(T,s.length/3-T,1)}function L(T,G){let I=T.length;for(;--I>=0;){let K=I,Z=I-1;Z<0&&(Z=T.length-1);for(let ht=0,ut=h+m*2;ht<ut;ht++){let B=X*ht,z=X*(ht+1),_t=G+K+B,U=G+Z+B,Kt=G+Z+z,Jt=G+K+z;F(_t,U,Kt,Jt)}}}function P(T,G,I){c.push(T),c.push(G),c.push(I)}function C(T,G,I){ct(T),ct(G),ct(I);let K=s.length/3,Z=b.generateTopUV(n,s,K-3,K-2,K-1);ft(Z[0]),ft(Z[1]),ft(Z[2])}function F(T,G,I,K){ct(T),ct(G),ct(K),ct(G),ct(I),ct(K);let Z=s.length/3,ht=b.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);ft(ht[0]),ft(ht[1]),ft(ht[3]),ft(ht[1]),ft(ht[2]),ft(ht[3])}function ct(T){s.push(c[T*3+0]),s.push(c[T*3+1]),s.push(c[T*3+2])}function ft(T){r.push(T.x),r.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vo[s.type]().fromJSON(s)),new i(n,t.options)}},xd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,c),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],M=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new xt(a,1-c),new xt(l,1-d),new xt(u,1-g),new xt(M,1-p)]:[new xt(o,1-c),new xt(h,1-d),new xt(f,1-g),new xt(m,1-p)]}};function yd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let A=0;A<l;A++){let v=A*d-r;g.push(v,-b,0),M.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let A=b+l*p,v=b+l*(p+1),R=b+1+l*(p+1),E=b+1+l*p;f.push(A,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sc(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Mh={clone:vi,merge:Be},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sa=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},On=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ar,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hs=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ar,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ra=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Di(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oa=class extends Qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bo,endingEnd:Bo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ko:r=t,o=2*e-n;break;case zo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ko:a=t,c=2*n-e;break;case zo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,p=-u*m+2*u*M-u*g,b=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*g+1,A=(-1-f)*m+(1.5+f)*M+.5*g,v=f*m-f*M;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+b*a[l+R]+A*a[c+R]+v*a[d+R];return r}},la=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},ca=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ha=class extends Qn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),M=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[l+g],m=a[c+g],p=f*u+g*2,b=d[p],A=d[p+1],v=t*u+g*2,R=h[v],E=h[v+1],_=Td(n,e,b,R,s);r[g]=Sh(_,M,A,E,m)}return r}};function Sh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Td(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=bd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Nr(t.settings)&&(n.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case qr:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break;case Oo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Nr(this.settings)&&(bc(this.settings.inTangents,t),bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Nr(this.settings)&&(Tc(this.settings.inTangents,t),Tc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Yt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&fu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let M=e[d+g];if(M!==e[u+g]||M!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=qr;var ti=class extends Ye{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=vs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="color";var da=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="number";var fa=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ws=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Ye{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=vs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="vector";var Bi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(wc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!wc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ma=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bh=new ma,Bn=class{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln={},Xo=class extends Error{constructor(t,e){super(t),this.response=e}},Xs=class extends Bn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ln[t]!==void 0){Ln[t].push({onLoad:e,onProgress:n,onError:s});return}Ln[t]=[],Ln[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ln[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,M=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:A,value:v})=>{if(A)p.close();else{M+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let E=0,_=h.length;E<_;E++){let S=h[E];S.onProgress&&S.onProgress(R)}p.enqueue(v),b()}},A=>{p.error(A)})}}});return new Response(m)}else throw new Xo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Bi.add(`file:${t}`,l);let h=Ln[t];delete Ln[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ln[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ln[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ni=new WeakMap,ga=class extends Bn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Bi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ni.get(a);d===void 0&&(d=[],Ni.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Hi("img");function c(){h(),e&&e(this);let d=Ni.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ni.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Bi.remove(`image:${t}`);let u=Ni.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Ni.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var qs=class extends Bn{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,a=new ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ys=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fo=new ue,Ac=new q,Ec=new q,Zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Gi||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ur=new q,Fr=new gn,dn=new q,Js=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ur,Fr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ur,Fr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zn=new q,Cc=new xt,Rc=new xt,Fe=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Rc),e.subVectors(Rc,Cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qo=class extends Zs{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ks=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yo=class extends Zs{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Yo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ui=-90,Fi=1,$i=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Ui,Fi,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Ui,Fi,t,e);r.layers=this.layers,this.add(r);let a=new Fe(Ui,Fi,t,e);a.layers=this.layers,this.add(a);let o=new Fe(Ui,Fi,t,e);o.layers=this.layers,this.add(o);let c=new Fe(Ui,Fi,t,e);c.layers=this.layers,this.add(c);let l=new Fe(Ui,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Al="\\[\\]\\.:\\/",wd=new RegExp("["+Al+"]","g"),El="[^"+Al+"]",Ad="[^"+Al.replace("\\.","")+"]",Ed=/((?:WC+[\/:])*)/.source.replace("WC",El),Cd=/(WCOD+)?/.source.replace("WCOD",Ad),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),Id=new RegExp("^"+Ed+Cd+Rd+Pd+"$"),Ld=["material","materials","bones","map"],Zo=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(t){let e=Id.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Zo;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E0=new Float32Array(1);var Jo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Pc=new xt,Ki=class{constructor(t=new xt(1/0,1/0),e=new xt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var ln=class{constructor(){this.type="ShapePath",this.color=new $t,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new yn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(c,l){let h=!1,d=l.length;for(let u=0,f=d-1;u<d;f=u++){let g=l[u],M=l[f];g.y>c.y!=M.y>c.y&&c.x<(M.x-g.x)*(c.y-g.y)/(M.y-g.y)+g.x&&(h=!h)}return h}function e(c,l){let h=l.getCenter(new xt);if(t(h,c))return h;let d=h.y,u=[],f=c.length;for(let g=0;g<f;g++){let M=c[g],m=c[(g+1)%f];if(M.y>d!=m.y>d){let p=M.x+(d-M.y)*(m.x-M.x)/(m.y-M.y);u.push(p)}}return u.length>1&&(u.sort((g,M)=>g-M),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Xt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),r=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let h=pn.area(l);if(h===0)continue;let d=new Ki;for(let u=0;u<l.length;u++)d.expandByPoint(l[u]);r.push({subPath:c,points:l,boundingBox:d,interiorPoint:e(l,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<r.length;c++){let l=r[c],h=0;for(let d=c-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(l.boundingBox)&&t(l.interiorPoint,u.points)){l.container=u.exclude?u.container:u,h=u.winding,l.winding+=h;break}}s(l.winding)===s(h)&&(l.exclude=!0)}for(let c of r)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let c of r){if(c.exclude||c.role!=="outer")continue;let l=new Bs;l.curves=c.subPath.curves,a.push(l),o.set(c,l)}for(let c of r){if(c.exclude||c.role!=="hole")continue;let l=o.get(c.container);if(!l)continue;let h=new yn;h.curves=c.subPath.curves,l.holes.push(h)}return a}};function Cl(i,t,e,n){let s=Dd(n);switch(e){case pl:return i*t;case wa:return i*t/s.components*s.byteLength;case Aa:return i*t/s.components*s.byteLength;case ii:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case ml:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ca:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case sr:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rr:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dd(i){switch(i){case Ge:case hl:return{byteLength:1,components:1};case es:case ul:case hn:return{byteLength:2,components:1};case ba:case Ta:return{byteLength:2,components:4};case cn:case Sa:case Qe:return{byteLength:4,components:1};case dl:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ud(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let M=d[f];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Nf=`uniform sampler2D dfgLUT;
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
}`,Uf=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$f=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform float backgroundBlurriness;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:kd,alphatest_fragment:zd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Hd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tf,color_fragment:ef,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:af,defaultnormal_vertex:of,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Cf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:vf,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Tf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Af,lights_pars_begin:Ef,lights_toon_fragment:Rf,lights_toon_pars_fragment:Pf,lights_phong_fragment:If,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Uf,lights_fragment_maps:Ff,lights_fragment_end:Of,lightprobes_pars_fragment:Bf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:Jf,morphcolor_vertex:$f,morphnormal_vertex:Kf,morphtarget_pars_vertex:jf,morphtarget_vertex:Qf,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:vp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:Tp,skinnormal_vertex:wp,specularmap_fragment:Ap,specularmap_pars_fragment:Ep,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Ip,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Np,worldpos_vertex:Up,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:kp,cube_vert:zp,cube_frag:Vp,depth_vert:Gp,depth_frag:Hp,distance_vert:Wp,distance_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:$p,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},Nt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Tn={basic:{uniforms:Be([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Be([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Be([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Be([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Be([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Be([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Be([Nt.points,Nt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Be([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Be([Nt.common,Nt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Be([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Be([Nt.sprite,Nt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Be([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Be([Nt.lights,Nt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Tn.physical={uniforms:Be([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ro={r:0,b:0,g:0},gm=new ue,qh=new Ht;qh.set(-1,0,0,0,1,0,0,0,1);function _m(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let v=b.backgroundBlurriness>0;A=t.get(A,v)}return A}function g(b){let A=!1,v=f(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,A){let v=f(A);v&&v.isCubeTexture?(l===void 0&&(l=new ge(new jn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:vi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qh),l.material.toneMapped=re.getTransfer(v.colorSpace)!==ce,(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new fi(2,2),new vn({name:"BackgroundMaterial",uniforms:vi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=re.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,A){b.getRGB(ro,wl(i)),e.buffers.color.setClear(ro.r,ro.g,ro.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:M,dispose:p}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(V,H,ot,N,nt){let at=!1,X=d(V,N,ot,H);r!==X&&(r=X,l(r.object)),at=f(V,N,ot,nt),at&&g(V,N,ot,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,v(V,H,ot,N),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function l(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function d(V,H,ot,N){let nt=N.wireframe===!0,at=n[H.id];at===void 0&&(at={},n[H.id]=at);let X=V.isInstancedMesh===!0?V.id:0,Y=at[X];Y===void 0&&(Y={},at[X]=Y);let j=Y[ot.id];j===void 0&&(j={},Y[ot.id]=j);let st=j[nt];return st===void 0&&(st=u(c()),j[nt]=st),st}function u(V){let H=[],ot=[],N=[];for(let nt=0;nt<e;nt++)H[nt]=0,ot[nt]=0,N[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ot,attributeDivisors:N,object:V,attributes:{},index:null}}function f(V,H,ot,N){let nt=r.attributes,at=H.attributes,X=0,Y=ot.getAttributes();for(let j in Y)if(Y[j].location>=0){let et=nt[j],Mt=at[j];if(Mt===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(Mt=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(Mt=V.instanceColor)),et===void 0||et.attribute!==Mt||Mt&&et.data!==Mt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(V,H,ot,N){let nt={},at=H.attributes,X=0,Y=ot.getAttributes();for(let j in Y)if(Y[j].location>=0){let et=at[j];et===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(et=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(et=V.instanceColor));let Mt={};Mt.attribute=et,et&&et.data&&(Mt.data=et.data),nt[j]=Mt,X++}r.attributes=nt,r.attributesNum=X,r.index=N}function M(){let V=r.newAttributes;for(let H=0,ot=V.length;H<ot;H++)V[H]=0}function m(V){p(V,0)}function p(V,H){let ot=r.newAttributes,N=r.enabledAttributes,nt=r.attributeDivisors;ot[V]=1,N[V]===0&&(i.enableVertexAttribArray(V),N[V]=1),nt[V]!==H&&(i.vertexAttribDivisor(V,H),nt[V]=H)}function b(){let V=r.newAttributes,H=r.enabledAttributes;for(let ot=0,N=H.length;ot<N;ot++)H[ot]!==V[ot]&&(i.disableVertexAttribArray(ot),H[ot]=0)}function A(V,H,ot,N,nt,at,X){X===!0?i.vertexAttribIPointer(V,H,ot,nt,at):i.vertexAttribPointer(V,H,ot,N,nt,at)}function v(V,H,ot,N){M();let nt=N.attributes,at=ot.getAttributes(),X=H.defaultAttributeValues;for(let Y in at){let j=at[Y];if(j.location>=0){let st=nt[Y];if(st===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(st=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(st=V.instanceColor)),st!==void 0){let et=st.normalized,Mt=st.itemSize,Ut=t.get(st);if(Ut===void 0)continue;let it=Ut.buffer,bt=Ut.type,Et=Ut.bytesPerElement,J=bt===i.INT||bt===i.UNSIGNED_INT||st.gpuType===Sa;if(st.isInterleavedBufferAttribute){let L=st.data,P=L.isInterleavedBuffer===!0?L.stride:L.itemSize,C=st.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let F=0;F<j.locationSize;F++)p(j.location+F,L.meshPerAttribute);V.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let F=0;F<j.locationSize;F++)m(j.location+F);i.bindBuffer(i.ARRAY_BUFFER,it);for(let F=0;F<j.locationSize;F++)A(j.location+F,Mt/j.locationSize,bt,et,P*Et,(C+Mt/j.locationSize*F)*Et,J)}else{if(st.isInstancedBufferAttribute){for(let L=0;L<j.locationSize;L++)p(j.location+L,st.meshPerAttribute);V.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let L=0;L<j.locationSize;L++)m(j.location+L);i.bindBuffer(i.ARRAY_BUFFER,it);for(let L=0;L<j.locationSize;L++)A(j.location+L,Mt/j.locationSize,bt,et,Mt*Et,Mt/j.locationSize*L*Et,J)}}else if(X!==void 0){let et=X[Y];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(j.location,et);break;case 3:i.vertexAttrib3fv(j.location,et);break;case 4:i.vertexAttrib4fv(j.location,et);break;default:i.vertexAttrib1fv(j.location,et)}}}}b()}function R(){W();for(let V in n){let H=n[V];for(let ot in H){let N=H[ot];for(let nt in N){let at=N[nt];for(let X in at)h(at[X].object),delete at[X];delete N[nt]}}delete n[V]}}function E(V){if(n[V.id]===void 0)return;let H=n[V.id];for(let ot in H){let N=H[ot];for(let nt in N){let at=N[nt];for(let X in at)h(at[X].object),delete at[X];delete N[nt]}}delete n[V.id]}function _(V){for(let H in n){let ot=n[H];for(let N in ot){let nt=ot[N];if(nt[V.id]===void 0)continue;let at=nt[V.id];for(let X in at)h(at[X].object),delete at[X];delete nt[V.id]}}}function S(V){for(let H in n){let ot=n[H],N=V.isInstancedMesh===!0?V.id:0,nt=ot[N];if(nt!==void 0){for(let at in nt){let X=nt[at];for(let Y in X)h(X[Y].object),delete X[Y];delete nt[at]}delete ot[N],Object.keys(ot).length===0&&delete n[H]}}}function W(){O(),a=!0,r!==s&&(r=s,l(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:O,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function ym(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==un&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ge&&_!==Qe&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:v,maxSamples:R,samples:E}}function Mm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,A=b*4,v=p.clippingState||null;c.value=v,v=h(g,u,A,f);for(let R=0;R!==A;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=c.value,g!==!0||m===null){let p=f+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,v=f;A!==M;++A,v+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var cr=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:mi});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=ze),new $i(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Th=256,Sm=3,bm=20,Yh=256,Zh=16,Tm=3,wm=new q,Am=new $t,is=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $i(1,10,null),this._boxMesh=new ge(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Am));let m=new $i(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Th,Sl(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===ts?this._setSize(t.image.length===0?Th:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wh(t,!1,!1),n=Math.log2(t)-Sm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_i||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Em(),this._integrationMaterial=Cm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Yh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function wh(i,t,e){return new cr(i,{minFilter:kn,generateMipmaps:t,type:hn,colorSpace:Ms,depthBuffer:e})}function hr(i,t,e){return new vn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ie,blending:mi,depthTest:!1,depthWrite:!1})}function Em(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yh}u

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
	`)}function Cm(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function Rm(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function Ah(){return hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(){return hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ya||f===va)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new cr(g.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ya||f===va,M=f===_i||f===ts;if(g||M){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new is(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||M&&b&&c(b)?(n===null&&(n=new is(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ya?u.mapping=_i:f===va&&(u.mapping=ts),u}function c(u){let f=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(g){let M=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=M!==null?M.array.length:m.array.length/3-1,A=m.count>=65535?As:ws,v=new A(Math.ceil(b/3)*6,1),R=v.array;if(M!==null){let _=M.array;p=M.version;for(let S=0,W=0;S<b;S+=3){let O=_[S+0],V=_[S+1],H=_[S+2];R[W++]=O,R[W++]=V,R[W++]=V,R[W++]=H,R[W++]=H,R[W++]=O}}else{p=m.version;for(let _=0,S=0;_<b;_+=3){let W=_+0,O=_+1,V=_+2;R[S++]=W,R[S++]=O,R[S++]=O,R[S++]=V,R[S++]=V,R[S++]=W}}v.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,v)}function u(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Dm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Nm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,t,e){let n=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let W=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",W)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),M===!0&&(A=3);let v=o.attributes.position.count*A,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*R*4*d),_=new bs(E,v,R,d);_.type=Qe,_.needsUpdate=!0;let S=A*4;for(let O=0;O<d;O++){let V=m[O],H=p[O],ot=b[O],N=v*R*4*O;for(let nt=0;nt<V.count;nt++){let at=nt*S;f===!0&&(s.fromBufferAttribute(V,nt),E[N+at+0]=s.x,E[N+at+1]=s.y,E[N+at+2]=s.z,E[N+at+3]=0),g===!0&&(s.fromBufferAttribute(H,nt),E[N+at+4]=s.x,E[N+at+5]=s.y,E[N+at+6]=s.z,E[N+at+7]=0),M===!0&&(s.fromBufferAttribute(ot,nt),E[N+at+8]=s.x,E[N+at+9]=s.y,E[N+at+10]=s.z,E[N+at+11]=ot.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new xt(v,R)},n.set(o,u),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fm(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Om={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[ll]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function Bm(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new on;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ge(h,d),f=new Ks(-1,1,1,-1,0,1),g=null,M=null,m=!1,p,b=null,A=[],v=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),c!==null&&c.setSize(R,E);for(let _=0;_<A.length;_++){let S=A[_];S.setSize&&S.setSize(R,E)}},this.setEffects=function(R){A=R,v=A.length>0&&A[0].isRenderPass===!0;let E=a.width,_=a.height;A.length>0&&o===null&&(o=new Xe(E,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new Xe(E,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&A.some(W=>W.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Fn(E,_),r===!0&&(l.format=zn,l.type=xi)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let W=0;W<A.length;W++){let O=A[W];O.setSize&&O.setSize(E,_),S&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(R,E){if(m||R.toneMapping===Mn&&A.length===0)return!1;if(b=E,E!==null){let _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return v===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Mn,!0},this.hasRenderPass=function(){return v},this.end=function(R,E){R.toneMapping=p,m=!0;let _=a,S=o;for(let W=0;W<A.length;W++){let O=A[W];O.enabled!==!1&&(O.render(R,S,_,E),O.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(g!==R.outputColorSpace||M!==R.toneMapping){g=R.outputColorSpace,M=R.toneMapping,d.defines={},re.getTransfer(g)===ce&&(d.defines.SRGB_TRANSFER="");let W=Om[M];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(b),R.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Jh=new Oe,$h=new Fn(1,1),Kh=new Ls(1),jh=new bs,Qh=new Jr,tu=new Ps,Ch=[],Rh=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Se(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),Se(e,n)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Se(e,n)}}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function co(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=co($h):r=Jh,e.setTexture2D(t||r,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=co(Kh):r=tu,e.setTextureCube(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function sg(i){switch(i){case 5126:return km;case 35664:return zm;case 35665:return Vm;case 35666:return Gm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return $m;case 36294:return Km;case 36295:return jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,t){i.uniform1fv(this.addr,t)}function ag(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function og(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function lg(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function cg(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dg(i,t){i.uniform1iv(this.addr,t)}function fg(i,t){i.uniform2iv(this.addr,t)}function pg(i,t){i.uniform3iv(this.addr,t)}function mg(i,t){i.uniform4iv(this.addr,t)}function gg(i,t){i.uniform1uiv(this.addr,t)}function _g(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function yg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=co($h):a=Jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Mg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qh,r[a])}function Sg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=co(Kh):a=tu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jh,r[a])}function Tg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}var Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}},Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let r=Rl.exec(n),a=Rl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Dh(e,l===void 0?new Il(o,i,t):new Ll(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Dl(o),Dh(e,d)),e=d}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);wg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ag=37297,Eg=0;function Cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uh=new Ht;function Rg(i){re._getMatrix(Uh,re.workingColorSpace,i);let t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Ss:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(i.getShaderSource(t),o)}else return r}function Pg(i,t){let e=Rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ig={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[ol]:"AgX",[ll]:"Neutral",[al]:"Custom"};function Lg(i,t){let e=Ig[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new q;function Dg(){re.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lr(i){return i!==""}function Oh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(Og,Bg)}function Bg(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nl(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(kg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vg={[js]:"SHADOWMAP_TYPE_PCF",[ji]:"SHADOWMAP_TYPE_VSM"};function Gg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hg={[ts]:"ENVMAP_MODE_REFRACTION"};function Wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xg={[xa]:"ENVMAP_BLENDING_MULTIPLY",[jc]:"ENVMAP_BLENDING_MIX",[Qc]:"ENVMAP_BLENDING_ADD"};function qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[i.combine]||"ENVMAP_BLENDING_NONE"}function Yg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Gg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wg(e),d=qg(e),u=Ng(e),f=Ug(r),g=s.createProgram(),M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(M=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?te.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=Nl(a),a=Oh(a,e),a=Bh(a,e),o=Nl(o),o=Oh(o,e),o=Bh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+M+a,A=p+m+o,v=Nh(s,s.VERTEX_SHADER,b),R=Nh(s,s.FRAGMENT_SHADER,A);s.attachShader(g,v),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(O){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(v)||"",ot=s.getShaderInfoLog(R)||"",N=V.trim(),nt=H.trim(),at=ot.trim(),X=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,R);else{let j=Fh(s,v,"vertex"),st=Fh(s,R,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+j+`
`+st)}else N!==""?Xt("WebGLProgram: Program Info Log:",N):(nt===""||at==="")&&(Y=!1);Y&&(O.diagnostics={runnable:X,programLog:N,vertexShader:{log:nt,prefix:M},fragmentShader:{log:at,prefix:m}})}s.deleteShader(v),s.deleteShader(R),_=new ns(s,g),S=Fg(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(g,Ag)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}var Zg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fl(t),e.set(t,n)),n}},Fl=class{constructor(t){this.id=Zg++,this.code=t,this.usedTimes=0}};function Jg(i){return i===ii||i===sr||i===rr}function $g(i,t,e,n,s,r){let a=new Ts,o=new Ul,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,W,O,V,H){let ot=O.fog,N=V.geometry,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?O.environment:null,at=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||nt,at),Y=u[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let st=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,et=st!==void 0?st.length:0,Mt=0;N.morphAttributes.position!==void 0&&(Mt=1),N.morphAttributes.normal!==void 0&&(Mt=2),N.morphAttributes.color!==void 0&&(Mt=3);let Ut,it,bt,Et;if(Y){let Dt=Tn[Y];Ut=Dt.vertexShader,it=Dt.fragmentShader}else{Ut=_.vertexShader,it=_.fragmentShader;let Dt=o.getVertexShaderStage(_),he=o.getFragmentShaderStage(_);o.update(_,Dt,he),bt=Dt.id,Et=he.id}let J=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),P=V.isInstancedMesh===!0,C=V.isBatchedMesh===!0,F=!!_.map,ct=!!_.matcap,ft=!!X,T=ft&&X.isPMREMTexture===!0,G=!!_.aoMap,I=!!_.lightMap,K=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,ht=!!_.displacementMap,ut=!!_.emissiveMap,B=!!_.metalnessMap,z=!!_.roughnessMap,_t=_.anisotropy>0,U=_.clearcoat>0,Kt=_.diffuseRoughness>0,Jt=_.dispersion>0,ee=_.retroreflectivity>0,yt=_.iridescence>0,oe=_.sheen>0,Vt=_.transmission>0,qt=_t&&!!_.anisotropyMap,w=U&&!!_.clearcoatMap,x=U&&!!_.clearcoatNormalMap,$=U&&!!_.clearcoatRoughnessMap,vt=Kt&&!!_.diffuseRoughnessMap,gt=yt&&!!_.iridescenceMap,wt=yt&&!!_.iridescenceThicknessMap,Ct=oe&&!!_.sheenColorMap,dt=oe&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Rt=!!_.specularColorMap,D=!!_.specularIntensityMap,mt=Vt&&!!_.transmissionMap,lt=Vt&&!!_.thicknessMap,Pt=!!_.gradientMap,Tt=!!_.alphaMap,At=_.alphaTest>0,Gt=!!_.alphaHash,Qt=!!_.extensions,St=Mn;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=i.toneMapping);let Wt=T?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,jt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:it,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:C,batchingColor:C&&V._colorsTexture!==null,instancing:P,instancingColor:P&&V.instanceColor!==null,instancingMorph:P&&V.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:F,matcap:ct,envMap:ft,envMapMode:ft&&X.mapping,envMapPMREM:T,envMapMaxLod:T?Wt.length-1:null,envMapSize:T?Wt[0].width:null,aoMap:G,lightMap:I,bumpMap:K,normalMap:Z,displacementMap:ht,emissiveMap:ut,normalMapObjectSpace:Z&&_.normalMapType===nh,normalMapTangentSpace:Z&&_.normalMapType===ar,packedNormalMap:Z&&_.normalMapType===ar&&Jg(_.normalMap.format),metalnessMap:B,roughnessMap:z,anisotropy:_t,anisotropyMap:qt,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:$,diffuseRoughness:Kt,diffuseRoughnessMap:vt,dispersion:Jt,retroreflection:ee,iridescence:yt,iridescenceMap:gt,iridescenceThicknessMap:wt,sheen:oe,sheenColorMap:Ct,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Rt,specularIntensityMap:D,transmission:Vt,transmissionMap:mt,thicknessMap:lt,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Qi&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:At,alphaHash:Gt,combine:_.combine,mapUv:F&&f(_.map.channel),aoMapUv:G&&f(_.aoMap.channel),lightMapUv:I&&f(_.lightMap.channel),bumpMapUv:K&&f(_.bumpMap.channel),normalMapUv:Z&&f(_.normalMap.channel),displacementMapUv:ht&&f(_.displacementMap.channel),emissiveMapUv:ut&&f(_.emissiveMap.channel),metalnessMapUv:B&&f(_.metalnessMap.channel),roughnessMapUv:z&&f(_.roughnessMap.channel),anisotropyMapUv:qt&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(_.sheenRoughnessMap.channel),specularMapUv:pt&&f(_.specularMap.channel),specularColorMapUv:Rt&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:mt&&f(_.transmissionMap.channel),thicknessMapUv:lt&&f(_.thicknessMap.channel),alphaMapUv:Tt&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Z||_t),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!N.attributes.uv&&(F||Tt),fog:!!ot,useFog:_.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:L,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:F&&_.map.isVideoTexture===!0&&re.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:ut&&_.emissiveMap.isVideoTexture===!0&&re.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ve,flipSided:_.side===Ie,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||C)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)S.push(W),S.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(m(S,_),p(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let S=u[_.type],W;if(S){let O=Tn[S];W=Mh.clone(O.uniforms)}else W=_.uniforms;return W}function A(_,S){let W=h.get(S);return W!==void 0?++W.usedTimes:(W=new Yg(i,S,_,s),l.push(W),h.set(S,W)),W}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:A,releaseProgram:v,releaseShaderCache:R,programs:l,dispose:E}}function Kg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,M,m,p){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=m,b.group=p),t++,b}function c(u,f,g,M,m,p,b){b.reversedDepth===!0&&(m=-m);let A=o(u,f,g,M,m,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function l(u,f,g,M,m,p){let b=o(u,f,g,M,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||jg),n.length>1&&n.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new $t};break;case"SpotLight":e={position:new q,direction:new q,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function e0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n0=0;function i0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s0(i){let t=new t0,e=e0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new ue,a=new ue;function o(l){let h=0,d=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,b=0,A=0,v=0,R=0,E=0,_=0,S=0,W=0,O=0;l.sort(i0);for(let H=0,ot=l.length;H<ot;H++){let N=l[H],nt=N.color,at=N.intensity,X=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ii?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=nt.r*at,d+=nt.g*at,u+=nt.b*at;else if(N.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(N.sh.coefficients[j],at);O++}else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let st=N.shadow,et=e.get(N);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=Y;let Mt=st.getViewportCount();for(let Ut=0;Ut<Mt;Ut++)n.sunShadowMatrix[M+Ut]=st.getMatrix(Ut),n.sunShadowCascade[M+Ut]=st._cascadeData[Ut];M+=Mt,g++}n.sun[f]=j,f++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let st=N.shadow,et=e.get(N);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=j,m++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(nt).multiplyScalar(at),j.distance=X,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[b]=j;let st=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,st.updateMatrices(N),N.castShadow&&W++),n.spotLightMatrix[b]=st.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=Y,_++}b++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(nt).multiplyScalar(at),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=j,A++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let st=N.shadow,et=e.get(N);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,et.shadowCameraNear=st.camera.near,et.shadowCameraFar=st.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=N.shadow.matrix,E++}n.point[p]=j,p++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(at),j.groundColor.copy(N.groundColor).multiplyScalar(at),n.hemi[v]=j,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let V=n.hash;(V.sunLength!==f||V.directionalLength!==m||V.pointLength!==p||V.spotLength!==b||V.rectAreaLength!==A||V.hemiLength!==v||V.numSunShadows!==g||V.numDirectionalShadows!==R||V.numPointShadows!==E||V.numSpotShadows!==_||V.numSpotMaps!==S||V.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-W,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=O,V.sunLength=f,V.directionalLength=m,V.pointLength=p,V.spotLength=b,V.rectAreaLength=A,V.hemiLength=v,V.numSunShadows=g,V.numDirectionalShadows=R,V.numPointShadows=E,V.numSpotShadows=_,V.numSpotMaps=S,V.numLightProbes=O,n.version=n0++)}function c(l,h){let d=0,u=0,f=0,g=0,M=0,m=0,p=h.matrixWorldInverse;for(let b=0,A=l.length;b<A;b++){let v=l[b];if(v.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(v.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Hh(i){let t=new s0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function r0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hh(i),t.set(s,[o])):r>=a.length?(o=new Hh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o0=`uniform sampler2D shadow_pass;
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
}`,l0=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],c0=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Wh=new ue,or=new q,Pl=new q;function h0(i,t,e){let n=new Kn,s=new xt,r=new xt,a=new me,o=new ra,c=new aa,l={},h=e.maxTextureSize,d={[ni]:Ie,[Ie]:ni,[Ve]:Ve},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:a0,fragmentShader:o0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ge(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let p=this.type;this.render=function(E,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Dc&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let W=i.getRenderTarget(),O=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),H=i.state;H.setBlending(mi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let ot=p!==this.type;ot&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(nt=>nt.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,nt=E.length;N<nt;N++){let at=E[N],X=at.shadow;if(X===void 0){Xt("WebGLShadowMap:",at,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Y=X.getFrameExtents();s.multiply(Y),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,X.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||ot===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ji){if(at.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Xe(s.x,s.y,{format:ii,type:hn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),X.map.texture.name=at.name+".shadowMap",X.map.depthTexture=new Fn(s.x,s.y,Qe),X.map.depthTexture.name=at.name+".shadowMapDepth",X.map.depthTexture.format=Nn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee}else at.isPointLight?(X.map=new cr(s.x),X.map.depthTexture=new Ls(s.x,cn)):(X.map=new Xe(s.x,s.y),X.map.depthTexture=new Fn(s.x,s.y,cn)),X.map.depthTexture.name=at.name+".shadowMap",X.map.depthTexture.format=Nn,this.type===js?(X.map.depthTexture.compareFunction=j?_l:gl,X.map.depthTexture.minFilter=ze,X.map.depthTexture.magFilter=ze):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let st=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();at.isPointLight!==!0&&X.updateMatrices(at,S);let et=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Mt=0;Mt<st;Mt++){let Ut=X.getCamera(Mt);if(at.isPointLight){let it=X.camera,bt=X.matrix,Et=at.distance||it.far;Et!==it.far&&(it.far=Et,it.updateProjectionMatrix()),or.setFromMatrixPosition(at.matrixWorld),it.position.copy(or),Pl.copy(it.position),Pl.add(l0[Mt]),it.up.copy(c0[Mt]),it.lookAt(Pl),it.updateMatrixWorld(),bt.makeTranslation(-or.x,-or.y,-or.z),Wh.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Wh,it.coordinateSystem,it.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(X.map),i.clear());let it=X.getViewport(Mt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),H.viewport(a)}n=X.getFrustum(Mt),v(_,S,Ut,at,et,this.type)}X.isPointLightShadow!==!0&&this.type===ji&&b(X,S),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(W,O,V)};function b(E,_){let S=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xe(s.x,s.y,{format:ii,type:hn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,f,M,null)}function A(E,_,S,W){let O=null,V=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)O=V;else if(O=S.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=O.uuid,ot=_.uuid,N=l[H];N===void 0&&(N={},l[H]=N);let nt=N[ot];nt===void 0&&(nt=O.clone(),N[ot]=nt,_.addEventListener("dispose",R)),O=nt}if(O.visible=_.visible,O.wireframe=_.wireframe,W===ji?O.side=_.shadowSide!==null?_.shadowSide:_.side:O.side=_.shadowSide!==null?_.shadowSide:d[_.side],O.alphaMap=_.alphaMap,O.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,O.map=_.map,O.clipShadows=_.clipShadows,O.clippingPlanes=_.clippingPlanes,O.clipIntersection=_.clipIntersection,O.displacementMap=_.displacementMap,O.displacementScale=_.displacementScale,O.displacementBias=_.displacementBias,O.wireframeLinewidth=_.wireframeLinewidth,O.linewidth=_.linewidth,S.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let H=i.properties.get(O);H.light=S}return O}function v(E,_,S,W,O,V){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===ji)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let N=t.update(E),nt=E.material;if(Array.isArray(nt)){let at=N.groups;for(let X=0,Y=at.length;X<Y;X++){let j=at[X],st=nt[j.materialIndex];if(st&&st.visible){let et=A(E,st,W,V);E.onBeforeShadow(i,E,_,S,N,et,j),i.renderBufferDirect(S,null,N,et,E,j),E.onAfterShadow(i,E,_,S,N,et,j)}}}else if(nt.visible){let at=A(E,nt,W,V);E.onBeforeShadow(i,E,_,S,N,at,null),i.renderBufferDirect(S,null,N,at,E,null),E.onAfterShadow(i,E,_,S,N,at,null)}}let ot=E.children;for(let N=0,nt=ot.length;N<nt;N++)v(ot[N],_,S,W,O,V)}function R(E){E.target.removeEventListener("dispose",R);for(let S in l){let W=l[S],O=E.target.uuid;O in W&&(W[O].dispose(),delete W[O])}}}function u0(i,t){function e(){let D=!1,mt=new me,lt=null,Pt=new me(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!D&&(i.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){D=Tt},setClear:function(Tt,At,Gt,Qt,St){St===!0&&(Tt*=Qt,At*=Qt,Gt*=Qt),mt.set(Tt,At,Gt,Qt),Pt.equals(mt)===!1&&(i.clearColor(Tt,At,Gt,Qt),Pt.copy(mt))},reset:function(){D=!1,lt=null,Pt.set(-1,0,0,0)}}}function n(){let D=!1,mt=!1,lt=null,Pt=null,Tt=null;return{setReversed:function(At){if(mt!==At){let Gt=t.get("EXT_clip_control");At?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),mt=At;let Qt=Tt;Tt=null,this.setClear(Qt)}},getReversed:function(){return mt},setTest:function(At){At?L(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(At){lt!==At&&!D&&(i.depthMask(At),lt=At)},setFunc:function(At){if(mt&&(At=fh[At]),Pt!==At){switch(At){case kr:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case Vr:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Hr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=At}},setLocked:function(At){D=At},setClear:function(At){Tt!==At&&(Tt=At,mt&&(At=1-At),i.clearDepth(At))},reset:function(){D=!1,lt=null,Pt=null,Tt=null,mt=!1}}}function s(){let D=!1,mt=null,lt=null,Pt=null,Tt=null,At=null,Gt=null,Qt=null,St=null;return{setTest:function(Wt){D||(Wt?L(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(Wt){mt!==Wt&&!D&&(i.stencilMask(Wt),mt=Wt)},setFunc:function(Wt,jt,Dt){(lt!==Wt||Pt!==jt||Tt!==Dt)&&(i.stencilFunc(Wt,jt,Dt),lt=Wt,Pt=jt,Tt=Dt)},setOp:function(Wt,jt,Dt){(At!==Wt||Gt!==jt||Qt!==Dt)&&(i.stencilOp(Wt,jt,Dt),At=Wt,Gt=jt,Qt=Dt)},setLocked:function(Wt){D=Wt},setClear:function(Wt){St!==Wt&&(i.clearStencil(Wt),St=Wt)},reset:function(){D=!1,mt=null,lt=null,Pt=null,Tt=null,At=null,Gt=null,Qt=null,St=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,b=null,A=null,v=null,R=null,E=null,_=null,S=new $t(0,0,0),W=0,O=!1,V=null,H=null,ot=null,N=null,nt=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=Y>=2);let st=null,et={},Mt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),it=new me().fromArray(Mt),bt=new me().fromArray(Ut);function Et(D,mt,lt,Pt){let Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(D,At),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<lt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(mt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}let J={};J[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),L(i.DEPTH_TEST),a.setFunc(ki),K(!1),Z($o),L(i.CULL_FACE),G(mi);function L(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function P(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function C(D,mt){return u[D]!==mt?(i.bindFramebuffer(D,mt),u[D]=mt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function F(D,mt){let lt=g,Pt=!1;if(D){lt=f.get(mt),lt===void 0&&(lt=[],f.set(mt,lt));let Tt=D.textures;if(lt.length!==Tt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Gt=Tt.length;At<Gt;At++)lt[At]=i.COLOR_ATTACHMENT0+At;lt.length=Tt.length,Pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(lt)}function ct(D){return M!==D?(i.useProgram(D),M=D,!0):!1}let ft={[gi]:i.FUNC_ADD,[Uc]:i.FUNC_SUBTRACT,[Fc]:i.FUNC_REVERSE_SUBTRACT};ft[Oc]=i.MIN,ft[Bc]=i.MAX;let T={[kc]:i.ZERO,[zc]:i.ONE,[Vc]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[Xc]:i.DST_COLOR,[Hc]:i.DST_ALPHA,[Gc]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Wc]:i.ONE_MINUS_DST_ALPHA,[Zc]:i.CONSTANT_COLOR,[Jc]:i.ONE_MINUS_CONSTANT_COLOR,[$c]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function G(D,mt,lt,Pt,Tt,At,Gt,Qt,St,Wt){if(D===mi){m===!0&&(P(i.BLEND),m=!1);return}if(m===!1&&(L(i.BLEND),m=!0),D!==Nc){if(D!==p||Wt!==O){if((b!==gi||R!==gi)&&(i.blendEquation(i.FUNC_ADD),b=gi,R=gi),Wt)switch(D){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",D);break}else switch(D){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jo:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",D);break}A=null,v=null,E=null,_=null,S.set(0,0,0),W=0,p=D,O=Wt}return}Tt=Tt||mt,At=At||lt,Gt=Gt||Pt,(mt!==b||Tt!==R)&&(i.blendEquationSeparate(ft[mt],ft[Tt]),b=mt,R=Tt),(lt!==A||Pt!==v||At!==E||Gt!==_)&&(i.blendFuncSeparate(T[lt],T[Pt],T[At],T[Gt]),A=lt,v=Pt,E=At,_=Gt),(Qt.equals(S)===!1||St!==W)&&(i.blendColor(Qt.r,Qt.g,Qt.b,St),S.copy(Qt),W=St),p=D,O=!1}function I(D,mt){D.side===Ve?P(i.CULL_FACE):L(i.CULL_FACE);let lt=D.side===Ie;mt&&(lt=!lt),K(lt),D.blending===Qi&&D.transparent===!1?G(mi):G(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Pt=D.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ut(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(D){V!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),V=D)}function Z(D){D!==Ic?(L(i.CULL_FACE),D!==H&&(D===$o?i.cullFace(i.BACK):D===Lc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),H=D}function ht(D){D!==ot&&(X&&i.lineWidth(D),ot=D)}function ut(D,mt,lt){D?(L(i.POLYGON_OFFSET_FILL),(N!==mt||nt!==lt)&&(N=mt,nt=lt,a.getReversed()&&(mt=-mt,lt=-lt),i.polygonOffset(mt,lt))):P(i.POLYGON_OFFSET_FILL)}function B(D){D?L(i.SCISSOR_TEST):P(i.SCISSOR_TEST)}function z(D){D===void 0&&(D=i.TEXTURE0+at-1),st!==D&&(i.activeTexture(D),st=D)}function _t(D,mt,lt){lt===void 0&&(st===null?lt=i.TEXTURE0+at-1:lt=st);let Pt=et[lt];Pt===void 0&&(Pt={type:void 0,texture:void 0},et[lt]=Pt),(Pt.type!==D||Pt.texture!==mt)&&(st!==lt&&(i.activeTexture(lt),st=lt),i.bindTexture(D,mt||J[D]),Pt.type=D,Pt.texture=mt)}function U(){let D=et[st];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function ee(){try{i.texSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function yt(){try{i.texSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function qt(){try{i.texStorage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function x(){try{i.texImage2D(...arguments)}catch(D){Yt("WebGLState:",D)}}function $(){try{i.texImage3D(...arguments)}catch(D){Yt("WebGLState:",D)}}function vt(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function gt(D,mt){d[D]!==mt&&(i.pixelStorei(D,mt),d[D]=mt)}function wt(D){it.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),it.copy(D))}function Ct(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function dt(D,mt){let lt=l.get(mt);lt===void 0&&(lt=new WeakMap,l.set(mt,lt));let Pt=lt.get(D);Pt===void 0&&(Pt=i.getUniformBlockIndex(mt,D.name),i.uniformBlockBinding(mt,Pt,Pt),lt.set(D,Pt))}function pt(D,mt,lt){let Tt=l.get(mt).get(D);c[Tt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,lt),c[Tt]=lt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},st=null,et={},u={},c={},f=new WeakMap,g=[],M=null,m=!1,p=null,b=null,A=null,v=null,R=null,E=null,_=null,S=new $t(0,0,0),W=0,O=!1,V=null,H=null,ot=null,N=null,nt=null,it.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:L,disable:P,bindFramebuffer:C,drawBuffers:F,useProgram:ct,setBlending:G,setMaterial:I,setFlipSided:K,setCullFace:Z,setLineWidth:ht,setPolygonOffset:ut,setScissorTest:B,activeTexture:z,bindTexture:_t,unbindTexture:U,compressedTexImage2D:Kt,compressedTexImage3D:Jt,texImage2D:x,texImage3D:$,pixelStorei:gt,getParameter:vt,updateUBOMapping:dt,uniformBlockBinding:pt,texStorage2D:qt,texStorage3D:w,texSubImage2D:ee,texSubImage3D:yt,compressedTexSubImage2D:oe,compressedTexSubImage3D:Vt,scissor:wt,viewport:Ct,reset:Rt}}function d0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,M=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):Hi("canvas")}function b(w,x,$){let vt=1,gt=qt(w);if((gt.width>$||gt.height>$)&&(vt=$/Math.max(gt.width,gt.height)),vt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let wt=Math.floor(vt*gt.width),Ct=Math.floor(vt*gt.height);u===void 0&&(u=p(wt,Ct));let dt=x?p(wt,Ct):u;return dt.width=wt,dt.height=Ct,dt.getContext("2d").drawImage(w,0,0,wt,Ct),Xt("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+wt+"x"+Ct+")."),dt}else return"data"in w&&Xt("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),w;return w}function A(w){return w.generateMipmaps}function v(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,$,vt,gt,wt=!1){if(w!==null){if(i[w]!==void 0)return i[w];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Ct;vt&&(Ct=t.get("EXT_texture_norm16"),Ct||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=x;if(x===i.RED&&($===i.FLOAT&&(dt=i.R32F),$===i.HALF_FLOAT&&(dt=i.R16F),$===i.UNSIGNED_BYTE&&(dt=i.R8),$===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.R16_EXT),$===i.SHORT&&Ct&&(dt=Ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(dt=i.R8UI),$===i.UNSIGNED_SHORT&&(dt=i.R16UI),$===i.UNSIGNED_INT&&(dt=i.R32UI),$===i.BYTE&&(dt=i.R8I),$===i.SHORT&&(dt=i.R16I),$===i.INT&&(dt=i.R32I)),x===i.RG&&($===i.FLOAT&&(dt=i.RG32F),$===i.HALF_FLOAT&&(dt=i.RG16F),$===i.UNSIGNED_BYTE&&(dt=i.RG8),$===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RG16_EXT),$===i.SHORT&&Ct&&(dt=Ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(dt=i.RG8UI),$===i.UNSIGNED_SHORT&&(dt=i.RG16UI),$===i.UNSIGNED_INT&&(dt=i.RG32UI),$===i.BYTE&&(dt=i.RG8I),$===i.SHORT&&(dt=i.RG16I),$===i.INT&&(dt=i.RG32I)),x===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),$===i.UNSIGNED_INT&&(dt=i.RGB32UI),$===i.BYTE&&(dt=i.RGB8I),$===i.SHORT&&(dt=i.RGB16I),$===i.INT&&(dt=i.RGB32I)),x===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),$===i.UNSIGNED_INT&&(dt=i.RGBA32UI),$===i.BYTE&&(dt=i.RGBA8I),$===i.SHORT&&(dt=i.RGBA16I),$===i.INT&&(dt=i.RGBA32I)),x===i.RGB&&($===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGB16_EXT),$===i.SHORT&&Ct&&(dt=Ct.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),x===i.RGBA){let pt=wt?Ss:re.getTransfer(gt);$===i.FLOAT&&(dt=i.RGBA32F),$===i.HALF_FLOAT&&(dt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(dt=pt===ce?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGBA16_EXT),$===i.SHORT&&Ct&&(dt=Ct.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function _(w,x){let $;return w?x===null||x===cn||x===xi?$=i.DEPTH24_STENCIL8:x===Qe?$=i.DEPTH32F_STENCIL8:x===es&&($=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===cn||x===xi?$=i.DEPTH_COMPONENT24:x===Qe?$=i.DEPTH_COMPONENT32F:x===es&&($=i.DEPTH_COMPONENT16),$}function S(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ee&&w.minFilter!==ze?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function W(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),M.register(w,x,x)}function O(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function V(w){ot(w.target)}function H(w){N(w.target)}function ot(w){w.removeEventListener("dispose",V),O(w),at(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function N(w){w.removeEventListener("dispose",H),O(w),Y(w)}function nt(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):ot(x))}g.clear(),d.clear()}function at(w){let x=n.get(w);if(x.__webglInit===void 0)return;let $=w.source,vt=f.get($);if(vt){let gt=vt[x.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&X(w),Object.keys(vt).length===0&&f.delete($)}n.remove(w)}function X(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let $=w.source,vt=f.get($);delete vt[x.__cacheKey],a.memory.textures--}function Y(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let $=w.depthTexture;if($&&$.renderTarget===w&&ot($),w.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(x.__webglFramebuffer[gt]))for(let wt=0;wt<x.__webglFramebuffer[gt].length;wt++)i.deleteFramebuffer(x.__webglFramebuffer[gt][wt]);else i.deleteFramebuffer(x.__webglFramebuffer[gt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[gt])}else{if(Array.isArray(x.__webglFramebuffer))for(let gt=0;gt<x.__webglFramebuffer.length;gt++)i.deleteFramebuffer(x.__webglFramebuffer[gt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let gt=0;gt<x.__webglColorRenderbuffer.length;gt++)x.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[gt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let vt=w.textures;for(let gt=0,wt=vt.length;gt<wt;gt++){let Ct=n.get(vt[gt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(vt[gt])}n.remove(w)}let j=0;function st(){j=0}function et(){return j}function Mt(w){j=w}function Ut(){let w=j;return w>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,w}function it(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function bt(w,x){let $=n.get(w);if(w.isVideoTexture&&oe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&$.__version!==w.version){let vt=w.image;if(vt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{I($,w,x);return}}else w.isExternalTexture&&($.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+x)}function Et(w,x){let $=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&$.__version!==w.version){I($,w,x);return}else w.isExternalTexture&&($.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+x)}function J(w,x){let $=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&$.__version!==w.version){I($,w,x);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+x)}function L(w,x){let $=n.get(w);if(w.version>0&&$.__version!==w.version){K($,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+x)}let P={[zi]:i.REPEAT,[$e]:i.CLAMP_TO_EDGE,[Vi]:i.MIRRORED_REPEAT},C={[Ee]:i.NEAREST,[th]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},F={[sh]:i.NEVER,[xl]:i.ALWAYS,[rh]:i.LESS,[gl]:i.LEQUAL,[ah]:i.EQUAL,[_l]:i.GEQUAL,[oh]:i.GREATER,[lh]:i.NOTEQUAL};function ct(w,x){if(x.type===Qe&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ze||x.magFilter===Ma||x.magFilter===Qs||x.magFilter===kn||x.minFilter===ze||x.minFilter===Ma||x.minFilter===Qs||x.minFilter===kn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,P[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,P[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,P[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,C[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,C[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,F[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ee||x.minFilter!==Qs&&x.minFilter!==kn||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ft(w,x){let $=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",V),W(x));let vt=x.source,gt=f.get(vt);gt===void 0&&(gt={},f.set(vt,gt));let wt=it(x);if(wt!==w.__cacheKey){gt[wt]===void 0&&(gt[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),gt[wt].usedTimes++;let Ct=gt[w.__cacheKey];Ct!==void 0&&(gt[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&X(x)),w.__cacheKey=wt,w.__webglTexture=gt[wt].texture}return $}function T(w,x,$){return Math.floor(Math.floor(w/$)/x)}function G(w,x,$,vt){let wt=w.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,$,vt,x.data);else{wt.sort((D,mt)=>D.start-mt.start);let Ct=0;for(let D=1;D<wt.length;D++){let mt=wt[Ct],lt=wt[D],Pt=mt.start+mt.count,Tt=T(lt.start,x.width,4),At=T(mt.start,x.width,4);lt.start<=Pt+1&&Tt===At&&T(lt.start+lt.count-1,x.width,4)===Tt?mt.count=Math.max(mt.count,lt.start+lt.count-mt.start):(++Ct,wt[Ct]=lt)}wt.length=Ct+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let D=0,mt=wt.length;D<mt;D++){let lt=wt[D],Pt=Math.floor(lt.start/4),Tt=Math.ceil(lt.count/4),At=Pt%x.width,Gt=Math.floor(Pt/x.width),Qt=Tt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,At,Gt,Qt,St,$,vt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function I(w,x,$){let vt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(vt=i.TEXTURE_3D);let gt=ft(w,x),wt=x.source;e.bindTexture(vt,w.__webglTexture,i.TEXTURE0+$);let Ct=n.get(wt);if(wt.version!==Ct.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let St=re.getPrimaries(re.workingColorSpace),Wt=x.colorSpace===Vn?null:re.getPrimaries(x.colorSpace),jt=x.colorSpace===Vn||St===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let pt=b(x.image,!1,s.maxTextureSize);pt=Vt(x,pt);let Rt=r.convert(x.format,x.colorSpace),D=r.convert(x.type),mt=E(x.internalFormat,Rt,D,x.normalized,x.colorSpace,x.isVideoTexture);ct(vt,x);let lt,Pt=x.mipmaps,Tt=x.isVideoTexture!==!0,At=Ct.__version===void 0||gt===!0,Gt=wt.dataReady,Qt=S(x,pt);if(x.isDepthTexture)mt=_(x.format===zn,x.type),At&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,mt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,mt,pt.width,pt.height,0,Rt,D,null));else if(x.isDataTexture)if(Pt.length>0){Tt&&At&&e.texStorage2D(i.TEXTURE_2D,Qt,mt,Pt[0].width,Pt[0].height);for(let St=0,Wt=Pt.length;St<Wt;St++)lt=Pt[St],Tt?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,lt.width,lt.height,Rt,D,lt.data):e.texImage2D(i.TEXTURE_2D,St,mt,lt.width,lt.height,0,Rt,D,lt.data);x.generateMipmaps=!1}else Tt?(At&&e.texStorage2D(i.TEXTURE_2D,Qt,mt,pt.width,pt.height),Gt&&G(x,pt,Rt,D)):e.texImage2D(i.TEXTURE_2D,0,mt,pt.width,pt.height,0,Rt,D,pt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Tt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,mt,Pt[0].width,Pt[0].height,pt.depth);for(let St=0,Wt=Pt.length;St<Wt;St++)if(lt=Pt[St],x.format!==un)if(Rt!==null)if(Tt){if(Gt)if(x.layerUpdates.size>0){let jt=Cl(lt.width,lt.height,x.format,x.type);for(let Dt of x.layerUpdates){let he=lt.data.subarray(Dt*jt/lt.data.BYTES_PER_ELEMENT,(Dt+1)*jt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Dt,lt.width,lt.height,1,Rt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,pt.depth,Rt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,mt,lt.width,lt.height,pt.depth,0,lt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,lt.width,lt.height,pt.depth,Rt,D,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,mt,lt.width,lt.height,pt.depth,0,Rt,D,lt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Tt&&At&&e.texStorage2D(i.TEXTURE_2D,Qt,mt,Pt[0].width,Pt[0].height);for(let St=0,Wt=Pt.length;St<Wt;St++)lt=Pt[St],x.format!==un?Rt!==null?Tt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,mt,lt.width,lt.height,0,lt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,lt.width,lt.height,Rt,D,lt.data):e.texImage2D(i.TEXTURE_2D,St,mt,lt.width,lt.height,0,Rt,D,lt.data)}else if(x.isDataArrayTexture)if(Tt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,mt,pt.width,pt.height,pt.depth),Gt)if(x.layerUpdates.size>0){let St=Cl(pt.width,pt.height,x.format,x.type);for(let Wt of x.layerUpdates){let jt=pt.data.subarray(Wt*St/pt.data.BYTES_PER_ELEMENT,(Wt+1)*St/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,pt.width,pt.height,1,Rt,D,jt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Rt,D,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,pt.width,pt.height,pt.depth,0,Rt,D,pt.data);else if(x.isData3DTexture)Tt?(At&&e.texStorage3D(i.TEXTURE_3D,Qt,mt,pt.width,pt.height,pt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Rt,D,pt.data)):e.texImage3D(i.TEXTURE_3D,0,mt,pt.width,pt.height,pt.depth,0,Rt,D,pt.data);else if(x.isFramebufferTexture){if(At)if(Tt)e.texStorage2D(i.TEXTURE_2D,Qt,mt,pt.width,pt.height);else{let St=pt.width,Wt=pt.height;for(let jt=0;jt<Qt;jt++)e.texImage2D(i.TEXTURE_2D,jt,mt,St,Wt,0,Rt,D,null),St>>=1,Wt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let St=i.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),pt.parentNode!==St){St.appendChild(pt),d.add(x),St.onpaint=Wt=>{let jt=Wt.changedElements;for(let Dt of d)jt.includes(Dt.image)&&(Dt.needsUpdate=!0)},St.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pt);else{let jt=i.RGBA,Dt=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,Dt,he,pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&At){let St=qt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,mt,St.width,St.height)}for(let St=0,Wt=Pt.length;St<Wt;St++)lt=Pt[St],Tt?Gt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Rt,D,lt):e.texImage2D(i.TEXTURE_2D,St,mt,Rt,D,lt);x.generateMipmaps=!1}else if(Tt){if(At){let St=qt(pt);e.texStorage2D(i.TEXTURE_2D,Qt,mt,St.width,St.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,D,pt)}else e.texImage2D(i.TEXTURE_2D,0,mt,Rt,D,pt);A(x)&&x.mipmapsAutoUpdate===!0&&v(vt),Ct.__version=wt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function K(w,x,$){if(x.image.length!==6)return;let vt=ft(w,x),gt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+$);let wt=n.get(gt);if(gt.version!==wt.__version||vt===!0){e.activeTexture(i.TEXTURE0+$);let Ct=re.getPrimaries(re.workingColorSpace),dt=x.colorSpace===Vn?null:re.getPrimaries(x.colorSpace),pt=x.colorSpace===Vn||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Rt=x.isCompressedTexture||x.image[0].isCompressedTexture,D=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let Dt=0;Dt<6;Dt++)!Rt&&!D?mt[Dt]=b(x.image[Dt],!0,s.maxCubemapSize):mt[Dt]=D?x.image[Dt].image:x.image[Dt],mt[Dt]=Vt(x,mt[Dt]);let lt=mt[0],Pt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),At=E(x.internalFormat,Pt,Tt,x.normalized,x.colorSpace),Gt=x.isVideoTexture!==!0,Qt=wt.__version===void 0||vt===!0,St=gt.dataReady,Wt=S(x,lt);ct(i.TEXTURE_CUBE_MAP,x);let jt;if(x.isDepthTexture){if(At=_(x.format===zn,x.type),Qt)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,lt.width,lt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,lt.width,lt.height,0,Pt,Tt,null)}else if(Rt){Gt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,At,lt.width,lt.height);for(let Dt=0;Dt<6;Dt++){jt=mt[Dt].mipmaps;for(let he=0;he<jt.length;he++){let be=jt[he];x.format!==un?Pt!==null?Gt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he,0,0,be.width,be.height,Pt,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he,At,be.width,be.height,0,be.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he,0,0,be.width,be.height,Pt,Tt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he,At,be.width,be.height,0,Pt,Tt,be.data)}}}else{if(jt=x.mipmaps,Gt&&Qt){jt.length>0&&Wt++;let Dt=qt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,At,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(D){Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,mt[Dt].width,mt[Dt].height,Pt,Tt,mt[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,mt[Dt].width,mt[Dt].height,0,Pt,Tt,mt[Dt].data);for(let he=0;he<jt.length;he++){let Gn=jt[he].image[Dt].image;Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he+1,0,0,Gn.width,Gn.height,Pt,Tt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he+1,At,Gn.width,Gn.height,0,Pt,Tt,Gn.data)}}else{Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Pt,Tt,mt[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,At,Pt,Tt,mt[Dt]);for(let he=0;he<jt.length;he++){let be=jt[he];Gt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he+1,0,0,Pt,Tt,be.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,he+1,At,Pt,Tt,be.image[Dt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),wt.__version=gt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Z(w,x,$,vt,gt,wt){let Ct=r.convert($.format,$.colorSpace),dt=r.convert($.type),pt=E($.internalFormat,Ct,dt,$.normalized,$.colorSpace),Rt=n.get(x),D=n.get($);if(D.__renderTarget=x,!Rt.__hasExternalTextures){let mt=Math.max(1,x.width>>wt),lt=Math.max(1,x.height>>wt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,wt,pt,mt,lt,x.depth,0,Ct,dt,null):e.texImage2D(gt,wt,pt,mt,lt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,gt,D.__webglTexture,0,ee(x)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,gt,D.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(w,x,$){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let vt=x.depthTexture,gt=vt&&vt.isDepthTexture?vt.type:null,wt=_(x.stencilBuffer,gt),Ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),wt,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),wt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,wt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,w)}else{let vt=x.textures;for(let gt=0;gt<vt.length;gt++){let wt=vt[gt],Ct=r.convert(wt.format,wt.colorSpace),dt=r.convert(wt.type),pt=E(wt.internalFormat,Ct,dt,wt.normalized,wt.colorSpace);yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),pt,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(w,x,$){let vt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(x.depthTexture);gt.__renderTarget=x;let wt=vt?x.depthTexture.image[0]:x.depthTexture.image;(!gt.__webglTexture||wt.width!==x.width||wt.height!==x.height)&&(wt.width=x.width,wt.height=x.height,x.depthTexture.needsUpdate=!0),vt?L(x.depthTexture,0):bt(x.depthTexture,0);let Ct=gt.__webglTexture,dt=ee(x),pt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Rt=x.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,pt,Ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,pt,Ct,0);else if(x.depthTexture.format===zn)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,pt,Ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,pt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function B(w){let x=n.get(w),$=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let vt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),vt){let gt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,vt.removeEventListener("dispose",gt)};vt.addEventListener("dispose",gt),x.__depthDisposeCallback=gt}x.__boundDepthTexture=vt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if($)for(let vt=0;vt<6;vt++)ut(x.__webglFramebuffer[vt],w,vt);else w.texture.mipmaps.length>0?ut(x.__webglFramebuffer[0],w,0):ut(x.__webglFramebuffer,w,0);else if($){x.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[vt]),x.__webglDepthbuffer[vt]===void 0)x.__webglDepthbuffer[vt]=i.createRenderbuffer(),ht(x.__webglDepthbuffer[vt],w,!1);else{let gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=x.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,wt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ht(x.__webglDepthbuffer,w,!1);else{let gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(w,x,$){let vt=n.get(w);x!==void 0&&Z(vt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&B(w)}function _t(w){let x=w.texture,$=n.get(w),vt=n.get(x);w.addEventListener("dispose",H),W(w);let gt=w.textures,wt=w.isWebGLCubeRenderTarget===!0,Ct=gt.length>1;if(Ct||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=x.version,a.memory.textures++),wt){$.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0){$.__webglFramebuffer[dt]=[];for(let pt=0;pt<x.mipmaps.length;pt++)$.__webglFramebuffer[dt][pt]=i.createFramebuffer()}else $.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){$.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)$.__webglFramebuffer[dt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,pt=gt.length;dt<pt;dt++){let Rt=n.get(gt[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&yt(w)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let dt=0;dt<gt.length;dt++){let pt=gt[dt];$.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[dt]);let Rt=r.convert(pt.format,pt.colorSpace),D=r.convert(pt.type),mt=E(pt.internalFormat,Rt,D,pt.normalized,pt.colorSpace,w.isXRRenderTarget===!0),lt=ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,$.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ht($.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Z($.__webglFramebuffer[dt][pt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Z($.__webglFramebuffer[dt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);A(x)?v(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let dt=0,pt=gt.length;dt<pt;dt++){let Rt=gt[dt],D=n.get(Rt),mt=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,D.__webglTexture),ct(mt,Rt),Z($.__webglFramebuffer,w,Rt,i.COLOR_ATTACHMENT0+dt,mt,0),A(Rt)&&v(mt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(dt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,vt.__webglTexture),ct(dt,x),x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Z($.__webglFramebuffer[pt],w,x,i.COLOR_ATTACHMENT0,dt,pt);else Z($.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,dt,0);A(x)?v(dt):x.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&B(w)}function U(w){let x=w.textures;for(let $=0,vt=x.length;$<vt;$++){let gt=x[$];if(A(gt)&&gt.mipmapsAutoUpdate===!0){let wt=R(w),Ct=n.get(gt).__webglTexture;e.bindTexture(wt,Ct),v(wt),e.unbindTexture()}}}let Kt=[];function Jt(w){if(w.samples>0){if(yt(w)===!1){let x=w.textures,$=w.width,vt=w.height,gt=i.COLOR_BUFFER_BIT,wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(w),dt=x.length>1;if(dt)for(let Rt=0;Rt<x.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<x.length;Rt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=n.get(x[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,$,vt,0,0,$,vt,gt,i.NEAREST),c===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Kt.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<x.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=n.get(x[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ee(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function oe(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Vt(w,x){let $=w.colorSpace,vt=w.format,gt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||$!==Ms&&$!==Vn&&(re.getTransfer($)===ce?(vt!==un||gt!==Ge)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),x}function qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=st,this.getTextureUnits=et,this.setTextureUnits=Mt,this.setTexture2D=bt,this.setTexture2DArray=Et,this.setTexture3D=J,this.setTextureCube=L,this.rebindTextures=z,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=yt,this.dispose=nt}function f0(i,t){function e(n,s=Vn){let r,a=re.getTransfer(s);if(n===Ge)return i.UNSIGNED_BYTE;if(n===ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===un)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Pa||n===Ia||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===sr||n===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Na)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===to||n===eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===rr||n===so)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,M=typeof XRWebGLBinding<"u",m=new Ol,p={},b=e.getContextAttributes(),A=null,v=null,R=[],E=[],_=new xt,S=null,W=null,O=new Fe;O.viewport=new me;let V=new Fe;V.viewport=new me;let H=[O,V],ot=new _a,N=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let bt=R[it];return bt===void 0&&(bt=new Yi,R[it]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(it){let bt=R[it];return bt===void 0&&(bt=new Yi,R[it]=bt),bt.getGripSpace()},this.getHand=function(it){let bt=R[it];return bt===void 0&&(bt=new Yi,R[it]=bt),bt.getHandSpace()};function at(it){let bt=E.indexOf(it.inputSource);if(bt===-1)return;let Et=R[bt];Et!==void 0&&(Et.update(it.inputSource,it.frame,l||a),Et.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let it=0;it<R.length;it++){let bt=E[it];bt!==null&&(E[it]=null,R[it].disconnect(bt))}N=null,nt=null,m.reset();for(let it in p)delete p[it];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,v=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),W!==null){let it=W.camera;it.fov=W.fov,it.zoom=W.zoom,it.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,J=null,L=null;b.depth&&(L=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?zn:Nn,J=b.stencil?xi:cn);let P={colorFormat:e.RGBA8,depthFormat:L,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(P),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xe(u.textureWidth,u.textureHeight,{format:un,type:Ge,depthTexture:new Fn(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xe(f.framebufferWidth,f.framebufferHeight,{format:un,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(it){for(let bt=0;bt<it.removed.length;bt++){let Et=it.removed[bt],J=E.indexOf(Et);J>=0&&(E[J]=null,R[J].disconnect(Et))}for(let bt=0;bt<it.added.length;bt++){let Et=it.added[bt],J=E.indexOf(Et);if(J===-1){for(let P=0;P<R.length;P++)if(P>=E.length){E.push(Et),J=P;break}else if(E[P]===null){E[P]=Et,J=P;break}if(J===-1)break}let L=R[J];L&&L.connect(Et)}}function j(it,bt){bt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(bt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let bt=it.near,Et=it.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),ot.near=V.near=O.near=bt,ot.far=V.far=O.far=Et,(N!==ot.near||nt!==ot.far)&&(s.updateRenderState({depthNear:ot.near,depthFar:ot.far}),N=ot.near,nt=ot.far),ot.layers.mask=it.layers.mask|6,O.layers.mask=ot.layers.mask&-5,V.layers.mask=ot.layers.mask&-3;let J=it.parent,L=ot.cameras;j(ot,J);for(let P=0;P<L.length;P++)j(L[P],J);ot.projectionMatrix.copy(O.projectionMatrix),ot.projectionMatrixInverse.copy(O.projectionMatrixInverse),W===null&&it.isPerspectiveCamera&&(W={camera:it,fov:it.fov,zoom:it.zoom}),st(it,ot,J)};function st(it,bt,Et){Et===null?it.matrix.copy(bt.matrixWorld):(it.matrix.copy(Et.matrixWorld),it.matrix.invert(),it.matrix.multiply(bt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(bt.projectionMatrix),it.projectionMatrixInverse.copy(bt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Xi*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(it){c=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ot)},this.getCameraTexture=function(it){return p[it]};let et=null;function Mt(it,bt){if(h=bt.getViewerPose(l||a),g=bt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let J=!1;Et.length!==ot.cameras.length&&(ot.cameras.length=0,J=!0);for(let F=0;F<Et.length;F++){let ct=Et[F],ft=null;if(f!==null)ft=f.getViewport(ct);else{let G=d.getViewSubImage(u,ct);ft=G.viewport,F===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let T=H[F];T===void 0&&(T=new Fe,T.layers.enable(F),T.viewport=new me,H[F]=T),T.matrix.fromArray(ct.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(ct.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(ft.x,ft.y,ft.width,ft.height),F===0&&(ot.matrix.copy(T.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),J===!0&&ot.cameras.push(T)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let F=d.getDepthInformation(Et[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(L&&L.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let F=0;F<Et.length;F++){let ct=Et[F].camera;if(ct){let ft=p[ct];ft||(ft=new Ds,p[ct]=ft);let T=d.getCameraImage(ct);ft.sourceTexture=T}}}}for(let Et=0;Et<R.length;Et++){let J=E[Et],L=R[Et];J!==null&&L!==void 0&&L.update(J,bt,l||a)}et&&et(it,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),g=null}let Ut=new Xh;Ut.setAnimationLoop(Mt),this.setAnimationLoop=function(it){et=it},this.dispose=function(){}}},g0=new ue,eu=new Ht;eu.set(-1,0,0,0,1,0,0,0,1);function _0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,A,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),A=b.envMap,v=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(eu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,t,e,n){let s={},r={};function a(b,A){let v=A.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,A){let v=s[b.id];v===void 0&&(g(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let A=i.createBuffer(),v=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(b){let A=s[b.id],v=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=v.length;E<_;E++){let S=v[E];if(Array.isArray(S))for(let W=0,O=S.length;W<O;W++)h(S[W],E,W,R);else h(S,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,v,R){if(u(b,A,v,R)===!0){let E=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let W=0;W<_.length;W++){let O=_[W],V=M(O,!0);d(O,b.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function d(b,A,v){typeof b=="number"||typeof b=="boolean"?A[v]=b:b.isMatrix3?(A[v]=b.elements[0],A[v+1]=b.elements[1],A[v+2]=b.elements[2],A[v+3]=0,A[v+4]=b.elements[3],A[v+5]=b.elements[4],A[v+6]=b.elements[5],A[v+7]=0,A[v+8]=b.elements[6],A[v+9]=b.elements[7],A[v+10]=b.elements[8],A[v+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-v),v):b.toArray(A,v)}function u(b,A,v,R){let E=b.value,_=A+"_"+v;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let S=R[_],W=!1;for(let O=0;O<E.length;O++)f(E[O],S,O)===!0&&(W=!0);return W}return f(E,R,_)}function f(b,A,v){if(A[v]===void 0)return typeof b=="number"||typeof b=="boolean"?A[v]=b:ArrayBuffer.isView(b)?A[v]=b.slice():A[v]=b.clone(),!0;{let R=A[v];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function g(b){let A=b.uniforms,v=0,R=16;for(let _=0,S=A.length;_<S;_++){let W=Array.isArray(A[_])?A[_]:[A[_]];for(let O=0,V=W.length;O<V;O++){let H=W[O],ot=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(A[_])||Array.isArray(H.value),nt=v;for(let X=0,Y=ot.length;X<Y;X++){let j=ot[X],st=M(j,N),et=v%R,Mt=et%st.boundary,Ut=et+Mt;v+=Mt,Ut!==0&&R-Ut<st.storage&&(v+=R-Ut),X===0&&(nt=v),v+=st.storage}let at=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new at((v-nt)/Float32Array.BYTES_PER_ELEMENT),H.__offset=nt}}let E=v%R;return E>0&&(v+=R-E),b.__size=v,b.__cache={},this}function M(b,A){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function v0(){return bn===null&&(bn=new Es(y0,16,16,ii,hn),bn.name="DFG_LUT",bn.minFilter=ze,bn.magFilter=ze,bn.wrapS=$e,bn.wrapT=$e,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var oo=class{constructor(t={}){let{canvas:e=hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ge}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,m=new Set([Ca,Ea,Aa]),p=new Set([Ge,cn,es,xi,ba,Ta]),b=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,E=null,_=[],S=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,V=!1,H=null,ot=null,N=null,nt=null;this._outputColorSpace=Re;let at=0,X=0,Y=null,j=-1,st=null,et=new me,Mt=new me,Ut=null,it=new $t(0),bt=0,Et=e.width,J=e.height,L=1,P=null,C=null,F=new me(0,0,Et,J),ct=new me(0,0,Et,J),ft=!1,T=new Kn,G=new Kr,I=!1,K=!1,Z=new ue,ht=new q,ut=new me,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function _t(){return Y===null?L:1}let U=n;function Kt(y,k){return e.getContext(y,k)}let Jt,ee,yt,oe,Vt,qt,w,x,$,vt,gt,wt,Ct,dt,pt,Rt,D,mt,lt,Pt,Tt,At,Gt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),U===null){let k="webgl2";if(U=Kt(k,y),U===null)throw Kt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(y){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Yt("WebGLRenderer: "+y.message),y}function Qt(){Jt=new Im(U),Jt.init(),Tt=new f0(U,Jt),ee=new vm(U,Jt,t,Tt),yt=new u0(U,Jt),ee.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),ot=U.createFramebuffer(),N=U.createFramebuffer(),nt=U.createFramebuffer(),oe=new Nm(U),Vt=new Kg,qt=new d0(U,Jt,yt,Vt,ee,Tt,oe),w=new Pm(O),x=new Ud(U),At=new xm(U,x),$=new Lm(U,x,oe,At),vt=new Fm(U,$,x,At,oe),mt=new Um(U,ee,qt),pt=new Mm(Vt),gt=new $g(O,w,Jt,ee,At,pt),wt=new _0(O,Vt),Ct=new Qg,dt=new r0(Jt),D=new _m(O,w,yt,vt,g,c),Rt=new h0(O,vt,ee),Gt=new x0(U,oe,ee,yt),lt=new ym(U,Jt,oe),Pt=new Dm(U,Jt,oe),oe.programs=gt.programs,O.capabilities=ee,O.extensions=Jt,O.properties=Vt,O.renderLists=Ct,O.shadowMap=Rt,O.state=yt,O.info=oe}M!==Ge&&(W=new Bm(M,e.width,e.height,o,s,r));let St=new Bl(O,U);this.xr=St,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=Jt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Jt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(y){y!==void 0&&(L=y,this.setSize(Et,J,!1))},this.getSize=function(y){return y.set(Et,J)},this.setSize=function(y,k,rt=!0){if(St.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=y,J=k,e.width=Math.floor(y*L),e.height=Math.floor(k*L),rt===!0&&(e.style.width=y+"px",e.style.height=k+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(Et*L,J*L).floor()},this.setDrawingBufferSize=function(y,k,rt){Et=y,J=k,L=rt,e.width=Math.floor(y*rt),e.height=Math.floor(k*rt),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(M===Ge){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(F)},this.setViewport=function(y,k,rt,Q){y.isVector4?F.set(y.x,y.y,y.z,y.w):F.set(y,k,rt,Q),yt.viewport(et.copy(F).multiplyScalar(_t()).round())},this.getScissor=function(y){return y.copy(ct)},this.setScissor=function(y,k,rt,Q){y.isVector4?ct.set(y.x,y.y,y.z,y.w):ct.set(y,k,rt,Q),yt.scissor(Mt.copy(ct).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(y){yt.setScissorTest(ft=y)},this.setOpaqueSort=function(y){P=y},this.setTransparentSort=function(y){C=y},this.getClearColor=function(y){return y.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,rt=!0){let Q=0;if(y){let tt=!1;if(Y!==null){let Lt=Y.texture.format;tt=m.has(Lt)}if(tt){let Lt=Y.texture.type,Ot=p.has(Lt),It=D.getClearColor(),Ft=D.getClearAlpha(),zt=It.r,Zt=It.g,ie=It.b;Ot?(b[0]=zt,b[1]=Zt,b[2]=ie,b[3]=Ft,U.clearBufferuiv(U.COLOR,0,b)):(A[0]=zt,A[1]=Zt,A[2]=ie,A[3]=Ft,U.clearBufferiv(U.COLOR,0,A))}else Q|=U.COLOR_BUFFER_BIT}k&&(Q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),H=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),D.dispose(),Ct.dispose(),dt.dispose(),qt.dispose(),Vt.dispose(),w.dispose(),vt.dispose(),$.dispose(),At.dispose(),Gt.dispose(),gt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Vl),St.removeEventListener("sessionend",Gl),si.stop()};function Wt(y){y.preventDefault(),vl("WebGLRenderer: Context Lost."),V=!0}function jt(){vl("WebGLRenderer: Context Restored."),V=!1;let y=oe.autoReset,k=Rt.enabled,rt=Rt.autoUpdate,Q=Rt.needsUpdate,tt=Rt.type;Qt(),oe.autoReset=y,Rt.enabled=k,Rt.autoUpdate=rt,Rt.needsUpdate=Q,Rt.type=tt}function Dt(y){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function he(y){let k=y.target;k.removeEventListener("dispose",he),be(k)}function be(y){Gn(y),Vt.remove(y)}function Gn(y){let k=Vt.get(y).programs;k!==void 0&&(k.forEach(function(rt){gt.releaseProgram(rt)}),y.isShaderMaterial&&gt.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,rt,Q,tt,Lt){k===null&&(k=B);let Ot=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=cu(y,k,rt,Q,tt);yt.setMaterial(Q,Ot);let Ft=rt.index,zt=1;if(Q.wireframe===!0){if(Ft=$.getWireframeAttribute(rt),Ft===void 0)return;zt=2}let Zt=rt.drawRange,ie=rt.attributes.position,Bt=Zt.start*zt,se=(Zt.start+Zt.count)*zt;Lt!==null&&(Bt=Math.max(Bt,Lt.start*zt),se=Math.min(se,(Lt.start+Lt.count)*zt)),Ft!==null?(Bt=Math.max(Bt,0),se=Math.min(se,Ft.count)):ie!=null&&(Bt=Math.max(Bt,0),se=Math.min(se,ie.count));let ye=se-Bt;if(ye<0||ye===1/0)return;At.setup(tt,Q,It,rt,Ft);let fe,de=lt;if(Ft!==null&&(fe=x.get(Ft),de=Pt,de.setIndex(fe)),tt.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*_t()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(tt.isLine){let Le=Q.linewidth;Le===void 0&&(Le=1),yt.setLineWidth(Le*_t()),tt.isLineSegments?de.setMode(U.LINES):tt.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else tt.isPoints?de.setMode(U.POINTS):tt.isSprite&&de.setMode(U.TRIANGLES);if(tt.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))de.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Le=tt._multiDrawStarts,kt=tt._multiDrawCounts,ke=tt._multiDrawCount,le=Ft?x.get(Ft).bytesPerElement:1,ri=Vt.get(Q).currentProgram.getUniforms();for(let De=0;De<ke;De++)ri.setValue(U,"_gl_DrawID",De),de.render(Le[De]/le,kt[De])}else if(tt.isInstancedMesh)de.renderInstances(Bt,ye,tt.count);else if(rt.isInstancedBufferGeometry){let Le=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,kt=Math.min(rt.instanceCount,Le);de.renderInstances(Bt,ye,kt)}else de.render(Bt,ye)};function zl(y,k,rt,Q){H!==null&&y.isNodeMaterial&&H.setObject(Q,y),I===!0&&pt.setState(y,rt,!1),y.transparent===!0&&y.side===Ve&&y.forceSinglePass===!1?(y.side=Ie,y.needsUpdate=!0,os(y,k,Q),y.side=ni,y.needsUpdate=!0,os(y,k,Q),y.side=Ve):os(y,k,Q)}this.compile=function(y,k,rt=null){rt===null&&(rt=y),H!==null&&H.renderStart(y,k,rt),E=dt.get(rt),E.init(k),S.push(E),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),y!==rt&&y.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),K=this.localClippingEnabled,I=pt.init(this.clippingPlanes,K),I===!0&&pt.setGlobalState(this.clippingPlanes,k),H!==null&&Rt.render(E.state.shadowsArray,rt,k);let Q=new Set;return y.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Lt=tt.material;if(Lt)if(Array.isArray(Lt))for(let Ot=0;Ot<Lt.length;Ot++){let It=Lt[Ot];zl(It,rt,k,tt),Q.add(It)}else zl(Lt,rt,k,tt),Q.add(Lt)}),E=S.pop(),H!==null&&H.renderEnd(),Q},this.compileAsync=function(y,k,rt=null){let Q=this.compile(y,k,rt);return new Promise(tt=>{function Lt(){if(Q.forEach(function(Ot){let Ft=Vt.get(Ot).currentProgram;(Ft===void 0||Ft.isReady())&&Q.delete(Ot)}),Q.size===0){tt(y);return}setTimeout(Lt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let uo=null;function ou(y){uo&&uo(y)}function Vl(){si.stop()}function Gl(){si.start()}let si=new Xh;si.setAnimationLoop(ou),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(y){uo=y,St.setAnimationLoop(y),y===null?si.stop():si.start()},St.addEventListener("sessionstart",Vl),St.addEventListener("sessionend",Gl),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;H!==null&&H.renderStart(y,k);let rt=St.enabled===!0&&St.isPresenting===!0,Q=W!==null&&(Y===null||rt)&&W.begin(O,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(k),k=St.getCamera()),y.isScene===!0&&y.onBeforeRender(O,y,k,Y),E=dt.get(y,S.length),E.init(k),E.state.textureUnits=qt.getTextureUnits(),S.push(E),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?G.setFromArrayCamera(k):T.setFromProjectionMatrix(Z,Ke,k.reversedDepth),K=this.localClippingEnabled,I=pt.init(this.clippingPlanes,K),R=Ct.get(y,_.length),R.init(),_.push(R),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Ot=O.xr.getDepthSensingMesh();Ot!==null&&fo(Ot,k,-1/0,O.sortObjects)}fo(y,k,0,O.sortObjects),R.finish(),H!==null&&H.updateLights(E.state.lightsArray),O.sortObjects===!0&&R.sort(P,C),z=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,z&&D.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),I===!0&&pt.beginShadows();let tt=E.state.shadowsArray;if(Rt.render(tt,y,k),I===!0&&pt.endShadows(),(Q&&W.hasRenderPass())===!1){let Ot=R.opaque,It=R.transmissive;if(E.setupLights(),k.isArrayCamera){let Ft=k.cameras;if(It.length>0)for(let zt=0,Zt=Ft.length;zt<Zt;zt++){let ie=Ft[zt];Wl(Ot,It,y,ie)}z&&D.render(y);for(let zt=0,Zt=Ft.length;zt<Zt;zt++){let ie=Ft[zt];Hl(R,y,ie,ie.viewport)}}else It.length>0&&Wl(Ot,It,y,k),z&&D.render(y),Hl(R,y,k)}Y!==null&&X===0&&(qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y)),Q&&W.end(O),y.isScene===!0&&y.onAfterRender(O,y,k),At.resetDefaultState(),j=-1,st=null,S.pop(),S.length>0?(E=S[S.length-1],qt.setTextureUnits(E.state.textureUnits),I===!0&&pt.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function fo(y,k,rt,Q){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)rt=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Ot=k.isArrayCamera?G:T;if(!y.frustumCulled||y.intersectsFrustum(Ot)){Q&&ut.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Z);let It=vt.update(y),Ft=y.material;Ft.visible&&R.push(y,It,Ft,rt,ut.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){let Ot=k.isArrayCamera?G:T;if(!y.frustumCulled||y.intersectsFrustum(Ot)){let It=vt.update(y),Ft=y.material;if(Q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ut.copy(y.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ut.copy(It.boundingSphere.center)),ut.applyMatrix4(y.matrixWorld).applyMatrix4(Z)),Array.isArray(Ft)){let zt=It.groups;for(let Zt=0,ie=zt.length;Zt<ie;Zt++){let Bt=zt[Zt],se=Ft[Bt.materialIndex];se&&se.visible&&R.push(y,It,se,rt,ut.z,Bt,k)}}else Ft.visible&&R.push(y,It,Ft,rt,ut.z,null,k)}}}let Lt=y.children;for(let Ot=0,It=Lt.length;Ot<It;Ot++)fo(Lt[Ot],k,rt,Q)}function Hl(y,k,rt,Q){let{opaque:tt,transmissive:Lt,transparent:Ot}=y;E.setupLightsView(rt),I===!0&&pt.setGlobalState(O.clippingPlanes,rt),Q&&yt.viewport(et.copy(Q)),tt.length>0&&dr(tt,k,rt),Lt.length>0&&dr(Lt,k,rt),Ot.length>0&&dr(Ot,k,rt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Wl(y,k,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Xe(1,1,{generateMipmaps:!0,type:Bt?hn:Ge,minFilter:kn,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let Lt=E.state.transmissionRenderTarget[Q.id],Ot=Q.viewport||et;Lt.setSize(Ot.z*O.transmissionResolutionScale,Ot.w*O.transmissionResolutionScale);let It=O.getRenderTarget(),Ft=O.getActiveCubeFace(),zt=O.getActiveMipmapLevel();O.setRenderTarget(Lt),O.getClearColor(it),bt=O.getClearAlpha(),bt<1&&O.setClearColor(16777215,.5),O.clear(),z&&D.render(rt);let Zt=O.toneMapping;O.toneMapping=Mn;let ie=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),I===!0&&pt.setGlobalState(O.clippingPlanes,Q),dr(y,rt,Q),qt.updateMultisampleRenderTarget(Lt),qt.updateRenderTargetMipmap(Lt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let se=0,ye=k.length;se<ye;se++){let fe=k[se],{object:de,geometry:Le,material:kt,group:ke}=fe;if(kt.side===Ve&&de.layers.test(Q.layers)){let le=kt.side;kt.side=Ie,kt.needsUpdate=!0,Xl(de,rt,Q,Le,kt,ke),kt.side=le,kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(qt.updateMultisampleRenderTarget(Lt),qt.updateRenderTargetMipmap(Lt))}O.setRenderTarget(It,Ft,zt),O.setClearColor(it,bt),ie!==void 0&&(Q.viewport=ie),O.toneMapping=Zt}function dr(y,k,rt){let Q=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,Lt=y.length;tt<Lt;tt++){let Ot=y[tt],{object:It,geometry:Ft,group:zt}=Ot,Zt=Ot.material;Zt.allowOverride===!0&&Q!==null&&(Zt=Q),It.layers.test(rt.layers)&&Xl(It,k,rt,Ft,Zt,zt)}}function Xl(y,k,rt,Q,tt,Lt){H!==null&&tt.isNodeMaterial&&H.setObject(y,tt),y.onBeforeRender(O,k,rt,Q,tt,Lt),y.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),tt.onBeforeRender(O,k,rt,Q,y,Lt),tt.transparent===!0&&tt.side===Ve&&tt.forceSinglePass===!1?(tt.side=Ie,tt.needsUpdate=!0,O.renderBufferDirect(rt,k,Q,tt,y,Lt),tt.side=ni,tt.needsUpdate=!0,O.renderBufferDirect(rt,k,Q,tt,y,Lt),tt.side=Ve):O.renderBufferDirect(rt,k,Q,tt,y,Lt),y.onAfterRender(O,k,rt,Q,tt,Lt)}function ql(y){let k=0;for(let rt of y)rt.texture!==null&&k++;return k}function os(y,k,rt){k.isScene!==!0&&(k=B);let Q=Vt.get(y),tt=E.state.lights,Lt=E.state.shadowsArray,Ot=tt.state.version,It=gt.getParameters(y,tt.state,Lt,k,rt,E.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(It),zt=Q.programs;Q.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let Zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Q.envMap=w.get(y.envMap||Q.environment,Zt),Q.envMapRotation=Q.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",he),zt=new Map,Q.programs=zt,Q.programVariants=new Map);let ie=zt.get(Ft);if(ie!==void 0){if(Q.currentProgram===ie&&Q.lightsStateVersion===Ot)return Zl(y,It),ie}else It.uniforms=gt.getUniforms(y),H!==null&&y.isNodeMaterial&&H.build(y,rt,It),y.onBeforeCompile(It,O),ie=gt.acquireProgram(It,Ft),zt.set(Ft,ie),Q.uniforms=It.uniforms;let Bt=Q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),Zl(y,It),Q.needsLights=uu(y),Q.lightsStateVersion=Ot,Q.needsLights&&(Bt.ambientLightColor.value=tt.state.ambient,Bt.lightProbe.value=tt.state.probe,Bt.sunLights.value=tt.state.sun,Bt.sunLightShadows.value=tt.state.sunShadow,Bt.directionalLights.value=tt.state.directional,Bt.directionalLightShadows.value=tt.state.directionalShadow,Bt.spotLights.value=tt.state.spot,Bt.spotLightShadows.value=tt.state.spotShadow,Bt.rectAreaLights.value=tt.state.rectArea,Bt.ltc_1.value=tt.state.rectAreaLTC1,Bt.ltc_2.value=tt.state.rectAreaLTC2,Bt.pointLights.value=tt.state.point,Bt.pointLightShadows.value=tt.state.pointShadow,Bt.hemisphereLights.value=tt.state.hemi,Bt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Bt.sunShadowCascade.value=tt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=tt.state.spotLightMatrix,Bt.spotLightMap.value=tt.state.spotLightMap,Bt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=ql(E.state.lightProbeGridArray),Q.currentProgram=ie,Q.uniformsList=null,ie}function lu(y,k,rt,Q,tt){let Lt=Vt.get(y),Ot=Lt.currentProgram.id+","+Q+","+tt,It=Lt.programVariants.get(Ot);return It===void 0?(It=os(y,k,rt),Lt.programVariants.set(Ot,It)):(Lt.currentProgram=It,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=tt),It}function Yl(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Zl(y,k){let rt=Vt.get(y);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function cu(y,k,rt,Q,tt){k.isScene!==!0&&(k=B),qt.resetTextureUnits();let Lt=k.fog,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,It=Y===null?O.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:re.workingColorSpace,Ft=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,zt=w.get(Q.envMap||Ot,Ft),Zt=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ie=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!rt.morphAttributes.position,se=!!rt.morphAttributes.normal,ye=!!rt.morphAttributes.color,fe=Mn;Q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(fe=O.toneMapping);let de=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Le=de!==void 0?de.length:0,kt=Vt.get(Q),ke=E.state.lights;if(I===!0&&(K===!0||y!==st)){let _e=y===st&&Q.id===j;pt.setState(Q,y,_e)}let le=!1,ri=!1;Q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==ke.state.version||tt.isBatchedMesh&&kt.batching===!1||!tt.isBatchedMesh&&kt.batching===!0||tt.isBatchedMesh&&kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&kt.instancing===!1||!tt.isInstancedMesh&&kt.instancing===!0||tt.isSkinnedMesh&&kt.skinning===!1||!tt.isSkinnedMesh&&kt.skinning===!0||tt.isInstancedMesh&&kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&kt.instancingMorph===!1&&tt.morphTexture!==null||kt.envMap!==zt||Q.fog===!0&&kt.fog!==Lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==ie||kt.morphTargets!==Bt||kt.morphNormals!==se||kt.morphColors!==ye||kt.morphTargetsCount!==Le||kt.numLightProbeGrids!==ql(E.state.lightProbeGridArray)?le=!0:(kt.outputColorSpace!==It||kt.toneMapping!==fe)&&(ri=!0):(le=!0,kt.__version=Q.version);let De=kt.currentProgram;(le===!0||ri===!0)&&(De=ri===!0?lu(Q,k,tt,It,fe):os(Q,k,tt),H&&Q.isNodeMaterial&&H.onUpdateProgram(Q,De,kt));let fr=!1,Hn=!1,ai=!1,ae=De.getUniforms(),Ce=kt.uniforms;if(yt.useProgram(De.program)&&(fr=!0,Hn=!0,ai=!0),Q.id!==j&&(j=Q.id,Hn=!0),fr||st!==y){yt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ae.setValue(U,"projectionMatrix",y.projectionMatrix),ae.setValue(U,"viewMatrix",y.matrixWorldInverse);let Te=ae.map.cameraPosition;Te!==void 0&&Te.setValue(U,ht.setFromMatrixPosition(y.matrixWorld)),ee.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ae.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),st!==y&&(st=y,Hn=!0,ai=!0)}if(kt.needsLights&&(ke.state.sunShadowMap.length>0&&ae.setValue(U,"sunShadowMap",ke.state.sunShadowMap,qt),ke.state.directionalShadowMap.length>0&&ae.setValue(U,"directionalShadowMap",ke.state.directionalShadowMap,qt),ke.state.spotShadowMap.length>0&&ae.setValue(U,"spotShadowMap",ke.state.spotShadowMap,qt),ke.state.pointShadowMap.length>0&&ae.setValue(U,"pointShadowMap",ke.state.pointShadowMap,qt)),tt.isSkinnedMesh){ae.setOptional(U,tt,"bindMatrix"),ae.setOptional(U,tt,"bindMatrixInverse");let _e=tt.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ae.setValue(U,"boneTexture",_e.boneTexture,qt))}tt.isBatchedMesh&&(ae.setOptional(U,tt,"batchingTexture"),ae.setValue(U,"batchingTexture",tt._matricesTexture,qt),ae.setOptional(U,tt,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",tt._indirectTexture,qt),ae.setOptional(U,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",tt._colorsTexture,qt));let tn=rt.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&mt.update(tt,rt,De),(Hn||kt.receiveShadow!==tt.receiveShadow)&&(kt.receiveShadow=tt.receiveShadow,ae.setValue(U,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(Ce.envMapIntensity.value=k.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=v0()),Hn){if(ae.setValue(U,"toneMappingExposure",O.toneMappingExposure),kt.needsLights&&hu(Ce,ai),Lt&&Q.fog===!0&&wt.refreshFogUniforms(Ce,Lt),wt.refreshMaterialUniforms(Ce,Q,L,J,E.state.transmissionRenderTarget[y.id]),kt.needsLights&&kt.numLightProbeGrids>0){let _e=v,Te=0;for(let An of E.state.lightProbeGridArray)An.texture!==null&&(_e.textures[Te]=An.texture,_e.min[Te]=An.boundingBox.min,_e.max[Te]=An.boundingBox.max,_e.resolution[Te]=An.resolution,Te++);for(let An in _e)_e[An].length=Te;Ce.probesSH.value=_e.textures,Ce.probesMin.value=_e.min,Ce.probesMax.value=_e.max,Ce.probesResolution.value=_e.resolution}ns.upload(U,Yl(kt),Ce,qt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ns.upload(U,Yl(kt),Ce,qt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ae.setValue(U,"center",tt.center),ae.setValue(U,"modelViewMatrix",tt.modelViewMatrix),ae.setValue(U,"normalMatrix",tt.normalMatrix),ae.setValue(U,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let _e=Q.uniformsGroups;for(let Te=0,An=_e.length;Te<An;Te++){let $l=_e[Te];Gt.update($l,De),Gt.bind($l,De)}}return De}function hu(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function uu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,k,rt){let Q=Vt.get(y);Q.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Vt.get(y.texture).__webglTexture=k,Vt.get(y.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let rt=Vt.get(y);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,rt=0){Y=y,at=k,X=rt;let Q=null,tt=!1,Lt=!1;if(y){let It=Vt.get(y);if(It.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(U.FRAMEBUFFER,It.__webglFramebuffer),et.copy(y.viewport),Mt.copy(y.scissor),Ut=y.scissorTest,yt.viewport(et),yt.scissor(Mt),yt.setScissorTest(Ut),j=-1;return}else if(It.__webglFramebuffer===void 0)qt.setupRenderTarget(y);else if(It.__hasExternalTextures)qt.rebindTextures(y,Vt.get(y.texture).__webglTexture,Vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Zt=y.depthTexture;if(It.__boundDepthTexture!==Zt){if(Zt!==null&&Vt.has(Zt)&&(y.width!==Zt.image.width||y.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(y)}}let Ft=y.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Lt=!0);let zt=Vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?Q=zt[k][rt]:Q=zt[k],tt=!0):y.samples>0&&qt.useMultisampledRTT(y)===!1?Q=Vt.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?Q=zt[rt]:Q=zt,et.copy(y.viewport),Mt.copy(y.scissor),Ut=y.scissorTest}else et.copy(F).multiplyScalar(L).floor(),Mt.copy(ct).multiplyScalar(L).floor(),Ut=ft;if(rt!==0&&(Q=ot),yt.bindFramebuffer(U.FRAMEBUFFER,Q)&&yt.drawBuffers(y,Q),yt.viewport(et),yt.scissor(Mt),yt.setScissorTest(Ut),tt){let It=Vt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,rt)}else if(Lt){let It=k;for(let Ft=0;Ft<y.textures.length;Ft++){let zt=Vt.get(y.textures[Ft]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ft,zt.__webglTexture,rt,It)}}else if(y!==null&&rt!==0){let It=Vt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,rt)}j=-1};function Jl(y){let k=Vt.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=ee.textureFormatReadable(y.format),k.__typeReadable=ee.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,rt,Q,tt,Lt,Ot,It=0){if(!(y&&y.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ft=Ft[Ot],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){yt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{let zt=y.textures[It],Zt=zt.format,ie=zt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let Bt=Jl(zt);if(Bt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-Q&&rt>=0&&rt<=y.height-tt&&U.readPixels(k,rt,Q,tt,Tt.convert(Zt),Tt.convert(ie),Lt)}finally{let zt=Y!==null?Vt.get(Y).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,k,rt,Q,tt,Lt,Ot,It=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ft=Ft[Ot],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(k>=0&&k<=y.width-Q&&rt>=0&&rt<=y.height-tt){yt.bindFramebuffer(U.FRAMEBUFFER,Ft);let zt=y.textures[It],Zt=zt.format,ie=zt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It);let Bt=Jl(zt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.bufferData(U.PIXEL_PACK_BUFFER,Lt.byteLength,U.STREAM_READ),U.readPixels(k,rt,Q,tt,Tt.convert(Zt),Tt.convert(ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ye=Y!==null?Vt.get(Y).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,ye);let fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dh(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(se),U.deleteSync(fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,rt=0){let Q=Math.pow(2,-rt),tt=Math.floor(y.image.width*Q),Lt=Math.floor(y.image.height*Q),Ot=k!==null?k.x:0,It=k!==null?k.y:0;qt.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,rt,0,0,Ot,It,tt,Lt),yt.unbindTexture()},this.copyTextureToTexture=function(y,k,rt=null,Q=null,tt=0,Lt=0){let Ot,It,Ft,zt,Zt,ie,Bt,se,ye,fe=y.isCompressedTexture?y.mipmaps[Lt]:y.image;if(rt!==null)Ot=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ft=rt.isBox3?rt.max.z-rt.min.z:1,zt=rt.min.x,Zt=rt.min.y,ie=rt.isBox3?rt.min.z:0;else{let ae=Math.pow(2,-tt);Ot=Math.floor(fe.width*ae),It=Math.floor(fe.height*ae),y.isDataArrayTexture?Ft=fe.depth:y.isData3DTexture?Ft=Math.floor(fe.depth*ae):Ft=1,zt=0,Zt=0,ie=0}Q!==null?(Bt=Q.x,se=Q.y,ye=Q.z):(Bt=0,se=0,ye=0);let de=Tt.convert(k.format),Le=Tt.convert(k.type),kt;k.isData3DTexture?(qt.setTexture3D(k,0),kt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qt.setTexture2DArray(k,0),kt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(k,0),kt=U.TEXTURE_2D),yt.activeTexture(U.TEXTURE0),yt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let ke=yt.getParameter(U.UNPACK_ROW_LENGTH),le=yt.getParameter(U.UNPACK_IMAGE_HEIGHT),ri=yt.getParameter(U.UNPACK_SKIP_PIXELS),De=yt.getParameter(U.UNPACK_SKIP_ROWS),fr=yt.getParameter(U.UNPACK_SKIP_IMAGES);yt.pixelStorei(U.UNPACK_ROW_LENGTH,fe.width),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe.height),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),yt.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Hn=y.isDataArrayTexture||y.isData3DTexture,ai=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let ae=Vt.get(y),Ce=Vt.get(k),tn=Vt.get(ae.__renderTarget),_e=Vt.get(Ce.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Te=0;Te<Ft;Te++)Hn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(y).__webglTexture,tt,ie+Te),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.get(k).__webglTexture,Lt,ye+Te)),U.blitFramebuffer(zt,Zt,zt+Ot,Zt+It,Bt,se,Bt+Ot,se+It,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(tt!==0||y.isRenderTargetTexture||Vt.has(y)){let ae=Vt.get(y),Ce=Vt.get(k);yt.bindFramebuffer(U.READ_FRAMEBUFFER,N),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,nt);for(let tn=0;tn<Ft;tn++)Hn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.__webglTexture,tt,ie+tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ae.__webglTexture,tt),ai?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.__webglTexture,Lt,ye+tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,Lt),tt!==0?U.blitFramebuffer(zt,Zt,zt+Ot,Zt+It,Bt,se,Bt+Ot,se+It,U.COLOR_BUFFER_BIT,U.NEAREST):ai?U.copyTexSubImage3D(kt,Lt,Bt,se,ye+tn,zt,Zt,Ot,It):U.copyTexSubImage2D(kt,Lt,Bt,se,zt,Zt,Ot,It);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ai?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(kt,Lt,Bt,se,ye,Ot,It,Ft,de,Le,fe.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,Lt,Bt,se,ye,Ot,It,Ft,de,fe.data):U.texSubImage3D(kt,Lt,Bt,se,ye,Ot,It,Ft,de,Le,fe):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Lt,Bt,se,Ot,It,de,Le,fe.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Lt,Bt,se,fe.width,fe.height,de,fe.data):U.texSubImage2D(U.TEXTURE_2D,Lt,Bt,se,Ot,It,de,Le,fe);yt.pixelStorei(U.UNPACK_ROW_LENGTH,ke),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,ri),yt.pixelStorei(U.UNPACK_SKIP_ROWS,De),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,fr),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(kt),yt.unbindTexture()},this.initRenderTarget=function(y){Vt.get(y).__webglFramebuffer===void 0&&qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qt.setTextureCube(y,0):y.isData3DTexture?qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qt.setTexture2DArray(y,0):qt.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){at=0,X=0,Y=null,yt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ur=Re,Mi=class i extends Bn{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Xs(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(L,P){if(L.nodeType!==1)return;L.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let C=R(L),F=!1,ct=null;switch(L.nodeName){case"svg":P=M(L,P);break;case"style":r(L);break;case"g":P=M(L,P);break;case"path":P=M(L,P),L.hasAttribute("d")&&(ct=s(L));break;case"rect":P=M(L,P),ct=c(L);break;case"polygon":P=M(L,P),ct=l(L);break;case"polyline":P=M(L,P),ct=h(L);break;case"circle":P=M(L,P),ct=d(L);break;case"ellipse":P=M(L,P),ct=u(L);break;case"line":P=M(L,P),ct=f(L);break;case"defs":F=!0;break;case"use":P=M(L,P);let G=(L.getAttributeNS("http://www.w3.org/1999/xlink","href")||L.getAttribute("href")||"").substring(1),I=L.viewportElement.getElementById(G);I?n(I,P):console.warn("SVGLoader: 'use node' references non-existent node id: "+G);break;default:}if(ct){P.fill!==void 0&&P.fill!=="none"&&!P.fill.startsWith("url")&&ct.color.setStyle(P.fill,ur),S(ct,bt),nt.push(ct);let T=Object.assign({},P);T.strokeWidth=P.strokeWidth*ot(bt),ct.userData={node:L,style:T,transform:bt.clone(),gradients:X}}let ft=L.childNodes;for(let T=0;T<ft.length;T++){let G=ft[T];F&&G.nodeName!=="style"&&G.nodeName!=="defs"||n(G,P)}C&&(Y.pop(),Y.length>0?bt.copy(Y[Y.length-1]):bt.identity())}function s(L){let P=new ln,C=new xt,F=new xt,ct=new xt,ft=!1,T=L.getAttribute("d");if(T===""||T==="none")return null;let G=T.match(/[a-df-z][^a-df-z]*/ig);for(let I=0,K=G.length;I<K;I++){let Z=G[I],ht=Z.charAt(0),ut=Z.slice(1).trim();ft===!0&&(ht!=="M"&&ht!=="m"&&ht!=="Z"&&ht!=="z"&&P.moveTo(ct.x,ct.y),ft=!1);let B;switch(ht){case"M":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2)C.x=B[z+0],C.y=B[z+1],F.x=C.x,F.y=C.y,z===0?P.moveTo(C.x,C.y):P.lineTo(C.x,C.y),z===0&&ct.copy(C);break;case"H":B=p(ut);for(let z=0,_t=B.length;z<_t;z++)C.x=B[z],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"V":B=p(ut);for(let z=0,_t=B.length;z<_t;z++)C.y=B[z],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"L":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2)C.x=B[z+0],C.y=B[z+1],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"C":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=6)P.bezierCurveTo(B[z+0],B[z+1],B[z+2],B[z+3],B[z+4],B[z+5]),F.x=B[z+2],F.y=B[z+3],C.x=B[z+4],C.y=B[z+5];break;case"S":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=4)P.bezierCurveTo(m(C.x,F.x),m(C.y,F.y),B[z+0],B[z+1],B[z+2],B[z+3]),F.x=B[z+0],F.y=B[z+1],C.x=B[z+2],C.y=B[z+3];break;case"Q":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=4)P.quadraticCurveTo(B[z+0],B[z+1],B[z+2],B[z+3]),F.x=B[z+0],F.y=B[z+1],C.x=B[z+2],C.y=B[z+3];break;case"T":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2){let U=m(C.x,F.x),Kt=m(C.y,F.y);P.quadraticCurveTo(U,Kt,B[z+0],B[z+1]),F.x=U,F.y=Kt,C.x=B[z+0],C.y=B[z+1]}break;case"A":B=p(ut,[3,4],7);for(let z=0,_t=B.length;z<_t;z+=7){if(B[z+5]==C.x&&B[z+6]==C.y)continue;let U=C.clone();C.x=B[z+5],C.y=B[z+6],F.x=C.x,F.y=C.y,a(P,B[z],B[z+1],B[z+2],B[z+3],B[z+4],U,C)}break;case"m":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2)C.x+=B[z+0],C.y+=B[z+1],F.x=C.x,F.y=C.y,z===0?P.moveTo(C.x,C.y):P.lineTo(C.x,C.y),z===0&&ct.copy(C);break;case"h":B=p(ut);for(let z=0,_t=B.length;z<_t;z++)C.x+=B[z],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"v":B=p(ut);for(let z=0,_t=B.length;z<_t;z++)C.y+=B[z],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"l":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2)C.x+=B[z+0],C.y+=B[z+1],F.x=C.x,F.y=C.y,P.lineTo(C.x,C.y);break;case"c":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=6)P.bezierCurveTo(C.x+B[z+0],C.y+B[z+1],C.x+B[z+2],C.y+B[z+3],C.x+B[z+4],C.y+B[z+5]),F.x=C.x+B[z+2],F.y=C.y+B[z+3],C.x+=B[z+4],C.y+=B[z+5];break;case"s":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=4)P.bezierCurveTo(m(C.x,F.x),m(C.y,F.y),C.x+B[z+0],C.y+B[z+1],C.x+B[z+2],C.y+B[z+3]),F.x=C.x+B[z+0],F.y=C.y+B[z+1],C.x+=B[z+2],C.y+=B[z+3];break;case"q":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=4)P.quadraticCurveTo(C.x+B[z+0],C.y+B[z+1],C.x+B[z+2],C.y+B[z+3]),F.x=C.x+B[z+0],F.y=C.y+B[z+1],C.x+=B[z+2],C.y+=B[z+3];break;case"t":B=p(ut);for(let z=0,_t=B.length;z<_t;z+=2){let U=m(C.x,F.x),Kt=m(C.y,F.y);P.quadraticCurveTo(U,Kt,C.x+B[z+0],C.y+B[z+1]),F.x=U,F.y=Kt,C.x=C.x+B[z+0],C.y=C.y+B[z+1]}break;case"a":B=p(ut,[3,4],7);for(let z=0,_t=B.length;z<_t;z+=7){if(B[z+5]==0&&B[z+6]==0)continue;let U=C.clone();C.x+=B[z+5],C.y+=B[z+6],F.x=C.x,F.y=C.y,a(P,B[z],B[z+1],B[z+2],B[z+3],B[z+4],U,C)}break;case"Z":case"z":P.currentPath.autoClose=!0,P.currentPath.curves.length>0&&(C.copy(ct),P.currentPath.currentPoint.copy(C),ft=!0);break;default:console.warn(Z)}}return P}function r(L){if(!(!L.sheet||!L.sheet.cssRules||!L.sheet.cssRules.length))for(let P=0;P<L.sheet.cssRules.length;P++){let C=L.sheet.cssRules[P];if(C.type!==1)continue;let F=C.selectorText.split(/,/gm).filter(Boolean).map(ft=>ft.trim()),ct={};for(let ft=0;ft<C.style.length;ft++){let T=C.style[ft];ct[T]=C.style.getPropertyValue(T)}for(let ft=0;ft<F.length;ft++)at[F[ft]]=Object.assign(at[F[ft]]||{},ct)}}function a(L,P,C,F,ct,ft,T,G){if(P==0||C==0){L.lineTo(G.x,G.y);return}F=F*Math.PI/180,P=Math.abs(P),C=Math.abs(C);let I=(T.x-G.x)/2,K=(T.y-G.y)/2,Z=Math.cos(F)*I+Math.sin(F)*K,ht=-Math.sin(F)*I+Math.cos(F)*K,ut=P*P,B=C*C,z=Z*Z,_t=ht*ht,U=z/ut+_t/B;if(U>1){let $=Math.sqrt(U);P=$*P,C=$*C,ut=P*P,B=C*C}let Kt=ut*_t+B*z,Jt=(ut*B-Kt)/Kt,ee=Math.sqrt(Math.max(0,Jt));ct===ft&&(ee=-ee);let yt=ee*P*ht/C,oe=-ee*C*Z/P,Vt=Math.cos(F)*yt-Math.sin(F)*oe+(T.x+G.x)/2,qt=Math.sin(F)*yt+Math.cos(F)*oe+(T.y+G.y)/2,w=o(1,0,(Z-yt)/P,(ht-oe)/C),x=o((Z-yt)/P,(ht-oe)/C,(-Z-yt)/P,(-ht-oe)/C)%(Math.PI*2);L.currentPath.absellipse(Vt,qt,P,C,w,w+x,ft===0,F)}function o(L,P,C,F){let ct=L*C+P*F,ft=Math.sqrt(L*L+P*P)*Math.sqrt(C*C+F*F),T=Math.acos(Math.max(-1,Math.min(1,ct/ft)));return L*F-P*C<0&&(T=-T),T}function c(L){let P=v(L.getAttribute("x")||0),C=v(L.getAttribute("y")||0),F=v(L.getAttribute("rx")||L.getAttribute("ry")||0),ct=v(L.getAttribute("ry")||L.getAttribute("rx")||0),ft=v(L.getAttribute("width")),T=v(L.getAttribute("height")),G=1-.551915024494,I=new ln;return I.moveTo(P+F,C),I.lineTo(P+ft-F,C),(F!==0||ct!==0)&&I.bezierCurveTo(P+ft-F*G,C,P+ft,C+ct*G,P+ft,C+ct),I.lineTo(P+ft,C+T-ct),(F!==0||ct!==0)&&I.bezierCurveTo(P+ft,C+T-ct*G,P+ft-F*G,C+T,P+ft-F,C+T),I.lineTo(P+F,C+T),(F!==0||ct!==0)&&I.bezierCurveTo(P+F*G,C+T,P,C+T-ct*G,P,C+T-ct),I.lineTo(P,C+ct),(F!==0||ct!==0)&&I.bezierCurveTo(P,C+ct*G,P+F*G,C,P+F,C),I}function l(L){function P(ft,T,G){let I=v(T),K=v(G);ct===0?F.moveTo(I,K):F.lineTo(I,K),ct++}let C=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new ln,ct=0;return L.getAttribute("points").replace(C,P),F.currentPath.autoClose=!0,F}function h(L){function P(ft,T,G){let I=v(T),K=v(G);ct===0?F.moveTo(I,K):F.lineTo(I,K),ct++}let C=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new ln,ct=0;return L.getAttribute("points").replace(C,P),F.currentPath.autoClose=!1,F}function d(L){let P=v(L.getAttribute("cx")||0),C=v(L.getAttribute("cy")||0),F=v(L.getAttribute("r")||0),ct=new yn;ct.absarc(P,C,F,0,Math.PI*2);let ft=new ln;return ft.subPaths.push(ct),ft}function u(L){let P=v(L.getAttribute("cx")||0),C=v(L.getAttribute("cy")||0),F=v(L.getAttribute("rx")||0),ct=v(L.getAttribute("ry")||0),ft=new yn;ft.absellipse(P,C,F,ct,0,Math.PI*2);let T=new ln;return T.subPaths.push(ft),T}function f(L){let P=v(L.getAttribute("x1")||0),C=v(L.getAttribute("y1")||0),F=v(L.getAttribute("x2")||0),ct=v(L.getAttribute("y2")||0),ft=new ln;return ft.moveTo(P,C),ft.lineTo(F,ct),ft.currentPath.autoClose=!1,ft}function g(L){let P="http://www.w3.org/1999/xlink",C=L.querySelectorAll("linearGradient, radialGradient"),F=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ct={};for(let T of C){let G=T.getAttribute("id");if(!G)continue;let I={type:T.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},K=T.getAttributeNS(P,"href")||T.getAttribute("href")||"";K.startsWith("#")&&(I.href=K.substring(1));for(let ht of F)T.hasAttribute(ht)&&(I.attrs[ht]=T.getAttribute(ht));let Z=T.querySelectorAll("stop");if(Z.length>0){I.stops=[];for(let ht of Z){let ut=ht.getAttribute("stop-color");!ut&&ht.style&&(ut=ht.style["stop-color"]),ut||(ut="#000");let B=ht.getAttribute("stop-opacity");(B===null||B==="")&&ht.style&&(B=ht.style["stop-opacity"]),B=B===null||B===""||B===void 0?1:Math.max(0,Math.min(1,parseFloat(B)));let z=Math.max(0,Math.min(1,parseFloat(ht.getAttribute("offset")||"0")));I.stops.push({offset:z,color:ut,opacity:B})}}ct[G]=I}function ft(T,G){let I=ct[T];if(!I||G.has(T))return I;if(G.add(T),I.href&&ct[I.href]){let K=ft(I.href,G);if(K){I.stops||(I.stops=K.stops);for(let Z in K.attrs)Z in I.attrs||(I.attrs[Z]=K.attrs[Z])}}return I}for(let T in ct)ft(T,new Set);for(let T in ct){let ht=function(ut){return typeof ut!="string"?0:ut.endsWith("%")?parseFloat(ut)/100:v(ut)},G=ct[T],I=G.attrs,K=I.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Z={type:G.type,gradientUnits:K,spreadMethod:I.spreadMethod==="reflect"||I.spreadMethod==="repeat"?I.spreadMethod:"pad",gradientTransform:null,stops:(G.stops||[]).slice().sort((ut,B)=>ut.offset-B.offset)};if(I.gradientTransform&&(Z.gradientTransform=new Ht,_(I.gradientTransform,Z.gradientTransform)),G.type==="linearGradient")Z.x1=I.x1!==void 0?ht(I.x1):0,Z.y1=I.y1!==void 0?ht(I.y1):0,Z.x2=I.x2!==void 0?ht(I.x2):K==="objectBoundingBox"?1:0,Z.y2=I.y2!==void 0?ht(I.y2):0;else{let ut=K==="objectBoundingBox"?.5:0,B=K==="objectBoundingBox"?.5:0;Z.cx=I.cx!==void 0?ht(I.cx):ut,Z.cy=I.cy!==void 0?ht(I.cy):ut,Z.r=I.r!==void 0?ht(I.r):B,Z.fx=I.fx!==void 0?ht(I.fx):Z.cx,Z.fy=I.fy!==void 0?ht(I.fy):Z.cy}X[T]=Z}}function M(L,P){P=Object.assign({},P);let C={};if(L.hasAttribute("class")){let T=L.getAttribute("class").split(/\s/).filter(Boolean).map(G=>G.trim());for(let G=0;G<T.length;G++)C=Object.assign(C,at["."+T[G]])}L.hasAttribute("id")&&(C=Object.assign(C,at["#"+L.getAttribute("id")]));function F(T,G,I){I===void 0&&(I=function(Z){return Z}),L.hasAttribute(T)&&(P[G]=I(L.getAttribute(T))),C[T]&&(P[G]=I(C[T])),L.style&&L.style[T]!==""&&(P[G]=I(L.style[T]))}function ct(T){return Math.max(0,Math.min(1,v(T)))}function ft(T){return Math.max(0,v(T))}return F("fill","fill"),F("fill-opacity","fillOpacity",ct),F("fill-rule","fillRule"),F("opacity","opacity",ct),F("stroke","stroke"),F("stroke-opacity","strokeOpacity",ct),F("stroke-width","strokeWidth",ft),F("stroke-linejoin","strokeLineJoin"),F("stroke-linecap","strokeLineCap"),F("stroke-miterlimit","strokeMiterLimit",ft),F("visibility","visibility"),P}function m(L,P){return L-(P-L)}function p(L,P,C){if(typeof L!="string")throw new TypeError("Invalid input: "+typeof L);let F={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ct=0,ft=1,T=2,G=3,I=ct,K=!0,Z="",ht="",ut=[];function B(Kt,Jt,ee){let yt=new SyntaxError('Unexpected character "'+Kt+'" at index '+Jt+".");throw yt.partial=ee,yt}function z(){Z!==""&&(ht===""?ut.push(Number(Z)):ut.push(Number(Z)*Math.pow(10,Number(ht)))),Z="",ht=""}let _t,U=L.length;for(let Kt=0;Kt<U;Kt++){if(_t=L[Kt],Array.isArray(P)&&P.includes(ut.length%C)&&F.FLAGS.test(_t)){I=ft,Z=_t,z();continue}if(I===ct){if(F.WHITESPACE.test(_t))continue;if(F.DIGIT.test(_t)||F.SIGN.test(_t)){I=ft,Z=_t;continue}if(F.POINT.test(_t)){I=T,Z=_t;continue}F.COMMA.test(_t)&&(K&&B(_t,Kt,ut),K=!0)}if(I===ft){if(F.DIGIT.test(_t)){Z+=_t;continue}if(F.POINT.test(_t)){Z+=_t,I=T;continue}if(F.EXP.test(_t)){I=G;continue}F.SIGN.test(_t)&&Z.length===1&&F.SIGN.test(Z[0])&&B(_t,Kt,ut)}if(I===T){if(F.DIGIT.test(_t)){Z+=_t;continue}if(F.EXP.test(_t)){I=G;continue}F.POINT.test(_t)&&Z[Z.length-1]==="."&&B(_t,Kt,ut)}if(I===G){if(F.DIGIT.test(_t)){ht+=_t;continue}if(F.SIGN.test(_t)){if(ht===""){ht+=_t;continue}ht.length===1&&F.SIGN.test(ht)&&B(_t,Kt,ut)}}F.WHITESPACE.test(_t)?(z(),I=ct,K=!1):F.COMMA.test(_t)?(z(),I=ct,K=!0):F.SIGN.test(_t)?(z(),I=ft,Z=_t):F.POINT.test(_t)?(z(),I=T,Z=_t):B(_t,Kt,ut)}return z(),ut}let b=["mm","cm","in","pt","pc","px"],A={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(L){let P="px";if(typeof L=="string"||L instanceof String)for(let F=0,ct=b.length;F<ct;F++){let ft=b[F];if(L.endsWith(ft)){P=ft,L=L.substring(0,L.length-ft.length);break}}let C;return P==="px"&&e.defaultUnit!=="px"?C=A.in[e.defaultUnit]/e.defaultDPI:(C=A[P][e.defaultUnit],C<0&&(C=A[P].in*e.defaultDPI)),C*parseFloat(L)}function R(L){if(!(L.hasAttribute("transform")||L.nodeName==="use"&&(L.hasAttribute("x")||L.hasAttribute("y"))))return null;let P=E(L);return Y.length>0&&P.premultiply(Y[Y.length-1]),bt.copy(P),Y.push(P),P}function E(L){let P=new Ht;if(L.nodeName==="use"&&(L.hasAttribute("x")||L.hasAttribute("y"))){let C=v(L.getAttribute("x")||0),F=v(L.getAttribute("y")||0);P.makeTranslation(C,F)}return L.hasAttribute("transform")&&_(L.getAttribute("transform"),P),P}function _(L,P){let C=j,F=L.split(")");for(let ct=F.length-1;ct>=0;ct--){let ft=F[ct].trim();if(ft==="")continue;let T=ft.indexOf("("),G=ft.length;if(T>0&&T<G){let I=ft.slice(0,T),K=p(ft.slice(T+1));switch(C.identity(),I){case"translate":if(K.length>=1){let Z=K[0],ht=0;K.length>=2&&(ht=K[1]),C.makeTranslation(Z,ht)}break;case"rotate":if(K.length>=1){let Z=0,ht=0,ut=0;Z=K[0]*Math.PI/180,K.length>=3&&(ht=K[1],ut=K[2]),st.makeTranslation(-ht,-ut),et.makeRotation(Z),Mt.multiplyMatrices(et,st),st.makeTranslation(ht,ut),C.multiplyMatrices(st,Mt)}break;case"scale":if(K.length>=1){let Z=K[0],ht=Z;K.length>=2&&(ht=K[1]),C.makeScale(Z,ht)}break;case"skewX":K.length===1&&C.set(1,Math.tan(K[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":K.length===1&&C.set(1,0,0,Math.tan(K[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":K.length===6&&C.set(K[0],K[2],K[4],K[1],K[3],K[5],0,0,1);break}P.premultiply(C)}}return P}function S(L,P){function C(T){it.set(T.x,T.y,1).applyMatrix3(P),T.set(it.x,it.y)}function F(T){let G=T.xRadius,I=T.yRadius,K=Math.cos(T.aRotation),Z=Math.sin(T.aRotation),ht=new q(G*K,G*Z,0),ut=new q(-I*Z,I*K,0),B=ht.applyMatrix3(P),z=ut.applyMatrix3(P),_t=j.set(B.x,z.x,0,B.y,z.y,0,0,0,1),U=st.copy(_t).invert(),ee=et.copy(U).transpose().multiply(U).elements,yt=N(ee[0],ee[1],ee[4]),oe=Math.sqrt(yt.rt1),Vt=Math.sqrt(yt.rt2);if(T.xRadius=1/oe,T.yRadius=1/Vt,T.aRotation=Math.atan2(yt.sn,yt.cs),!((T.aEndAngle-T.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let w=st.set(oe,0,0,0,Vt,0,0,0,1),x=et.set(yt.cs,yt.sn,0,-yt.sn,yt.cs,0,0,0,1),$=w.multiply(x).multiply(_t),vt=gt=>{let{x:wt,y:Ct}=new q(Math.cos(gt),Math.sin(gt),0).applyMatrix3($);return Math.atan2(Ct,wt)};T.aStartAngle=vt(T.aStartAngle),T.aEndAngle=vt(T.aEndAngle),W(P)&&(T.aClockwise=!T.aClockwise)}}function ct(T){let G=V(P),I=H(P);T.xRadius*=G,T.yRadius*=I;let K=G>Number.EPSILON?Math.atan2(P.elements[1],P.elements[0]):Math.atan2(-P.elements[3],P.elements[4]);T.aRotation+=K,W(P)&&(T.aStartAngle*=-1,T.aEndAngle*=-1,T.aClockwise=!T.aClockwise)}let ft=L.subPaths;for(let T=0,G=ft.length;T<G;T++){let K=ft[T].curves;for(let Z=0;Z<K.length;Z++){let ht=K[Z];ht.isLineCurve?(C(ht.v1),C(ht.v2)):ht.isCubicBezierCurve?(C(ht.v0),C(ht.v1),C(ht.v2),C(ht.v3)):ht.isQuadraticBezierCurve?(C(ht.v0),C(ht.v1),C(ht.v2)):ht.isEllipseCurve&&(Ut.set(ht.aX,ht.aY),C(Ut),ht.aX=Ut.x,ht.aY=Ut.y,O(P)?F(ht):ct(ht))}}}function W(L){let P=L.elements;return P[0]*P[4]-P[1]*P[3]<0}function O(L){let P=L.elements,C=P[0]*P[3]+P[1]*P[4];if(C===0)return!1;let F=V(L),ct=H(L);return Math.abs(C/(F*ct))>Number.EPSILON}function V(L){let P=L.elements;return Math.sqrt(P[0]*P[0]+P[1]*P[1])}function H(L){let P=L.elements;return Math.sqrt(P[3]*P[3]+P[4]*P[4])}function ot(L){let P=L.elements,C=P[0]*P[4]-P[1]*P[3];return Math.sqrt(Math.abs(C))}function N(L,P,C){let F,ct,ft,T,G,I=L+C,K=L-C,Z=Math.sqrt(K*K+4*P*P);return I>0?(F=.5*(I+Z),G=1/F,ct=L*G*C-P*G*P):I<0?ct=.5*(I-Z):(F=.5*Z,ct=-.5*Z),K>0?ft=K+Z:ft=K-Z,Math.abs(ft)>2*Math.abs(P)?(G=-2*P/ft,T=1/Math.sqrt(1+G*G),ft=G*T):Math.abs(P)===0?(ft=1,T=0):(G=-.5*ft/P,ft=1/Math.sqrt(1+G*G),T=G*ft),K>0&&(G=ft,ft=-T,T=G),{rt1:F,rt2:ct,cs:ft,sn:T}}let nt=[],at={},X={},Y=[],j=new Ht,st=new Ht,et=new Ht,Mt=new Ht,Ut=new xt,it=new q,bt=new Ht,Et=new DOMParser().parseFromString(t,"image/svg+xml");return g(Et),n(Et.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:nt,gradients:X,xml:Et.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=nu.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=S0(o,t)}let a=new xn({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:Ve,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(nu.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new xn({color:new $t().setStyle(e.stroke,ur),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:Ve,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let c=new on;return c.setAttribute("position",new Ae(r,3)),c.setAttribute("normal",new Ae(a,3)),c.setAttribute("uv",new Ae(o,2)),c}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,c){let l=new xt,h=new xt,d=new xt,u=new xt,f=new xt,g=new xt,M=new xt,m=new xt,p=new xt,b=new xt,A=new xt,v=new xt,R=new xt,E=new xt,_=new xt,S=new xt,W=new xt;n=n!==void 0?n:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,t=ft(t);let O=t.length;if(O<2)return 0;let V=t[0].equals(t[O-1]),H,ot=t[0],N,nt=e.strokeWidth/2,at=1/(O-1),X=0,Y,j,st,et,Mt=!1,Ut=0,it=c*3,bt=c*2;Et(t[0],t[1],l).multiplyScalar(nt),m.copy(t[0]).sub(l),p.copy(t[0]).add(l),b.copy(m),A.copy(p);for(let T=1;T<O;T++){H=t[T],T===O-1?V?N=t[1]:N=void 0:N=t[T+1];let G=l;if(Et(ot,H,G),d.copy(G).multiplyScalar(nt),v.copy(H).sub(d),R.copy(H).add(d),Y=X+at,j=!1,N!==void 0){Et(H,N,h),d.copy(h).multiplyScalar(nt),E.copy(H).sub(d),_.copy(H).add(d),st=!0,d.subVectors(N,ot),G.dot(d)<0&&(st=!1),T===1&&(Mt=st),d.subVectors(N,H),d.normalize();let I=Math.abs(G.dot(d));if(I>Number.EPSILON){let K=nt/I;d.multiplyScalar(-K),u.subVectors(H,ot),f.copy(u).setLength(K).add(d),S.copy(f).negate();let Z=f.length(),ht=u.length();u.divideScalar(ht),g.subVectors(N,H);let ut=g.length();if(g.divideScalar(ut),u.dot(S)<ht&&g.dot(S)<ut&&(j=!0),W.copy(f).add(H),S.add(H),j){let B=st?p:m,z=(W.x-B.x)*(S.y-B.y)-(W.y-B.y)*(S.x-B.x);(st&&z<0||!st&&z>0)&&S.copy(B)}switch(et=!1,j?st?(_.copy(S),R.copy(S)):(E.copy(S),v.copy(S)):P(),e.strokeLineJoin){case"bevel":C(st,j,Y);break;case"round":F(st,j),st?L(H,v,E,Y,0):L(H,_,R,Y,1);break;default:let B=nt*e.strokeMiterLimit/Z;if(B<1)if(e.strokeLineJoin!=="miter-clip"){C(st,j,Y);break}else F(st,j),st?(g.subVectors(W,v).multiplyScalar(B).add(v),M.subVectors(W,E).multiplyScalar(B).add(E),J(v,Y,0),J(g,Y,0),J(H,Y,.5),J(H,Y,.5),J(g,Y,0),J(M,Y,0),J(H,Y,.5),J(M,Y,0),J(E,Y,0)):(g.subVectors(W,R).multiplyScalar(B).add(R),M.subVectors(W,_).multiplyScalar(B).add(_),J(R,Y,1),J(g,Y,1),J(H,Y,.5),J(H,Y,.5),J(g,Y,1),J(M,Y,1),J(H,Y,.5),J(M,Y,1),J(_,Y,1));else j?(st?(J(p,X,1),J(m,X,0),J(W,Y,0),J(p,X,1),J(W,Y,0),J(S,Y,1)):(J(p,X,1),J(m,X,0),J(W,Y,1),J(m,X,0),J(S,Y,0),J(W,Y,1)),st?E.copy(W):_.copy(W)):st?(J(v,Y,0),J(W,Y,0),J(H,Y,.5),J(H,Y,.5),J(W,Y,0),J(E,Y,0)):(J(R,Y,1),J(W,Y,1),J(H,Y,.5),J(H,Y,.5),J(W,Y,1),J(_,Y,1)),et=!0;break}}else P()}else P();!V&&T===O-1&&ct(t[0],b,A,st,!0,X),X=Y,ot=H,m.copy(E),p.copy(_)}if(!V)ct(H,v,R,st,!1,Y);else if(j&&r){let T=W,G=S;Mt!==st&&(T=S,G=W),st?(et||Mt)&&(G.toArray(r,0),G.toArray(r,9),et&&T.toArray(r,3)):(et||!Mt)&&(G.toArray(r,3),G.toArray(r,9),et&&T.toArray(r,0))}if(r){let T=[new xt,new xt,new xt],G=c*3;for(let I=G;I<it;I+=9)T[0].set(r[I],r[I+1]),T[1].set(r[I+3],r[I+4]),T[2].set(r[I+6],r[I+7]),pn.area(T)<0&&(r[I+3]=T[0].x,r[I+4]=T[0].y)}return Ut;function Et(T,G,I){return I.subVectors(G,T),I.set(-I.y,I.x).normalize()}function J(T,G,I){r&&(r[it]=T.x,r[it+1]=T.y,r[it+2]=0,a&&(a[it]=0,a[it+1]=0,a[it+2]=1),it+=3,o&&(o[bt]=G,o[bt+1]=I,bt+=2)),Ut+=3}function L(T,G,I,K,Z){l.copy(G).sub(T).normalize(),h.copy(I).sub(T).normalize();let ht=Math.PI,ut=l.dot(h);Math.abs(ut)<1&&(ht=Math.abs(Math.acos(ut))),ht/=n,d.copy(G);for(let B=0,z=n-1;B<z;B++)u.copy(d).rotateAround(T,ht),J(d,K,Z),J(u,K,Z),J(T,K,.5),d.copy(u);J(d,K,Z),J(I,K,Z),J(T,K,.5)}function P(){J(p,X,1),J(m,X,0),J(v,Y,0),J(p,X,1),J(v,Y,0),J(R,Y,1)}function C(T,G,I){G?T?(J(p,X,1),J(m,X,0),J(v,Y,0),J(p,X,1),J(v,Y,0),J(S,Y,1),J(v,I,0),J(E,I,0),J(S,I,.5)):(J(p,X,1),J(m,X,0),J(R,Y,1),J(m,X,0),J(S,Y,0),J(R,Y,1),J(R,I,1),J(S,I,0),J(_,I,1)):T?(J(v,I,0),J(E,I,0),J(H,I,.5)):(J(R,I,1),J(_,I,0),J(H,I,.5))}function F(T,G){G&&(T?(J(p,X,1),J(m,X,0),J(v,Y,0),J(p,X,1),J(v,Y,0),J(S,Y,1),J(v,X,0),J(H,Y,.5),J(S,Y,1),J(H,Y,.5),J(E,X,0),J(S,Y,1)):(J(p,X,1),J(m,X,0),J(R,Y,1),J(m,X,0),J(S,Y,0),J(R,Y,1),J(R,X,1),J(S,Y,0),J(H,Y,.5),J(H,Y,.5),J(S,Y,0),J(_,X,1)))}function ct(T,G,I,K,Z,ht){switch(e.strokeLineCap){case"round":Z?L(T,I,G,ht,.5):L(T,G,I,ht,.5);break;case"square":if(Z)l.subVectors(G,T),h.set(l.y,-l.x),d.addVectors(l,h).add(T),u.subVectors(h,l).add(T),K?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{l.subVectors(I,T),h.set(l.y,-l.x),d.addVectors(l,h).add(T),u.subVectors(h,l).add(T);let ut=r.length;K?(d.toArray(r,ut-3),u.toArray(r,ut-6),u.toArray(r,ut-12)):(u.toArray(r,ut-6),d.toArray(r,ut-3),u.toArray(r,ut-12))}break;default:break}}function ft(T){let G=!1;for(let K=1,Z=T.length-1;K<Z;K++)if(T[K].distanceTo(T[K+1])<s){G=!0;break}if(!G)return T;let I=[];I.push(T[0]);for(let K=1,Z=T.length-1;K<Z;K++)T[K].distanceTo(T[K+1])>=s&&I.push(T[K]);return I.push(T[T.length-1]),I}}},nu=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function S0(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=b0(t,n),r===null))return null;function a(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),c;if(i.type==="linearGradient"){o.width=e,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,e,0);iu(u,i.stops),d.fillStyle=u,d.fillRect(0,0,e,1);let f=new q,g=new q;a(i.x1,i.y1,f),a(i.x2,i.y2,g);let M=g.x-f.x,m=g.y-f.y,p=M*M+m*m||1e-20,b=M/p,A=m/p,v=-(b*f.x+A*f.y);c=new Ht().set(b,A,v,0,0,.5,0,0,1)}else{let d=i.cx,u=i.cy,f=i.fx,g=i.fy,M=i.r;if(i.gradientTransform){let S=new q;S.set(d,u,1).applyMatrix3(i.gradientTransform),d=S.x,u=S.y,S.set(f,g,1).applyMatrix3(i.gradientTransform),f=S.x,g=S.y}if(s&&(d=r.minX+d*r.width,u=r.minY+u*r.height,f=r.minX+f*r.width,g=r.minY+g*r.height,M=M*Math.sqrt((r.width*r.width+r.height*r.height)/2)),M<=0)return null;o.width=e,o.height=e;let m=o.getContext("2d"),p=d-M,b=u-M,A=2*M,v=e/A;m.setTransform(v,0,0,v,-p*v,-b*v);let R=m.createRadialGradient(f,g,0,d,u,M);iu(R,i.stops),m.fillStyle=R,m.fillRect(p,b,A,A);let E=n?n.clone().invert():new Ht;c=new Ht().set(1/A,0,-p/A,0,1/A,-b/A,0,0,1).multiply(E)}let l=new Is(o);l.colorSpace=ur,l.flipY=!1,l.matrixAutoUpdate=!1,l.matrix=c;let h=i.spreadMethod==="reflect"?Vi:i.spreadMethod==="repeat"?zi:$e;return l.wrapS=h,l.wrapT=h,l}function b0(i,t){let e=t?t.clone().invert():null,n=new xt,s=new Ki;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function iu(i,t){let e=new $t;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,ur);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(ur));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var ho=class extends ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new jn;t.deleteAttribute("uv");let e=new On({side:Ie}),n=new On,s=new $s(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ge(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Rs(t,n,6),o=new Pe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ge(t,rs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ge(t,rs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ge(t,rs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ge(t,rs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ge(t,rs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ge(t,rs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rs(i){return new Hs({color:0,emissive:16777215,emissiveIntensity:i})}var su=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:cc="http://creativecommons.org/ns#"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   version="1.0"
   width="142"
   height="144"
   id="svg2"
   inkscape:version="0.48.2 r9819"
   sodipodi:docname="FCB.svg">
  <metadata
     id="metadata44">
    <rdf:RDF>
      <cc:Work
         rdf:about="">
        <dc:format>image/svg+xml</dc:format>
        <dc:type
           rdf:resource="http://purl.org/dc/dcmitype/StillImage" />
      </cc:Work>
    </rdf:RDF>
  </metadata>
  <sodipodi:namedview
     pagecolor="#ffffff"
     bordercolor="#666666"
     borderopacity="1"
     objecttolerance="10"
     gridtolerance="10"
     guidetolerance="10"
     inkscape:pageopacity="0"
     inkscape:pageshadow="2"
     inkscape:window-width="1280"
     inkscape:window-height="962"
     id="namedview42"
     showgrid="false"
     inkscape:zoom="1.6388889"
     inkscape:cx="71"
     inkscape:cy="72"
     inkscape:window-x="-8"
     inkscape:window-y="-8"
     inkscape:window-maximized="1"
     inkscape:current-layer="svg2" />
  <defs
     id="defs4" />
  <g
     transform="translate(-111.77088,-91.029934)"
     id="layer1">
    <g
       transform="matrix(0.1892724,0,0,0.1892724,111.6987,62.603897)"
       id="g2427">
      <g
         transform="translate(2.485175,13.595533)"
         id="g2263">
        <g
           id="g2279">
          <path
             d="M 74.6435,174.44821 C 124.7253,196.43128 206.9224,193.82841 262.0544,152.22012 C 339.14427,208.70411 413.33871,202.90565 484.08109,152.22012 C 531.2457,186.31197 603.86063,200.86803 671.99683,175.16368 L 702.542,217.60323 C 622.89313,324.04748 652.37631,425.79403 734.52965,515.33515 L 700.03211,550.31438 C 707.84694,779.89493 530.03406,834.70757 427.92962,840.39844 L 373.03309,885.31318 L 318.54631,841.06766 C 136.2595,825.32542 40.0155,729.15858 45.9697,550.90381 L 10.5,515.06777 C 79.804395,440.10464 131.8824,337.67107 42.855,217.5801 L 74.6435,174.44821 z"
             id="path2239"
             style="fill:#000000;fill-opacity:1;fill-rule:evenodd;stroke:#000000;stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1" />
          <path
             d="m 78.793674,546.28135 586.549466,0 c 15.41589,162.31066 -87.70535,249.97878 -244.51339,258.59808 l -99.64274,0.2519 C 171.16375,794.34673 59.391894,715.13788 78.793674,546.28135 z"
             id="path5105"
             style="fill:#004d98;fill-opacity:1;fill-rule:evenodd;stroke:none"
             inkscape:connector-curvature="0" />
          <rect
             width="83.085953"
             height="259.36292"
             x="331.65045"
             y="548.23254"
             id="rect6076"
             style="fill:#a50044;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          <g
             transform="translate(-0.132,0)"
             id="g6100">
            <rect
               width="83.085953"
               height="231.79605"
               x="166.4175"
               y="548.23254"
               id="rect6088"
               style="fill:#a50044;fill-opacity:1;fill-rule:nonzero;stroke:none" />
            <rect
               width="54.117386"
               height="23.876505"
               x="195.38606"
               y="768.1521"
               id="rect6092"
               style="fill:#a50044;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          </g>
          <g
             transform="translate(-0.132,0)"
             id="g6096">
            <rect
               width="83.085953"
               height="231.79605"
               x="496.20349"
               y="548.23254"
               id="rect6090"
               style="fill:#a50044;fill-opacity:1;fill-rule:nonzero;stroke:none" />
            <rect
               width="54.117386"
               height="23.876505"
               x="496.20349"
               y="768.1521"
               id="rect6094"
               style="fill:#a50044;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          </g>
          <path
             d="M 370.49148,228.07936 L 370.49148,458.45324 L 90.4986,460.47851 L 119.35863,349.59525 L 83.41017,216.9404 L 260.62086,194.15617 L 370.49148,228.07936 z"
             id="path4130"
             style="fill:#ffffff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1" />
          <path
             d="m 374.54201,228.07936 0,230.37388 279.99288,2.02527 L 625.67486,349.59525 661.62332,216.9404 484.41263,194.15617 374.54201,228.07936 z"
             id="path2187"
             style="fill:#ffed02;fill-opacity:1;fill-rule:evenodd;stroke:none"
             inkscape:connector-curvature="0" />
          <rect
             width="80.278473"
             height="256.30661"
             x="208.7043"
             y="200.71866"
             id="rect2169"
             style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          <rect
             width="80.278473"
             height="249.80124"
             x="296.32172"
             y="-370.49149"
             transform="matrix(0,1,-1,0,0,0)"
             id="rect3143"
             style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          <g
             transform="translate(-0.132,0)"
             id="g2174">
            <rect
               width="29.691183"
               height="236.46906"
               x="399.80099"
               y="218.88828"
               id="rect4118"
               style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
            <rect
               width="29.691183"
               height="253.96564"
               x="456.16339"
               y="201.94867"
               id="rect4120"
               style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
            <rect
               width="29.691183"
               height="240.18045"
               x="512.89478"
               y="216.26405"
               id="rect4122"
               style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
            <rect
               width="29.691183"
               height="231.16705"
               x="569.09595"
               y="225.06264"
               id="rect4124"
               style="fill:#db0030;fill-opacity:1;fill-rule:nonzero;stroke:none" />
          </g>
          <path
             d="m 261.58675,170.46875 c -51.70721,37.89943 -133.52929,41.88686 -180.500001,22.9375 l -18.8125,24.21875 c 80.707401,113.56087 34.33735,227.81001 -29.65625,297.78125 l 29.46875,31.1875 C 50.128749,717.75899 150.01692,816.75142 325.618,826.9375 l 47.59375,39.75 47.5,-40.375 c 102.26071,-1.76362 281.57006,-59.11544 262.25,-279.96875 l 29.625,-30.6875 C 637.43364,432.30967 611.53067,318.15118 684.14925,217.625 L 666.493,193.5625 c -64.25547,21.11651 -137.76523,9.41158 -182,-22.5625 -66.34791,47.53697 -150.60519,52.44398 -222.90625,-0.53125 z M 485.08675,203 c 39.8925,24.76946 83.97471,31.81752 159.96875,25.15625 -38.05401,65.84035 -42.16417,144.27357 -8.46875,220 l -527.375,-0.3125 c 28.36423,-67.66597 34.8722,-145.53027 -9.593751,-221.1875 54.812881,7.95793 108.356271,6.05118 161.750001,-23 C 333.79105,246.1714 408.29682,246.94911 485.08675,203 z m -394.593751,345.84375 565.531251,0 c 14.86323,156.49185 -84.56346,241.0022 -235.75,249.3125 l -96.09375,0.25 C 179.53551,788.00832 71.786769,711.64688 90.492999,548.84375 z"
             id="path4181"
             style="fill:#edbb00;fill-opacity:1;fill-rule:evenodd;stroke:#deb405;stroke-width:0.93788052px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"
             inkscape:connector-curvature="0" />
          <path
             d="M 99.008139,227.48004 C 143.4741,303.13727 136.96137,381.00016 108.59714,448.66613 L 635.96014,448.97787 C 602.2647,373.25144 606.38913,294.81703 644.44317,228.97668 C 568.44911,235.63795 524.37815,228.59666 484.48564,203.8272 C 407.6957,247.77631 333.16554,246.98161 260.74248,204.46646 C 207.34874,233.51764 153.82102,235.43797 99.008139,227.48004 z"
             id="path7096"
             style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
          <path
             d="M 90.487781,548.84325 L 656.00972,548.84325 C 670.87295,705.33515 571.44856,789.86045 420.26202,798.17075 L 324.19143,798.41355 C 179.54644,788.01565 71.781547,711.64635 90.487781,548.84325 z"
             id="path4112"
             style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
          <path
             d="M 372.69724,235.39281 L 372.69724,449.07702"
             id="path4134"
             style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
          <g
             id="g6097">
            <path
               d="m 391.55417,656.70959 a 57.377506,57.377506 0 1 1 -114.75501,0 57.377506,57.377506 0 1 1 114.75501,0 z"
               transform="matrix(1.3400123,0,0,1.3400123,-73.998605,-209.21101)"
               id="path2185"
               style="fill:#edbb00;fill-opacity:1;fill-rule:nonzero;stroke:#000000;stroke-width:3;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-opacity:1;stroke-dasharray:none;stroke-dashoffset:0"
               inkscape:connector-curvature="0" />
            <g
               id="g4131"
               style="stroke-width:3.5;stroke-miterlimit:4;stroke-dasharray:none">
              <path
                 d="M 329.44777,608.15941 C 320.47337,640.86862 314.90814,673.07544 340.79716,688.55097 C 358.88742,699.36468 371.11994,677.31109 374.50903,668.76676"
                 id="path3158"
                 style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
              <path
                 d="M 302.65058,701.79193 C 317.80699,701.10025 325.71585,699.85353 335.43773,685.08309"
                 id="path3160"
                 style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
            </g>
            <path
               d="M 373.87149,669.34111 C 389.08143,659.9919 402.60917,664.51579 408.89354,687.92044 C 423.69695,681.97207 437.96367,693.39681 441.68069,704.94454"
               id="path4141"
               style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
            <path
               d="M 409.2088,687.92044 C 397.97237,715.04865 368.41684,727.60692 326.92568,731.74173"
               id="path4143"
               style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
            <path
               d="M 373.8945,670.45345 C 364.55925,661.90517 350.19703,652.12285 371.12035,626.99168 C 362.2422,615.74132 359.82321,604.74932 371.42859,594.3183"
               id="path2191"
               style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
            <path
               d="M 450.3379,675.38529 C 436.68337,651.24725 404.90173,617.80042 371.12035,626.68344"
               id="path2193"
               style="fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
          </g>
        </g>
        <path
           d="M 266.30019,461.87951 L 266.30019,462.16076 L 252.33144,462.16076 L 252.33144,489.28576 L 252.33144,504.66076 L 252.33144,534.81701 L 267.42519,534.81701 L 267.42519,504.66076 L 288.95644,504.66076 L 288.95644,489.28576 L 267.42519,489.28576 L 267.42519,477.50451 L 304.58144,477.50451 L 304.58144,461.87951 L 266.30019,461.87951 z"
           id="rect2194"
           style="fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1" />
        <path
           d="M 380.56931,484.63927 L 394.11679,477.56447 C 385.46947,458.44401 350.40724,453.00655 338.87318,477.56447 C 326.97248,506.85671 339.62229,534.07048 362.65653,536.7218 C 377.29264,538.85314 388.89145,531.68822 393.81573,518.95955 L 380.41878,511.28265 C 376.85061,520.17284 363.2466,526.29165 352.87224,511.43317 C 349.67718,504.79392 348.85785,494.57373 352.42066,484.63927 C 360.92894,472.94913 373.36609,474.21448 380.56931,484.63927 z"
           id="path3176"
           style="fill:#000000;fill-rule:evenodd;stroke:#000000;stroke-width:0.2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1" />
        <path
           d="M 432.36269,462.06701 L 432.64394,535.37951 L 472.55019,535.22326 C 485.53526,533.40498 502.55819,512.14923 482.61269,495.62951 C 493.15753,486.33631 491.83598,466.45739 470.73769,462.22326 L 432.36269,462.06701 z M 447.70644,476.50451 L 467.58144,476.50451 C 476.32162,479.01977 473.72812,487.42238 467.86269,488.84826 L 447.70644,488.84826 L 447.70644,476.50451 z M 447.86269,503.16076 L 468.76894,503.44201 C 479.11021,506.52037 476.77489,518.30491 469.08144,520.31701 L 448.01894,520.16076 L 447.86269,503.16076 z"
           id="path5116"
           style="fill:#000000;fill-rule:evenodd;stroke:#000000;stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1" />
      </g>
    </g>
  </g>
</svg>
`;var ru="data:image/webp;base64,UklGRoRgAgBXRUJQVlA4WAoAAAAQAAAA7QMAdQMAQUxQSFBAAAABGUVtIzm68szxB7x99wBE9H8CVpxoDPOVwVYr+NU285gFnhvCNBY8H7G17vOQssCiiqxlUMU0qqg7ahXeAAtB2tKooAUFTAPMo6BtGynhD/u+bjsAETEBvLslbzlHKbee8ImGhi8k7EWUcsv+a1lDt+OoYhaAK5hdAPM7K6vYWnYsMA9wbYBbt2zbjjNwDM4/K9P/fwcw1/ubVXPOUX3450ugadMWgtnWzMCsVFkMXfbUkFmT2VWHzmBrZmBYCxqadR321CJoOmxrZGC2VSGYlRZ7GXQd6BbCYVsjgweXihmalTa7IXQddtWQqdnWzKJU7GUwtXHEBEwA1/f/3/tyJGlyHuW8Oec4YXPOi3LOGe3fsijnnBPLOeecc845Z3B+ne71+Z7Tn0ueqBt9ZLStg9poAmsV2xxQqdiilYpdmbVeaBe9Zdb6wYE9qFXM0LAKbg7oJ7PWG+2yp4x2ddnmLVYqNtTsyqxhN/rJsD/MA81aF3VDLysVWkOzKzOjlcyOGm3roDE0a102dAaVCrVhL7oytCJiAv6d+O/R/O2+/bft/jbNvyr+K/9yzfIetu94/R1WQ4JQiDj/pXk+fxbpRZLUrPJer3V93ekOMYABAfys1+oQALXqX7j5F+/h+k7f+bqXwSCS7iQrCU066TQIip7rPOd5nv+Zf+7erD6dLqtXYkCQTrqTdEKadDoQkdI6z3mu83meb27vvbpcn5JOZxljICQdOleThIDilVVlzao5rX/+9l6i+HnV63JZnTRNiDFXEtIQOruKlpaWKhEVa9b54T1AWZdLOk0U56w50c9WCOS0OumkE5IYY9JJ+Lm58u+7AjX1fYC11t8kCKJWzarbs/fwXB5cPzhdVhICSjFrzprlnJZlr14JaXo3nY5lqRQ/H5/9H8RnM1z9s1+++1+fJHRSu9btzb0563T93R5cTpfu9BKIFjXP53lbc87JbgjpNN1r9Wo6fa5zTetn5g79hV/4S9Mra1VZVs166r03p0eX1ZfT6XLq7k4ACovz+Xye55qzjDEhpNNZvVank9Scc34v7uBf4q9Y3d1a5Syr5tl7aS4Prh9c92WtaKxddjvdSadDFeV0ioFOpwNJzaqa5eLO/kX+RjopQKvK8nx7r0xO3/W0Ln25XNZl6nTOOUvA1d1rrdUXpZg1axJJOh2CzDknd+Mv8MLfAPEKnVR5/56YPDhlXda6rMu6LKucNb8nn+3vsi5rqVizZmGk091CuIu/+O+OYMoqS6us+izSSQNB03nJ6ZqQJOxaVvkqn9PT6dp1WWvRNCLuVp25u3/WJ39XCF5dIlR1d/rSa3WnY+P233jts5F1WYSEJIipn57P5etHu/8ETVD5aXnL+IHPhFxRRYlA0p1eO52WQZ3eb2MW0qeOIRCIyPN8Hv+AB9cPHvAW9ef5e3MVlgVIQnp30cFoV9syA7ksAipVVqG/NPv35/yHF7ulWhSlWqWWpRoRFvChc49eSYyKOrX4ddjH73r1H0BQS4qiLNVSq9SwiHCgzTt6JXyWYlH627Knf45/tBMVtSynNS3L0tLYBUA048ilCQgmIV7J3n7XP3VZIWRWVc3dmlXTqvId220021gLGkAMyQ61x/ix3+OfJkDtnmueazqn09ItwtLExEabZ/QlIYbdpOkYzT6DH1zpjpY6y6pZNVU1zCLEzEzpfcwvcmpiCCGETichofYaL73+6usfE0TUmjUnooiZicUXdHmeW5wWxEAghKQ7HQg/bL/tfvWrHwNFnDVn7biZiYVJGKkS3cZ8Yp1O1zQhEAkhAKH052cTPv/qq39zCJHdGBhERMxEaPQxaHnWOUSfTqfuJCFJMBhCK+rPxnb8SU+e/K1JkxASwGAQEZM2+ug06LHPHk6nS6ezS4cQDDuIvJWN+XM9evT3hzQEERhk13offQwa478wZ8iDR48eXVZIIoAiihRSzu/LFv2x19fXX5dORHWo/oZfSc3EzHdvy1whn3m0LuvSKwkBd3ajYn0/tuxb1y6+/AceI8IMDgfRq88SHjxZl9WXvizC1XKF35vN/eoP/NpeLaJVD+9BuDx6tHotRCylymL+EDb7dQwEEG/uOXh0vdZa3SCo1sts/P/2b4mJAfDGewwenFbvrhL1Z+AQ/BF/VSOmUG/uLehH3R0IVtWHOBB/mW+YVk3ndHK+p+BBr14QqPo4h+N7apY1q2Y57yl4tLJagHqeA/LlZ0Fq17q9h+B0ykqj5c/CQfnef6i7P4ubec/A5ZKVFZUfy4H5vlzlLO/fM9AAhvABDs0f+iWJSEnNulegoNDkV+Tw/Na/PYggnu8VUCmqczlA+IX+agBBbu8ZgDTNgfpRRSy9vb1HoOikc6h8wdcqlpZ1vjcAk07IYcJH0ZSlxfmegE4naT1QHnV3VAs83xuQTudgeetr6VAU6vQegAtJJxwqPP+xrKJQi5vxr1c66dRXHyr85L+GGLGYcw5/lySd7uJwfdJglFmTOfjlQRqQQ+ZH/kShsKZlOfY9s9aas+Z87wHDm1Yps6pgDn3rUa81a87ikP3if10tq6o0c+Q79equOWseNLwUglhFLAe+S6dTNevjh80XfFFnTa2JeDvypbvndH7hBw4avn93pjXPQecc92ZZhcrf9vMeNO+4f7koVoJkzlHvtuYsI/Tf+dIHDxh+mpuLoGHHmqPerFkIrrUev++A4RtbsRIpsOaYNx/fzrOl1Z11+fQBwwun0IlaWZ2qOeLx9On5XFaR7u6nP90Bw9tn9xLr3FfXHPC4fXjf0tnp5PKP/0wHDB+d64SUfenuS1ZrDXcALU7q6qqa+dspw1s5JWkoxRjL29ub27NDHZbuqqqunvGv/79Thve92iRRqQhYVlm3N/dHOizDFarQyDifNPD2B91LEBMjQlXp/fs3VMyhOxxwiAifOLz56HRNIFd2Ol1W1Zzn22vrhZwP/5JJnjo88/qrLzxLaJKk011l1TyfddB4b0UcBuCAm4idPLvvf+GZZ74yCZ1dIFPJiag9jxIOJHAIxHAy/9jLulzWFzXpdHdQMIho9NutgFMHxEXkdLr6Hb36yePuljh00CAlfabiDWIiIo6T/NMP7nd3QhwOVyV9bVq4iUmIOfwkgzdPb762LASAkO72GxVuJmaOE/6DL3yECwSqSurq7Va4mYWrnm7ww/ZhaSGAQN1Vb7dbsQaLMFM/6YB/8xxpAoG4uqsSvd5KtTALc/rLaYe/vnyECAy+S0rUb6NESzMTM1Kc/P/LLXZlV93Vx/tjL84kxcRM6P8//fDby7JjEHF1p0HjeSnNWEzExAiT4N+dr88GM4EDGH2Mj1GWGYfAIKLTAIA/Xc+/WERYRKc++vI8SrJqYgKDXCYDAD+ssAiL0ccYg557QbaZBeBwTIvrpZqFO9RHHx/l2BaR5uqKyZGvJhES0ftor8XY1SJCXX16ANa1Wlj00cZzKZZrhAUR0RQBvESE0aDxXohtYWZhNAjT5NUygoiol2FXmIWZDR0TBf6u7SiRFGBysTARgY1uUwV++G7q6poF2DksQiCCXjFdbubuiii/slpaQCAwTJh/+YA6NKX0yozMDCUlxaQpEEDCCi9jZAYnKSkmThGIWOm1imSkJZFi+jRIFF7XsBATszFy6hgmEEHZHdXCdmVUTJ2TJARHrs0yAruMyfM2uzJ0r8zJqqSK6fM+SegMXRsHp6oTJtCnTZIwcmdaRhJpTCH300mbgUsiwsxUCVPozU6C41aYWZgpXSeSdBoZt1PMzIJ+wyR67qQDc9gy2wlRTKOVTuLAFSIWYrFNJklHa9gyEYhAMJHOJgRw3IJADFNpkeFLIOIyoZAgw3aKwDGdikF62AoRAdwnkwoSxu0UE3fHZBrDlQ5aHBKurpPJJSaic9SyMHX1yeRkIBbDlpi4+4QSAPE8aIWJufplMnmEO45aZiKm7phMH7CrOoesFDFR1+nkVRFLa9QyEVefTj7wYVGrPA9bpk7TCa+CVFljVpiYqP55QnkmkqqqOWSliIg7JtSPfCZQzkErTMRUpxSeJKlZnoesFDHR/3dS+Y/fmVjOUcsEjmn1UXc5nTVkQWBTy4Ok1BqyBIBjYv3vPyFSjNgGKKbXjoojVjDyCx5dcIejxG4R/5KvP7LsOorsyBH2G352vNQSFNZR5ZteKkVMCq0Cc1R57HSmhZVZohxXnk6rLCyKLSqXo8n58eOnIeHkLLNQyTqWfMnj823SCTOjzFI0l+NI/SPe3p7T2ckyiwJCjiA3Dx8/BeFyuayTBQrtSYA+esw37s9zaeSyLqdLoNiKITluzKdPb6uqZkJYp8u6oNguo1lHi3r69OnD+7Mq6fRlXS7r0n2h4ELgaPHGi7fn2zmrZnc667Qul25GbtnNMWI+fvx01pwTkd69rLUYwMMR8uFrL97e3sTAWr167TYjeDhCvvIwtze3t7cG0mv1agZxY+Qv+AnHhb+n55xW1ep0d4eBXCTkuPCVc54TwlqXtRjMBXNc+PNfnudzCFkrDOYlVnM5Ktyf55pJJ81wXlokx4VzzXN10mFEKzw2zHPNc3eHIQ2k+6jwgkpV6YgGRfjrvuCogFrOYkQTTOijgsIsywFNFMhR4QlEZ41pGo8NH/xmoGpQQ01cxwQexJSDmojkuLCSWDqioRrSR4Xn35kU1ohWssPlqMB1Q5VzQKNKEz7z8lFhNVN1HSXaFCFZRwcnL9NQApejwv/870sip1uJVkqAdVTA11Ad2keRhgCXI0MSKWnXAg0joY8LL+a7upRnioHkuHDlLw0qzgok0McF1Opwd23FmQqQYwOqwYx0Kc4qV7iODmIi6tRLMwsDfN37jxCmpMVZoQa4HBkyLEyVltKMKZjjA1tYEGl5dlZ2r48MF7IIUu2jNLu1rnh0ZMAWaaqkt9LsPCWSz/z7x4a01EG6lGbcFoJ5dGT4241zKNFjeSaq68GRAV+Zdei4tdKM20LJo2PDb8GkQ8dYSrOzpfaHv/rIgLdwFwe1Xphxo5p+cGyQa4gLlN5Ls1u1OkcH4NMFMnT0wuys2jkdH2qImSothdnUMv2fvuv4YCGmpMVZqelcjhASJdrZsjp9OjpsGhbk5K00s8wxAjVCnJx6WTarNM0bnz46bBFJSnory5xWNc3p6PDDazKR0mNZxq1K05ejAz45SQe1Xpad1RBOx4cflnRyp74UZVMFuD4+4Fu4u4JaK84E4AnienF3V9XX4szh7XN6gFxMzAbRe0Gm6rvi1wkCZwszHfRakGG4O9z9PEmEhBFRGwVZd4UD+P2vE8SWnDwG0WNB1twBd9g2Qdg5mQeNogyLO+CQ6wSBC3MS0Vh6QdaHq7vGP/5fE8Q5g93h3p+1GMOi6uphj3+ZHvAbAlBg0LMXY3hXVbW06wSBfxc7xKFEz+XYTQdRRJ6niLimSAgpLUsxtgyikRGXKQJ4MhNTUnosxrqqqpn9+MMk8RaZQUrab6MQU3d1EUFOEnxmrqqkOm63MszJoSKwmCTwVLkSOemgpRVh6KoABNUmCT5nQhyugz7KsKauAATnSQLbk4qLgGjo8xjmqhBgqgC+skBkEI3XIcybq7urL3+bKHCOMFNSaucRDE3V1d3tc6p4c4skJaLbGsGou7q65o9TBf78GKakqnUzgqG5q6pGTBb43/7B3NWdOYR5J3V1mzCwhrq7qiMYBqmqWvzb6eL/+H98F2oIQ3NVN1mmCxi+qIOYuqtZmzxkEOuq6iK3n6cLBSAgjOFNXVXsfZks/td/D0QgYRCnoaom77ep4t/+2UVQkGFRV8jz6/s08b9/Uw0JM4bxpqrwx4+PSeJfvpCqRURBNoYq8PHx8R+YIH6vpEqRFjKOYVFXd3f7nB6+ZDqrTutyoSDvRFBXzV/+x6nhf36701mXy1iGd1dX94jLxPA3vn9Op7VOF8byRZVUw77/dVp4bVYSssJgrjdVVUs7Twqf+GTN7DbD+bs6adjE8GJVhSSM551U1cS+/21KeIyEMKI1Jycxk21KeCoSwoCuw8lFRNYp4YYyCUP6cHdAUKeEKiX0wAasE0MlYUhXh4q4xJSwLCjGdHcAELcp4QQW5ZCm+KLIlHCtWDKkOxwCYFI4gbuDGuAyMVyAUkY1FxfBlHgSsca0EBgM08IKsagxDSa7k8KFpHRMSxMDBJNiB1CHtAtz6KAxKZRKM6RXTuahgyaFqYQMaStn8hgD0wKajGlbZuboU4MMbBzZu0wNMqqdLSLGhmmxQMKInjUkhDA1iiEDmtWQkMD0KGM6CwyCyTFc6XiWIj5FLAQHNAtxiE8PTQQHNAjgmB4jY3oTjxK7kgEtIHyKMOB4lkTdZYJAwnjewJFCYka0KBxz+Q4yRYYgjmcJ4BMF4njGkTIYM6BhQCaIYd0YILO5NgCfHpIYdTRLgnFMj4uksEazhiCmiBiK4UxjgEwPIREdziiIQKaHIDCeiUEE0wNEZDifSkNscoAY43B21kYmiOf/Z8b0iUQwPQAxjmdqwBQRGdILjECmB2Ic0NqgY3r8hm81ZkA7rZSq04MGyHh2na7yKQIM4/nqRNWnCBnRLiQWpgiBZDhbSdQniAoShvNX17qcZ6fpQSRmNHtyupzW+TzG9EABYTR/5nJap/PNwPQoGAbzfvLSZZ3W4/ttgtg1Y9kzz1wu67Iu98UkaRjLnyqHmQkmSwekHOMfrtu6Pb++vk8UCkBQjK+Xum7rur2+vmOafD7DASnE5NuV2cxCbpgqhzhcREow2f62btt2u93eMV0u7g4zK8DO59h2b+83TBvwAsyePjkSDnjDlNlexSAhBZfUdVs3Do6M23K7YcpcHpuZhVmi1K7bZhkZmZGZt9uCKXN57yNMzNKKK7G6e2YzE0Awdrti0vxP9d4yOdJQSmdERnBmWmRkmJmEO9yXZVkwdf7eeufMmiijY13DDGYWZpaRlrarcEyjv/fWkzlRPsu2rm/XylXERNzhGINojD5GV0ylQ51ERIqnvJwjs+7KrsPdx+hj9K6YUEndISid1ytHZgZzcu5gslVXB6Ro4qfPjWuImC27pJh0BeLwYsmu1+SV1ypmErelY+oVAOLwQulyicyMiIBjEjaBwOFaIm3n88q18hhEY+nTUBUzdfdWHsUnZ3JlroPGwFTMZuaq3ouj9WvWZHEBxsB0fI0IVdfnwujywlxr5TZaa5iSPzNTVcnfl5LokzPrbmsd0/IOOTlpv5VDf6zMrE7qiqn5N6ssMEgb7z+VQXa9rsxcW+sNE/Qf12ohFm1py68lEJ8juHLl1hom6Xr+k1hIa0t7vXnx83ThZFUlHYSpmr+tdRWYyPL9+2PJE+u6MtekTqSYsNdv59XSLG639+ffy51tDWNO5kEDE/d6/rNF2O12u32UOcn8WTMrqZK2haYuAH+s6yZiIv/mh2thE1lXM8vkTCVV7ZjC8+tnNRGxH76drZwxrmxmFiYRFkZEhKncrj9EhP32UtFKmDy4vr6+LImwjIgcfYzeumJKf//9x9/VFX77+OglS59Op0t6N8wsIyM79UGY3G+v7q7ee/t4L1Mu19fX15d0rkYE4uLAGJjmnyIyeu/9+22UHRIZmat3Q6A73ZfeDR1EVXLqbXRM9l9frtuViGi0519aqZFcK5uZyMqugUCge3Wnk5aCIifFtP/1j8t1EA1qrf3SSwtm3rZtSwFgDkAEAgEIWlhqVVF8/uB2/rSIbH30n0cxweu6nq+cHLtwuLqql1iGEALM8zzP3eLzE79e163S6GMsr+8lhNRLzcysyRmREQp3qKtqiYQQPh/zt89164NGp9G/Fw789vLyUkUgQqSkRIPI1R0PqvUlmZNTVfWnsStfNhFVVfqSP/Rdz1det+u6wQGn3sfofeBBdvtc13VzdfVdFYHARMR2XACIi8Npt/fe6MHNPjM5t23dNhc8+D59buuqrq47AAwiIgZXV3eBuDgcru5KpNqXNh7Otpe3l3OEhd1ut+U28AC8nZm51sphFoZd35UQE3EADgFEBAI40Nr7h1JvD1+2ri/rum4WIXG7veOBOM/nK9e6SoQF4AKFK0zMzAGHADswgQPel9Yy4O/jYcvO10xmriwQw8Myb+u6mogI/iltF18UiFiExXYNSO9jsBn0uT1c8Xb9dt3WrffW+tIID/a8betW18+1VuYY7+1BKl62zG3brltrveOh/+vXS/1aK3Oa6/v7g5Nt61tGhu0OFIH1/PK1cq3iOj7oQcmePt/qZhYWr6+vrygH12u9nkVUFUt7MFq3dV3XrUaY2SvKwvPn5SIKHUBfHoTk83OtDAOMiFAexvUNAoi4LsuDT5yv13Vb1633MdrSUCaezXIFVJ/HA892Sc513dZ19I5y8cxcN3ft3Rd/uKnn64WZmfoYfaBofAlexcTMpL0/0OTTNWutXOv7+3tH4RiXupplZJjo48PM18qVK9fKKCHl+pYZmeJQGuOhJV8uL2kRebstN5SSb1y3CzPXDL8tDyrnz7pyRIS93xzFZD5tl5damdlc2+sDyvpWuVYxMxSW57evG6/McGof9ECyfr7VEDO73W5eWgC4JK8r4K66jIeQ61tdq9jOghIz3up6Fncd8DYePvgrM6/uUJSacn7b1OFwpWd/4Di/bBEZsSyLFxsAaohFiip9f9h4WzkzLWNZUHa25rFVodvHg8blyszucEfx2cFncWrv54UeLPIrM3PrvaMErWciVX3CsjxQXCszc47eUYRenlRd/ax0Gw8R9sYhZhK9oRR9bST14jp+eYh44khxiHcUo9Sxvl2deuv04HDJTHZxFKVS335jGn1BHw8M+ZmZMfroRQk812dVV/htPChca+623lCYxvbhu0qPDwmXkC81LU2ARwfEqS/Lg4E8ZaZDHaOjPO0SyQKlX+ih4C0zAu5QFKkb1019jKG3h4F6jQhWdUWZer2uqxONDn99ALAzW0TY6H0UKlhrugvMnZ4nP7mYxW7vA8VqPcNh5krLMvVdIszExDqhZD2LRSqN9jHxXVeLdDh8oGi9ZnJ1p7F0mvTeLNLgcJSun7xelagt3sd0t14lQoKUtHiRC1dSVXVaxlR34QgxszEGCtg11RWiOh4numtmSEjIGL2EQbKKiFK/tUluvaYFHI4xUMZezbLq6O37JPcUEanu7olCNte6Xmn09timt9giLQOujnL2erleR1+Wm9+mtvM1RExkDBoFDbJmH0rk+jqtXThCTEQGDRS1udEgJRDdprS6ZqT4zkBpW0nVlfqzT2hfMzLJSYlR3DIpxMcYz5NZXjMyUskJBe7qgA3q/ZeprG5hYWFKQ0scCYjRaL13msS2c4RAIH0MFLlvN5HRx+gyxgQWl8iEuGAkCt2/PFqnMTrQafr6mplJ6qQod5/CJMSI9PV94srztjN6Hyh4/0CmZRINen9vU1a9Gmcm9z5Q9L5dMzNo6CBanqer6yXZAXcaKHy/1VqrA/DWl99pouI3TlZVp4HSV75d6iq7S1uWnyeqN87KSqoogdfL5UkgsixLe3/XCUquLxERffReBAGom0XoUCJt0xNfMiwtem8ohl8sgpRIfejUZBcOCzPrHQXxV5iqkrqOqelbTSYiJUJR/Pnq7oCLT0znLbkSEaE0DgeggqnpKZNz0CiP/vgRDsAxKcd5iwjrraM8dggE8CmpniMsLHpHgawiIj4prS/JDocPlMgm2KXpiL/WyqNTdxTJ1QWiTj4ZPVWudYw+UCazAHB3mojk+hYZ0VtHoVzhMiFtbykhYa15qcQQwBXT0HqODAmJgWK5AoC7T0L1K9faRx8omE2wqz4F/cGVa+utF00QiDt0ArpeK1furaNkDofA4T75vH2yw917R9H8w7/CNPxUK7vD0VA2/8OfBRCXqed8rclOqiidFYC4YOJd/8jgXNrSiqchDgim3Xzh5Exe2oLimRxwEZlyri+cAhH0jvJ5YHfSeXmrtfYx+kAJ3XYME058rSvXMfpAOSUy2dS3a5iEtd5RRP/jN0Aggon27bOuCri3hjL6Pgmmm+2l1hXujmL6fkAENtH8pTJzb72VU2UCEZ9ktkvlrHxrNxRU2XH4BHNeg7NyEkrqShBginm61NpH7yirG9mdXta3Wtfei6uv/p/BJ5knrrX21lFat+xOLvUzIqL1Vlxd7ZhYXzi+0FBkO2Raka/JAByK8jpc7VPKn9Z1ba13lNgdBXCfUt62ta69L4UWcXFAJ5TfMmu23lFkn0Dg7jSZxLlGWvRWaF0nAnUdU0meI8IymqPUQsR1Mrl+MivRIJTaDxIxUm/TSH5d13XpvaPgahEnJZpEPtda1154xUSddEwh/DUyoi8N5fYnv64lSJ3aBPKyRlha6yi5Hy0zJdUJ5DMjJCQIRfd/+1VmquTL5PHbtq6t947S+4U0VaXb1HG9rLX2Euzj/xCqqtQmjieuXHtvKL/fQtVVB00a/BYW0XsvwF7MoXC9TRnnahERraMA/8sNCgdRny6easIdPlCEXyACqL5PFr+tXEcfHYX4GiZmRK1PFOcr19pHOWarmRkNWiaK3zI5e29UimGLsKBB75NEnmtmZGsLyjGLjEFjklg3y4wdlOOfFBZEg9r08HRmJiIahJJ8szQinyCe1sp1tDFQlv/5JwtV0smB35hrjtFLM5ynCH572SCALMuC0vz//EdTh08K1zeuKRDIraE83wTu2qeDWN84k9XdUaRv4u5oE0G8vZ2rwUxuy3sv0/76swOuNAmsT5VrFROxZUGpXsVdvJ9+9nLhjAxTVUXBXh0AlE69b0+1VsAhy+2Gkj0BcfiJdz2vdccFcJTtCXGIj1Pu7evKIjAMGo7SPQCIu55wfzuv60aqRG1B+W6AuMD1VNvO67atGxEpingDIA6caNvXrQIuPjqhjN8aAHH3k+z6VNfqpKodxbx8AafZt3WtK6kSCnqBwMVPsMvbS0Igy7KgqBcIXPTk+u1aNwCCZaCoFwAC91Praau1OtxR2osAOLni/JWz8u12o+IuIBB3Oqm2SzJX5uUd5X0ABsc4pa6XyrKLEj9EIO5Op9P6batrW9qCMs/ETNX76fRtq+t2a4uWeSkmoq7jZNreIjNGayj0TMxUvZ1I/FYhItI6Cn2WMHGlE8neMg0CQbH/p+8mQapEJ9En1zpoEAr+1cxUnfopFG+1cu99lH5O6u0UunDl2vvQku9/+lch6kr9FPojM6P1BUX/oyyrvDl87HyNyGwLyv4Hq8tDKC5paREo/T/ymS6tw+czQ1UJ5f+jVqnbA+eamaqqMwGKWw8cTqahNAP40NeC6O1h85KZY/QxA+Ca3QNnzeQcY2A2EOt8yFwyM3vvs4BTTCgPmqed1jALvNAE6vaAsbcvYCYQkpRnD5bzGQAcM8E3X0yIOg+Vz5VJlTAb7JCdOlCuK6cT+ZwgRJkHyktN7mP0+UBIAOswiXMy994xIwiJcqBszMl9zApIgPIw+RqZ2ZY5AYQIh0pGZmuYEwaIh0meIyxMMSf8+CcS5CA5X5hUFTPDhgh1eNRzspPT3CAE0MPjiSuP0cf8ACKHx/Wy1vW2LJghRg7Qz1q3utzmB4aDVH6LtGgdM8QAHhqXiwgEHTPEyOH5ySEQzBIjkXhQvG117dTHPCEAHhT2ta61L73PEpqAh8WlrnVtvWGWmCSKHhB/l8m5LH2e0Fx5SFzPnMmLYqYQQFOHQrxFRBhmi82VeiCcv63XtixtvhCDkANBftu2tbU2Z0AIchi+1LWubemYN0YOxRcOjjbajCHIAfmSmdwaZo7mQIjrChMQ5owh4mFwvrC6qmPW2BDRA2C9crq6YvYAgtvviZPHGDRzCALI5j+vydx77zMHQCDb7yWZuY2OmWOUgzA/IyJ6a3MHwRwA1zUiwnrD7FGQbL0rh1lYKGaPIoSNv56ZVYkwgywgmG33xsxE5HMIBQibPjZOJiWaQxSYrVczMqkT5pATIGy9jCAas4gCw8Z/iczo3eYRAsmmi69pmUvDHPKdH0LCptu2iIzAPLIQEzb8dU2HYy5ZIiTbja+ZSkRziQkSNtyZI0l1NlEaabb7J6/clz6bmFIkvdmuvHJtrWE2QVGdbLfKdV36Mp+QIhvuTxFhbcFc8uueQ0zY6HyuO4rZ5KSQzbZd0wSCGeUU2WzbS+XeR59T3IYAG+2z8tp7H3OKMxDCJq8bV+69Y05ZhM1+Zs7svc0qAmBwmyVza31W0YiRLW5fzcJ6x7zCGMHNJZezCCAd88pEANncn5kCw+yyDQJurRdmHkQ0uzihILW13nZGH3OMiMyNtTEz9zEwu/zoG4hYG+tbZeZluc0vaAKbK75m5Ww3zDFiItaW2rbIzByYZRAQttTXjUlJMc/cCbqh3pjZiWiuESKyrWqfcZB04dxMGzMH9Y65RiehPG+mayZzn2+sdFJuqKfMyNbHfCMdrelGOp8jI1rHXLO7s0rrvInsJSItE/PNL//S7li6jT45XV0x51zp1mITXZhz0KBZR3cadRO9cDANGvOOrCg1N9Bak7OPjlnn1/9laZHzBjpnZvY+86B3cG6gS2bkaGPmsUI0VZtnu4SFtY6ZZwLEzI0jLxkWZg1zz1/+TwkQa+O8RZhAMANNDKCb5lqZBxHNQTBAb5xLMtOMJMCmkWvNHDRmIcaQjbNmZlIfmIUaNu8O9zEPcSfELfOZltEbZqENIGyZ/Iww630esiIgtV22NSwiMBPdEXSznNdUd8V8BCNSG6VumUo6H7kERXSjnDNTleYkopHaJutL5WxtmY+sgFR0m7xV5rq0hvlIKyIb5VswZ1v6fOSX+rMBgdog9vJiIpDWMCNtMCLb056YRSCCWWljjLg9PmutpK6YmRh2a3PkZ13X1pY+MzEhUdwal7rV2lvD3DQEwM3xlpncep+bGJK4QZ7MQkbH/CQkSG2LOJuZRcccNQF0U5xfUl1JMT+thIDZFNczVxqkmKEKASJb8pMrE9GYpwQDcUNsG2dtvfkcpQgNsCUuWTl765ilhBCQDfnCydz6mLMYN4Ocz2ZmrWGeAkTCZsyXCDEzzFR3CGQryFuyi2O2KhETt8InVx599NnKUmRDvq3MffQxbxGyEc4cnKMPzFYfaO24ES6Rwa33+cqrtatshYyM0TFfff2zcBusV4hg0IzlVUu1rA0QL+kOdZVZC2pVbQB5sVS4IzBj/YHPKk63wB/MPHofHbPWa1WUvf/EzNx775i3XmAbyCdz3Wkzl5OK7Du5nCMsrLWOmasoJHvuMzMsLHrD7FUx7Pmn5IRgFqto6L32dq68ttb7HKYQE/b6t1orj9ZoFiOSZI/VM2dmLr1jJoPss8uWJibWG2axEyV7bN2SxcQEM9kpEPbXb1x50CDMZkBo9vUTr7X2pfXZzDnGZG99rrWuS2uYzU4wcV9t57Cw3jGfjUHiXpKXNDGz7nMartxPlwgzMcGcNhGQfbxuzIN0YF4jYPbShTN1EM1rdg372C7BPGiM+c2efsma2VvH/Da4lziZW2tzHOP+kaewsD4ws60kxP1zvjgEMjC3nZ2O6J65cApmuTOdRmq/XM/MREpznO60MPfLb7XW3luf4VRnBd0vL1zX2nvHHCcrq9gzXzMyepvp0ARqn9RLhEXvfrKNx4/HR7g7nr4+nQubmSaQfXLl+ILjVG8fY4wOQLzW+lLLmgoJEffGy8qq6u44xf3x4+OjmZhY7FZm/ixrCBCg9sW6Jau64gT319fX1ltf7IsZkcm1tIkJEOa+uHCmKvkJ9voxOo1Onb4QlmY1OeNc1gQCUnvCLsk5Ru+nVXt/f31fiFSzcuXIyBBxEQszi6LmAYBSc09cM5P7ID+h2rLceh+dlHTUyswJAO8kAjOLwuaa7Mh5T2yRGTQGTmRvr6+DSHcBATjwT24DO2Yoa2JS6twTa5gY0XYS3R4fnzvtRoTFWrkG/qkVAhGRsuaSJqg194RZGBFO4OX9tbe+EOkXIirjn9UdJihtftIn0nH3vB9YRESfTh7/+FiGk5OLQcwiBP8cHYCIoLC9Tq7A814InML9/ffeRhMTMw7mTPzzdUAgkMLmlLSg3u6DEMBPnsf33ltvXcxE2PAv0F1EwIXNL/qXJCjqeQ+ou8OFT5n+8603MTHJyMQeCkrbRx1V9HYP+HB3l+2EGX/flqVlcian4V+0wOFS4uBuzbd86K7u8fNfTxV/bsvSloUzE3sojhL3W76mKVTqvAfeSQdF0rfT5KdfWouMyMjAXojDpbjhzS61KG/2wG0MGpl5OUl+XlpbOJMzA/sBAF7e/LB/XUtL63z/vdNOZG6nR3u/9dZ7Jif2VFDo8JK7pd7cf+29tx4Z9sep8fzLezMRE677ExCHS4HzZtLpmnM+vf/wS+s9IvKynhaPz601MRGrKdhXE4HDC5x333Q6s2ad7f7rj72bmBi/yQlx+z5G72Zphj0OCOAocV/v7q5Zs9b7D32hoUNH5W9xIvj3j+5QBzMz9jlF3OElzrsf9uqyqrb1/kN7p11mfjoRfuytuzu0MmOfzQQodPj3/6detbtWuf/g38cYxJzn0+DXTqObhFhivwMiDkeZ+/GPXeHKeQDw2KmPDI4TwF/fFxpKzMmCPTcRcYeXObzQlhYfhuW9Uw8OPv7oY3RSIuJkw/5BAEeh+94vKi1rxiHATcnNzI6+8VPvPcTMMg17LxDAUew+QDDjMJC7Ggxbf/m9996TOTlwB8OVjjo/9isBHK6HYDgcBtt243n03lvn5MTdzI4ZdbhggDv0AJiIwMW3nP702HuImQUn7mYMgMPOtXglDmAKDO7Y8PRr671bRgQH7mqIDLzXKociTMTFfbP569J77y0jEnc37DrunMBdHMIaYUp6rPlPP7XFwiwqM98hCJhxB0shchgsQlVpo/3c2tLMwozZcIfDlQ49ZTiIskaYEukmu92W1kePsAjc8Rgj425ZQuwQbBnJnYZsL//43ruIwJKTcdcNSIads6qJHITgzNEHNrf/2MYXRDIDd90gwQw6E0vFcAjPERaDtmNrvL6T0qAICzPcfTEAo86tICIH4U1EhAhH9i/PY7gDzlkZ96FiIKPO45DsBzuLwaB8ZP04Ru+AO5gZ9wUQRh5yCOoloK4gHNXP74OUVEzCInFPgCPPDUkQ3Pv8wklKSjimPx6dFOqekRGCe8MAw845MYHcey+clUgJx/RPRINcHRqZgXtTMDEMurfZxb1/PSdn76MfUb/f3NXVdiMM96uEUbchANd77omTufd2PP38uA7fjQiLwH0qEMbdSwAUdL/ZW1bO3jqO5Odfqg5Vd90J3LsCZNQBiPv99nIVEVgfOJL/w3B3aIiYRQbuW8nOqPvEAK7tPntLhsDQcRR/1cPH71a4O8TMJAL3rZHdDDqPYqKrjvvrumYCUBzD3/Tw4UdVOBxuYia4h40QRt03bwIhv8fsG1furY8j6FPPvlqm0zAYJMIC97AYYkYdHuy4er+3Ppm59t7bsfOlzz77acpaSQwGMQvD/YQhZtR5ZIKqj3vrazJn6w3H7Te99mrNGCBpEZiI4d4WCKPug05aldo9xedqYda7HjVf9eITgL70WoAwE8O9LWHkfbQuaw2isdxL9RqWZtFwzP6nrz03gaR79U4gJri3DWPv67UureOeWl+YndxxzH7lK8+pSchKVgiKyD32WWbY4YXL5TSU9OMesm8rr230fsz8ta8TQu+SJEDcDPd4rnDc+cb7p4sT6fty/7zVuvLoXY+Xd37Fe86hSac7SUgAwX0eIQy977ucSJV0vN47f3Ayt2XB0foTP410SKfTzQ6G+z449rxZjV2i2/3C55qcuSw4Vt/27AeTkHTT6SQkGN7SxwAOPLzvBgKR+4avkZzJOFY/9RXvODck6STpThMT9mBAMvLw2CCAE7V75OXrurXWG47V//klgO6kk3R2MZq3fCKBjDy4RcRQfb4/6tdt25ZlWY6Udz77jQDdSSfppOmgyFt8MTD6bBFhSmOhe+Nz29a1LQuO07e9fUKgk2666eyK7EFBMvxkWNJQer83/shIXpofJR/+indgd7o7naykAxhlPwiQsedPyit36v33eyLOzJnRcJR+w0uo3Z1OdzrpK5D9QGGAHnrwR+U6+hjtle6DegkTMRynf/k7AOnO6qQ7VyIg+1HBjD6XKycNoqHvfve2z7r23vtR8rZXfko13ele3emkAVOq7MmJBNbYg83CoQ7Vfvee1rX2Ntox8oXvsKCT7u7VnXRAoJR9We6kBx+cwx3qfg+s58pr6wuO0P/uy8VanU5309kV1MjePGOI3YMP2OHiDr1zb8wrL0s7Qv6DdxlCZ3Un6QBBC8MenWUgXEafLhAI7sE3rsxtwfH5535rBUjvfhYRRdmnTk3IGn3aF0Tu3iXMouvx8ef97JhOmk46RIIge/cWFB4MPh8BAWB37xqAQHF0/tTnI93d6YSwq2D2z5wg9WTweSYIDIa7fjWIuODo/KnPQ+ikO0lzFco+vlXk2bcPPT9fSSC4+5XNVR3H55ck6STdISRGoug+qtuqmuv1oeeXThYWd2+LIHU9Ov6sV76lu+nOLiEAouzn+7Oq1msfHHj+5Xm0jLh7yRaqdHT8+C+QdLrpqwIGpPbUU+d0rWcGnsfRR9wH1cJc1Y+NVwKddJKmDYAl+/v2POu81rNvHXduY5BF2p3jiCB3OjL+uF8MSFbSpAmAontszvNcaz0Zdn490xgZgTu/hoUq+XHxx38LhE7SCQlAVPbb3Hk07AwaSmF25+yakdQJx+UbdHZpIEQEQfb3nLNmd4876uIOkTu3RnJ2GsfFH/krZZcOIQBGUPb4uWpWd7/27mEH7hDcvWtG5Bj9uHjoFYGEq0X2e82q6nRfBh44DHf+JTJsdByXT2mSQAQQRPb9VGmyhh13QCB3Ly2y23Hx+/z6ISGBgICIWyCEy6hDAFwEdzzOISIYOC7vs5Owa0RA9n2pJKxRRwEH7lq9hO/iuPy9fqPQCZEAxY5sAYIZdtxx9+WSuYMj82mSkAQMopENWCKEcQcOlzv2UrOOPsaxcQshREAAzRYwAoRRVx0A5G691cq99350hABEFCFswhgZeQlwyN2qG3PtvePYPAOBQEGFDRmgMvDA79g1MrOPo+N3/B0IQiGyKQUShh0h3N3XjIzR49ioQFRECrIVJIaB9wyQ3FXniIgxcGT+Tr89REREDNtRgIw72eFuzotAhHBk/lu/OQJFUYSwHRUMrlFHINzN6woxERyZf+BvAFBQlCFuCTSYHnfCXV3XEIfjyPzDfw1RowghbMhCMN48M+iEK71b5C2TiOi4+BNe/NVKS8tczaYoigCnQecEKPNuuWYyEelR8af8kpYW9VmwMa3iynFHoOpuuSTnoDGOiT/tJ1RZpSF0ms05FYnXg86DEMqbu8QuzNl71+PhL3nj66tmWXOl0x225xmNMOo8SpKaN94dWzJzHx1H49veNWdNa5bpNJt0KmK++a1jzhOanjVv75aIHH0cDZ94edacM7vdYZt6dneuZ8ac685KVd2/O64WFoNwLH7iyz3POlf36m42661Vlv3KB4ecy+pes+bN3bFFhBEfDQ+dNc81u7vZsN5aVXY/M+Scurtrev+uqGc4QDgW/+L3nosEVjebdp7nnOfL5Y13jDhP7neCVd4F54qj8gs/NGuGTtJs3Jt5Ps+1Ls+MOHQ6ivPOu3I4/Hj4198xa1ZCwua9Oc8512U9GXJW0oV3QZwzdeg4Gt5wt1c327dq1uys6yHnvV/abVXdv+POmTl00LHw/Htlp9cWctac3Xkw5PBkraqaN3dD6KBj4fn3KsbVzQYuZ1Wnv+w9Q84La82a/nN3WqwZ3GmM4+BrPjRnp9O9jVQkpIec1y+XmjVfvNPWjAzqhKPwE5+sWblisZE0CWPOW+9f5qxZT++wLSJyjHEUfOrtVTV7pbuzjUCAZMjhhWBZdb7zbBAfBa+p1uq10mzl7Iy6bz6EgHfY1SKM3nAM/pUfKi26Vy+2c8BRhwsxd1peBSKEY/Btn5yB0J1mMwcww05CEp130LY5ABwFH373nOmk050tFeGTow70nbZWA+A4Ch/PmkmalazNFMZem6bvqEukqutR8Jn3zVmdTqebrRwIWBl1bg0h3LlbZKiSHwVPZ83ZuwnbKYAy7N4PQPoOyghVpWPgtVPVrE53mu3cEqQy6txwBXfu1TKI6Ch4Q4zd6WZDB4wy7ARB7tyoYXkkfOw5RLI6bCwYeczhjj1eLdKIBo7ANwoCne5NBUGxR53Yt2ukxRh0BPy49597pVc6bOwC8H/+uQadDQq4jz2KyNHr4fvwR+d5pVe62dYCIqxRx+HucNofCSPC4X94njOruztbS0D0NPDAfW+sipnQevi+9Lmac3X3YmuXCOL1oFPhcDj2ZRUzGOHw35+zZmc1m3uCIjkNOpIA4L4nqwEQ2DFgVXX3BkOhKB8MOmBA4LofVg3ucBwFFOlkg4Fa1o/74kEnREQUw/dhFXPAcRyI6fQWE6qsembYMYir0z6wGdyPgo+9nUATtnfcrbJeGHRUXLCnlga44xh8mF2yxRAtq/yaX3zMGRBAIPuQYuYOPQI+9QMTk4RNXnJFnhlzCHCBYR/XtCClY+C1StZOb69YWO72oyGnDwfc9mOz3KHD9z+/59ydTofNHbSUksqTIefmcMd+yJoWOvQIeHFWOllsMEC1UPvH/3IDzqPBAQ/s45qR2anj4P/P7yk73QlbXMHI7hpvvuswEzPbn9Hp8L1YVTvNBhfQyG56vHnstIP93CIjBq0H7295v1R3wjYXkGBwvPk1x7CIfblGRIyBg/9aQpLuTZYIEhMZcH/po3Mw75FRHLx3vj8m6WSbAUYCweHmJ+u9J2fsB7OIGOHgvwENnfQWC0AMEGS4XQYNikjsZTIAuBwBgSRpNlowkBj/v+GmKymF2X6sBsAFRwANdGeLBYKBQBhwOymp5X7UMHd3HP4/80ciQDZaJOyEON64uDj2dA1T12PgjCLZahAghDDgGAQChe6BVQlX1+MAMWGDB4ghhpAxR0ShvgfVwlTVjwIQ2GQSCEkMMOAMOFzEsB+hqnr4/u8fDiDZZFcmIWCGHIfCRPYiwo6D24Bgs8nNDgmA/9pwowSHmmAP5ZyRYww7eP//xzUhYasnJAGR8fYRDhezfVhzhwYO/mMEmg2fK3ccbp6fAYcb9iIyc/TD9zU/u5ommy2xSSLFcPtOChHIfmxhYUT10P2N7ymx073VQgIhio42P44eERnYyzUiYgwc+hdFt10MzVW/+mDza/SdwH5excRoPXT/yYdQ7NVsNkIMiDLW9vcxembuSbBA4Dj0rymYLQcBiKg91ryO3kYy817IKjt56P7C/3YCuDrbLUAkjjfvrY/OydjLzeBwHPzHs4DQzZYPRtQMNosSUYbtBae5O/zQ/eUfqQqBZsMHBETqMtY0d1ex2IvVzOGKQ3+/qgiGbR8oEFljTVd1N8M+Sg1xdT94Zy0gbPkQ2VXsoeYRIhCTvahioa4H71M/rcXmDwRBKIaa7/JP3AsOE3fXQ1dqbb+AYBQy0DyDvmDYy2tk0hh06B6CdDrbzgSIgIyzz0sfkRmJvbQtImjoofvaNyWmw7YPhCtloP3ovWcGYz9rZOQgwoF/ETCd3nQBYnbMQPM6+ugcGXuyRUYM6gfuX387TejedhAMIcaB5nmMPpKT9yYyxrgeuNeEkG62fQwQgDjOPI5BI5Kxp2tYBA0c9v/h5ZnQZG08AsEQ+a+GmdaISDNjXzYREX07cA9nhSaLbR8gEGNklL11ONzDsKfGJmKEQ1fnDmm2XwACMsy+qsPdQ/ZlBUTwcuhuSpN4AABhqP3dhomZGPaURQAXHPqqCgdhzE4cZj5GH5GRhr0xF8AP3lQOwhggEH+7QeZxJyKwrxnm7kdAVNx+AgbCMPs6xhiZmXtTTaBQHD5Q3X4CZKjpNPq+uTuOATkEikgMMb/L/zvGjD4oM7GvHBIK1YP3tv9WMNsPFUAgv99vMcD4q7tqROyPhbm6HzxRYrZfgSAGsgaYd1d1jcDe1jBTVz18IgehgnL1H/IbDy+v/sWQ/TlbBg2lQ/fKE8pOHwATFJUErkeXx97DLEywtzUygmjkoTtbQh8ChahWQ4aXdhskYWbY3zXtCzj099VaOQQsroAkXAaXxzF6Whr2+GoRMQYdvEdX18g4ASgFMUmasbU/996zJu/TlmFBYz10z66unoFTcIICIcnv/l8NLc99tM7JuU9nETP6DQf+FxcAsNOgBBE6IQyt7zSIIgN7fIUYhHDofxoiZhI4DUsjJiSji6tqxD6tYhA5fP9wITERw4k4QaQJbUYWX1Rdw2yP2AAIzofuO42wMJyKFruGkKHlBgcggv1NERcc/n/9RMPS4mSgEAwR1tgCcZjtUYgIjsBX6hQWp4SR3UAPLB8pAERkj1IEcPihG+oqJnI6UEC4MgPLL2S7gj1mEXe4HTpSd8FJocEA4X/7bYaV/3vbCdmnEBE4HAfP1UVOigrGsJtR5bvQsDAz7DGbmUJx8B3iAPyEUABBskaVj9F7Zib2OcPMFXrwAAfgOCErgojhMqjceh8jY8+qmbmTHzz/gpwSCiAS/q3/aFAZY1Bk7JVsFkGkdOh+f3J3kZMCRdhJMqYsqk4Whn3miAgl4kPn6tBToyJiTPiDf9SQ0lRJw2KvVouIoYRD36GOU0MREdL0mOLqbmL7FWFGdPhu7q5hcVIU4m46PaZ0wF1M9szCaLwcvEVdYSYnBtROJ/ljf80BRdUdEMFeb2YSRDjw9KoCwAInpYVXptPpAeUdkL2zKmZGT4fuFxKIIHBinpHS6nR6jSePLhCB2V6tYmKiOPA/CUEEglOzJu5e0ePJK4lARLDPaRAReTl4o6dF4PQ8IwJN+FP+x9Hk5ySxEMNeswgEggP/j2vvkZEnCLeAhCT0YPKoNCzMsNeSEIHg0D+3MSIyThHPgAkDyvvoFGaxZxAAkEPXlMhC7BThjCBo/rv/ZyjptzF6ZuZdED90i5KaGU7SKoQCk7/9IyPJrfcxMlP2ywQA3A5dV1WTE4WzUChJrkeS90E0IhP7zSbucBx6BVwgJ4tFldXpr3jPQLKokkbYvonBFQffHXDBqXqrpWWSfjKUkGoE9jvSTN310P36zR1yutS0LIuG2/cNI7q4u4fs2WoWquqHTt3hAjtVOFNlSUG9NIw8AwZI7FmNMFWnw4cmHK63VJWifPNPGUQeBQKIYc83i1AiPXQ3iJ0+XLi1rLKs9crLQ8gjjRALkT2zmhFEFIfuvph0DphzUeWsWWu9+J4BZLl1srQw7HmN2Bk48PMWsMMhY+msnV7zpfHjeYyeloZ93yzMhtKheyXppPuQcWrNOatI8tHho72OPpKT9+5qEkbj5cB90ak73TlomBZzzvM5SR5/cvT4PsYYfBe2MDFSHPjXZqc7zYFjzd0Q8ukxJCv2va4QEXo7cJ967tyX7nXgMKVKS4v62AdGDn18VsCQHPu2sohACAf+tXlevdbi0EGrdiz6uYGDfukdIpAM7HnUAESED92L53Ovbg7eqVZRaq2f/PXjxk99NDMxwd5Xg8DhOPS3GpLDRxTcET7zkVHj72+99XVdK/afzRyOg//Ol60QDuACxbIMeTJm0Otzb72vdbM7kCJwHP6zmpADyELUski+7OUR4/FxqLpqrYb9F8euy6G7ZacPIaZq7QTy+nhBf//eFmauHIG7KA4XHP5bhOYwKtSyJPLNHxoufl2WnZqBOxkiAoUfui97Tkm6DyHmFWVB8PXBor2+kw5lTsbdrGLmrjj09xE7OYwsmFoi8J/+XEPFj7cuAkFyyh1hs1B3PQKk0zmImKhVGiGf+daB4kfqXSCQTMEdXcNMVenQPSaxOxzIZyyrKAv6uXHi+0KdLC0icFeNI4KI9NC9mKQ5nJhVRU3L6rxvnPiZiEZGJu4uh4Up6XoMpNMHEzdaZVmVHih+pU4UeacggDgch14ObtkVQsYJdXE33GFWUDggDiACADDOBp0BKu4DdgM+GQqEQaEEnldLBABhLK3cLpHD/9GyenePyh+339mnxTzfovojvB/AP6Z/DP1x/JbpEPsA2cLvq9FVl1n+V5Yh86V/3H5G/v/3Xcg+K/7n+j/br8xflP4764vXH3f/O/6n/D/+r/W/bn+8/7X+m/LruP98/2n/Z/y/7r/7P4HOe/9T/hP8z/zf8b///+n9tf+N/6v9r7vv1B/2/9F+8/0IfyL+of5n+4/5H/lf43////P8K/+f92vgP/ev/F+X3ws/rX+i/8f+l/f//ifS9/2P3L9/H9l/4X7Z/8f5GP6X/kv/N+f/zp+sR6Gf7y////0e7Z/4f28/2nzE/07/g//D/U/6z/8/RR/OP7V/sfz17/Dgt/7x+Kvux+X/0f/O8G/yn6h/Pf3r/Of7//B//T/ifKX/weGfrr/vf7H/cexv84/Hv6//Hf6H/j/47/6/9L7kf1f/Y/0v+r/8v+29N/mn/rf5v93/9Z8h35R/SP8p/iP3C/xH7jfU7+V/4v9f/u//L5de//73/y/7H/T/+f4IPe/75/uv8r/nP+b/lP3X+n/9T/zem37z/xv+7+c/+5+wb+m/3P/bf4n9vP8r///+J+Kf+DxsfYP3K+Af+s/5D/k/6f/Nf+n/Pf/////jp/q/+f/df6z/2/7j///+H5wfsf+4/8H+q/0f/0/1v///A7+g/2//af5D/Mf9b/I////w/fR/+/eP+73/0/7nw4ftp/7idlWfJguFqMqE6XpS4j1mnOjPmqs+TCdL0pcR6zTm4FP2Jk5bh1n6DQTVnBtpU5/z2L8g4lOFn6RHZJOjnHHzjRHF3US5pmfVELUffW/wx/hGHvnbrT5MJ0vSlxHrNObgUiJdztCTCdL0pcR6zTnRnzVWfJhOl6UuI9Zpzoz5oNfGP185bUjFB08lyiXH/9M6JoW1fWOj2IWKMwq/evZdnKcRc7t+5yviy8Z05JHcZdY4N9OWwh6y3zOW+n6KGYx6VTfKg9PYAHyqDX115T8Vi/nO41f8bPpSgWZP7L9fvWac6M+aqz5MJ0t+hn6z1bNOdGfNVZ8mE6XpS4j1mnOjPmqs+TCdL0pcQDEb2Zbt0gfuqkwgBVqIW624IngR4hrVIu51IYoZoG61KBFOY8rptNjh8Vtr/1iGXbpiglUprOdz42MRleb+vd9YyPIUUa/Qwzq3L8nv3s8gx89xXlj7rQV1dTQukJj0j4cD6pU6uzrZ5a17Qq0m2MzQTdzA/Tvt0af0Rz+uM3R9lWfJguFqMqE6XpS4j1mnOjPmqs+TCdL0pcR4sNXEA9B7wMiF0go1BJ/6Vk1rFE7eJzvMJtthQZru1XIIX81esPAfwaUGjQ/mGUk6bSXc5hL91qwRzQyszaoi1JvFLnlTfscAjwkKAvS/Gm8EQY9JZPFK6EtInXxcjsvXpF5ifpl3RqJyewUuyjqoQfK23GS5cXvyS+wJVxHrNOdGfNVZ8ihxxPc86M+aqz5MJ0vSlxHrNOdGfNVZ8mE6XpS4j1kPZp/J8Dm7PbyYLnAQO/xj6zJYP6yVuFIer6HEVCt9lP8JQu/0uCdEX8P/d93y0cZWKLQmD6snnJz/4nMMa6vpzDu61nW1+QzAlnfTRkeuA3AP6dc3YlBi02164+IcEnteENDmjT963Kc8h24jcp6xo8lfR0dxLh0fvyeLSSWSW64KxTcpR9NMZHft1p8mE6W/Q0emYfVnyYTpelLiPWac6M+aqz5MJ0vSlxHrNOdGepoA4vRVzzztMqScPtUhLPpkh0+/WkFoKny+kVlOuKO9phbu5tD6CaMq1UZeqiGWehfsjYObFr3A2U3mfScnMMXwm1vqgPeQVo34sQLKdN1wjZtWAa6DEX7o6h9jtw7P/U6uxx5SJpuIekkDDThC0fCwcrM9XHOPH/EfL7FYSDPTZlchOl6UuI9ZBg1HYDAN7jPmqs+TCdL0pcR6zTnRnzVWfJhOl6UuI9ZAzSi0qeazaHKn17zMYkNROm79FNGq40zGl7NicIk6xDk7fhOJ1X4MtfaReRlcldoaXxaWf5UTqnoBhttIVBVQaMp4FdrQT73enwD6pz9kTwttxRCscyA1jcPWZTTTVjK/A7jArKJeZLIsES8EDoiC07m3tRcFZt0eyWdzTrxU8PZoHbQkwnS9KWN9Z20YrT5MJ0vSlxHrNOdGfNVZ8mE6XpS4j1mnOixqwUqumC4D5BHIsLoi8Z3pvcIKuEAttem8zTvnGYOEXA2vouTzx24qeK2zajosPh4AHbhmTMTy7U1PoxbabI5h3hRrRnXAgFB320fQXRM+Y9Xpw3c/RjP3A2h1/H86YzFsRwqMfo6wjpGjL6rmwsaXXpU+pFG9Wq856ynzgPcTRWg0In9EdBPzdKDvZj9ldbo0/ojoJ+yut0af0R0E/ZWV10We0uT4xceFIMKut6+VYEXC/x6dRMF0DsKpzW4OfUy9VsIeqRtQ/nGfv48BmVkjjR4bANZ4wGhO2pItxX7AP6NvM5tuNFo8M92M8zK8pnWvieMUIHacRDyhrijeEX9va/+7/kNkvOSVqtt8+W4YYzKnh+VExjOgXk4ilLiPWac6LBk3FxwatmnOjPmqs+TCdL0pcR6zTnRnzVWfJhOl6UqsbpNTVtlvO5OCGBxNYDLfruRNPM3SV3n0w6VqZNelbn+HnFKIvSkAwEoZ/UcG23i34u0b5afVbizDLYTrsFdz+k/aBkgJnsB6YtkKp+H8BLbSSa7qhu4qYFFBs6QdgZbm6Z8PkRPQ3N0gCm0OVgvvu4FzVWfJhOl6OlwqetHAZkjKcEj077dGn9EdBP2V1ujT5q8dBcV+7SjIBPOmDGs3Y2/rHxqnV5f1D/REdAC924VojR8gNW6vB8EUD7DognxtIUmBTUDgFurJ8TKCsRrB8sQG/8nTYJBUKQiDqzJLSNNxY+dJQd7o4W6HOxkvhZUi+7926NP6I6A0O8x7snyYLhajKhOl6UuI9Zpzoz5qrPkwnS9KXEeJUgsdEh1A6a7ElCGv0iRxIPyzj8g8U7Zj5ErWLHAcBPde7odp/8aBvKD4XE0EkVlR0RdCHMbf+Sju0p22koxUyk/evGQTdXRr8vcQTC174F7vGyaYYcttuwuURmODrULL+J5YI2nRW5vBnoR/TYfyeEZRIYTJP260+TCdL0jnT4otKVCdL0pcR6zTnRnzVWfJhOl6UuI9Zpzoz5oqtZ5Mmro0Q5TSV4uiY2YCTCLz9zykNaq/COYa7b6fZiTPWw0mg+JZ4YDU8J/Wv46OsFz4nCqH2O0UPKkzjI3bA0ThySwA2d/kAVmQ/M5HMfy/0pZ8wLhoIF0r9num1dzaJIVU9SlSy0D5HhmLjdH47NPfdL0pcR6zTnCYjQWKNoSYTpelLiPWac6M+aqz5MJ0vSlxHrNOdGfNBRZXhz1GayHihWYSPZkC4MW9gm8FR1khciRSQKNdv8Qev0stE0z3kqZzNzHXxU3FWhqXbjDAYSOls3qD1n3LeFTO81uGRNN123U6u3earXYAGvAIrWW6909KWZvfT1KuwLS3iTBZSRXh3zlsah9zXzVWfJhOlvzFtOlG0JMJ0vSlxHrNOdGfNVZ8mE6XpS4j1mnOjPmmXK5N4xlm9Vbw4PjhlTecmVR8bNP8lSsuGBUueu16VEazJ/LDkUtXkmDoqwS45i++RdDIbGuWuQc6UvKQehKukEfZhBuL47AbuGjr9CRueM4b073QgZ/8QgzyaxkwKOPHnPFlO99GGpESUGlFAcx5MFwtRlQnN2hb+rZpzoz5qrPkwnS9KXEes050Z81VnyYTpelLh+ep9i7BDBtBRE7TrLeBiPjQOvYxHrEguZAprxUamFjSA4tscP8KddBOgNu8h0hhBa8C0nSeEa46WyviThyvhqGv4hsigiezd3jXWHT2Ur2Qfkb/GfTy4VhNhl1DejHEHUUuXFHrBChu16UuI9ZVljqnvyriXPgkenfbo0/ojoJ+yut0afzM7To2KMhFjLAhg0CUV1FjPHf8FAC/ihimrzJidG5HQ8F0dqi2xXoArT1NmGx0tQVyX9YEBQk9YGwL1qizzSSpVu6L1U8RgYFlL6TDE6smvA7Ut46nCJJVf+r3+ajOde5q66gH5lps3dEpX+LTi4WoyoTpekdJtW+U1J0Z81VnyYTpelLiPWac6M+aqz5MJ0vSlxHiLUbZh+c+BHiVQCyUgLmr64M679zDHJk+slYyL51Am+kewj9DtlQFQ0ORJyy/ugUu3HBz7CW8uqyvEUX+kFEeVCic3isqmuYmFwR/AGdTTyH2GJ6/7qEpGzmp5k6DxQAmvUADf2OBzLLgl/M5VdK23XF/ZXW6NPwfY7RS3XS9KXEes050Z81VnyYTpelLiPWac6M+aDXvLhMz8uTwE7zc7C6TWmd71hkC1qtc7OYsfnsy3hAi85VfWXY/FCPk33NK7bMO0tmlR8bLbo/LNx++2pk0telS8jWJ9LWCuV56EFJ7Jd44nvf/jqDwMizOza4B6JpyirnpkyQEeykWA3owTs0JhSPT10lkBYOIw/vVxK7QNPkwnS9KXD6J8puNPBcLUZUJ0vSlxHrNOdGfNVZ8mE6Xo6QGC9lbQq3p5KPP+SiRq3/lPqKVjoqCdsEs+88TJ6XHCZl6UuCaFHY+lpht3DMnNypw3N0OrIhFwpLgRaSwPDAYeNz5bfvV1SORJDV5IscEhrukSYItqq0z7nn4Gn8zOXW7Dryl+z82cyZRSeSRr1XqACbAWoyGtV9F8kOTbZ4fRjBMjTZp5kvq5zFYdm2DnQxr5qrPkwnOYDieRqVCdL0pcR6zTnRnzVWfJhOlvnhbCvjh1c9fgEx//nsQ+KON4YvBN9slgupwEJvgUMO5VE9HIViav/mD+jJCPr6HkLak6Pp6O3icA0cDjaNoHIeMPYBjkqIwtmahe4eVvTLtT4GjGr4QELEF0qDMg04cOIgUgRaltj61TB0HdmIkd/MW5TulRoXKQmsH/IEjxFZlcEPiXy7u5+f6DKLH2ix/P9AO3s6Q/5dXXlQvAmZqDGD++MKMCuCjWu2dMzqKVzc+wZ33ss2Rq+Nn6jGcOqpzUD5n/uaNU/gL7QJQuZ+PftHiXpJc7FOdGCXlu4EoVhOl6UuI9Zpzoz5qrPkwnJp2N60pnDYdwUn//jKqDv+6Fr4+RLb0zJvo1D0qatT1odXB+8fFe2PZC4AROPgxpEwm2vm/m+hNnwiNxT1FEJGOr8zE1cF9QtNEqGGmaKlabPQDlqThp5NNd7pUfWqX5tMuvfGo+HNurGdC1YBu4URd4Qof/incibQ5cJH1C2X6Y8cNjEGqkfVzgVPzZJjh+N/4eaKoo6y9mOhu86l3r5Fd8OaPjj/4R5/QBZ5JhluwHRMJ2mvfquAZM7Cnl//qa03T+7Fn1g/6AsTRJG4gs+/O1+wDtifPimTOqfgvUcwOE5x6TwdxnzVWfJhOl6UuI9ZpzosRn+WEDriLhF3EeuQnqgR9387tjD3fsLf2tvIw5a/iCJSdqNZbdL3rCp/enonNeHs56du/QNzKapUK3RPxZWclXOv7FTlN7wh0+LBvaDCMbmzaHny3D1Ws0d/O7bwF7JziJJrYoZiWyrow86wWMG8v7NZPKxuTkczFKypkpMWT1LsMiDi9+WdsqqqafQAYpjEkq8e6tBrjahRDXYFtBYXbXFkrRYYKF9/Vt6h7NRuYLGV9QOuqu7IhjhNyuFyG/WpElrPRfj7m//otaXJZkv4K/5QMN00dmTrvQlbsTK3F32l7oGo0yscqpltTiMGwBgzG3b45DQyM/EAiK+SA3/ZLaEmE6XpS4j1mnOjPmqqEr6fRsp8CyS/L6dpBKDae8DG3IDRagkl8W1TGfMrN2zYCdRjkHZpvfx2o+lj42O/t1uKbTNLK5qcd5BgqE5o+U7C5Hs3qedgIirA3P0OPi6iHGg4Fm/0cdcWKTreArchwOGIo8FFRREjIjwyYfeYPO2FouBgEd3QroDl+n0c4AiFG8xvmuIb6JYXgUywX7W0zf0b9skqRllOorzXs8y3hUx0b4KvpCBh7LWvAmX7Oq99bmk337+nHtW7bNDp+h/bkTFpEfzNJp8hb3HszwlQHWCf3/J8qCgWRWx5icR96UAka2CFK7zmeC59HnDjR1uxMGnohWnWrDOGIfLrcw+bqDOG53GyJau3XZsV6zTnRnzVWfJhOl0wKG9K+kj4hxOTw1/cOmngS88w5gB2ruNCWK3I2arTQUnETqThjpcpzqwDJ7H4P8Tw5BMeAK2PzoHiCNvJaOkx6V7us0OpWcR7VP8h8L1pBkskXPMXjRQXPLftq486rJYGQgZSz4BDJ+9Dov0tXuU4Y74QA36PA9CNRROH3OkempG4GoySV8NIBAX/seVpGQwx5SMZySbOzmW7N4BtNonkKpNK0Uu0UXxCE1d8PQmyWYPrg9uiIXLIEuzXmE8wSDFnl0ieoAyW65pFSGzIz6xrPYvoFWsLeekBkjUEQT/+ADUj+3nMM4/lSCOcO3mBg41GXUOTdU3lVBiFftHywgkJuJw8EMEuI9Zpzoz5qrPkwnOIFlc2ELIxxg/Y3QBd3HaQvxFvzZzvuWyljWHiBTKu4osmZ3ZHO1SFoq+fnsCGG3Z+U36h0ZTeh7BdCfbfbDu7oRdVvMb9ewb2Ews/pNjhMlKj32NnMGPxt2YIyYELzawtTMRBy6MsIGY7pf/7soBL3cXaIL25w0vUCN1dGtopAGotS7aRadm4OC23OD9kaAhd8bY1TsQJKxX8q7GDTLX9s4slKw51B80S3d39VVODUUs//ky4jxt5nLmBwXsCZ7pR5roiBQX8RErJtOP0oIPBqR1zsiK+yOqkd6NoPCR5uga1BOncxQNfUyVPaMlPSYhGpIIhTr/JiJltnCbnpSrp8ankOjP+Z2Ny3gBxmaxUYCu4m4lz4JHp326KLPL/HkTWzod9vxVFH69GXharq5mESzypysHIbz3IRj8APfkYRYgINttImoipWF2XDKwpnypoE77m7Jt1E3NxKX95AfAKAxNFxZWfl7kAXhYbGFcmpe8FTVzfgQiCm5EzDvA9Tumf6hUMItRAuVWx34wB/Q2JDaDEOumWBuOV2zeQWT6wQy+oJf2+hjCiXsqYHW7QYWxbzIp3HUH1XjC5YSx8MGX4J9hct///lbrh/aIEfGR12bX//+EzawvoOS0cjlrBYo5G+PawwDC+8+pxH5bX1zX0Aygd7AzinLGZSf1zGJjkqlIikObA7L7RxboQ6FjBGsO5IllJpsnsR1t0kR5FOyIvMlPiciVGu2xiQeamx+UfhVY+2uDAqbiuB5omlbjUn5BO3ymhuDXisX42Us5h+uZQHZYZVOPfbJHy8eepHeypOva9HWq+2arCsODOv/brN6EjP6s5n2OrvAKi1zZHf8F+ynVvkkLFkLBkDqYTfLQ+V6BYQAWw2pAet23l4+/p/wZmTT2zysXWIBOScbxXyBXqNyPF5hWzzbQzazu1hcQsmGbl9/bvur5r+721axu976EDyqzCnSP8gXb7SAuOjz08Cpc/tEV7IhcmZ6QHfW6/YZK4nLhkn/YuJoLiNa7lXPaWt+D5GlKHPltB8+B5qk30NmoFAoqqND2PRzkWGB3PqCIPdKqP8VEOfbx9pQeZfQZRugXNk68rU+h6w+G6DEK1J5X3976G1jh0EWE6XpS4j1mnOiycs13E8HVLndHY8TD+L+DGieH5MMXf1+gh/D8PI+SBrUzUknpxMnzcPIPrDqVvBYsq6wRhGeCBGNdoOZAZBd5OmsbOmfCjnanxgz5+tj1ii6dze0v2p+odLcZyqG1STQmc4+wcqTLiCCJc+J9oZzM3p1bcjBrRQu6ocVLsiPQ/QTAQwCtEiuIho1VgxUTfo6P/xsjpna5LCovMLtO65tsPjw1VCYC8jEs9v70892rg/LEPaPnD/MyWF2kdYQElk8UHdXYrr1efhGA6DKvMUfNoKEq1gogVXOrtR4CMNRFDsBhnQTNj0qwN2HMjSmqiHAitXMz+CJSq9A9nH5fa8Q+/ZzlDDg/D+ST4NJQeOlalyO7VNsKjVbcW09roP6/NCMie2cGEbZXlsf5oI5CdL0pcR6zTm28O03qdfg+5/A6I2yAdRhhG/rxbVmMBlphIzgcXjO17kLRQ/o3PpP9vPXE5yIfnDSib8Gx9tiKxrNGdl6T1nTL7P6y/GYG2vIkDGMe+2J5Q7eELI3cDPsEPrcPmGdwf/VyKJE88Sd+Bh1ArunV+nE1FKRXxz9eEsruxB2hCgd0DIbIcaBQF4ULWdbm9yZEymUnQgByvrj8TeF3vTMQQv5qCfwc3XbC9KDP6h88nKj2oVdXjclsGiuZy//s9eBuX3BZh1/bMsoEdlWXgWlEu8KFYk1ODn8+bef2iOo6njcLQbDOPjh7ysLhy08UHoYuGhlthF+Ham4ZTQ71Q5gjKcXg4rhnAa38wobcvuyy4jxo3UcbtAwnsEAq8fT8/BKDtZ9SVayJCczhOvW5ceJDBvveVGluSBcufBI9O+vsKYhLJyu68fs5yjPx/ynwslf0rMymWKjSzrP3D3b32Q/YkFHnn56fdrCylTDJ6w21j3/9YqaaPtfLp0LDzxA7hjHKiJzqFBhvQL7hdWApGyZARe3VPXQ/ALGRImCyQ8vODsvqt5FaVwHJ/I02I2f/35f3YDl7AvMKDG59ADochZqi1FjFkgv6O52p6LbDYpv2GxWsSgxVXeimDTafCw4566vQ9QQmkdGOL7kmraT0d8pn46dAWROafsssEgkCMF2eaWrBkGuCfr4SV3+zc2cazdzaAf1vYNAihnGjKQq7CZ3Ijh8Xxx2W4DqpqWjZ3t7cuol+1FC3f2nEqoOJykc2Ls1FxVgQybrFRKN+EcYwekQhFK//2J2vTgVOZQsHc4+06984GcI94SK9KXEes050VToUR+Fzv45m2Ss+I6l+HG1MdgEIpka377mVQHlugUX6faYn6Aps6v4cxP/b0KTeonj1NccnzUl8pLOoAaemi1SEfuDJGvlKw5rYw4d+wCwX8E2Bc8hA0QbSLCuH30TEBHGTlVNcJplcVDtFfP68tafN/CwDZtMxff5LiZCPr477i/Ly/hMrUrgDqwMydKyq4tn+jCrw8w9Yf51Qmo7pNSBUrdUxkfC//WiCIf7HH/u+ANd/IbDcwq8YMPd0v1O6but9+56ZcPer642PjQzTgU/6SC+9D/StxVPuvdv6imQfKOTIUywnmBv40IsLbPif+RwPzuyHRXc9fpaEPRzHicRrHVDwNNmcHgzf6YQoS73pw74U1GbPN/n03Tux14xavs55ugQ/jOlbTWFcCGUFyhswjt3DS4j1mnOjPVVJnpKROkCXoky1SLQceWVN2YSs2K55Hmip1Tq8/Hb9VSXw9MDzMQuzJ5S5W9iH2cUgpkLvfnzj0vAfYETtD/s9CCPFQpdW4ouaqfAqO7md02wsDOcLs2IIzRTPFOKIi+YUVmjsbXQT65Lcw2/f+wGm96jqh+57aHvM1gg/rA/3+C7+/+m2NbG2MgQDr/aERa14+xipOYrukk+4M1mVPF+FTDv/8QuhjCL9xD3jJkQEm/z4f/Kuh368aoDKtqYwcJm1r7s4rZpeeBlaiKbREC2BjeJ5izpCWKn9cDwuUx02U2lB8mSUckaagTZ4i2l5MzvxBsyvAXQgQ/pZHuL9MPebYgElfAO7HS3gDrjyQ0ZiRYwDHgMFcxe0UqypP+xs/FDKMVnx9FJ0cZqTWvo5gDpKd7HUCyXAJmlLiPWac4eP6qkYBN0sAPDDfq2nOanXc8NS4kNXOd3sYyrm/IUEX0Sh7HwF+hri6JpDmQoF8Q//upfkWMIAJJJxppmQXpC37jkr2GshSR+HyXE18xg97ZvPO+TQNEIkHJ4YeTMEDAotUdl9/XWVf0xUOyEKL8skHJCMapJ7T5Wmk6uW2be1H1hnQdUQBVLyyfzucc743nZH0g8Oq8t77h4GZWNbP/n///8s4LsF+PTuyK3KOrN35EGpulc3zRBwPxbAP0yQSlEynCtiYvZaj9byjjKqRUZYd4NgTBE8aOernV8dMoJhxiNTzrYoP4Z31KWmgkBiSPiz0V/cqiyX/dCZ9vb9GfLlejoHxsRLAXhxy9Y3a8dH3g79UvDdMQ2cmrLzskfcPPMWEc7VrajgfRmOLZhHYssBJ/k7cK5E32l5NMlVnyYTpejTbgHL38XBSkqpCf8U0hEq4uOifyWM4B8k2+7c6EZ68LFoNCOGrTOijb6p4xMs9xPxBbTMl6WS5I4b4XXMqhSnAp4lXy228olMRtdxf9rollZS6toio2ttv8w8GMX1A7x44t3D+D10yQO0dEN5LyGzRRo733b/FS5FYf91ecb8KCBQ8pBK7Us9qH1xrvmQWPMvbfs1vZRslyrrj6iFBUnMcWRvozGahE5CvKD/sySD94y56oUlpeowlEcke+26Em/M2l0jm2owcc3ZDkJSFaJAelUHEwAyBRsIM7EQaGeD05Vud5sh9FWv2Vkfym8Y/Pi7M9r2dmGGpXgm57GVpmittWD8b8BCt+jgnC4gvBhLXxpkpuyaZMJPkuBx5s1P/nY4BySG4AaINjgcCUnDdr0pcR4i2uBhVNchvkDjxWS/IXAppriW/XFflfpxFvmgLvNAw67ODk9fgycCxqrgZlbSjpvqaTaqSPlirCxlZsblVzKkZMx+JefrWistsv6BEYjbGqoYfJF59H4E2Ax9gKJf957EmyGvbeHNiHryb0X6wcee4SwqTuE0d4031uNbYlbVSKSSKeK9wRTTugBt0RUMIPOD7KW34ubl4Xe7I/44+2hwt1ZPYwuAlp1gi8HFyxDWQeeX6n9uVbbVBv1ndivFWeHP2GNxY4JYzuPcPRNNU4eWIDlFPpqVgXDyleGGPofpjcpz++5X6Ag9R+LRW2Xn0a71d18FuSUCfdX7U180U8KJ3C82I/iTXk6c+fga+QqD25jRHBkjdO/SlV9yvgtTyALdBUhnHdotLYaUdfBYTRXN3aWct+yoJo/JF9Sx7pelLh/AxVT1q1kZ5MAwPwYmXsHWxpKt4LhtRHfn/hsUh5XRgvH0aYlEWbztTxBkth3ZAR5MRWRVZIzMpWGTpq2Z1Cq092jDsjO48/1HMRBCMQGxu4PeQMcSrf8XM7hoZR73tAP96mdZeH7Wtdnk46Sufxv7MgbZ+pWLX2le9emvO8kMLoJhtg2JMwPt7/JeQfdeSQXgI5900pInCWKoDE7MaZpIru/S5+R19QFo+tqMp9Z77rQn/faxfCdU7U/9k5uTaOOy+W6MQTPs6J8vjG+d8RvsXvmrH/gjSkDUiwoHyS9FkHXc/jqv+qxH+ueCEhD5ut9mDKrceiUKlV7lYrSvFuomDhTtwfp0DGe9oViKcZyjkJS0VOl7hlBYLyi0jDGG0fl+iArH6ZTrd/9swqiKg+uftWFnSOTZrONRrtpjK5f8DEUpQ3WlIiZc4mDQ2rXGzE31LVM4lurjyknIhs6l79T2Jzf3nxJGVze/Cxrw2k/rc3O5/ES2Yk+Y/z4qyOZHutinrHTEaisOX25aICJyDCI6By3q4fEV5ukcs9uqUvW4ufHc1tLwB1YlRwZESdO7MD1+fhmxZJKyHOZh8wqzZGoomF+jcY9eKJuXjx8pQFlwb1tSLt7l+SWcaoj6/al1x5CcQCgFyBwNX7tPl/5db3eFt8r5R52Zv4y5xrV7TwMq5GClyN04ohNH6En1HNhLgQ6wZLuWWKtg8TVTSYnkxQTa1AXOMXfxEepvgZjBWBkDzYiSrZe0xwJcObfmjvRxEoBG1p+OiSSjP9L6Yo6VB2u32MZt40W2wcbPHuqjmyxU/VdI3sYwWPDTYKP93hgGOI4bhajJqLAeVlSPHU1bLP4AGOhIY9Oq7WwDdn26AtybbsgKYRfOARF+IpClJRvcrixvjTJbRzz+DvS5/Bw8ZnAMi8enqnGGlU5MstLdLfzWsQsoFRpDBHKFbliTYUEIClC+Zuqjy0kHHLEl82TsoV/l5gwAK2mQR9/xtJ3LYqGxcprKvrUBkko4gir5f/0pUu8xJif7aFrtFz4VsY4fklynq+b2IBGoqs07isW9xzTWPEhsb4MZFwPVuahqr5mEFMs0f/e3w2CDN4W0WADagwPAk0Son79Wkk8JZI0XmHeyPrw1rYYvr0F4X17MvFjU23cvd7a3jxwyLHV0jhOVLk0TrfXtzy1F9FN2k42HSD4AoqLc2cYpHmJTu/xvX8RPSwf5nDdgi7N1eFmoBqOenfyvANwd1P371UEgTtfYSgU8qVqjwMCHaSAM0yzX2ydhRYZ0xcR6yBjYfPpECrHPzf/7d5ctIkbXXGQ2Ad/J1IBa/KAB0FDW64o03LsAi9mFAvzfk0/S//qW4LrFCHBAgUy/qMryaKY7r94FI9Z5loRVw2PmLNlGpKaybnldJnujtRFJyIRHrwDJbGSVexVkPBFh6IwtpsoqOkLH07EcgSKeiBySFPpy0QShFIH/+HxLcFUcGyGH4v969rna8BewfVdLz2cTzmzovLIl7eTunXkbmqEdyB4v8r/GeYrwPFiGH1M6olTAls5hf8H7mBfvkGIqZD0HNU3kF3ubjUc9a+ovprNP4HzKouj5Ozj0mP8WYfcRX1B6PpKYtMlstBo5r/+noTl0fikO5rg3UdrxIgGeg6yrQNRBi7VTYkPCJ/Bk0y2V8aG8JxuVPBtIVNzjdcsqAbCzggVwKX7CKazUveKbkKOo6HPl5pS4Z5rqujPO/SN+uHhRgGOaJhwlkxSdnwM/WO8w8sa/khNdj7Fcb5pbHqgzrz0nY5UNqOC319Fcd0kebaT2ov7vgfarFgs951WAHFjQGsypAz+jPQkBdkTUpgqFS4ZYtxsqjK8J00buSoV/ZvTfsO/WjBMw/885KRClkHgBv/8Kj0IWGnGncJAak0+BP0SYhd+/0B96wWOVUbEtfYu5JpRQ3rtpL8afbgKv8HIuuVYRL0hsBoXistbR0ldA8Nw1RWBeexHW4hDug4/NcYov2Dr+hhpVmaceU2u3gi3H9iJxB6LeN9ap4zQgcKHaluDHASdPzspAKsnzeAj0tY2/QpryE6lqYARCGlx21XVPbuWF9sROqRRhp5xmPmH4ldmvrXHCrqUt+j0fpPO7SmuIYlxfdPSeTZjm0yhTFtOafvZEkfCadVj4GBRsTbVI7CN+Jt1tfD4B1GkBqF1WP/O5/1KU/lCcn6RZPhnRTcoZ/UMXXYoSOhGsPj3xRgTs0v5Rz7y+53QsDeyXFJ4FZVrhIycQSpb3yz4bSbSyPKqIASK9OZmA3ubO2XGgH0UQ5FQv27BGxWUZAdAiX7udcCdfvE/vv7cVIPSA5OdUXWdbmLJp/AtNoFZbkaKgpo2sj9OaV0JkgyV//8bWGfx5/X4z/h3Y0AtwhdLwiPTuG6G7zeqP2OLFajikuZu8O90w/HefzioyAGaVWCbYwDbwuNsgJbmrOBlo7YFoOgXtnQJuX/+yuKuIeYL+WfFHjeigZq18DBqt4xuCips5rSiMDTsNwHeNiXA7IziXKf4hcAHnXkZ8pTLSAcELffcYgEbqfiAHowf5U6pIToBIc7kMWDpBJf3IsyZ3LM+8ryIuId2606dn53dLYxZRYyXbpfl/wuIrtKdnKrmE/9PS7RtaTWl1Z3prUV7jLplpNe/wpf2SGuNI8QmHYMXKZvowAtl1NjJK7ieTxdOTX7g9cVOZ79PHPsvrieWR6SU7YMWyvRuzuGUgRbb+ITkztaopqOdW3mvkYbIx+PkxbNYLWegFgaUyU3zfvpsRwCsJqoxZhBXnVb2le0h2oNBI01bEIwn8ZCgHjJroaZMwTMNjEPVEz841NA1cxJybQAXLuaNU5mych+CxU5/0sb51M0Ynb8d/8t3J2Vofc3yW7I6BtkVZeYBwekXa21lyfnbo+CZC51F6K/ZV9A2xZPAdkf0dgTZeR6w+nzerXn7mcMY+yrn+ZGy1pYmqB6h2Dhk2EG0+KSX0/kUGR6RfhlzbKlJXa5Bidh1RGQ7k6jcuPqVqY4BAG4Ti2U1F1fTmno4AkN7iZLrtgJWxnDvpxNquV2pZEjCz6w25cRrbLVsuKZviYxWBuf2LPXp72TnmbcaEEIF2eBPcrli/zR9sWPeiFrqVUOkkNyjRCJqT0ioNklS2rw7Iw5TFQV1wcOGmmEaN8T7IRwxDvRlzx0T+9D//3MRHjZ6fqiHEeyObxjwtnJXmSDliKIboPwO2GZ9vsN6P3ST4qOQAHFRR9LDXLj7fsI9tWYl1DqgzNrm3vfVugXbiZyX6FtV88DUhcOnpoidesPSHOzPq3+ANmj5KB+JG1clEgaH39UPD+PcbJRQiyZR/XbYN9sWJBMouiv2yE5WxinE1NbpBznHqsDfaAvbwR0WegsUylhtVoT3e5in8Sf1RxEA3Z7zmU8+OvWhfK7e7q5ys4T9zPPKQsgTTU9FY/4tFCV//MOWcWThyjKySIr1DQlH8h96vf7PrIRnCTPoy2euBeH2Hx8ODSI4kr1nN9Gb5YEHC88xl0RKBvxcbshYibxXsD4MLQC3Ik/S35dda+oo+FQlndJGnskEt+F34UNUscWUDP0dtGQm5P7J0xzrMqUXT7bM554YH5xmGnQszxaG5lONex4PZv3PmO8kmah8uO8Nr8rhBwJLX8qAg7ZdOvrK9nN/i+Pxb3WYjmuHnCqt+eP0nE0YelebLgasBscFTFW4voQ8t0mf5mD3hfBil9d2CCQ0lCga0cGG2JTl4i4l/PuFpFEg/Lg5YsZU5sKqxEsMo2XdNyv65e2ydyFmiCd+wRsLCTdGGy9+GBzZlPxs2pf7ZdMSPwNeZ3F92tKzrn0mN1ZDYOgPgpC3nDsHQbxguFqHihxD349rGHa/sqB/SSl0Pm06NoVy8XVXh8g+MGaYMNZetucRQD+cRxfx5xr9+oHx0RNEGIoUNaHR/Td3FqB+2Tsp7ajx6fPwVfPq1sTaHYZt/Q///ZUQYv8tqgh5JuN5g/sc3Hf0duuZNR/yUgLdYCZN8sk5162sfk+MLcyHWoENuLu4+0XseAYVj4wEPh4uprtBlPlqPTfsx8r4cCxqwlCCuOwNHvUhTCjWdBPxi3xsulgf3g6MLC9zOsGShZYi30tdqSWlf6fWF125F4XlBurCIGIW5EGK6EaOiyJ0yygBLFPutr2xM9OsQKopaUH3a7qaqN27SN9m6iM5vJn4F4RUKna7kXjDznyqPMiNxnzVWfIlzqBxynjCjsJkGZmUs6sM93F/uYGBszSCEKm0e+OzXwR9DEED/dmM7VwkyaWWGjauyGzYkuHU4/3XeourjDtfmPUC/7/KV8Ff99mwtHEKSx4q6vtECgv3nXdHoA3uqwTfVRfKL6y6jyAbsGG1TOu0WHV6xLCIeJg6snwSdCRO5EJMhDnT6PXRiKN51IQg+4Lk715KYdnBxAJs6bF6GX2x9rJE/ueP76RuoHQujqXQsV8BOt/a9ey8CpvIM7EaT6Jo7weK4CScF7A1T8040B0jzITIQ9KxgKM1qB60kIuWl0izzS4dDht3j75FWBoGtcSwz896vdyaUWZ2UP7X3tvgybJNWfJguFqF0q9uftrVbL1j03frSDYIKm5RaXU56klMxK2fpbe1ndsX8CFy+TcKi817BTPjPN+5IZRt32VIdt8xIa76em4NaFxHdUZ1Fs0Wt93Df0jnPnHO7fE1uKbvjyCIztd99KeyI97wbb9CKzqn+vnSNg32+kJHjKXVoM5K+zX+Iffzjk5h3139CFsXd01hSZJkFN8GB2XkTRBZ/dg79xgD5TQIX52QzRZ2cH55JsEk0Sf3QkyV9QSGuDiw89t/JDxgp0Sb8i2bwW8IqwR4/pEv7luzYCZId4BZoa1KZxm8I2kVhYv1Y4CqwElc0owMHtDo06bqzrUrSF7sVaKqmvmqs+TCdLd0vzuoelNz2mRBsuRE6dbedk6TezA2OEX/mXEnqwYSaj0f/6t6iS0bk/Z2BB+nHFTc7/dibGwDPVpPlo4V1W3n6X/OG9eYZ/fs5/9MsgoLrzOECfk1WeqaHnPjpoZLM+W2jDfxsTA2wtFCzsJk8Prepwulajn05fRy5n5eYEL7c8KA9G3HqJz7JhCYi8XcdcHiPpF2Lw4bfc8owBB3Uea/cIck04UH4tjoqN4rXN/b9Boyh+mpPcthoC05PWBQ+GUJKzqlknvka57E5rBTrlsKpSUOH5nVzfcoKHWA1FE0tRmjDYgFsaUderqoDhfrZiIre9FCOfH4n5FOTQ05+FrT5MJ0vSlw2i8Lv7gxOUPLyzzKZBSk2572MrVOjBytuTEC9jfyFeOMml8jNt3Wn0j+rtNlePcMxpwfov//NQX71y4AYpeaKfPJaV2kkmNjIdv9Y0aeEz95LmwNxptYiDdU962k0t42Ld5hnFQiiTXvxi8iPBwcPpnAiteutvT9xtw+tT99ARbwHrUlFlGgtbXc8waRsMB9A9ifmolDxC8M03HW3hwcgfOPxtIG0iuxS9q/sOc4YhmORSCSCGL56gkBI3Ljqb4GreK9o1V2AxU351PUWFnrfPXSl73Z+n/seU/m1nbnsibzMUBCp410DGYGbWD8d10f0pQXC1GVCdL0dd3qSTbB6nAzeG0UpwZVCQLfN0Km8gVLuCxcfj3M6pfgh/XfdImcnD+DMDOEX2wFtX/+Yu7aNnkfR5EaVbaXKqwMkfoV0ijphU/KafgT8ZWFzQo3E5lh9yShWS7ZJdMhufgqDMac/zT7ux+2HL2lUTmii9vVn6jr1L5lhndD0b4roCmj5nq/m34kSuLg1HTfQvovgPXM1AG2g7PVwXBLRN5DU4pE7ppvTBCW7bE+MK8LEIZz11S2ij4IdN43CY8SyRxN2+SP0kTH5g5Lt11G9ieZTIvsb/eGnqaGdpPlNGR7AltjeecVGUYtNEUhIQ0hlor1mnOjPmqs7FMt6RQ3rQGBCHJHdF7b2aD8fu4MU2gRp0BQRgxeTj8VnwasObisLRS0xmoiz0AFAPPgfcTvS2tLDLpXfDA3u2P70++wQ/mMXjqX9aj+4LQUYvHPHqeZZ+LUy6o7n35aJDhpv20xqGW8Y0VzcU1rusXaVws2vRNVjC3xMkiSyXf1fbL/Au8RYWtfXps0fWtFTM2nnFjMK1hhnjJr+aVazmftMmEF3hD/0sH+ihpd2TD7q1ALYO+v47mP6a8OuWrr1/X08Y7LfZCWHMI798K8Qk/cR8hS/PUaWos4erNLThFg4dmc/dUt7nyUy5ckt4j0dqYe117Q8t08/fdLbwWVwwleMGR2HcSwgFFTnRnzVWfJhOlvfk2ziTstUaxau4f4cmtCdkLGKgBA4H2fQBxzxuAgw6Co8pgszB834DTrY7TYcB6Ek/osU/w/vGZ8/NGafqeRH//DwDNmHqIrPVj9/L/Vd3BT3vn/xZAwmoa9v20JSXu/crSolSBte2m2mSKVslrRZ9l/zpZq9iakBF97waREF4k9Ttc/samUO//0n64mvspdZ7caT60/2hV7FAjDvJZLq9TFtaPhnLYSoGDdg8VEJsmdG6PR/m9nP1Ari0AouC2nHKErHBTzyq7MNn1CY5oBo9yiLVe8IQcItD+Lm/iaLTVaTHBrWtoQRU1gzkMFw+pXSYLhajKhOl6O++mY93ZoxDYExRr4QUMkv232hZaZnkRsUdaLkPlgS/KnJtFj9s/GMhpA9J0A0H8i4+HFdIWwEyilQdFT78qVHI9mAX4+/we3o1yCHkB3UgUzZfksfVGwCfP84rQSHxncLpJE5BLhtwVL5uoe/HhKmytbuGnpz69vuekLWri0RxFwa83mUycUa9MtOjvWCt9wWahKDqut2K/c6ig+sbXVDQcS0s9Fzivccj8V6hCgm5C0uK44YP3Fqu6+MR0BC6GT3tlppxIIwjzVtDC0l2ChouD08Nij9lWSi1oUybCL4uV0aqn/2XOPmVIPEPL8VNezgtxQ2Fie6kK9G2rfToz5qrPkwnS9HZnGu6BVnJHNlQSvju45co995wHINznBNKOBJPaSypAagTB+gHQxfyDs2cIwfJHvv60fugq7/v+6Tvz60+wpT0e1+JyLrlbUC+yCjGhS4rXc5oYbpTppzm2ULTESz2alDDyT6VhFtm6oPiIOX+vciOF4iZr21KPupLFju1Xv3nG3szz9xxIPxkNBLmk32lkaE497cpbdB7ez+WqDEfVvsegsZlO12ZcpLojMD3A/OJ2NFLgKtMpo1ts+Mc59KLHa3AxpqMcLTPR7cnQ6VmNlq4Kpk/lJnwdqWAkdsUXldn+ul+OXegsOsFNi6WGWPvjYq++Vs0rVounJYWe+cMQXX08Lro68Np2mfOJEwOeFYkRtO8Y6PNJE/h5dLR43i5XZz3z/WHkBSrqqxdVOsU1JbEv02AVBf4NwBpTmVMxg6s9DGpOGb7qNcbceYCCzXw5FlyLXbuqtXEUsoJeTw3litrnljCwfIjnnX9WL9sgGV0CQl5D6ALhfcm+27WjDjLvNBgB6psA4gMce64lhGhiINSJzOyU6ORLYqh7zc2GaywPyGa/J4UdXdxd7j3oZ4AAAP7nZvqitZ91DW+e0lrpX/gAAAA58bwVydEc0uhJvnslFL7mR7/L2Fsm6uNNQI01ZWehPlP7Kl+7USv/T+Ig60v2ZpP7ynvJKwHqAZord8F+JaO/+8W7EoFPocwSLyy+dw/xCgZjILbVZQiw1nN+spQy7bQiI8bjaTHmcxXIg6HSN/2vUQqrmAX4NzUwbZiWMNCvkCGdN/MuaPZ5l4k3Fr+IyJhCMXrNs+3IuyG0U7oDGC7jElEcBY6m/BxR4GEw+lvjaUY+5cvC0vXyNi/C/b6VVL1H9899Y7RceF3NN7FhGFAkjrcDdJ8Ohjo8T7DhbFvjJCgc5lg5hOnrTpKU+YQqcoLKrCzT2mhLM3lRCjOSJyXu9LBz2eaECtdNs7UFwyrJPJG3m/4oUOkKet/sMtjWJBCRfTNX3qddoOF3LqcOBYLJ+NWaVHQBmVMHv+e/1nUUlTKfs2lHbDVZ1ZfRPAGO43radfOxxFByVvR7vaGaCaxZu4+jCdqylSrKlgwm1Or4ChiG3QeKY5T7B2ZjLXv8VVnjTwKOd5ALlDyJPFsNUv27zfuPmY27AfIG0ceelsBV5y53abTM7bcL7FuymYHQAYOEEAfHl48Eksw1RFCF9WyLI2HK8FZ9MS0F0oXsCyzMEMqOjskPEq/xOHiGgYO/EcxJuBD9nw/2cv0d4Qv3Mu3BLU5zZmpnfbRkNurJcCLbHVEDQaUHeim3VFivZx/7SAYBwCULpHgD+KguaiU4Vg5QHJ9RYrxaKvS97fhzWHs9eiZGBC2Ht8elMTjDwklQsaM6tkVWkR9y2xJ6paPD+Aw96Vfg08UAIpyB3oPV6xXO6+9Q6JdvrjXJna4EhPCykEmZPeAAAC0IirCTjSBMTl9IUErIDrwPKa3Hv1dbvnJO/Ht+N/WFCtsoPhdLnIiJRwQj/45pgLhaklxWtgwhZEz3Z8headh+kp62Q99Pv3u9qENkhKRZ/UB8FlEWmbQzuBbIAry3DB5j35nXp4BqUqtGhGuX+cNEVRpnP1bu6ONzL8zNVaRK5q8Kx+dRHL/rBSWkLAIjx36EuXQ8svk+ru2ufC+a8+SYfUcbim8EwYsB8pkCCeqKcfga6Vo9zLf3y5O3VhBNXPgYledSZWZsXCEzWVkNRz3rnJ1H3Cp7Y6vAN99gP3g467bHQEziZN6nwOPrWGJO6rUnruLn0Ef/3jYP9VbiMU08CdaqkDe7CxsK49CL7HfaxPGdKGlaF+xcrHsk2tpVJh5v9++/wyz8so155Wxn1SJyhtFXvFGOrntNZ1gv7dMmGHuoYwAULCJvf9llUTiUMWE8oO1ALPWe3Y/Fa7l3fGqRvCnjbkBjSYfX7cwYw66fcib1UdGnzpAudMglbI1a9cPSyzpDkDhIVBTEcb0jd6XhSTxNaBM4an+ps+P4KY9Txi6ZtE8e1/ywWUdlkxDlvQTUW/suNQPrcJmsIMZNxWvWZBYcEmcQV734WyqCyXLOYWh2VvGVP0UtCdDmpxWqEUeCrOflE9/NlBRMqQ6ZpeXtUiNUKDY2KKV7tXil4VCLXs+5jjSjgR6a1SslVcI35Gy/psLqzgYd/nZIMH5g57teOJ0BlE1u7aguycLdH8RK23F9p44y8/qheRxdlbmD0tx7e1tiPp61uxDRfh7nifz53KNaalkqLXX2ET2/Gk98dxehxTzauu4rHQOBubqMw1qTAbLIAuDjoI9m2vby8qRBsfXDUBrJq0rT9W+Jhd/E7jx9TcmPEDWmnh482u4K/a7D73x90AwiwtbRnPZvCayEqDhTq6rELsxeru53X/6suca9TXh3c5Mcjx8TMD+gb0z/P60WQjSfJqKyXluDUWhKqg+hztTEoqvBXCIlrIsKnGhW4uLT6g560ZZGDsodkuXhc8CTuv65XPdtHdS8NSXcsn6xV6eg0vildmWF8lANMiRIi2PMcMo8M+O6xugoj3B1IZTSpXCx1mtQwZo2ixI/JCfda8/XZfzrHjCrfXYiWUy5Ngv3ggazBsi1BoycwZ6aLjggbgw8c9YH2tQnKClfDR4aWRkhg/Ei3k+Rv40fBSPFxJN853OK7vvUVdCrgO4QFC8QerIynXxnhXlF61bUTsx4cdaDcR/8wBDyuksZcumGpzKPXVe7Rz32I+MGY+aebGJJY0UdTrtc0Vi4ZDkaPiOrL7l/fxsvpRM5Ra5TVAxWmzFTc8xv3Os75NIvzI0fRti1l72lvN5qqfTss3KCkPWZEBkqaSCLUnZEvb1R24U/3vLw9RJEcbMmizRo3xjRKDdKMVHBh6ubvKKk37ySe1LbogclvkPctVrtHQ4oxbnEwlUO80V8FMoVhepT7iE6B8ve58lUy24AcHiFbHFpUjISDnqkfJCTPwAOPnFYhPa/kL7gtW0vOLcFyohhgElQzCpd9//KRhBy4E1zEZcDJ222+0WNF9rQakrHxErOyDrTGG88xXb3lUMbT+8a+dQzeJe0bit+7uNx2+L6ipwsfqALdw6XQ13hcbF2Y77H1RJfvIvdVX+/s/jI0csJX1SmYvz53t+mlGPPasJ6X6MCQMDts9yd/600DeRAseCcR5GAnDelMiyW/97gyK87PzNq7OwdwAB5MHlrKq9eeHaziEBjL8QL4z9tmacMgAABTm1toayH8oeyY9/Aqv75VBge9bSPsiGe8Lu+V22huItxtLhLNbxtLxEUeFrQELSP+QBfIfLER7zj4PegYQgJeN9kwnf5dsVnCpq2tUCB9nIj9vhjjG3fKr6Do5IFTpNz6nvxeI9j+HBEktmwqRUKI/TPyp10zUetatIvB4LYfKadJckGsOPB48G7rXOc3fkbhivYCzOpl5JCiNXFAnMM2Q1tSWTQ58tRjvnwnKZdv6n3mTO+f5IkAQJPGsxZtEW9oFybBWuDc/eZjSVNJzvNa3ss1fWlH0pnY2J+ytsuJh48UYd1cIcoH1jPwRzQoM6pF9wSrDUwHAUc8XvdYH/8n0GMlHZUJIkvlHCrClXuOWOZFCqGyiAlEpypmK6rYvo1vC4+V0h04ASaTeMNm1eZesciE6TnZ85YKzDrFzPa2P/tgSOVEe+4whwOInrbd3mfxUB9R5h9osvGdEbVG/ScktcaDtrCWFxpdmk/TfDO0/77uJI1DxBgvhcsR1k9Pc4uG/+0rWXvOFHS4GPu6zM3JTBfJk+8KdM1cBC/TGuoqfyDkAagIZX1XaTQW4OmC2vyzlFIKQc99MZPG/cFlBChw/g5yZ1d1FrfeTHdeh6MisEYZ3MK5wFAjm7dCmZi4O9CRSwhHqyuCIeRZ0ez0qqt++NJ63v67hWOiR8DlSApTAxTrxKlZjyN/yf/8kj6/OLW/JF7rBO6KkhwZ+LZYamvghHShQVS3wzNeQrvDlK78/mxv0Cr9Ls7jnKl3coEqyTl/bDI2g5IH6KMCw/H4KFdGhrwsOULByFJryuzMlEJ+6vfT6g7QRwJ8hjmZNA8EPti9tGGxqZc8UYrgnTYPYeEd1BQ/BB4DuS4aWkig8xUK80DkXj504qV4v7qUyTzerEd+VJCSl7l/3p57Q/+DHqolKSZ/aCkD776hMt61fUmVemf7lRhmHwRrmfZtDcItIyXQdeAHeyk1XwtxuOOrv7RVokHSCHCW9JuupGQUZ+6r+KFQ5SX3w9Fbq4yxLYXQD8ib2oA3X5U0ylvngfffd45GU1BHx/8S6hiCjMbPuyhHDrwDo1Ijs1aSomWBuxj8f1ssMoxoHYJOp4tfVS+o/xwPFT5mRbqmkPAafGXbnt/Zx0b1U+XA7t0O76ohdfvQ7d3sGGREZ5K+OSaIdp1tYo2ieRwMi11aiSE5JKaWiNSbsv230VgzWD3xhcTCnVlSO1w/vUrUNJY/MYfvezhEpeQEZdDZgEG1YAm/vaOKF6QBIeUsWSzVszKNkGAip/LCgfSNXpzxkX+flkuglw3masPjZFV2YAY9ZQyh1ciWBvjKks6vvuMkqkcea4Y5Orn174SHT9MMQg0ppBv+/VJ6/LybInhOkoS0tsaWchEn1Tsb4el1uSZeXse/TywOhh/HpM0msn0A/1Q03PLBSyNLu0PIQJANGMWTHiEQ/bdGsVQOSC4WTyVHtcBxxPIKS2RFd51lIGci8hjVmNnNNX6LiJmeJodvL1PMGLSm13xoE9Prep6DgKZAgSo+gFG3yfoZWyGZ146sU7GqXRkr4ADSuDM7FUAYagDUW3TEDUJf1UlIrTAW14gZPB5JQ19//t1wVoFOx5AqO1oz+rW58OiNpyjvn09kjwnuagmrwV1kBmGoycnrOEcRHHqFst/5K0OumpdxlUlaH4PCldPooaKn6/hqP4CTR/MHoQmRxCCKIGrK+4WyXxLxEAPJUva0eQH2ey7TP86UnotWev6yUUkdJsBIfKR5yDFMlPCeigRKpB7gjOX4rmZy3q6G5IqUgob5ILKcYzhtGvPBSQPJZpWpQlpBmkyvQyKGP3ZVp5aoQMAcmvqKbXK2GCHABvgtxg9050yNzmLiZTEdz46vfpC5Z+maLzYn+zYiaG3wAGJ5NMCfCvtzmI9K6OwZWATQKAUJypZ0rtLzoHSQYrF4Sf7AtqLgeQjOWv8Pa3OvhQ6ECRAko2u+9PQqRXnq9S2DwiJTvQ2PEKnE5Z10o9Ypw462w8oKGp0Q4Q2t2FNCSe2HeKfuRzC1lIrg/NFh1bnscyS0cfmd+npVrhL901dXdAyDAiN/ekw9kclVce8pLtcvUGqzw+uQexWcoF72hFYjbBKe4k3+ITgUObc1el7MOy1tmPTpu8aPfl2KsHBphFNaLMEIdq33oyVfdmhN0JiSe/iWUk50wAyons4XSNrA54HrgaZl4Bv+v0hDyvaYpjisL6sXbYk+HExI+RRqT0EeX0KCXFoU8PMDPZ33V5LVGpJBCYaji23vPT9m5X6TSJ7tM4L6o28O6NzIUhgAZqcdXGdHv3+umlwsXySobNxiOjeLAgAAB3qLGil/f0Ra0SdxMkjLXF/hzgACWhd71hQwdNmWNkDP/rp5gQJJVYQXcQDp7lKjE7DbvcjuXCCnvY9aljijXF79C8bFzInlvB7e2RmTrstDsDdZT/1CYvKz/nv/MKlX6VbBzFz3+MlXvupyUGFfPnmg4+dpWFgJSgTO6mAH3AbbkyVQ3MbreSNLBT8BUooDL27wpEvmbLdhOsFc/jHfFx6HELZjPN07/sQ+8nffeVsRFo1hWiqCJl27o5iJVTmS5HKGlv2P/ckarBFN4jt3Gb8cMJhYvmnRaUzB6jCMyFx8Jpuh1ZElIZFRfCZTD5T512i4JeP5gfaG8zPN3KIFy2696PfKfE2lQhnNZVUMDP3Mq/L+s/F1BuFV887zCPBeeiAvevPehgZ0q91a6G8wBeFBvIhbFAmNLMQSI5Bx60jgql5s+0FILovTQpNy5dAOR8XyVRHRrI0mD65c15FIPnhHmngVOZUx90ycucSB8iQc5KDV/Kd9mtKGybKxlmut/LEpQ68ESP+TVP+v5nnozMNChMqrZKpdgd42KfUBj5ejHU/WqdkFU/zPlw4ffa/82D0vELbHeFoH78pogjRdQOoeJ0tGjjExv4oRuLa34oYGbKgIzVxj1Tjvrflxshgi0dpS5eUh+rrlJFmvp03Psq3Uk0m0m3Rw2ek+vYKtqtxUKEc9AFJzBAUb2vaeqCCgtd348wLpn4IDKcpvug01OQSzm/hqVRCl6TEw6YFWZpUAe9K8lbbd8U6csPp+yduuUafmWhBF1ZAu7eWRgI0Al311oy37jrfR4U7Hs4zMNm3W4A0KR01THvZ07yg/8dnXo7duOI0K86HuJlT/QEvxIQUPbS7z8ODd7g7DP33aYezrDqqhEcCJZhENoPIjEFP05vyayruVe+CQ9hGO+1AHePWgGTZ6qL0/rpBLDykuB5xrk4Fc5z5eOwOC1huDC+y5ZY6iqhNemQmOMNq7rq2kE0RHyf5iKTExCLmoB8FhePGYdlhZx0y9mQoLS2uA9RuZeZIbSzes1sUTk7fCOaHOYI0NTfDgvzCRrDiuwfbVy0fb9B8CVh1JRkql6v3nnkp7m8cibXk28CkGNMKDz6sy4tyNO3uXVCbC3ohVYPt6KvdVmdYQr/7GNA8MA3Fj3JZ13HeamxG/1J+ESLVG9HaFFM+eoHwO9pwmy9JpEjTdJ/gl/wp9w6+lZcKmBikIgCqQy2rsSZlf6gOSABtj9klh8ftFNNV83MwPNAUfkT2usuz/sC3Nq3ZHDzCqyklazpOHPPSULmpF2BWFJ+CXSiaIjx5WQS3bXc+wDXNoJ93Y/3ClY7CvogkMU2uFOx1oEqgJMD2uskX2JwrrRMG7WdllaqSvhPdSPQJpEWw5C7ZpaJ0zs9hLLGrHM2aMyAfql/DJ1vKxPTHPmotHM24hyoffvhxWnphTLzgWBNHX8LefYeB55mhHt4NyNtnVSH+qaFKWxhCBNEoFi4jSnZ8EZkpf0xB/JsCPqzbrI8XlJtQCLUOzoHf7OCeZhPga/6W7ABZA7jOE2ukbEQD+vzcAaYR/CLHzoMxg8s8ahpKxnovm7iKj7l0ZcJ/2Wbh4pyp3+q4hQjpO3B+EA6QTl+garlpf6XKebc3y1BbQJWVCjTxLSeodyZwKEpGCCiqxIoCaA1YdyJT+7uScXGARqr1i0ApK0xBX9dJKKpn4r1gHBp88j13utXiUy0FAWkWwtagDlaAB3hH1JwJN3e9B9IqymLFF3P/aaUsxuf5215OIf/ji4j8rhuYFOG+jX3/FxyD8ZLp2er5zvOihD5ST4f+gYuZFhHM/+Ja8GHrRjuysjubPXXT/T8DHdSrOpT65ODxMVBv462U+iXD1jp+SZRmfo7Q2Z/WWWt20UOQ+sIxz0OuSZhsoBKcBmZ+2IPnBuocph43LsNZn+yAl5U2b2lhdIIPK/KfGPLraMN7ywEYWNW0nNZu57gUfDD5Ek5hGkWXHnMrraV+QtCNSYzs3eHVq6IeoHw98G0jyTjn9xKnArDL9a0F+RxkjTbDXOs/jLx6bBwuVkdqp5VZh48BKRZy27pvV98aQQ2f2BPnuPo6Jh3EThilhpQoyatwSbfCuloEju8IVnEJji43vbT+HbfMFFh/QnsOIq2Tx1+r3aDCc0Q8AsUTtIUgvpfGmPzuJj3JBVyNQTL5AvZC5IDuWIcrDczYOooHRFOIRRwy4yzic0JbMHVIhZUVXiASaEZSldu6zbl+IyiHFb0G3bcBKeRNm071a4DRqpJvxf/P3F5AYhEN94QyPMt2/7VeFR9H+n2HwQBDl/Yy12TAqTJGHQLBU3HwDh0M3r23Wa1qpQA5OmgUkTT0MkiB1x0oaLFyIAAAKrwR5OCpRsKpVZLsCb0ojziFtioDPKWGYSoGllx810hbRizRbTZxLIsLcpOQxj0yoFAxMnMIir0iQWYbCUPJdKJaCe2/pS1rvLQNrQKl6buD0e1qSKlrRi17tZZEtnMhQWMoz2CB8EET7hoX51mr2pCWGgUh8kJ0OzuaXa+0rKW92gW28O9zlEmwbqd2xdQAB4R+4QU4riHpQX0adNIXfPDb4tAr0MkxKy/k5vlZtmLBMWhQUyJnOq7m13U30yZH+aR2acz6/akCZTUGGS5UXFCVEUdi9vrQoFYRi6xDitWoXbD2FrztVHU1yXeXW8VGsyrK0LLs+3VI0LkxnZpknfS86Gm4nYZLTAlaKVjRapo7j8uCejZ7hyEX0a66U8LSBR0gnvg880CkNuvjNsH+pwgnFDJE4GYCJgmQNx2T0SxEtix1c08uhxhdY4ZN522MZjvtcRjsbbTrBu/30nOtebsCTP4h850ynctg9J9hByWpQ4YfU+LRbngC3UcLztRZBUwsUjWfxwV+MQxegtwEMxzLmCU2uy7AcqgbfCNPV1PDtcjTVDyVnU2bPHVx73QAkrhcX7Oz5BVM+t3jtjvjZZcUSpyGvZ0ZllnpWvAmlvIidHLvKzTgREieJdYZ6ixsgRrgxHIcV+KxdLRWCoKCPlofiybhogduQS0+g5NhEU8kiFWfhu7xjSbHxADcOhzbjLGbcc2lCS5qoYRkoM4HYzl2OxqlSUCX8xkFL9iwXUwHha8Vdxi4ERmE408JlOEecoOWoFLLokypOB2BXnkwPr9P4jNLjp/N/DY3OWUxpfXy724BsuJ11B2etTRkfl+OTh2nBqkf7NMJfs08ktIS9E0jGcYQBHa4CfiNQc78h7CqZH3Mu8DEIOfm6+mhmBVevQVspHfWMqCBzMjjjILKxixzqRKKTRSGd6lqaK/a5KAtqOhqBkz+JCSZFGQ/x40zVugWzhqZoN2vhMyL4jWC56bNpLP7h112rYfFo3ss88rOsvOQO5Aeq2igdukQMkoK3o0a+7JNAxMCrT7KwqWHInXrSlmczyBJRPxjkr0Y4s2J8PLZ1BotTOtLXRpbM0xNfkm6nWVwcE2DUOfmcj04iATQMjl1nnEUExeltS14wOdYVflfH90y0I9ZxQ/FlU36P7XOmfn14B2rwlesLAgQQfyUtTuVQOPsblLWNSZDxXnpJomBF5oyu3utGvWpGfNNDy4NPAN+IsFkRL63CW2CEadVCdLyLIfjfhZNWBC5nbHDIrXSGrgKhQSuXHTqQ90eNP8aFMEhpV0/zCTxE0YokER2DkUs23n0EsmdqMyWAlg8KFYqXD0cGUGDrDPhWwPpSRMaDiUX0ZNGGg9zzNIif7EtbSq5i3Pc/MiKumMe/ZgCXo7l4fz0LxXLexEeC7MVi21opoMD6QWSagPx4RmkWQBeTFmYewuf0kzW946ewad5GoPTu1I32Y3vjbxU4qQI/dG4sBdIPF9tTDPWBQ8mZDF+AiFv0d49OO0EsjnKuRm/irsmYGwzHatQAbvUwl8kGdima2sO6BAes3LWu2jOeJj1HskJr6utJRPWbKag4KzCP74Hrnbpwr7qm18nOdampmN2/qorBRhV3M0MAJVopBUe1GrJFLrKiooKKn6AasdghLppIZWv75iydh8ZBv8OSwxGF0VmsLLdYyRN4wOIpyvBm//610A7PUN8UDwPFZDv6uByly5piI6kVIswqNyB/aOCzHxeUg76mg6gEmQypyXACGQp6Jz8AF/XRDWYRDgVOeOqYljbNWUHGpJsZmBJiJb2UePd7Dq1Ub6PA3QQxMc7Npryzs6pRrR02omtNn/22wnKlzFGV13l49cYVjHxsVJ3azvZHr4NLHzTEid5F6Kn/yNBFO0e50ARIZZ2I0C3Av76zpLrbSd+KFSBCV9dlTihHzVHisQI0Yjwqo9lqZh4GZoRG5qo5f6D2xozuRD8sYZmQzPgwz64hX/1Oja44tOhd8TOiEuGc+FAIMj4qj9UzI1H50oaLFyIAAAmedYhzNDUBa1rzYxJE3gT606I+uTzPPPKmQWALn0BU5hCAn6tHJr6ndkTpnMmXfqUsod0a8ibPk5KRYPECF7uH15UfgFIXAYgRJBNpc7S8Kbq01enVSSs/Mu7WyGUJ7v3VwNiLl1jZaX+d3FcsQG46x123ZAFtwanh0ithvYfhajGKBHNlCR30V2smiTAVG0AVPne9XoRwEcgJWTKZYPe+dOlgdGQiC1wlJaRHS/3rmVK0Cllr480nIORnGOQ4aZY2luUOaH8kiFrAvRkDYAtnw84okBRHWFKgitRABdVx7GgClWWxreIY2sNiyFSSRTq0sFPUeE9kOeNPQrWoltXHJrmgEYBgd9+fBuRR12eqHJgD7J6mgO9ouEv7B9VHuf/iljhMrPS/xRF3EWAhb6oMrqAVuVK8rF1AF0weUajPRxZ+pmLwdGYhqbVVev6IpHVB7jEXxwSQtJ1V+CmWfJQLg46AAbNpDQIsIWKJhZmE+VeIpY5IiOwfBWXVLstCaESkrI4FX3gIyIFa1/nMlio2PmmV2YsakBOag4ZuBCTNiYsH0yq2f7msgkq++1jINapdGmRuSVlagxscNirJ95qauhLqyQJ29DwDxaTaazQXWIs0Srh85M8RtRppy1h9d5+Xzp+6rJj/+J9MYnUsLbC3f5oVRj3MpoS9DSf60ivArP3Bcwp42Z8wclejljYrwoQTZkaUcRKDsfDYwyzk7BtNHq4YdNblF6eWdIlCbCbzZOFh+iFm/PMbrRwianbCjDQtnKgkMz/Lm8D+3CbpnSqMm71gJ1huDHZjZXOOcYWXQ1tntxG6oT0wU40J5xlmf6hFvlWbd/K1a8rBDMz17ZtsMi7O9wK0TCp7BfKqE+Uw0k5+Zn5+cfJg4i8M76sCcil2e2MwlUU/96cM9Aazqp0D9ebC7PNQr84LVKuC8fvNX1wzj+vGky12YMHQmblU4lfVsWz9B2Y/m3IhAvgBIo3+FPIvvWFcIjjakq2K6byTaT2oBs1XGTcb1VmzVRisPCxH4BHL3zuX3JtZ5RezOOxGuP6G3Ewc4JEfn66xXYH2SxrxAcZVhWbx7o5xnU04RGSdaqttZzZFjKTUT0eDFAD6RSVM9gb0OaafNTvuSR+y6ezr8MKHM0pnC14ZsRZWy95x5Uht4gHbMfrfH315BTIxeuTUyIt9qnCefHitvKJLptaGC0zp+YnjgZxQKtYN3rGo0trlvud6HUGPxIIzhBbnddGhXGhTS/ti3X9Vci9SaFKtHIcznWH/rrobEjkscG/7ARzu3xyNOi4RQ3tFOwupjdv0aDeGnpBJ+bBQ3D/hJcIYGGaYgEvgqyzw2Rk1t3/cp1ishtPzDOisfLbXQlzR37HmcsRP50qAsfInhkcOigsE1yFfHneGyo+OVi3c84etGVm/fmZQQ3VUPp5pWvcipUIjx4m9E0ZRLd/Q7ln5mB8HvDwYrGKWs8ut1ULjESe/djjfSh9lMDdN8vqapBdPO1OIiz3V9ILzizgsUKHb8gm16ElldrCu6lhcABJFtqfy9YNMXqwRZTR9ZfTIKKtugIbyHH8oNKyEH58BZVtOBEgPWJPHEDLgYCjbFgssq8fqES7vSdt36GS4Hbvqrf9xVHzMkLva9UJYKky1VkjyBad6hlrWXptmhXVa05NRDcQ9BCE851+DJzm0WujViJR8VXTdMPs3Uv7sg3zrQdQEoTWu3WTcTXb70yKMZZskbZuRLPyJCsSlXAV2YB6Md04Ts12LShD78ZwnE8Q0ksmH8cQshWXAZUzSOOCW+Yku6Y4lVHQ8awAAAV3ZpZp1WpkT43otRwZYRxFowi+i+DNkJmFYepeEDI0KNz3wrcveSDs1i/i5QRsiTUQ1RGyF8S7w8q8Ek5xzp2CwijtiN27/0iCoU4lnI4D28Y02Bz0St7nTGdfGA7Y7vd/NZFwD/DHf/CTtCHSx5jfW1MdEuI8TUmSp9qYJbtfZLtdpo73u7yieF7lbOKH0jKN5wJDCYrPWrRDVLTLl7M/6dtnXBwHLfZ88W81qqn1mqHtokaZb4GbeFUSpz97bAN8L84CcK5zcQljki6P4bqPyTDev/vetcNqZSyM6zKNbhtNXA7NiadguJbTmm9QiZ3+xKALM3NiIY71om0N75M9X1wluIXXtF2zK2WKkONjkssb/6pDgjKqAN9sWaIDm7wqiWz4T4BQKA0OTbCzU3NoPb8wYbZ2yqfoK4CAH5uzaZU9IvAiRiCnpdNWs56qJ+8a0DF+gNbixWIbAww+I5qUhB5o7oTtsPVepsjHWOvmgKGhdpzUUQUApExpoP12zW5cdVvb01slRUkn4T+RYMoiKo3US22DkxkEU5O6OOWznJ07NtwY9QmwucjFgyjuWZLRyfU4alcfAThcVOz70gSlFrjoictj/3N4Kjsq1OhKZhBDQ2zieL6fh9xdmbABJGTlYyk0vv0lgKlkhln61LKs44B5PETuKGgQIgyPM7Lw61ovzEebeXVlRs71quTF0Xdg6IDU+uwNF6EPmFKuxI+imx2tIhh4ZFChhklj69oGPGgY6/70wE4GFJZ2fLoVQ4ahLoqCbGz8uKJC/MxarOcYbF9op10HQSPbAzO4F0C7In0BI4745o2E6kOuwj4FVbi6u39tpAqvFkqyx3NlrUKfegyuVKAOebP/it01CUOliYFbbN5besStYdL9p9b2jPGQAbA8dK5rA68tSwq7VscYE9zErTgE+KcGGME2pkkZuhTGJuhHThZH+Llvdu0iubZ5lyj9yzzcKx1M4D5WfmJtbuM9tBupLA+o7c+FzLt9I4p6vJKwEad05wfk4JoOtgdzidM1KkjXji4bYlZPx27nqEwC2cfxWj1EfH7ttsqPlllWVV3CUzuuRTUqn+7MgJ1KRfWfDlDlacs7s6jA9g65/Ppx0+P6APjfqNHPCN9kMy0qYK8AWrSGfuIuMaNjR5i9eNbtpRKXHv9thff8JoCSo3eLO1YsZXG8a4xUlWasoTYH+HSoDMeAeYah+BLNHWCDWwVEQbAOX99yyZ1U2Wf5aW0RtNXmAmRMgRbHum86z/VfGR7zkwUUNujH40+7f+cnpUos2jwdTPT2nkYux90gpmrzeaQ+tP5kiHpeAKwkAokVZM2/NrDa1TZ7Gd4v5QnSieAbSmce3ZLsb59umRKpMhY53psJ7DFQdHTP/xHctq8sUQfplICweXAJak02VQOtifTda3qTrtNS8CQy/VZMU2XiF2NsZiKGqgvFurn6k8ptc0EGN83alSqd84zxPRjyV7r8dP4e2RpZKWCH+4BD75npqeDlvPgGpGvXWqOHdt+DeOImtcFAwAAGj7AIenKbLlBrfmraertaL2v0O9l3jx933fnwxQGogEw8/lUD72MFhudnl4hmiINwt/O7xOULucblsqYcYWcjH+w85pMrlkjXRFTkUoILGeBuKiDRkia8rXgaCRZnKmcEavXYnY3O9R/eAKm8MLbyg/4FhvizfiNh2QvtN3fv2jZSK63pBBvob5NqoYqi+baSgUUwbYavS6j2LinQLpH3nA9ebtdO1J4KlMloEAhh5DDMK7dR3/m6bQZ6vigRyczQ7aIBYSRsEYi/SDJzbpjo85MYlW5cnDv49lRZ5g+uv+LgAHH6sIDxPIZWcozsP22ukI92CKLTgMeHUf8c1PO/YmzcGo/8vAlY8QfPkp8Ko86/6b9EREXTYy7KBSKtDZz7syPsv/uY8dEXzuQNmEyinrOyYC6/xrs44+hNjSzlZwKYdRthjOWiatrZfiiXV2uRREyc6NDF8bTjsQaEyK3NCf6tnAAEhnsJXp5BOnJm38EexNaufoBy79NV18/kOAbIZMGiTjAwInk5/BMZBpsVWCeMVBkIEhRcFYWwjnhyw4XlLL7ix/wHaFoziJDpxMKziXEHOt2aoDnr7Qr8WrhTBV46i3ZJpi+6EbyxUVNMNB0c9XeGuC98lJPec+vDmUPE8tWu87WJzq8/BE8cDnIcanFJ8lKa2yooN65Bmx51tpUNr69JVc6N+k2hAVgst5HboXDGKz8EwJrjQi+9XEmLK8EO2E3JuE76iyXEuInoOlffyAURgpP7ito5BywAZ8MMwZKPDbeQC35y5ZKhW7lvGpsLwq/jyus/6bP74nhnuO7qJ5P3fOdNHIERLuh3HGwWdbc1gQFt1k7XHBHFUkO9SceQ8gs57QNVAHbIWMkBbp8jJZw7ohm9GrXISwDw6NZpMAOiYikLhXonQ7OohokzTN8i3wXeLKYm/t2NK0QsuV3ZxbXhn2XGK+xDF44sRjzfHZP/K2dQxq1v7xyp20xL2jTVn0VNj7pwdRt7iF8uQwsoYGfs+3OwNuanXiWT51WMbiRqM1RMQ0J3PkKm6Z36oP0obt44xm2gzlMsU/7u7Kzy1pVdj0BuVm9aplSoX10+UKApcC6hOHqT3uJi7+5A1QawH0juCEqgEZTX1/LajQfHJfHZ7t0VlGzEAZyoKzLRrvMI9b8bVssfiHLURc3fYMw5gM41MVszn503oKKGlwVUrh92i5zF+V8hlOxUahB0SSB/TUYdZtqA2nbSxrr4W/JTSb0bp7YLBmCTjQJWNoghLRq2nYcea3Zk6KJNW71bYZBTIajdXA1jCnci+HkNU46zuqNNyKouOOpLTZJe0UCKeX1gIoC2Ut6c/pqk44OBZ1vuuCn1f7C3YXUUMhflQheuApDzQ0tTWUtQemc1Ujzc4mDkMJimlsqQyBFS6eB1/DLvsytVq1Y45cYW+o2AvG4wdiWvjizPL8YqsUqPdj0OfXdklq7LOD8JJx2X5hUUB6/X0lGS4gWXqVAusDxMdy/25mfEbci7mZqpm76Rh2lsEc2tF/bo8T00XtKNeulBQgeapXhSGidqFgAAE+Q5nMHAGWISsI8Yrd9GDx/b/7wAAD8z5Vn4N7WnqVt1bO+O06A4HoqcUSpEnugdmHwF05NhvQGlUB0S0dNjU8kSqYTVmmDwg83gprRATPvJ+s3gS9A4O8lhsY12gRRAXG5K5VCRr6DUphxkYatYkgYWiQep8QF2+wxSPB3zYN5dDzDGf6DAbazmDMHJXlMAqFZ/3ZUqqcTWtX8Dq+uR53DZq+2/NmU5ZoyoXZq2f6jriigu0gD+6ADnr0p3ldaYKSTVczvJ+YyMUjq94iONtgyJriR3PWBjeUdpoTrzqpJgfoSh2+vvovmqVCxO+NMIMb5pxEocnFAQtC9SnzRA1BFJrxhZpNxPnxQsS+EK4KF+3F0zntmt9vu6XAaAzUHJJXeSzLRPTotHRvW7lxLF25UwYRj4LuyQhkT8L08aPlBrnQHnZC0tiiIRGX/ItkZuHmCLVPGa53vVOqnyEw3fl6ySZfrlBXOQgkzggoabkWQpYeJWVxX+MouOsiM1DSCJiiyISXpYmu+z2MwcdGRvtXRPX9Ss2/Huer1sF6g4B0xv7puR6nLYZKrMPbSIEML6A8JWyOHSumzSU6p/0uo6wuC5dcsYitHt9NL9zqhfvswJky/0YGDYtgEcew+hgJMCh9+Qm5g8LBax9tfjEqs57KHywNR4MXPjO3McO6iyvnyx3fT7ZUaw24D9edzXa8LwWA8Sv4sGsGb0AzhNElN0UPha3T+caiJl+jC70qc/Dn1AG3OVumZ9JD233Vt1x/jEdtRnL52cZJTmPdA2IEku0sDhG5XF9l5xaq4RCQ1kI2glM0pEAPny/z1pmuDLb+jI+IrLnFtz3EmnihJ4updCdA6ZKLLoZO17UCjRLDZN8eT/XIMWJzX/JQplb+adXeZisR0zn6mAjAJ3thmiHg+ECTbi1agc4wYxPcpxZauipall0NZu2/LZUb0DjofrGBjC4ui3+aEihlYuL/kGuxvLDQqNCMfq4zBdNGQrRELobb7HzfzGr1pXKdkPB2e+BtTu3Isw5ODZ2xHanfOMRd4SWKk1eQRKklzVUH1Re1OOow0zOwzeuAZbxCdpnCH+Bhjyi5niYSYWEF9GHIlFAbAQjVgWBtO5GbJ8JSIlZonCS+aBkfEfqvOIoa1QiJrHiHE/EPCG8aAc2zzmFY1vWKP5pENehXGCIDxyLi7LGwlqkFZkYCBFz/rBB23lLjQVH/6IF98bPPXWHdbqr81MdLQt3jTiFWK2JeMdqboxrut8LAOXy1Zlyviq+eOLvA5CZUI28bC7FLkZKKMmSyThYROSSCB+ckEH2sLBilLJL1Td3qgzaL3goY6oUkmfmAAYpO1RoCJWonisdZbJN4hwHJN+8GIHp4Je4vRr1V9Y+6m3tQoFuXxbCCVCqmbl2UlczCsIDELUbi2doDpv9VycZfxMRFFW2/+xZnKPAONw2ei9658vv+6INJdqPlfjVMPM2pXp7GW+eJuZ5EyQzfZjbz3uoZyNAr9z/8PcZO4AC5dLiefDS3oPsJg4NlnjoTcweM3mbepVRqQAAGI+/Qol6k9+m0YG0ewezEcm6M7Cqu7vBSP+LhkABftz1xAAe9+HqWk0ALO/MusL8IoS32Ntfjig5tMdI7SupdOJZZCIVLyLWFVKncR/SnKH75sLX6tB6KSeXHDGfO3iPKbsm0ERmec2Scdd3XNWna9Aji8zqMnlw9FX4mUJld+YeS6tBDMo3ikSE0r7XOd6gFwemeqQo0vqZcUQJXOESzFKYkC1n/Ko1rrjVCNxByn12M5GX3kizxFB1+3TZTqkyrrz0KrEePcwgTNdeH8PRFNMA85410ZOdr4YLImU/6XOxVGhYq5c0n6KR09nZdFEnPwStRFJffKz2iJTiKa0iA7Q1TDsCof422bC3Fbin1dXezpo5F2WomPBxdW4ghoH4VDjMFAiw4mgalloNXdur4x8d55yDLCos/1UohUUcCKF8hILCuNzDnrtmYv0ZwWwQt7jDqz6hJSgcJ5zYxsFvJVhF/3Dzagxmr/mKIS+WpLk3WROWcWTl3VAn3jrOhSaeG/w04PoFkm/SWosZDieVUF0FzRcVX1HbVDD1ycCiyIZD7hqWgbBHRqZl3FseWEm/5E5X0sG64RkY0izVytx0lp0729sRdlRSK6jYmYLQaUNDhuGBAwyY/6ovfO03opoaqOqLjXTh8BeXekt/Rk1MHKmzZOHZwbdLNjiJ/RaL1MFHepu/AZYGfz8AU88D7FPYrH1voVTdvM2cVMdp0rrkGY/Pde2KLtR9qAuckMB4WPl5fq1O32HcpamRnJu1CewvWyp4GK2jw1P5Fz9Lqncl95VcM0HlgdfoNBjEFd++2Ff7wqXLsERaJwYQNogPknC4mQbQOgK1yW9kwxksPIXPQmbdOsU3j9FTKfa2yhI6FYUk3CveHTNWNPOfm2jx7q8oX1s1Z5SxmFLK0Er7o7OoKz5XmTPvHOWZgYJsbecT55O6NUkV572e1XZ4ij2FaYlVYxRfE/jNvqs5PulB2pMLlfZlU86krJHzg8jEzcHPcU7k6OSnZeILUv5HPXHSP0JYGoZCSPUVj3zRoXhy5gRhfsWPTRGSS8WMkClAdwbP7BCn9LO5m3H9Cgb+dWem2Ud0/Llm+RtrOocsjwlrXDF2gyD61WzonweUXx3gTo/GI46cZw1vkL/jEwlXPWNuOPzFE4BjWBG11sUZld25OGoAS0VywSoQkWCAAaz12vqNt1rtks+H59U10BgtQAAAk/wo4tsCuyyLAuXiCcuWmmAIsMk2vu5tnHWva/zmMam/hPYZmS5MrgehRFT1E5zj5zgOSJ0exGCCXcHtAQldTfOUEsNPFCmgKmXhg4qDt6NeDd2/VlrR8iSBfEral8DJN77NbzIYUUgzuyGnee5jOnuO24RjjYwpXEwAoHIsXQrLPYMCr4mxOJgBXxCI43I1vpqFWPROAQ7KwYb3AbBBEzCjuzkJzwTUt/PX/GGxEwJ48jcJ/lalOwdYgi25ViFGXMLY98+5gXXNHaGnJuKVBxDQLfkqTYgHg93+1QJPrM175QAEEDpJ/0HYQ1RKZqDQIijQD0OnBCuPI3jfHKJXBJLdWcCdeooI4UrhS3kz9ritnvP6PKTVfxv+Bw12Ps/IsIaws+Oao2UV4DUAQnK8MZDBujaXSC4VFEh4KiMZ3TXh/N2yDFp+EFgkJjehgEzhsr8FPCTwnfPIPNy8BtBunSKE03BdVITc/9Mo91JUfVGSdTXcnpNX1msgOZ/Yf0bNItBulJ1h6Gv0Yue/p3zZPiN0AZ6FOGVht1NJ6nDp65u7jqQVKFKU2s9cfYuD/hC2TPT4zXT56ozRERAEGHrmLhXOv0t+MB5ItdPqtBi0VDfeN+uOAKdK6AUOtVsEYo7xyvjVZyoriO1r6bnNZ6JDcDquHq8wX0qY77hUd19LTh4sDS6kWEbnEYwqBxyaIwPjvlUry0aDt1PerH0jDlQlIKROUC+5hp8aP1LUcMtJ4JkGTaa95nCKrq0gQe/bzhyzEFgGMvAW7tDylH2250U7rnNWIw6IS4eAxGta8LmspAAe13Dpbq+8Egkhg0xpRjWHzPBcyVIkW5utq/FuP0Tq7PhKZbNZblF7vHETQAAbXr4BffjhYtVdjg3JFHP0y9BqguUJ5Z4B6oKsJru5Vbop+SmDJa/eoqARvGG6ZFbacknsaENvwlf892KAa+7lhIjimUh0vCLzy8Pi9/UQN+iS/zZqnajD6OZd4gWfWDEYVNBfVbMP1npQpTbM9VDBSU2L7OaYdlva/EX6op+uOFwrqHBRcnf6NlxoV0yyaCuyeox2dptNIThpP5zEvWMmJLJyNHA9SQxcTBenJGtwAEWj/1SAcdP2imaTyWu2IKW9MfQgAAASEglcj/qBzwUzY4e7e98o8x6M9mjYe/72Ovv06zNnK34djvuKsZN4asxRA2KhvRjJlx/XF8n2Vp8oQ3Ydss2ZnWIvLRbMny3R6rqG83tYmcrBnCqoBIIFbWWoe30+lDQUo0ZK/1adUGeY/Dm9F9YkDsKo/KAVN0gfCP/yRrg42+ZaBEfgQhAuxGdBuxHlRft45Y4TeAxWUJ54M3PZ8TtB9yR1qnVhwVy7FD/OQrWSFSvIlyH35TSW8rUn11aoKerM6/yeAoidaFmLBONsShmOdrHRwPmjnuCINybbvMSLZjdMhii28XBL6ywbAvDcIrK0CUAu8kx1M0a4uqGKHmWr61XiSCfUVJnOvXpgYgaeY4/mo7QQJIl4Zly5SNzzcyIH4ghsHaIRBvLs05XB5cmfljRIc/4Z7fQUNzWeehaTMdq5X0DOd6gBIC+6l3b5ndz38XjnR4nyZlgwQPzrzWQ+w5EkVHpBzyY1Fpl5Bu8AL/+w3n5CcZQBQgoSn+XMVO5iEJXWf/DmDr+gFjuG0uxcFRhOk5mABF2m4kW4JuLBHslbzRYR8q9cmdVGD85YL+bnbrZ2AnuSUG1gOjiINk9HBUyYamuXVLCAHE5+7uYovYkEy+wmjAE9/laofAl1UkAX+j1OBpdf4VubS38620/m5iCqQLWov602ZOgz+uhLdOzGAvTwZcy9ldzeCMnfRZ4DTgevjnIixaoRBTc6rFZ+B5cvkv3lKKhvnMOPf0HEuqHnAx0G6yDdmZFvHmJSPyEF6gwIKCq3bOy+R5Cb5PL0WQnVfMVKPns2ogKhK/uwvP7y0US75HeRsDoPAl5/MOkPhLHbl9cdY8kWZLsoH6UXeKpTJNmU0X7kptv0spIgyBbuFuNl6WLTc8GKU2Bd35iW6aiM6DqvKHDadOWkgI/f3wW7HdySFP1P3laW1S9Gu/ZQwvDxCi0dYkKGJLeZJ7ulvxRS19GmWZdIaZ2Y0/Q/LAtZfzZAJE3tS7WvSeSnnn3FrVKJxO35vPLwKgvp7jlfR3n01mgKNDemoBuA9xcs3T6r7xRgBfmhOI8vnWiMdeJEyUqGeNZ9BkLeQJardg6lmqdF5LauCPGp1d+nuXUDYcrkN65FfT4H9K0/RXKvGWKWA8GCzjMlIivvC/m/fYb0nS9MDQtvXAg+HkMkGJb7jAIO2cNKb6HlO4mJtpoAAAQjXlsjubTf+B6SrIdopZFMS46hF2/PYOpW6h+hwUfG+SRG6EstKObcwTLALdV7e6Bwi+5LDPupiA55CppRqVAPUsVAg5mBh1SGIndPfWl9KyDsR4ivehvySLveJErJv89rPdSAxhECRIPLS9nH7N+O7ITsGMtTa5ByYHvSHQjeso0F8kWzVTxNxk3hheZ4OdPObeET10LBBoL1o4ss5MeUC+1PQpsaRAo90BeobXhOwDVHg2REiJsvpYGQAQqzn2+T7MafnEJA0aInGD1xtCiBFgHtii3EZmM2R5i9NSBLsPpquR25XXKF9Ocbb6oKIWlpxr/32f845xVcOvvXeVlM8Pw45xaHKXYilGsWRxvIVAsF+Xe0EzLAuPZ7dIAS/BHI5++ige3GVSR6vCaBwOj3d/hderYgmFNtKylDIbUs7z65SM2oVh0ovtS664YvbUEpzoXS+WDtAJbuMWtH2xeghI+CSTO/K5A5aPPJaGyNwe8HvjA+VjiQobRjueYtLOvoIvIIi+3P4Ml7NBu1uSAHNP/2Glf/WSm5OaFbmsEpZIKHekZp2qDRnO/6De7f7+hnoROHD2GUqNqd6+HSNx46NcwoonpA+dCSnfbMkyBWf9jSBtUkWjb1n2aA3i5HelyP1mYMN450EFP4Fks5BVizocWmVSr0ztHdmyLF9gK8Cpj2V6hwMqgv0pCky1Emvo6gPiZ/fFZUuC/liHweBxSCL4+w5zye/4r/GRhwm7mMEGgMe0X/i4/PW1bjoMgnFfn74PSxoxnrMGjbM6dDrxDA1b3XH6VHfkT72biM1EPSWz2E84MwbzaXUOGa8JDfrH3TWKMh2OUDObbadpvwOqVMkIfnSRp9iVhK2MpGfmNOpFpuOiVyi+b2624I3RkYlI8PCSv71VwG2/XLfbHHuxXZ/gn/c1DoTKPcujSwqPpyTphzNSO4Esji1UXwM5sctkbZA4rrNMNxpDJdGnLB5kxYPPGx48wmdL5cGWod/GJFrXnhn5m6i4E4fFHLu12EqglbqNh6fLq9LhA3rBLSWCfgDw0yJaP8TlBK34qkNteqs9WUCfx0/630NkAt9rDQzuyAjz/kw/XQWWZfh0XXXUAAAI+RpeJot5PSWuqgvNxbwBfCjbeuKPaQpBfSV+SvFEUOjHe7FEnbjkC0fOTt75tGFqwDPIHQd9uiHkiY35+DUXSCAZM5kNLg2cKmsxfsyex8FyCe/PtVHbk23jutgiWCjfFjqEKI6ED8tikwJZFf1VR8tT2JhTiypsY2s/MWRZwgkLBqcyOh+XTKYwi38ntT3liI0sQodvWN4L/ZhrLDtdICXvSVJdkRiurqJXexR4xQu14pmSAbODknm0kx/FDp2dueaIb7NgqTWuX1+z3yLJXvtSAybr0nhikTiHukESu9Y8wCafQ4ELIZM8b4whC17go+XM016QG+nlv4lWooszXCu8k215XL+puvZb8JowDZ2PQjnaNCKUWdy8G23CFvlDEjbO+qKGWMbErtrg4OsHbRDYPELdmhKXX0lRkE1HdvXZst1d0MyrWTXAXQxM+sq2WeSzdOIY5UiZ9TSNsRtH5wli3MK6JqAzc4MCt/VxuGC9IPltrULruYNHkOermv2KX0RJ/mDr6KtMmy52t3/4Tm177fhvdjlE917n9ou/l2vvMcF8xcQB3zo+fcns21KX/A66fi43scNOG3ESDlZo4HL5HoEjYcE6FwRc/N4IfG97SRQx442lVlw3CJSII8ZB6qCbYzMeJnn0dwF3dfLJhzVU1L2ymuNt0TN/4dcYHsABsHYW938V00nAYck0iyOV5jjVDCii3p2QqHvRPH1am98nmZspXvXaROnl6/oTYlsnmGdqpykHXPhzdOxOeU0BWCD0gELpKngAxzfWFnvSqaYIIQXsxxKJqIxezsJvKeDfWwppc1YcdzwjzE5f/wBoI2z9XXqQ4iFrj1YaV2gjNdi8Arjdg7ZKtnrKNjWMeptzgzSvq9OdlG6cS5+WurBKrmSHgkJi0QrgEj41EBl6pDo3/BbigcRHGSUx48t2fEdsJC99gB+u0IrkMIv45E6q+nYTO3aVwaBbGsx9Gi6Kme3U8IsLRyUTDoOLhx5xorMOtyqhUws7O1Z5PLK+TYzBh0KW94sbVf9z5Hoi8vIoscdglcPNoa0W8DkDddhLrwAQCnkE82d0vx9ps0V6Xe0u5aca1wcZ/L/6HfVRBQs62P3JlicZMnukAYPlCELm1FJq6baNID19s4EPVojyPoSAAAAatXkAoSNWccdSAW0WsU1hENRoJyDFog7CcQ1xI9LzEdtG/f1AZMqVHAvoHj7eyb9x3xba/waEMVlKIbTwEL1kx4K/WUrCR1mCLQGvAwwBkHeh24y0wFF4TGjWpsg6KfKO3l9cXAtnMQoa+WajzskwNN0KzTSjX6AXXLvJd6g2L+Z13YYvwz+eOl+EHglR2Xwn9ky8FZ3a+jMRcJZiYNz9PeFforEvL0lqw/CcF6yKevKPjGfR7BAJrb5MakHawPUvkCGaVyYnzbFBVc++buqG+mwKVLuyzZav5sogweyjb+iLitNrnUSjgvrIU53qAvYdisK+BPcYL5STKxHpJmqPhbv12rX9A7gUhhQ+uubhqcT5TAqJR/FyvecJ6MP4RdJSasPmN5UhULHXcwTOLsREPhos/rteu+q2vOn97eySUjuodR+BnOtXRjUc2MpX5ZJeZv5GB2z+Mp7KnNHHo8APBbez8MOVbqxoaPxS1hS30/azeJJc0y9yr3OzQ0QAArnFsiVZJzmh7TBUvyCYoA8PdbxaQ+rVq7Z02CAqoaxIujXKtYvZ0FKgSnIqqizD8+iM53HPNguCP6V+Nx5+FV+B/nu+wTgf2hgZwLZzOBstF1Kezj5Z7vvGuQY0FEW290e1lFGwXK9C8MYxPemjDpllLyBiKkQk01B1efyhc3/KSNsUnwHhCBwtD46TV6+rrsqRgaSZrpVBPDe1btxeJIjC9Pw0Gd8peqzI1Mba3INvdulSITfcRA6MIO9/b/GU4P37GfRyG6/qqWI5f6kgmm7vxRGKHyCAQCnQAHoBdcSgTp9dPaybcd3vJPTG28/ZHyqGcbGlAuOSa9c+G/CAT7GNl5VltqFEgPTdhe2A+/FZL8F5OzECIjD9ca3LW692vZ0xAcGGFQWV3OMzJZIsV2Koulmm0FXMg3WdckhPTrgz7122YaKGoJAxH22azXIkxVs0nDTJmu/d8WOLoWYRxbKHR/3bJmRCXnsPHDPcy+y7/C0y/kmYbarzghAmCX4/lXHVFhsias/pqaT/D+Oo0f7Btg/5Uf/g9kg88+AIf4jV335RloNLV/Wtt1vSnJpsW6Zd2Ugz1QAAAJhRwKUvc+alTBJGUCuGddJOF8oQpKSebXMkltlWHj5C49sX5RJ1YXD0qj1Ba7MZCbnQtK5ET7yIE5K1PWuDvYHTSTeZEu7XQWRAHA1uBghMFpOUyvCjqoxRuC0KibFfePrYnnq+zslBqW+FvBFfY28FjG4XSt8DoNH1N2HpDyb2a6KmAdGwuKMgPmYmVy3VaxJ6xkgKCJKhEFVatdCLNygtEvWKl4RFWKlD9tueQxLtqFsqgTpuGs9qm2SBpzhCNxxTpgyW4Z6iLHCe6kImjHUIMJVipILzBLZThgNN/4hZlMDaMNHGygdZuchb0U+yo5Chwrp9Slr4RHyfHXKaVb5zJpGuxwwCvw3UD8R4FEbt150pKVUIikSk8xncTx2PW0KenqSAjwaXKSHimWJwIvRJNefJjBz1ywRQnbVX99RxWLK0ap7aUYU47BFUR4FLCZXy/1wzEJUmR04Hn2RXWI/ZWOSt1wq1jH1YJE+kFD/sUncYAtCy2O0edmgyFBAkyAqsdFJR4VTuLBkvwbU39QtuXoSu7LRWVHeOw/uNmV8HivH5wIYl98jsYf4pwe63UDF3UFAi2nVtORnRciI/oPwwFtJf3l7OGy7LTrJMy5TRZaEBlL1YRnwWrL0H5Lrw7C6JTmNskd+qeIzP6jHwgigh+Qgj/2XmbujplkNwvfmdnn3sq1ewvafkVbMvyzyUZAWh8HZUUWMDReLkbTGQxaTIbgPsZI8ZoA4JgRuwfPNJeEVcM4uOEvqKIVxgEXpqp+EH5mIQz7S5Zxisg8Zl/rsCpGBxmYTztWBadvAcFdX3NlM7K0Et2VV0mdcTvk+atgJeQpVhr2jiyYzG3lFstvDif/B11NdBUowk4Clesfd9HMjFu0kxvFV/JtC1aLD7nN4KfTpGen0SrE20WxSSaxAaLZXfMFYam+LflEmCm+1g/OWN05DajGiG2bZi2hUxcGu6PXm6lCHZNHG017gLEqEuOx2RnJrXHdPWMRWsB/0ny14qbtRkMA3r6TW+C59Bo9uHOD4oikaAF4mgQy2nkcUPlXy1wn3++UJvTBV3lszg/fTODV5jhx2iT5rt01nCZcbAZ5SVI0f/Fna6E/FyTLvYDABcMH+EjNW7SvAGm0fKSWCNL0mWSoNlwcJWgPm6a1Ol54W6hJUEODqqc6h/5C+luCjSZzCF37CK4xIew+BloNenyv2LxshbPz8uqxZfP1WhufDGDUhUCIT/97oi89pIb93nYskWvUjy0lRNXbLeBwjnVRuKQ1fLaSrVjOqAUKIjMTJkp0t0fR63Zskr90VNDOHAaVWZ4Gm4M21a+4RIk/9PYuiuU5LKNwAMhyvVIUvAvuuVTDCkLPgLENSwuqqAAiwj7uLXHELUihQVxl/EnQAAAOvP2KpzflW807RxTa6qsckt6u4Cfu+tTzByrv0gaq5pmG9HZpjC9n1sqTRNBXb0n8PjaC0Rw2Gp8IyMc9765EHrzFw+rISRybbio5xDZaOLhWKgNPIWMFmyFnREhEM2H6pupGGWCGTKwL7UaQjXcw0NCpd46TitfFxSRysLHLPh6WF9ycbblsFohLhYY1RZ+84YgOx60JCh7O7ibWxv28+Cn7R1k6Y8izjzX7ziJyCzIjeYNsZ1HlFE2mXb8cSdIlXc5EDe2EFDv9fPWWonYq/ZjjjnC1nD85w+4L0rUl//itU6kHB63s9zTUFRb0FaQ4vFw9PpNOrA3iO1EcMZ7lgTzig8sNMknRWzklLEAbkEJm8A+9NjclAHiWezmahiic33eCW+X/yK+wppTe8yslyloSZQepYl+QCHmmzCY/Gc2Iz8Mbnd2ThOf8uUgOyPPyi0TAPB1GvDuBwYO7p3HRrVIoCz523EPv5FPy0gCdda+8UWFomkQ3wKxAoZYfovtLV3bm8hX6VeWMQIbHy3J9dF/2cjJ0KhiHMkDXyP8c+gkMnLE66tpoNeFmsXm8+3f/KByAujasw9YcjIr/mSnEl+S3Yl8PdCgMvQbRQBoCEbFSkI0QRVk1TatHOZq6YpOjkse3hAb0qf/R+9/7a4Ng8reBTPksjxPfzHkgAgoHdBSZmbDCfWJK35bhJvsfl7/N72/GyeM0h2qG/BRR40zhSrRU+fFnuCR3BJDp1RxkQVo3738ZuOiq5LSGERVzRPR2jLSPIQOgP1yWBZ7msybI5k1d/OKGLGUFM2yOS+aknaUTpOzwM9qTZpXoyCxboznRejsX/IQKHXG3zY3TpLpLWCzm08Mt2DA9D3X80RROdCmCxlWazm8Z0sKJoN4V58CswnQGv3PtlYnsuXvgByRXvy68+96NQFIwlGlMmbnrI31SLb+6VGI7IJL2PpF1xmqkk4+YYgv3K1Mg1qPe+ytlCDhHg+j5jDjmihz0XSsAV701Yo3cZVD6L11PQA8OpUCOFKbOPhtpO5bLtTReO9FVX/R8vCjEvKfv/N7oUa4ogI8W6OfCGMSHcLdZajcxtzf1V6P3cPNXl7Iv1OhHYhqoqU4M4V9OYloxnz0oagWKx8cKnYNsaUAIOWNI91KWGbzYAWU394CZc/rJuMJKCKtXIylsfY8WSEGsS2viHDUvx5jPHLQAIN7+g6aWkLfPx4DJyI3vAQ8VF/xhqqcQy8Y1UwlMIMhTJZwz8YQoy2CG/qj+OyMKWRjHr5VqSZttYtnchvdWVUfRcbXzLn1c4nUFFH9QVoc3+l2JvhhepppZAwuq87g2CDdCQ8c4BDDVelmuI9EcquTMvl8HO6V2Wx+cfowLMT4/RDDiLGxXgNrlAkIBtiPzQ4YlQ3ghxySO2hsovQgAACupKrUFzGtxtSNAcfYB0l/OfSuiI2U+PlY+nspEwW5QnF34XUTkOfWZE97PHvH/v/SzOa7/dY7DpdCDYt0G7buOc7e3RaBQ3P/k2UteMyjRzjtYwyjzTsjlASdUpoEfXAGMI2gZqV/BflJk6XXqZ3nzA14VLvKTD1O36NynmyDwFHlIs1VmRkAlm6QrbddHLOJR83WfzJgqAkd8y2NVgkOtKN+Z6Ld+Cgj5mcJ6VP2MX8qJ5IiG5gsSLWaYZi2QG3s4rYKpJV4GERKqe1nX6vRmuzajMQS2MnFuwvqHQIuxHMa5H5yOFhD4SUH6qoetBFbzFHSGs1TbHbJmnaEte7Ed2XxjzXlhdFUl/euHB96u7cowxBcQFifiqBtV5KJXKto7sEKc8q5RzucxCx9XevhLwR+nb90dsEidMffnSxn8F44o1K0nuOB4wiLcH8x4loRltrOTt4xKiL6DoBmAockj4CgBKb+KhO4qYdAhHg3YjRdb7SWJxXsL+2GNFuzOo6ZZuTZvoQtu9WmeCzZvaDiUZkFqLO9OnI8TDhvHJ+xXS6dihyRVTxuheMvWbLYYvvA3tz5Fa2sDT/pqLasz2TLfVg180gmslYJtw0YivwaN1x0kndRINF568eCi4azP7+267+/Z2NJDuhOaFowljtabMsCYrX8E1BxO8sgx4Z73I1sRMY9C8icTQAHkJ9To4/JVbejkObq2eh0Utd6Twra6WwEOv4wR6Z09zo4RB2YUfYmSajuAHEgzf0wOsRRolzkAOCOSPej8UbwREPSiK/z9CnWefzizIVf3e+EIjCvrFPF4u63ScOjSwA4rFkcJY6Y1uc0FHDPAYByB8CcvJrNTgQLjggwjTdyoNmYosYDJbx36J62KXzisw3XshQ/fO8ldXNMlYgILGIyUoYgUt/ut04Gr+B+R9zJxg0S4AStjztjeu5CU83AKrDAd4hcVmK4pZOCG8IMQDYEqdorY3r/y+gCZdoCfIHwnsfdeDP6RHoXq3Npt4MBSCSaKmbQWqkOzyWURAhc8GDpEW2CpL1bZTVpcrtmKBGy6WORagJy2wjJm1fDKJqrIIhCea+/DXzl2Q+8w0oPcRnTBVPvkFHksr3xwPHNFWQcEEw5OvviBDDbFaG9FtP/H8oDaqyoCQM60Vlto+wT8sCJfz+gYpEsJHax1MO47Hm1SxPmFzQGpRcrt7+4qZyuWjXd/nWw4iKHt4WhxcwwVYwDHMpWRoCXO0lydZk8ar4HKcONluBASsJmIN3KDVmv86BlUTOdL0YDrS2rbEXaowAp80Zqt/U4qLwo96TyJElXk0ABzOUuEgemBY5Tx5UCVYW5QKcUZqLOkaEZtD1mVoNQfHHfhhFCxH/dMCHxjZf+y1E1f5a7n5zoh/laFwEX3KdjcYwc2R5x+tFfd/RlP17gypbef/4RlM4y3xKLqaCUznU7Yd9/+z/6eKi8B28eE8w8uKgKkRQHU6fLrUfB/BrUz6P7XcUZzCSNm0bGe/nAYXfjB4KIuQDQ0Wcl94XU5IkjEx6Nl3RiwAABI5R+tHCSs7r9ElfpQZSkjGieOFv/4/fN0ukAxv7TnS5I2P9CoZPQktRXSEEJdLK2YlZYFGs/9SH7IRP1HeQkteUTrneW4tkguJQp5VGvHlJqpCIrRoTlWJ62c2eTiWnwxOC1iZ69oqS6QzGpUXjq8odQKLISfoQ1PY9tnS5hi/d/feJ/9/nPXPfUC6soDj086yvHEozr8vCFL4/fYlbagal4VqfuZC7dHpLInZQfTONdbRSc8/TdiFSHS/0Ejsno91wyz3LliosgUNG/OifAbg8+TDGQB0CJw3MJVhwz7AdUdOpdFaT17quPKCjGlASRR084cMLpaogrp/0tUk3puD3dOwx8ztDpn5TIX4PgmgwasdMdc8c9rmNwnLrzPb0lyzRn2jsnJFjptkrUJtDwldXjqN28ZJJakdOhYKZB9CDsmtsy7tUXvOaRv/md5yZTTUUzNNsol+BUEWioKS6t6KGguAiFSNlyvf7r4mNh49nPuknbAI/NTGOMPYDOposbBlSxFUDO3B83M21Qkiw+YF5Ul8wJGmlfEmDJ5njrcUfSbxIoA7lG+Q+Ch0szwhZc4s+d8DQMt3eilAn3WcnbkuwvWqU9EGepXAfMhSUUQ/XQTUSIKMQCVnAmv/xh5JnLHr/vYK1MWdRozrFtmy0B48ENCNbPa1Ya2zc5ZmFECt28R4oCQYd12o1gSdPd7U8QjL1BvIXOlQ0OFvoO20wBbQAOPol/ok3B8vsetyeZQz91hnP18eIWJnTeJWxaZSur9RQ4j8r47JbVVMk+uYL8rd93QWyz1KQ/1bIoTzo1ZvCUOqIDGhLRibB1DuNrjkZyDVnBrdhX8ctxhdGIM2eLax54UOntb4Ejylve8tOpKqn8e4OoO6CbfUp4fn4MqjeDgc6+jBLqD9RXPgWvxLKbfKZHTylI9A055WdF9DrB1VmyP88OZTQpgL/T6DnZjT2QjlF3aNtb0Esem6F8wyZHJK07AoAlET2BSY4ym5J3CTNvacgzdgHm38rGKSSGfsUANfogQlVJ0xM+pbp7RFTKcaozZqju5tIkQep6U6RTFD8DGt3M7N4PqxEGxs4qHXwRuS0U89cAlOYqibadanRLu4cpkLX00dg0LOSrapvmtpcPm0rMfzxT/Zys44fPs3jkZTiNPzQMQg7ZSfmXjx3DtDypNba/d2Uk+4C9szGbXFMX8rIlEFV8z9yH7igcAO0KcatSng5EfSEaWha6L9H/bx5hGkOOS9XtKJqoD4YQOscxQlbJJG8g5xVsFZhT2tOD5AR5NZ/hIoyga29Ntwej7oQgZb9mHD6gt2Gr2wq8w2wrTZcRp06RUSqjnDEQZkLoryIcr+TbfQH3qu5T3lYfLEo32KVE9nwFONLqnGPGX2eDaPw+dGi0+a2jKk7UYevIrUntd1TxESLaui+7quNXl72QWeB1Rghg5qUF4/qA+GFTHW6t18CMwBiXxDl+H9N1Bm0quMSVEo/2hiT2rZJpoT2A37Mb4cSKu03V6pvTCpLtPOMt7dGVHf7Uz+w4pK+nSSdfTWc3ij5iC4/DfTS89U9+tUDq/22KdGCCGznxWUuZwfplf/Ng59f4GqkpqfPeh+jECYIUn/JRvt3NwlKSNpyf74FS57I7AIacR7GtfBP1+zuxARhMs6DSZT8f4mF6Y1ZtOtpDDFtLzNZ4BZgfXXvBMGaB3DFn/WRHlL3GV2f0jgLhODMgWiBtK88EIg5KLM1vjQQ+dABR7YikNg775mY8o92z1asxCxAAAA/f+w2Jy8kscHsAoS8XGi1SD3q1iNhBxt2tdb+wlcZ4bZpszeBqN/kePV1waZ+q1092BiOT0ufpQWt3enJQYIohyMl0IP4HIn0QXHzHpRzRrsK5fnt9L5rG/k5KPiI02RpreIOhI6mInN/peuYqSmoFBcXY0K8BTQb+3FrBnh4pvDqP9aBMuQvdZ1S0TdW6gP2nNX2LGxnfZBPG8G8otzUoNZmZ2W2f2yntkavGuCfknq5LW/PQwXuAwNQDBlWRVlJIk6x2MTz7ic3zDs+0Bzc9vrgU3AiXTcKd1g2Kza/ENCUFnyu2r+dK0giLYBoNHUvEhZMbiNtKmMUZTcGy1J9CcTdDbbP0fKuR2PmguNfpfBCvEbdLsHxpOxYz7PMXyxJnwrD4nDrMq4ci6O91Nbbgn00wH+gog5BRwOBN+AhWddamWTXzCWYuTYBse+2N2OlDd5EtLjAXLy8uCNrP5kPkwFJ0sfMhKReRsQMynWqix1GQNKMHY3fuDv5frLCaVDWIK8/V0fq0Zr7aesXBWtK77SLsXOzCMuZy2frNU0WaZPKMH2YuyTy19eXACRVFcWyRv99uK6oMSKB94FmDdZthz+CSr/zv8FnSJtKUigJ5x+Ny59Z1v2bdXssUbcmlVIHGGBugc6xoapSMkvXSAW2pD/oeB3fxFG0D9MixgHPdIfZu9tP+SyhDUEwPoEAcDLqGKh4Y86ODHjNmEGMsHxCRPKJke41So+0XXyt4Wi+Xs/CrRs/VP891OnO42UxS8br8bTGi9xpmfZGQqtUzJX8P9w3Bw+f6O41r7iazXy5gUtpOods92LxnvFU7j1lIwB/QSH7khpuJwY7jiA15O/I6t18p9f0DZLPFZo0MyZphziDHnmmfp+He8xXl7C9Wg93gsrSD87BROgTtlUn1cEvwche5D6BQmF8q7nCLamUbSlcjBip5LBkXN4YlrergEbPrbl+dtzrGtutAauJ2lYzoJJeYz5p8Tu5kjKcVrvzeNRfuATyWf7EIBEml6NKnIVAncDdK4d/V8muRsjPdDyolG2eTf7tC3JiwI271HV/wm8vudviSr0blwTHiZSgIqr699rlR9Y4NUqxkog+3Asj4oAzeQymmg6Jz/Mn/OzJvtHoUSM0UOiFajUTugATcjG8BtmxZKCAdRHg+ka3jrv5pGj1uQ+hPpEjZilEs/Fo3Rf1X+C4T+4A9HOuoU7MLg9OSM8ylliC99KC1/WyFVBijk2h5u5Bt3Vy+/R6jwDXFYyH4nEJhoFxBYQOQiTutTTvAt99D9xqaRir9XDCKk9oTZDylbU4W1MfV4lk6D/KaK4VRYeIkSI+pP1k/FZRQRpH5kmHWlvgsb1X2YtQmGXLjQC7OmUJkIYXQBUGVvsCJkQFBQd1QYBAgf+L50CRmvDXe9l/dXtZGt1E6Yq2c2vRetCR4i/IRQIRuCZq5fJUBHZLj1ohYMGI1PhPdsujdp2fSivUIRQyNzHHqG5dKkWp6KqxgNcEGHGstn9s7kiYDZHktTXDzbyZuMqHQ7jxpgOm2pCFYyfbSPqm92TaeQd+jwULoilFDRKYidSZgGB+jLBlyMiDD/RVojAA5OsXCpbNQx7cT3ZJNNOU92ZCtsigAJb2TJuI3nBsMIukM12KjzZik6SVOYXuQL6KrDm6Rx7LEVonPD7/sdmmJiH5G9lgiyca7zM6K68mUlYNN++CUR+D8b2z+ejliZVDaoMRPqYT8bfv+hakKX3SYE8BsqetoNGIwH3dgjIvlpPC1rOgvDlDHbTYL/7lIp/5gwLcgosPiNoOH4VrESUx4E2aJyxdqGgUY3WD9n9AR2Of7yxEl5T629WxfwiCtpuC/KOmCKScCyBN35o8G4B1cI7K53ToRnVn89tzPwcOBsKFOI23o70eRiDxe+f+1GvAsWRhSr4p23WBKjGRsmIDkgR19ECb2GFtyzfa5xNc0BvJEBXc49FGI+octepfG1P9gpK8byunBqPsyZTOMdkB8zxu8aspYjtkVjqWYdaO4wB615FtQtrP24Y/vVfs4eNB/dQi0WNtteTlcYjhWV0HdIHjlS7inRliKGOIY2FshpfJAMIgQMhR3tCODikRFvkv4YdsMSF8uF+uKhuSDFpPgRXEhzAv96VMAINdaD1mxxAbZdV+nTcU8iKm6+kd8OoLdxw2xZyKcWI96YWPUn7JzE9NoibUUiVza3oEAMoH4s1Mbel20j97EcgE8BxVM0pNgAABw/9KEX14kjAafc+Y7Nj/u1QjjznNX+4twIDuDYLewFokTB0j24JV06JjL7fISl8M6pf0C0u2xujUGCRrsf42jkHOk7aSXB2a2I/12B5psZXUQ/+0y3xEXAQWCAvc6C556HdrRtVUy8olF8Qeo6LL6Ezy7v+IbgaLVyca6YN+wnUkG0+PkY2qCjTWdQZ7udLcL6RsfWnNEcGjxBv2Q18rueIzcQVnpVQVCeQZTlv2T/bxu+MFMoQI2XqP7oMQ3dxofO4Exkvx1p2wH6wxbpUgomISSOenlklA8BfCntcP1kEfvppmRkmBWvIPVgwtmwAP1QHWpM7Hyj1v317Mh53aghQEMv0SjaWJzu9h0A5KGFbdflAp1OCucqpqcHYHt6r90lNsLpGcxFydHwTrKGXEsHf7sINSssCjIPwaJQntpa9bG+kmwN8t1ne9rStC893LjLBmiKDVM0Zt6ySrxdkW1jU/+4tLXv/6sweAEb+YU3hB1XpT+jSELrZr6891oHblEy+UcwJKxFH6cGth9v06dx394l0/CRB2ScS3Vkv3nHDX96pTc5Ak05BfujR/fGF0tTTEELzY7qfnkg/ESjnPq00K8ezccqzNXi8MUM2jb9WK3YNUhh2xZgBjZbfoLYW2SYB7JRAUtXas/grXWUFuxI0uybqDqQafupzMG1oZqfMoTRzm+ICWlQg9Tw1KbG6uXJCluUhRKdp9zLgS1QCwSaKR+T2tGKlnTVfFGTteCBymdSebnmo5Fn+KMpvikROQ3Us967/IIBLdrnGsyphCIiGyfaFt+KjzsNMesFE4E9XSTDZx70Q27fz8zfmdSnOSEHgyqUtR4Hc8lW0nrNbO1YqhHQ4jsdrirzn8QqSQdnxhqWzuHA3z1XccsGKa98Gwv66i4P48vobSrM3RJbalTJgpzLN8BLeNjXmuydQ1hi87lBqQVHMAqqxAg3sgLyXGD/9OUmVQfVd50UqrPDTJ90BuOf7DPwR/lI1Tg15kYyG3jAQ/yXnTjqIjMpvjbltouqep+WbdATFh+D+la0UButv4f6rl5WYJCgfiCn+xdL3xlyshYxqrBMNdbp11pLjnEiAoH7KJ2a8MMODEE5yRZGIR9LfDNG4qxJ2SFYj/eezc80MYaVpbBLvUTSm+p42ZlTpvv18HEpXuRXQiTuglVehWHMRZ2gXs3sLfgJoQOcuKXc8L0vHMYzoFQ5zfsKw91UKbQyX9rzjsGe18q56920sCFVYz4CanGGbZFFEde2e6sya4I1fERZYk8Q/cwOBN6CLHANdYfHQ5Usg0cmYo50s68tF1YerrKbGsD//yBnPXmXRowJdQweGS9Ho4uwkAmJKLVF32j8XxTkjppdLngNDxScExWYf4BjC86vQLAZsU2BzuTcNZR/jnVWcv2qPuiGCbHfwlUAvMSY1nZyM1of/JYxBBxLbGIIY+frNSIp4anQz33FSD02JlfZlcLoNvOQK1j5dvyX2EQVllPhLanaNae2TNaZU7ZA7CEIWHD84jium8aBxBOURzRlrIMaj76QACTcWwdMLw8Zj2E+p+WSoHi1toL/1IHWf4QdImB+Wb5ShWYwQAjYLTMid3HJFwidoAKUHVryzBjLrmvvWPAUYEvJcAfFsEV7E0z7DK0Z2O7HRt3M2lEGP5xw4vdBZdEYwUZ1w5tKf3QBzdP9aTuT5WfUf3ASvf4s0nYaNZxHQzgC7vjAi0AOFh2np+AO0rryacCRHv5ndMWO+KgCBGqKZKmosoR0hV5HAhMDkmfseEOSjlEncFgVu1twEvbHEFyx3+2oalmdYBDcCHp9LPIjrEjtJ6RiqcreH/a80RxrShOmOBFk1QOdcK6MnD7vDJSo0/apE62QLU/H0Kmo7F0TyJPBPQmrjFBk7V5q9GkyB8vgF8e2sfZPXvctQkAIf3Y74MWF6ovL+RpJ+87wHj7wsJildfw6TZ7JlTpUWvDIl16dn+NYCEr8afhq0L7gtFn2TfqV9HGxY72I/sNL+X1rqvoRUHpwyxWejvJxGEODFZgB60ljynHLa10Z93diyM8zJbT13YpOqT8fUzDtHCw6BEqx1uku30DWMcnSlb+RAQ4ndaa6C0sPT73Gpy6XiDWwenvZ1Y1ceOMdqHP804eatHzjI2IkEYbWg7GoYH7ozneBKYYV+wHIcTgSg+5TsiFZO+NJjdULqRTBrQ5KSI4SZCicv5JIwjy5TN+rVGoxTAQnLavA3/TM5DXuiDeY0X5PwM/9pcCUoMTdpbzg6INYgeFksWFU5lEDpZVNCkDD9E1XI6OQRQWCCfXabimM2pXUVMdTfil0HiDP2Of6jnwNaAKFJee8fMAO/3/RnlZg6tPNdWTxouR1hH3MdsN0IHjCkMv9j2j8uTxBAPnYYbY2AZnt6CRtKw9x/jfduPJf6hxmzqNuS2tl5ZRCD8RXzDRQ6W2sFun/wVopC/HVAIJuAkeoReGSyik8ygEoVXLeCD/Kgo81zVppuOJZ8MPjp8Sqx9Z7xg+51JoMG85LFvM+FwzBmgBYIYg0xLYRypz+zSBtR+Bh7u0LvhuR93+/HsizyZXKUJGySvooDRFi4dyjdUtpOBmZr/rfHKVsv4HPlbkXhbJUeyyR7ojV46+KfRM66WwqbeZ6bZreaeD3I9gDlEdrzplsXFo5InWRoFOdg2hIZBIlUUe5tMJQ3DRHX9ztRMA23y2daM5uZ2OtE4Bik6B0IWiWV3cHtmN5khyESuolfAwlNC6jFeZVqIqnMWxityk8S3hD/YnwOB9dDqzq/KEVI8tmD/i9HTW3S0A4ZKA1fJ3/0ss2pEcOqXyxXygASqXQP7IF1JoN2vxVCnXXJKHs4ns0ik7VAJSer1ECUbuKhRIzbre0daaMgb4jgjNAhscZFuf61rE+pb4EFrt3ORsoV+1ol4c8Tp+/nxRNbco73f3z8AzJpyAUgOZczJhca5D1hBzSpxsrdeAWL25gLSH+T00jq/z0PoIWDeGYZJM6g/F0F1xUXuG6BXqWf48+N/te8JxXzrc5GzEgtgo8Iyh1hEUqrsJ0+ftkeNmDn7mrEYPvhXXnUkzXT8qvwsIdC4OzLUtiEn+gUL5uFYWjX136eD2Bn8y24DJTrPGbrSbzRcL4bP0tHyZOtN/lrTHvJkCdmqhk7ljmu++wjh+8WXMgo7U8mcx3Kjkz1TDZ05UnJf9XueKrpun6zXqbJXPwSWjtJgq5gA1907+tzcwJFgIrMqrX7Uo6cl217g5Epa4HJQPL21NmLTOiFU1FAI8tkc/eCjl+xQLrLYx9N3cLrOUnWIgHyk/BlKgPz46eTsrlzqXMyohK2Ue8RqYHN6k/RsXnnxDz4YM6sQjweyG/KRIW1MHvMCcUZ0jc+uwdYWpZi43Tb5XZez46B8RkNNoG1jzmW5tGZROldOT1mty4AAC+7gC+eddP0SX/7wIcQrvdhYr5Gzm6jFC49MIGwDeuRyEM5V+fmndz584bv9z7jSwOIMyo4PQUS2so3b9mOTvZZ5NG2xUzMWzxIB1Mtk94gGAFAUEIfZTIaG6z8ZOnlhJpVsKmVuxH2+/Qti9Mt1T07+iJivXWulPLE4QMqcuXKhRGWvcpBFriiqT5ee+eKo65ECRWufTQKAtK9w+4hg/jXvBx0x/Q97hfIbTeKB0maVLFmNVRiVp04WMBP2c8LXjKineYxKFTNY5dayKfLhePfOSFzMR3HEtudvfIT3jlbShAsEeamzHZ9cCnWBakCiXJmwQU+y3TQq8GbCisnp7JMbPEMgVFyleudV1loi+HQouv7yCbj0wxnnRve2/ql9xMUdg3SelgJJlyfePnYruPnUlmzkZla3qpLIAu1yOV4DAkYQNQV8rvg3Yj8cobRNX0KdopugqSVKOoZzvY6VPym191GFcjl2m+3799hBnbXA1yPV+A6MUTFB4fRN5q6XBXoUG/PS1iam9fvDxeIxV9htN22pJyb9xH7FiIaLwywu8Nr/kcN4zvvSoEJbZIUUVcTDmP8LXTE9MgSwxXbGiVLVttphY230BuFNAwA5F7UjEJXcUY4DqEXw6QznsJSz/TgimQdDt/7Auy/188pxvC3GWMELOZ86JUyAI5pRcflejnp/CfPc3a7HLZQX5D6JfgCdYrBAMg3G0TmD0JfVjWQG9evhHTjGvpM8aeRM4EE9k4nBBQ2SrpkiuNYDBVqhxffYrwJh1rqaJjl3dDx7BTkvwW5vnA3Qbgza0qi2fg1Fhg3/Tdm5tKhCftQZr+Dz9oEuUiZ95kD7RzY3L8DrGlCnNigEgLeoRtM5bdhr2PlXFSGzemef7s2KZcXvVJg6NyCQB87Yi0pP4YpQgv4UF/EcFHNfCs8h86DgI0epaxTFRoZxPS9RsyV8M9vdy19+E4c86qP157dWmKGNrEQAyJBB4HvoDDk/QboZzq5nrm0cLGzQYRgXZEx+9jVmZO9xo/CpAraM5a/40hlHyzWpuvF1CRWNDxfgcax9GMQuEMutP4/mSVpfA9LHiIwm7joDFPx+Bmy4dkEh9X/DGuiXJ36b7SOQ0FhrsB/CnZ31u5ttX+nqFNG9kKFZRupaXizBSIjgCjbFggS+tojKgzJ+dLF9jhNTq4/cKUUWa1VnakHzeWRImxrEW2izcL1AkTmbUJo+Uj5u3U54bhLo6a5KCkZmOx0BNYtzi0QT/mi3I3NN7tju76DglAwyUgaigflxwDeyWQ11rUmwK3oKdhfg558CTY+9RTTEjSGnLMXZNXoSX3rPMkRcAMSdrhQL9gms8lImZLgAnKR4Soj19GUUnUAb7R2KmkyeEFvVPKy9XH4O4kfVwrzzkymixVHxXNc1xDPS8FbEqq9t0Uaqis3tZWjv4PrnIBldjd7cpRSLKKHscdQj1edaEmMgk4hT5TsCXTsIxKtjucDw3bLKdCMNOlJw5HpVkBmzF/J34CvzssBu047blGSrRLAqUOTDiY7H/IW6tuD/b/ZXOwycfX8kJkRg8ha+NNcEBlukBfCny4Km/DPFSxPXrnW41EXoiMDCLHXtvsByLQYHjVkKI8ZoTh0AQBseKki2nn4PJsL/9IIrZt1EAR7DXNgU3sSXq8NM7m2nfJU+sWdjAAkVfK1Rmu36QT9ZKZ0dW2k7LmmxDImFyZyCWgjGAUE48zgHD5MrUYm3XxaKPZsgcmbTr4L4gtjeb52Mx2L/zhILAsU6IYhQU9CTCbbvrMWSWznHOMDGD2ykYrzVRuT1RtTrANwuEG9qsmJ9u4bORWEy8jkkACkADXGCnhDBqX9hVMrStqCSX9WqQoI2v21ihUZrI8YCUlShy5/esV1xBob11+mb+9uXKNUF2zB5qYkgtjYct+5Z2AweQXZnkYBDj2SNzDblAVxdrm+hi2JoHh+Vt7v8BAafDGfp45VME0bUcciHc53XwfEJUJyJ3ils45MVXX9jyi9rJ/AvTVPSolaRaWx2TIce3AZ3bNnfovcod5cbwu5aeDPTLBFZdhNtXlpI1/Gho65uRIAqj6QxpL2/60sFcOwImLeRhaQ4ablfoq4l6yBWlNZ4FJZc/O2PkFg6MTN0yumgPONNtEqE7FUDsMh1pOcs/QPbnIrAiczKUNWLQlcSc9Umb6GToGdCR5qZYAhCV6RCmncpzYsm9cNtV/6S7e42NRHEY3VDd08gRRdZ+Ig3GyQP1F3QAF289uHHbk64ZhjtErYSBcAvcqWEWSYNKaceYi28BVJnQcfhulA6GqUKr8CWS69RK4GT830KYmaTk7FBrvXO/FRsIWVIj6yVUSUcAJRiHfiCcP05fXjCQKAqpNEwRwmvtG+eoWRDeuZm+gDNJcMV3L1as83ssUnntaAr9/Q++PeQj1NNnq7gM8efnUVDkSrAjOSN7dKq6EJi3JVbW+iTBtnLQd0zqwFhOWBewF/GGFh0WOPapM7tCLspbbr28BV+eJCdgbPTms97ed8Llmw+0IulWZsV1cJfxSEpZOpJ39exaXnSvck95T66WT4hsyRnoW084NmV0ggzQW2ZX0Rhlol0yxdmdCY9qwgu1e5hBRfA9i67Ucrru7ryOl4jfz1tDbyDucN153XhYA4uEnVzj17WeD3j+OfcsmulE8VUMu7W/llcvdAjJvpOT6m6ld6lKtO+iUBqf8jVe/Ur96b3LOxZKSx7SlsEyVrf7tnl02WGo38cbp0Mn6OmbYd7pBA/bmgc+sXBTemjRcpPG4rU0l0yYykogSj+nWDlDG2c/eP/FW2nAy8HlONpvJS4x/6zJwuu1dz8kr9UCiCAZlcW1nAEjC7ROYhuwSVD3sgGfrRmzm5MbRo7ATVziO40nbFQ1Z92sgXoqmUIUuC+WM1yo+YD2P1G22blDZYHVkyMFnhmsrWiYycXOTLK1JKhYxDa7PDt6UBx/C0YjBIvbBV1cECSZMooWuG7f2uqPAcRxTnyUvpygqKYOzV9fN5685jOWMXMHxc7v+eRVueR1Cq6AcBpqW2UM09JNxuvt/rMZnPpq1wUPx/TcXJC+cAqduILwEx3gHvSlhMrydKLXenT+Bew/PxhTfMtIUXkFuwTmSxMqCxDHqrI/cjr7RKfpgB08s7ZK29aK0uXE3EPfXGUhY47tyI79qK8tAVA6M8F8iYqIc8qq918Aaj7wapl7J+NVQpyUaLl1WEMe0unhCp374zbuzHeo3wPbWqVDahRlRgqUIbcfncnSAfKhbFkXvGR0ei9dZE2GCReYvrQY55SPPDth3dRgt6PSuUUVKtdBksmJChMcxJ2TY3a31xoE60omXk0R1dZ4WcvBG5PFuYv5X5Iy4KzBCcusVCZVh40ft7GBlMEP4VAJy2NS6iRkIP8qKeJwNB5Jd5rYK3wzVnNdoOjOpC6h4Om4HyAiBRSO2GUKdCk0ejsm3P5mu3Hzc/P/Ynd3ktJhViBvubxJEf6DRLXQ6Idxkgy41WA6EhQGH0bC61Bxx6Cg8tzPWafslplo7oTfjO81Ar+teYlTHv/Z7T7t3HOaFVbaPzWoet6GGQdTSg5iGg42cPRWLuJo7lPXnPcpK/ZFaxANtodNiUIoVuMUHiUdyrTjgQwwN92WJzn8bQfQB38zMH9/F/lYqhNi+3BgCkrU9RoYhBGWtvVZ35U9ea/M4UiZ4EhNAgBg5JHBYjX7c1ZnrErRf9F8s0ATkF3Z2kPAAHCwQ6DH4S2OxPfPYVL6qtvek07mZJ2zISRpPBT+PKmdQzJ5iX3Gyv5lIS79rFoBXiJMUmDllSdn6X9EVo8yAa80f8kwY8MQd1xECT4XLMhsEaTUq3umKi6T+Pw05p+AW/KlSZ9m+teimrPVASzSUk8aY5AAo7ZDS1/7yRhDzGCySoO2kUVdxj5rcg1I+c2qCV3s8UV7UkZRW2SyB2DunlfeiAfyafREDIG7w104In3S5+5Mljpatt5S3T4VFiq75PY3Vd02KG6RrzfzVZnmpD+cDPXbnRyW8Rk52bivKKTudNSlTSITGp7LX1z78oDrn5NpXq7qN36je0syNgcfrCT1umBxq7gKTs9M5UERlrT0tfgloR6xGj/wNQkCsxKTnNxhg0adG+rP59x1lONJwawxEcks8EnZS+yp937uwLlwP6bWKNwSx1c1Zcdne3BcILoWdCtaLP9QwxiEI3TiAIL+vd5NWVHfkAik1HCYhIZO4Xk1i6lFk/0RxIFrX99EHkXbDFbcnH1H6AbI9pDeurLXZue5YqNClLvX1mry1HAdkMQg6QNFTGS6XjrSYDs+fqy5BqKrvUN0cI2fQgYHpwoDnXFNGBoOx6+oWBxwQlddYq4YgnjstKXeLiO5Gh9P+ZOWOCNGyYyY8Xwkli1liXY65c4Xjf4E8IErsoJ3NXHeU4VN8lHltQCO5q1P0kYOo2gBShAnPggRLf7ORCQt7wdqUJxSUJNXI0pTMJZw6r6k3m6iRcYt5yN6u6atqMQOYDjC3QWGqVSt8im8s/AzKrW/0i8a52BgYPTjKxjKA2MkdNYa87iI8Ed+IMFgWE7FerbWdPXhUPK54y251eL89RIjB8e9WfoZHrdh2AThEn2+YBzs7RpNkvwO+dllPA6BmvcCAFsfULHPj63UizdgfeRVXpyrC+Dahxqi0OiZ00lN+hEyZD45y5lUOJXgKJ5/gYP1xQJnoay49/DMD7l5I6wKHagBt3Vu03JTMwBIAHTT2YC0xdzj5S5DJbMEr/IjArjZilK/dAHIt9YLYlSRQdUqkbf7UdiquN80p3kztZ6QoodTEPcRp+QKVmfhvs0264wqwnNObmWO4/e1OosU7G4vzAMSRkbMHkIDg+ZN452UXJU2nC8l/mRlg+QF/9sCnTozuNrWeR+9i9U/3FMq8sDeuLwSpa39nkIuTd/zBdAqlwgFoMNm7+TXRVE9l7M2oArEBvTPqUOXPeW44qYZOVX6oz57fWZuCuAfe5+KXSlCSJ3H/fejo63YTAg6qHXDoFN/uMschcSaQI86kSX9j8wdUYUqoS4XwkVU3Z9dGOMsYpHSe3mIN3maTKAB9+LoWu16sclf2a6Ss4db3K2omke5UBPvdPW0lauh1y0obYjeNky7Y3vJPinZxebzv6U1taY3QxndmpsWmP3yyO/XkGBzc+VG3YlnBxcOmyTsoX5G15DEmXwkT/sVROdAGt8E01Vi4dVucx9Hwe4Zcg3VId7mUaXB3BLxmuv9vJS0iT4IlA03EyjkZkNmcYWZRt/g6Jv3jhLJUtiPOLp7SEj/0WbF9G88xVkSy02V63WgA/D7C/YllOW+5IfCMu/ameaKRwKp6+gUVjVrYrfPFxBTppnWQbYthlfbjFWFs8ObaO6NeX5vtXAJ+pfhhU8tNCKQMrQblol/+jWSocYikA2M4SsbcGTxi66f8GsK7KSP/tXOKCIz/0UORMuQEehl0b1ZBmqphIkI+MuL0PuJMBX2ak33dHzcBOFDD/cOokjgwKR9BsE/nP6YPOKu/7/wEGm+pgViQn7L2KKXC8dPQRcvcEZNaG5hGc+B6A6e+B9Su1AMXmJjodCIleCdX2mwE14lubpCTXKkgJZFBZvKhF24puhrkg770KHeRJS3+C7jUIdVlf+mWNsCYMmnOzUBigTVlpM0X8XauEnvS/PFPi/5JhUp+2y+9Qx1Kpt2akREJCriKaHbWtVdCU2/vCVpLtX8rB8V+2VEMklGhlcYsJmyNLdtr6h1+b9cDU1J0TjCWO5t+LwgrHllPGEZ0v9+dST6ddK00kvIgc9L0ryDboFkhSIIwJS7PbKX7vvoxWs48+6QwPrypfVEy4+7gvzk69xaYcGkMetY8V7FHSFBHjRfRwgWp4pCDryAPEGjjx5Sy+7Yv9hKq5hwss0e5niA7lanm2RRrnBjVrI4duuRcyTaPEh5xKpkGqFfvK5nStJ1TJp6XHSOWwmW8k+ikOsdJWzTuU6Jks0/xqhuYr0uPLE9p3JDPno1ZxYVOcM2hfY3v3cc1g5qhKM0kOXJr3EX1BgJ0KhhFqTHG+KqMYHziND8wQyMANpPh9iZvy4GERdIDGfFowRq9LtjeusQlFURU3Kd2tjfBlUtAH5P09yQYhzpx5lsMm0/A/D7gst79fDaogplhW8IiD9dQmPZ2a7fTPAsQulmYDvYk6X5zNX1trgIEdsS6NxiquRvvZ/HWHZia8ppsmRdTFGhxbT+2torR4KI4Bm7UnV5I/1XL+sWszGFxRXCpImXn08UIH5ZU4sg33N8mQRk1o5xBAn2ycwv2IJiOQMS1KjbvorhS6SibJ2WYPoK7mhBl6RUXFxk+Pv15bV5t0REts4NZKAmJ4NdvVRu8olBQ2kjuANrtS//xJnP4AhvGjajmuYZB0Y7RriK5jDul8LKq5zWonReZz/NNZGu5pb3lgtwvL+zrBTj4ijJWpiTG39cx+SJ/l/aDy0+hmaOjOwZR6opDMc+KOFIMA5TqJTAcgVREzkQGWgq2mGDjTebKvJ8Rak7Z7oBpcqGhF8FIbF7LvMApPksSSrznJ0EZ0RjUpaoVGXtacaAbvLNiS9YjIqD3PQ04kmXL1kNuPU50Mr+FK+4Ix+vSVIl0uouAehyPxssDfM7XCoIRpTKNs59zZhWccONnsJTzdWMBGx0pwQEugy3RAXlmytWiISayPwDJ6kZ6TmBukf041/WXPewExyNk0o+l6GbogRZOAfFruIrstBLP/pXF0DEgkC36Wqg5rlfJ5BvTwXKOt06HQoLZifrqZFWYlZkmwsStdEMR9028Md4yfyrE2o2M2YusECdK1xTJQSEYcg2eDLYKmc4kPkR4clrR3TJPTCwwjQ7obqaBLV3w/wFv7OuHgmZHWZAptPRKItyNCiFUQneCd7nRlrW3IJ2WHhOobivbP0sEGqwSKC8MvneuCZV/UJoHBKidM0ziRCno0zwkD6URFP/FW9EbGcsD42GsFsUYdc7TGnTzzheN9ueUZh4CJLwcxAy2jHWOktGO4upZPJiG8P1FN6YHf5C3bmMtCOqxeCi+tppnGgctHrQG0d9gT+GPDnBdQKLAv5sauySpCapDpqT2fuwsuxJkznEYuMdIeCjB5C7u6uCNIvZxGNCMiSgAA71Ai5Q0LqnlhvZeH8BcEK2d/pYLpQA68K7dBdEExhaN0mKuTx7ZxJNIZHVKeuyiaZpZ0V78olGbWIMLN5OIrM3cfSc7gJf/iFq5ch3fsLHfNTOfGGP3oDd22PZb81tU+1DLdgRY1Fhpue6jR1qpfb10RucNhaSzmD0rfC/8yPCGQv7h92ZhfHQkQbxGEjlmfqdbI6H8kVWdMM6+sxOw2/0O1PGpRJM2bgUL5llN4BkbFe3J7LIPOGaq2yLrqIpwGYOgRc0Zx8KzUYAg79reqNnXufoamOew+ikVieu36pWrAevto6LqRUlWYgQngZm5V8n6hYylbE1olvFRglkbCq+/kwlmxPimSZJfWA7uAmIiE5tHQLzpSIhtOMDLpk8lw4p1tTfKvJ3eDMhaLc9k/9aAR+12PftLJvdTS4QD7cDBqhKQiMRYKMWzjM9ukad/+I9e/VYZCawD3kgOOV3hJ1i72gB99YeQ+j4rIEbe7G1DbuJI7iDCqDpUGPN+sZ4Pw/J5CqidlwQxPzvff0Q/t1Ykr//TyXRIHz+Qp2ii/+5AI3L8wIki2jNXg8i3exnpJHfq14+4jpa97shZRgkaRwTbQrhNEKoIM7ntvDu24VyK5QUpd0/LhGOJDFbSX/2rRtz3IfUgXSfeQKJLrx+wrkOlHZZMAjb7qH19mQCgn+qSB1FeZeVB8ErdyHs0zXYk198ghi0/ndWHGwUg/bEMa1y3uEaeFIgdTETjv+1pU4Re96PhTu/H8qvT7Wt7JSkSjXVrcFJpT789u6MmkjP1R9QCQyL6/STf9SXwQH18qdMf6fqZJEaI3wDj+Oyg+YGyhzhlmh14F0PipFWqUdIlRVreC8Ve+nDVYkibeb6/2tlSHbXyHG7TsS1n7Da4b4jpj9IqhAtXgJdfn/uQ0HofYjagytERLR5uLt44xZi4OvrCDKV0FBAkIs2HTOSB4OuRc1tUgQBEbKsaGqfscZO2ggGfd5/oGXthrnU7wFJtZEbwpaHh3F/BQRJ1qOuVtnoa1GHLEOSvSuwAh8xyUG5Vxu5YO0tYvCbVdGZQ3NQGxyDmZEjeGnWr2RGl0yZQiYFqKxcguL92oBzF6Z4YmVwqPf5PEB8LpCPVWWydgqHggp2kKOhEwyRGHBvjwvqc9wtrDNI3QtbCrcVevHJSg5IpD/he9E3lU2WDtf8ToHoxaESjx6pliH3f9FO3NJnmhQcFBqP5wbxR6p649uW8eCbzF6Ccv2kbEDw7fbz4xEkyTXnBn1L3l8qj/J/fYVlyZEngbyD+WjfSQX9mc/DvmPst303rqmGWhugMinC4dGlaFXp9HoGvgpQ0rj7YVUCqzZaL9dBtTY6a/rHIig/Brfk0It86o92WuBhsNCqUANuAcDA5ZLcfxDthQvPnISTTjc6UYAjwoyTQ3KU0rcCv/OwFpIR1ko0RsYryTFk12TZCEGijSN7QRwWhK5SJm64wGCjLEP/oh00P/i8ANKqCWgyTVJ0KglCZl2bnKwvcgbr2r3+uxxjlIZUjuOnXmQwwqdnRh7XTCMy95s2IydWetDScuDSF8DXS1E4SIRbpfx8a30dZL6fcIxtpX2oPLzLhD8EMOXSzj6U88pT8aKuloUHAJ05pwfUBjSE50cDuNe79IzJg1akC9ZxywX4AZUF+A1reFNVXKTRAl6BK2TKFOXJoHI44qSDOjC5NUtokkrv6lN8qw3nHBVVqVAyC5PHDYRqx5oQj2JekqmV2yPnq2yi6+wJckJ7RF0/Vv+yO/wC+aF4Eq47oPi5CCvjOZ5QWRYu+RVdryGiG5pKGRY6gzAspelHonwEkxLgGxXcLxFbswUw2O9ruWtDSW/LsTA3pk5nC7/PeSqdD7oqr44vutvkth1nl/HkNshY0aRWC5M0Iduoi5t2U6RqxaSglFlYPOTQIYuyB8HXgWpG9DnLUO4+Wc5mKWpdQOw7LYfxruVjDLa8CaNHgLYXkXClj6nJCh7zn35rw+XDa/GLytH0SdC9ZMG65yXTvqBnDYBpbMQu0+O/dasq3Vnmn4RzGOuNlLxFSMVZOxGtvJERcZr8g/Ub/aTn5QH9DfEKLgca3DRJlIWus5Azy+i/1bNE1RDTHOM7Q34mBzqgtQZe7fpN0MPpE0TjTBiN+7jl3p5njQJjQyqeIbyyQrDEhXs7uJlNYSRbtzgLIgZbj/LSNzcFLpP1xqccBK0h1aUEHt86DqtnHQPuh8xqQ3xsjsr9oojlfQxn5Eh9k6c3kU9pNBwG3rUhKQEDOznIYAGogXtqoHpg2FkoaGHITzQdIaneDsYo8EHSTobNxRT6VuKqa/ruxkW8JgoNZ8fYlXfAKqBfKaYpkeSr+FVMZ80osnY9aO88uPVyaud0o2tmPIfrk6zb/NYdl+GgYiMfoKzCUwIR3Idgd9lqRTyXfGVo2K6IB42FcX91HSYhFGYaMINacIknfQ4WJcjBCKwgBa5f8i1PoVWCG03yKbzVsTsAinjJsNpCuwqcPdYmDnkKwgrRPbQGOc/RMYTLrMrN/0qNMC7DPUTGfkFMoNOY1gORd5ag+QaWQNObD0s1X2XPS7bHWTpnKl9I20BAnjpbSrOS7WQ0KOElG0220k9tZPQ81TdJeETdcE4c5HpoK672QqfcQF/JKwu6+MBPenYOIjApNIXV9VNE9JHUP1mqPw/jdtiN9CwImzcqVKwhbHRutFzrkbOz2cVB3s2qn16HZxhM9AkdRimCCbMBGaZ2EVS1qSCxYtz8bKI5Yw+IHbiPP9nivYswyiGCFOOuPZJ8FtQsu9nj31L9WwvYvwh66fjr8gDL4XRi+BQap+kEY2+KyYcbRvfHCf71vZcu3h2V+Un8/1SCusZSy0gA9TAEMWbemN84NwNJmNK/EPZ8tXQ1RB2hUeKGkY9ZgTr38vvGOVQz99UGHCF9iUpzgUmusBZs7tIltOapbpaV9YK5APsloXX/D7txhjqZmcj72Nnkyxj26kTb142tRuE4dMKrCV6O7jFRpanA4SS0hsJQvYNVfi+hYi0ThfANQDvn36JtnuSSkvODAlpHRcru0jK6SGcP2Rl0bVM/VCXHFzeC4pFQZ5GOFUBAYJctroIAlORbaLBlUgZaPjmdKHDhIshsqDcp4gZvDLeBgHZUfjlXbKiioRzMwUmLEm7krmOIrsBEMAjThjCFtDVuk8eT3czrgk/4BkiJxFbLCv7vFS+HmsQgnMFG6XXJL1vYapwSmat+QwPHzPS6kJKbfjw90egtJSd4IVmkinqi7v9zY6/WXcIpnGuE7WJmIkM2MoLH/3MstVz2qf5XBWz0b6oEEoFcD5JnMoeCv8bmVWUXNh/cXQyFAE2RV1MXoD8X/vaeurHtdL+hfvWSeJ9MQn/NRyiOvhLbeZfo5AY42bQvcrgwVuIO4b/N1A5EkDEu8F/7/JmbXWF6CKrdsPbpTuVQD95TqxRB7EIhlIuYiDqNERQGmOJEni6dLvVPgosbfnnYdvIPlXkROwnQZmNaveGOYTN4JV1sKzSDI2QXsoAuZCRUlDrXmLtGxkRWyfytM3do/ZbTjflkqL3AS1TYMh7LJFt0ftDBKd9l2dtSovNCQk3GZC2spHoc1+Wl11qGoR8QtfRFEkQAAEodjjsGRWG1aPnDLTuvh69fqB+JnYsxCqdzb2yBVJ6cp5jepomYJS2ysMvzCaXieOqlYRNIiT9cxvWM2XUE/z92DCdahIeMcS+oUf4bZ1UVLkt5weq33oIU1GEPt83bhRxBm64mogDtFkt9V8k5TOware9lx8KBI9yDxLE2R5YJ4VZoL44SBnjokDpYz7H0vZ10Mi5+5e9+4POIQ6yAoPV7xGnJ9S6zgE2K2OLrU5gOocfGjclWD0p0y0DHX+5ZaiovL0JwmTJwlL5ExawNqAdaD03iF5QnrsSfC7Dl0nw5YCjrEhTFfVzYlecPHvqrKM7rSKagJvCeSam8c51Un74estNnp2vfqVc91a1cwjwwZQk0h5BLwQp1vVhJPBKYH/ip7xtwGiTBIXsTEeLiXHTBHU9mujJAiF94x9KXZDxxYM4jfAJKa8I9pEtlWQLCiy9dgI93czE+zR0mH1o9z7Rv+OkbWQxJk6IZz+1I08jmsUV3bz3cqGGTA4JNDWRiDgTLYIluM2NrKxrJ2psNgQWHgW4tdV/E8j9WIv4z22tiTB3zLf1QtN1E8DlpTlyIrStClJOjoo9/6YKZeycoIbyKVugEuL6Wh/0M+SsHN6AuTlTfwROGrkj6C0DNO+ExTYAlN2WcRNichRP+NzaAMDe4h//D/CeySm8Jiu4L34BZ+aNOF9Px5f61b7yTBHIpSyxhItFYN1tgKosWFoY/pOavebEtqa6kwTr9Cl8WaNSdZuI696hyGSqC0oDjqvISa4F2V0e99sTsgX4V0x9EW831JiQ7li/NlOFjBciZD4pF5pRZ8vRI+ydcCDg6R//V9M4w6GDCxirVuCfBGvUIHvR1sDReRe1RX2xWNA8ZCZGRj4GDxRp0mhhIb0IaQaxv92tK8Pbrqh40aGm+zVq81cR8sthMBnWbfuWMBvqVLJsbDqo4r80RfYz6fKKC4CU9THONp2SqCmu8EwRJABexKsipaL7hWOS8g23e9RK+AyveSAMjq99NnXsmHesEGCIekkwSM+gnI0EGqDThtbnW1nJkqXW2vWMpA87HcJuZOztWsRzyfNwZeevvCQ3clPULBnSAiW9GzeirQjCh8HhLopaWPAC8inCMBTii04I3kQPRolz5NvSu8n0FS8S0v6uVZq1ZKU3t4WnHUbfVQ+mQg6kjfryFSjnRxq71VJ+SE377JYGYbwyb9yeWyEvZnjzYeHtdrY5rXJElhTXEeAuszev4cqBfpFhmGha1oZhVSOWBNFokFckiGQqAixJ7w77dig7pEOY2mZmjgLOlDffA6kuBb3OxE6zojTrTEnQFA8TGV/U2c2Cu4OUm6AQLh2ol5hJ7cPrejF5LxjVnsMWA4bl1jLilU7jCuBEmq1K24Hh1Mk4atxG/xl9ySiSTFusCxUbtuB8/neoDfExdcSRBaTQiOgbRBHLKtAAfks32cBxWEIiMewG86BwfHX1ZoGwlMdyweDC30Gh3N+/i6ZAlGEnT7ilp6zomLyme+F3K2MZBUbWfi3ak8baTLWuE7JxHqw2XyIkfO7CCjAxgqngtMN0xTINKF6HSzJ/tMRfuWp+Kx/sflJWbHOMwg9Wk8Ev2HDHSKbUKcjJW0wXMzBExCwE6GVrOP984dgPqiwzHe+DZ8eSmkYxiZmDD35tTofNz/2fDDRT2UfR61iRAMwYjxj/VOKZ1UwKJklnY3jC5wrUPxWSrG6RoM95+m81zp/tuw8Cu/Zh2TCAHJI5PeSnXvoQZPaWtIbFC4Ya/9WY9z6G5xbic4dQrCiZgilmksfLyIYnKwAV+nUA8cwr79gEeScTMg+edCDf++32dWcSJP2M63VkuwqfjqWRhgi7ACCYFGpOMD0HB8nJ4RtWG5XcVSpkW5V8jez3vXBmytjtBaV1ZALnTvzNRd2NT4kXa3d7WwrJfo08Ene7ANIQ858gU59663+IqTPH5KmrHyNzOWr8K235cMzuZCNzQDO+Aw87+3S6hgXZEavuVhjPTaO3252clmBgJYnZTQG3ns0mHnqHxy2f5/z8Sx4nvOhfZTOXHDoSdhi6r1DJyxHLucvGLl9KMBrStnZ8m5m9mjV7C1VlJolV1jsoewlA8nFKdHm2V9O7uAiKoDZENkMieeGHHisFYtGdhMuJRgbSN/+4o9M0+JWoZ6NRLTiD1AaF8KGl0SDQ4RhiGV+/iAkouMRAss4lBq+BO0Kl3UXPM4NhI1GMXBEq3/he4IDkcTqJud+0znfPN9aLJFNm0wjE3agBane6r0XCQFgIp92aDi05DNqq25osP+z9xr+RtCk9RUW8sldFhHTjXwN8h9YYD8Z+bylbpcBIrlwdKXQd121V1386m22O5lI/irRlgbtxI/4JjbqyqnndUhkavJ8H9vQo6g+AtErhktjiuCIMl4Nb+LcJ3goc0U/lsvLGeqwz0G980/ryZNfRkLwc7zkjoqsxRvgOZMy10NwQYAWLlZnViVkVsMC4NO5Dy5nx70nGXXqcu/FCwAwQHop+90wg+te2TNRpvd329isgq/3yuv8qXstbP2w2Avpz+5uErtAIdGHe8gEj3lYGOrF76Whyk8mWVm4v1hhRUNkdF6jOmz8hLgCPhSCI7G6jmnPY3E08tT2XV2EhGTHarGFcTg+TkDZ2syJ68NR2KobP+/x2ixscNDEwA48juBHVtZBrj9aF9ccUpTqlaytVTwZBtNm+jk9+MUfBFSPrQDVuhocfuhWbgeJJhGqX1ClZNoB2IpiXOQFW85VfA0gwOCHcSxYfwCKMwKu9cGQpoBY1hZeiKfgN2cquBgtF9vR1zMLvQVdS4gdWjntbD8wD94lMOYsMLl/XQPkMjyDB7QtKW8GyavHHubf0HpCHNCwHpbK/nboHBDMh/V2R5b8Lh5t7o/AR922dWvjfU8cwB165+w5SE1NIgu5TkVfU+Cl5rYMXFRvW+FSTkh1cXbAM3XRReBMYin13nUnHeprcGxmcNF11qg+Kt9u0/WMMuHUgTb/xu1yzcTLzA3wpQyMV1CIOE9XLSOHQJxN6DF+03CL1bFAz85wDZRuSzb3OH+c8lQyuOTmSGj31qv24EnVj1A1gPyFQnBatdUzxrrI0YVcv3cPTUZtcFQoLSStMqoCkrSdFgvmrOVY97uOt/ZJWU8pRj1q7xCics/C0LjJ/tOUwHchGEJHVr4tT9dcIaKIK/6duJifZDaXBd4MapXAtMPgOUhKwUW64Y0GrnlYpEcEDXTEekeeMAUsdmBL0ueuJ5ZkHLtNz/wGBdn2NpGLKcuyiw1OnMMFqTbqiOf9TBnN4qS+61gDHvDezWjvj6AotaAYowep3ujXCWzsauKiNuNoyRe1L1M52VaKC1VmnWYFjt1cT0DRehOsm0i4aGU1X0IrTn1BHyzX7GeCIb2swALvLfaglL/DOeuvW6buABvDmHHX+pGTzHInqWXGi6yG4XwlUbWKBwz8sc8cy4rH+g79tmz+xZ5pmrt6S7eoWw2125AnLNNV7N+hOMEmCrY5KMSNyYdSumpToChzZQO6YtcWWsvo6Hw2KLdZ14EaV58i6OXEEkQQ0+E1ZsvnCfOBsxI30AcrtIqsQsJVMqqp00MYRYpvuMgTPJFH4tqmzDfzTxpBEkKaLAp0m3LwDbQQ8gf/2X62JnUDO08o2rzFNWa2g9D9LOuQYqNjUvYIc/t0onDl4EQQ41o/QDFtmEsOHGpsHW3IgRFpuNW0oidOVxbjuQKHOINFv0GQOEK2PARubTBruzUm1Rjpeigfztt3tD3Rt29oepr7bHhbMAAcD4Jzh0TC7b9pNlSqhoa4eU/YWrc2FomnVLq6QxRD3NqoaMJ9Mw7+TsxF1vCLuTq6QDc2FAreFjvHR2JD1k503SEdiTV0FFElKreCK4sZQODDJQAV/ojdjVmhkPL5ZgeMy53uV7zvNMxziph5VzHSv0diAFbkv0WSfEIALWdKmAUStkqYLCsFzxrM0qdhQmOtlIexZ0RBTXzvSqJT3+r+wD6Yeth2nFry3i5ZtUjH2BjLD1aUUYyLiRiaJfF7NxpI53z2ugPOVWzKQsoTBOGIQi3Kt9/59OcIfCRaIinLzNVFrKrUiLO7LPZ5BlHo2cyqQY/f5Fhbc9gGPwczngLbQFx3YmW3O/WW7SzuhedNyu6KhREMY7bbuRG+T0KDt4Dk5jy7fl/Wjoz8GcLJJXiHHYbYSzaDSgi2/CFDi9/X0OBbFVenPw5BZjzVxKHGpFI29b3gJ5qcF67GDJ5UdmNaV1HfdCQzjMDjS8OgmY2eqwUzmQ34l++ZwtNVCMhm+Tjm2Jj5LaTGRPc6EhWIAYKzDPOs3o83kTZ7nnTkxLsLjxU5WZsPU/WI6fNipZoFur5WdycvePxtfMB9cUyS4ldP1qKtmr7/QtcXgMzLq/w8LvuOV3WIh1Ge5y+jj/MM9KlLLwpiMg4SlUUX/dR7Pv9ZtmNeO4yH6BIK0+EkhXshhhMfXwbFz9Vv5Q0IxKcoJejvTaj0JVv5VmQxoj661DFEsPUa1hiGcmSaKwePgqLDNGuJ07cS0Kiw/xmkTnnaQbSl4cCoGLXecKEdKhNtajQ0pSE60BgTP1JLx8O46ETLiEuU6dgucpHdn/p3tPGnGryU5UtfeANTwlmjlg3UVrKd+1ZwFFkVPfOMWpbjV5zH7tEBmJ87w5Lx9PwFPs/5ZNwMcdQIIQJji+kiJWBdryaejIKXPQYjB23wAUM6psI8em7TPWYhamXWK0E0GEBojAd9R0rozdpBc4wRSVYMQQr5KFwUsQ6fxcCwDWs7p6XVn9ntK7VLyWSnRx2w9sg4rnxRUcRSlMapqxtC/fregwYMuOOD6Ka6UpvECkyOS0P07YCpVO8hlxNpFr8/O0isks6AeixgBfusAU3Y3j6egupBfIzx7pZ8iSJXGcyJHR/+iLdH6LvcTGLwoPX7HgHHVf45PicLzB08CTjQ7aStyZUVfYrLLkp6Fmw3HLmM8j6wTdhlu/NvZzu7OiBtAWLrZJzz3fwysi/0BRbTs4A22pcPRQB9KK+8I9hneBbuChCN57syojIZBDHFoNY008PdKKYPoAKeV5osLJ88+u2bTuh2r3reSK2eYasqroSTeVYptHR2tEc3aBHGi7z1NypPmkkPmN+9lxtIdCMsptfuuop1BnMb1adAPhRq0bAl3XBMRnPuuxcy1vA/7eO37u2hR/CchNyvFvnbZ5UycXiZTv/gT07/LWNJ/xXOrOXrdosuoamuOyN42i3RZh0pSOLgF3R8DismGE4nyESLeJt5zbDnQyPL5y/UWnB8Nc3X25h+lYa7GEQNktohJIRW6CnorOd9mkUUlJFT0m4mgjfh6Fj5Xyx9oMIdbYFFVH2eNwLut7rB9r0uRq5F0k4MEvCcg0wjAx6BO/KVjlWs+9BSqJadYbiJL7QfGVKgxqdmtzD7aUcPkCzbcssadkt9RBpjNCBjJNXxftucwfW+DGLG4DRtyJJpsSnIIEVQKbr3WNDON32zUEaKRAgF5+yuCv+piy/kuXMyWtbYQylawSFKVv5GkCUFv8bsfH4VxxuO5rkPbiWThcRx090gMyz2s4rl/aUhtZhdKMe5kb7pocryOkoX/4/uCHOe0pSWn2vn/JbD3wZSCgixeZkSZz3boia25t1FxnV2M8oezNlkI4JtDVllwaKCoc1ds7ulho2xvgWf2XF8hebyLRcgfQpBzieOq0/najE8HsDRV4N3L3er6Pta1QoGja2BB9FKDaft93v0AUr4dfAnuqisr8etpnKuQZtpjFz20fXJ8y4v2Q1QMK7uGdDbSr6njCXrwk7YiZAf0ADvWkkkPRooDM28ZVdrD3l6XWKJQfOEXnvFYRYZU097cpiqKvWf2xqBHxV7ZdnblIIdMRAYtkcfBrSZJqjxBZrbIkRV2WtNlCeg+1ZZZtw6DdDwgIaAu4IxZVQEEoJSm8Wlt59k/bNOJ4MCrxMQgi/piWSRisuIikxxJ1fesynTHNkURbrSfGT0VG3NaG3u8b2wPbOLv2QkxLoBq/An/w2Wm6s3HHGyifOH+0/EM8lihQm6ILth3XDCB8FERRl6/ZTxlrzuSe9MvS1bc20thkOUlFnNXZ1CB8uETEuA/94+hyFgy8oBOwRGEzP8tg+5nKQ1H4HK724zeIhFC1R/EyLIreUq58MVN7/GIwui8/t+mlwJD6UTVahKs3DYo99M0P6fEe73iJPI3yUgJy0M6Z7O8TGY8y/PdPlK1qorEtyRaW20ekmz223db0tpd1ur/eht6gpgGm2kbl7n2Mmp/LnIDzc+ieFjSuJEK6dgscFwqTmQsui+Zj0Y/rTM5YjC7jjBlwrQwcCX0/qUdZ3A6UQmoZJAwTNOQHvkd0vDOxiRDwPaM6PD40iohv7I0vhpeYvcQtaoWKHCIMo/Kd+krqgk8/2Shi6T4hXpli0zQsbk2FADfpDwGue3rB4SnWTjLSWNZTU7S/1L2Hoca0rCv1/fnp1XliRj86g+P9sk9RureC/o8bAF77Je3tDjqvp+DR8aqOMs3o0yuVCd/uFCOJ/Z7o8wxGPbBVxRE2C8G1EXBID6nCagl38QuT/m0xIxXIvspj70b8d/gIfjCwpy+qivFIGzZDgMwst9WyTmRLxBPy+YfE/yhqQFhtNMk0msD3vTHk4EROzS2kuNXGZ8rKtLP5MALBTxb2GMssyWZ8AtWviilATW6v3DKfhCNyEWk8091TjMV26O0Xw9h6826/u6GXq15MHEKUqXsZlWv8AeRZx1qBlzwpDzTlezb3kwpgmSkyNh0oo/D97VLk63BfRunt9QL5gk+o7YOEUdGyVeyazxTYhJ5Qrsd8UDCI+6vUS4rGeZ3WbtHW6/2JIyMAeRtPenZcvfjim5HHL/EKXVAJ+xGP0u8u+ORg7cJ1mPvko1ebIgzBXRoht3M1JhAvqZLJU6CeR+xKqIuYDY/7oCwX+WBohoAgfMcRpriVO/gANKiSC1Yz72G75aLA/b8nl5YJNUBgXr9xgD2PvcsL0MBbW92AZ7fi3nZNN/U5PBRxWkhxw7RW1YKobab2J3Qw85P7fr1+JkERQaa7DFn7J8el+I9SEIAMgdEUPyE8v+MLt/3Z4eQ2ncphPP806ySfOG3HSrrxHODGoTvgsRMFABqEnkjzcFu8rcouQ3LH/yUdC9GJMBRojZc1ms4nbjhayzClkPe/yzWE0GPBohhywNIi7rQhG54VMYBQTb6ATI3upGBxrUb4ectrbdtEC+l1a8GUiVJygQh0hyNow0Do6Swj4v/419EP29WIAkPo8Y2YQ58G78iEN1X9+S4xLqDg/f4DSQMdajeomKcF6+udegOzl8QlL2J5tQwZHw4MX3Ku8cIiEHz7mFFoVfd2DjIoiXu0+4nnizSHA0tuAr+K1HDBO6TVVeC1N20TDdTnjMZGfxZ1Ljl7cKW2iIzRw+uX40Jvc7FRxeTTkJeco7U7wBABKOzXmdTsS/YTt28zPP9eDHlQqkPkk2QVjujHHfBmkjHdTcgXhAoeTTcgJaNDvqH45YKzxsR7h05cmilKB7d6m170n4TVnM7XyzR3fMiHEwymmIXGVfALiMr56HVLdEuAt1nC8uBb//f03Q/UKf1gzR4uW9CemgKme3CZoY3jV8PKRLHQb4lKQF8d1cmWItFoqZVB0Lbne4zpnbPPCBTHjKTO6fSnIh3XXbnCtgr8xyUFuq5DYOSh6iGUkK88C4zBgHHqDDpM3gAASh2OPdMJo+t03c+fJrr1p3eVwgGoYIjQX0DTc41BQMdX6mNMx8SNTmXs4GofbOnkHEHng+TyzMmoFi1nhEMDGDA4RfnSU1mTmAkd0RzwQtLUsqt1NTosGka6fp2sgle3ZeIhyIbcR3yMwr3SuvXmsAxBzxZGVWsNc24GEzGiqCYfZM6bIUl8x0axgwQ/xyEO6rXC7tCiNzAMF79dEzSm/nbpt1GGqzPwB/qu+ksuw36b3EO96+YF320y/MM/lpWSiUvaYqt7+vESxzDKFSahIfVtoaVsN2/cYnv60nXZI87rxSGbEVG0YFUlHjhXBSW9NZyZn8hq01gN4Bx2Vng7Bqxuz/CfhPmHv7iERTHO4YpPlWzo/FXXjdqjDhYrGIgZyeBR9CkKDMPZ6gCe4qqLUehNNzcv7xQf6CcpwghGCWxYnrsMm6pZLcT5wNtTmEojWo9JnacUHWlEols8UULCrfTP/5Zk9i9q7ESnbyNf7xoumWz2dD/DbGaRioRPZZ444Uoee0bQCgBw7DrjiAdohhIe0C20fTwIsO6c7CUSp4nI7kEHjRdIMsFurCCuWruf0KxJUi5qyIGxD4YxdI2+Q3ekjIV/lZ6QEH1nTHHel9+VonfJ0B1WPLdhd7M8LRHMS7Jt5ag7DakFlq8k02ux/FDzQVmcxadYsGtJlCUcunRs5V+dzf674yLKX7FcCTn2hnX01wHH1rRsXhxvhhHtwN6RIU3ZKTWakzzUz1dFwtsZ/WIx7lNosZ87PycNOCV6j5EzzELEZtZ7Od8QMYCr/99MrUf4RkCCrYUJE72FtVEnIAh9IXaPBRWmaKXLLGKfkEoPOxmp0uiLM6gA0ancdFHNRBna/BVG3QRzfO34CK1mp9XPbHKtcQYkXIL+YutqLyi6+kptHCzo03P5vIkiPlBIiAct4zdPFY6WgQomtA5L9kPNDqsHxsMT0juFGCxXU4SNw8gvEMyjitLMqbNVXMSctxTa1nsIaauwRDzxucw4+1XtPbImPRQ+rN3hLE4XRUJUyD4F4WjilyfacoRouQFXzQfPb1n6danB984ywgpDalYrt5FxsDZXQUXwevzH49fGUSQ/t8pg6E8aLFA8BYyOyLDvSTtNOkAlyegPiB+TXx36tT7T3alslcXROAwYxOLvExcxfxcC3QtGCbFwpBbaU50C7KbhDK1Cn6oTa3ZxqR8pPYQuzXaXFwomKtFup0884UAsupJIr87qBbq0TjySUcf4fkvYZf+X9R/AVQToQ1Au+RYiq54IWWWTGvKZGJktSU/y4zaMN3pMlu5qxN2TCNm3lsywIMO6qZsOD0OtcgL0AJPv9ZGSoruqNEkp55YboUoL/XTfPqoCl9wJzgIi1C9ozemsqjXtouGB5UjD6KfFCHaK86g1v25ebLKIrDtysJaty4UpIlXoTzS0R/3uEEVgs1K+agc1c6rz8IWnIFvERchKIuD9gkX3HCQ+xap35SAKKDTS6b/KH1SbELqfuKoOUr5l2+4b3OQ7ymjXQYSztZ9EdV8FLjztNt60X0sEVlcE87TCJ3uQOqXO5X/kI/a+SUfmVf0FXItLj5XkK+hzN2XIcMtBL7CbqarRjvUazAFGdf0lo7j7ttv6etX7tux2wxmuABXWr8rslP+RFDOa3FiYQQwSCHORtJKj9cF1kQ4flRTwK6gXooXiaPiQoj1cO8XSDdlMaXP+mrnl1F1XadyG+PhdSRDWgg5UsJO4MqiGlDOQBL13vV1fjGM840pkByPUTGcfiCEm1zVen8MYnVKI6QiQW18fDtYFjiJiBwsOP9SBxf9M/by+EvTC8ATDvUnP8C7wL53BNYrCVhZEJg4NKI8gUYZ/WED4b6j2l86eBVCw9QZBWZPO4cIt6x5UjXRt9lwQY0mMwQv/61cBmMj4gxcIKJ2eTF5hJT1S1i0I0qL3RDnpZ0OS2hE67MYog/txOwy43b2ZIL5UHpdjMakJV2gwpj/+HiuZrKeFNx8s5JT5iOCPrI55gP9pbACeI5zJ/k5I6GFjB7QG+qANI/B3FHjlbQ8Sxu4sN1dl97HtYBJKdaBET0sml1HlVv35OOjgAeVkhOfowZm8BV7e/YTK5xyHy0esw7ABLHGSM9+8Lv2et/3vGINbKy7re+3N1aNn6CzqgwuQ47iMzUz0PLzKtrRpd7LUojc66PcMyV0Qw9Q3OtHwDOZIeTBXwLw7tNGqEbkrXUEldRO5WzhBnpsKG55bLnSPyFC2kGbY87vGrs9NclC7hf+FUjvDayDuJg/ywytkXrqALhZ0tX8woBt/T2XVZs12rg74ow1ZUcMq0Eu60PFtJIymXdrF0AlJWCmOc8EFGCem1evySAVa8/WK7D28yYPO4fdRgES0CaO908mj9Kpa/u/ZqcreeqZ6E2nXrfVpEVhzHD8wrGvTmB+KSmlrQNYCeh67/YsWexnF5E96UPIROm+dkFF03mKFAaPWdaTRbH6NP3P3Kayv4l/Sn9+InRzXKS/0GFeFPOamH8SrzHKSdg+8bTDFEc2xrNd0axEH074Tg1+EF4w9fbmg4V9xU+49q4FM+zb0itUqp7ygwyOIp7VFOn1HpcGG8iYEwWpuW6W+U9/Sipto9R6XfspotkUF5rv9ZMKblhBQmgCMWh8W9KJtAtCjNXLIecL7H4Sg3OUEgcpuluQ+CaOuMGjqx/XuigqWBVzX4XxZzJBEOpbmC0B0pm/+PVCKf6SPF3P06xFqd1/XCr/+7kFAu6k0Spsgiu1ZxesR78IPQ+6w9xQuL4huowMdp5MpepGgcTUk1Vnfmt1VwwM0DzyGhxhQX5creP0pEPc2XYZNtuNo/SI/0fQ8aG1DpwdtALEHqtXegl65BnEy/Y3ybRdo1LDJx31Bb21zElOjb5hAEd8/U8LeoLwOG0TacI01OLE4sOfi0gkCHr56mogf1OZrWARi05C8YWAmU8qh6bf+qM2kvH2vrVn37pEqPMdxxpQR/ujZ+VOVbCbX1wOhW+XjvrAbmtx9oezDcLUWRZ9iutQZX9ac48K7WTkuTXN8LKV9ePDaWX4Dn51oKStqPTumgXAJl+Fi8hgsSa6JylE27PrPqaYElgBc8wP9SzwsBLxPxFMAabOpHhX+apbdKzKzF0RebEejrRWAahGdl5C6l77pKNsQARjg1venFDHSnmDtNhaY5B/QFQcP9O4UD+YuoNCJJkqACGNVy+xzssu0mbyfG3/EB8CxGk7qT34rpji4MXoGuEIxqHsGFrhr0T9CgSwBzKK3SVcaDKDD86r8AGia8pqC+CbWtAadQDc35FYY1lCkzKRWwmnsVzyS6nsoK+iWf3dHEERByQ1rBpSOaq0CkmJznyEqlTtNzfEVilXc/7Wg5PJ1ot157Y1rePrBQSoZ7WRDz2IoNFGTZbeycMnMcX7JBBZWXlZUWYNFRgSr9lC1liBmAUspx5vFsKxjzYsUgKEYm5ljPl589UQsXA5thiiVoV7tnwLNVo7simAEY/xQ1jmoKLNesAcuWyQ5QQ+a6AXzTus4rtVCmHlhS9cGh3uADEVCsd3ihYbv00UcPGNJ6/GcRSBuTuguYg86vXonyDExSqH4DVndJGQK4UCiSHlOd75P/GKq3jMqfOxPd+UkiZM02UlmG4AZcG+ZQVWO+b5o2fcmWnPx6Q453EJdbz+sH0aJ5vR4QRwvi88bwlEV+HQJ5GL3RCOS3tYRdeZsykQPKfv82oRwFCyCpBnO+IWw7TrfQbM8DbX49gINBLG5a6UTbosY5+qw6UT9V3Jnp9muvzPiMcXLu9h47SpWAcm8L7M9lPNNJUTm89D76I62y0JOtp9nuV+9MhxWLmwcheC+jr+OeIKfEjavvru+ptc9PovZ3PDUdlbHOmR850LrJ1IBACO7+JOgN2cMNolTmaJSezfszoCA2zAmw5r31s98GzjGC06LTzsBA9dQwXtGa0tQP3A9CTTa8dRItCalXw5RdbSswYeXG9zGj1RurQjrJLSpUAq4TRWHwAnIBeP0cC6e1g1CrO0Qn1RAN0fQt64uJvpIguCakGZG5ohLsB2sTDQaMi3qJngjyTuYBBWkWA90nTxM9CtuUNS0Q46QkafrdAGaPIzlG3SnjJRnRCINSDpdezkve2P9TJsjW2RgHO7WdpE6AD1l3j2/b7w6wy2Ku1OA1/fi+jy0/NBcIbnIJm3ybgOxD/k5EBGY5xZchZ6jr1+f+iPR6joEpihvzTXZ4yq68gjqaXkGWA2+LR5t4BFhT3FvfA6B6hQXvwFJgY8lSn1nCBooaFHsm3mpkoESOYMgkq95EJUikJ+pdDT8In8YJzo8of0fsJMcBRwLd3l+EEEkDB2LasoBBmGNUu82shLsnrgY9zzcDBRCRulkAhtVqk1WXQDn8DT/sVuVWc4cnq/ZBPY1OZXsOgT1yUgnTun0UYuXMhwxhGbF171S4Bab7IzXZ8XzWGWfwkBEp70C9Xp8+G4CPzV9uhciKNqoVPeY5WmwzJvJAn3FAEgW8UESs0ORKmNwOs8MxSOXSBUK/27IW+tMoZSgTeS+jPI68fptJMRzIy+DjsD48vvbGFxvlbvRGamAaHg5V62UCCOKq7dGC/IfiW4PxHIuDx0ifKWE8m5ofT50/89w3A0TqurbHSCQz37ogZKl+dtPGFqO9AyuOR62OLCGxHl3GO9WGYvNEr9iJcYkc+VkW/c8/Y3MN6b9KmoYgi6Cf9qRzYh4yNqlMPL3Gdops0Gj2IyST8s1RijOK07bKYPI6eUDlUAgymtIzPYMGl3qQKEfjPIDXIrPLa7n8U/M61+NNPaEzeJ45pLFKV0K1fJUMgFbAq3LReWwsw73o29/CG/TwcmYWM5fRRxXo/QorBPLLiFlMSOllAZnCXVxgL3878lztwWNrZKktOV90dXltQsMVzvHtBG7fzRm0eUuEuX0OxN/nnXVx/ZTkj9TIa0yZlAIj6MqAEV1pgxsEvzKpwW+BzYGdCT1JKwff3QrBvnW0XVlljf8c0z+QJ2vCZHn6djaPZ0ff8LjrJpBdpFfvqX2cCxwg7nHmP3wST6SxE/EhsUrFl/dfFSteM+PjyQ9+u+3yJAFBuE0IlGcKAdF2BZwga576PEqC1KuSWKPbTcIL+EtcBgL7yYCoqKNF+o4yXoUgLlUnFmsHyM5UULZxDn6hROUxZkuqzxTA4B3XN+V3/LGTtC/O9c0rwPT8kCg/sBskbRNrGmLIVvzhkuAJ7+d5RDs62R6eN/APkiujMldSxP749xeL9C9IfpbZuWH61UzozVupsHCBNPHA49lUF2VRo15q53xVajQs/l1MCYkAkafBLbbrIgsG5y8a7SQ6Lm51PX85a3jOaFQGvifzODwSxkXjshHFYPjgVbph5Nv+sHtWi7prUtjTceamwoZlsn4olvttn4a8mpXzLmtVn2vYNA7RwMGimumzX4RUbnpDZuFiFKNPrZlI8uZr5V55En6doZqGakYT0AatGd51sxVsqD9sTmgSeds/QVJDq7nCAPFiltmDh/F8XoCCT1aHGnUNNwtuzN40fNdkbHuOVfP4VOmrBahVfz9K/nwdW4PyCgkDGsD+S1BnO7HvXatUFJXa81R/qAAdGbVZ/Q8S69DNVPDXm1CMRRqUf/SnLs0ISBYI3nnV5MHcPYDqwjVWGj7Bt14/TP5JnEPDy1WAySNGdTW6PI2CcExONaojVdwXAdqR4W05T1DNML0cVJZgYTN9JdH6lXoUtpWseMQXmzXO3MIL1FDtAEnRGVS63ZZN3xVWyZLP5RHd9jAKI1fYvXaxYUkVjPqvi+RI7lc7WugDX2zcciOUNXKKkvzHWZeDluORxrwuamkdUPm6VdBwjSqASLRxgsZExjFcm7ZxQI5hCjoky3Hf9GLS0G6MkeuTCocWKbXZmNiyX1893+Q7FMkX5RhRXg0n1/351eUV3P5ufgrKQzbreRFOzHJvAjP0LT/0DlU3Lcwsid2w5PsDIZBsahnedP4Awi4Dk6B/hiAHj4im5XIZjaWtgt6Ua9VIIEjcjhRthkxTo73zCPnAfvTuoyFW4cs0uEYNT98T2UabBJ66r50kRl4ZPtPiJicBO2vCa0VeWVTOofKe6jJCuKeS3N+ONTxjtjHI4ieIA68jowl8RiGLMTldYFWzq2qLQHcAezMxuD8wMRB1h5qyzGBP3t1hAMJDv15RCVl2F8VPsSk2OAjrKAaISWk/vmN6wk1nzweRLea/eZXIEcrc7xBK/CPQh50FOsOvEYq+hFhRmomcL72+AMTTp+sJ3WrHCIwYdAT7pnOzX8isjZvEfQmXwRsxCpacZqpy6ez9LoHuIYwPFnZfOYIvowCgJaxaLeS9rY+UPw8DOmrmy+BsPzikMPkecklWuF8DZPC8CgM7hgsOvJAzTBJpkzrsE+nKlvVNfjxSzyZRmVkXeUyITfN+doDaN4NMANP/WgsgdA/VHlTcc0+5xz8GJ14ICNrm8BQip7cAeVgZutrqrY1hyNyeUMz3948vgeDvPWZKeah7uly8XqBzTWbA0ylknenoX5hDsaAFIlBX7Bg5lbSqX55d9idqF/f3ysEcAJGcAo0GhscLmoJ6FcJ0GIIU32W29B218xH899mv/N4wKLGcFJtX9ow6f3rZFMsZoq/t6nZB5Kna5rb6XUshe6jS8t0IABWB+6LWRSnl6PscNntlS8m+6rfkTtVLjCLW2vWtrN5wA/jsv2RcOoPtqiX6Z1phydbcZHD1awTV0DjjGzv3Ki2aUuQSYcZGESs892Rphsf8L5meDfBJpS3tZ+Na23pELAW8mO4/Zb+9646iz13uFIGyix9NYDQNqOZ92GN0P97YnnFNHaANDP0yT3sJhvEGilnAT95tme8s+YFUtWwCf3+wBhsW07v2cIcfGSzt4b7n0i/tNK8wWI7htAjp81fnbRXqBAkZhxPqivhumoWsduZYXFRCxE2xXP+/cpdKrbz30NrA4f/x03eWYxa/63dRt8EY9MyxhFqJrj7bwxWgm3J4zwL+FTerS9L5e5V4TOTWknOcVPPZBdwWrIdw6QMGRBKjFWMu630cKDhudFvRt36fVExlppgL8bnTmo5/uksVMsQ2PKB3RFbEeiO27MAUax4q/L18S1Hp2UTiAySE8WvHlt7XM2edaOkryyjQdnl74y0auuAIr8JpdJNc/blrek9ZgO10NPsvh9NzN7XtsGv3uCbCiNI1qAFnzqQGom/NBSx10oMP4AhPjs0GAbLppxD3fBOXq8OVm2xbrV0f7b8vgdv6Lm/VoRWtsz9gjf0WQPI7bCFK+jW+l5Q/jf1us4BaAoxv/01vBs+Ckm02Vjv0uY6+Vuan7cNqYo7P/MsNbaBCq4Aul8dzwHRZ2YnvGoe/cJOapD0zvrb46hfGzXzlf3K9Ch7O66YmTSR8svn3mLARLyKK81a4i273hcFIpCpk/0V8BJb6skwV03i8ivNjKoreY8PRz0h+oCUvxTW9QJd1RCpXcx14Ps+a9FmOXMdEaFM1HIuldAY9XXMZHP06db7MIcIGIjIehqIU8VJE22py6VkuBjhBgErZr1+4aH03drZ6/W9WgbUq+rfTe/W2ow167ch8qx936zUHxhxZmMXsk+GUxbXtoEVs6siy50quiWO1QZRF3RkfHJ5rWrIgOMFsiT3LP/+aPw5qgC/fQLFTeKxQNo92Xhm9RDavdDO0GsKqyPeDUD7GhEJJZBsxhUrN9XU0GX6vcvG0DN81HC8systa/pc/bLTzOxmTBcI25GJLuaDrKp3Zi9mfaB/Jy4XiAQ2TeKL9EzbPE0z/LL9I3P33QD1PTWBedQW1I21YtBZomBfnuZ8AEkhYNVphuXFU1R8dW6B7n9MZ4HtM4gYsUfiJar/wpHi1wGpLodDAl20I5kv1oWJW+YY5/BhR8vNzuEN0w3NE0TPPahbonGPazQyDr2yrkXvXyMo1eWKZsjKkXNXLcbplk188I4ms+SCyeLfJ9ekchhldcRPCFtdbarRBk1xxszilPGVU6TDqrji1I3ABFsTTScAvIau7KieAKrFgQG5GVURISPFJk8BZymIMRQ1e94HdhiQB4syWjUV6FQExt+jmUVjHiNJAzzm1BxSOp0gUzCfq/iVQXwuy8IFwn/IyzPPhorO7iMhnzAhu95WEwrpXV4+TsGOnDQ8+cZ7dvsS5ZUGgxiMtGnqBPQ80rnnWNJGVPzvve42Cg+7DlGIF0Be9f5+EfmsL5sBs1ZJJ0M3n8HAxHjiUWsNWJ475nfAGLx/1jdOcsueIpmkV+83VsdbDAlznSl+Mk/AOCQ1cfeO6iy862agyX69AtRfFD1xArD8FgD9N0uADKvoVOxOPQoLvzvmVA58DkTWPthxfCjvW9gaJB5iSLwfU0mFMUgB8XKQr/sQYwXO/bBy5BLkLhwhWNnIS/BKT3gXXemSG/JiijAMWL35E3UxUakQZn7JC+nTnQazEWNOmePZ86HO7+vGcx7e5P7Hopzn0IbHT/ol7d4b/4F63hYzZtU5EKPdIpc76KHnZwYkNmgFn2bGL4Nyf4RqAK1OKbpHSwxbOdn16jXJrmhP3KBBVfyiJVsvjQNF+GRj93V69MBKKlZThwdQf0pMY4YEZ6x2CRY0liGK4FVZJNFi72YIaXrYNLyMf7rwjNaDctdPP2RDGSdAE768SyiMrVy7duznbHPIiMZyj4XPzyv1kyOBFW5ncmkYn54aedFHiPUUkYbTfH/VhE816QnJ0l6+GgSdxlgDGBQI5iXuZCTWVn7CmPqbSCvBqLU0r+uBh1XdCjrf5okhTToRI2UKN+sWc9XQOkScV0cMPlae5L8U7WD7viYwKyVBD253BY5XgYLyLF3E5uKnaw2sWvx6LBXqvDKJyvYK0uP3Ejts2hf0brj75r8C2cG/ALfO8k30wloWC4M7UMOKC82qm0Z90mPIk4uJuP/FZIwqL53S16Yxq812A7UbSvdYtdtlYk4BGbtQlwwCi9WuMpO8GXG/VCqEmdCr4cTy34B/ag/qEO/dEtTtVLPewlXRcGBcTQkTzAn+56L/D9hfY65f5YwUP2JsAMSrOyjd9naRAtWBUNGK42JEExDBFR+QpNTsUxarj+tlJllk+36gl+oKZGr20VFws6c6x2/mHDO9wzL2tIzqwyQlQ2Ma5Xn4mL3Fed4zw/lxPep12avu5scx9uJcxv+GJVpQ2ig71K06o9nPSl/AUToQCgXnpxWtj4vHMqy701mUVoINz8JlIZOzuyPw7l/C/+COoew2tOoXmm15Ezl9pkEM6FNcdBlEKuaOkIF8NLhqhRJqGt9n8Cg44nJ4cpPo0ErSnd/7/RUKv3VQvj4vCV6/a/E1X8kABADNgdBrKXqK+O+xib72UhhyxfppwJ3Siph/ysbLPBvHSjZQZxN2xeIz0jerS8QdJs5HgDXIQVTxzXuahp2/ThQJiPGHf5nnrU87FuaRYLo5g1d07N5BzVONQ4HhND99mXiwQ3JH4LEmgjvARYZe2Xv78AyNfcWYoyPd1A+JCnxKIFiKFOPO8fks3ewk+MepGFITmMJ/IXWj2XvzylLI+gOs6XlA1JoNoXEiMhGvwMN0nnQ6SAu3F7yJwEmhrsNeVSmjG1OIpZwkBWheX5mQBkXQFzCuna3mIQSG7h26Npfxlb4akAGcW+KNfZCFwcVppCUoKGvdCEnv1996AxoxJlI+tCqfLv0qZgSHDiWkU96Bs8pIeYCiAGQ7HDk7mC8JL7OlAa+c5HnMch5AcG1uEXSarsHELER3gpAQD1p1tbznkQ0KGXa2sN8Mh9MQCI+C9y1mtATtz94TSoJZAgVVVcTMQ9nKhM3qV8TasTmQLFycD9yrc7XXbr6JMAg9YBNWU5CH3CLRhHf+MSpp3DyoNWqwmDh1gDeVXixtgQURXxtFzqfIOTcR190o841lrrgUq6c/pc/rolYS64JBqgn2JMHC04/xWjbKIlFLvYlX4tf2duPVlyRypY1fzoCOe+46h9Vhf3Zjs3pmBt2Wej+BiabTS29Nz3VGH0GWD7sB9+Ri10cytvsSzdVvtJXRe9H5ZAdNjVvG83YWLLRRvYGpQbAyRRtJ+WMVZkBll8AOFVC02WmBMLQPCd1mwumanxuwt5zy5TybFzer7+aSfBBP7BvmUPG6wiTAMo0cmIUbKLXEwByumSMFF6388J3/SSjhReWDXXPEa1BkjQiyGUHowa5FawCxldNr7QjlcsI6TU7WlxC516RWM2hBpvZx5tJJZZB2JC89Jrs/R7pzSb1NoUJXtP30KwtfPhJaLmy34DavfXyEDnijvGJ6Dy4bpNjlMJ4e8VbwRbJLmYOqTdY7A5GQQumjWGUKfDvYUru9BVsYVTg4nSoVYR7zCNmD/WiY6qG1BlfRR99cbGwg7zVzperiRL2f5R/d8D+zAMMMeYNiB2S008aadBiury6EHgQXC/JdVVdRlqwEJO7BGVd+6Ez7ewSihesPBq8baRzhbMpJpCSqxb7wckFGloh3n3VTuqoiVsUZT2dEqwJgcMCYAAG3BKnU7uR+rF8dr9jLMj/QbGB0zJR24O6QjyJLCeEpCYgLF2K5/wO3YUR4AAIKYbMP7pd9hjRYLIHIJjoeGP1eiPtgFeIHDFh1aees1C0CiJo8bxS/+PPt+CdvlhfCK4WlH7PpwZQtvGf+Yb6d/whsEwqePiD5liA2ViQLelcWl9lpAXwjX+ChtDbfsDBi7DHE8PPDF14RnJcEdE4s8v0F3MCEX6StxSsCuejbLUtF/nzLJ4MTpW9Kx5fqZaRB3AVHP+VsnANFFymCHIh0IjpBUfXC5tQziRO01uEXSTym4/Uucvgwduy80P/86JyynlzFXy8fNZWU5NnWQWKoTQg4sYKaCiwdiHGaGEuV35OP2hdwkCWxpagIJo45iD0ukDSy8+aYAP6IKFv/HU9VRyVaXut2pioDFU2E2yXGjZVvhH5oen1nZLWxkESDX78vSdZBCVZjvb/02/VnheOtOM3K3ByTgmEFaIqjaOltl5SaLRvIphkBK0kh7krEkXSRWGf6fDH0/sR07/zvtlVBZr0CLqEAqHv5Noqm7Makzr65ivLyMkrV3/dOiChlderv1JWRiuUYVwhWqtPG9ae9WkkI3uY4hjJ3CcZK/g3zvRLf3CyzE/seAuzVV3kbL6P7mxdWeeg7l8DEL7oI7Wd5rCfyODrsxCSQrx2WLDyEmaD4s7tBQJVUrhYQmMAO/1q4Prfxq9PClqZfqI/P5/VQxYg3TlGCTfcXaQi+OtCkoGXkdR3crHpPEHXpJYU+g5+1kxr0ccAbED1K4nVJ3ekCGRwjRCTCXvl3/ysD08lFxNpxojx+drHgm75bTjE0emKcC8rjBqnNq3GEGg6D8d7O9hofumaR/k5HXpqznJbTyGQikM3DzCY9YZK85ZVg5WnoynxiuOAsJ6cxDSiaKcvYWkuHNBe0vS9Sbp1xiSzpN6rW2nVU+ndm9D4Id2Rv0hET+QwnYz+jU0sd6l4Db2gTe+V2nNM/0EdA2WD/U3wxyt/etNCxguU9sFraowiF4AW6MnEfguELSrD+xthU76zNmpsLxtONLP3DD+GA7uySYCvYhRhZeV6bDIOyZlWIvcah8aVA6o6TwWceJi5enxSVaEYa4BJQsfxczizmfoEO/H4U+Ol1Ls5ChLjm3lAWDfwK1C3hwfMSkfL0BkqtS8oJPA4YNOsWUARjgxx8l371P5fmZDG2MUZ/ZKDo3LCpdujH4WzOBiey27nxII7qxKo47s0OnG1IZhMSP8bHPwE/OhxAZ/Q2ESuz2KXNZ0qD7ACFbkbAwvhzayueeP6R6RKKG8coelNE/WfOcg0c0s5AYHjK8BOLfC42KlBBpu0Cre2QjOP19pSguACiGdhS+CmdNQgh22yKDi9BxEQuw1IAbkHp40X/M82FPzRiMleeySi9fuT2fTtqCFI1LBzzDLOH5/4Y556t5yBSUR+YNBoKMN2v6YS/P39VFV5OzWK5cR+ytgZm41/31Q0vKYDtz1xS6kGYxu0qgAIcwnEo4l3wsBNhhttE96jkub+ZxqN+ggkfZFlaTWaQh2j89osPshHeckDywRtbEuClZgXipBbqCI7DZU3KGXgvt4CF9E9NH7hDUttLsmZvPjnlf9eVfQlvXs4FNr+tiu+B++35664tMrtJaFEzndWILgZgfV9MImQH24y55PEcgn/xxcxE6Rx1S5O4YgYlZXhaJhzAeylrY8V1nvsGKSJJ5gDImGhLmGVa5MkRyChwjPr/CT/Tn+rBTpED7Hwz57y7EROK79pHjl9m/Ib11eh5s5FtZjY1lqZi/13UFTHzLg8Em6J/JgNrzYcHLeYMIzX2wVPuZXwgqpjhHAa7IvL+L8Hacc3UgGGStODzpBT4sNtnYQIJfo3jxzwWmHvwEfJnM8D8yX30tCqwRpP3/wJeUo2VFJKgzrPFP1ODUxhlFqMphP08ZM8jfILdDuM5EgDi1Whqkcvs3DuOj450a7UZcdVAaJ8RllTTTdw0HLVurGYfaxrZjVGNzsty7Ix5MdLedZlC3WF9EvVYssPLihPo9r3bXjKeZc9LywnbqirNEXVz1V5DYjWabKDX5gXcCKhNJ5b/hEtCy8K7GhOvkcJh40XNTTBM9M6O9uLXq6hWKQUPn1QdTKX44xFh0sQxuWtzHwhb2i9DRooJTZib4XyO0xf9SJYpDVpq5+wrqGj9u1VFbeqyTayA9B6j4o/QHhqHo+XzdtU96vfnz+628SeuZY18WQfReiSLlrqTJ6A1YXXHLmgMdUX8XnzUWoXV6OCI9uds/bCw5VNp/BI99I4eEEH1mTwKkgDuRBlQc92l+mY03yqa4p4U8Fe+bgla6BwL6lTGbfuaWBurABWsVhK8J6k+G4gp1VRbKP7MfDS1eFvzkuvYxRnBf1BfofeOQW2ljJK+EowgK6oYqemLqmSY12m9yRqMpNpQs6IbTzwoOGurU5qCIHcN8AXJkV7lNwwO0AufmpLwyXqLy8cpvaDkUNnjAAb4Act0RQXW7BfQ/anc6J7easH/ODtO5jMMB04U5LaxogX0Y+0PsEkMTKgJrcPLBTwVDSg+QKlUuPzOtXoNcyOx8cgyzdualOy8v5Owo9VEboVVEYdmxCjXnmEI8YAAZKUNl+sveiEu8D6nKctXgjLLVnGrlNdLuhioBCEyzqQvxehihynpGf1CBlpVkSI9lytht33y67T40oYUTKIWwuWTZodSkp4ldpIxZyJyocpBuQ6UcCD0Xcpo2Nylgltez4vHpfkaq+oR/GSzzln6J0BpktcaP5SXx5ty2VMJXpfASpcCiE1HcEFLsJku5npIcFj68SIEK4DzHh4mcRwC3D0Vtamp5wJBWiPg4kc7tX6WlylD/SUmzxPwJTqI9c+JvPTyr0IgmAgr9TLFDVxUREudBC8CdeVk6j+diOgvjjrZtcn1/8tAuCQy0q+0me05Fhg/G/M7efcDHhN29s2fF5tTw3oPubis5MTfTcbXhx0zFvPIxhwrzgLugRNZ74gYQUC3MZiV9NwBm4GliKkPTEeGb3Xm2CAk0LlaFbTTqMqZ5vvllh08tybsfRd9dY9j3LiThPv9OYZIX28MwCrgk5VnAAQoukWB+7yVw2wXQFupGO0xwDAbNrNznXTqz2aR/Jiwi7DodSyT8frVh297kAegQ0jGtIsoTbXjSYforRaLesiASVlgq9wjcGp0DQ26XJuTS2EWDTX32b7WKnf+PXIVBIOeIMagzlQYRI3P0i1A8edySsNNTNJdh912uhz4uYxwsrjRTpY67Xbx+xHE6SFShu4l9EuE8olEBXMdm7r6MHwYFGMLfPLl/+qluN+wgMluU1IB/JF+uLcWox05ITnTYSeigmO18PPQbKOzExW/bFxxxS01Ee9UkNZb6o2Ot8yXIQw+URUdSRaIbWeGAX/oKJ02OczaHtEPCs96kBAMWGahoMVIaWp3yq+HZVNbreySlCuFlZvOpkcwYe0fyyDzdo2S4dPDs1eJBUlF8KeoKpZfLiR8uwRt45VfBFxQZ2Ob58vDd3xU54pQxs5maaC+qBvv1A+9xsvRFoolVYoqHrwg0UAqABpR5VsRotoY+mSn6pnCEbiJrLGCF9f8/5NOwOKXfEWjIk8ocDaUF5xfQ0SnIEbqr9bV3YhTfEur1QZfqjzv8A9gkPisqq/FbSHHKJWMHFwkR4h00h+yUr7GJrXKYV4P10ZDqOeaKM4fOyDtHkZKyg7YRenUWjl2dYNEwetePBbO81uDWpzTyu/r+pB2ExW66AefcvapEeXcdd3hgnZJ575/Vm0LLK4tZe13DUsSs41oQOpW95dLtR0v+1aTBugJVkdc7TzZf0q5bIWhWtaftJaXX/A0Jj8GTRI+0DilKitrUH9DU21V4iof7ayQUKRCEAtsK4QKbwU5Q5qYZIx1mJDN+TyobZEbduRsjABadLJKM3lxU2mx08oAQyx6hj8GD6FlzDdQN8/l4bGrPMabsAx7nIiYT9qw5+sC6uYg20xWL2UMDtD2kgtufc9InXzJ9YtRjqSPiZqkB5Z2NL5jGygUoxSucpAZ2fF2tEU4H8w91HPnTCJDqXwf4oY5i6A1o7QjpnebnOUyC6xeifN19tCRuW0FzTfhk22DQ9brWnd86h3F7eGil8wgSRs6ac+3Xh5TK/LGb5kAAaF3CgZQlFk6iwyR4OSoQo+ECU+lAwG5VDFvbgXU8WuNQMJbrT85ZHeHLNOJF9sQtUQ1rnZHc757/Y1NHrmOeWuATDOoFkk7swdr+cW4Y3dbqpvfiXxjAL//EmdEyMLk5NOSgfo15zaEqAlzO2Hh0wzmlJNNgxlOkW6bVAIgpF8WmmMacLWzx+gyeKEXO0nJUqVfHy1Zu/uH+PjPilT7epx+Z3R6zcbD+SV57THfkuaGBjjvVrlvFeLrTVMkp3hkeO/Q7hqaENHa+ZuQqU5LplaqHjAlpreH8NhC80puVYr8opkU2Gu846QsHULajuJPWq5aFfNIBWgSkEXRmQJ7zWUbWrw6tObwedhI75JhSn5mt8jIkVdoTDJdLfPoTJofqjyofkKjMFwSNBn1K2LeX3reHyOU7KXhT4ULilE09ShtOkjvfc7QJUC9WHotDxQq/cs+7tNJvINsXrkY/kG9p+KbLmdgSyw9YaK23dRHK7wypqtoUmIrFRTF+q7xKTl3cxRPvpoxAKJ4p654EEPiKPU14FifVBT4C8xIT9SVY0GaBHqcgza5BdZ1GWvAf+ZYuRHdoWhwZbAqUHAjmckQAJiEDuFucrNazVCzsHk+QmShO/+woQ0YBPttELGAlvYb8w2mPgFha34ilZ9Vx6G3C/zZTUtNVxeESDeva/eph3s3VzNyXp+xKFaH3iiWiR1qwywJwiG7aAqHHowuu5F2+4GkK7eJHw+o2vSlfSdwgvbmxIcCBfCL/jROrg5cfLYGqqD8vxvLnRyKQRLoHEIxD/4DgQI0T1NumYRyr/ol3hgfjNdmzjbtjSfeXxfdcVuvonT6WPLsNYGUw6AxtgUCUkdqt4LfD72zcdVBAERcvzgDIbVcIg8vZEPBbi8IEWwZ58er3gi4D/ipBJ8kQMlilviYyl8OUpmKW8wHIqNy4w6QOknSrTJvvgkxp/bHsZJrrL/cySxvvzdG5ySY+4X9clTf3Qx1buCp/PmT4Z0M5ISJIhatsnHNPgJTzpKlLHedh/eA2V+fW/zTfHAJBMyhgX8uFEVm9aYAzoj00jqtMLf7P4gnTnyJdQRN7dsztuXE9Z2aAwOVRYsAlweQ8MRawLCxmXirkZfnUnHmoTXz9up+57RR04PO71oLi4n9juWbDVmktcHjB+GHSBfHSNLkS1UAIJpz1T9lYZ9k9p+KVmC0y77MiT+iN+idxzjzKE7jNmZkSgVBqoblvdsZy4+cyYvUM8SzNOXAYyO42K9doBhVQ6Wbkkji+f1Ec5QIAwiPjMQhCuRcYzLREYtivAtLPWVG4vgRZUI79FhD7ZizJNzaajW786FWbgmvRufz0m1jdCACXkBspyjlF57eLa7IkRKHUARICKn9LuDDQwu1pOwNZDI3c9KhoDBYSTK5N9Su8FXaA4veZD4ws8zE2VXKNrY/MwUZC9DkpkeNRl7vA2I6JAMx71nD37a+jpk3zdfcIEByxYB4a/3/F3GoQgiOFpSeT0kK6aLLoSYfqRVDE5VKNgg7VTW70laLN/97XNc+AVj2uDz2fTdc87hgfmA4e4gAKFblInDMHyYcQUD+U8uNlaas9L1s+PknrUd4jCuem+YV/cLKI6JiT42lJcSiPrrUHJEW5vwoKbbHF7DleH67P9mKhux1hOcFdIWhnVbtYa2qmP0PpFcxK/bw2vvV9076+9iXUQSXhPej3cZGGMPAddzS4/EFnPFxBLmqDYx+bgM+dKkfcidPU05p31/iNrKkKxo2yHHIkUdvLgpyUwtMvZYRQF+YlTt5YNo+q7lnW4qtr86+A9xhlHqlrEcdULTP3tq8JrwyfvzUiJZq7OHChDjsn/FC+a9VXaXZzlgx/Eime4KRyO5VJf8xfn40QE0wUXde7Ivsl/jLE1iMbB7uP4fEya81x5LV5uvzPq3Fufoj1DAMWfMsuHFYZhH+X/KdqsD1WTxsS8OaqeG6TKNtWSeDSTU1jPtdPuPiPPdE/BSCNxJc8AvCkN/ENjMm1aNESCnOdzs2373RXpng44hD8YUk7hn89bcBZWN82ahRT3t45ElAKC462qeRZxq4rbxzVfQu+gZHiX462WRwRhnQPiBANrGXURbsZkSik06cd2BbMAICfAVrFOZ9oobxdR75gTOSl/95ldEQxKQYzyQiDdQYflxiQl6PqlWY4CR3C0KD6yAw2Af6WAa3p4zaH1aFpimMMghKMo7ZlY3fTs/nYqrrx0hgJYcCI5DAxPK91JfXHTo/VkvWgG7RtOqRNRqwi9v2r8gj563EQV75AiCYjjToD50HuOMNri6A7EqZTdHvZKwVTmknmkjytPESyNIKUnRv4rLgrtvv6YzGcfqWW/x79sLBc6o1Po3Qp1PaSiC28k8E5mstCtc1LqG1/ItRhtGgJnyd4BH6CN8jRTQO25AUlq8s3/RUsQqQMZCBFFARs4vtUMKBekK/rrI8ja8fTPTR2HWFdBF9vvNiTLBYD0WTru4qnNE8sBu5v+KN+5f1Zki1fWhNyqCcB9NGRNJi02FrGtRMohekvqt3wJAF25eYbZduAG88P8/+IvMJmMHoj60/6gnKbzrojmJEkRUlfpNpuBxCFFl1D9VU/SlWxgRaCFi8jCrXxQzH5mQAFa/Pretc9pD/KsX/Mwosi0slZckheFcO1pNOZuOFl4dUyqXufPnKmV/sT2gDK6dlPng5Ia8ZTfgnEzGnKWL04H293amkBAnoCIsp5SK89CrDujj3tiWZQDBWzgbTi8xu+izE0lgvqrdb7ZO+gdNCoHcgtJ9HZzt621dJ0jPQsJsZPJakq2AGoy1PHOji5vBJc/nzuznT1We9RklL5rlLhutG7peWSWwU21JhzFqz5XIpPSPeDKQyj5fxMkKsuHwLeCnmmA5aPeqfwyzocaRyuD2pRab2CqJnM/DJO2j1eKBzunVS0uZpjcPlSR3k+W6vnG5jAFM9m1B9t37NnoE2iF7rbWPjy+7DbWy3Lbnf7u1t/xu5xlcs9sWlmkDF4jph0JuGYD2PmwQzvg8xjcOel7t4XkEIQIeMO2SCPLb2n+xCPWtOk7Qs43689GcLd7hg8Vd6yFeSipyOr6NaXe8RnONZh75oAHTYWMvjm1gOf+xn4xf2aoXr9dTC1iOa+iUlmw8IAzUZ8njdnzOmDCeN1oGqxUougbgFzK3/F55pHOfCChlLN+6tlNdJ2WxyOFCv+9yt5p8X2weVRqjcJLQd05Ah8LKkWbRh2UKuaLtW2uNzOiwlrrhxxOTMAKKV0B33OaHRpLoClNsFpl90RiHGLEnmp8UMfwNY8PkbJYZzn8k/TZIbFutnHMFeHi2Z9qul3revRVtjgudpDvYLBM4nDM95WPRV74atnPyJbIxr6Z724xRu+Ok6re/ST2qj+oTuX2GcU8d5ZWsA6r3ebnNG9G2AYKH8jVCNJpBrrTo0U7katN1hBfOaeRv+MoJqk7GDGM3MfNV1Ep77TZmBuRsh3yPEBSvX6IfD6/8/4AlHwpXns1NoSypHB9fQcG3+sfWJbmz9DN3fjbQx3BQKrGbU1zWzkJUOjIUt0M31ikZLPpT1fgECpBjOZS5SIGi45OIBgs6dbJEnBs0VZ8DWVa4Tc+eNyaSdjM0UpikwyPO4QS9kXSeGXhs9BDpWu+MHyNmFxC2esqqPSHNISpzXIkiSBv+Qnwwd/Lds3cYAXW+wMv1CWxW3n+s9t/urmApePkFdVZJ7z8jfKoPqFGoniVqH4FsU60OoUWIjQPj3FyWNgINcOEsDnRIVoVch/suwU1eE9jkS8Vzf8/3E2vd7jIL/ssv3Dx7pG33TnVeVefHaAOcIrD4jOrwPZQ60CXYIo0bOuUvVJjHns5xiqbLYawsgANUHZ4TTrAFtAYDfhn4c3R0YQoIJmXUlUXWGRrFqhQxsvG0VCijbhZsaCRKGzTcXn/2/6mgZuKPlkwWCWbsEuNpSOAgRH82k8BMXBrEwMP6R5I9YoU9MAYRdJo907Pv8nCsNluTJ4kRhnm4ciBSeZ8EgiOmW5FDreZVS26Lk7d05JxLv3w8hJR7Il7VYQprR7XjxaLXswxKsEgIUi5RbNN3RE9Je29h0qWr3hqTfOng7qMQ0aI1qFt8TSkXUfCqB9T2+vRxoBIJh7RCaf0XuuOcrzEe8GLLJIUsCbIsyEybHEaNwSXq4QMxLPRw4z/OEBSqyxwzyuEe3jHnQK2HxgKU2xd5oCKr2UqBgOdUW/AkR4xv0ceuYAq1NZE8LOh3/vC6ViX27kDaOcyNsnx43kTDRDBhESY74wcB7GypzaqO/9FIAv89KZS7+dFGqc223hyPKx4hqeUoaBu9Nr8YjEKAzvMvAVWGnfYR9K2yYfvG7TLZdoUr/BlKwtPxE6KH34VpC2r9S6mYVs8Srqbjv3GE4Lw2g9xnFCVDCLxjzx34Hlw1V4Amig4AFTzOp+0xpdBczdntP81sMZ8W4yFgFpGx8AO235mUfn+rRXKqnaPSD829h+5dyFvLkIu2ucUrsV+VKO3FPk1U3xaBFV+0DaWry/8NTb28Vk6MpI4g+zIxfwmvFLDO5EuCWMKHavKL/U8B0cvP1qaFuenPzPsGd20YDEmzGm0Nj4R9reyFK1QSahrKW6RmwMW47cc7rIWX1HL2X9Abu7jVr98Yk6px0gqlsjO/dqGcgIRfR/+IaVsNymaiVghfiC1vpAC8dWGndqZpFiQo4nY4EXj5IbpTQXZKAKuXM44M3LMODpVDDDWAnRCC0tqXQqHaWY1H+2NTknW/R23cZ1eCGPUp1+Xch47i6k8RNmngmPtSPGCbaAIYFRH3ue8RmDjhWOXGwxCzmhhytCZeG+1OttLI1VRhjw7rCgG+RNwbN82NXFSosnq7BWpDt6+P8QwzwDeZFO2m3fWsJUu/M+kBRBXmGcHpu6C8sqRDUOsKJyHOJzivTQis2BNj09fzYyWpzES7lBDBoTJCbHnXnclIVJQ/+gZZdTqShfXCiA6jwIiTcRM9fHbhcUEEyGn0MQwgDW3DcfTmtR5H56wv0ZQo0/qsFwbQq/G6MAyKoHu6V/WCdz4jhds/MoqVgMb5BdFelmmdECOLskNo+/WOKDYK5Ur2A4asACFZJfe1x7g01On1lTGQ4Glmvv+T3m8M67m0jQOOwKD7Hw7zDv+1+LakrWE7WdLYU3OB6NuKq7WPUxmFQ63fl2ZivjhcxSX+jAmZsehWLBP5QSl98fuRP7uCIf35vFUSJWEAo2S6MlQVm5NdKWFZ9eziDR2pwRNLG/FGvZe3WBksGsKGjCFvHhsNjcXt+li3LLXqFjnRy0oubHrC9Y3o9yMnbInJsoe7+oXf38H1wGrKYBIM00JL7r/mmIZXXRiu05sGKQqTpRt2LoxG/dyMDp1WqMnQvhe2J9QoR24rjzeNCL8TOY560Y13+jonBNHHEJJFRoOaImVMBzA0cCczmpKmnpktVzDw6lvm0IAM89ACc1V/X0ucjWl5zJZ1x3twnvkHmIQBrkAEly1fjjbaWV1XimbQunpHejwVD/cg3X0+0CTQ+o9Opsq2hXzgjv6WOjirn+NjFeuzFwOiSGP3Tdc+Ca6pUG7DQTApCWdpvUcjYZpYRXSoOhcAbBZmHAIq0JudGtIjdrawdMWZkj6qoRfpYKqTXb6h7xbRas1Znskb9cRYK8W1Oq31ARCHRxUePbLIfeLCtDCp7sq2JmVgZy2u36b4aK2Pg4A3CxkogmOLkyZ0WtIGpwLyVNQb79k2xkamLlMGQrJk/Yuvp/0XLKbQjzTR7Yhz4YqiBnYT8NgfMihOGwUL2BdmxTWs1q1RPmrnnjDRMZ2w2oqKt8ghI/FNwN0SgwNllehOVB+lcbVen2c17aA8HP2HcaqxpscQ4erOrNlJWuNKbHLuIA4VOsV8MMIaClgAeg2vrVK8Mc5EDT/c0xu3VVmGTIrSbP6Zng5mOC2MTGtUTRLkn0PbMUrLz8RKqXwKkTSBTMcYSTu2twLLtLVtEkJzTAkN2E0yJfyq3UKA55gWZ2UFNg54EAHFTzHhjVrxK3PjM1XmQUsn5Or12yJRVQXPmwAJuRly65nm0uCSxUhCbfXEk0ZGmogOD7+iqoYXUXS7B3gbe5EHd2xixj8BUJeAn8vP4pCIHfqKC08WeLA23R3Pq4l1u0BK4NrPiunPy4xAK4bDxjT3q9ZG0ujth+uH1mZDzjnD/j4nJImjWIiRpYnEUdU/9FOwAP0AIPeZNkaoa9bBnQ4Jzs92SXruxPvyz11U2WOIh2p+lJvKA3VAWhZIlDB5vRztzGLJTA8dNcq09nWRm6t1u1EnGAqK2GapCxwCdkOrJbLtDkT7Ti94EGZ6+3PkO0qLbViqm2Hju0kclaAzE2IBD2E9JwM84pSfZMku1qTZxVm+OImHJBOxDqaydU7RganAp0Nb9A9XbZdV1z895fEDGEcXoJ2gsGur0PosWB7ji+H17ildkqUDWuwktABUp4+AY23owyVtA1b533q/StKjNH8+LVkfZkjz76QU6LIjoOhaIYVN1Y9x8PYcIcSJ/thHQcvA/iPkhi4jkQQSn2H8ICWtBNHqSPxGssOVD5PKCEBasX1du7v29bGVwPBZmMkjewWd9ip8X4XmviXRxC3Ae7NTBniphrBPcXz7dRE+3kjMAjXNuoRQPSvPi4PjFMUz+LvYbKIpK3fbydZg/8HQ65edtl066aqAy7kN3wwpVbCQE7cs82rfITBnqTLm0Su8xoNzRSOauFYCzt9PPeEUUqE65gP8h4WDhHRc5RomSSdyrD1aGKzVNACFWQETNneGnNg5vRedeU00fhCXVH6I4mlc9RRiQjWIvuLECg7R5eAmA0iaTESr7HuFc3WRnH8clEw57SVMpWBX5ZRWGDMFhQ/Y/TJwnY8C3u90l1bzZslUVqCl3sesKPtxZ8NyKJ7dn5WZLFVx0yPqWETQvoLtK+d3mRKd6qKgM+n57djXRXcLoqRtE8bjYUNs16Xhb2Q/HKYjqT5bUFiz7ZJgo2Dadyw9cHak2B/2uXhE+uzXhIc/JxLjawTal72dSdrxoUGA8wevsuNF2PetxuZxurCb+rvy6RItvZTcJwkNBvx/q1q2DNpOl/55qhe6xnwGUuDc8KhYy6SYrm0hfpx4zrzVhwm+gpUOo11mlynJI+l0a0TD5lu9xfP1Es/fWapiksea6uEU1I0UvgKZtAj6q2WcXGpbPFtTAdcx1Q/gCCVgyTnMAMi2KybB7XSUsGXEsIUTBk7ecnbjJU3hCcUovdeCdb+rqOS1/aE1nI7qkyqP3NT/XIsjeAATWzASTwkgh4AWc2W0P8a19ES+AePdzN+ffncHZBbhKY8UAyQLRuobUMcBaKN5MSDGvMbh/BITy/qXdxNWwCme2VxhUNXfoF22fFei5qrWXR0QBOiqlNxRKopukt9ve9PJD/McwxCn/MFuC/n0bXac4WM0SeXlZPpEaNPEjamFPHHyP/A/duGUktDqf2wuPacSHJaBWZKP6RrMacHZGgT2GxtsHweRrDYloL29J5cCBLE5yYcMLfY8iUHZWjeuV9FXLCsxYP1HVYWs8Li3O40AR+tVpRD755+dOrmj+rvjXw/7Wzt4LRQ7Dxxx27AMtfJzdVD/twcysnw252DxiX+Yqijf7duummcnpNt7igQVdMaywuyqlYTi8Z+nJ+tyCnA39AtDMzlmPCteoSsVdfxbIgGUZpGSWpQSsxBJqcM6xeIdFhDqj6fnyVpfroHagjRVqcJWWoBtHq1ZP1H6TJ+98XYpGDvWFwUY8wjuz6w/qPJxqAmFQ6u5FXXrq0ql7JRLJ7BWGXf6MA/yeJjdegDb06cL10tQWM/5glgbQGhGGXLZmJw26xxdyPYF63tugFwR9qdQ9dKWzHYKSse6okTe21z9a3/F8J/mpzc1ZKEgTk8b7Dbg1e86oeKHHD6dELEefpJbpyb60kz+eQov4csl+3m2FGKSjCu9hUkLl3rZDb8J9KBQqc98qYD66ouSKTTr/kxz5ORsO7Fxe444P/cO8RpNoLTufX3k8UWTjWhY2RKyFjk+CJSGFm9VOS7/5UeJfoKtx28Uc+5ysK0fc0r4o761zgYACQhy7ttn9ZE6TOFTtAj9cM0HtuakZ7ePyjSCwQnZVFYvV0KhZW1NP44LYwfAW0crsK33YG1Bwz2Ttf02AmcNGr9IM4E67yuYePvGcLgfAx6PQjlxPurMrhEfWD/K4n4xpQP7V7vKduWaYTrN4om2sl/Mh2zr8hEMINhFB8oUVtd58H3tuDJSFbpEE9znV2TfWiCjgpqdn6kEw4XALUwDDu/LR+MqsmtL6eifNQWvdDu9x+P7kwqZZktlPXDfa/YK2F7VLiY5IQ+C7EzFOn73mxD/8cyD6YToBuwb79cje4CrFK0tunHmjzG1BHq5s1a9T51fnkmFIkCgJgxJ6HVSVaASsTRkB28zCyC206uFRdKo6hHPwxz/7TtDHctwzuuL/BLlm+YZto5YtTeYe02r8u8sfFJnL0iUMjBE/f0ae1d6J8U+iX2WidlprfRWxXWAlXRRTl6hLcuduck8ZMarYH6Bpj0RLVp7Wpr/yVzv82shuw8sCg7Ol9aOjLyNOvdZBsyBI75X0jyb9y3o6VqfPBsBpszf1G7g3jy01J+edwa952GSEKSKaWEn+eX9GwbsTsuGiFR1l2KxMlvZkiV88mkLWi2kd4EBsnKnhK0Op1ga0lqCH4Yz+Mi0ocA+x8J9itCNjjg2sr5upwcxcI5Ct0YPrtL3hjVcYRqkXtWZykeVbQQs7RbzxCf71wkQkcrtcnuvCw38NKJEMO7arjOKIUG/1SjSeLg6020AccP0wUHWFaCtuZXcUi5tWKWXdGfRtRQ/wjWplIqohA2di9wltmKM8i5S7dcHhg9b1OdnQ/TKRQKQWJP2xs6BhmSP81HlLQ4jgZK12sOCbBShbqPGnJ7bmwGTsRQ28KyEpJXsZqXGlzViflf00w/EMh9ySD811oiByVEQ/IJxGrOY0LY8Rw/SFAqzdi2OCr9SZzGYeLXQlQ8OLKlyibmcCCVlfsq+NVsP8H23xyaB/Ww7r7AnBCfOsVwVu1yRGv2Xffx+1foU8KfpnVJIqFFdS9TLSXO9HvqpLNNqo6WNEBDwGbyEra459X+FRZ7E7/FignjU/MtRvjdqePsjAD+KDG7O+d9n+2D2ioZPTpLLB/n6L4l01zOU4Z+Cn7MIxDVcyu879U9RnXdRliatQIf1q0jlchKq269nQdyeswAnkgZLCvOMo7AyjF3dIxazYtQxaxEI4PrxTFWGksLViN8vUbYhDJLTcCjLD38MS4pxkg8hmvX5mpv9BaldbaRdBn46udqv9tOTjVtKojh+0osdnIeyGK7YKr9xk3467NeuIz+raYFU/T1tIC90cOTBFXHsdRmjYM0nPyGwxlS/fot7B9B2auUgEm68NznZfjzM3bhK5jMhdYSheqEcyOKaljhk3Tsf5pAAJrvqFoGf4JAmUN69Bksva1DMQGCPUbo1FY5I9rgBEyMBfe2k1jYpaABszymffObWXWj1NPOqJm6i3rX40Pie04Q1DH+iyw3cy1zkp+fYscnvrosROhOg3valVF/uifz92p1buBr/DGWcNinm2paVo2gv+BxvZXQ4Hnu6xvADSOo+Y2cTUThS3zmuikBPADYSWD74qEmhdu2qLki5qbi/0ABMKiZobfOmjx0uGxfL4im2QTW5nuZDq/a4yHEVbm6Z8aPq8vq55c+jJE+9WVMeIfoPOv8nvQrPi9HBHh8oJvazjp5qV0gOGj2VK+FUT+seZbm6wft1jAWm5/K1YjiG9RpLbtgGNRDPqSPV7DJLZ33rwtvyP4qJehDBU7X633eR9FK0zKsdPLXzLAW4QMewY0Wgl2WQsN5gwtMz7oUUixJs+cIp2Wuk91aQvAgYrnspOZF/d7dAThAaK4gH13+oYpzL+9/ZO9CSy6Z2rEVEAPK9S2SQj5Mh0g2B/BTk6Vjo7+/97coeEh381Ez3jAYMkE+oKsOsBkPeFIhrqazCIJ4f1tpdA4KZgrEkBFQTbHrCRBef4DxoWtsvBGiHbBcVOqXHtYny2tboBA4zrRIhnRZGMLIF8uWqpFsuY1QtjC93jn3oVSFUdrU6yR8nzLdU0wBrHwHxHHzV9AV4BMMhfd2XCTde28RuHsv52riOxfnPKYQ4cxYBJ0id7RlMjCmJ90EqzTvlcWTsCpeiFYXVA1zJc6orYv9zTJPYQvJ9qvujNrWuMDLYNppcg/wUYPmHMqRmArfmnGa41LaZgC1gjhdOzaxwr4ajeeSRktI21LU8QfSm1wzCv7BvmnCI4oqE/RyQgmPcr1GzhQtjJafkI6p+BWiDWocXSf+jDPAxik0Okaytr8/hy1CYuWTQZ9sPuJYwNEmcCkj5CoTmINLAXczIEWWxQw8AxxSH0+t9d9YvW0rB+9GMJN5ho1OdsmQdFKbQll3EV/Md7O+9R/YDfhxAdFy1e0H1vvcKmtasrhbSmDJS5tF/rQfztOfdCtjWE5GphS7yqtqfmI5/KUfyXIxK5jiO5XiXG1iw76it1A4ghnWlZF943vzJ/It4Cb2P1h0rS25lb9p4am+yvh9rFsmw9VIWRr0iP/Md67TyFQNxMOsg6CFUVcCa8k7gw63AU4YhD4/3VRmCX7LfrvnWQk4hncuHdgU4DfvkVSiWSkufKcEL0JoDDjc7K/5aj1rL1DgpLDNAYjVQOVhLv89QHlzia8h7zDbRv/ti9voYQAHKjn/1okxx7unShEuhWzreqUVyL05+R8Sxlo3suG1xu8fqqIzDW8wMK7CjAUG+5BsmL2OH4JB5twfwsgh2RImjlOnUqhDnhET7joEr82OA6vYa9fnWekOoDq+HGq4Gr3ELnRHzfMwrZUxPT46uDCi2fPCgBzSbYvaqdpvgmSkXe3if4E/yspFt2fkfENxyTUaIgfFTqC+32SIZu8Ke0vnOJXbOqGzcdPkOAMXXQw8P84aTy7KxDJQcvRMwhNy2vaUGMk4WHlnzrqrNHKUNpRGHbLwtQXLJvrJSy6zxDm7s/PRndAn+xgOXACiKFoMJSJ7oinhjjtSwLXFJ2f/Ppl7QhHeGf3wOgPw3XoMyosGcvCFA39pRQuBU21LyZVmb2WGRfZf9CxlPDpLm94GdJLWMNws9zh+LpNVAJR0GtLibvEeOFLtgxLFnSF4EpwjXbc+shxGOd1O3bW8nQYeQ0Cf/kMqWa3OJrIm0j3+fX19/OJgCqBM5sLqYe7uN1Bisksa06agMHV5QejcnxgUfkSmBpn6j1IYAw3GznyGOxZlh5XgIsljJiP1kpFkgGf8pycwQ9fbxD1T6QdxnjGL/+jdHEeyTVqPXRVKqlaxvJ2+ShVUh4BxTvQD3UryZpOeZiOG4805RtQ/ChPGsdJxkSnTqgvZekmVNM0cog/fzpm11CEkgkp/Ubp/TfHaO0F1PVjuDUqJewV+3IDhMshZ6CRx2Swbfdf5Dy95f0rAQ7B6JIf6NZPYjY6EZ3dBT69bVL3Z08Dk/Djiuo2W9mRvWWzbC+CVA4C5EG+alFtOpgIcDIPN+pQI53diTRpjfKkXi/hu3jgtMv3rckwLCgoyBWCnzgM92oFxefB1DkAECLs7Sw7bHVZ9T6kB7OPg3yCybOzD+WAk8ehMlrt4T6Yzuqo0WejkX4FzAor8ztI7f52E3dr6t/aFNd5CYj9MNfkfxJjTDZYHKoozJbwVBMrAeStS9TdCLVyH0aCBzbXdr8MCu6Vd/GbmS6HPnYbNHyfoNVEGCgWeyk+2XgYUy+H6s4dWX4KGsPueOr//JM+f71CFO/IhwumNY5+KK1dnUEdCA4hIse2lcfS+1eigZ+1rpsalfdNKa2k0aSH+qPgcrTepUMqi0gj2MDhlZ/rnE5uBNWgoeOOxtvQKFlfNUHawtEC9FNOrstvTIXXYDUDYtvO0zr/yGWzXTmNbbBslQLH0w9rK+BD46a5/uHXkEy8og3UR0h6jszX9tH3XSLcyB6HIYmNe0SETQfJdrCITcvQ6qN0ARk76ORbEBDLIwMl0k6luRLGRbAmHb+e5vhwuB1vtLXVLK6dr7M5Vn5ZJU07D4GITpsxryp53lvhMJonvjOwsfzgk7Ck3s1ftdPireLnOiPK7e/YibEYe/7KMH/yYZqbRcAEWduUU4hCog4yRmH5AHuuSBD9dy6dbXkl6TXFGwj6msdastdPpZddTyJK6IrLfGb69VqlBNrIIwZ21VHk48XGne7sAFHOd/n8BTiS9F8S7f7inJdPZjW1yxUa2QdLGgiJqkg9guLd5EvkcjFvAbd4dVfEPYe6io4SUlyz7ichq/+xyQ9ZZ0qsaw6MHgeSQhrxM82ESLcXp6Ec69dXfgjh1z+xolbRbTLvsa0irdZwokMTTFgClVI0N7+rwEuryIV+4HXgWw5IoksmpGlqZv235fSVjyNonLiTahvGrcR942EzWPZqrdE7imsxEU4rWuOB2Ln0BPtVJnWOpWe7QPhhxn2OhrQ/Sf7RNT7lLb9VMy9il7Id9xQvjTMctaGiph/Fb9nsTJW/A4YpE3lww6V2e20bzmXiq3PzcVQmDABOphfAFzb5xuzBgrUQNta91g9uo9+6NtdYNpuHDa/cwm3xh6/VADmgS28atMWNUrPyq2tTlPG97GLVm+q+k3XyNDCc/f/n+D3CnaR5pQIdfmKstTpB261UaL2tBhjCIGr6t2ztHLkTDNSpys00RrZgigR2Jl4OQSsEsNKCyXbMVrfuV5XarVWoHTsd3rT4OdhMak/mjQKSR7smJHGytL+wXA7aELVvei5oQM58QIBj9cMrhwFqRhAz3VQBWSR7RnEg2QfvIquS09P2GDyEDO6tY3bNyQ1n7MubBPHZkT2YhtV75ZHIbsHNA99GbSw/w1v1c7H6wimCUWpViDDWq/xrvh3f4Qe6msWRFL4ISIlBz4TihEyKvHdJoXhMmU3p9S/gjO9YgT4ZcQsjtMcuqKr4YKVwGRsN8t1qIYiUvFP7zgTAtip40rbgXqcdpZYkBQEUl37GT3bcz6RW/2LV1bO5zJ2U6VAbFCD1Vh5ji7mWeHzha1Fj4Nn7Ga5Hy6t55kMW5oxqCCEqVS/zbFomdoU0/7VaGW7cbp+hwleRMLf8BceXlCBTzzMT6R0z/gzPZuowtIl6WBXAuD7ESKA3g0Gn0w0DLoXDdwPvqkQmDhVycliJAtUQzoHPEnVRft668BMptd+rMF0lYYA2+KfuSS+MgjTwZHNtz184faA2TvkFnK1D3Yz/sZRSgyxec+rT3kNSRJXZ+6AZMdbVnaEm1X769IMCMcgwb9Y9Wq3FM9MKA8+Pkutv543xZ+XQm+yLt1QRPEUFYgzwcPz+gJusulMkW8G9pHsJwI7fCLyg7vDQC/vusDThG7u3ir6tZ6D6+0Af2rzUzaFX4ovPDKX5g0fIbNQCOpgIyB2sTtJ9ps9YvbqM3Z43fK+DDfCDowJnk5n7/bJWj7QE+NgCESeEd1n5mct42AxuJcnyD5ygsPLwC0epGGg8UemOKnQwtsDpOWUFNXsH6pgQmtuuNiwadLu/rT/zkhP3Gka/LfLtwWleW9OC2vZKMoadQLyjVOQFJQ/D3UYqWbXRtXlW/S41X8k3ENfBTGwMucI+rpe8oYcjF2y2JglwofRmaq1nK0sU7qW2INByVJsLkfEpVNBbz41+eYyG7dwIAZNU/Ra+fPWuQ3Z06wfIYxcROdLdrgDu3+BnO06u6kpzPezPJ9cSX4/RtzBqzHVO5yEmW5hdV3m9eM3b8Y7SmwLWCfe9KsqHM559RxR8chgERL3/7GmUm+K5HYurFUITYq4P9fQHVQLgw6K04t0WZDgeMINShF0jDxZdDX/IAdQR7up7SEJuzcVELWYTghx9YS+wzSmth5HUpceq34qVNr3dfUeFECU2eetzssUso38an4mc8BU2NjNGOMNIPVOGbaoZedzpISFlPPNtsUwmgxrxfxdRGk0lLOvdkan06XRjq5vC4PASyAkC2mN+Typ28U0v6eRuHyxS1zVvjRGNaSRXKKxuIZaBT6MlYPzgEkuVHzjG0zgewSeP6p0ADbSWmHUdcnrIY9JdPg80NM6sgCTRXnK3HH8JhTPSHg4cgKbitdFbUrYBBbbnlVk3bwhkxxV8z3ZUBweiVgPmKuvhdgwR42spJhXWYS6J2nzndMjjM+SBA6H4m5PuupBrQYbJfX09ApH5XpiKEAekdm3qPPIIhgSWVIxxkKiecilKA9v5elq9UaZlfl6q4Ac0UXHZdYvMWBPUjnMAn4jsi94K3RFQe97EbINRgBhg5kRWU+1rrFKfVOgq24qEHB66p91mNzME9+3xRg62gLLs7sgzHtqw/8NM/ObdlARjgl5tRx8ZHRZrXpl64G7FLNi6E0Oqk+ATQg/iDcZhl5h9b3ERgWXxqWDzMjj4nHkhn1TZb/NM0VPKl+Wv98G++i3i4FLvr96FYkz0AI1L4loAo/WmKA/SRQ/UZfP1Q9Rjduny2pCEo72EoZKR/pd0Q2BxYePgB4xItvemZyFwOnuSQbleb8Kc8ByLUrfRat2CeMW26ZQdmJXF/2qFBWSjF3ciTdsnwfAfdmnpaBfmjtsEPp3gyYHK4ODfS5xRvW9X7PzZP/5v2shZ6Bq03UUGq/0oZVM67UsiWM6fhXQRNH8oSl6cZJ3tK7a024xJZb5o4EsMdj8+tmzjp/IPIc8glFjVUPo8+UjwCMb1NSAdjj3dNfvNndfmgYXA0nd3IrUUIQd/AvYCei+U3E5HUdWTPh2ou3Sqqt2S8QxPd3CnAihhHL24t01jvz7BUIHMXYJDgPB8PA+47IQDWruyrUgYjsjoONkrnl58TD7GsX3KCKr8CpQjqrdSBWq9Ad/5DbH1Nk/tfhlt9VINeNASXwOxNJPxLq2mgD21Jiv5MafkyDp45IHbwvrMc0KM/cvwTJA4g0odx+949I/lNLId2LCHoW1Ef/Z08+6+4gn3uKLRkZdqThnyMpM3PMQgaEydz5TfE7+gV0gLKOacFux5OFmwttofWetumjsJCbS+B0+eMHl3tY52MFQeQ40k4r/uC01E3KOLe8f2dOk4zBePD0HZ9wD1AmVUCfdYEHzjF5S7tEt2QKj2qy84Hl9WXV6gG9ts5X3ZzdD5hTryrcZgaT8YQV8qqJl9UI602ccGhu0eet1A2BbNYaqz4S45Te2OKG9avw3meW6WNqj8ONj9NYeGscHEZq4qtScpNLkUVjeGJYXz7xbxC6W8rQnyGSomt+SSsiSp0XixtBLy9Uyt610C8uIlu3VTjB1rEszDKDELXLy0RKQsoCetD1QCT3jxhzcvFFr4ptXLoEw6pn/z7mSUgbXh7tHKV7sSkmXMvXL2TBOJQZ9oeU2oUqbi4Ctf1Y6RnbxEM+aQvFv4o6ghfswMp5eDW5aX4S0vuCy+qYpmpcg3mmQaXReLtGt62gL5KbLGUjbx08RpFSAoiTNGPJEg8t8C7I7mJUqfwLFooqFsQ+WSGG/I4zJZyobPYagBuOpEGRoF5piWGZ9EUj7u1yJk2MiOybkL0NBOFQBgAJVIzJmWWXY+aHaCKCEX/NNTHj+UgGNfeb91X+AzxxILiXYdTcWDqR0G2D/+7/LisL348MpBf6SrpT9D2UZ2+tdplXYNJM/V4GYn6659GkcPea6Aq6qgqvOPICwwT9UVhIsdarRCnmxX4whzHXmdkGXTInJ5r8kUU9SWsOX1pIDFVjOPcnpz0jGUGbB5z9YWJYJeUu6ddNQVGpezvMvogwOz8oYMchkDt0Eqq5RPqnfKic90Oq0kxfL6XlliB3ecn9vK0btu6ETi5Y1tmQcGY+Z6tdsH1adcPOvoG5rCBO8NiI7mE+1ceGYp/3ZfruNBKelhDUk/zZFKCqbsaUtL4jHWunJbQjKBU1dUlb7QCIrVi9laiBqcdmjX58O3icDKGfCHp/LKKobE71hQWGx4l51KeP+0WcfkeK/rHrhJL2IgKwgsHSU+/DqpZdEtdoP7w6qERCoMBHY1SbANO7EaHURSllGcXYyBjONjRHDOqnb8HIFXedyDzfKFGsbcmgI+xEz0MEXlQ7MefpNXjYwzsNmObpLsWfLjHc3xxywtPuDQR/HMk24wJtHu6ZPz1JA2kGDvmMFRb4NqxinEiMYeFnTqciUY9wA7T5V5pT26D+yHOAnvNy5FD7mbeVs9IUVe8EXvDkuh2/vmP9R2S2nA3Ddhvmxpyw0NqKLUjNjP7osizemzCAc4/XkfTSSdddkCr60Rq5BEZELdqT1LjtikW3CA7THTusyg/KXW1bl6K191levybC2VUOnALoc44iP9QSnq0eYmdxa3FGKLNL4gufvLQiCiezOhA3qvjXK0IfRNQSbWj6OtYxcFx1sU1cWO9MrEU+XN2p43HafC5v1I7Jr+/xNExaMBURQEGIUmrebam+BHRMHr4PZvJPP7r4jBSbj+Kcul1sy5ryCDjEJBUn8LZI1Ug4J5JFvO0bLqywLX4PGjI38KhQnmb8jyG7bpZbf5+juJX+V19LxBW47rQU7CIxcCMFkdSUpvXOhu/udPolW+16wKJ9HjN4UMbdpUUbDcIsOgXMLIoGj+8bqXy0d+sMq3TBCm5Sud9SmLNlAubaXKMFJsYvMvOE218Ev/tkDsoB2MUkaN44Icam5uEsnwfDUHfrXxtENkh+PdaSmbglNs9lu2zflAXTttrWZFeUbJO0YPOwzeC1B1Vnd6qZ0miOHd04T8aZg5/g5Ndji9oFCDOHowPHoWW+U9TJuxxslhN4g9F2JdfrH9LMRyV2Hs9kjLwvxATes1o3ojTBcS0d6UeGaeb/oju7uEcQ5op8T86zG964FbvJo1wiWgP0tgdwJg/dNI3JK0Qa8hjlB25FiLQy7NNU/JAsaHUYhDfNJ1+Fw9wnM7/vBebpdQgethDNL1QFFJjvwnYqeZxSeIJWJ0M88bUUcoIDVQ49ZSpF8T34a4IGVnmMqdY107a+Oel5NyWeRB87w/0yt7T+EnV6ZcdGyvyOuZKSFhtAyLCgfs0pmanAMcYONcZA8nCCCx3lLzvS9lIoPMtWebdeL7ymRel0mHCYwWoQsipCGIo6zeT6Gv+Z659ZqkPZcUvpalXBZ7W5ixYOtDV2rjNnlsUGm2Ku35xzuK9q6jMyd/uC+s/4GMfQ16LZuhVHbviWs4cRWruH1zP3JtlXNQUfXIj1/ZA/6T+pEIBTP/g3NfbJ3PU49bl9VJqzuywpoqWe6jUJ7iDFjJUADGJHgebER5ctHlJ6j1o5ep33zROiIoysciengVKbzvf+G8iDX/m0kHawiLbyoFQXWeku3LhIBL9dMaHK0vVlgEufkcyuydxsyl48knERCOzB/mouWsElzLP4SI0RjicgakBTGvUX5U0dOWsYLlg/mHnzUV4H0XKwKLx2OBv918R4ZQU09n9ke0MHj9Wcabk6+Tz1yNLynC3k60lgwDeM8SFXuZdmGfve7ZCpTtJVQhpTB8CA30voyYjNwxmtNAcZz8DoBUJVHjgc8u3DIMhvXyxc8LS/OzYSPc5jE+guuCXOvRxR1L4B7up4js6trPxnHqQidSr8huqYbTpP7ezyvvkvJ5K0I74wB9oMTW4gkzBOgae+fw6bBvalUuaJPmZgc6hG975UnJRs00HJyiBycmoqLEo1hMyixFpWqFqqZS8udbkfHMwtEuQ/2flCm+Qqe60RIqXWEzPFua+0ZhTB26fb4RJoC+HXzlD8T5rPz7YW3xUEt2Kd9xAaeq8sl8qtL1F3yhyVL7xDjhaSFGiUc0l4gsRqaSMnpgTtL/Q9voRIuNgSPsVPLY0IEPFGxLdaTlu5psBSInNpWt/UJ3HKpsUuxMM4iqPDwZcUFQEUn1ugu60HFaWQ5HBArizeUpJf4/H0TD8Z6SQ/tNbzEqoA75WuKXT3Jne9uFXK58JzBu4P9GIpevOF06cAN8fuVLJtSojcRTFk83/mIFxOjWYF3V8RILWSQ0rvrmwZrqa7oE7C3nNY/3+nbUzr2tbZMXlSpcMMcdqXc8gKslzvr2SxjlmRMozuHYs5m4zP3QPW4gc7vtRV0+raatSuQNcyXLeSkCikaqHm0zgZuK1hi2zLYnsu/WG3IZPso3KyJuLYqpGjkOrl0n0zsUTO7cvHtfB9L6648FApcFbvwQb2f8GN2Q84sjTGhZ+9u1KLTCKp2I5ihtsx65Pb1Ot9NciT5W8Bc5GlKAdWw4DKtn+ddjz9FsyZ13i/UMHT/FUKR2E3W0hRfRlkrrZ4xtw/5Yy7Bx4VNsi+pF2rZA4uvWWws5p2lrYYBFMsU8++FZSkgoCfl0dRqjPCEyoQ4dTIouhdsDLXbLCasqiQlVnv/3BvVpdAVR8tqP6rbsVbblojbcfVvMAGLDhgrWgQmiXEFKq07Oql+SppES7bKjUDEphkptW6OdK6AANs4bLSuax5gcKnpAOkstlZ/xdT2rAcxLScAuHzLO7qg46A0f8ShG5iMjfX0p0ZzxvLs0IYlypZv0l999+LDtr8mncm9tiy/CzfjTsSFfDiEROCrg5h8mJ5viSjfJYNghCxkxlnpoTB6spmq2hxaODoqHI3AC9edx7R3BPho1v41ab5Aby/7F7YPa/c/dKeOWFDbWUU2/KRjSmvcq0b3ghbZIYnjdSFOGrTDU61V79gW7C2+TkGLZ3S3y9/AhdDmHW48WR/sHNyLhZuTJ+19oVLIaZ2hv/3R1dX7DtUIeaJ2Ryiel+LAfKzd75q7JrPo9g2jHyn7u7RG5Ji/eFX9I5WYUayfjA1vXTnBsPZt4Z8EZF8dkUfPnxSpf8cJ6LrBYafQ0N94EQ5qzJcV/r3VnBV8XAeoTUDC/H0ZcCs3Xtm6MdKHUp/yyNhXOdHwDSKO4rKXiRLdt63T+V4juiXwi0svRGJgucQWahi+5AlDjQBJAvRcyHp4R8jhZ/is9IjBueqdbE+Zc/yMosFvaoxHAGY2XbHYqh70KeVoHjk4D5ysAqQRCIu2j1EaupXEYbrFuyT4ysZtpoGymWf1faqi54gG4V2AANxJdXdvu5Mcrv6ZMLjk+iffBa/6ZQ7NysCzeAyjx9/B6rDoHr5KW/PvfTxD0fmtV3qlar9fQlAtAJs8IeEha4s3WEkolAMDDpm9ejnDryWuR5BvGjIrTDADBfOJy1D+pox2m5oKXZZcnkvcKWPR+PdWvhC9+fveF7D5WI3kuFkS+tt4TXBFe26CdExkxBQkg5CRiGl5FN9z4J+UMbLRwGVWIemRBZpeh7mhlh4tLBhzcXOXufPOyZr9t7XMp76IFVhRSCjafxKLEadAKhpgDdsFEbpdocMkfhZHeF1Qcx65yluNWDV5bZMkWIKv7fb7/dn9ySh07l21NGKiqftPlBcUgMQJSQpnwfQTt92KECwNfHnwpB3QsA/TRaPSVXl2z/qS/gtRvA57/TyTO3epussBS6zu1OU2DejPMGxMWn4P4zK2qUTaVkdR1KKoVTQIf44AlMMMeOGpWo/+EGW5NP4EoUkVzQSwIjMpNX+ibsiwoo78LsgbNfJ8M38oRvm5fKOjghBUt5hy8BG2SpuOX03EIIrUoJ9wYppVuIgZCjqqUvNH/UgIu94r5GHlae0WTmvomwRPEx9BGY3lLyPzk5s5GHpufUzeV9bkfh4fc9p0SLmL0M+xZlapMFiMFXydwzyQA9CBiU8rz30OHG2CEASvoUEBw/NQJApOwdOU3uxVBrDdw4CR5Uvuy7RwNKxUQT2GfgiKz8rL4kZn1xBC93Zz80j62hs+Kj10+XtaZAkuSC+LVZ0gVfWpjssuR4VCmDR9PQPRz/Ai+Tu/K/kPMibN1rI3BoMIjjYnfDbMcuZ+C8rfoHswg/nVvzV4D/oZ2VQFhiMle+59QUaBkT9X5m0yE/8x3MbBdfSJSxI3E/AjTPAFFxOJE2vjae9lnVvPguV8KJrg8+5xL4lNjRspakqHiqvjTF1/DSQFcTkxmdiXJvE9R1yG4tpt4T0lopgth78I1U/dMdXbkjSm0HWb+9ZvvDzM4Fu8hyj8ocpxljeowmohzwaTBy+JDZWNjQf7XpqWty15Do1fJGJvkRMV2w8MRUfa5/7tK6J/I+n1VVYv4LAxT26LwxvJ/E526Ru6myKuRkEEZeayaqD4j6Hm7UlEaW42LxFbiD6uiyU/AywFTFGKiofmStM+lE2vGPH6ci/cgldcZguG7eCPfSDgiKevWFB5O8NY4fYig2kY8xSJyUftHxH3qUhlCFWpOOkTlIksOYuPUWGmj/+zNOBM9NHLBQfS6VrwY6U6aRqJ+1OtrY1/+9P41b0xAfFiillixIaXj2OsGtNtX0XA7FN56nN5X70pts3x0uNnXoFEwFN0BszX5V+CuhqL3rlH9wOfiA09qA7GSL5Gw2RaCXTJXi3m0OOpPfT+T84/vRGq8Cc1qcXJNSvgs7nJvoKxfsYHvgNiiqtYexN03E7uAGiy1MUcWFUDhgGDh9/jg45fU5lsuLnJ7SPwwTpPILsoqd55D6N+0R5wqVDVNMyVJRQCH4B6UcByXFgGjZB6dskQEO0ibko+2dXV2G30YJOKzyLlt/orspUHcRdINRUV5Ar1HvWN5Emx3LMCFOtH31kQgP4kyDCaxDj3CTvbcCBygmfGiNz740EriSD4U3hAgMrWTxbE0DZK8JYBdjja9osLO501s0aj0FxMVMLFSdCEfbwVLWLcHFigpEDzFmoMz5iVmY/7QiBYVHZpu1Yh2I2LxsJcjftxwKDoSj7kkrpHyEd+Rc7dTC0MP67oi/XcVXZXN9UK7dvKIlOZ08B9ylJ0KLk9zTQZ5eyS4fxQnFBI4ArRyKnU9jVvxtvM1J9E2yaB+qoUCMnJKexq9+ul/3Oie/2ZqThyMPEjLYVUyQVND0YTY4PaPMj/bmcahZV7LV7TEr0QEjFfUVqQ8shr99LWOyd/m7sNjZSvVgLcbNCeu5P9PiLHXavVWTyq5ac9Cg+R+TZeX+RUFBYuJIyML+Sw2fAT0GJklafkaNE40/IsivhyctJpSWOHjr88dxtpSaKtSvHS1RhachRZs5SMnesH+V3ydnDancSsRNRbsDXxFdnaFKsKfJZ8FkI2cO5vZR7yX0fEEXXOY2cz+xXGkRgneUaheiZYj6R0vLK8Et/A1D5LeT37XmGdyXnC+xY7I4pTxtekNT+QiuJL31jz3xtRuIHX4Mu0AjMFDY3HgxQ2yGmOcZAUcQsXW3L/wiP/YXk14iygG1uNlJUqrsHNElmQrJYJm94x/fFDpSoQt+Pg3KeC8opPRiRchmdJN8U3LHlnZiGIBiY2RY5IDvrdngxpXXd3CyEh2s2cFdDHmAp6NxrUb08SupNcZDBd4y4NJr5fH9PqcBPTYcy52E6qlqTf5dHjAQl7sZRnbnb0JG0/X+x2+h1OpKES1Rny7meDBRJnoEuAr2G5lNrr6OqJl/3H5e20Bn99vRixilFx4QI2jbHKCIbXuxlL3QW1UtOpiOeNrU3xBoTeHDj4l/JrGgoUtveEBPiYctxurQGvjG7w+Q0Z8eI7gC6vCydsbshuFpZ9zWDSAd26JnafeYwtOrIhUmG253QyKBfyRD6syhsmz9wJ0llzpz2IuAtKUMbznx3Jh0cZ/e1JtV7uWgDSceaHBF11gNae9Mf9TKTKkHHE+0w3It1FNwseC2jGmOiW/dARheIPUmZG3UoWkpz+yX6hsaY9qui95LchNM6G7Gt1EkO0sjiIj0U0Mo6NDv+OPbL+XGg+zChEq2PT3IbiRkIc7G7qRuMcUx1t7yasvOOl6V5o6GGps3IkYVUEJgNlmYWQ9xFXZJECHzAtSf8JMxYFDuwhEXC8r2418KNMb3P1BjljP7+4wH0SFGDVthBnpX/UHLukRbSwRD4KdZ5hfp6zUKeE+1qrBTxk5kE9DWVwVVrQVMoRNWQ5X6rK04dHLIZXkNJ0ZGiMLmKJgez5G6CpZa1BwZHyvWM7DSeVd9tFWlLIawicZ2NqmnVsbHvlgAeLNY4khAFGm63e2LTWHu7v2iSN1/r7FFeL/+xQjnYmuxNvevl/zoUMwyhSvDq6fS4p9gil49TMSeVSGVxE/cmr+1z0R782lkscd4f1rv7JZz5ma1EF/0bvEwmzqnA1YdpS1soTrb26f7qnPAm48EeuBzc9egORVtfEf1YIEU6kW95xsc5PSg/Sj0Z1AXDA5QPXXtXxhccZBP53pJbofERfQ8IsmNAzZnUX1w7iNQd8ZvEEPyRnPpRDA6KqJGDBt0YZPlVDu45CtKN1u2rOTRv16FjEV2KRDeeSoQcvcRl3ixoAEtFgaDn4DKDTB3C0X6SU5hfAxdPuO11rm/iR89c1qIjXC2k1Jult5u7Hc5rfY/doPvtxCvH0i8dXWYkhhNwuOseEBoQRxJO3WVOzGAtP7OtEk1aSNI9GOL0niLtpueRW38Zmv1ixN4zeeQg++R4qWCSS/An1zxq/q+BJAqNDItMHA00i4WeakkqDipPHRLK6IyPKGA9d6fkNr+tS1cPHuWe7QWEs1aZp3joo8fh+eVMQ/NcjTnl8pkAgFytSNbHE/efYxlsGxLcXjIxzaPGVvaBNf1AbXmGuwTGbVkLRuA3hg5TJC7EOCWWEH3yj5q5oKJp3BVrnedT4/ZZHiCJsV3rtwYmLa7NwSPY+uKkOy2T6VgcOrR4R4O+/2/JFyTJzLN/UsELtKNx9k+xjMLR1coCT2DYB4ac1JgZwn/v+L9LLiVeHFVaLU5H7wGbVG9wqHL5k5KZ/VUxfWvMVjadAGHtAtQUJHb4PwxIKdljUw1ozHBSwE8sk370vhwU8+JsZEikL3ma4Lxug84g6aMqeMWZD3NlwjMwWtZdlFeWL3/9/7GYEj5n4xFO0y/XbdGiXFqAHwLQwV9ulE2lmhy70ank7/RqPNb/xWc4fXfe/uMz+VpT7w9zwBOpjoM2uuasv3LMhFSGAInVFI/kC1qWXGGTj3W4PHbQ9bzVnG8aCgCLghzH9D4ycDZxdjLUJPOLiVS0siuE9YVVFijATVW/XmEkR8kuEIiUSAkMXu8Dl9zhAeSHjQOU1C4hhPIms+OMOXESGH/e1gqKrSXJE72uc/2u0No7yQZmn7OkdQ0JvYpejqluURuDnnL4kN8LrssYLej9FAOjKZKxSBrkxfjRMqtQnHYecm0KymtcXZGq2kUexHRTaJ7XAVrI8oe4qyU4MVO0JdjIQunJzNrwJHide77PtLc3qcjJYlbbO7hoZUDpogy/LIXBjgbKI6u7HwAWKlz4MpGgxyyY8g19KKMJ6p9ht8ELgZlHH/xayChQIva86TNXr4dBgErHGF02rlJs8bbRQtvGgLEzYjXhGOcGMWwRsiw/QtEOcaSJZNGArE7Pe91LQF7zjBNRdaTuc0462DFBRyEoRuYkL6F9vmvx+E/15rhqeZstvOtvUbkL3AffiRmwUzjYPm1AIFdW0dQnn1AQvjReienAn+ODBbS/QH5ctlllSAHwxSFR5Pc0QPSxWzUdd/oAN1B92L2Tnv+8mpOiJQrD8Yr4VGC3hcOCS/5lsP+96isdn/M594EGYgmNS3pGcEKqU88rRooKNx75WVTVEwO1gj0ksICH9q4gk5dxkLFTWTc2i5YYgSRs1+t41WA8+fi09FGOcY3DrWf7mL1UrBUeUuJou4NAAmXXVl0k0XREiS2UMdXNm017hhJV6JC1/OqhYAWMJ812IPRzLU4xptlL/jIjpxRxffCAz8z210MypecG8IiwUdBY/xgDk26ya+IeOKq2t8vDaD9MdpeoP4MMxcm4cLR2yploVmIBisl/JGj+8ucksF+Dzgw1Xuo5WUpZEJ5W3i/GW4t5ReZnXmhoUpD3g4jHCUzQ6OaU2ppPrTRCyOqv8APtNETGWUXwc++fV+ijllJI8yXV28mQlYtm/HD0n5UBWi9CJouDbhQKqf5zBLWAZrgWyXn+2cMa2MtvZjfJJI3AytBbL6dWkd7v46TAHIBR9OMw/+PjvLH6S/9hD2o60dZZsPEjBbFn2If6jWtI3RIP21hC6iKIjJVA+fDGEp5flgoMRzF/+ZV5GzSJulVtjSc1mV7Oxfj3JTQS+ECJ62xklMba7erLLyccnrUwkxSM5uopMl6XOwtgiQIehyhZxd0zjoa9Ma9JzrDTHkxQ70Y8h2XJeJD1Bro5qT8gUz/svYEYPaTIkfHicw9wEi+22BHm6A0cQsAzvgR4mC308SEyAESlQRMZYmAcpTzSZNhBH577/7PAeD1hhlBI9wRvfds7TtTaEd5gRdGdXA8w/NdxdF+cBhQ2cTwfJwE7SkJTmaz6gfKMit49g/53hFggXNcwybs36X0Vg+k+APQLMy+qZVK++qJUxz02369GJ1o9o2HDCNc4JHIxg8uSNmGTfJHgLJgGjhwqELWsNGrhS8HNR6jN5LabZqlgK58zGihcL31eGAxeX4lmVR5cO9Y/LMJ7HA99IxwU6rAnhIklRbA5zlOYSZ1NRQ0eUQM4liGqOASTJuB5M3j8V2sAbexrxnSOgGLv0Wf1ynaWIBVpq4KVVqS43r3OZ4Akv6iGiU0FFwne0gTDKAR8NSwZNoRWg+HepPgprN214h7cjyFv8I0jvTpcbci2+U55hVwwOo7zQJyRpX3/y9SE4An6ShFYI5wBwuft8juAenQicwkUot6TZDlFRB8oXGoQBWK382eRlHNnCyyjw++fqrGmsgXa2JgBB0cM01cioPIJBJbMi9+iF6OOwcDsbamKUJ8l7nzyac1JB90H2gsVwtYP/wHfz7n7DwMpNZIfu9eYc8HGxqfdQ4mdKXf40qJRXlxVYjDsOSgb/KvcAxOD12b6wtxlIncDJTmDvYi9O0PB2o9aTwyKW5pMMKelr88JAgfG3j9irBJ5sL67tBpFnbvzZVfIxR+9xpSUHNWMjOD8uuv8Xc/CtUVs5JSDK7Pahci8o7xIaCuUzD7GZRrfuKugE8ZrluIvpwFLVxwqp3rmhpN/FnlvrskZpqgHrDxTBZQL8bGDU5DzwcmHQX7ZJzX+jpUHsQzyJwz905PunKG8QNVxqx+bes4MEV+9TKlkia4TcMiyL8WZvhAmZu/DbEBHJ3h+fKgHM67Pru8pqQj2W/2xpuFDbmMvCfi26NDpMi7vgNMBImBZYmKmZkopfs4wPPEptFm35FtpwilJrjs5JZWrPI/0qP6llamcllVtJQOSw9dfdPB8Ln+/kzRCTLEu+Y/fTSAT/nohO3AwmZk62SAMiM64pJGLUUKUFLiTJsLkHirJZdYDXPRxAQPlAjp2gOtbGOwzVpveDNcBQ1+FDBCXuMpKzX6LqZMY8i0uzsNWVsEITWDwI44K/gU84Wgwofn0uzT3rxdrSbNWUq6FCRsC74cOEKiruyGXnin4LfATqX2UxVdePuU7DVjB9JFcCR3f6xGUbXO2E6pfTmG9BUQxsFewjuG5hYTSSdakj6HifbevexAQ5Kefaw1a8dBkoJw9+oRbM8IEmynohD3kdXGx+1q2o14qQTa+pGs326Z7qgoZA4HOqUJe6p212w9PxoSLngqXUQDdORJVkczL+Bh6AFpe71o4+6EJKo1C6Gw4xMYceZrF2/rFIo4fLkTycn/57exF8xpqsC+vmh+ibTehqstc/4S34ZpZVwqj4ySf4n21+BD2qBalM4AK2tp9P20/+xNuTNdPlHC7ZQQfZSkGDwmIdcTwjdAh/VVmUvBS91O0n57fmHhxabTqXX3lMpb2jv7VtOyn6wK9TLrnmzn18Kobf/RPz/+/ElbrhdoYXMywvUHuMsqWxX6Kms/iw3bb8Yto7Np/dPg7KyH1AKQkUAUZKOPJXXbivK271C+E4wO6LpIAW9YAQljk/Gdsq8UKK5r9BVyjrIHB07a+GVDHw3uUNLSSquelaj5FI+LPgOCOs8Mii0MWhvoETIW5JUyC7Hbnzl8jh3x9gRubc+nQ6tzY25Ewgw060CSWfNixvPb6C94gs0vJ2n8TqibycWJ7N+iKcxMs0qRtJKUcfC2tmhAvoxrgu469FD3h3ODH+DCc9rEyBJxrTmDB1/P3+4rTwRiZeH1bRv7WjKXR7UOBnFoPKEet46F4aq+xRadxAVtcPLYsBzWwnrDTGcJ68SjPgZkgu2GOisgPK8fFQ17ldPXQd9KxcPP1dbvkUJXrWyeC0JWmTt8WllOjnvqfo8OFTqJDKxndp4llq4l8fKykG/1J8SXMwOPrKFQOlRmpFh39OBWK8Cr864CqyLT7wIze4IDIl+eTYwNewYiywTzoE4cawmi7l37U+waSq3XFvu9uywqJeekFjyKrxpZ05YKkrWf9Cm3knl6B0a0TZCiFqXH0o1BfauGTW8WzLz5mPu5FT0ptES2xnm6QQEJrUtjYLpw+Cv39u4/aYcPEKB+MEpstL9B/wze9hkpKSFueCqSK0j3FXHx/yWe6Lu1ymgy9Cq3+4hZXgiPrxQGkv7PXmMHfc7PIgKyfOfyRkKWLHxo+nLLYbUGv9kas2Y7XsrNGVSgCi2OJavZClDxIAuyDV2Wz/kbGJLPDotuQPnI1poa1BS+Spj2PTFgk2j+lYmUquYUyQgCY8D9IUIJpuTew6oi//aCLQ0Odqr9Hfn4Hjm+7FUXKqDPMAojF0l+8Vfgu930/9GtgomCnU3jFfqDeNciNODZguBPneqKf2RjcfbyO1fJCGediLwTxXYDhkntGdSlJXt6D1Y4nbCpEfiZ7UhNsWjvv+5F3dsUk7sjojC+RHne7Eda/gUrHxKoFTjcN4cQUXipYtofR64dtXf/oQxMkNdGjOdvNJmvuLI03Ao2wJX1wSOxV4igkmEdxqJOWNeW3UknL/fT+5Npn9fLuRivzjPLV8j8kc7Q/aPOvsAas9Ojjpm90UQGP4cwzwQW5PBd5f9iMcfkmuI83lQFd54wmY0baKSd9s9c1QcqiNM28Ht/w/wp6lC028gWZRPvPjcNvgJb+ceBmtMBnO72/UUJEO1E7P9apocziD0f/5JN5MwuXVl9AHLdhB0KzDEmyVzvSnZR8SV8e/Irxg+vNqKKtoiayMHtO3xAJoVm06R+O64MvI5nplM3AnfmDHga+0fkDbo0XeiFsGZJXLLS+gr0Q1plwYHWLahsoV2ozfjUp8Mc3Ac8yinS5vkzdsmOG0p4QFw0VBZg6A1Or53fsnsEsUpAL4DQTdJoLdn8PKqqW5LjPh9QZcQ/YDQOH+juhqAV4jpE/wASmdiQtaYzXgKJg95aq8wckq983c2RwHMpoDHhm8J7YnYE5li54OM0y6+n2QR2v2+kbUz7mdkYl+RgZCn5Kh2UoTKd4/M/l+unfCz9lRTbmSkOHDvD9MLyQH9JEzANdPE0tjOx4Bo6Cs7O9N7u1vT18M6r4LOovO2j0oKjZSOUg2lyMe0z6vKjBKiT5PLbszZ8+KDIsR6zPuYvzas/gb1+xTUrVwZxQH28CEvf03Y1mdUzEe3DIMSq0BrCPrBDRhsSixlHTDuHYt/e/2mBFx7iKwkXVyWgqDaWvRJQ0cUiMR92MraXGOUY5Bn+3YJsXEc1dYgm3rlekRRYyvCufOVbte/a45sa5zOciVbaQQBjEKCEdRmFJ17Kr+jYNzpbIl35gNGUq7Vo2lyn66/ZSxe5OQ0j57i47I/yQCV1VgA6GMxT/ng4y8m+8HVLWmBEp9ntwoP5LZ0ua3ShCdfsPClhrk9bTotTgZ2xaXD03///JYqeyOeDxyxnC14Id5seUnXkYllaUYc0pYRI5XjuDI/BQUesEZ+89eQVsY4uJQOb5gtM9gP+32Ng0VZ6VsRdroVmof5Hid4Yyy6rQTuWMAzBnWSq2QyiW/zGvMnq/54yH9clZeYxJRnfzzOo7Dnle6/zfhw0IHDmTypfth/5xz8WuPMSobG0g0h58V5sej4Y8vSEmx8Y/ovv0w3P8P1WmPpMsq1yThab0pb1Nr1EsS+sWY94OJbNx+7IdGQjF43KxFoeKLsi8wfJXhTnuMyC0p9AA1EuVS9YZ8FZ9yD42S+YEHqoyD9Vq3j+VxK0eq+ML1/eqg14Da1/+820ej9nfqyew9CBQV4HvK96Rsue8OfBLZBKPnjSQnvh8ahmfkjjUYfwAhIwOjXMykMA7mhvCch3dJVf/N2P552THNzpx5sJm9h+x2XuP/Rj1D6lTSHAFDokq+dYBQPGQKylbeRPpYfYZAfhHZ3yoKcr+drEG7YJWyRH/tgCjtpMU6LyL1onBZy8FCzBPHFcC6wNZ8F+hhKWnv9oouxxkd9ikq5K2Ep0D7z3B/ioVH3RdBuBumK/4I7hrB0VRqYUP65bCv/1vj0X03ud56YeF8bXOpwBFQX7EkDjY8RpYJZmNzs8JMKVwBOHlSc7Eb+o/w3MNuB6NCKnvytfUY8pFXkJVEo7duqZRSALQ19PkxmTQtnXt8AqWymW9bdZDOQmoEcvDBgHy1MOoyVqpf6NtsZHSpu89SIiUYS8urkzIrDOGpvpKT0gthFz3TtnwftRqa7HrotUnp6HqsQ3AuMjrAN6HN8j5pDmiNfV1dtw4ovNeTE6nud2yOnviB+/nGJVpafL/5dYAfxYz+H70De7og4g7fP83vuRnLfHMh4q8AmIt7D/mjBLObNlfQrvIwlPzjxfUIuON23m52/0/VfbO8H2RE3JEXM2a78FkM+I09126/CFqVo8a7GvXl15oweRDR//aHyaCMbu/+jmMktIBY8bf8lsLjl3OOhX2hCJb70nAyOFPL1BsOKFyWgiJVgT2lP3lqjCS5rZ0l9ni4PYk6K4a+5wX4vzPmlTgseHWf7ItWx1o/VMtu9qpyP8Q8ONwg3PV+Jw9nLAC7mmFc/2+443I5a16zorY+e/0byq1DCxLUrNTD+2/j7IpZ6Mfr4AUlgL6/l7vjH4n9m3+OoJKPuSMWLDaKJfE02hFfpYKOCrciVZEFDJ6qRbQj6qUASKw9nH3olrejpNkJx0jCJIlafxgTSCR/kShr40Layz3irBBK4qwjhI/G6xp+WW+C4UUOLg1s/DHxucnEOOEatEfVrcrqrPOrfVHO4d4u9WG/NOnaANI2zVf/UOlQ4vl8hFfVj2sDjDfhwR82rFGwYw1eEug76/t837CEiMZK6vDsWiOcO9bqHSoXX5IcO65Z5bhX0p6WNgNibyq7enXBgxw7Uzcx/9AgEhdDncBYvGbRL5J62x/cKKJ/1wAbsHFDOMrbiJAKr/MT10DkoWUEbAYx+36w79qDOZvl3hMgalmAHackoeey4rtIbw6IrC2l14ENp9I8davpRDg5zAiSnEOR19vBWTshZVZgz54PIq1U7S00kmhcvUeOrBbOHgaQcWu76I1FCppNPzNFFJcodAYYpkpwWI6ulKkXVaSzqWDUdlp48l5ItfdB1pYXn3njANvdXsxeLAB+LrLA+cseslbp8tWFLOkFTRBEmFitmA8dZaXZetIxhw3Q+5mQ/b94WGK0YJ2+L+7UZ2nNyMiT6jGwYvOSd5c21ASWhKB8q3DgN3tw7t6z3bfVZIfNCF7c39IipUbHchsNI9rxwDSEVQceASTHgrdY3VRmuZ66Pwz3aTxzsEFCxBxLpbeDYUwoLb/BzoiUp2TwErP+jx44VC0t+xKRszNqha8HE3DWn8o3ny+oPMhMwihddDO8Fle7pUE/zrPoblgeFsdgSSka9pYu7uZnrfB/C4BOd++yD1WLUMfjR7zOjBNNr60mkHFudPREfUudD7P9Jotj/zk7dulbdGjaaQ8yj5QjeqRG2R97mjXjVmFvtMRYWdGvD1IRvCcFaLoX49gQ/P1Uiu/ttXF2nY9VNS5y0m+M8qwwuWxfIrlycLWhyhZ4fcnmmEo7YCu1dAir8OYPv5OpACILZevJLE5M0qn0YnACBIXKB1n0uow//EsPdT+M6a85z9BKKrIpfx70LAyJVLSISCwyK40GUuvuKBwfWP+NYvgCZHzS1fnXc6n77Nj4dfWqYXzxjQsH5QCTluYZOv65oWZ0Qbz5BZBzZ43q9eHbpbzEW9NdJPeH3y2GTNXkFh9rk4wH+Q3Bs6+sY4z4xd2iUAWbNXQuYpo4ZGfRPoqRxfdE93W7TPkig1Ge8vnAoM1TF/XUhkAio9ZmMhvEKrU+stoPZni3sS/S8qj4ie+VPa3ge9THlhxI4d9dwOv5fLhkl+Gjs+vHzyuKktDdfgPfkQqDKseAWYPDJ4qK6KA3/d07R6hrA5/7tYAJaIhCZcga1yZ4A8DIq10NXi3kaVuNGAL9YWihVCRY0KxX/UPU+2+Bnpuyj1ue2NPqZRB3lLS+ZnOlte5pMwwD7qYhlc7WPInE6gKnCCOaeF4yAfQJbP5dakT4N9WVSap0Y6ppUx9Ip361QNCAm8xj49rGJYjXc7DPOqyWUjKNolZ0yCZsVo150gszT8uEJOGUG4XCabDUcGX3VIiM66B0ZuJv3pBN4+ylzaXsRuqSnQMJkaq5q5iBIqMQqTZbkRW1oo78LGGiehImQPn7vDnLMbOCwkhmsSL1MElNifYvxNzOr4dNuTDIOWamg7akVKQsUvROoh6hKb6RrL8OzOKzUfeZsf8LnnenWRIH2NNEFuodwqkT/tdXS4YMSsxrfItNpYCCq9HTPhGwIGfqFvR683dGVEUfjTk4KkivuwIk+Iv1Oigwi0v+TrWtCUwJw7S4eyX2btcf6aEQTsZ8xIjvg0zv4WTKVfZf6oZHQqnJrN8x+ZB5+/8bud39LwLUzIMdBwLjGzb00vLLTY21NNnHI3EsT59CBXEnE/G+3IkQ+FSOQ2setLo7eDULqztXg/TjsLbvVmoiWlbKr6od7dQaiSKBIno1ujcbBD3Sr2sFn+ns+UP8i0zJR+GpbH284lTnORHxBnnOgZ+sIL6ocvusWhivEN+GNOVYWcOsNO/Ak5kuQpIeH5oI2CnZIOr125+esk7Xz/kFdMs47FU4er3urha+VcoWlw2ePXf0E6qdtKrupBLo/ErEHlBKujzeiqejTsbwGuKCNf8JSxPdnEr5NdQ7glma/duepmd02B9kPDdgdMEtEDKNxv8UfVIG06B0VfsYIXtsbOVEit62gvo9FuHgb7vQfFND1yY+XDxQ58Ezx+hwRSGnKajaLxjFfhDR8Ufu+7x3H9VXcRw+fHna8bVQpqufQtkjSjQA3n4mJu8OrVXqIM624wjiHAm3kwwEJvJCXI0zjhNebCNIrkhHqZMIbGb1+kOhJknliR4/NJWp018FP3v7n8LSGvbZ1m7AE04QCHNlujq9jbaKWhzlmxuhQLILPT/qUxEQgVX8NnaJSnBBRbYapuIaTNELOxfNVucozYNIOiY5JY/0rVg8poi0rG8eYcOh1oiFE/jkF/4rlvT6PVGlgzgOPv2rXVRzAM3vrWPQLe4ahyaUeHSiLb58ur7LQ7yeO31vmQvsluMPtWrUsYV7dzWM43PEZasOhV7WJbdYweaHnoXLFcMSnyke4Y7T6q/Ed0YatWjJ10l0DV85wzadO70/0kn5sYeQOfvgoxb0wvG8S5P036WW8+pAmVydNWFH1osCuR0jar/lsO5nkr8avKaxTs4dsUdwniszA7r/UJF9RhfmbGCaTDt3jDCBE6ycJT/ZNKMSpoiTkZkx69BDJ8B6Lmh5VYFWSOfPBqMcPguR4DHTVY/JPHk2QBHeRdhBZRNv2JHehsF2Y+pk1KZl4XOl6qHMVg8LJz/Rd77VM8cGqM7koMCmYWHb/NHPnn/OPo9J1HDC6t1tOr3FuwCHsbwOIj2RfWdxSUWexp4L+NJs5rYsLd1g6mqDhtusvBwZBVvMCAIq1spC600u8nnjfsevAFdIvobKD8CuGYVFAWfsWz27YioMUIBf4OJxEJPyB7OZS1pnHvFDpjQ4nwewtKBWZ9tC1549hJQWbLwX4vL8aCvJ/zUy5fTwT2ZZClpASAEyD6Da0nIgkVDF58DRPwQ8kcUdsdujhSOizG4sdudC25uR4CzkQ4xUSLp4avR1/cdQMS64p+ERS6DezB/HQ/gzViSdUGDrGTAJtf1XiegKpejVv8SiuI+TO8BeiwvdT1gDosptZ0xYLLMMV0kIFuo+h/UejROE9sZSu0BhdU0j0c+77Ip1vyUe/Fa2kP4rWMVHFANxWX+glE3OydKP58TTMy2T7boRwa6qL+V7ikvfrS91fXCrEVn6CVPtYmHPYso/Zi4tHvCBBsJTydruPN5ro5w4lcVKUUhaak7Gq2fmbFAfMJ2EHLUe0yqYE580u3/VL1fCZeTlUR6lzkAK9nMDIZqGQKkbJtMo1FYQ3r0VmqBR9FO7fbaXtJzsBIPZ7Ad4lszOmrxL/n00UjJMnVg9sbZJY+KbNnsjo8dh9Y+CitlOIhJzdtcHQ4eSTD0Eebkx+z6T3mko/wWNLxPwDCLMBR6YwYLlw5tBnMuajQE3KU+2d/aQeAzVlBUNN42d0daZE1EfmrfMMOgbFD3aw2TIuRQtUd+H99Od13hySP28JQ+hGHwfywJd/9ZnnnqQ+TIEruoqLH5+Wy9cH27U5qfLHZ64HlF2Hzzlg1MEOC9sL2LfxG9gczQVT/W73YkO0WnS64JtiFbiJcVjLbFQYxuYAvYEGw7PcxRJOQY1TLdaIUmpafxMqBuKRSZma1Sra1W04b/dmMlUwhqY2J1FZb3/28PZn7rbMz98BOUGsDv3tcFxRIfsItG5UrVLf3xmh+6vFPgFyFo1QxvMvzI7IEv46XGlV4EA/yBKhykbGTKwRXsHV3C+70nclYPMFPn/hmhUch8dmyyGjXIiCQctF0iRxIClm0QmOUYYoLNOYtG5AU4oKoLaSLLY4woWug5z6QOxmqMQFvVY8fZA35mEIn39rvKRAgecgsmrPa5B3QMTxG1K4WfgQRIfYnUNPYtB6b3y1oUV15Doztt71smi7NC3/G59KK6N11GqRL2mv6qXWT0xP7F+Ny6abCh8raIfsfyDxnLAx3v+Z9d36s6lFkuo+vUNhqRPR7K4pC7GQVlb0Dq77P45iPnZk6ZMckfxIB0qOWGxOPYWFaSGKkeM7Xsm83xgw95coRLulymrTKJ4PaSoWaoR5JguC0Q+F2ExfcPDsxr1VNEfWyVh3Rs0XwTWHd/mcA+lBGjU/yLEyu9ua1SACAyXHLrS90c/oHaSyf7YDGIfdvxmrpyGfQKR7KPwmiVCQ88CxEYZk7LgVqH6XPyp1+ZW7kgDvCZ94mGv/84BgYpJCIGj/+6SZboH3FAXpX/1RYgkna87dR0Qq5q6i/FLZJkO7F+5C+uIKjsh0SnCxu7+Qx4VunP+ZGogqdk2nvGX0424A6nO6BH6LPj6zy8k3ynpQbZAFI1Pm6VBbT3SrGH7ZRTlmhFRMRDtb0MuhVPrCMUaZkBVqMQYR88pzU8fqtJNTpjHAverThBgejPhAVKk5iS538j7p/gMpnIY7g+3fGu+UpB80jHkUGyXVi1kIJ7WgIrDRqWCekuXuQCDlwh6wgS1qbQXEn+fqI8nCnglvyr3qf8Pb0O/t33FC1h6JTn/5j6O9cZ3xVwvCHzkAfQIpGWMtHsex1W+tWwoWoa9KzsECtEk2jyzucFeuwqP5Dwwno+TXBpHzAeAe8ubHh5k5jgr6HseodTieXr375+hYBfhle0FKACcOoy++paSXuwwM9S2LIlUV1y7UrmkLLqgVxTY72F81keEp3obtwTUr6OAqzddUuq2JZpijztWDrOIFcxmuUIsHNTu7oFDSAx+Ct4hxCTDUG9PkKD+iN96Xaa/i7qDIghRzrpwdcV9xMM03ny/Av1GJ5PBg3PF3t3qk5iVFdLnuuqe1Ip2pzSxb5Rk7hPNpT1pRbg7C1Qlgogz39BG4hZPEbzRen2pYGIC95Wf8yv403fnVLflysXVT7DUaCk9jS3qzlkqP6ArNxGcR8KrDtutmLwHpnVPsZ9axR0emtcmQTAGxc/7vrJlBBXgUnWJze1h33L3NxywMgQKsKkJDAawqyfyVTbLJq+LSNKRxZndIMJalG6zo7l9rl8VoA0zN1wYavoFXfE1v95xGR6COXa+MuMXBlJMqPC8dNYjkct5dcZiJa5bFUuXvg/l0z1fiIBPYtjWC7PjsV4cVvVpz1axWQw1/Z9EYIdNpmS+Bv6+C264PuYGfARkmKokJpaaZERzJEmpZh2D4h48R4oQqvAZJNJ2RyG7w8+anaRacZ2ScC1yUnSC/4As6QG8P4L+FYw3ly9XxdbZSJP/126EraR/n2qven3fBu/uDPllyWBy7crRCWDBF3MkhrBYeksT9UBUhMKnqYkj+we6lOjXzKWmHmXjTQuJ0jI8Uz/RBXKwfV0hEd4SydZIewzG1XnmJfh5LBlUi+sdK4JIpG6vgNUlR4RJCFi4FbHByPit4XYF3Maou1p4Yrx/YetTvhzr8wZAvu2UPZXkM1nn40df7nV26CAS+bjhYlE1TeATZ2Qm/2iRBUK+g5EBKdR4+E7QPUmH/uZfjSu2RieKqKVeiLfG9gPfwR3d4IX1NHc2ZWYrmEXV8jMv2FHbuZJah4IkbBBMq5huqSt51q9C7TwhJ7CGbSOmDxhqSZGFzBIS8+uCQ00fem+kaLz/0ma5HkxOWS/Utwx0M1OXlY8nrrZfv70dnPcw2/7y+hcgnN/OEGYb5mNwfH3ipTG+BE1G5O0RPtkH/aF1KNmPXsDxjcMCRetlgIU4mBGoyoOkBV9CYI7hbZOlJOf+r5mPDDqqIO2874lct8RVZ1TXRjtSWdWIXc4HDfLh2UIhOU/9m1qSykgxbWv0ink8qmauoDMnbj1U/k9cgIzVEOMNMchcNNHVtKqLpA6tu8jxjF4HeGX61CYMfIX7kdMvHpoKfbweD0OK90ayu3GZf1YzSZAhVKlXWvmdiOaxR2sFbVc8TCftnRJvL2pC8xpT5sTaRiu7LaDWnTTezHFRBWV6VYyglduoVETKdtTqOJNDZ6QUpBzEa1fR20yPPepF+udzKnPZBhe/NU/lUjB1zMKwP5sMbjB0CvwsiDolCyJP+seamn18Dg9fyyCLWf9qOjGt3rLfpaDM/W8TD9rm6t97KJz95CpjFZduaoP96hi+gE+4KqwiXwC8s/8UJ1EQsGNqOrJmRJrQGFXCUciSGu0qnon0bLXEbAYicSjZwSFczc55gYcRKbZCLcMw2Jyn5ca+HFdvjj5GBIEq6TDY4XN0XlpdWCbp5X7fJaDwowYMAyYeVt5qESaGAK616bHzH/oUAcGZ3BC6MoOYvg0AHc047BT/GVtLfdIYJrLyRon0EP1FyH7YL4l2gwcSa/jffhfRcHE+tZSMirQMCbusMJCYS/JiCjWMowDw+XHb2GA/lOl7zfARnRjLZ0qdNeod5Gar+79bbTRtru0ODxlbQVL4WuLUEP2FzpAoJjbyKpb690p/oa7UFOUwXGmAEv0n6pTLhyHt6PHOWme6QMFWK0FeyuCsCqG9pzO0TxwRTQFjzuRFPaOrpUv4y2rQZJjpsWSgxSrgaK3zDRZ631V7fI48GYGSUZNzOGPmg4PnVfFca+3mZLCgutT3b63+fd4+pYFK+VeFv6akLwsYTpYXos+ghhh8fRBGp9tOagvz4Bmj2XI2B/N+M8ZARRyLprtYX6SQy0Wh5KwsvnFpZbF1HEXFS6Y9fg1uVib0c4NDk1IKdas0L2e9zVh0/N+efGj9usnCwsWXwcIMTpU6GKUYwz3HWRMBtCGsxVuReqzZh+4A3nhZ7gPACOf3/Ab+RdoHcOJM1EH6GtievWfMyd6GbN9FMoV30X5TLllGO72vUt5nKeR5JgheC+0cLNeeAuE0dCmnAorFQ2ypct9+RQ2tXCxz3gGF48kx1uZzVxRZtyu8Spvh+r2NgnpkcKttB+xkBRCF94evC/CXQyZ2J3bX6TKqlN1OleF7OvGOzcs/Pfc63xn00mM3mgD54VjaAjU2oEvrm88d6h+UiDXBW/xw7vW+HRVlo1rWhgS9Wdj8uvjnJAEAK8J1ldPi4Z2ar644+kj4UmvPw0R3rE1eWyw5w3mkZyg3htSvQ7upZ45mfhcjw6A7nPVH1iCRbJxu9D2dvRhhXzIEt+d0XLV98/uZsCZuv9w4rvm7W2nwoxN3BpwaF/AYt/S+ShSKeMBdG5HFZS3J7YlZzD8pgMtufgnhhtkg4Nnb5jO4mKHGY1qN8Tun4M+dOMP3Nz4Zuvn34KU4iy6p2JyO97c1x7OsWLgIvyA9tESSdYbJ//C9Er6ybWZ9yPD/jpLLd0+yefdRhPiAwGS+sxATvj+nbxXRzYw/mitYkR0yWfxQrMz8LTDo+TGUPudl2eZOi3vfH8maOiIny93nB4Jt0DUd2kJGM7sb8V0+D3CghA/675AEACGMjWDHiWvNs76HyvBQo7zb++gvZKf8pqB9YVTkBJKJU0NNE7Hj6eiXnNQF+muPmlyAxj3+iyt1Cs2zoVC3p+zfYaDUwfR6m2Z9eMSrSl9lO9paGKta+kWDJtn+5bOf/HmzIBUvTghKooTvhjG8aR06R7eDMV6z2VnJqiqC1ADuIpBMWkcFD2aiIJdJpXURPQPUizI0lQFKuZ74ExYsJHEeOgZA4GrE50B7wt2H5eqsJdGr70zf56vHv+1JfVKcC7LwboXmONXqisf3eJj3neTXJl5FCu9hiPlZS0Ei2mgxCmgcwSyfINFC5cYsPM7LR+tWfOxSjrfaoZiPaIAYgPlrIq1koa0ehPmv9U2fPBCMu2addoafpagIhNdnhCfisrmvB5+G61m+S8++mho1M370tscbC9zQ4l4XyZHdsMEwiuRV+oryRxdJV7V4u6XP7TzQXGj8AnkufHqSF9ueMt0ElzydFgF05D92U7JuVOOONu0QpvmabEiwj432fjsVagdmIeqHFPmdk8DquqCguETONqkQapQDjIfluDY4TOn/1xrwvTNe9VUL8GIid6dRxg9LdnyPKdfq/miOt0N4LF5qEQDOYSqLESeTEcwugZm3u0QzVxtZTUMngDjbr795+TYiocib1vgavoZDDAohM9ytp6J+uG/ueZEIRphdbaYJMNH8UjjTtii5rKpm9YILdABJ9ZD0XV2JmOW987OSPxCmG5Inu3Hoxw2drsjJ6RT7pw1bhiBihqPyhEI6hgus4Fe/zyOnjHQKVJ8h6/cPo7MjIpWz1XtkTDhY5rDNeIB5aPVyYm2Iunaw2TscO6BLCHtUBm5c4nkBd6AC0Lzx9sSv7jiTdJUviCvDZTplVPVvfEURJhHhNK1kthdNWJno1hWk618ea3W89UTBKI0H3HbrpSCiE70IwjP+1qJ8S1f259lld89hf/JOulus423Hs9bNqbkd/J1E6X+ptWbZLkasjc1tn8zfUtD6pTgdBxSCvXsh+z9HgZ0rIfZ8JHgzitWkxWKbZZeYPY/QuNXC0L9gI0k64csvAG1fbbts2HXks+SGWWj2YLq+F2ll/pG/vzQhsiNIyCbQ0Zio0xhvNHQaVNWjhjJEogUOlTDCMYtbu3zUZyn6TD68KtFUl6ez/UdK7qtaDQvFA5nzYy1BIThoayPQfdNuopKWFG3t82GiMQnEwN+g0Ucf8FwebGo6mab2wIWDnmqK7YGhJFCVChFAu4fG2NuUmtVpZMc2LQnUjSIoB/Ljg+fpzw+cs+wiEfotnrBbtJ6gIxk6I7CTx/okLSMHLZpiY3xYmMSsJHCmQ2Q83iu96uWWnkHN4h2X2zBoT7J38/3AG5ocwbe/DMbxvQdaSYIAAOctjzecjXiLORmS+ObsvfDND83sp0QsDjOqP9aTVmU8YxFBWWaVQSXosO3OQHeYsn8ly+aly1ro5gjRsQ9Lh38iqqvTnn2oqczUjF4YneBY0ZfOFHHRbrMYuvefoE58fxykr5gHQotPUgGKf8/VBCC4/SOTPYS789cRs9yYi+qkLltk125Vov/khh3Tj/o0cjQp5wn0xEyDsrP5okuF/HDfkLyx6wtrcEH91tiOsPHclsQhEBZ7rV/SrFd08OA50DzL33/gQ8AMVj2GqTeCvWX6pdXt6MapkaAxykr0vP5Prno8yrjcNOk87RxrJgKzxF52eH4r4IVx+n60QFPr8Btcp4gd4tzOtxlkYvyQRZNfL/jzZC06nrB5j68kcfDFLgVkoxecjRQsGIMuPvQsIPqRmBk5+cv40slbPZhvBTT4l03o0QAwaOqQFkGTfMfcWjY/9szUHmpYUkeMxAsEld+xKqsQyRZN28R5FbbY7h4d5kM/ZDEVQWdxX6dSOZkT6x4Dah6qqM6mB+MFqF8rbRxI45QpSw4bz1jnaBVh1dSKBFdgHpD60BtBCkjjkwdA43mjDSihCV1/dXgmtbk9ebyJ6hYR/8PsZNlvaZJ5WxCekwXf5VPhM3jFpnI5ocF4qo+Z7O1m5S633/X5+skhffOzbu3EoxTNR7w5jNNm20UVg6aB/Y5sVNbUX6JA+vIws7tTKVMOlEvQZ17CyYoN3YiByB8XKtLNobVDp6MpOC0vPyofviECBqIrlgoGnaM1DNrX6EGND3QfDdXQrTeigilMPJ5+6VysDij6K9ZUFhhZpLa/O0elnZfxUt9jYAVPaT7YTUuQ062sx+prRCnT6HoeX8b77cm2xrI1YncBRMGplouzX+PE98nrNR2Z2JdHGuJRYgVeBF97CgkEPQxbfEAHMfoAL0ILtvslgtO20eWjU2wx5sl5Sqa6o5GuM+06tOQXEQ6rLMZmNJ47/gwqLMsW20l1xQYr4BricOuT4untCZ5gUCxZn7iVsuDoxfEqCPQjcOrjU/V9TKvMyyAQwBTVdAUmctsdcMoTbqly02nvASHylqUdpIbW6i1xpZtLOBe89f99xo2K/FITGDxdd055ooVmpVXc+n4u6b3ni5rMUpy86c/v2sXjWiRG9cNKcPTPgT2+5uSMhcneK4k/FXfvUvjTI44D/Jge7B3cWixRF1zLJYgNJ2XvwV3Uu/Bp8xxYuQK1/oIA0BC46J6ZFWrMlDPo7irOhPr7BpHoCTQtGcb9OlHMHnhpj44rDQNbV9OZzdPtfS54sFTKec8cD2QxODcC7KI/36JyRc1IdXzU50VU6SEqoRAVHcImh0VTx1/Uj1PFfOirKpzLBvitwMuRguCUTdIPP9z1MnK1tBGYYUrOI7hyban0KnpvxA1Q0RXXaPmOs6Ruqoo8Cc3CPvayaCfQT8AJnPfdVom1iYuWYtXx4E6soGA/g1BdbU00YlBRpIMe91JMQhw6UmkQVhoYGTdTL98V7OjqE/MkFLMZmVwAF2WYKDrzf/bTmqshrhGY1+Y+Ys1mTU8bVN60iiaj4BezwOGsqujyG3XPuIG10YhBbAeCrQ0VXtqZ9i/UzsPobCY9PS+v0l41qulZWSBWKVY87lRLoTO2i+FapZ+yuvlQiw/YFmOcqRLLc8silPX+vq+hPGh1OkdXkwkJr+rUtfzIQpWQBZCPEKxdTgPj+yReL0UVG+FkDUwEjuo1qG/h6jpotBKl6dA53C9+1QOiFEDdHewHhvQxNlCCEA6sNgB6k5OrNTlqD4579AG8xQa+7L7BFmh5Pxw4JOTPvaTnAdtEL8g1i+AJTxTB6vFBjGudTLeq1sfPJHmk2OQZ3m+KyY7gB5qRRCnxEWgv7rWv5rn617DLqN/9T3rPzUNhlzX15tTP02jCxfyNMD4ouS3R8m0eAhzKgvQp/plE2L4if5rxyIw5rD4Ze3OyxgyS9ngeyQcKsrqJcwGS2VPzt6eQ0J+zG/UGedupGIwiLA1rO41joJL95JI4tTCh2+cegwGrjSUcw7e8SJO1/lMOnf1uQmQvN/MRexdQHALyjMYTfGyqaBJN7Jzdk0A9bPy/jB8q4Ov/oW/8GvOxzGVVpV6WClhzaKcc9CXqudsP6S/FJd0+HQ7tdbIDDxVCQXRzbd+xyqCKxfOH9301qlPyrQUx6w48bOxwPeRjDMtnX/m/a3fIu29HdoEzs9p3LSvstsTTG0tWixqNlHUErn0SjXtqHjLrJUxjBlGR+AHel/NTbXNOE2wnur40lwqIZz4wiZ/C6e56ymnxHtZPH1tdw5Ec7gUEPJzQfNbXZp9h46w73A/scemItXu5lPehYqUVCQZQA1/+YzPLItYsCXhdml3tz8X+PK8gaw3rlK+PK+TDu742gFwUZi4an9OIhUlSRt/cImFKbfiHjm9w/CS/Gym4Zym+kzXu4SqDkJAy28xzAEHYaVC3zaMoyhdJru1dq3uRF3Qe7cn3V1LufVJCrX1NQYsNiO/DfdQ/vZxCQrVjNW895vWyvL7hCoBaoFfwYGEFNs5wtKhbtClWJEFb4uf4J+MPWGVUOdYtAOLlFZMUsiyQJ3de8lY/lIuSqW9TPv6ymC8RHXG5yOAw0p8ToytQ/OzpS0+dHU+IwE/zYZX9cELGRFKucDi+GQaCrJpjRX4SK2lBn3cx5F+p9IQJb7iMxbDqLSI/R4rC94Q6V36rSuPfWludzPnvmx8vASze+SX0vQ53n3mZRf0jamtsroaDxf5IpzrWHYMdcUBElju2OwScU3uX6Rna+DwYQ0LmxM1mAN4oCR4vFBKUBp8z5c2OKRWo8hBbXlFDo9I8Pioc4lsuYaPJqCTvaF/DPlyW1KZzh5zyQ3oDucjINHt17k+/jl5RMu0fj2Ix3J583xKjvsoda2ogVHFJm6AV+NOAa43C4nx1TVF0PGOrdP0IqcxGNnylVht3V0eNxqVoQ8G/tw0YD+0E1g7cebJNTJH5dzbrONVkadkM9LhweOTvmMhGnx/tOLjib8qH8LjPTqIMxT+6EUHQKm2Ek91WvvYjXth5uOfSpxkYIAkN3rRCMDsl5RxQd72/tiBHxrQlNrLYMdyBHXW7O2Jwmk7eABy+md6n4+qCx9OZqrw9ovd9HV1JlFep6wht8gwiyolXCso8ZMqH6CzXgBPbYFOO5nRdoTpd02+hHrIMzlcKYnzYWWJHl3DePrwhTXRe85ieHCe9gh8GD2OkAKLZxIbTMpWm3PqwvqOA8jvbYGr8alXDlzDAl6k4Rtb0G9vdeR6QuYyVeFtKjFVi/NuwQLX8l0kY2nO10ODKVNXkKC0agX1fIQE3txpnjlIV9lm62Hoqwf+mszORTJvJIAs/h9GT8ny5Hr/ljd2yatdrDx2TiR1TMHqU4gdm/7Lf7bMQryonrl7vWhQl7qgaSLXuNKQBf7+0DLV6545qWjQKyN9umowjVZ9G/mVIXpo0OCeg1FQxb5Pd3QBsOVJeGwiVPlrOvwUZgTjNNZWgti/9Esw5hwU+LbRGuhsR1r3bBIFZ6xx2aabv9WCCpIgsAIfK9nb4Riz3ovW8h0yaWP8e1UEmkph1DR74Wl9t6+HAoU5kRXcrOh7lkAkbpuARfS+XcoKEqSDmTocAqd6s/HlpyH9NDEy7vYzJzJbZQ2pWmcx2E2u871wqfmgy78Fy5uKlObv55myxxPQBVUk1X/cBLWgNNfjqt8W100XJT2g+A6KfOU9iGNGTE2ffLbPvURXV+J1xc9bEhf0sLRRg+5ZN2Ul5glPJfqpRGSHAMl+r1Ytx6D0ZK+IMwGEBrgUel3i8k1kPWxujvUuDtbwacS6rIAOBS08TlWrO7NtP3O/jd09WPIrAsCoUtCKvS9jRwA3hHXREwgYxpvqqJ4OjR+VCx3qzeJGfh/ZzUGO8g16v5vaIKeaIV/ZC9m+c7BUkAcCZl3Rk0fvStU14LpsgwWZ2UyDYsVCb80CtOq3Tos1QVLaYqpLPAF5TDKDvgq11oXq0HNE57ME+dHCP5Zs/1Uy0Se43kT6gaEcqYCXai1bv85UZzuRRmGrvG0KQTMrtkw8MSB3zSKVyiws9wvSAgZ3nJg2HEfNHurWmbLLkTccN157dxK2oA8LreDuo8wDeLhMQSxJa+FMnqqbOnxTP0gW1vaVN9lUPCVaQG8cwO/Qws0j5MjxeH3uNeaZR8YGuOa7vua7ajYQKe2Om0l05gJUYG2/ak/ms3IJxqpsSrzs7x1DHc0l8aikfRSckNI07ZG+xJcWsZi1Uexw6T2SmD1oK+mNdBIl66D5AQ4F1ZK3mYmq/K2ApZLr3aJrbP7vPDIDdMdmjn6M4P9SvPJ8RSRhc7547zW4IfEbg23uhbjxFay/4oHHW/TTOuDaSJo48XVdPsmTKNBu66T1RAzv1t3ePjzXgWJi7Zn0abvXr/u4BeGUINcSgWhU13AF16XY5scuQ71aTOES7z9O4essjkc7/vGEmHZ78oYAyQq71+CFQhBpb8Ho8ljeTEYYj0H49oUwGdGt1z7BkNsdw+PBa+khaMlJ/KdhzAVKkbWkZx9Q0WjG3pJcNAtSGGN8D/Vnd4nRdI9qqm3CCS18i50iJbt5HGn0E7NRDxrIp1MuGYaajXEzpa6sT0mOCnkO9aucsiMBhVLUcpPewWUiK1f6RddYTrt8bNQuZDG7cqsKTHoBBJ6E2FNdHMfoe+fMnw6k2Fi5+oiiKWrevDNnssQHi7foMiLXIjlQ8yY7rzXUiojufY2aYenDLEejysad1Rz348rOIesag4pwdu9akABANxO2XYRMpyQuTmSTq37AFIxnFzB05j9wLwxaxVHyf/GbOwb2Q1Xhm5WhcnA9o6iV4lOToTJXyURh+d19MG02Ih/qdrLya8uEys8ljow+Hdda7pWlHulp1RKeLQguyXcWGEYZi3kBloRHqJH3FDC/yDRPGmJW6F+ugKs/k862DNb5bM8CsKV0OoMxWzONTjMuIgX8Da4YzliQHWowgxhxEtkNyJSQmDU43RMbh4SNcvOrU/Qu5UlBtxbHfnNOeKK7jbAN5CiPk6O2SUuwbub+MG8fkPj/c4L0KB0E7FQ2XlpGpaDVu+iADYsDkGvpofPAEisa/3jQ81NPJFv5oI6NOP9EB5xVBxkYJV6Eu1ogoGOzZKJRci5uDm4JbzkFK+xp2rIu3Fbfg0ZblzurNh8ZwzzbqsXubuvh045HC2oTSQc6zkKZQMQ9rIdhVr+VLEJhqEPLgtRGL3sLnSGCA+wgzWcDeW7PoVzynXwo9Cap516MUWS8+ekMEy2uTd52mAcFuEKPv23058KL/9qksT4tUen7x9Z0oYjlPFUzKWJeLyG5bCII4QWs4OzyH0AdqFzqcAw5cy57SsNBWR3lHEKyOX6M3KVj1oGCXsSjTJnuPrW0p3SoWNZuqM490MWgWq8cm12w4kMRWGRPVX1Zm71VSLFhJl4p9KcR0cxR4J+i0AlU0DKIE9MBvGr2vLwRkjpNaJKu6SpQsYf6I5cOS7sTg78ACJb+1Gs2eV2RNoxvCttRNbletWmZiKV10S2Um+52zKUBDsomMkQLnH/ekTPjOhh/9v7ucUVcuev7OVliGBI2urunAmgUb7gf4S5dYt1towJMenkzfj7oig8qg7zwxDqxLA6o0ZGybkiS8BUxEOF94zAyCQC500Nf6XsheI5hDBWs+SERSmmdTMaLVStUWvIRKt6KFo1UFCPwCDPChgki+rAg4r8o1PB6SWbkU8e5CrbpezUJBgd1biuh1Ux33vcvCqUrNt8dPukGmI778rHJUE6xGkXSDoSjvZjDmS6uAafYfuuR3Uj6EcCjs0Mx9oCnwxo9wCYO/pREsUqcUdBa934SxMOtfzzA5zmH/sr2ghDjNdQl7ofccJPKM1PoisE44JNssBa3E/UpMhPdd1TJMwaxWIYDIuRoWSMa1yQUpw42mNM39mr4uxbYpQSlsejLKeDQ+1en9ZOzQ/CYaXwpmkxIsm2i2u1uUHK0zBypU0FewSd1t/jIa3Wyqd9A/xhpGRZvwCwTxIV39pOiyGwhTsoY9ltxph5x/A7IylKl3U/UEnU0QbnBK5z+FHXYYCUCBjBRr3dS1R7igZJd4d87EmxB3UmS/4o/xW74OWm5B8BIw6UnzJpfZD7ZEKj+nAWM/T4ktW0oOavQxYb8u4YDPWneCZmGADX+dzApWGnfpZe8KnJfzAitBNMDFnEg2NAExBZh6eFF2KO8dw4d0lz9Y+2mP29sFg9kVFwuAEZbfHM5aWh/cszutFAnhmpaiGxd5BK5PBHL7LhqUtemYqVP80pWXmC+hsAEYnmMJP2cjdABYBUWGWi6ya3Nwx4RN7s8inls9ioVhYThjYC37CsV9aiCo+bo4GeLEfx+SyE71giIGx5d8ECyQuhxf5CZ/Mw2bqe16F5DEkxO49oIJ5Vi6NFyuhpJBl6zFHcrEW0l64IQPCUB9JtcKHyDFgx5bHUWSDa8i1bOxLdt3yklAtCVRBYKDeQV5Grqip6W89i+HFS930nlpIWlvwklHljG9TYWETZuWCfG0lZXcAUsTKuoIfT45jrYiMle4Qv82iuDN5pyaBlZ0jvW0Ap8pM9fMrYZUPlLdrwb2HyCaTpEFGswbjjjYjew76m0DbU3f2183JcS2mvS/wy/mThCmfnMZMZcl0BPmX/Li649AFwl5v4rnEPrKiPZ5h2LJSxjsf/DAxA8A1hgODJmt+P2IQ748snE3GtMGiVII0MKgD2xVFT3BdD2QrlLfGUeDFNlKX1pJ6VOQQ1F0032sqnrPYc7CLddHEbICFIiWbn8+YWQwqVmbgAilxlE1quN/94dSrZCdpN7WZ5+cPOAW7y6pyJ7rZZq8UeSUjsyhxNZHjJtXVbvKFvZURAN3Ib6suqBRoOV6l6k9yq4cpvDa9EjYeQC+xbnuMXOH/Ou+LT201sXEqCAFYfVP0RCevt9lz2bkYPASu9QDVDWKip6Nwuxh/ULx9ItCR91TIHtVxL9fq/of1gcs4v88rtlAvgh9OFWXV/7LVXqjV8jH3KR5gqKbsjW6mB8/UfXGEo9G227K7oOOckiYgVa2JvTzCPTovHiSSDLTOE1VeCChoPI9SjFEYyNJs5Q2SF0Bl5udr+0l9RdhMzODKdlwbhvPMi03xHxT1Epl3bS8bs7UYi+e8wHTtlRx0sakYYusl2RyYZN/7ryI5J9w1H5PopNVN2DuzoPMvQVCYTHH5otht3t3yNcdLJEzLnHR/AaI0g4PilPf/kAB3mP8P3K5KXzu5RAU7x4tlcBSlknk849N2AGQrPbRlxOR6z/0Ctk2ik8PJX+GXYzVGbT1QIQcFyvab6M+mEC6PjWdRfqJI8BUQMUHGMdTdrku4VoeFvJzYlR/eeWsGhsELXmXrW7xGFDUtWBlzKHPLopQW7JQpCa7Dh4HuV+E/f6mXvAA6IMqs8xsbVbW46ZTeAXJ7tk2+fo6KzCl475KlLO6UZrZq+TNy7X+yLFpOSBIPpBTh5pK3BHleqh4t4afmGKZhQ5BIp+2qF53ZV1yocP5KNbea/VieJfqEQN7tabSmklDHtNz4jj8O8bwYtsz5ueWgN2lX+imjlscv5Py8pk0wb3l1UHQMLOuuWpLmJ8JQ69n/7OgycVjsqaJc1NNeYHqptwsz9fC0lu3BHNKD3TEWQMgviL8z47z6LG2ZK7W4ljXELzhXYjZUqt7U+HPLLTAjNeNBlVlZ1cRiu6qxLbdh7dGLtWxXbakUCuFugFrUKXbVGGy/M3c0SETl0958iBJZUMngVxMPQBfteS4irGaUMEhX3xVswZujMz3VhrAjFw7qDsTjmVrlGlUPd8oJI21bvqUgxZZi7bOFmxhjwZgpTlnoquI9HIFcXMrev34ffnqvYkX139zkOqAr8ss1bZIqwxbg1D2UFVXWoyocrl+krrouBQyXKiliuvFShP7ES1svOgqsKPRCTz7G8O42pEwpO1WlAHaZZi9aCMkkSUpYsajpPBpLzBlUKNAz2xflMttMaBbUgAFVs1cyPq6SA4d3fkl0X24u2ok5TD/0HKiwbwj3GIBO4rlClzXk7tUxRAA7Uy/7yU8p9RuAnlam+Elm4Xl7HR0ZTJGB/LfQv8C9Y6u7cPgUgdMC/GAahxbWW7Fi74Yvs5ai6AlgVOzswSIEgEqh8OIckhe4T+28/bGxbgAvgwun69naFoy2uaXMpT6MC93fOlFEs7WZ8AQWe0qJrpa7XiNw/whAfnB5H9l59+tsGF48PEVHMCrtJPBvEXpm8vpZNNW6Q7TlUPADDfuuwV4ybL80mq4KuGQVna1t1cx9MuDCWmaEHuK6b1/0h0UbJYM1QaPbaNZ8j9WCu5TFJ4bIoww0pSGTT/Acpt1XfWtRuwu0Th3XAxsZJN9i5KA5qFyC9m/HIKM/BTHul00WDcIvoCTItScL08fdp8GOd0a0N9tTnGdvoav1MEvs0I4e1Nxtl60/e3Mkv85IH2yCb2g6HgsBgRfQRbQJyP0RgiISbCrmXtlWEo3i+itiXYRGKVt+zSgmOdFZGYbY9rFEzLg/QcA15qGt5jtDCLLtr9Y4LmkZHaTU8ct+hGjQhl7sUsz3iP4zXbaQsO/vFLh/V4GtVK7NzVEyc29dtPzKe8HqQH3QNQA+5O57uQeXI0SBl0Dp0VFtSfXsnZ4OWOj0oQlxFg55+0PGhHbnA33WBs/vW4JLLO8vEWpKZ7cBX5qWi/w2hf9au+Ggzc0riwe27ClkYgFNhP2JN+1jJwmO8sXB1MljpVLVxlVDrQErm5634lZJFJmGodAaUbvCETlb9Qqlaq33bAJ7XkItBdG+i4YvPu3rOF+YAtPMx/nwYFEcR563G5WAAB47qTRgGbjzOtjAJV6zwIl8oaspuVwgYibLyIUE9wTwj8XcuWhOVs1u+GS4X8OiQMtKhGu659I8+4bCV9FX7f8tj85IaslWvdCyrk8/DMlgTi+XtT2Ns6dQewAscbDLqjlUULSZYxiTgSSchRG9F3Fby8vRs47QRyKWthSZ6tkQdR9l5ndNDAEI7Gw/mwoP9KNjFBPTMN7NFwmG39ZjYo8ATnhJTSxQZhXFx/RBYSWt42RyWTarzuXQ8PqSPxWKRj7RxpLWZrqm3yN/mkI6yu0a0mla1fd5LO6w1/aCon6sD1bWeWV9agXmgFyKYO4U8BF3V98PUSzTjLPoYVzC/6hnu5XtvOqYebBOBBVqMYeCAesHvG/tN7xmtVHM8gUsZXbgoEPcNfuwZ8zyid6wGtYDyaOKZ2ltzgmz2OD/u5cWO/SvIrp9SRq+WyBgy3g+Jk+AS8URQhmR0pwRCk8lRN/+pspPoPl1WI2bj20HWQgiuJ6pLPBUvKlnCbKIbTqvC4NEZqCGs/BZVmqZ7FDrzt/BDkxTCOsK+tYR2wQqEkiyUSzl29XOswQYvE0XtGkhBRFCLmFyaIKrE3gcAS8DU/e+if2uDT6B1hrWpUz1UUC1wLcinvc+4ZNI7zX50KW0ZYCSElMtegc4hDl3eihKr7vuMptFPnDxqordSwGCaLguVwWOEbscuI1G34p9q0LZFYIETY3deFpXt6dTMlLPlmflXkSwpLoBEd0/eInZ7VJRbN2GxetKDZGoy/qOO07K5mjcS9jh3Snv2aQWJUNMbp4f/hFkC5lYxIcsiX8ENlOeQ8iplWyaSxtIPQm9sH61w2fjmElr+rBMTGPbbq1fiHZ6HyMZQq3SI6TApfU2kad4pcOyhVqMSnBjsfJihRY8ykV8Ds2VmU4egEWOGWJvGPu9733Pk9xRFp5835gcYQmM0gaVi2+68mka3OSwin10tYz5cu9LYN/KpeIQbSEYca2hluiK+HfNqg8tR1qzOhXDgijXCKwtuVH9calPYlDIh22XybVWaL2IYT7OIm9uJC71M1jztE9mNV0MM2g+9DRODk9QcZUR9N1tvHtUtdFlFgSzBzGAOiUKTsMQDeXi7HHmd5I7YJ5obZAaCdWI1/uYmpvt6+dx5XqJWkMCed7BRERevA1KkXB0Yy+7D7I1HF/XmfJMOJNTpNnlIBGu5eCC45B/DHaC7j2Jt+3E8z6c1XqvoMnQjQKo0FgIjf55LE5d9LFKMvX5fN4d5UWazosl1KlXXjqXaGXI/FRmRFLGPdHWK5NhLuyg0Ypuh1dpyz3AHHPr16osh4Y8P8SFIsrFWFFDeeGCFUPrfVCM65TL6Rpr1MAdrP4tAzcL+b9yNczZNOm1athP5DsaeuRTiggA6JU/JIx/GgII9KWcnEH6Jtd/2MnqETVoBbPLJOjgWJHneZpdxd3JFQzjlYEAZzZrax75jfSVdWLr+e7Tv7u3scyuMLoxw6MImE37PoyYDY7ZRKQtfZ/NxDD47WtTdJWv6yqGbtFwOiA9d/w8p8s/4UWjh4mOW+MvzICxtBG7RX+RD1OiITs63RiFGZnGmChD3nzURHs3/FWp5I4gSOni9ELZhKlx8gk0bAnF9g9q8KaFBgtDkKqZqYJKmIdK6uaxSpH1kFvqVdaBkn/1DF67kYh9ji0l3gTN567IVKuxgl2VFEpFVjHfcrgRdWSzPIA3kAbD8LQVn+kq3mUPkydsM2tDqwyRtXnlBkcw9qr0hg17NsYnGRZoOjAJLmGI0nSVNgHUO5wFVoOyKcVoBhUECLypPPRXNbSIsrwHFt68FuBQR7Lbv0H7PFGp0m26qrCqVHejHrf0otnJC3jW4vUo24wrm+ppiMLHsuNRjUZjg/XbM3QilLj/63QOqkN/r45ZiW/JntU5JvsYRTy92JhZFxKtYh+Yd6JLHVpJsydxR3yxvhjW4N676mhldh+7Xrwit10H6+s5Sf8Y3NXhBroDH3sK5CuaWL+sEU4KwVdkyuHVjTuXyvtJDSG35+AL6DUDlGLpV5WN8RKmlOA4HEl3D9ZqUR6XI45dh/kbhPzeF69u0nEXE/emr73g564DS2QppnuDHcKCHasx3y6eNtd28mRURDHm3jta03ZXJapkDnsXcFjU9kXEvAwxEL7dbYTwAEIxOK6wPWDd3eN5gvscSi9U7TmJWZQusZtjU7G/AqTW+WwtmzwAP/hBvLMP/cE+ttILva3EgPMgRipTr+bDiPMYt/C7KBQcmPjPSyVY6dkv2GeCmdvngYAg8JDV0qglST0e05qVVUmAK8JjveM7z4TOGbPDs5QF9bXo3GUhmQBPZ/5M2LWQzNiGKzEGZsFh/jD/OIcXBxnd2armOJQsvKfkNf6HjTT5GVGDbchen0rEk5UjtF4dHnwbWyz+FAvGiYeahsMfQgAmiwHjWRlgsHa6UgmtljuJjAM/8nY75IiOzC14DXZ0TQigYn3TynPFZo5VbY7hY0VjjvIuNcIR0Hm3pB32ez4IdGKRCMusTFlQV9UOl6Di9dfT10BfTta5TCat9QEWSNbGMFoOeY/o8xZUGwx01sBSO/C4a9ZfRcYsS0GiV8S9jN6HvtLgwVT5os5ER2PFH4biOcrpbEERZxmJMLPWh/Xmq86+aPaG+14jcQAknP/4/g2NjendKeWNQgzwWd3SAGZ4PWy68zDuGovswVfkrLYBbyH43TVmT7BgycYcRKScfaykE337Pp57Olmi5E22U0sIZmM9WZ5Varb4NPel7R6l2Yq2kUWznpLv6UCSBmzPa3JvEJIDJJq+qBdegPVttfRtcPCJoLNcQBhiO4hhzzTEPDHoROCuyjLRYKZQrsnXEh+hVUk1zqiNwsT+MR9FpLhmtstbALthSc4M0q9ceFI+3bmknyFdoR5ZSVPjXyxd4aFzjKaMGpcwwxCOASHJDCmAvxLiO6VTzQ+kT1ckYRlCdwCD4ziWgW8gWsYEWzEz4Ntbj1RrjLc167XRBZiBfQkENb5gPiES2yTAO5G60U4rbU52ukKsY6RRIKq1k1Zad07WniA3iIL+na4ErElhLDnT0QUM4qvCrGZpQaeKkkY0BwAG8gSAAWJ3+CDoFixwqoy1IUDLxMl4rUtavfcpiu11UxWNUlwxUxrR4enUld6WgGSFWN0wU/KyT4iqOwynHcfjvgM+DpdiQZT8NnB6pcI7NbqubRu02UMb1r5fiqqTJbYz0tzUym87ogbG9EEGiIZQmeG1Y2lm4m99KqbOGzGxW/ocFvNuzwOzVqFbl4I8aRdk+ijc2ucXpiHwUrBr5b29dIXbCbi4LcuzjQdh+ptjmRYOSEGw/pxEW0/mgcJ7v+OmQmD/l9sRHLHvCYlWYsa+8YMjfvsV7wwT/FZ0HOgQVaaLHjdO72Jdgq43jDNyVlL4iKCsZcMbqAi0S0R3DMsSJlQLUFj2FnMv3F77DcnW+QhEZjaFCwvpOJMG6Yl8l16KIkPXL5OyHdQ4q1IkXAjbIwxmmfbjdXuNVwxL65KIpJ48kU+RsJTdAJy5I/mjMwNwJKP0Eii3fTfcxN+r6nJlgJFBSrb7SHilvHiM6tqQ8ICSgZ4Rb36T9D/aDJCdYPiiG9m7Qguq2lC0C/l8Amb7LgnK7wYGbANfbq8lj+NvhqWgfS5avjXUFUw03mrWRY7nt1Zh7LULyA3r6pbdOmmcb4mMq7BxmWM47x/mxzESyNZJumwY0Tj6eVCEXVNzAWoZi6uyYQjD3wwzW/lCMGi6hzudvSf458ZMQ+UPtgEJkPGjIAiJh+wQ6j2j8wIGiAG5Ehn+zs8JA1S3Z86Ax027tb3jgIAwOa1m5cehwSaEMtosBAXtTlM5iKFL0j4KWCEdtYYZN/BtuIgjNdp59p5vu1aO3pTexlMxBnZtJz/Lj53M3mh/+OrCMhYWdfpl83oMEewVgFi3NzsNwI/+wQBvIJL2aaSstsHInNd63hVKHN28ZQ7DI7ujruhazwtdXoXlbeRCodUrToXEzqn5abHCIiL8AiDjQdqnNb/2+ynaEAVQXs4i8LLLvXHALU43mJ10Nmun2D4MnwJXupew08lBL/mRIXR8y9j+8pwqvG2OCkfgW7ra0/ZEX6PvCew3rNko4FU7n4GAcuk6exgYBLQPkK+1HuMt2iyKKX9yZAMCKL672NlOP1blgubDid3e9b5n1lc8kXJkd5DXVjJnQ2jRSA4i/tSbzbx4xMx+zKgCYPcH+UqKAEuCwZ7sdYV34F9u7URgZ/00aBJ05pLHNYhjjzoMoNvLo1n5M/0lC4x6U44qiFYPQ4LzbsK7KTVwwnlPoTzHEVoyws/577mlCTMiRqEQrPwPDsT2I5rDYBW52c9+NKjV8DeMqis0RgAqfVOGsDcHI3c5RBeE5AarH4sPK9ztqeVJfYcjbJD6nPhMZaXRvcXlH6Vzq04kW3pcJD7nRfliEEQnsi9FRgWWZufr5rngjL8TrTC8B4QDEuSIJhH5JmY5xgpQUO6DsMZnDxnpNK/0CLTCs7Ioa+I9FSoN+JUToTz/PHCXVWuRfMCB1v4n2P36ekOqbS9R8rdpltLP0scNUiPvxzH7DIcaOWldiUeIRYBjQ6j8IXZ0In7TqGyJbow+EaIr93lWym9ocx7txMp+HvRqXjgSey2ZdDlf7i5NGpPQE9fhPoZ2qhjPgQ/L48UYOgfI1uxsbawIaxGeE/C5kFhCJqqJW2T2iLdMtEIdfBZ0TVUf7a6JP1khpsNKBcQZ3cInyXrZIyEQJSTaPAABJsv+CNV0BNaxyce4JBsvUGMMCiRa9+t7wz/TnZpLm0lfLIwYkOrmo32bcbmio1cNlS/JFeQgbQ+YiQoowHt2tqQWonA+zY9g6Y1AuCGI0XtQHK1XdOTHoIqlmfEF+CEp/clAXOMulPC2PRUVBu0gYjG+ggX6SKGpeHRrxBvJGrttltBdeKEIAttg4Nn02udGlG46mcNK7cnXUpvF2wrn5g/WFj6M/uzTAFGvaFcWEE8WKBzmexKQ8XB+6LTYDE96UykuTPjLkRZ3ANnf9sJnO2OBvZqmb25pVYAD35OsqpVmFr4X7LncarXqcQMqhOHmbOzsJ4H143Cg+ezXfgKz7u7npu+EzXpEexGiS/ugOpHhAicG3EHp4wEPJ6ZJiiBUWcdedPE+o26R5hu4IDYAH+t7eemmkPEvSV1pQQ8iN45ibuBswsdHpXS5Ji8s9MD+M1x28D0BtLM2nozezolI5/j8Ei/d6FOxAM0aWJsOY8rDROzCLwyIINBVV+BUS9b/uTJY1GNibPxXsY7TfuslJzKRclpVAl9D9aJ/h5bzRjkrxMZV3LvN9QVjsQQeglwNxXQHHvs4EaWWd2sTn7ipROmTwT2HEiak9PDo3va/qN3k18I9BAGV1hGKgq4KJ+tmBpvm/1jvEg9ZopafTX7IBZ7ZRuHPQ21UWtN05BWT+MieBUCIEYw5Y7AjiT7xH3MeA40ivqFvvyegxRtKHgYzIga0dRYdaDwnsIurphl64D/a1pbSE5IcQjGJHmDeix7rA+K1jwqydS2Ml6cugsamFYgPgdygBzLAlUQ3Ry+lxjkn30Ogd5qIpfWVtsPAKBUqZ38nsMRiFrPQrZeiL8/wgOGfWm1pfI9SIhhqIQowoPxmBgNbuw0FE/m4sR7QEx5Q+cdf67VDbw8d12kgmgmPlqW2L80NNGr1BjpJXHzIvMPjSOMZ7fVEPDBoh3yO4uSEQufr4RSyyQv7YnkpnYmx93QWp9skBBEI+qsW8BiczQZNp9r5ERHXHtYUAfjO231rIYeXZFCOQbf0I4+h/3lL+u+ah2DX1f6hj9UtQ3SzRFIJvFwqG0gf4H6OnxwwKjZ/TSKWfynuvsTFHIshxdjrVwWpBxdSv7kiLovpXhiE62Hi9vsmEMyqRge/l0LPCRJ/ECtdcoBMJT0HoglWMu+VgEp3kVKKlto+L2A+gcMz05h6TQhA4JoL3R4dJ+nrTH6avOOE5TSnxe9wwTgnTu9CO6W+qttCQTaIh9+m/Fx/eUbbCZdLGAaFJXNE/Txu5NELnLlVWIPYwsAbvfpCT646Ry+f7iTAQKoq76/ygncXN0Hq5xX4nKY7K3ZUfAKWFt2bCQaNZG1eeTuS2wxzgxCnJwJI/VR3nOL3TgjL2xjXh8wyVQW811BTrKACCAu7fNra/S5R6DKdNZ4ipxrtDOwN8vEgtg3ppu84//16cOI1Cu2/GcXzwu4zVRA5685iJVbxFBxxhWRPLEa+mcDBpP0Hja3lPiNa2yK9jRW9xDygTrZVoN3Fj+T63sbAgwSbwgKQovvDlg/DqQcW7SiNIBXFEKrjzg8/dN9JD6NtPB3vLBzLI7USgg/JYN3Au0QaQjDmm8+gzTLjRwpISJGfBgMiK737+Xxh+cZTqRmG8kfB79Km55BAmqbPkiJk3S6Hv7Xv8p0XHtIVpJqHnsjDY5mK855B5EHQBdMCkMrgHhMM4YHsMYhcg15bbyM3D5ejS716/RxamquZ4gaFWYUARGh+1uvXlDn3NGrPHPtGf5Ig4nPkKzKCRMAFwRZTme4oYp/9xiSz+62H7CwNRTmLruV89LGEBXc/ZpQzF+YfAc/Hz1Dp49lzTVMz64tztVqeYwJ1PIXEFUtpONNDNM4eBU8d/oveSQ/e0mq99svsIvNUHlNOiMkssAnr5EDhgpzW0IM9T5107e8kbn7o4/z/g4jMfBH4yUdSbmjwRtvsRZC7Q5OaoYX71cm7+47+iHWRYS0tutV1sTR03Y9cMHHA7o2ue5FLLjAFIxce+V8gCOfyln1EJA/9asIIX7IYXdaUen/Uz4bjEzj6KaiGyShpH8D/42LT9KlCL7RULjoTF1GQ9QOPFz4w1b2Y2r4zxnqqpw0q/YoBR+QSdZG8XGv6DnVDS+QGhJPbseEnz+DcGTvdM8bAeLBKmhiHw12j2gNv8nDkHZXe5PaXcFaI4bJmfE658I2jz7YzzQTYCtjJ1BkheApYJfv3u2zGvQrGphFHqAp9pY42Kp9zbjlipoyvE0yTwUNS5XuJEp+/snZbz+1BePF+o0FpLBgGY+RrnK/fHjAlgt/MKndykCD2VlT9G9BYnO3ifALHBngiBz/h/oGg2VPcVaFElfRsgYlfBmixrng/Ch1ESSme87fPriSuFAiJGf5nZEtQ0+sHe9ej84QPgDHRMwuHSNtjKgBjCEJZjsC/lutVcI51rclIol9qvSNRnxQqPF4LpLYksoaQZ5uEWQLs85ELhDHqtxfHGB+fmxWoua/gEH9jx1cFOgM6Vlf1GPGUh0cWkO+3wrA2zR9udYR5hieRo9gVR4nSdEE1LJQy12Zc1FjP5bvM9x4m1EQ12jncbpARFN0zmeIyGQG2d8jVaT/vjCqp4EZ4OKU7VAsN40pechj+Oofk4kO/+OX0qXTP7VdPm/kQ0iREKTrY3Kjy9ITIyR/oJ/hA/OHwzu8I/8Eyj38pvwnvC1+f5RkbUllpcYOAtCtfGmaUYLy7JfVjLZRwxOH5ZC/JbrRXsswSq/mR0RWdFw9z0okwUOklazcV6wDWb6c+Qf1SwOovTtKYMpB4EKMYscKm2ai5uh8LIQexOsAP4zEtT9unVJZNisnAxmTeoF0ImLtx622x46FwhF6+vfS0crblFg4SKitZHf2A6oqb/NHDHdoor1ygICp/YkKBgOBhtqyzyLDSfElNxisyypj6w0ItvZKocFfbXPi7ncU08W5fQzGrtO5B86xi3AvgtHJ4BYg/Cn9osxwUPkH26eLY5If2xuSeZg4pGyQcmaqYRZC5AqEjZCaamIiKMZaID7dislf8Woka2k3VsKQct52gajG3HP4nV+OIJANEePvNX/PHrX4ARDHOBlNk7T1cLHW9m5ShXNgzcPwtavPuS9HsPIm+vM+vfoLTvmOE8SxpHBKBM5Qx0vjt+n0rbxBFzayjWrv9C3Wg7e9ogPJFHnaTGoqIoV1YNsLCt0ou+irS4wrOZzoeQ9x3JncUHALxxUl2rL1QT7UxFQqH/lcwnC+l17+Tj/n/JI5mHgegAucVIu8vnXIRawPKIwznBJqvhxedhk+k2w+ZjYbsvrH50lL/+emVZUQT5lXsYbxIo2Xw8hTzCo3BgObh3B0NHXgPt5LNbg2wFONkivqG062K2ElqjQRgKC4iHSvJpEz7PJuP9hQNGI29HGl4CPnfVnNVpcrr8CiGN4004T0hdBKICbHJLGT2rIY/5YQwh0AEtYW2FdDG8fW/OcpjE9yLtwzw7YpttXm3wSWidqvcJTV2NVliogN8PybNzc5DcIyBocCnZVBb8A18PUQrxDYHuKMRrpi0W3ycOjn8bPTABmHQApCZkUuI/b3w3a6OU5m4zq8rHq2zSQOwVe6cQ2ScEFA7TTjR/NoKzTLYutg8Vg/4ZRAySmfISoN/j7QTDvKTGU7Xwv9VM643mqyLechBfBujosB/525mZEscx7oke9cCXtMedkA/DrbyUc5dEUNLflFLCi/klUVoKrsr/FCEoffe9ysyuB+IKcFyyGxFq38fR2irMlZVFuEYFT3gR0ClkDWbn1IoEzMWFAUpjL06+Fvmf/Uk6r21FJrKmTJ4dA+jCuWqM3M2J0mZqZBFkJcWvfibIRQN4E+t+JxOv4QwnApCdgGLuuKWvOEbE/dbf6P78sXwwdi/sKLm+jWDpPE4pGrhsq7c4YztskUsJiNc2ACsKVxc6PNAf/ZGbz18PBkEWJ1e0b5wd7ua3HSZZuB5m2kcoV7tF1af/XnrEb3cZFNDAvFdZLirHrz2AZWuWL6xVbUaI4OknhISC1DCPOj5OGi0XM7OGp+EcCk8eQXIGTSnnulebozRf1GfXMb+tUizY9EsVxoTeEwkp8HnfvjFzlLnhd872UlhHWeMY/O+r7UdV940Xqw9nNuRhhBbuT0UzKLp59tuVcirvpS6GNsKuGAC3Z/Bjt4+jx1i3QJZ8jFI0q6BiJRtVNNDasw6f7UEVICKs83s5Qdbs9aKsfqYXCd379JJnTGfNSl+Mqv96NkL72i9S1338zU3DeTb0ih10FHzjwPuJkaAbLtLL63/DiQ+dZVoTnWUHR68X6vCa8AG1isA6BoCVCFgqzI+4w/5JeinDujY1RthJsOeQMnXbZOZaWZcbbVE87xhUZtykNc3BSzGWj/jDeGlpQwPJC7v2IaTdTffj+2Dfzi14uE21FOfkPiB/tkc0FwPFqPNU9shCGytfUSjf4mJz2fzK82EkY/Dl8zrRdezOdbOJu2ly14xrnpDXeWCAddCDDZOePLlqtVjivzaddKJZBeG/bo5K/Cqy1GHmMUDxnt4nzLPdaLZBHapOiIYt62wDhkaBpHfcDnFimtmlBUWydF/g1wAlXYKzugtMkwWTGbsv+tctOI0awxV7mJBoU91wEIR7srkAv60wAZtNqhIvE/SSfg4NCf+ru/zo1Y5yWo0m1fxEIydh3lwrMxxTUlC/0DAxIr1/oXEEN1KsLUymWmBjXjSU+biSuza7sS6fwTm66ltkezIHk71dXLi1fmNTTbCg1i0gq8yiUdrhSqD4Up+Ydgzsm0Uu1Qwp2DgJlx1/BHGD2rnIbcmCYDkdCk6g8z8xQLXw1cQ919WCABQv3RVFFpD7zRPJwB8+ZDE2xx9OKfnM4hT6tD4mv48csTYK22UzxpjcPnV9aUEXibzVPL07skxApG65rUSXBR6twpfSc7jjmYD5z98y6UYVveGfzKSViDvWRXMYdh+BBdO3k6xSqHBJQ8X80nifbbid9QKJ1iZkeFfFTTG7659TuyMeQNF5ZfxZTKPSQjjXxvtQ9sFhUFUHXfG85GIO99RaxdwIXao5hMkhRfbgIClXjuyFnjkCwQlR+sPxOO62M0X4czeo6tk0zUaNp8PlLVbCd+CJyG7ew8G399CJ4a1mP5vWzlDf3rjPhX5/MlkOrg1BCfRygOuq+RXM3y2FGkM5dVsGAHB089PGX90d+Q9KaJsCBfjYGaM12ayCIWpAaySisjAlJHo+ReQvqIw0N/iE6bQ665EjSznXaiQvRyRxys621XbjVjgvOCi0sx1DSXHGUeUhASRxYuNo3zNNEcr0iymOFOmYwKxguD2/EFIlsYFvLoF8/e8UCnAkdXMlxEk55iYIiReWhYElne+7IXoSmhVeiHHi8xSDCGogwyPjPlp8mxoH28DTW3gaSSthrl/UJtR3K/FY3GsweO7vPLNwP5YIMh6B4oA8ypzLpBIYOxH47fh4pMvv5Ill1E/IVqyIsxEjmcG5Au20pzn/XO8mc2pLsft0cAtSRxb+UxJrX9DH18bef3jeqqbyVUuiiMbRoksiYyKPmUpi9eg3vt4hrOLmKF+ee8HbiAtono9KJ34oO+x32AFJVNth9f6p9CqZ1p3GhMoDoWv+2tXSzWaDFRWo7+/c1oWQKPq30MaWpU77RgP0YqLOSZVXvUuzMrLeQzXZTwsrX2DoaloPKNkSC161Gs7SsEHOE32/m6I3Zhm+ZNl8sRIitRGk1V+4dNz0BFObdBUemMQSLyBYY45h21IkLOl7M+KbEeXt12mrZLt/xA4+S/mJ0s3kY2IMGHOIeGoYx8Hwv08zjCWW9a7ufF+4Wv2dfjquGgjS15PxOOqGH5c0UlRifDiNw15bPT1uRLG3WPoNQlK+2kIWW9Uh0FQsloZBRSHDKNqBVRFgSNogcP8saJrhFXtD7kLuy3qGb1xd+6fPL1foB1ce7OLezzMgulDYf1sTjyZbgyR3fzVclrpMkX9UlkvtRTTITiJRGH6SYS15JmUCu3jhucA2nf7aCD58Ij2yygSODNrfr/OWl7VLyii2Os63drMKCaHCPKcno+z0OqBhtWfD5aVdTvYPJOR7XACKZbBLw/nsLtfrQD4FRAlneg6E8lQgB8pRsboa/RHdNxF3rYvxMJV7aScwSSExgUGbTxkG3RcraANZVYWxpC/ARZp4KC6AApP5Z4wLSIMc2GbENqT4jwvgzsBlNgsRHN1+LLtGnRaszfEDl3NoB8Ix/FMwkKVbnEWf1z6m2W4QuaiFJtoCR9B4VoGfl/bTDAQf4PCb29b9u4MYht4jMTyf4LGTKnjjSikRlrdzFf6Lkkk4fZ0x0Zl9L/P3FS/egqY3CMRy+J8Uyg04uPk3Z7aPm1ZHUqdeK+swY1JZG7cOjrpAfIFz6sz3iCdyymYQXoLJkAjQx9MPoaOxIJis5WK+TV5GdG8WOBV1z80sWAJyH+cedZdUnVP7F4qXAnyi7IomOcGAxMT9/PWnIkSep6U30+cQT7DZitXlCxZ10naFtBe2uHSyR+okpR+Hrnx2Y/BCsX0au2wb2Bv2Qb62vMxHp7SUpFSWVS335jes78KzKFI5dUDsrXZebaL+r1Hc6hgFZumJ0HiH45jzdkjec1RnSl11T6bnNF8OaA4EhxWjuBWI4dydOP79sshx3tSxZiPI2M+m/WNS+8jdB6pmWT+bDNtAhtMAETP2EktUL8T5wRsvH/xbVuJKVYJi3ukmAC2yzQVlvAp+CwljoONzk7P7H8g8po8g3ojhdyWExfO1aSb746Y0JRSun/8BfRnwD8lpIx6W8XIjRUsKYHHnGEWiEj7TavTsmjRquAI3VpIz7Hec3Ie6mnu66dk97Cndb9ERm/VxDj4/PVmiWXe6ViH27yseZKb9U2ulCJ/DaVC8lIYUdNbJNZU4tVwzpjjQ49m9gsWbaGqDg3xeZgH1frgbs2iEkw5VgOKME6KlAl54+4VrpRglPuiuIZyMlfw+h8fohvwaV1lb+RyB0TLc0lE5P1dYJsQjZyt93ac9BVdG2NMp7gNtfwX6ASwCPBZntXTnVZL2Rn//L5ts6ExW9QWd7S5dfgltCqUP0SuyzEuCCCmsuAt4GSRqknVSWwTCpVeEQ9lPgoGcstjVuzwbxuzZsYgs5FTIA178IuxfnYzANTJWitrsiffHZ9jwmBKyZ9hiUDHRpX1il2jRcE10ihFHOk5+HMVsFRjJOo+GfZRpVANODcmyVjVu/n8arj80IwqYhC6OLGVGi9rh5YGb6W1apivvWMddTwBrT+CQnPRtx11dbEY0NIJxQZ8Q/U+GZBbomqtatOt3YjcAi5QuKMzOtXjowxPQquXxI6dVEF/6ihy8VAcwg74d0Ck/YjlBD/4eRwUFqF/9HLQ93zgCNF4eL+8CnLPX+TMIz2knSrTnEI+LPJKUIY08kPtywqp2yUx6HvkbV6fRWLqIa9j/rAkry996Ap4Mkbx90QlJoHL3E9fnCCD6EYfP1DYvFLlIQheFNIdZd28QTlf0EY5vMMx3N/tYeqzRup52adSrecpeD8MwS+8xh2cB5nIwKAcXLDiL1Z342Lro/4uPHfqwKKRM7NmmDY2m53XTBycEf5kzt6PVXUailYd4yXkA3sW3ZInjLYADPTE1sk2WY6a2Xw2969ENEoCAnBYcoOnF/Gi98nWG7lB2YjQSgAsZ24YDvm1Dxz+1j7QoZi66q8MzoSKRh7jmV52X9aQDnsHr9viXFTz5LMwmHF8qpuSgnvQmnU3KembLIvpDg3Sy9ytGitSprlngGMlhZiGYm2VLaZe6VjH5TFnw5vMmSgY89IL2NmhswnNi5Hoyh+5AmDYAaru49F696nLXBsTmrarmprIptVznB3pFbqOc8aXy/RgX5QWFFjhKXOfQmnuvH2KE5kdA13u82XSWk3+Qz1y7RoXy4dzDS8jnukMW6dc0IlXpPfJoSPScZdlrHHbLwyX4G/z5KVHf+QpfAEhXF+1AECSUbj/BNGETk94j9QVLwOEkj0Q5z7pq+UksM7Bum1HIdmHUr6DMTyIfjkzHiruHIrDgzBEJaYuBTbxGWfdQf9OkYNywFuvlVs353SjeYEqXgbulAHavt8giRVV0zYO6zMWnDvJAgAxIm9vMjDKXDXyRFrdq6yMZlfp6re6c+HbVdZOOpiyJjXI3wjh2YqPixtcuKAo4KV6ieU3EsKUQL0UqRvAlsAUUtYwoNzuc6TnV0o5Kq4k6uLUeyTH2sNm+j8AVxVnraxCbnEJApUf31hGBVeyjHZCsM6SriFm2fAAd3hypGKC/7QsN1TIjKgy/A0BteIiSoMSrJHPzCoLxYgcipBAnW5uQBaHCv24F8YzP0bt06Nj+Qcn68PABU332vFl2vVPPPWpGhsE9k7pBMUDbcryQUdajWNWrDUUHhHW3yL83HJDZ67gn4V0jvwUSjzDN19g+em1OsBZphDtSgSJhcKLRu9g08D/fJCXZWwtMrIVX0LYmMpaCFVe2rGb0Q/L1lob/gtDaJhZt4yeBsgyAgCk4urvXjZJjzdB9LjTBqFIyjl8rH2mbKDYlF7gZ3WGag/acOq0+jCte6u+6FQU87vITjetHArKqC847+K/zWVN73Ywp2rlyMDgHiEfk1NtYistKmVrOjwGVdr5JwmZz9/M/2ssAfzTrNf5XXzGQE3oG8dOYTdU+wVYOLwREmIY9qkKwwTuCX8cYkEpvEbQ+6wTXKLJk6uTozLMjzBT+UnjDhcXGai245LxA4kLkvFztMXUDzrdjrv1xXQejlm+M0JQEWc5saZKsBuNNOCKTaYypsi5JDxek40GYxTHlbuYnZH9vvbOs/KGE4o4VesIavTJA4aDa+iAhUK5qIIt8O+R56PtRoEgVZGMp9DTNUjzN/Y8n6Liu9Skiij1Z2+blimziF/0yBcbeVV+iMJooIyo4nim6yLOu0Yu2UEsQMbva1SM6AKhWC1tqxAB4or1mdZieR4r9zXBerSIgcmdqOt2a3ut6QLJ85O0ZPWa7WN0Jqi7N2YnI1pd/Yk4BN91ROzliuHoGh8aZ4wsivu9f5yj6+AljfPXuxBYLlpA5uxWzg7lIb74KOYVSY61/Fk6uMBNq37ztkgrdCpdvhft21IMrsLFYj26kGMjiPcvdK5SlNdyKEzDxn/4mxCM0tsIIuTdG53J7wYHQUX7pHy5ANTRw8LIYbMPann3atgCLar8RGHZiM7eHgrfr0KoDsTWHmZQPAsSung13j1LUG0uWZc3f21fAZQWM8qwSpN7WEgsG44ecvrkDltsn/yL8dz5MNmqkNpklWCD0oOMRpzf6d4VhCPOipiwVyQBwcnPxEma70eWiCAidtfYSCjdM4qFSd4rAb203ZQ1gr6hrjo1TL5JuryGWgtezCN/jcPWfXKD3D5pa73S6K/DW4Kt6UfO38dFwWnUJZg79AHwkNDbcuWEqKQtNWVRpz1PqkQwv/Ws/kv3cc4WweRQ9SFz3cHGlOFGiDP/QfY2DMWVXo0Txw9YdZmVoGZAq1dPqBYW3HJGbMH87hSa5wpV8xRQDGUTJo5P8Ren65Wm7ZfM2fe+LnXGbQOmBuhVCgA5SXwsH3VUNTNdyl362Uq8Mb+DMSAPZkTcUZduwLNBIpxvG0sP/ZgOmBsAcvEI5aVZKo2IV9yO+mdGjcIF9m8bAwGOQkjoeMyNEz6Wis8W9sqMVNPi7+ZfzW0DzDiiuJR/dNskRA7MsMZ9/Qg2aSMnYVzeHJs9iLSe3KoWBz72LqaNSjIOMLGnI3ZRudy+Ik1uvD0AKWFWoiCFPhI6Urnh9F5zJzIiJqogMYDd+2XPDOcKOfyCCamADpZEZ2ar8fPkBs+ejzJGbepsBhFg9ZMPBt01DGsnpQl477PhbxsO9VvAWn99EO5otlVOsqOhIWvFfaWhRieukYBZQ7Vpy1NpdcHJLu1/qQJy9g8bVwGdmFheXM7PUZH8jUiiOVxay86uXeaEvsuZAcrQFzH4mls6WWuMPGCQVnb7LAb70Wn99u1OFkiTg4a5kl3RaCfE65QCZSBNB1ApLPyXhmmPPpJFjAlz/IYzwvXJP4OT0k8VdYt5OW0IQZWJ6KzECdpDzvTqrU0ah45U+7oxsPGUygTPQh+mvGs+dFV740SJT3O2f6UjHyQ3YYZpoJGs1Gxm5Z8nHsUrvSjZBYewN5+VOdiKIBnHe9aowWWCi7EIG/x/fAlkMkLm8I1bVyJQPg4abAcr/T9GFtiTGQU/hzWvmNonQq73nBlB4Jk6th/TeIvPnyu8UiUZEi6h/qakUK/ajxP8b6Xy8e1ZEZaI1hIjy/TGMH4MbFmfFlVW2x8+Dvt8L3fFfk5NzOIuEbfR64vkVAjw5aqfgiLkyeiinfxf30dGTIp/qgipre8Q1GUS4AXTGIuyb7wkUAkiYOMHZyvAMnYn/Dn6yfRDH1DjyfoAAdyU8iwea5Udk3PmnSpUdisug16AeM2X9ZAKQbgramBk7VT7X9OmVFeTxQzW6khvNBe+iAYZRCd7hJngbYRe87pcfWTwHabqSAU3IzXAfYUJv29mHwFbdJJhH8Q3/j9k4fx9/dMWSi2/7JiNLpZ1JMOTBkPgRhbtSH//RWM/BmsjzmL/Zv2G/+MNOBzqAhibtk4sAPNbIqk1X1QVBMGJcal0fett8aeocM+I2P8nWr88dxBVxiSS3SvjIvOaP/LOmAkjcbD1DzKTaOTqlfv/YsjXjzjp0SPRsJNmHOcVVyOXVjCDwqIxi0d7bH1WLY0y0bTK6wacGlHP+vHMXGYOLuw9u5mrX5pAUF6ztBPOATIKWcNIClYr4rSMRZHRPjaia6/BspjjR/PSjHkzeQqfrxoIbP46CFN7fQcFx66AB1vBqs4GlXTB79F1d65pPeyZxlA9MpEz7B8Hf3Sl12N1MoCs6ZSkSPgq7jmtGhINZzG62nZvSxtzfr6FlUst5XEjB++LW//TQE9ybNUSBDZ7gkG8TehE3w5gNTreOHJXt1E5uK13HT03TNZ4thDXu1BWr1WZpN5/kVNpuxEMIHED8xknieALzUWTQBafGvYu4Vyb5iEIlcU3AdApy9bBOo9kZFCBAlQrDUwZSJ1Kt2e02ljJJ2P8ezgenGwKzYAWXJymedK6SiQvF8DOX5vDMKICYB1fIVkbtzgFHbvEMcwe0yFICWySxEgm5riZVWiqUFxcAQOKZ6MYS6BL6twgwBznfOGQdISskyoRKP9xjgvEZEaZn54ewVsZ/Gr2bk7ri76lRL+QTPzGVP2fnb86Ao3oInjPs3/ecblZ3r/En551N5RnapBsKMbJv/ZOrL+RZD5QeX1sXSQrXAI/E44c6sT1PE31v2l9I4aSH4rset+b/LZR0kpM41wcgs5e6oS+sIca+cl1x9RrLeuhRV0WIT2kVLPQB1wCuPVgwt/ThnfTM59P5A2eGOo/jiCgajeGNJa9+eO/n0YWi0rzeXFcCMiOBK8yPfMyuY0woL2lQc+rJ2Y6VI7KlM4av+NGNEDVCuds41MQ/YFlAAxikkOZPmqrrZ4effrLCzmI2i1ZF7DQGot9oAksLWLQt3+Js9xM00yVsdMzuVzasN+yqDECqkkDbr034g06qUTssRYKv8wbcCg2jAhGoAuNuZQ0+k2lBHYxkUfY3ePcbsHUKvmswzFNeOMpTMH5IJ1EZJ7cjTcJ8dtrlLgq87PY6r1xYAOoYRb6kwtFrClOVtan++/SCWXdoLFYUvFKVPquy9mKG1MhyaPVeE+XMtU8pi7x9NXa0Dx2s7ybXwpIzInvwyilL6ZyYfR7+nCW0J0/a5btJMFQXKOIpz4EP2CmG63TGBj6XZn/kZ5nbtNlttEaPKvXFXyahJyUrRBhnzXMzUrUxwNvbi8zAPu8PwZsCmmbs3jUG6bLL19yPWDrBZ2FFxTPWNSibMXcqQ40pnqHgbRGh1MX8obUVTjNl/mCCZ+K1vfrE/p4IG6M2F0wLvxHXshhlak2IF7jxefW4usyzB2Vwn0S8KJnefkOR1MQU2nEhKRg4NzApxHBFpkUxZRVXYOlApZSPVUSyJAyFFJnRH61NM+BkHCoz3v9Ksf6Vp/j5+fSqqawYIsQW1szdvh6AG1gQYWV5NYHtLpeaUVMIVUijGB7DJgYaVYxbei2RNcihM1lKosyw8o+Z3DB9/6vfj7vF37ILFMvAfbHK+svhWqcg7N9ZU4ZLIkG0kVxi0mOxQJBPGZHZ3WJ6F8ZNmBW7DhdNatZBM4G0U/eU+HmCiH9JkKq1hbcQlXHLoxBqbRAu6KIp3l3NHwKPX/bFAuxWXHx5Fx/jzk2xF5qPWJ7PnF7FC3SmG5BzS4+XLaaDAjebd/eD96D6HGxC9+ZNc8b+yk9G1YYSRslQrT/L8oZt/xzP7yAGlyny5UH9xYAa9EcLVa6sDJdNaqOoGdkjFM99Anx0zboDZYYbQT3yhKPHnBI/IQ9/DynumnkE305V8MErl8qG1XgGJmdEKup4aqCdzryobxmpzGWWWm/Hx33QL8kBwsojysOHQX9Tf89kZNXyfHyIhm1voTYGVMG2jazPB1sTlugsmMNJBVl5ekVOHzl391MJRffHC+tXWrNGFC7bU47uzWteA/j5ZqGLIBGHRuqjGjDS5FeNn5cYXT5WzRLDnF6Xfd0f495hf/NWWKGenTJL6Qw7bffzeJCVzbehTN9YHrP1FXAG2aS/8bAr8zWI1uYfKM1eaOVaWu6wZQET6lBPNwxuUerDzlAu6p2Bqdkun+spHIAQ8ucUzzYeF53s3n+6+yT9BPYmKc1nccujLP4FVyJ4QN4KBOjCfNJJA6mS2goWjk96FUhxyUVqQ6KfCX0F0J9LhQU60RRU8irmba59JwmsTByU6F169hymTg6ggld3hKyM5zfEosWPYaIE+yvxRiAc3D5Spf7fMCcgSrU2mV5b1xomvamOPtVgA1v7+HfkBzJQDuRI43JEzu++OatsTfyITA3lt2FYsHEnLa0CyEtuUODFlqVkHeGlOSEk5/xjiz23Of0sKXm3DpC7ILreCcR7rel49+hHEfaTRGmVMbWBJHUU14J4DRYQHdEj6axeOinEzuVhsjCWGLxk4Hl0/n0uwVgL7bjbcwlr2euwji5LX9g6uPX9kxtrzwjOMQvFodgoMoT31i80aP422z4ICdukNbi2c3xBtk9ih1zFKxKIB87zIAs7Ud/UDwtADzJvUzUY+t0h66baI/BXexmcepYo97l3kLgUsRqxaTtSPv809Soqu3wwLualgcdKuI+Lc086Tn+6S3X2SpPCPpHu2dF6WHNqM6iWiUaX5IaqhO0LBjjoWQkAdQC15kNVdnMyQ3OEd9fdBk+VCnkVe5BceQuXjBnqA/+Sk/8klnpFrEONx2FHwBIKWzrNKZ4OgbnoAep7V+1K1yFhTRa0RyYJT7j/7HB6bWNbdUdXcLRY4taAiaD/ql72SZTvbaYaGN27hKr+NrEWQRAH2jWbQysDSg7Vcqb1BZog4LQHUvMJ0nicyFJSlIYLUijrhURlHguz3SL1V7EvNXbRsOSKewzlCZ/pbXrdA5V0GEAaP2rp7igk7aPWOG8fEwG+hUaNCj1sUFIVtN3ctYY98X0+/+HNy/k/7DceH4BYD4089UYUh17m/DBfC0fBWEBkiGM9rUIqUiOx0jlp0pVywY1mviZ/Z3dzoK89eoXtysCWelXgTi8TpJXYV1LFxvI/Vna/UafAZJ2uB6LZuOblK6K38IqPAQZenkPhIeeWk5Xio4oCJVEs+cEM3sY77sXxDn0uXYOr7sptdTVbeUjLGZTorUSW/Bmo/80gd6/VzB1YhumejMV/mzgyLrngCoEAmq25PByIAjgNfj6jXmsSLrhHoon4YD5ctafRYoU2TXMvU27si1yMxBvzS4xpW8f/MmAukv+ZLSI2BlWo8DSriH78UKB5nCtwbbTfqZlIqqumHRym3GVuLQCRiIKZBkyCj0XC1B+ERZYsEV0mGhX+R+ot8pldRCQXimEQfeeiagLfE43QejcV/lsF97KJdXYu2FaBc4euaR6d2Y+EdMoI9nDVU8ZDhFdWXYj3DAjM9EWY/VLV0V3QA9eCEDFbzCMi4ZX69/fb9lDwXwQUJgMDF4cgcRHJzHpBU+9VSFXFs2PAioWCz2e1tNJxGhrzbjN1yBkzdSb+D/f4/kQZlkzYyWUzIcZL08mz2w4qVyfzByR9DUk8O4bDiV8mjrPUDFTaxaiva9pTwSaQvzyjUwGijLQGTIjDMkNOxHSV6L/l5oMyVVjuGJP+bc53RZbfzkbDI1p/iXSUesEpwcU78tRi4P+9UzoJNPQ1qO3+lcNqw55sAbkAHjNCO9fTT78oD5QueHWuaSW9xbxLvn8eSRbhZLkjqPlZ4uKG0mRnF5M0zwyqGcwfkoI0I6CPhc/06S3fQ87aS2Ec1MPdY8SUanXOa8fJA0ApveZK7ltqP/CmTorDmFy1MhrTCpA3KEdB5FIiaZVflCkmy3lgduLlVuAOBbJlZO+NZSoDRXHHaVaSzqxrWlECN+vblNZjqOHHvEZGMHjBHugOLZ63LbcHmhmQeLRWhyuyWibgaSIr4/uBwBsRsVrT8n7OK1kHlukcVwAVZ53mNizL+RM8aCUMaG+3rCPDmKmkv+HkB1P+Dn+AeUgSfHb4HcvITeVZy7cWjXTP+fVxcMNFgM+FoZ//L9BI1I7a/7eNpQe1lBke4AcV4btCILyDNoWBqMvzSuAIuH5G5QnatJzDg+jZkTKpzP5P51scGwG3xcfu4pSdFYinvOUl7NpSkFRgEAzO4fBvEhXs1L5lyOSBjsEqw7Xa/ijTfsaAqJrLowmh5upJr5ta5Tr9QpX3oS7VTnm140VMwkxg8KViNSI7Gj4g0SUDYcE+nsnCz3tLh3nVqfgUFNBJDJCB0WOhszifpBJ5PCpv8jMaBhhoxjP6qF1wv3cyTTtE7P1w9CTnaD6FGiQQgIcWBftaTYFtdG98MKNvDEG86sfkHt8akhztrozj6c35+htDRa9gGOXrCtTHVnsx6OZzxtoLurdNeJZjwGareLZG+lIAJGBntDnVOinKhe41JXgn4YFVchklLmMBOy3hMlpgCG9tZ+FiuN1aGrb9lq6w0kxj3CJHM+7HYN2oRDqdlJ9whTePMZjOqdujsIv/Ds3yByidus+lOJ4TfUSh28zNQkmrv7gRjHRK0Ver07vGp8zIsKFpcsY9kWbQPLJ4jJ/Bj26KOwG5DvzdGxRV5tKm9VHXMEB4PSVtBSqZIFB8aAOOPR0aJsu9ZoOXiAT+cZU3JcP+LVlfaAXwu4voi0CgW1y+XTNsMa0kH2DvCHophS2CiexCldvVl17NN+ty7UAVpEkQjHJnFYj1nXn+yxqVUk0yY8Gd6XEAvrIChUliYFRXY2RViBVzO+rE9rUxCvKqY5vT16G+cptr6gQK60EU2jDpdUkpHizZ4UvhSyyl8fMm33P3PRHYkAxXvMT0AeA7F35cCWp+ZoeFrz+ueTWHH4tT9CmHC/X3w/cAWdV+b6BnfAOfWkxzam4ZeImGd5ckdDkOvU9IiX326nn3ZnmB4NmzAfrqIivNYUSUbMrxMUUABSSQZURYPl04e4UL0n3y9qng2FEDAUmn/3M2QaSLTCU7HIcQQGEIUN0HDE6Fl5TtNQGbtoeOkJTl5RslQei0+I2fnqiC0eVPhld8KQtri1jDRIgSMbvsNCd39B27cYnLaOB1XQsP1qRc0wvmeUfqjbzCmCRJ/2Xd6SeRfFHsYbeYGNOYONbxvt8iCfc2pBqs/ADgc7d/wu8/CIztirmpUasBTfvVD3v3t2qtOF5SH8SSTcVR/CRAZkpspO1mFJkEm/HpaExW2Jca9Jw/CkYE6TZMv+Z+0wl4qndnhNzr2oZMa9BaSJo6DCW9OwVNSJC3BS2+gL2dwMuOwTaKjDiUehMCvL3KkvW26pa2inSUhn8f2N49NGlb/xNa8hYrCU/1YF3kHuo8T3URqg+TKaLOtOL/Wf8LII36LO1rca//cgHH0ozYeGxiA/q8GnQPdOckc2S34l3qAJosWJ0j1IFKa1xqelCw3G8S7lAr45j/dUNM028MtkQH8tlwCGJ5rr1Pn/hYXPt0gpAmj0D5wM1I/Ii1lFOPUWCkQOaLHYJMfTzC7w24oNLy5tI23CYxqtubVkmGaNomTlGwiLW9wK/fi35GzefgSuLjOZQin3SX3iO8MtRnoj7EO6XiBGlINpFWUZvuLEmUxzWtd2NXckpfS6CjJ1F01n6UfyhFjLo7wsE1pc8JKoHarDfXPmqAqytlh73Z3k1ERUiKu5CsS29UEOt0MnP9t8jAng+FwUHLWcWZe/WVrjpb9eMVufze5r5nCFAOpU/kp3PEpP28O4Oxl9c/FkNEMZAAI0FSZol4ybhWissiSKV9/WPTL2ASlhRtKPPwz33AYkNBxD767W0OWNk9KTugS5G1vGHtv6eQeNgIvl6iYrcOMh8kxAHAHlJJ9P/9bgmyNR/YDd39uRoabF8xgu0AeNGdiwl8n1lDLZvPYvwMXbQqBExJWoLo4POJrAS4ApQa7Tjt2XeZJ9PVXwTMewt0fWkHQVBdgKxjFJ6tt0/wFO/jfb0tWDEWwEMoN/cAnXWMUdZwTY1I9p/QpOO0kL6z+e63YBhGik2JR1d+J3HYdyrUwm0IoAamsOpOlgBLq4/e2nguY3oGdxe6P6o4/sI5pkRVJJ5LEif4OEJPChWa3+c1iY/sDjMvZIg4qOIK9/gys/IveXiYhKr9/T1iss6fzVzpJucnyYteE6h1tvb+7kEA4dh8hfT1Oa4AruQ57AuRl4sl45QjF5ysfhMkmruhO7XxjXHBHJUUQLG5FgEY+b+h0tp74NkjPp7t8mHAmjfkn3gfwGca1zIj0EJjtAOgFpyzJPTeK3rbIZ7g9aFkqXgPaR0fJxnH1fvXw9nGKqYCj4DbGmpb3kneJCwFUrK9W+3JVHR53XdGDJ/4Y4/T8quF7pIUqopVYsKaB0gz1QEcAU9fyRXIZmKWvGbjXY/uVRKc5TR956XGhwMNHpPeiipuerYraEWd4QpOTX92eu0te4qAa48a5OeIfJFpWBCLHNQd5FLT4+ekhm7yek9nHi4msZITbTlIJ8orOUYPazPND/gDbOpRgOlTNP/60SOizgXHdYSDhcJ6DqSW7Sod2BQvd4pmuzfgwSES7ltoGMqTlQXXqX/24P/K4UFrVtrTYx7JW+W7ytN9mwdBSLvomA22j1ufft+1P20sTmLIRCse5OJJo+hYQ/YcFRZWFu8taU9sa/154b9FqjWuDxJYyY5acbPiX+j05PQF9xcO2Q/yvPPx0AMpBnwVirZpUPCBQl8gMukC9n+R5HE+Xpvgt4bTq00WCFBVyFeRTNxAbi3kCRTf0D4suJ/Y7SnNLwjHiraK2b/0vC1fbSbEhS4ettMTntLMdmqXUP60RUITwMUCRzX/xtIwfEzG2Udw39iKdXhBpqfi0PtQWlBCDjXSW3vfe2l8nPNvuuTef6uSjHQf1MQb/zrPgnhSrWVv/LvlykxD+pZt4N+KgDUO4+TWpqX7U7o7MeDhk//YELtiFLfGa4sYhprn3kX+Ww9oLKejfybnSq3ZcY7hW/RYi/vgj4TFlNU8LZPFW7W1DlrYjQrVCmux4YNzdrp69oy7q0WD/nL4DW3P7uQ/fWOXde/nMIo6KI+dgD/NEq+J6VoMS/AQym1NttN2fdHrsuhjcEL+rR1K+jmx16KrjZBZybkY5COnr9wNkvYwNv2rx4u0UXTQpLMC/OTAcqH9c2F7QJ6NqOxHQcMurPDaedP2oFaZUCVw03yLOy0JfzG8qkQC8GFhme9QyWn8Mf4Y3mmJiVlh5RWfp1O6cZm3f9JDv/vnfNBtNeSmV/fXGq9GDdSsoqTNKGjs48C6qbZ6v+Ep2Xd4lIboySusycba6qw+Ymjsoo3HvQAcNV0Qe7f8T9RdvfVZsaNQwex27PmOXSVBZ16NDxTjUKSasrT/OztURQWH7sGQfUnkzxmaMUP4eDXA0wYP+QH8cEpjvmYG7xUnNSnG4xCOeL7oBrScOK+7UaZouiY+KBieSB9+l2LtSme7u5eQja0YZux4jRLzQLA/VwH1Y6OHSRZacfCe0Zji0tLOWgu0nu7oK5imkkg8au4EBXiS9rgf1L7/yA6ZMtpWkNuDjugsxPjfEOCtoTylLUg/B2mw8CIHk1o4Rnf8Njwu8jpfnRd0RAIU41qSu2xXOopqGGjELt7aY64yVUHaKme2xwiUzOJOLEu7/857ixNit3+JZtUnrm9h4Pb1Vvy8Nq5Mm2IgyfH5apXW9HKPGr0kAKE4zFXQCkQ6bxSNf8cuJM/+FvYkBncFRgvmlOZFWgnRb5+TUaRSvmIsipjvh+uxhBRy4v7mxy/0h/gbyCb2u0BGMaQXJksh40nTaDkJt8pg2zOfN9Rro8eudfyxjXDofqjHsu/Yi+iHMFr84kNLX14NQY0zV9B7aD6AsBTDfo8jnIONb+jRGiJjH2BW8sraZfIZ9xPmXMedcIOI9arnmYJBjKK9hUf1nu3sOUBrS8r+6nZwrxvGmyFa5pahJE9KrELG7JCecDK2zY1TZdGWemihckCuBwo929WIANg3aNWhqKqASosMVodwN0LENrREnbG005FXqfwIprKixU7p/jATj/ftLIYfw6ZXnMMmJUmLDQI5jYPFr2H9pFqEix3uadINMOKXMrSSfhhN1IR/3IY+45tGw6ceI0xuxT9jCO2m4/2S0Kb409IAneFXI8tTOCsIfPhmdUlwrOYQkyhR9XskBtXGnNdy2oRU5eTB+cwCog4dGAfeGBuZpAX1zyiFfu6deQVq9y56N+K40ahONfLi894heNcGSnGDLo4qd4yGTyceHZQ5YYJAtumI0Utx4McLlGNkM/DnRaNT2mz79ELkx735VdlhbI1HtdxYN88MBuRXYWKYWPZP/wCzpM1EezutDKPnJAz8sjco/tCfyBJs/9xIgZvcgpljm2bKQffkZj+xAT57VFGGyU7pqAy7LmXUkE6W5h7Vh5IClCA7WGXycriKglpTcdncWeLh9TfMoFHe2hf3Y/fZYJHY2Z6CbExAF5LFKWYhiHdjk7ubTySUFha+aHvyukfXYaIoCw5H94dcBKFReyLRe6sryVGKxRWprrydC7llNBjS92rUTLE3a/3gKTJ6uoI7dK/o+TvmhqxdTIiFTA9uP4K+QfDxnwW88zA5hxX44+8gZYilyoxkYGg0o8iubh3rPftLtquEFqEqZbUI0FHjQashGw2ivOm4AlPMov+jvkd977anis4uuFKDxSGRUzGidX9D0M8ca4JdqEHcqn/yqpJe8TojNZ3pyGEK9CtziZk4pmRThYjTy27LIfX8jpiC8kg84udtToFcDBT7saQM+fCOcDOKLuUhG5GHGfoQPWDKQOUh5EKQ/Dl5g2FpgjmSEhqkxrWihLFFM+WgB9B+b5M+RBAai7plBJg+ZhMGzDADkbD3/H0isbVENmFXUQBFYFd/75eU8rE308AAKnUBjf1F6nyz6RSgtkaV/gQOmeIgFkKmPi7EUy+rsQBEPt42IPNwABhAivkzIsSx+n68H8rfdfL/CsiAPL+WYmkcf4MMaXyf738bOlSxgeY0YYJhWfvdcYUBmVbZzvVU3EmMNZkbzOVQvxKyl6QWnQbRjkrU8z8o86c7FPZAhpsaRbg9hsWgp6af2az6uU2Q7uFZbVh04g9BHZkE7FuNwVbvFlsuAjLH6zcHFAeCuh7DPIERyGFgff2vYJQtZ7yPAuJbGdKBWw+/oh/9OjdvreFoMv482cC3B3LSLX9pxb6E5staF4JI4ML9mZmMIb0r3TF4jdsqGSFRl1wlAJJc4YRgLOkXzrJJGi2+GBB4nGxvyXi77DT/0WUHZ45SFcB74Bs1d7+88W0xFrkVYvNws0j14qVYO3iB+dukUcO2rrZRiAxOMlX8wW68zduqvnTPrKI+T25v1sD9zLQgfxmOYhOHeYz7jquyyz5HyIu6dJXYXi5vNrEMfpxsRcq+lwpnJqwKQk0vITrwJUM18lvtifYmvYAsCOS6NJxGZEjNQTwbZFM0C3BW8A4TBDebILCdTusLbEBxZlFM3APYtkt7d/vFFmdEvNcQDGvE6NgEEKWUKl7D+Fs822byXi88VVHmXrph6De+d4fxNc9CTIZp2EvFgNYQg+d8a/QKEVAE8v5DhdtDEJ2JGRzeuMYJqFa1WdCgYNrN5pPNXUPDI6nnWDOGBIiCmeNuvF4sCeU9ujjFwUkV68Sm3nBLbEXtz3hGCpmkxYbwxuQqMxiR0zIctkRBpk9BWWg8hf01MA7aEnx5w0NgX/GpPXZFES4dr0OJjfofDVe4dnc3M2BwfXCXMwCWH0yJLTphyBTwsoygmeEguatB+822ei2qWN4NdiFq86sIdMGkHtwCZjAEHfkBQLuwXY2It5SwRjUwRngWDNpG7Ld7xmeu/LWVC67PcUpo4HLgiRKifTxloOi0mxalA5bcGMyZL8K7a3c3FnF+5BbpGm8G02j8ebG9Nc2pgtNgakLwW31KFiLkAoMEbP7FA1ZHuTCWDcmsB9ctu0z0hubR2Lemgw5QcE61kYDLTHt8V5VlQRo5RgvRRz0x8YAHZjtmafc5srTFW3rmJHBGeSkJH8+wi9L7v3p4O4dcMofbbLhE0XpXeki5GMdbmoOKlcftLaItXJpDYwq3qhmcYaYfI7nRGQXeixbRzaYivihaauc3OrgpNc5g/9hD//XGwUxD5dHFRE5rXMhNW+4CgZUUkAsAfKHhcxW2sYMdfSaqofHPCmU2lNT9/W+jttMq2Sk9VwnjOd+dA/BNnpWH/xihFetjo0L4WrvWJ9z0nEEjRZODlZ+72x0i5cKAjkG8jkiW82Ut07Qo2wf3ivf7/qEW90tAnge4GBcSjvVzc9X/8QOXP3XN9JZmEA7GkdupnLazxhnPtVKOdvB98QyRA5Z/CpvIx5nXPzJj+qkCjRQG8nFqh6PhVSU2/EhLr0FjGTVcV1zNKGidVbrjx0GjJYVyVBPEyIxxYQm+5yCwdQklE+aQpLourHlpFwtORWmdDsXuk1Xy87G7xz4xw6V9fD9hoLai/YOhuLC5aozHj/HDN4DuzbLZ9fno3tbTMAWMdoF53xFiqmXz0gq0ArSHm5Aegn1xKZGfkG/nD8jwQlmEDA4RDNSdhLBNqvaliop5kyQ/Sb0hB58fSkaHBOz+mIRVoPV03V/Ne8KEXKW+p/kT0bAhU7c9wmhNb/C9OJ6K0OEuLDnfXhlkwjJgPOA7Zgo1zshSw3xKQvKGwuaZRDiWCHRLx0LLnWHYfRsvc6vPzEQL29+deyEAqNJ0fHb/AnNL1pTDONEycP7lsVeTbzOzmvj7jd4O1sVjFjf3f5f8XpRWkBzrS4DZK7Vf4pwUbZ9t98nfVN9Fk7uoBdkx621ZfAHkwZbWUQmTiyP2pGrw+0j2p1E10F4grlJX+7NPt7dryhx7mQSnVlAI+uHSdUwU0TmGpJuByf1A3QuU4A7mkbIU9WE/Rnoa+ItE1thjT7thpqtED53sfGukrkRvM0sFdqIl0vmGu8obVtQeppK0DeeOeS9r3JNv2oXyTdBnc8PlsObr44H1etalFzok9gXbF6kQ3Q1IhkqGXc9noJZwwfWr+Huxp2epkMwh/gRquJwEEU04G2FrPb4T42iy6nISEj9GCxTn/wd4PzDYejLH6wa/hwNIcZR4fUDGyUj/a5lftJ8ph1dnSnKMQ0LvVpnB4ToCPXljM29ZW7bomGWHhEaigQIpzmH+tUUSvrfL6gFDtzvoDLhbepBpSc3x8PSTCBNLne8Pnp225OH01qfxs6RJ6vBFIwg++DjbaOlH1Mw7JQETK/DXTyxQRkHAzyhW5oejiBmC9PVoMjujm/BQbx+RGuHKRs6k9OfIIt3laFcSvMNkrJE4im4KRBoi4/IfKH1JNzqaqTp8DlPnrEUeNcfJAcQtmRV9NT7zCLUOG/Pm1LfITvBSf4TwaaUBct6PHMON2Aocl+vYho2BDyh/jj56QOP4F/QRFsXoRdDuHuOBs9TsMvt2l+k3j0jznyn1LL1e1VX3CAhoFwlozJa2H6yjNK47V+jCqqAUW/ohxYttqK0LpJMwA/O3S1HPaKaV2wt4T5xXAUX8vGGyhacm6jsETCMEJHoN0UVYMd8n3uX3drxno/+ICHi+cU9oz3fifMDOtnJOOZeaeA6sM06vKJtofbjzq6ak1nSJGAqoIiJ4Z2jE/7ifgS9ljZLWiKvCNdMSSsVoDm2UtGgKzwuboOiqkhKm5R/tqPOZwLZ0OgJrQgSlR6uNcrmzLFbLcnSMON4UVBVYLfNizXVcx3BtJrMufG53vCIUpGj+h2rk0dfvAjLj14X2Khd0SNpKxhtCCbQfTmmJh/QiJF+QV8dQEAWlgzxTzGl/7n0dJ/jcgTuMhHuiCJOH907yrXT7DFQO0kMRNT/geylNgtwUKPxqMTpwJxNL9e1ymOZhw+xKkpYbEX9+V4Yq9pwk3iFWXSK5kMprShE+Hdj7o7jz7alLtYtXHjYLopFPWFkQ0dUGsrZ+Q5YFuRChMy3rjBeGDHUt5btSI6Uqi8JYHGU1izq15BLjPFXbH0pO24wRjQaAFeXAFEqLl/MYhStDdq9PKWh43QcRZJQDu0fYuU2+3LJ2TvZsYhAq9u4uOPWFRg3ubHdUZyiLtbLqWTxbnewHC+Qd1ruBdlphzshNdKOHCEONleIgoDYUHGvDJsEAaH23b0xMdkWQSUqba6CLVwAFbvQ8tcP0Bc6YmCHNDG/oR58XwKTD9rWCn9qAOX7+WifTN4rFaPvvwOInXtL0SRbihH4xMAuVjUMlMq5ajYGVcLXdvjG+GRkJUqQ6QvEAC+aKcSwFjB9QFWyv39tul1qnUsoC8FXwhmM9nd7ATbiyh7w0J9Zx8F3mzCJg+t38DtW8YPbBNmRAmNrVlWTwlKcyg7RWJ0XW2hbpZWdHqtj3xneMEnJQ/y4M0PV4QcR2y2398xHRvpWKqYkLOEliGcFPXhpq2TfSJJSRzlD8YRst+EjryoE8kMfZ6J5NXRvBU6w1UEz29wlExglOGCzn6xQ5mfYZlEdjcdah/PrnM+Gz9if491ZKTAXIFk42fQawnPsdchQ53lpY4ZG9pkno3yodZnJbiTWSvzDXpVBkNcBtIaZ57ua/5cVZJnTd+/Lw1Ap9ASuAvYW8trZCfSiYOzn/4cjp32aTR162PO8eRglwLOzVI1q1fJg74h4gTDLbaTgQtl5rfak9OcqnKzeNNh5Yo03UW7LT1eJ2o+Il5Wlm1colRyEaSaZpqxURCynkFYsLsou50nq7Q8/jgiVPtRcK02DSnsUNI/n/eVrIRY//eCHHtW4XO/9qlPwtANm2KheGrW0BnZjcz09vmIASOgEdAzYwD7eHduzCMkkcRVnvronUAL6vTxGU2bPJYmfBaFPLMzJzpU820Vghx5IaqcnYLRhwh8ZndBb1jp/HfWzWO7T4JIqHOCn7TnG6xBdMz8c6E4EekLtSmkNVqoPQuxTiuRpiEugobeHV2hzH09b55eHpGiFAjZ/EwFVO24BVLCPYaxqKFhf/ME4At+2fswD91DPgEC1ZpRwrPq6ZrB2Dd6qzNIcbSXAAcw9hZFEsmvEGe1cXzoiSPaIfPrKlKvHGsAcLHF73wBdA5mAulaes1aRRFaU3j/y0ylR6V4NHdhP3NH+Hjo9xbY26cPktVa4WZuYvet9kZIDfDriSuHA61112iuJrRYPSdsaMI9ICgh1/iVWRSQllb5UjamnvlLrRYDm92f5CN0oz7fp58XHlfJ6YVEZJNt3tZpb2ISDJd4SXgJMyf0pIQ3Sq+KbsOJBj2P+4nNb9CHXpmO3773qzQc651ypQyBBrH7T3/Dy6erMk3A/Z1wxKaVV7KuUfQTF87rN2P2PFBJWyo0Jgnh/F4ckQe9K1n/nAnnouf204WvqngnHTjTWb11rcgD9rQHU/gd2UYICLQrbZac6YHZp2J1Cq4tGiNFzBIfTaOMamwSadSwWVA/Ayl5dtdOoC10Z+yEfrbtjxRey44PfnUKbpuYLVnda38Yu98dnfWZmSMx2GmysBeLuKuxRP0mM6n49jKilSyOtRua+qQ4PSf3Ay9DnKPqaOd2suI5tPJi+HlRONHcsMcDGXe/jT10nBBxEzLIGHiSAZQixLBOb2/DZE/QPpHk1XMvKQ55mtUkwxhWY6H9unK24tOc83xPVlbjQY4ca8SEnW4fk2WULSlm6EZUXWk7shlDmHJ2M/Y6pf95nOUczmBnj2eXyMU+kqC6BjiXwXL1yPS8WrpWZ7ZUAprY83zmDvsd4l/CUv/NoGR3aiaB+zWBgm3i/nytHP/Z00yVKznSE+GgZ1kecGrtZ5fSm0Tw6t1COTWF4luEz+5MlN5VHZEFi2N6UeMeqPv6ytllwFcxYW3Q+2UMhwkQLuYDCiUkIADQrm+BIAAWXglIHFZ6YsebOwVGClpHbsQknfwk1uPzLGPrRaQCw+fvdoz/HAFBq/GQS++nMHqpI1cvGjKXFChZ4WVwBz+JqVyxKlWhHnUIxCOpIHaxd2A+xBjaAXsgyE35q2tYKsE5uKdJ24/FBuKLyLzaKqSAbCaDD0T0kxQ37umijDX6GWNTT3p0g62wKdyBylpk3wVjqKM+Xg/FykYJm3lK0oVsq+gGZXJAvu96qiE0ypgMyPtdJAXUBIiGpBdB/PxXLAhaVKztQI99TyaQSpPDntVFN+27TlS0URDk5wPkcdlM18/O6AB2IxP/9BIanOZ3p2r14ZwBOYQk+rmDOrpoNQR+UAbeUTx6K02mvtzMKUodYhCd2K6rMMOJrfps4VsCYF9eZd0e6efKvLExAmOztoAUYjPfw0Fyf8F2mfU1tEhs4qVjQz9nrCJrgoWFH0tTEqlMRbNGFH9CccB+PSfMtQO8Y27SoHUFiC1u5+2zvATUpqusIBNMly+LNIt1cNwxkaJlK+CqwTIj0hJP/99MXgTXnxGlGjRjZjl7dp0OzIKBzxP3SB+mNdYax3pKP+kQaJrmai1mnrVn5nkgaSeZcGgsF1U9ulJmKatm2s0f26udZV7Zu04E1NA1TvSKE1bZb7We1auGYURtriLstBY4WQ1kIGCTj2PavkScwwZa62nuSOqwcWGEbTC6C7O/jQxP7WE0eZMbCrsZrNPi2eMLhsZ7LbNrVNOINKhFuOE9tHvVZxLuphN+0uaIL/494OzpweKM/SvWac8WgJII7Qg5jewCAnFCbqRZscZudIzPEQLHCLw39SR/5bPyr13NXEK9/OI7BSUr+cUtNg+0VVJAI1c0XCYvNh9KqYsPRUi28iV7cEUvmTw91MsjnwqyaDKi+hqFULwueB8s7d4MQPUQbH4JtJZcYERf0zKc93cwBfu5O2yxLdIK1P1yz44bKkdgUySmuxlR+EagTGfVvsO5Gs21Imqr2A5IZ1I/WH6ZPQBY4keUTEKShlUWSQwpvTbOdBUF77y7Diw1Dn7MMlyDxH8XLfjSS6JAvY+v1p1abErQl+Ph/3uS3K2hHeYGxz5sDD4YG4YCpX7XQzPafEjAk7rGMpEiSHrabRQVxkBiJqV6a+1JuobrVvLvEHPgRGVj5sd1h1UB3Vh3/0PyQbUxtQv4N3DDqaz/XK0VndgLFr2SbadycIm7tNTGEyUrC+naExW87uZRXB9BxxYs7gMjwHS58xlp1giNDHZiTzSdY8fHzAJAqJuR/sT51Fom0OLNOZBUl7irRexg9e9i504NPBEdutcAiFEFrLpGrd+Y5qy5hDibbg1JzgtymxWOkspHxiw5pANKmtzZ+llvVyYtlGZNYKAzjdmykAV+d2Lw8rpvCCJ5o+Dw8ZBfQvmKaWK1Oyf5GExH8EEyTWYRlqhKv3u8jYVKDCQQhTXLiGJ5vMFMwpsnlgkWpZj72vIm2dWc1nKfOVQvwABYWEwyd4wpHCyYifR1Gu56HrQrO301kfvjK2YkPiGKGGxBVnrKDQPXa9wPhMGNMg2+QwVybgol9KNShJQfnS7yoJT8jF7DEd4LB5oqViTgMcBiT+qT06P9Fiyp6Vdir3H+5V34IS9VT0f+ngmn1OdTxYzsa/Cwd8dgxfn961460Us6H5Lu411C1+P12uz7rr8AMnqc/qdgl1SR0eoeFFHfEDZCXs30+2sjs4Gr5jcZ3x57Nt+dIYVG+Ugw6FwXRHJiB/giNJI59vwLWw/4yiJDyQoxF1VER8c7Rk+k1nFc+tL+2jQK9Y3fG2VDs83c6jJkoddq83Z7GZ5KBvpbjWb3B0g5hMMtyCCaKkPXBUfPF8gSFaCOn8PVp1bv8V9aDJG46HhXLGaEpl6YS1+Ock+FFbEaHXnImTINF77WQTLIcXwwHPOdDjwlA3eBTgM5selb/UpluThJkxILj5uitgnS/bFOXu6aCGpou7ANs/CBfAM3oDjp5XcmBzLCAkLYyWi9ofeE0ASsPf9CS/P7/rmRX1od36KXYm/7qdyvY4PRq43IMgOhJkIB7/aEZ8KZgkZbm6+S+GA0kYHpcotspHtf44ROIBvN274UJ5cBdekFYRzSgy1jepOJYEhZWikKjtR5DpHNUIXJchHtHyGa3i25C7v2MNMf0mV8rRk/sX3nJjeXKe9lj9lvdrZZs22IGZbYz7UtcKxd1US/Dqp1TY+FOGnQkaPPR4mwCi1RkFdUuwRaHjpCVqLvpH5QK1wYYSqrrUk9sLFWYc+cW599XI52rC2Wg55GEWxQxGqnUtbpQSXI49SygPRhpma7OhFf8YvG9K6o63wXf3JMqT9Z5AAnTH1og4IYwuTkQXcz1v9nOosUXu0PAN8J/HR7l7AtlU2hpwGgyZUcZVC8LUbV8nrc41OyF1pdv2bj7d7cFhWWdOBvC5Br/Sjh7P2fIF5IOxIs5sWc5y1OHUstz6l1cSKZVFUxuBl678U3CS3zOwN2cAJmI+RGTEUHxT1dF+WIvBJKoIcYw0dVujLWpXXsSpJqu915lcJJYo5RcI6vRxE7jbp7Er4H44djNMvP1EfCkFgzFM4x2EgXFQ420EBTeesiVmKOyMVk6WSA7HIUf5jWKl0Rvc82ZYWP6SgJJL6sktJUntw7q+kJA+CKXk21sbLFlD7sIiYWPll/6EMq0+UTy6h8IbZR0Dg5bSf+tEBAV1hHNPoqfEL3ZPnHaJtaGxcN5X0N2eHKYQuEw2V4Ih/q2ryNzO8Ym+rxK5KvZ+BuBwJH7BZLE/Nnpg/xjvHn6vJwYK77yarDbYLCsrhvkyPDLI4pgHeOus/6ILnZSE4QWydwUB2NZnPc0qpTRRrTh9GgWYGQeSGa3sE1GoCLv8sjj/mkY+OBikhKqNlCMiZ8I/72v2Fh+l+NqVub9+H4ISBRFG/ShgD4imm/diushGdfPZghSGuhHuKSuvY/j++xj9ia0VtsZ0nhrOtJ945OkxcGOVYnBMPC4uSAanBfzBII/gVmIsRHA0CvgUf+HhifONoAktLam28hN/peQ9jwEPN1pCQvhW9l1b3MfmM2wpX/jhKon8zq6v/nUeN+65QksgKYC4DHwkutIIRrEU0W/BD4FWROquMWTuK9bTiN7WdUMI7oN0tcr8PuJwFgdkNDg6BogtC21OkCJFQzKyCCenj63GEOpjfh23uWSBuUf2fyxZe1gmfn2nDpvCP0YQgIlF8lz1lhW5MqIIeN+TTcq7SYvuU7mbXXkBsKol+e9m2kVTdRbss1HOolwn2Jw2Nrh8jcDld3HEH+TLO8DEA18HhRI9koWB8jDs8UvveoGECll2VTBdxiIBAuk0HcjqZIFs52xoU1hClP8v8EqwUCB4xILZvR+CYCYoJKaKGKfR+X9CFBugMP0+KqFTZAjSLXsleQJ6tng7HjQqimOLjA+h/swhGBCUU/yviqqEMtaJwyNF1FE2Cn1DKY+yd1o3NSCEjcIfE65QXqiks8ir0CHu7FVVXW9Hu9/Qe5kxdmsa+9ZwIta1jtaxqHiTx+z1yxCWa7e1yb2iu4D0r102vhu8AVoNAfqOExGzueS9BxWsbqiTPxtvHY4VHk+QgJ3lBbDdXCee3bmpjlZr1+iF6ruT+OxSpwaSTnPlgfyYHn2tImRX+mlC+tcP9gSyP9513PyjpG83cwoXFmTSqx3XiKdHUdWlRR7PIS8IlgDiphZJUUgHBdfibquABx02bpDKgeCcB6HpgDtj12iWBTUShR75A3oPxE5HLEDs3A4n2jl+flEvQFnn27r2GCcoYrxRqsnzklx9kYVjBO9UkEzRNcXDd6wpdDeQgbcnzYX2zP4W+8SD4mbQj+yEzIqccb4x/tG4Tn9ZgWcPz85hiKnrXkRwFytbQpzr/BQsIlxk6GbQdqG+BPUNL3+cqhdI29/8gecErwtZsO5RkbaToyMLbZF0ys700krxnHibBqAZDl9ICv365KbIkC43IhVws1Af10Oj1RW7co6mQAC/Wghm+HVX1u3/uhwDQgzM60413hlcC26BgzpZ20656H1i+uV+XeQA9k94h16v54Y8djLpGCWZkNNfeIfKIjz2+LCj10dO+6HpyZ+YxI8fbG0LAjX1H0O/dZfvaU5SEDU/m6Za5WeG4j0OwrN5/bkD49BItqPBOmRz2qqAG0KX/K/Lwl8G6qbQeFESS1RVmNjKFFCZxtJU0B72dvB8/B0pfjUXT8YLRI5O9+INLcP+e1itXeb9YL56LKDK5XUnY+IhISy9B+Z+pDgIqOuGROmxbiqnZigFqMrRKtOglHTzjIlhii0GaSXzg5Px7kOZ50KxaTwwpGgLPNKIS1ofdKaAg6v93EimQo7Ix+xSNgcDat7+04+AqSAsOrE6M58OVIABmEO+OM+7QQRs3sm7QPRZUYzWr+tjvNXXjukmMBJmfUJ7VfYrqgzOoWrHxmpINKn/vNCE0TPs7zpGnZur1QCLozpo3gk7idc1TlEVQ0UxdEMFGTGW708Y5YdRmkGSIGvOiLsGDaZv+rF9QPyxwYQzpdUEnA7LYT0Cn00pcFf7XknFTGwGYxNxYoddSR+mNtAh7WmbEaHqEK0+tA2BRpofhNbQAaWQC+DyWbZAZYZs38Aa72VM+o5AizrmqmRurfWcW50+mgBp6qfAmUYheLAnpW7ziEIpIy5ooIdeM2nR6hzqCxb4K/Jb/fP8Mx2HQQTVr5h9P0xSWjaHQCvwNEsigAAUBcbW25mFYx0mrt44aFf6VFLJkOA1cs42y4lF51bokhxBJzsMdaR/2i5nHKOVWdjgFCpzjpM1dRi+1fGe2W1a9Bk4ekYu0lO/dQKcasgdoSF/XIOi/GvxKDtBCl1s2bz5ZxIFgofNCJVocTinwQixr2pV0xxrxjHUSjkQtvutA4PUjnBoNxv0cn3k+55/TIVvPLS9XIRsJLKspipyHZvxnUkCGQtl9zQEGqFM2yzoPRNfH1CmqLy/dhyD7c6h7++JfCaB2/Wpqbrphlioa56l8FYQkYIw1wwtzo7rvRGw6NbfLskQft5K33JICWsFFQd8J3AYybX7bM1sieq1acLpqIMesIYc947VcMXU97Cud+i0j9NwLXL5ga2Uk7VqFp95lbmYnpcoNmN6xwOhTLp1xOrxrH9UoU4zg0g0gMmzyoR2v/o25oD+B30TqeX0iN959dPgiUCf6SmPkG+KTmS2iRoVwiG53MFPb7aSLEqZQcqKX3TOrAngCqal8+KYI9KOVCus6FJjrdqSjkGefhny1yclERzfxRbeQyHAvPIpwlP/EXDPrIoiMsPBBagfgVdMH/oXUNgTCn51m0WT+kv+TXAppc4LMIKySXz1QjXTK6e66/YCLKspzUrijd1CQfkUi/yFIE9/nUCtO/NQ2tDMjYEzoOMvCxjM5wiVKTDXqS2288QepwzYJMOXKwZsfgOMBTeP7fo4/8pd2O5AaUq0Rtvt7BAetwcVuFltm01jmJpBGhGjVihfDy0qbFWIZrLnjVwvGN8BEm3tMSCLOUy/HMohppagnEjL0xf9kFU5U2C3RigiPVFU5UFfvWjJvYgLiRdcLLWjAklPOG5F/iXlBahYNvG1qsKtebHA15LCPfC9roGlA7PWRhgVLEHBX9UHV7n4p8BbJYlmeSPQEXrVec8Va5hkAkmEluG6xzzhhh1Z+g5VNwJUb3RKnEoAG6x91EOw1TrrQI2zKY/hS6W6UhMA3TYiQ0Qdxf+Whmij+1ha7Depu+hnnEAL6crHLhTg95v6u64rF1BUFzNdpriMnV/mlIXCdIaqNBvYnZvV/pqSL79BdE7/XKviEC9adktZ9aSdV3kq9T1UTTJffgCqpn7zu680RRBYW3wcM7gZuQ/f9V167nK73uSTyTGJBaPaSPcgW/UB0M22d7QKEa6/7dneqqcFfwjA+py3UaEG9JI1A3hNIJR1GdQ7EPOKcvol13L8x4HEnDLj0ep/Apkeyx2hy4+M1O4mIl+Dyh4ofJFqK/rWRAABRglWIjEk2rBxEDqNML0ELs0mVsYHKGvaRrQqJ5TfyQNpAypZ1KE5Sck0QW2hm46KCWdh9iPO5Hwv7PuYvBKYHGLwtiOfZeBLlFYbipeZ/ePZIl/LBwk49pk0T5ffWEO+DEXYbOO0EqM4A/Y4EsqI0S7JML6c/SLX1S7UIgn7MOgGYO7X0+0F/8IrZs70o03VADa+1Z9IP1Yox/lRTCuOFnE13oI5D+0eqvxae7Vwd97skLjbH6cRKWeFN0HYVqxOo4kNuhIyHloFYRVre4EziF6gv72KuxrNvW+x1iviWBY4yC2Ww8713CiNfvPXMGjEydQqF+LpLzVOaSQeh4oRanxSdyXhbLqcMrOCcKqKbtmvio5W+p5PgPCTwjo+EHIhSTskrmWGIYnRcQGvUqUxYDkG957nk28YaVQvXAGH30fQLE35WqhOfQFm0ZVIyJNs/u99M4vHoMoh59HrlPvTNHnJVcmTP75YqTDNdK7iJRRA/fmudL+rfM/w2rTNqUBxLvKFR6CokBw5NATqGeUCsfCGLZRe0vUP0H0eBbIWVmhqf3oSjQzWE1v+GO07W/7LzH/fwGpJKnDh9F2Mcfbfy4wIeE5PKVKNfO62/NtSfmkwNVWjMD6D+3Bl9EbjX1h/fxTlkrgwo6aQqGcVLGGyrvQ1mRJXklgrBT4tlbeCKJTOsJ1msripQX9O6MiP3DaMo0+B3A9ybMLmcc1yFGAU+0x1VecolG7cpeZaH4/tnHMVHG3x8/jsEcu9X4jX+uDxxeIU5BcCq/XOG8N//0dlz38fvRfdxddj7Urlu9oq0Ad6f+x69a9FlXsjArmACnUxNbpCrIHowQB9NoRZau/Mf5bc2wyA7KOOO7HF0GceMdpq2iSCbciIceAa3Re6RDwk7+RrSi/18c/ENOwZ/viOzhXJwb9r/3QnszG7GPvunnO0f+yzgQFM8WzOnSy6GrEg8Bou11a2PX0igbawILuh4WGjdvk6X8XeohODU5bIHciiMxpjHL+1NWZP+Y0si+RGEonQg/p5ON10VaxrwAzLyepOGRRxlKMI/CbS6bbBCeXhSAVbvfdpW9iStUqK2lAV4QNvI1Pc1NhTEQLKj/Ur/sh+BKiuUEKYVfZNYZwrhpp04GM/1qO9/5/gzgm2Q6JshtZ9E+3L86flVy0/Y5h+z3xj6R3u5Tdp55r5OJbAJBJPYb+IlCsmacuoeiDBWi3pUtHYOIIFKKaUs/d6leFeDw1hnj8/oZTMabr/LgmNBfNGufR75zvg0URRXUwvRh59I0MmAl4+3cmLxHYzj6EJAN4cP+0ShxTXqnGnNwAZlIh9HNoFmFbB0NidqL7L5ZQCFLd6D0Ua8YdqcPfAG2EgdFaADuxZA6adRoQ+/Ga19PnplD5liKxvgIRRlIFh2GuZalSx0IAUvjTOElHhLbNuw1yyNGWx4nrM0Jt74EQ4WXacWmAOzrBivnJB6lKtJ8zXamsLeRoxy+mIs71nvYo2L1kxi6hJDYAUXL3ROY4JwLHhKGjlbX0MU7AmUK2UroM/9p1buiqVSLafVgvrzJHnRF0B4OeitKXXDz+/2JDZ51bNOfih0vNy6jTiV5mZfSdVQ/YAYLYoFYj901TRDz7KemzRcc4Qy1SkUePqyR/t4fI0qA5TzP2/fRLSbE+lTTHBKjh2x1rwvpgqJL7ZLxS8kUq5G0J50Zr4zpCKwzYAAdJaXWuXQxqiGiMETfU4Net5ojRpPs/CNSuovpRn/FtI7HNCbIz9kulbvITBlz3giL84fhqtys1nqj2az3zSEO6caGG6U3oscv5xXiqDvkiUQVQ/0mNmNy2vOSM+C/X8bMWqjGv3FFm/vT3rS0waUKaUvSiSDJnfQC41/47pAE2oXOF9OeDH9hwL8qXonyGh6HE2+9Vo+Hlp+2PHv6iUynoqEiyvLJ0M9YA9NVJtW2rSQdEIQiqh5GED9JbmE879ubo2z9T1KsFTQ0csTYhYNwKYxV1kRQB8PXjfxVLwnmKPaJrS52MS+g9VNjaJDADjC4Y4qrJlJ5NVVzE2VYt0t+B411rEFzsJDJdDLkThZ0rdqe/3qZZjrsDJaTIQzaqI+pmS7+in8ABWgrjh6aH+Je62FU5msMeq+PgKULylvWFobagdG6m/Ls2b2/EPNUdbAeqcnsm+cnOa2QAFCcXFcoJ8raK5fbHfEBrj+Pp+LJmbN3uLfl+5FmJEmSXlKcx0biMdXetJOjiNAwzelsiyjzi+w+ilPCp3jCLhrJb1tDRaCZXGlTfVXit9tPbfz1FEySmrz3w2qVWraWrQUUZkdtsQzoMW76A206/M16oaSzrezsp9ppLvoPoX8bLSDqI2t/nj4xYDLDFIMsRXPwJ92I6oZz3sq9m7/doBf+40lM3CX+igXZbbKh1wpoxLFCo1qko/cVt4SqRmA2zzmhVb0IQUe9Ik65xLONIexYTbG4OX/nOOXu24gyFmFl4HJIy4FbCC9b+YwIKE7V1pUXg55zLcHzR0SIYEzKTtWAGTgbImbJUBCQcmBzQgSJG4IMpi8C89zhLLs+j9JHplXrwdtxYzSFHne9fLWwjV5IkQ8fQXLvHGZrCwW+ymugwtDRY1t5tt6M58Jod+hWm4uNK/XmpvGhWU0gxFe/3Y5NX3dpvH/foRPFYAmVO/e4smHd8CCMobez3GBgK/RhnpoaMn+J/zQfkSMtwj/k6oABhCRvbJwKNYLnFoOiZOTH5gvFSQidb5yDX0aILzeJ32MYAF8ox1JFdkQDQqXdsN+pKjmuNLl91LE6PAA2fFDAX4nEyfrj8xgQtXw9FNgdeDnBAyjDiWyyjxGcka5V3wQUSdLuZ2HmE5Kg8YSPCVEfd5AEj8fX9NWs50YTr2DmxD3HJaUlZfyaGCQLuSoq0oXR2N3Wequn6Fxznw8O8NF3kgI/0UUbXRZi8EQQH1coEoEZ++3jvnAEazfXijpt/X/lp5W8plXLOBjZBZCjhLj45QlQQpv7n1wPnIaXZhW+Fit1BstM72y4CFWl3Nb/OD/ehykXjq7BUk0PKMLaNx4fAt7Bx7hpp3QL2/Adn90+htDIJWjOkrvJd9k40lNhoaaet+KYWZvYqD9VTD52A0atvmaS0zTqxFSYDojRgEfoEdzYTswCziNOmS7xmSownzePBZmGQcMqeLgQbQAND9z7rKDs78TJysB+TypdQxQR/5kJwxiRw1CzR4SvFINAw9bDE/rOfGcsyfFWTRyioAv3ypEqTsSQap9ebGJQVDdvfY0tf4GWqdRbGIwlTwA3wFgxRtlLKTp5pMi346xUuwiap/k12NgRsVck+9PpHdd0mxJshyeyynyQ8MjWqHZjw19M9s6E2Y/yXtZ/jx5lj5NvyVOxUCfWr4BcarnNAdvMlpjS9k0ccASf0JMuDRLlqAo1xuEHtae2MjdwZjOZOM8KZ9i5rOFa7T4rOXsrqyeezxcIpiTlucAGYrNGkVPGb+kn65C1m2OjwwohE24IlKlnHNJ83iFCsHRO6GmtN1thafYMvCkoRzyxsXZXNIl61Akp+zpxjMRwJ1jtalKXcT0A45H5dAcXhex0CdR89ztUdtyYca7CQ5jhITOhqDnxEIwOsdm0zASKPwZQ4tHZ+oOXzEh+IXcXg2kS8/gXGNLM7xXhOl5hnkChe7MU4SAUfOP9om5WjtUGeMJ3rlD6tnX60hdbq2mhTuZbS0YTfqr6NZWSMsGLn1IF9ZSekR9GZ4Yj2S/X5ZL8tfqgY5XAay/uoufnAiJ/z/zrTe361Y7ExEhvnKeSBC8xzBkucEy6nLtJ/YxHVpnmD7XkPt//jMo3Z5T1OcLa9g/eZBWwyneRwG9/HWBLQipvRCc4Gtp2GMFFraiJEN0g1J+Vob2AP/xM1ppqOrVAexqbJbu5BumbyjafxGyvh0Mnf8UpC6NhyIygGLb7KQ8VoluG5tJBt3Wata424C1W92z2jmh9xafXAOrWidYpouK55xcQQfgva/nAXxhKUevdCjbHQrIA4TVbr0VtwBrQdFokjMn5NJHGU7pQ4Ck9y4wcr74sYgK++cbip40U83EsJfIKRC2wBbcrnPOoeyTHlXFfEXtUX1U/jiaw5joPcpE0sB8M9VbfV1IXgCJHkrGtmkJ/F39ffDRZUQFGgQVXAETRqgBjYJ5XVMLtJgdSYAZaPGFcbw4QoCNpQTScsCjWYQxPONJbkjhNhW7oRNY1LYwCpljIKv4jGMIpZOq56RNlcmjM5ztdEVgImVnYSJSZw1If+Oe/6HS5AWupa6ygeMD2s8y8bInZ20IcpYasRUGOk00W/P/uRI0gDMMXKdsHy9QlC5o5LnmZ//fGcdY8exI6hdQCjZD/ZEdZh106MRgGle648jTPWcyX8NEvmpWXFXVALNBd/USDvxEc95/CkVw1AXb3Wo55ZmXkk5VF3yFYuvmHhg54NYOHcVyLeJdGM4NtlTCdB5BYvqFXoKEUaxb6HXwAADpONYslGwyARmbYOT/zlWIx/jE211AjfXaIo62Yh4gdana8tJ5tXywuuUK3TLu223unVo9KFVhDh/HMsiI9/uBRfwlJXV9GmfNkOHA384QOw3KhbrrLcXv2rslPRS9sza/TQsUrXjz29StfYYycEw7VQ25WBsDHlLql6iiaf/7AFLPbS7KNvzr5Crj4GIFZycaijknbDdqHyo+8PYqtP7w3RhqIKFs7hS94U5CJDQhk4hPHmR1pADbjgH0pV05tO0HG18ga2ygYGwW0LgxPyCbRpR/W25nG4BBkMHI1ChrTs7vEZKdN7ZB44+dKBWIXqBYm6zF8Sv/dfpWIEuwxU5xYnPZqrhvflfiH8q6O2hdNo0lQflj5kf8JfeddQ9z3zs5TffQDILUdF8rLlrC2bTdwDaVbGHW8f9K9PmsN37831APDKxPnDLiQndVI52cBnZgFbvn6HU7sSlCef9YEVIJRh6KG4s4rgJdox3Q8D8G7+S8yc2brGS6Vp36qYXaTdgvxuMSKkUjZG9vSJlpaDOuGF1a+iS1kiKZsY7VpfxgAM0ihQWpnDzzUST7rGfPVQp5WtFtxSpKGHGzA/H7ezsRkvniCyhweXTCNHc0l8vdUCAKklW1nJgc8nqhU1PvNG3faFecHuBkc7p2SWIe2NL9d1wvBLm+3mRw3PrtokL4jSSyJk2vNgAwNXob+KCgDPovTmEHv9khJib1uSV925b72nNX8UotYNL/Tc6ivKqySBwkFvFnETnX70bSCnbGDfZm72cTnyQPrE8HXcyKSbb9x/Qg5rSctXfwVPHLlVuJLFqz5OVVgHjl7B0fkFjrgVAcMST2wDV6t4te0892IVlEOIOj32h8AfCyj/cFgubKBff1EwtK8HGTiEFLbfvVM+2L76EsHPpgY8Fb/tL67pJMFyfj0XwGtfGF+bVMKBcpTKWpLobf7qJ3Q8vqkgnh0ZhgEeGTnfsbbZuZoVco7fe05vPz7RJX8M8UtdWckXzmLjgJkquc2ElDw9WlTjX76Zsdu4yE5MXyLyoYN2QZnmu080KWMSbM2NEXFo/BMGuAvpxuw9iC12IAPZzNzWN6bpbn2AAPN1G14/b1UkfqyFjPB2EslG9kqwnBlX6rVqyFA9/yoNIGm2Y53Qdc5gMi0egVjTwlHCFyWmVkpqchPkhmFCyyOHJazZaWnx1k7VmTuiqOwG32SPeIuOriby9taIxf7ku76JOpw/k50x3z1wsjoHdFEhO914i9M29pxNyYw6sooE9swDMvBtBRPV6/SouZJhEBjRBzHX1vpfRCjBikHEX9HijcAEM6kDzoK4RTapusye782Jf0zk8ShVG5i9g024+xfBB/7t/KdjxKrmJGzlyavm6srI7Nn5P8kn6IEJsi4tOHXbLrXQ5XYcOL4k+Ptcj3qSJi5aNj/y1YRCGK9OsGb6/jLtlvRRpxBat8jqKkiyt7MAweM/WOOM5Zp4qxjcwVZHKEYmmZfE8884oPST61uskDmbpQi8Y8tsETuL81kQ9xfTXekQ5NI0vrVECYeEgmpEjPlujE5M7Q6zVEiDs3YZk2o2z7Rn1+fiP7MEYRM+ULebWj7BQHGtgJJv+9XxBzArR/pzS+NBMIjW5VfyR2hOj2LZybaAwG2FiFp3FYK/Qh75+AGfJiQrDEY9HMvXy0f5mUDKRbvXfVSsNS+KVntPxO5Sf652on3L2fGKvt6WZtpXPUl7UKOfOsHmcCa1JPfqxt3LPkUZRelQrlzViVZ/AuSUyRyJde16zOOO478ZK0q7+ZKdbL2yjIZQu5y25pSxCHJTGd6JIjiAM9kBBzhvPebZ2YBUxGyMPk+c5T3n4KzZ9uKUy9BxdjxtTQQX+ER6rWVmILQeeRzWDzpsfeEUshpgw3W6yWZ1wREzf9NIrJS1zt6hqafyHiKhc5ngcDDy9aXUR+DE/yJ9nEcX/XKtHEMHgfZ1YtVpEs9ehTCIRTDtOe5a431DRM3wcrugEfagX0QUA07Ih2Ss3on1aT7UysT1pLAEM+K1jeW/qrQafr0PHuxz40h3hrdqIGaAxPZm7/Ebn4Rc82Ho9m+t1qqlR9MtwZhDSOG/5z8sioMpFPAbFA+JdR0Y3VD5gdP/m0HmC5WAa3YJtofLCf+sOz6u9PxUMuESQAdySxN2HCzeEC50q3cxxxPRn8XOHVJhvZb9xJnhbEQnoquWvZbF38B+GzdWUrnLdi7mCFVLDrzwiuXf6MCrYHICsFAuyLhS5dBNbmst2i2QvaNN8pK4VFz6NA3oz+4bwnivrPXgWkLmR+VirPRSnyOawbdjd62z5LiagwoT+QEVByVajtdXvBFtxA8c7wBeFrCf0mFPQC7GgcwtzuT623xJ2iMXcG+pYwEMIDYl+NxO01RjUpR1c9i9uYPFM3ojcLkf0/NVGSqTHZRy5vYCIysxHXSyZspSt+MDbmcAJaNBFebCpJQ3+ofAMml4dCzqby20PKXk3DDWBpLFqZQc63DOrhDvgmZB6lzV8aVny7FPs08DwukA2rjmnfAOtuF2j02VWUnFxUUGmq0PR9lr4q33FCWXjWtyU+iZwpiyclxNhFGlWz4gXuQ1vnDldrYNjT+pa76RSlKlzak/ZIrfcTQySeSq7J6oOpiaPEMDDSR9quiUpkoF/pA0EvGvj95AVBK1FtDdW4FwFR7bCloNgmNFxb1eHHQZ86HNRLKKT8JbdBwPs89L9ji9BKhG8cp4kNDhjZI5tCBPaWaXHtC/kwih+Y4RelmXYUhJGri4CsigYSmmDl/HOYaqA0sNsNirMBqRs0euyaeTlZffLDgNI36emaDOoal5c+olTcvtWn8UP0kGFIii0gS6bJYg2FMWg2DUfdi0ZRBHFcPFAE3xeGyWtKaDJVCKeFK11kw7P6HNUeA0yNxAX9vzSwylb3UTZc+zStDsiA5VmjIZBnck42flvoXArS2LSkidlJvS5Sb0+dxPuoxj9VUMOkueMp5ZnnBL4ac6a2U7CqsvHHQ+IVFcWg70DiVPCs1i8KMLoSSN5gyZesXG4hUY+403F5jxvWtqrDE48e3uSMPnCVNNgmYrH7j4p+92hhJ56NHEvXh/G6KIEEGrC98UQKy2zrHstf+KtkpXE6Xo2n0t3wdUqT1oChtu0LQbSAzKbFliHSPjmOySWf1GUTBWKuw6+mK858i/DPcKVc66Q8wAfW5+DO4htb7Xhu5+iayjqWLGuiWlt6dMLoeyX1kAGH1vEMoYW02plSOosXAQGSjOEUVBnNqle5WptA8vNSVFs48J6wfiui2SCi0tPDmoyLNlEWBxBOBHpvB3Qv+FFgcMw1XMrsA7xl+X7gNAjZJEVXmqphmTZK8WnIT7O9NDZy4hOWteuZ8cX3BjTLBwQV8qqH1CdXxNk+QIbOvGwWgs8uEz3y1V2WRSBL1WqGyhMhrCmiyw1nIrhhv/053Ks27ryi2FbPv21KJEuCiVOtnOa943BBZuNfysyktJAeiX6S4Ezj+jTiofyScuaSK+4oPacwbMugIbfXV59dHDmBuJ8RVNEYshgpNJoGXjaXypkQWz7C8tNWIGGp0WpdA0SXQ8tQEBBaEnM8M3TSXh9YxRwTz6+lwY2IooWXp5YYqbdLewUvNRIKrSEVBSYTsMO8Nw6169Ma71pUI6IacVMqpf+DcW5KkjenK8YPYwhsgc/3Nf+cULQxH8J38kKO78JU50UuV6IGdx+qreJIlyxXDAMtqb3cF/noWtPu5rU03VJ87SORIFT+F7WxWvjGHh+y5xCmn78yZeCDA+xoDq+Buao8CjbQIxlbq9BdTryWoodT3tRcBmvbwsvxx1d1GilB8byP5NTftt1G3AABY7mSYE7hAjUDJ8Q8ga/HdL03gtE9eBu+3CZVHIIM6LOQKsXn5Q5XTaCxNqAaEB/siDcAA6DO9odXJngBfcb74/F2tH1FWX53LlLMlpbrEqvP1E6caU/KcO9BdO8D3YQVZYn5ERhoRDZ1px/+vWhFIQiMWpDnaVqHaQDMOOHneFUJpSchBt2K9RdK1PSMfn5qZtbUXA15HV8KF67q09S1oGLhAXaw0q3UygGcLHqRnGBC7ca0MJCZNarBQImdUhzzBDNoYHMAioRyEzeJ96zbZL4thTtZ9jtS0UAHuVg4UgQAUVXB0Cks+LBC0H1EGU11cKc2FUCOx7g7cjywuKjxzkL9f7ktojWE/k6fLoSSvulqpieHtjfD+KxOsvBs4aoJX63VuVOh/y87GpJiCaTTSKl98qRMzAnFFJgWDFbTgjYdrU8Qbds1M5Rvx9DFpfVd9q5r5TcD2AyqR7KixpGiryAsOSZZcCt9elcDHTEpSX1R95h+ZvFvcY8h6j0Vui54kmFsWry5OcVJfjCzVsXGk3mu3bpGbOYsyjec2CjMqX1eH/eAq/SK+EAlLm7FsKk7RAquZAqMPLGuwNhSAapXf5pRIMaVNYP3VGBh2E2lxaY7zEJxYa/EP9Aft+LLbqTTFjW2PKmxIPMv0afxMvkZsWZBB0hAfJxIaBqeUKdqlnh+xtqXGYNsOBwywY56/3aD/6aoa7Bjsgz4H95ugN4woWp24i3pgVCpQtR9fFxY96u1FgDJS87MPhbjMUGZO5ADhh09Iuf2HxmqdqYpT6Qmv3Mb9LSUW14KcsrRJfvT7ECzGJP+NITetgyrkaHk3w6whrWEN4B3WtwDbcwdkbLXdkUTZG2TJsqI8RISImBGEhTyjR3ZdYN+UatX8bm4ENBjyML7KL4gzGwweflsDyadpRJI4k5k0+jo+Sy+zDxAsWRIFjw6klQ+qvD9gYr3nO9dR9xsKppJcJwC6ZyI3Kw6BiOD0sxdcrSRtGEL0+XbKmIjHprqVYhbRqg2Qfzm7hHVAbb+5TWYrRucTSFgkzFH6LTe1oDS37FiTBztIbXKMD0FAMeMWvJgWZWovhkw6nDOZJR9CAn8ESAzNd1j0+XtURzl12qn+AAyq6q0VWWjqUPpAhxNMWAoOXECS/aakOlH8Fc+9zUoEXc2B4ocGUkgNFh9lCtDdQL8LcOZihF3SZ4LscADHDCwgSlMqkEJcBpJ1qbGYWSTCebYj9OlMopcYtLzQ7LGgFpTHsITUaGbMbTtd9mZ9f3953a3I25xq6HNRG9DkeCNuQ2lQKq1Y1FD6VoUnQrSKbPgmWdO7VhaubfDuQrkFv7p7oL+tEZsyQ84VkgYOuCOtPGIJDrn3JnPmZorDsT7fa8hAHQup7aGfYDUnWbtpbcN3artSKiUQK0rZGXpOZNzfLY2FBPsURrKmDvBt4Ial4/2Bw/UDMg3J94WKObDGkw158AL930mjuXF7u2mqf9k+Gwlv5wYXK2adEaLd0orViGNO27DgicqZ11ylaQMAiAAZvDNo3Gaji8mW2QMAnRs4gK4PWzDwYuk+Z/LkJ02SHPkGZYoyk0oObmJR2o7SJ3WeWnYUbXHg4yaXG9jFuwOSkFI5xB9MKiOAhkAM6eqMFFNAgDrLjl+xXJwp5LR1l/jsFzxPhYoyfBV0sFnyUeMzAG7D81MuseqrZcKm2hjTmICApPC4ewSlo6RrR3R36I8stlu17jKZNFThGReQfoxD4gqkRHGgbV8oUDsxni2BbXZ4/QbEN/9bbOvhmwGyXbNUQQ5XvS2/Vy19vfh/JHtkGQ677jzYvNZWqOUatErqqqhTzdNySH8G0w05sl+DVODl2bGTpwyPurriVcoun5+nJ4AT+clAiAak17fhd1qB471HZxaJ0G44od23cBs04XQ7U7YztLp3ZTcg8vcTQDOCOJpUarAuKeTHx4b2cRzOfB4xXTzqgA0UTNzRv5FEskJBUoetDXXQpHckeYozj5qCXhVrnBgXwKzmhnz4LE5cqu0gi6FhhLmjNg/cc0g997MvbkMmbc0f9XAfl+pXHiSdDkAN5GozexSYJWr4BKBje+iWXGhK5EiZ0URRcNOti7VhElFXHnjleQzCkoldyYEM85la8qj7xIL6pBZ58USHY7z142QoeapAIzxe3UfKB9ZoyzgNRUkGWSny5/9uQn8zxyRHTihoihJ0qedGsOs7+IgPA96Y31bMM9KFGa/9xw14ztOesIB0EdCRYlCIxdpyDkjihmsSdFeX0wBlxP1Hr7RIEvWH1saJbK/aAOTNMXvqCPT4uOJ2SXhvX/7KbuXfVOn/ZDGv5B/l2tAmJ1F9WoHE8Gn+bi6K/2j0QGAN5Pa4RLnnOj1ntvka8UDrzz0eFKec98tfzzJhcWRg72GvPCFV+56ykTxhmlQNuva8pl9O6NsWAAEs1k8P8OFIdfwUTR4U+xWtWjAj5rXXnCz7NDo/TYilV59KuwTgbu4IXLlIK2T802OFf9QkYOInIgMklP/Wyzwd/GrktzqZaAu+xFwdyBf7w+lBltzY47PcOQXg+78TFRvzRfUG5xIA3dBvUQzFgUe7IoFEr0NxAT5rby6frVQcUd6DJScQYLun+txUVIcL8Cz6L7jyaTCGoaRHUgedcf9KBT2SwT5i77/j5JXJTA8+4yHv8ss3WWvJhMNn01qbZa2gaFexISGJXQnEUzT5aCESRDKG3/7HDqq0Ivkrq7O7Zy12tA0GVJESmuMtgUlunKU77w3XXLJsKUp2nwZey0L/7Pf/ClaqGntsySHNklOiLvEeDZtHvegnEDpH5LONHZG8nlW4nYXPr0H4aIsk40wWEAYgEgw8eOkd3O1fFiweOees6F3dpii0ShFWBF6p0JD7Zqu9Ws+DYtvoVvp5Ujfnf0QtRZGExzrxqN+lRNIuAGhX16Ku1D6zjgyx7a9u58qMQOBPaSOU5xUcr5CRlQauLaK00cRgUE7Dei3WMzB/53jDLfNHPdLWZAzKmxgqoNokSj5u1x2wsnsRrylESHvndQA1PUPIZPuJ29/p3OvBMplQLMUa0dYRXGT4UrwdBkl6AT7DpW6haejm3mLgwfp4V4D0xk8RKCBPiJdW8IlvKzYRrteSlFIdf3pL0L0jAH58KJUCeji9zrTlRw2jGB7N1u5vuSD3T7DSbW2327GIJbriXrjuW4Itm/nmeBy8oJTbcusUb5g/S3ZHdTirl4c8pXAoBbJHyc7SDQOhBkMT6HtWFjuDQG09vCApU1PQtK9F7FdYMquglevdv1UFgqVBNCiLLl5tHaJQXUHXu8IeiJHuWCd6gT/GKLokEeud1ROt35psV/rm2GGvKW8po2vrGkzXm7AYaC9wwBCI6EzLrhMzZi91rBliBAt1FCAUDfo64+ay4XtGz+rA0eINKsaK7hLSkBIyCr/5NPLGT219f7CbQkXDcT/W4d5YRipAgnPq7YGOSm+ag3tQBh66szLI+exFOt3B3x2swqm+r6nyipalZZXzA/DOMqve+1k0d/bMORCQ/7xHQK9Wo8CKaqFX1tOVX+BMUjP9g2uu4jKjKg9rwxF1k2PRTahCc3BVgkpD7OchZ/WaR4IN3tcC7VNDnfp+xreAHMyNzhv6mERyFEo9GtJLHGF3uE1T7K+DTASNd+UT+W6AegkvIh75HMkFFGRRQ68Ewm3PKW+oSCrDOfxz4LwrQz1rjFj0pNbR7WOEi/bSrDFx0UeHNqm9aewXBiz7P77aJp7U0yNKWoQL+hrqR1hrUyfoAhex1fOQ9zL53O8BBTO9/qyrijt+uegjOY0efe5vOMeGZ8Eg7ocujBFGLSI6pvBxb5nYJnQ2iYtDQYUTuCgdN149tL4vpg2x4Ops8qQOa70PBV474bpPRURPt1QinwVWU02RG5alMNXDkk0rqeUj18OkvaW8n6Ij+Qp+3czCJogDJe0zPQE8Nrp602Ma4Q8ICrm1+34JAqesJGWgPIlr7HxkyXXnFoPcpOPMfbKLcLrSB3NtgLHUZj4zMQOwc8Xg1oE/8VTF5EWqte8lhEF/wkZmadKYVCMC8Jn3rSMgHvMlTXW3QxvjREv/x0s9L/9QiQHG5RPOw5d+sEaQSySETXp9TRb4gwfNbRBA5/9R5io/qQVnPYG+1pqveOeU3I6wWmcFKE9tpxTqWax3g8051XevwJbr8XPX4nqs6haVL55mkGnRGAzGJ/FDdeS4LUBm7yXhuTwl4rI4QeovU/7/3EVYa3Krl0M+MBVrvFAdmO7WqTlDRQAERfgJzIIH+Djk5hxZkStKbORVmoD17flk2XSGof5OSz6ZXm3qBd+tRYDhtEv8HmfB6e4jJ42EMfog49azrlwE08aRvAw/lwlSWYan1qph5o2kDsD1blz8HDUwZwzfJNoBmcGR0ze8fdrJokAlR4X+43RB2Kr4dMYvQm6PwlLQX8qZbVTAYlmOLK37HMy58Y2rJDAOuAcRDLcBbEBjR+ZSGc3CJFdIJgtp0Wp0K/t62H5LVLnD7Vv+3l/RcrAo7hs8YdwJVjypQzbSt3GXJJej1oRYxNx0PGrylLOP4ZT6WQdcwCAmr7g5NLjxx4cNuGGKRKuSO/DJLS+GgXw8aNm8E+Ss1k5lyj2E1NI3bpZZFZgpIzDNj54qk4sPwhhgNxLRwJrUFbWsxANGZl+pNq9ZYFW9P4LCfvRIPHdO6WOmdKZM4U2BJ7tCg+sGM6aD84fqmTKnfM30ZwALAQr7pEQTC4Y08vR3O4qbzFp3Kqq7mOLbkz9wI2IVHlro0YdTtthJMHw+xCBn01cgZlyPMnR8yRoXq+r5OgT+ZtHb42uG77XWQhQw+DQQaf2yK0N0fH+oa/vaYHYVtT6T9nxfq9+tR4exd04ASYyLkO4RasCEJp05ZKi8LvvYahxo/YFIsTuoZ+/KGm+oPHG4vMtB45dssqc3LEQeze6loko86z05jZmMXCXlibcT5vHleQ6jW0pqP5O1r7NIjsigZTGsT9sQD3kzeLWSv+KjzODUmXC0wcXZFmSRysSIupfS9dXSIp/oVF9X1Tk42xpGP+hfYXKWBA6an1RXAS01xpwq6CGRb3BhAINtHnK/McLJjoTBHCe0vO5aJkI6kADWZagsxkykGSR46OKFJZNOuRWgc3oiT5fqjfXq5RONsbODtUWck6aGhUjtdCVuJfAVRA6ulfPNClh+o+4oB8Ok1Yn8MKUcoLA8ceIu2kUfH5v0tTfrkGspqL66s6Kqjzfz/M1E7q+VXOo5RWtYug2g8NGIymeWAwvHRgJCeRh2iyUsJnhK0lnK8Uk+rBpwzIOqEq3O5wTjZ/w5iWiDiUyC8RfuuuDyESoU859pdSes5mTV9oIuFe+lI9xZVFCnR87nylntKl/fOdJ7c/P32R1+iSvwEOwO9pE/J+oKf55vNrPtinwMLdIB3EOd/wIbsZRM+dijNhrIUz9SiCA/gA/pVCzvchfqPygDvcSY9paJsM8gxjjP2YtuHcC6QSmizPZNcN5Sf9MjOHaYhn3Q/RcveAtN8/T0y3s+wnnw8ACnTqxFcazzQE2qOLAR6EKLTDfVjE9mCHM6pErMBXrG/dZl96MTghbqcF1x9jSzy0uZ5XZ3R1R650rPSgRb9tUFaAAaW+hwUMudm0/uB2eTvz0XjmzLNcUTSv+jKovvI4EP4sOjvEkQYTYdMUTD9VSTU+Gdv5776h87DiW5p4P9BrT/oUKJnCVv4tao+PFv66H+jhYGnIgaICSrQmAIpw3sLkNUYNWUxMIqaBSHUbGXhc9Qn+IPq4Gd8cFMRCPbCp+Vn9BKccP6cIPSwzfg9sSVwJ7olUbWSovJ29d4IojaknZnoFFjLDqajQ3nggTdmbOTy05yI5KdoTiUtUhMlUV3kgrekcGZ/bHMod+yB1YdIia7P0EIjWc/lETUaTBqSqQe2nz+HJw7RjTSIISqetEmza3lcosVbA0WkxfD8YbK5NF//hL2e6hGNJ63HezTkYDJOJUSWaWgPigRlI5w9GKjD7bZsLbg90wceO6YcIjt4YcG/IiYsAGSDi5j2kTNOykYw9Ssee+I6ulkaXqBOHlXARevdlm1NECGelqT3B1tHZ6megRvJWVAbyJsbgH3I9vOZ0uqsClhRB67qD1t8CxIKClIj2P+JS5sZCeWMO/kZxko8GQADlVViG/FI02Vm7hodmhkntkRUGAUPvBmKR2J5lfLlLU9VZlwiKScCzY8Sjza1JpXhzaIpIbSRAQj849eBmHCNekiLumHk4rY0G8oFhiIDg+8CqWBghR1sM1qQv3315WVwfJj+2LzsIo3//yTj3PrG+i8bK6ArNvaIicWEA9R/1btOZmgkLIoaThcVQSTo1+V1rM4iS24IblZ5FmGfqiSd/67Fm1mX/4oXLqqzpgPXJH4EPX2jlpYr5QEYD9Eh3MVYrnr8hbLMrmaffHR8VVNxSACjOQwAt3vHbsn68hEImdr60ZqWWBBjbVTe853FeZv7LRr9rNRwou577twGBRep0db9gYT3ZPX8exh9sBJpRTUFI6MYPey8XUOVSH9+ZPQ3vKNOe41YDTgTLQgGDtJn2jR6m7p6p7Yn/0+qi/eq1G8QVe1bERkSVBTlI3uJikvK2hUQVoMYh1ptecwXTKJ2Rl57oBaljE+9rwX/+srwoKUi5tSdUEYmegiXDQyqaJpgAgerNAC2UEhmpSz0sxg0FKThR4sOcrHPwef/Z8kirNMVjgfElnqE5tAdx9Y7wxW3CmWsEPKMS6Lf1jXPWOaOHCyfPJf8nIp3DS0hjP3zSwwcw/ys0In8oayq98Db9XK5LAjq19coTbc7OqEDnYNXD9qqwurgtsGovHMFWufVRnQTS1mQPiKWTv3OJhYIHhFFhqA1srNMdU+J7uY6DjN6XGItw5hKNcT91jfPA2VS0UHgcAzhwLZaCCCQ/+t9GMwRc1feb8DoRfAAHlt7G/VsBub+cG0urwCJkMpao01dtQ+9IVa3nyJx/igfi1whK6zgrVIUFQTlsJRaBxPkaMNE06PjZ1gLgy6rDEbahClbfE6u3iIVuPfpUZJLmUyd9FCY55O10J11mAroYTqHgcCPyCgEFHaujP7U9FYMZShnepl+1ht/CT3DOMAV9lk+BZGjIqJ4kZoEaAjA/inlKEHnciqBcTgmzL90QhtnuitWBFgD3gtJMtiVsdjP/VIzdSeMi1QB0jkHSg2oGueqO34qi+2+kVUpV9phQPwAPeWhzAmZuNjEXc4WqVf3JEPoLwVYCKVKthdGK/SqGpxoVkeAMBdgsDi9H9kqOfhuO2qlGZwSq/+Ra8upo/4GcORfffbrIhWp1Aup3KTwuPdb86+gqOURlzMksEqyGrDBBpYHPXj4Q9af+4heUd3T3QtBByUcg0RBpqljRtMchb186j7WMphsgYsuRdxBccbYI34HUSJ4jEEeFY4tURwAAXsUcH8APyV7sNIFj5DSqwmkySgzLdEEQfCyrqfMTnlxnFOiwqFDMqx5wo200hEVMEiu8cjZ/i/ATFAEA0+hGNYdnd4crkgKFeVGKBCeCiFHJWewGgLoJN+AfS5T0Luzn9vKGSqIO1P7KedMFOz7p6AY69jt5hPOp4yNhHnaAJe8htEm5sBow3AOwyUoB8gk+x4CMEZLZq+QoDRtuPW50HMYHNFcGMCR29P2ggpA72KtECXuK5Dk+/R6JhGC2T2ya06jtgTrBWy/mfP5HpacKCCix50K7uv2IBl9Dk2MoMIiQyZntiupceQxgKFmuVumFmdD4wwZmFQU/Cfq032HGpzAgq+uLyxKr05+J3vkzP7BlkyfNlCA1drLdCjZcK0l0XiMqGTpx5ra59nHVXJmYQf/SZlap7xuOvxFpCaPC1AXBJ1/PYc7WW8G9IWw4AEjPN8PN6+Jy8vs313hZHvwSjDSwFDMTZq5MtTdmbvFwKRvfIia/QCx1LUQmj9pD+2eoNuPPxgj1Jn9iljDiWgAaoaTkuDY+AC+L4vsvl8nSdKIKoxcCjG0zQBeCbg0uEAbSrm75pZmMbDCz7YzNgnQmFkmKzwuVerwE6+PVKwmtsUBmmTxECOaXyBwWRELGwDuubo2kUJejDbO+nWNq1UgSPOt5mCLzAwcvspWIdxtjtSaudlncrzupO5gZl/wdfK60glriTfVSdWsmdJeKeb4xEkh9Fs3B/bT8ZAAH1Ms9iKUu3gjqOveT2cM32wsf3TzZGV7leyOtsEVSYbbmthfz11feLbuEO0YHx81LxRMHQ3k7fs6gdk+e3gE97C7uBJTyPv1FaeZJG4r0ysjC6czj/YsLfXAQNKfSGdcI0X+ZuUOP1665mzneH9boM/nT3lWhpeuD/VD4TshxgHCIvMw8EYNM/rAdgNUUuNPUNnhJMzkXFrlDHROhZ8MUGqZKoUMVqYiwdMa2N/q5FcperHgLqe+M2Gi8m788AzhkCRd1A3tXA9lyGPXa9E4leWAcYagUvwIKnJcO4YMw4X0Z9wBHmtZ0K6JQZEBDqyfySl5gP70c91YpXcc6WnB+XIhNpCocc3bH8du03esK344bh13z+0EZLNeZdLjy6X33ZoBWcVgR/fB5x7otX5PwVWttaJmgiPtjEOXeWTxFKjiq+lDvLnHO5pv5BN1aZiaiAMnuHvO4XJt1tYANNkBOMEFyWnrnWG51tW3K0c7RM4/LC+vZbPvC/r0f9CLz+jdl8/6JP7xLCY1M93f+nRsrDwIJ14CA/wmjPpvPX44BeW+G45LKgKMHJmkGpNJxwWF3+Hp1ei0AmqBK+GMOgajXIRfdvcPiwcFwubhdX6bMaEA2i1zHpOiM/B6Wpy4SPckmaGH5hi/ANMktYTVgkEAYUe7uzkcAdYg1TsH1ABdhZ/6d1SsTZqOFct8egj2WmSPILrsp5ouCGwQ4uGuteIK/CvFObpsG3ZygjXStjjsVM6/OHADDuoRJ1uo7dyU6LbzigBAWD2V6N/ATI0Hde0r3aD9Rek2gngAASpwN+2gYe968CFhvOzYAU+GAOzjLF5Y7Lg+meJ8dBmGVLkXB8IdAVx2E6SXIq5wDmgsmTpMxzoAmA5M6LFhIfgn2WIeslzOtkgqEQVBAlb1XkNznX03xbicRfeE4AYX8DeP6wsA/nsJ9CZVz9IS7IXiT0Ev+00sJBCYpJ5QN3AxXTLY1AS2TY3JMRW8Kr6AwmKxF2YGJbqZS+TaBJohoqCXJS+BeMX62PRIm/rQcHhIgtnsLroOG8vaFzGoYzFHe05BD9Qb0ZMWAHY4Y3p9IBSU6xnMiucm3keAeTmj4R4r2oIWJAe7tJsRn9aqajCUS/4GwK2LkqhwXhLwHFUdni7sm6MQZNjhL7LtBEYA+SfZi0WIbQI2y+ly555cF9KxaY0bacYXH8fjR2d/DUeKKqiqzOBg4/67pnyYxLJvJqgQOJ+Mv4ciPCwy1f9ESW1klFSnr8TvunR/GJVgAaQ1IH2CZ1WzIqJRJJLc5WiA736IWRTaNUx+2En5NTrOk3xIAE765ZbxBZgV3NHroDCr86YTAAwEgAAAA==";var as=document.querySelector("#hero"),Ze=document.querySelector("#emblem"),wn=matchMedia("(prefers-reduced-motion: reduce)").matches,kl=document.createElement("canvas"),au=kl.getContext("webgl2",{alpha:!0,antialias:!0});au?A0():(as.querySelector(".controls").hidden=!0,Ze.removeAttribute("tabindex"),Ze.setAttribute("aria-label","FC Barcelona crest"));function A0(){let i=new oo({canvas:kl,context:au,alpha:!0,antialias:!0}),t=new ui,e=new Fe(36,1,.1,100),n=new fn,s=new fn,r=matchMedia("(max-width:760px)"),a=matchMedia("(pointer:coarse)").matches;i.setPixelRatio(Math.min(devicePixelRatio,a?1.25:1.5)),e.position.z=8.6,t.add(n),n.add(s);let o=new is(i),c=new ho;t.environment=o.fromScene(c,0,.1,100,{size:64}).texture,c.dispose(),o.dispose(),t.environmentIntensity=1.12;let l=new pi(16772560,2.1),h=new pi(16758614,3),d=new pi(6724351,2);l.position.set(-3,5,6),h.position.set(5,2,-2),d.position.set(-5,-2,1),t.add(l,h,d);let u=new On({color:16758571,metalness:.84,roughness:.19});new Mi().parse(su).paths.forEach((et,Mt)=>{if(et.userData.style.fill==="none"){for(let C of et.subPaths){let F=Mi.pointsToStroke(C.getPoints(32),Mi.getStrokeStyle(.77,"#111"));if(F){let ct=new ge(F,new xn({color:1052700,side:Ve}));ct.position.z=13+Mt*.19,s.add(ct)}}return}let Ut=et.color.clone(),it=Ut.getHexString(),Et=Ut.r>.45&&Ut.g>.14&&Ut.b<.12?u:new On({color:it==="000000"?1052700:Ut,metalness:.32,roughness:.29}),J=Mi.createShapes(et);if(!J.length)return;let L=new Gs(J,{depth:Mt?1.25:11,bevelEnabled:!0,bevelThickness:Mt?.15:.95,bevelSize:Mt?.09:1.25,bevelSegments:a?1:2,curveSegments:a?8:12}),P=new ge(L,Mt?Et:[Et,u]);P.position.z=Mt?11+Mt*.19:0,s.add(P)});let g=new je().setFromObject(s),M=g.getCenter(new q),m=4.25/g.getSize(new q).y;s.scale.set(m,-m,m),s.position.copy(M).multiply(s.scale).negate(),Ze.append(i.domElement),Ze.classList.add("ready");let p=s.clone();p.rotation.y=Math.PI,p.position.x*=-1,p.position.z=-s.position.z-11*m,n.add(p);let b=new xn({transparent:!0,depthWrite:!1}),A=new ge(new fi(1,1),b);A.visible=!1,t.add(A),new qs().load(ru,et=>{et.colorSpace=Re,b.onBeforeCompile=Mt=>{Mt.fragmentShader=Mt.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a *= smoothstep(0.0,0.21,vMapUv.y);`)},b.map=et,b.needsUpdate=!0,A.visible=!0,as.classList.add("portrait-ready"),j()});let v=new xt,R=new xt,E=!1,_=0,S=0,W=0,O=null,V=!1,H=0,ot=0,N=wn?0:1,nt=document.querySelector("#hero-light"),at=!1;n.rotation.y=wn?-.32:-1.18;function X(){let et=Ze.clientWidth,Mt=Ze.clientHeight;e.aspect=et/Mt,e.updateProjectionMatrix(),i.setSize(et,Mt,!1),j()}function Y(et){if(_=0,!E||document.hidden)return;let Mt=Sn.clamp((et-S)/1e3,0,.08);S=et;let Ut=wn?1:1-Math.exp(-6*Mt);R.lerp(v,a&&!wn?1-Math.exp(-10*Mt):Ut),H=Sn.lerp(H,Number(V),Ut);let it=1-H,bt=r.matches,Et=2*e.position.z*Math.tan(Sn.degToRad(e.fov/2)),J=Et*e.aspect,L=wn?0:R.x,P=wn?0:R.y;ot+=Mt,N=Sn.lerp(N,+(!wn&&!V&&!at),Ut);let C=Math.sin(ot*.87)*N,F=Math.sin(ot*1.19)*N,ct=Math.sin(ot*1.04+.9)*N,ft=1+.35*it/e.position.z,T=1-(.64+.07*F)/e.position.z,G=Math.min(J,Et*1.45),I=G*(.019*L+.004*L*L+.005*C),K=G*.025*P*(1+.32*Math.min(0,L));n.position.set((-J*.277-I)*ft*it,(Et*.115+G*.012*F+K)*ft*it,-.35*it);let Z=W-.32*it+L*.56+.18*C;n.rotation.y=Sn.lerp(n.rotation.y,Z,wn?1:1-Math.exp(-10*Mt)),n.rotation.x=-.055+P*.28+.065*F,n.rotation.z=-.085*it+.035*C;let ht=Math.min(Et*.61,J*.35)*ft/4.25;n.scale.setScalar(Sn.lerp(ht,Math.min(.95,e.aspect*1.08),H));let ut=Math.min(Et*(bt?.94:.9),J*.595)*T;A.scale.set(ut*1006/886,ut,1),A.position.set((J*.191+I)*T,(-Et*.045+G*.011*ct-K)*T,.64+.07*F),A.rotation.set(-P*.035,-L*.075,.012*ct-.021*L),nt.style.translate=L*18+C*5+"% "+(P*14+F*4)+"%",b.opacity=it,l.position.x=-2+L*4+C*1.7,i.render(t,e),!wn&&(!V||N>.001||R.distanceToSquared(v)>1e-6||Math.abs(H-Number(V))>5e-4||Math.abs(n.rotation.y-Z)>5e-4)&&j()}function j(){E&&!document.hidden&&!_&&(_=requestAnimationFrame(Y))}document.addEventListener("visibilitychange",j),kl.addEventListener("webglcontextrestored",j),new ResizeObserver(X).observe(Ze),new IntersectionObserver(([et])=>{E=et.isIntersecting,S=performance.now(),j()}).observe(Ze);function st(et){if(!et.isPrimary)return;let Mt=(et.pointerType==="touch"?Ze:as).getBoundingClientRect();if(v.set(Sn.clamp((et.clientX-Mt.left)/Mt.width*2-1,-1,1),Sn.clamp((et.clientY-Mt.top)/Mt.height*2-1,-1,1)),O!==null){let Ut=et.clientX-O;!at&&Math.abs(Ut)>7&&(at=!0),at&&(W+=Ut*.012,O=et.clientX)}j()}as.addEventListener("pointermove",st,{passive:!0}),Ze.onpointerdown=et=>{et.isPrimary&&(Ze.setPointerCapture(et.pointerId),O=et.clientX,at=et.pointerType!=="touch",st(et))},Ze.onlostpointercapture=()=>{at=!1,O=null,v.set(0,0),j()},as.onpointerleave=()=>{v.set(0,0),j()},Ze.onkeydown=et=>{["ArrowLeft","ArrowRight"].includes(et.key)&&(et.preventDefault(),W+=et.key==="ArrowLeft"?-.4:.4,j())},document.querySelector("#inspect").onclick=et=>{V=!V,as.classList.toggle("inspect",V),et.currentTarget.textContent=V?"\xD7\u3000Back to Messi":"\u27F3\u3000Explore crest",et.currentTarget.setAttribute("aria-pressed",V),W=0,v.set(0,0),j()},document.querySelector("#turn").onclick=()=>{W+=wn?Math.PI/2:Math.PI*2,j()}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
