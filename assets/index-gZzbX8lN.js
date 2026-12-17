(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Zc="187",ts={ROTATE:0,DOLLY:1,PAN:2},Ma={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xp=0,Dh=1,vp=2,ir=1,_p=2,ja=3,Ws=0,Xn=1,je=2,wa=0,sr=1,Mo=2,Nh=3,Uh=4,Mp=5,va=100,yp=101,bp=102,wp=103,Sp=104,Ep=200,Tp=201,Ap=202,Rp=203,_d=204,Md=205,Cp=206,Pp=207,Lp=208,Ip=209,Dp=210,Np=211,Up=212,Fp=213,Op=214,jl=0,tc=1,ec=2,ur=3,nc=4,ic=5,sc=6,ac=7,Kc=0,zp=1,kp=2,es=0,yd=1,bd=2,wd=3,Jc=4,Sd=5,Ed=6,Td=7,Ad=300,Ta=301,dr=302,al=303,rl=304,ss=1e3,Qi=1001,rc=1002,Dn=1003,Bp=1004,Lr=1005,Zn=1006,ol=1007,gs=1008,ii=1009,Rd=1010,Cd=1011,fr=1012,Qc=1013,Bi=1014,Si=1015,Gi=1016,jc=1017,th=1018,Aa=1020,Pd=35902,Ld=35899,Id=1021,Dd=1022,Fi=1023,ws=1026,xs=1027,eh=1028,nh=1029,Xs=1030,ih=1031,sh=1033,ho=33776,uo=33777,fo=33778,po=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,yo=37490,gc=37491,xc=37808,vc=37809,_c=37810,Mc=37811,yc=37812,bc=37813,wc=37814,Sc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Lc=36492,Ic=36494,Dc=36495,Nc=36283,Uc=36284,bo=36285,Fc=36286,Gp=3200,wo=0,Hp=1,ps="",gn="srgb",So="srgb-linear",Eo="linear",Be="srgb",ll=7680,Vp=519,Wp=512,Xp=513,qp=514,Nd=515,$p=516,Yp=517,Ud=518,Fd=519,Od=35044,_a=35048,Fh="300 es",Ei=2e3,pr=2001;function Zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){const i=To("canvas");return i.style.display="block",i}const Oh={};function Ao(...i){const t="THREE."+i.shift();console.log(t,...i)}function zd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function fe(...i){i=zd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=zd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mo(...i){const t=i.join(" ");t in Oh||(Oh[t]=!0,fe(...i))}function Jp(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Qp={[jl]:jl,[ec]:sc,[nc]:nc,[ur]:ic,[tc]:tc,[sc]:ec,[ac]:ac,[ic]:ur};class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=Math.PI/180,Oc=180/Math.PI;function Ys(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function cl(i,t,e){return(1-e)*i+e*t}function t0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Go(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array)return i;const e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bd(i,t){if(t.constructor===Float32Array)return i;const e=Go(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const e0={DEG2RAD:go};class Bt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(a/2),d=c(n/2),f=c(s/2),p=c(a/2);switch(r){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=s+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hl=new N,zh=new gi;class be{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],b=s[4],y=s[7],w=s[2],E=s[5],_=s[8];return a[0]=r*x+o*v+c*w,a[3]=r*m+o*b+c*E,a[6]=r*g+o*y+c*_,a[1]=l*x+h*v+u*w,a[4]=l*m+h*b+u*E,a[7]=l*g+h*y+u*_,a[2]=d*x+f*v+p*w,a[5]=d*m+f*b+p*E,a[8]=d*g+f*y+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,d=o*c-h*a,f=l*a-r*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*a-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new be,kh=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){const i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Be&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Be&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:kh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:kh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const Ie=n0();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ta;class i0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ta===void 0&&(ta=To("canvas")),ta.width=t.width,ta.height=t.height;const s=ta.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ta}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=To("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ns(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let s0=0;class ah{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(dl(s[r].image)):a.push(dl(s[r]))}else a=dl(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?i0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let a0=0;const fl=new N;class Bn extends Ts{constructor(t=Bn.DEFAULT_IMAGE,e=Bn.DEFAULT_MAPPING,n=Qi,s=Qi,a=Zn,r=gs,o=Fi,c=ii,l=Bn.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ys(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Ad;Bn.DEFAULT_ANISOTROPY=1;class hn{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,y=(f+1)/2,w=(g+1)/2,E=(h+d)/4,_=(u+x)/4,M=(p+m)/4;return b>y&&b>w?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=E/n,a=_/n):y>w?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=E/s,a=M/s):w<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),n=_/a,s=M/a),this.set(n,s,a,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r0 extends Ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Bn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ah(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends r0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gd extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class o0 extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,c,l,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,u,d,f,p,x,m)}set(t,e,n,s,a,r,o,c,l,h,u,d,f,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ea.setFromMatrixColumn(t,0).length(),a=1/ea.setFromMatrixColumn(t,1).length(),r=1/ea.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=x-d*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*c,f=r*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,c0)}lookAt(t,e,n){const s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),cs.crossVectors(n,ei),cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),cs.crossVectors(n,ei)),cs.normalize(),Ir.crossVectors(ei,cs),s[0]=cs.x,s[4]=Ir.x,s[8]=ei.x,s[1]=cs.y,s[5]=Ir.y,s[9]=ei.y,s[2]=cs.z,s[6]=Ir.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],w=n[15],E=s[0],_=s[4],M=s[8],R=s[12],C=s[1],L=s[5],U=s[9],G=s[13],I=s[2],V=s[6],Z=s[10],W=s[14],rt=s[3],Q=s[7],j=s[11],z=s[15];return a[0]=r*E+o*C+c*I+l*rt,a[4]=r*_+o*L+c*V+l*Q,a[8]=r*M+o*U+c*Z+l*j,a[12]=r*R+o*G+c*W+l*z,a[1]=h*E+u*C+d*I+f*rt,a[5]=h*_+u*L+d*V+f*Q,a[9]=h*M+u*U+d*Z+f*j,a[13]=h*R+u*G+d*W+f*z,a[2]=p*E+x*C+m*I+g*rt,a[6]=p*_+x*L+m*V+g*Q,a[10]=p*M+x*U+m*Z+g*j,a[14]=p*R+x*G+m*W+g*z,a[3]=v*E+b*C+y*I+w*rt,a[7]=v*_+b*L+y*V+w*Q,a[11]=v*M+b*U+y*Z+w*j,a[15]=v*R+b*G+y*W+w*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*f-l*d,b=o*f-l*u,y=o*d-c*u,w=r*f-l*h,E=r*d-c*h,_=r*u-o*h;return e*(x*v-m*b+g*y)-n*(p*v-m*w+g*E)+s*(p*b-x*w+g*_)-a*(p*y-x*E+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-n*(a*h-o*c)+s*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*r,b=e*c-s*r,y=e*l-a*r,w=n*c-s*o,E=n*l-a*o,_=s*l-a*c,M=h*x-u*p,R=h*m-d*p,C=h*g-f*p,L=u*m-d*x,U=u*g-f*x,G=d*g-f*m,I=v*G-b*U+y*L+w*C-E*R+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return t[0]=(o*G-c*U+l*L)*V,t[1]=(s*U-n*G-a*L)*V,t[2]=(x*_-m*E+g*w)*V,t[3]=(d*E-u*_-f*w)*V,t[4]=(c*C-r*G-l*R)*V,t[5]=(e*G-s*C+a*R)*V,t[6]=(m*y-p*_-g*b)*V,t[7]=(h*_-d*y+f*b)*V,t[8]=(r*U-o*C+l*M)*V,t[9]=(n*C-e*U-a*M)*V,t[10]=(p*E-x*y+g*v)*V,t[11]=(u*y-h*E-f*v)*V,t[12]=(o*R-r*L-c*M)*V,t[13]=(e*L-n*R+s*M)*V,t[14]=(x*b-p*w-m*v)*V,t[15]=(h*w-u*b+d*v)*V,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,d=a*l,f=a*h,p=a*u,x=r*h,m=r*u,g=o*u,v=c*l,b=c*h,y=c*u,w=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+y)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+g))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(p+b)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ea.set(s[0],s[1],s[2]).length();const o=ea.set(s[4],s[5],s[6]).length(),c=ea.set(s[8],s[9],s[10]).length();a<0&&(r=-r),_i.copy(this);const l=1/r,h=1/o,u=1/c;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),n.x=r,n.y=o,n.z=c,this}makePerspective(t,e,n,s,a,r,o=Ei,c=!1){const l=this.elements,h=2*a/(e-t),u=2*a/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(c)p=a/(r-a),x=r*a/(r-a);else if(o===Ei)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===pr)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Ei,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(c)p=1/(r-a),x=r/(r-a);else if(o===Ei)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===pr)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ea=new N,_i=new De,l0=new N(0,0,0),c0=new N(1,1,1),cs=new N,Ir=new N,ei=new N,Gh=new De,Hh=new gi;class as{constructor(t=0,e=0,n=0,s=as.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}as.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let h0=0;const Vh=new N,na=new gi,Xi=new De,Dr=new N,Ga=new N,u0=new N,d0=new gi,Wh=new N(1,0,0),Xh=new N(0,1,0),qh=new N(0,0,1),$h={type:"added"},f0={type:"removed"},ia={type:"childadded",child:null},pl={type:"childremoved",child:null};class qe extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new N,e=new as,n=new gi,s=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new be}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.multiply(na),this}rotateOnWorldAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.premultiply(na),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ga,Dr,this.up):Xi.lookAt(Dr,Ga,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),na.setFromRotationMatrix(Xi),this.quaternion.premultiply(na.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),ia.child=t,this.dispatchEvent(ia),ia.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f0),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),ia.child=t,this.dispatchEvent(ia),ia.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,u0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Se extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=jp(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=gl(r,a,t+1/3),this.g=gl(r,a,t),this.b=gl(r,a,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(a){a!==void 0&&parseFloat(a)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Sa(t.r),this.g=Sa(t.g),this.b=Sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Ie.workingToColorSpace(On.copy(this),t),Math.round(Ae(On.r*255,0,255))*65536+Math.round(Ae(On.g*255,0,255))*256+Math.round(Ae(On.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(On.copy(this),e);const n=On.r,s=On.g,a=On.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=gn){Ie.workingToColorSpace(On.copy(this),t);const e=On.r,n=On.g,s=On.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(Nr);const n=cl(hs.h,Nr.h,e),s=cl(hs.s,Nr.s,e),a=cl(hs.l,Nr.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Dt;Dt.NAMES=Hd;class oh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class m0 extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mi=new N,qi=new N,xl=new N,$i=new N,sa=new N,aa=new N,Yh=new N,vl=new N,_l=new N,Ml=new N,yl=new hn,bl=new hn,wl=new hn;class mi{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Mi.subVectors(s,e),qi.subVectors(n,e),xl.subVectors(t,e);const r=Mi.dot(Mi),o=Mi.dot(qi),c=Mi.dot(xl),l=qi.dot(qi),h=qi.dot(xl),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,p=(r*h-o*c)*d;return a.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,$i.x),c.addScaledVector(r,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return yl.setScalar(0),bl.setScalar(0),wl.setScalar(0),yl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(yl,a.x),r.addScaledVector(bl,a.y),r.addScaledVector(wl,a.z),r}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),qi.subVectors(t,e),Mi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return mi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;sa.subVectors(s,n),aa.subVectors(a,n),vl.subVectors(t,n);const c=sa.dot(vl),l=aa.dot(vl);if(c<=0&&l<=0)return e.copy(n);_l.subVectors(t,s);const h=sa.dot(_l),u=aa.dot(_l);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(n).addScaledVector(sa,r);Ml.subVectors(t,a);const f=sa.dot(Ml),p=aa.dot(Ml);if(p>=0&&f<=p)return e.copy(a);const x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(aa,o);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Yh.subVectors(a,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Yh,o);const g=1/(m+x+d);return r=x*g,o=d*g,e.copy(n).addScaledVector(sa,r).addScaledVector(aa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,yi):yi.fromBufferAttribute(a,r),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ha),Fr.subVectors(this.max,Ha),ra.subVectors(t.a,Ha),oa.subVectors(t.b,Ha),la.subVectors(t.c,Ha),us.subVectors(oa,ra),ds.subVectors(la,oa),Cs.subVectors(ra,la);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Cs.z,Cs.y,us.z,0,-us.x,ds.z,0,-ds.x,Cs.z,0,-Cs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Cs.y,Cs.x,0];return!Sl(e,ra,oa,la,Fr)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,ra,oa,la,Fr))?!1:(Or.crossVectors(us,ds),e=[Or.x,Or.y,Or.z],Sl(e,ra,oa,la,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new N,new N,new N,new N,new N,new N,new N,new N],yi=new N,Ur=new Zs,ra=new N,oa=new N,la=new N,us=new N,ds=new N,Cs=new N,Ha=new N,Fr=new N,Or=new N,Ps=new N;function Sl(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ps.fromArray(i,a);const o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=t.dot(Ps),l=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const mn=new N,zr=new Bt;let g0=0;class Ye extends Ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Od,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Go(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.array)}}class Vd extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wd extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}const x0=new Zs,Va=new N,El=new N;class Ks{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Va.subVectors(t,this.center);const e=Va.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Va.copy(t.center).add(El)),this.expandByPoint(Va.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let v0=0;const hi=new De,Tl=new qe,ca=new N,ni=new Zs,Wa=new Zs,En=new N;class ue extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?Wd:Vd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new be().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];ni.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(ni.min,Wa.min),ni.expandByPoint(En),En.addVectors(ni.max,Wa.max),ni.expandByPoint(En)):(ni.expandByPoint(Wa.min),ni.expandByPoint(Wa.max))}ni.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)En.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(En));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)En.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(t,l),En.add(ca)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;const h=new N,u=new N,d=new N,f=new Bt,p=new Bt,x=new Bt,m=new N,g=new N;function v(R,C,L){l[R]=l[C]=l[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(a,R),p.fromBufferAttribute(a,C),x.fromBufferAttribute(a,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[R].add(m),o[C].add(m),o[L].add(m),c[R].add(g),c[C].add(g),c[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,C=b.length;R<C;++R){const L=b[R],U=L.start,G=L.count;for(let I=U,V=U+G;I<V;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new N,w=new N,E=new N,_=new N;function M(R){E.fromBufferAttribute(s,R),_.copy(E);const C=o[R];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(_,C);const U=w.dot(c[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,C=n.count;R<C;++R)l[R]&&M(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new N,a=new N,r=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Ye(d,h,u)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Od,this.updateRanges=[],this.version=0,this.uuid=Ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Vn=new N;class Ro{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Go(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.data.array)}}const Al=new N,M0=new N,y0=new be;class Ji{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Al.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Al),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let b0=0;class rs extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=sr,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=Md,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Co extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ha;const Xa=new N,ua=new N,da=new N,fa=new Bt,qa=new Bt,Xd=new De,kr=new N,$a=new N,Br=new N,Kh=new Bt,Rl=new Bt,Jh=new Bt;class zc extends qe{constructor(t=new Co){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _0(e,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new Ro(n,3,0,!1)),ha.setAttribute("uv",new Ro(n,2,3,!1))}this.geometry=ha,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ua.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ua.multiplyScalar(-da.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Gr(kr.set(-.5,-.5,0),da,r,ua,s,a),Gr($a.set(.5,-.5,0),da,r,ua,s,a),Gr(Br.set(.5,.5,0),da,r,ua,s,a),Kh.set(0,0),Rl.set(1,0),Jh.set(1,1);let o=t.ray.intersectTriangle(kr,$a,Br,!1,Xa);if(o===null&&(Gr($a.set(-.5,.5,0),da,r,ua,s,a),Rl.set(0,1),o=t.ray.intersectTriangle(kr,Br,$a,!1,Xa),o===null))return;const c=t.ray.origin.distanceTo(Xa);c<t.near||c>t.far||e.push({distance:c,point:Xa.clone(),uv:mi.getInterpolation(Xa,kr,$a,Br,Kh,Rl,Jh,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Gr(i,t,e,n,s,a){fa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qa.x=a*fa.x-s*fa.y,qa.y=s*fa.x+a*fa.y):qa.copy(fa),i.copy(t),i.x+=qa.x,i.y+=qa.y,i.applyMatrix4(Xd)}const Zi=new N,Cl=new N,Hr=new N,Vr=new N;class vr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Cl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Hr),o=Vr.dot(this.direction),c=-Vr.dot(Hr),l=Vr.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*c-o,d=r*o-c,p=a*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+l):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+l);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(Hr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);const n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,v=n.y-r.y,b=n.z-r.z,y=Math.abs(c),w=Math.abs(l),E=Math.abs(h);let _,M,R,C,L,U,G,I,V,Z,W,rt;if(y>=w&&y>=E?(R=c,U=u,V=p,rt=g,c>=0?(_=l,M=h,C=d,L=f,G=x,I=m,Z=v,W=b):(_=h,M=l,C=f,L=d,G=m,I=x,Z=b,W=v)):w>=E?(R=l,U=d,V=x,rt=v,l>=0?(_=h,M=c,C=f,L=u,G=m,I=p,Z=b,W=g):(_=c,M=h,C=u,L=f,G=p,I=m,Z=g,W=b)):(R=h,U=f,V=m,rt=b,h>=0?(_=c,M=l,C=u,L=d,G=p,I=x,Z=g,W=v):(_=l,M=c,C=d,L=u,G=x,I=p,Z=v,W=g)),R===0)return null;const Q=_/R,j=M/R,z=1/R,st=C-Q*U,ht=L-j*U,q=G-Q*V,ut=I-j*V,bt=Z-Q*rt,Nt=W-j*rt,dt=bt*ut-Nt*q,Ut=st*Nt-ht*bt,jt=q*ht-ut*st;if(s){if(dt<0||Ut<0||jt<0)return null}else if((dt<0||Ut<0||jt<0)&&(dt>0||Ut>0||jt>0))return null;const Wt=dt+Ut+jt;if(Wt===0)return null;const ce=z*(dt*U+Ut*V+jt*rt);return(Wt>0?ce<0:ce>0)?null:this.at(ce/Wt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qh=new De,Ls=new vr,Wr=new Ks,jh=new N,Xr=new N,qr=new N,$r=new N,Pl=new N,Yr=new N,tu=new N,Zr=new N;class xt extends qe{constructor(t=new ue,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){Yr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(Pl.fromBufferAttribute(u,t),r?Yr.addScaledVector(Pl,h):Yr.addScaledVector(Pl.sub(e),h))}e.add(Yr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(a),Ls.copy(t.ray).recast(t.near),!(Wr.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Wr,jh)===null||Ls.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Qh.copy(a).invert(),Ls.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){const E=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=Kr(this,g,t,n,l,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Kr(this,r,t,n,l,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){const E=y,_=y+1,M=y+2;s=Kr(this,g,t,n,l,h,u,E,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const v=m,b=m+1,y=m+2;s=Kr(this,r,t,n,l,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function w0(i,t,e,n,s,a,r,o){let c;if(t.side===Xn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===Ws,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Zr);return l<e.near||l>e.far?null:{distance:l,point:Zr.clone(),object:i}}function Kr(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Xr),i.getVertexPosition(c,qr),i.getVertexPosition(l,$r);const h=w0(i,t,e,n,Xr,qr,$r,tu);if(h){const u=new N;mi.getBarycoord(tu,Xr,qr,$r,u),s&&(h.uv=mi.getInterpolatedAttribute(s,o,c,l,u,new Bt)),a&&(h.uv1=mi.getInterpolatedAttribute(a,o,c,l,u,new Bt)),r&&(h.normal=mi.getInterpolatedAttribute(r,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new N,materialIndex:0};mi.getNormal(Xr,qr,$r,d.normal),h.face=d,h.barycoord=u}return h}class qd extends Bn{constructor(t=null,e=1,n=1,s,a,r,o,c,l=Dn,h=Dn,u,d){super(null,r,o,c,l,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ar extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pa=new De,eu=new De,Jr=[],nu=new Zs,S0=new De,Ya=new xt,Za=new Ks;class is extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pa),nu.copy(t.boundingBox).applyMatrix4(pa),this.boundingBox.union(nu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pa),Za.copy(t.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),t.ray.intersectsSphere(Za)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,pa),eu.multiplyMatrices(n,pa),Ya.matrixWorld=eu,Ya.raycast(t,Jr);for(let r=0,o=Jr.length;r<o;r++){const c=Jr[r];c.instanceId=a,c.object=this,e.push(c)}Jr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qd(new Float32Array(s*this.count),s,this.count,eh,Si));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return a[c]=o,a.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Is=new Ks,E0=new Bt(.5,.5),Qr=new N;class mr{constructor(t=new Ji,e=new Ji,n=new Ji,s=new Ji,a=new Ji,r=new Ji){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],x=a[9],m=a[10],g=a[11],v=a[12],b=a[13],y=a[14],w=a[15];if(s[0].setComponents(l-r,f-h,g-p,w-v).normalize(),s[1].setComponents(l+r,f+h,g+p,w+v).normalize(),s[2].setComponents(l+o,f+u,g+x,w+b).normalize(),s[3].setComponents(l-o,f-u,g-x,w-b).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,g-m,w-y).normalize();else if(s[4].setComponents(l-c,f-d,g-m,w-y).normalize(),e===Ei)s[5].setComponents(l+c,f+d,g+m,w+y).normalize();else if(e===pr)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);const e=E0.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const iu=new De;class lh{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];iu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new mr),n[s].setFromProjectionMatrix(iu,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new lh().copy(this)}}class Ra extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Po=new N,Lo=new N,su=new De,Ka=new vr,jr=new Ks,Ll=new N,au=new N;class Ho extends qe{constructor(t=new ue,e=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)Po.fromBufferAttribute(e,s-1),Lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Lo);t.setAttribute("lineDistance",new ne(n,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=a,t.ray.intersectsSphere(jr)===!1)return;su.copy(s).invert(),Ka.copy(t.ray).applyMatrix4(su);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=f,m=p-1;x<m;x+=l){const g=h.getX(x),v=h.getX(x+1),b=to(this,t,Ka,c,g,v,x);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(f),g=to(this,t,Ka,c,x,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,m=p-1;x<m;x+=l){const g=to(this,t,Ka,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=to(this,t,Ka,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function to(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Lo.fromBufferAttribute(o,a),e.distanceSqToSegment(Po,Lo,Ll,au)>n)return;Ll.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:au.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const ru=new N,ou=new N;class lu extends Ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)ru.fromBufferAttribute(e,s),ou.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ru.distanceTo(ou);t.setAttribute("lineDistance",new ne(n,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vs extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cu=new De,kc=new vr,eo=new Ks,no=new N;class ks extends qe{constructor(t=new ue,e=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=a,t.ray.intersectsSphere(eo)===!1)return;cu.copy(s).invert(),kc.copy(t.ray).applyMatrix4(cu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,x=f;p<x;p++){const m=l.getX(p);no.fromBufferAttribute(u,m),hu(no,m,c,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,x=f;p<x;p++)no.fromBufferAttribute(u,p),hu(no,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function hu(i,t,e,n,s,a,r){const o=kc.distanceSqToPoint(i);if(o<e){const c=new N;kc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class $d extends Bn{constructor(t=[],e=Ta,n,s,a,r,o,c,l,h){super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ss extends Bn{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ca extends Bn{constructor(t,e,n=Bi,s,a,r,o=Dn,c=Dn,l,h=ws,u=1){if(h!==ws&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ah(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Yd extends Ca{constructor(t,e=Bi,n=Ta,s,a,r=Dn,o=Dn,c,l=ws){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,a,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zd extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class H extends ue{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,a,4),p("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function p(x,m,g,v,b,y,w,E,_,M,R){const C=y/_,L=w/M,U=y/2,G=w/2,I=E/2,V=_+1,Z=M+1;let W=0,rt=0;const Q=new N;for(let j=0;j<Z;j++){const z=j*L-G;for(let st=0;st<V;st++){const ht=st*C-U;Q[x]=ht*v,Q[m]=z*b,Q[g]=I,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[g]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(st/_),u.push(1-j/M),W+=1}}for(let j=0;j<M;j++)for(let z=0;z<_;z++){const st=d+z+V*j,ht=d+z+V*(j+1),q=d+(z+1)+V*(j+1),ut=d+(z+1)+V*j;c.push(st,ht,ut),c.push(ht,q,ut),rt+=6}o.addGroup(f,rt,R),f+=rt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new H(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class di extends ue{constructor(t=1,e=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+a,x=s+1,m=new N,g=new N;for(let v=0;v<=p;v++){let b=0,y=0,w=0,E=0;if(v<=n){const R=v/n,C=R*Math.PI/2;y=-h-t*Math.cos(C),w=t*Math.sin(C),E=-t*Math.cos(C),b=R*u}else if(v<=n+a){const R=(v-n)/a;y=-h+R*e,w=t,E=0,b=u+R*d}else{const R=(v-n-a)/n,C=R*Math.PI/2;y=h+t*Math.sin(C),w=t*Math.cos(C),E=t*Math.sin(C),b=u+d+R*u}const _=Math.max(0,Math.min(1,b/f));let M=0;v===0?M=.5/s:v===p&&(M=-.5/s);for(let R=0;R<=s;R++){const C=R/s,L=C*Math.PI*2,U=Math.sin(L),G=Math.cos(L);g.x=-w*G,g.y=y,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*G,E,w*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(C+M,_)}if(v>0){const R=(v-1)*x;for(let C=0;C<s;C++){const L=R+C,U=R+C+1,G=v*x+C,I=v*x+C+1;r.push(L,U,G),r.push(U,I,G)}}}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ch extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new N,h=new Bt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ot extends ue{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let p=0;const x=[],m=n/2;let g=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){const y=new N,w=new N;let E=0;const _=(e-t)/n;for(let M=0;M<=a;M++){const R=[],C=M/a,L=C*(e-t)+t;for(let U=0;U<=s;U++){const G=U/s,I=G*c+o,V=Math.sin(I),Z=Math.cos(I);w.x=L*V,w.y=-C*n+m,w.z=L*Z,u.push(w.x,w.y,w.z),y.set(V,_,Z).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-C),R.push(p++)}x.push(R)}for(let M=0;M<s;M++)for(let R=0;R<a;R++){const C=x[R][M],L=x[R+1][M],U=x[R+1][M+1],G=x[R][M+1];(t>0||R!==0)&&(h.push(C,L,G),E+=3),(e>0||R!==a-1)&&(h.push(L,U,G),E+=3)}l.addGroup(g,E,0),g+=E}function b(y){const w=p,E=new Bt,_=new N;let M=0;const R=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;const L=p;for(let U=0;U<=s;U++){const I=U/s*c+o,V=Math.cos(I),Z=Math.sin(I);_.x=R*Z,_.y=m*C,_.z=R*V,u.push(_.x,_.y,_.z),d.push(0,C,0),E.x=V*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),p++}for(let U=0;U<s;U++){const G=w+U,I=L+U;y===!0?h.push(I,I+1,G):h.push(I+1,I,G),M+=3}l.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ji extends Ot{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vo extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(a.slice(),3)),this.setAttribute("uv",new ne(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new N,y=new N,w=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],y),f(e[E+2],w),c(b,y,w,v)}function c(v,b,y,w){const E=w+1,_=[];for(let M=0;M<=E;M++){_[M]=[];const R=v.clone().lerp(y,M/E),C=b.clone().lerp(y,M/E),L=E-M;for(let U=0;U<=L;U++)U===0&&M===E?_[M][U]=R:_[M][U]=R.clone().lerp(C,U/L)}for(let M=0;M<E;M++)for(let R=0;R<2*(E-M)-1;R++){const C=Math.floor(R/2);R%2===0?(d(_[M][C+1]),d(_[M+1][C]),d(_[M][C])):(d(_[M][C+1]),d(_[M+1][C+1]),d(_[M+1][C]))}}function l(v){const b=new N;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(v),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function h(){const v=new N;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;r.push(y,1-w)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){const b=r[v+0],y=r[v+2],w=r[v+4],E=Math.max(b,y,w),_=Math.min(b,y,w);E>.9&&_<.1&&(b<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,b){const y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){const v=new N,b=new N,y=new N,w=new N,E=new Bt,_=new Bt,M=new Bt;for(let R=0,C=0;R<a.length;R+=9,C+=6){v.set(a[R+0],a[R+1],a[R+2]),b.set(a[R+3],a[R+4],a[R+5]),y.set(a[R+6],a[R+7],a[R+8]),E.set(r[C+0],r[C+1]),_.set(r[C+2],r[C+3]),M.set(r[C+4],r[C+5]),w.copy(v).add(b).add(y).divideScalar(3);const L=m(w);x(E,C+0,v,L),x(_,C+2,b,L),x(M,C+4,y,L)}}function x(v,b,y,w){w<0&&v.x===1&&(r[b]=v.x-1),y.x===0&&y.z===0&&(r[b]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.vertices,t.indices,t.radius,t.detail)}}class Wo extends Vo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class os{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=e||(r.isVector2?new Bt:new N);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],a=[],r=[],o=new N,c=new De;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new N)}a[0]=new N,r[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(Ae(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let p=1;p<=t;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Kd extends os{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class T0 extends Kd{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let i=0,t=0,e=0,n=0;function s(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,f=(o-r)/h-(c-r)/(h+u)+(c-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const uu=new N,du=new N,Il=new hh,Dl=new hh,Nl=new hh;class Io extends os{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(du.subVectors(s[0],s[1]).add(s[0]),l=du);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(uu.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=uu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Il.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,m),Dl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,m),Nl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Dl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Nl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Il.calc(c),Dl.calc(c),Nl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fu(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*i+e}function A0(i,t){const e=1-i;return e*e*t}function R0(i,t){return 2*(1-i)*i*t}function C0(i,t){return i*i*t}function rr(i,t,e,n){return A0(i,t)+R0(i,e)+C0(i,n)}function P0(i,t){const e=1-i;return e*e*e*t}function L0(i,t){const e=1-i;return 3*e*e*i*t}function I0(i,t){return 3*(1-i)*i*i*t}function D0(i,t){return i*i*i*t}function or(i,t,e,n,s){return P0(i,t)+L0(i,e)+I0(i,n)+D0(i,s)}class N0 extends os{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(or(t,s.x,a.x,r.x,o.x),or(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class U0 extends os{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(or(t,s.x,a.x,r.x,o.x),or(t,s.y,a.y,r.y,o.y),or(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends os{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends os{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends os{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(rr(t,s.x,a.x,r.x),rr(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends os{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(rr(t,s.x,a.x,r.x),rr(t,s.y,a.y,r.y),rr(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends os{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(fu(o,c.x,l.x,h.x,u.x),fu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var B0=Object.freeze({__proto__:null,ArcCurve:T0,CatmullRomCurve3:Io,CubicBezierCurve:N0,CubicBezierCurve3:U0,EllipseCurve:Kd,LineCurve:F0,LineCurve3:O0,QuadraticBezierCurve:z0,QuadraticBezierCurve3:uh,SplineCurve:k0});class Do extends Vo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Do(t.radius,t.detail)}}class kn extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*d-r;for(let b=0;b<l;b++){const y=b*u-a;p.push(y,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){const b=v+l*g,y=v+l*(g+1),w=v+1+l*(g+1),E=v+1+l*g;f.push(b,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xo extends ue{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new N,p=new Bt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=a+m/n*r;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,b=v,y=v+n+1,w=v+n+2,E=v+1;o.push(b,y,E),o.push(y,w,E)}}this.setIndex(o),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xe extends ue{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],b=g/n,y=r+b*o,w=t*Math.cos(y),E=Math.sqrt(t*t-w*w);let _=0;g===0&&r===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const R=M/e,C=s+R*a;u.x=-E*Math.cos(C),u.y=w,u.z=E*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-b),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const b=h[g][v+1],y=h[g][v],w=h[g+1][v],E=h[g+1][v+1];(g!==0||r>0)&&f.push(b,y,E),(g!==n-1||c<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qo extends ue{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new N,f=new N,p=new N;for(let x=0;x<=n;x++){const m=r+x/n*o;for(let g=0;g<=s;g++){const v=g/s*a;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,v,y),c.push(v,b,y)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class dh extends ue{constructor(t=new uh(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new N,c=new N,l=new Bt;let h=new N;const u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let b=0;b<e;b++)m(b);m(a===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);const y=r.normals[b],w=r.binormals[b];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,M=Math.sin(_),R=-Math.cos(_);c.x=R*y.x+M*w.x,c.y=R*y.y+M*w.y,c.z=R*y.z+M*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){const w=(s+1)*(b-1)+(y-1),E=(s+1)*b+(y-1),_=(s+1)*b+y,M=(s+1)*(b-1)+y;p.push(w,E,M),p.push(E,_,M)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)l.x=b/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new dh(new B0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Pa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(pu(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Wn(i){const t={};for(let e=0;e<i.length;e++){const n=Pa(i[e]);for(const s in n)t[s]=n[s]}return t}function pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function G0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const H0={clone:Pa,merge:Wn};var V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Es extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pa(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new hn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class X0 extends Es{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kn extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pe extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class q0 extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $0 extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class fh extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Y0 extends fh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ul=new De,mu=new N,gu=new N;class Qd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const io=new N,so=new gi,Ii=new N;class jd extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,so,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(io,so,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fs=new N,xu=new Bt,vu=new Bt;class fi extends jd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,xu,vu),e.subVectors(vu,xu)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Z0 extends Qd{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0}}class Fl extends fh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Z0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class tf extends jd{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class K0 extends Qd{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _u extends fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new K0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ma=-90,ga=1;class Bc extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fi(ma,ga,t,e);s.layers=this.layers,this.add(s);const a=new fi(ma,ga,t,e);a.layers=this.layers,this.add(a);const r=new fi(ma,ga,t,e);r.layers=this.layers,this.add(r);const o=new fi(ma,ga,t,e);o.layers=this.layers,this.add(o);const c=new fi(ma,ga,t,e);c.layers=this.layers,this.add(c);const l=new fi(ma,ga,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class J0 extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Mu=new De;class Q0{constructor(t,e,n=0,s=1/0){this.ray=new vr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Gc(t[s],this,n,e);return n.sort(yu),n}}function yu(i,t){return i.distance-t.distance}function Gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Gc(a[r],t,e,!0)}}class bu{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class j0 extends Ts{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function wu(i,t,e,n){const s=tm(n);switch(e){case Id:return i*t;case eh:return i*t/s.components*s.byteLength;case nh:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case Dd:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case sh:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(t,8)/2;case uc:case dc:case pc:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case yo:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Ic:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bo:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(i){switch(i){case ii:case Rd:return{byteLength:1,components:1};case fr:case Cd:case Gi:return{byteLength:2,components:1};case jc:case th:return{byteLength:2,components:4};case Bi:case Qc:case Si:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);function ef(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function em(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:am,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:Mm,color_fragment:ym,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Sm,common:Em,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Im,envmap_fragment:Dm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:$m,envmap_vertex:Om,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Bm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:Km,lights_phong_pars_fragment:Jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:jm,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,lightprobes_pars_fragment:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:vg,normal_fragment_begin:_g,normal_fragment_maps:Mg,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:wg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Ig,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Bg,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:$g,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Kg,uv_pars_fragment:Jg,uv_pars_vertex:Qg,uv_vertex:jg,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:ax,cube_frag:rx,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:_x,meshmatcap_frag:Mx,meshnormal_vert:yx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Sx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Lx,shadow_frag:Ix,sprite_vert:Dx,sprite_frag:Nx},Vt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ni={basic:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Wn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Wn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Wn([Vt.points,Vt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Wn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Wn([Vt.common,Vt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Wn([Vt.sprite,Vt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Wn([Vt.common,Vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Wn([Vt.lights,Vt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ni.physical={uniforms:Wn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const ao={r:0,b:0,g:0},Ux=new De,nf=new be;nf.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t,e,n,s,a){const r=new Dt(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const y=v.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(v){let b=!1;const y=f(v);y===null?m(r,o):y&&y.isColor&&(m(y,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){const y=f(b);y&&y.isCubeTexture?(l===void 0&&(l=new xt(new H(1,1,1),new Es({name:"BackgroundCubeMaterial",uniforms:Pa(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=Ie.getTransfer(y.colorSpace)!==Be,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new xt(new kn(2,2),new Es({name:"BackgroundMaterial",uniforms:Pa(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(y.colorSpace)!==Be,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB(ao,Jd(i)),e.buffers.color.setClear(ao.r,ao.g,ao.b,b,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,b=1){r.set(v),o=b,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(r,o)},render:p,addToRenderList:x,dispose:g}}function Ox(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(L,U,G,I,V){let Z=!1;const W=u(L,I,G,U);a!==W&&(a=W,l(a.object)),Z=f(L,I,G,V),Z&&p(L,I,G,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(L,U,G,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,G,I){const V=I.wireframe===!0;let Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);const W=L.isInstancedMesh===!0?L.id:0;let rt=Z[W];rt===void 0&&(rt={},Z[W]=rt);let Q=rt[G.id];Q===void 0&&(Q={},rt[G.id]=Q);let j=Q[V];return j===void 0&&(j=d(c()),Q[V]=j),j}function d(L){const U=[],G=[],I=[];for(let V=0;V<e;V++)U[V]=0,G[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,U,G,I){const V=a.attributes,Z=U.attributes;let W=0;const rt=G.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const z=V[Q];let st=Z[Q];if(st===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),z===void 0||z.attribute!==st||st&&z.data!==st.data)return!0;W++}return a.attributesNum!==W||a.index!==I}function p(L,U,G,I){const V={},Z=U.attributes;let W=0;const rt=G.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let z=Z[Q];z===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));const st={};st.attribute=z,z&&z.data&&(st.data=z.data),V[Q]=st,W++}a.attributes=V,a.attributesNum=W,a.index=I}function x(){const L=a.newAttributes;for(let U=0,G=L.length;U<G;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){const G=a.newAttributes,I=a.enabledAttributes,V=a.attributeDivisors;G[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function v(){const L=a.newAttributes,U=a.enabledAttributes;for(let G=0,I=U.length;G<I;G++)U[G]!==L[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function b(L,U,G,I,V,Z,W){W===!0?i.vertexAttribIPointer(L,U,G,V,Z):i.vertexAttribPointer(L,U,G,I,V,Z)}function y(L,U,G,I){x();const V=I.attributes,Z=G.getAttributes(),W=U.defaultAttributeValues;for(const rt in Z){const Q=Z[rt];if(Q.location>=0){let j=V[rt];if(j===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){const z=j.normalized,st=j.itemSize,ht=t.get(j);if(ht===void 0)continue;const q=ht.buffer,ut=ht.type,bt=ht.bytesPerElement,Nt=ut===i.INT||ut===i.UNSIGNED_INT||j.gpuType===Qc;if(j.isInterleavedBufferAttribute){const dt=j.data,Ut=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,jt=j.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Wt=0;Wt<Q.locationSize;Wt++)g(Q.location+Wt,dt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Wt=0;Wt<Q.locationSize;Wt++)m(Q.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Wt=0;Wt<Q.locationSize;Wt++)b(Q.location+Wt,st/Q.locationSize,ut,z,Ut*bt,(jt+st/Q.locationSize*Wt)*bt,Nt)}else{if(j.isInstancedBufferAttribute){for(let dt=0;dt<Q.locationSize;dt++)g(Q.location+dt,j.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let dt=0;dt<Q.locationSize;dt++)m(Q.location+dt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let dt=0;dt<Q.locationSize;dt++)b(Q.location+dt,st/Q.locationSize,ut,z,st*bt,st/Q.locationSize*dt*bt,Nt)}}else if(W!==void 0){const z=W[rt];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(Q.location,z);break;case 3:i.vertexAttrib3fv(Q.location,z);break;case 4:i.vertexAttrib4fv(Q.location,z);break;default:i.vertexAttrib1fv(Q.location,z)}}}}v()}function w(){R();for(const L in n){const U=n[L];for(const G in U){const I=U[G];for(const V in I){const Z=I[V];for(const W in Z)h(Z[W].object),delete Z[W];delete I[V]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const G in U){const I=U[G];for(const V in I){const Z=I[V];for(const W in Z)h(Z[W].object),delete Z[W];delete I[V]}}delete n[L.id]}function _(L){for(const U in n){const G=n[U];for(const I in G){const V=G[I];if(V[L.id]===void 0)continue;const Z=V[L.id];for(const W in Z)h(Z[W].object),delete Z[W];delete V[L.id]}}}function M(L){for(const U in n){const G=n[U],I=L.isInstancedMesh===!0?L.id:0,V=G[I];if(V!==void 0){for(const Z in V){const W=V[Z];for(const rt in W)h(W[rt].object),delete W[rt];delete V[Z]}delete G[I],Object.keys(G).length===0&&delete n[U]}}}function R(){C(),r=!0,a!==s&&(a=s,l(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function zx(i,t,e){let n;function s(c){n=c}function a(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function kx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Si&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:E}}function Bx(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new Ji,o=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||a&&!m)a?h(null):l();else{const v=a?0:n,b=v*4;let y=g.clippingState||null;c.value=y,y=h(p,d,b,f);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==x;++b,y+=4)r.copy(u[b]).applyMatrix4(v,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class ph extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $d(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new H(5,5,5),a=new Es({name:"CubemapFromEquirect",uniforms:Pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:wa});a.uniforms.tEquirect.value=e;const r=new xt(s,a),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=Zn),new Bc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Su=256,Gx=3,Hx=20,sf=256,af=16,Vx=3,Wx=new N,Xx=new Dt;class No{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bc(1,10,null),this._boxMesh=new xt(new H(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Wx}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Xx));const m=new Bc(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,t0(t))}_fromTexture(t,e){t.mapping===Ta||t.mapping===dr?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Eu(t,!1,!1),n=Math.log2(t)-Gx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ta||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=$x());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/af);for(let r=0;r<=n;r++){const o=No.lodToRoughness(r,n);if(r>n-Vx)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yx());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function Eu(i,t,e){return new ph(i,{minFilter:gs,generateMipmaps:t,type:Gi,colorSpace:So,depthBuffer:e})}function _r(i,t,e){return new Es({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Xn,blending:wa,depthTest:!1,depthWrite:!1})}function qx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function $x(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function Yx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Tu(){return _r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(){return _r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===al||f===rl)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new ph(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===al||f===rl,x=f===Ta||f===dr;if(p||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new No(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new No(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===al?d.mapping=Ta:f===rl&&(d.mapping=dr),d}function c(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Kx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&mo("WebGLRenderer: "+n+" extension not supported."),s}}}function Jx(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const x=a.get(p);x&&(t.remove(x),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Wd:Vd,y=new b(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){const _=x.array;g=x.version;for(let M=0,R=0;M<v;M+=3){const C=_[M+0],L=_[M+1],U=_[M+2];w[R++]=C,w[R++]=L,w[R++]=L,w[R++]=U,w[R++]=U,w[R++]=C}}else{g=m.version;for(let _=0,M=0;_<v;_+=3){const R=_+0,C=_+1,L=_+2;w[M++]=R,w[M++]=C,w[M++]=C,w[M++]=L,w[M++]=L,w[M++]=R}}y.version=g;const E=a.get(p);E&&t.remove(E),a.set(p,y)}function d(p){const x=a.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return a.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Qx(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,a,u*r),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Ne("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tv(i,t,e){const n=new WeakMap,s=new hn;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const _=new Float32Array(w*E*4*u),M=new Gd(_,w,E,u);M.type=Si,M.needsUpdate=!0;const R=y*4;for(let L=0;L<u;L++){const U=g[L],G=v[L],I=b[L],V=w*E*4*L;for(let Z=0;Z<U.count;Z++){const W=Z*R;p===!0&&(s.fromBufferAttribute(U,Z),_[V+W+0]=s.x,_[V+W+1]=s.y,_[V+W+2]=s.z,_[V+W+3]=0),x===!0&&(s.fromBufferAttribute(G,Z),_[V+W+4]=s.x,_[V+W+5]=s.y,_[V+W+6]=s.z,_[V+W+7]=0),m===!0&&(s.fromBufferAttribute(I,Z),_[V+W+8]=s.x,_[V+W+9]=s.y,_[V+W+10]=s.z,_[V+W+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new Bt(w,E)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function ev(i,t,e,n,s){let a=new WeakMap;function r(l){const h=s.render.frame,u=l.geometry,d=t.get(l,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const nv={[yd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function iv(i,t,e,n,s,a){const r=new zi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ue;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const u=new X0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,u),f=new tf(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,v=null,b=[],y=!1;this.setSize=function(w,E){r.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<b.length;_++){const M=b[_];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;const E=r.width,_=r.height;b.length>0&&o===null&&(o=new zi(E,_,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),c=new zi(E,_,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&b.some(R=>R.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ca(E,_),a===!0&&(l.format=xs,l.type=Aa)),r.dispose(),r.depthTexture=M?l:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let R=0;R<b.length;R++){const C=b[R];C.setSize&&C.setSize(E,_),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,E){if(m||w.toneMapping===es&&b.length===0)return!1;if(v=E,E!==null){const _=E.width,M=E.height;(r.width!==_||r.height!==M)&&this.setSize(_,M)}return y===!1&&w.setRenderTarget(r),g=w.toneMapping,w.toneMapping=es,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=g,m=!0;let _=r,M=o;for(let R=0;R<b.length;R++){const C=b[R];C.enabled!==!1&&(C.render(w,M,_,E),C.needsSwap!==!1&&(_=M,M=M===o?c:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Ie.getTransfer(p)===Be&&(u.defines.SRGB_TRANSFER="");const R=nv[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const rf=new Bn,of=new Ca(1,1),lf=new Yd(1),cf=new Gd,hf=new o0,uf=new $d,Ru=[],Cu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function Da(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Ru[s];if(a===void 0&&(a=new Float32Array(s),Ru[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function lv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),bn(e,n)}}function cv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),bn(e,n)}}function hv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),bn(e,n)}}function uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function mv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Yo(i){return i.version===0&&(i.compareFunction=Fd,i.needsUpdate=!0),i}function _v(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo(of):a=rf,e.setTexture2D(t||a,s)}function Mv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function yv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yo(lf):a=uf,e.setTextureCube(t||a,s)}function bv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function wv(i){switch(i){case 5126:return sv;case 35664:return av;case 35665:return rv;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return bv}}function Sv(i,t){i.uniform1fv(this.addr,t)}function Ev(i,t){const e=Da(t,this.size,2);i.uniform2fv(this.addr,e)}function Tv(i,t){const e=Da(t,this.size,3);i.uniform3fv(this.addr,e)}function Av(i,t){const e=Da(t,this.size,4);i.uniform4fv(this.addr,e)}function Rv(i,t){const e=Da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cv(i,t){const e=Da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pv(i,t){const e=Da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Dv(i,t){i.uniform3iv(this.addr,t)}function Nv(i,t){i.uniform4iv(this.addr,t)}function Uv(i,t){i.uniform1uiv(this.addr,t)}function Fv(i,t){i.uniform2uiv(this.addr,t)}function Ov(i,t){i.uniform3uiv(this.addr,t)}function zv(i,t){i.uniform4uiv(this.addr,t)}function kv(i,t,e){const n=this.cache,s=t.length,a=$o(e,s);yn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Yo(of):r=rf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function Bv(i,t,e){const n=this.cache,s=t.length,a=$o(e,s);yn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||hf,a[r])}function Gv(i,t,e){const n=this.cache,s=t.length,a=$o(e,s);yn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yo(lf):r=uf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function Hv(i,t,e){const n=this.cache,s=t.length,a=$o(e,s);yn(n,a)||(i.uniform1iv(this.addr,a),bn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||cf,a[r])}function Vv(i){switch(i){case 5126:return Sv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Iv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}class Wv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}}class Xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vv(e.type)}}class qv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Ol=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){const n=i.name,s=n.length;for(Ol.lastIndex=0;;){const a=Ol.exec(n),r=Ol.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Du(e,l===void 0?new Wv(o,i,t):new Xv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qv(o),Du(e,u)),e=u}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);$v(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Nu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Yv=37297;let Zv=0;function Kv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Uu=new be;function Jv(i){Ie._getMatrix(Uu,Ie.workingColorSpace,i);const t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Kv(i.getShaderSource(t),o)}else return a}function Qv(i,t){const e=Jv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jv={[yd]:"Linear",[bd]:"Reinhard",[wd]:"Cineon",[Jc]:"ACESFilmic",[Ed]:"AgX",[Td]:"Neutral",[Sd]:"Custom"};function t_(i,t){const e=jv[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ro=new N;function e_(){Ie.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function i_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function tr(i){return i!==""}function Ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(a_,r_)}function r_(i,t){const e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(o_,l_)}function l_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const c_={[ir]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u_={[dr]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const f_={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[kp]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=h_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d_(e),u=p_(e),d=n_(e),f=i_(a),p=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tr).join(`
`),m.length>0&&(m+=`
`)):(x=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Ee.tonemapping_pars_fragment:"",e.toneMapping!==es?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Qv("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),r=Hc(r),r=Ou(r,e),r=zu(r,e),o=Hc(o),o=Ou(o,e),o=zu(o,e),r=ku(r),o=ku(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+r,b=g+m+o,y=Nu(s,s.VERTEX_SHADER,v),w=Nu(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",G=s.getShaderInfoLog(w)||"",I=L.trim(),V=U.trim(),Z=G.trim();let W=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{const Q=Fu(s,y,"vertex"),j=Fu(s,w,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Q+`
`+j)}else I!==""?fe("WebGLProgram: Program Info Log:",I):(V===""||Z==="")&&(rt=!1);rt&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new xo(s,p),M=s_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Yv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}let g_=0;class x_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v_(t),e.set(t,n)),n}}class v_{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}}function __(i){return i===Xs||i===yo||i===bo}function M_(i,t,e,n,s,a){const r=new rh,o=new x_,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,C,L,U){const G=C.fog,I=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||V,Z),rt=d[_.type];let Q=n.precision;_.precision!==null&&(Q=n.getMaxPrecision(_.precision),Q!==_.precision&&fe("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,z=j!==void 0?j.length:0;let st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let ht,q,ut,bt;if(rt){const zt=Ni[rt];ht=zt.vertexShader,q=zt.fragmentShader}else{ht=_.vertexShader,q=_.fragmentShader;const zt=o.getVertexShaderStage(_),Fe=o.getFragmentShaderStage(_);o.update(_,zt,Fe),ut=zt.id,bt=Fe.id}const Nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,jt=L.isBatchedMesh===!0,Wt=!!_.map,ce=!!_.matcap,de=!!W,we=de&&W.isPMREMTexture===!0,Ke=!!_.aoMap,en=!!_.lightMap,nn=!!_.bumpMap&&_.wireframe===!1,He=!!_.normalMap,jn=!!_.displacementMap,sn=!!_.emissiveMap,vn=!!_.metalnessMap,Cn=!!_.roughnessMap,dn=_.anisotropy>0,X=_.clearcoat>0,$n=_.diffuseRoughness>0,Ve=_.dispersion>0,ke=_.retroreflectivity>0,Lt=_.iridescence>0,an=_.sheen>0,ie=_.transmission>0,pe=dn&&!!_.anisotropyMap,P=X&&!!_.clearcoatMap,T=X&&!!_.clearcoatNormalMap,K=X&&!!_.clearcoatRoughnessMap,Mt=$n&&!!_.diffuseRoughnessMap,ct=Lt&&!!_.iridescenceMap,Tt=Lt&&!!_.iridescenceThicknessMap,St=an&&!!_.sheenColorMap,at=an&&!!_.sheenRoughnessMap,ot=!!_.specularMap,At=!!_.specularColorMap,O=!!_.specularIntensityMap,lt=ie&&!!_.transmissionMap,nt=ie&&!!_.thicknessMap,vt=!!_.gradientMap,wt=!!_.alphaMap,Et=_.alphaTest>0,te=!!_.alphaHash,ge=!!_.extensions;let yt=es;_.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(yt=i.toneMapping);const ae=we?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Me={shaderID:rt,shaderType:_.type,shaderName:_.name,vertexShader:ht,fragmentShader:q,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:jt,batchingColor:jt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:ce,envMap:de,envMapMode:de&&W.mapping,envMapPMREM:we,envMapMaxLod:we?ae.length-1:null,envMapSize:we?ae[0].width:null,aoMap:Ke,lightMap:en,bumpMap:nn,normalMap:He,displacementMap:jn,emissiveMap:sn,normalMapObjectSpace:He&&_.normalMapType===Hp,normalMapTangentSpace:He&&_.normalMapType===wo,packedNormalMap:He&&_.normalMapType===wo&&__(_.normalMap.format),metalnessMap:vn,roughnessMap:Cn,anisotropy:dn,anisotropyMap:pe,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:$n,diffuseRoughnessMap:Mt,dispersion:Ve,retroreflection:ke,iridescence:Lt,iridescenceMap:ct,iridescenceThicknessMap:Tt,sheen:an,sheenColorMap:St,sheenRoughnessMap:at,specularMap:ot,specularColorMap:At,specularIntensityMap:O,transmission:ie,transmissionMap:lt,thicknessMap:nt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Et,alphaHash:te,combine:_.combine,mapUv:Wt&&f(_.map.channel),aoMapUv:Ke&&f(_.aoMap.channel),lightMapUv:en&&f(_.lightMap.channel),bumpMapUv:nn&&f(_.bumpMap.channel),normalMapUv:He&&f(_.normalMap.channel),displacementMapUv:jn&&f(_.displacementMap.channel),emissiveMapUv:sn&&f(_.emissiveMap.channel),metalnessMapUv:vn&&f(_.metalnessMap.channel),roughnessMapUv:Cn&&f(_.roughnessMap.channel),anisotropyMapUv:pe&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(_.sheenRoughnessMap.channel),specularMapUv:ot&&f(_.specularMap.channel),specularColorMapUv:At&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:lt&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(He||dn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Wt||wt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&He===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:st,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(zt=>zt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===Be,decodeVideoTextureEmissive:sn&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===Be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===je,flipSided:_.side===Xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function x(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){const M=d[_.type];let R;if(M){const C=Ni[M];R=H0.clone(C.uniforms)}else R=_.uniforms;return R}function b(_,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new m_(i,M,_,s),l.push(R),h.set(M,R)),R}function y(_){if(--_.usedTimes===0){const M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:E}}function y_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function b_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=r(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function c(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);const b=o(d,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function l(d,f,p,x,m,g){const v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||b_),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function u(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:c,unshift:l,finish:u,sort:h}}function w_(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Hu,i.set(n,[r])):s>=a.length?(r=new Hu,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function E_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let T_=0;function A_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R_(i){const t=new S_,e=E_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,a=new De,r=new De;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,b=0,y=0,w=0,E=0,_=0,M=0,R=0,C=0;l.sort(A_);for(let U=0,G=l.length;U<G;U++){const I=l[U],V=I.color,Z=I.intensity,W=I.distance;let rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xs?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*Z,u+=V.g*Z,d+=V.b*Z;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],Z);C++}else if(I.isSunLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=rt;const st=j.getViewportCount();for(let ht=0;ht<st;ht++)n.sunShadowMatrix[x+ht]=j.getMatrix(ht),n.sunShadowCascade[x+ht]=j._cascadeData[ht];x+=st,p++}n.sun[f]=Q,f++}else if(I.isDirectionalLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=Q,m++}else if(I.isSpotLight){const Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(V).multiplyScalar(Z),Q.distance=W,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[v]=Q;const j=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,j.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=j.matrix,I.castShadow){const z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=rt,_++}v++}else if(I.isRectAreaLight){const Q=t.get(I);Q.color.copy(V).multiplyScalar(Z),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=Q,b++}else if(I.isPointLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=Q,g++}else if(I.isHemisphereLight){const Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(Z),Q.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[y]=Q,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==M||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=M,L.numLightProbes=C,n.version=T_++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){const y=l[v];if(y.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Vu(i){const t=new R_(i),e=[],n=[],s=[];function a(u){h.camera=u,e.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Vu(i),t.set(s,[o])):a>=r.length?(o=new Vu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,I_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],D_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Wu=new De,Ja=new N,zl=new N;function N_(i,t,e){let n=new mr;const s=new Bt,a=new Bt,r=new hn,o=new q0,c=new $0,l={},h=e.maxTextureSize,u={[Ws]:Xn,[Xn]:Ws,[je]:je},d=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ue;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(E,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===_p&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(wa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=g!==this.type;G&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=E.length;I<V;I++){const Z=E[I],W=Z.shadow;if(W===void 0){fe("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const rt=W.getFrameExtents();s.multiply(rt),a.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/rt.x),s.x=a.x*rt.x,W.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/rt.y),s.y=a.y*rt.y,W.mapSize.y=a.y));const Q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||G===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ja){if(Z.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new zi(s.x,s.y,{format:Xs,type:Gi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new Ca(s.x,s.y,Si),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=ws,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dn,W.map.depthTexture.magFilter=Dn}else Z.isPointLight?(W.map=new ph(s.x),W.map.depthTexture=new Yd(s.x,Bi)):(W.map=new zi(s.x,s.y),W.map.depthTexture=new Ca(s.x,s.y,Bi)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=ws,this.type===ir?(W.map.depthTexture.compareFunction=Q?Ud:Nd,W.map.depthTexture.minFilter=Zn,W.map.depthTexture.magFilter=Zn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dn,W.map.depthTexture.magFilter=Dn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,M);const z=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let st=0;st<j;st++){const ht=W.getCamera(st);if(Z.isPointLight){const q=W.camera,ut=W.matrix,bt=Z.distance||q.far;bt!==q.far&&(q.far=bt,q.updateProjectionMatrix()),Ja.setFromMatrixPosition(Z.matrixWorld),q.position.copy(Ja),zl.copy(q.position),zl.add(I_[st]),q.up.copy(D_[st]),q.lookAt(zl),q.updateMatrixWorld(),ut.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Wu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Wu,q.coordinateSystem,q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,st),i.clear();else{st===0&&(i.setRenderTarget(W.map),i.clear());const q=W.getViewport(st);r.set(a.x*q.x,a.y*q.y,a.x*q.z,a.y*q.w),U.viewport(r)}n=W.getFrustum(st),y(_,M,ht,Z,z,this.type)}W.isPointLightShadow!==!0&&this.type===ja&&v(W,M),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,L)};function v(E,_){const M=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new zi(s.x,s.y,{format:Xs,type:Gi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function b(E,_,M,R){let C=null;const L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=C.uuid,G=_.uuid;let I=l[U];I===void 0&&(I={},l[U]=I);let V=I[G];V===void 0&&(V=C.clone(),I[G]=V,_.addEventListener("dispose",w)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,R===ja?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=i.properties.get(C);U.light=M}return C}function y(E,_,M,R,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===ja)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const I=t.update(E),V=E.material;if(Array.isArray(V)){const Z=I.groups;for(let W=0,rt=Z.length;W<rt;W++){const Q=Z[W],j=V[Q.materialIndex];if(j&&j.visible){const z=b(E,j,R,L);E.onBeforeShadow(i,E,_,M,I,z,Q),i.renderBufferDirect(M,null,I,z,E,Q),E.onAfterShadow(i,E,_,M,I,z,Q)}}}else if(V.visible){const Z=b(E,V,R,L);E.onBeforeShadow(i,E,_,M,I,Z,null),i.renderBufferDirect(M,null,I,Z,E,null),E.onAfterShadow(i,E,_,M,I,Z,null)}}const G=E.children;for(let I=0,V=G.length;I<V;I++)y(G[I],_,M,R,C,L)}function w(E){E.target.removeEventListener("dispose",w);for(const M in l){const R=l[M],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function U_(i,t){function e(){let O=!1;const lt=new hn;let nt=null;const vt=new hn(0,0,0,0);return{setMask:function(wt){nt!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),nt=wt)},setLocked:function(wt){O=wt},setClear:function(wt,Et,te,ge,yt){yt===!0&&(wt*=ge,Et*=ge,te*=ge),lt.set(wt,Et,te,ge),vt.equals(lt)===!1&&(i.clearColor(wt,Et,te,ge),vt.copy(lt))},reset:function(){O=!1,nt=null,vt.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,nt=null,vt=null,wt=null;return{setReversed:function(Et){if(lt!==Et){const te=t.get("EXT_clip_control");Et?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),lt=Et;const ge=wt;wt=null,this.setClear(ge)}},getReversed:function(){return lt},setTest:function(Et){Et?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Et){nt!==Et&&!O&&(i.depthMask(Et),nt=Et)},setFunc:function(Et){if(lt&&(Et=Qp[Et]),vt!==Et){switch(Et){case jl:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Et}},setLocked:function(Et){O=Et},setClear:function(Et){wt!==Et&&(wt=Et,lt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){O=!1,nt=null,vt=null,wt=null,lt=!1}}}function s(){let O=!1,lt=null,nt=null,vt=null,wt=null,Et=null,te=null,ge=null,yt=null;return{setTest:function(ae){O||(ae?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(ae){lt!==ae&&!O&&(i.stencilMask(ae),lt=ae)},setFunc:function(ae,Me,zt){(nt!==ae||vt!==Me||wt!==zt)&&(i.stencilFunc(ae,Me,zt),nt=ae,vt=Me,wt=zt)},setOp:function(ae,Me,zt){(Et!==ae||te!==Me||ge!==zt)&&(i.stencilOp(ae,Me,zt),Et=ae,te=Me,ge=zt)},setLocked:function(ae){O=ae},setClear:function(ae){yt!==ae&&(i.clearStencil(ae),yt=ae)},reset:function(){O=!1,lt=null,nt=null,vt=null,wt=null,Et=null,te=null,ge=null,yt=null}}}const a=new e,r=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,w=null,E=null,_=null,M=new Dt(0,0,0),R=0,C=!1,L=null,U=null,G=null,I=null,V=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,rt=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=rt>=2);let j=null,z={};const st=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),q=new hn().fromArray(st),ut=new hn().fromArray(ht);function bt(O,lt,nt,vt){const wt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(O,Et),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<nt;te++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(lt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Et}const Nt={};Nt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),r.setFunc(ur),nn(!1),He(Dh),dt(i.CULL_FACE),Ke(wa);function dt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function jt(O,lt){return d[O]!==lt?(i.bindFramebuffer(O,lt),d[O]=lt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Wt(O,lt){let nt=p,vt=!1;if(O){nt=f.get(lt),nt===void 0&&(nt=[],f.set(lt,nt));const wt=O.textures;if(nt.length!==wt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,te=wt.length;Et<te;Et++)nt[Et]=i.COLOR_ATTACHMENT0+Et;nt.length=wt.length,vt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(nt)}function ce(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const de={[va]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};de[wp]=i.MIN,de[Sp]=i.MAX;const we={[Ep]:i.ZERO,[Tp]:i.ONE,[Ap]:i.SRC_COLOR,[_d]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Md]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(O,lt,nt,vt,wt,Et,te,ge,yt,ae){if(O===wa){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),O!==Mp){if(O!==g||ae!==C){if((v!==va||w!==va)&&(i.blendEquation(i.FUNC_ADD),v=va,w=va),ae)switch(O){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",O);break}else switch(O){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",O);break}b=null,y=null,E=null,_=null,M.set(0,0,0),R=0,g=O,C=ae}return}wt=wt||lt,Et=Et||nt,te=te||vt,(lt!==v||wt!==w)&&(i.blendEquationSeparate(de[lt],de[wt]),v=lt,w=wt),(nt!==b||vt!==y||Et!==E||te!==_)&&(i.blendFuncSeparate(we[nt],we[vt],we[Et],we[te]),b=nt,y=vt,E=Et,_=te),(ge.equals(M)===!1||yt!==R)&&(i.blendColor(ge.r,ge.g,ge.b,yt),M.copy(ge),R=yt),g=O,C=!1}function en(O,lt){O.side===je?Ut(i.CULL_FACE):dt(i.CULL_FACE);let nt=O.side===Xn;lt&&(nt=!nt),nn(nt),O.blending===sr&&O.transparent===!1?Ke(wa):Ke(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const vt=O.stencilWrite;o.setTest(vt),vt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),sn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nn(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function He(O){O!==xp?(dt(i.CULL_FACE),O!==U&&(O===Dh?i.cullFace(i.BACK):O===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),U=O}function jn(O){O!==G&&(W&&i.lineWidth(O),G=O)}function sn(O,lt,nt){O?(dt(i.POLYGON_OFFSET_FILL),(I!==lt||V!==nt)&&(I=lt,V=nt,r.getReversed()&&(lt=-lt,nt=-nt),i.polygonOffset(lt,nt))):Ut(i.POLYGON_OFFSET_FILL)}function vn(O){O?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Cn(O){O===void 0&&(O=i.TEXTURE0+Z-1),j!==O&&(i.activeTexture(O),j=O)}function dn(O,lt,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+Z-1:nt=j);let vt=z[nt];vt===void 0&&(vt={type:void 0,texture:void 0},z[nt]=vt),(vt.type!==O||vt.texture!==lt)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(O,lt||Nt[O]),vt.type=O,vt.texture=lt)}function X(){const O=z[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $n(){try{i.compressedTexImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ke(){try{i.texSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function an(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function pe(){try{i.texStorage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function P(){try{i.texStorage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function T(){try{i.texImage2D(...arguments)}catch(O){Ne("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){Ne("WebGLState:",O)}}function Mt(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ct(O,lt){u[O]!==lt&&(i.pixelStorei(O,lt),u[O]=lt)}function Tt(O){q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function St(O){ut.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ut.copy(O))}function at(O,lt){let nt=l.get(lt);nt===void 0&&(nt=new WeakMap,l.set(lt,nt));let vt=nt.get(O);vt===void 0&&(vt=i.getUniformBlockIndex(lt,O.name),i.uniformBlockBinding(lt,vt,vt),nt.set(O,vt))}function ot(O,lt,nt){const wt=l.get(lt).get(O);c[wt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,nt),c[wt]=nt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,z={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,w=null,E=null,_=null,M=new Dt(0,0,0),R=0,C=!1,L=null,U=null,G=null,I=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:dt,disable:Ut,bindFramebuffer:jt,drawBuffers:Wt,useProgram:ce,setBlending:Ke,setMaterial:en,setFlipSided:nn,setCullFace:He,setLineWidth:jn,setPolygonOffset:sn,setScissorTest:vn,activeTexture:Cn,bindTexture:dn,unbindTexture:X,compressedTexImage2D:$n,compressedTexImage3D:Ve,texImage2D:T,texImage3D:K,pixelStorei:ct,getParameter:Mt,updateUBOMapping:at,uniformBlockBinding:ot,texStorage2D:pe,texStorage3D:P,texSubImage2D:ke,texSubImage3D:Lt,compressedTexSubImage2D:an,compressedTexSubImage3D:ie,scissor:Tt,viewport:St,reset:At}}function F_(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):To("canvas")}function v(P,T,K){let Mt=1;const ct=pe(P);if((ct.width>K||ct.height>K)&&(Mt=K/Math.max(ct.width,ct.height)),Mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Tt=Math.floor(Mt*ct.width),St=Math.floor(Mt*ct.height);d===void 0&&(d=g(Tt,St));const at=T?g(Tt,St):d;return at.width=Tt,at.height=St,at.getContext("2d").drawImage(P,0,0,Tt,St),fe("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Tt+"x"+St+")."),at}else return"data"in P&&fe("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function b(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,T,K,Mt,ct,Tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;Mt&&(St=t.get("EXT_texture_norm16"),St||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8),K===i.UNSIGNED_SHORT&&St&&(at=St.R16_EXT),K===i.SHORT&&St&&(at=St.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),T===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8),K===i.UNSIGNED_SHORT&&St&&(at=St.RG16_EXT),K===i.SHORT&&St&&(at=St.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&St&&(at=St.RGB16_EXT),K===i.SHORT&&St&&(at=St.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){const ot=Tt?Eo:Ie.getTransfer(ct);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=ot===Be?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&St&&(at=St.RGBA16_EXT),K===i.SHORT&&St&&(at=St.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(P,T){let K;return P?T===null||T===Bi||T===Aa?K=i.DEPTH24_STENCIL8:T===Si?K=i.DEPTH32F_STENCIL8:T===fr&&(K=i.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===Aa?K=i.DEPTH_COMPONENT24:T===Si?K=i.DEPTH_COMPONENT32F:T===fr&&(K=i.DEPTH_COMPONENT16),K}function M(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==Zn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function C(P){const T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(P){G(P.target)}function U(P){I(P.target)}function G(P){P.removeEventListener("dispose",L),C(P),Z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",U),C(P),rt(P)}function V(){for(const P of p){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):G(T))}p.clear(),u.clear()}function Z(P){const T=n.get(P);if(T.__webglInit===void 0)return;const K=P.source,Mt=f.get(K);if(Mt){const ct=Mt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&W(P),Object.keys(Mt).length===0&&f.delete(K)}n.remove(P)}function W(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const K=P.source,Mt=f.get(K);delete Mt[T.__cacheKey],r.memory.textures--}function rt(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&G(K),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let Tt=0;Tt<T.__webglFramebuffer[ct].length;Tt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][Tt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Mt=P.textures;for(let ct=0,Tt=Mt.length;ct<Tt;ct++){const St=n.get(Mt[ct]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),r.memory.textures--),n.remove(Mt[ct])}n.remove(P)}let Q=0;function j(){Q=0}function z(){return Q}function st(P){Q=P}function ht(){const P=Q;return P>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function q(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ut(P,T){const K=n.get(P);if(P.isVideoTexture&&an(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const Mt=P.image;if(Mt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{en(K,P,T);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function bt(P,T){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){en(K,P,T);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function Nt(P,T){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){en(K,P,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function dt(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){nn(K,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const Ut={[ss]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},jt={[Dn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Wt={[Wp]:i.NEVER,[Fd]:i.ALWAYS,[Xp]:i.LESS,[Nd]:i.LEQUAL,[qp]:i.EQUAL,[Ud]:i.GEQUAL,[$p]:i.GREATER,[Yp]:i.NOTEQUAL};function ce(P,T){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Zn||T.magFilter===ol||T.magFilter===Lr||T.magFilter===gs||T.minFilter===Zn||T.minFilter===ol||T.minFilter===Lr||T.minFilter===gs)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ut[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ut[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ut[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,jt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,jt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dn||T.minFilter!==Lr&&T.minFilter!==gs||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),R(T));const Mt=T.source;let ct=f.get(Mt);ct===void 0&&(ct={},f.set(Mt,ct));const Tt=q(T);if(Tt!==P.__cacheKey){ct[Tt]===void 0&&(ct[Tt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),ct[Tt].usedTimes++;const St=ct[P.__cacheKey];St!==void 0&&(ct[P.__cacheKey].usedTimes--,St.usedTimes===0&&W(T)),P.__cacheKey=Tt,P.__webglTexture=ct[Tt].texture}return K}function we(P,T,K){return Math.floor(Math.floor(P/K)/T)}function Ke(P,T,K,Mt){const Tt=P.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,Mt,T.data);else{Tt.sort((O,lt)=>O.start-lt.start);let St=0;for(let O=1;O<Tt.length;O++){const lt=Tt[St],nt=Tt[O],vt=lt.start+lt.count,wt=we(nt.start,T.width,4),Et=we(lt.start,T.width,4);nt.start<=vt+1&&wt===Et&&we(nt.start+nt.count-1,T.width,4)===wt?lt.count=Math.max(lt.count,nt.start+nt.count-lt.start):(++St,Tt[St]=nt)}Tt.length=St+1;const at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let O=0,lt=Tt.length;O<lt;O++){const nt=Tt[O],vt=Math.floor(nt.start/4),wt=Math.ceil(nt.count/4),Et=vt%T.width,te=Math.floor(vt/T.width),ge=wt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,Et,te,ge,yt,K,Mt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function en(P,T,K){let Mt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Mt=i.TEXTURE_3D);const ct=de(P,T),Tt=T.source;e.bindTexture(Mt,P.__webglTexture,i.TEXTURE0+K);const St=n.get(Tt);if(Tt.version!==St.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const yt=Ie.getPrimaries(Ie.workingColorSpace),ae=T.colorSpace===ps?null:Ie.getPrimaries(T.colorSpace),Me=T.colorSpace===ps||yt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=v(T.image,!1,s.maxTextureSize);ot=ie(T,ot);const At=a.convert(T.format,T.colorSpace),O=a.convert(T.type);let lt=E(T.internalFormat,At,O,T.normalized,T.colorSpace,T.isVideoTexture);ce(Mt,T);let nt;const vt=T.mipmaps,wt=T.isVideoTexture!==!0,Et=St.__version===void 0||ct===!0,te=Tt.dataReady,ge=M(T,ot);if(T.isDepthTexture)lt=_(T.format===xs,T.type),Et&&(wt?e.texStorage2D(i.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,At,O,null));else if(T.isDataTexture)if(vt.length>0){wt&&Et&&e.texStorage2D(i.TEXTURE_2D,ge,lt,vt[0].width,vt[0].height);for(let yt=0,ae=vt.length;yt<ae;yt++)nt=vt[yt],wt?te&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,At,O,nt.data):e.texImage2D(i.TEXTURE_2D,yt,lt,nt.width,nt.height,0,At,O,nt.data);T.generateMipmaps=!1}else wt?(Et&&e.texStorage2D(i.TEXTURE_2D,ge,lt,ot.width,ot.height),te&&Ke(T,ot,At,O)):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,At,O,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,vt[0].width,vt[0].height,ot.depth);for(let yt=0,ae=vt.length;yt<ae;yt++)if(nt=vt[yt],T.format!==Fi)if(At!==null)if(wt){if(te)if(T.layerUpdates.size>0){const Me=wu(nt.width,nt.height,T.format,T.type);for(const zt of T.layerUpdates){const Fe=nt.data.subarray(zt*Me/nt.data.BYTES_PER_ELEMENT,(zt+1)*Me/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,zt,nt.width,nt.height,1,At,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,nt.width,nt.height,ot.depth,At,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,lt,nt.width,nt.height,ot.depth,0,nt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,nt.width,nt.height,ot.depth,At,O,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,lt,nt.width,nt.height,ot.depth,0,At,O,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&Et&&e.texStorage2D(i.TEXTURE_2D,ge,lt,vt[0].width,vt[0].height);for(let yt=0,ae=vt.length;yt<ae;yt++)nt=vt[yt],T.format!==Fi?At!==null?wt?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,At,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,lt,nt.width,nt.height,0,nt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?te&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,nt.width,nt.height,At,O,nt.data):e.texImage2D(i.TEXTURE_2D,yt,lt,nt.width,nt.height,0,At,O,nt.data)}else if(T.isDataArrayTexture)if(wt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ge,lt,ot.width,ot.height,ot.depth),te)if(T.layerUpdates.size>0){const yt=wu(ot.width,ot.height,T.format,T.type);for(const ae of T.layerUpdates){const Me=ot.data.subarray(ae*yt/ot.data.BYTES_PER_ELEMENT,(ae+1)*yt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ot.width,ot.height,1,At,O,Me)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,O,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,At,O,ot.data);else if(T.isData3DTexture)wt?(Et&&e.texStorage3D(i.TEXTURE_3D,ge,lt,ot.width,ot.height,ot.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,O,ot.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,At,O,ot.data);else if(T.isFramebufferTexture){if(Et)if(wt)e.texStorage2D(i.TEXTURE_2D,ge,lt,ot.width,ot.height);else{let yt=ot.width,ae=ot.height;for(let Me=0;Me<ge;Me++)e.texImage2D(i.TEXTURE_2D,Me,lt,yt,ae,0,At,O,null),yt>>=1,ae>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),ot.parentNode!==yt){yt.appendChild(ot),u.add(T),yt.onpaint=ae=>{const Me=ae.changedElements;for(const zt of u)Me.includes(zt.image)&&(zt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{const Me=i.RGBA,zt=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,zt,Fe,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(wt&&Et){const yt=pe(vt[0]);e.texStorage2D(i.TEXTURE_2D,ge,lt,yt.width,yt.height)}for(let yt=0,ae=vt.length;yt<ae;yt++)nt=vt[yt],wt?te&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,At,O,nt):e.texImage2D(i.TEXTURE_2D,yt,lt,At,O,nt);T.generateMipmaps=!1}else if(wt){if(Et){const yt=pe(ot);e.texStorage2D(i.TEXTURE_2D,ge,lt,yt.width,yt.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,O,ot)}else e.texImage2D(i.TEXTURE_2D,0,lt,At,O,ot);b(T)&&T.mipmapsAutoUpdate===!0&&y(Mt),St.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function nn(P,T,K){if(T.image.length!==6)return;const Mt=de(P,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);const Tt=n.get(ct);if(ct.version!==Tt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+K);const St=Ie.getPrimaries(Ie.workingColorSpace),at=T.colorSpace===ps?null:Ie.getPrimaries(T.colorSpace),ot=T.colorSpace===ps||St===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);const At=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let zt=0;zt<6;zt++)!At&&!O?lt[zt]=v(T.image[zt],!0,s.maxCubemapSize):lt[zt]=O?T.image[zt].image:T.image[zt],lt[zt]=ie(T,lt[zt]);const nt=lt[0],vt=a.convert(T.format,T.colorSpace),wt=a.convert(T.type);let Et=E(T.internalFormat,vt,wt,T.normalized,T.colorSpace);const te=T.isVideoTexture!==!0,ge=Tt.__version===void 0||Mt===!0,yt=ct.dataReady;let ae=M(T,nt);ce(i.TEXTURE_CUBE_MAP,T);let Me;if(T.isDepthTexture){if(Et=_(T.format===xs,T.type),ge)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,nt.width,nt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,nt.width,nt.height,0,vt,wt,null)}else if(At){te&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Et,nt.width,nt.height);for(let zt=0;zt<6;zt++){Me=lt[zt].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){const fn=Me[Fe];T.format!==Fi?vt!==null?te?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe,0,0,fn.width,fn.height,vt,fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe,Et,fn.width,fn.height,0,fn.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe,0,0,fn.width,fn.height,vt,wt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe,Et,fn.width,fn.height,0,vt,wt,fn.data)}}}else{if(Me=T.mipmaps,te&&ge){Me.length>0&&ae++;const zt=pe(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Et,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(O){te?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,lt[zt].width,lt[zt].height,vt,wt,lt[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,lt[zt].width,lt[zt].height,0,vt,wt,lt[zt].data);for(let Fe=0;Fe<Me.length;Fe++){const Pi=Me[Fe].image[zt].image;te?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe+1,0,0,Pi.width,Pi.height,vt,wt,Pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe+1,Et,Pi.width,Pi.height,0,vt,wt,Pi.data)}}else{te?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,vt,wt,lt[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,vt,wt,lt[zt]);for(let Fe=0;Fe<Me.length;Fe++){const fn=Me[Fe];te?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe+1,0,0,vt,wt,fn.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Fe+1,Et,vt,wt,fn.image[zt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Tt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function He(P,T,K,Mt,ct,Tt){const St=a.convert(K.format,K.colorSpace),at=a.convert(K.type),ot=E(K.internalFormat,St,at,K.normalized,K.colorSpace),At=n.get(T),O=n.get(K);if(O.__renderTarget=T,!At.__hasExternalTextures){const lt=Math.max(1,T.width>>Tt),nt=Math.max(1,T.height>>Tt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Tt,ot,lt,nt,T.depth,0,St,at,null):e.texImage2D(ct,Tt,ot,lt,nt,0,St,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,ct,O.__webglTexture,0,ke(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,ct,O.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(P,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const Mt=T.depthTexture,ct=Mt&&Mt.isDepthTexture?Mt.type:null,Tt=_(T.stencilBuffer,ct),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(T),Tt,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(T),Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{const Mt=T.textures;for(let ct=0;ct<Mt.length;ct++){const Tt=Mt[ct],St=a.convert(Tt.format,Tt.colorSpace),at=a.convert(Tt.type),ot=E(Tt.internalFormat,St,at,Tt.normalized,Tt.colorSpace);Lt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(T),ot,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function sn(P,T,K){const Mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ct=n.get(T.depthTexture);ct.__renderTarget=T;const Tt=Mt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||Tt.width!==T.width||Tt.height!==T.height)&&(Tt.width=T.width,Tt.height=T.height,T.depthTexture.needsUpdate=!0),Mt?dt(T.depthTexture,0):ut(T.depthTexture,0);const St=ct.__webglTexture,at=ke(T),ot=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,At=T.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ws)Lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,St,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,St,0);else if(T.depthTexture.format===xs)Lt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,St,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(P){const T=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Mt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Mt){const ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Mt.removeEventListener("dispose",ct)};Mt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=Mt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let Mt=0;Mt<6;Mt++)sn(T.__webglFramebuffer[Mt],P,Mt);else P.texture.mipmaps.length>0?sn(T.__webglFramebuffer[0],P,0):sn(T.__webglFramebuffer,P,0);else if(K){T.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Mt]),T.__webglDepthbuffer[Mt]===void 0)T.__webglDepthbuffer[Mt]=i.createRenderbuffer(),jn(T.__webglDepthbuffer[Mt],P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jn(T.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(P,T,K){const Mt=n.get(P);T!==void 0&&He(Mt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&vn(P)}function dn(P){const T=P.texture,K=n.get(P),Mt=n.get(T);P.addEventListener("dispose",U),R(P);const ct=P.textures,Tt=P.isWebGLCubeRenderTarget===!0,St=ct.length>1;if(St||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=T.version,r.memory.textures++),Tt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ot=0;ot<T.mipmaps.length;ot++)K.__webglFramebuffer[at][ot]=i.createFramebuffer()}else K.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)K.__webglFramebuffer[at]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(St)for(let at=0,ot=ct.length;at<ot;at++){const At=n.get(ct[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&Lt(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){const ot=ct[at];K.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);const At=a.convert(ot.format,ot.colorSpace),O=a.convert(ot.type),lt=E(ot.internalFormat,At,O,ot.normalized,ot.colorSpace,P.isXRRenderTarget===!0),nt=ke(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)He(K.__webglFramebuffer[at][ot],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else He(K.__webglFramebuffer[at],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);b(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let at=0,ot=ct.length;at<ot;at++){const At=ct[at],O=n.get(At);let lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,O.__webglTexture),ce(lt,At),He(K.__webglFramebuffer,P,At,i.COLOR_ATTACHMENT0+at,lt,0),b(At)&&y(lt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Mt.__webglTexture),ce(at,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)He(K.__webglFramebuffer[ot],P,T,i.COLOR_ATTACHMENT0,at,ot);else He(K.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,at,0);b(T)?y(at):T.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&vn(P)}function X(P){const T=P.textures;for(let K=0,Mt=T.length;K<Mt;K++){const ct=T[K];if(b(ct)&&ct.mipmapsAutoUpdate===!0){const Tt=w(P),St=n.get(ct).__webglTexture;e.bindTexture(Tt,St),y(Tt),e.unbindTexture()}}}const $n=[];function Ve(P){if(P.samples>0){if(Lt(P)===!1){const T=P.textures,K=P.width,Mt=P.height;let ct=i.COLOR_BUFFER_BIT;const Tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),at=T.length>1;if(at)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let At=0;At<T.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[At]);const O=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,K,Mt,0,0,K,Mt,ct,i.NEAREST),c===!0&&($n.length=0,$n.push(i.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$n.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,St.__webglColorRenderbuffer[At]);const O=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ke(P){return Math.min(s.maxSamples,P.samples)}function Lt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function an(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ie(P,T){const K=P.colorSpace,Mt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==So&&K!==ps&&(Ie.getTransfer(K)===Be?(Mt!==Fi||ct!==ii)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",K)),T}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=ht,this.resetTextureUnits=j,this.getTextureUnits=z,this.setTextureUnits=st,this.setTexture2D=ut,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=dt,this.rebindTextures=Cn,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Lt,this.dispose=V}function O_(i,t){function e(n,s=ps){let a;const r=Ie.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rd)return i.BYTE;if(n===Cd)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Dd)return i.RGB;if(n===Fi)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(r===Be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ho)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ho)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===hc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===oc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===yo||n===gc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===uc||n===dc)return r===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return a.COMPRESSED_R11_EAC;if(n===mc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return a.COMPRESSED_RG11_EAC;if(n===gc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===vc||n===_c||n===Mc||n===yc||n===bc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===xc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Ic||n===Dc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Lc)return r===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Uc||n===bo||n===Fc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Nc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Aa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class B_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Es({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G_ extends Ts{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new B_,g={},v=e.getContextAttributes();let b=null,y=null;const w=[],E=[],_=new Bt;let M=null,R=null;const C=new fi;C.viewport=new hn;const L=new fi;L.viewport=new hn;const U=[C,L],G=new J0;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ut=w[q];return ut===void 0&&(ut=new ml,w[q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(q){let ut=w[q];return ut===void 0&&(ut=new ml,w[q]=ut),ut.getGripSpace()},this.getHand=function(q){let ut=w[q];return ut===void 0&&(ut=new ml,w[q]=ut),ut.getHandSpace()};function Z(q){const ut=E.indexOf(q.inputSource);if(ut===-1)return;const bt=w[ut];bt!==void 0&&(bt.update(q.inputSource,q.frame,l||r),bt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",rt);for(let q=0;q<w.length;q++){const ut=E[q];ut!==null&&(E[q]=null,w[q].disconnect(ut))}I=null,V=null,m.reset();for(const q in g)delete g[q];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,n.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?xs:ws,Nt=v.stencil?Aa:Bi);const Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new zi(d.textureWidth,d.textureHeight,{format:Fi,type:ii,depthTexture:new Ca(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zi(f.framebufferWidth,f.framebufferHeight,{format:Fi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(q){for(let ut=0;ut<q.removed.length;ut++){const bt=q.removed[ut],Nt=E.indexOf(bt);Nt>=0&&(E[Nt]=null,w[Nt].disconnect(bt))}for(let ut=0;ut<q.added.length;ut++){const bt=q.added[ut];let Nt=E.indexOf(bt);if(Nt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=E.length){E.push(bt),Nt=Ut;break}else if(E[Ut]===null){E[Ut]=bt,Nt=Ut;break}if(Nt===-1)break}const dt=w[Nt];dt&&dt.connect(bt)}}function Q(q,ut){ut===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ut.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ut=q.near,bt=q.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),G.near=L.near=C.near=ut,G.far=L.far=C.far=bt,(I!==G.near||V!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,V=G.far),G.layers.mask=q.layers.mask|6,C.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;const Nt=q.parent,dt=G.cameras;Q(G,Nt);for(let Ut=0;Ut<dt.length;Ut++)Q(dt[Ut],Nt);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),j(q,G,Nt)};function j(q,ut,bt){bt===null?q.matrix.copy(ut.matrixWorld):(q.matrix.copy(bt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ut.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ut.projectionMatrix),q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Oc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(q){return g[q]};let z=null;function st(q,ut){if(h=ut.getViewerPose(l||r),p=ut,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;bt.length!==G.cameras.length&&(G.cameras.length=0,Nt=!0);for(let Wt=0;Wt<bt.length;Wt++){const ce=bt[Wt];let de=null;if(f!==null)de=f.getViewport(ce);else{const Ke=u.getViewSubImage(d,ce);de=Ke.viewport,Wt===0&&(t.setRenderTargetTextures(y,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(y))}let we=U[Wt];we===void 0&&(we=new fi,we.layers.enable(Wt),we.viewport=new hn,U[Wt]=we),we.matrix.fromArray(ce.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(ce.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(de.x,de.y,de.width,de.height),Wt===0&&(G.matrix.copy(we.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Nt===!0&&G.cameras.push(we)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Wt=u.getDepthInformation(bt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<bt.length;Wt++){const ce=bt[Wt].camera;if(ce){let de=g[ce];de||(de=new Zd,g[ce]=de);const we=u.getCameraImage(ce);de.sourceTexture=we}}}}for(let bt=0;bt<w.length;bt++){const Nt=E[bt],dt=w[bt];Nt!==null&&dt!==void 0&&dt.update(Nt,ut,l||r)}z&&z(q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}const ht=new ef;ht.setAnimationLoop(st),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}}const H_=new De,df=new be;df.set(-1,0,0,0,1,0,0,0,1);function V_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(df),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,t,e,n){let s={},a={};function r(v,b){const y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(v,w);const E=t.render.frame;a[v.id]!==E&&(l(v),a[v.id]=E)}function c(v){const b=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(v){const b=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,_=y.length;E<_;E++){const M=y[E];if(Array.isArray(M))for(let R=0,C=M.length;R<C;R++)h(M[R],E,R,w);else h(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,w){if(d(v,b,y,w)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let R=0;R<_.length;R++){const C=_[R],L=x(C,!0);u(C,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,w){const E=v.value,_=b+"_"+y;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const M=w[_];let R=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(R=!0);return R}return f(E,w,_)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{const w=b[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){const b=v.uniforms;let y=0;const w=16;for(let _=0,M=b.length;_<M;_++){const R=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,L=R.length;C<L;C++){const U=R[C],G=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(b[_])||Array.isArray(U.value);let V=y;for(let W=0,rt=G.length;W<rt;W++){const Q=G[W],j=x(Q,I),z=y%w,st=z%j.boundary,ht=z+st;y+=st,ht!==0&&w-ht<j.storage&&(y+=w-ht),W===0&&(V=y),y+=j.storage}const Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((y-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}const E=y%w;return E>0&&(y+=w-E),v.__size=y,v.__cache={},this}function x(v,b){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:g}}const X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function q_(){return Di===null&&(Di=new qd(X_,16,16,Xs,Gi),Di.name="DFG_LUT",Di.minFilter=Zn,Di.magFilter=Zn,Di.wrapS=Qi,Di.wrapT=Qi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class $_{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=f,m=new Set([sh,ih,nh]),g=new Set([ii,Bi,fr,Aa,jc,th]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],M=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,U=null,G=null,I=null,V=null;this._outputColorSpace=gn;let Z=0,W=0,rt=null,Q=-1,j=null;const z=new hn,st=new hn;let ht=null;const q=new Dt(0);let ut=0,bt=e.width,Nt=e.height,dt=1,Ut=null,jt=null;const Wt=new hn(0,0,bt,Nt),ce=new hn(0,0,bt,Nt);let de=!1;const we=new mr,Ke=new lh;let en=!1,nn=!1;const He=new De,jn=new N,sn=new hn,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Cn=!1;function dn(){return rt===null?dt:1}let X=n;function $n(A,B){return e.getContext(A,B)}let Ve,ke,Lt,an,ie,pe,P,T,K,Mt,ct,Tt,St,at,ot,At,O,lt,nt,vt,wt,Et,te;try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",zt,!1),X===null){const B="webgl2";if(X=$n(B,A),X===null)throw $n(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(A){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Ne("WebGLRenderer: "+A.message),A}function ge(){Ve=new Kx(X),Ve.init(),wt=new O_(X,Ve),ke=new kx(X,Ve,t,wt),Lt=new U_(X,Ve),ke.reversedDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),G=X.createFramebuffer(),I=X.createFramebuffer(),V=X.createFramebuffer(),an=new jx(X),ie=new y_,pe=new F_(X,Ve,Lt,ie,ke,wt,an),P=new Zx(C),T=new em(X),Et=new Ox(X,T),K=new Jx(X,T,an,Et),Mt=new ev(X,K,T,Et,an),lt=new tv(X,ke,pe),ot=new Bx(ie),ct=new M_(C,P,Ve,ke,Et,ot),Tt=new V_(C,ie),St=new w_,at=new C_(Ve),O=new Fx(C,P,Lt,Mt,p,c),At=new N_(C,Mt,ke),te=new W_(X,an,ke,Lt),nt=new zx(X,Ve,an),vt=new Qx(X,Ve,an),an.programs=ct.programs,C.capabilities=ke,C.extensions=Ve,C.properties=ie,C.renderLists=St,C.shadowMap=At,C.state=Lt,C.info=an}x!==ii&&(R=new iv(x,e.width,e.height,o,s,a));const yt=new G_(C,X);this.xr=yt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A!==void 0&&(dt=A,this.setSize(bt,Nt,!1))},this.getSize=function(A){return A.set(bt,Nt)},this.setSize=function(A,B,tt=!0){if(yt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Nt=B,e.width=Math.floor(A*dt),e.height=Math.floor(B*dt),tt===!0&&(e.style.width=A+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(bt*dt,Nt*dt).floor()},this.setDrawingBufferSize=function(A,B,tt){bt=A,Nt=B,dt=tt,e.width=Math.floor(A*tt),e.height=Math.floor(B*tt),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===ii){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,B,tt,Y){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,B,tt,Y),Lt.viewport(z.copy(Wt).multiplyScalar(dn()).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,B,tt,Y){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,B,tt,Y),Lt.scissor(st.copy(ce).multiplyScalar(dn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){Lt.setScissorTest(de=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){jt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,tt=!0){let Y=0;if(A){let J=!1;if(rt!==null){const Rt=rt.texture.format;J=m.has(Rt)}if(J){const Rt=rt.texture.type,qt=g.has(Rt),Ct=O.getClearColor(),Ft=O.getClearAlpha(),Zt=Ct.r,me=Ct.g,Re=Ct.b;qt?(v[0]=Zt,v[1]=me,v[2]=Re,v[3]=Ft,X.clearBufferuiv(X.COLOR,0,v)):(b[0]=Zt,b[1]=me,b[2]=Re,b[3]=Ft,X.clearBufferiv(X.COLOR,0,b))}else Y|=X.COLOR_BUFFER_BIT}B&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),O.dispose(),St.dispose(),at.dispose(),pe.dispose(),ie.dispose(),P.dispose(),Mt.dispose(),K.dispose(),Et.dispose(),te.dispose(),ct.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Sr),yt.removeEventListener("sessionend",Er),Vi.stop()};function ae(A){A.preventDefault(),Ao("WebGLRenderer: Context Lost."),L=!0}function Me(){Ao("WebGLRenderer: Context Restored."),L=!1;const A=an.autoReset,B=At.enabled,tt=At.autoUpdate,Y=At.needsUpdate,J=At.type;ge(),an.autoReset=A,At.enabled=B,At.autoUpdate=tt,At.needsUpdate=Y,At.type=J}function zt(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Fe(A){const B=A.target;B.removeEventListener("dispose",Fe),fn(B)}function fn(A){Pi(A),ie.remove(A)}function Pi(A){const B=ie.get(A).programs;B!==void 0&&(B.forEach(function(tt){ct.releaseProgram(tt)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,tt,Y,J,Rt){B===null&&(B=vn);const qt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ct=Cr(A,B,tt,Y,J);Lt.setMaterial(Y,qt);let Ft=tt.index,Zt=1;if(Y.wireframe===!0){if(Ft=K.getWireframeAttribute(tt),Ft===void 0)return;Zt=2}const me=tt.drawRange,Re=tt.attributes.position;let Yt=me.start*Zt,Ce=(me.start+me.count)*Zt;Rt!==null&&(Yt=Math.max(Yt,Rt.start*Zt),Ce=Math.min(Ce,(Rt.start+Rt.count)*Zt)),Ft!==null?(Yt=Math.max(Yt,0),Ce=Math.min(Ce,Ft.count)):Re!=null&&(Yt=Math.max(Yt,0),Ce=Math.min(Ce,Re.count));const rn=Ce-Yt;if(rn<0||rn===1/0)return;Et.setup(J,Y,Ct,tt,Ft);let F,k=nt;if(Ft!==null&&(F=T.get(Ft),k=vt,k.setIndex(F)),J.isMesh)Y.wireframe===!0?(Lt.setLineWidth(Y.wireframeLinewidth*dn()),k.setMode(X.LINES)):k.setMode(X.TRIANGLES);else if(J.isLine){let D=Y.linewidth;D===void 0&&(D=1),Lt.setLineWidth(D*dn()),J.isLineSegments?k.setMode(X.LINES):J.isLineLoop?k.setMode(X.LINE_LOOP):k.setMode(X.LINE_STRIP)}else J.isPoints?k.setMode(X.POINTS):J.isSprite&&k.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))k.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const D=J._multiDrawStarts,$=J._multiDrawCounts,mt=J._multiDrawCount,it=Ft?T.get(Ft).bytesPerElement:1,pt=ie.get(Y).currentProgram.getUniforms();for(let _t=0;_t<mt;_t++)pt.setValue(X,"_gl_DrawID",_t),k.render(D[_t]/it,$[_t])}else if(J.isInstancedMesh)k.renderInstances(Yt,rn,J.count);else if(tt.isInstancedBufferGeometry){const D=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,$=Math.min(tt.instanceCount,D);k.renderInstances(Yt,rn,$)}else k.render(Yt,rn)};function wr(A,B,tt,Y){U!==null&&A.isNodeMaterial&&U.setObject(Y,A),en===!0&&ot.setState(A,tt,!1),A.transparent===!0&&A.side===je&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,wn(A,B,Y),A.side=Ws,A.needsUpdate=!0,wn(A,B,Y),A.side=je):wn(A,B,Y)}this.compile=function(A,B,tt=null){tt===null&&(tt=A),U!==null&&U.renderStart(A,B,tt),E=at.get(tt),E.init(B),M.push(E),tt.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),A!==tt&&A.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),nn=this.localClippingEnabled,en=ot.init(this.clippingPlanes,nn),en===!0&&ot.setGlobalState(this.clippingPlanes,B),U!==null&&At.render(E.state.shadowsArray,tt,B);const Y=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Rt=J.material;if(Rt)if(Array.isArray(Rt))for(let qt=0;qt<Rt.length;qt++){const Ct=Rt[qt];wr(Ct,tt,B,J),Y.add(Ct)}else wr(Rt,tt,B,J),Y.add(Rt)}),E=M.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(A,B,tt=null){const Y=this.compile(A,B,tt);return new Promise(J=>{function Rt(){if(Y.forEach(function(qt){const Ft=ie.get(qt).currentProgram;(Ft===void 0||Ft.isReady())&&Y.delete(qt)}),Y.size===0){J(A);return}setTimeout(Rt,10)}Ve.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let za=null;function el(A){za&&za(A)}function Sr(){Vi.stop()}function Er(){Vi.start()}const Vi=new ef;Vi.setAnimationLoop(el),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(A){za=A,yt.setAnimationLoop(A),A===null?Vi.stop():Vi.start()},yt.addEventListener("sessionstart",Sr),yt.addEventListener("sessionend",Er),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,B);const tt=yt.enabled===!0&&yt.isPresenting===!0,Y=R!==null&&(rt===null||tt)&&R.begin(C,rt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(B),B=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,rt),E=at.get(A,M.length),E.init(B),E.state.textureUnits=pe.getTextureUnits(),M.push(E),He.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ke.setFromArrayCamera(B):we.setFromProjectionMatrix(He,Ei,B.reversedDepth),nn=this.localClippingEnabled,en=ot.init(this.clippingPlanes,nn),w=St.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){const qt=C.xr.getDepthSensingMesh();qt!==null&&ka(qt,B,-1/0,C.sortObjects)}ka(A,B,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Ut,jt),Cn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Cn&&O.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),en===!0&&ot.beginShadows();const J=E.state.shadowsArray;if(At.render(J,A,B),en===!0&&ot.endShadows(),(Y&&R.hasRenderPass())===!1){const qt=w.opaque,Ct=w.transmissive;if(E.setupLights(),B.isArrayCamera){const Ft=B.cameras;if(Ct.length>0)for(let Zt=0,me=Ft.length;Zt<me;Zt++){const Re=Ft[Zt];Ar(qt,Ct,A,Re)}Cn&&O.render(A);for(let Zt=0,me=Ft.length;Zt<me;Zt++){const Re=Ft[Zt];Tr(w,A,Re,Re.viewport)}}else Ct.length>0&&Ar(qt,Ct,A,B),Cn&&O.render(A),Tr(w,A,B)}rt!==null&&W===0&&(pe.updateMultisampleRenderTarget(rt),pe.updateRenderTargetMipmap(rt)),Y&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),Et.resetDefaultState(),Q=-1,j=null,M.pop(),M.length>0?(E=M[M.length-1],pe.setTextureUnits(E.state.textureUnits),en===!0&&ot.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function ka(A,B,tt,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const qt=B.isArrayCamera?Ke:we;if(!A.frustumCulled||A.intersectsFrustum(qt)){Y&&sn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(He);const Ct=Mt.update(A),Ft=A.material;Ft.visible&&w.push(A,Ct,Ft,tt,sn.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const qt=B.isArrayCamera?Ke:we;if(!A.frustumCulled||A.intersectsFrustum(qt)){const Ct=Mt.update(A),Ft=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),sn.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),sn.copy(Ct.boundingSphere.center)),sn.applyMatrix4(A.matrixWorld).applyMatrix4(He)),Array.isArray(Ft)){const Zt=Ct.groups;for(let me=0,Re=Zt.length;me<Re;me++){const Yt=Zt[me],Ce=Ft[Yt.materialIndex];Ce&&Ce.visible&&w.push(A,Ct,Ce,tt,sn.z,Yt,B)}}else Ft.visible&&w.push(A,Ct,Ft,tt,sn.z,null,B)}}}const Rt=A.children;for(let qt=0,Ct=Rt.length;qt<Ct;qt++)ka(Rt[qt],B,tt,Y)}function Tr(A,B,tt,Y){const{opaque:J,transmissive:Rt,transparent:qt}=A;E.setupLightsView(tt),en===!0&&ot.setGlobalState(C.clippingPlanes,tt),Y&&Lt.viewport(z.copy(Y)),J.length>0&&Qs(J,B,tt),Rt.length>0&&Qs(Rt,B,tt),qt.length>0&&Qs(qt,B,tt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ar(A,B,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){const Yt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new zi(1,1,{generateMipmaps:!0,type:Yt?Gi:ii,minFilter:gs,samples:Math.max(4,ke.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}const Rt=E.state.transmissionRenderTarget[Y.id],qt=Y.viewport||z;Rt.setSize(qt.z*C.transmissionResolutionScale,qt.w*C.transmissionResolutionScale);const Ct=C.getRenderTarget(),Ft=C.getActiveCubeFace(),Zt=C.getActiveMipmapLevel();C.setRenderTarget(Rt),C.getClearColor(q),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Cn&&O.render(tt);const me=C.toneMapping;C.toneMapping=es;const Re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),en===!0&&ot.setGlobalState(C.clippingPlanes,Y),Qs(A,tt,Y),pe.updateMultisampleRenderTarget(Rt),pe.updateRenderTargetMipmap(Rt),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ce=0,rn=B.length;Ce<rn;Ce++){const F=B[Ce],{object:k,geometry:D,material:$,group:mt}=F;if($.side===je&&k.layers.test(Y.layers)){const it=$.side;$.side=Xn,$.needsUpdate=!0,Rr(k,tt,Y,D,$,mt),$.side=it,$.needsUpdate=!0,Yt=!0}}Yt===!0&&(pe.updateMultisampleRenderTarget(Rt),pe.updateRenderTargetMipmap(Rt))}C.setRenderTarget(Ct,Ft,Zt),C.setClearColor(q,ut),Re!==void 0&&(Y.viewport=Re),C.toneMapping=me}function Qs(A,B,tt){const Y=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Rt=A.length;J<Rt;J++){const qt=A[J],{object:Ct,geometry:Ft,group:Zt}=qt;let me=qt.material;me.allowOverride===!0&&Y!==null&&(me=Y),Ct.layers.test(tt.layers)&&Rr(Ct,B,tt,Ft,me,Zt)}}function Rr(A,B,tt,Y,J,Rt){U!==null&&J.isNodeMaterial&&U.setObject(A,J),A.onBeforeRender(C,B,tt,Y,J,Rt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(C,B,tt,Y,A,Rt),J.transparent===!0&&J.side===je&&J.forceSinglePass===!1?(J.side=Xn,J.needsUpdate=!0,C.renderBufferDirect(tt,B,Y,J,A,Rt),J.side=Ws,J.needsUpdate=!0,C.renderBufferDirect(tt,B,Y,J,A,Rt),J.side=je):C.renderBufferDirect(tt,B,Y,J,A,Rt),A.onAfterRender(C,B,tt,Y,J,Rt)}function ls(A){let B=0;for(const tt of A)tt.texture!==null&&B++;return B}function wn(A,B,tt){B.isScene!==!0&&(B=vn);const Y=ie.get(A),J=E.state.lights,Rt=E.state.shadowsArray,qt=J.state.version,Ct=ct.getParameters(A,J.state,Rt,B,tt,E.state.lightProbeGridArray),Ft=ct.getProgramCacheKey(Ct);let Zt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;const me=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=P.get(A.envMap||Y.environment,me),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",Fe),Zt=new Map,Y.programs=Zt,Y.programVariants=new Map);let Re=Zt.get(Ft);if(Re!==void 0){if(Y.currentProgram===Re&&Y.lightsStateVersion===qt)return Ba(A,Ct),Re}else Ct.uniforms=ct.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,tt,Ct),A.onBeforeCompile(Ct,C),Re=ct.acquireProgram(Ct,Ft),Zt.set(Ft,Re),Y.uniforms=Ct.uniforms;const Yt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=ot.uniform),Ba(A,Ct),Y.needsLights=il(A),Y.lightsStateVersion=qt,Y.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.sunLights.value=J.state.sun,Yt.sunLightShadows.value=J.state.sunShadow,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.sunShadowMatrix.value=J.state.sunShadowMatrix,Yt.sunShadowCascade.value=J.state.sunShadowCascade,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=ls(E.state.lightProbeGridArray),Y.currentProgram=Re,Y.uniformsList=null,Re}function Rs(A,B,tt,Y,J){const Rt=ie.get(A),qt=Rt.currentProgram.id+","+Y+","+J;let Ct=Rt.programVariants.get(qt);return Ct===void 0?(Ct=wn(A,B,tt),Rt.programVariants.set(qt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=J),Ct}function ci(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=xo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ba(A,B){const tt=ie.get(A);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function Cr(A,B,tt,Y,J){B.isScene!==!0&&(B=vn),pe.resetTextureUnits();const Rt=B.fog,qt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Ct=rt===null?C.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ie.workingColorSpace,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Zt=P.get(Y.envMap||qt,Ft),me=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Re=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Yt=!!tt.morphAttributes.position,Ce=!!tt.morphAttributes.normal,rn=!!tt.morphAttributes.color;let F=es;Y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(F=C.toneMapping);const k=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,D=k!==void 0?k.length:0,$=ie.get(Y),mt=E.state.lights;if(en===!0&&(nn===!0||A!==j)){const Xt=A===j&&Y.id===Q;ot.setState(Y,A,Xt)}let it=!1,pt=!1;Y.version===$.__version?$.needsLights&&$.lightsStateVersion!==mt.state.version||J.isBatchedMesh&&$.batching===!1||!J.isBatchedMesh&&$.batching===!0||J.isBatchedMesh&&$.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$.instancing===!1||!J.isInstancedMesh&&$.instancing===!0||J.isSkinnedMesh&&$.skinning===!1||!J.isSkinnedMesh&&$.skinning===!0||J.isInstancedMesh&&$.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$.instancingMorph===!1&&J.morphTexture!==null||$.envMap!==Zt||Y.fog===!0&&$.fog!==Rt||$.numClippingPlanes!==void 0&&($.numClippingPlanes!==ot.numPlanes||$.numIntersection!==ot.numIntersection)||$.vertexAlphas!==me||$.vertexTangents!==Re||$.morphTargets!==Yt||$.morphNormals!==Ce||$.morphColors!==rn||$.morphTargetsCount!==D||$.numLightProbeGrids!==ls(E.state.lightProbeGridArray)?it=!0:($.outputColorSpace!==Ct||$.toneMapping!==F)&&(pt=!0):(it=!0,$.__version=Y.version);let _t=$.currentProgram;(it===!0||pt===!0)&&(_t=pt===!0?Rs(Y,B,J,Ct,F):wn(Y,B,J),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,_t,$));let $t=!1,ee=!1,re=!1;const kt=_t.getUniforms(),Kt=$.uniforms;if(Lt.useProgram(_t.program)&&($t=!0,ee=!0,re=!0),Y.id!==Q&&(Q=Y.id,ee=!0),$t||j!==A){Lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(X,"projectionMatrix",A.projectionMatrix),kt.setValue(X,"viewMatrix",A.matrixWorldInverse);const se=kt.map.cameraPosition;se!==void 0&&se.setValue(X,jn.setFromMatrixPosition(A.matrixWorld)),ke.logarithmicDepthBuffer&&kt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&kt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,ee=!0,re=!0)}if($.needsLights&&(mt.state.sunShadowMap.length>0&&kt.setValue(X,"sunShadowMap",mt.state.sunShadowMap,pe),mt.state.directionalShadowMap.length>0&&kt.setValue(X,"directionalShadowMap",mt.state.directionalShadowMap,pe),mt.state.spotShadowMap.length>0&&kt.setValue(X,"spotShadowMap",mt.state.spotShadowMap,pe),mt.state.pointShadowMap.length>0&&kt.setValue(X,"pointShadowMap",mt.state.pointShadowMap,pe)),J.isSkinnedMesh){kt.setOptional(X,J,"bindMatrix"),kt.setOptional(X,J,"bindMatrixInverse");const Xt=J.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),kt.setValue(X,"boneTexture",Xt.boneTexture,pe))}J.isBatchedMesh&&(kt.setOptional(X,J,"batchingTexture"),kt.setValue(X,"batchingTexture",J._matricesTexture,pe),kt.setOptional(X,J,"batchingIdTexture"),kt.setValue(X,"batchingIdTexture",J._indirectTexture,pe),kt.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&kt.setValue(X,"batchingColorTexture",J._colorsTexture,pe));const Jt=tt.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&lt.update(J,tt,_t),(ee||$.receiveShadow!==J.receiveShadow)&&($.receiveShadow=J.receiveShadow,kt.setValue(X,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=q_()),ee){if(kt.setValue(X,"toneMappingExposure",C.toneMappingExposure),$.needsLights&&nl(Kt,re),Rt&&Y.fog===!0&&Tt.refreshFogUniforms(Kt,Rt),Tt.refreshMaterialUniforms(Kt,Y,dt,Nt,E.state.transmissionRenderTarget[A.id]),$.needsLights&&$.numLightProbeGrids>0){const Xt=y;let se=0;for(const Ht of E.state.lightProbeGridArray)Ht.texture!==null&&(Xt.textures[se]=Ht.texture,Xt.min[se]=Ht.boundingBox.min,Xt.max[se]=Ht.boundingBox.max,Xt.resolution[se]=Ht.resolution,se++);for(const Ht in Xt)Xt[Ht].length=se;Kt.probesSH.value=Xt.textures,Kt.probesMin.value=Xt.min,Kt.probesMax.value=Xt.max,Kt.probesResolution.value=Xt.resolution}xo.upload(X,ci($),Kt,pe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(xo.upload(X,ci($),Kt,pe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&kt.setValue(X,"center",J.center),kt.setValue(X,"modelViewMatrix",J.modelViewMatrix),kt.setValue(X,"normalMatrix",J.normalMatrix),kt.setValue(X,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){const Xt=Y.uniformsGroups;for(let se=0,Ht=Xt.length;se<Ht;se++){const Qt=Xt[se];te.update(Qt,_t),te.bind(Qt,_t)}}return _t}function nl(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function il(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(A,B,tt){const Y=ie.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ie.get(A.texture).__webglTexture=B,ie.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const tt=ie.get(A);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,tt=0){rt=A,Z=B,W=tt;let Y=null,J=!1,Rt=!1;if(A){const Ct=ie.get(A);if(Ct.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(X.FRAMEBUFFER,Ct.__webglFramebuffer),z.copy(A.viewport),st.copy(A.scissor),ht=A.scissorTest,Lt.viewport(z),Lt.scissor(st),Lt.setScissorTest(ht),Q=-1;return}else if(Ct.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Ct.__hasExternalTextures)pe.rebindTextures(A,ie.get(A.texture).__webglTexture,ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const me=A.depthTexture;if(Ct.__boundDepthTexture!==me){if(me!==null&&ie.has(me)&&(A.width!==me.image.width||A.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);const Zt=ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?Y=Zt[B][tt]:Y=Zt[B],J=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?Y=ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[tt]:Y=Zt,z.copy(A.viewport),st.copy(A.scissor),ht=A.scissorTest}else z.copy(Wt).multiplyScalar(dt).floor(),st.copy(ce).multiplyScalar(dt).floor(),ht=de;if(tt!==0&&(Y=G),Lt.bindFramebuffer(X.FRAMEBUFFER,Y)&&Lt.drawBuffers(A,Y),Lt.viewport(z),Lt.scissor(st),Lt.setScissorTest(ht),J){const Ct=ie.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,tt)}else if(Rt){const Ct=B;for(let Ft=0;Ft<A.textures.length;Ft++){const Zt=ie.get(A.textures[Ft]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,tt,Ct)}}else if(A!==null&&tt!==0){const Ct=ie.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,tt)}Q=-1};function js(A){const B=ie.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ke.textureFormatReadable(A.format),B.__typeReadable=ke.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,tt,Y,J,Rt,qt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qt!==void 0&&(Ft=Ft[qt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){Lt.bindFramebuffer(X.FRAMEBUFFER,Ft);try{const Zt=A.textures[Ct],me=Zt.format,Re=Zt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ct);const Yt=js(Zt);if(Yt.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&tt>=0&&tt<=A.height-J&&X.readPixels(B,tt,Y,J,wt.convert(me),wt.convert(Re),Rt)}finally{const Zt=rt!==null?ie.get(rt).__webglFramebuffer:null;Lt.bindFramebuffer(X.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,B,tt,Y,J,Rt,qt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qt!==void 0&&(Ft=Ft[qt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(B>=0&&B<=A.width-Y&&tt>=0&&tt<=A.height-J){Lt.bindFramebuffer(X.FRAMEBUFFER,Ft);const Zt=A.textures[Ct],me=Zt.format,Re=Zt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ct);const Yt=js(Zt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ce),X.bufferData(X.PIXEL_PACK_BUFFER,Rt.byteLength,X.STREAM_READ),X.readPixels(B,tt,Y,J,wt.convert(me),wt.convert(Re),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const rn=rt!==null?ie.get(rt).__webglFramebuffer:null;Lt.bindFramebuffer(X.FRAMEBUFFER,rn);const F=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Jp(X,F,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ce),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Rt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ce),X.deleteSync(F),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,tt=0){const Y=Math.pow(2,-tt),J=Math.floor(A.image.width*Y),Rt=Math.floor(A.image.height*Y),qt=B!==null?B.x:0,Ct=B!==null?B.y:0;pe.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,qt,Ct,J,Rt),Lt.unbindTexture()},this.copyTextureToTexture=function(A,B,tt=null,Y=null,J=0,Rt=0){let qt,Ct,Ft,Zt,me,Re,Yt,Ce,rn;const F=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(tt!==null)qt=tt.max.x-tt.min.x,Ct=tt.max.y-tt.min.y,Ft=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,me=tt.min.y,Re=tt.isBox3?tt.min.z:0;else{const kt=Math.pow(2,-J);qt=Math.floor(F.width*kt),Ct=Math.floor(F.height*kt),A.isDataArrayTexture?Ft=F.depth:A.isData3DTexture?Ft=Math.floor(F.depth*kt):Ft=1,Zt=0,me=0,Re=0}Y!==null?(Yt=Y.x,Ce=Y.y,rn=Y.z):(Yt=0,Ce=0,rn=0);const k=wt.convert(B.format),D=wt.convert(B.type);let $;B.isData3DTexture?(pe.setTexture3D(B,0),$=X.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(pe.setTexture2DArray(B,0),$=X.TEXTURE_2D_ARRAY):(pe.setTexture2D(B,0),$=X.TEXTURE_2D),Lt.activeTexture(X.TEXTURE0),Lt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,B.flipY),Lt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Lt.pixelStorei(X.UNPACK_ALIGNMENT,B.unpackAlignment);const mt=Lt.getParameter(X.UNPACK_ROW_LENGTH),it=Lt.getParameter(X.UNPACK_IMAGE_HEIGHT),pt=Lt.getParameter(X.UNPACK_SKIP_PIXELS),_t=Lt.getParameter(X.UNPACK_SKIP_ROWS),$t=Lt.getParameter(X.UNPACK_SKIP_IMAGES);Lt.pixelStorei(X.UNPACK_ROW_LENGTH,F.width),Lt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,F.height),Lt.pixelStorei(X.UNPACK_SKIP_PIXELS,Zt),Lt.pixelStorei(X.UNPACK_SKIP_ROWS,me),Lt.pixelStorei(X.UNPACK_SKIP_IMAGES,Re);const ee=A.isDataArrayTexture||A.isData3DTexture,re=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const kt=ie.get(A),Kt=ie.get(B),Jt=ie.get(kt.__renderTarget),Xt=ie.get(Kt.__renderTarget);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let se=0;se<Ft;se++)ee&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ie.get(A).__webglTexture,J,Re+se),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ie.get(B).__webglTexture,Rt,rn+se)),X.blitFramebuffer(Zt,me,Zt+qt,me+Ct,Yt,Ce,Yt+qt,Ce+Ct,X.DEPTH_BUFFER_BIT,X.NEAREST);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||ie.has(A)){const kt=ie.get(A),Kt=ie.get(B);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,I),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let Jt=0;Jt<Ft;Jt++)ee?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.__webglTexture,J,Re+Jt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,J),re?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Kt.__webglTexture,Rt,rn+Jt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Kt.__webglTexture,Rt),J!==0?X.blitFramebuffer(Zt,me,Zt+qt,me+Ct,Yt,Ce,Yt+qt,Ce+Ct,X.COLOR_BUFFER_BIT,X.NEAREST):re?X.copyTexSubImage3D($,Rt,Yt,Ce,rn+Jt,Zt,me,qt,Ct):X.copyTexSubImage2D($,Rt,Yt,Ce,Zt,me,qt,Ct);Lt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else re?A.isDataTexture||A.isData3DTexture?X.texSubImage3D($,Rt,Yt,Ce,rn,qt,Ct,Ft,k,D,F.data):B.isCompressedArrayTexture?X.compressedTexSubImage3D($,Rt,Yt,Ce,rn,qt,Ct,Ft,k,F.data):X.texSubImage3D($,Rt,Yt,Ce,rn,qt,Ct,Ft,k,D,F):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Rt,Yt,Ce,qt,Ct,k,D,F.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Rt,Yt,Ce,F.width,F.height,k,F.data):X.texSubImage2D(X.TEXTURE_2D,Rt,Yt,Ce,qt,Ct,k,D,F);Lt.pixelStorei(X.UNPACK_ROW_LENGTH,mt),Lt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,it),Lt.pixelStorei(X.UNPACK_SKIP_PIXELS,pt),Lt.pixelStorei(X.UNPACK_SKIP_ROWS,_t),Lt.pixelStorei(X.UNPACK_SKIP_IMAGES,$t),Rt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&X.generateMipmap($),Lt.unbindTexture()},this.initRenderTarget=function(A){ie.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),Lt.unbindTexture()},this.resetState=function(){Z=0,W=0,rt=null,Lt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const Xu={type:"change"},mh={type:"start"},ff={type:"end"},oo=new vr,qu=new Ji,Y_=Math.cos(70*e0.DEG2RAD),_n=new N,Yn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kl=1e-6;class Z_ extends j0{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:Ma.ROTATE,TWO:Ma.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new gi,this._lastTargetPosition=new N,this._quat=new gi().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bu,this._sphericalDelta=new bu,this._scale=1,this._panOffset=new N,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new N,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J_.bind(this),this._onPointerDown=K_.bind(this),this._onPointerUp=Q_.bind(this),this._onContextMenu=a1.bind(this),this._onMouseWheel=e1.bind(this),this._onKeyDown=n1.bind(this),this._onTouchStart=i1.bind(this),this._onTouchMove=s1.bind(this),this._onMouseDown=j_.bind(this),this._onMouseMove=t1.bind(this),this._interceptControlDown=r1.bind(this),this._interceptControlUp=o1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=_n.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(oo.origin.copy(this.object.position),oo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oo.direction))<Y_?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),oo.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>kl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kl||this._lastTargetPosition.distanceToSquared(this.target)>kl?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;_n.copy(s).sub(this.target);let a=_n.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function K_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function J_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(mh)}function t1(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function e1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(mh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ff))}function n1(i){this.enabled!==!1&&this._handleKeyDown(i)}function i1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ma.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Ma.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Ma.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Ma.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(mh)}function s1(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function a1(i){this.enabled!==!1&&i.preventDefault()}function r1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ti(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new ue;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in a){const u=$u(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const p=$u(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function $u(i){let t,e,n,s=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Ye(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const _e=(i,t,e)=>Math.max(t,Math.min(e,i)),gh=(i,t,e)=>i+(t-i)*e;function We(i,t,e){const n=_e((e-i)/(t-i),0,1);return n*n*(3-2*n)}function ui(i,t,e,n){return gh(i,t,1-Math.exp(-e*n))}function Yu(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const pi=(i,t,e,n)=>Math.hypot(i-e,t-n);function Ue(i){const t=Math.round(i);return`${t<0?"-":""}$${Math.abs(t).toLocaleString("en-US")}`}function Zu(i){const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function l1(i,t,e,n,s,a){const r=s-e,o=a-n,c=r*r+o*o;if(c===0)return{dist:Math.hypot(i-e,t-n),t:0};const l=_e(((i-e)*r+(t-n)*o)/c,0,1),h=e+r*l,u=n+o*l;return{dist:Math.hypot(i-h,t-u),t:l}}function Vc(i,t,e){let n=1/0;for(let s=0;s<e.length-1;s++){const a=l1(i,t,e[s].x,e[s].z,e[s+1].x,e[s+1].z).dist;a<n&&(n=a)}return n}function La(i,t={}){const{width:e=512,height:n=128,bg:s="#6d4c36",fg:a="#fff5e4",font:r="bold 62px Georgia",accent:o=null}=t,c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d"),h=18;l.fillStyle=s,l.beginPath(),l.moveTo(h,0),l.arcTo(e,0,e,n,h),l.arcTo(e,n,0,n,h),l.arcTo(0,n,0,0,h),l.arcTo(0,0,e,0,h),l.closePath(),l.fill(),o&&(l.strokeStyle=o,l.lineWidth=8,l.stroke()),l.fillStyle=a,l.font=r,l.textAlign="center",l.textBaseline="middle",l.fillText(i,e/2,n/2+4,e-40);const u=new Ss(c);return u.colorSpace=gn,u.anisotropy=4,u}function Ms(i=64){const t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.45,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=new Ss(t);return s.colorSpace=gn,s}function Wc(i,t){const e=i.index?i.toNonIndexed():i.clone();e.deleteAttribute("uv"),e.deleteAttribute("uv1"),e.deleteAttribute("tangent");const n=new Dt(t),s=e.attributes.position.count,a=new Float32Array(s*3);for(let r=0;r<s;r++)a[r*3]=n.r,a[r*3+1]=n.g,a[r*3+2]=n.b;return e.setAttribute("color",new Ye(a,3)),e}function ve(i){const t=i.some(s=>s.bone!==void 0),e=i.map(s=>{const a=Wc(s.geo,s.color);if(t){const r=a.attributes.position.count,o=new Float32Array(r).fill(s.bone??0);a.setAttribute("aBone",new Ye(o,1))}return a}),n=Ti(e,!1);return e.forEach(s=>s.dispose()),n}function Uo(i,t,e){const n=i/2,s=e/2,a=[-n,0,s,n,0,s,0,t,s,n,0,-s,-n,0,-s,0,t,-s,-n,0,s,0,t,s,0,t,-s,-n,0,s,0,t,-s,-n,0,-s,n,0,s,n,0,-s,0,t,-s,n,0,s,0,t,-s,0,t,s,-n,0,s,-n,0,-s,n,0,-s,-n,0,s,n,0,-s,n,0,s],r=new ue;return r.setAttribute("position",new ne(a,3)),r.computeVertexNormals(),r}const he={minX:-460,maxX:460,minZ:-640,maxZ:300,startMinZ:-230,startMaxX:250,fullMinZ:-620,fullMaxX:450},ms={green:{key:"green",label:"Green",name:"Beginner",color:4170591,css:"#3fa35f",dark:3112776,emoji:"🟢"},blue:{key:"blue",label:"Blue",name:"Intermediate",color:4162244,css:"#3f82c4",dark:3040152,emoji:"🔵"},red:{key:"red",label:"Red",name:"Advanced",color:14242111,css:"#d9513f",dark:11024940,emoji:"🔴"},black:{key:"black",label:"Black",name:"Expert",color:2566707,css:"#272a33",dark:1316379,emoji:"⚫"}};function gt(i,t){const e=_e((118-t)/720,0,1);let n=330*Math.pow(e,1.32);const s=.86+.14*Math.cos((i+40)*.0075)+.05*Math.cos(i*.019+.4);n*=s;const a=We(.28,.78,e);n+=58*Math.exp(-((i+170)**2/12168+(t+540)**2/15488))*a,n+=38*Math.exp(-((i-42)**2/7688+(t+592)**2/13448))*a,n+=48*Math.exp(-((i-232)**2/10368+(t+520)**2/14112))*a,n-=24*Math.exp(-((i-118)**2/10368+(t+330)**2/16928))*We(.22,.64,e),n-=20*Math.exp(-((i+128)**2/9248+(t+275)**2/13448))*We(.18,.6,e),n-=9*Math.exp(-((i+26)**2/2888))*We(.12,.52,e);const r=We(.22,.78,e);n+=34*Math.exp(-((i+330)**2/6728))*r,n+=29*Math.exp(-((i-330)**2/6728))*r,n+=18*Math.exp(-((i+285)**2/3872+(t+150)**2/28800))*We(.1,.5,e),n+=16*Math.exp(-((i-290)**2/3872+(t+120)**2/28800))*We(.1,.5,e),n+=8*Math.exp(-((t+240)**2)/6272)*(.8+.2*Math.cos(i*.022));const o=We(.17,.42,e)*(1-We(.86,.98,e));n+=(Math.sin((i*.7+t*.35)*.052+.6)*3.6+Math.sin(i*.083-t*.047+1.8)*1.9)*o;const c=We(.7,.86,e)*(.55+.45*Math.sin(i*.021+.8)*Math.cos(t*.017));n+=15*c;const l=Math.sin(i*.021+1.3)*Math.cos(t*.019-.4)*2.7+Math.sin((i+t)*.043)*1.05+Math.sin(i*.061-t*.05)*.55;n+=l*We(0,18,n)*(1-We(84,110,t));const h=We(385,460,Math.abs(i));n+=h*20*(1-We(60,118,t));const u=We(96,118,t),d=.55+.25*Math.sin(i*.06)*Math.cos(t*.05);return n=gh(n,d,u),n}const c1=new N;function h1(i,t,e=c1){const s=gt(i-.6,t),a=gt(i+.6,t),r=gt(i,t-.6),o=gt(i,t+.6);return e.set(s-a,2*.6,r-o).normalize()}function Xc(i,t){const e=h1(i,t,new N);return Math.acos(_e(e.y,-1,1))*180/Math.PI}function Bl(i,t){return{gx:(gt(i+.6,t)-gt(i-.6,t))/(2*.6),gz:(gt(i,t+.6)-gt(i,t-.6))/(2*.6)}}function u1(i){const t=i.origin,e=i.direction;let n=0,s=t.y-gt(t.x,t.z);const a=4e3,r=3.2;for(let o=r;o<=a;o+=r){const c=t.x+e.x*o,l=t.y+e.y*o,h=t.z+e.z*o,u=l-gt(c,h);if(u<=0&&s>0){let d=n,f=o;for(let x=0;x<14;x++){const m=(d+f)/2,g=t.x+e.x*m,v=t.y+e.y*m,b=t.z+e.z*m;v-gt(g,b)>0?d=m:f=m}const p=(d+f)/2;return new N(t.x+e.x*p,t.y+e.y*p,t.z+e.z*p)}n=o,s=u}return null}function d1(i){const{avgDeg:t,maxDeg:e}=i;return t<10.5&&e<21?"green":t<15&&e<27?"blue":t<20&&e<34?"red":"black"}function f1(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#f3f7fc",e.fillRect(0,0,256,256);let n=1337;const s=()=>(n=n*16807%2147483647,n/2147483647);for(let l=0;l<90;l++){const h=s()*256,u=s()*256,d=8+s()*34,f=s()>.45,p=.05+s()*.1;for(let x=-256;x<=256;x+=256)for(let m=-256;m<=256;m+=256){const g=e.createRadialGradient(h+x,u+m,0,h+x,u+m,d);g.addColorStop(0,f?`rgba(255,255,255,${p})`:`rgba(176,201,228,${p})`),g.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=g,e.fillRect(h+x-d,u+m-d,d*2,d*2)}}e.lineWidth=1;for(let l=0;l<70;l++){const h=s()*256,u=s()*256,d=16+s()*50;e.strokeStyle=s()>.5?"rgba(255,255,255,0.2)":"rgba(190,210,232,0.14)",e.beginPath(),e.moveTo(u,h),e.lineTo(u+d,h+(s()-.5)*7),e.stroke()}for(let l=0;l<420;l++){const h=s()*256,u=s()*256;e.fillStyle=s()>.4?"rgba(255,255,255,0.65)":"rgba(196,214,234,0.35)",e.fillRect(h,u,1,1)}const a=new Ss(t);a.wrapS=a.wrapT=ss,a.colorSpace=gn,a.anisotropy=8;const r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,128,128);for(let l=0;l<180;l++){const h=s()*128,u=s()*128,d=3+s()*12,f=Math.floor(110+s()*36),p=o.createRadialGradient(h,u,0,h,u,d);p.addColorStop(0,`rgba(${f},${f},${f},0.5)`),p.addColorStop(1,"rgba(128,128,128,0)"),o.fillStyle=p,o.fillRect(h-d,u-d,d*2,d*2)}const c=new Ss(r);return c.wrapS=c.wrapT=ss,c.anisotropy=4,{map:a,bump:c}}function p1(i){const n=he.maxX-he.minX,s=he.maxZ-he.minZ,a=[1e3,800,640,510,400,310,235,175,128,90,60,38,22,12],r=[];for(const z of a)r.push(he.minX-z);for(let z=0;z<=260;z++)r.push(he.minX+z/260*n);for(let z=a.length-1;z>=0;z--)r.push(he.maxX+a[z]);const o=[];for(const z of a)o.push(he.minZ-z);for(let z=0;z<=240;z++)o.push(he.minZ+z/240*s);for(let z=a.length-1;z>=0;z--)o.push(he.maxZ+a[z]);const c=r.length-1,l=o.length-1,h=-1.2,u=(z,st)=>{const ht=_e(z,he.minX,he.maxX),q=_e(st,he.minZ,he.maxZ);if(ht===z&&q===st)return gt(z,st);const ut=gt(ht,q),bt=Math.hypot(z-ht,st-q),Nt=We(0,900,bt);let dt=gh(ut,h,Nt);return dt+=Math.sin(z*.0045+.7)*Math.cos(st*.004-.3)*3.5*Nt*(1-Nt),dt},d=new Float32Array((c+1)*(l+1)*3),f=new Float32Array((c+1)*(l+1)*2),p=new Float32Array((c+1)*(l+1)*3),x=new Uint32Array(c*l*6);let m=0,g=0;for(let z=0;z<=l;z++){const st=o[z];for(let ht=0;ht<=c;ht++){const q=r[ht],ut=u(q,st);d[m++]=q,d[m++]=ut,d[m++]=st,f[g++]=(q-he.minX)/24,f[g++]=(st-he.minZ)/24}}let v=0;for(let z=0;z<l;z++)for(let st=0;st<c;st++){const ht=z*(c+1)+st,q=ht+1,ut=ht+(c+1),bt=ut+1;x[v++]=ht,x[v++]=ut,x[v++]=q,x[v++]=q,x[v++]=ut,x[v++]=bt}const b=new ue;b.setAttribute("position",new Ye(d,3)),b.setAttribute("uv",new Ye(f,2)),b.setIndex(new Ye(x,1)),b.computeVertexNormals();const y=b.attributes.normal.array,w=new Dt("#d7e4f3"),E=new Dt("#fbfdff"),_=new Dt("#9db6d4"),M=new Dt("#fff6e6"),R=new Dt("#8b95a2"),C=new Dt("#646e7b"),L=new Dt,U=new Dt,G=-.72,I=.52,V=.44;let Z=0;for(let z=0;z<(c+1)*(l+1);z++){const st=d[z*3],ht=d[z*3+2],q=d[z*3+1],ut=y[z*3],bt=y[z*3+1],Nt=y[z*3+2],dt=Math.acos(_e(bt,-1,1))*180/Math.PI,Ut=We(60,320,q),jt=.5+.5*Math.sin(st*.019+ht*.013+.7)*Math.cos(ht*.016-st*.012),Wt=.5+.5*Math.sin(st*.19-ht*.15+1.7)*Math.cos(ht*.17+st*.12),ce=.5+.5*Math.sin(st*.047-ht*.039+2.4)*Math.cos(ht*.051+st*.043);L.copy(w).lerp(E,.28+Ut*.4+jt*.28),L.lerp(_,_e((dt-7)/38,0,.58)+Wt*.06+(1-Ut)*.04);const de=ut*G+bt*I+Nt*V;de>0?L.lerp(M,_e(de,0,1)*.14):L.lerp(_,_e(-de,0,1)*.16);const we=We(38,53,dt)*(.3+Wt*.32)*(.55+ce*.45);we>.01&&(U.copy(R).lerp(C,.2+jt*.55),L.lerp(U,_e(we,0,.8))),p[Z++]=L.r,p[Z++]=L.g,p[Z++]=L.b}b.setAttribute("color",new Ye(p,3)),b.computeBoundingSphere();const{map:W,bump:rt}=f1(),Q=new Pe({vertexColors:!0,map:W,bumpMap:rt,bumpScale:.42}),j=new xt(b,Q);return j.receiveShadow=!0,j.name="terrain",i.add(j),j}function m1(i,t,e,n,s,a,r){const o=[],c=[],l=[],h=new Dt(s),u=new Dt(a),d=h.clone().lerp(u,r);for(let x=0;x<e;x++){const m=x/e*Math.PI*2,g=i*(.86+.18*Math.sin(m*2+n)+.08*Math.cos(m*3+n*1.6)),v=-t*.14*(.5+.5*Math.sin(m*3+n*1.7));o.push(Math.cos(m)*g,v,Math.sin(m)*g),c.push(h.r,h.g,h.b)}o.push(0,t,0),c.push(d.r,d.g,d.b);for(let x=0;x<e;x++)l.push(x,e,(x+1)%e);const f=new ue;f.setAttribute("position",new ne(o,3)),f.setAttribute("color",new ne(c,3)),f.setIndex(l),f.computeVertexNormals();const p=f.toNonIndexed();return f.dispose(),p}function Gl({tiers:i,baseRadius:t,topRadius:e,height:n,trunkH:s,snowAmount:a,colors:r}){const o=[],c=new Ot(.16,.34,s,5,1,!0);c.translate(0,s/2,0),o.push(Wc(c,"#4b392d"));const l=s*.42,u=(n-l)/(i-.25),d=u*1.4;for(let x=0;x<i;x++){const m=x/Math.max(1,i-1),g=(t+(e-t)*Math.pow(m,.85))*(1-m*.1),v=l+x*u,b=m1(g,d,6,x*1.9+.4,r[Math.min(r.length-1,x)],"#f5fafe",a*(.25+.75*m));b.translate(0,v,0),o.push(b)}const f=new ji(.34,.65,5,1,!0);f.translate(0,n-.16,0),o.push(Wc(f,"#fbfdff"));const p=Ti(o,!1);return o.forEach(x=>x.dispose()),p}function Ku(i){const t=[],e=i?"#d2ccc0":"#766b5f",n=i?"#a59d90":"#655c52",s=5.6;if(t.push({geo:new Ot(.11,.26,s,4,1,!0).translate(0,s/2,0),color:e}),i)for(let r=0;r<2;r++){const o=.21-r*.03;t.push({geo:new Ot(o,o,.11,4,1,!0).translate(0,1.1+r*1.8,0),color:"#5b5750"})}const a=i?5:4;for(let r=0;r<a;r++){const o=r/a*Math.PI*2+(i?.35:.1),c=2.9+r%3*.7,l=1.7+r%2*.6,h=.5+r%3*.15,u=Math.sin(h)*Math.cos(o),d=Math.cos(h),f=-Math.sin(h)*Math.sin(o),p=new Ot(.03,.08,l,3,1,!0);if(p.translate(0,l/2,0),p.rotateZ(h),p.rotateY(o),p.translate(0,c,0),t.push({geo:p,color:n}),r<a-2){const x=r%2===0?-.45:.45,m=.85+r%3*.18,g=new Ot(.018,.04,m,3,1,!0);g.translate(0,m/2,0),g.rotateZ(h*.55+x),g.rotateY(o),g.translate(u*l*.72,c+d*l*.72,f*l*.72),t.push({geo:g,color:n})}}return ve(t)}function g1(){return ve([{geo:new Do(.75,0).scale(1,.58,1).translate(0,.32,0),color:"#2e5242"},{geo:new Do(.62,0).scale(1,.45,1).translate(0,.52,0),color:"#eef5fc"}])}function x1(){const i=new Wo(1,0);i.scale(1,.74,.9);const t=new xe(.82,6,3,0,Math.PI*2,0,Math.PI/2);return t.scale(1.02,.42,.94),t.translate(0,.42,0),ve([{geo:i,color:"#7b8794"},{geo:t,color:"#f4f8fd"}])}function Ju(i,t,e,n,s={}){const a=[],r=s.wheelR??.36;a.push({geo:new H(i,e*.52,t).translate(0,.46+e*.26,0),color:n}),a.push({geo:new H(i*.56,e*.4,t*.88).translate(-i*.04,.46+e*.62,0),color:n}),a.push({geo:new H(i*.5,e*.26,t*.9).translate(-i*.04,.46+e*.66,0),color:"#26313d"}),a.push({geo:new H(i*.52,e*.2,t*.78).translate(-i*.04,.46+e*.7,0),color:"#3d4c5d"}),a.push({geo:new H(i*.54,.12,t*.82).translate(-i*.04,.46+e*.86,0),color:"#f8fbff"}),a.push({geo:new H(.08,.16,t*.26).translate(i*.5,.56,t*.28),color:"#fff1b8"}),a.push({geo:new H(.08,.16,t*.26).translate(i*.5,.56,-t*.28),color:"#fff1b8"}),a.push({geo:new H(.08,.14,t*.24).translate(-i*.5,.56,t*.28),color:"#d33c2f"}),a.push({geo:new H(.08,.14,t*.24).translate(-i*.5,.56,-t*.28),color:"#d33c2f"});for(const c of[-i*.31,i*.31])for(const l of[-t*.5,t*.5])a.push({geo:new Ot(r,r,.24,10).rotateX(Math.PI/2).translate(c,r,l),color:"#20242b"});const o=new xt(ve(a),new Pe({vertexColors:!0}));return o.castShadow=!0,o.receiveShadow=!1,o}function v1(){const i=[],t="#d8622e",e="#2a2e35",n="#1d2025";for(const r of[-.92,.92]){i.push({geo:new H(3.3,.52,.42).translate(0,.42,r),color:n}),i.push({geo:new H(3,.16,.48).translate(0,.68,r),color:"#333942"});for(const o of[-1.12,-.38,.38,1.12])i.push({geo:new Ot(.25,.25,.48,10).rotateX(Math.PI/2).translate(o,.3,r),color:e})}i.push({geo:new H(2.7,.46,1.5).translate(-.05,.98,0),color:t}),i.push({geo:new H(1.15,.5,1.34).translate(1.18,1.08,0),color:t}),i.push({geo:new H(.9,.12,1.28).translate(1.25,1.36,0),color:"#b94d22"}),i.push({geo:new H(1.18,1,1.32).translate(-.6,1.7,0),color:t}),i.push({geo:new H(1.2,.44,1.35).translate(-.6,1.88,0),color:"#233544"}),i.push({geo:new H(.05,.42,1.15).translate(.01,1.88,0),color:"#3d5a70"}),i.push({geo:new H(1.22,.11,1.36).translate(-.6,2.25,0),color:"#f8fbff"}),i.push({geo:new Ot(.1,.12,.2,8).translate(-.35,2.4,0),color:"#ffb347"}),i.push({geo:new Ot(.055,.07,.62,6).translate(-1.05,2,.5),color:"#3a4048"});const s=new H(.14,.82,2.55);s.rotateZ(-.16),s.translate(2.12,.72,0),i.push({geo:s,color:"#3b424c"}),i.push({geo:new H(.18,.16,2.55).translate(2.22,1.08,0),color:"#f8fbff"});for(const r of[-.62,.62])i.push({geo:new H(.7,.1,.12).translate(1.85,.86,r),color:e});for(const r of[-.42,.42])i.push({geo:new H(.06,.15,.24).translate(1.77,1.08,r),color:"#fff2b8"});const a=new xt(ve(i),new Pe({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a}function _1(i){const t=Yu(20261216);i.background=new Dt(13229295);const e=new xe(3600,32,16),n=new Es({side:Xn,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Dt("#2b67a1")},horizonColor:{value:new Dt("#d7e8f8")},bottomColor:{value:new Dt("#edf4fb")}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorld;
      void main() {
        vec3 d = normalize(vWorld);
        float h = d.y;
        vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
        gl_FragColor = vec4(col, 1.0);
      }`}),s=new xt(e,n);s.frustumCulled=!1,s.renderOrder=-10,i.add(s);const a=new N(-.52,.62,.38).normalize(),r=new xt(new xe(30,16,12),new Ge({color:16774364,fog:!1}));r.position.copy(a).multiplyScalar(2600),i.add(r);const o=Ms(128),c=new zc(new Co({map:o,color:16773330,transparent:!0,opacity:.72,depthWrite:!1,fog:!1}));c.scale.set(460,460,1),c.position.copy(a).multiplyScalar(2520),i.add(c);const l=Yu(424242),h=460,u=new Float32Array(h*3);for(let F=0;F<h;F++){const k=l()*Math.PI*2,D=Math.acos(.08+l()*.9),$=3340;u[F*3]=Math.cos(k)*Math.sin(D)*$,u[F*3+1]=Math.cos(D)*$,u[F*3+2]=Math.sin(k)*Math.sin(D)*$}const d=new ue;d.setAttribute("position",new Ye(u,3));const f=new vs({color:16185599,size:2.4,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),p=new ks(d,f);p.frustumCulled=!1,p.visible=!1,s.add(p);const x=new N(.46,.56,-.42).normalize(),m=new Ge({color:16315620,fog:!1,transparent:!0,opacity:0}),g=new xt(new xe(26,16,12),m);g.position.copy(x).multiplyScalar(2480),g.visible=!1,s.add(g);const v=new Co({map:o,color:13623551,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),b=new zc(v);b.scale.set(330,330,1),b.position.copy(x).multiplyScalar(2440),b.visible=!1,s.add(b),i.fog=new oh(13229295,550,3600);const y=new Y0(11850495,15331834,.88);i.add(y);const w=new _u(16773338,2.35);w.position.set(-430,310,260),w.target.position.set(0,60,-160),w.castShadow=!0,w.shadow.mapSize.set(2048,2048),w.shadow.camera.left=-600,w.shadow.camera.right=600,w.shadow.camera.top=640,w.shadow.camera.bottom=-640,w.shadow.camera.near=40,w.shadow.camera.far=1900,w.shadow.bias=-5e-4,w.shadow.normalBias=.12,i.add(w),i.add(w.target);const E=new _u(10470655,.36);E.position.set(280,170,-220),i.add(E);function _(F,k,D,$,mt,it,pt){const _t=[],$t=[],ee=[],re=new Dt(mt),kt=new Dt(it),Kt=new Dt(pt),Jt=Math.sin($)*F*.09,Xt=Math.cos($)*F*.09;for(let Qt=0;Qt<D;Qt++){const oe=Qt/D*Math.PI*2,le=F*(.84+.28*Math.sin(oe*3+$)*.5+.14*Math.cos(oe*2+$*1.7));_t.push(Math.cos(oe)*le,0,Math.sin(oe)*le),$t.push(re.r,re.g,re.b)}for(let Qt=0;Qt<D;Qt++){const oe=Qt/D*Math.PI*2+.12,le=F*(.46+.16*Math.sin(oe*4+$*2)*.5+.06*Math.cos(oe*3+$));_t.push(Jt*.35+Math.cos(oe)*le,k*.5,Xt*.35+Math.sin(oe)*le),$t.push(kt.r,kt.g,kt.b)}for(let Qt=0;Qt<D;Qt++){const oe=Qt/D*Math.PI*2+.24,le=F*(.2+.07*Math.sin(oe*3+$*1.3));_t.push(Jt*.72+Math.cos(oe)*le,k*.82,Xt*.72+Math.sin(oe)*le),$t.push(Kt.r,Kt.g,Kt.b)}_t.push(Jt,k,Xt),$t.push(Kt.r,Kt.g,Kt.b);const se=D*3;for(let Qt=0;Qt<D;Qt++){const oe=(Qt+1)%D;ee.push(Qt,D+Qt,oe),ee.push(oe,D+Qt,D+oe),ee.push(D+Qt,D*2+Qt,D+oe),ee.push(D+oe,D*2+Qt,D*2+oe),ee.push(D*2+Qt,se,D*2+oe)}const Ht=new ue;return Ht.setAttribute("position",new ne(_t,3)),Ht.setAttribute("color",new ne($t,3)),Ht.setIndex(ee),Ht.computeVertexNormals(),Ht}const M=[];for(const F of[{n:26,r0:1500,r1:1900,h0:90,h1:180,rad0:260,rad1:400,base:"#526a87",mid:"#6e88a6",snow:"#e2ecf6"},{n:22,r0:2250,r1:2800,h0:125,h1:235,rad0:360,rad1:540,base:"#6d84a0",mid:"#8aa1ba",snow:"#e9f1f9"}])for(let k=0;k<F.n;k++){const D=k/F.n*Math.PI*2+(t()-.5)*.16,$=F.r0+t()*(F.r1-F.r0),mt=F.h0+t()*(F.h1-F.h0),it=F.rad0+t()*(F.rad1-F.rad0),pt=Math.cos(D)*$,_t=Math.sin(D)*$,$t=-Math.sin(D),ee=Math.cos(D),re=_(it,mt,9,t()*Math.PI*2,F.base,F.mid,F.snow);re.translate(pt,-55,_t),M.push(re);for(const kt of[-1,1]){const Kt=kt*it*(.5+t()*.3),Jt=mt*(.52+t()*.26),Xt=it*(.6+t()*.22),se=_(Xt,Jt,8,t()*Math.PI*2,F.base,F.mid,F.snow);se.translate(pt+$t*Kt+(t()-.5)*it*.25,-55,_t+ee*Kt+(t()-.5)*it*.25),M.push(se)}}const R=Ti(M,!1);M.forEach(F=>F.dispose());const C=new xt(R,new Pe({vertexColors:!0}));C.frustumCulled=!1,i.add(C);{const F=[],k=[{x:-1750,z:-2180,h:480,r:680,segs:14},{x:-1320,z:-2460,h:590,r:760,segs:15},{x:-900,z:-2100,h:430,r:600,segs:13},{x:-560,z:-2520,h:650,r:820,segs:16},{x:-150,z:-2150,h:450,r:620,segs:13},{x:240,z:-2580,h:690,r:860,segs:16},{x:640,z:-2180,h:470,r:640,segs:14},{x:1040,z:-2540,h:620,r:800,segs:15},{x:1430,z:-2200,h:455,r:620,segs:13},{x:1800,z:-2460,h:560,r:740,segs:14}],D="#8098b6",$="#a8bdd4",mt="#f3f8fe";for(const _t of k){const $t=_(_t.r,_t.h,_t.segs,t()*Math.PI*2,D,$,mt);$t.translate(_t.x,-60,_t.z),F.push($t);for(const ee of[-1,1]){const re=ee*_t.r*(.52+t()*.2),kt=_t.h*(.52+t()*.2),Kt=_t.r*(.58+t()*.18),Jt=_(Kt,kt,11,t()*Math.PI*2,D,$,mt);Jt.translate(_t.x+re,-60,_t.z+(t()-.5)*_t.r*.35),F.push(Jt)}}const it=Ti(F,!1);F.forEach(_t=>_t.dispose());const pt=new xt(it,new Pe({vertexColors:!0}));pt.frustumCulled=!1,i.add(pt)}const L=new xt(new ch(4400,56),new Pe({color:14871542}));L.rotation.x=-Math.PI/2,L.position.y=-1.2,L.receiveShadow=!1,i.add(L);const U=new Se;i.add(U);function G(F,k,D,$,mt){const it=new Se,pt=[],_t=Math.hypot(D-F,$-k),$t=Math.max(2,Math.round(_t/12)),ee=[];for(let Ht=0;Ht<=$t;Ht++){const Qt=Ht/$t,oe=F+(D-F)*Qt,le=k+($-k)*Qt,ye=gt(oe,le);if(pt.push({geo:new Ot(.09,.11,2,5).translate(oe,ye+1,le),color:"#5b616b"}),pt.push({geo:new H(.26,.22,.26).translate(oe,ye+2.05,le),color:"#c97a52"}),Ht<$t){const on=F+(D-F)*((Ht+1)/$t),pn=k+($-k)*((Ht+1)/$t),Sn=gt(on,pn);ee.push(oe,ye+1.75,le,on,Sn+1.75,pn),ee.push(oe,ye+1.05,le,on,Sn+1.05,pn)}}const re=new xt(ve(pt),new Pe({vertexColors:!0}));re.castShadow=!0,it.add(re);const kt=new ue;kt.setAttribute("position",new ne(ee,3)),it.add(new lu(kt,new Ra({color:7174277,transparent:!0,opacity:.42})));const Kt=(F+D)/2,Jt=(k+$)/2,Xt=La(mt,{width:760,height:96,bg:"#3f4d5c",fg:"#f3f8ff",accent:"#e8783c",font:"bold 44px Georgia"}),se=new xt(new kn(13.5,1.7),new Ge({map:Xt,transparent:!0,side:je}));return se.position.set(Kt,gt(Kt,Jt)+3.4,Jt),se.rotation.y=Math.atan2(D-F,$-k)+Math.PI/2,it.add(se),U.add(it),it}const I=G(-250,he.startMinZ,he.startMaxX,he.startMinZ,"UPPER MOUNTAIN — RESEARCH TO OPEN"),V=G(-250,he.startMinZ,-250,98,"ALPINE RIDGE — RESEARCH TO OPEN"),Z=G(he.startMaxX,he.startMinZ,he.startMaxX,98,"ALPINE RIDGE — RESEARCH TO OPEN");function W(F,k){I.visible=!F,V.visible=!k,Z.visible=!k}const rt=[Gl({tiers:5,baseRadius:2.35,topRadius:.55,height:10.2,trunkH:2.4,snowAmount:.72,colors:["#24483a","#2b5442","#33614c","#3b6d56","#44785f"]}),Gl({tiers:4,baseRadius:2.75,topRadius:.75,height:9,trunkH:1.8,snowAmount:.92,colors:["#214436","#284f3e","#305a47","#386651"]}),Gl({tiers:4,baseRadius:1.35,topRadius:.36,height:5.6,trunkH:1.1,snowAmount:.68,colors:["#2f5d49","#386a53","#42765d","#4c8268"]}),Ku(!0),Ku(!1),g1()],Q=new Pe({vertexColors:!0,flatShading:!1}),j=[.36,.24,.1,.16,.08,.06],z=4600,st=[],ht=new Map,q=3.2,ut=(F,k)=>`${Math.floor(F/q)},${Math.floor(k/q)}`,bt=(F,k)=>.5+.3*Math.sin(F*.017+1.2)*Math.cos(k*.015-.7)+.18*Math.sin((F+k)*.032+.5)+.1*Math.cos(F*.051-k*.043);let Nt=0;for(;st.length<z&&Nt<38e4;){Nt++;const F=he.minX+14+t()*(he.maxX-he.minX-28),k=he.minZ+14+t()*(he.maxZ-he.minZ-34);if(k>88&&Math.abs(F)<205||k>184||Xc(F,k)>45)continue;const $=gt(F,k),mt=1-We(175,292,$)*.94,it=We(.3,.62,bt(F,k));if(t()>(.045+it*.955)*mt)continue;const pt=ut(F,k);let _t=!1;for(let Xt=-1;Xt<=1&&!_t;Xt++)for(let se=-1;se<=1&&!_t;se++){const Ht=ht.get(`${Math.floor(F/q)+Xt},${Math.floor(k/q)+se}`);if(Ht){for(const Qt of Ht)if(pi(F,k,Qt.x,Qt.z)<(Qt.variant===5?1.4:2.05)){_t=!0;break}}}if(_t)continue;const $t=t();let ee=0,re=0;for(let Xt=0;Xt<j.length;Xt++)if(re+=j[Xt],$t<=re){ee=Xt;break}ee===5&&t()>.55&&(ee=2),$>276&&(ee=t()<.6?5:2),ht.has(pt)||ht.set(pt,[]);const Kt=[[.84,1.68],[.78,1.5],[.78,1.42],[.9,1.6],[.85,1.42],[.72,1.42]][ee];let Jt=Kt[0]+t()*(Kt[1]-Kt[0]);$>276&&(Jt*=.68),ht.get(pt).push({x:F,z:k,variant:ee}),st.push({x:F,z:k,y:$-.14,scale:Jt,rot:t()*Math.PI*2,variant:ee,active:!0})}for(const[F,k,D,$]of[[-78,101,1.15,0],[78,96,1.05,1],[-36,148,1.1,0],[38,149,1,1],[15,153,.95,2],[-15,103,.95,1],[52,141,1.05,0],[-64,158,1.1,0],[68,162,1.05,1],[-118,148,1.15,0],[124,152,1.1,1],[-166,132,1.2,0],[172,138,1.15,1],[-54,92,1,3],[58,94,.95,3],[-140,112,1.05,4],[146,108,1,4],[-210,142,1.1,0],[214,128,1.1,1],[-224,168,1.05,0],[230,160,1,1]])st.push({x:F,z:k,y:gt(F,k)-.14,scale:D,rot:t()*Math.PI*2,variant:$,active:!0});const dt=[!0,!0,!1,!0,!1,!1],Ut=rt.map((F,k)=>{const D=st.filter(mt=>mt.variant===k).length+40,$=new is(F,Q,D);return $.castShadow=dt[k],$.receiveShadow=!1,$.frustumCulled=!1,$.instanceMatrix.setUsage(_a),i.add($),$}),jt=new qe,Wt=new Dt;function ce(){const F=new Array(Ut.length).fill(0);for(const k of st){if(!k.active)continue;const D=Ut[k.variant];if(!D)continue;const $=F[k.variant]++,mt=((k.x*13.7+k.z*7.3)%1+1)%1,it=.88+mt*.26,pt=.88+((k.x*5.3-k.z*9.1)%1+1)%1*.26;jt.position.set(k.x,k.y,k.z),jt.rotation.set(0,k.rot,0),jt.scale.set(k.scale*it,k.scale,k.scale*pt),jt.updateMatrix(),D.setMatrixAt($,jt.matrix);const _t=.86+mt*.14;Wt.setRGB(_t,Math.min(1,_t+.03),_t*.98),D.setColorAt($,Wt)}for(let k=0;k<Ut.length;k++)Ut[k].count=F[k],Ut[k].instanceMatrix.needsUpdate=!0,Ut[k].instanceColor&&(Ut[k].instanceColor.needsUpdate=!0)}ce();const de=x1(),we=new Pe({vertexColors:!0,flatShading:!0}),Ke=[];let en=0;for(;Ke.length<320&&en<18e3;){en++;const F=he.minX+20+t()*(he.maxX-he.minX-40),k=he.minZ+20+t()*(he.maxZ-he.minZ-40);if(k>92&&Math.abs(F)<215||k>184)continue;const D=Xc(F,k);if(D<14||D>50)continue;let $=.55+t()*1.75;D>26&&t()<.42&&($*=1.45),Ke.push({x:F,z:k,y:gt(F,k)-$*.35,scale:$,ry:t()*Math.PI*2,active:!0})}const nn=new is(de,we,Ke.length);nn.castShadow=!1,nn.receiveShadow=!1,nn.frustumCulled=!1,i.add(nn);function He(){let F=0;for(const k of Ke)k.active&&(jt.position.set(k.x,k.y,k.z),jt.rotation.set(0,k.ry,0),jt.scale.set(k.scale,k.scale*.85,k.scale),jt.updateMatrix(),nn.setMatrixAt(F++,jt.matrix));nn.count=F,nn.instanceMatrix.needsUpdate=!0}He();function jn(F,k,D,$,mt,it=6,pt=40,_t=.07){const $t=[],ee=[];for(let Jt=0;Jt<=it;Jt++){const Xt=Jt/it;for(let se=0;se<pt;se++){const Ht=se/pt*Math.PI*2,Qt=F+Math.cos(Ht)*D*Xt,oe=k+Math.sin(Ht)*$*Xt;$t.push(Qt,gt(Qt,oe)+_t,oe)}}for(let Jt=0;Jt<it;Jt++)for(let Xt=0;Xt<pt;Xt++){const se=Jt*pt+Xt,Ht=Jt*pt+(Xt+1)%pt,Qt=(Jt+1)*pt+Xt,oe=(Jt+1)*pt+(Xt+1)%pt;ee.push(se,Qt,Ht,Ht,Qt,oe)}const re=new ue;re.setAttribute("position",new ne($t,3)),re.setIndex(ee),re.computeVertexNormals();const kt=new Pe({color:mt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Kt=new xt(re,kt);return Kt.receiveShadow=!0,i.add(Kt),Kt}jn(0,140,150,44,14477040,10,64,.08),jn(-46,126,13,8,12181230,4,32,.12);{const D=[],$=[],mt=[],it=[];for(let le=0;le<=80;le++){const ye=-360+720*(le/80),on=199-5.2,pn=199+5.2;D.push(ye,gt(ye,on)+.1,on,ye,gt(ye,pn)+.1,pn);const Sn=199-5.2-1.8,Wi=199+5.2+1.8;if(mt.push(ye,gt(ye,Sn)+.18,Sn,ye,gt(ye,on)+.2,on),mt.push(ye,gt(ye,pn)+.2,pn,ye,gt(ye,Wi)+.18,Wi),le<80){const Hn=le*2,Pn=Hn+1,Un=Hn+2,ti=Hn+3;$.push(Hn,Un,Pn,Pn,Un,ti),it.push(Hn,Un,Pn,Pn,Un,ti)}}const ee=new ue;ee.setAttribute("position",new ne(D,3)),ee.setIndex($),ee.computeVertexNormals();const re=new xt(ee,new Pe({color:4015182}));re.receiveShadow=!0,i.add(re);const kt=new ue;kt.setAttribute("position",new ne(mt,3)),kt.setIndex(it),kt.computeVertexNormals();const Kt=new xt(kt,new Pe({color:15988989}));Kt.receiveShadow=!0,i.add(Kt);const Jt=[];for(let le=-354;le<360;le+=9){const ye=gt(le,199)+.14;Jt.push({geo:new H(3.4,.03,.18).translate(le,ye,199),color:"#ead9a8"})}for(let le=0;le<80;le++){const ye=-360+720*(le/80),on=-360+720*((le+1)/80),pn=(ye+on)/2,Sn=gt(pn,193.2)+.12;Jt.push({geo:new H(on-ye+.02,.08,3).translate(pn,Sn,193.2),color:"#b9c4d0"})}for(let le=-2;le<=2;le++){const ye=gt(le*1.3,199)+.145;Jt.push({geo:new H(.62,.03,5.2*1.75).translate(le*1.3,ye,199),color:"#e9eef5"})}const Xt=new xt(ve(Jt),new Pe({vertexColors:!0}));Xt.receiveShadow=!0,i.add(Xt);const se=Ju(11.5,2.75,3,"#c94b3a",{wheelR:.5});se.position.set(96,gt(96,199+1.8)+.1,199+1.8),se.rotation.y=Math.PI*.02,i.add(se);const Ht=new xt(new H(11.52,.55,2.77),new Pe({color:15786692}));Ht.position.set(96,gt(96,199+1.8)+.1+1.55,199+1.8),i.add(Ht);const Qt=[[-164,199-2.3,"#3f6f8f",4.3],[-108,199+2.2,"#b8483b",4.2],[-36,199-2.3,"#e2ddd2",4.4],[38,199+2.2,"#2f3d4f",4.2],[152,199-2.3,"#5a9e6f",4.3],[214,199+2.2,"#d9a25f",4.1]];for(const[le,ye,on,pn]of Qt){const Sn=Ju(pn,1.85,1.55,on);Sn.position.set(le,gt(le,ye)+.1,ye),Sn.rotation.y=ye>199?0:Math.PI,i.add(Sn)}const oe=v1();oe.position.set(64,gt(64,195.6)+.08,195.6),oe.rotation.y=.06,i.add(oe)}const sn=[];{const F=[];for(let D=-300;D<=300;D+=50){const mt=gt(D,191.2);F.push({geo:new Ot(.09,.14,4.4,6).translate(D,mt+2.2,191.2),color:"#3a4048"}),F.push({geo:new H(.9,.09,.09).translate(D+.4,mt+4.35,191.2),color:"#3a4048"}),F.push({geo:new H(.5,.42,.5).translate(D+.78,mt+4.12,191.2),color:"#ffe1a0"}),sn.push(D+.78,mt+4.1,191.2)}const k=new xt(ve(F),new Pe({vertexColors:!0}));k.castShadow=!0,i.add(k)}{const F=[],k=($,mt,it,pt)=>{const _t=Math.hypot(it-$,pt-mt),$t=Math.max(1,Math.round(_t/2.6)),ee=Math.atan2(it-$,pt-mt);for(let Xt=0;Xt<=$t;Xt++){const se=Xt/$t,Ht=$+(it-$)*se,Qt=mt+(pt-mt)*se,oe=gt(Ht,Qt);F.push({geo:new H(.18,1.25,.18).translate(Ht,oe+.62,Qt),color:"#6b4c36"})}const re=($+it)/2,kt=(mt+pt)/2,Kt=gt(re,kt);for(const Xt of[.52,.98]){const se=new H(.1,.13,_t);se.rotateY(ee),se.translate(re,Kt+Xt,kt),F.push({geo:se,color:"#7a583e"})}const Jt=new H(.12,.06,_t);Jt.rotateY(ee),Jt.translate(re,Kt+1.08,kt),F.push({geo:Jt,color:"#f6faff"})};k(-68,118,-68,132),k(-68,132,-60,132),k(-68,118,-60,118),k(58,121,68,121),k(68,121,68,134),k(-24,188,24,188);const D=new xt(ve(F),new Pe({vertexColors:!0}));D.castShadow=!0,i.add(D)}{const F=[],k=[],D=(it,pt,_t,$t,ee,re,kt)=>{const Kt=new De().makeTranslation(it,gt(it,pt),pt).multiply(new De().makeRotationY(_t)),Jt=(Ht,Qt)=>{Ht.applyMatrix4(Kt),F.push({geo:Ht,color:Qt})};Jt(new H($t+.5,1.3,ee+.5).translate(0,.65,0),"#8d8579"),Jt(new H($t,re,ee).translate(0,1.3+re/2,0),kt),Jt(Uo($t+1.7,2.3,ee+1.7).translate(0,1.3+re,0),"#f4f8fd"),Jt(new H(.8,2.4,.8).translate($t*.28,1.3+re+1.7,-ee*.18),"#7b746a"),Jt(new H(1,.22,1).translate($t*.28,1.3+re+2.95,-ee*.18),"#ffffff"),Jt(new H($t+.2,.22,ee+.2).translate(0,1.3+re*.62,0),"#5a3e2c");const Xt=1.3+re*.48,se=Math.max(2,Math.round($t/3.2));for(let Ht=0;Ht<se;Ht++){const Qt=-$t*.34+Ht/Math.max(1,se-1)*$t*.68;for(const oe of[ee/2+.05,-ee/2-.05]){const le=new H(1.05,1.15,.12).translate(Qt,Xt,oe);le.applyMatrix4(Kt),k.push(le)}}};D(-330,228,.25,10,8,5.4,"#7a563c"),D(-262,240,.1,8.5,7,4.6,"#8a6444"),D(-195,231,-.15,9,7.5,5,"#6f4e38"),D(-115,243,.05,8,6.5,4.4,"#82603f"),D(-32,233,-.1,9.5,7.5,5.2,"#75533b"),D(52,241,.12,8.5,7,4.6,"#88603f"),D(132,232,-.18,9.5,7.5,5,"#7a563c"),D(212,243,.08,8.5,7,4.5,"#8a6444"),D(288,232,-.22,10,8,5.6,"#6f4e38"),D(356,245,.15,8.5,7,4.6,"#82603f");const $=new xt(ve(F),new Pe({vertexColors:!0}));$.castShadow=!0,$.receiveShadow=!0,i.add($);const mt=new xt(Ti(k,!1),new Ge({color:16766089}));i.add(mt)}const vn=document.createElement("canvas");vn.width=640,vn.height=440;const Cn=new Ss(vn);Cn.colorSpace=gn,Cn.anisotropy=8;const dn={x:32,z:186.4};{const F=new Se;F.position.set(dn.x,gt(dn.x,dn.z),dn.z);const k=7.6,D=5.2,$=1.35,mt=[];for(const $t of[-k/2+.35,k/2-.35])mt.push({geo:new H(.32,$+D,.32).translate($t,($+D)/2,0),color:"#6b4c36"}),mt.push({geo:new H(.48,.22,.48).translate($t,$+D+.1,0),color:"#f8fbff"});mt.push({geo:new H(k,.26,.26).translate(0,$,0),color:"#7a583e"}),mt.push({geo:new H(k,.26,.26).translate(0,$+D,0),color:"#7a583e"}),mt.push({geo:new H(.26,D,.26).translate(-k/2+.13,$+D/2,0),color:"#7a583e"}),mt.push({geo:new H(.26,D,.26).translate(k/2-.13,$+D/2,0),color:"#7a583e"}),mt.push({geo:Uo(k+.6,.55,1).translate(0,$+D+.32,0),color:"#f8fbff"});const it=new xt(ve(mt),new Pe({vertexColors:!0}));it.castShadow=!0,F.add(it);const pt=new xt(new kn(k-.56,D-.5),new Ge({map:Cn}));pt.position.set(0,$+D/2,.155),F.add(pt);const _t=[];for(const $t of[-k/2+.35,k/2-.35])_t.push({geo:new H(.26,.3,.26).translate($t,$+D+.52,.42),color:"#ffe2a0"});F.add(new xt(ve(_t),new Ge({vertexColors:!0}))),i.add(F)}let X=null;function $n(){if(X)return X;const F=300,k=171,D=document.createElement("canvas");D.width=F,D.height=k;const $=D.getContext("2d"),mt=$.createImageData(F,k),it=mt.data,pt=he.minX,_t=he.maxX,$t=he.minZ,ee=220,re=new Float32Array(F*k);for(let kt=0;kt<k;kt++){const Kt=$t+kt/(k-1)*(ee-$t);for(let Jt=0;Jt<F;Jt++){const Xt=pt+Jt/(F-1)*(_t-pt);re[kt*F+Jt]=gt(Xt,Kt)}}for(let kt=0;kt<k;kt++)for(let Kt=0;Kt<F;Kt++){const Jt=kt*F+Kt,Xt=re[Jt],se=re[kt*F+Math.max(0,Kt-1)],Ht=re[kt*F+Math.min(F-1,Kt+1)],Qt=re[Math.max(0,kt-1)*F+Kt],oe=re[Math.min(k-1,kt+1)*F+Kt],le=(Ht-se)*.5,ye=(oe-Qt)*.5,on=Math.hypot(le,ye)*2.6,pn=_e(.5+(-le*.95-ye*.55)*1.5,0,1),Sn=.86+pn*.26,Wi=We(0,355,Xt);let Hn=(188+Wi*67)*Sn,Pn=(213+Wi*42)*Sn,Un=(237+Wi*18)*Sn;const ti=(1-We(105,185,Xt))*.34;ti>.01&&(Hn=Hn*(1-ti)+176*ti,Pn=Pn*(1-ti)+205*ti,Un=Un*(1-ti)+194*ti);const Li=We(.5,1.45,on)*.62;if(Li>.01){const sl=128+pn*42;Hn=Hn*(1-Li)+sl*Li,Pn=Pn*(1-Li)+(sl+10)*Li,Un=Un*(1-Li)+(sl+24)*Li}const Ih=Math.floor(Xt/25);(Ih!==Math.floor(se/25)||Ih!==Math.floor(Qt/25))&&(Hn*=.84,Pn*=.87,Un*=.92);const Pr=Jt*4;it[Pr]=_e(Hn,0,255),it[Pr+1]=_e(Pn,0,255),it[Pr+2]=_e(Un,0,255),it[Pr+3]=255}return $.putImageData(mt,0,0),X=D,D}function Ve(F=[],k=[]){const D=vn.getContext("2d"),$=vn.width,mt=vn.height;D.clearRect(0,0,$,mt),D.fillStyle="#f7f1e2",D.fillRect(0,0,$,mt),D.fillStyle="#2f5a4a",D.beginPath(),D.roundRect(14,10,$-28,46,11),D.fill(),D.fillStyle="#fff8ea",D.font="bold 26px Georgia",D.textAlign="left",D.textBaseline="middle",D.fillText("POWDER PEAK",30,34),D.font="bold 13px Georgia",D.fillStyle="#e6c690",D.textAlign="right",D.fillText("TRAIL MAP",$-30,35);const it=20,pt=66,_t=$-40,$t=342;D.save(),D.beginPath(),D.roundRect(it,pt,_t,$t,10),D.clip(),D.imageSmoothingEnabled=!0,D.drawImage($n(),it,pt,_t,$t);const ee=8,re=Ht=>it+ee+(Ht-he.minX)/(he.maxX-he.minX)*(_t-ee*2),kt=Ht=>pt+ee+(Ht-he.minZ)/(220-he.minZ)*($t-ee*2),Kt={green:"#2e8b57",blue:"#2f6fb5",red:"#c9472f",black:"#24262b"};for(const Ht of k){if(!Ht||!Ht.base||!Ht.top)continue;const Qt=re(Ht.base.x),oe=kt(Ht.base.z),le=re(Ht.top.x),ye=kt(Ht.top.z),on=Ht.type==="gondola"?"#2f5f7f":Ht.type==="express"?"#d9652c":Ht.type==="chair"?"#6d4c36":"#7d6a58";D.strokeStyle="rgba(255,255,255,0.85)",D.lineWidth=5.5,D.beginPath(),D.moveTo(Qt,oe),D.lineTo(le,ye),D.stroke(),D.strokeStyle=on,D.lineWidth=2.6,D.stroke();const pn=Math.hypot(le-Qt,ye-oe),Sn=-(ye-oe)/(pn||1),Wi=(le-Qt)/(pn||1),Hn=Math.max(2,Math.round(pn/18));D.strokeStyle=on,D.lineWidth=1.6;for(let Pn=1;Pn<Hn;Pn++){const Un=Pn/Hn,ti=Qt+(le-Qt)*Un,Li=oe+(ye-oe)*Un;D.beginPath(),D.moveTo(ti-Sn*3.2,Li-Wi*3.2),D.lineTo(ti+Sn*3.2,Li+Wi*3.2),D.stroke()}for(const[Pn,Un]of[[Qt,oe],[le,ye]])D.beginPath(),D.arc(Pn,Un,3.4,0,Math.PI*2),D.fillStyle="#fff8ea",D.fill(),D.lineWidth=1.8,D.strokeStyle=on,D.stroke()}const Jt=F.length<=14;for(const Ht of F){if(!Ht||!Ht.points||Ht.points.length<2)continue;const Qt=Kt[Ht.difficulty]||Kt.green;if(D.lineJoin="round",D.lineCap="round",D.beginPath(),Ht.points.forEach((oe,le)=>{const ye=re(oe.x),on=kt(oe.z);le===0?D.moveTo(ye,on):D.lineTo(ye,on)}),D.strokeStyle="rgba(255,255,255,0.94)",D.lineWidth=7.6,D.stroke(),D.strokeStyle=Qt,D.lineWidth=3.6,D.stroke(),Jt){const oe=Ht.points[Math.floor(Ht.points.length/2)],le=re(oe.x),ye=kt(oe.z);D.font="bold 10px Georgia",D.textAlign="center",D.lineWidth=2.6,D.strokeStyle="rgba(255,255,255,0.9)",D.strokeText(Ht.name,le,ye-6),D.fillStyle="#3a3128",D.fillText(Ht.name,le,ye-6)}}{const Ht=re(dn.x),Qt=kt(dn.z);D.beginPath(),D.arc(Ht,Qt,4.2,0,Math.PI*2),D.fillStyle="#e8783c",D.fill(),D.lineWidth=1.8,D.strokeStyle="#fff8ea",D.stroke()}D.restore(),D.lineWidth=2,D.strokeStyle="#b9a88c",D.beginPath(),D.roundRect(it,pt,_t,$t,10),D.stroke(),F.length===0&&k.length===0&&(D.fillStyle="rgba(47,90,74,0.82)",D.font="italic bold 15px Georgia",D.textAlign="center",D.fillText("Draw a run to chart your mountain",it+_t/2,pt+$t-18));const Xt=mt-16;D.font="bold 11px Georgia",D.textAlign="left";let se=26;for(const[Ht,Qt]of[["green","Green"],["blue","Blue"],["red","Red"],["black","Black"]])D.beginPath(),D.arc(se,Xt,4.6,0,Math.PI*2),D.fillStyle=Kt[Ht],D.fill(),D.fillStyle="#4a4034",D.fillText(Qt,se+9,Xt+1),se+=66;D.textAlign="right",D.fillStyle="#5f5140",D.fillText("● Lift   ━ Run",$-26,Xt+1),Cn.needsUpdate=!0}Ve([],[]);const ke=-4,Lt=119,an=gt(ke,Lt),ie=new Se;ie.position.set(ke,an,Lt);{const F=[];for(let D=0;D<8;D++){const $=D/8*Math.PI*2,mt=new Wo(.28,0);mt.rotateX(D),mt.rotateY(D*.7),mt.translate(Math.cos($)*.9,.16,Math.sin($)*.9),F.push({geo:mt,color:"#7b8088"})}for(let D=0;D<3;D++){const $=new Ot(.11,.13,1.25,6);$.rotateZ(Math.PI/2),$.rotateY(D/3*Math.PI),$.translate(0,.22,0),F.push({geo:$,color:"#5a3d2a"})}const k=new xt(ve(F),new Pe({vertexColors:!0}));k.castShadow=!0,ie.add(k)}const pe=new Ge({color:16747068,transparent:!0,opacity:.92}),P=new xt(new ji(.38,1.05,6),pe);P.position.y=.85,ie.add(P);const T=new xt(new ji(.2,.68,6),new Ge({color:16769162}));T.position.y=.68,ie.add(T);const K=new Fl(16753741,26,30,2);K.position.set(0,1.3,0),ie.add(K),i.add(ie);{const F=[],k=(mt,it,pt)=>{const _t=[{geo:new H(1.9,.14,.55).translate(0,.55,0),color:"#80593c"},{geo:new H(1.9,.5,.12).translate(0,.85,-.25),color:"#80593c"},{geo:new H(.14,.55,.5).translate(-.75,.28,0),color:"#80593c"},{geo:new H(.14,.55,.5).translate(.75,.28,0),color:"#80593c"},{geo:new H(1.92,.07,.58).translate(0,.64,.02),color:"#f8fbff"}],$t=ve(_t);$t.rotateY(pt),$t.translate(mt,gt(mt,it),it),F.push($t)};k(ke+3.1,Lt+1.4,-.75),k(ke-3.1,Lt-1.4,Math.PI-.75),k(-40,120,.4),k(40,143,Math.PI+.3);const D=Ti(F,!1);F.forEach(mt=>mt.dispose());const $=new xt(D,new Pe({vertexColors:!0}));$.castShadow=!0,i.add($)}const Mt=[[-48,110],[0,107],[48,110],[-48,146],[0,136],[48,146],[-24,166],[24,166]],ct=[];{const F=[],k=[];for(const[mt,it]of Mt){const pt=gt(mt,it);F.push({geo:new Ot(.09,.13,3.3,6).translate(mt,pt+1.65,it),color:"#3d3a38"}),k.push({geo:new H(.5,.58,.5).translate(mt,pt+3.55,it),color:"#ffdf9a"});const _t=new ji(.36,.3,4);_t.rotateY(Math.PI/4),_t.translate(mt,pt+3.98,it),F.push({geo:_t,color:"#3d3a38"}),sn.push(mt,pt+3.55,it),ct.push(new N(mt,pt+3.68,it))}const D=new xt(ve(F),new Pe({vertexColors:!0}));D.castShadow=!0,i.add(D);const $=new xt(ve(k),new Ge({vertexColors:!0}));i.add($)}{const F=new ue;F.setAttribute("position",new ne(sn,3));const k=new ks(F,new vs({map:o,color:16765578,size:3,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:Mo}));k.frustumCulled=!1,i.add(k)}const Tt=[[0,1],[1,2],[3,4],[4,5],[3,6],[5,7]],St=[],at=[];for(const[F,k]of Tt){const D=ct[F],$=ct[k],mt=D.clone().add($).multiplyScalar(.5);mt.y-=1.35;const it=new uh(D,mt,$),pt=it.getPoints(16);for(let _t=0;_t<pt.length-1;_t++)at.push(pt[_t].x,pt[_t].y,pt[_t].z,pt[_t+1].x,pt[_t+1].y,pt[_t+1].z);for(let _t=1;_t<10;_t++){const $t=it.getPoint(_t/10);St.push($t.x,$t.y-.12,$t.z)}}const ot=new ue;ot.setAttribute("position",new ne(at,3)),i.add(new lu(ot,new Ra({color:7034176,transparent:!0,opacity:.65})));const At=new xe(.14,6,5),O=new is(At,new Ge({color:16769956}),St.length/3);for(let F=0;F<St.length/3;F++)jt.position.set(St[F*3],St[F*3+1],St[F*3+2]),jt.rotation.set(0,0,0),jt.scale.setScalar(1),jt.updateMatrix(),O.setMatrixAt(F,jt.matrix);O.frustumCulled=!1,i.add(O);{const D=gt(0,145),$=[];for(const _t of[-2.9,2.9])$.push({geo:new H(.26,3.4,.26).translate(_t,1.7,0),color:"#6f4f37"});$.push({geo:new H(5.6,1.15,.16).translate(0,2.85,0),color:"#6b4a34"}),$.push({geo:new H(5.9,.16,.5).translate(0,3.48,0),color:"#f8fbff"});const mt=new xt(ve($),new Pe({vertexColors:!0}));mt.castShadow=!0,mt.position.set(0,D,145),i.add(mt);const it=La("POWDER PEAK",{width:640,height:128,bg:"#6b4a34",fg:"#fff3dd",accent:"#f0b45a",font:"bold 70px Georgia"}),pt=new xt(new kn(5.25,1.05),new Ge({map:it,transparent:!0}));pt.position.set(0,D+2.85,145+.1),i.add(pt)}function lt(F,k){const D=[];D.push({geo:new xe(.62,8,6).translate(0,.58,0),color:"#f8fbff"}),D.push({geo:new xe(.45,8,6).translate(0,1.3,0),color:"#f8fbff"}),D.push({geo:new xe(.32,8,6).translate(0,1.88,0),color:"#f8fbff"});for(const pt of[-.11,.11])D.push({geo:new xe(.045,5,3).translate(pt,1.96,.275),color:"#333946"});const $=new ji(.06,.32,6);$.rotateX(Math.PI/2),$.translate(0,1.88,.42),D.push({geo:$,color:"#ef8a3a"});for(const pt of[1.18,1.34,1.5])D.push({geo:new xe(.045,5,3).translate(0,pt,.43-Math.abs(pt-1.34)*.25),color:"#333946"});const mt=new qo(.27,.075,5,10);mt.rotateX(Math.PI/2),mt.translate(0,1.68,0),D.push({geo:mt,color:"#d9513f"});for(const pt of[-1,1]){const _t=new Ot(.035,.03,.95,5);_t.rotateZ(pt*1.05),_t.translate(pt*.58,1.55,0),D.push({geo:_t,color:"#5c4130"})}D.push({geo:new Ot(.36,.36,.06,10).translate(0,2.17,0),color:"#333946"}),D.push({geo:new Ot(.23,.25,.34,8).translate(0,2.35,0),color:"#333946"});const it=new xt(ve(D),new Pe({vertexColors:!0}));it.castShadow=!0,it.receiveShadow=!0,it.position.set(F,gt(F,k),k),it.rotation.y=Math.atan2(0-F,122-k),i.add(it)}lt(30,138),lt(-30,106);const nt=700,vt=new Float32Array(nt*3),wt=new Float32Array(nt),Et=new Float32Array(nt);for(let F=0;F<nt;F++)vt[F*3]=(t()*2-1)*55,vt[F*3+1]=t()*40-10,vt[F*3+2]=(t()*2-1)*55,wt[F]=1.4+t()*1.6,Et[F]=t()*Math.PI*2;const te=new ue;te.setAttribute("position",new Ye(vt,3));const ge=new vs({map:Ms(64),color:16777215,size:.22,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0}),yt=new ks(te,ge);yt.frustumCulled=!1,i.add(yt);const ae=new Dt("#2b67a1"),Me=new Dt("#d7e8f8"),zt=new Dt("#edf4fb"),Fe=new Dt("#36465a"),fn=new Dt("#8b9aac"),Pi=new Dt("#a9b6c4"),wr=new Dt(13229295),za=new Dt(10398908),el=new Dt(13229295),Sr=new Dt(10398908),Er=new Dt("#0a1432"),Vi=new Dt("#22365f"),ka=new Dt("#33466e"),Tr=new Dt("#101d39"),Ar=new Dt("#17274a"),Qs=new Dt("#b4d2ff"),Rr=new Dt("#7f9dd6");let ls=0,wn=0,Rs=0,ci=0,Ba=-1,Cr=-1;function nl(F){ls=Math.max(0,Math.min(1,F))}function il(F){Rs=Math.max(0,Math.min(1,F))}const js=new Fl(16756838,0,170,1.5);js.position.set(0,15,132),i.add(js);const A=new Fl(16761466,0,150,1.5);A.position.set(4,10,104),i.add(A);function B(F,k){n.uniforms.topColor.value.copy(ae).lerp(Er,k).lerp(Fe,F),n.uniforms.horizonColor.value.copy(Me).lerp(Vi,k).lerp(fn,F),n.uniforms.bottomColor.value.copy(zt).lerp(ka,k).lerp(Pi,F),i.background.copy(wr).lerp(Tr,k).lerp(za,F),i.fog.color.copy(el).lerp(Ar,k).lerp(Sr,F),i.fog.near=550-410*F-70*k,i.fog.far=3600-2350*F-520*k,w.intensity=2.35*(1-.75*F)*(1-.86*k),y.intensity=.88*(1-.2*F)*(1-.58*k)+.06*k,y.color.copy(Qs).lerp(Rr,k),E.intensity=.36*(1-.45*F)*(1-.4*k),r.visible=F<.6&&k<.5,c.material.opacity=.72*(1-F)*(1-k),ge.opacity=.55+.42*F,ge.size=.22+.2*F,p.visible=k>.02,f.opacity=k*(1-.75*F),g.visible=k>.02,b.visible=k>.02,m.opacity=k*(1-.6*F),v.opacity=.55*k*(1-.7*F),js.intensity=60*k,A.intensity=42*k}const tt=150,Y=new Float32Array(tt*3).fill(-9999),J=new Array(tt).fill(null).map(()=>({life:0,maxLife:1,vx:0,vy:0,vz:0})),Rt=new ue;Rt.setAttribute("position",new Ye(Y,3));const qt=new vs({map:Ms(64),color:15985634,size:1.5,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),Ct=new ks(Rt,qt);Ct.frustumCulled=!1,i.add(Ct);const Ft=[];let Zt=0;function me(F,k=2.4){const D={x:F.x,y:F.y,z:F.z,rate:k,accum:0};return Ft.push(D),D}function Re(F){const k=Ft.indexOf(F);k>=0&&Ft.splice(k,1)}me({x:ke,y:an+1.5,z:Lt},3.2);function Yt(F,k=4.6){if(!F||F.length<2)return;let D=!1;for(const mt of st)mt.active&&Vc(mt.x,mt.z,F)<k&&(mt.active=!1,D=!0);D&&ce();let $=!1;for(const mt of Ke)mt.active&&Vc(mt.x,mt.z,F)<k*.75&&(mt.active=!1,$=!0);$&&He()}function Ce(F,k,D=5.5){let $=!1;for(const it of st)it.active&&pi(it.x,it.z,F,k)<D&&(it.active=!1,$=!0);$&&ce();let mt=!1;for(const it of Ke)it.active&&pi(it.x,it.z,F,k)<D*.8&&(it.active=!1,mt=!0);mt&&He()}function rn(F,k,D){wn!==ls&&(wn+=(ls-wn)*Math.min(1,F*1.1),Math.abs(ls-wn)<.002&&(wn=ls)),ci!==Rs&&(ci+=(Rs-ci)*Math.min(1,F*1.4),Math.abs(Rs-ci)<.002&&(ci=Rs)),(Math.abs(wn-Ba)>.001||Math.abs(ci-Cr)>.001)&&(B(wn,ci),Ba=wn,Cr=ci),s.position.copy(k.position),L.position.x=k.position.x,L.position.z=k.position.z;const $=k.position;for(let it=0;it<nt;it++){const pt=it*3;vt[pt]+=(Math.sin(D*.6+Et[it])*.45+.3+wn*5.5)*F,vt[pt+1]-=wt[it]*(1+wn*.75)*F,vt[pt+2]+=(Math.cos(D*.4+Et[it])*.35+wn*1.6)*F,vt[pt+1]<$.y-16&&(vt[pt+1]=$.y+30),vt[pt]>$.x+56?vt[pt]-=112:vt[pt]<$.x-56&&(vt[pt]+=112),vt[pt+2]>$.z+56?vt[pt+2]-=112:vt[pt+2]<$.z-56&&(vt[pt+2]+=112)}te.attributes.position.needsUpdate=!0;for(const it of Ft)for(it.accum+=F*it.rate;it.accum>=1;){it.accum-=1;let pt=-1;for(let $t=0;$t<8;$t++){const ee=(Zt+$t)%tt;if(J[ee].life<=0){pt=ee;break}}pt===-1&&(pt=Zt),Zt=(pt+1)%tt;const _t=J[pt];_t.life=_t.maxLife=2.1+t()*1.4,_t.vx=.25+(t()-.5)*.35,_t.vy=.85+t()*.55,_t.vz=.08+(t()-.5)*.3,Y[pt*3]=it.x+(t()-.5)*.35,Y[pt*3+1]=it.y,Y[pt*3+2]=it.z+(t()-.5)*.35}for(let it=0;it<tt;it++){const pt=J[it];pt.life>0&&(pt.life-=F,pt.life<=0?Y[it*3+1]=-9999:(Y[it*3]+=pt.vx*F,Y[it*3+1]+=pt.vy*F,Y[it*3+2]+=pt.vz*F))}Rt.attributes.position.needsUpdate=!0;const mt=1+Math.sin(D*11)*.12+Math.sin(D*17.3)*.07;P.scale.set(1+Math.sin(D*9)*.08,mt,1+Math.cos(D*8)*.08),T.scale.set(1,1+Math.sin(D*13+1)*.1,1),K.intensity=24+Math.sin(D*12)*5}return{update:rn,pruneNearPath:Yt,pruneAt:Ce,addSmokeEmitter:me,removeSmokeEmitter:Re,setExpansion:W,setStorm:nl,setNight:il,getStorm:()=>wn,getNight:()=>ci,updateTrailMap:Ve,trailBoardPos:dn,liftLineXZ:[],treeCount:()=>st.filter(F=>F.active).length,sunLight:w,hemiLight:y}}const M1=["Sunrise Run","Pine Plunge","Powder Alley","Cedar Chute","Aurora Bowl","Fox Glade","Summit Sweep","Birch Bend","Starlight Run","Moose Meadow","Echo Edge","Frostline","Cocoa Cruise","Lynx Lane","Snowdrift","Golden Glade","Huckleberry Hill","Raven Ridge","Woolly Way","Twilight Traverse","Icicle Alley","Bear Cub Bowl","Marmot Mile","Northern Lights","Cloudberry Run","Granite Gully","Alpine Arches","Bluebird Boulevard","Whiteout Way","Timberline Trail"],ki=8.4,ys=.17,Hs=34,Fo=36,vo=3;let y1=1;function b1(i,t){const e=[],n=i[0],s=i.map(h=>new N(h.x,0,h.z)),a=new Io(s,!1,"centripetal",.5),r=Math.max(1,a.getLength()),o=Math.max(2,Math.ceil(r/t));let c=0,l={x:n.x,z:n.z};for(let h=0;h<=o;h++){const u=h/o,d=a.getPoint(u),f=h===0?n.x:h===o?i[i.length-1].x:d.x,p=h===0?n.z:h===o?i[i.length-1].z:d.z,x=gt(f,p);h>0&&(c+=Math.hypot(f-l.x,p-l.z)),e.push({x:f,z:p,y:x,dist:c}),l={x:f,z:p}}for(let h=0;h<e.length;h++){const u=e[Math.max(0,h-1)],d=e[Math.min(e.length-1,h+1)];let f=d.x-u.x,p=d.z-u.z;const x=Math.hypot(f,p)||1;f/=x,p/=x,e[h].tx=f,e[h].tz=p}return{samples:e,total:c}}function w1(i){const t=i.length;if(t<5)return 1/0;let e=1/0;for(let n=2;n<t-2;n++){const s=i[n-2],a=i[n+2],r=Math.abs(Math.atan2(s.tx*a.tz-s.tz*a.tx,s.tx*a.tx+s.tz*a.tz)),o=a.dist-s.dist;if(o>.01&&r>1e-4){const c=o/r;c<e&&(e=c)}}return e}function pf(i,t=1.7){let e=[];for(const n of i){const s=e[e.length-1];(!s||Math.hypot(n.x-s.x,n.z-s.z)>.6)&&e.push({x:n.x,z:n.z})}return e.length<2&&(e=i.map(n=>({x:n.x,z:n.z}))),b1(e,t)}function Qu(i,t,e,n){let s=null,a=1/0;for(const r of e||[]){if(!r.open)continue;const o=r[n],c=Math.hypot(o.x-i,o.z-t);c<a&&(a=c,s=r)}return{lift:s,dist:a}}function Js(i,t=[],e=null,n=[]){if(!i||i.length<2)return{valid:!1,reason:"Click at least two points on the mountain."};const s=e?.minZ??he.startMinZ,a=e?.maxX??he.startMaxX;for(const w of i)if(Math.abs(w.x)>a-6||w.z<s+5||w.z>190)return{valid:!1,reason:"Keep the run inside the open mountain area."};const r=i[0],o=i[i.length-1],{samples:c,total:l}=pf(i);if(c.length<2)return{valid:!1,reason:"Run is too short."};let h=0,u=0;for(let w=1;w<c.length;w++){const E=c[w-1],_=c[w],M=_.dist-E.dist;if(M<=.001)continue;const R=E.y-_.y;R<-.2&&(u+=Math.abs(R));const C=Math.atan2(R,M)*180/Math.PI;C>h&&(h=C)}const d=Math.max(0,c[0].y-c[c.length-1].y),f=Math.atan2(d,l)*180/Math.PI,p=d1({avgDeg:f,maxDeg:h}),x=Math.round((l*5+300)/10)*10;let m=!0,g="";(!t||t.length===0)&&(m=!1,g="Build a ski lift first — runs must start near a lift top and finish at a lift base.");let v=null,b=null;if(m){const w=Qu(r.x,r.z,t,"top"),E=Qu(o.x,o.z,t,"base");!w.lift||w.dist>Hs?(m=!1,g=`Start the run within ${Hs} m of a lift top station.`):!E.lift||E.dist>Fo?(m=!1,g=`Finish the run within ${Fo} m of a lift base station.`):(v=w.lift,b=E.lift)}let y=null;if(m&&n&&n.length){t:for(const w of n){const E=(w.def?.radius??4.5)+ki+.8;for(let _=0;_<c.length;_+=2){const M=c[_];if(Math.hypot(M.x-w.x,M.z-w.z)<E){y=w;break t}}}y&&(m=!1,g=`${y.def?.name||"A building"} is in the way — route the run around it.`)}if(m&&l<60)m=!1,g="Runs need to be at least 60 m long.";else if(m&&d<15)m=!1,g="The run needs a real drop — head downhill.";else if(m&&u>24)m=!1,g="Too much uphill — runs should flow downhill.";else if(m&&w1(c)<1.2)m=!1,g="A corner is too sharp to fit a wide run — smooth the turn or add a point.";else if(m){for(let w=1;w<i.length;w++)if(Math.hypot(i[w].x-i[w-1].x,i[w].z-i[w-1].z)>230){m=!1,g="A run segment is too long — add a point in between.";break}if(m)t:for(let E=0;E<c.length;E+=3)for(let _=E+28;_<c.length;_+=3){const M=c[E],R=c[_];if(Math.hypot(M.x-R.x,M.z-R.z)<15){m=!1,g="This wide run folds back onto itself — make wider, sweeping turns.";break t}}}return{valid:m,reason:g,length:l,drop:d,avgDeg:f,maxDeg:h,difficulty:p,cost:x,samples:c,halfWidth:ki,startLiftId:v?.id??null,endLiftId:b?.id??null}}function mf(i,t,e){let n=1/0;if(i?.samples?.length){const s=i.samples;for(let a=0;a<s.length;a+=2){const r=s[a],o=r.x-t,c=r.z-e,l=o*o+c*c;l<n&&(n=l)}return Math.sqrt(n)}if(i?.points?.length>=2)for(let s=0;s<i.points.length-1;s++){const a=i.points[s],r=i.points[s+1],o=r.x-a.x,c=r.z-a.z,l=o*o+c*c||1,h=_e(((t-a.x)*o+(e-a.z)*c)/l,0,1),u=Math.hypot(t-(a.x+o*h),e-(a.z+c*h));u<n&&(n=u)}return n}function lr(i,t,e=0){const n=i.samples,s=_e(t,0,i.length);let a=0,r=n.length-1;for(;a<r-1;){const v=a+r>>1;n[v].dist<=s?a=v:r=v}const o=n[a],c=n[Math.min(n.length-1,a+1)],l=c.dist-o.dist||1,h=_e((s-o.dist)/l,0,1);let u=o.tx+(c.tx-o.tx)*h,d=o.tz+(c.tz-o.tz)*h;const f=Math.hypot(u,d)||1;u/=f,d/=f;const p=o.x+(c.x-o.x)*h,x=o.z+(c.z-o.z)*h,m=p+d*e,g=x-u*e;return{x:m,y:gt(m,g),z:g,tx:u,tz:d}}function cr(i,t){const e=i?.samples;if(!e||e.length===0)return{left:i?.halfWidth??ki,right:i?.halfWidth??ki};const n=e.length,s=i.halfWidth??ki;if(!i.edgeLeft||!i.edgeRight)return{left:s,right:s};const a=_e(t,0,i.length??e[n-1].dist);let r=0,o=n-1;for(;r<o-1;){const f=r+o>>1;e[f].dist<=a?r=f:o=f}const c=Math.min(n-1,r+1),l=e[r],u=e[c].dist-l.dist||1,d=_e((a-l.dist)/u,0,1);return{left:i.edgeLeft[r]+(i.edgeLeft[c]-i.edgeLeft[r])*d,right:i.edgeRight[r]+(i.edgeRight[c]-i.edgeRight[r])*d}}function S1(i){const t=[],e=i.length;if(!i.samples||i.samples.length<2||e<30)return t;const n=_e(Math.round(e/30),2,14),s=Math.max(14,Math.min(34,e*.16)),a=e-Math.max(16,Math.min(34,e*.14)),o=Math.max(1,a-s)/Math.max(1,n-1);for(let c=0;c<n;c++){const l=s+o*c,h=cr(i,l),u=Math.max(.4,h.left-.65),d=Math.max(.4,h.right-.65),f=c%2===0?1:-1,p=f>0?u:d,x=f>0?d:u,m=_e(p*.55,.75,2.25),g=Math.max(0,p-m),v=Math.max(0,x-m),b=f*Math.min(3.2,(i.halfWidth??ki)*.38),y=f>0?_e(b,-v,g):_e(b,-g,v),w=lr(i,l,y);t.push({index:c+1,dist:l,x:w.x,y:w.y,z:w.z,tx:w.tx,tz:w.tz,nx:w.tz,nz:-w.tx,center:y,half:m,side:f,color:c%2===0?"#d9483f":"#3b73c9"})}return t}function E1(i,t,e,n=-1,s=28){const a=i.samples,r=a.length;if(r===0)return null;let o=0,c=r-1;n>=0&&(o=Math.max(0,n-s),c=Math.min(r-1,n+s));let l=o,h=1/0;for(let f=o;f<=c;f++){const p=a[f],x=(p.x-t)*(p.x-t)+(p.z-e)*(p.z-e);x<h&&(h=x,l=f)}if(n>=0&&(l===o&&o>0||l===c&&c<r-1))for(let f=0;f<r;f++){const p=a[f],x=(p.x-t)*(p.x-t)+(p.z-e)*(p.z-e);x<h&&(h=x,l=f)}const u=a[l],d=(t-u.x)*u.tz+(e-u.z)*-u.tx;return{index:l,sample:u,lateral:d,dist:u.dist,tx:u.tx,tz:u.tz}}function Jn(i,t,e,n=0){const s=i.length,a=new Float32Array(s);for(let c=0;c<s;c++){const l=i[Math.max(0,c-1)],h=i[Math.min(s-1,c+1)],u=h.dist-l.dist;if(u>.01){let d=Math.atan2(h.tx,h.tz)-Math.atan2(l.tx,l.tz);for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;a[c]=d/u}}const r=new Array(s);for(let c=0;c<s;c++){const l=i[c],h=l.tz*e,u=-l.tx*e;let d=h,f=u;if(c>0&&c<s-1){const g=i[c-1],v=i[c+1],b=g.tz*e,y=-g.tx*e,w=v.tz*e,E=-v.tx*e;let _=b+w,M=y+E;const R=Math.hypot(_,M);if(R>.001){_/=R,M/=R;const C=Math.max(.55,_*h+M*u),L=Math.min(1.35,1/C);d=_*L,f=M*L}}const p=1+Math.sin(l.dist*.045+l.x*.021+l.z*.017)*.055+Math.sin(l.dist*.11-l.x*.034)*.028;let x=(t+n)*p,m=0;for(let g=Math.max(0,c-3);g<=Math.min(s-1,c+3);g++){const v=e*a[g];v>m&&(m=v)}if(m>1e-4){const g=.78/m;x>g&&(x=Math.max(.05,g))}r[c]={x:l.x+d*x,z:l.z+f*x,dist:l.dist,tx:l.tx,tz:l.tz}}for(let c=0;c<2&&s>2;c++){const l=r.map(h=>({x:h.x,z:h.z}));for(let h=1;h<s-1;h++)r[h].x=l[h].x*.55+(l[h-1].x+l[h+1].x)*.225,r[h].z=l[h].z*.55+(l[h-1].z+l[h+1].z)*.225}let o=0;r[0].od=0;for(let c=1;c<s;c++)o+=Math.hypot(r[c].x-r[c-1].x,r[c].z-r[c-1].z),r[c].od=o;return r.total=o,r}function xh(i,t){const e=i.length;if(e===0)return null;if(t<=i[0].dist)return i[0];if(t>=i[e-1].dist)return i[e-1];let n=0,s=e-1;for(;n<s-1;){const l=n+s>>1;i[l].dist<=t?n=l:s=l}const a=i[n],r=i[s],o=r.dist-a.dist||1,c=_e((t-a.dist)/o,0,1);return{x:a.x+(r.x-a.x)*c,z:a.z+(r.z-a.z)*c,tx:a.tx+(r.tx-a.tx)*c,tz:a.tz+(r.tz-a.tz)*c}}function ju(i,t,e){const n=i.length,s=Jn(i,t,1),a=Jn(i,t,-1),r=5,o=new Float32Array(n*r*3),c=new Float32Array(n*r*2),l=new Float32Array(n*r*3),h=[],u=[0,.25,.5,.75,1],d=[1,1,1],f=[.965,.985,1],x=[d,f,[.925,.955,.99],f,d];for(let g=0;g<n;g++){const v=i[g],b=s[g],y=a[g],w=[[b.x,b.z],[v.x+(b.x-v.x)*.5,v.z+(b.z-v.z)*.5],[v.x,v.z],[v.x+(y.x-v.x)*.5,v.z+(y.z-v.z)*.5],[y.x,y.z]],E=v.dist/5.5,_=1+Math.sin(v.dist*.33+v.x*.07)*.018;for(let M=0;M<r;M++){const R=w[M],C=(g*r+M)*3;o[C]=R[0],o[C+1]=gt(R[0],R[1])+e,o[C+2]=R[1];const L=(g*r+M)*2;c[L]=u[M]*1.5,c[L+1]=E;const U=(g*r+M)*3;l[U]=x[M][0]*_,l[U+1]=x[M][1]*_,l[U+2]=x[M][2]*_}}for(let g=0;g<n-1;g++){const v=g*r,b=(g+1)*r;for(let y=0;y<r-1;y++){const w=v+y,E=v+y+1,_=b+y,M=b+y+1;h.push(w,_,E,E,_,M)}}const m=new ue;return m.setAttribute("position",new Ye(o,3)),m.setAttribute("uv",new Ye(c,2)),m.setAttribute("color",new Ye(l,3)),m.setIndex(h),m.computeVertexNormals(),m}function T1(i,t,e=1.35,n=.08,s=.34){const a=[],r=[];for(const c of[-1,1]){const l=a.length/3,h=Jn(i,t-.05,c),u=Jn(i,t+e,c);for(let d=0;d<i.length;d++){const f=h[d],p=u[d];a.push(f.x,gt(f.x,f.z)+n,f.z,p.x,gt(p.x,p.z)+s,p.z)}for(let d=0;d<i.length-1;d++){const f=l+d*2,p=f+1,x=f+2,m=f+3;c>0?r.push(f,x,p,p,x,m):r.push(f,p,x,p,m,x)}}const o=new ue;return o.setAttribute("position",new ne(a,3)),o.setIndex(r),o.computeVertexNormals(),o}function A1(i,t,e=.42,n=.105){const s=[],a=[];for(const o of[-1,1]){const c=s.length/3,l=Jn(i,t-e,o),h=Jn(i,t+.04,o);for(let u=0;u<i.length;u++){const d=l[u],f=h[u];s.push(d.x,gt(d.x,d.z)+n,d.z,f.x,gt(f.x,f.z)+n,f.z)}for(let u=0;u<i.length-1;u++){const d=c+u*2,f=d+1,p=d+2,x=d+3;o>0?a.push(d,p,f,f,p,x):a.push(d,f,p,f,x,p)}}const r=new ue;return r.setAttribute("position",new ne(s,3)),r.setIndex(a),r.computeVertexNormals(),r}function R1(i,t){const e=[];for(const s of[-1,1]){const a=Jn(i.samples,t,s,.32);for(let r=8;r<i.length-4;r+=24){const o=xh(a,r),c=gt(o.x,o.z);e.push({geo:new Ot(.045,.06,1.45,5).translate(o.x,c+.72,o.z),color:"#5a4030"}),e.push({geo:new Ot(.085,.085,.2,6).translate(o.x,c+1.32,o.z),color:"#e8783c"})}}return e.length===0?null:ve(e)}let Hl=null;function C1(){if(Hl)return Hl;const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#f3f8fe",t.fillRect(0,0,128,128);for(let a=0;a<128;a+=3)t.fillStyle="rgba(164, 192, 222, 0.20)",t.fillRect(a,0,1.1,128),t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(a+1.4,0,1.2,128);let e=90210;const n=()=>(e=e*16807%2147483647,e/2147483647);for(let a=0;a<26;a++){const r=n()*128,o=1+n()*2.2;t.fillStyle=n()>.5?"rgba(255,255,255,0.20)":"rgba(178,203,230,0.12)",t.fillRect(r,0,o,128)}for(let a=0;a<260;a++)t.fillStyle=n()>.5?"rgba(255,255,255,0.65)":"rgba(190,208,228,0.25)",t.fillRect(n()*128,n()*128,1,1);const s=new Ss(i);return s.wrapS=ss,s.wrapT=ss,s.colorSpace=gn,s.anisotropy=4,Hl=s,s}function P1(i){const n=document.createElement("canvas");n.width=768,n.height=112;const s=n.getContext("2d"),a=ms[i.difficulty]||ms.green;s.fillStyle="#5a4332",s.beginPath(),s.roundRect(0,0,768,112,18),s.fill(),s.strokeStyle=a.css,s.lineWidth=7,s.stroke(),s.beginPath(),s.arc(62,112/2,30,0,Math.PI*2),s.fillStyle=a.css,s.fill(),s.lineWidth=4,s.strokeStyle="#fff7ea",s.stroke();const r={green:"●",blue:"■",red:"▲",black:"◆"}[i.difficulty]||"●";s.fillStyle="#fff7ea",s.font="bold 32px Georgia",s.textAlign="center",s.textBaseline="middle",s.fillText(r,62,112/2+2),s.textAlign="left",s.fillStyle="#fff7ea",s.font="bold 46px Georgia",s.fillText(i.name,110,42,628),s.fillStyle="#f0d9b5",s.font="bold 22px Georgia";const o=Math.round(i.length||0);s.fillText(`${a.label} run · ${o} m`,112,82);const c=new Ss(n);return c.colorSpace=gn,c.anisotropy=4,c}function td(i,t,e,n,s=1.15,a=72){const r=new Se,o=[i,gt(i,t)+.24,t],c=[];for(let g=0;g<=a;g++){const v=g/a*Math.PI*2,b=i+Math.cos(v)*e,y=t+Math.sin(v)*e;o.push(b,gt(b,y)+.24,y),g<a&&c.push(0,g+1,g+2)}const l=new ue;l.setAttribute("position",new ne(o,3)),l.setIndex(c);const h=new Ge({color:n,transparent:!0,opacity:.12,side:je,depthWrite:!1}),u=new xt(l,h);u.renderOrder=2,r.add(u);const d=[],f=[];for(let g=0;g<=a;g++){const v=g/a*Math.PI*2,b=Math.cos(v),y=Math.sin(v),w=i+b*(e-s/2),E=t+y*(e-s/2),_=i+b*(e+s/2),M=t+y*(e+s/2);if(d.push(w,gt(w,E)+.3,E,_,gt(_,M)+.3,M),g<a){const R=g*2,C=R+1,L=R+2,U=R+3;f.push(R,L,C,C,L,U)}}const p=new ue;p.setAttribute("position",new ne(d,3)),p.setIndex(f);const x=new Ge({color:n,transparent:!0,opacity:.92,side:je,depthWrite:!1}),m=new xt(p,x);return m.renderOrder=3,r.add(m),r}function ed(i,t,e){const n=La(i,{width:512,height:96,bg:t,fg:"#fff7ea",accent:e,font:"bold 42px Georgia"}),s=new zc(new Co({map:n,transparent:!0,depthWrite:!1,depthTest:!0}));return s.scale.set(11.5,2.15,1),s}let Vl=null;function L1(){if(Vl)return Vl;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(58, 66, 78, 0.7)",t.lineWidth=.95,t.beginPath();for(let n=-64;n<=128;n+=8)t.moveTo(n,0),t.lineTo(n+64,64),t.moveTo(n+64,0),t.lineTo(n,64);t.stroke(),t.strokeStyle="rgba(232, 120, 60, 0.22)",t.lineWidth=1,t.strokeRect(0,0,64,64);const e=new Ss(i);return e.wrapS=ss,e.wrapT=ss,e.colorSpace=gn,e.anisotropy=4,Vl=e,e}function I1(i,t,e=1.9){const n=[],s=[],a=[];for(const o of[-1,1]){const c=Jn(i,t,o,.12),l=n.length/3;for(let h=0;h<c.length;h++){const u=c[h],d=gt(u.x,u.z);n.push(u.x,d+.04,u.z,u.x,d+e,u.z);const f=u.od/2.2;s.push(f,0,f,1.45)}for(let h=0;h<c.length-1;h++){const u=l+h*2,d=u+1,f=u+2,p=u+3;o>0?a.push(u,f,d,d,f,p):a.push(u,d,f,d,p,f)}}const r=new ue;return r.setAttribute("position",new ne(n,3)),r.setAttribute("uv",new ne(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function D1(i,t,e=1.9){const n=[],s=[];for(const o of[-1,1]){const c=Jn(i,t,o,.14),l=n.length/3;for(let h=0;h<c.length;h++){const u=c[h],d=gt(u.x,u.z);n.push(u.x,d+e-.14,u.z,u.x,d+e+.04,u.z)}for(let h=0;h<c.length-1;h++){const u=l+h*2,d=u+1,f=u+2,p=u+3;o>0?s.push(u,f,d,d,f,p):s.push(u,d,f,d,p,f)}}const r=new ue;return r.setAttribute("position",new ne(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function N1(i,t){const e=[];for(const a of[-1,1]){const r=Jn(i.samples,t,a,.12);for(let o=0;o<=i.length;o+=10.5){const c=xh(r,Math.min(o,i.length)),l=gt(c.x,c.z);e.push({geo:new Ot(.045,.06,1.95+.2,5).translate(c.x,l+(1.95+.2)/2,c.z),color:"#5b616b"}),e.push({geo:new Ot(.075,.075,.18,6).translate(c.x,l+1.95+.09,c.z),color:"#e8783c"})}}return e.length===0?null:ve(e)}function U1(i,t){const e=[];let s=1;const a={1:Jn(i.samples,t,1,.9),"-1":Jn(i.samples,t,-1,.9)};for(let r=22;r<i.length-14;r+=34){const o=xh(a[String(s)],r),c=gt(o.x,o.z),l=new Ot(.05,.06,1.7,5).translate(o.x,c+.85,o.z);e.push({geo:l,color:"#5a4030"});const h=new H(.62,.4,.05);h.rotateY(Math.atan2(o.tx,o.tz)),h.translate(o.x+.32*o.tz*s,c+1.45,o.z-.32*o.tx*s),e.push({geo:h,color:s>0?"#f2c078":"#f6ead7"}),s*=-1}return e.length===0?null:ve(e)}class F1{constructor(t,e){this.scene=t,this.world=e,this.runs=[],this.group=new Se,t.add(this.group),this.previewGroup=new Se,this.previewGroup.visible=!1,t.add(this.previewGroup),this.zoneGroup=new Se,this.zoneGroup.visible=!1,t.add(this.zoneGroup),this.previewLineMat=new Ra({color:16777215,transparent:!0,opacity:.95}),this.previewLine=new Ho(new ue,this.previewLineMat),this.previewLine.frustumCulled=!1,this.previewGroup.add(this.previewLine),this.previewRibbonMat=new Ge({color:16777215,transparent:!0,opacity:.28,side:je,depthWrite:!1}),this.previewRibbon=new xt(new ue,this.previewRibbonMat),this.previewRibbon.frustumCulled=!1,this.previewGroup.add(this.previewRibbon),this.previewDots=new is(new xe(.55,8,6),new Ge({color:16777215}),80),this.previewDots.frustumCulled=!1,this.previewDots.count=0,this.previewGroup.add(this.previewDots),this.rideRunId=null,this.rideNetsLowered=!1,this.night=0,this._nightTarget=0,this._lanternSig="",this.lanternGlow=null,this.lanternPosts=null}setNight(t){this._nightTarget=Math.max(0,Math.min(1,t))}buildLanterns(){this.lanternGlow&&(this.group.remove(this.lanternGlow),this.lanternGlow.geometry.dispose(),this.lanternGlow.material.dispose(),this.lanternGlow=null),this.lanternPosts&&(this.group.remove(this.lanternPosts),this.lanternPosts.geometry.dispose(),this.lanternPosts.material.dispose(),this.lanternPosts=null);const t=[],e=[];for(const o of this.runs){if(!o.open)continue;const c=36;let l=18,h=1;for(const u of o.samples){if(u.dist<l)continue;l+=c;const d=cr(o,u.dist),f=Math.min(d.left,d.right),p=h*Math.max(1.6,f-1.5);h=-h;const x=lr(o,u.dist,p),m=gt(x.x,x.z);e.push({geo:new Ot(.055,.085,2.5,5).translate(x.x,m+1.25,x.z),color:"#3a3f47"}),e.push({geo:new H(.32,.09,.32).translate(x.x,m+2.53,x.z),color:"#2f343b"}),t.push(x.x,m+2.38,x.z),t.push(x.x,m+.18,x.z)}}if(t.length===0)return;const n=new ue;n.setAttribute("position",new ne(t,3));const s=new vs({map:Ms(64),color:16766089,size:3.4,transparent:!0,opacity:0,depthWrite:!1,blending:Mo,sizeAttenuation:!0}),a=new ks(n,s);a.frustumCulled=!1,a.visible=!1,this.group.add(a),this.lanternGlow=a;const r=new xt(ve(e),new Pe({vertexColors:!0}));r.frustumCulled=!1,this.group.add(r),this.lanternPosts=r}setRideMode(t,e=null){this.rideRunId=t?e:null,this.rideNetsLowered=!1;for(const n of this.runs)n.nets&&(n.netTargetY=t&&n.id===e?0:-3.2)}toggleRideNets(){if(!this.rideRunId)return!1;const t=this.runs.find(e=>e.id===this.rideRunId);return!t||!t.nets?!1:(this.rideNetsLowered=!this.rideNetsLowered,t.netTargetY=this.rideNetsLowered?-3.2:0,this.rideNetsLowered)}update(t){for(const n of this.runs){const s=n.nets;if(!s)continue;const a=n.netTargetY??-3.2,r=ui(s.position.y,a,12,t);s.position.y=Math.abs(r-a)<.01?a:r,s.visible=r>-3.15||a>-3.15}if(this.night!==this._nightTarget){const n=ui(this.night,this._nightTarget,2.2,t);this.night=Math.abs(n-this._nightTarget)<.004?this._nightTarget:n}const e=this.runs.map(n=>`${n.id}:${n.open?1:0}:${Math.round(n.length)}`).join("|");e!==this._lanternSig&&(this._lanternSig=e,this.buildLanterns()),this.lanternGlow&&(this.lanternGlow.visible=this.night>.02,this.lanternGlow.material.opacity=.95*this.night)}suggestName(){const t=new Set(this.runs.map(e=>e.name));for(const e of M1)if(!t.has(e))return e;return`Powder Run ${this.runs.length+1}`}createRun(t,e={}){const n=e.stats||Js(t,e.lifts||[],e.bounds||null,e.buildings||[]);if(!n.valid)return{ok:!1,reason:n.reason};const s={id:y1++,name:e.name||this.suggestName(),points:t.map(a=>({x:a.x,z:a.z})),samples:n.samples,length:n.length,drop:n.drop,avgDeg:n.avgDeg,maxDeg:n.maxDeg,difficulty:n.difficulty,cost:e.free?0:n.cost,open:e.open!==!1,starter:!!e.starter,halfWidth:ki,startLiftId:e.startLiftId??n.startLiftId??null,endLiftId:e.endLiftId??n.endLiftId??null,slalom:!!e.slalom,slalomGates:[],slalomGroup:null};return this.buildRunMesh(s),this.runs.push(s),this.world.pruneNearPath(s.samples,(s.halfWidth??ki)+2.6),{ok:!0,run:s}}buildRunMesh(t){const e=new Se;e.name=`run-${t.id}`;const n=t.halfWidth,s=ju(t.samples,n,ys-.01),a=new Pe({color:16777215,map:C1(),vertexColors:!0,side:je,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new xt(s,a);r.receiveShadow=!0,e.add(r),t.surface=r;const o=T1(t.samples,n),c=new Pe({color:15923455,side:je,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new xt(o,c);l.receiveShadow=!0,e.add(l),t.berms=l;const h=A1(t.samples,n),u=new Pe({color:13885162,side:je,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),d=new xt(h,u);d.receiveShadow=!0,e.add(d),t.edges=d;const f=Jn(t.samples,n,1,.12),p=Jn(t.samples,n,-1,.12),x=new Float32Array(t.samples.length),m=new Float32Array(t.samples.length);for(let ht=0;ht<t.samples.length;ht++){const q=t.samples[ht],ut=f[ht],bt=p[ht];x[ht]=(ut.x-q.x)*q.tz+(ut.z-q.z)*-q.tx,m[ht]=-((bt.x-q.x)*q.tz+(bt.z-q.z)*-q.tx)}t.edgeLeft=x,t.edgeRight=m;const g=R1(t,n);if(g){const ht=new xt(g,new Pe({vertexColors:!0,flatShading:!0}));ht.castShadow=!0,e.add(ht)}const v=new Se;v.name="run-nets",v.position.y=-3.2,v.visible=!1;const b=I1(t.samples,n,1.9),y=new Pe({color:16777215,map:L1(),transparent:!0,alphaTest:.18,side:je,depthWrite:!1}),w=new xt(b,y);w.castShadow=!1,w.receiveShadow=!1,v.add(w);const E=D1(t.samples,n,1.9),_=new xt(E,new Pe({color:14255442,side:je}));v.add(_);const M=N1(t,n);if(M){const ht=new xt(M,new Pe({vertexColors:!0,flatShading:!0}));ht.castShadow=!0,v.add(ht)}e.add(v),t.nets=v,t.netTargetY=-3.2;const R=t.samples[0],C=new Se,L=Math.atan2(R.tx,R.tz);C.position.set(R.x,gt(R.x,R.z),R.z),C.rotation.y=L;const U=n-.2;{const ht=[];for(const ut of[-U,U])ht.push({geo:new H(.26,4,.26).translate(ut,2,0),color:"#6f4f37"}),ht.push({geo:new ji(.3,.34,4).translate(ut,4.16,0),color:"#f8fbff"});ht.push({geo:new H(U*2+.7,.22,.24).translate(0,3.72,0),color:"#6f4f37"});const q=new xt(ve(ht),new Pe({vertexColors:!0}));q.castShadow=!0,C.add(q)}const G=P1(t),I=new Ge({map:G,transparent:!0});{const ht=new kn(6.6,.95).translate(0,3.08,.15),q=new kn(6.6,.95).rotateY(Math.PI).translate(0,3.08,-.15),ut=Ti([ht,q],!1);ht.dispose(),q.dispose(),C.add(new xt(ut,I))}e.add(C),t.gate=C;const V=U1(t,n);if(V){const ht=new xt(V,new Pe({vertexColors:!0,flatShading:!0}));ht.castShadow=!0,e.add(ht)}const Z=t.samples[t.samples.length-1],W=new Se,rt=Math.atan2(Z.tx,Z.tz);W.position.set(Z.x,gt(Z.x,Z.z),Z.z),W.rotation.y=rt;{const ht=[];for(const ut of[-U,U])ht.push({geo:new H(.22,3.3,.22).translate(ut,1.65,0),color:"#6f4f37"}),ht.push({geo:new H(1.2,.7,.06).translate(ut+(ut>0?-.68:.68),2.75,0),color:"#f2c078"});const q=new xt(ve(ht),new Pe({vertexColors:!0}));q.castShadow=!0,W.add(q)}const Q=La("FINISH",{width:512,height:96,bg:"#2f2a25",fg:"#fff3dd",accent:"#e8783c",font:"bold 54px Georgia"}),j=new kn(3.2,.6).translate(0,3.35,.16),z=new kn(3.2,.6).rotateY(Math.PI).translate(0,3.35,-.16),st=Ti([j,z],!1);j.dispose(),z.dispose(),W.add(new xt(st,new Ge({map:Q,transparent:!0}))),e.add(W),this.group.add(e),t.group=e,this.buildSlalomMesh(t)}setSlalom(t,e){return t.slalom=!!e,this.buildSlalomMesh(t),t.slalom}buildSlalomMesh(t){if(t.slalomGroup&&(t.group.remove(t.slalomGroup),t.slalomGroup.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&(Array.isArray(r.material)?r.material.forEach(o=>o.dispose()):r.material.dispose())}),t.slalomGroup=null),t.slalomGates=[],!t.slalom)return;const e=S1(t);if(t.slalomGates=e,!e.length)return;const n=[];for(const r of e){const o=Math.atan2(r.tx,r.tz);for(const c of[1,-1]){const l=r.x+r.nx*r.half*c,h=r.z+r.nz*r.half*c,u=gt(l,h);n.push({geo:new Ot(.055,.07,1.85,6).translate(l,u+.925,h),color:r.color}),n.push({geo:new Ot(.082,.082,.14,6).translate(l,u+1.32,h),color:"#fff7ea"});const d=new H(.42,.28,.045);d.rotateY(o),d.translate(l+r.nx*c*.24,u+1.62,h+r.nz*c*.24),n.push({geo:d,color:r.color})}}const s=new xt(ve(n),new Kn({vertexColors:!0,roughness:.55,metalness:.05}));s.castShadow=!0;const a=new Se;a.name=`slalom-${t.id}`,a.add(s),t.group.add(a),t.slalomGroup=a}removeRun(t){const e=this.runs.indexOf(t);e<0||(this.runs.splice(e,1),this.group.remove(t.group),t.group.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material.forEach(s=>s.dispose()):n.material.dispose())}))}clear(){for(const t of[...this.runs])this.removeRun(t)}showDrawZones(t=[]){this.hideDrawZones(),this.zoneGroup.visible=!0;for(const e of t){if(!e.open)continue;const n=td(e.top.x,e.top.z,Hs,4572294),s=ed(`RUN START · ${e.name}`,"#2f6b55","#8fe3b8");s.position.set(e.top.x,e.top.y+10.2,e.top.z),n.add(s),this.zoneGroup.add(n);const a=td(e.base.x,e.base.z,Fo,15235132),r=ed(`RUN FINISH · ${e.name}`,"#8a4b2f","#f4c08a");r.position.set(e.base.x,e.base.y+10.2,e.base.z),a.add(r),this.zoneGroup.add(a)}}hideDrawZones(){this.zoneGroup.visible=!1;for(const t of[...this.zoneGroup.children])this.zoneGroup.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())})}showPreview(t,e,n=!0){this.previewGroup.visible=!0;const s=e?[...t,e]:t,a=[];for(const l of s)a.push(l.x,gt(l.x,l.z)+.45,l.z);if(a.length>=6){this.previewLine.geometry.dispose();const l=new ue;l.setAttribute("position",new ne(a,3)),this.previewLine.geometry=l,this.previewLine.visible=!0}else this.previewLine.visible=!1;if(s.length>=2){const l=pf(s,3.2),h=ju(l.samples,ki*.55,.28);this.previewRibbon.geometry.dispose(),this.previewRibbon.geometry=h,this.previewRibbon.visible=!0}else this.previewRibbon.visible=!1;const r=new qe;let o=0;for(const l of s){if(o>=80)break;r.position.set(l.x,gt(l.x,l.z)+.5,l.z),r.scale.setScalar(1),r.updateMatrix(),this.previewDots.setMatrixAt(o++,r.matrix)}this.previewDots.count=o,this.previewDots.instanceMatrix.needsUpdate=!0;const c=n===!1?14702154:16777215;this.previewLineMat.color.setHex(c),this.previewDots.material.color.setHex(c),this.previewRibbonMat.color.setHex(c)}hidePreview(){this.previewGroup.visible=!1,this.previewLine.visible=!1,this.previewRibbon.visible=!1,this.previewDots.count=0}}const ln={platter:{key:"platter",name:"Pine Cabin",icon:"🚡",desc:"A cozy 4-seat enclosed cabin lift. Small and slow, so big crowds form a queue until you hire attendants or upgrade to a better cabin.",baseCost:3200,costPerM:16,maxLength:420,minRise:14,maxRise:140,speed:3.6,capacity:28,appeal:6,seats:4,boardFactor:2.4,color:"#c85f3a",requireResearch:null},chair:{key:"chair",name:"Sunrise Six",icon:"🚡",desc:"A roomier 6-seat cabin lift with big windows — more seats per cabin and faster laps.",baseCost:7600,costPerM:28,maxLength:660,minRise:24,maxRise:220,speed:4.6,capacity:56,appeal:10,seats:6,boardFactor:2.2,color:"#b8483b",requireResearch:"lift_engineering"},express:{key:"express",name:"Aurora Eight",icon:"🚡",desc:"Fast detachable 8-seat cabins that glide out of the station — huge capacity and short queues.",baseCost:17500,costPerM:42,maxLength:960,minRise:35,maxRise:310,speed:6,capacity:92,appeal:17,seats:8,boardFactor:1.8,color:"#e8783c",requireResearch:"express_lifts"},gondola:{key:"gondola",name:"Cloud Cabin Gondola",icon:"🚡",desc:"Grand 10-seat heated cabins with panoramic glass — the highest capacity cabin on the mountain.",baseCost:26e3,costPerM:52,maxLength:1700,minRise:40,maxRise:480,speed:6.8,capacity:138,appeal:25,seats:10,boardFactor:1.5,color:"#3f6f8f",requireResearch:"gondola_engineering"}},qs=["platter","chair","express","gondola"],Ai=2,gf=900,Ia={platter:{w:1.78,d:1.72,floorY:-2.98,roofY:-.98},chair:{w:2,d:1.92,floorY:-3.02,roofY:-.96},express:{w:2.22,d:2.08,floorY:-3.04,roofY:-.94},gondola:{w:2.8,d:2.6,floorY:-3.16,roofY:-.9}};function O1(i){const t=Ia[i]||Ia.platter,n=(ln[i]||ln.platter).seats,s=2,a=Math.ceil(n/s),r=(t.w-1)/2,o=t.d-.95,c=[];for(let l=0;l<a;l++){const h=a===1?0:-o/2+l/(a-1)*o;for(let u=0;u<s&&c.length<n;u++)c.push({x:u===0?-r:r,y:t.floorY+.01,z:h})}return c}function Os(i){const e=ln[i.type]?.speed??4;return Math.max(5,Math.min(22,i.length/(e*2.6)))}const z1=["Pine Lift","Sunrise Lift","Cedar Cabin","Aurora Lift","Cloud Cabin","Ridge Rider","Fox Glide","Summit Flyer","Frostline Lift","Marmot Lift"];let k1=1;function nd(i,t,e="platter"){const n=e==="gondola",s=e==="express",a=e==="chair",r=n?1.36:s?1.2:a?1.08:1,o=7.2*r,c=5.6*r,l=n?4.9:s?4.55:a?4.4:4.3,h=n?5:s?4.6:a?4.45:4.35,u=[],d="#7c5a3e",f="#5a3e2c",p="#f8fbff",x="#4b515a";u.push({geo:new H(o,.45,c).translate(0,.45,0),color:d}),u.push({geo:new H(o+.5,.18,c+.5).translate(0,.18,0),color:f});const m=o/2-.45,g=c/2-.5;for(const[V,Z]of[[-m,-g],[m,-g],[-m,g],[m,g]])u.push({geo:new H(.28,l,.28).translate(V,.5+l/2,Z),color:f});u.push({geo:new H(o-.4,.24,.28).translate(0,.5+l,-g),color:x}),u.push({geo:new H(o-.4,.24,.28).translate(0,.5+l,g),color:x});const v=1.9*(.85+.15*r);u.push({geo:Uo(o+1.1,v,c+1).translate(0,h,0),color:p}),u.push({geo:new H(o+.2,.16,c+.1).translate(0,h-.02,0),color:x}),u.push({geo:new H(o*.5,.14,c*.5).translate(0,h+v-.06,0),color:"#ffffff"});for(const V of[-o/2+.12,o/2-.12])u.push({geo:new H(.16,2.6,c*.68).translate(V,2,0),color:d}),u.push({geo:new H(.18,.95,c*.5).translate(V,2.15,0),color:"#2c4658"});u.push({geo:new H(o*.72,2.8,.18).translate(0,2,-c/2+.55),color:d}),u.push({geo:new H(o*.5,1.15,.2).translate(0,2.15,-c/2+.55),color:"#2c4658"});const b=n?2.25:s?2:1.85,y=h+.35;u.push({geo:new Ot(b,b,.26,18).translate(0,y,-.4),color:"#3c4149"}),u.push({geo:new Ot(.55,.55,.5,12).translate(0,y,-.4),color:"#5b616b"}),u.push({geo:new H(.34,1.5,.34).translate(0,y-.85,-.4),color:x}),u.push({geo:new H(3.2,.16,.22).translate(0,y-.23,-.4),color:x});const w=o*.66,E=1.05,_=h-1.25,M=c/2+.14;u.push({geo:new H(w,E,.16).translate(0,_,M),color:"#5f402c"});const R=ve(u),C=new xt(R,new Kn({vertexColors:!0,roughness:.85,metalness:.05,flatShading:!1}));C.castShadow=!0,C.receiveShadow=!0;const L=new Se;L.add(C);const U=La(i,{width:640,height:132,bg:"#5f402c",fg:"#fff3dd",accent:t,font:"bold 58px Georgia"}),G=new xt(new kn(w-.3,E-.12),new Ge({map:U,transparent:!0}));G.position.set(0,_,M+.1),L.add(G);const I=new xt(new kn(o*.45,.85),new Ge({color:16766089}));return I.position.set(0,2.15,-c/2+.67),L.add(I),L}function B1(i,t){const e=Ia[i]||Ia.platter,{w:n,d:s,floorY:a,roofY:r}=e,o=[],c=[],l="#3a3f47",h="#f2ecdf",u=t.cabinTrim||"#27465c",d=i==="gondola",f=i==="express",p=r+.22,x=Math.max(.5,-.02-p);o.push({geo:new H(.24,.3,.48).translate(0,-.02,0),color:l}),o.push({geo:new H(.14,x,.16).translate(0,-.02-x/2,0),color:l});for(const M of[-1,1]){const R=new H(.08,.62,.1);R.rotateZ(M*.62),R.translate(M*.2,p+.14,0),o.push({geo:R,color:l})}const m=n*.56,g=new Ot(m,m*1.02,.22,8);g.rotateY(Math.PI/8),g.scale(1,1,s/n),g.translate(0,r+.11,0),o.push({geo:g,color:h});const v=new Ot(m*.8,m*.93,.1,8);v.rotateY(Math.PI/8),v.scale(1,1,s/n),v.translate(0,r+.26,0),o.push({geo:v,color:"#fbfdff"}),o.push({geo:new H(n,.16,s).translate(0,a-.08,0),color:u});const b=.34;o.push({geo:new H(n,b,.08).translate(0,a+b/2,s/2-.04),color:t.color}),o.push({geo:new H(n,b,.08).translate(0,a+b/2,-s/2+.04),color:t.color}),o.push({geo:new H(.08,b,s).translate(n/2-.04,a+b/2,0),color:t.color}),o.push({geo:new H(.08,b,s).translate(-n/2+.04,a+b/2,0),color:t.color});const y=r-(a+b);for(const M of[-1,1])for(const R of[-1,1])o.push({geo:new H(.1,y,.1).translate(M*(n/2-.05),a+b+y/2,R*(s/2-.05)),color:u});if((t.seats||4)>=6)for(const M of[-1,1])o.push({geo:new H(.08,y,.08).translate(M*(n/2-.05),a+b+y/2,0),color:u});o.push({geo:new H(n+.08,.12,s+.08).translate(0,r-.04,0),color:u}),o.push({geo:new H(n*.4,.05,s*.28).translate(0,r-.06,0),color:"#ffe1a1"});const w=a+b,E=Math.max(.4,r-w-.04),_=w+E/2;return o.push({geo:new H(.06,E,.05).translate(-.3,_,s/2+.005),color:u}),o.push({geo:new H(.06,E,.05).translate(.3,_,s/2+.005),color:u}),(d||f)&&o.push({geo:new H(n+.02,.14,.06).translate(0,a+b+.02,s/2+.01),color:h}),c.push({geo:new H(n-.18,E,.025).translate(0,_,s/2-.03),color:"#d6efff"}),c.push({geo:new H(n-.18,E,.025).translate(0,_,-s/2+.03),color:"#d6efff"}),c.push({geo:new H(.025,E,s-.18).translate(n/2-.03,_,0),color:"#d6efff"}),c.push({geo:new H(.025,E,s-.18).translate(-n/2+.03,_,0),color:"#d6efff"}),{body:ve(o),glass:ve(c)}}function G1(){const i=[],t="#e8783c",e="#c25f2c",n="#2f3a4e",s="#f2c9a5",a="#2c4468";for(const r of[-1,1])i.push({geo:new Ot(.075,.085,.72,6).translate(r*.11,.4,0),color:n}),i.push({geo:new H(.14,.1,.26).translate(r*.11,.05,.04),color:"#2b313c"});i.push({geo:new Ot(.21,.24,.6,8).translate(0,1.05,0),color:t}),i.push({geo:new H(.36,.09,.32).translate(0,1.08,.02),color:"#ffe066"});for(const r of[-1,1])i.push({geo:new Ot(.06,.07,.52,6).rotateZ(r*.14).translate(r*.29,1.02,0),color:e}),i.push({geo:new xe(.06,6,4).translate(r*.33,.74,.02),color:"#2b303b"});return i.push({geo:new Ot(.09,.1,.1,6).translate(0,1.4,0),color:s}),i.push({geo:new xe(.14,8,6).translate(0,1.56,0),color:s}),i.push({geo:new xe(.15,8,5,0,Math.PI*2,0,Math.PI/2).translate(0,1.6,0),color:a}),i.push({geo:new Ot(.152,.155,.08,8).translate(0,1.61,0),color:a}),ve(i)}function H1(i,t,e,n,s,a,r,o){const c=t==="gondola",l=t==="express",u=c?1:l?.85:t==="chair"?.75:.65,d=Math.max(2.4,a-n),f=.22+.22*u,p=[],x=1.3+.8*u;p.push({geo:new H(x,1.15,x).translate(0,.05,0),color:"#8c9198"}),p.push({geo:new Ot(f*.62,f,d,c?8:6).translate(0,d/2,0),color:c?"#4a5563":"#5b616b"});const m=2.4+1.9*u,g=d+.5;p.push({geo:new H(m,.2+.06*u,.36+.16*u).translate(0,g,0),color:"#3c444f"});for(const E of[-1,1]){const _=new H(.1,1.5,.12);_.rotateZ(E*.62),_.translate(E*(.62+.2*u),d-.42,0),p.push({geo:_,color:"#3c444f"})}const v=c?5:l?4:3,b=.15+.07*u,y=.8+.7*u;for(const E of[-o,o]){for(let _=0;_<v;_++){const M=-y/2+_/(v-1)*y,R=new Ot(b,b,.14,10);R.rotateZ(Math.PI/2),R.translate(E,g-.26,M),p.push({geo:R,color:"#2f343b"})}p.push({geo:new H(.12,.14,y+.5).translate(E,g-.08,0),color:"#4a5563"})}if(p.push({geo:new H(.22,.26,.22).translate(0,g+.24,0),color:c?"#c94b3a":"#5b616b"}),c||l){p.push({geo:new H(1.7,.08,1.25).translate(0,d-1.35,0),color:"#4a5563"});for(const E of[-.8,.8])p.push({geo:new H(.07,.75,.07).translate(E,d-1,.56),color:"#5b616b"}),p.push({geo:new H(.07,.75,.07).translate(E,d-1,-.56),color:"#5b616b"});p.push({geo:new H(1.65,.07,.07).translate(0,d-.64,.56),color:"#5b616b"}),p.push({geo:new H(1.65,.07,.07).translate(0,d-.64,-.56),color:"#5b616b"})}const w=c?6:3;for(let E=0;E<w;E++){const _=1.2+E/w*Math.max(1,d-1.8);p.push({geo:new H(.34,.045,.045).translate(0,_,f+.06),color:"#7b848f"})}for(const E of p)E.geo.rotateY(r),E.geo.translate(e,n,s),i.push(E)}class V1{constructor(t,e){this.scene=t,this.world=e,this.lifts=[],this.group=new Se,t.add(this.group),this.previewGroup=new Se,this.previewGroup.visible=!1,t.add(this.previewGroup),this.previewLineMat=new Ra({color:16777215,transparent:!0,opacity:.95}),this.previewLine=new Ho(new ue,this.previewLineMat),this.previewLine.frustumCulled=!1,this.previewGroup.add(this.previewLine),this.previewMarkers=new Se,this.previewGroup.add(this.previewMarkers),this._dummy=new qe}suggestName(){const t=new Set(this.lifts.map(e=>e.name));for(const e of z1)if(!t.has(e))return e;return`Powder Lift ${this.lifts.length+1}`}computeCost(t,e){const n=ln[t];return Math.round((n.baseCost+n.costPerM*e)/50)*50}validate(t,e,n,s,a,r,o=1/0,c=[]){const l=ln[t];if(!l)return{valid:!1,reason:"Unknown lift type."};if(!e||!n)return{valid:!1,reason:"Click a base station and a mountain station."};const h=-(r?.maxX??he.startMaxX),u=r?.maxX??he.startMaxX,d=r?.minZ??he.startMinZ;for(const[m,g]of[["Base",e],["Top",n]])if(g.x<h||g.x>u||g.z<d||g.z>190)return{valid:!1,reason:`${m} station is outside the open mountain area.`};const f=Math.hypot(n.x-e.x,n.z-e.z),p=gt(n.x,n.z)-gt(e.x,e.z);if(f<42)return{valid:!1,reason:"Lift line is too short — spread the stations apart."};if(f>l.maxLength)return{valid:!1,reason:`${l.name} can span at most ${l.maxLength} m — pick a closer top station or research a bigger lift.`};if(n.z>e.z-10)return{valid:!1,reason:"Place the top station higher up the mountain than the base."};if(p<l.minRise)return{valid:!1,reason:`Need at least ${l.minRise} m of vertical rise for ${l.name}.`};if(p>l.maxRise)return{valid:!1,reason:`Too much rise for ${l.name} (max ${l.maxRise} m).`};for(const m of[e,n]){if(m.x<h||m.x>u||m.z<d||m.z>188)return{valid:!1,reason:"Station is too close to the map edge."};for(const g of a||[])if(pi(m.x,m.z,g.x,g.z)<g.def.radius+6)return{valid:!1,reason:"A station would collide with a building."};for(const g of s||[])if(pi(m.x,m.z,g.base.x,g.base.z)<12||pi(m.x,m.z,g.top.x,g.top.z)<12)return{valid:!1,reason:"Too close to another lift station."};if(m.z>98&&Math.abs(m.x+46)<18&&Math.abs(m.z-126)<12)return{valid:!1,reason:"That spot is on the frozen pond."};for(const g of c||[])if(!(g.points.length<2)&&mf(g,m.x,m.z)<(g.halfWidth??8.4)+4.2)return{valid:!1,reason:"A ski run passes through here."}}for(const m of a||[])if(Vc(m.x,m.z,[e,n])<(m.def?.radius??4.5)+2.6)return{valid:!1,reason:`${m.def?.name||"A building"} is in the way of the lift line.`};const x=this.computeCost(t,f);return o<x?{valid:!1,reason:`Not enough funds — this lift costs $${x.toLocaleString()}.`,length:f,rise:p,cost:x}:{valid:!0,reason:"",length:f,rise:p,cost:x}}createLift(t,e,n,s={}){ln[t];const a=Math.hypot(n.x-e.x,n.z-e.z),r=gt(n.x,n.z)-gt(e.x,e.z),o=s.free?0:this.computeCost(t,a),c={id:k1++,type:t,name:s.name||this.suggestName(),base:{x:e.x,z:e.z,y:gt(e.x,e.z)},top:{x:n.x,z:n.z,y:gt(n.x,n.z)},length:a,rise:r,cost:o,open:s.open!==!1,starter:!!s.starter,phase:Math.random()*5,totalRides:s.totalRides??0,staff:Math.max(0,Math.min(Ai,s.staff||0)),queue:[],boardCooldown:0};this.buildMesh(c),this.lifts.push(c);const l=[{x:e.x,z:e.z},{x:n.x,z:n.z}];return this.world.pruneNearPath(l,5.2),this.world.pruneAt(e.x,e.z,6.5),this.world.pruneAt(n.x,n.z,6.5),c}buildMesh(t){const e=ln[t.type],n=new Se;n.name=`lift-${t.id}`;const s=t.type==="gondola",a=t.type==="express",r=t.type==="chair",o=s?5.55:a?5.2:r?5.05:4.95,c=s?1.05:.9,l=t.top.x-t.base.x,h=t.top.z-t.base.z,u=Math.hypot(l,h)||1,d=l/u,f=h/u,p=f,x=-d,m=t.base.y+o,g=t.top.y+o,v=[new N(t.base.x,m,t.base.z)],b=Math.max(6,Math.min(26,Math.round(t.length/42))),y=10.8;for(let dt=1;dt<b;dt++){const Ut=dt/b,jt=t.base.x+l*Ut,Wt=t.base.z+h*Ut,ce=t.base.y+(t.top.y-t.base.y)*Ut+o,de=Math.max(ce,gt(jt,Wt)+y);v.push(new N(jt,de,Wt))}v.push(new N(t.top.x,g,t.top.z));const w=new Io(v,!1,"catmullrom",.28);t.curve=w,t.cableSep=c,t.towerT=[];const E=Math.atan2(l,h),_=nd(t.name,e.color,t.type);_.position.set(t.base.x,t.base.y,t.base.z),_.rotation.y=E+Math.PI,n.add(_);const M=nd(t.name,e.color,t.type);M.position.set(t.top.x,t.top.y,t.top.z),M.rotation.y=E,n.add(M);const R=new Kn({color:3422786,roughness:.5,metalness:.5}),C=Math.max(64,Math.min(240,Math.round(t.length/3.2))),L=s?.075:.06;{const dt=[];for(const jt of[-c,c]){const Wt=v.map(de=>new N(de.x+p*jt,de.y,de.z+x*jt)),ce=new Io(Wt,!1,"catmullrom",.28);dt.push(new dh(ce,C,L,4,!1))}const Ut=new xt(Ti(dt,!1),R);dt.forEach(jt=>jt.dispose()),Ut.castShadow=!1,n.add(Ut)}const U=[],G=s?Math.max(4,Math.min(28,Math.round(t.length/42))):t.type==="express"?Math.max(3,Math.min(20,Math.round(t.length/50))):Math.max(3,Math.min(16,Math.round(t.length/58)));for(let dt=0;dt<G;dt++){const Ut=(dt+1)/(G+1),jt=w.getPoint(Ut),Wt=w.getTangent(Ut),ce=Math.atan2(Wt.x,Wt.z),de=gt(jt.x,jt.z);t.towerT.push(Ut),H1(U,t.type,jt.x,de,jt.z,jt.y,ce,c)}if(U.length){const dt=new xt(ve(U),new Kn({vertexColors:!0,roughness:.68,metalness:.28}));dt.castShadow=!0,n.add(dt)}const I=Math.max(6,Math.min(28,Math.round(t.length/46))),V=new Kn({vertexColors:!0,roughness:.7,metalness:.08,flatShading:!0}),{body:Z,glass:W}=B1(t.type,e),rt=new is(Z,V,I);rt.castShadow=!1,rt.frustumCulled=!1,n.add(rt);const Q=new is(W,new Ge({vertexColors:!0,transparent:!0,opacity:.24,depthWrite:!1,side:je}),I);Q.castShadow=!1,Q.frustumCulled=!1,Q.renderOrder=3,n.add(Q),t.chairs=rt,t.cabinGlass=Q,t.chairCount=I,t.chairsVisible=0;const j=new Se;j.name="lift-staff";const z=G1(),st=new Kn({vertexColors:!0,roughness:.8,metalness:.02,flatShading:!1}),q=5.6*(s?1.36:a?1.2:r?1.08:1)/2+.45,ut=f,bt=-d,Nt=[-1.3,.1,1.35];for(let dt=0;dt<Ai;dt++){const Ut=new xt(z,st),jt=Nt[dt]??0,Wt=t.base.x-d*q+ut*jt,ce=t.base.z-f*q+bt*jt;Ut.position.set(Wt,gt(Wt,ce),ce),Ut.rotation.y=Math.atan2(ut,bt)+(dt-.5)*.25,Ut.castShadow=!0,Ut.visible=!1,j.add(Ut)}n.add(j),t.staffGroup=j,this.group.add(n),t.group=n,this.updateStaffVisual(t),this.updateLiftChairs(t,0)}updateStaffVisual(t){if(!t.staffGroup)return;const e=Math.max(0,Math.min(Ai,t.staff||0));t.staffGroup.children.forEach((n,s)=>{n.visible=s<e})}updateLiftChairs(t,e){if(!t.chairs||!t.curve)return;const n=t.chairCount,s=t.cableSep??.9,a=1/Os(t),r=this._dummy;for(let o=0;o<n;o++){const c=o%2===0;let l=((t.phase+e*a+o/n)%1+1)%1;c||(l=1-l),l=Math.min(.9992,Math.max(8e-4,l));const h=t.curve.getPoint(l),u=t.curve.getTangent(l),d=Math.hypot(u.x,u.z)||1,f=u.z/d,p=-u.x/d,x=c?-s:s,m=c?Math.atan2(u.x,u.z):Math.atan2(-u.x,-u.z),g=Math.sin(e*1.15+o*1.7)*.045,v=Math.cos(e*.95+o*1.3)*.022;r.position.set(h.x+f*x,h.y,h.z+p*x),r.rotation.set(v,m,g),r.scale.setScalar(1),r.updateMatrix(),t.chairs.setMatrixAt(o,r.matrix),t.cabinGlass&&t.cabinGlass.setMatrixAt(o,r.matrix)}t.chairs.instanceMatrix.needsUpdate=!0,t.cabinGlass&&(t.cabinGlass.instanceMatrix.needsUpdate=!0)}removeLift(t){const e=this.lifts.indexOf(t);e<0||(this.lifts.splice(e,1),this.group.remove(t.group),t.group.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material.forEach(s=>s.dispose()):n.material.dispose())}))}clear(){for(const t of[...this.lifts])this.removeLift(t)}findById(t){return this.lifts.find(e=>e.id===t)}currentValue(t){return this.computeCost(t.type,t.length)}upgradeCost(t,e){const n=this.computeCost(e,t.length),s=Math.floor(this.currentValue(t)*.4);return Math.max(0,n-s)}upgradeLift(t,e){const n=qs.indexOf(t.type),s=qs.indexOf(e);return n<0||s<=n?!1:(this.group.remove(t.group),t.group.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&(a.material.map&&a.material.map.dispose(),Array.isArray(a.material)?a.material.forEach(r=>r.dispose()):a.material.dispose())}),t.type=e,t.cost=this.computeCost(e,t.length),t.phase=Math.random()*5,t.boardCooldown=0,t.queue=t.queue||[],this.buildMesh(t),this.updateStaffVisual(t),!0)}showPreview(t,e,n){this.previewGroup.visible=!0;const s=[t,e].filter(Boolean);if(s.length===2){const r=[];for(const c of s)r.push(c.x,gt(c.x,c.z)+1.2,c.z);r.push(s[1].x,gt(s[1].x,s[1].z)+6.5,s[1].z),r.push(s[0].x,gt(s[0].x,s[0].z)+6.5,s[0].z),r.push(s[0].x,gt(s[0].x,s[0].z)+1.2,s[0].z);const o=new ue;o.setAttribute("position",new ne(r,3)),this.previewLine.geometry.dispose(),this.previewLine.geometry=o,this.previewLine.visible=!0}else this.previewLine.visible=!1;for(;this.previewMarkers.children.length;){const r=this.previewMarkers.children.pop();r.geometry.dispose(),r.material.dispose()}const a=n===!1?14702154:5230714;for(const r of s){const o=new xt(new Ot(.7,.7,1.2,12),new Ge({color:a,transparent:!0,opacity:.85}));o.position.set(r.x,gt(r.x,r.z)+.8,r.z),this.previewMarkers.add(o)}this.previewLineMat.color.setHex(a)}hidePreview(){for(this.previewGroup.visible=!1,this.previewLine.visible=!1;this.previewMarkers.children.length;){const t=this.previewMarkers.children.pop();t.geometry.dispose(),t.material.dispose()}}update(t,e){for(const n of this.lifts)n.frozen||this.updateLiftChairs(n,e)}}const qn={cafe:{key:"cafe",name:"Cocoa Chalet",icon:"☕",cost:2e3,appeal:6,capacity:8,income:.35,radius:4.3,desc:"Hot cocoa, cinnamon rolls and marshmallows. Pure cozy.",color:"#c98d58",requireResearch:null},bakery:{key:"bakery",name:"Sugar Pine Bakery",icon:"🥐",cost:2800,appeal:6,capacity:8,income:.38,radius:4.3,desc:"Fresh pastries and cinnamon buns every morning.",color:"#d9a25f",requireResearch:null},rental:{key:"rental",name:"Ski & Board Rental",icon:"🎿",cost:2600,appeal:6,capacity:12,income:.35,radius:4.6,desc:"Gear up guests with skis, boards and warm mittens.",color:"#5f8fb5",requireResearch:null},gift:{key:"gift",name:"Pine Gift Shop",icon:"🎁",cost:2200,appeal:5,capacity:10,income:.25,radius:4.4,desc:"Postcards, knit sweaters and tiny carved pine trees.",color:"#5f8f6d",requireResearch:null},cabin:{key:"cabin",name:"Cozy Cabin",icon:"🏡",cost:1600,appeal:4,capacity:10,income:.2,radius:4.2,desc:"A snug little stay for a few lucky guests.",color:"#a9784f",requireResearch:null},restaurant:{key:"restaurant",name:"Peak Bistro",icon:"🍽️",cost:4200,appeal:8,capacity:16,income:.45,radius:5.4,desc:"Warm mountain meals. Guests linger and spend generously.",color:"#d9513f",requireResearch:null},hotel:{key:"hotel",name:"Alpine Lodge",icon:"🏨",cost:6500,appeal:10,capacity:40,income:.3,radius:7.2,desc:"Beds for 40 guests. A landmark that brings the whole resort to life.",color:"#c97a52",requireResearch:null},hostel:{key:"hostel",name:"Pine Hostel",icon:"🛏️",cost:5200,appeal:6,capacity:26,income:.22,radius:5.8,desc:"Bunks for backpackers. Cheap, cheerful and full of stories.",color:"#b07a4e",requireResearch:"bunk_stays"},pizzeria:{key:"pizzeria",name:"Slice Station",icon:"🍕",cost:6e3,appeal:8,capacity:14,income:.55,radius:5,desc:"Wood-fired pizza by the slice. Always a queue at lunch.",color:"#c95b3e",requireResearch:"apres_dining"},brewpub:{key:"brewpub",name:"Timber Brew Pub",icon:"🍺",cost:9e3,appeal:11,capacity:18,income:.75,radius:5.6,desc:"Local craft beer, board games and a roaring fire.",color:"#8a5a36",requireResearch:"apres_dining"},outfitters:{key:"outfitters",name:"Alpine Outfitters",icon:"🧥",cost:7500,appeal:8,capacity:10,income:.6,radius:4.7,desc:"Designer jackets, wool sweaters and fancy goggles.",color:"#6f7fa8",requireResearch:"boutique_retail"},icerink:{key:"icerink",name:"Frozen Pond Rink",icon:"⛸️",cost:8e3,appeal:14,capacity:6,income:.35,radius:8.6,desc:"An outdoor skating rink that sparkles under the string lights.",color:"#7fb6d4",requireResearch:"winter_fun"},skischool:{key:"skischool",name:"Powder Peak Ski School",icon:"⛷️",cost:7e3,appeal:9,capacity:12,income:.5,radius:5.2,desc:"Friendly instructors turning first-timers into confident carvers.",color:"#4f8f7a",requireResearch:"winter_fun"},spa:{key:"spa",name:"Pine Spa & Sauna",icon:"🧖",cost:14e3,appeal:15,capacity:16,income:.95,radius:6.2,desc:"Steam, saunas and hot tubs. The ultimate après-ski recovery.",color:"#b08aa0",requireResearch:"wellness"},cinema:{key:"cinema",name:"Cozy Cinema",icon:"🎬",cost:13e3,appeal:12,capacity:20,income:.8,radius:6.3,desc:"Classic mountain movies with blankets and unlimited popcorn.",color:"#5c5478",requireResearch:"nightlife"},grandhotel:{key:"grandhotel",name:"Grand Alpine Palace",icon:"🏰",cost:32e3,appeal:26,capacity:90,income:.95,radius:10.2,desc:"A grand multi-storey landmark hotel for 90 guests.",color:"#d3a86a",requireResearch:"grand_hotels"},villas:{key:"villas",name:"Summit Villas",icon:"🏘️",cost:48e3,appeal:24,capacity:60,income:1.25,radius:9.2,desc:"Ultra-premium private chalets with private hot tubs and mountain views.",color:"#a67a52",requireResearch:"luxury_villas"}},W1=["cafe","bakery","rental","gift","cabin","restaurant","hotel","hostel","pizzeria","brewpub","outfitters","icerink","skischool","spa","cinema","grandhotel","villas"],id=new Map;function ft(i,t={}){const e=`${i}|${t.emissive??""}|${t.emissiveIntensity??""}|${t.roughness??.85}|${t.flatShading?1:0}|${t.metalness??0}`;let n=id.get(e);return n||(n=new Kn({color:i,roughness:t.roughness??.85,metalness:t.metalness??0,flatShading:!!t.flatShading,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1}),id.set(e,n)),n}const Qe="#f8fbff",cn="#9a8c7c",Ds="#6d4c36",Bs="#5a3e2c",X1="#ffe2a3",q1="#ffb347";function xf(){return ft(X1,{emissive:q1,emissiveIntensity:1.35,roughness:.35})}function It(i,t,e,n,s,a,r,o,c={}){const l=new xt(new H(t,e,n),o);return l.position.set(s,a,r),c.rotY&&(l.rotation.y=c.rotY),c.rotX&&(l.rotation.x=c.rotX),c.rotZ&&(l.rotation.z=c.rotZ),l.castShadow=c.cast!==!1,l.receiveShadow=c.receive!==!1,i.add(l),l}function Mn(i,t,e,n,s,a,r,o,c={}){const l=new xt(Uo(t,e,n),o);return l.position.set(s,a,r),c.rotY&&(l.rotation.y=c.rotY),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function Oe(i,t,e,n,s,a,r={}){const o=It(i,t+.18,e+.18,.08,n,s,a,ft(Bs),{cast:!1}),c=It(i,t,e,.07,n,s,a+.04,xf(),{cast:!1});return It(i,.07,e,.05,n,s,a+.09,ft(Bs),{cast:!1}),It(i,t,.07,.05,n,s,a+.09,ft(Bs),{cast:!1}),r.rotY&&(o.rotation.y=r.rotY,c.rotation.y=r.rotY),c}function Tn(i,t,e,n,s=2){for(const a of[-1,1]){const r=a>0?Math.PI/2:-Math.PI/2;for(let o=0;o<s;o++){const c=s===1?0:-e*.45+o/(s-1)*e*.9;Oe(i,.78,.92,a*(t+.06),n,c,{rotY:r})}}}function Ln(i,t,e,n,s,a,r,o={}){const c=La(t,{width:512,height:110,bg:o.bg||"#6b4a34",fg:o.fg||"#fff3dd",accent:o.accent||"#e9b25c",font:o.font||"bold 56px Georgia"}),l=new Ge({map:c,transparent:!0,side:je}),h=new xt(new kn(e,n),l);return h.position.set(s,a,r),o.rotY&&(h.rotation.y=o.rotY),i.add(h),h}function An(i,t,e,n,s=2){return It(i,.72,s,.72,t,e+s/2,n,ft("#8a7a6c",{flatShading:!0})),It(i,.9,.16,.9,t,e+s+.05,n,ft(Qe)),new N(t,e+s+.25,n)}function Rn(i,t,e,n,s=1.05,a=1.95,r=0){const o=new Se;o.position.set(t,e,n),o.rotation.y=r;const c=new xt(new H(s,a,.12),ft("#5f402c"));c.position.y=a/2,c.castShadow=!1,o.add(c);const l=new xt(new xe(.06,6,5),ft("#e7b95c",{metalness:.4,roughness:.35}));return l.position.set(s*.28,a*.52,.09),o.add(l),i.add(o),o}function $1(i){i.updateMatrixWorld(!0);const t=new De().copy(i.matrixWorld).invert(),e=new De,n=[],s=[],a=[];for(i.traverse(r=>{if(!r.isMesh)return;e.multiplyMatrices(t,r.matrixWorld);const o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();o.applyMatrix4(e);const c=r.material;if(c.map){a.push(new xt(o,c));return}if(o.deleteAttribute("uv"),o.deleteAttribute("uv1"),o.deleteAttribute("tangent"),c.emissive&&c.emissive.r+c.emissive.g+c.emissive.b>.1&&c.emissiveIntensity>.5){s.push(o);return}const l=new Dt(c.color),h=o.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=l.r,u[d*3+1]=l.g,u[d*3+2]=l.b;o.setAttribute("color",new Ye(u,3)),n.push(o)});i.children.length;)i.remove(i.children[0]);if(n.length){const r=Ti(n,!1);n.forEach(c=>c.dispose());const o=new xt(r,new Kn({vertexColors:!0,roughness:.85,metalness:0,flatShading:!1}));i.add(o)}if(s.length){const r=Ti(s,!1);s.forEach(o=>o.dispose()),i.add(new xt(r,xf()))}for(const r of a)i.add(r);return i}function Wl(i,t,e,n,s,a,r,o,c=.85,l=1){for(let h=0;h<e;h++)for(let u=0;u<t;u++)Oe(i,c,l,n+u*s,a+h*r,o)}function vf(i){const t=qn[i],e=new Se;let n=new N(0,5,0);if(i==="hotel"){It(e,7.4,.9,5.8,0,.45,0,ft(cn)),It(e,7,3.2,5.4,0,2.5,0,ft("#e4c49e")),It(e,6.2,2.2,4.6,0,5.2,0,ft("#d8b48c")),Mn(e,7.8,2.4,6,0,6.3,0,ft(Qe,{flatShading:!0})),It(e,6.6,.18,.95,0,4.14,2.95,ft(Ds)),It(e,6.6,.55,.1,0,4.55,3.4,ft(Ds));for(let a=-3;a<=3;a++)It(e,.1,.55,.1,a*1.05,4.35,3.4,ft(Ds));Oe(e,.9,1.05,-2.2,2.45,2.73),Oe(e,.9,1.05,0,2.45,2.73),Oe(e,.9,1.05,2.2,2.45,2.73),Oe(e,.78,.92,-1.75,5.2,2.34),Oe(e,.78,.92,0,5.2,2.34),Oe(e,.78,.92,1.75,5.2,2.34),Tn(e,3.5,2.7,2.45),Tn(e,3.1,2.3,5.2),Rn(e,0,.9,2.78,1.15,2.05),Ln(e,"ALPINE LODGE",3.3,.66,0,3.58,2.8,{bg:"#6b4a34",accent:"#e9b25c"}),n=An(e,2.3,6.6,-.9,2.3),It(e,2.2,.25,1,0,.12,3.35,ft(cn))}else if(i==="restaurant"){It(e,6.3,.7,4.9,0,.35,0,ft(cn)),It(e,5.9,2.9,4.5,0,2.15,0,ft("#f0dcc0")),Mn(e,6.9,2,5.3,0,3.6,0,ft(Qe,{flatShading:!0}));for(let a=0;a<6;a++)It(e,.88,.12,1.15,-2.2+a*.88,2.82,2.86,ft(a%2===0?"#d9513f":"#fff1dc"),{rotX:.16});Oe(e,1.35,1.05,-1.45,2,2.29),Oe(e,1.35,1.05,1.45,2,2.29),Tn(e,2.95,2.25,2),Rn(e,0,.7,2.34,1,1.85),Ln(e,"PEAK BISTRO",2.9,.58,0,3.32,2.34,{bg:"#7b332a",accent:"#f0b45a"}),n=An(e,-2.05,4.35,-.9,2);for(const a of[-2.05,2.05]){const r=new xt(new Ot(.52,.52,.09,10),ft(Ds));r.position.set(a,1.05,3.55),r.castShadow=!0,e.add(r);const o=new xt(new Ot(.07,.1,.85,6),ft(Bs));o.position.set(a,.62,3.55),e.add(o);const c=new xt(new Ot(.4,.4,.07,8),ft(Qe));c.position.set(a,1.12,3.55),e.add(c)}It(e,2.2,.25,1,0,.12,3.15,ft(cn))}else if(i==="cafe"){It(e,4.5,.55,3.9,0,.28,0,ft(cn)),It(e,4.1,2.7,3.5,0,1.85,0,ft("#f3d9b8")),Mn(e,4.9,1.7,4.3,0,3.2,0,ft(Qe,{flatShading:!0}));for(let a=0;a<4;a++)It(e,.85,.11,.85,-1.27+a*.85,2.72,2.05,ft(a%2?"#fff1dc":"#c96f4a"),{rotX:.18});Oe(e,1.8,1.1,0,1.95,1.79),Tn(e,2.05,1.75,1.95),Rn(e,1.35,.55,1.8,.85,1.75),Ln(e,"COCOA CHALET",2.6,.55,-.3,3.02,1.84,{bg:"#6b4a34",accent:"#f0b45a"}),n=An(e,-1.2,3.85,-.75,1.8),It(e,1.6,.5,.55,-1.2,.65,2.6,ft(Ds)),It(e,1.7,.12,.62,-1.2,.95,2.6,ft(Qe))}else if(i==="bakery"){It(e,4.4,.5,3.8,0,.25,0,ft(cn)),It(e,4,2.55,3.4,0,1.78,0,ft("#f2d7b0")),Mn(e,4.8,1.55,4.2,0,3.05,0,ft(Qe,{flatShading:!0}));for(let a=0;a<5;a++)It(e,.72,.1,.9,-1.45+a*.72,2.55,2,ft(a%2?"#f6e3c6":"#d9a25f"),{rotX:.18});Oe(e,1.55,1,-.55,1.8,1.74),Tn(e,2,1.7,1.8),Rn(e,1.2,.5,1.75,.85,1.75),Ln(e,"SUGAR PINE BAKERY",3.1,.52,0,2.92,1.79,{bg:"#8a5a36",accent:"#f0b45a"}),n=An(e,1.3,3.65,-.7,1.7),It(e,.8,.4,.5,-1.35,.72,2.35,ft("#c98d58"))}else if(i==="rental"){It(e,5.1,.55,4.1,0,.28,0,ft(cn)),It(e,4.7,2.8,3.7,0,1.9,0,ft("#a7c0d6")),Mn(e,5.4,1.65,4.4,0,3.3,0,ft(Qe,{flatShading:!0})),Oe(e,1.7,1.05,-.5,1.95,1.89),Tn(e,2.35,1.85,1.95),Rn(e,1.45,.55,1.9,.9,1.85),Ln(e,"SKI RENTAL",2.8,.56,0,3.02,1.93,{bg:"#3f5f7d",accent:"#e9b25c"}),n=An(e,-1.55,4,-.7,1.7);const a=["#e0a13a","#d9513f","#3fa35f","#e07a9a"];for(let r=0;r<4;r++)It(e,.12,2,.05,.6+r*.26,1.02,2.25,ft(a[r]),{rotZ:.12,rotY:.15});It(e,.38,1.7,.07,-1.5,.95,2.2,ft("#5a9e6f"),{rotZ:-.16})}else if(i==="gift"){It(e,4.6,.55,4,0,.28,0,ft(cn)),It(e,4.2,2.75,3.6,0,1.88,0,ft("#b8cfae")),Mn(e,4.9,1.7,4.3,0,3.3,0,ft(Qe,{flatShading:!0})),Oe(e,1.5,1.1,-.7,1.95,1.84),Tn(e,2.1,1.8,1.95),Rn(e,1.15,.55,1.85,.95,1.85),Ln(e,"PINE GIFTS",2.6,.56,0,3.02,1.88,{bg:"#3d6249",accent:"#e9b25c"}),n=An(e,1.4,3.95,-.7,1.6);const a=new xt(new qo(.3,.09,6,12),ft("#2e6b4f"));a.position.set(1.15,1.65,1.95),e.add(a),It(e,.18,.12,.08,1.15,1.35,1.98,ft("#d9513f"))}else if(i==="cabin")It(e,3.9,.45,3.8,0,.22,0,ft(cn)),It(e,3.6,2.15,3.4,0,1.52,0,ft("#b98b62")),Mn(e,4.6,2.15,4.2,0,2.6,0,ft(Qe,{flatShading:!0})),Oe(e,1.15,.95,-.75,1.7,1.74),Tn(e,1.8,1.7,1.7),Rn(e,.85,.45,1.75,.85,1.7),n=An(e,1.05,3.7,-.55,1.5),It(e,2.1,.14,.7,0,.58,2,ft(Ds)),It(e,2.2,.1,.75,0,.68,2,ft(Qe));else if(i==="hostel"){It(e,7.2,.55,5,0,.28,0,ft(cn)),It(e,6.8,3.4,4.6,0,2,0,ft("#c69a6a")),Mn(e,7.6,1.9,5.4,0,3.7,0,ft(Qe,{flatShading:!0})),Wl(e,4,1,-2.25,1.5,2.1,1.2,2.34,.82,.95),Tn(e,3.4,2.3,2.1,2),Rn(e,-1.4,.55,2.38,1,1.95),Ln(e,"PINE HOSTEL",3.1,.58,0,3.3,2.38,{bg:"#6b4a34",accent:"#e9b25c"}),n=An(e,-2.4,4.4,-.9,2),It(e,2.4,.14,1.1,.9,.55,3,ft(Ds));for(const a of[0,1.8])It(e,.12,.55,.12,a,.28,3.4,ft(Bs))}else if(i==="pizzeria"){It(e,5.4,.55,4.3,0,.28,0,ft(cn)),It(e,5,2.8,3.9,0,1.9,0,ft("#e7c9a4")),Mn(e,5.7,1.7,4.6,0,3.3,0,ft(Qe,{flatShading:!0}));for(let a=0;a<6;a++)It(e,.8,.11,.95,-1.95+a*.78,2.75,2.22,ft(a%2?"#fff1dc":"#c94c38"),{rotX:.17});Oe(e,1.5,1.05,-1.1,1.9,1.99),Oe(e,1.1,1.05,1.55,1.9,1.99),Tn(e,2.5,1.95,1.9),Rn(e,.35,.55,2.02,.9,1.85),Ln(e,"SLICE STATION",3,.56,0,3.1,2,{bg:"#7b332a",accent:"#f0b45a"}),n=An(e,-1.75,4.15,-.8,1.8)}else if(i==="brewpub"){It(e,6.2,.65,4.8,0,.32,0,ft(cn)),It(e,5.8,3.1,4.4,0,2.15,0,ft("#7a5638")),Mn(e,6.6,2.1,5.2,0,3.7,0,ft(Qe,{flatShading:!0})),Oe(e,1.35,1.1,-1.5,2,2.24),Oe(e,1.35,1.1,1.5,2,2.24),Tn(e,2.9,2.2,2),Rn(e,0,.65,2.28,1.05,1.9),Ln(e,"TIMBER BREW PUB",3.4,.58,0,3.35,2.28,{bg:"#4a3524",accent:"#f0b45a"}),n=An(e,2,4.4,-.8,2.1);for(const a of[-2.2,2.2]){const r=new xt(new Ot(.45,.45,.95,10),ft("#8a5a36"));r.position.set(a,.95,3.1),r.castShadow=!0,e.add(r),It(e,.98,.08,.98,a,1.32,3.1,ft("#4a3524"))}}else if(i==="outfitters")It(e,5,.55,4.1,0,.28,0,ft(cn)),It(e,4.6,3,3.7,0,1.98,0,ft("#d8dce8")),Mn(e,5.3,1.5,4.4,0,3.5,0,ft(Qe,{flatShading:!0})),It(e,4.7,.45,.2,0,3.05,1.92,ft("#6f7fa8")),Oe(e,1.9,1.3,-.85,1.95,1.89),Oe(e,.85,1.3,1.45,1.95,1.89),Tn(e,2.3,1.85,1.95),Rn(e,.55,.55,1.94,.95,1.95),Ln(e,"ALPINE OUTFITTERS",3.4,.55,0,3.32,1.96,{bg:"#4f5f86",accent:"#f0b45a"}),n=An(e,-1.6,4,-.7,1.6);else if(i==="icerink"){const a=new xt(new Ot(7.4,7.4,.12,32),ft("#bfe3ef",{roughness:.15,metalness:.2}));a.scale.set(1,1,.72),a.position.set(0,.12,.6),a.receiveShadow=!0,e.add(a);const r=ft("#7a5a3f");for(let o=0;o<28;o++){const c=o/28*Math.PI*2,l=Math.cos(c)*7.7,h=.6+Math.sin(c)*7.7*.72,u=It(e,.18,.85,.18,l,.48,h,r);u.rotation.y=-c}for(let o=0;o<28;o++){const c=o/28*Math.PI*2,l=(o+1)/28*Math.PI*2,h=(Math.cos(c)+Math.cos(l))*.5*7.7,u=.6+(Math.sin(c)+Math.sin(l))*.5*7.7*.72,d=Math.hypot((Math.cos(l)-Math.cos(c))*7.7,(Math.sin(l)-Math.sin(c))*7.7*.72),f=It(e,d+.1,.14,.12,h,.86,u,ft("#e9d8bd"));f.rotation.y=-Math.atan2((Math.sin(l)-Math.sin(c))*.72,Math.cos(l)-Math.cos(c))}It(e,3.2,.4,2.7,0,.2,7.2,ft(cn)),It(e,2.9,2,2.4,0,1.35,7.2,ft("#c98d58")),Mn(e,3.5,1.25,3,0,2.35,7.2,ft(Qe,{flatShading:!0})),Oe(e,1.1,.8,-.65,1.45,8.42),Rn(e,.8,.4,8.42,.75,1.65),Ln(e,"FROZEN POND",2.5,.48,0,2.85,8.46,{bg:"#3f6f8f",accent:"#e9b25c"}),n=An(e,1,3.2,7.1,1.3);for(const[o,c,l]of[[-3,.5,"#d9513f"],[2.2,-1.8,"#3f82c4"],[3.8,2,"#5a9e6f"]])It(e,.28,.7,.22,o,.65,c,ft(l)),It(e,.2,.24,.2,o,1.12,c,ft("#f2c9a5"))}else if(i==="skischool"){It(e,5.4,.55,4.3,0,.28,0,ft(cn)),It(e,5,2.8,3.9,0,1.9,0,ft("#9fc4b0")),Mn(e,5.7,1.75,4.6,0,3.3,0,ft(Qe,{flatShading:!0})),Oe(e,1.6,1.05,-1.1,1.95,1.99),Oe(e,1,1.05,1.5,1.95,1.99),Tn(e,2.5,1.95,1.95),Rn(e,.2,.55,2,.95,1.85),Ln(e,"SKI SCHOOL",2.8,.56,0,3.1,2,{bg:"#2f6b55",accent:"#f0b45a"}),n=An(e,-1.7,4.15,-.8,1.7);for(const a of[-2.9,2.9])It(e,.09,2,.09,a,1,3.1,ft(Bs)),It(e,.65,.42,.05,a+.3,1.85,3.1,ft("#e8783c"))}else if(i==="spa"){It(e,6.4,.7,5,0,.35,0,ft(cn)),It(e,6,2.8,4.6,0,2.1,0,ft("#d9c7cf")),It(e,4.2,1.7,3.2,0,4.35,0,ft("#c4a9b5")),Mn(e,5,1.5,4,0,5.2,0,ft(Qe,{flatShading:!0})),It(e,5.4,.16,.85,0,3.5,2.55,ft("#7a5a3f")),Oe(e,1.9,1.25,-1.45,2.15,2.34),Oe(e,1.9,1.25,1.45,2.15,2.34),Tn(e,3,2.3,2.15),Rn(e,0,.7,2.36,1.05,1.95),Ln(e,"PINE SPA & SAUNA",3.4,.58,0,4,2.38,{bg:"#5a4a62",accent:"#f0b45a"}),n=An(e,-2.1,4.7,-.9,2);const a=new xt(new Ot(1,1,.75,14),ft("#8a7a6c"));a.position.set(2.2,.85,3.3),e.add(a);const r=new xt(new Ot(.82,.82,.08,14),ft("#8fd0e0",{roughness:.15}));r.position.set(2.2,1.24,3.3),e.add(r)}else if(i==="cinema"){It(e,7.2,.65,5.2,0,.32,0,ft(cn)),It(e,6.8,3.6,4.8,0,2.4,0,ft("#7d6f95")),It(e,5.6,1,4,0,4.7,0,ft("#6b5f82")),Mn(e,6.4,1.2,4.4,0,5.2,0,ft(Qe,{flatShading:!0})),It(e,5.8,1,.22,0,3.45,2.52,ft("#3a3048"));for(let a=0;a<9;a++)It(e,.2,.2,.1,-2.4+a*.6,3.78,2.66,ft("#ffe08a",{emissive:"#ffb347",emissiveIntensity:1.1}));Ln(e,"COZY CINEMA",4.2,.62,0,3.42,2.66,{bg:"#2f2740",accent:"#f0b45a"}),Oe(e,1.4,1.15,-1.75,1.9,2.44),Oe(e,1.4,1.15,1.75,1.9,2.44),Tn(e,3.4,2.4,1.9),Rn(e,0,.65,2.48,1.35,2.05),It(e,1.1,.55,.6,-2.6,.9,3.25,ft("#d9513f")),It(e,1.2,.08,.7,-2.6,1.2,3.25,ft("#fff1dc")),n=An(e,2.3,5.2,-.9,1.8)}else if(i==="grandhotel"){It(e,12.6,1,8.4,0,.5,0,ft(cn)),It(e,12,6.6,7.8,0,4.1,0,ft("#ecd3b0")),It(e,10.8,3,6.8,0,8.9,0,ft("#dfc09a")),It(e,3.2,2,3,0,11.2,0,ft("#d3b48e")),Mn(e,13,2.6,8.8,0,10.4,0,ft(Qe,{flatShading:!0})),Mn(e,3.8,1.8,3.6,0,12.2,0,ft(Qe,{flatShading:!0})),Wl(e,7,2,-4.5,1.5,2.35,2.15,3.93,.92,1.12),Wl(e,5,1,-3,1.5,8.4,1.2,3.43,.85,1),Tn(e,6,3.9,2.35,3),Tn(e,5.4,3.4,8.4,2),Rn(e,0,1,3.96,1.55,2.3),It(e,3,.3,1.4,0,.15,4.7,ft(cn)),It(e,4.6,.25,1.8,0,3.15,4.5,ft("#7a5a3f")),Ln(e,"GRAND ALPINE PALACE",6.4,.9,0,4.25,3.98,{bg:"#6b4a34",accent:"#e9b25c"});for(const a of[-5.4,5.4])It(e,.12,3.4,.12,a,12,3.6,ft(Bs)),It(e,1,.6,.06,a+.45,13.3,3.6,ft("#d9513f"));n=An(e,4.2,11,-1.6,2.8)}else if(i==="villas"){for(const[o,c,l]of[[-3.6,1.6,1],[3.2,-1.2,1.05],[.4,3.4,.85]]){const h=3.8*l,u=3.4*l;It(e,h+.5,.45,u+.5,o,.22,c,ft(cn)),It(e,h,2.4,u,o,1.65,c,ft("#b98b62")),Mn(e,h+1,2,u+.9,o,2.85,c,ft(Qe,{flatShading:!0})),Oe(e,.95*l,.9*l,o-.85*l,1.8,c+u/2+.04),Oe(e,.95*l,.9*l,o+.85*l,1.8,c+u/2+.04),Rn(e,o,.45,c+u/2+.05,.8*l,1.65*l),An(e,o+h*.25,3.5,c-u*.2,1.5*l)}It(e,4.4,.35,2.4,0,.4,5.2,ft("#7a5a3f"));const a=new xt(new Ot(.85,.85,.65,12),ft("#8a7a6c"));a.position.set(0,.9,5.2),e.add(a);const r=new xt(new Ot(.7,.7,.07,12),ft("#8fd0e0",{roughness:.15}));r.position.set(0,1.24,5.2),e.add(r),Ln(e,"SUMMIT VILLAS",3.2,.56,0,2.6,6.45,{bg:"#6b4a34",accent:"#e9b25c"}),n=new N(-3.6+.95,5.2,1.6-.7)}else It(e,4.6,.5,3.9,0,.25,0,ft(cn)),It(e,4.2,2.6,3.5,0,1.8,0,ft(t.color)),Mn(e,4.9,1.6,4.2,0,3.1,0,ft(Qe,{flatShading:!0})),Oe(e,1.5,1,-.6,1.85,1.79),Tn(e,2.1,1.75,1.85),Rn(e,1.15,.5,1.8,.9,1.8),Ln(e,t.name.toUpperCase(),2.8,.55,0,2.95,1.84,{bg:"#6b4a34",accent:"#e9b25c"}),n=An(e,1.3,3.8,-.7,1.6);const s=$1(e);return s.traverse(a=>{if(a.isMesh){const r=a.material&&a.material.map;a.castShadow=!r,a.receiveShadow=!r}}),{group:s,chimneyLocal:n,def:t}}function Y1(i){const{group:t,def:e}=vf(i);t.traverse(s=>{s.isMesh&&(s.castShadow=!1,s.receiveShadow=!1,s.material=s.material.clone(),s.material.transparent=!0,s.material.opacity=.58,s.material.depthWrite=!1)});const n=new xt(new Xo(e.radius-.35,e.radius,40),new Ge({color:5230714,transparent:!0,opacity:.85,side:je,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.22,t.add(n),{group:t,ring:n,def:e}}function _f(i,t,e,n,s,a=[],r=null){const o=qn[i];if(!o)return{valid:!1,reason:"Unknown building."};const c=(r?.maxX??he.startMaxX)-4;if(Math.abs(t)>c)return{valid:!1,reason:"Build closer to the village center."};if(e<100||e>188)return{valid:!1,reason:"Buildings belong in the flat village area near the base."};if(Xc(t,e)>14)return{valid:!1,reason:"The ground is too steep here."};if(pi(t,e,-4,119)<o.radius+3.6)return{valid:!1,reason:"Too close to the campfire."};if(pi(t,e,0,145)<o.radius+4.5)return{valid:!1,reason:"Too close to the welcome sign."};if(pi(t,e,32,186.4)<o.radius+3.9)return{valid:!1,reason:"Too close to the trail map board."};const l=o.radius*.75;if(((t+46)/(13+l))**2+((e-126)/(8+l))**2<1)return{valid:!1,reason:"That spot is on the frozen pond."};for(const h of n){const u=qn[h.type];if(pi(t,e,h.x,h.z)<Math.max(2.6,o.radius+u.radius-1.6))return{valid:!1,reason:"Too close to another building."}}for(const h of a||[])if(pi(t,e,h.base.x,h.base.z)<o.radius+6||pi(t,e,h.top.x,h.top.z)<o.radius+6)return{valid:!1,reason:"Too close to a lift station."};if(s){for(const h of s)if(!(h.points.length<2)&&mf(h,t,e)<o.radius+(h.halfWidth??8.4)+.8)return{valid:!1,reason:"A ski run passes through here."}}return{valid:!0,reason:""}}const _o=3;function bs(i){const t=qn[i.type],e=Math.min(_o,Math.max(1,i.level||1)),n=1+(e-1)*.35;return{def:t,level:e,income:t.income*n,appeal:Math.round(t.appeal*n),capacity:Math.round(t.capacity*n),upgradeCost:e>=_o?0:Math.round(t.cost*.55*e/10)*10,nextLevel:e<_o?e+1:null}}let Z1=1;class K1{constructor(t,e){this.scene=t,this.world=e,this.buildings=[],this.ghost=null,this.ghostType=null}startGhost(t){this.hideGhost(),this.ghost=Y1(t),this.ghostType=t,this.scene.add(this.ghost.group)}updateGhost(t,e,n){if(!this.ghost)return;const s=gt(t,e);this.ghost.group.position.set(t,s,e);const a=Math.max(-.45,Math.min(.45,-t*.01));this.ghost.group.rotation.y=a,this.ghost.ring.material.color.setHex(n?5230714:14702154)}hideGhost(){this.ghost&&(this.scene.remove(this.ghost.group),this.ghost.group.traverse(t=>{t.isMesh&&(t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose())}),this.ghost=null,this.ghostType=null)}place(t,e,n,s,a={}){const{group:r,chimneyLocal:o,def:c}=vf(t),l=gt(e,n);r.position.set(e,l,n),r.rotation.y=s,this.scene.add(r);const h={id:Z1++,type:t,x:e,z:n,rot:s,y:l,def:c,group:r,incomeTimer:a.incomeTimer??1+Math.random()*1.5,smokeEmitters:[],saved:!!a.saved,guestsServed:a.guestsServed??0,totalEarned:a.totalEarned??0,builtDay:a.builtDay??1,level:a.level??1};if(o){const u=o.x,d=o.y,f=o.z,p=Math.cos(s),x=Math.sin(s),m=e+u*p+f*x,g=n-u*x+f*p,v=this.world.addSmokeEmitter({x:m,y:l+d,z:g},2);h.smokeEmitters.push(v)}return this.buildings.push(h),this.world.pruneAt(e,n,c.radius+2.5),h}remove(t){const e=this.buildings.indexOf(t);if(!(e<0)){this.buildings.splice(e,1);for(const n of t.smokeEmitters)this.world.removeSmokeEmitter(n);this.scene.remove(t.group),t.group.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.dispose()})}}clear(){for(const t of[...this.buildings])this.remove(t)}findById(t){return this.buildings.find(e=>e.id===t)}}const sd={queue:40,footpath:30},ad=2.5,lo=48,J1=3,Xl=70,Q1=.6,rd=1.25,od=22,ld=600;let j1=1;function cd(i,t,e,n,s,a){const r=n-i,o=s-t,c=a-e,l=Math.hypot(r,o,c)||.001,h=new H(.06,.06,l),u=new N(r/l,o/l,c/l),d=new gi().setFromUnitVectors(new N(0,0,1),u);return h.applyQuaternion(d),h.translate((i+n)/2,(t+s)/2,(e+a)/2),h}function tM(i,t,e){const n=[];for(let c=0;c<i.length-1;c++){const l=i[c],h=i[c+1],u=Math.hypot(h.x-l.x,h.z-l.z),d=Math.max(1,Math.ceil(u/2.4));for(let f=0;f<d;f++){const p=f/d;n.push({x:l.x+(h.x-l.x)*p,z:l.z+(h.z-l.z)*p})}}const s=i[i.length-1];n.push({x:s.x,z:s.z});const a=[],r=[];for(let c=0;c<n.length;c++){const l=n[c],h=n[Math.max(0,c-1)],u=n[Math.min(n.length-1,c+1)];let d=u.x-h.x,f=u.z-h.z;const p=Math.hypot(d,f)||1;d/=p,f/=p;const x=f,m=-d,g=gt(l.x,l.z)+e;if(a.push(l.x+x*t,g,l.z+m*t),a.push(l.x-x*t,g,l.z-m*t),c<n.length-1){const v=c*2,b=v+1,y=v+2,w=v+3;r.push(v,b,y,b,w,y)}}const o=new ue;return o.setAttribute("position",new ne(a,3)),o.setIndex(r),o.computeVertexNormals(),o}function eM(i){let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e].x-i[e-1].x,i[e].z-i[e-1].z);return t}class nM{constructor(t,e=null){this.scene=t,this.world=e,this.paths=[],this.group=new Se,this.group.name="paths",t.add(this.group),this._queueByLift=new Map,this._walkCache=new Map,this._dummy=new qe,this.poleMat=new Kn({vertexColors:!0,roughness:.82,metalness:.02}),this.ribbonMat=new Kn({color:"#eadfc7",roughness:.98,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.previewGroup=new Se,this.previewGroup.visible=!1,t.add(this.previewGroup),this.previewLineMat=new Ra({color:4572294,transparent:!0,opacity:.95}),this.previewLine=new Ho(new ue,this.previewLineMat),this.previewLine.frustumCulled=!1,this.previewGroup.add(this.previewLine),this.previewDots=new is(new H(.18,1.3,.18),new Kn({color:16777215,roughness:.8}),lo+1),this.previewDots.count=0,this.previewDots.frustumCulled=!1,this.previewGroup.add(this.previewDots)}_reindex(){this._queueByLift=new Map;for(const t of this.paths)t.kind==="queue"&&t.liftId!=null&&this._queueByLift.set(t.liftId,t);this._walkCache.clear()}costFor(t,e){return Math.max(0,e)*(sd[t]??sd.footpath)}measure(t){return eM(t)}findQueueLift(t,e,n,s=Xl){let a=null,r=1/0;for(const o of n||[]){if(!o.open)continue;const c=Math.hypot(o.base.x-t,o.base.z-e);c<=s&&c<r&&(r=c,a=o)}return a}checkPole(t,e,n,s,a={}){const r=a.bounds||{minZ:-230,maxX:250},o=r.maxX-4,c=r.minZ+4;if(Math.abs(e)>o||n<c||n>190)return{valid:!1,reason:"Keep poles inside the open mountain area."};if(s.length>=lo)return{valid:!1,reason:`A line can have at most ${lo} poles — finish it first.`};if(s.length>0){const l=s[s.length-1];if(Math.hypot(e-l.x,n-l.z)<ad)return{valid:!1,reason:`Leave a little space between poles (at least ${ad} m).`}}for(const l of a.buildings||[])if(Math.hypot(e-l.x,n-l.z)<(l.def?.radius??4.5)+.9)return{valid:!1,reason:`${l.def?.name||"A building"} is in the way — plant the pole further out.`};for(const l of a.lifts||[])if(Math.hypot(e-l.base.x,n-l.base.z)<4.4||Math.hypot(e-l.top.x,n-l.top.z)<4.4)return{valid:!1,reason:"Too close to a lift station — step back a little."};return t==="queue"&&s.length===0&&!this.findQueueLift(e,n,a.lifts)?{valid:!1,reason:`Start the queue line within ${Xl} m of a lift base station.`}:{valid:!0,reason:""}}validatePath(t,e,n={}){const s=e.length,a=this.costFor(t,s),r=this.measure(e);if(s<2)return{valid:!1,reason:"Plant at least two poles to finish the line.",poles:s,length:r,cost:a};if(r<J1)return{valid:!1,reason:"Stretch the line out a bit — at least 3 m from end to end.",poles:s,length:r,cost:a};let o=null;return t==="queue"&&(o=this.findQueueLift(e[0].x,e[0].z,n.lifts),!o)?{valid:!1,reason:`Start the queue line within ${Xl} m of a lift base station.`,poles:s,length:r,cost:a}:{valid:!0,reason:"",poles:s,length:r,cost:a,lift:o}}_prepareQueueLine(t,e){const n=t.points,s=n[0],a=n[n.length-1],r=Math.hypot(s.x-e.base.x,s.z-e.base.z),c=Math.hypot(a.x-e.base.x,a.z-e.base.z)<r?[...n].reverse():n.slice();t._frontPts=c;const l=[0];for(let h=1;h<c.length;h++)l.push(l[h-1]+Math.hypot(c[h].x-c[h-1].x,c[h].z-c[h-1].z));t._cum=l,t._total=l[l.length-1]}createPath(t,e,n={}){if(!Array.isArray(e)||e.length<2)return null;const s=e.map(o=>({x:o.x,z:o.z}));let a=n.lift||null;if(t==="queue"){if(a||(a=this.findQueueLift(s[0].x,s[0].z,n.lifts||[])),!a)return null;const o=this.queueLineFor(a);o&&this.removePath(o.id)}const r={id:j1++,kind:t==="queue"?"queue":"footpath",liftId:a?.id??null,liftName:a?.name??n.liftName??null,points:s,cost:n.free?0:this.costFor(t,s.length),mesh:null,_frontPts:null,_cum:null,_total:0};return r.kind==="queue"&&a&&this._prepareQueueLine(r,a),r.mesh=this.buildMesh(r),this.group.add(r.mesh),this.paths.push(r),this._reindex(),r}buildMesh(t){const e=new Se;e.name=`path-${t.id}`;const n=t.points,s=[];if(t.kind==="footpath"){const a=new xt(tM(n,rd,.07),this.ribbonMat);a.receiveShadow=!0,e.add(a);const r=rd-.1;for(let o=0;o<n.length;o++){const c=n[o],l=n[Math.max(0,o-1)],h=n[Math.min(n.length-1,o+1)];let u=h.x-l.x,d=h.z-l.z;const f=Math.hypot(u,d)||1;u/=f,d/=f;const p=c.x+d*r,x=c.z-u*r,m=gt(p,x);s.push({geo:new H(.13,1,.13).translate(p,m+.5,x),color:"#7a5236"}),s.push({geo:new H(.17,.1,.17).translate(p,m+.86,x),color:"#e8783c"}),s.push({geo:new H(.2,.07,.2).translate(p,m+1.02,x),color:"#f4f8fc"})}}else{const a=n.map(r=>gt(r.x,r.z));for(let r=0;r<n.length;r++){const o=n[r],c=a[r];s.push({geo:new H(.16,1.25,.16).translate(o.x,c+.625,o.z),color:"#7a5236"}),s.push({geo:new H(.26,.1,.26).translate(o.x,c+.05,o.z),color:"#5b616b"}),s.push({geo:new H(.24,.08,.24).translate(o.x,c+1.28,o.z),color:"#f4f8fc"})}for(let r=0;r<n.length-1;r++){const o=n[r],c=n[r+1],l=a[r]+1.02,h=a[r+1]+1.02,u=(o.x+c.x)/2,d=(l+h)/2-.14,f=(o.z+c.z)/2;s.push({geo:cd(o.x,l,o.z,u,d,f),color:"#d4523a"}),s.push({geo:cd(u,d,f,c.x,h,c.z),color:"#d4523a"})}}if(s.length){const a=ve(s);for(const o of s)o.geo.dispose();const r=new xt(a,this.poleMat);r.castShadow=!0,r.receiveShadow=!0,e.add(r)}return e}removePath(t){const e=this.paths.findIndex(s=>s.id===t);if(e<0)return!1;const n=this.paths[e];return this.paths.splice(e,1),n.mesh&&(this.group.remove(n.mesh),n.mesh.traverse(s=>{s.geometry&&s.geometry.dispose()})),this._reindex(),!0}removeQueueLinesForLift(t){const e=this.paths.filter(n=>n.kind==="queue"&&n.liftId===t);for(const n of e)this.removePath(n.id);return e.length}clear(){for(const t of this.paths)t.mesh&&(this.group.remove(t.mesh),t.mesh.traverse(e=>{e.geometry&&e.geometry.dispose()}));this.paths=[],this._reindex()}queueLineFor(t){return t&&this._queueByLift.get(t.id)||null}queueSlot(t,e,n,s){const a=this._queueByLift.get(t.id);if(!a||!a._frontPts||a._frontPts.length<2)return!1;const r=a._frontPts,o=a._cum,c=a._total,l=Q1+e*n;if(l<=c){let h=1;for(;h<o.length-1&&o[h]<l;)h++;const u=r[h-1],d=r[h],f=o[h]-o[h-1]||1,p=Math.max(0,Math.min(1,(l-o[h-1])/f));s.set(u.x+(d.x-u.x)*p,0,u.z+(d.z-u.z)*p)}else{const h=r.length,u=r[h-2],d=r[h-1],f=d.x-u.x,p=d.z-u.z,x=Math.hypot(f,p)||1,m=l-c;s.set(d.x+f/x*m,0,d.z+p/x*m)}return!0}findWalkRoute(t,e,n,s){const a=this.paths.filter(E=>E.kind==="footpath"&&E.points.length>=2);if(!a.length)return null;const r=Math.hypot(n-t,s-e);if(r<5)return null;const o=`${Math.round(t/1.5)},${Math.round(e/1.5)}|${Math.round(n/1.5)},${Math.round(s/1.5)}`;if(this._walkCache.has(o))return this._walkCache.get(o);const c=[],l=[];for(const E of a){const _=[];for(const M of E.points)_.push(c.length),c.push({x:M.x,z:M.z});l.push(_)}const h=c.length,u=Array.from({length:h},()=>[]),d=(E,_,M)=>{u[E].push({to:_,w:M}),u[_].push({to:E,w:M})};for(let E=0;E<a.length;E++){const _=l[E];for(let M=0;M<_.length-1;M++){const R=c[_[M]],C=c[_[M+1]];d(_[M],_[M+1],Math.hypot(C.x-R.x,C.z-R.z))}}for(let E=0;E<a.length;E++)for(let _=E+1;_<a.length;_++){const M=l[E],R=l[_];for(const C of M)for(const L of R){const U=Math.hypot(c[C].x-c[L].x,c[C].z-c[L].z);U<=5&&d(C,L,U)}}const f=new Array(h).fill(1/0),p=new Array(h).fill(1/0);for(let E=0;E<a.length;E++){const _=l[E];let M=-1,R=1/0,C=-1,L=1/0;for(const U of _){const G=Math.hypot(c[U].x-t,c[U].z-e);G<R&&(R=G,M=U);const I=Math.hypot(c[U].x-n,c[U].z-s);I<L&&(L=I,C=U)}R<=od&&(f[M]=R),L<=od&&(p[C]=L)}const x=new Array(h).fill(1/0),m=new Array(h).fill(-1),g=new Array(h).fill(!1);let v=!1;for(let E=0;E<h;E++)f[E]<1/0&&(x[E]=f[E],v=!0);if(!v)return this._walkCache.size>=ld&&this._walkCache.clear(),this._walkCache.set(o,null),null;let b=-1,y=1/0;for(let E=0;E<h;E++){let _=-1,M=1/0;for(let C=0;C<h;C++)!g[C]&&x[C]<M&&(M=x[C],_=C);if(_<0)break;g[_]=!0;const R=p[_];R<1/0&&M+R<y&&(y=M+R,b=_);for(const C of u[_]){const L=M+C.w;L<x[C.to]&&(x[C.to]=L,m[C.to]=_)}}let w=null;if(b>=0&&y<=r*2.4+30){const E=[];let _=b;for(;_>=0;)E.push({x:c[_].x,z:c[_].z}),_=m[_];E.reverse(),w=E}return this._walkCache.size>=ld&&this._walkCache.clear(),this._walkCache.set(o,w),w}summaries(){return this.paths.map(t=>({id:t.id,kind:t.kind,poles:t.points.length,length:this.measure(t.points),liftName:t.liftName||null}))}showPreview(t,e,n,s=!0){this.previewGroup.visible=!0;const a=n?[...e,n]:e,r=[],o=t==="queue"?1.02:.22;for(const l of a)r.push(l.x,gt(l.x,l.z)+o,l.z);if(r.length>=6){this.previewLine.geometry.dispose();const l=new ue;l.setAttribute("position",new ne(r,3)),this.previewLine.geometry=l,this.previewLine.visible=!0}else this.previewLine.visible=!1;this.previewLineMat.color.setHex(s===!1?14702154:4572294),this.previewDots.material.color.setHex(s===!1?14702154:16777215);let c=0;for(const l of a){if(c>=lo+1)break;this._dummy.position.set(l.x,gt(l.x,l.z)+.65,l.z),this._dummy.rotation.set(0,0,0),this._dummy.scale.setScalar(1),this._dummy.updateMatrix(),this.previewDots.setMatrixAt(c++,this._dummy.matrix)}this.previewDots.count=c,this.previewDots.instanceMatrix.needsUpdate=!0}hidePreview(){this.previewGroup.visible=!1,this.previewLine.visible=!1,this.previewDots.count=0}}function Oo({length:i=1.78,width:t=.115,waist:e=.078,thickness:n=.024,noseRise:s=.15,tailRise:a=.03,camber:r=.018,topColor:o="#e2604a",stripeColor:c="#fff1dc",baseColor:l="#1b1f27",edgeColor:h="#303640",stripeRatio:u=.28,segments:d=26,noseStart:f=.68,tailEnd:p=.16}={}){const x=[],m=[],g=[],v=new Dt(o),b=new Dt(c),y=new Dt(l),w=new Dt(h),E=d+1,_=[];for(let U=0;U<E;U++){const G=U/d,I=-i/2+G*i,V=Math.pow(Math.max(0,Math.sin(Math.PI*_e(G,0,1))),.32),Z=We(.45,.95,G),W=1-We(.05,.45,G),rt=e/t,Q=rt+(1-rt)*Z+(.94-rt)*W,j=Math.max(.006,t*.5*Q*V),z=s*Math.pow(We(f,1,G),1.55),st=a*Math.pow(1-We(0,p,G),1.45),ht=r*Math.sin(Math.PI*G),q=z+st+ht;_.push({z:I,halfW:j,yCenter:q})}const M=n/2,R=(U,G,I,V)=>{x.push(U,G,I),m.push(V.r,V.g,V.b)};for(const U of _){const{z:G,halfW:I,yCenter:V}=U,Z=V+M,W=V-M,rt=I*u;R(-I,Z,G,v),R(-rt,Z,G,b),R(rt,Z,G,b),R(I,Z,G,v),R(-I,W,G,y),R(I,W,G,y),R(-I,Z,G,w),R(-I,W,G,w),R(I,Z,G,w),R(I,W,G,w)}const C=10;for(let U=0;U<E-1;U++){const G=U*C,I=(U+1)*C;for(let V=0;V<3;V++)g.push(G+V,I+V,G+V+1,G+V+1,I+V,I+V+1);g.push(G+4,G+5,I+4,G+5,I+5,I+4),g.push(G+6,G+7,I+6,G+7,I+7,I+6),g.push(G+8,I+8,G+9,G+9,I+8,I+9)}const L=new ue;return L.setAttribute("position",new ne(x,3)),L.setAttribute("color",new ne(m,3)),L.setIndex(g),L.computeVertexNormals(),L.computeBoundingSphere(),L}const Vs=new Kn({vertexColors:!0,roughness:.5,metalness:.12});function iM(i,t,e,n="#262b35",s="#f0b45a"){const a=[];a.push({geo:new H(.075,.012,.32).translate(t,.066,e),color:"#20252e"}),a.push({geo:new H(.105,.034,.075).translate(t,.086,e+.15),color:"#303744"}),a.push({geo:new H(.026,.055,.06).translate(t-.048,.105,e+.15),color:n}),a.push({geo:new H(.026,.055,.06).translate(t+.048,.105,e+.15),color:n}),a.push({geo:new H(.1,.04,.1).translate(t,.09,e-.15),color:n}),a.push({geo:new H(.085,.062,.035).translate(t,.12,e-.18),color:"#3a4250"}),a.push({geo:new H(.022,.03,.09).translate(t,.15,e-.15),color:s}),a.push({geo:new H(.018,.06,.03).translate(t-.07,.075,e-.11),color:"#1c2028"}),a.push({geo:new H(.018,.06,.03).translate(t+.07,.075,e-.11),color:"#1c2028"}),a.push({geo:new H(.03,.01,.14).translate(t,.075,e),color:s});const r=new xt(ve(a),Vs);r.castShadow=!0,i.add(r)}function Mf({color:i="#e2604a",stripe:t="#fff1dc",length:e=1.78,firstPerson:n=!1}={}){const s=new Se;s.name="skis";for(const a of[-.165,.165]){const r=Oo({length:e,width:.12,waist:.076,thickness:.024,noseRise:n?.17:.15,tailRise:.03,camber:.018,topColor:i,stripeColor:t,stripeRatio:n?.2:.14,segments:26}),o=new xt(r,Vs);o.position.x=a,o.position.y=.025,o.castShadow=!0,s.add(o),iM(s,a,.03,"#262b35","#f0b45a");const c=[{geo:new H(.086,.03,.075).rotateX(-.34).translate(a,.195,e/2-.06),color:"#252b36"}],l=new xt(ve(c),Vs);l.castShadow=!1,s.add(l)}return s}function yf({color:i="#e2604a",stripe:t="#fff1dc",length:e=1.58,firstPerson:n=!1}={}){const s=new Se;s.name="snowboard";const a=Oo({length:e,width:.31,waist:.268,thickness:.019,noseRise:.2,tailRise:.13,camber:.014,topColor:i,stripeColor:t,stripeRatio:n?.22:.17,segments:30,noseStart:.68,tailEnd:.2}),r=new xt(a,Vs);r.position.y=.02,r.castShadow=!0,s.add(r);const o=[];for(const l of[-.26,.26])o.push({geo:new H(.25,.03,.2).translate(0,.058,l),color:"#252b36"}),o.push({geo:new H(.21,.012,.15).translate(0,.078,l),color:"#3b4352"}),o.push({geo:new H(.23,.16,.03).rotateX(-.2).translate(0,.14,l-.105),color:"#343c49"}),o.push({geo:new H(.19,.03,.02).rotateX(-.2).translate(0,.2,l-.12),color:"#f0b45a"}),o.push({geo:new H(.028,.09,.2).translate(-.132,.1,l),color:"#f0b45a"}),o.push({geo:new H(.028,.09,.2).translate(.132,.1,l),color:"#f0b45a"}),o.push({geo:new H(.26,.032,.055).translate(0,.175,l-.025),color:"#1e232c"}),o.push({geo:new H(.25,.028,.05).translate(0,.15,l+.075),color:"#1e232c"});const c=new xt(ve(o),Vs);if(c.castShadow=!0,s.add(c),n){const l=[];l.push({geo:new H(.18,.16,.34).translate(0,.19,.26),color:"#4a3a2f"}),l.push({geo:new H(.19,.055,.37).translate(0,.105,.26),color:"#d8d2c8"}),l.push({geo:new H(.2,.06,.19).translate(0,.285,.26-.02),color:"#2f3542"}),l.push({geo:new H(.185,.045,.16).translate(0,.325,.26-.02),color:"#35455f"}),l.push({geo:new H(.2,.03,.075).translate(0,.215,.26+.02),color:"#1e232c"}),l.push({geo:new H(.2,.03,.06).translate(0,.185,.26+.12),color:"#1e232c"}),l.push({geo:new H(.03,.09,.36).translate(.095,.22,.26),color:"#f0b45a"}),l.push({geo:new H(.03,.09,.36).translate(-.095,.22,.26),color:"#f0b45a"}),l.push({geo:new H(.17,.09,.07).translate(0,.16,.26+.175),color:"#2f3542"});const u=new xt(ve(l),Vs);u.castShadow=!0,s.add(u)}return s}function qc({length:i=1.16,color:t="#303642",gripColor:e="#e8783c",basketColor:n="#2a303b"}={}){const s=new Se,a=[];a.push({geo:new Ot(.009,.011,i*.55,6).translate(0,-i*.275,0),color:t}),a.push({geo:new Ot(.011,.0075,i*.45,6).translate(0,-i*.775,0),color:t}),a.push({geo:new Ot(.023,.021,.19,8).translate(0,.065,0),color:e}),a.push({geo:new Ot(.026,.024,.035,8).translate(0,.175,0),color:"#2a303b"}),a.push({geo:new H(.012,.19,.05).translate(.03,.07,0),color:"#f4ead8"}),a.push({geo:new H(.012,.11,.04).rotateX(.35).translate(.03,-.02,.03),color:"#f4ead8"});const r=-i+.14;a.push({geo:new Ot(.062,.058,.018,10).translate(0,r,0),color:n}),a.push({geo:new Ot(.034,.05,.055,8).translate(0,r+.05,0),color:n}),a.push({geo:new H(.125,.016,.014).translate(0,r,0),color:n}),a.push({geo:new H(.014,.016,.125).translate(0,r,0),color:n}),a.push({geo:new ji(.011,.1,6).rotateX(Math.PI).translate(0,-i-.025,0),color:"#aeb6c2"});const o=new xt(ve(a),Vs);return o.castShadow=!0,s.add(o),s}const sM=0,Zo=1,hd=2,ud=3,aM=4,rM=5,Ns=6,bf=.95,oM=new Set(["platter","chair","express","gondola"]),$s=[{jacket:"#d4a02c",beanie:"#f4ead8",pants:"#2c3b52",skin:"#f2c9a5",ski:"#2f7f86",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#2f8a86",beanie:"#f4ead8",pants:"#343a45",skin:"#e8b58c",ski:"#e6d8bd",accent:"#d4a02c",lens:"#f0b45a"},{jacket:"#b8542f",beanie:"#2f5a45",pants:"#3a4658",skin:"#c98d63",ski:"#d4a02c",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#2c4468",beanie:"#f4ead8",pants:"#343a45",skin:"#8d5f42",ski:"#e6d8bd",accent:"#c95b3e",lens:"#c9e6f2"},{jacket:"#e6d8bd",beanie:"#6e2b3a",pants:"#33483c",skin:"#f5d7bd",ski:"#743042",accent:"#743042",lens:"#f0b45a"},{jacket:"#35634a",beanie:"#f4ead8",pants:"#4a3f36",skin:"#f2c9a5",ski:"#d97a3a",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#743042",beanie:"#e6d8bd",pants:"#2c3b52",skin:"#e8b58c",ski:"#e6d8bd",accent:"#d4a02c",lens:"#f0b45a"},{jacket:"#5c3f73",beanie:"#e6b8c4",pants:"#343a45",skin:"#c98d63",ski:"#8fc9b0",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#5d7fa3",beanie:"#2c4468",pants:"#343a45",skin:"#f5d7bd",ski:"#d97a3a",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#d96a55",beanie:"#2c4468",pants:"#2c3b52",skin:"#8d5f42",ski:"#f4ead8",accent:"#d4a02c",lens:"#f0b45a"},{jacket:"#6f7a45",beanie:"#d4a02c",pants:"#4a3f36",skin:"#e8b58c",ski:"#f4ead8",accent:"#35634a",lens:"#8fd0ea"},{jacket:"#3d444f",beanie:"#d4a02c",pants:"#3a4658",skin:"#f2c9a5",ski:"#d4a02c",accent:"#f4ead8",lens:"#c9e6f2"},{jacket:"#7fb2c9",beanie:"#743042",pants:"#2c3b52",skin:"#c98d63",ski:"#743042",accent:"#f4ead8",lens:"#f0b45a"},{jacket:"#d47a35",beanie:"#33483c",pants:"#343a45",skin:"#f5d7bd",ski:"#2f7f86",accent:"#f4ead8",lens:"#8fd0ea"},{jacket:"#8fa98a",beanie:"#f4ead8",pants:"#33483c",skin:"#e8b58c",ski:"#743042",accent:"#743042",lens:"#8fd0ea"},{jacket:"#8a3545",beanie:"#3d444f",pants:"#343a45",skin:"#8d5f42",ski:"#e6d8bd",accent:"#f4ead8",lens:"#f0b45a"},{jacket:"#335a9a",beanie:"#f4ead8",pants:"#343a45",skin:"#f2c9a5",ski:"#e8c04a",accent:"#2c4468",lens:"#8fd0ea"},{jacket:"#cdb48a",beanie:"#b8542f",pants:"#2c3b52",skin:"#f5d7bd",ski:"#35634a",accent:"#f4ead8",lens:"#f0b45a"}],lM=$s.map(i=>i.jacket);$s.map(i=>i.beanie);$s.map(i=>i.pants);$s.map(i=>i.skin);$s.map(i=>i.ski);const wf=new N(0,1,0),zo="#3b332d",Sf="#cfc8bc",cM="#2b303b",hM="#3a3f49",uM="#2a303b";function wi(i,t){const e=new Dt(i);return e.multiplyScalar(t),e}function co(i,t,e,n,s,a,r,o,c,l=4,h=Zo){const u=s-t,d=a-e,f=r-n,p=Math.hypot(u,d,f)||.001,x=new di(o,Math.max(.01,p-o*2),1,l);x.applyQuaternion(new gi().setFromUnitVectors(wf,new N(u/p,d/p,f/p))),x.translate((t+s)/2,(e+a)/2,(n+r)/2),i.push({geo:x,color:c,bone:h})}function dM(i,t,e,n,s,a=Zo){i(new H(.16,.05,.33).translate(t,e+.025,n+.04),Sf,a),i(new H(.15,.15,.27).translate(t,e+.125,n+.035),zo,a),i(new Ot(.083,.09,.15,5).translate(t,e+.245,n-.01),zo,a),i(new H(.155,.024,.055).translate(t,e+.18,n+.145),s,a)}function fM(i,t,e,n,s,a,r,o,c=Zo){const l=s-t,h=a-e,u=r-n,d=Math.hypot(l,h,u)||.001,f=new N(l/d,h/d,u/d),p=new gi().setFromUnitVectors(wf,f),x=new Ot(.009,.007,d,4,1,!0);x.applyQuaternion(p),x.translate((t+s)/2,(e+a)/2,(n+r)/2),i(x,hM,c);const m=new Ot(.02,.018,.14,4);m.applyQuaternion(p),m.translate(t+f.x*.02,e+f.y*.02,n+f.z*.02),i(m,o,c);const g=s-f.x*.13,v=a-f.y*.13,b=r-f.z*.13,y=new Ot(.055,.055,.02,4);y.applyQuaternion(p),y.translate(g,v,b),i(y,uM,c)}function dd(i,t,e,n,s,a,r="#f4ead8",o="#8fd0ea",c=!1){const l=[],h=!!s,u=h?bf:0,d=(R,C,L=Zo)=>{u&&R.rotateY(u),l.push({geo:R,color:C,bone:L})},f=wi(i,.8);wi(i,1.14);const p=wi(e,.82),x=h?.14:.105,m=h?.2:.145,g=h?.2:.155,v=h?.92:.95,b=h?.53:.54,y=.28,w=h?.14:.1;for(const R of[-1,1]){const C=R<0?hd:ud;co(l,R*x,v,0,R*m,b,w,.088,e,4,C),d(new xe(.082,4,2).translate(R*m,b,w),p,C),co(l,R*m,b,w,R*g,y,.02,.07,e,4,C)}d(new Ot(.18,.19,.2,6).scale(1,1,.74).translate(0,v+.02,-.01),e,sM);for(const R of[-1,1])dM(d,R*g,.045,0,r,R<0?hd:ud);const E=new di(.2,.32,1,6);E.scale(1.12,.94,.74),E.translate(0,1.2,.01),d(E,i),d(new Ot(.222,.242,.18,6).scale(1,1,.76).translate(0,.985,0),i),d(new Ot(.24,.244,.035,6).scale(1,1,.76).translate(0,.9,0),f),d(new xe(.118,4,2).translate(-.215,1.385,0),i),d(new xe(.118,4,2).translate(.215,1.385,0),i),d(new H(.34,.075,.255).translate(0,1.415,0),f),d(new H(.034,.48,.03).translate(0,1.19,.158),r),d(new H(.095,.03,.035).rotateZ(-.18).translate(-.105,1.3,.155),f),d(new H(.095,.03,.035).rotateZ(.18).translate(.105,1.3,.155),f),d(new Ot(.13,.17,.115,6).translate(0,1.46,.005),f),d(new Ot(.105,.115,.05,6).translate(0,1.515,.005),r),d(new xe(.145,5,3).scale(1.18,.72,.8).translate(0,1.43,-.155),f);for(const R of[-1,1]){const C=R<0?aM:rM,L=R*.23,U=1.39,G=R*(h?.43:.335),I=h?1.21:1.17,V=.02,Z=R*(h?.56:.36),W=h?1.02:.96,rt=h?.12:.2;co(l,L,U,0,G,I,V,.068,i,4,C),d(new xe(.064,4,2).translate(G,I,V),f,C),co(l,G,I,V,Z,W,rt,.057,i,4,C),d(new Ot(.062,.066,.07,5).translate(Z,W+.03,rt-.03),f,C),d(new xe(.068,4,2).scale(1,1.12,1.28).translate(Z,W,rt+.015),cM,C),h||fM(d,Z,W,rt,R*.41,.05,-.32,r,C)}d(new Ot(.085,.095,.11,5).translate(0,1.53,0),n),d(new Ot(.115,.135,.11,6).translate(0,1.545,.005),r);const _=1.675,M=new xe(.135,6,4);if(M.scale(.95,1.1,1),M.translate(0,_,.015),d(M,n),d(new xe(.028,4,3).translate(0,_-.02,.145),wi(n,.92)),d(new H(.295,.045,.23).translate(0,_+.03,.005),"#222a36"),d(new H(.245,.095,.075).translate(0,_+.03,.11),"#222a36"),d(new H(.212,.066,.03).translate(0,_+.03,.15),o),d(new H(.16,.018,.02).translate(-.015,_+.048,.163),wi(o,1.25)),c){const R=new xe(.16,6,4,0,Math.PI*2,0,Math.PI*.62);R.scale(1,1.08,1.05),R.translate(0,_+.045,0),d(R,t),d(new H(.25,.032,.1).rotateX(-.22).translate(0,_+.105,.125),wi(t,.82)),d(new H(.018,.19,.035).rotateX(.25).translate(-.125,_-.055,.04),"#222a36"),d(new H(.018,.19,.035).rotateX(.25).translate(.125,_-.055,.04),"#222a36")}else{const R=new xe(.148,5,3,0,Math.PI*2,0,Math.PI/2);R.scale(1,1.14,1.02),R.translate(0,_+.055,0),d(R,t),d(new Ot(.15,.157,.09,6).translate(0,_+.075,0),t),d(new xe(.055,5,3).translate(0,_+.275,0),r)}if(h){const R=Oo({length:1.52,width:.3,waist:.26,thickness:.018,noseRise:.16,tailRise:.1,camber:.01,segments:6,noseStart:.68,tailEnd:.2,topColor:a,stripeColor:r,stripeRatio:.18});R.translate(0,.03,.03),l.push({geo:R,color:a,bone:Ns});for(const C of[-.165,.175])l.push({geo:new H(.24,.05,.19).translate(0,.075,C),color:"#252b36",bone:Ns}),l.push({geo:new H(.21,.04,.045).rotateX(-.2).translate(0,.13,C-.1),color:"#343c49",bone:Ns}),l.push({geo:new H(.255,.028,.05).translate(0,.155,C),color:r,bone:Ns})}else for(const R of[-.155,.155]){const C=Oo({length:1.72,width:.112,waist:.072,thickness:.022,noseRise:.15,tailRise:.035,camber:.016,segments:5,topColor:a,stripeColor:r,stripeRatio:.15});C.translate(R,.022,.1),l.push({geo:C,color:a,bone:Ns}),l.push({geo:new H(.1,.05,.25).translate(R,.065,.03),color:"#2b313c",bone:Ns}),l.push({geo:new H(.035,.02,.26).translate(R,.092,.03),color:r,bone:Ns})}return ve(l)}const er=[];for(let i=0;i<$s.length;i++){const t=$s[i],e=i%3===1;er.push({board:dd(t.jacket,t.beanie,t.pants,t.skin,!0,t.ski,t.accent,t.lens,e),ski:dd(t.jacket,t.beanie,t.pants,t.skin,!1,t.ski,t.accent,t.lens,e)})}function Ef(i){const t=i?bf:0,e=Math.cos(t),n=Math.sin(t),s=(c,l,h)=>new N(c*e+h*n,l,-c*n+h*e),a=i?.14:.105,r=i?.92:.95,o=new Pe({vertexColors:!0,flatShading:!1});return o.onBeforeCompile=c=>{c.uniforms.uWaist={value:s(0,i?.93:.96,0)},c.uniforms.uHipL={value:s(-a,r,0)},c.uniforms.uHipR={value:s(a,r,0)},c.uniforms.uShL={value:s(-.23,1.39,0)},c.uniforms.uShR={value:s(.23,1.39,0)},c.uniforms.uFwdAxis={value:new N(e,0,-n)},c.uniforms.uSideAxis={value:new N(n,0,e)},c.vertexShader=`
attribute float aBone;
attribute vec4 aPose;
attribute vec4 aPose2;
attribute vec4 aPose3;
uniform vec3 uWaist;
uniform vec3 uHipL;
uniform vec3 uHipR;
uniform vec3 uShL;
uniform vec3 uShR;
uniform vec3 uFwdAxis;
uniform vec3 uSideAxis;
vec3 guestRot(vec3 p, vec3 axis, float a) {
  float c = cos(a);
  float s = sin(a);
  return p * c + cross(axis, p) * s + axis * dot(axis, p) * (1.0 - c);
}
`+c.vertexShader,c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      {
        float b = aBone;
        vec3 n = objectNormal;
        if (b > 3.5 && b < 5.5) {
          n = guestRot(n, uFwdAxis, b > 4.5 ? aPose.y : aPose.x);
          n = guestRot(n, uSideAxis, (b > 4.5 ? 1.0 : -1.0) * aPose2.w);
        } else if (b > 1.5 && b < 3.5) {
          n = guestRot(n, uFwdAxis, b > 2.5 ? aPose.w : aPose.z);
        }
        if ((b > 0.5 && b < 1.5) || (b > 3.5 && b < 5.5)) {
          n = guestRot(n, vec3(0.0, 1.0, 0.0), aPose2.z);
          n = guestRot(n, uFwdAxis, aPose2.y);
          n = guestRot(n, vec3(0.0, 0.0, 1.0), aPose2.x);
        }
        objectNormal = n;
      }`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        float b = aBone;
        if (b > 5.5) {
          transformed *= aPose3.z;
          transformed.y += aPose3.x;
          transformed += uSideAxis * aPose3.y;
        } else if (b > 3.5) {
          vec3 sh = b > 4.5 ? uShR : uShL;
          vec3 rel = transformed - sh;
          rel = guestRot(rel, uFwdAxis, b > 4.5 ? aPose.y : aPose.x);
          rel = guestRot(rel, uSideAxis, (b > 4.5 ? 1.0 : -1.0) * aPose2.w);
          transformed = rel + sh;
        } else if (b > 1.5) {
          vec3 hp = b > 2.5 ? uHipR : uHipL;
          vec3 rel = transformed - hp;
          rel = guestRot(rel, uFwdAxis, b > 2.5 ? aPose.w : aPose.z);
          transformed = rel + hp;
        }
        if ((b > 0.5 && b < 1.5) || (b > 3.5 && b < 5.5)) {
          vec3 rel = transformed - uWaist;
          rel = guestRot(rel, vec3(0.0, 1.0, 0.0), aPose2.z);
          rel = guestRot(rel, uFwdAxis, aPose2.y);
          rel = guestRot(rel, vec3(0.0, 0.0, 1.0), aPose2.x);
          transformed = rel + uWaist;
        }
      }`)},o.customProgramCacheKey=()=>"powder-guest-rig",o}const pM=Ef(!1),mM=Ef(!0);function gM(i,t=0){const e=er[(t%er.length+er.length)%er.length];return i?e.board:e.ski}function fd(i="ski",t="#e2604a"){const e=i==="snowboard",n=new Se;n.rotation.order="YXZ";const s=new Se;n.add(s);const a=new Kn({vertexColors:!0,roughness:.74,metalness:.03,flatShading:!1}),r="#f4ead8",o=wi(t,.8),c=wi(t,1.14),l="#2f3a4e",h=wi(l,.82),u="#2b303b",d="#8fd0ea",f=e?"#3d5a6e":"#3f6f8f",p=e?yf({color:"#3f7fa8",stripe:"#f4ead8",length:1.6}):Mf({color:"#e2604a",stripe:"#fff1dc",length:1.78});n.add(p);const x=e?-1.12:0;s.rotation.y=x;const m=[],g=[],v=e?.24:.155,b=e?.9:.92;for(const V of[-1,1]){const Z=new Se;Z.position.set(V*v,b,0),s.add(Z);const W=[];W.push({geo:new di(.092,.22,3,8).translate(0,-.19,0),color:l}),W.push({geo:new H(.055,.15,.13).translate(V*.078,-.19,0),color:h}),W.push({geo:new H(.06,.028,.135).translate(V*.08,-.135,0),color:o});const rt=new xt(ve(W),a);rt.castShadow=!0,Z.add(rt);const Q=new Se;Q.position.set(0,-.39,0),Z.add(Q);const j=[];j.push({geo:new xe(.078,8,6).scale(1,.9,1.05).translate(0,0,.02),color:h}),j.push({geo:new di(.074,.19,3,8).translate(0,-.17,0),color:l}),j.push({geo:new Ot(.088,.096,.16,8).translate(0,-.27,-.005),color:zo}),j.push({geo:new H(.18,.17,.31).translate(0,-.355,.055),color:zo}),j.push({geo:new H(.185,.075,.11).translate(0,-.375,.195),color:"#2f2a26"}),j.push({geo:new H(.195,.055,.37).translate(0,-.452,.05),color:Sf}),j.push({geo:new H(.2,.07,.2).translate(0,-.235,.02),color:"#2f3542"}),j.push({geo:new H(.192,.03,.05).translate(0,-.33,.2),color:"#f0b45a"}),j.push({geo:new H(.192,.03,.05).translate(0,-.265,.195),color:"#f0b45a"});const z=new xt(ve(j),a);z.castShadow=!0,Q.add(z),m.push(Z),g.push(Q)}const y=new Se;y.position.set(0,.88,0),s.add(y);const w=[];w.push({geo:new Ot(.2,.2,.15,10).scale(1,1,.76).translate(0,0,0),color:l}),w.push({geo:new Ot(.235,.255,.18,12).scale(1,1,.77).translate(0,.065,0),color:t}),w.push({geo:new Ot(.255,.26,.035,12).scale(1,1,.77).translate(0,-.015,0),color:o});const E=new di(.225,.34,5,12);E.scale(1.12,.94,.76),E.translate(0,.32,0),w.push({geo:E,color:t}),w.push({geo:new xe(.13,10,7).translate(-.24,.5,0),color:t}),w.push({geo:new xe(.13,10,7).translate(.24,.5,0),color:t}),w.push({geo:new H(.38,.08,.27).translate(0,.535,0),color:o}),w.push({geo:new H(.035,.5,.035).translate(0,.32,.178),color:r}),w.push({geo:new H(.018,.5,.04).translate(.026,.32,.176),color:o}),w.push({geo:new H(.11,.035,.04).rotateZ(-.2).translate(-.115,.42,.172),color:o}),w.push({geo:new H(.11,.035,.04).rotateZ(.2).translate(.115,.42,.172),color:o}),w.push({geo:new H(.13,.1,.04).rotateZ(.24).translate(-.145,.13,.17),color:o}),w.push({geo:new H(.13,.1,.04).rotateZ(-.24).translate(.145,.13,.17),color:o}),w.push({geo:new H(.045,.03,.045).translate(0,.56,.185),color:"#f0b45a"}),w.push({geo:new Ot(.145,.195,.14,12).translate(0,.63,0),color:o}),w.push({geo:new Ot(.115,.13,.055,10).translate(0,.69,0),color:r}),w.push({geo:new xe(.16,10,7).scale(1.2,.72,.8).translate(0,.59,-.18),color:o}),w.push({geo:new H(.27,.055,.1).translate(0,.645,-.185),color:c}),w.push({geo:new H(.16,.38,.07).rotateZ(.14).translate(.16,.42,.17),color:"#e8783c"}),w.push({geo:new H(.165,.05,.075).rotateZ(.14).translate(.19,.24,.17),color:r});const _=new xt(ve(w),a);_.castShadow=!0,y.add(_);const M=[];M.push({geo:new Ot(.078,.088,.12,8).translate(0,-.175,0),color:"#e8b58c"});const R=new xe(.185,14,10);R.scale(.94,1.08,1),R.translate(0,0,.005),M.push({geo:R,color:"#e8b58c"}),M.push({geo:new xe(.125,10,8).scale(1,.9,1).translate(0,-.075,.045),color:"#e8b58c"}),M.push({geo:new xe(.034,7,5).scale(.9,1.15,1.2).translate(0,-.02,.185),color:"#d9a27c"}),M.push({geo:new xe(.038,6,5).scale(.6,1,.9).translate(-.172,-.01,0),color:"#d9a27c"}),M.push({geo:new xe(.038,6,5).scale(.6,1,.9).translate(.172,-.01,0),color:"#d9a27c"}),M.push({geo:new Ot(.145,.165,.13,12).translate(0,-.135,.005),color:r}),M.push({geo:new H(.355,.06,.25).translate(0,.035,0),color:"#1e2530"}),M.push({geo:new H(.325,.12,.09).translate(0,.03,.145),color:"#222a36"}),M.push({geo:new H(.275,.082,.04).translate(0,.03,.198),color:d}),M.push({geo:new H(.2,.022,.025).translate(-.02,.055,.214),color:wi(d,1.3)});const C=new xe(.212,16,10,0,Math.PI*2,0,Math.PI*.6);C.scale(1,1.06,1.06),C.translate(0,.055,0),M.push({geo:C,color:f}),M.push({geo:new H(.31,.036,.13).rotateX(-.2).translate(0,.1,.17),color:wi(f,.8)}),M.push({geo:new H(.055,.022,.19).translate(-.075,.225,0),color:"#1e2530"}),M.push({geo:new H(.055,.022,.19).translate(.075,.225,0),color:"#1e2530"}),M.push({geo:new H(.02,.2,.04).rotateX(.22).translate(-.168,-.05,.045),color:"#1e2530"}),M.push({geo:new H(.02,.2,.04).rotateX(.22).translate(.168,-.05,.045),color:"#1e2530"});const L=new xt(ve(M),a);L.castShadow=!0,L.position.set(0,.81,.01),y.add(L);const U=[],G=[],I=[];for(const V of[-1,1]){const Z=new Se;Z.position.set(V*.27,.5,0),y.add(Z);const W=[];W.push({geo:new xe(.1,9,7).scale(1.05,.95,1).translate(V*.005,.005,0),color:t}),W.push({geo:new H(.11,.035,.15).translate(V*.01,-.075,0),color:o}),W.push({geo:new di(.066,.16,3,8).translate(0,-.15,0),color:t});const rt=new xt(ve(W),a);rt.castShadow=!0,Z.add(rt);const Q=new Se;Q.position.set(0,-.27,0),Z.add(Q);const j=[];j.push({geo:new xe(.062,8,6).translate(0,0,0),color:o}),j.push({geo:new di(.058,.15,3,8).translate(0,-.13,0),color:t}),j.push({geo:new Ot(.062,.068,.07,8).translate(0,-.225,0),color:o}),j.push({geo:new xe(.07,9,7).scale(1.05,1.18,1.3).translate(0,-.285,.018),color:u}),j.push({geo:new H(.095,.085,.075).translate(0,-.325,.045),color:u}),j.push({geo:new di(.024,.045,2,6).rotateZ(V*-.7).translate(V*-.05,-.29,.045),color:u}),j.push({geo:new H(.11,.022,.085).translate(0,-.25,.02),color:r});const z=new xt(ve(j),a);z.castShadow=!0,Q.add(z);let st=null;e||(st=qc({length:1.12,gripColor:"#e8783c"}),st.position.set(V*.02,-.3,.03),st.rotation.x=.38,st.rotation.z=V*-.08,Q.add(st)),U.push(Z),G.push(Q),I.push(st)}return{root:n,body:s,upper:y,gear:p,legs:m,knees:g,arms:U,elbows:G,poles:I,head:L,stanceYaw:x}}const Us=150,xM=["Mia","Leo","Nora","Finn","Ava","Oscar","Lena","Hugo","Ivy","Theo","Maya","Eli","Clara","Max","Ruby","Jonas","Elsa","Sam","Iris","Nico","Freya","Milo","Zoe","Arlo","Tess","Remy","Greta","Kai","Lola","Otto"],vM=["Bakker","Lindqvist","Moreau","Keller","Novak","Hansen","Rossi","Berg","Vogel","Sato","Fischer","Larsen","Duval","Weiss","Pohl","Meyer","Bauer","Klein","Huber","Roth"],_M=["Innsbruck","Chamonix","Zermatt","Banff","Aspen","St. Moritz","Whistler","Cortina","Niseko","Rovaniemi","Lillehammer","Annecy"],MM=["hot cocoa","cinnamon roll","pepperoni pizza","maple cookie","spiced cider","cheese fondue","blueberry muffin","warm pretzel"],yM=["to nail a 360","to ski every black run","to see sunrise from the summit","to win the pond hockey cup","to open a tiny bakery","to ride first chair every morning","to make a snow angel on every run","to beat the lift operator at chess"],bM=["Sunny","Shy","Bubbly","Thoughtful","Adventurous","Cozy","Chatty","Calm"],ql={green:7.4,blue:9,red:10.4,black:11.8},Ki=3;let wM=1;const xa=i=>i[Math.floor(Math.random()*i.length)];class SM{constructor(t,e,n=null,s=null){this.scene=t,this.runManager=e,this.liftManager=n,this.pathManager=s,this.guests=[],this.active=0,this.targetCount=0,this._tmp=new N,this._tmp2=new N,this._routeSig="",this._routeCache=new Map,this.variantInstances=new Map,this._dummy=new qe,this._dummy.rotation.order="YXZ",this._shadowDummy=new qe,this._cabinDummy=new qe,this._seatVec=new N,this.modifiers={staffBonus:0,cabinBoarding:0};const a=new kn(1,1);a.rotateX(-Math.PI/2),this.shadowMesh=new is(a,new Ge({map:Ms(64),color:1845044,transparent:!0,opacity:.3,depthWrite:!1}),Us),this.shadowMesh.count=0,this.shadowMesh.visible=!1,this.shadowMesh.frustumCulled=!1,this.shadowMesh.renderOrder=1,this.shadowMesh.instanceMatrix.setUsage(_a),this.scene.add(this.shadowMesh),this.sprayCount=240,this.sprayPos=new Float32Array(this.sprayCount*3).fill(-9999),this.sprayVel=new Float32Array(this.sprayCount*3),this.sprayLife=new Float32Array(this.sprayCount),this.sprayGeo=new ue,this.sprayGeo.setAttribute("position",new Ye(this.sprayPos,3)),this.spray=new ks(this.sprayGeo,new vs({map:Ms(48),color:16777215,size:.55,transparent:!0,opacity:.9,depthWrite:!1,sizeAttenuation:!0})),this.spray.frustumCulled=!1,this.scene.add(this.spray),this._sprayCursor=0,this._sprayAccum=0}getVariantInstance(t,e){const n=`${t?"b":"s"}-${e}`;let s=this.variantInstances.get(n);if(!s){const a=gM(t,e);a.attributes.aPose||(a.setAttribute("aPose",new ar(new Float32Array(Us*4),4)),a.setAttribute("aPose2",new ar(new Float32Array(Us*4),4)),a.setAttribute("aPose3",new ar(new Float32Array(Us*4),4)),a.attributes.aPose.setUsage(_a),a.attributes.aPose2.setUsage(_a),a.attributes.aPose3.setUsage(_a));const r=new is(a,t?mM:pM,Us);r.count=0,r.visible=!1,r.frustumCulled=!1,r.castShadow=!1,r.receiveShadow=!1,r.instanceMatrix.setUsage(_a),r.userData.variantKey=n,this.scene.add(r),s={mesh:r,activeGuests:[]},this.variantInstances.set(n,s)}return s}setTarget(t){this.targetCount=Math.max(0,Math.min(Us,Math.round(t)))}renderGuests(){for(const s of this.variantInstances.values())s.activeGuests.length=0;for(const s of this.guests){if(!s.active)continue;const a=this.variantInstances.get(s.variantKey);a&&a.activeGuests.push(s)}const t=this._dummy;for(const s of this.variantInstances.values()){const a=s.activeGuests,r=s.mesh,o=a.length;if(r.count=o,r.visible=o>0,o===0)continue;const c=r.geometry.attributes.aPose,l=r.geometry.attributes.aPose2,h=r.geometry.attributes.aPose3,u=c.array,d=l.array,f=h.array;for(let p=0;p<o;p++){const x=a[p];t.position.set(x.x,x.renderY??x.y+.02,x.z),t.rotation.set(x.renderPitch??0,x.yaw,x.renderRoll??0);const m=x.renderScaleY??x.scale;t.scale.set(x.scale,m,x.scale),t.updateMatrix(),r.setMatrixAt(p,t.matrix);const g=x.anim,v=p*4;g?(u[v]=g.armL,u[v+1]=g.armR,u[v+2]=g.legL,u[v+3]=g.legR,d[v]=g.lean,d[v+1]=g.tuck,d[v+2]=g.twist,d[v+3]=g.armOut,f[v]=g.gearY||0,f[v+1]=g.gearZ||0,f[v+2]=g.gearScale==null?1:g.gearScale,f[v+3]=0):(u[v]=u[v+1]=u[v+2]=u[v+3]=0,d[v]=d[v+1]=d[v+2]=d[v+3]=0,f[v]=0,f[v+1]=0,f[v+2]=1,f[v+3]=0)}r.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0}const e=this._shadowDummy;let n=0;for(const s of this.guests){if(!s.active)continue;const a=s.lift;if(s.state==="lift"&&a&&oM.has(a.type))continue;const r=(s.renderY??s.y+.02)+.035;let o=.72,c=.72;s.state==="ski"?(o=.78,c=s.hasBoard?1.55:1.7):s.state==="lift"&&(o=.66,c=.8),e.position.set(s.x,r,s.z),e.rotation.set(0,s.yaw,0),e.scale.set(o,1,c),e.updateMatrix(),this.shadowMesh.setMatrixAt(n++,e.matrix)}this.shadowMesh.count=n,this.shadowMesh.visible=n>0,n>0&&(this.shadowMesh.instanceMatrix.needsUpdate=!0)}getLifts(){return this.liftManager?this.liftManager.lifts:[]}invalidateRoutes(){this._routeSig="",this._routeCache.clear()}pickRunAndLift(t="hub",e=null){const n=this.runManager.runs.filter(c=>c.open);if(n.length===0)return null;const s=this.getLifts().filter(c=>c.open),a=[];for(const c of n){const l=this.planRouteToRun(c,t);if(!l)continue;let h=0;for(const u of l)h+=u.weight??10;a.push({run:c,cost:h})}let r;if(a.length>0){const c=Math.min(...a.map(h=>h.cost)),l=Math.random();if(a.length>1&&l<.3){const h=a.filter(d=>d.cost<=c*2.4+70&&d.run.id!==e?.lastRunId),u=h.length?h:a;r=u[Math.floor(Math.random()*u.length)].run}else if(a.length>1&&l<.42)r=a[Math.floor(Math.random()*a.length)].run;else{const h=a.map(p=>(e&&e.lastRunId===p.run.id?.35:1)/(p.cost+10)**1.8),u=h.reduce((p,x)=>p+x,0);let d=Math.random()*u,f=0;for(let p=0;p<a.length&&(d-=h[p],f=p,!(d<=0));p++);r=a[f].run}}else r=n[Math.floor(Math.random()*n.length)];let o=s.find(c=>c.id===r.startLiftId)||null;if(!o){let c=1/0;for(const l of s){const h=Math.hypot(l.top.x-r.samples[0].x,l.top.z-r.samples[0].z);h<c&&h<=Hs&&(c=h,o=l)}}return{run:r,lift:o}}routeSignature(){let t="";for(const e of this.getLifts())t+=`${e.id}:${e.type}:${e.open?1:0}:${Math.round(e.base.x)},${Math.round(e.base.z)},${Math.round(e.top.x)},${Math.round(e.top.z)};`;t+="|";for(const e of this.runManager.runs){const n=e.samples[0],s=e.samples[e.samples.length-1];t+=`${e.id}:${e.open?1:0}:${e.startLiftId}:${Math.round(n.x)},${Math.round(n.z)},${Math.round(s.x)},${Math.round(s.z)};`}return t}buildGraph(){const t=this.getLifts().filter(l=>l.open),e=this.runManager.runs.filter(l=>l.open),n={x:0,z:135},s=new Map,a=l=>{s.has(l)||s.set(l,[])},r=(l,h,u,d)=>{a(l),a(h),d.weight=u,s.get(l).push({to:h,weight:u,leg:d})};a("hub");for(const l of t)a(`lb${l.id}`),a(`lt${l.id}`);const o=gt(n.x,n.z);for(const l of t){const h=Math.hypot(l.base.x-n.x,l.base.z-n.z),u=Math.max(0,gt(l.base.x,l.base.z)-o),d=h/Ki+.4+u*10;r("hub",`lb${l.id}`,d,{type:"walk",x:l.base.x+2.2,z:l.base.z+3.2,lift:l}),r(`lb${l.id}`,"hub",h/Ki,{type:"walk",x:n.x,z:n.z}),r(`lb${l.id}`,`lt${l.id}`,Os(l)*1.15+.6,{type:"lift",lift:l})}for(const l of t)for(const h of t){if(l===h)continue;const u=Math.hypot(h.base.x-l.top.x,h.base.z-l.top.z),d=Math.max(0,gt(h.base.x,h.base.z)-gt(l.top.x,l.top.z));u<=340&&d<=45&&r(`lt${l.id}`,`lb${h.id}`,u/Ki+.4+d*5,{type:"walk",x:h.base.x+2.2,z:h.base.z+3.2,lift:h});const f=Math.hypot(h.base.x-l.base.x,h.base.z-l.base.z),p=Math.max(0,gt(h.base.x,h.base.z)-gt(l.base.x,l.base.z));f<=140&&p<=16&&r(`lb${l.id}`,`lb${h.id}`,f/Ki+.4+p*6,{type:"walk",x:h.base.x+2.2,z:h.base.z+3.2,lift:h})}const c=new Map;for(const l of e){let h=null,u=1/0;for(const v of t){const b=Math.hypot(v.top.x-l.samples[0].x,v.top.z-l.samples[0].z);if(v.id===l.startLiftId&&b<=Hs+2){h=v,u=b;break}b<u&&b<=Hs&&(u=b,h=v)}if(!h)continue;const d=`lt${h.id}`,f=l.samples[l.samples.length-1],p=`re${l.id}`;a(p),c.set(l.id,d),r(d,p,l.length/(ql[l.difficulty]??8)+.4,{type:"run",run:l});const x=gt(f.x,f.z);for(const v of t){const b=Math.hypot(v.base.x-f.x,v.base.z-f.z),y=Math.max(0,gt(v.base.x,v.base.z)-x);b<=340&&y<=70&&r(p,`lb${v.id}`,b/Ki+.4+y*4,{type:"walk",x:v.base.x+2.2,z:v.base.z+3.2,lift:v})}const m=Math.hypot(n.x-f.x,n.z-f.z),g=Math.max(0,o-x);r(p,"hub",m/Ki+.4+g*3,{type:"walk",x:n.x,z:n.z})}return{adj:s,runStartNode:c}}planRouteToRun(t,e="hub"){if(!t)return null;const n=this.routeSignature();n!==this._routeSig&&(this._routeSig=n,this._routeCache.clear());const s=`${e}|${t.id}`;if(this._routeCache.has(s))return this._routeCache.get(s);const{adj:a,runStartNode:r}=this.buildGraph(),o=r.get(t.id);if(!o)return this._routeCache.set(s,null),null;a.has(e)||(e="hub");const c=new Map([[e,0]]),l=new Map,h=new Set(a.keys());for(h.add(e),h.add(o);h.size;){let p=null,x=1/0;for(const m of h){const g=c.get(m);g!==void 0&&g<x&&(x=g,p=m)}if(p===null||(h.delete(p),p===o))break;for(const m of a.get(p)||[]){const g=x+m.weight;g<(c.get(m.to)??1/0)&&(c.set(m.to,g),l.set(m.to,{from:p,edge:m}))}}if(!c.has(o))return this._routeCache.set(s,null),null;const u=[];let d=o;for(;d!==e;){const p=l.get(d);if(!p)break;u.push(p.edge.leg),d=p.from}u.reverse();const f=t.length/(ql[t.difficulty]??8)+.4;return u.push({type:"run",run:t,target:!0,weight:f}),this._routeCache.set(s,u),u}assignRoute(t,e,n=null){const s=n||t.atNode||"hub",a=this.planRouteToRun(e,s);return!a||a.length===0?!1:(t.route=a.slice(),t.routeIndex=0,t.targetRun=e,t.favoriteRun=e,this.startLeg(t),!0)}startLeg(t){if(!t.route||t.routeIndex>=t.route.length){this.finishRoute(t);return}const e=t.route[t.routeIndex];if(e.type==="walk"){if(e.lift&&(!this.getLifts().includes(e.lift)||!e.lift.open)){this.abortToVillage(t);return}this.removeFromQueue(t),t.state="walk",t.lift=null,t.run=null,t.targetX=e.x,t.targetZ=e.z,t.wanderBuilding=null,t.walkQueue=this.pathManager?this.pathManager.findWalkRoute(t.x,t.z,e.x,e.z)||[]:[]}else if(e.type==="lift"){if(!this.getLifts().includes(e.lift)||!e.lift.open){this.abortToVillage(t);return}this.joinQueue(t,e.lift)}else if(e.type==="run"){this.removeFromQueue(t);const n=e.run;if(!n||!this.runManager.runs.includes(n)||!n.open){this.abortToVillage(t);return}t.state="ski",t.run=n,t.lastRunId=n.id,t.lift=null,t.walkQueue=[],t.liftChair=null,t.liftLastT=null,t.dist=e.target?2+Math.random()*5:0,t.speed=this.speedFor(n),t.baseSpeed=t.speed,t.carveT=0,t.carvePhase=Math.random()*Math.PI*2,t.turnFreq=.95+Math.random()*.5,t.carveAmp=.56+Math.random()*.12;const s=cr(n,t.dist),a=Math.max(.4,Math.min(s.left,s.right)-1.2);t.lateral=(Math.random()*2-1)*a;const r=lr(n,t.dist,t.lateral);t.x=r.x,t.z=r.z,t.y=r.y+ys,t.yaw=Math.atan2(r.tx,r.tz),t.renderY=t.y+.005,t.renderPitch=0,t.renderRoll=0,t.renderScaleY=t.scale}}advanceLeg(t){if(!t.route){this.finishRoute(t);return}t.routeIndex++,t.routeIndex<t.route.length?this.startLeg(t):this.finishRoute(t)}finishRoute(t){const e=t.run;t.atNode=e&&this.runManager.runs.includes(e)?`re${e.id}`:null,this.removeFromQueue(t),t.route=null,t.routeIndex=0,t.targetRun=null,t.run=null,t.lift=null,t.walkQueue=[],t.liftChair=null,t.liftLastT=null,t.state="village",t.renderY=t.y+.02,t.renderPitch=0,t.renderRoll=0,t.renderScaleY=t.scale,t.wanderTimer=.25+Math.random()*.6,this.pickWanderTarget(t)}abortToVillage(t){this.removeFromQueue(t),t.atNode=null,t.route=null,t.routeIndex=0,t.targetRun=null,t.run=null,t.lift=null,t.walkQueue=[],t.liftChair=null,t.liftLastT=null,t.state="village",t.y=gt(t.x,t.z),t.renderY=t.y+.02,t.renderPitch=0,t.renderRoll=0,t.renderScaleY=t.scale,t.wanderTimer=.4+Math.random()*.8,this.pickWanderTarget(t)}spawnGuest(){let t=this.guests.find(s=>!s.active);if(!t){if(this.guests.length>=Us)return null;const s=this.guests.length%lM.length,a=Math.random()<.45,r=`${a?"b":"s"}-${s}`;this.getVariantInstance(a,s),t={hasBoard:a,variant:s,variantKey:r,active:!1},this.guests.push(t)}t.id=wM++,t.name=`${xa(xM)} ${xa(vM)}`,t.home=xa(_M),t.age=18+Math.floor(Math.random()*44),t.personality=xa(bM),t.snack=xa(MM),t.dream=xa(yM),t.active=!0,t.phase=Math.random()*Math.PI*2,t.scale=.94+Math.random()*.14,t.lateral=(Math.random()*2-1)*2.4,t.runsSkied=0,t.liftsRidden=0,t.falls=0,t.favoriteRun=null,t.lastRunId=null,t.atNode=null,t.route=null,t.routeIndex=0,t.targetRun=null,t.wanderBuilding=null,t.walkQueue=[],t.liftChair=null,t.liftSeat=0,t.liftLastT=null,t.renderPitch=0,t.renderRoll=0,t.renderScaleY=t.scale,t.carveT=0,t.carvePhase=Math.random()*Math.PI*2,t.turnFreq=.95+Math.random()*.5,t.carveAmp=.56+Math.random()*.12,t.baseSpeed=8,t.anim=t.anim||{armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0,gearY:0,gearZ:0,gearScale:1},t.anim.armL=t.anim.armR=t.anim.legL=t.anim.legR=0,t.anim.lean=t.anim.tuck=t.anim.twist=t.anim.armOut=0,t.anim.gearY=t.anim.gearZ=0,t.anim.gearScale=1,t.queuedFor=null,t.queueTimer=0;const e=this.runManager.runs.filter(s=>s.open);if(e.length>0&&Math.random()<.35){const s=e[Math.floor(Math.random()*e.length)];t.state="ski",t.run=s,t.lastRunId=s.id,t.lift=null,t.targetRun=s,t.favoriteRun=s,t.dist=8+Math.random()*Math.max(4,Math.min(s.length*.55,190,s.length-35)),t.speed=this.speedFor(s),t.baseSpeed=t.speed;const a=cr(s,t.dist),r=Math.max(.4,Math.min(a.left,a.right)-1.2);t.lateral=(Math.random()*2-1)*r;const o=lr(s,t.dist,t.lateral);t.x=o.x,t.z=o.z,t.y=o.y+ys,t.yaw=Math.atan2(o.tx,o.tz),t.renderY=t.y+.005}else{t.state="village",t.run=null,t.lift=null;const s=Math.random()*Math.PI*2,a=Math.random()*30;t.x=Math.cos(s)*a,t.z=132+Math.sin(s)*a*.5,t.y=gt(t.x,t.z),t.yaw=Math.random()*Math.PI*2,t.renderY=t.y+.02,t.wanderTimer=.5+Math.random()*1.4,this.pickWanderTarget(t);const r=this.pickRunAndLift("hub",t);r&&Math.random()<.95&&this.assignRoute(t,r.run,"hub")}return this.active++,t}speedFor(t){return(ql[t.difficulty]??8)+(Math.random()-.5)*1.6}pickWanderTarget(t){const e=window.__powderBuildings||[];t.wanderBuilding=null;const n=t.z>92&&Math.hypot(t.x,t.z-132)<76;let s,a;if(!n&&t.atNode){const r=Math.random()*Math.PI*2,o=1.5+Math.random()*4.5;s=t.x+Math.cos(r)*o,a=t.z+Math.sin(r)*o}else if(!n)s=(Math.random()*2-1)*6,a=130+Math.random()*6;else if(e.length>0&&Math.random()<.7){const r=e[Math.floor(Math.random()*e.length)];t.wanderBuilding=r;const o=0-r.x,c=132-r.z,l=Math.hypot(o,c)||1,h=r.def.radius+1.8+Math.random()*2;s=r.x+o/l*h+(Math.random()-.5)*2.5,a=r.z+c/l*h+(Math.random()-.5)*2.5}else s=(Math.random()*2-1)*46,a=108+Math.random()*52;((s+46)/16)**2+((a-126)/11)**2<1&&(s=-28,a=114),t.targetX=s,t.targetZ=a,t.walkQueue=this.pathManager?this.pathManager.findWalkRoute(t.x,t.z,s,a)||[]:[]}onRunRemoved(t){this.invalidateRoutes();for(const e of this.guests){if(!e.active)continue;const n=e.route?.some(s=>s.type==="run"&&s.run===t);(e.run===t||n)&&this.abortToVillage(e)}}getGuestInfo(t){let e="Strolling through the village";if(t.state==="walk"){const a=t.route?.[t.routeIndex];e=a?.lift?`Walking to ${a.lift.name}`:"Walking across the resort"}else if(t.state==="queue"){const a=(t.lift?.queue||[]).indexOf(t);e=`Waiting in line for ${t.lift?.name||"a cabin lift"}${a>=0?` (#${a+1})`:""}`}else t.state==="lift"?e=`Riding ${t.lift?.name||"the lift"} in a cabin`:t.state==="ski"?e=`${t.hasBoard?"Snowboarding":"Skiing"} ${t.run?.name||"a run"}`:t.wanderBuilding&&(e=`Visiting ${t.wanderBuilding.def.name}`);const n=t.state==="ski"?"🤩":t.state==="lift"?"😊":t.state==="queue"||t.state==="walk"?"🙂":"😌",s=t.route?t.route.filter(a=>a.type==="lift").length:0;return{id:t.id,name:t.name,home:t.home,age:t.age,personality:t.personality,style:t.hasBoard?"Snowboard":"Skis",mood:n,activity:e,favoriteRun:t.favoriteRun?.name||"Still exploring",runsSkied:t.runsSkied,liftsRidden:t.liftsRidden,falls:t.falls,snack:t.snack,dream:t.dream,routeLifts:s,routeStep:t.route?`${t.routeIndex+1}/${t.route.length}`:null}}countOnLift(t){let e=0;for(const n of this.guests)n.active&&n.state==="lift"&&n.lift===t&&e++;return e}countInQueue(t){let e=0;for(const n of t.queue||[])n.active&&n.state==="queue"&&n.lift===t&&e++;return e}setModifiers(t){this.modifiers.staffBonus=t?.staffBonus||0,this.modifiers.cabinBoarding=t?.cabinBoarding||0}liftSeats(t){return ln[t.type]?.seats||4}liftInterval(t){const e=Math.max(2,t.chairCount||2),n=Math.max(1,Math.floor(e/2));return Os(t)/n}liftLoadTime(t){const e=ln[t.type],n=this.liftInterval(t)*(e?.boardFactor??2),a=1+Math.max(0,Math.min(Ai,t.staff||0))*(1+(this.modifiers.staffBonus||0)),r=1+(this.modifiers.cabinBoarding||0);return n/a/r}liftMissedCabins(t){const e=this.liftInterval(t),n=this.liftLoadTime(t);return Math.max(1,Math.ceil(n/e-1e-6))}liftQueueInfo(t){const e=this.countInQueue(t),n=this.liftSeats(t),s=this.liftInterval(t),a=this.liftMissedCabins(t),r=a*s,o=e>0?e/n*r:0;return{queue:e,wait:o,seats:n,staff:t.staff||0,loadTime:this.liftLoadTime(t),interval:s,throughput:n/r,missed:a}}queueSlot(t,e,n){if(this.pathManager&&this.pathManager.queueSlot(t,e,.82,n))return n;const a=t.top.x-t.base.x,r=t.top.z-t.base.z,o=Math.hypot(a,r)||1,c=a/o,l=r/o,h=l,u=-c,d=t.base.x-c*3.8+h*2.4-c*(e*.82),f=t.base.z-l*3.8+u*2.4-l*(e*.82);return n.set(d,0,f)}removeFromQueue(t){const e=t.queuedFor||(t.state==="queue"?t.lift:null);if(!e)return;const n=e.queue;if(n){const s=n.indexOf(t);s>=0&&n.splice(s,1)}t.queuedFor=null}joinQueue(t,e){if(e.queue||(e.queue=[]),t.queuedFor===e&&e.queue.includes(t)){t.state="queue",t.lift=e;return}this.removeFromQueue(t),t.state="queue",t.lift=e,t.run=null,t.walkQueue=[],t.liftChair=null,t.liftSeat=0,t.liftLastT=null,t.queuedFor=e,t.queueTimer=0,t.rideDuration=Os(e),e.queue.push(t)}clearLiftQueue(t){const e=[...t.queue||[]];t.queue=[];for(const n of e)n.queuedFor===t&&(n.queuedFor=null),n.active&&n.state==="queue"&&n.lift===t&&this.abortToVillage(n)}onLiftUpgraded(t){t.queue||(t.queue=[]);for(const e of this.guests)!e.active||e.lift!==t||e.state==="lift"&&(e.state="queue",e.liftChair=null,e.liftSeat=0,e.liftLastT=null,e.queuedFor=t,t.queue.includes(e)||t.queue.push(e));t.boardCooldown=0}getLiftChairT(t,e,n){const s=t.chairCount||1,a=1/Os(t);return((t.phase+n*a+e/s)%1+1)%1}boardCabin(t,e,n){const s=t.queue||(t.queue=[]),a=this.liftSeats(t);let r=0;for(;r<a&&s.length;){const o=s.shift();!o||!o.active||o.state!=="queue"||o.lift!==t||(o.state="lift",o.lift=t,o.liftChair=e,o.liftSeat=r,o.liftLastT=null,o.queuedFor=null,o.queueTimer=0,o.rideDuration=Os(t),r++)}return r}updateLiftBoarding(t,e){for(const n of this.getLifts()){n.queue||(n.queue=[]),n.boardCooldown>0&&(n.boardCooldown=Math.max(0,n.boardCooldown-t));const s=n.queue;if(!n.open||!s.length)continue;for(let h=s.length-1;h>=0;h--){const u=s[h];(!u.active||u.state!=="queue"||u.lift!==n)&&s.splice(h,1)}if(!s.length||n.boardCooldown>0)continue;const a=n.chairCount||0;if(!a||!n.curve)continue;const r=Os(n),o=Math.min(.09,1.4/r);let c=-1;for(let h=0;h<a;h+=2)if(this.getLiftChairT(n,h,e)<=o){c=h;break}if(c<0)continue;this.boardCabin(n,c,e)>0&&(n.boardCooldown=this.liftLoadTime(n))}}updateSpray(t){const e=this.sprayPos,n=this.sprayVel,s=this.sprayLife;for(this._sprayAccum+=t*55;this._sprayAccum>=1;){this._sprayAccum-=1;let a=null;for(let d=0;d<3;d++){const f=this.guests[Math.floor(Math.random()*this.guests.length)];if(!(!f||!f.active||f.state!=="ski")&&(a=f,Math.abs(f.carveNorm||0)>.25))break}if(!a)continue;const r=a,o=this._sprayCursor;this._sprayCursor=(this._sprayCursor+1)%this.sprayCount;const c=-(r.carveNorm||0)*(r.hasBoard?.55:.4)+(Math.random()-.5)*.25,l=.35+Math.random()*.35,h=Math.sin(r.yaw),u=Math.cos(r.yaw);e[o*3]=r.x+u*c-h*l,e[o*3+1]=(r.y||0)+.08,e[o*3+2]=r.z-h*c-u*l,n[o*3]=u*c*2.6-h*(1.4+Math.random()*1.4)+(Math.random()-.5)*.8,n[o*3+1]=.9+Math.random()*1.4,n[o*3+2]=-h*c*2.6-u*(1.4+Math.random()*1.4)+(Math.random()-.5)*.8,s[o]=.35+Math.random()*.4}for(let a=0;a<this.sprayCount;a++)if(!(s[a]<=0)){if(s[a]-=t,s[a]<=0){e[a*3+1]=-9999;continue}n[a*3+1]-=5.5*t,e[a*3]+=n[a*3]*t,e[a*3+1]+=n[a*3+1]*t,e[a*3+2]+=n[a*3+2]*t}this.sprayGeo.attributes.position.needsUpdate=!0}update(t,e){for(;this.active<this.targetCount&&this.spawnGuest(););for(;this.active>this.targetCount;)for(let n=this.guests.length-1;n>=0;n--){const s=this.guests[n];if(s.active){s.active=!1,this.active--;break}}for(const n of this.guests)if(n.active)if(n.anim&&(n.anim.gearY=0,n.anim.gearZ=0,n.anim.gearScale=1),n.state==="ski"){const s=n.run;if(!s||!this.runManager.runs.includes(s)||!s.open){this.abortToVillage(n);continue}n.carveT=(n.carveT||0)+t*(n.turnFreq||1.1);const a=n.carveT+(n.carvePhase||0),r=cr(s,n.dist),o=Math.max(.6,Math.min(r.left,r.right)-1.6),c=o*(n.carveAmp||.62),l=_e(Math.sin(a)*c+Math.sin(a*.47+n.carvePhase*1.7)*o*.16,-o,o),h=(n.baseSpeed||n.speed)*(1+.12*Math.sin(a*.47+n.carvePhase)-.07*Math.abs(Math.cos(a)));if(n.speed+=(h-n.speed)*Math.min(1,t*3),n.dist+=n.speed*t,n.dist>=s.length){const E=s.samples[s.samples.length-1];n.x=E.x,n.z=E.z,n.y=gt(E.x,E.z),n.runsSkied++,n.route?this.advanceLeg(n):this.finishRoute(n),n.renderY=n.y+.02,n.renderPitch=0,n.renderRoll=0,n.renderScaleY=n.scale;continue}const d=(Math.cos(a)*c+Math.cos(a*.47+n.carvePhase*1.7)*o*.16*.47)/Math.max(2.2,n.speed),f=lr(s,n.dist,l);let x=Math.atan2(f.tx+f.tz*d,f.tz-f.tx*d)-n.yaw;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;n.yaw+=x*Math.min(1,t*9),n.x=f.x,n.z=f.z,n.y=f.y+ys;const m=_e(d*2.8,-1,1);n.carveNorm=m;const g=n.hasBoard,v=Math.sin(a*2+.6),b=Math.sin(a+.5),y=.04+Math.abs(m)*(g?.1:.07)+(g?.02:0)+Math.max(0,v)*.018;n.renderY=n.y+.005+Math.max(0,v)*.012,n.renderPitch=(g?.05:.07)+Math.abs(m)*.05+v*.02,n.renderRoll=-m*(g?.22:.15)+v*.03,n.renderScaleY=n.scale*(1-y);const w=n.anim||(n.anim={armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0});g?(w.armL=-.3+b*.18,w.armR=-.3-b*.18,w.legL=b*.1,w.legR=-b*.1,w.lean=-m*.44,w.tuck=.2+Math.abs(m)*.16,w.twist=m*.26,w.armOut=.28+Math.abs(m)*.18):(w.armL=-.24+b*.42,w.armR=-.24-b*.42,w.legL=b*.06,w.legR=-b*.06,w.lean=-m*.3,w.tuck=.14+Math.abs(m)*.12,w.twist=m*.1,w.armOut=.12)}else if(n.state==="queue"){const s=n.lift;if(!s||!this.getLifts().includes(s)||!s.open){this.removeFromQueue(n),this.abortToVillage(n);continue}const a=s.queue||(s.queue=[]);let r=a.indexOf(n);r<0&&(a.push(n),r=a.length-1),n.queuedFor=s,this.queueSlot(s,r,this._tmp);const o=this._tmp.x-n.x,c=this._tmp.z-n.z,l=Math.hypot(o,c),h=l>.18;if(h){const m=Math.min(Ki*1.25,1.4+l*2.2),g=Math.min(l,m*t);n.x+=o/l*g,n.z+=c/l*g}const u=s.base.x-n.x,d=s.base.z-n.z;let f;h?f=Math.atan2(o,c):this.pathManager&&this.pathManager.queueLineFor(s)&&r>0?(this.queueSlot(s,r-1,this._tmp2),f=Math.atan2(this._tmp2.x-n.x,this._tmp2.z-n.z)):f=Math.atan2(u,d);let p=f-n.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;n.yaw+=p*Math.min(1,t*7),n.y=gt(n.x,n.z);const x=n.anim||(n.anim={armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0,gearY:0,gearZ:0,gearScale:1});if(h&&l>.7){const m=e*8.6+n.phase,g=Math.sin(m),v=Math.abs(g);n.renderY=n.y+.02+v*.045,n.renderPitch=.07+v*.025,n.renderRoll=g*.065,n.renderScaleY=n.scale*(1-v*.018),x.armL=-g*.45,x.armR=g*.45,x.legL=g*.55,x.legR=-g*.55,x.lean=0,x.tuck=.06,x.twist=g*.08,x.armOut=.08}else{n.queueTimer=(n.queueTimer||0)+t;const m=Math.sin(e*1.4+n.phase);n.renderY=n.y+.02+Math.max(0,m)*.008,n.renderPitch=.015,n.renderRoll=m*.025,n.renderScaleY=n.scale*(1-Math.max(0,m)*.008),x.armL=-.06+m*.03,x.armR=-.06-m*.03,x.legL=0,x.legR=0,x.lean=m*.04,x.tuck=.03,x.twist=0,x.armOut=.06}}else if(n.state==="lift"){const s=n.lift;if(!s||!this.getLifts().includes(s)||!s.open){this.abortToVillage(n);continue}const a=Math.sin(e*1.5+n.phase)*.04,r=n.anim||(n.anim={armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0,gearY:0,gearZ:0,gearScale:1});if(n.liftChair==null||n.liftChair<0||n.liftChair>=(s.chairCount||0)){this.joinQueue(n,s);continue}const o=Ia[s.type]||Ia.platter,c=O1(s.type),l=this.getLiftChairT(s,n.liftChair,e);let h=!1;n.liftLastT!=null&&l<n.liftLastT-.5&&(h=!0),n.liftLastT=l,n.liftT=l;const u=s.curve.getPoint(l),d=s.curve.getTangent(l),f=Math.hypot(d.x,d.z)||1,p=d.x/f,x=d.z/f,m=x,g=-p,v=s.cableSep??.9,b=Math.sin(e*1.15+n.liftChair*1.7)*.045,y=Math.cos(e*.95+n.liftChair*1.3)*.022,w=Math.atan2(p,x),E=this._cabinDummy;E.position.set(u.x-m*v,u.y,u.z-g*v),E.rotation.set(y,w,b),E.updateMatrix();const _=c[Math.min(n.liftSeat,c.length-1)]||c[0];this._seatVec.set(_.x,o.floorY+.01,_.z).applyMatrix4(E.matrix),n.x=this._seatVec.x,n.z=this._seatVec.z,n.y=this._seatVec.y,n.renderY=n.y,n.renderPitch=0,n.renderRoll=0;const M=(o.roofY-o.floorY-.1)/1.88;n.renderScaleY=Math.min(n.scale,M),n.yaw=w,r.armL=-.06+a*.5,r.armR=-.06-a*.5,r.legL=.02,r.legR=.02,r.lean=a*.35,r.tuck=.03,r.twist=0,r.armOut=.06,r.gearScale=0,h&&(n.x=s.top.x,n.z=s.top.z,n.y=gt(n.x,n.z),n.liftsRidden++,s.totalRides=(s.totalRides||0)+1,n.liftChair=null,n.liftLastT=null,n.route?this.advanceLeg(n):this.finishRoute(n))}else if(n.state==="walk"){const s=n.route?.[n.routeIndex];if(!s||s.type!=="walk"){n.route?this.advanceLeg(n):this.finishRoute(n);continue}if(s.lift&&(!this.getLifts().includes(s.lift)||!s.lift.open)){this.abortToVillage(n);continue}let a=n.targetX,r=n.targetZ;n.walkQueue&&n.walkQueue.length&&(a=n.walkQueue[0].x,r=n.walkQueue[0].z);const o=a-n.x,c=r-n.z,l=Math.hypot(o,c);if(l<1.8){if(n.walkQueue&&n.walkQueue.length){n.walkQueue.shift();continue}this.advanceLeg(n);continue}const u=Math.min(l,Ki*t);n.x+=o/l*u,n.z+=c/l*u;let f=Math.atan2(o,c)-n.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;n.yaw+=f*Math.min(1,t*7),n.y=gt(n.x,n.z);const p=e*8.6+n.phase,x=Math.sin(p),m=Math.abs(x);n.renderY=n.y+.02+m*.045,n.renderPitch=.07+m*.025,n.renderRoll=x*.065,n.renderScaleY=n.scale*(1-m*.018);const g=n.anim||(n.anim={armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0});g.armL=-x*.45,g.armR=x*.45,g.legL=x*.55,g.legR=-x*.55,g.lean=0,g.tuck=.06,g.twist=x*.08,g.armOut=.08}else{if(n.wanderTimer-=t,n.wanderTimer<=0){const l=n.atNode||"hub",h=this.pickRunAndLift(l,n);if(h&&Math.random()<.9&&this.assignRoute(n,h.run,l))continue;n.wanderTimer=1.2+Math.random()*2.4,this.pickWanderTarget(n)}let s=n.targetX,a=n.targetZ;n.walkQueue&&n.walkQueue.length&&(s=n.walkQueue[0].x,a=n.walkQueue[0].z);const r=s-n.x,o=a-n.z,c=Math.hypot(r,o);if(c<1.8){if(n.walkQueue&&n.walkQueue.length){n.walkQueue.shift();continue}this.pickWanderTarget(n),n.wanderTimer=Math.max(n.wanderTimer,.8+Math.random()*1.8)}else{const h=Math.min(c,Ki*t);n.x+=r/c*h,n.z+=o/c*h;let d=Math.atan2(r,o)-n.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;n.yaw+=d*Math.min(1,t*7),n.y=gt(n.x,n.z);const f=e*8.6+n.phase,p=Math.sin(f),x=Math.abs(p);n.renderY=n.y+.02+x*.045,n.renderPitch=.07+x*.025,n.renderRoll=p*.065,n.renderScaleY=n.scale*(1-x*.018);const m=n.anim||(n.anim={armL:0,armR:0,legL:0,legR:0,lean:0,tuck:0,twist:0,armOut:0});m.armL=-p*.45,m.armR=p*.45,m.legL=p*.55,m.legR=-p*.55,m.lean=0,m.tuck=.06,m.twist=p*.08,m.armOut=.08}}this.updateLiftBoarding(t,e),this.updateSpray(t),this.renderGuests()}clear(){for(const t of this.guests)t.active=!1;for(const t of this.getLifts())t.queue&&(t.queue.length=0),t.boardCooldown=0;this.active=0,this.targetCount=0,this.invalidateRoutes(),this.renderGuests()}}const EM=new N(0,1,0),$l=Math.PI*2;function TM(i,t){let e=(i-t)%$l;return e>Math.PI&&(e-=$l),e<-Math.PI&&(e+=$l),e}function Qa(i,t){return gt(i,t)+ys}function pd(i,t){const e=[],n=i*.17,s=.13,a=.5,r=Math.hypot(n,s,a),o=new N(n/r,s/r,a/r),c=new gi().setFromUnitVectors(EM,o),l=new di(.047,r-.11,3,8);l.applyQuaternion(c),l.translate(n*.55,s*.55,a*.55),e.push({geo:l,color:t});const h=new xe(.064,8,6);h.scale(1,.9,1.1),h.applyQuaternion(c),h.translate(n*.82,s*.82,a*.82),e.push({geo:h,color:t});const u=new Ot(.064,.07,.085,9);return u.applyQuaternion(c),u.translate(n*.17,s*.17,a*.17),e.push({geo:u,color:"#f4ead8"}),e.push({geo:new Ot(.058,.062,.06,9).applyQuaternion(c).translate(n*.09,s*.09,a*.09),color:"#2b303b"}),e.push({geo:new xe(.06,10,8).scale(1.02,1.15,1.25).translate(0,0,.012),color:"#2b303b"}),e.push({geo:new H(.085,.08,.09).translate(0,-.025,.055),color:"#2b303b"}),e.push({geo:new di(.022,.05,2,6).rotateZ(i*.95).translate(i*-.045,.018,.035),color:"#2b303b"}),e.push({geo:new H(.092,.02,.075).translate(0,.032,.03),color:"#f4ead8"}),ve(e)}class AM{constructor({scene:t,camera:e,onEvent:n}){this.scene=t,this.camera=e,this.onEvent=n||(()=>{}),this.active=!1,this.finished=!1,this.crashed=!1,this.crashTimer=0,this.respawnDist=0,this.run=null,this.discipline="ski",this.view="first",this.pos=new N,this.heading=0,this.speed=0,this.vy=0,this.onGround=!0,this.airTime=0,this.airSpin=0,this.time=0,this.style=0,this.topSpeed=0,this.distance=0,this.lean=0,this.edge=0,this.falls=0,this.sampleIndex=0,this.lateral=0,this.progress=0,this.gates=[],this.gateIndex=0,this.gatesPassed=0,this.gatesMissed=0,this.gatePenalty=0,this._prevX=0,this._prevY=0,this._prevZ=0,this.jumpQueued=!1,this.input={left:!1,right:!1,tuck:!1,brake:!1},this._landComp=0,this._snapCam=!1,this._look=new N,this._fpT=0,this.steer=0,this._steerPrev=0,this.camYaw=0,this.camRoll=0,this.camShake=0,this._trackBreak=!1,this._trackLast=null,this.riderSki=fd("ski","#e2604a"),this.riderBoard=fd("snowboard","#3f7fa8");for(const r of[this.riderSki,this.riderBoard])r.root.visible=!1,r.root.scale.setScalar(1.02),t.add(r.root);this.fpSki=Mf({color:"#e2604a",stripe:"#fff1dc",length:1.86,firstPerson:!0}),this.fpBoard=yf({color:"#3f7fa8",stripe:"#f4ead8",length:1.66,firstPerson:!0});for(const r of[this.fpSki,this.fpBoard])r.visible=!1,r.rotation.order="YXZ",r.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),t.add(r);this.fpRoll=0,this.eyeHeight=1.62,this.fpPoles=new Se,e.add(this.fpPoles),this.fpPoleL=qc({length:1.18}),this.fpPoleR=qc({length:1.18});for(const[r,o]of[[this.fpPoleL,-1],[this.fpPoleR,1]])r.position.set(o*.52,-.48,-.92),r.rotation.set(-.55,0,o*.22),this.fpPoles.add(r);this.fpPoles.visible=!1,this.fpArms=new Se,e.add(this.fpArms);const s=new Kn({vertexColors:!0,roughness:.82,metalness:.02});this.fpArmL=new xt(pd(-1,"#e2604a"),s),this.fpArmR=new xt(pd(1,"#e2604a"),s),this.fpArmL.castShadow=!1,this.fpArmR.castShadow=!1,this.fpArmL.position.set(-.66,-.56,-1.02),this.fpArmR.position.set(.66,-.56,-1.02),this.fpArmL.scale.setScalar(.86),this.fpArmR.scale.setScalar(.86),this.fpArms.add(this.fpArmL,this.fpArmR),this.fpArms.visible=!1,this.riderShadow=new xt(new kn(1.45,2.5),new Ge({map:Ms(64),color:1845044,transparent:!0,opacity:.3,depthWrite:!1})),this.riderShadow.rotation.x=-Math.PI/2,this.riderShadow.visible=!1,t.add(this.riderShadow),this.sprayCount=320,this.sprayPos=new Float32Array(this.sprayCount*3).fill(-9999),this.sprayVel=new Float32Array(this.sprayCount*3),this.sprayLife=new Float32Array(this.sprayCount),this.sprayCursor=0,this.sprayGeo=new ue,this.sprayGeo.setAttribute("position",new Ye(this.sprayPos,3)),this.spray=new ks(this.sprayGeo,new vs({map:Ms(48),color:16777215,size:.38,transparent:!0,opacity:.9,depthWrite:!1,sizeAttenuation:!0})),this.spray.frustumCulled=!1,t.add(this.spray),this.trackMax=190,this.trackLines=[];const a=new Ge({color:8362424,transparent:!0,opacity:.52,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let r=0;r<2;r++){const o=new ue,c=new Float32Array(this.trackMax*6*3);o.setAttribute("position",new Ye(c,3)),o.setDrawRange(0,0);const l=new xt(o,a);l.frustumCulled=!1,l.visible=!1,t.add(l),this.trackLines.push({mesh:l,geo:o,pos:c,points:[]})}this._camTarget=new N,this._look=new N}setDiscipline(t){const e=t==="snowboard"?"snowboard":"ski";e!==this.discipline&&this.resetTracks(),this.discipline=e,this.updateVisualVisibility()}resetTracks(){for(const t of this.trackLines)t.points.length=0,t.mesh.visible=!1,t.geo.setDrawRange(0,0);this._trackLast=null,this._trackBreak=!1}rebuildTrack(t,e){const n=t.points,s=n.length;if(s<2){t.mesh.visible=!1,t.geo.setDrawRange(0,0);return}const a=t.pos,r=e*.5;let o=0;for(let c=0;c<s-1;c++){const l=n[c],h=n[c+1];if(h.brk)continue;let u=h.x-l.x,d=h.z-l.z;const f=Math.hypot(u,d);if(f<.001)continue;u/=f,d/=f;const p=d,x=-u,m=l.x+p*r,g=l.z+x*r,v=l.x-p*r,b=l.z-x*r,y=h.x+p*r,w=h.z+x*r,E=h.x-p*r,_=h.z-x*r;a[o++]=m,a[o++]=l.y,a[o++]=g,a[o++]=v,a[o++]=l.y,a[o++]=b,a[o++]=y,a[o++]=h.y,a[o++]=w,a[o++]=v,a[o++]=l.y,a[o++]=b,a[o++]=E,a[o++]=h.y,a[o++]=_,a[o++]=y,a[o++]=h.y,a[o++]=w}t.geo.attributes.position.needsUpdate=!0,t.geo.setDrawRange(0,o/3),t.mesh.visible=o>0}updateTracks(){if(!this.onGround||this.crashed||this.finished||this.speed<2.2)return;const t=this.pos.x,e=this.pos.z;if(this._trackLast&&Math.hypot(t-this._trackLast.x,e-this._trackLast.z)<.32)return;this._trackLast={x:t,z:e};const n=this.discipline==="snowboard",s=Math.sin(this.heading),r=Math.cos(this.heading),o=-s,c=this.pos.y+.008,l=n?[0]:[-.155,.155],h=this._trackBreak;this._trackBreak=!1;for(let u=0;u<this.trackLines.length;u++){const d=this.trackLines[u];if(u>=l.length){d.mesh.visible=!1;continue}const f=l[u];d.points.push({x:t+r*f,y:c,z:e+o*f,brk:h}),d.points.length>this.trackMax&&d.points.shift(),this.rebuildTrack(d,n?.32:.07)}}toggleDiscipline(){this.setDiscipline(this.discipline==="ski"?"snowboard":"ski")}toggleView(){this.view=this.view==="first"?"third":"first",this.updateVisualVisibility()}updateVisualVisibility(){const t=this.active&&this.view==="first";this.fpSki.visible=t&&this.discipline==="ski",this.fpBoard.visible=t&&this.discipline==="snowboard",this.fpPoles.visible=t&&this.discipline==="ski",this.fpArms.visible=t&&this.discipline==="ski",this.riderSki.root.visible=this.active&&this.view==="third"&&this.discipline==="ski",this.riderBoard.root.visible=this.active&&this.view==="third"&&this.discipline==="snowboard",this.riderShadow&&(this.riderShadow.visible=this.active&&this.view==="third")}enter(t,e="ski"){this.active=!0,this.finished=!1,this.crashed=!1,this.crashTimer=0,this.run=t,this.setDiscipline(e),this.view="first";const n=t.samples[0];this.pos.set(n.x,Qa(n.x,n.z),n.z),this.heading=Math.atan2(n.tx,n.tz),this.speed=3.2,this.vy=0,this.onGround=!0,this.airTime=0,this.airSpin=0,this.time=0,this.style=0,this.topSpeed=0,this.distance=0,this.lean=0,this.edge=0,this.falls=0,this.sampleIndex=0,this.lateral=0,this.steer=0,this._steerPrev=0,this.gates=t.slalom&&Array.isArray(t.slalomGates)?t.slalomGates:[],this.gateIndex=0,this.gatesPassed=0,this.gatesMissed=0,this.gatePenalty=0,this._prevX=this.pos.x,this._prevY=this.pos.y,this._prevZ=this.pos.z,this.camYaw=this.heading,this.camRoll=0,this.camShake=0,this.resetTracks(),this.progress=0,this.jumpQueued=!1,this.fpRoll=0,this.lean=0,this._landComp=0,this._fpT=0,this._snapCam=!0,this.input.left=this.input.right=this.input.tuck=this.input.brake=!1,this.updateVisualVisibility(),this.camera.fov=74,this.camera.updateProjectionMatrix(),this.positionCamera(.016,0,0),this._look.set(this.pos.x+Math.sin(this.heading)*5,this.pos.y+.9,this.pos.z+Math.cos(this.heading)*5)}exit(){this.active=!1,this.finished=!1,this.crashed=!1,this.fpSki.visible=!1,this.fpBoard.visible=!1,this.fpPoles.visible=!1,this.fpArms.visible=!1,this.riderSki.root.visible=!1,this.riderBoard.root.visible=!1,this.riderShadow.visible=!1,this.resetTracks()}jump(){this.active&&!this.finished&&!this.crashed&&(this.jumpQueued=!0)}emitSpray(t,e=1,n=0){const s=Math.sin(this.heading),a=Math.cos(this.heading),r=a,o=-s,l=this.discipline==="snowboard"?.48:.34,h=e>1.15?.14:.08;for(let u=0;u<t;u++){const d=this.sprayCursor;this.sprayCursor=(this.sprayCursor+1)%this.sprayCount;const f=n*.26+(Math.random()*2-1)*.4;this.sprayPos[d*3]=this.pos.x+r*f-s*l+(Math.random()-.5)*.14,this.sprayPos[d*3+1]=this.pos.y+h+Math.random()*.06,this.sprayPos[d*3+2]=this.pos.z+o*f-a*l+(Math.random()-.5)*.14;const p=1.3*e,x=(1.2+Math.random()*1.9)*e,m=n*(.9+Math.random()*1.2)+(Math.random()-.5)*p;this.sprayVel[d*3]=-s*x+r*m,this.sprayVel[d*3+1]=(1.1+Math.random()*2)*(.78+e*.32),this.sprayVel[d*3+2]=-a*x+o*m,this.sprayLife[d]=.32+Math.random()*.45}}updateSpray(t){const e=Math.max(0,1-.9*t);for(let n=0;n<this.sprayCount;n++)this.sprayLife[n]>0&&(this.sprayLife[n]-=t,this.sprayLife[n]<=0?this.sprayPos[n*3+1]=-9999:(this.sprayVel[n*3+1]-=8.5*t,this.sprayVel[n*3]*=e,this.sprayVel[n*3+2]*=e,this.sprayPos[n*3]+=this.sprayVel[n*3]*t,this.sprayPos[n*3+1]+=this.sprayVel[n*3+1]*t,this.sprayPos[n*3+2]+=this.sprayVel[n*3+2]*t));this.sprayGeo.attributes.position.needsUpdate=!0}crashIntoNet(t){this.crashed||(this.crashed=!0,this.crashTimer=.95,this.falls++,this.style=Math.max(0,this.style-40),this.speed=0,this.vy=0,this.airSpin=0,this.steer=0,this._steerPrev=0,this.camShake=.8,this.respawnDist=Math.max(1.5,t.dist-9),this.onEvent("net",{falls:this.falls}),this.emitSpray(26,1.3))}respawnFromCrash(){const t=this.run,e=_e(this.respawnDist,0,t.length-1);let n=0,s=t.samples.length-1;for(;n<s-1;){const r=n+s>>1;t.samples[r].dist<=e?n=r:s=r}const a=t.samples[n];this.pos.set(a.x,Qa(a.x,a.z),a.z),this.heading=Math.atan2(a.tx,a.tz),this.speed=1.8,this.vy=0,this.onGround=!0,this.airTime=0,this.sampleIndex=n,this.lateral=0,this._prevX=this.pos.x,this._prevY=this.pos.y,this._prevZ=this.pos.z,this.crashed=!1,this.crashTimer=0,this._landComp=0,this.steer=0,this._steerPrev=0,this.camYaw=this.heading,this.camRoll=0,this.camShake=0,this.resetTracks(),this._snapCam=!0,this._look.set(this.pos.x+Math.sin(this.heading)*5,this.pos.y+.9,this.pos.z+Math.cos(this.heading)*5)}update(t,e){if(!this.active){this.updateSpray(t);return}if(this.updateSpray(t),this.finished){this.updateCameraOnly(t);return}if(this.crashed){this.crashTimer-=t,this.positionCamera(t,e,0),this.animateRider(t,e,0,!1,!1),this.crashTimer<=0&&this.respawnFromCrash();return}const n=this.input,s=(n.left?1:0)-(n.right?1:0),a=n.tuck,r=n.brake,o=this.discipline==="snowboard",c=o?7.2:6.4;this.steer=ui(this.steer,s,c,t),s===0&&Math.abs(this.steer)<.008&&(this.steer=0);const l=this.steer,h=this.pos.x,u=this.pos.y,d=this.pos.z,f=t>0?(l-this._steerPrev)/t:0;this._steerPrev=l,this.time+=t;const p=Math.sin(this.heading),x=Math.cos(this.heading),m=_e(this.speed/26,0,1);if(this.onGround){const{gx:b,gz:y}=Bl(this.pos.x,this.pos.z),w=b*p+y*x,E=-21*w/Math.sqrt(1+w*w);if(this.speed+=E*t,a){const V=o?this.speed<6?3.2:.35:this.speed<8?4:.7;this.speed+=V*t}const _=_e(1.36-this.speed*.025,.4,1.36),R=(o?1.78:1.52)*_*(a?.86:1)*(r?o?1.08:1.24:1);this.heading+=l*R*t;const C=.0088*this.speed*this.speed,L=1-Math.min(.2,Math.abs(l)*.16),U=(o?.36:.28)*L;this.speed-=(U*(a?.75:1)+C*(a?.72:1))*t,r&&(this.speed-=(o?14.5:12)*t),this.speed-=Math.abs(l)*this.speed*(o?.085:.055)*t,this.speed-=Math.min(1.4,Math.abs(f)*.045)*this.speed*t,this.speed=_e(this.speed,0,o?31:33);const G=Math.sin(this.heading),I=Math.cos(this.heading);if(this.pos.x+=G*this.speed*t,this.pos.z+=I*this.speed*t,this.pos.y=Qa(this.pos.x,this.pos.z),this.edge=ui(this.edge,Math.min(1,Math.abs(l)*(.65+m*.35)+(r?.25:0)),7,t),this._landComp=ui(this._landComp,0,9,t),this.jumpQueued&&(this.jumpQueued=!1,this.vy=(o?7:6.4)+this.speed*.055,this.onGround=!1,this.airTime=0,this.airSpin=0,this._trackBreak=!0,this._trackLast=null,this.emitSpray(14,.9),this.onEvent("jump")),this.speed>4&&(Math.abs(l)>.06||r)){const V=r?.9:.45+this.edge*.4,Z=r?0:-l;Math.random()<V&&this.emitSpray(r?4:2,.9+this.speed/36,Z)}else this.speed>12&&Math.random()<.3&&this.emitSpray(1,.8+this.speed/40,-l*.5)}else{this.airTime+=t,this.vy-=21*t,this.pos.y+=this.vy*t,this.heading+=l*(o?1.25:1)*t,this.airSpin+=l*t*3.1,this.speed=Math.max(1,this.speed-.2*t);const b=Math.sin(this.heading),y=Math.cos(this.heading);this.pos.x+=b*this.speed*t,this.pos.z+=y*this.speed*t;const w=Qa(this.pos.x,this.pos.z);if(this.pos.y<=w&&this.vy<=0){this.pos.y=w,this.onGround=!0;const E=this.airTime,_=Math.abs(this.airSpin);this.airTime=0,this.airSpin=0,this.vy=0,this.speed*=.96;const M=Math.round(E*75+_*34);M>0&&(this.style+=M),this._landComp=1,this.camShake=Math.min(.85,.12+E*.4),this.emitSpray(30+Math.min(10,Math.round(E*6)),1.35+Math.min(.4,E*.15)),this.onEvent("land",{air:E,bonus:M,spin:_})}}const g=this.run,v=E1(g,this.pos.x,this.pos.z,this.sampleIndex,32);if(v){this.sampleIndex=v.index,this.lateral=v.lateral,this.progress=v.dist,this.updateSlalom(v,h,u,d);const b=Math.max(.2,(g.edgeLeft?.[v.index]??g.halfWidth+.12)-.45),y=Math.max(.2,(g.edgeRight?.[v.index]??g.halfWidth+.12)-.45);if(v.lateral>b||v.lateral<-y){this.crashIntoNet(v),this.positionCamera(t,e,l);return}v.dist<=.4&&Math.sin(this.heading)*v.tx+Math.cos(this.heading)*v.tz<-.25&&(this.heading=Math.atan2(v.tx,v.tz),this.speed=Math.min(this.speed,2))}this.distance+=this.speed*t,this.speed>this.topSpeed&&(this.topSpeed=this.speed),v&&v.dist>=g.length-2.2&&(this.finished=!0,this.speed=0,this.steer=0,this._steerPrev=0,this.onEvent("finish",{time:this.time,topSpeed:this.topSpeed*3.6,style:this.style,distance:v.dist,falls:this.falls,gatesTotal:this.gates.length,gatesPassed:this.gatesPassed,gatesMissed:this.gatesMissed,gatePenalty:this.gatePenalty})),this.onGround&&this.updateTracks(),this.positionCamera(t,e,l),this.animateRider(t,e,l,a,r)}updateSlalom(t,e,n,s){if(!(!this.gates.length||!t))for(;this.gateIndex<this.gates.length;){const a=this.gates[this.gateIndex];if(t.dist<a.dist)break;const r=this.pos.x,o=this.pos.z,c=(e-a.x)*a.tx+(s-a.z)*a.tz,l=(r-a.x)*a.tx+(o-a.z)*a.tz;let h=r,u=o,d=this.pos.y;if(Math.abs(l-c)>1e-5){const m=_e(-c/(l-c),0,1);h=e+(r-e)*m,u=s+(o-s)*m,d=n+(this.pos.y-n)*m}const f=(h-a.x)*a.nx+(u-a.z)*a.nz,p=d-(a.y+ys);Math.abs(f)<=a.half+.08&&p<2.6?(this.gatesPassed++,this.onEvent("gate",{index:a.index,total:this.gates.length,passed:!0})):(this.gatesMissed++,this.gatePenalty+=vo,this.time+=vo,this.onEvent("gate",{index:a.index,total:this.gates.length,passed:!1,penalty:vo})),this.gateIndex++}}updateCameraOnly(t){this.positionCamera(t,0,0),this.animateRider(t,0,0,!1,!1)}updateFirstPersonGear(t,e,n,s){const a=this.active&&this.view==="first",r=this.discipline==="snowboard";if(this.fpSki.visible=a&&!r,this.fpBoard.visible=a&&r,this.fpPoles.visible=a&&!r,this.fpArms.visible=a&&!r,!a)return;const o=r?this.fpBoard:this.fpSki,c=Math.sin(this.heading),l=Math.cos(this.heading),h=!this.onGround,u=r?.86:1.12;o.position.set(this.pos.x+c*u,h?this.pos.y-.04:this.pos.y+.012,this.pos.z+l*u);const{gx:d,gz:f}=Bl(this.pos.x,this.pos.z),p=d*c+f*l,x=Math.atan(-p)+(h?_e(-this.vy*.02,-.24,.24):0),m=Math.min(1,this.speed/22),g=this.crashed?.65:-e*(r?.42:.28)*m+(s?r?.22:.1:0);this.fpRoll=ui(this.fpRoll,g,9,t),o.rotation.set(x,this.heading,this.fpRoll),this._fpT+=t;const v=4.4+m*1.4,b=Math.sin(this._fpT*v),y=Math.sin(this._fpT*v+Math.PI),w=n?1:0,E=s?1:0,_=this._landComp||0,M=Math.sin(this._fpT*v*2)*.01*m-_*.045;if(!r){const R=-.56-w*.07-E*.03+M,C=-1.02+w*.05;this.fpPoleL.position.set(-.66,R+b*.016,C+Math.max(0,b)*.045),this.fpPoleR.position.set(.66,R+y*.016,C+Math.max(0,y)*.045),this.fpPoleL.rotation.set(-.55+b*.3-w*.42+E*.16,0,-.22-e*.07-w*.06),this.fpPoleR.rotation.set(-.55+y*.3-w*.42+E*.16,0,.22-e*.07+w*.06),this.fpArmL.position.copy(this.fpPoleL.position),this.fpArmR.position.copy(this.fpPoleR.position),this.fpArmL.rotation.set(.04+w*.16+b*.07,0,-.05-e*.09),this.fpArmR.rotation.set(.04+w*.16+y*.07,0,.05-e*.09)}}positionCamera(t,e,n=0){const s=this.discipline==="snowboard",a=Math.min(1,this.speed/24),r=!!this.input?.tuck,o=!!this.input?.brake,c=this._landComp||0,l=this._snapCam;if(l)this.camYaw=this.heading,this.camRoll=0;else{const v=TM(this.heading,this.camYaw),b=this.view==="first"?10.5:6.4;this.camYaw+=v*(1-Math.exp(-b*t))}this.camShake=Math.max(0,this.camShake-t*2.6);const h=this.camShake,u=Math.sin(e*47)*.035*h,d=Math.cos(e*39)*.022*h,f=Math.sin(e*41)*.025*h,p=Math.sin(this.heading),x=Math.cos(this.heading),m=Math.sin(this.camYaw),g=Math.cos(this.camYaw);if(this.view==="first"){const v=this.crashed?Math.min(1,1-this.crashTimer/.95)*.7:0,b=(r?.2:0)+(o?.06:0)+c*.16,y=Math.sin(e*10+this.time*4)*.02*a+Math.sin(this._fpT*4.4)*.008*a,w=Math.sin(e*3.3+this.time*1.7)*.022*a;this.camera.position.set(this.pos.x+g*w+u,this.pos.y+this.eyeHeight-b+y-v+d,this.pos.z-m*w);const E=9+a*3.5,_=this.camYaw+n*.07,M=this.pos.x+Math.sin(_)*E,R=this.pos.z+Math.cos(_)*E,C=gt(M,R)+ys+1.12-b*.5;this.camera.up.set(0,1,0),this.camera.lookAt(M,C+d*.6,R);let L=-n*.17*a*(s?1.35:1);o&&(L+=(s?.06:.02)*(.5+.5*Math.sin(e*6))),this.crashed&&(L+=Math.sin(e*22)*.28),L+=f,this.camRoll=ui(this.camRoll,L,7,t),this.camera.rotateZ(this.camRoll);const U=75+Math.min(17,this.speed*.52);this.camera.fov=ui(this.camera.fov,U,2.6,t),this.camera.updateProjectionMatrix()}else{this.riderSki.root.visible=this.discipline==="ski",this.riderBoard.root.visible=this.discipline==="snowboard";const v=s?this.riderBoard:this.riderSki,b=Qa(this.pos.x,this.pos.z),y=this.onGround?this.pos.y-.015:Math.max(b,this.pos.y-.045);v.root.position.set(this.pos.x,y,this.pos.z),this.riderShadow&&(this.riderShadow.position.set(this.pos.x,b+.015,this.pos.z),this.riderShadow.material.opacity=.3*_e(1-Math.max(0,this.pos.y-b)*.16,.35,1));const{gx:w,gz:E}=Bl(this.pos.x,this.pos.z),_=w*p+E*x,M=this.onGround?Math.atan(-_):_e(-this.vy*.025,-.32,.32);this.lean=ui(this.lean,-n*(s?.58:.46)*(.25+a*.75),7.5,t);let R=M+(this.onGround?.02:.04),C=this.lean;if(o&&(C+=s?.3:.04),this.crashed){const q=1-this.crashTimer/.95;R-=q*1.25,C+=q*.9,v.root.position.y-=q*.3}v.root.rotation.set(R,this.heading,C);const L=3.7+a*.7,U=1.8+a*.32,G=this.pos.x-m*L,I=this.pos.z-g*L,V=Math.max(gt(G,I)+ys+.95,this.pos.y+U)+d;this._camTarget.set(G+u,V,I);const Z=l?1:1-Math.exp(-8.5*t);this.camera.position.lerp(this._camTarget,Z);const W=4.2+a*3,rt=this.pos.x+m*W,Q=this.pos.z+g*W,j=this.pos.y+.84-(r?.08:0)+(o?.06:0),z=l?1:1-Math.exp(-10*t);this._look.x+=(rt-this._look.x)*z,this._look.y+=(j-this._look.y)*z,this._look.z+=(Q-this._look.z)*z,this.camera.up.set(0,1,0),this.camera.lookAt(this._look);const st=this.crashed?0:-this.lean*.11+f;this.camRoll=ui(this.camRoll,st,6.5,t),this.crashed||this.camera.rotateZ(this.camRoll);const ht=64+Math.min(20,this.speed*.5);this.camera.fov=ui(this.camera.fov,ht,2.6,t),this.camera.updateProjectionMatrix()}this._snapCam=!1,this.updateFirstPersonGear(t,n,r,o)}animateRider(t,e,n,s,a){if(this.view!=="third")return;const r=this.discipline==="snowboard",o=r?this.riderBoard:this.riderSki;if(!o.root.visible)return;const c=_e(this.speed/24,0,1),l=this.onGround?0:1,h=this._landComp||0,u=e+this.time;if(this.crashed){const v=Math.sin(u*14),b=Math.cos(u*11);for(let y=0;y<2;y++){const w=y===0?-1:1;o.legs[y].rotation.set(-.5+w*v*.35,0,w*(.45+b*.15)),o.knees[y].rotation.set(.7+w*b*.4,0,0)}o.upper.rotation.set(-.15+v*.08,b*.12,v*.12);for(let y=0;y<2;y++){const w=y===0?-1:1;o.arms[y].rotation.set(-.4+w*v*.5,0,w*(1.25+b*.25)),o.elbows[y].rotation.set(-.55+w*b*.4,0,0),o.poles[y]&&o.poles[y].rotation.set(.2+w*v*.3,0,w*-.2)}o.head.rotation.set(.15+v*.1,0,0);return}const d=.24+c*.1+(s?.36:0)+(a?.2:0)+l*.16+h*.32;for(let v=0;v<2;v++){const b=v===0?-1:1,y=r?n*b*.6:n*b,w=.4+c*.6;o.legs[v].rotation.x=-d*.62-y*.1*w-l*.1+h*.12,o.knees[v].rotation.x=d*1.18+y*.2*w+l*.25+h*.3,o.legs[v].rotation.z=b*(r?.1:.025)+n*(r?.05:.035)*(.3+c),o.legs[v].rotation.y=a&&!r?b*.16:0,o.knees[v].rotation.z=0}const f=.07+c*.07+(s?.34:0)+a*.06-l*.12+h*.22,p=n*.17*(.35+c*.65)*(r?1.1:1)+h*.05,x=r?n*.16:-n*.1*c;o.upper.rotation.set(f,x,p);const m=3.4+c*1.8,g=this.time*m;for(let v=0;v<2;v++){const b=v===0?-1:1,y=o.arms[v],w=o.elbows[v],E=g+(v===0?0:Math.PI),_=Math.sin(E),M=Math.max(0,_),R=Math.max(0,-_);if(r){const C=b;y.rotation.x=-.22-(C>0?M*.22:R*.1)-l*.45-(s?.3:0)+h*.25,y.rotation.z=b*(.68+l*.42+(a?.25:0))-n*.14+_*.05*b,y.rotation.y=b*.16+n*.1,w.rotation.x=-.5-(C>0?M*.35:R*.2)-l*.35-(s?.45:0),w.rotation.z=b*.12}else if(y.rotation.x=-.42+(s?0:M*.34)-(s?.4:0)-l*.3+h*.3+a*.1,y.rotation.z=b*(.2+l*.55+(a?.28:0)+h*.2)-n*.08,y.rotation.y=b*.06,w.rotation.x=-.55-M*.32+R*.12-(s?.75:0)-l*.2-h*.2,w.rotation.z=0,o.poles[v]){const C=o.poles[v];C.rotation.x=(s?1:.42-M*.52+R*.28)+l*.45+h*.15,C.rotation.y=0,C.rotation.z=b*-.08-n*.06}}o.head.rotation.x=-f*.55+.04+l*.05,o.head.rotation.y=(r?-o.stanceYaw*.82:0)-x*.7+n*.08*c,o.head.rotation.z=-p*.55}getState(){return{active:this.active,finished:this.finished,crashed:this.crashed,falls:this.falls,speedKmh:this.speed*3.6,time:this.time,style:this.style,discipline:this.discipline,view:this.view,onGround:this.onGround,airTime:this.airTime,runName:this.run?.name||"",difficulty:this.run?.difficulty||"green",progress:this.run?_e(this.progress/Math.max(1,this.run.length),0,1):0,lateral:this.lateral,gatesTotal:this.gates.length,gatesPassed:this.gatesPassed,gatesMissed:this.gatesMissed,gatePenalty:this.gatePenalty}}}const RM=[{key:"hospitality",label:"Hospitality",icon:"🏨",color:"#c96f4a"},{key:"lifts",label:"Lift Engineering",icon:"🚡",color:"#3f6f8f"},{key:"mountain",label:"Mountain Ops",icon:"🏔️",color:"#2f6b55"}],si={bunk_stays:{id:"bunk_stays",category:"hospitality",name:"Bunkhouse Blueprints",icon:"🛏️",desc:"Unlocks the Pine Hostel — cheap beds for backpackers and big crowds.",cost:3800,time:24,prereq:[],unlocksBuildings:["hostel"],bonus:{capacity:10}},apres_dining:{id:"apres_dining",category:"hospitality",name:"Après-Ski Flavours",icon:"🍕",desc:"Unlocks the Slice Station pizzeria and the Timber Brew Pub.",cost:7500,time:38,prereq:[],unlocksBuildings:["pizzeria","brewpub"]},boutique_retail:{id:"boutique_retail",category:"hospitality",name:"Boutique Retail",icon:"🧥",desc:"Unlocks Alpine Outfitters, a high-margin clothing and gear boutique.",cost:8500,time:40,prereq:["bunk_stays"],unlocksBuildings:["outfitters"],bonus:{incomeMult:.05}},winter_fun:{id:"winter_fun",category:"hospitality",name:"Winter Activities",icon:"⛸️",desc:"Unlocks the Frozen Pond Ice Rink and the Powder Peak Ski School.",cost:11e3,time:46,prereq:["apres_dining"],unlocksBuildings:["icerink","skischool"],bonus:{appeal:8}},wellness:{id:"wellness",category:"hospitality",name:"Alpine Wellness",icon:"🧖",desc:"Unlocks the Pine Spa & Sauna. Guests stay longer and spend more.",cost:15e3,time:55,prereq:["boutique_retail"],unlocksBuildings:["spa"],bonus:{capacity:12,incomeMult:.06}},nightlife:{id:"nightlife",category:"hospitality",name:"Evening Entertainment",icon:"🎬",desc:"Unlocks the Cozy Cinema for après-ski movie nights.",cost:19e3,time:64,prereq:["apres_dining"],unlocksBuildings:["cinema"],bonus:{appeal:10}},grand_hotels:{id:"grand_hotels",category:"hospitality",name:"Grand Hotel Architecture",icon:"🏨",desc:"Unlocks the Grand Alpine Palace — a huge landmark hotel with 90 beds.",cost:26e3,time:78,prereq:["bunk_stays","apres_dining"],unlocksBuildings:["grandhotel"],bonus:{capacity:20}},luxury_villas:{id:"luxury_villas",category:"hospitality",name:"Luxury Villas",icon:"🏘️",desc:"Unlocks Summit Villas, ultra-premium chalets for wealthy guests.",cost:48e3,time:98,prereq:["grand_hotels","wellness"],unlocksBuildings:["villas"],bonus:{incomeMult:.1,appeal:12}},concierge:{id:"concierge",category:"hospitality",name:"Concierge Service",icon:"🛎️",desc:"A polished guest experience: +18% building income across the resort.",cost:36e3,time:84,prereq:["wellness"],bonus:{incomeMult:.18}},lift_engineering:{id:"lift_engineering",category:"lifts",name:"Cabin Lift Engineering",icon:"🚡",desc:"Unlocks the Sunrise Six — roomier 6-seat cabins that carry more guests per trip and shorten the queue.",cost:4500,time:28,prereq:[],unlocksLifts:["chair"],bonus:{liftCapacity:.1}},cabin_comfort:{id:"cabin_comfort",category:"lifts",name:"Cabin Comfort",icon:"🔥",desc:"Heated seats, wide windows and soft-close doors: all cabins board 25% faster and guests love the ride.",cost:9e3,time:40,prereq:["lift_engineering"],bonus:{cabinBoarding:.25,appeal:6}},express_lifts:{id:"express_lifts",category:"lifts",name:"Detachable Cabin Drives",icon:"⚡",desc:"Unlocks the Aurora Eight — fast detachable 8-seat cabins that glide out of the station and eat queues for breakfast.",cost:17e3,time:58,prereq:["lift_engineering"],unlocksLifts:["express"],bonus:{liftCapacity:.15,cabinBoarding:.1}},gondola_engineering:{id:"gondola_engineering",category:"lifts",name:"Grand Gondola Engineering",icon:"🚡",desc:"Unlocks the Cloud Cabin Gondola — grand 10-seat heated cabins with panoramic glass and the highest capacity on the mountain.",cost:3e4,time:82,prereq:["express_lifts"],unlocksLifts:["gondola"],bonus:{liftCapacity:.2,appeal:8}},lift_ops:{id:"lift_ops",category:"lifts",name:"Lift Operations Academy",icon:"🛠️",desc:"Train lift crews: attendants are 50% more effective at loading cabins, +20% lift capacity and +10% ticket revenue.",cost:21e3,time:64,prereq:["lift_engineering"],bonus:{liftCapacity:.2,ticketMult:.1,staffBonus:.5}},rapid_boarding:{id:"rapid_boarding",category:"lifts",name:"Rapid Boarding Systems",icon:"⏩",desc:"Smart gates and queue lanes: all cabins board 30% faster, so long lines melt away even on busy days.",cost:26e3,time:74,prereq:["cabin_comfort","lift_ops"],bonus:{cabinBoarding:.3,appeal:4}},upper_mountain:{id:"upper_mountain",category:"mountain",name:"Upper Summit Expansion",icon:"🏔️",desc:"Opens the upper mountain: triple the terrain, towering summit peaks, huge bowls and long lift lines.",cost:9500,time:40,prereq:[],expand:{upper:!0},bonus:{appeal:6}},ridge_expansion:{id:"ridge_expansion",category:"mountain",name:"Alpine Ridge Expansion",icon:"🗺️",desc:"Opens the vast east and west ridge bowls for giant new lift lines and all-day runs.",cost:2e4,time:68,prereq:["upper_mountain"],expand:{ridge:!0},bonus:{appeal:10}},snowmaking:{id:"snowmaking",category:"mountain",name:"Snowmaking Network",icon:"❄️",desc:"Guaranteed fresh powder all season: +18 capacity and +8 appeal.",cost:12500,time:46,prereq:[],bonus:{capacity:18,appeal:8}},snow_grooming:{id:"snow_grooming",category:"mountain",name:"Snow Grooming Fleet",icon:"🚜",desc:"Silky corduroy every morning: guests stay longer (+12% income) and love the resort.",cost:16e3,time:56,prereq:["upper_mountain"],bonus:{incomeMult:.12,appeal:6}},powder_patrol:{id:"powder_patrol",category:"mountain",name:"Powder Patrol Academy",icon:"🚑",desc:"Professional patrol team: +15% ticket revenue and a safer, more trusted mountain.",cost:14500,time:50,prereq:["upper_mountain"],bonus:{ticketMult:.15,appeal:4}},resort_brand:{id:"resort_brand",category:"mountain",name:"Destination Marketing",icon:"📣",desc:"Advertise Powder Peak as the cozy destination of the mountains: +12% tickets and more guests.",cost:18500,time:62,prereq:["snowmaking"],bonus:{ticketMult:.12,guestCap:30,appeal:10}},legacy:{id:"legacy",category:"hospitality",name:"Powder Peak Legacy",icon:"👑",desc:"Turn your little hill into a world-famous ski empire. +40% income, +25% tickets, +25 appeal.",cost:12e4,time:120,prereq:["luxury_villas","gondola_engineering","ridge_expansion"],bonus:{incomeMult:.4,ticketMult:.25,appeal:25,capacity:30}}};function Tf(i,t){const e=si[i];return e?e.prereq.every(n=>t.has(n)):!1}function CM(i,t,e,n){const s=si[i];if(!s)return{ok:!1,reason:"Unknown research."};if(t.has(i))return{ok:!1,reason:"Already researched."};if(e)return{ok:!1,reason:"Finish the current research project first."};if(!Tf(i,t)){const a=s.prereq.find(r=>!t.has(r));return{ok:!1,reason:`Requires ${si[a]?.name||"earlier research"} first.`}}return n<s.cost?{ok:!1,reason:`Not enough funds (${s.cost.toLocaleString()} needed).`}:{ok:!0,reason:""}}class PM{constructor(){this.enabled=!0,this.ctx=null,this.master=null,this.windGain=null,this.noiseBuffer=null,this.initialized=!1}ensure(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.4:0,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let o=0;o<e;o++)s[o]=Math.random()*2-1;this.noiseBuffer=n;const a=this.ctx.createBufferSource();a.buffer=n,a.loop=!0;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=380,r.Q.value=.55,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.012,a.connect(r).connect(this.windGain).connect(this.master),a.start(),this.initialized=!0}catch{this.initialized=!1}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setEnabled(t){this.enabled=!!t,this.master&&(this.master.gain.value=this.enabled?.4:0)}setWind(t){if(!this.initialized||!this.windGain)return;const e=this.ctx.currentTime;this.windGain.gain.setTargetAtTime(.01+t*.14,e,.25)}tone(t,e,n="sine",s=.15,a=0){if(!(!this.initialized||!this.enabled))try{const r=this.ctx.currentTime+a,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(t,r),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(s,r+.015),c.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(c).connect(this.master),o.start(r),o.stop(r+e+.05)}catch{}}noiseBurst(t=.25,e=700,n=.12,s=.8){if(!(!this.initialized||!this.enabled))try{const a=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(e,a),o.Q.value=s;const c=this.ctx.createGain();c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(c).connect(this.master),r.start(a,Math.random()),r.stop(a+t+.05)}catch{}}click(){this.tone(660,.07,"sine",.06)}coin(){this.tone(880,.16,"sine",.09),this.tone(1320,.22,"sine",.06,.06)}build(){this.tone(196,.2,"triangle",.16),this.tone(392,.18,"sine",.1,.05),this.tone(587,.25,"sine",.08,.12)}success(){this.tone(523,.18,"sine",.1),this.tone(659,.18,"sine",.1,.1),this.tone(784,.32,"sine",.11,.2)}jump(){this.noiseBurst(.2,900,.08,.6)}land(){this.tone(110,.18,"sine",.18),this.noiseBurst(.2,500,.1,.5)}error(){this.tone(180,.16,"triangle",.12)}alarm(){this.tone(220,.34,"sawtooth",.07),this.tone(165,.46,"sawtooth",.06,.18)}rumble(){this.noiseBurst(1.1,170,.16,.4),this.tone(68,.9,"sine",.14)}}const LM={cafe:"The cocoa recipe is a closely guarded family secret.",bakery:"The first cinnamon batch disappears before the lifts open.",rental:"Every pair of rental skis comes with a complimentary pep talk.",gift:"The tiny carved pine trees are whittled by the lift operator.",cabin:"Guests swear the fireplace crackles in perfect rhythm.",restaurant:"The chef’s mountain stew simmers for nine hours every day.",hotel:"Room 7 has the best sunrise view on the whole mountain.",hostel:"The bunkroom wall is covered in postcards from happy guests.",pizzeria:"The wood-fired oven is older than the resort itself.",brewpub:"The board game shelf has never lost a piece. Somehow.",outfitters:"The mannequin in the window is called “Baron von Puffer”.",icerink:"The zamboni is a refurbished snowmobile with a very good hat.",skischool:"Instructors hand out tiny “I snowplowed!” badges to beginners.",spa:"The sauna smells like cedar, eucalyptus and warm towels.",cinema:"Blanket fort night is every Friday. Attendance is mandatory.",grandhotel:"The chandelier was assembled from 400 recycled ski poles.",villas:"Each chalet has a private hot tub and a very smug mountain view."},IM={platter:"The little Pine Cabins are slow but cheerful — every ride starts with a wave from the attendant.",chair:"Sunrise Six cabins have big windows and seats for six friends.",express:"Aurora Eight cabins glide out of the station in seconds — the queue barely has time to form.",gondola:"The grand Cloud Cabin gondolas are heated and have the best views on the mountain."};class DM{constructor(t){this.handlers=t,this.el={};const e=["loading","tycoon-ui","money-val","guests-val","rating-val","income-val","day-val","stat-money","sidebar","btn-expand","btn-collapse","building-grid","lift-grid","runs-list","buildings-list","lifts-list","resort-summary","goals-list","research-list","btn-night","night-hint","place-banner","place-banner-text","btn-cancel-place","disaster-banner","disaster-ico","disaster-title","disaster-sub","disaster-timer","draw-hud","draw-title","draw-length","draw-drop","draw-avg","draw-max","draw-diff","draw-cost","draw-reason","btn-draw-undo","btn-draw-cancel","btn-draw-finish","btn-draw-run","btn-open-build","btn-ride","mode-hint","building-card","fc-icon","fc-name","fc-type","fc-income","fc-appeal","fc-cap","fc-desc","fc-served","fc-earned","fc-day","fc-fun","fc-upgrade-note","fc-close","fc-upgrade","fc-demolish","lift-card","lc-icon","lc-name","lc-type","lc-speed","lc-cap","lc-riders","lc-length","lc-rise","lc-status","lc-desc","lc-fun","lc-upgrades","lc-toggle","lc-close","lc-delete","lc-seats","lc-queue","lc-wait","lc-staff","lc-staff-note","lc-staff-hire","lc-staff-fire","guest-card","gc-icon","gc-name","gc-sub","gc-mood","gc-runs","gc-lifts","gc-activity","gc-fun","gc-close","ride-hud","ride-diff","ride-run-name","ride-time","ride-style","ride-progress","ride-speed","ride-view","ride-discipline","ride-flash","ride-nets","ride-slalom","ride-touch","modal-backdrop","modal","toasts","floaters","btn-sound","btn-help","btn-new","btn-fullscreen","btn-install","btn-more","topbar","lift-hud","lift-title","lift-length","lift-rise","lift-cost","lift-reason","btn-lift-cancel","btn-lift-undo","path-hud","path-title","path-poles","path-length","path-cost","path-reason","btn-path-undo","btn-path-cancel","btn-path-finish","btn-path-queue","btn-path-foot","path-grid","paths-list"];for(const n of e)this.el[n]=document.getElementById(n);this.selectedBuildingType=null,this.selectedBuildingId=null,this.selectedLiftId=null,this.selectedGuestId=null,this._liftOptionsKey="",this.buildingDefs={},this.liftDefs={},this.activeResearchId=null,this.prevMoney=null,this.modalCloseHandler=null,this.bind()}bind(){document.querySelectorAll(".tab").forEach(t=>{t.addEventListener("click",()=>this.switchTab(t.dataset.tab))}),this.el["btn-collapse"].addEventListener("click",()=>this.setSidebarCollapsed(!0)),this.el["btn-expand"].addEventListener("click",()=>this.setSidebarCollapsed(!1)),this.el["btn-draw-run"].addEventListener("click",()=>this.handlers.onStartDraw()),this.el["btn-draw-undo"].addEventListener("click",()=>this.handlers.onUndoDrawPoint()),this.el["btn-draw-cancel"].addEventListener("click",()=>this.handlers.onCancelDraw()),this.el["btn-draw-finish"].addEventListener("click",()=>this.handlers.onFinishDraw()),this.el["btn-open-build"].addEventListener("click",()=>{this.setSidebarCollapsed(!1),this.switchTab("build")}),this.el["btn-ride"].addEventListener("click",()=>this.handlers.onRideClick()),this.el["btn-night"]&&this.el["btn-night"].addEventListener("click",()=>this.handlers.onToggleNight()),this.el["btn-fullscreen"]?.addEventListener("click",()=>this.handlers.onToggleFullscreen?.()),this.el["btn-install"]?.addEventListener("click",()=>this.handlers.onInstall?.()),this.el["btn-more"]?.addEventListener("click",t=>{t.stopPropagation(),this.el.topbar?.classList.toggle("menu-open")}),this.el.topbar?.addEventListener("click",t=>{const e=t.target.closest(".top-actions .icon-btn");e&&e.id!=="btn-more"&&this.el.topbar.classList.remove("menu-open")}),document.addEventListener("pointerdown",t=>{t.target.closest("#topbar")||this.el.topbar?.classList.remove("menu-open")},!0),this.el["btn-sound"].addEventListener("click",()=>this.handlers.onToggleSound()),this.el["btn-help"].addEventListener("click",()=>this.handlers.onHelp()),this.el["btn-new"].addEventListener("click",()=>this.handlers.onNewResort()),this.el["btn-cancel-place"].addEventListener("click",()=>this.handlers.onCancelPlace()),this.el["btn-lift-cancel"].addEventListener("click",()=>this.handlers.onCancelLift()),this.el["btn-lift-undo"].addEventListener("click",()=>this.handlers.onUndoLift()),this.el["btn-path-queue"]?.addEventListener("click",()=>this.handlers.onStartPath?.("queue")),this.el["btn-path-foot"]?.addEventListener("click",()=>this.handlers.onStartPath?.("footpath")),this.el["btn-path-undo"]?.addEventListener("click",()=>this.handlers.onUndoPath?.()),this.el["btn-path-cancel"]?.addEventListener("click",()=>this.handlers.onCancelPath?.()),this.el["btn-path-finish"]?.addEventListener("click",()=>this.handlers.onFinishPath?.()),this.el["fc-close"].addEventListener("click",()=>this.handlers.onCloseInspector()),this.el["fc-upgrade"].addEventListener("click",()=>{this.selectedBuildingId!=null&&this.handlers.onUpgradeBuilding&&this.handlers.onUpgradeBuilding(this.selectedBuildingId)}),this.el["fc-demolish"].addEventListener("click",()=>{this.selectedBuildingId!=null&&this.handlers.onDemolishBuilding(this.selectedBuildingId)}),this.el["lc-close"].addEventListener("click",()=>this.handlers.onCloseInspector()),this.el["lc-toggle"].addEventListener("click",()=>{this.selectedLiftId!=null&&this.handlers.onToggleLift(this.selectedLiftId)}),this.el["lc-delete"].addEventListener("click",()=>{this.selectedLiftId!=null&&this.handlers.onDeleteLift(this.selectedLiftId)}),this.el["lc-upgrades"].addEventListener("click",t=>{const e=t.target.closest("button[data-upgrade-type]");!e||e.disabled||this.selectedLiftId==null||this.handlers.onUpgradeLift(this.selectedLiftId,e.dataset.upgradeType)}),this.el["lc-staff-hire"]&&this.el["lc-staff-hire"].addEventListener("click",()=>{this.selectedLiftId!=null&&this.handlers.onHireStaff&&this.handlers.onHireStaff(this.selectedLiftId)}),this.el["lc-staff-fire"]&&this.el["lc-staff-fire"].addEventListener("click",()=>{this.selectedLiftId!=null&&this.handlers.onFireStaff&&this.handlers.onFireStaff(this.selectedLiftId)}),this.el["gc-close"].addEventListener("click",()=>this.handlers.onCloseInspector()),document.querySelectorAll("[data-cam]").forEach(t=>{t.addEventListener("click",()=>this.handlers.onCameraPreset(t.dataset.cam))}),this.el["modal-backdrop"].addEventListener("click",t=>{t.target===this.el["modal-backdrop"]&&this.closeModal()}),this.el["building-grid"].addEventListener("click",t=>{const e=t.target.closest(".bcard");e&&this.handlers.onSelectBuilding(e.dataset.type)}),this.el["lift-grid"].addEventListener("click",t=>{const e=t.target.closest(".lift-card");e&&this.handlers.onSelectLift(e.dataset.type)}),this.el["runs-list"].addEventListener("click",t=>{const e=t.target.closest("button[data-act]");if(!e)return;const n=e.closest("[data-run-id]");if(!n)return;const s=Number(n.dataset.runId);e.dataset.act==="toggle"?this.handlers.onToggleRun(s):e.dataset.act==="slalom"?this.handlers.onToggleSlalom(s):e.dataset.act==="ride"?this.handlers.onRideRun(s):e.dataset.act==="delete"&&this.handlers.onDeleteRun(s)}),this.el["lifts-list"].addEventListener("click",t=>{const e=t.target.closest("[data-lift-id]");if(!e)return;const n=Number(e.dataset.liftId),s=t.target.closest("button[data-act]");if(!s){this.handlers.onInspectLift(n);return}s.dataset.act==="toggle"?this.handlers.onToggleLift(n):s.dataset.act==="delete"?this.handlers.onDeleteLift(n):s.dataset.act==="inspect"&&this.handlers.onInspectLift(n)}),this.el["buildings-list"].addEventListener("click",t=>{const e=t.target.closest("[data-building-id]");if(!e)return;const n=Number(e.dataset.buildingId),s=t.target.closest("button[data-act]");s&&s.dataset.act==="demolish"?this.handlers.onDemolishBuilding(n):this.handlers.onInspectBuilding(n)}),this.el["paths-list"]?.addEventListener("click",t=>{const e=t.target.closest("[data-path-id]"),n=t.target.closest('button[data-act="delete"]');!e||!n||this.handlers.onDeletePath?.(Number(e.dataset.pathId))}),this.el["research-list"].addEventListener("click",t=>{const e=t.target.closest(".research-card");e&&this.handlers.onStartResearch(e.dataset.researchId)})}switchTab(t){document.querySelectorAll(".tab").forEach(e=>e.classList.toggle("active",e.dataset.tab===t)),document.querySelectorAll(".tab-panel").forEach(e=>e.classList.toggle("active",e.id===`panel-${t}`)),this.el.sidebar.classList.toggle("research-mode",t==="research"),document.body.classList.toggle("research-open",t==="research"),t==="research"&&requestAnimationFrame(()=>this.layoutResearchTree())}setSidebarCollapsed(t){this.el.sidebar.classList.toggle("collapsed",t),this.el["btn-expand"].classList.toggle("hidden",!t)}populateBuildings(t,e){this.buildingDefs=t;const n=this.el["building-grid"];n.innerHTML="";for(const s of e){const a=t[s],r=document.createElement("button");r.className="bcard",r.dataset.type=s,r.dataset.cost=String(a.cost),r.title=a.desc,r.innerHTML=`
        <div class="bcard-top">
          <span class="bcard-icon">${a.icon}</span>
          <span class="bcard-cost">${Ue(a.cost)}</span>
        </div>
        <span class="bcard-name">${a.name}</span>
        <span class="bcard-meta">appeal +${a.appeal} · ${a.capacity} guests</span>
        <span class="bcard-lock">🔒 Needs research</span>`,n.appendChild(r)}}updateBuildingCards(t,e,n=null){this.selectedBuildingType=e;const s=n||new Set;document.querySelectorAll(".bcard").forEach(a=>{const r=a.dataset.type,o=this.buildingDefs[r];if(!o)return;const c=!!(o.requireResearch&&!s.has(o.requireResearch)),l=Number(a.dataset.cost||0);a.classList.toggle("selected",r===e),a.classList.toggle("research-locked",c),a.classList.toggle("locked",!c&&t<l);const h=a.querySelector(".bcard-lock");h&&(h.style.display=c?"block":"none")})}populateLifts(t,e){this.liftDefs=t;const n=this.el["lift-grid"];if(n){n.innerHTML="";for(const s of e){const a=t[s],r=document.createElement("button");r.className="lift-card",r.dataset.type=s,r.dataset.cost=String(a.baseCost),r.title=a.desc,r.innerHTML=`
        <div class="bcard-top">
          <span class="bcard-icon">${a.icon}</span>
          <span class="bcard-cost">from ${Ue(a.baseCost)}</span>
        </div>
        <span class="bcard-name">${a.name}</span>
        <span class="bcard-meta">${a.seats}-seat cabins · ${a.capacity} riders</span>
        <span class="bcard-lock">🔒 Needs research</span>`,n.appendChild(r)}}}updateLiftCards(t,e,n=null){const s=n||new Set;document.querySelectorAll(".lift-card").forEach(a=>{const r=a.dataset.type,o=this.liftDefs[r],c=!!(o&&o.requireResearch&&!s.has(o.requireResearch));a.classList.toggle("selected",r===e),a.classList.toggle("research-locked",c),a.classList.toggle("locked",!c&&t<o.baseCost);const l=a.querySelector(".bcard-lock");l&&(l.style.display=c?"block":"none")})}updateStats(t){const e=this.el["money-val"],n=Math.floor(t.money);if(e.textContent=Ue(n),this.prevMoney!==null&&n>this.prevMoney+.5){const s=this.el["stat-money"];s.classList.remove("pulse"),s.offsetWidth,s.classList.add("pulse")}this.prevMoney=n,this.el["guests-val"].textContent=`${Math.round(t.guests)} / ${t.capacity}`,this.el["rating-val"].textContent=`${t.rating.toFixed(1)} ★`,this.el["income-val"].textContent=`+$${Math.round(t.incomeRate)}/s`,this.el["day-val"].textContent=String(t.day)}updateNight(t){const e=this.el["btn-night"];e&&(e.textContent=t?"🌙 Night skiing: On":"☀️ Night skiing: Off",e.classList.toggle("active",!!t))}updateResort(t,e,n,s,a=[],r={},o=[]){const c=this.el["runs-list"];t.length===0?c.innerHTML='<div class="list-empty">No runs yet — draw one on the mountain.</div>':c.innerHTML=t.map(p=>{const x=ms[p.difficulty],m=p.slalom?` · 🚩 slalom (${p.slalomGates?.length||0} gates)`:"";return`<div class="run-row" data-run-id="${p.id}">
            <span class="run-dot" style="background:${x.css}"></span>
            <div class="row-main">
              <div class="row-title">${In(p.name)} <span class="badge ${p.difficulty}">${x.label}</span></div>
              <div class="row-sub">${Math.round(p.length)} m · avg ${p.avgDeg.toFixed(1)}° · max ${p.maxDeg.toFixed(1)}° · netted${m}${p.open?"":" · closed"}</div>
            </div>
            <div class="row-actions">
              <button class="mini-btn ${p.open?"":"off"}" data-act="toggle" title="${p.open?"Close run":"Open run"}">${p.open?"⏸":"▶"}</button>
              <button class="mini-btn ${p.slalom?"active":""}" data-act="slalom" title="${p.slalom?"Remove slalom course":"Add slalom course (+3s per missed gate)"}">🚩</button>
              <button class="mini-btn" data-act="ride" title="Ride this run">🎿</button>
              <button class="mini-btn danger" data-act="delete" title="Remove run">🗑</button>
            </div>
          </div>`}).join("");const l=this.el["lifts-list"];l&&(a.length===0?l.innerHTML='<div class="list-empty">No ski lifts yet.</div>':l.innerHTML=a.map(p=>{const x=r[p.type]||{},m=p.queue?p.queue.reduce((v,b)=>v+(b.active&&b.state==="queue"&&b.lift===p?1:0),0):0,g=p.staff||0;return`<div class="lift-row" data-lift-id="${p.id}">
              <span style="font-size:18px">${x.icon||"🚡"}</span>
              <div class="row-main">
                <div class="row-title">${In(p.name)}${p.open?"":" · closed"}</div>
                <div class="row-sub">${In(x.name||p.type)} · ${x.seats||4}-seat cabins · ${Math.round(p.length)} m<span class="lift-queue${m>=8?" warn":""}" data-lift-queue="${p.id}">${m>0?` · 🧍 ${m} in line`:""}</span><span class="lift-staff" data-lift-staff="${p.id}">${g>0?` · 👷 ${g}`:""}</span></div>
              </div>
              <div class="row-actions">
                <button class="mini-btn" data-act="inspect" title="Inspect & upgrade lift">🔍</button>
                <button class="mini-btn ${p.open?"":"off"}" data-act="toggle" title="${p.open?"Close lift":"Open lift"}">${p.open?"⏸":"▶"}</button>
                <button class="mini-btn danger" data-act="delete" title="Remove lift">🗑</button>
              </div>
            </div>`}).join(""));const h=this.el["buildings-list"];e.length===0?h.innerHTML='<div class="list-empty">No buildings yet — pick one from the Build tab.</div>':h.innerHTML=e.map(p=>{const x=n[p.type],m=bs(p),g=m.level>1?` · Lv ${m.level}`:"";return`<div class="b-row" data-building-id="${p.id}">
            <span style="font-size:20px">${x.icon}</span>
            <div class="row-main">
              <div class="row-title">${In(x.name)}${g}</div>
              <div class="row-sub">+$${m.income.toFixed(2)}/guest/s · appeal +${m.appeal}</div>
            </div>
            <div class="row-actions">
              <button class="mini-btn danger" data-act="demolish" title="Demolish">🗑</button>
            </div>
          </div>`}).join("");const u=this.el["paths-list"];u&&(o.length===0?u.innerHTML='<div class="list-empty">No paths or queue lines yet — plant poles from the Build tab.</div>':u.innerHTML=o.map(p=>{const x=p.kind==="queue",m=x?`Queue line${p.liftName?` · ${In(p.liftName)}`:""}`:"Footpath",g=x?"🎏":"🪵";return`<div class="path-row" data-path-id="${p.id}">
              <span style="font-size:18px">${g}</span>
              <div class="row-main">
                <div class="row-title">${m}</div>
                <div class="row-sub">${p.poles} pole${p.poles===1?"":"s"} · ${Math.round(p.length)} m</div>
              </div>
              <div class="row-actions">
                <button class="mini-btn danger" data-act="delete" title="Remove ${x?"queue line":"footpath"}">🗑</button>
              </div>
            </div>`}).join(""));const d=e.reduce((p,x)=>p+bs(x).income,0),f=o.length?` · ${o.length} path${o.length===1?"":"s"}`:"";this.el["resort-summary"].textContent=`${t.length} run${t.length===1?"":"s"} · ${a.length} lift${a.length===1?"":"s"} · ${e.length} building${e.length===1?"":"s"}${f} · up to ${s} guests · +$${d.toFixed(2)}/guest/s`}updateResearch(t,e,n,s,a){this.activeResearchId=s?.id||null;const r=this.el["research-list"];if(!r)return;const o=r.querySelector(".research-tree-scroll"),c=o?.scrollLeft||0,l=o?.scrollTop||0,h=150,u=110,d=28,f=16,p=14,x=36,m=16,g={key:"finale",label:"Powder Peak Legacy",icon:"👑",color:"#b8862f"},v=[...e,g],b=Object.values(t),y=new Map(b.map((z,st)=>[z.id,st])),w={};for(let z=0;z<b.length+2;z++){let st=!1;for(const ht of b){if(w[ht.id]!=null)continue;if(!ht.prereq.length){w[ht.id]=0,st=!0;continue}const q=ht.prereq.map(ut=>w[ut]);q.every(ut=>ut!=null)&&(w[ht.id]=Math.max(...q)+1,st=!0)}if(!st)break}for(const z of b)w[z.id]==null&&(w[z.id]=0);const E=new Map(v.map(z=>[z.key,[]]));for(const z of b){const st=z.id==="legacy"?"finale":z.category;E.has(st)||E.set(st,[]),E.get(st).push(z)}const _={},M=[];let R=0,C=0;for(const z of v){const st=E.get(z.key)||[];if(!st.length)continue;const ht=new Map;for(const bt of st){const Nt=w[bt.id];C=Math.max(C,Nt),ht.has(Nt)||ht.set(Nt,[]),ht.get(Nt).push(bt)}for(const bt of ht.values())bt.sort((Nt,dt)=>(y.get(Nt.id)||0)-(y.get(dt.id)||0));let q=1;for(const bt of ht.values())q=Math.max(q,bt.length);const ut=x+q*u+Math.max(0,q-1)*f;M.push({...z,y:R,height:ut,count:st.length});for(const[bt,Nt]of ht.entries())Nt.forEach((dt,Ut)=>{_[dt.id]={x:p+bt*(h+d),y:R+x+Ut*(u+f),lane:z.key}});R+=ut+m}const L=Math.max(220,R-m),U=p*2+(C+1)*h+C*d,G=b.filter(z=>n.has(z.id)).length,I=s?t[s.id]:null,V=s?Math.max(0,Math.min(100,(s.total-s.remaining)/s.total*100)):0,Z=b.length?Math.round(G/b.length*100):0,W=M.map(z=>`<div class="research-lane-label" style="left:${p}px;top:${z.y}px;color:${z.color}">
          <span class="rl-icon">${z.icon}</span>
          <span class="rl-name">${In(z.label)}</span>
          <span class="rl-count">${b.filter(st=>(st.id==="legacy"?"finale":st.category)===z.key&&n.has(st.id)).length}/${z.count}</span>
        </div>`).join("");let rt="";for(const z of b){const st=_[z.id];if(st)for(const ht of z.prereq){const q=_[ht];if(!q)continue;const ut=q.x+h,bt=q.y+u/2,Nt=st.x,dt=st.y+u/2,Ut=Math.max(18,(Nt-ut)*.55),jt=z.prereq.every(ce=>n.has(ce)),Wt=n.has(z.id)?"done":jt?"ready":"locked";rt+=`<path class="rlink ${Wt}" d="M ${ut} ${bt} C ${ut+Ut} ${bt}, ${Nt-Ut} ${dt}, ${Nt} ${dt}"/>
          <circle class="rlink-dot ${Wt}" cx="${Nt}" cy="${dt}" r="2.6"/>`}}const Q=b.map(z=>{const st=_[z.id];if(!st)return"";const ht=v.find(de=>de.key===st.lane)||e[0]||{color:"#c96f4a"},q=n.has(z.id),ut=s&&s.id===z.id,bt=z.prereq.every(de=>n.has(de)),Nt=a>=z.cost;let dt="research-card";q?dt+=" done":ut?dt+=" active":bt?Nt||(dt+=" unaffordable"):dt+=" prereq-locked";const Ut=z.prereq.find(de=>!n.has(de)),jt=z.prereq.map(de=>t[de]?.name||de).join(" + "),Wt=`${z.name} — ${z.desc}${jt?` Requires: ${jt}.`:""}${q?" (discovered)":` Cost ${Ue(z.cost)}, ${z.time}s.`}`;let ce;return q?ce='<span class="rc-status done">✓ Discovered</span>':ut?ce=`<span class="rc-status active">Researching ${Math.ceil(s.remaining)}s</span>
            <div class="research-progress"><div class="research-progress-fill" style="width:${V}%"></div></div>`:bt?Nt?ce='<span class="rc-status available">▶ Start research</span>':ce='<span class="rc-status poor">Need funds</span>':ce=`<span class="rc-status locked">After ${In(t[Ut]?.name||"earlier research")}</span>`,`<div class="${dt}" data-research-id="${z.id}" title="${In(Wt)}"
          style="left:${st.x}px;top:${st.y}px;width:${h}px;height:${u}px;--lane-color:${ht.color}">
          <div class="rc-top">
            <span class="rc-icon">${z.icon}</span>
            <span class="rc-cost">${q?"✓":`${Ue(z.cost)} · ${z.time}s`}</span>
          </div>
          <div class="rc-title">${In(z.name)}</div>
          <div class="rc-desc">${In(z.desc)}</div>
          ${ce}
        </div>`}).join("");r.innerHTML=`
      <div class="research-hero">
        <div class="rh-head">
          <div>
            <span class="rh-kicker">Research tree</span>
            <h3>Mountain mastery</h3>
          </div>
          <div class="rh-count"><b>${G}</b><span>/${b.length}</span><small>${Z}%</small></div>
        </div>
        <div class="rh-bar"><div class="rh-bar-fill" style="width:${Z}%"></div></div>
        <div class="rh-active">
          ${I?`<span class="rh-pulse"></span><b>${In(I.name)}</b><span class="rh-left">${Math.ceil(s.remaining)}s left</span>`:G===b.length?'<span class="rh-idle">Every project discovered — Powder Peak is a legend.</span>':'<span class="rh-idle">Pick a glowing node to start your next route.</span>'}
        </div>
      </div>
      <div class="research-legend">
        <span><i class="lg done"></i>Discovered</span>
        <span><i class="lg ready"></i>Route open</span>
        <span><i class="lg locked"></i>Locked</span>
        <span class="lg-hint">Dashed = research the route first</span>
      </div>
      <div class="research-tree-scroll">
        <div class="research-tree" style="width:${U}px;height:${L}px">
          <svg class="research-links" width="${U}" height="${L}" viewBox="0 0 ${U} ${L}" aria-hidden="true">
            ${rt}
          </svg>
          ${W}
          ${Q}
        </div>
      </div>`;const j=r.querySelector(".research-tree-scroll");j&&(j.scrollLeft=c,j.scrollTop=l)}layoutResearchTree(){}updateResearchProgress(t,e){if(!this.activeResearchId)return;const n=this.el["research-list"]?.querySelector(`.research-card[data-research-id="${this.activeResearchId}"]`);if(!n)return;const s=Math.max(0,Math.min(100,(e-t)/e*100)),a=n.querySelector(".research-progress-fill");a&&(a.style.width=`${s}%`);const r=n.querySelector(".rc-status.active");r&&(r.textContent=`Researching ${Math.ceil(t)}s`)}updateGoals(t){this.el["goals-list"].innerHTML=t.map(e=>`<div class="goal ${e.done?"done":""}">
          <div class="goal-check">${e.done?"✓":""}</div>
          <div class="goal-text">
            <div class="goal-title">${In(e.title)}</div>
            <div class="goal-sub">${In(e.sub)}</div>
          </div>
          <div class="goal-reward">${e.done?"✓ claimed":`+${Ue(e.reward)}`}</div>
        </div>`).join("")}setSoundIcon(t){const e=this.el["btn-sound"];e.textContent=t?"🔊":"🔇",e.classList.toggle("muted",!t)}setFullscreenIcon(t){const e=this.el["btn-fullscreen"];e&&(e.textContent=t?"🗗":"⛶",e.title=t?"Exit fullscreen":"Fullscreen",e.classList.toggle("active",!!t))}showInstallButton(t){const e=this.el["btn-install"];e&&e.classList.toggle("hidden",!t)}showToast(t,e="info"){const n=this.el.toasts;for(;n.children.length>=4;)n.firstElementChild.remove();const s=document.createElement("div");s.className=`toast ${e}`,s.textContent=t,n.appendChild(s),setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},3400)}spawnFloater(t,e,n,s=""){const a=document.createElement("div");a.className=`floater ${s}`,a.style.left=`${t}px`,a.style.top=`${e}px`,a.textContent=n,this.el.floaters.appendChild(a),setTimeout(()=>a.remove(),1400)}showDrawHud(t,e,n){if(this.el["draw-hud"].classList.remove("hidden"),this.el["draw-title"].textContent=e?`Drawing a new run · ${e} point${e===1?"":"s"}`:"Drawing a new run",!t||t.length===void 0){this.el["draw-length"].textContent="0 m",this.el["draw-drop"].textContent="0 m",this.el["draw-avg"].textContent="0°",this.el["draw-max"].textContent="0°",this.el["draw-diff"].className="badge green",this.el["draw-diff"].textContent="Green",this.el["draw-cost"].textContent="$0",this.el["draw-reason"].textContent="Click near a lift top to start, then wind down to a lift base.",this.el["draw-reason"].className="draw-reason",this.el["btn-draw-finish"].disabled=!0,this.updateHudActive();return}const s=ms[t.difficulty];this.el["draw-length"].textContent=`${Math.round(t.length)} m`,this.el["draw-drop"].textContent=`${Math.round(t.drop)} m`,this.el["draw-avg"].textContent=`${t.avgDeg.toFixed(1)}°`,this.el["draw-max"].textContent=`${t.maxDeg.toFixed(1)}°`,this.el["draw-diff"].className=`badge ${t.difficulty}`,this.el["draw-diff"].textContent=s.label,this.el["draw-cost"].textContent=Ue(t.cost);const a=this.el["draw-reason"];t.valid?n<t.cost?(a.textContent=`Not enough funds — this run costs ${Ue(t.cost)}.`,a.className="draw-reason",this.el["btn-draw-finish"].disabled=!0):(a.textContent=`${s.name} run — wide with safety nets. Press Finish or Enter.`,a.className="draw-reason ok",this.el["btn-draw-finish"].disabled=!1):(a.textContent=t.reason,a.className="draw-reason",this.el["btn-draw-finish"].disabled=!0),this.updateHudActive()}hideDrawHud(){this.el["draw-hud"].classList.add("hidden"),this.updateHudActive()}updateHudActive(){const t=["draw-hud","lift-hud","path-hud"].some(e=>this.el[e]&&!this.el[e].classList.contains("hidden"));document.body.classList.toggle("hud-active",t)}showLiftHud(t){const e=this.el["lift-hud"];if(!e)return;e.classList.remove("hidden");const n=this.liftDefs[t.type]||{};this.el["lift-title"].textContent=t.baseSet?`${n.icon||"🚡"} ${n.name||"Lift"} — place top station`:`${n.icon||"🚡"} ${n.name||"Lift"} — place base station`,this.el["lift-length"].textContent=t.length!=null?`${Math.round(t.length)} m`:"—",this.el["lift-rise"].textContent=t.rise!=null?`${Math.round(t.rise)} m`:"—",this.el["lift-cost"].textContent=t.cost!=null?Ue(t.cost):"—";const s=this.el["lift-reason"];s.textContent=t.reason||"",s.className=`draw-reason ${t.valid?"ok":""}`,this.el["btn-lift-undo"].style.visibility=t.baseSet?"visible":"hidden",this.updateHudActive()}hideLiftHud(){this.el["lift-hud"]&&this.el["lift-hud"].classList.add("hidden"),this.updateHudActive()}updatePathCards(t=null){for(const e of["queue","footpath"]){const n=this.el[e==="queue"?"btn-path-queue":"btn-path-foot"];n&&n.classList.toggle("selected",e===t)}}showPathHud(t){const e=this.el["path-hud"];if(!e)return;e.classList.remove("hidden");const n=t.kind==="queue";this.el["path-title"].textContent=n?t.liftName?`🎏 Queue line · ${t.liftName}`:"🎏 Queue line — plant the first pole near a lift base":"🪵 Footpath — plant poles along your walkway",this.el["path-poles"].textContent=String(t.poles??0),this.el["path-length"].textContent=`${Math.round(t.length??0)} m`,this.el["path-cost"].textContent=Ue(t.cost??0);const s=this.el["path-reason"];s.textContent=t.reason||"",s.className=`draw-reason${t.valid?" ok":""}`,this.el["btn-path-finish"].disabled=!t.canFinish,this.updateHudActive()}hidePathHud(){this.el["path-hud"]&&this.el["path-hud"].classList.add("hidden"),this.updateHudActive()}updateDisasterBanner(t){const e=this.el["disaster-banner"];if(e){if(!t){e.classList.add("hidden");return}e.classList.remove("hidden"),this.el["disaster-ico"].textContent=t.icon,this.el["disaster-title"].textContent=t.name,this.el["disaster-sub"].textContent=t.desc,this.el["disaster-timer"].textContent=`${Math.ceil(t.remaining)}s`}}showPlaceBanner(t){this.el["place-banner-text"].textContent=t,this.el["place-banner"].classList.remove("hidden")}hidePlaceBanner(){this.el["place-banner"].classList.add("hidden")}showBuildingCard(t,e,n=null){this.selectedBuildingId=t.id,this.selectedLiftId=null,this.selectedGuestId=null,this.el["lift-card"].classList.add("hidden"),this.el["guest-card"].classList.add("hidden"),this.updateBuildingCard(t,e,n),this.el["building-card"].classList.remove("hidden")}updateBuildingCard(t,e,n=null){const s=bs(t),a=n||{maxed:s.level>=3,cost:0,unlocked:!0,affordable:!1};this.el["fc-icon"].textContent=e.icon,this.el["fc-name"].textContent=e.name,this.el["fc-type"].textContent=`Village building · Level ${s.level}${s.level>1?" ★":""}`,this.el["fc-income"].textContent=`$${s.income.toFixed(2)}/guest/s`,this.el["fc-appeal"].textContent=`+${s.appeal}`,this.el["fc-cap"].textContent=String(s.capacity),this.el["fc-served"].textContent=Math.round(t.guestsServed||0).toLocaleString("en-US"),this.el["fc-earned"].textContent=Ue(Math.round(t.totalEarned||0)),this.el["fc-day"].textContent=`Day ${t.builtDay||1}`,this.el["fc-desc"].textContent=e.desc,this.el["fc-fun"].textContent=`✦ ${LM[t.type]||"A cozy corner of Powder Peak."}`,this.el["fc-upgrade-note"].textContent=a.maxed?"":a.reason||"";const r=this.el["fc-upgrade"];r&&(a.maxed?(r.textContent="Max level",r.disabled=!0,r.title="This building is fully renovated."):(r.textContent=`Upgrade ${Ue(a.cost)}`,r.disabled=!(a.unlocked&&a.affordable),r.title=a.reason||""))}showLiftCard(t,e,n=[],s={}){this.selectedLiftId=t.id,this.selectedBuildingId=null,this.selectedGuestId=null,this.el["building-card"].classList.add("hidden"),this.el["guest-card"].classList.add("hidden"),this._liftOptionsKey="",this.updateLiftCard(t,e,n,s,!0),this.el["lift-card"].classList.remove("hidden")}updateLiftCard(t,e,n=[],s={},a=!1){this.el["lc-icon"].textContent=e.icon||"🚡",this.el["lc-name"].textContent=t.name,this.el["lc-type"].textContent=e.name||t.type,this.el["lc-speed"].textContent=`${(e.speed??0).toFixed(1)} m/s`,this.el["lc-cap"].textContent=`${e.capacity??0}`,this.el["lc-riders"].textContent=`${s.riders??0}`;const r=s.queue??(t.queue?t.queue.length:0),o=s.wait??0,c=s.staff??t.staff??0;if(this.el["lc-seats"]&&(this.el["lc-seats"].textContent=`${e.seats??0}`),this.el["lc-queue"]&&(this.el["lc-queue"].textContent=r>0?`${r} in line`:"No queue",this.el["lc-queue"].classList.toggle("warn",r>=8)),this.el["lc-wait"]&&(this.el["lc-wait"].textContent=r>0?`~${Math.max(1,Math.round(o))}s`:"—"),this.el["lc-staff"]&&(this.el["lc-staff"].textContent=`${c} / ${Ai}`),this.el["lc-staff-note"]){const u=s.loadTime!=null?` · loads a cabin every ${s.loadTime.toFixed(1)}s`:"",d=c>0?" · attendants speed up boarding":" · hire attendants to load cabins faster";this.el["lc-staff-note"].textContent=`${c} / ${Ai} attendants${u}${d}`}if(this.el["lc-staff-hire"]){const u=gf*(c+1);this.el["lc-staff-hire"].textContent=c>=Ai?"Crew full":`Hire ${Ue(u)}`,this.el["lc-staff-hire"].disabled=c>=Ai}this.el["lc-staff-fire"]&&(this.el["lc-staff-fire"].textContent="Fire",this.el["lc-staff-fire"].disabled=c<=0),this.el["lc-length"].textContent=`${Math.round(t.length)} m`,this.el["lc-rise"].textContent=`+${Math.round(t.rise)} m`,this.el["lc-status"].textContent=t.open?"Open":"Closed",this.el["lc-desc"].textContent=e.desc||"",this.el["lc-fun"].textContent=`✦ ${IM[t.type]||"A trusty way up the mountain."}${s.rides?` · ${s.rides} rides today`:""}`,this.el["lc-toggle"].textContent=t.open?"Close lift":"Open lift";const l=`${t.type}|${n.map(u=>`${u.type}:${u.unlocked?1:0}:${u.affordable?1:0}`).join(",")}`;if(!a&&l===this._liftOptionsKey)return;this._liftOptionsKey=l;const h=this.el["lc-upgrades"];n.length?h.innerHTML=n.map(u=>{const d=u.unlocked&&u.affordable;return`<div class="lc-upgrade">
            <div>
              <b>${u.def.icon} ${In(u.def.name)}</b>
              <span>${In(u.reason)}</span>
            </div>
            <button data-upgrade-type="${u.type}" ${d?"":"disabled"}>${Ue(u.cost)}</button>
          </div>`}).join(""):h.innerHTML='<div class="lc-upgrade"><span class="lc-maxed">Top-tier lift — fully upgraded.</span></div>'}updateLiftQueues(t){for(const e of t){const n=document.querySelector(`[data-lift-queue="${e.id}"]`),s=e.queue?e.queue.reduce((r,o)=>r+(o.active&&o.state==="queue"&&o.lift===e?1:0),0):0;n&&(n.textContent=s>0?` · 🧍 ${s} in line`:"",n.classList.toggle("warn",s>=8));const a=document.querySelector(`[data-lift-staff="${e.id}"]`);a&&(a.textContent=(e.staff||0)>0?` · 👷 ${e.staff}`:"")}}showGuestCard(t){this.selectedGuestId=t.id,this.selectedBuildingId=null,this.selectedLiftId=null,this.el["building-card"].classList.add("hidden"),this.el["lift-card"].classList.add("hidden"),this.updateGuestCard(t),this.el["guest-card"].classList.remove("hidden")}updateGuestCard(t){this.el["gc-icon"].textContent=t.style==="Snowboard"?"🏂":"⛷️",this.el["gc-name"].textContent=t.name,this.el["gc-sub"].textContent=`From ${t.home} · ${t.age} · ${t.personality}`,this.el["gc-mood"].textContent=t.mood,this.el["gc-runs"].textContent=String(t.runsSkied),this.el["gc-lifts"].textContent=String(t.liftsRidden),this.el["gc-activity"].textContent=t.activity;const e=t.routeLifts>1?` · Taking ${t.routeLifts} lifts (${t.routeStep||""})`:"";this.el["gc-fun"].textContent=`${t.style} fan${e}. Favorite run: ${t.favoriteRun}. Falls today: ${t.falls}. Snack: ${t.snack}. Dream: ${t.dream}.`}hideInspector(){this.selectedBuildingId=null,this.selectedLiftId=null,this.selectedGuestId=null,this.el["building-card"].classList.add("hidden"),this.el["lift-card"].classList.add("hidden"),this.el["guest-card"].classList.add("hidden")}hideBuildingCard(){this.hideInspector()}setRideMode(t){document.body.classList.toggle("riding",t),this.el["ride-hud"].classList.toggle("hidden",!t)}setRideNets(t){const e=this.el["ride-nets"];e&&(e.textContent=t?"Lowered":"Raised",e.classList.toggle("lowered",!!t))}updateRideHud(t){this.el["ride-speed"].textContent=String(Math.round(t.speedKmh)),this.el["ride-time"].textContent=Zu(t.time),this.el["ride-style"].textContent=String(t.style),this.el["ride-progress"].textContent=`${Math.round(t.progress*100)}%`,this.el["ride-run-name"].textContent=t.runName;const e=ms[t.difficulty];this.el["ride-diff"].className=`badge ${t.difficulty}`,this.el["ride-diff"].textContent=e.label,this.el["ride-view"].textContent=t.view==="first"?"First person":"Third person",this.el["ride-discipline"].textContent=t.discipline==="ski"?"Skis":"Snowboard";const n=this.el["ride-touch"]?.querySelector('[data-ride="camera"]');n&&(n.textContent=t.view==="first"?"1st":"3rd",n.title=`Camera: ${t.view==="first"?"first":"third"} person`);const s=this.el["ride-touch"]?.querySelector('[data-ride="discipline"]');s&&(s.textContent=t.discipline==="ski"?"⛷️ Skis":"🏂 Board");const a=this.el["ride-slalom"];if(a)if(t.gatesTotal>0){a.classList.remove("hidden"),a.classList.toggle("missed",t.gatesMissed>0);const r=t.gatesPassed+t.gatesMissed,o=t.gatesMissed>0?` · +${Math.round(t.gatePenalty)}s`:"";a.textContent=`🚩 ${r}/${t.gatesTotal}${o}`}else a.classList.add("hidden")}flashRide(t){const e=this.el["ride-flash"];e.textContent=t,e.classList.add("show"),clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>e.classList.remove("show"),1400)}closeModal(){if(this.el["modal-backdrop"].classList.add("hidden"),this.el.modal.innerHTML="",this.modalCloseHandler){const t=this.modalCloseHandler;this.modalCloseHandler=null,t()}}openModal(t,e=null){this.modalCloseHandler=e,this.el.modal.innerHTML=t,this.el["modal-backdrop"].classList.remove("hidden")}showWelcome(t){this.openModal(`
      <div class="welcome-hero">
        <span class="emoji">🏔️</span>
        <div>
          <h2>Welcome to Powder Peak</h2>
          <p class="modal-sub" style="margin:0">A tiny lift, one friendly run and a big mountain to grow. Build a cozy ski empire one lift at a time.</p>
        </div>
      </div>
      <div class="welcome-grid">
        <div class="welcome-card"><b>🚡 Build cabin lifts</b><span>Every lift is an enclosed cabin lift. Research bigger, faster cabins (Sunrise Six, Aurora Eight, Cloud Cabin Gondola) as you grow. Runs must start at a lift top and finish at a lift base.</span></div>
        <div class="welcome-card"><b>🧍 Queues &amp; lift crew</b><span>Crowds form a line beside the base station. Select a lift to hire attendants (faster boarding) or upgrade to a bigger cabin that carries more guests per trip.</span></div>
        <div class="welcome-card"><b>✏️ Draw wide, natural runs</b><span>Every run is a wide groomed snow trail with safety nets that rise only while you ride. Steepness sets its grade, from green to black. Hit a net and you fall — no shortcuts!</span></div>
        <div class="welcome-card"><b>🚩 Slalom courses</b><span>Add alternating red and blue gates to any run from the Resort tab or ride picker. Ski through every gate — each missed gate adds +3 seconds to your time.</span></div>
        <div class="welcome-card"><b>🔬 Research tree</b><span>Follow branches from node to node: bigger hotels, more shops, faster lifts, or open the Upper Summit and Alpine Ridge expansions.</span></div>
        <div class="welcome-card"><b>🎿 Ride it yourself</b><span>Ski or snowboard in first or third person with realistic carving, tucking, jumps and spins.</span></div>
      </div>
      <div class="welcome-keys">
        <kbd>Drag</kbd> orbit <kbd>Right-drag</kbd> pan <kbd>Scroll</kbd> zoom <kbd>Esc</kbd> cancel <kbd>R</kbd> ride
      </div>
      <div class="modal-actions">
        <button class="primary-btn" id="modal-start">Let's build! ⛷️</button>
      </div>
    `),this.el.modal.querySelector("#modal-start").addEventListener("click",()=>{this.closeModal(),t&&t()})}showHelp(){this.openModal(`
      <button class="modal-close" id="modal-x">✕</button>
      <h2>How to play</h2>
      <p class="modal-sub">Powder Peak is a cozy ski resort tycoon. Start with one little cabin lift, grow into a mountain empire, then go ride your own runs.</p>
      <h3>🚡 Lifts & runs</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Pick a lift type in <b>Build</b>, click the base station, then click higher up the mountain for the top station.
        Draw a run with <b>Draw a new run</b>: glowing circles show the valid start area around every lift top and the finish area around every lift base.
        Runs cannot pass through buildings — route them around the village. Every run is a wide natural snow trail with marker poles and safety nets along both edges.
        Nets stay lowered in resort view, rise automatically while you ride, and you can lower or raise them with <b>N</b>.
        If you touch a net while riding, you fall and lose style, so you cannot cut off the course.
        The run's grade comes from steepness: <b class="badge green">Green</b>, <b class="badge blue">Blue</b>, <b class="badge red">Red</b> or <b class="badge black">Black</b>.
      </p>
      <h3>🧍 Queues &amp; lift crew</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Every lift is an enclosed cabin lift, and guests stand in a visible line beside the base station when the mountain gets busy.
        Click a lift to inspect its queue and wait time. <b>Hire attendants</b> (up to two per lift) so cabins load faster, or <b>upgrade to a bigger cabin</b> — more seats per cabin and faster line speed.
        Research <b>Cabin Comfort</b>, <b>Lift Operations Academy</b> and <b>Rapid Boarding Systems</b> to make boarding even quicker.
      </p>
      <h3>🚶 Paths &amp; lines</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        In the <b>Build</b> tab, plant poles to shape a <b>queue line</b> near a lift base (poles with warm red rope) — waiting guests line up between your poles along the rope instead of standing scattered around.
        Plant poles for a <b>footpath</b> to lay a packed-snow walkway between them; guests follow your footpaths when walking between lifts, runs and the village.
        Paths and lines cost a small fee per pole, can be removed from the <b>Resort</b> tab, and are saved with your resort.
      </p>
      <h3>🚩 Slalom</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Toggle the <b>🚩 slalom</b> button on any run in the <b>Resort</b> tab (or in the ride picker) to place a course of alternating red and blue gates down the trail.
        While riding that run, pass between the two poles of every gate. Each missed gate adds <b>+3 seconds</b> to your run time — the HUD shows your gate progress and penalties.
      </p>
      <h3>🔍 Inspect &amp; upgrade</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Click any guest, building or lift in the world (or in the Resort list) to inspect it. Guests share fun facts and their current route — they can chain multiple lifts and runs to reach their favourite trail.
        Select a lift to upgrade it to a better researched type, and renovate buildings up to Level 3 (the final level needs Concierge Service research).
      </p>
      <h3>🔬 Research & progression</h3>
      <p class="modal-sub" style="margin-bottom:8px">
        Open the <b>Research</b> tab to explore the tech tree. Follow the branches to see exactly which project unlocks the next one:
        hospitality unlocks bigger hotels, restaurants, boutiques, spa, cinema and villas;
        lift engineering unlocks bigger cabins (Sunrise Six, Aurora Eight, Cloud Cabin Gondola) plus comfort and boarding upgrades; mountain ops opens the Upper Summit and Alpine Ridge expansions and boosts your economy.
        Only one project runs at a time — plan your next move while guests spend money.
      </p>
      <h3>🎿 Riding</h3>
      <div class="welcome-keys">
        <kbd>A</kbd>/<kbd>D</kbd> or arrows carve · <kbd>W</kbd> tuck / push · <kbd>S</kbd> brake · <kbd>Space</kbd> jump
        · <kbd>C</kbd> first/third person · <kbd>V</kbd> skis/snowboard · <kbd>N</kbd> lower/raise nets · <kbd>Esc</kbd> back to resort
      </div>
      <h3>🖱️ Camera</h3>
      <div class="welcome-keys">
        <kbd>Drag</kbd> orbit · <kbd>Right-drag</kbd> pan · <kbd>Scroll</kbd> zoom · <kbd>1</kbd> overview · <kbd>2</kbd> village · <kbd>3</kbd> summit
      </div>
      <div class="modal-actions">
        <button class="secondary-btn" id="modal-x2">Got it</button>
      </div>
    `);const t=()=>this.closeModal();this.el.modal.querySelector("#modal-x").addEventListener("click",t),this.el.modal.querySelector("#modal-x2").addEventListener("click",t)}showNewResortConfirm(t){this.openModal(`
      <h2>Start a fresh resort?</h2>
      <p class="modal-sub">This clears your lifts, runs, buildings, research, funds and goals and starts a new Powder Peak with the starter Pine Cabin lift and Sunrise Run.</p>
      <div class="modal-actions">
        <button class="ghost-btn" id="modal-cancel">Keep my resort</button>
        <button class="primary-btn" id="modal-confirm">Start fresh</button>
      </div>
    `),this.el.modal.querySelector("#modal-cancel").addEventListener("click",()=>this.closeModal()),this.el.modal.querySelector("#modal-confirm").addEventListener("click",()=>{this.closeModal(),t()})}showRidePicker(t,e,n,s,a=null){let r=e??t.find(p=>p.open)?.id??t[0]?.id??null,o=n==="snowboard"?"snowboard":"ski";const c=t.filter(p=>p.open);(r==null||!c.some(p=>p.id===r))&&(r=c[0]?.id??null);const l=p=>{const x=p.slalom?` · 🚩 slalom (${p.slalomGates?.length||0} gates)`:"";return`${Math.round(p.length)} m · avg ${p.avgDeg.toFixed(1)}° · max ${p.maxDeg.toFixed(1)}° · netted${x}${p.open?"":" · closed"}`},h=t.length?t.map(p=>{const x=ms[p.difficulty],m=!p.open;return`<button class="picker-run ${p.id===r?"selected":""}" data-run-id="${p.id}" ${m?'disabled style="opacity:.45"':""}>
              <span class="run-dot" style="background:${x.css}"></span>
              <span class="row-main">
                <span class="row-title">${In(p.name)} <span class="badge ${p.difficulty}">${x.label}</span></span>
                <span class="row-sub">${l(p)}</span>
              </span>
              <span style="font-size:16px">${p.id===r?"✓":""}</span>
            </button>`}).join(""):'<div class="list-empty">No runs yet. Draw one on the mountain first.</div>';this.openModal(`
      <button class="modal-close" id="modal-x">✕</button>
      <h2>Go for a run</h2>
      <p class="modal-sub">Pick one of your runs and choose how you want to ride it. Stay inside the safety nets — touching one means a fall.</p>
      <div class="picker-list" id="picker-list">${h}</div>
      <div class="picker-label">Ride style</div>
      <div class="segmented" id="discipline-seg">
        <button data-disc="ski" class="${o==="ski"?"active":""}">⛷️ Skis</button>
        <button data-disc="snowboard" class="${o==="snowboard"?"active":""}">🏂 Snowboard</button>
      </div>
      <div class="picker-label">Slalom course</div>
      <button class="slalom-toggle" id="picker-slalom" type="button">
        <span>🚩 Add slalom gates to this run</span>
        <b id="picker-slalom-state">Off</b>
      </button>
      <div class="modal-actions">
        <button class="ghost-btn" id="modal-cancel">Cancel</button>
        <button class="primary-btn" id="modal-start" ${r==null?"disabled":""}>Start ride 🎿</button>
      </div>
    `);const u=this.el.modal,d=()=>{const p=t.find(g=>g.id===r),x=u.querySelector("#picker-slalom");if(!p||!x)return;const m=!!p.slalom;x.classList.toggle("on",m),x.disabled=!a||!p.open,x.querySelector("#picker-slalom-state").textContent=m?`On · ${p.slalomGates?.length||0} gates · +3s per miss`:"Off · +3s per miss"};d(),u.querySelector("#modal-x").addEventListener("click",()=>this.closeModal()),u.querySelector("#modal-cancel").addEventListener("click",()=>this.closeModal()),u.querySelectorAll(".picker-run").forEach(p=>{p.disabled||p.addEventListener("click",()=>{r=Number(p.dataset.runId),u.querySelectorAll(".picker-run").forEach(x=>{x.classList.toggle("selected",Number(x.dataset.runId)===r);const m=x.querySelector("span:last-child");m&&(m.textContent=Number(x.dataset.runId)===r?"✓":"")}),u.querySelector("#modal-start").disabled=!1,d()})}),u.querySelectorAll("#discipline-seg button").forEach(p=>{p.addEventListener("click",()=>{o=p.dataset.disc,u.querySelectorAll("#discipline-seg button").forEach(x=>x.classList.toggle("active",x===p))})});const f=u.querySelector("#picker-slalom");f&&f.addEventListener("click",()=>{if(r==null||!a)return;a(r);const p=t.find(m=>m.id===r),x=u.querySelector(`.picker-run[data-run-id="${r}"] .row-sub`);p&&x&&(x.textContent=l(p)),d()}),u.querySelector("#modal-start").addEventListener("click",()=>{if(r==null)return;const p=r;this.closeModal(),s(p,o)})}showRunComplete(t,e,n,s){const a=ms[e.difficulty],r=t.gatesTotal>0?`<div class="summary-stat"><span>Slalom gates</span><b>${t.gatesPassed}/${t.gatesTotal}</b></div>
         <div class="summary-stat"><span>Gate penalty</span><b>+${Math.round(t.gatePenalty||0)}s</b></div>`:"";this.openModal(`
      <div class="welcome-hero">
        <span class="emoji">🎉</span>
        <div>
          <h2>Run complete!</h2>
          <p class="modal-sub" style="margin:0">${In(e.name)} <span class="badge ${e.difficulty}">${a.label}</span></p>
        </div>
      </div>
      <div class="summary-stats">
        <div class="summary-stat"><span>Time</span><b>${Zu(t.time)}</b></div>
        <div class="summary-stat"><span>Top speed</span><b>${Math.round(t.topSpeed)}<small style="font-size:11px"> km/h</small></b></div>
        <div class="summary-stat"><span>Style</span><b>${t.style}</b></div>
        <div class="summary-stat"><span>Distance</span><b>${Math.round(t.distance)}<small style="font-size:11px"> m</small></b></div>
        <div class="summary-stat"><span>Falls</span><b>${t.falls??0}</b></div>
        ${r}
      </div>
      <p class="modal-sub">The mountain looks lovely from down here. Ready for another lap or back to running the resort?</p>
      <div class="modal-actions">
        <button class="secondary-btn" id="modal-back">Back to resort</button>
        <button class="primary-btn" id="modal-again">Ride again 🎿</button>
      </div>
    `),this.el.modal.querySelector("#modal-back").addEventListener("click",()=>{this.closeModal(),s&&s()}),this.el.modal.querySelector("#modal-again").addEventListener("click",()=>{this.closeModal(),n&&n()})}hideLoading(){this.el.loading.classList.add("fade"),setTimeout(()=>this.el.loading.classList.add("hidden"),700)}}function In(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const bi={blizzard:{id:"blizzard",name:"Blizzard",icon:"🌨️",duration:32,weight:5,desc:"Heavy snow and wind sweep the mountain — guests are heading indoors.",guestMult:.55,incomeMult:.8},avalanche:{id:"avalanche",name:"Avalanche",icon:"🏔️",duration:42,weight:3,desc:"A snow slide buried a run — closed while ski patrol clears it.",guestMult:.94,incomeMult:.94},outage:{id:"outage",name:"Power outage",icon:"⚡",duration:24,weight:2,desc:"The lifts have stopped while the crew resets the power grid.",guestMult:.85,incomeMult:.85}},Af=2,$c=[200,380],Rf=[260,520],Cf=60,Yl=(i,t)=>i+Math.random()*(t-i);function md(i){const t=i.samples,e=t.length,n=Math.min(e-2,Math.max(1,Math.floor(e*(.38+Math.random()*.24)))),s=t[n],a=new Se;a.name=`avalanche-mound-${i.id}`,a.position.set(s.x,s.y,s.z),a.rotation.y=Math.atan2(s.tx,s.tz);const r=new Pe({color:15989247}),o=new Pe({color:14544123}),c=i.halfWidth??8.4,l=(h,u,d,f,p,x,m)=>{const g=new xe(1,14,10),v=g.attributes.position;for(let y=0;y<v.count;y++){const w=v.getX(y),E=v.getY(y),_=v.getZ(y),M=1+.13*Math.sin(w*5.1+_*3.7)+.08*Math.sin(_*7.3-E*4.1);v.setXYZ(y,w*M,E*M,_*M)}g.computeVertexNormals();const b=new xt(g,m);b.scale.set(h,u,d),b.position.set(f,x,p),b.castShadow=!0,b.receiveShadow=!0,a.add(b)};return l(c*1.02,2.1,7.2,0,0,.35,r),l(c*.72,1.55,4.6,-c*.32,4.8,.15,o),l(c*.62,1.35,3.9,c*.36,-4.4,.1,r),l(c*.35,.9,2.2,-c*.1,-7.2,.05,o),a}class NM{constructor({scene:t,world:e,runManager:n,liftManager:s,guestManager:a,hooks:r={}}){this.scene=t,this.world=e,this.runManager=n,this.liftManager=s,this.guestManager=a,this.hooks=r,this.active=null,this.cooldown=Yl(...$c)}getInfo(){const t=this.active;if(!t)return null;const e=bi[t.type];return{type:t.type,name:e.name,icon:e.icon,desc:t.detail||e.desc,remaining:Math.max(0,t.remaining),duration:t.duration}}getGuestMult(){return this.active?bi[this.active.type]?.guestMult??1:1}getIncomeMult(){return this.active?bi[this.active.type]?.incomeMult??1:1}isRunBlocked(t){return!!(this.active&&this.active.type==="avalanche"&&this.active.runId===t)}isLiftBlocked(t){return!!(this.active&&this.active.type==="outage"&&this.active.liftIds?.includes(t))}update(t,e){if(this.active){if(this.active.remaining-=t,this.active.type==="blizzard"){const s=.34+Math.sin(e*1.7)*.1+Math.sin(e*.6)*.06;this.hooks.setWind?.(s)}this.active.remaining<=0&&this.endActive();return}if(this.cooldown-=t,this.cooldown>0)return;if((this.hooks.getDay?.()??1)<Af){this.cooldown=20;return}this.triggerRandom()||(this.cooldown=30)}eligibleTypes(){const t=["blizzard"];return this.runManager.runs.some(e=>e.open)&&t.push("avalanche"),this.liftManager.lifts.some(e=>e.open)&&t.push("outage"),t}triggerRandom(){const t=this.eligibleTypes();if(!t.length)return!1;const e=t.map(r=>bi[r].weight),n=e.reduce((r,o)=>r+o,0);let s=Math.random()*n,a=t[t.length-1];for(let r=0;r<t.length;r++)if(s-=e[r],s<=0){a=t[r];break}return this.trigger(a)}trigger(t){return this.active||!bi[t]?!1:t==="avalanche"?this.startAvalanche():t==="outage"?this.startOutage():this.startBlizzard()}startBlizzard(){const t=bi.blizzard;return this.active={type:"blizzard",remaining:t.duration,duration:t.duration,detail:t.desc},this.world.setStorm(1),this.guestManager.invalidateRoutes(),this.hooks.audio?.("alarm"),this.hooks.toast?.(`${t.icon} Blizzard! Heavy snow and wind — guests are heading indoors.`,"bad"),this.hooks.refresh?.(),!0}startAvalanche(){const t=bi.avalanche,e=this.runManager.runs.filter(a=>a.open);if(!e.length)return!1;const n=e[Math.floor(Math.random()*e.length)];n.open=!1,this.guestManager.onRunRemoved(n);const s=md(n);return this.scene.add(s),this.active={type:"avalanche",remaining:t.duration,duration:t.duration,runId:n.id,runName:n.name,wasOpen:!0,mound:s,detail:`A snow slide buried ${n.name} — closed while ski patrol clears it.`},this.hooks.audio?.("rumble"),this.hooks.toast?.(`${t.icon} Avalanche on ${n.name}! The run is closed while ski patrol clears it.`,"bad"),this.hooks.refresh?.(),!0}startOutage(){const t=bi.outage,e=this.liftManager.lifts.filter(a=>a.open);if(!e.length)return!1;const n=e.map(a=>a.id),s=e.map(a=>a.name);for(const a of e)a.open=!1,a.frozen=!0;return this.guestManager.invalidateRoutes(),this.active={type:"outage",remaining:t.duration,duration:t.duration,liftIds:n,liftNames:s,detail:t.desc},this.hooks.audio?.("alarm"),this.hooks.toast?.(`${t.icon} Power outage! Lifts are stopped while the crew resets the grid.`,"bad"),this.hooks.refresh?.(),!0}removeMound(t){t&&(this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}))}endActive(){const t=this.active;if(t){if(this.active=null,t.type==="blizzard")this.world.setStorm(0),this.hooks.setWind?.(0),this.hooks.setPowderBonus?.(Cf),this.hooks.toast?.("☀️ The blizzard has passed — fresh powder! Guests are thrilled.","good"),this.hooks.audio?.("success");else if(t.type==="avalanche"){this.removeMound(t.mound);const e=this.runManager.runs.find(n=>n.id===t.runId);e?(t.wasOpen&&(e.open=!0),this.guestManager.invalidateRoutes(),this.hooks.toast?.(`⛷️ Ski patrol cleared ${t.runName} — the run is open again!`,"good")):this.hooks.toast?.("⛷️ Ski patrol finished clearing the avalanche.","good"),this.hooks.audio?.("success")}else if(t.type==="outage"){let e=0;for(const n of t.liftIds||[]){const s=this.liftManager.lifts.find(a=>a.id===n);s&&(s.open=!0,s.frozen=!1,e++)}this.guestManager.invalidateRoutes(),this.hooks.toast?.(e?"⚡ Power restored — lifts are running again.":"⚡ Power restored.","good"),this.hooks.audio?.("success")}this.cooldown=Yl(...Rf),this.hooks.refresh?.()}}clear(){const t=this.active;if(t){if(t.type==="blizzard")this.world.setStorm(0);else if(t.type==="avalanche"){this.removeMound(t.mound);const e=this.runManager.runs.find(n=>n.id===t.runId);e&&t.wasOpen&&(e.open=!0)}else if(t.type==="outage")for(const e of t.liftIds||[]){const n=this.liftManager.lifts.find(s=>s.id===e);n&&(n.open=!0,n.frozen=!1)}this.active=null}this.cooldown=Yl(...$c),this.hooks.setWind?.(0)}serialize(){const t=this.active;return{cooldown:this.cooldown,active:t?{type:t.type,remaining:t.remaining,duration:t.duration,runId:t.runId,runName:t.runName,wasOpen:t.wasOpen,liftIds:t.liftIds?[...t.liftIds]:void 0,liftNames:t.liftNames?[...t.liftNames]:void 0,detail:t.detail}:null}}restore(t){if(!t||typeof t!="object")return;Number.isFinite(t.cooldown)&&(this.cooldown=Math.max(0,t.cooldown));const e=t.active;if(!e||!bi[e.type])return;const n=bi[e.type],s=Number.isFinite(e.remaining)?Math.max(.1,e.remaining):n.duration;if(e.type==="blizzard")this.active={type:"blizzard",remaining:s,duration:e.duration||n.duration,detail:e.detail||n.desc},this.world.setStorm(1);else if(e.type==="avalanche"){const a=this.runManager.runs.find(o=>o.id===e.runId)||this.runManager.runs.find(o=>o.name===e.runName);if(!a)return;a.open=!1;const r=md(a);this.scene.add(r),this.active={type:"avalanche",remaining:s,duration:e.duration||n.duration,runId:a.id,runName:a.name,wasOpen:e.wasOpen!==!1,mound:r,detail:e.detail||n.desc},this.guestManager.invalidateRoutes()}else if(e.type==="outage"){const a=Array.isArray(e.liftIds)?e.liftIds:[],r=Array.isArray(e.liftNames)?e.liftNames:[];let o=this.liftManager.lifts.filter(c=>a.includes(c.id)||r.includes(c.name));o.length===0&&(o=this.liftManager.lifts.filter(c=>!c.open));for(const c of o)c.open=!1,c.frozen=!0;this.active={type:"outage",remaining:s,duration:e.duration||n.duration,liftIds:o.map(c=>c.id),liftNames:o.map(c=>c.name),detail:e.detail||n.desc},this.guestManager.invalidateRoutes()}}}const vh="powder-peak-save-v2",_h=5e3,_s={type:"platter",base:{x:44,z:112},top:{x:22,z:-12},name:"Pine Cabin"},gr=[{x:28,z:-3},{x:60,z:24},{x:6,z:58},{x:58,z:90},{x:48,z:104}],Mr={overview:{pos:[212,222,530],target:[-18,84,-112]},village:{pos:[150,56,320],target:[22,6,148]},summit:{pos:[235,305,-130],target:[-20,205,-530]}},yr=[{id:"drawRun",title:"Draw your own ski run",sub:"Shape a netted run from a lift top down to a lift base.",reward:1200,test:()=>S.userRunsCreated>=1},{id:"cafe",title:"Build a Cocoa Chalet",sub:"A warm drink station for chilly skiers.",reward:900,test:()=>Le.buildings.some(i=>i.type==="cafe")},{id:"restaurant",title:"Open the Peak Bistro",sub:"Fill hungry guests with mountain food.",reward:1200,test:()=>Le.buildings.some(i=>i.type==="restaurant")},{id:"hotel",title:"Open the Alpine Lodge",sub:"Give guests a cozy place to stay.",reward:1600,test:()=>Le.buildings.some(i=>i.type==="hotel")},{id:"secondLift",title:"Build your second ski lift",sub:"Add a lift to open new terrain and carry more guests.",reward:1800,test:()=>Gt.lifts.length>=2},{id:"firstResearch",title:"Complete your first research",sub:"Pick a branch and research something new.",reward:1200,test:()=>Object.values(S.research.completed).some(Boolean)},{id:"guests40",title:"Welcome 40 guests",sub:"Grow your resort’s appeal and capacity.",reward:2e3,test:()=>S.guestCount>=40},{id:"chairlift",title:"Open a Sunrise Six cabin",sub:"Research cabin lift engineering and build a 6-seat cabin lift.",reward:2200,test:()=>Gt.lifts.some(i=>i.type==="chair")},{id:"upperMountain",title:"Open the Upper Summit",sub:"Research the upper mountain expansion.",reward:3e3,test:()=>S.expansions.upper},{id:"fiveRuns",title:"Open five ski runs",sub:"A proper trail map takes shape.",reward:3500,test:()=>Te.runs.filter(i=>i.open).length>=5},{id:"ride",title:"Ride a run in first person",sub:"Pick a run and take it yourself — skis or snowboard.",reward:1e3,test:()=>S.rode===!0},{id:"gondola",title:"Build a Cloud Cabin Gondola",sub:"Research cabin lifts and connect a new summit.",reward:4e3,test:()=>Gt.lifts.some(i=>i.type==="gondola")},{id:"ridge",title:"Open the Alpine Ridge",sub:"Expand the resort to the east and west ridges.",reward:5e3,test:()=>S.expansions.ridge},{id:"guests100",title:"Welcome 100 guests",sub:"Become a destination resort.",reward:5e3,test:()=>S.guestCount>=100},{id:"grandhotel",title:"Build the Grand Alpine Palace",sub:"A landmark hotel for 90 guests.",reward:6e3,test:()=>Le.buildings.some(i=>i.type==="grandhotel")},{id:"income200",title:"Earn $200 per second",sub:"A thriving, humming mountain economy.",reward:8e3,test:()=>S.incomeRate>=200},{id:"legacy",title:"Achieve Powder Peak Legacy",sub:"Complete the ultimate research project.",reward:15e3,test:()=>!!S.research.completed.legacy}];function UM(){try{const i=document.createElement("canvas"),t=i.getContext("webgl")||i.getContext("experimental-webgl");if(!t)return!1;const e=t.getExtension("WEBGL_debug_renderer_info"),n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));return/intel.*(hd|uhd|iris)|swiftshader|basic render/i.test(n)}catch{return!1}}const Pf=UM(),Nn=document.getElementById("scene"),ri=new $_({canvas:Nn,antialias:!Pf,powerPreference:"high-performance"}),FM=Math.min(window.devicePixelRatio||1,Pf?1:1.5);let zs=1;function ko(){ri.setPixelRatio(Math.max(.6,FM*zs))}ko();ri.setSize(window.innerWidth,window.innerHeight);ri.shadowMap.enabled=!0;ri.shadowMap.type=ir;ri.shadowMap.autoUpdate=!1;ri.shadowMap.needsUpdate=!0;ri.toneMapping=Jc;ri.toneMappingExposure=1.02;ri.outputColorSpace=gn;const oi=new m0,xn=new fi(48,window.innerWidth/window.innerHeight,.15,5400);xn.position.set(...Mr.overview.pos);oi.add(xn);p1(oi);const Hi=_1(oi),Gt=new V1(oi,Hi),Te=new F1(oi,Hi),Le=new K1(oi,Hi);window.__powderBuildings=Le.buildings;window.__powderLifts=Gt.lifts;const tn=new nM(oi,Hi),Xe=new SM(oi,Te,Gt,tn),Pt=new PM,Oi=new xt(new Xo(.92,1.06,48),new Ge({color:16765562,transparent:!0,opacity:.8,side:je,depthWrite:!1}));Oi.rotation.x=-Math.PI/2;Oi.visible=!1;oi.add(Oi);const un=new Z_(xn,Nn);un.enableDamping=!0;un.dampingFactor=.07;un.target.set(...Mr.overview.target);un.minDistance=12;un.maxDistance=1150;un.maxPolarAngle=1.48;un.minPolarAngle=.12;un.rotateSpeed=.62;un.zoomSpeed=.9;un.panSpeed=.85;un.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN};if(window.innerHeight>window.innerWidth*1.05){const t=Mr.overview;xn.position.set(t.target[0]+(t.pos[0]-t.target[0])*1.32,t.target[1]+(t.pos[1]-t.target[1])*1.32,t.target[2]+(t.pos[2]-t.target[2])*1.32)}un.update();const S={mode:"tycoon",money:_h,day:1,dayTimer:0,guestCount:0,lastGuestInt:0,rating:1,capacity:40,targetGuests:16,incomeRate:0,ticketTimer:0,elapsed:0,saveTimer:0,uiTimer:0,goalTimer:0,drawPoints:[],drawHover:null,placementType:null,ghostPos:null,ghostValid:!1,ghostReason:"",selectedBuildingId:null,selectedLiftId:null,selectedGuestId:null,liftType:"platter",liftPoints:[],liftHover:null,liftInfo:null,pathKind:"queue",pathPoints:[],pathHover:null,pathLiftId:null,discipline:"ski",sound:!0,rode:!1,userRunsCreated:0,objectives:{},research:{completed:{},active:null},researchUiTimer:0,powderBonus:0,night:!1,expansions:{upper:!1,ridge:!1},rideRun:null,rideCompleteShown:!1,tycoonCam:null,fresh:!0};for(const i of yr)S.objectives[i.id]=!1;function li(){const i=new Set;for(const[t,e]of Object.entries(S.research.completed))e&&i.add(t);return i}function Qn(){return{minZ:S.expansions.upper?he.fullMinZ:he.startMinZ,maxX:S.expansions.ridge?he.fullMaxX:he.startMaxX}}function OM(i){const t=qn[i];return t?!t.requireResearch||!!S.research.completed[t.requireResearch]:!1}function Mh(i){const t=ln[i];return t?!t.requireResearch||!!S.research.completed[t.requireResearch]:!1}function Lf(){const i={appeal:0,capacity:0,incomeMult:0,ticketMult:0,liftCapacity:0,guestCap:0,staffBonus:0,cabinBoarding:0},t=li();for(const e of t){const n=si[e];!n||!n.bonus||(i.appeal+=n.bonus.appeal||0,i.capacity+=n.bonus.capacity||0,i.incomeMult+=n.bonus.incomeMult||0,i.ticketMult+=n.bonus.ticketMult||0,i.liftCapacity+=n.bonus.liftCapacity||0,i.guestCap+=n.bonus.guestCap||0,i.staffBonus+=n.bonus.staffBonus||0,i.cabinBoarding+=n.bonus.cabinBoarding||0)}return i}function yh(){Hi.setExpansion(S.expansions.upper,S.expansions.ridge)}const et=new DM({onStartDraw:()=>Bf(),onUndoDrawPoint:()=>Sh(),onCancelDraw:()=>As(),onFinishDraw:()=>Eh(),onSelectBuilding:i=>Vf(i),onCancelPlace:()=>ai(),onSelectLift:i=>qf(i),onCancelLift:()=>vi(),onUndoLift:()=>$f(),onStartPath:i=>Kf(i),onUndoPath:()=>Ko(),onCancelPath:()=>Ci(),onFinishPath:()=>Ah(),onDeletePath:i=>Qf(i),onStartResearch:i=>Of(i),onRideClick:()=>Yc(),onRideRun:i=>Yc(i),onToggleRun:i=>rp(i),onToggleSlalom:i=>Ch(i),onDeleteRun:i=>op(i),onToggleLift:i=>lp(i),onDeleteLift:i=>cp(i),onInspectBuilding:i=>Qo(i),onUpgradeBuilding:i=>np(i),onInspectLift:i=>Fa(i),onUpgradeLift:(i,t)=>ap(i,t),onHireStaff:i=>ip(i),onFireStaff:i=>sp(i),onDemolishBuilding:i=>ep(i),onCloseInspector:()=>Gn(),onCameraPreset:i=>Ea(i),onToggleSound:()=>qM(),onToggleNight:()=>up(),onToggleFullscreen:()=>Df(),onInstall:()=>BM(),onHelp:()=>et.showHelp(),onNewResort:()=>et.showNewResortConfirm(()=>dp())});et.populateBuildings(qn,W1);et.populateLifts(ln,qs);et.setSoundIcon(S.sound);const If=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);If&&document.body.classList.add("touch-ui");const Na=()=>window.innerWidth<=700||window.innerHeight<=520;Na()&&et.setSidebarCollapsed(!0);const zM=navigator.userAgent||"",hr=/iphone|ipad|ipod/i.test(zM)||navigator.platform==="MacIntel"&&(navigator.maxTouchPoints||0)>1,bh=!!(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===!0,Zl="On iPhone: tap Share, then “Add to Home Screen” to play fullscreen.";let xr=If&&!bh,Kl=!1;function kM(){if(document.fullscreenElement)return Promise.resolve(!0);const i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t)return Promise.resolve(!1);try{const e=t.call(i);return e&&e.then?e.then(()=>!0).catch(()=>!1):Promise.resolve(!0)}catch{return Promise.resolve(!1)}}function Df(){if(document.fullscreenElement){xr=!1;const e=document.exitFullscreen||document.webkitExitFullscreen;if(e)try{const n=e.call(document);n&&n.catch&&n.catch(()=>{})}catch{}return}const i=document.documentElement,t=i.requestFullscreen||i.webkitRequestFullscreen;if(!t){et.showToast(hr?Zl:"Fullscreen is not available in this browser.","info");return}try{const e=t.call(i);e&&e.catch&&e.catch(()=>et.showToast(hr?Zl:"Fullscreen was blocked — tap ⛶ again or add the game to your home screen.","info"))}catch{et.showToast(hr?Zl:"Fullscreen is not available in this browser.","info")}}function Nf(){const i=!!document.fullscreenElement;et.setFullscreenIcon(i),xr=!1}document.addEventListener("fullscreenchange",Nf);document.addEventListener("webkitfullscreenchange",Nf);function gd(i){!xr||Kl||document.fullscreenElement||i&&i.type==="pointerup"&&i.pointerType&&i.pointerType!=="touch"||(Kl=!0,kM().then(t=>{Kl=!1,t&&(xr=!1)}))}xr&&(window.addEventListener("pointerup",gd,!0),window.addEventListener("click",gd,!0));let ya=null;function BM(){if(ya){ya.prompt();const i=ya.userChoice;i&&i.finally&&i.finally(()=>{ya=null,et.showInstallButton(!1)});return}hr?et.showToast("Tap Share, then “Add to Home Screen” to play fullscreen.","info"):et.showToast("Open your browser menu and choose “Install app” or “Add to Home Screen”.","info")}window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),ya=i,bh||et.showInstallButton(!0)});window.addEventListener("appinstalled",()=>{ya=null,et.showInstallButton(!1)});hr&&!bh&&et.showInstallButton(!0);"serviceWorker"in navigator&&window.addEventListener("load",()=>{try{navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}});const $e=new AM({scene:oi,camera:xn,onEvent:(i,t)=>$M(i,t)}),Jl=document.getElementById("ride-touch");if(Jl){const i=(t,e)=>{const n=a=>{a.preventDefault(),t.classList.add("down"),$e.input[e]=!0;try{t.setPointerCapture(a.pointerId)}catch{}},s=()=>{t.classList.remove("down"),$e.input[e]=!1};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s)};Jl.querySelectorAll("[data-ride]").forEach(t=>{const e=t.dataset.ride;if(e==="left"||e==="right"||e==="tuck"||e==="brake"){i(t,e);return}t.addEventListener("pointerdown",n=>{n.preventDefault(),S.mode==="ride"&&(e==="jump"?$e.jump():e==="camera"?$e.toggleView():e==="discipline"?$e.toggleDiscipline():e==="nets"?hp():e==="exit"&&jo())})}),Jl.addEventListener("contextmenu",t=>t.preventDefault())}const xi=new NM({scene:oi,world:Hi,runManager:Te,liftManager:Gt,guestManager:Xe,hooks:{toast:(i,t)=>et.showToast(i,t),audio:i=>{typeof Pt[i]=="function"&&Pt[i]()},refresh:()=>Je(),setPowderBonus:i=>{S.powderBonus=Math.max(S.powderBonus||0,i)},setWind:i=>{S.mode!=="ride"&&Pt.setWind(i)},getDay:()=>S.day}});function wh(){const i=Te.runs.filter(v=>v.open),t=Le.buildings,e=Gt.lifts.filter(v=>v.open),n=Lf();Xe.setModifiers(n);const s=li();let a=0;for(const v of i){const b={green:1,blue:2,red:3,black:4}[v.difficulty]??1;a+=4+b+Math.min(3,v.length/280)}let r=0,o=0;for(const v of e){const b=ln[v.type];r+=b.appeal*(1+n.liftCapacity*.35),o+=b.capacity*(1+n.liftCapacity)}const c=t.reduce((v,b)=>v+bs(b).appeal,0),l=Math.round(16+i.length*10+t.reduce((v,b)=>v+bs(b).capacity,0)+n.capacity+o*.6),h=3+a+c*.8+r+n.appeal+s.size*1.5,u=new Set(i.map(v=>v.difficulty)),d=1+i.length*.22+t.length*.2+Gt.lifts.length*.22+u.size*.16+s.size*.07+Math.min(1.3,S.guestCount/55)+(t.some(v=>v.type==="hotel")?.2:0)+(S.expansions.upper?.2:0)+(S.expansions.ridge?.25:0);S.rating=_e(Math.round(d*2)/2,1,5),S.capacity=Math.min(150,l);const f=Math.min(150,l+n.guestCap*.5),p=xi.getGuestMult(),x=S.powderBonus>0?1.2:1;S.targetGuests=_e(Math.round((h*1.05+S.rating*1.6+n.guestCap*.5)*p*x),1,f);let m=0;for(const v of t)m+=bs(v).income;m*=S.guestCount*(1+n.incomeMult);const g=S.guestCount*(.9+S.rating*.28)*(1+n.ticketMult);S.incomeRate=(m+g)*xi.getIncomeMult()*(S.night?1.2:1),S._bonuses=n,S._buildingIncome=m}function Uf(){wh(),et.updateStats({money:S.money,guests:S.guestCount,capacity:S.capacity,rating:S.rating,incomeRate:S.incomeRate,day:S.day})}function Je(){ri.shadowMap.needsUpdate=!0,wh(),Hi.updateTrailMap(Te.runs,Gt.lifts);const i=li();et.updateResort(Te.runs,Le.buildings,qn,S.capacity,Gt.lifts,ln,tn.summaries()),et.updateBuildingCards(S.money,S.placementType,i),et.updateLiftCards(S.money,S.mode==="lift"?S.liftType:null,i),et.updatePathCards(S.mode==="path"?S.pathKind:null),et.updateResearch(si,RM,i,S.research.active,S.money),et.updateGoals(yr.map(t=>({id:t.id,title:t.title,sub:t.sub,reward:t.reward,done:!!S.objectives[t.id]}))),et.updateDisasterBanner(xi.getInfo()),et.updateNight(S.night),Uf(),Ff()}function Ff(){if(S.mode!=="ride"){if(S.selectedGuestId!=null){const i=Xe.guests.find(t=>t.id===S.selectedGuestId&&t.active);if(!i){Gn();return}et.updateGuestCard(Xe.getGuestInfo(i))}if(S.selectedBuildingId!=null){const i=Le.findById(S.selectedBuildingId);if(!i){Gn();return}et.updateBuildingCard(i,qn[i.type],Rh(i))}if(S.selectedLiftId!=null){const i=Gt.findById(S.selectedLiftId);if(!i){Gn();return}et.updateLiftCard(i,ln[i.type],jf(i),{riders:Xe.countOnLift(i),rides:i.totalRides||0,...Xe.liftQueueInfo(i)})}}}function Ri(){const i=document.getElementById("mode-hint");i&&(S.mode==="draw"?i.textContent="Click to add points · Enter finish · Backspace undo · Esc cancel":S.mode==="place"?i.textContent="Click in the village to place · Esc cancel":S.mode==="lift"?i.textContent="Click base station, then top station · Esc cancel":S.mode==="path"?i.textContent="Click to plant poles · Enter finish · Backspace undo · Esc cancel":i.textContent="Drag to orbit · Scroll to zoom · R to ride")}function Ua(){let i=!1;for(const t of yr)!S.objectives[t.id]&&t.test()&&(S.objectives[t.id]=!0,S.money+=t.reward,i=!0,et.showToast(`Goal complete: ${t.title} (+${Ue(t.reward)})`,"good"),Pt.success());i&&(Je(),Ze())}function Of(i){if(S.mode==="ride")return;const t=si[i];if(!t)return;const e=li();if(!Tf(i,e)){const s=t.prereq.find(a=>!e.has(a));et.showToast(`Research ${si[s]?.name||"an earlier project"} first.`,"bad"),Pt.error();return}const n=CM(i,e,S.research.active?.id||null,S.money);if(!n.ok){et.showToast(n.reason,"bad"),Pt.error();return}S.money-=t.cost,S.research.active={id:i,remaining:t.time,total:t.time},et.showToast(`Research started: ${t.name} (${t.time}s)`,"good"),Pt.build(),Je(),Ze()}function zf(i){const t=si[i];t&&(S.research.completed[i]=!0,S.research.active=null,t.expand?.upper&&(S.expansions.upper=!0),t.expand?.ridge&&(S.expansions.ridge=!0),yh(),et.showToast(`Research complete: ${t.name}!`,"good"),Pt.success(),Je(),Ua(),Ze())}function GM(i){const t=S.research.active;t&&(t.remaining-=i,t.remaining<=0?zf(t.id):(S.researchUiTimer+=i,S.researchUiTimer>=.1&&(S.researchUiTimer=0,et.updateResearchProgress(t.remaining,t.total))))}function Ze(){if(S.mode!=="ride")try{const i={v:2,money:S.money,day:S.day,elapsed:S.elapsed,sound:S.sound,discipline:S.discipline,rode:S.rode,userRunsCreated:S.userRunsCreated,objectives:S.objectives,research:{completed:S.research.completed,active:S.research.active},expansions:S.expansions,powderBonus:S.powderBonus||0,night:!!S.night,disaster:xi.serialize(),lifts:Gt.lifts.map(t=>({type:t.type,name:t.name,base:t.base,top:t.top,open:t.open,starter:!!t.starter,totalRides:t.totalRides||0,staff:t.staff||0})),runs:Te.runs.map(t=>({name:t.name,open:t.open,starter:!!t.starter,slalom:!!t.slalom,points:t.points,startLiftId:t.startLiftId,endLiftId:t.endLiftId})),buildings:Le.buildings.map(t=>({type:t.type,x:t.x,z:t.z,rot:t.rot,level:t.level||1,builtDay:t.builtDay||1,guestsServed:t.guestsServed||0,totalEarned:t.totalEarned||0})),paths:tn.paths.map(t=>({kind:t.kind,liftId:t.liftId,liftName:t.liftName,points:t.points}))};localStorage.setItem(vh,JSON.stringify(i))}catch{}}function HM(){try{const i=localStorage.getItem(vh);if(!i)return!1;const t=JSON.parse(i);if(!t||t.v!==2)return!1;if(S.money=Number.isFinite(t.money)?t.money:_h,S.day=t.day||1,S.elapsed=t.elapsed||0,S.sound=t.sound!==!1,S.discipline=t.discipline==="snowboard"?"snowboard":"ski",S.rode=!!t.rode,S.userRunsCreated=t.userRunsCreated||0,t.objectives)for(const e of yr)S.objectives[e.id]=!!t.objectives[e.id];if(t.research&&(S.research.completed=t.research.completed||{},t.research.active&&si[t.research.active.id])){const e=si[t.research.active.id];S.research.active={id:t.research.active.id,remaining:Number.isFinite(t.research.active.remaining)?t.research.active.remaining:e.time,total:e.time}}if(t.expansions&&(S.expansions.upper=!!t.expansions.upper,S.expansions.ridge=!!t.expansions.ridge),S.research.completed.upper_mountain&&(S.expansions.upper=!0),S.research.completed.ridge_expansion&&(S.expansions.ridge=!0),yh(),Array.isArray(t.lifts))for(const e of t.lifts)!ln[e.type]||!e.base||!e.top||Gt.createLift(e.type,e.base,e.top,{name:e.name,open:e.open!==!1,starter:!!e.starter,free:!0,totalRides:e.totalRides||0,staff:e.staff||0});if(Array.isArray(t.paths))for(const e of t.paths){if(!e||e.kind!=="queue"&&e.kind!=="footpath"||!Array.isArray(e.points)||e.points.length<2)continue;const n=e.points.map(s=>({x:Number(s?.x),z:Number(s?.z)})).filter(s=>Number.isFinite(s.x)&&Number.isFinite(s.z));if(!(n.length<2))if(e.kind==="queue"){const s=Gt.lifts.find(a=>a.id===e.liftId)||Gt.lifts.find(a=>a.name===e.liftName);if(!s)continue;tn.createPath("queue",n,{lift:s,free:!0})}else tn.createPath("footpath",n,{free:!0})}if(Array.isArray(t.runs)){const e=Qn(),n=Gt.lifts.map(s=>s.open);for(const s of Gt.lifts)s.open=!0;for(const s of t.runs){if(!Array.isArray(s.points)||s.points.length<2)continue;let a=s.points;s.starter&&s.name==="Sunrise Run"&&Gt.lifts.some(c=>Math.hypot(c.top.x-a[0].x,c.top.z-a[0].z)<5)&&(a=gr);const r=Js(a,Gt.lifts,e);r.valid&&Te.createRun(a,{name:s.name,open:s.open!==!1,starter:!!s.starter,slalom:!!s.slalom,stats:r,free:!0,startLiftId:r.startLiftId,endLiftId:r.endLiftId})}Gt.lifts.forEach((s,a)=>{s.open=n[a]})}if(Array.isArray(t.buildings))for(const e of t.buildings)qn[e.type]&&Le.place(e.type,e.x,e.z,e.rot??0,{saved:!0,level:e.level??1,builtDay:e.builtDay??1,guestsServed:e.guestsServed??0,totalEarned:e.totalEarned??0});return S.powderBonus=Number.isFinite(t.powderBonus)?t.powderBonus:0,S.night=!!t.night,tl(),t.disaster&&xi.restore(t.disaster),!0}catch{return!1}}function kf(){Gt.lifts.length===0&&Gt.createLift(_s.type,_s.base,_s.top,{name:_s.name,open:!0,starter:!0,free:!0});const i=Qn(),t=Js(gr,Gt.lifts,i,Le.buildings);t.valid&&Te.createRun(gr,{name:"Sunrise Run",open:!0,starter:!0,stats:t,free:!0,startLiftId:t.startLiftId,endLiftId:t.endLiftId})}function Bf(){S.mode!=="ride"&&(ai(),vi(),Ci(),Gn(),S.mode="draw",S.drawPoints=[],S.drawHover=null,Te.showPreview([],null),Te.showDrawZones(Gt.lifts),et.showDrawHud(null,0,S.money),et.updateBuildingCards(S.money,null,li()),Na()&&et.setSidebarCollapsed(!0),Nn.style.cursor="crosshair",Ri(),Pt.click())}function Gf(){const i=S.drawPoints,t=Qn(),e=i.length>=2?Js(i,Gt.lifts,t,Le.buildings):null;Te.showPreview(i,S.drawHover,e?e.valid:!0),et.showDrawHud(e,i.length,S.money)}function Hf(i){if(!i)return;const t=Qn();if(Math.abs(i.x)>t.maxX-6||i.z<t.minZ+5||i.z>190){et.showToast("Keep points inside the open mountain area.","bad");return}const e=S.drawPoints[S.drawPoints.length-1];if(!(e&&Math.hypot(e.x-i.x,e.z-i.z)<2.5)){if(S.drawPoints.length>=60){et.showToast("That is plenty of points for one run!","info");return}S.drawPoints.push({x:i.x,z:i.z}),Gf()}}function Sh(){S.mode==="draw"&&(S.drawPoints.pop(),Gf())}function Eh(){if(S.mode!=="draw")return;const i=Qn(),t=Js(S.drawPoints,Gt.lifts,i,Le.buildings);if(!t.valid){et.showToast(t.reason||"That run is not valid yet.","bad"),Pt.error();return}if(S.money<t.cost){et.showToast(`Not enough funds — this run costs ${Ue(t.cost)}.`,"bad"),Pt.error();return}const e=Te.suggestName(),n=Te.createRun(S.drawPoints,{stats:t,name:e,open:!0,startLiftId:t.startLiftId,endLiftId:t.endLiftId,buildings:Le.buildings});if(!n.ok){et.showToast(n.reason||"Could not build the run.","bad"),Pt.error();return}S.money-=t.cost,S.userRunsCreated++,Xe.invalidateRoutes(),Th(),Pt.build(),et.showToast(`New run opened: ${e} (${ms[t.difficulty].label}) — wide and netted!`,"good"),Je(),Ua(),Ze()}function Th(){S.mode="tycoon",S.drawPoints=[],S.drawHover=null,Te.hidePreview(),Te.hideDrawZones(),et.hideDrawHud(),Nn.style.cursor="",Ri(),et.updateBuildingCards(S.money,null,li())}function As(){S.mode==="draw"&&(Th(),Pt.click())}function Vf(i){if(S.mode==="ride")return;if(S.mode==="place"&&S.placementType===i){ai();return}const t=qn[i];if(t){if(!OM(i)){const e=si[t.requireResearch];et.showToast(`${t.name} is locked — research ${e?.name||"it"} first.`,"bad"),Pt.error();return}if(As(),vi(),Ci(),Gn(),S.money<t.cost){et.showToast(`Not enough funds for ${t.name} (${Ue(t.cost)}).`,"bad"),Pt.error();return}S.mode="place",S.placementType=i,S.ghostPos=null,S.ghostValid=!1,Le.startGhost(i),et.updateBuildingCards(S.money,i,li()),et.showPlaceBanner(`Placing ${t.name} (${Ue(t.cost)}) — click in the village to build`),Na()&&et.setSidebarCollapsed(!0),Nn.style.cursor="crosshair",Ri(),Pt.click()}}function ai(){if(S.mode!=="place"&&!Le.ghost){et.hidePlaceBanner();return}Le.hideGhost(),S.mode==="place"&&(S.mode="tycoon"),S.placementType=null,S.ghostPos=null,S.ghostValid=!1,et.hidePlaceBanner(),et.updateBuildingCards(S.money,null,li()),Nn.style.cursor="",Ri()}function Wf(i){if(S.mode!=="place"||!i||!S.placementType)return;const t=Qn(),e=_e(i.x,-(t.maxX-4),t.maxX-4),n=_e(i.z,100,188),s=qn[S.placementType],a=_f(S.placementType,e,n,Le.buildings,Te.runs,Gt.lifts,t);let r=a.valid,o=a.reason;r&&S.money<s.cost&&(r=!1,o="Not enough funds."),S.ghostPos={x:e,z:n,rot:_e(-e*.01,-.45,.45)},S.ghostValid=r,S.ghostReason=o,Le.updateGhost(e,n,r)}function Xf(){if(S.mode!=="place"||!S.placementType||!S.ghostPos)return;const i=S.placementType,t=qn[i],{x:e,z:n,rot:s}=S.ghostPos,a=Qn(),r=_f(i,e,n,Le.buildings,Te.runs,Gt.lifts,a);if(!r.valid){et.showToast(r.reason||"Cannot build there.","bad"),Pt.error();return}if(S.money<t.cost){et.showToast(`Not enough funds for ${t.name}.`,"bad"),Pt.error(),ai();return}S.money-=t.cost;const o=Le.place(i,e,n,s,{builtDay:S.day});Pt.build(),Oa(o.x,o.y+6.5,o.z,`-${Ue(t.cost)}`,"cost"),et.showToast(`${t.name} built! Guests are going to love it.`,"good"),Je(),Ua(),Ze(),S.money<t.cost&&ai()}function qf(i){if(S.mode==="ride")return;const t=ln[i];if(t){if(!Mh(i)){const e=si[t.requireResearch];et.showToast(`${t.name} is locked — research ${e?.name||"it"} first.`,"bad"),Pt.error();return}if(S.mode==="lift"&&S.liftType===i){vi();return}As(),ai(),Ci(),Gn(),S.mode="lift",S.liftType=i,S.liftPoints=[],S.liftHover=null,S.liftInfo=null,Gt.showPreview(null,null,!0),et.updateLiftCards(S.money,i,li()),et.showLiftHud({type:i,baseSet:!1,valid:!0,reason:"Click the mountain to place the base station."}),Na()&&et.setSidebarCollapsed(!0),Nn.style.cursor="crosshair",Ri(),Pt.click()}}function vi(){if(S.mode!=="lift"){et.hideLiftHud();return}S.mode="tycoon",S.liftPoints=[],S.liftHover=null,S.liftInfo=null,Gt.hidePreview(),et.hideLiftHud(),et.updateLiftCards(S.money,null,li()),Nn.style.cursor="",Ri()}function $f(){S.mode!=="lift"||S.liftPoints.length===0||(S.liftPoints=[],S.liftHover=null,Gt.showPreview(null,null,!0),et.showLiftHud({type:S.liftType,baseSet:!1,valid:!0,reason:"Click the mountain to place the base station."}))}function Yf(i){if(S.mode!=="lift")return;const t=S.liftType,e=ln[t],n=S.liftPoints[0]||null;if(!n){Gt.showPreview(null,i,!0),S.liftInfo={type:t,baseSet:!1,valid:!0,reason:i?"Click to place the base station.":"Click the mountain to place the base station."},et.showLiftHud(S.liftInfo);return}if(!i){Gt.showPreview(n,null,!0);return}const s=Qn(),a=Gt.validate(t,n,i,Gt.lifts,Le.buildings,s,S.money,Te.runs),r={type:t,baseSet:!0,length:a.length??Math.hypot(i.x-n.x,i.z-n.z),rise:a.rise??gt(i.x,i.z)-gt(n.x,n.z),cost:a.cost??Gt.computeCost(t,Math.hypot(i.x-n.x,i.z-n.z)),valid:a.valid,reason:a.reason||`${e.name} ready — click to build.`};S.liftInfo=r,Gt.showPreview(n,i,a.valid),et.showLiftHud(r)}function Zf(i){if(S.mode!=="lift"||!i)return;if(!Mh(S.liftType)){et.showToast(`${ln[S.liftType].name} needs research first.`,"bad"),Pt.error();return}const t=Qn();if(Math.abs(i.x)>t.maxX-6||i.z<t.minZ+5||i.z>190){et.showToast("Keep lift stations inside the open mountain area.","bad");return}if(S.liftPoints.length===0){S.liftPoints.push({x:i.x,z:i.z});const o=S.liftPoints[0];Gt.showPreview(o,i,!0),et.showLiftHud({type:S.liftType,baseSet:!0,valid:!0,reason:"Base station set — click higher up the mountain to place the top station."}),Pt.click();return}const e=S.liftType,n=S.liftPoints[0],s={x:i.x,z:i.z},a=Gt.validate(e,n,s,Gt.lifts,Le.buildings,t,S.money,Te.runs);if(!a.valid){et.showToast(a.reason||"Cannot build the lift there.","bad"),Pt.error();return}S.money-=a.cost;const r=Gt.createLift(e,n,s,{name:Gt.suggestName(),open:!0});Xe.invalidateRoutes(),Pt.build(),Oa(r.base.x,r.base.y+7,r.base.z,`-${Ue(a.cost)}`,"cost"),et.showToast(`${r.name} (${ln[e].name}) opened!`,"good"),S.liftPoints=[],S.liftHover=null,S.liftInfo=null,vi(),Je(),Ua(),Ze()}function Kf(i){if(S.mode!=="ride"&&!(i!=="queue"&&i!=="footpath")){if(S.mode==="path"&&S.pathKind===i){Ci();return}As(),ai(),vi(),Gn(),S.mode="path",S.pathKind=i,S.pathPoints=[],S.pathHover=null,S.pathLiftId=null,tn.hidePreview(),et.updatePathCards(i),br(null),Na()&&et.setSidebarCollapsed(!0),Nn.style.cursor="crosshair",Ri(),Pt.click()}}function Ci(){if(S.mode!=="path"){et.hidePathHud(),et.updatePathCards(null);return}S.mode="tycoon",S.pathPoints=[],S.pathHover=null,S.pathLiftId=null,tn.hidePreview(),et.hidePathHud(),et.updatePathCards(null),Nn.style.cursor="",Ri()}function VM(i){return i?tn.checkPole(S.pathKind,i.x,i.z,S.pathPoints,{bounds:Qn(),buildings:Le.buildings,lifts:Gt.lifts}):null}function br(i){if(S.mode!=="path")return;const t=S.pathKind,e=S.pathPoints,n=VM(i),s=e.length>=2?tn.validatePath(t,e,{lifts:Gt.lifts}):null,a=e.length>=2?tn.measure(e):0,r=tn.costFor(t,e.length),o=t==="queue"?e.length?Gt.findById(S.pathLiftId):i?tn.findQueueLift(i.x,i.z,Gt.lifts):null:null;let c,l=!0;e.length===0?i&&n&&!n.valid?(c=n.reason,l=!1):(c=t==="queue"?"Click near a lift base to plant the first pole (within 70 m).":"Click the mountain to plant the first pole.",l=n?n.valid:!0):i&&n&&!n.valid?(c=n.reason,l=!1):e.length<2?(c="Plant at least one more pole, then press Finish or Enter.",l=!0):s.valid?S.money<s.cost?(c=`Not enough funds — this line costs ${Ue(s.cost)}.`,l=!1):(c=t==="queue"?`Queue line for ${o?.name||"the lift"} ready — press Finish or Enter.`:"Footpath ready — press Finish or Enter.",l=!0):(c=s.reason,l=!1);const h=!!(s&&s.valid&&S.money>=s.cost);tn.showPreview(t,e,i,n?n.valid:!0),et.showPathHud({kind:t,liftName:o?.name||null,poles:e.length,length:a,cost:r,valid:l,reason:c,canFinish:h})}function Jf(i){if(S.mode!=="path"||!i)return;const t=i.x,e=i.z,n=tn.checkPole(S.pathKind,t,e,S.pathPoints,{bounds:Qn(),buildings:Le.buildings,lifts:Gt.lifts});if(!n.valid){et.showToast(n.reason||"Cannot plant a pole there.","bad"),Pt.error();return}if(S.pathKind==="queue"&&S.pathPoints.length===0){const s=tn.findQueueLift(t,e,Gt.lifts);if(!s){et.showToast("Start the queue line within 70 m of a lift base station.","bad"),Pt.error();return}S.pathLiftId=s.id}S.pathPoints.push({x:t,z:e}),Pt.click(),br(S.pathHover)}function Ko(){S.mode!=="path"||S.pathPoints.length===0||(S.pathPoints.pop(),S.pathPoints.length===0&&(S.pathLiftId=null),br(S.pathHover),Pt.click())}function Ah(){if(S.mode!=="path")return;const i=S.pathKind,t=S.pathPoints,e=tn.validatePath(i,t,{lifts:Gt.lifts});if(!e.valid){et.showToast(e.reason||"Finish the line first.","bad"),Pt.error();return}if(S.money<e.cost){et.showToast(`Not enough funds — this line costs ${Ue(e.cost)}.`,"bad"),Pt.error();return}const n=i==="queue"&&e.lift?tn.queueLineFor(e.lift):null;if(!tn.createPath(i,t,{lift:e.lift,lifts:Gt.lifts})){et.showToast("Could not build that line there.","bad"),Pt.error();return}S.money-=e.cost;const a=i==="queue"?`Queue line for ${e.lift.name}`:"Footpath";Ci(),Pt.build(),et.showToast(i==="queue"?`${a}${n?" rebuilt":" built"} — guests will wait between the poles!`:"Footpath built — guests will walk between your poles!","good"),Je(),Ze()}function Qf(i){if(S.mode==="ride")return;const t=tn.paths.find(e=>e.id===i);t&&(tn.removePath(i),Pt.click(),et.showToast(t.kind==="queue"?"Queue line removed — guests use the default lane.":"Footpath removed.","info"),Je(),Ze())}function Rh(i){const t=bs(i);if(!t.nextLevel)return{maxed:!0,level:t.level,nextLevel:null,cost:0,unlocked:!0,affordable:!1,reason:"Fully upgraded"};const e=li(),n=t.nextLevel>=_o&&!e.has("concierge"),s=t.upgradeCost,a=S.money>=s;let r;return n?r="Requires Concierge Service research":a?r="+35% income, appeal and capacity":r=`Need ${Ue(s-S.money)} more`,{maxed:!1,level:t.level,nextLevel:t.nextLevel,cost:s,unlocked:!n,affordable:a,reason:r}}function jf(i){const t=li(),e=qs.indexOf(i.type);return qs.slice(e+1).map(n=>{const s=ln[n],a=!s.requireResearch||t.has(s.requireResearch),r=Gt.upgradeCost(i,n),o=S.money>=r;let c;return a?o?c=`${s.speed.toFixed(1)} m/s · ${s.capacity} riders · ${s.appeal} appeal`:c=`${s.speed.toFixed(1)} m/s · ${s.capacity} riders · need ${Ue(r-S.money)} more`:c=`Research ${si[s.requireResearch]?.name||"it"} first`,{type:n,def:s,cost:r,unlocked:a,affordable:o,reason:c}})}function Jo(){const i=(t,e,n)=>{Oi.position.set(t,gt(t,e)+.14,e),Oi.scale.setScalar(n),Oi.visible=!0};if(S.selectedBuildingId!=null){const t=Le.findById(S.selectedBuildingId);if(t){i(t.x,t.z,t.def.radius+.6);return}}if(S.selectedLiftId!=null){const t=Gt.findById(S.selectedLiftId);if(t){i(t.base.x,t.base.z,6);return}}if(S.selectedGuestId!=null){const t=Xe.guests.find(e=>e.id===S.selectedGuestId&&e.active);if(t){i(t.x,t.z,1.1);return}}Oi.visible=!1}function Qo(i){const t=Le.findById(i);t&&(S.selectedBuildingId=i,S.selectedLiftId=null,S.selectedGuestId=null,et.showBuildingCard(t,qn[t.type],Rh(t)),Jo(),Pt.click())}function Fa(i){const t=Gt.findById(i);t&&(S.selectedLiftId=i,S.selectedBuildingId=null,S.selectedGuestId=null,et.showLiftCard(t,ln[t.type],jf(t),{riders:Xe.countOnLift(t),rides:t.totalRides||0,...Xe.liftQueueInfo(t)}),Jo(),Pt.click())}function tp(i){!i||!i.active||(S.selectedGuestId=i.id,S.selectedBuildingId=null,S.selectedLiftId=null,et.showGuestCard(Xe.getGuestInfo(i)),Jo(),Pt.click())}function Gn(){S.selectedBuildingId=null,S.selectedLiftId=null,S.selectedGuestId=null,et.hideInspector(),Oi.visible=!1}function ep(i){const t=Le.findById(i);if(!t)return;const e=qn[t.type],n=Math.floor(e.cost*.5);Le.remove(t),S.money+=n,Gn(),et.showToast(`${e.name} removed (+${Ue(n)} salvage)`,"info"),Pt.build(),Je(),Ze()}function np(i){const t=Le.findById(i);if(!t)return;const e=Rh(t);if(!e.maxed){if(!e.unlocked){et.showToast("Research Concierge Service to unlock the final building upgrade.","bad"),Pt.error();return}if(S.money<e.cost){et.showToast(`Not enough funds — upgrade costs ${Ue(e.cost)}.`,"bad"),Pt.error();return}S.money-=e.cost,t.level=e.nextLevel,Oa(t.x,t.y+6.8,t.z,`-${Ue(e.cost)}`,"cost"),et.showToast(`${qn[t.type].name} renovated to Level ${t.level}!`,"good"),Pt.build(),Je(),Ze(),Qo(i)}}function WM(i){return gf*((i.staff||0)+1)}function ip(i){const t=Gt.findById(i);if(!t)return;const e=t.staff||0;if(e>=Ai){et.showToast(`${t.name} already has a full crew of attendants.`,"info");return}const n=WM(t);if(S.money<n){et.showToast(`Not enough funds — hiring an attendant costs ${Ue(n)}.`,"bad"),Pt.error();return}S.money-=n,t.staff=e+1,Gt.updateStaffVisual(t),Oa(t.base.x,t.base.y+6.2,t.base.z,`-${Ue(n)}`,"cost"),et.showToast(`Hired a lift attendant for ${t.name} (${t.staff}/${Ai}) — cabins load faster!`,"good"),Pt.build(),Je(),Ze(),Fa(i)}function sp(i){const t=Gt.findById(i);if(!t)return;const e=t.staff||0;e<=0||(t.staff=e-1,Gt.updateStaffVisual(t),et.showToast(`Attendant left ${t.name} (${t.staff}/${Ai}).`,"info"),Pt.click(),Je(),Ze(),Fa(i))}function ap(i,t){const e=Gt.findById(i),n=ln[t];if(!e||!n||qs.indexOf(t)<=qs.indexOf(e.type))return;if(!Mh(t)){et.showToast(`${n.name} needs research first.`,"bad"),Pt.error();return}const s=Gt.upgradeCost(e,t);if(S.money<s){et.showToast(`Not enough funds — upgrade costs ${Ue(s)}.`,"bad"),Pt.error();return}S.money-=s,Gt.upgradeLift(e,t),Xe.onLiftUpgraded(e),Xe.invalidateRoutes(),Oa(e.base.x,e.base.y+7,e.base.z,`-${Ue(s)}`,"cost"),et.showToast(`${e.name} upgraded to ${n.name}!`,"good"),Pt.build(),Je(),Ze(),Fa(i)}function rp(i){const t=Te.runs.find(e=>e.id===i);if(t){if(xi.isRunBlocked(i)){et.showToast(`${t.name} is buried under snow — ski patrol is clearing it.`,"bad"),Pt.error();return}if(!t.open){const e=Gt.findById(t.startLiftId),n=Gt.findById(t.endLiftId);if(!e||!n){et.showToast("This run needs its connected lift before it can reopen.","bad"),Pt.error();return}}t.open=!t.open,Xe.invalidateRoutes(),et.showToast(t.open?`${t.name} is open again.`:`${t.name} closed for a rest.`,"info"),Pt.click(),Je(),Ze()}}function Ch(i){const t=Te.runs.find(n=>n.id===i);if(!t)return;const e=Te.setSlalom(t,!t.slalom);et.showToast(e?`${t.name}: slalom course set — ${t.slalomGates.length} gates, +${vo}s per miss.`:`${t.name}: slalom course removed.`,"info"),Pt.click(),Je(),Ze()}function op(i){const t=Te.runs.find(n=>n.id===i);if(!t)return;const e=Math.round(t.cost*.3);Te.removeRun(t),Xe.onRunRemoved(t),S.money+=e,et.showToast(`${t.name} removed (+${Ue(e)} salvage)`,"info"),Pt.click(),Je(),Ze()}function lp(i){const t=Gt.findById(i);if(t){if(xi.isLiftBlocked(i)){et.showToast(`${t.name} is waiting for the power to come back.`,"bad"),Pt.error();return}t.open=!t.open,Xe.invalidateRoutes(),et.showToast(t.open?`${t.name} is running again.`:`${t.name} closed for maintenance.`,"info"),Pt.click(),Je(),Ze()}}function cp(i){const t=Gt.findById(i);if(!t)return;const e=Te.runs.filter(s=>s.startLiftId===t.id||s.endLiftId===t.id);for(const s of e)s.open=!1;const n=t.starter?0:Math.floor(Gt.currentValue(t)*.35);S.selectedLiftId===i&&Gn(),Xe.clearLiftQueue(t);for(const s of Xe.guests)s.active&&s.lift===t&&Xe.abortToVillage(s);Gt.removeLift(t),tn.removeQueueLinesForLift(t.id),Xe.invalidateRoutes(),S.money+=n,e.length?et.showToast(`${t.name} removed. ${e.length} connected run(s) closed.`,"info"):et.showToast(`${t.name} removed (+${Ue(n)} salvage)`,"info"),Pt.build(),Je(),Ze()}function XM(i){const t=Mr[i];if(!t)return null;if(window.innerHeight>window.innerWidth*1.05){const e=i==="overview"?1.32:1.2;return[t.target[0]+(t.pos[0]-t.target[0])*e,t.target[1]+(t.pos[1]-t.target[1])*e,t.target[2]+(t.pos[2]-t.target[2])*e]}return t.pos}function Ea(i){if(S.mode==="ride")return;const t=Mr[i];if(!t)return;const e=XM(i);xn.position.set(...e),un.target.set(...t.target),un.update()}function Yc(i=null){if(S.mode!=="ride"){if(Te.runs.length===0){et.showToast("Draw a run on the mountain first!","bad"),Pt.error();return}As(),ai(),vi(),Gn(),et.showRidePicker(Te.runs,i,S.discipline,(t,e)=>Ph(t,e),t=>Ch(t)),Pt.click()}}function Ph(i,t){const e=Te.runs.find(s=>s.id===i);if(!e)return;if(!e.open){et.showToast("That run is closed — open it first.","bad");return}As(),ai(),vi(),Ci(),Gn(),S.discipline=t,S.rideRun=e,S.rideCompleteShown=!1;const n=S.mode!=="ride";S.mode="ride",(n||!S.tycoonCam)&&(S.tycoonCam={pos:xn.position.clone(),target:un.target.clone()}),un.enabled=!1,et.setRideMode(!0),et.setSidebarCollapsed(!1),Te.setRideMode(!0,e.id),et.setRideNets(!1),$e.enter(e,t),et.updateRideHud($e.getState()),Pt.ensure(),Pt.resume(),Pt.click(),S.rode||(S.rode=!0,Ua())}function jo(){$e.exit(),Te.setRideMode(!1),S.mode="tycoon",S.rideRun=null,S.rideCompleteShown=!1,un.enabled=!0,S.tycoonCam&&(xn.position.copy(S.tycoonCam.pos),un.target.copy(S.tycoonCam.target)),xn.fov=48,xn.up.set(0,1,0),xn.updateProjectionMatrix(),un.update(),et.setRideMode(!1),Pt.setWind(0),Na()&&et.setSidebarCollapsed(!0),Ri(),Je(),Ze()}function hp(){if(S.mode!=="ride")return;const i=Te.toggleRideNets();et.setRideNets(i),et.flashRide(i?"Safety nets lowered":"Safety nets raised")}function qM(){S.sound=!S.sound,Pt.ensure(),Pt.setEnabled(S.sound),et.setSoundIcon(S.sound),S.sound&&Pt.click(),Ze()}function tl(){Hi.setNight(S.night?1:0),Te.setNight(S.night?1:0),et.updateNight(S.night)}function up(){S.night=!S.night,tl(),Je(),Pt.click(),et.showToast(S.night?"🌙 Night skiing is on — lanterns lit and +20% income!":"☀️ Back to sunny daylight skiing.","good"),Ze()}function dp(){try{localStorage.removeItem(vh)}catch{}S.mode==="draw"&&Th(),Ci(),ai(),vi(),Gn(),xi.clear(),S.powderBonus=0,Le.clear(),Te.clear(),Gt.clear(),tn.clear(),Xe.clear(),S.money=_h,S.day=1,S.dayTimer=0,S.guestCount=0,S.lastGuestInt=0,S.rode=!1,S.userRunsCreated=0,S.objectives={};for(const i of yr)S.objectives[i.id]=!1;S.research={completed:{},active:null},S.expansions={upper:!1,ridge:!1},S.night=!1,yh(),tl(),S.discipline="ski",S.elapsed=0,S.mode="tycoon",S.rideRun=null,S.rideCompleteShown=!1,S.drawPoints=[],S.placementType=null,S.liftPoints=[],S.pathPoints=[],S.pathHover=null,S.pathLiftId=null,kf(),Ea("overview"),Je(),Ri(),Ze(),et.showToast("A fresh Powder Peak awaits!","good"),Pt.success()}function $M(i,t){if(i==="jump")Pt.jump();else if(i==="land"){if(Pt.land(),t.bonus>0){const e=t.spin>4.2?" · spin!":"";et.flashRide(`+${t.bonus} style${e}`)}}else if(i==="net")Pt.error(),et.flashRide(`Safety net! -40 style (${t.falls} fall${t.falls===1?"":"s"})`);else if(i==="gate")t.passed?(Pt.click(),et.flashRide(`Gate ${t.index}/${t.total} ✓`)):(Pt.error(),et.flashRide(`Missed gate ${t.index}/${t.total} · +${t.penalty}s`));else if(i==="finish"){if(S.rideCompleteShown)return;S.rideCompleteShown=!0,Pt.setWind(.03),Pt.success();const e=S.rideRun;et.showRunComplete(t,e,()=>Ph(e.id,S.discipline),()=>jo())}}const Ui=new N;function Oa(i,t,e,n,s=""){if(Ui.set(i,t,e).project(xn),Ui.z>1||Ui.z<-1)return;const a=(Ui.x*.5+.5)*window.innerWidth,r=(-Ui.y*.5+.5)*window.innerHeight;a<30||a>window.innerWidth-30||r<70||r>window.innerHeight-70||et.spawnFloater(a,r,n,s)}function YM(i){S.powderBonus>0&&(S.powderBonus=Math.max(0,S.powderBonus-i)),wh(),S.guestCount=ui(S.guestCount,S.targetGuests,.3,i),S.guestCount<.01&&(S.guestCount=0);const t=Math.floor(S.guestCount);if(t>S.lastGuestInt){const s=t-S.lastGuestInt,a=Math.round((24+S.rating*4)*(1+(S._bonuses?.ticketMult||0)));S.money+=s*a}S.lastGuestInt=t,Xe.setTarget(t);const e=S._bonuses||Lf(),n=S.night?1.2:1;if(S.money+=S.guestCount*(.9+S.rating*.28)*(1+e.ticketMult)*n*i,S.guestCount>.5){const s=1+e.incomeMult;for(const a of Le.buildings)if(a.incomeTimer-=i,a.incomeTimer<=0){a.incomeTimer+=2.4;const r=bs(a),o=Math.max(1,Math.round(r.income*S.guestCount*2.4*s*xi.getIncomeMult()*n*(.85+Math.random()*.3)));S.money+=o,a.totalEarned=(a.totalEarned||0)+o,a.guestsServed=(a.guestsServed||0)+Math.max(1,Math.round(S.guestCount*.35)),S.mode==="tycoon"&&Oa(a.x,a.y+6.8,a.z,`+$${o}`),Math.random()<.12&&Pt.coin()}}GM(i),S.dayTimer+=i,S.dayTimer>=180&&(S.dayTimer-=180,S.day++,et.showToast(`Day ${S.day} at Powder Peak — the snow is perfect.`,"good"))}const ba=new Q0,Bo=new Bt;let Gs=null,Lh=!1,zn=null;function fp(i){const t=Nn.getBoundingClientRect();Bo.x=(i.clientX-t.left)/t.width*2-1,Bo.y=-((i.clientY-t.top)/t.height)*2+1}function nr(i){return fp(i),ba.setFromCamera(Bo,xn),u1(ba.ray)}function ZM(i){let t=i;for(;t;){for(const e of Le.buildings)if(e.group===t)return e;t=t.parent}return null}function KM(i){let t=i;for(;t;){for(const e of Gt.lifts)if(e.group===t)return e;t=t.parent}return null}function pp(i){fp(i),ba.setFromCamera(Bo,xn);let t=null;const e=(a,r,o)=>{for(const c of a){const l=o(c.object);if(l){(!t||c.distance<t.dist)&&(t={type:r,ref:l,dist:c.distance});break}}},n=Le.buildings.map(a=>a.group);n.length&&e(ba.intersectObjects(n,!0),"building",ZM);const s=Gt.lifts.map(a=>a.group);s.length&&e(ba.intersectObjects(s,!0),"lift",KM);for(const a of Xe.variantInstances.values()){if(!a.mesh.count)continue;const r=ba.intersectObject(a.mesh,!1);if(r.length){const o=r[0],c=a.activeGuests[o.instanceId];c&&(!t||o.distance<t.dist)&&(t={type:"guest",ref:c,dist:o.distance})}}if(!t){const a=Nn.getBoundingClientRect(),r=i.clientX,o=i.clientY;let c=null,l=256;for(const h of Xe.guests){if(!h.active||(Ui.set(h.x,(h.renderY??h.y)+.85,h.z).project(xn),Ui.z>1||Ui.z<-1))continue;const u=a.left+(Ui.x*.5+.5)*a.width,d=a.top+(-Ui.y*.5+.5)*a.height,f=(u-r)*(u-r)+(d-o)*(d-o);f<l&&(l=f,c=h)}c&&(t={type:"guest",ref:c,dist:0})}return t}Nn.addEventListener("pointerdown",i=>{Pt.ensure(),Pt.resume(),Gs={x:i.clientX,y:i.clientY,button:i.button,type:i.pointerType},Lh=!1});Nn.addEventListener("pointermove",i=>{const t=Gs?.type==="touch"?12:6;if(Gs&&Math.hypot(i.clientX-Gs.x,i.clientY-Gs.y)>t&&(Lh=!0),S.mode!=="ride")if(zn=nr(i),S.mode==="draw"){S.drawHover=zn?{x:zn.x,z:zn.z}:null;const e=S.drawPoints.length>=2?Js(S.drawPoints,Gt.lifts,Qn(),Le.buildings):null;Te.showPreview(S.drawPoints,S.drawHover,e?e.valid:!0)}else S.mode==="place"?Wf(zn):S.mode==="lift"?(S.liftHover=zn?{x:zn.x,z:zn.z}:null,Yf(S.liftHover)):S.mode==="path"&&(S.pathHover=zn?{x:zn.x,z:zn.z}:null,br(S.pathHover))});Nn.addEventListener("pointerup",i=>{if(Gs&&(Gs=null,!Lh))if(i.button===0){if(S.mode==="draw")Hf(nr(i)||zn);else if(S.mode==="place"){const t=nr(i)||zn;t&&(Wf(t),Xf())}else if(S.mode==="lift"){const t=nr(i)||zn;t&&Zf({x:t.x,z:t.z})}else if(S.mode==="path"){const t=nr(i)||zn;t&&Jf({x:t.x,z:t.z})}else if(S.mode==="tycoon"){const t=pp(i);t?t.type==="building"?Qo(t.ref.id):t.type==="lift"?Fa(t.ref.id):t.type==="guest"&&tp(t.ref):Gn()}}else i.button===2&&(S.mode==="draw"?Sh():S.mode==="place"?ai():S.mode==="lift"?S.liftPoints.length>0?$f():vi():S.mode==="path"&&(S.pathPoints.length>0?Ko():Ci()))});Nn.addEventListener("pointerleave",()=>{zn=null,S.mode==="draw"?(S.drawHover=null,Te.showPreview(S.drawPoints,null,!0)):S.mode==="lift"?(S.liftHover=null,Yf(null)):S.mode==="path"&&(S.pathHover=null,br(null))});Nn.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("keydown",i=>{Pt.ensure(),Pt.resume();const t=i.key.toLowerCase();if(S.mode==="ride"){if(t==="escape"){i.preventDefault(),document.getElementById("modal-backdrop").classList.contains("hidden")||et.closeModal(),jo();return}if(!document.getElementById("modal-backdrop").classList.contains("hidden"))return;t==="a"||t==="arrowleft"?($e.input.left=!0,i.preventDefault()):t==="d"||t==="arrowright"?($e.input.right=!0,i.preventDefault()):t==="w"||t==="arrowup"?($e.input.tuck=!0,i.preventDefault()):t==="s"||t==="arrowdown"?($e.input.brake=!0,i.preventDefault()):t===" "||t==="spacebar"?(i.preventDefault(),i.repeat||$e.jump()):t==="c"?i.repeat||$e.toggleView():t==="v"?i.repeat||$e.toggleDiscipline():t==="n"&&(i.repeat||hp());return}const e=!document.getElementById("modal-backdrop").classList.contains("hidden");if(t==="escape"){e?et.closeModal():S.mode==="draw"?As():S.mode==="place"?ai():S.mode==="lift"?vi():S.mode==="path"?Ci():Gn();return}if(!e){if(S.mode==="draw"){t==="enter"?(i.preventDefault(),Eh()):t==="backspace"&&(i.preventDefault(),Sh());return}if(S.mode==="path"){t==="enter"?(i.preventDefault(),Ah()):t==="backspace"&&(i.preventDefault(),Ko());return}t==="1"?Ea("overview"):t==="2"?Ea("village"):t==="3"?Ea("summit"):t==="r"?Yc():t==="b"&&et.setSidebarCollapsed(!document.getElementById("sidebar").classList.contains("collapsed"))}});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();t==="a"||t==="arrowleft"?$e.input.left=!1:t==="d"||t==="arrowright"?$e.input.right=!1:t==="w"||t==="arrowup"?$e.input.tuck=!1:(t==="s"||t==="arrowdown")&&($e.input.brake=!1)});window.addEventListener("blur",()=>{$e.input.left=$e.input.right=$e.input.tuck=$e.input.brake=!1});window.addEventListener("resize",()=>{xn.aspect=window.innerWidth/window.innerHeight,xn.updateProjectionMatrix(),ko(),ri.setSize(window.innerWidth,window.innerHeight)});window.addEventListener("beforeunload",()=>Ze());const mp=HM();if(!mp)kf();else if(Gt.lifts.length===0&&Gt.createLift(_s.type,_s.base,_s.top,{name:_s.name,open:!0,starter:!0,free:!0}),Te.runs.length===0){const i=Js(gr,Gt.lifts,Qn(),Le.buildings);i.valid&&Te.createRun(gr,{name:"Sunrise Run",open:!0,starter:!0,stats:i,free:!0})}S.fresh=!mp;Je();Ri();Pt.setEnabled(S.sound);et.setSoundIcon(S.sound);S.research.active&&et.updateResearchProgress(S.research.active.remaining,S.research.active.total);S.fresh&&et.showWelcome(()=>{Pt.ensure(),Pt.resume(),Pt.click()});setTimeout(()=>et.hideLoading(),350);let xd=performance.now(),Fs=0,Ql=0,vd=performance.now();function gp(i){requestAnimationFrame(gp);const t=Math.min(Math.max((i-xd)/1e3,0),.05);xd=i,Fs+=t,S.elapsed+=t,Ql++;const e=i-vd;if(e>1600){const n=Ql*1e3/e;Ql=0,vd=i,n<36&&zs>.62?(zs=Math.max(.62,zs-.1),ko()):n>55&&zs<1&&(zs=Math.min(1,zs+.06),ko())}if(S.mode==="ride"){$e.update(t,Fs);const n=$e.getState();et.updateRideHud(n),Pt.setWind(_e(n.speedKmh/85,0,1))}else un.update(),YM(t),xi.update(t,Fs);Xe.update(t,Fs),Hi.update(t,xn,Fs),Gt.update(t,Fs),Te.update(t),Oi.visible&&(Oi.material.opacity=.62+Math.sin(Fs*4.2)*.2,S.selectedGuestId!=null&&Jo()),S.uiTimer+=t,S.uiTimer>.2&&(S.uiTimer=0,S.mode!=="ride"&&(Uf(),Ff(),et.updateLiftQueues(Gt.lifts),et.updateDisasterBanner(xi.getInfo()))),S.goalTimer+=t,S.goalTimer>.5&&(S.goalTimer=0,S.mode!=="ride"&&Ua()),S.saveTimer+=t,S.saveTimer>6&&(S.saveTimer=0,Ze()),ri.render(oi,xn)}requestAnimationFrame(gp);window.__powderPeak={state:S,scene:oi,camera:xn,controls:un,renderer:ri,runManager:Te,liftManager:Gt,buildingManager:Le,pathManager:tn,guestManager:Xe,rider:$e,ui:et,world:Hi,disasters:xi,DISASTER_TYPES:bi,DISASTER_MIN_DAY:Af,DISASTER_FIRST_DELAY:$c,DISASTER_COOLDOWN:Rf,POWDER_BONUS_SECONDS:Cf,getBounds:Qn,getCompletedSet:li,setCameraPreset:Ea,startRide:Ph,exitRide:jo,startDraw:Bf,finishDraw:Eh,cancelDraw:As,selectBuilding:Vf,cancelPlacement:ai,selectLiftType:qf,cancelLiftMode:vi,handleLiftClick:Zf,selectPathKind:Kf,cancelPathMode:Ci,handlePathClick:Jf,finishPath:Ah,undoPathPoint:Ko,deletePath:Qf,startResearch:Of,completeResearch:zf,handleDrawClick:Hf,handlePlaceClick:Xf,refreshResortUI:Je,saveGame:Ze,resetNewResort:dp,toggleNight:up,toggleFullscreen:Df,applyNight:tl,toggleRun:rp,toggleSlalom:Ch,deleteRun:op,toggleLift:lp,deleteLift:cp,demolishBuilding:ep,inspectBuilding:Qo,inspectLift:Fa,inspectGuest:tp,pickInspectable:pp,upgradeBuilding:np,upgradeLift:ap,hireStaff:ip,fireStaff:sp,closeInspector:Gn,RUN_HALF_WIDTH:ki,LIFT_TOP_RADIUS:Hs,LIFT_BASE_RADIUS:Fo};
