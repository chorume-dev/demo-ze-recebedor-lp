(()=>{var Jc=0,nl=1,$c=2;var gi=1,Kc=2,ts=3,ni=0,ze=1,ke=2,_i=0,es=1,il=2,sl=3,rl=4,Qc=5;var xi=100,jc=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,al=204,ol=205,oh=206,lh=207,ch=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,Or=0,Br=1,zr=2,Oi=3,kr=4,Vr=5,Gr=6,Hr=7,ll=0,gh=1,_h=2,An=0,cl=1,hl=2,ul=3,Xs=4,dl=5,fl=6,pl=7;var ml=300,Gn=301,ii=302,qs=303,Ys=304,Bi=1e3,tn=1001,zi=1002,ye=1003,ya=1004;var gl=1005;var Re=1006,xh=1007;var yi=1008;var He=1009,_l=1010,xl=1011,ns=1012,va=1013,pn=1014,nn=1015,mn=1016,Ma=1017,Sa=1018,vi=1020,yl=35902,vl=35899,Ml=1021,Sl=1022,gn=1023,Sn=1026,Rn=1027,bl=1028,ba=1029,si=1030,Ta=1031;var wa=1033,Zs=33776,Js=33777,$s=33778,Ks=33779,Ea=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Na=37489,Qs=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,$a=36492,Ka=36494,Qa=36495,ja=36283,to=36284,js=36285,eo=36286;var xs=2300,Wr=2301,Ur=2302,Ho=2303,Wo=2400,Xo=2401,qo=2402;var yh=3200;var no=0,vh=1,Hn="",Ae="srgb",ys="srgb-linear",vs="linear",he="srgb";var Fr=7680;var Mh=519,Sh=512,bh=513,Th=514,Tl=515,wh=516,Eh=517,wl=518,El=519,Ah=35044;var Al="300 es",en=2e3,ki=2001;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zu.Float16Array=Float16Array);function ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=Ms("canvas");return i.style.display="block",i}var pc={},Vi=null;function Rl(...i){let t="THREE."+i.shift();Vi?Vi("log",t,...i):console.log(t,...i)}function Ch(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ch(i);let t="THREE."+i.shift();if(Vi)Vi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Ch(i);let t="THREE."+i.shift();if(Vi)Vi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vn(...i){let t=i.join(" ");t in pc||(pc[t]=!0,Jt(...i))}function Ph(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih={[Or]:Or,[zr]:Gr,[kr]:kr,[Oi]:Vr,[Br]:Br,[Gr]:zr,[Hr]:Hr,[Vr]:Oi},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mc=1234567,ps=Math.PI/180,Gi=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Cl(i,t){return(i%t+t)%t}function Vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gu(i,t,e){return i!==t?(e-i)/(t-i):0}function ms(i,t,e){return(1-e)*i+e*t}function Hu(i,t,e,n){return ms(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Cl(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(mc=i);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*ps}function Qu(i){return i*Gi}function ju(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function td(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function tr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ed(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Il={DEG2RAD:ps,RAD2DEG:Gi,generateUUID:Mi,clamp:se,euclideanModulo:Cl,mapLinear:Vu,inverseLerp:Gu,lerp:ms,damp:Hu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Zu,randFloatSpread:Ju,seededRandom:$u,degToRad:Ku,radToDeg:Qu,isPowerOfTwo:ju,ceilPowerOfTwo:td,floorPowerOfTwo:tr,setQuaternionFromProperEuler:ed,normalize:Dh,denormalize:Lh},Ol=class Ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var gt=Ol,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*y;p<0&&(u=-u,f=-f,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),P=Math.sin(b);m=Math.sin(m*b)/P,o=Math.sin(o*b)/P,l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bl=class Bl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;var q=Bl,xo=new q,gc=new Tn,zl=class zl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],y=s[0],p=s[3],m=s[6],b=s[1],P=s[4],M=s[7],I=s[2],T=s[5],g=s[8];return r[0]=a*y+o*b+l*I,r[3]=a*p+o*P+l*T,r[6]=a*m+o*M+l*g,r[1]=c*y+h*b+d*I,r[4]=c*p+h*P+d*T,r[7]=c*m+h*M+d*g,r[2]=u*y+f*b+_*I,r[5]=u*p+f*P+_*T,r[8]=u*m+f*M+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(t,e)),this}rotate(t){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;var Yt=zl,yo=new Yt,_c=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:vs,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:he,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var oe=nd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,Xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=Ms("canvas")),bi.width=t.width,bi.height=t.height;let s=bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},id=0,Hi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var sd=0,Mo=new q,Oe=class i extends bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=tn,s=tn,r=Re,a=yi,o=gn,l=He,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Mi(),this.name="",this.source=new Hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case zi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case zi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ml;Oe.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,M=(f+1)/2,I=(m+1)/2,T=(h+u)/4,g=(d+y)/4,S=(_+p)/4;return P>M&&P>I?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=g/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=g/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-_)*(p-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var pe=kl,qr=class extends bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xa=class xa{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,ad)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Xn.crossVectors(n,Xe),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Xn.crossVectors(n,Xe)),Xn.normalize(),lr.crossVectors(Xe,Xn),s[0]=Xn.x,s[4]=lr.x,s[8]=Xe.x,s[1]=Xn.y,s[5]=lr.y,s[9]=Xe.y,s[2]=Xn.z,s[6]=lr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],y=n[6],p=n[10],m=n[14],b=n[3],P=n[7],M=n[11],I=n[15],T=s[0],g=s[4],S=s[8],V=s[12],N=s[1],W=s[5],K=s[9],O=s[13],J=s[2],Q=s[6],rt=s[10],j=s[14],nt=s[3],G=s[7],lt=s[11],xt=s[15];return r[0]=a*T+o*N+l*J+c*nt,r[4]=a*g+o*W+l*Q+c*G,r[8]=a*S+o*K+l*rt+c*lt,r[12]=a*V+o*O+l*j+c*xt,r[1]=h*T+d*N+u*J+f*nt,r[5]=h*g+d*W+u*Q+f*G,r[9]=h*S+d*K+u*rt+f*lt,r[13]=h*V+d*O+u*j+f*xt,r[2]=_*T+y*N+p*J+m*nt,r[6]=_*g+y*W+p*Q+m*G,r[10]=_*S+y*K+p*rt+m*lt,r[14]=_*V+y*O+p*j+m*xt,r[3]=b*T+P*N+M*J+I*nt,r[7]=b*g+P*W+M*Q+I*G,r[11]=b*S+P*K+M*rt+I*lt,r[15]=b*V+P*O+M*j+I*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],p=t[11],m=t[15],b=l*f-c*u,P=o*f-c*d,M=o*u-l*d,I=a*f-c*h,T=a*u-l*h,g=a*d-o*h;return e*(y*b-p*P+m*M)-n*(_*b-p*I+m*T)+s*(_*P-y*I+m*g)-r*(_*M-y*T+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],p=t[14],m=t[15],b=e*o-n*a,P=e*l-s*a,M=e*c-r*a,I=n*l-s*o,T=n*c-r*o,g=s*c-r*l,S=h*y-d*_,V=h*p-u*_,N=h*m-f*_,W=d*p-u*y,K=d*m-f*y,O=u*m-f*p,J=b*O-P*K+M*W+I*N-T*V+g*S;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/J;return t[0]=(o*O-l*K+c*W)*Q,t[1]=(s*K-n*O-r*W)*Q,t[2]=(y*g-p*T+m*I)*Q,t[3]=(u*T-d*g-f*I)*Q,t[4]=(l*N-a*O-c*V)*Q,t[5]=(e*O-s*N+r*V)*Q,t[6]=(p*M-_*g-m*P)*Q,t[7]=(h*g-u*M+f*P)*Q,t[8]=(a*K-o*N+c*S)*Q,t[9]=(n*N-e*K-r*S)*Q,t[10]=(_*T-y*M+m*b)*Q,t[11]=(d*M-h*T-f*b)*Q,t[12]=(o*V-a*W-l*S)*Q,t[13]=(e*W-n*V+s*S)*Q,t[14]=(y*P-_*I-p*b)*Q,t[15]=(h*I-d*P+u*b)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,y=a*h,p=a*d,m=o*d,b=l*c,P=l*h,M=l*d,I=n.x,T=n.y,g=n.z;return s[0]=(1-(y+m))*I,s[1]=(f+M)*I,s[2]=(_-P)*I,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+m))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(_+P)*g,s[9]=(p-b)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ti.set(s[0],s[1],s[2]).length(),o=Ti.set(s[4],s[5],s[6]).length(),l=Ti.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,h=1/o,d=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===en)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ki)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===en)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===ki)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xa.prototype.isMatrix4=!0;var _e=xa,Ti=new q,on=new _e,rd=new q(0,0,0),ad=new q(1,1,1),Xn=new q,lr=new q,Xe=new q,yc=new _e,vc=new Tn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},od=0,Mc=new q,wi=new Tn,In=new _e,cr=new q,cs=new q,ld=new q,cd=new Tn,Sc=new q(1,0,0),bc=new q(0,1,0),Tc=new q(0,0,1),wc={type:"added"},hd={type:"removed"},Ei={type:"childadded",child:null},So={type:"childremoved",child:null},bo=!0,To=!0,Je=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Bn,n=new Tn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Yt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=bo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Tc,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(cs,cr,this.up):In.lookAt(cr,cs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(In),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}};Je.DEFAULT_UP=new q(0,1,0);var Ve=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},ci={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Cl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return oe.workingToColorSpace(Le.copy(this),t),Math.round(se(Le.r*255,0,255))*65536+Math.round(se(Le.g*255,0,255))*256+Math.round(se(Le.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ae){oe.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(ci),ln.s===0&&(ln.h=ci.h),ci.s===0&&(ci.h=ln.h);let n=ms(ln.h,ci.h,e),s=ms(ln.s,ci.s,e),r=ms(ln.l,ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new te;te.NAMES=Nh;var Xi=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new q,Ln=new q,Eo=new q,Dn=new q,Ai=new q,Ri=new q,Ec=new q,Ao=new q,Ro=new q,Co=new q,Po=new pe,Io=new pe,Lo=new pe,Ts=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Ln.subVectors(n,e),Eo.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Ln),l=cn.dot(Eo),c=Ln.dot(Ln),h=Ln.dot(Eo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Po.setScalar(0),Io.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Io,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Ln.subVectors(t,e),cn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),cn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ri.subVectors(r,n),Ao.subVectors(t,n);let l=Ai.dot(Ao),c=Ri.dot(Ao);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,s);let h=Ai.dot(Ro),d=Ri.dot(Ro);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ai,a);Co.subVectors(t,r);let f=Ai.dot(Co),_=Ri.dot(Co);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ri,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return Ec.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Ec,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hs),ur.subVectors(this.max,hs),Ci.subVectors(t.a,hs),Pi.subVectors(t.b,hs),Ii.subVectors(t.c,hs),!Do(dd,Ci,Pi,Ii,ur)))return!1;qn.subVectors(Pi,Ci),Yn.subVectors(Ii,Pi),hi.subVectors(Ci,Ii);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return Do(e,Ci,Pi,Ii,ur)?(dr.crossVectors(qn,Yn),e=[dr.x,dr.y,dr.z],Do(e,Ci,Pi,Ii,ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new q,new q,new q,new q,new q,new q,new q,new q],hn=new q,hr=new Jn,Ci=new q,Pi=new q,Ii=new q,qn=new q,Yn=new q,hi=new q,hs=new q,ur=new q,dr=new q,ui=new q,dd=[1,0,0,0,1,0,0,0,1];function Do(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new q,fr=new gt,fd=0,Mn=class extends bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dh(t,this.array)}};var ws=class extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},pd=new Jn,us=new q,No=new q,qi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);let e=us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(No)),this.expandByPoint(us.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},md=0,je=new _e,Uo=new Je,Li=new q,qe=new Jn,ds=new Jn,xn=new q,pr=new q,mr=new q,Be=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,qe.min),mr.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(pr.addVectors(qe.min,ds.min),mr.addVectors(qe.max,ds.max),qe.expandByPoint(pr),qe.expandByPoint(mr)):(qe.expandByPoint(ds.min),qe.expandByPoint(ds.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(t,c),xn.add(Li)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new q,l[V]=new q;let h=new q,d=new q,u=new q,f=new gt,_=new gt,y=new gt,p=new q,m=new q;function b(V,N,W){c[V]=c[N]=c[W]=1,h.fromBufferAttribute(n,V),d.fromBufferAttribute(n,N),u.fromBufferAttribute(n,W),f.fromBufferAttribute(r,V),_.fromBufferAttribute(r,N),y.fromBufferAttribute(r,W),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let K=1/(_.x*y.y-y.x*_.y);isFinite(K)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(K),m.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(K),o[V].add(p),o[N].add(p),o[W].add(p),l[V].add(m),l[N].add(m),l[W].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let V=0,N=P.length;V<N;++V){let W=P[V],K=W.start,O=W.count;for(let J=K,Q=Math.min(t.count,K+O);J<Q;J+=3)b(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let M=new q,I=new q,T=new q,g=new q;function S(V){T.fromBufferAttribute(s,V),g.copy(T);let N=o[V];M.copy(N),M.sub(T.multiplyScalar(T.dot(N))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),I.crossVectors(g,N);let K=I.dot(l[V])<0?-1:1;a.setXYZW(V,M.x,M.y,M.z,K)}for(let V=0,N=n.count;V<N;++V)c[V]&&S(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[_++]=c[f++]}return new Mn(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fo=new q,gd=new q,_d=new Yt,un=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fo.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_d.getNormalMatrix(t),s=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xd=0,zn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=es,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Un=new q,Oo=new q,gr=new q,_r=new q,Zr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),_r.copy(this.origin).sub(Oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=_r.dot(this.direction),l=-_r.dot(gr),c=_r.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oo).addScaledVector(gr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,b=n.y-a.y,P=n.z-a.z,M=Math.abs(l),I=Math.abs(c),T=Math.abs(h),g,S,V,N,W,K,O,J,Q,rt,j,nt;if(M>=I&&M>=T?(V=l,K=d,Q=_,nt=m,l>=0?(g=c,S=h,N=u,W=f,O=y,J=p,rt=b,j=P):(g=h,S=c,N=f,W=u,O=p,J=y,rt=P,j=b)):I>=T?(V=c,K=u,Q=y,nt=b,c>=0?(g=h,S=l,N=f,W=d,O=p,J=_,rt=P,j=m):(g=l,S=h,N=d,W=f,O=_,J=p,rt=m,j=P)):(V=h,K=f,Q=p,nt=P,h>=0?(g=l,S=c,N=d,W=u,O=_,J=y,rt=m,j=b):(g=c,S=l,N=u,W=d,O=y,J=_,rt=b,j=m)),V===0)return null;let G=g/V,lt=S/V,xt=1/V,Ct=N-G*K,Wt=W-lt*K,st=O-G*Q,St=J-lt*Q,Dt=rt-G*nt,bt=j-lt*nt,E=Dt*St-bt*st,F=Ct*bt-Wt*Dt,L=st*Wt-St*Ct;if(s){if(E<0||F<0||L<0)return null}else if((E<0||F<0||L<0)&&(E>0||F>0||L>0))return null;let k=E+F+L;if(k===0)return null;let ut=xt*(E*K+F*Q+L*nt);return(k>0?ut<0:ut>0)?null:this.at(ut/k,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ac=new _e,di=new Zr,xr=new qi,Rc=new q,yr=new q,vr=new q,Mr=new q,Cc=new q,Pc=new q,Ic=new q,Sr=new gt,br=new gt,Tr=new gt,Bo=new pe,wr=new pe,Lc=new q,Er=new q,De=class extends Je{constructor(t=new Be,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Bo.fromBufferAttribute(a[c],e),o?wr.addScaledVector(Bo,d):wr.addScaledVector(Bo.sub(n),d))}n.add(wr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(xr.containsPoint(di.origin)===!1&&(di.intersectSphere(xr,Rc)===null||di.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),di.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],b=Math.max(p.start,f.start),P=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,I=P;M<I;M+=3){let T=o.getX(M),g=o.getX(M+1),S=o.getX(M+2);s=Ar(this,m,t,n,c,h,d,T,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){let b=o.getX(p),P=o.getX(p+1),M=o.getX(p+2);s=Ar(this,a,t,n,c,h,d,b,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],b=Math.max(p.start,f.start),P=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,I=P;M<I;M+=3){let T=M,g=M+1,S=M+2;s=Ar(this,m,t,n,c,h,d,T,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){let b=p,P=p+1,M=p+2;s=Ar(this,a,t,n,c,h,d,b,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function yd(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,yr),i.getVertexAttribute("position",l,vr),i.getVertexAttribute("position",c,Mr);let h=yd(i,t,e,n,yr,vr,Mr,Lc);if(h){let d=new q;Ts.getBarycoord(Lc,yr,vr,Mr,d),s&&(i.getVertexAttribute("uv",o,Sr),i.getVertexAttribute("uv",l,br),i.getVertexAttribute("uv",c,Tr),h.uv=new gt().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Tr,d.z)),r&&(i.getVertexAttribute("uv1",o,Sr),i.getVertexAttribute("uv1",l,br),i.getVertexAttribute("uv1",c,Tr),h.uv1=new gt().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Tr,d.z)),a&&(i.getVertexAttribute("normal",o,Cc),i.getVertexAttribute("normal",l,Pc),i.getVertexAttribute("normal",c,Ic),h.normal=new q().addScaledVector(Cc,d.x).addScaledVector(Pc,d.y).addScaledVector(Ic,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};Ts.getNormal(yr,vr,Mr,u.normal),h.face=u,h.barycoord=d}return h}var Jr=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,h=ye,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=new qi,vd=new gt(.5,.5),Rr=new q,$n=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],p=r[10],m=r[11],b=r[12],P=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,m-_,I-b).normalize(),s[1].setComponents(c+a,f+h,m+_,I+b).normalize(),s[2].setComponents(c+o,f+d,m+y,I+P).normalize(),s[3].setComponents(c-o,f-d,m-y,I-P).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,I-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,I-M).normalize(),e===en)s[5].setComponents(c+l,f+u,m+p,I+M).normalize();else if(e===ki)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=vd.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dc=new _e,$r=class i{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $n),n[s].setFromProjectionMatrix(Dc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var As=class extends Oe{constructor(t=[],e=Gn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Oe{constructor(t,e,n=pn,s,r,a,o=ye,l=ye,c,h=Sn,d=1){if(h!==Sn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rs=class extends kn{constructor(t,e=pn,n=Gn,s,r,a=ye,o=ye,l,c=Sn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cs=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function _(y,p,m,b,P,M,I,T,g,S,V){let N=M/g,W=I/S,K=M/2,O=I/2,J=T/2,Q=g+1,rt=S+1,j=0,nt=0,G=new q;for(let lt=0;lt<rt;lt++){let xt=lt*W-O;for(let Ct=0;Ct<Q;Ct++){let Wt=Ct*N-K;G[y]=Wt*b,G[p]=xt*P,G[m]=J,c.push(G.x,G.y,G.z),G[y]=0,G[p]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(Ct/g),d.push(1-lt/S),j+=1}}for(let lt=0;lt<S;lt++)for(let xt=0;xt<g;xt++){let Ct=u+xt+Q*lt,Wt=u+xt+Q*(lt+1),st=u+(xt+1)+Q*(lt+1),St=u+(xt+1)+Q*lt;l.push(Ct,Wt,St),l.push(Wt,st,St),nt+=6}o.addGroup(f,nt,V),f+=nt,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yi=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ps=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],p=n/2,m=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function b(){let M=new q,I=new q,T=0,g=(e-t)/n;for(let S=0;S<=r;S++){let V=[],N=S/r,W=N*(e-t)+t;for(let K=0;K<=s;K++){let O=K/s,J=O*l+o,Q=Math.sin(J),rt=Math.cos(J);I.x=W*Q,I.y=-N*n+p,I.z=W*rt,d.push(I.x,I.y,I.z),M.set(Q,g,rt).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-N),V.push(_++)}y.push(V)}for(let S=0;S<s;S++)for(let V=0;V<r;V++){let N=y[V][S],W=y[V+1][S],K=y[V+1][S+1],O=y[V][S+1];(t>0||V!==0)&&(h.push(N,W,O),T+=3),(e>0||V!==r-1)&&(h.push(W,K,O),T+=3)}c.addGroup(m,T,0),m+=T}function P(M){let I=_,T=new gt,g=new q,S=0,V=M===!0?t:e,N=M===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,p*N,0),u.push(0,N,0),f.push(.5,.5),_++;let W=_;for(let K=0;K<=s;K++){let J=K/s*l+o,Q=Math.cos(J),rt=Math.sin(J);g.x=V*rt,g.y=p*N,g.z=V*Q,d.push(g.x,g.y,g.z),u.push(0,N,0),T.x=Q*.5+.5,T.y=rt*.5*N+.5,f.push(T.x,T.y),_++}for(let K=0;K<s;K++){let O=I+K,J=W+K;M===!0?h.push(J,J+1,O):h.push(J+1,J,O),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new _e;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zi=class extends Ke{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kr=class extends Zi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nc=new q,Uc=new q,zo=new Ll,ko=new Ll,Vo=new Ll,Qr=class extends Ke{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),c=Uc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),zo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,y,p),ko.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,y,p),Vo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ko.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Vo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(zo.calc(l),ko.calc(l),Vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Md(i,t){let e=1-i;return e*e*t}function Sd(i,t){return 2*(1-i)*i*t}function bd(i,t){return i*i*t}function gs(i,t,e,n){return Md(i,t)+Sd(i,e)+bd(i,n)}function Td(i,t){let e=1-i;return e*e*e*t}function wd(i,t){let e=1-i;return 3*e*e*i*t}function Ed(i,t){return 3*(1-i)*i*i*t}function Ad(i,t){return i*i*i*t}function _s(i,t,e,n,s){return Td(i,t)+wd(i,e)+Ed(i,n)+Ad(i,s)}var Is=class extends Ke{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(t,s.x,r.x,a.x,o.x),_s(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Ke{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(t,s.x,r.x,a.x,o.x),_s(t,s.y,r.y,a.y,o.y),_s(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ls=class extends Ke{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Ke{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ds=class extends Ke{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(t,s.x,r.x,a.x),gs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Ke{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(t,s.x,r.x,a.x),gs(t,s.y,r.y,a.y),gs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends Ke{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Fc(o,l.x,c.x,h.x,d.x),Fc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Kr,CatmullRomCurve3:Qr,CubicBezierCurve:Is,CubicBezierCurve3:jr,EllipseCurve:Zi,LineCurve:Ls,LineCurve3:ta,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:ea,SplineCurve:Ns}),na=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wn=class extends na{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ls(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ds(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Is(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ns(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends wn{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wn().fromJSON(s))}return this}};function Rd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Us(r,a,e,o,l,c,0),a}function Uh(i,t,e,n,s){let r;if(s===Wd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Oc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Oc(a/n|0,i[a],i[a+1],r);return r&&Ji(r,r.next)&&(Os(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ji(e,e.next)||xe(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Us(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Bd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pd(i,n,s,r):Cd(i)){t.push(l.i,i.i,c.i),Os(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Id(pi(i),t),Us(i,t,e,n,s,r,2)):a===2&&Ld(i,t,e,n,s,r):Us(pi(i),t,e,n,s,r,1);break}}}function Cd(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&fs(s,o,r,l,a,c,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Pd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),m=Zo(f,_,t,e,n),b=Zo(y,p,t,e,n),P=i.prevZ,M=i.nextZ;for(;P&&P.z>=m&&M&&M.z<=b;){if(P.x>=f&&P.x<=y&&P.y>=_&&P.y<=p&&P!==s&&P!==a&&fs(o,h,l,d,c,u,P.x,P.y)&&xe(P.prev,P,P.next)>=0||(P=P.prevZ,M.x>=f&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&fs(o,h,l,d,c,u,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;P&&P.z>=m;){if(P.x>=f&&P.x<=y&&P.y>=_&&P.y<=p&&P!==s&&P!==a&&fs(o,h,l,d,c,u,P.x,P.y)&&xe(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&fs(o,h,l,d,c,u,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Id(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ji(n,s)&&Oh(n,e,e.next,s)&&Fs(n,s)&&Fs(s,n)&&(t.push(n.i,e.i,s.i),Os(e),Os(e.next),e=i=s),e=e.next}while(e!==i);return pi(e)}function Ld(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vd(a,o)){let l=Bh(a,o);a=pi(a,a.next),l=pi(l,l.next),Us(a,t,e,n,s,r,0),Us(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Uh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kd(c))}s.sort(Nd);for(let r=0;r<s.length;r++)e=Ud(s[r],e);return e}function Nd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ud(i,t){let e=Fd(i,t);if(!e)return t;let n=Bh(e,i);return pi(n,n.next),pi(e,e.next)}function Fd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ji(i,e))return e;do{if(Ji(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Fs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Od(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Od(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Bd(i,t,e,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zd(s)}function zd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fh(i,t,e,n,s,r,a,o)}function Vd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gd(i,t)&&(Fs(i,t)&&Fs(t,i)&&Hd(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Ji(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ji(i,t){return i.x===t.x&&i.y===t.y}function Oh(i,t,e,n){let s=Pr(xe(i,t,e)),r=Pr(xe(i,t,n)),a=Pr(xe(e,n,i)),o=Pr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Cr(i,e,t)||r===0&&Cr(i,n,t)||a===0&&Cr(e,i,n)||o===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pr(i){return i>0?1:i<0?-1:0}function Gd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Hd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bh(i,t){let e=Jo(i.i,i.x,i.y),n=Jo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oc(i,t,e,n){let s=Jo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $o=class{static triangulate(t,e,n=2){return Rd(t,e,n)}},Ye=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bc(t),zc(n,t);let a=t.length;e.forEach(Bc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zc(n,e[l]);let o=$o.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $i=class i extends Be{constructor(t=new Qn([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Xd,P,M=!1,I,T,g,S;if(m){P=m.getSpacedPoints(h),M=!0,u=!1;let D=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,D),T=new q,g=new q,S=new q}u||(p=0,f=0,_=0,y=0);let V=o.extractPoints(c),N=V.shape,W=V.holes;!Ye.isClockWise(N)&&(N=N.reverse());for(let D=0,z=W.length;D<z;D++){let B=W[D];Ye.isClockWise(B)&&(W[D]=B.reverse())}function O(D){let B=10000000000000001e-36,X=D[0];for(let Z=1;Z<=D.length;Z++){let at=Z%D.length,dt=D[at],A=dt.x-X.x,C=dt.y-X.y,Y=A*A+C*C,w=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(X.x),Math.abs(X.y)),mt=B*w*w;if(Y<=mt){D.splice(at,1),Z--;continue}X=dt}}O(N),W.forEach(O);let J=W.length,Q=N;for(let D=0;D<J;D++){let z=W[D];N=N.concat(z)}function rt(D,z,B){return z||$t("ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(z,B)}let j=N.length;function nt(D,z,B){let X,Z,at,dt=D.x-z.x,A=D.y-z.y,C=B.x-D.x,Y=B.y-D.y,w=dt*dt+A*A,mt=dt*Y-A*C;if(Math.abs(mt)>Number.EPSILON){let At=Math.sqrt(w),Bt=Math.sqrt(C*C+Y*Y),_t=z.x-A/At,jt=z.y+dt/At,zt=B.x-Y/Bt,Vt=B.y+C/Bt,R=((zt-_t)*Y-(Vt-jt)*C)/(dt*Y-A*C);X=_t+dt*R-D.x,Z=jt+A*R-D.y;let x=X*X+Z*Z;if(x<=2)return new gt(X,Z);at=Math.sqrt(x/2)}else{let At=!1;dt>Number.EPSILON?C>Number.EPSILON&&(At=!0):dt<-Number.EPSILON?C<-Number.EPSILON&&(At=!0):Math.sign(A)===Math.sign(Y)&&(At=!0),At?(X=-A,Z=dt,at=Math.sqrt(w)):(X=dt,Z=A,at=Math.sqrt(w/2))}return new gt(X/at,Z/at)}let G=[];for(let D=0,z=Q.length,B=z-1,X=D+1;D<z;D++,B++,X++)B===z&&(B=0),X===z&&(X=0),G[D]=nt(Q[D],Q[B],Q[X]);let lt=[],xt,Ct=G.concat();for(let D=0,z=J;D<z;D++){let B=W[D];xt=[];for(let X=0,Z=B.length,at=Z-1,dt=X+1;X<Z;X++,at++,dt++)at===Z&&(at=0),dt===Z&&(dt=0),xt[X]=nt(B[X],B[at],B[dt]);lt.push(xt),Ct=Ct.concat(xt)}let Wt;if(p===0)Wt=Ye.triangulateShape(Q,W);else{let D=[],z=[];for(let B=0;B<p;B++){let X=B/p,Z=f*Math.cos(X*Math.PI/2),at=_*Math.sin(X*Math.PI/2)+y;for(let dt=0,A=Q.length;dt<A;dt++){let C=rt(Q[dt],G[dt],at);F(C.x,C.y,-Z),X===0&&D.push(C)}for(let dt=0,A=J;dt<A;dt++){let C=W[dt];xt=lt[dt];let Y=[];for(let w=0,mt=C.length;w<mt;w++){let At=rt(C[w],xt[w],at);F(At.x,At.y,-Z),X===0&&Y.push(At)}X===0&&z.push(Y)}}Wt=Ye.triangulateShape(D,z)}let st=Wt.length,St=_+y;for(let D=0;D<j;D++){let z=u?rt(N[D],Ct[D],St):N[D];M?(g.copy(I.normals[0]).multiplyScalar(z.x),T.copy(I.binormals[0]).multiplyScalar(z.y),S.copy(P[0]).add(g).add(T),F(S.x,S.y,S.z)):F(z.x,z.y,0)}for(let D=1;D<=h;D++)for(let z=0;z<j;z++){let B=u?rt(N[z],Ct[z],St):N[z];M?(g.copy(I.normals[D]).multiplyScalar(B.x),T.copy(I.binormals[D]).multiplyScalar(B.y),S.copy(P[D]).add(g).add(T),F(S.x,S.y,S.z)):F(B.x,B.y,d/h*D)}for(let D=p-1;D>=0;D--){let z=D/p,B=f*Math.cos(z*Math.PI/2),X=_*Math.sin(z*Math.PI/2)+y;for(let Z=0,at=Q.length;Z<at;Z++){let dt=rt(Q[Z],G[Z],X);F(dt.x,dt.y,d+B)}for(let Z=0,at=W.length;Z<at;Z++){let dt=W[Z];xt=lt[Z];for(let A=0,C=dt.length;A<C;A++){let Y=rt(dt[A],xt[A],X);M?F(Y.x,Y.y+P[h-1].y,P[h-1].x+B):F(Y.x,Y.y,d+B)}}}Dt(),bt();function Dt(){let D=s.length/3;if(u){let z=0,B=j*z;for(let X=0;X<st;X++){let Z=Wt[X];L(Z[2]+B,Z[1]+B,Z[0]+B)}z=h+p*2,B=j*z;for(let X=0;X<st;X++){let Z=Wt[X];L(Z[0]+B,Z[1]+B,Z[2]+B)}}else{for(let z=0;z<st;z++){let B=Wt[z];L(B[2],B[1],B[0])}for(let z=0;z<st;z++){let B=Wt[z];L(B[0]+j*h,B[1]+j*h,B[2]+j*h)}}n.addGroup(D,s.length/3-D,0)}function bt(){let D=s.length/3,z=0;E(Q,z),z+=Q.length;for(let B=0,X=W.length;B<X;B++){let Z=W[B];E(Z,z),z+=Z.length}n.addGroup(D,s.length/3-D,1)}function E(D,z){let B=D.length;for(;--B>=0;){let X=B,Z=B-1;Z<0&&(Z=D.length-1);for(let at=0,dt=h+p*2;at<dt;at++){let A=j*at,C=j*(at+1),Y=z+X+A,w=z+Z+A,mt=z+Z+C,At=z+X+C;k(Y,w,mt,At)}}}function F(D,z,B){l.push(D),l.push(z),l.push(B)}function L(D,z,B){ut(D),ut(z),ut(B);let X=s.length/3,Z=b.generateTopUV(n,s,X-3,X-2,X-1);ct(Z[0]),ct(Z[1]),ct(Z[2])}function k(D,z,B,X){ut(D),ut(z),ut(X),ut(z),ut(B),ut(X);let Z=s.length/3,at=b.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);ct(at[0]),ct(at[1]),ct(at[3]),ct(at[1]),ct(at[2]),ct(at[3])}function ut(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function ct(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yo[s.type]().fromJSON(s)),new i(n,t.options)}},Xd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-d),new gt(u,1-_),new gt(y,1-m)]:[new gt(o,1-l),new gt(h,1-d),new gt(f,1-_),new gt(p,1-m)]}};function qd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let b=m*u-a;for(let P=0;P<c;P++){let M=P*d-r;_.push(M,-b,0),y.push(0,0,1),p.push(P/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let P=b+c*m,M=b+c*(m+1),I=b+1+c*(m+1),T=b+1+c*m;f.push(P,M,T),f.push(M,I,T)}this.setIndex(f),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bs=class i extends Be{constructor(t=new Qn([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,_=u.holes;Ye.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=_.length;p<m;p++){let b=_[p];Ye.isClockWise(b)===!0&&(_[p]=b.reverse())}let y=Ye.triangulateShape(f,_);for(let p=0,m=_.length;p<m;p++){let b=_[p];f=f.concat(b)}for(let p=0,m=f.length;p<m;p++){let b=f[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=y.length;p<m;p++){let b=y[p],P=b[0]+d,M=b[1]+d,I=b[2]+d;n.push(P,M,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Yd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Yd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var zs=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new q,f=new q,_=new q;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let b=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,b=(s+1)*(y-1)+p-1,P=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,b,M),l.push(b,P,M)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ks=class extends zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kc(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var zh={clone:Si,merge:Ne},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sa=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Di(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wo,endingEnd:Wo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xo:r=t,o=2*e-n;break;case qo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xo:a=t,l=2*n-e;break;case qo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,m=-u*p+2*u*y-u*_,b=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,P=(-1-f)*p+(1.5+f)*y+.5*_,M=f*p-f*y;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+b*a[c+I]+P*a[l+I]+M*a[d+I];return r}},oa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},la=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ca=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],m=f*u+_*2,b=d[m],P=d[m+1],M=t*u+_*2,I=h[M],T=h[M+1],g=Qd(n,e,b,I,s);r[_]=kh(g,y,P,T,p)}return r}};function kh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ir(t.settings)&&(n.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xs:e=this.InterpolantFactoryMethodDiscrete;break;case Wr:e=this.InterpolantFactoryMethodLinear;break;case Ur:e=this.InterpolantFactoryMethodSmooth;break;case Ho:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Ur;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ir(this.settings)&&(Vc(this.settings.inTangents,t),Vc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ir(this.settings)&&(Gc(this.settings.inTangents,t),Gc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ku(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Wr;var ti=class extends Qe{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=xs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vs=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Qe{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=xs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="vector";var Ko={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Hc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Hc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new pa,mi=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fn={},Qo=class extends Error{constructor(t,e){super(t),this.response=e}},Gs=class extends mi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ko.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Fn[t]!==void 0){Fn[t].push({onLoad:e,onProgress:n,onError:s});return}Fn[t]=[],Fn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Fn[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,_=f!==0,y=0,p=new ReadableStream({start(m){b();function b(){d.read().then(({done:P,value:M})=>{if(P)m.close();else{y+=M.byteLength;let I=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:f});for(let T=0,g=h.length;T<g;T++){let S=h[T];S.onProgress&&S.onProgress(I)}m.enqueue(M),b()}},P=>{m.error(P)})}}});return new Response(p)}else throw new Qo(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{Ko.add(`file:${t}`,c);let h=Fn[t];delete Fn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Fn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Fn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Go=new _e,Wc=new q,Xc=new q,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ki||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lr=new q,Dr=new Tn,yn=new q,Hs=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Dr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lr,Dr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zn=new q,qc=new gt,Yc=new gt,Fe=class extends Hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ws=class extends Hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jo=class extends ga{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new jo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=-90,Ui=1,Qi=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Ni,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Ni,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Fe(Ni,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Fe(Ni,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Fe(Ni,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},_a=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",jd=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",tf="[^"+Nl.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",Ul),nf=/(WCOD+)?/.source.replace("WCOD",tf),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),af=new RegExp("^"+ef+nf+sf+rf+"$"),of=["material","materials","bones","map"],Nr=["__proto__","constructor","prototype"],tl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(t){let e=af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nr.includes(n)||Nr.includes(e.objectIndex)||Nr.includes(s)||Nr.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=tl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var Vl=class Vl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vl.prototype.isMatrix2=!0;var el=Vl,Zc=new gt,ji=class{constructor(t=new gt(1/0,1/0),e=new gt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var fn=class{constructor(){this.type="ShapePath",this.color=new te,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new wn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let _=c[u],y=c[f];_.y>l.y!=y.y>l.y&&l.x<(y.x-_.x)*(l.y-_.y)/(y.y-_.y)+_.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new gt);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let _=0;_<f;_++){let y=l[_],p=l[(_+1)%f];if(y.y>d!=p.y>d){let m=y.x+(d-y.y)*(p.x-y.x)/(p.y-y.y);u.push(m)}}return u.length>1&&(u.sort((_,y)=>_-y),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Jt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ye.area(c);if(h===0)continue;let d=new ji;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Qn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new wn;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Fl(i,t,e,n){let s=lf(n);switch(e){case Ml:return i*t;case bl:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case Ta:return i*t*2/s.components*s.byteLength;case Sl:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case wa:return i*t*4/s.components*s.byteLength;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case Ea:case Ra:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case Ia:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Qs:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ja:case to:return Math.ceil(i/4)*Math.ceil(t/4)*8;case js:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lf(i){switch(i){case He:case _l:return{byteLength:1,components:1};case ns:case xl:case mn:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case pn:case va:case nn:return{byteLength:4,components:1};case yl:case vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ANISOTROPY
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:_f,aomap_pars_fragment:xf,batching_pars_vertex:yf,batching_vertex:vf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:Tf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:Pf,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Df,common:Nf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:Qf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:_p,map_pars_fragment:xp,map_particle_fragment:yp,map_particle_pars_fragment:vp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:Tp,morphnormal_vertex:wp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Pp,normal_pars_vertex:Ip,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:$p,skinning_pars_vertex:Kp,skinning_vertex:Qp,skinnormal_vertex:jp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:_m,distance_vert:xm,distance_frag:ym,equirect_vert:vm,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Tm,meshbasic_frag:wm,meshlambert_vert:Em,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},ir=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:_i});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Re),new Qi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ro=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new De(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gn||t.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ao(i,t,e){return new ir(i,{minFilter:yi,generateMipmaps:t,type:mn,colorSpace:ys,depthBuffer:e})}function rs(i,t,e){return new En({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:ze,blending:_i,depthTest:!1,depthWrite:!1})}function Gh(i){return rs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(i){return rs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,Wh=256,Xm=512,Wl=class{constructor(t){this._cubeMapGenerator=new ro(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tr(6/r),16),Wm),o=Math.min(2*a,Wh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ao(a,!1,!1),n.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gn||t.mapping===ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tr(s),Wh),Xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qm(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ne([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ne([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ne([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ne([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ne([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ne([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ne([Ft.points,Ft.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ne([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ne([Ft.common,Ft.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ne([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ne([Ft.sprite,Ft.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Ne([Ft.common,Ft.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Ne([Ft.lights,Ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Pn.physical={uniforms:Ne([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var io={r:0,b:0,g:0},Ym=new _e,hu=new Yt;hu.set(-1,0,0,0,1,0,0,0,1);function Zm(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function y(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Gn||g===ii||g===qs||g===Ys)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(I):T=t.get(T)}return T}function p(I){let T=I.background,g=f.get(I);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(I,g));let S=I.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==S){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;_===null&&(_=new Wl(i)),g.renderTarget=_.fromTexture(T,S,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(I){let T=!1,g=y(I);g===null?P(a,o):g&&g.isColor&&(P(g,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(I,T){let g=y(T);g&&g.isCubeTexture?(c===void 0&&(c=new De(new dn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Si(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,V,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hu),c.material.toneMapped=oe.getTransfer(g.colorSpace)!==he,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new De(new Vn(2,2),new En({name:"BackgroundMaterial",uniforms:Si(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=oe.getTransfer(g.colorSpace)!==he,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function P(I,T){I.getRGB(io,Dl(i)),e.buffers.color.setClear(io.r,io.g,io.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(I,T=1){a.set(I),o=T,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,P(a,o)},render:m,addToRenderList:b,dispose:M}}function Jm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(W,K,O,J,Q){let rt=!1,j=d(W,J,O,K);r!==j&&(r=j,c(r.object)),rt=f(W,J,O,Q),rt&&_(W,J,O,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,M(W,K,O,J),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,K,O,J){let Q=J.wireframe===!0,rt=n[K.id];rt===void 0&&(rt={},n[K.id]=rt);let j=W.isInstancedMesh===!0?W.id:0,nt=rt[j];nt===void 0&&(nt={},rt[j]=nt);let G=nt[O.id];G===void 0&&(G={},nt[O.id]=G);let lt=G[Q];return lt===void 0&&(lt=u(l()),G[Q]=lt),lt}function u(W){let K=[],O=[],J=[];for(let Q=0;Q<e;Q++)K[Q]=0,O[Q]=0,J[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:O,attributeDivisors:J,object:W,attributes:{},index:null}}function f(W,K,O,J){let Q=r.attributes,rt=K.attributes,j=0,nt=O.getAttributes();for(let G in nt)if(nt[G].location>=0){let xt=Q[G],Ct=rt[G];if(Ct===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(Ct=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(Ct=W.instanceColor)),xt===void 0||xt.attribute!==Ct||Ct&&xt.data!==Ct.data)return!0;j++}return r.attributesNum!==j||r.index!==J}function _(W,K,O,J){let Q={},rt=K.attributes,j=0,nt=O.getAttributes();for(let G in nt)if(nt[G].location>=0){let xt=rt[G];xt===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(xt=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(xt=W.instanceColor));let Ct={};Ct.attribute=xt,xt&&xt.data&&(Ct.data=xt.data),Q[G]=Ct,j++}r.attributes=Q,r.attributesNum=j,r.index=J}function y(){let W=r.newAttributes;for(let K=0,O=W.length;K<O;K++)W[K]=0}function p(W){m(W,0)}function m(W,K){let O=r.newAttributes,J=r.enabledAttributes,Q=r.attributeDivisors;O[W]=1,J[W]===0&&(i.enableVertexAttribArray(W),J[W]=1),Q[W]!==K&&(i.vertexAttribDivisor(W,K),Q[W]=K)}function b(){let W=r.newAttributes,K=r.enabledAttributes;for(let O=0,J=K.length;O<J;O++)K[O]!==W[O]&&(i.disableVertexAttribArray(O),K[O]=0)}function P(W,K,O,J,Q,rt,j){j===!0?i.vertexAttribIPointer(W,K,O,Q,rt):i.vertexAttribPointer(W,K,O,J,Q,rt)}function M(W,K,O,J){y();let Q=J.attributes,rt=O.getAttributes(),j=K.defaultAttributeValues;for(let nt in rt){let G=rt[nt];if(G.location>=0){let lt=Q[nt];if(lt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(lt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(lt=W.instanceColor)),lt!==void 0){let xt=lt.normalized,Ct=lt.itemSize,Wt=t.get(lt);if(Wt===void 0)continue;let st=Wt.buffer,St=Wt.type,Dt=Wt.bytesPerElement,bt=St===i.INT||St===i.UNSIGNED_INT||lt.gpuType===va;if(lt.isInterleavedBufferAttribute){let E=lt.data,F=E.isInterleavedBuffer===!0?E.stride:E.itemSize,L=lt.offset;if(E.isInstancedInterleavedBuffer||E.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)m(G.location+k,E.meshPerAttribute);W.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let k=0;k<G.locationSize;k++)p(G.location+k);i.bindBuffer(i.ARRAY_BUFFER,st);for(let k=0;k<G.locationSize;k++)P(G.location+k,Ct/G.locationSize,St,xt,F*Dt,(L+Ct/G.locationSize*k)*Dt,bt)}else{if(lt.isInstancedBufferAttribute){for(let E=0;E<G.locationSize;E++)m(G.location+E,lt.meshPerAttribute);W.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let E=0;E<G.locationSize;E++)p(G.location+E);i.bindBuffer(i.ARRAY_BUFFER,st);for(let E=0;E<G.locationSize;E++)P(G.location+E,Ct/G.locationSize,St,xt,Ct*Dt,Ct/G.locationSize*E*Dt,bt)}}else if(j!==void 0){let xt=j[nt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(G.location,xt);break;case 3:i.vertexAttrib3fv(G.location,xt);break;case 4:i.vertexAttrib4fv(G.location,xt);break;default:i.vertexAttrib1fv(G.location,xt)}}}}b()}function I(){V();for(let W in n){let K=n[W];for(let O in K){let J=K[O];for(let Q in J){let rt=J[Q];for(let j in rt)h(rt[j].object),delete rt[j];delete J[Q]}}delete n[W]}}function T(W){if(n[W.id]===void 0)return;let K=n[W.id];for(let O in K){let J=K[O];for(let Q in J){let rt=J[Q];for(let j in rt)h(rt[j].object),delete rt[j];delete J[Q]}}delete n[W.id]}function g(W){for(let K in n){let O=n[K];for(let J in O){let Q=O[J];if(Q[W.id]===void 0)continue;let rt=Q[W.id];for(let j in rt)h(rt[j].object),delete rt[j];delete Q[W.id]}}}function S(W){for(let K in n){let O=n[K],J=W.isInstancedMesh===!0?W.id:0,Q=O[J];if(Q!==void 0){for(let rt in Q){let j=Q[rt];for(let nt in j)h(j[nt].object),delete j[nt];delete Q[rt]}delete O[J],Object.keys(O).length===0&&delete n[K]}}}function V(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function $m(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==gn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==He&&g!==nn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:M,maxSamples:I,samples:T}}function Qm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,P=b*4,M=m.clippingState||null;l.value=M,M=h(_,u,P,f);for(let I=0;I!==P;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let m=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let P=0,M=f;P!==y;++P,M+=4)a.copy(d[P]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Xh=256,jm=3,t0=20,uu=256,du=16,e0=3,n0=new q,i0=new te,ss=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ro(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=n0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(i0));let p=new Qi(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xh,tr(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===ii?this._setSize(t.image.length===0?Xh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ao(t,!1,!1),n=Math.log2(t)-jm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s0(),this._integrationMaterial=r0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/du);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-e0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function s0(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uu}u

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
	`)}function r0(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:du}},`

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
	`)}function a0(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t0}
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
	`)}function o0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===qs||f===Ys)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new ir(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===qs||f===Ys,y=f===Gn||f===ii;if(_||y){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ss(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new ss(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===qs?u.mapping=Gn:f===Ys&&(u.mapping=ii),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function l0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vn("WebGLRenderer: "+n+" extension not supported."),s}}}function c0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,P=p.count>=65535?Es:ws,M=new P(Math.ceil(b/3)*6,1),I=M.array;if(y!==null){let g=y.array;m=y.version;for(let S=0,V=0;S<b;S+=3){let N=g[S+0],W=g[S+1],K=g[S+2];I[V++]=N,I[V++]=W,I[V++]=W,I[V++]=K,I[V++]=K,I[V++]=N}}else{m=p.version;for(let g=0,S=0;g<b;g+=3){let V=g+0,N=g+1,W=g+2;I[S++]=V,I[S++]=N,I[S++]=N,I[S++]=W,I[S++]=W,I[S++]=V}}M.version=m;let T=r.get(_);T&&t.remove(T),r.set(_,M)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function h0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function u0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let V=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;f===!0&&(P=1),_===!0&&(P=2),y===!0&&(P=3);let M=o.attributes.position.count*P,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*I*4*d),g=new Ss(T,M,I,d);g.type=nn,g.needsUpdate=!0;let S=P*4;for(let N=0;N<d;N++){let W=p[N],K=m[N],O=b[N],J=M*I*4*N;for(let Q=0;Q<W.count;Q++){let rt=Q*S;f===!0&&(s.fromBufferAttribute(W,Q),T[J+rt+0]=s.x,T[J+rt+1]=s.y,T[J+rt+2]=s.z,T[J+rt+3]=0),_===!0&&(s.fromBufferAttribute(K,Q),T[J+rt+4]=s.x,T[J+rt+5]=s.y,T[J+rt+6]=s.z,T[J+rt+7]=0),y===!0&&(s.fromBufferAttribute(O,Q),T[J+rt+8]=s.x,T[J+rt+9]=s.y,T[J+rt+10]=s.z,T[J+rt+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new gt(M,I)},n.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function f0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var p0={[cl]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[ul]:"CINEON_TONE_MAPPING",[Xs]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function m0(i,t,e,n,s,r){let a=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,d),f=new Ws(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,b=null,P=[],M=!1,I=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let S=0;S<P.length;S++){let V=P[S];V.setSize&&V.setSize(T,g)}},this.setEffects=function(T){P=T,M=P.length>0&&P[0].isRenderPass===!0;let g=a.width,S=a.height;P.length>0&&o===null&&(o=new Ze(g,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(g,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&P.some(N=>N.needsDepthTexture===!0);V!==(a.depthTexture!==null)&&(V===!0&&c===null&&(c=new kn(g,S),r===!0&&(c.format=Rn,c.type=vi)),a.dispose(),a.depthTexture=V?c:null,a.resolveDepthBuffer=V,a.storeMultisampledDepthBuffer=V);for(let N=0;N<P.length;N++){let W=P[N];W.setSize&&W.setSize(g,S),V&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(T,g){if(p||T.toneMapping===An&&P.length===0)return!1;if(b=g,g!==null){let S=g.width,V=g.height;(a.width!==S||a.height!==V)&&this.setSize(S,V)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=An,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,p=!0;let g=performance.now(),S=(g-I)/1e3;I=g;let V=a,N=o;for(let W=0;W<P.length;W++){let K=P[W];K.enabled!==!1&&(K.render(T,N,V,S),K.needsSwap!==!1&&(V=N,N=N===o?l:o))}if(_!==T.outputColorSpace||y!==T.toneMapping){_=T.outputColorSpace,y=T.toneMapping,d.defines={},oe.getTransfer(_)===he&&(d.defines.SRGB_TRANSFER="");let W=p0[y];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(b),T.render(u,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var fu=new Oe,pu=new kn(1,1),mu=new Rs(1),gu=new Ss,_u=new Yr,xu=new As,qh=[],Yh=[],Zh=new Float32Array(16),Jh=new Float32Array(9),$h=new Float32Array(4);function as(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;$h.set(n),i.uniformMatrix2fv(this.addr,!1,$h),we(e,n)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),we(e,n)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),we(e,n)}}function b0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function co(i){return i.version===0&&(i.compareFunction=El,i.needsUpdate=!0),i}function I0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=co(pu):r=fu,e.setTexture2D(t||r,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_u,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=co(mu):r=xu,e.setTextureCube(t||r,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function U0(i){switch(i){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return y0;case 35674:return v0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return T0;case 35668:case 35672:return w0;case 35669:case 35673:return E0;case 5125:return A0;case 36294:return R0;case 36295:return C0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}function F0(i,t){i.uniform1fv(this.addr,t)}function O0(i,t){let e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){let e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){let e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function k0(i,t){let e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V0(i,t){let e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G0(i,t){let e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H0(i,t){i.uniform1iv(this.addr,t)}function W0(i,t){i.uniform2iv(this.addr,t)}function X0(i,t){i.uniform3iv(this.addr,t)}function q0(i,t){i.uniform4iv(this.addr,t)}function Y0(i,t){i.uniform1uiv(this.addr,t)}function Z0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function $0(i,t){i.uniform4uiv(this.addr,t)}function K0(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=co(pu):a=fu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Q0(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_u,r[a])}function j0(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=co(mu):a=xu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return tg}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function Kh(i,t){i.seq.push(t),i.map[t.id]=t}function ng(i,t,e){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),a=Gl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kh(e,c===void 0?new Xl(o,i,t):new ql(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yl(o),Kh(e,d)),e=d}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ng(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ig=37297,sg=0;function rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jh=new Yt;function ag(i){oe._getMatrix(jh,oe.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case vs:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rg(i.getShaderSource(t),o)}else return r}function og(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lg={[cl]:"Linear",[hl]:"Reinhard",[ul]:"Cineon",[Xs]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function cg(i,t){let e=lg[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new q;function hg(){oe.getLuminanceCoefficients(so);let i=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(pg,mg)}function mg(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(gg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var xg={[gi]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function yg(i){return xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vg={[ii]:"ENVMAP_MODE_REFRACTION"};function Mg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sg={[ll]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sg[i.combine]||"ENVMAP_BLENDING_NONE"}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mg(e),d=bg(e),u=ug(e),f=dg(r),_=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(y=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?ie.tonemapping_pars_fragment:"",e.toneMapping!==An?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,og("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=Zl(a),a=eu(a,e),a=nu(a,e),o=Zl(o),o=eu(o,e),o=nu(o,e),a=iu(a),o=iu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+y+a,P=m+p+o,M=Qh(s,s.VERTEX_SHADER,b),I=Qh(s,s.FRAGMENT_SHADER,P);s.attachShader(_,M),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(N){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",K=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(I)||"",J=W.trim(),Q=K.trim(),rt=O.trim(),j=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,I);else{let G=tu(s,M,"vertex"),lt=tu(s,I,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+J+`
`+G+`
`+lt)}else J!==""?Jt("WebGLProgram: Program Info Log:",J):(Q===""||rt==="")&&(nt=!1);nt&&(N.diagnostics={runnable:j,programLog:J,vertexShader:{log:Q,prefix:y},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(M),s.deleteShader(I),g=new is(s,_),S=fg(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(_,ig)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=I,this}var wg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Eg(i){return i===si||i===Qs||i===js}function Ag(i,t,e,n,s,r){let a=new bs,o=new Jl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,V,N,W,K){let O=N.fog,J=W.geometry,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,rt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||Q,rt),nt=u[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Jt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let lt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xt=lt!==void 0?lt.length:0,Ct=0;J.morphAttributes.position!==void 0&&(Ct=1),J.morphAttributes.normal!==void 0&&(Ct=2),J.morphAttributes.color!==void 0&&(Ct=3);let Wt,st,St,Dt;if(nt){let Ut=Pn[nt];Wt=Ut.vertexShader,st=Ut.fragmentShader}else{Wt=g.vertexShader,st=g.fragmentShader;let Ut=o.getVertexShaderStage(g),ne=o.getFragmentShaderStage(g);o.update(g,Ut,ne),St=Ut.id,Dt=ne.id}let bt=i.getRenderTarget(),E=i.state.buffers.depth.getReversed(),F=W.isInstancedMesh===!0,L=W.isBatchedMesh===!0,k=!!g.map,ut=!!g.matcap,ct=!!j,D=ct&&j.isPMREMTexture===!0,z=!!g.aoMap,B=!!g.lightMap,X=!!g.bumpMap&&g.wireframe===!1,Z=!!g.normalMap,at=!!g.displacementMap,dt=!!g.emissiveMap,A=!!g.metalnessMap,C=!!g.roughnessMap,Y=g.anisotropy>0,w=g.clearcoat>0,mt=g.diffuseRoughness>0,At=g.dispersion>0,Bt=g.retroreflectivity>0,_t=g.iridescence>0,jt=g.sheen>0,zt=g.transmission>0,Vt=Y&&!!g.anisotropyMap,R=w&&!!g.clearcoatMap,x=w&&!!g.clearcoatNormalMap,$=w&&!!g.clearcoatRoughnessMap,yt=mt&&!!g.diffuseRoughnessMap,pt=_t&&!!g.iridescenceMap,Et=_t&&!!g.iridescenceThicknessMap,Rt=jt&&!!g.sheenColorMap,ht=jt&&!!g.sheenRoughnessMap,ft=!!g.specularMap,Tt=!!g.specularColorMap,kt=!!g.specularIntensityMap,U=zt&&!!g.transmissionMap,ot=zt&&!!g.thicknessMap,vt=!!g.gradientMap,wt=!!g.alphaMap,Lt=g.alphaTest>0,Nt=!!g.alphaHash,Kt=!!g.extensions,Mt=An;g.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ee=D?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,qt={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:Wt,fragmentShader:st,defines:g.defines,customVertexShaderID:St,customFragmentShaderID:Dt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:L,batchingColor:L&&W._colorsTexture!==null,instancing:F,instancingColor:F&&W.instanceColor!==null,instancingMorph:F&&W.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:k,matcap:ut,envMap:ct,envMapMode:ct&&j.mapping,envMapPMREM:D,envMapMaxLod:D?ee.length-1:null,envMapSize:D?ee[0].width:null,aoMap:z,lightMap:B,bumpMap:X,normalMap:Z,displacementMap:at,emissiveMap:dt,normalMapObjectSpace:Z&&g.normalMapType===vh,normalMapTangentSpace:Z&&g.normalMapType===no,packedNormalMap:Z&&g.normalMapType===no&&Eg(g.normalMap.format),metalnessMap:A,roughnessMap:C,anisotropy:Y,anisotropyMap:Vt,clearcoat:w,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:$,diffuseRoughness:mt,diffuseRoughnessMap:yt,dispersion:At,retroreflection:Bt,iridescence:_t,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:jt,sheenColorMap:Rt,sheenRoughnessMap:ht,specularMap:ft,specularColorMap:Tt,specularIntensityMap:kt,transmission:zt,transmissionMap:U,thicknessMap:ot,gradientMap:vt,opaque:g.transparent===!1&&g.blending===es&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Nt,combine:g.combine,mapUv:k&&f(g.map.channel),aoMapUv:z&&f(g.aoMap.channel),lightMapUv:B&&f(g.lightMap.channel),bumpMapUv:X&&f(g.bumpMap.channel),normalMapUv:Z&&f(g.normalMap.channel),displacementMapUv:at&&f(g.displacementMap.channel),emissiveMapUv:dt&&f(g.emissiveMap.channel),metalnessMapUv:A&&f(g.metalnessMap.channel),roughnessMapUv:C&&f(g.roughnessMap.channel),anisotropyMapUv:Vt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&f(g.sheenRoughnessMap.channel),specularMapUv:ft&&f(g.specularMap.channel),specularColorMapUv:Tt&&f(g.specularColorMap.channel),specularIntensityMapUv:kt&&f(g.specularIntensityMap.channel),transmissionMapUv:U&&f(g.transmissionMap.channel),thicknessMapUv:ot&&f(g.thicknessMap.channel),alphaMapUv:wt&&f(g.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Z||Y),vertexNormals:!!J.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!J.attributes.uv&&(k||wt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||J.attributes.normal===void 0&&Z===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:E,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:k&&g.map.isVideoTexture===!0&&oe.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&oe.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ke,flipSided:g.side===ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||L)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let V in g.defines)S.push(V),S.push(g.defines[V]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let S=u[g.type],V;if(S){let N=Pn[S];V=zh.clone(N.uniforms)}else V=g.uniforms;return V}function P(g,S){let V=h.get(S);return V!==void 0?++V.usedTimes:(V=new Tg(i,S,g,s),c.push(V),h.set(S,V)),V}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function I(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:P,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:T}}function Rg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,p,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=p,b.group=m),t++,b}function l(u,f,_,y,p,m,b){b.reversedDepth===!0&&(p=-p);let P=o(u,f,_,y,p,m);_.transmission>0?n.push(P):_.transparent===!0?s.push(P):e.push(P)}function c(u,f,_,y,p,m){let b=o(u,f,_,y,p,m);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||Cg),n.length>1&&n.sort(f||ru),s.length>1&&s.sort(f||ru)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new au,i.set(n,[a])):s>=r.length?(a=new au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new te};break;case"SpotLight":e={position:new q,direction:new q,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dg=0;function Ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ug(i){let t=new Ig,e=Lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new _e,a=new _e;function o(c){let h=0,d=0,u=0,f=0,_=0,y=0,p=0,m=0,b=0,P=0,M=0,I=0,T=0,g=0,S=0,V=0;c.sort(Ng);for(let W=0,K=c.length;W<K;W++){let O=c[W],J=O.color,Q=O.intensity,rt=O.distance,j=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===si?j=O.shadow.map.texture:j=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=J.r*Q,d+=J.g*Q,u+=J.b*Q;else if(O.isSunLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,lt=e.get(O);lt.shadowIntensity=G.intensity,lt.shadowBias=G.bias,lt.shadowNormalBias=G.normalBias,lt.shadowRadius=G.radius,lt.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[_]=lt,n.sunShadowMap[_]=j;let xt=G.getViewportCount();for(let Ct=0;Ct<xt;Ct++)n.sunShadowMatrix[y+Ct]=G.getMatrix(Ct),n.sunShadowCascade[y+Ct]=G._cascadeData[Ct];y+=xt,_++}n.sun[f]=nt,f++}else if(O.isDirectionalLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,lt=e.get(O);lt.shadowIntensity=G.intensity,lt.shadowBias=G.bias,lt.shadowNormalBias=G.normalBias,lt.shadowRadius=G.radius,lt.shadowMapSize=G.mapSize,n.directionalShadow[p]=lt,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=O.shadow.matrix,I++}n.directional[p]=nt,p++}else if(O.isSpotLight){let nt=t.get(O);nt.position.setFromMatrixPosition(O.matrixWorld),nt.color.copy(J).multiplyScalar(Q),nt.distance=rt,nt.coneCos=Math.cos(O.angle),nt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),nt.decay=O.decay,n.spot[b]=nt;let G=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,G.updateMatrices(O),O.castShadow&&V++),n.spotLightMatrix[b]=G.matrix,O.castShadow){let lt=e.get(O);lt.shadowIntensity=G.intensity,lt.shadowBias=G.bias,lt.shadowNormalBias=G.normalBias,lt.shadowRadius=G.radius,lt.shadowMapSize=G.mapSize,n.spotShadow[b]=lt,n.spotShadowMap[b]=j,g++}b++}else if(O.isRectAreaLight){let nt=t.get(O);nt.color.copy(J).multiplyScalar(Q),nt.halfWidth.set(O.width*.5,0,0),nt.halfHeight.set(0,O.height*.5,0),n.rectArea[P]=nt,P++}else if(O.isPointLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),nt.distance=O.distance,nt.decay=O.decay,O.castShadow){let G=O.shadow,lt=e.get(O);lt.shadowIntensity=G.intensity,lt.shadowBias=G.bias,lt.shadowNormalBias=G.normalBias,lt.shadowRadius=G.radius,lt.shadowMapSize=G.mapSize,lt.shadowCameraNear=G.camera.near,lt.shadowCameraFar=G.camera.far,n.pointShadow[m]=lt,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=O.shadow.matrix,T++}n.point[m]=nt,m++}else if(O.isHemisphereLight){let nt=t.get(O);nt.skyColor.copy(O.color).multiplyScalar(Q),nt.groundColor.copy(O.groundColor).multiplyScalar(Q),n.hemi[M]=nt,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==b||N.rectAreaLength!==P||N.hemiLength!==M||N.numSunShadows!==_||N.numDirectionalShadows!==I||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=P,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-V,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=V,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=b,N.rectAreaLength=P,N.hemiLength=M,N.numSunShadows=_,N.numDirectionalShadows=I,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=S,n.version=Dg++)}function l(c,h){let d=0,u=0,f=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let M=c[b];if(M.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(M.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let I=n.rectArea[y];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function ou(i){let t=new Ug(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ou(i),t.set(s,[o])):r>=a.length?(o=new ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`,zg=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],kg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],lu=new _e,er=new q,Hl=new q;function Vg(i,t,e){let n=new $n,s=new gt,r=new gt,a=new pe,o=new sa,l=new ra,c={},h=e.maxTextureSize,d={[ni]:ze,[ze]:ni,[ke]:ke},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Be;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gi;let m=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Kc&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gi);let V=i.getRenderTarget(),N=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),K=i.state;K.setBlending(_i),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let O=m!==this.type;O&&g.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(Q=>Q.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,Q=T.length;J<Q;J++){let rt=T[J],j=rt.shadow;if(j===void 0){Jt("WebGLShadowMap:",rt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let nt=j.getFrameExtents();s.multiply(nt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,j.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=G,j.map===null||O===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ts){if(rt.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Ze(s.x,s.y,{format:si,type:mn,minFilter:Re,magFilter:Re,generateMipmaps:!1}),j.map.texture.name=rt.name+".shadowMap",j.map.depthTexture=new kn(s.x,s.y,nn),j.map.depthTexture.name=rt.name+".shadowMapDepth",j.map.depthTexture.format=Sn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye}else rt.isPointLight?(j.map=new ir(s.x),j.map.depthTexture=new Rs(s.x,pn)):(j.map=new Ze(s.x,s.y),j.map.depthTexture=new kn(s.x,s.y,pn)),j.map.depthTexture.name=rt.name+".shadowMap",j.map.depthTexture.format=Sn,this.type===gi?(j.map.depthTexture.compareFunction=G?wl:Tl,j.map.depthTexture.minFilter=Re,j.map.depthTexture.magFilter=Re):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let lt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();rt.isPointLight!==!0&&j.updateMatrices(rt,S);let xt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:S.layers;for(let Ct=0;Ct<lt;Ct++){let Wt=j.getCamera(Ct);if(rt.isPointLight){let st=j.camera,St=j.matrix,Dt=rt.distance||st.far;Dt!==st.far&&(st.far=Dt,st.updateProjectionMatrix()),er.setFromMatrixPosition(rt.matrixWorld),st.position.copy(er),Hl.copy(st.position),Hl.add(zg[Ct]),st.up.copy(kg[Ct]),st.lookAt(Hl),st.updateMatrixWorld(),St.makeTranslation(-er.x,-er.y,-er.z),lu.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),j._frustum.setFromProjectionMatrix(lu,st.coordinateSystem,st.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(j.map),i.clear());let st=j.getViewport(Ct);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),K.viewport(a)}n=j.getFrustum(Ct),M(g,S,Wt,rt,xt,this.type)}j.isPointLightShadow!==!0&&this.type===ts&&b(j,S),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(V,N,W)};function b(T,g){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ze(s.x,s.y,{format:si,type:mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,S,f,y,null)}function P(T,g,S,V){let N=null,W=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)N=W;else if(N=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let K=N.uuid,O=g.uuid,J=c[K];J===void 0&&(J={},c[K]=J);let Q=J[O];Q===void 0&&(Q=N.clone(),J[O]=Q,g.addEventListener("dispose",I)),N=Q}if(N.visible=g.visible,N.wireframe=g.wireframe,V===ts?N.side=g.shadowSide!==null?g.shadowSide:g.side:N.side=g.shadowSide!==null?g.shadowSide:d[g.side],N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let K=i.properties.get(N);K.light=S}return N}function M(T,g,S,V,N,W){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&W===ts)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let J=t.update(T),Q=T.material;if(Array.isArray(Q)){let rt=J.groups;for(let j=0,nt=rt.length;j<nt;j++){let G=rt[j],lt=Q[G.materialIndex];if(lt&&lt.visible){let xt=P(T,lt,V,W);T.onBeforeShadow(i,T,g,S,J,xt,G),i.renderBufferDirect(S,null,J,xt,T,G),T.onAfterShadow(i,T,g,S,J,xt,G)}}}else if(Q.visible){let rt=P(T,Q,V,W);T.onBeforeShadow(i,T,g,S,J,rt,null),i.renderBufferDirect(S,null,J,rt,T,null),T.onAfterShadow(i,T,g,S,J,rt,null)}}let O=T.children;for(let J=0,Q=O.length;J<Q;J++)M(O[J],g,S,V,N,W)}function I(T){T.target.removeEventListener("dispose",I);for(let S in c){let V=c[S],N=T.target.uuid;N in V&&(V[N].dispose(),delete V[N])}}}function Gg(i,t){function e(){let U=!1,ot=new pe,vt=null,wt=new pe(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!U&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Nt,Kt,Mt,ee){ee===!0&&(Lt*=Mt,Nt*=Mt,Kt*=Mt),ot.set(Lt,Nt,Kt,Mt),wt.equals(ot)===!1&&(i.clearColor(Lt,Nt,Kt,Mt),wt.copy(ot))},reset:function(){U=!1,vt=null,wt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,vt=null,wt=null,Lt=null;return{setReversed:function(Nt){if(ot!==Nt){let Kt=t.get("EXT_clip_control");Nt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ot=Nt;let Mt=Lt;Lt=null,this.setClear(Mt)}},getReversed:function(){return ot},setTest:function(Nt){Nt?E(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!U&&(i.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(ot&&(Nt=Ih[Nt]),wt!==Nt){switch(Nt){case Or:i.depthFunc(i.NEVER);break;case Br:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,ot&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){U=!1,vt=null,wt=null,Lt=null,ot=!1}}}function s(){let U=!1,ot=null,vt=null,wt=null,Lt=null,Nt=null,Kt=null,Mt=null,ee=null;return{setTest:function(qt){U||(qt?E(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(qt){ot!==qt&&!U&&(i.stencilMask(qt),ot=qt)},setFunc:function(qt,Ut,ne){(vt!==qt||wt!==Ut||Lt!==ne)&&(i.stencilFunc(qt,Ut,ne),vt=qt,wt=Ut,Lt=ne)},setOp:function(qt,Ut,ne){(Nt!==qt||Kt!==Ut||Mt!==ne)&&(i.stencilOp(qt,Ut,ne),Nt=qt,Kt=Ut,Mt=ne)},setLocked:function(qt){U=qt},setClear:function(qt){ee!==qt&&(i.clearStencil(qt),ee=qt)},reset:function(){U=!1,ot=null,vt=null,wt=null,Lt=null,Nt=null,Kt=null,Mt=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,p=!1,m=null,b=null,P=null,M=null,I=null,T=null,g=null,S=new te(0,0,0),V=0,N=!1,W=null,K=null,O=null,J=null,Q=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,nt=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=nt>=1):G.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=nt>=2);let lt=null,xt={},Ct=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),st=new pe().fromArray(Ct),St=new pe().fromArray(Wt);function Dt(U,ot,vt,wt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(U,Nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<vt;Kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(ot+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let bt={};bt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),E(i.DEPTH_TEST),a.setFunc(Oi),Z(!1),at(nl),E(i.CULL_FACE),B(_i);function E(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function F(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function L(U,ot){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ot&&u[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),u[i.DRAW_FRAMEBUFFER]=ot,u[i.READ_FRAMEBUFFER]=ot,!0):u[U]===ot?!1:(i.bindFramebuffer(U,ot),u[U]=ot,!0)}function k(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ut(U,ot){let vt=_,wt=!1;if(U){vt=f.get(ot),vt===void 0&&(vt=[],f.set(ot,vt));let Lt=U.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Kt=Lt.length;Nt<Kt;Nt++)vt[Nt]=i.COLOR_ATTACHMENT0+Nt;vt.length=Lt.length,wt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(vt)}function ct(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let D={[xi]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};D[eh]=i.MIN,D[nh]=i.MAX;let z={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,ot,vt,wt,Lt,Nt,Kt,Mt,ee,qt){if(U===_i){p===!0&&(F(i.BLEND),p=!1);return}if(p===!1&&(E(i.BLEND),p=!0),U!==Qc){if(U!==m||qt!==N){if((b!==xi||I!==xi)&&(i.blendEquation(i.FUNC_ADD),b=xi,I=xi),qt)switch(U){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",U);break}else switch(U){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",U);break}P=null,M=null,T=null,g=null,S.set(0,0,0),V=0,m=U,N=qt}return}Lt=Lt||ot,Nt=Nt||vt,Kt=Kt||wt,(ot!==b||Lt!==I)&&(i.blendEquationSeparate(D[ot],D[Lt]),b=ot,I=Lt),(vt!==P||wt!==M||Nt!==T||Kt!==g)&&(i.blendFuncSeparate(z[vt],z[wt],z[Nt],z[Kt]),P=vt,M=wt,T=Nt,g=Kt),(Mt.equals(S)===!1||ee!==V)&&(i.blendColor(Mt.r,Mt.g,Mt.b,ee),S.copy(Mt),V=ee),m=U,N=!1}function X(U,ot){U.side===ke?F(i.CULL_FACE):E(i.CULL_FACE);let vt=U.side===ze;ot&&(vt=!vt),Z(vt),U.blending===es&&U.transparent===!1?B(_i):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let wt=U.stencilWrite;o.setTest(wt),wt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),A(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?E(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(U){W!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),W=U)}function at(U){U!==Jc?(E(i.CULL_FACE),U!==K&&(U===nl?i.cullFace(i.BACK):U===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),K=U}function dt(U){U!==O&&(j&&i.lineWidth(U),O=U)}function A(U,ot,vt){U?(E(i.POLYGON_OFFSET_FILL),(J!==ot||Q!==vt)&&(J=ot,Q=vt,a.getReversed()&&(ot=-ot,vt=-vt),i.polygonOffset(ot,vt))):F(i.POLYGON_OFFSET_FILL)}function C(U){U?E(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function Y(U){U===void 0&&(U=i.TEXTURE0+rt-1),lt!==U&&(i.activeTexture(U),lt=U)}function w(U,ot,vt){vt===void 0&&(lt===null?vt=i.TEXTURE0+rt-1:vt=lt);let wt=xt[vt];wt===void 0&&(wt={type:void 0,texture:void 0},xt[vt]=wt),(wt.type!==U||wt.texture!==ot)&&(lt!==vt&&(i.activeTexture(vt),lt=vt),i.bindTexture(U,ot||bt[U]),wt.type=U,wt.texture=ot)}function mt(){let U=xt[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function _t(){try{i.texSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function jt(){try{i.texSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function x(){try{i.texStorage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function $(){try{i.texImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function yt(){try{i.texImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function pt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Et(U,ot){d[U]!==ot&&(i.pixelStorei(U,ot),d[U]=ot)}function Rt(U){st.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function ht(U){St.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),St.copy(U))}function ft(U,ot){let vt=c.get(ot);vt===void 0&&(vt=new WeakMap,c.set(ot,vt));let wt=vt.get(U);wt===void 0&&(wt=i.getUniformBlockIndex(ot,U.name),i.uniformBlockBinding(ot,wt,wt),vt.set(U,wt))}function Tt(U,ot,vt){let Lt=c.get(ot).get(U);l[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),l[Lt]=vt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,xt={},u={},l={},f=new WeakMap,_=[],y=null,p=!1,m=null,b=null,P=null,M=null,I=null,T=null,g=null,S=new te(0,0,0),V=0,N=!1,W=null,K=null,O=null,J=null,Q=null,st.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:E,disable:F,bindFramebuffer:L,getBoundFramebuffer:k,drawBuffers:ut,useProgram:ct,setBlending:B,setMaterial:X,setFlipSided:Z,setCullFace:at,setLineWidth:dt,setPolygonOffset:A,setScissorTest:C,activeTexture:Y,bindTexture:w,unbindTexture:mt,compressedTexImage2D:At,compressedTexImage3D:Bt,texImage2D:$,texImage3D:yt,pixelStorei:Et,getParameter:pt,updateUBOMapping:ft,uniformBlockBinding:Tt,texStorage2D:R,texStorage3D:x,texSubImage2D:_t,texSubImage3D:jt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Vt,scissor:Rt,viewport:ht,reset:kt}}function Hg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,x){return p?new OffscreenCanvas(R,x):Ms("canvas")}function b(R,x,$){let yt=1,pt=Vt(R);if((pt.width>$||pt.height>$)&&(yt=$/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Et=Math.floor(yt*pt.width),Rt=Math.floor(yt*pt.height);u===void 0&&(u=m(Et,Rt));let ht=x?m(Et,Rt):u;return ht.width=Et,ht.height=Rt,ht.getContext("2d").drawImage(R,0,0,Et,Rt),Jt("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Et+"x"+Rt+")."),ht}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function P(R){return R.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,x,$,yt,pt,Et=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Rt;yt&&(Rt=t.get("EXT_texture_norm16"),Rt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=x;if(x===i.RED&&($===i.FLOAT&&(ht=i.R32F),$===i.HALF_FLOAT&&(ht=i.R16F),$===i.UNSIGNED_BYTE&&(ht=i.R8),$===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.R16_EXT),$===i.SHORT&&Rt&&(ht=Rt.R16_SNORM_EXT)),x===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.R8UI),$===i.UNSIGNED_SHORT&&(ht=i.R16UI),$===i.UNSIGNED_INT&&(ht=i.R32UI),$===i.BYTE&&(ht=i.R8I),$===i.SHORT&&(ht=i.R16I),$===i.INT&&(ht=i.R32I)),x===i.RG&&($===i.FLOAT&&(ht=i.RG32F),$===i.HALF_FLOAT&&(ht=i.RG16F),$===i.UNSIGNED_BYTE&&(ht=i.RG8),$===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RG16_EXT),$===i.SHORT&&Rt&&(ht=Rt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RG8UI),$===i.UNSIGNED_SHORT&&(ht=i.RG16UI),$===i.UNSIGNED_INT&&(ht=i.RG32UI),$===i.BYTE&&(ht=i.RG8I),$===i.SHORT&&(ht=i.RG16I),$===i.INT&&(ht=i.RG32I)),x===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),$===i.UNSIGNED_INT&&(ht=i.RGB32UI),$===i.BYTE&&(ht=i.RGB8I),$===i.SHORT&&(ht=i.RGB16I),$===i.INT&&(ht=i.RGB32I)),x===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),$===i.UNSIGNED_INT&&(ht=i.RGBA32UI),$===i.BYTE&&(ht=i.RGBA8I),$===i.SHORT&&(ht=i.RGBA16I),$===i.INT&&(ht=i.RGBA32I)),x===i.RGB&&($===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGB16_EXT),$===i.SHORT&&Rt&&(ht=Rt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),x===i.RGBA){let ft=Et?vs:oe.getTransfer(pt);$===i.FLOAT&&(ht=i.RGBA32F),$===i.HALF_FLOAT&&(ht=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ht=ft===he?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGBA16_EXT),$===i.SHORT&&Rt&&(ht=Rt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(R,x){let $;return R?x===null||x===pn||x===vi?$=i.DEPTH24_STENCIL8:x===nn?$=i.DEPTH32F_STENCIL8:x===ns&&($=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===vi?$=i.DEPTH_COMPONENT24:x===nn?$=i.DEPTH_COMPONENT32F:x===ns&&($=i.DEPTH_COMPONENT16),$}function S(R,x){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==ye&&R.minFilter!==Re?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function V(R){let x=new WeakRef(R);n.get(R).__ref=x,_.add(x),y.register(R,x,x)}function N(R){let x=n.get(R).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function W(R){O(R.target)}function K(R){J(R.target)}function O(R){R.removeEventListener("dispose",W),N(R),rt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function J(R){R.removeEventListener("dispose",K),N(R),nt(R)}function Q(){for(let R of _){let x=R.deref();x!==void 0&&(x.isRenderTarget===!0?J(x):O(x))}_.clear(),d.clear()}function rt(R){let x=n.get(R);if(x.__webglInit===void 0)return;let $=R.source,yt=f.get($);if(yt){let pt=yt[x.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&j(R),Object.keys(yt).length===0&&f.delete($)}n.remove(R)}function j(R){let x=n.get(R);i.deleteTexture(x.__webglTexture);let $=R.source,yt=f.get($);delete yt[x.__cacheKey],a.memory.textures--}function nt(R){let x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&O($),R.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(x.__webglFramebuffer[pt]))for(let Et=0;Et<x.__webglFramebuffer[pt].length;Et++)i.deleteFramebuffer(x.__webglFramebuffer[pt][Et]);else i.deleteFramebuffer(x.__webglFramebuffer[pt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[pt])}else{if(Array.isArray(x.__webglFramebuffer))for(let pt=0;pt<x.__webglFramebuffer.length;pt++)i.deleteFramebuffer(x.__webglFramebuffer[pt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let pt=0;pt<x.__webglColorRenderbuffer.length;pt++)x.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[pt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let yt=R.textures;for(let pt=0,Et=yt.length;pt<Et;pt++){let Rt=n.get(yt[pt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(yt[pt])}n.remove(R)}let G=0;function lt(){G=0}function xt(){return G}function Ct(R){G=R}function Wt(){let R=G;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function st(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function St(R,x){let $=n.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let yt=R.image;if(yt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{B($,R,x);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+x)}function Dt(R,x){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){B($,R,x);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+x)}function bt(R,x){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){B($,R,x);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+x)}function E(R,x){let $=n.get(R);if(R.version>0&&$.__version!==R.version){X($,R,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+x)}let F={[Bi]:i.REPEAT,[tn]:i.CLAMP_TO_EDGE,[zi]:i.MIRRORED_REPEAT},L={[ye]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[xh]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},k={[Sh]:i.NEVER,[El]:i.ALWAYS,[bh]:i.LESS,[Tl]:i.LEQUAL,[Th]:i.EQUAL,[wl]:i.GEQUAL,[wh]:i.GREATER,[Eh]:i.NOTEQUAL};function ut(R,x){let $=x.magFilter,yt=x.minFilter;if(x.type===nn&&x.format!==Sn&&x.format!==Rn&&t.has("OES_texture_float_linear")===!1&&(($!==ye||yt!==ye&&yt!==ya)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=ye,yt=yt!==ye&&yt!==Re&&x.mipmaps.length>0?ya:ye),i.texParameteri(R,i.TEXTURE_WRAP_S,F[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,F[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,F[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,L[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,L[yt]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,k[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==gl&&x.minFilter!==yi||x.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ct(R,x){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",W),V(x));let yt=x.source,pt=f.get(yt);pt===void 0&&(pt={},f.set(yt,pt));let Et=st(x);if(Et!==R.__cacheKey){pt[Et]===void 0&&(pt[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),pt[Et].usedTimes++;let Rt=pt[R.__cacheKey];Rt!==void 0&&(pt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&j(x)),R.__cacheKey=Et,R.__webglTexture=pt[Et].texture}return $}function D(R,x,$){return Math.floor(Math.floor(R/$)/x)}function z(R,x,$,yt){let Et=R.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,$,yt,x.data);else{Et.sort((kt,U)=>kt.start-U.start);let Rt=0;for(let kt=1;kt<Et.length;kt++){let U=Et[Rt],ot=Et[kt],vt=U.start+U.count,wt=D(ot.start,x.width,4),Lt=D(U.start,x.width,4);ot.start<=vt+1&&wt===Lt&&D(ot.start+ot.count-1,x.width,4)===wt?U.count=Math.max(U.count,ot.start+ot.count-U.start):(++Rt,Et[Rt]=ot)}Et.length=Rt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let kt=0,U=Et.length;kt<U;kt++){let ot=Et[kt],vt=Math.floor(ot.start/4),wt=Math.ceil(ot.count/4),Lt=vt%x.width,Nt=Math.floor(vt/x.width),Kt=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,Kt,Mt,$,yt,x.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function B(R,x,$){let yt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=ct(R,x),Et=x.source;e.bindTexture(yt,R.__webglTexture,i.TEXTURE0+$);let Rt=n.get(Et);if(Et.version!==Rt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Mt=oe.getPrimaries(oe.workingColorSpace),ee=x.colorSpace===Hn?null:oe.getPrimaries(x.colorSpace),qt=x.colorSpace===Hn||Mt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ft=b(x.image,!1,s.maxTextureSize);ft=zt(x,ft);let Tt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type),U=T(x.internalFormat,Tt,kt,x.normalized,x.colorSpace,x.isVideoTexture);ut(yt,x);let ot,vt=x.mipmaps,wt=x.isVideoTexture!==!0,Lt=Rt.__version===void 0||pt===!0,Nt=Et.dataReady,Kt=S(x,ft);if(x.isDepthTexture)U=g(x.format===Rn,x.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,U,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,U,ft.width,ft.height,0,Tt,kt,null));else if(x.isDataTexture)if(vt.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,vt[0].width,vt[0].height);for(let Mt=0,ee=vt.length;Mt<ee;Mt++)ot=vt[Mt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Tt,kt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,U,ot.width,ot.height,0,Tt,kt,ot.data);x.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,ft.width,ft.height),Nt&&z(x,ft,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,U,ft.width,ft.height,0,Tt,kt,ft.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,U,vt[0].width,vt[0].height,ft.depth);for(let Mt=0,ee=vt.length;Mt<ee;Mt++)if(ot=vt[Mt],x.format!==gn)if(Tt!==null)if(wt){if(Nt)if(x.layerUpdates.size>0){let qt=Fl(ot.width,ot.height,x.format,x.type);for(let Ut of x.layerUpdates){let ne=ot.data.subarray(Ut*qt/ot.data.BYTES_PER_ELEMENT,(Ut+1)*qt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Ut,ot.width,ot.height,1,Tt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ft.depth,Tt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,U,ot.width,ot.height,ft.depth,0,ot.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,ft.depth,Tt,kt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,U,ot.width,ot.height,ft.depth,0,Tt,kt,ot.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Kt,U,vt[0].width,vt[0].height);for(let Mt=0,ee=vt.length;Mt<ee;Mt++)ot=vt[Mt],x.format!==gn?Tt!==null?wt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Tt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,U,ot.width,ot.height,0,ot.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Tt,kt,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,U,ot.width,ot.height,0,Tt,kt,ot.data)}else if(x.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,U,ft.width,ft.height,ft.depth),Nt)if(x.layerUpdates.size>0){let Mt=Fl(ft.width,ft.height,x.format,x.type);for(let ee of x.layerUpdates){let qt=ft.data.subarray(ee*Mt/ft.data.BYTES_PER_ELEMENT,(ee+1)*Mt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ft.width,ft.height,1,Tt,kt,qt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,kt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ft.width,ft.height,ft.depth,0,Tt,kt,ft.data);else if(x.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Kt,U,ft.width,ft.height,ft.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,kt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,U,ft.width,ft.height,ft.depth,0,Tt,kt,ft.data);else if(x.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,Kt,U,ft.width,ft.height);else{let Mt=ft.width,ee=ft.height;for(let qt=0;qt<Kt;qt++)e.texImage2D(i.TEXTURE_2D,qt,U,Mt,ee,0,Tt,kt,null),Mt>>=1,ee>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Mt){Mt.appendChild(ft),d.add(x),Mt.onpaint=ne=>{let Me=ne.changedElements;for(let rn of d)Me.includes(rn.image)&&(rn.needsUpdate=!0)},Mt.requestPaint();return}let ee;try{ee=Mt.getElementImageDefaultSize(ft)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;Mt.requestPaint();return}let qt=Math.ceil(ee.width),Ut=Math.ceil(ee.height);if(qt===0||Ut===0)return;(Lt||R.__width!==qt||R.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=qt,R.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:qt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(wt&&Lt){let Mt=Vt(vt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,U,Mt.width,Mt.height)}for(let Mt=0,ee=vt.length;Mt<ee;Mt++)ot=vt[Mt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt,kt,ot):e.texImage2D(i.TEXTURE_2D,Mt,U,Tt,kt,ot);x.generateMipmaps=!1}else if(wt){if(Lt){let Mt=Vt(ft);e.texStorage2D(i.TEXTURE_2D,Kt,U,Mt.width,Mt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,ft)}else e.texImage2D(i.TEXTURE_2D,0,U,Tt,kt,ft);P(x)&&x.mipmapsAutoUpdate===!0&&M(yt),Rt.__version=Et.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function X(R,x,$){if(x.image.length!==6)return;let yt=ct(R,x),pt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Et=n.get(pt);if(pt.version!==Et.__version||yt===!0){e.activeTexture(i.TEXTURE0+$);let Rt=oe.getPrimaries(oe.workingColorSpace),ht=x.colorSpace===Hn?null:oe.getPrimaries(x.colorSpace),ft=x.colorSpace===Hn||Rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Tt=x.isCompressedTexture||x.image[0].isCompressedTexture,kt=x.image[0]&&x.image[0].isDataTexture,U=[];for(let Ut=0;Ut<6;Ut++)!Tt&&!kt?U[Ut]=b(x.image[Ut],!0,s.maxCubemapSize):U[Ut]=kt?x.image[Ut].image:x.image[Ut],U[Ut]=zt(x,U[Ut]);let ot=U[0],vt=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),Lt=T(x.internalFormat,vt,wt,x.normalized,x.colorSpace),Nt=x.isVideoTexture!==!0,Kt=Et.__version===void 0||yt===!0,Mt=pt.dataReady,ee=S(x,ot);ut(i.TEXTURE_CUBE_MAP,x);let qt;if(x.isDepthTexture){if(Lt=g(x.format===Rn,x.type),Kt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,ot.width,ot.height,0,vt,wt,null)}else if(Tt){Nt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Lt,ot.width,ot.height);for(let Ut=0;Ut<6;Ut++){qt=U[Ut].mipmaps;for(let ne=0;ne<qt.length;ne++){let Me=qt[ne];x.format!==gn?vt!==null?Nt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne,0,0,Me.width,Me.height,vt,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne,Lt,Me.width,Me.height,0,Me.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne,0,0,Me.width,Me.height,vt,wt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne,Lt,Me.width,Me.height,0,vt,wt,Me.data)}}}else{if(qt=x.mipmaps,Nt&&Kt){qt.length>0&&ee++;let Ut=Vt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Lt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(kt){Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,U[Ut].width,U[Ut].height,vt,wt,U[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,U[Ut].width,U[Ut].height,0,vt,wt,U[Ut].data);for(let ne=0;ne<qt.length;ne++){let rn=qt[ne].image[Ut].image;Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne+1,0,0,rn.width,rn.height,vt,wt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne+1,Lt,rn.width,rn.height,0,vt,wt,rn.data)}}else{Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,vt,wt,U[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,vt,wt,U[Ut]);for(let ne=0;ne<qt.length;ne++){let Me=qt[ne];Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne+1,0,0,vt,wt,Me.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ne+1,Lt,vt,wt,Me.image[Ut])}}}P(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Et.__version=pt.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Z(R,x,$,yt,pt,Et){let Rt=r.convert($.format,$.colorSpace),ht=r.convert($.type),ft=T($.internalFormat,Rt,ht,$.normalized,$.colorSpace),Tt=n.get(x),kt=n.get($);if(kt.__renderTarget=x,!Tt.__hasExternalTextures){let U=Math.max(1,x.width>>Et),ot=Math.max(1,x.height>>Et);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Et,ft,U,ot,x.depth,0,Rt,ht,null):e.texImage2D(pt,Et,ft,U,ot,0,Rt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,kt.__webglTexture,0,Bt(x)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,kt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,x,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){let yt=x.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,Et=g(x.stencilBuffer,pt),Rt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(x),Et,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(x),Et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,R)}else{let yt=x.textures;for(let pt=0;pt<yt.length;pt++){let Et=yt[pt],Rt=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),ft=T(Et.internalFormat,Rt,ht,Et.normalized,Et.colorSpace);_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(x),ft,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(x),ft,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ft,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(R,x,$){let yt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(x.depthTexture);pt.__renderTarget=x;let Et=yt?x.depthTexture.image[0]:x.depthTexture.image;(!pt.__webglTexture||Et.width!==x.width||Et.height!==x.height)&&(Et.width=x.width,Et.height=x.height,x.depthTexture.needsUpdate=!0),yt?E(x.depthTexture,0):St(x.depthTexture,0);let Rt=pt.__webglTexture,ht=Bt(x),ft=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Tt=x.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Sn)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ft,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ft,Rt,0);else if(x.depthTexture.format===Rn)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ft,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ft,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function A(R){let x=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let yt=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),yt){let pt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),x.__depthDisposeCallback=pt}x.__boundDepthTexture=yt}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if($)for(let yt=0;yt<6;yt++)dt(x.__webglFramebuffer[yt],R,yt);else R.texture.mipmaps.length>0?dt(x.__webglFramebuffer[0],R,0):dt(x.__webglFramebuffer,R,0);else if($){x.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[yt]),x.__webglDepthbuffer[yt]===void 0)x.__webglDepthbuffer[yt]=i.createRenderbuffer(),at(x.__webglDepthbuffer[yt],R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=x.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),at(x.__webglDepthbuffer,R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function C(R,x,$){let yt=n.get(R);x!==void 0&&Z(yt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&A(R)}function Y(R){let x=R.texture,$=n.get(R),yt=n.get(x);R.addEventListener("dispose",K),V(R);let pt=R.textures,Et=R.isWebGLCubeRenderTarget===!0,Rt=pt.length>1;if(Rt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=x.version,a.memory.textures++),Et){$.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(x.mipmaps.length>0){$.__webglFramebuffer[ht]=[];for(let ft=0;ft<x.mipmaps.length;ft++)$.__webglFramebuffer[ht][ft]=i.createFramebuffer()}else $.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(x.mipmaps.length>0){$.__webglFramebuffer=[];for(let ht=0;ht<x.mipmaps.length;ht++)$.__webglFramebuffer[ht]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ht=0,ft=pt.length;ht<ft;ht++){let Tt=n.get(pt[ht]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ht=0;ht<pt.length;ht++){let ft=pt[ht];$.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ht]);let Tt=r.convert(ft.format,ft.colorSpace),kt=r.convert(ft.type),U=T(ft.internalFormat,Tt,kt,ft.normalized,ft.colorSpace,R.isXRRenderTarget===!0),ot=Bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,$.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),at($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),ut(i.TEXTURE_CUBE_MAP,x);for(let ht=0;ht<6;ht++)if(x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Z($.__webglFramebuffer[ht][ft],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else Z($.__webglFramebuffer[ht],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);P(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ht=0,ft=pt.length;ht<ft;ht++){let Tt=pt[ht],kt=n.get(Tt),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,kt.__webglTexture),ut(U,Tt),Z($.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+ht,U,0),P(Tt)&&M(U)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),ut(ht,x),x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Z($.__webglFramebuffer[ft],R,x,i.COLOR_ATTACHMENT0,ht,ft);else Z($.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,ht,0);P(x)?M(ht):x.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&A(R)}function w(R){let x=R.textures;for(let $=0,yt=x.length;$<yt;$++){let pt=x[$];if(P(pt)&&pt.mipmapsAutoUpdate===!0){let Et=I(R),Rt=n.get(pt).__webglTexture;e.bindTexture(Et,Rt),M(Et),e.unbindTexture()}}}let mt=[];function At(R){if(R.samples>0){if(_t(R)===!1){let x=R.textures,$=R.width,yt=R.height,pt=i.COLOR_BUFFER_BIT,Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(R),ht=x.length>1;if(ht)for(let Tt=0;Tt<x.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<x.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let kt=n.get(x[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,$,yt,0,0,$,yt,pt,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&mt.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Tt=0;Tt<x.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let kt=n.get(x[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Bt(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function jt(R){let x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function zt(R,x){let $=R.colorSpace,yt=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==ys&&$!==Hn&&(oe.getTransfer($)===he?(yt!==gn||pt!==He)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",$)),x}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=lt,this.getTextureUnits=xt,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Dt,this.setTexture3D=bt,this.setTextureCube=E,this.rebindTextures=C,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=A,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=_t,this.dispose=Q}function Wg(i,t){function e(n,s=Hn){let r,a=oe.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===gn)return i.RGBA;if(n===Sn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===si)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Zs||n===Js||n===$s||n===Ks)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ra||n===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===Qs||n===Ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ia)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ka||n===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===to||n===js||n===eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",p=new Kl,m={},b=e.getContextAttributes(),P=null,M=null,I=[],T=[],g=new gt,S=null,V=null,N=new Fe;N.viewport=new pe;let W=new Fe;W.viewport=new pe;let K=[N,W],O=new _a,J=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let St=I[st];return St===void 0&&(St=new Wi,I[st]=St),St.getTargetRaySpace()},this.getControllerGrip=function(st){let St=I[st];return St===void 0&&(St=new Wi,I[st]=St),St.getGripSpace()},this.getHand=function(st){let St=I[st];return St===void 0&&(St=new Wi,I[st]=St),St.getHandSpace()};function rt(st){let St=T.indexOf(st.inputSource);if(St===-1)return;let Dt=I[St];Dt!==void 0&&(Dt.update(st.inputSource,st.frame,c||a),Dt.dispatchEvent({type:st.type,data:st.inputSource}))}function j(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",nt);for(let st=0;st<I.length;st++){let St=T[st];St!==null&&(T[st]=null,I[st].disconnect(St))}J=null,Q=null,p.reset();for(let st in m)delete m[st];if(t.setRenderTarget(P),f=null,u=null,d=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),V!==null){let st=V.camera;st.fov=V.fov,st.zoom=V.zoom,st.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",j),s.addEventListener("inputsourceschange",nt),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,bt=null,E=null;b.depth&&(E=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=b.stencil?Rn:Sn,bt=b.stencil?vi:pn);let F={colorFormat:e.RGBA8,depthFormat:E,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(F),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ze(u.textureWidth,u.textureHeight,{format:gn,type:He,depthTexture:new kn(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ze(f.framebufferWidth,f.framebufferHeight,{format:gn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(st){for(let St=0;St<st.removed.length;St++){let Dt=st.removed[St],bt=T.indexOf(Dt);bt>=0&&(T[bt]=null,I[bt].disconnect(Dt))}for(let St=0;St<st.added.length;St++){let Dt=st.added[St],bt=T.indexOf(Dt);if(bt===-1){for(let F=0;F<I.length;F++)if(F>=T.length){T.push(Dt),bt=F;break}else if(T[F]===null){T[F]=Dt,bt=F;break}if(bt===-1)break}let E=I[bt];E&&E.connect(Dt)}}function G(st,St){St===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(St.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let St=st.near,Dt=st.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),O.near=W.near=N.near=St,O.far=W.far=N.far=Dt,(J!==O.near||Q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),J=O.near,Q=O.far),O.layers.mask=st.layers.mask|6,N.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let bt=st.parent,E=O.cameras;G(O,bt);for(let F=0;F<E.length;F++)G(E[F],bt);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),V===null&&st.isPerspectiveCamera&&(V={camera:st,fov:st.fov,zoom:st.zoom}),lt(st,O,bt)};function lt(st,St,Dt){Dt===null?st.matrix.copy(St.matrixWorld):(st.matrix.copy(Dt.matrixWorld),st.matrix.invert(),st.matrix.multiply(St.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(St.projectionMatrix),st.projectionMatrixInverse.copy(St.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Gi*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(st){return m[st]};let xt=null;function Ct(st,St){if(h=St.getViewerPose(c||a),_=St,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let bt=!1;Dt.length!==O.cameras.length&&(O.cameras.length=0,bt=!0);for(let k=0;k<Dt.length;k++){let ut=Dt[k],ct=null;if(f!==null)ct=f.getViewport(ut);else{let z=d.getViewSubImage(u,ut);ct=z.viewport,k===0&&(t.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(M))}let D=K[k];D===void 0&&(D=new Fe,D.layers.enable(k),D.viewport=new pe,K[k]=D),D.matrix.fromArray(ut.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(ut.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(ct.x,ct.y,ct.width,ct.height),k===0&&(O.matrix.copy(D.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),bt===!0&&O.cameras.push(D)}let E=s.enabledFeatures;if(E&&E.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let k=d.getDepthInformation(Dt[0]);k&&k.isValid&&k.texture&&p.init(k,s.renderState)}if(E&&E.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let k=0;k<Dt.length;k++){let ut=Dt[k].camera;if(ut){let ct=m[ut];ct||(ct=new Cs,m[ut]=ct);let D=d.getCameraImage(ut);ct.sourceTexture=D}}}}for(let Dt=0;Dt<I.length;Dt++){let bt=T[Dt],E=I[Dt];bt!==null&&E!==void 0&&E.update(bt,St,c||a)}xt&&xt(st,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),_=null}let Wt=new cu;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function(st){xt=st},this.dispose=function(){}}},Yg=new _e,yu=new Yt;yu.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Dl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,P,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,P):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),P=b.envMap,M=b.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,P){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=P*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},r={};function a(b,P){let M=P.program;n.uniformBlockBinding(b,M,s[b.id])}function o(b,P){let M=s[b.id];M===void 0&&(_(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",p));let I=P.program;n.updateUBOMapping(b,I);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let P=i.createBuffer(),M=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],M=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,g=M.length;T<g;T++){let S=M[T];if(Array.isArray(S))for(let V=0,N=S.length;V<N;V++)h(S[V],T,V,I);else h(S,T,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,P,M,I){if(u(b,P,M,I)===!0){let T=b.__offset,g=b.value;if(Array.isArray(g)){let S=0;for(let V=0;V<g.length;V++){let N=g[V],W=y(N,!0);d(N,b.__data,S),S+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function d(b,P,M){typeof b=="number"||typeof b=="boolean"?P[M]=b:b.isMatrix3?(P[M]=b.elements[0],P[M+1]=b.elements[1],P[M+2]=b.elements[2],P[M+3]=0,P[M+4]=b.elements[3],P[M+5]=b.elements[4],P[M+6]=b.elements[5],P[M+7]=0,P[M+8]=b.elements[6],P[M+9]=b.elements[7],P[M+10]=b.elements[8],P[M+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-M),M):b.toArray(P,M)}function u(b,P,M,I){let T=b.value,g=P+"_"+M;if(Array.isArray(T)){I[g]===void 0&&(I[g]=[]);let S=I[g],V=!1;for(let N=0;N<T.length;N++)f(T[N],S,N)===!0&&(V=!0);return V}return f(T,I,g)}function f(b,P,M){if(P[M]===void 0)return typeof b=="number"||typeof b=="boolean"?P[M]=b:ArrayBuffer.isView(b)?P[M]=b.slice():P[M]=b.clone(),!0;{let I=P[M];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return P[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function _(b){let P=b.uniforms,M=0,I=16;for(let g=0,S=P.length;g<S;g++){let V=Array.isArray(P[g])?P[g]:[P[g]];for(let N=0,W=V.length;N<W;N++){let K=V[N],O=Array.isArray(K.value)?K.value:[K.value],J=Array.isArray(P[g])||Array.isArray(K.value),Q=M;for(let j=0,nt=O.length;j<nt;j++){let G=O[j],lt=y(G,J),xt=M%I,Ct=xt%lt.boundary,Wt=xt+Ct;M+=Ct,Wt!==0&&I-Wt<lt.storage&&(M+=I-Wt),j===0&&(Q=M),M+=lt.storage}let rt=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new rt((M-Q)/Float32Array.BYTES_PER_ELEMENT),K.__offset=Q}}let T=M%I;return T>0&&(M+=I-T),b.__size=M,b.__cache={},this}function y(b,P){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(b){let P=b.target;P.removeEventListener("dispose",p),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function Kg(){return Cn===null&&(Cn=new Jr($g,16,16,si,mn),Cn.name="DFG_LUT",Cn.minFilter=Re,Cn.magFilter=Re,Cn.wrapS=tn,Cn.wrapT=tn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var oo=class{constructor(t={}){let{canvas:e=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,p=new Set([wa,Ta,ba]),m=new Set([He,pn,ns,vi,Ma,Sa]),b=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,g=[],S=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,W=!1,K=null,O=null,J=null,Q=null;this._outputColorSpace=Ae;let rt=0,j=0,nt=null,G=-1,lt=null,xt=new pe,Ct=new pe,Wt=null,st=new te(0),St=0,Dt=e.width,bt=e.height,E=1,F=null,L=null,k=new pe(0,0,Dt,bt),ut=new pe(0,0,Dt,bt),ct=!1,D=new $n,z=new $r,B=!1,X=!1,Z=new _e,at=new q,dt=new pe,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function Y(){return nt===null?E:1}let w=n;function mt(v,H){return e.getContext(v,H)}let At,Bt,_t,jt,zt,Vt,R,x,$,yt,pt,Et,Rt,ht,ft,Tt,kt,U,ot,vt,wt,Lt,Nt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),w===null){let H="webgl2";if(w=mt(H,v),w===null)throw mt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(v){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),$t("WebGLRenderer: "+v.message),v}function Kt(){At=new l0(w),At.init(),wt=new Wg(w,At),Bt=new Km(w,At,t,wt),_t=new Gg(w,At),Bt.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),O=w.createFramebuffer(),J=w.createFramebuffer(),Q=w.createFramebuffer(),jt=new u0(w),zt=new Rg,Vt=new Hg(w,At,_t,zt,Bt,wt,jt),R=new o0(N),x=new hf(w),Lt=new Jm(w,x),$=new c0(w,x,jt,Lt),yt=new f0(w,$,x,Lt,jt),U=new d0(w,Bt,Vt),ft=new Qm(zt),pt=new Ag(N,R,At,Bt,Lt,ft),Et=new Zg(N,zt),Rt=new Pg,ht=new Fg(At),kt=new Zm(N,R,_t,yt,_,l),Tt=new Vg(N,yt,Bt),Nt=new Jg(w,jt,Bt,_t),ot=new $m(w,At,jt),vt=new h0(w,At,jt),jt.programs=pt.programs,N.capabilities=Bt,N.extensions=At,N.properties=zt,N.renderLists=Rt,N.shadowMap=Tt,N.state=_t,N.info=jt}y!==He&&(V=new m0(y,e.width,e.height,o,s,r));let Mt=new Ql(N,w);this.xr=Mt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=At.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=At.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(v){v===void 0||v===E||(E=v,this.setSize(Dt,bt,!1))},this.getSize=function(v){return v.set(Dt,bt)},this.setSize=function(v,H,it=!0){if(Mt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=v,bt=H,e.width=Math.floor(v*E),e.height=Math.floor(H*E),it===!0&&(e.style.width=v+"px",e.style.height=H+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,v,H)},this.getDrawingBufferSize=function(v){return v.set(Dt*E,bt*E).floor()},this.setDrawingBufferSize=function(v,H,it){Dt=v,bt=H,E=it,e.width=Math.floor(v*it),e.height=Math.floor(H*it),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,v,H)},this.setEffects=function(v){if(y===He){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let H=0;H<v.length;H++)if(v[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(xt)},this.getViewport=function(v){return v.copy(k)},this.setViewport=function(v,H,it,tt){v.isVector4?k.set(v.x,v.y,v.z,v.w):k.set(v,H,it,tt),_t.viewport(xt.copy(k).multiplyScalar(Y()).round())},this.getScissor=function(v){return v.copy(ut)},this.setScissor=function(v,H,it,tt){v.isVector4?ut.set(v.x,v.y,v.z,v.w):ut.set(v,H,it,tt),_t.scissor(Ct.copy(ut).multiplyScalar(Y()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){_t.setScissorTest(ct=v)},this.setOpaqueSort=function(v){F=v},this.setTransparentSort=function(v){L=v},this.getClearColor=function(v){return v.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(v=!0,H=!0,it=!0){let tt=0;if(v){let et=!1;if(nt!==null){let Pt=nt.texture.format;et=p.has(Pt)}if(et){let Pt=nt.texture.type,Gt=m.has(Pt),It=kt.getClearColor(),Ot=kt.getClearAlpha(),Zt=It.r,Qt=It.g,ae=It.b;Gt?(b[0]=Zt,b[1]=Qt,b[2]=ae,b[3]=Ot,w.clearBufferuiv(w.COLOR,0,b)):(P[0]=Zt,P[1]=Qt,P[2]=ae,P[3]=Ot,w.clearBufferiv(w.COLOR,0,P))}else tt|=w.COLOR_BUFFER_BIT}H&&(tt|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(tt|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&w.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),K=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),V!==null&&V.dispose(),kt.dispose(),Rt.dispose(),ht.dispose(),Vt.dispose(),zt.dispose(),R.dispose(),yt.dispose(),$.dispose(),Lt.dispose(),Nt.dispose(),pt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",sc),Mt.removeEventListener("sessionend",rc),ai.stop()};function ee(v){v.preventDefault(),Rl("WebGLRenderer: Context Lost."),W=!0}function qt(){Rl("WebGLRenderer: Context Restored."),W=!1;let v=jt.autoReset,H=Tt.enabled,it=Tt.autoUpdate,tt=Tt.needsUpdate,et=Tt.type;Kt(),jt.autoReset=v,Tt.enabled=H,Tt.autoUpdate=it,Tt.needsUpdate=tt,Tt.type=et}function Ut(v){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ne(v){let H=v.target;H.removeEventListener("dispose",ne),Me(H)}function Me(v){rn(v),zt.remove(v)}function rn(v){let H=zt.get(v).programs;H!==void 0&&(H.forEach(function(it){pt.releaseProgram(it)}),(v.isShaderMaterial||v.isNodeMaterial)&&pt.releaseShaderCache(v))}this.renderBufferDirect=function(v,H,it,tt,et,Pt){H===null&&(H=A);let Gt=et.isMesh&&et.matrixWorld.determinantAffine()<0,It=Uu(v,H,it,tt,et);_t.setMaterial(tt,Gt);let Ot=it.index,Zt=1;if(tt.wireframe===!0){if(Ot=$.getWireframeAttribute(it),Ot===void 0)return;Zt=2}let Qt=it.drawRange,ae=it.attributes.position,Xt=Qt.start*Zt,re=(Qt.start+Qt.count)*Zt;Pt!==null&&(Xt=Math.max(Xt,Pt.start*Zt),re=Math.min(re,(Pt.start+Pt.count)*Zt)),Ot!==null?(Xt=Math.max(Xt,0),re=Math.min(re,Ot.count)):ae!=null&&(Xt=Math.max(Xt,0),re=Math.min(re,ae.count));let ve=re-Xt;if(ve<0||ve===1/0)return;Lt.setup(et,tt,It,it,Ot);let fe,de=ot;if(Ot!==null&&(fe=x.get(Ot),de=vt,de.setIndex(fe)),et.isMesh)tt.wireframe===!0?(_t.setLineWidth(tt.wireframeLinewidth*Y()),de.setMode(w.LINES)):de.setMode(w.TRIANGLES);else if(et.isLine){let Ce=tt.linewidth;Ce===void 0&&(Ce=1),_t.setLineWidth(Ce*Y()),et.isLineSegments?de.setMode(w.LINES):et.isLineLoop?de.setMode(w.LINE_LOOP):de.setMode(w.LINE_STRIP)}else et.isPoints?de.setMode(w.POINTS):et.isSprite&&de.setMode(w.TRIANGLES);if(et.isBatchedMesh)if(At.get("WEBGL_multi_draw"))de.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Ce=et._multiDrawStarts,Ht=et._multiDrawCounts,Ue=et._multiDrawCount,ce=Ot?x.get(Ot).bytesPerElement:1,oi=zt.get(tt).currentProgram.getUniforms();for(let Pe=0;Pe<Ue;Pe++)oi.setValue(w,"_gl_DrawID",Pe),de.render(Ce[Pe]/ce,Ht[Pe])}else if(et.isInstancedMesh)de.renderInstances(Xt,ve,et.count);else if(it.isInstancedBufferGeometry){let Ce=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ht=Math.min(it.instanceCount,Ce);de.renderInstances(Xt,ve,Ht)}else de.render(Xt,ve)};function ic(v,H,it,tt){K!==null&&v.isNodeMaterial&&K.setObject(tt,v),B===!0&&ft.setState(v,it,!1),v.transparent===!0&&v.side===ke&&v.forceSinglePass===!1?(v.side=ze,v.needsUpdate=!0,ls(v,H,tt),v.side=ni,v.needsUpdate=!0,ls(v,H,tt),v.side=ke):ls(v,H,tt)}this.compile=function(v,H,it=null){it===null&&(it=v),K!==null&&K.renderStart(v,H,it),T=ht.get(it),T.init(H),S.push(T),it.traverseVisible(function(et){et.isLight&&et.layers.test(H.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),v!==it&&v.traverseVisible(function(et){et.isLight&&et.layers.test(H.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),T.setupLights(),K!==null&&K.updateLights(T.state.lightsArray),X=this.localClippingEnabled,B=ft.init(this.clippingPlanes,X),B===!0&&ft.setGlobalState(this.clippingPlanes,H),K!==null&&Tt.render(T.state.shadowsArray,it,H);let tt=new Set;return v.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Pt=et.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let It=Pt[Gt];ic(It,it,H,et),tt.add(It)}else ic(Pt,it,H,et),tt.add(Pt)}),T=S.pop(),K!==null&&K.renderEnd(),tt},this.compileAsync=function(v,H,it=null){let tt=this.compile(v,H,it);return new Promise(et=>{function Pt(){if(tt.forEach(function(Gt){let Ot=zt.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&tt.delete(Gt)}),tt.size===0){et(v);return}setTimeout(Pt,10)}At.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let go=null;function Du(v){go&&go(v)}function sc(){ai.stop()}function rc(){ai.start()}let ai=new cu;ai.setAnimationLoop(Du),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(v){go=v,Mt.setAnimationLoop(v),v===null?ai.stop():ai.start()},Mt.addEventListener("sessionstart",sc),Mt.addEventListener("sessionend",rc),this.render=function(v,H){if(H!==void 0&&H.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;K!==null&&K.renderStart(v,H);let it=Mt.enabled===!0&&Mt.isPresenting===!0,tt=V!==null&&(nt===null||it)&&V.begin(N,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(H),H=Mt.getCamera()),v.isScene===!0&&v.onBeforeRender(N,v,H,nt),T=ht.get(v,S.length),T.init(H),T.state.textureUnits=Vt.getTextureUnits(),S.push(T),Z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?z.setFromArrayCamera(H):D.setFromProjectionMatrix(Z,en,H.reversedDepth),X=this.localClippingEnabled,B=ft.init(this.clippingPlanes,X),I=Rt.get(v,g.length),I.init(),g.push(I),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Gt=N.xr.getDepthSensingMesh();Gt!==null&&_o(Gt,H,-1/0,N.sortObjects)}_o(v,H,0,N.sortObjects),I.finish(),K!==null&&K.updateLights(T.state.lightsArray),N.sortObjects===!0&&I.sort(F,L),C=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,C&&kt.addToRenderList(I,v),this.info.autoReset===!0&&this.info.reset(),B===!0&&ft.beginShadows();let et=T.state.shadowsArray;if(Tt.render(et,v,H),B===!0&&ft.endShadows(),(tt&&V.hasRenderPass())===!1){let Gt=I.opaque,It=I.transmissive;if(T.setupLights(),H.isArrayCamera){let Ot=H.cameras;if(It.length>0)for(let Zt=0,Qt=Ot.length;Zt<Qt;Zt++){let ae=Ot[Zt];oc(Gt,It,v,ae)}C&&kt.render(v);for(let Zt=0,Qt=Ot.length;Zt<Qt;Zt++){let ae=Ot[Zt];ac(I,v,ae,ae.viewport)}}else It.length>0&&oc(Gt,It,v,H),C&&kt.render(v),ac(I,v,H)}nt!==null&&j===0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt)),tt&&V.end(N),v.isScene===!0&&v.onAfterRender(N,v,H),Lt.resetDefaultState(),G=-1,lt=null,S.pop(),S.length>0?(T=S[S.length-1],Vt.setTextureUnits(T.state.textureUnits),B===!0&&ft.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,K!==null&&K.renderEnd()};function _o(v,H,it,tt){if(v.visible===!1)return;if(v.layers.test(H.layers)){if(v.isGroup)it=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(H);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Gt=H.isArrayCamera?z:D;if(!v.frustumCulled||v.intersectsFrustum(Gt)){tt&&dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Z);let It=yt.update(v),Ot=v.material;Ot.visible&&I.push(v,It,Ot,it,dt.z,null,H)}}else if(v.isMesh||v.isLine||v.isPoints){let Gt=H.isArrayCamera?z:D;if(!v.frustumCulled||v.intersectsFrustum(Gt)){let It=yt.update(v),Ot=v.material;if(tt&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),dt.copy(v.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),dt.copy(It.boundingSphere.center)),dt.applyMatrix4(v.matrixWorld).applyMatrix4(Z)),Array.isArray(Ot)){let Zt=It.groups;for(let Qt=0,ae=Zt.length;Qt<ae;Qt++){let Xt=Zt[Qt],re=Ot[Xt.materialIndex];re&&re.visible&&I.push(v,It,re,it,dt.z,Xt,H)}}else Ot.visible&&I.push(v,It,Ot,it,dt.z,null,H)}}}let Pt=v.children;for(let Gt=0,It=Pt.length;Gt<It;Gt++)_o(Pt[Gt],H,it,tt)}function ac(v,H,it,tt){let{opaque:et,transmissive:Pt,transparent:Gt}=v;T.setupLightsView(it),B===!0&&ft.setGlobalState(N.clippingPlanes,it),tt&&_t.viewport(xt.copy(tt)),et.length>0&&ar(et,H,it),Pt.length>0&&ar(Pt,H,it),Gt.length>0&&ar(Gt,H,it),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function oc(v,H,it,tt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[tt.id]===void 0){let Xt=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[tt.id]=new Ze(1,1,{generateMipmaps:!0,type:Xt?mn:He,minFilter:yi,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Pt=T.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||xt;Pt.setSize(Gt.z*N.transmissionResolutionScale,Gt.w*N.transmissionResolutionScale);let It=N.getRenderTarget(),Ot=N.getActiveCubeFace(),Zt=N.getActiveMipmapLevel();N.setRenderTarget(Pt),N.getClearColor(st),St=N.getClearAlpha(),St<1&&N.setClearColor(16777215,.5),N.clear(),C&&kt.render(it);let Qt=N.toneMapping;N.toneMapping=An;let ae=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),T.setupLightsView(tt),B===!0&&ft.setGlobalState(N.clippingPlanes,tt),ar(v,it,tt),Vt.updateMultisampleRenderTarget(Pt),Vt.updateRenderTargetMipmap(Pt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let re=0,ve=H.length;re<ve;re++){let fe=H[re],{object:de,geometry:Ce,material:Ht,group:Ue}=fe;if(Ht.side===ke&&de.layers.test(tt.layers)){let ce=Ht.side;Ht.side=ze,Ht.needsUpdate=!0,lc(de,it,tt,Ce,Ht,Ue),Ht.side=ce,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(Vt.updateMultisampleRenderTarget(Pt),Vt.updateRenderTargetMipmap(Pt))}N.setRenderTarget(It,Ot,Zt),N.setClearColor(st,St),ae!==void 0&&(tt.viewport=ae),N.toneMapping=Qt}function ar(v,H,it){let tt=H.isScene===!0?H.overrideMaterial:null;for(let et=0,Pt=v.length;et<Pt;et++){let Gt=v[et],{object:It,geometry:Ot,group:Zt}=Gt,Qt=Gt.material;Qt.allowOverride===!0&&tt!==null&&(Qt=tt),It.layers.test(it.layers)&&lc(It,H,it,Ot,Qt,Zt)}}function lc(v,H,it,tt,et,Pt){K!==null&&et.isNodeMaterial&&K.setObject(v,et),v.onBeforeRender(N,H,it,tt,et,Pt),v.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),et.onBeforeRender(N,H,it,tt,v,Pt),et.transparent===!0&&et.side===ke&&et.forceSinglePass===!1?(et.side=ze,et.needsUpdate=!0,N.renderBufferDirect(it,H,tt,et,v,Pt),et.side=ni,et.needsUpdate=!0,N.renderBufferDirect(it,H,tt,et,v,Pt),et.side=ke):N.renderBufferDirect(it,H,tt,et,v,Pt),v.onAfterRender(N,H,it,tt,et,Pt)}function cc(v){let H=0;for(let it of v)it.texture!==null&&H++;return H}function ls(v,H,it){H.isScene!==!0&&(H=A);let tt=zt.get(v),et=T.state.lights,Pt=T.state.shadowsArray,Gt=et.state.version,It=pt.getParameters(v,et.state,Pt,H,it,T.state.lightProbeGridArray),Ot=pt.getProgramCacheKey(It),Zt=tt.programs;tt.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?H.environment:null,tt.fog=H.fog;let Qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;tt.envMap=R.get(v.envMap||tt.environment,Qt),tt.envMapRotation=tt.environment!==null&&v.envMap===null?H.environmentRotation:v.envMapRotation,Zt===void 0&&(v.addEventListener("dispose",ne),Zt=new Map,tt.programs=Zt,tt.programVariants=new Map);let ae=Zt.get(Ot);if(ae!==void 0){if(tt.currentProgram===ae&&tt.lightsStateVersion===Gt)return uc(v,It),ae}else It.uniforms=pt.getUniforms(v),K!==null&&v.isNodeMaterial&&K.build(v,it,It),v.onBeforeCompile(It,N),ae=pt.acquireProgram(It,Ot),Zt.set(Ot,ae),tt.uniforms=It.uniforms;let Xt=tt.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Xt.clippingPlanes=ft.uniform),uc(v,It),tt.needsLights=Ou(v),tt.lightsStateVersion=Gt,tt.needsLights&&(Xt.ambientLightColor.value=et.state.ambient,Xt.sunLights.value=et.state.sun,Xt.sunLightShadows.value=et.state.sunShadow,Xt.directionalLights.value=et.state.directional,Xt.directionalLightShadows.value=et.state.directionalShadow,Xt.spotLights.value=et.state.spot,Xt.spotLightShadows.value=et.state.spotShadow,Xt.rectAreaLights.value=et.state.rectArea,Xt.ltc_1.value=et.state.rectAreaLTC1,Xt.ltc_2.value=et.state.rectAreaLTC2,Xt.pointLights.value=et.state.point,Xt.pointLightShadows.value=et.state.pointShadow,Xt.hemisphereLights.value=et.state.hemi,Xt.sunShadowMatrix.value=et.state.sunShadowMatrix,Xt.sunShadowCascade.value=et.state.sunShadowCascade,Xt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Xt.spotLightMatrix.value=et.state.spotLightMatrix,Xt.spotLightMap.value=et.state.spotLightMap,Xt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=cc(T.state.lightProbeGridArray),tt.currentProgram=ae,tt.uniformsList=null,ae}function Nu(v,H,it,tt,et){let Pt=zt.get(v),Gt=Pt.currentProgram.id+","+tt+","+et,It=Pt.programVariants.get(Gt);return It===void 0?(It=ls(v,H,it),Pt.programVariants.set(Gt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=tt,Pt.toneMapping=et),It}function hc(v){if(v.uniformsList===null){let H=v.currentProgram.getUniforms();v.uniformsList=is.seqWithValue(H.seq,v.uniforms)}return v.uniformsList}function uc(v,H){let it=zt.get(v);it.outputColorSpace=H.outputColorSpace,it.batching=H.batching,it.batchingColor=H.batchingColor,it.instancing=H.instancing,it.instancingColor=H.instancingColor,it.instancingMorph=H.instancingMorph,it.skinning=H.skinning,it.morphTargets=H.morphTargets,it.morphNormals=H.morphNormals,it.morphColors=H.morphColors,it.morphTargetsCount=H.morphTargetsCount,it.numClippingPlanes=H.numClippingPlanes,it.numIntersection=H.numClipIntersection,it.vertexAlphas=H.vertexAlphas,it.vertexTangents=H.vertexTangents,it.toneMapping=H.toneMapping}function Uu(v,H,it,tt,et){H.isScene!==!0&&(H=A),Vt.resetTextureUnits();let Pt=H.fog,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?H.environment:null,It=nt===null?N.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:oe.workingColorSpace,Ot=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Zt=R.get(tt.envMap||Gt,Ot),Qt=tt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ae=!!it.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!it.morphAttributes.position,re=!!it.morphAttributes.normal,ve=!!it.morphAttributes.color,fe=An;tt.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(fe=N.toneMapping);let de=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ce=de!==void 0?de.length:0,Ht=zt.get(tt),Ue=T.state.lights;if(B===!0&&(X===!0||v!==lt)){let me=v===lt&&tt.id===G;ft.setState(tt,v,me)}let ce=!1,oi=!1;tt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Ue.state.version||et.isBatchedMesh&&Ht.batching===!1||!et.isBatchedMesh&&Ht.batching===!0||et.isBatchedMesh&&Ht.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ht.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ht.instancing===!1||!et.isInstancedMesh&&Ht.instancing===!0||et.isSkinnedMesh&&Ht.skinning===!1||!et.isSkinnedMesh&&Ht.skinning===!0||et.isInstancedMesh&&Ht.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ht.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ht.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ht.instancingMorph===!1&&et.morphTexture!==null||Ht.envMap!==Zt||tt.fog===!0&&Ht.fog!==Pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Qt||Ht.vertexTangents!==ae||Ht.morphTargets!==Xt||Ht.morphNormals!==re||Ht.morphColors!==ve||Ht.morphTargetsCount!==Ce||Ht.numLightProbeGrids!==cc(T.state.lightProbeGridArray)?ce=!0:(Ht.outputColorSpace!==It||Ht.toneMapping!==fe)&&(oi=!0):(ce=!0,Ht.__version=tt.version);let Pe=Ht.currentProgram;(ce===!0||oi===!0)&&(Pe=oi===!0?Nu(tt,H,et,It,fe):ls(tt,H,et),K&&tt.isNodeMaterial&&K.onUpdateProgram(tt,Pe,Ht));let or=!1,Wn=!1,li=!1,le=Pe.getUniforms(),Ee=Ht.uniforms;if(_t.useProgram(Pe.program)&&(or=!0,Wn=!0,li=!0),tt.id!==G&&(G=tt.id,Wn=!0),or||lt!==v){_t.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(w,"projectionMatrix",v.projectionMatrix),le.setValue(w,"viewMatrix",v.matrixWorldInverse);let be=le.map.cameraPosition;be!==void 0&&be.setValue(w,at.setFromMatrixPosition(v.matrixWorld)),Bt.logarithmicDepthBuffer&&le.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&le.setValue(w,"isOrthographic",v.isOrthographicCamera===!0),lt!==v&&(lt=v,Wn=!0,li=!0)}if(Ht.needsLights&&(Ue.state.sunShadowMap.length>0&&le.setValue(w,"sunShadowMap",Ue.state.sunShadowMap,Vt),Ue.state.directionalShadowMap.length>0&&le.setValue(w,"directionalShadowMap",Ue.state.directionalShadowMap,Vt),Ue.state.spotShadowMap.length>0&&le.setValue(w,"spotShadowMap",Ue.state.spotShadowMap,Vt),Ue.state.pointShadowMap.length>0&&le.setValue(w,"pointShadowMap",Ue.state.pointShadowMap,Vt)),et.isSkinnedMesh){le.setOptional(w,et,"bindMatrix"),le.setOptional(w,et,"bindMatrixInverse");let me=et.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),le.setValue(w,"boneTexture",me.boneTexture,Vt))}et.isBatchedMesh&&(le.setOptional(w,et,"batchingTexture"),le.setValue(w,"batchingTexture",et._matricesTexture,Vt),le.setOptional(w,et,"batchingIdTexture"),le.setValue(w,"batchingIdTexture",et._indirectTexture,Vt),le.setOptional(w,et,"batchingColorTexture"),et._colorsTexture!==null&&le.setValue(w,"batchingColorTexture",et._colorsTexture,Vt));let an=it.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&U.update(et,it,Pe),(Wn||Ht.receiveShadow!==et.receiveShadow)&&(Ht.receiveShadow=et.receiveShadow,le.setValue(w,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&H.environment!==null&&(Ee.envMapIntensity.value=H.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=Kg()),Wn){if(le.setValue(w,"toneMappingExposure",N.toneMappingExposure),Ht.needsLights&&Fu(Ee,li),Pt&&tt.fog===!0&&Et.refreshFogUniforms(Ee,Pt),Et.refreshMaterialUniforms(Ee,tt,E,bt,T.state.transmissionRenderTarget[v.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let me=M,be=0;for(let _n of T.state.lightProbeGridArray)_n.texture!==null&&(me.textures[be]=_n.texture,me.min[be]=_n.boundingBox.min,me.max[be]=_n.boundingBox.max,me.resolution[be]=_n.resolution,me.intensity[be]=_n.intensity,be++);for(let _n in me)me[_n].length=be;Ee.probesSH.value=me.textures,Ee.probesMin.value=me.min,Ee.probesMax.value=me.max,Ee.probesResolution.value=me.resolution,Ee.probesIntensity.value=me.intensity}is.upload(w,hc(Ht),Ee,Vt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(is.upload(w,hc(Ht),Ee,Vt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&le.setValue(w,"center",et.center),le.setValue(w,"modelViewMatrix",et.modelViewMatrix),le.setValue(w,"normalMatrix",et.normalMatrix),le.setValue(w,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let me=tt.uniformsGroups;for(let be=0,_n=me.length;be<_n;be++){let fc=me[be];Nt.update(fc,Pe),Nt.bind(fc,Pe)}}return Pe}function Fu(v,H){v.ambientLightColor.needsUpdate=H,v.sunLights.needsUpdate=H,v.sunLightShadows.needsUpdate=H,v.directionalLights.needsUpdate=H,v.directionalLightShadows.needsUpdate=H,v.pointLights.needsUpdate=H,v.pointLightShadows.needsUpdate=H,v.spotLights.needsUpdate=H,v.spotLightShadows.needsUpdate=H,v.rectAreaLights.needsUpdate=H,v.hemisphereLights.needsUpdate=H}function Ou(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,H,it){let tt=zt.get(v);tt.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),zt.get(v.texture).__webglTexture=H,zt.get(v.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:it,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,H){let it=zt.get(v);it.__webglFramebuffer=H,it.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(v,H=0,it=0){nt=v,rt=H,j=it;let tt=null,et=!1,Pt=!1;if(v){let It=zt.get(v);if(It.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(w.FRAMEBUFFER,It.__webglFramebuffer),xt.copy(v.viewport),Ct.copy(v.scissor),Wt=v.scissorTest,_t.viewport(xt),_t.scissor(Ct),_t.setScissorTest(Wt),G=-1;return}else if(It.__webglFramebuffer===void 0)Vt.setupRenderTarget(v);else if(It.__hasExternalTextures)Vt.rebindTextures(v,zt.get(v.texture).__webglTexture,zt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Qt=v.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&zt.has(Qt)&&(v.width!==Qt.image.width||v.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(v)}}let Ot=v.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let Zt=zt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?tt=Zt[H][it]:tt=Zt[H],et=!0):v.samples>0&&Vt.useMultisampledRTT(v)===!1?tt=zt.get(v).__webglMultisampledFramebuffer:Array.isArray(Zt)?tt=Zt[it]:tt=Zt,xt.copy(v.viewport),Ct.copy(v.scissor),Wt=v.scissorTest}else xt.copy(k).multiplyScalar(E).round(),Ct.copy(ut).multiplyScalar(E).round(),Wt=ct;if(it!==0&&(tt=O),_t.bindFramebuffer(w.FRAMEBUFFER,tt)&&_t.drawBuffers(v,tt),_t.viewport(xt),_t.scissor(Ct),_t.setScissorTest(Wt),et){let It=zt.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,it)}else if(Pt){let It=H;for(let Ot=0;Ot<v.textures.length;Ot++){let Zt=zt.get(v.textures[Ot]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ot,Zt.__webglTexture,it,It)}}else if(v!==null&&it!==0){let It=zt.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,It.__webglTexture,it)}G=-1};function dc(v){let H=zt.get(v);return(H.__readFormat!==v.format||H.__readType!==v.type)&&(H.__readFormat=v.format,H.__readType=v.type,H.__formatReadable=Bt.textureFormatReadable(v.format),H.__typeReadable=Bt.textureTypeReadable(v.type)),H}this.readRenderTargetPixels=function(v,H,it,tt,et,Pt,Gt,It=0){if(!(v&&v.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Zt=_t.getBoundFramebuffer(w.READ_FRAMEBUFFER);_t.bindFramebuffer(w.READ_FRAMEBUFFER,Ot);try{let Qt=v.textures[It],ae=Qt.format,Xt=Qt.type;v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+It);let re=dc(Qt);if(re.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=v.width-tt&&it>=0&&it<=v.height-et&&w.readPixels(H,it,tt,et,wt.convert(ae),wt.convert(Xt),Pt)}finally{_t.bindFramebuffer(w.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(v,H,it,tt,et,Pt,Gt,It=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(H>=0&&H<=v.width-tt&&it>=0&&it<=v.height-et){let Zt=_t.getBoundFramebuffer(w.READ_FRAMEBUFFER);_t.bindFramebuffer(w.READ_FRAMEBUFFER,Ot);let Qt=v.textures[It],ae=Qt.format,Xt=Qt.type;v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+It);let re=dc(Qt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ve),w.bufferData(w.PIXEL_PACK_BUFFER,Pt.byteLength,w.STREAM_READ),w.readPixels(H,it,tt,et,wt.convert(ae),wt.convert(Xt),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(w.READ_FRAMEBUFFER,Zt);let fe=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ph(w,fe,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ve),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Pt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(ve),w.deleteSync(fe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,H=null,it=0){let tt=Math.pow(2,-it),et=Math.floor(v.image.width*tt),Pt=Math.floor(v.image.height*tt),Gt=H!==null?H.x:0,It=H!==null?H.y:0;Vt.setTexture2D(v,0),_t.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,it,0,0,Gt,It,et,Pt),_t.unbindTexture()},this.copyTextureToTexture=function(v,H,it=null,tt=null,et=0,Pt=0){let Gt,It,Ot,Zt,Qt,ae,Xt,re,ve,fe=v.isCompressedTexture?v.mipmaps[Pt]:v.image;if(it!==null)Gt=it.max.x-it.min.x,It=it.max.y-it.min.y,Ot=it.isBox3?it.max.z-it.min.z:1,Zt=it.min.x,Qt=it.min.y,ae=it.isBox3?it.min.z:0;else{let le=Math.pow(2,-et);Gt=Math.floor(v.width*le),It=Math.floor(v.height*le),v.isDataArrayTexture?Ot=fe.depth:v.isData3DTexture?Ot=Math.floor(fe.depth*le):Ot=1,Zt=0,Qt=0,ae=0}tt!==null?(Xt=tt.x,re=tt.y,ve=tt.z):(Xt=0,re=0,ve=0);let de=wt.convert(H.format),Ce=wt.convert(H.type),Ht;H.isData3DTexture?(Vt.setTexture3D(H,0),Ht=w.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Vt.setTexture2DArray(H,0),Ht=w.TEXTURE_2D_ARRAY):(Vt.setTexture2D(H,0),Ht=w.TEXTURE_2D),_t.activeTexture(w.TEXTURE0),_t.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),_t.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_t.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment);let Ue=_t.getParameter(w.UNPACK_ROW_LENGTH),ce=_t.getParameter(w.UNPACK_IMAGE_HEIGHT),oi=_t.getParameter(w.UNPACK_SKIP_PIXELS),Pe=_t.getParameter(w.UNPACK_SKIP_ROWS),or=_t.getParameter(w.UNPACK_SKIP_IMAGES);_t.pixelStorei(w.UNPACK_ROW_LENGTH,fe.width),_t.pixelStorei(w.UNPACK_IMAGE_HEIGHT,fe.height),_t.pixelStorei(w.UNPACK_SKIP_PIXELS,Zt),_t.pixelStorei(w.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(w.UNPACK_SKIP_IMAGES,ae);let Wn=v.isDataArrayTexture||v.isData3DTexture,li=H.isDataArrayTexture||H.isData3DTexture;if(v.isDepthTexture){let le=zt.get(v),Ee=zt.get(H),an=zt.get(le.__renderTarget),me=zt.get(Ee.__renderTarget);_t.bindFramebuffer(w.READ_FRAMEBUFFER,an.__webglFramebuffer),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let be=0;be<Ot;be++)Wn&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,zt.get(v).__webglTexture,et,ae+be),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,zt.get(H).__webglTexture,Pt,ve+be)),w.blitFramebuffer(Zt,Qt,Zt+Gt,Qt+It,Xt,re,Xt+Gt,re+It,w.DEPTH_BUFFER_BIT,w.NEAREST);_t.bindFramebuffer(w.READ_FRAMEBUFFER,null),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(et!==0||v.isRenderTargetTexture||zt.has(v)){let le=zt.get(v),Ee=zt.get(H);_t.bindFramebuffer(w.READ_FRAMEBUFFER,J),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,Q);for(let an=0;an<Ot;an++)Wn?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,le.__webglTexture,et,ae+an):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,le.__webglTexture,et),li?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.__webglTexture,Pt,ve+an):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ee.__webglTexture,Pt),et!==0?w.blitFramebuffer(Zt,Qt,Zt+Gt,Qt+It,Xt,re,Xt+Gt,re+It,w.COLOR_BUFFER_BIT,w.NEAREST):li?w.copyTexSubImage3D(Ht,Pt,Xt,re,ve+an,Zt,Qt,Gt,It):w.copyTexSubImage2D(Ht,Pt,Xt,re,Zt,Qt,Gt,It);_t.bindFramebuffer(w.READ_FRAMEBUFFER,null),_t.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else li?v.isDataTexture||v.isData3DTexture?w.texSubImage3D(Ht,Pt,Xt,re,ve,Gt,It,Ot,de,Ce,fe.data):H.isCompressedArrayTexture?w.compressedTexSubImage3D(Ht,Pt,Xt,re,ve,fe.width,fe.height,Ot,de,fe.data):w.texSubImage3D(Ht,Pt,Xt,re,ve,Gt,It,Ot,de,Ce,fe):v.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Pt,Xt,re,Gt,It,de,Ce,fe.data):v.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Pt,Xt,re,fe.width,fe.height,de,fe.data):w.texSubImage2D(w.TEXTURE_2D,Pt,Xt,re,Gt,It,de,Ce,fe);_t.pixelStorei(w.UNPACK_ROW_LENGTH,Ue),_t.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ce),_t.pixelStorei(w.UNPACK_SKIP_PIXELS,oi),_t.pixelStorei(w.UNPACK_SKIP_ROWS,Pe),_t.pixelStorei(w.UNPACK_SKIP_IMAGES,or),Pt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&w.generateMipmap(Ht),_t.unbindTexture()},this.initRenderTarget=function(v){zt.get(v).__webglFramebuffer===void 0&&Vt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Vt.setTextureCube(v,0):v.isData3DTexture?Vt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Vt.setTexture2DArray(v,0):Vt.setTexture2D(v,0),_t.unbindTexture()},this.resetState=function(){rt=0,j=0,nt=null,_t.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var sr=Ae,ho=class i extends mi{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Gs(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(E,F){if(E.nodeType!==1||(F=y(E,F),F.display==="none"))return;E.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=I(E),k=!1,ut=null;switch(E.nodeName){case"path":E.hasAttribute("d")&&(ut=s(E));break;case"rect":ut=l(E);break;case"polygon":ut=c(E);break;case"polyline":ut=h(E);break;case"circle":ut=d(E);break;case"ellipse":ut=u(E);break;case"line":ut=f(E);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":k=!0;break;case"use":let z=(E.getAttributeNS("http://www.w3.org/1999/xlink","href")||E.getAttribute("href")||"").substring(1),B=E.viewportElement.getElementById(z);B?n(B,F):console.warn("SVGLoader: 'use node' references non-existent node id: "+z);break;default:}if(ut){vu.test(F.fill)&&(F.fill=F.color),vu.test(F.stroke)&&(F.stroke=F.color),F.fill!==void 0&&F.fill!=="none"&&!F.fill.startsWith("url")&&ut.color.setStyle(F.fill,sr),S(ut,St),Q.push(ut);let D=Object.assign({},F);D.strokeWidth=F.strokeWidth*O(St),ut.userData={node:E,style:D,transform:St.clone(),gradients:j}}let ct=E.childNodes;for(let D=0;D<ct.length;D++){let z=ct[D];k||z.nodeName!=="symbol"&&n(z,F)}L&&(nt.pop(),nt.length>0?St.copy(nt[nt.length-1]):St.identity())}function s(E){let F=new fn,L=new gt,k=new gt,ut=new gt,ct=!1,D=E.getAttribute("d");if(D===""||D==="none")return null;let z=D.match(/[a-df-z][^a-df-z]*/ig);for(let B=0,X=z.length;B<X;B++){let Z=z[B],at=Z.charAt(0),dt=Z.slice(1).trim();ct===!0&&(at!=="M"&&at!=="m"&&at!=="Z"&&at!=="z"&&F.moveTo(ut.x,ut.y),ct=!1);let A;switch(at){case"M":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2)L.x=A[C+0],L.y=A[C+1],k.x=L.x,k.y=L.y,C===0?F.moveTo(L.x,L.y):F.lineTo(L.x,L.y),C===0&&ut.copy(L);break;case"H":A=m(dt);for(let C=0,Y=A.length;C<Y;C++)L.x=A[C],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"V":A=m(dt);for(let C=0,Y=A.length;C<Y;C++)L.y=A[C],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"L":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2)L.x=A[C+0],L.y=A[C+1],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"C":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=6)F.bezierCurveTo(A[C+0],A[C+1],A[C+2],A[C+3],A[C+4],A[C+5]),k.x=A[C+2],k.y=A[C+3],L.x=A[C+4],L.y=A[C+5];break;case"S":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=4)F.bezierCurveTo(p(L.x,k.x),p(L.y,k.y),A[C+0],A[C+1],A[C+2],A[C+3]),k.x=A[C+0],k.y=A[C+1],L.x=A[C+2],L.y=A[C+3];break;case"Q":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=4)F.quadraticCurveTo(A[C+0],A[C+1],A[C+2],A[C+3]),k.x=A[C+0],k.y=A[C+1],L.x=A[C+2],L.y=A[C+3];break;case"T":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2){let w=p(L.x,k.x),mt=p(L.y,k.y);F.quadraticCurveTo(w,mt,A[C+0],A[C+1]),k.x=w,k.y=mt,L.x=A[C+0],L.y=A[C+1]}break;case"A":A=m(dt,[3,4],7);for(let C=0,Y=A.length;C<Y;C+=7){if(A[C+5]==L.x&&A[C+6]==L.y)continue;let w=L.clone();L.x=A[C+5],L.y=A[C+6],k.x=L.x,k.y=L.y,a(F,A[C],A[C+1],A[C+2],A[C+3],A[C+4],w,L)}break;case"m":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2)L.x+=A[C+0],L.y+=A[C+1],k.x=L.x,k.y=L.y,C===0?F.moveTo(L.x,L.y):F.lineTo(L.x,L.y),C===0&&ut.copy(L);break;case"h":A=m(dt);for(let C=0,Y=A.length;C<Y;C++)L.x+=A[C],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"v":A=m(dt);for(let C=0,Y=A.length;C<Y;C++)L.y+=A[C],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"l":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2)L.x+=A[C+0],L.y+=A[C+1],k.x=L.x,k.y=L.y,F.lineTo(L.x,L.y);break;case"c":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=6)F.bezierCurveTo(L.x+A[C+0],L.y+A[C+1],L.x+A[C+2],L.y+A[C+3],L.x+A[C+4],L.y+A[C+5]),k.x=L.x+A[C+2],k.y=L.y+A[C+3],L.x+=A[C+4],L.y+=A[C+5];break;case"s":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=4)F.bezierCurveTo(p(L.x,k.x),p(L.y,k.y),L.x+A[C+0],L.y+A[C+1],L.x+A[C+2],L.y+A[C+3]),k.x=L.x+A[C+0],k.y=L.y+A[C+1],L.x+=A[C+2],L.y+=A[C+3];break;case"q":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=4)F.quadraticCurveTo(L.x+A[C+0],L.y+A[C+1],L.x+A[C+2],L.y+A[C+3]),k.x=L.x+A[C+0],k.y=L.y+A[C+1],L.x+=A[C+2],L.y+=A[C+3];break;case"t":A=m(dt);for(let C=0,Y=A.length;C<Y;C+=2){let w=p(L.x,k.x),mt=p(L.y,k.y);F.quadraticCurveTo(w,mt,L.x+A[C+0],L.y+A[C+1]),k.x=w,k.y=mt,L.x=L.x+A[C+0],L.y=L.y+A[C+1]}break;case"a":A=m(dt,[3,4],7);for(let C=0,Y=A.length;C<Y;C+=7){if(A[C+5]==0&&A[C+6]==0)continue;let w=L.clone();L.x+=A[C+5],L.y+=A[C+6],k.x=L.x,k.y=L.y,a(F,A[C],A[C+1],A[C+2],A[C+3],A[C+4],w,L)}break;case"Z":case"z":F.currentPath.autoClose=!0,F.currentPath.curves.length>0&&(L.copy(ut),F.currentPath.currentPoint.copy(L),ct=!0);break;default:console.warn(Z)}}return F}function r(E){if(!(!E.sheet||!E.sheet.cssRules||!E.sheet.cssRules.length))for(let F=0;F<E.sheet.cssRules.length;F++){let L=E.sheet.cssRules[F];if(L.type!==1)continue;let k=L.selectorText.split(/,/gm).filter(Boolean).map(ct=>ct.trim()),ut={};for(let ct=0;ct<L.style.length;ct++){let D=L.style[ct];ut[D]=L.style.getPropertyValue(D)}for(let ct=0;ct<k.length;ct++)rt.set(k[ct],Object.assign(rt.get(k[ct])||{},ut))}}function a(E,F,L,k,ut,ct,D,z){if(F==0||L==0){E.lineTo(z.x,z.y);return}k=k*Math.PI/180,F=Math.abs(F),L=Math.abs(L);let B=(D.x-z.x)/2,X=(D.y-z.y)/2,Z=Math.cos(k)*B+Math.sin(k)*X,at=-Math.sin(k)*B+Math.cos(k)*X,dt=F*F,A=L*L,C=Z*Z,Y=at*at,w=C/dt+Y/A;if(w>1){let $=Math.sqrt(w);F=$*F,L=$*L,dt=F*F,A=L*L}let mt=dt*Y+A*C,At=(dt*A-mt)/mt,Bt=Math.sqrt(Math.max(0,At));ut===ct&&(Bt=-Bt);let _t=Bt*F*at/L,jt=-Bt*L*Z/F,zt=Math.cos(k)*_t-Math.sin(k)*jt+(D.x+z.x)/2,Vt=Math.sin(k)*_t+Math.cos(k)*jt+(D.y+z.y)/2,R=o(1,0,(Z-_t)/F,(at-jt)/L),x=o((Z-_t)/F,(at-jt)/L,(-Z-_t)/F,(-at-jt)/L)%(Math.PI*2);E.currentPath.absellipse(zt,Vt,F,L,R,R+x,ct===0,k)}function o(E,F,L,k){let ut=E*L+F*k,ct=Math.sqrt(E*E+F*F)*Math.sqrt(L*L+k*k),D=Math.acos(Math.max(-1,Math.min(1,ut/ct)));return E*k-F*L<0&&(D=-D),D}function l(E){let F=M(E.getAttribute("x")||0),L=M(E.getAttribute("y")||0),k=M(E.getAttribute("width")),ut=M(E.getAttribute("height")),ct=Math.min(M(E.getAttribute("rx")||E.getAttribute("ry")||0),k/2),D=Math.min(M(E.getAttribute("ry")||E.getAttribute("rx")||0),ut/2);if(k<=0||ut<=0)return null;let z=1-.551915024494,B=new fn;return B.moveTo(F+ct,L),B.lineTo(F+k-ct,L),(ct!==0||D!==0)&&B.bezierCurveTo(F+k-ct*z,L,F+k,L+D*z,F+k,L+D),B.lineTo(F+k,L+ut-D),(ct!==0||D!==0)&&B.bezierCurveTo(F+k,L+ut-D*z,F+k-ct*z,L+ut,F+k-ct,L+ut),B.lineTo(F+ct,L+ut),(ct!==0||D!==0)&&B.bezierCurveTo(F+ct*z,L+ut,F,L+ut-D*z,F,L+ut-D),B.lineTo(F,L+D),(ct!==0||D!==0)&&B.bezierCurveTo(F,L+D*z,F+ct*z,L,F+ct,L),B}function c(E){function F(ct,D,z){let B=M(D),X=M(z);ut===0?k.moveTo(B,X):k.lineTo(B,X),ut++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new fn,ut=0;return E.getAttribute("points").replace(L,F),k.currentPath.autoClose=!0,k}function h(E){function F(ct,D,z){let B=M(D),X=M(z);ut===0?k.moveTo(B,X):k.lineTo(B,X),ut++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,k=new fn,ut=0;return E.getAttribute("points").replace(L,F),k.currentPath.autoClose=!1,k}function d(E){let F=M(E.getAttribute("cx")||0),L=M(E.getAttribute("cy")||0),k=M(E.getAttribute("r")||0);if(k===0)return null;let ut=new wn;ut.absarc(F,L,k,0,Math.PI*2);let ct=new fn;return ct.subPaths.push(ut),ct}function u(E){let F=M(E.getAttribute("cx")||0),L=M(E.getAttribute("cy")||0),k=M(E.getAttribute("rx")||0),ut=M(E.getAttribute("ry")||0);if(k===0||ut===0)return null;let ct=new wn;ct.absellipse(F,L,k,ut,0,Math.PI*2);let D=new fn;return D.subPaths.push(ct),D}function f(E){let F=M(E.getAttribute("x1")||0),L=M(E.getAttribute("y1")||0),k=M(E.getAttribute("x2")||0),ut=M(E.getAttribute("y2")||0),ct=new fn;return ct.moveTo(F,L),ct.lineTo(k,ut),ct.currentPath.autoClose=!1,ct}function _(E){let F="http://www.w3.org/1999/xlink",L=E.querySelectorAll("linearGradient, radialGradient"),k=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ut=new Map;for(let D of L){let z=D.getAttribute("id");if(!z)continue;let B={type:D.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},X=D.getAttributeNS(F,"href")||D.getAttribute("href")||"";X.startsWith("#")&&(B.href=X.substring(1));for(let at of k)D.hasAttribute(at)&&(B.attrs[at]=D.getAttribute(at));let Z=D.querySelectorAll("stop");if(Z.length>0){B.stops=[];for(let at of Z){let dt=at.getAttribute("stop-color");!dt&&at.style&&(dt=at.style["stop-color"]),dt||(dt="#000");let A=at.getAttribute("stop-opacity");(A===null||A==="")&&at.style&&(A=at.style["stop-opacity"]),A=A===null||A===""||A===void 0?1:Math.max(0,Math.min(1,parseFloat(A)));let C=at.getAttribute("offset")||"0",Y=Math.max(0,Math.min(1,parseFloat(C)/(C.trim().endsWith("%")?100:1)));B.stops.push({offset:Y,color:dt,opacity:A})}}ut.set(z,B)}function ct(D,z){let B=ut.get(D);if(!B||z.has(D))return B;if(z.add(D),B.href&&ut.has(B.href)){let X=ct(B.href,z);if(X){B.stops||(B.stops=X.stops);for(let Z in X.attrs)Z in B.attrs||(B.attrs[Z]=X.attrs[Z])}}return B}for(let D of ut.keys())ct(D,new Set);for(let[D,z]of ut){let at=function(dt){return typeof dt!="string"?0:dt.endsWith("%")?parseFloat(dt)/100:M(dt)},B=z.attrs,X=B.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Z={type:z.type,gradientUnits:X,spreadMethod:B.spreadMethod==="reflect"||B.spreadMethod==="repeat"?B.spreadMethod:"pad",gradientTransform:null,stops:(z.stops||[]).slice().sort((dt,A)=>dt.offset-A.offset)};if(B.gradientTransform&&(Z.gradientTransform=new Yt,g(B.gradientTransform,Z.gradientTransform)),z.type==="linearGradient")Z.x1=B.x1!==void 0?at(B.x1):0,Z.y1=B.y1!==void 0?at(B.y1):0,Z.x2=B.x2!==void 0?at(B.x2):X==="objectBoundingBox"?1:0,Z.y2=B.y2!==void 0?at(B.y2):0;else{let dt=X==="objectBoundingBox"?.5:0,A=X==="objectBoundingBox"?.5:0;Z.cx=B.cx!==void 0?at(B.cx):dt,Z.cy=B.cy!==void 0?at(B.cy):dt,Z.r=B.r!==void 0?at(B.r):A,Z.fx=B.fx!==void 0?at(B.fx):Z.cx,Z.fy=B.fy!==void 0?at(B.fy):Z.cy}j[D]=Z}}function y(E,F){F=Object.assign({},F);let L={};if(E.hasAttribute("class")){let D=E.getAttribute("class").split(/\s/).filter(Boolean).map(z=>z.trim());for(let z=0;z<D.length;z++)L=Object.assign(L,rt.get("."+D[z]))}E.hasAttribute("id")&&(L=Object.assign(L,rt.get("#"+E.getAttribute("id"))));function k(D,z,B){B===void 0&&(B=function(Z){return Z}),E.hasAttribute(D)&&(F[z]=B(E.getAttribute(D))),L[D]&&(F[z]=B(L[D])),E.style&&E.style[D]!==""&&(F[z]=B(E.style[D]))}function ut(D){return Math.max(0,Math.min(1,M(D)))}function ct(D){return Math.max(0,M(D))}return k("color","color"),k("fill","fill"),k("fill-opacity","fillOpacity",ut),k("fill-rule","fillRule"),k("opacity","opacity",ut),k("stroke","stroke"),k("stroke-opacity","strokeOpacity",ut),k("stroke-width","strokeWidth",ct),k("stroke-linejoin","strokeLineJoin"),k("stroke-linecap","strokeLineCap"),k("stroke-miterlimit","strokeMiterLimit",ct),k("visibility","visibility"),k("display","display"),F}function p(E,F){return E-(F-E)}function m(E,F,L){if(typeof E!="string")throw new TypeError("Invalid input: "+typeof E);let k={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ut=0,ct=1,D=2,z=3,B=ut,X=!0,Z="",at="",dt=[];function A(mt,At,Bt){let _t=new SyntaxError('Unexpected character "'+mt+'" at index '+At+".");throw _t.partial=Bt,_t}function C(){Z!==""&&(at===""?dt.push(Number(Z)):dt.push(Number(Z)*Math.pow(10,Number(at)))),Z="",at=""}let Y,w=E.length;for(let mt=0;mt<w;mt++){if(Y=E[mt],Array.isArray(F)&&F.includes(dt.length%L)&&k.FLAGS.test(Y)){B=ct,Z=Y,C();continue}if(B===ut){if(k.WHITESPACE.test(Y))continue;if(k.DIGIT.test(Y)||k.SIGN.test(Y)){B=ct,Z=Y;continue}if(k.POINT.test(Y)){B=D,Z=Y;continue}k.COMMA.test(Y)&&(X&&A(Y,mt,dt),X=!0)}if(B===ct){if(k.DIGIT.test(Y)){Z+=Y;continue}if(k.POINT.test(Y)){Z+=Y,B=D;continue}if(k.EXP.test(Y)){B=z;continue}k.SIGN.test(Y)&&Z.length===1&&k.SIGN.test(Z[0])&&A(Y,mt,dt)}if(B===D){if(k.DIGIT.test(Y)){Z+=Y;continue}if(k.EXP.test(Y)){B=z;continue}k.POINT.test(Y)&&Z[Z.length-1]==="."&&A(Y,mt,dt)}if(B===z){if(k.DIGIT.test(Y)){at+=Y;continue}if(k.SIGN.test(Y)){if(at===""){at+=Y;continue}at.length===1&&k.SIGN.test(at)&&A(Y,mt,dt)}}k.WHITESPACE.test(Y)?(C(),B=ut,X=!1):k.COMMA.test(Y)?(C(),B=ut,X=!0):k.SIGN.test(Y)?(C(),B=ct,Z=Y):k.POINT.test(Y)?(C(),B=D,Z=Y):A(Y,mt,dt)}return C(),dt}let b=["mm","cm","in","pt","pc","px"],P={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function M(E){let F="px";if(typeof E=="string"||E instanceof String)for(let k=0,ut=b.length;k<ut;k++){let ct=b[k];if(E.endsWith(ct)){F=ct,E=E.substring(0,E.length-ct.length);break}}let L;return F==="px"&&e.defaultUnit!=="px"?L=P.in[e.defaultUnit]/e.defaultDPI:(L=P[F][e.defaultUnit],L<0&&(L=P[F].in*e.defaultDPI)),L*parseFloat(E)}function I(E){if(!(E.hasAttribute("transform")||E.nodeName==="use"&&(E.hasAttribute("x")||E.hasAttribute("y"))))return null;let F=T(E);return nt.length>0&&F.premultiply(nt[nt.length-1]),St.copy(F),nt.push(F),F}function T(E){let F=new Yt;if(E.nodeName==="use"&&(E.hasAttribute("x")||E.hasAttribute("y"))){let L=M(E.getAttribute("x")||0),k=M(E.getAttribute("y")||0);F.makeTranslation(L,k)}return E.hasAttribute("transform")&&g(E.getAttribute("transform"),F),F}function g(E,F){let L=G,k=E.split(")");for(let ut=k.length-1;ut>=0;ut--){let ct=k[ut].trim();if(ct==="")continue;let D=ct.indexOf("("),z=ct.length;if(D>0&&D<z){let B=ct.slice(ut>0&&ct[0]===","?1:0,D).trim(),X=m(ct.slice(D+1));switch(L.identity(),B){case"translate":if(X.length>=1){let Z=X[0],at=0;X.length>=2&&(at=X[1]),L.makeTranslation(Z,at)}break;case"rotate":if(X.length>=1){let Z=0,at=0,dt=0;Z=X[0]*Math.PI/180,X.length>=3&&(at=X[1],dt=X[2]),lt.makeTranslation(-at,-dt),xt.makeRotation(Z),Ct.multiplyMatrices(xt,lt),lt.makeTranslation(at,dt),L.multiplyMatrices(lt,Ct)}break;case"scale":if(X.length>=1){let Z=X[0],at=Z;X.length>=2&&(at=X[1]),L.makeScale(Z,at)}break;case"skewX":X.length===1&&L.set(1,Math.tan(X[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":X.length===1&&L.set(1,0,0,Math.tan(X[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":X.length===6&&L.set(X[0],X[2],X[4],X[1],X[3],X[5],0,0,1);break}F.premultiply(L)}}return F}function S(E,F){function L(D){st.set(D.x,D.y,1).applyMatrix3(F),D.set(st.x,st.y)}function k(D){let z=D.xRadius,B=D.yRadius,X=Math.cos(D.aRotation),Z=Math.sin(D.aRotation),at=new q(z*X,z*Z,0),dt=new q(-B*Z,B*X,0),A=at.applyMatrix3(F),C=dt.applyMatrix3(F),Y=G.set(A.x,C.x,0,A.y,C.y,0,0,0,1),w=lt.copy(Y).invert(),Bt=xt.copy(w).transpose().multiply(w).elements,_t=J(Bt[0],Bt[1],Bt[4]),jt=Math.sqrt(_t.rt1),zt=Math.sqrt(_t.rt2);if(D.xRadius=1/jt,D.yRadius=1/zt,D.aRotation=Math.atan2(_t.sn,_t.cs),!((D.aEndAngle-D.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let R=lt.set(jt,0,0,0,zt,0,0,0,1),x=xt.set(_t.cs,_t.sn,0,-_t.sn,_t.cs,0,0,0,1),$=R.multiply(x).multiply(Y),yt=pt=>{let{x:Et,y:Rt}=new q(Math.cos(pt),Math.sin(pt),0).applyMatrix3($);return Math.atan2(Rt,Et)};D.aStartAngle=yt(D.aStartAngle),D.aEndAngle=yt(D.aEndAngle),V(F)&&(D.aClockwise=!D.aClockwise)}}function ut(D){let z=W(F),B=K(F);D.xRadius*=z,D.yRadius*=B;let X=z>Number.EPSILON?Math.atan2(F.elements[1],F.elements[0]):Math.atan2(-F.elements[3],F.elements[4]);D.aRotation+=X,V(F)&&(D.aStartAngle*=-1,D.aEndAngle*=-1,D.aClockwise=!D.aClockwise)}let ct=E.subPaths;for(let D=0,z=ct.length;D<z;D++){let X=ct[D].curves;for(let Z=0;Z<X.length;Z++){let at=X[Z];at.isLineCurve?(L(at.v1),L(at.v2)):at.isCubicBezierCurve?(L(at.v0),L(at.v1),L(at.v2),L(at.v3)):at.isQuadraticBezierCurve?(L(at.v0),L(at.v1),L(at.v2)):at.isEllipseCurve&&(Wt.set(at.aX,at.aY),L(Wt),at.aX=Wt.x,at.aY=Wt.y,N(F)?k(at):ut(at))}}}function V(E){let F=E.elements;return F[0]*F[4]-F[1]*F[3]<0}function N(E){let F=E.elements,L=F[0]*F[3]+F[1]*F[4];if(L===0)return!1;let k=W(E),ut=K(E);return Math.abs(L/(k*ut))>Number.EPSILON}function W(E){let F=E.elements;return Math.sqrt(F[0]*F[0]+F[1]*F[1])}function K(E){let F=E.elements;return Math.sqrt(F[3]*F[3]+F[4]*F[4])}function O(E){let F=E.elements,L=F[0]*F[4]-F[1]*F[3];return Math.sqrt(Math.abs(L))}function J(E,F,L){let k,ut,ct,D,z,B=E+L,X=E-L,Z=Math.sqrt(X*X+4*F*F);return B>0?(k=.5*(B+Z),z=1/k,ut=E*z*L-F*z*F):B<0?ut=.5*(B-Z):(k=.5*Z,ut=-.5*Z),X>0?ct=X+Z:ct=X-Z,Math.abs(ct)>2*Math.abs(F)?(z=-2*F/ct,D=1/Math.sqrt(1+z*z),ct=z*D):Math.abs(F)===0?(ct=1,D=0):(z=-.5*ct/F,ct=1/Math.sqrt(1+z*z),D=z*ct),X>0&&(z=ct,ct=-D,D=z),{rt1:k,rt2:ut,cs:ct,sn:D}}let Q=[],rt=new Map,j=Object.create(null),nt=[],G=new Yt,lt=new Yt,xt=new Yt,Ct=new Yt,Wt=new gt,st=new q,St=new Yt,Dt=new DOMParser().parseFromString(t,"image/svg+xml");return _(Dt),Dt.querySelectorAll("style").forEach(r),n(Dt.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:Q,gradients:j,xml:Dt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=Mu.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=jg(o,t)}let a=new $e({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:ke,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(Mu.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new $e({color:new te().setStyle(e.stroke,sr),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:ke,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new Be;return l.setAttribute("position",new ue(r,3)),l.setAttribute("normal",new ue(a,3)),l.setAttribute("uv",new ue(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new gt,h=new gt,d=new gt,u=new gt,f=new gt,_=new gt,y=new gt,p=new gt,m=new gt,b=new gt,P=new gt,M=new gt,I=new gt,T=new gt,g=new gt,S=new gt,V=new gt;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=D(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new gt(t[0].x+s,t[0].y)]);let W=t.length;if(W<2)return 0;let K=t[0].equals(t[W-1]),O,J=t[0],Q,rt=e.strokeWidth/2,j=1/(W-1),nt=0,G,lt,xt,Ct,Wt=!1,st=0,St=l*3,Dt=l*2;bt(t[0],t[1],c).multiplyScalar(rt),p.copy(t[0]).sub(c),m.copy(t[0]).add(c),b.copy(p),P.copy(m);for(let z=1;z<W;z++){O=t[z],z===W-1?K?Q=t[1]:Q=void 0:Q=t[z+1];let B=c;if(bt(J,O,B),d.copy(B).multiplyScalar(rt),M.copy(O).sub(d),I.copy(O).add(d),G=nt+j,lt=!1,Q!==void 0){bt(O,Q,h),d.copy(h).multiplyScalar(rt),T.copy(O).sub(d),g.copy(O).add(d),xt=!0,d.subVectors(Q,J),B.dot(d)<0&&(xt=!1),z===1&&(Wt=xt),d.subVectors(Q,O),d.normalize();let X=Math.abs(B.dot(d));if(X>Number.EPSILON){let Z=rt/X;d.multiplyScalar(-Z),u.subVectors(O,J),f.copy(u).setLength(Z).add(d),S.copy(f).negate();let at=f.length(),dt=u.length();u.divideScalar(dt),_.subVectors(Q,O);let A=_.length();if(_.divideScalar(A),-u.dot(S)<dt&&_.dot(S)<A&&(lt=!0),V.copy(f).add(O),S.add(O),lt){let C=xt?m:p,Y=(V.x-C.x)*(S.y-C.y)-(V.y-C.y)*(S.x-C.x);(xt&&Y<0||!xt&&Y>0)&&S.copy(C)}switch(Ct=!1,lt?xt?(g.copy(S),I.copy(S)):(T.copy(S),M.copy(S)):L(),e.strokeLineJoin){case"bevel":k(xt,lt,G);break;case"round":ut(xt,lt),xt?F(O,M,T,G,0):F(O,g,I,G,1);break;default:let C=rt*e.strokeMiterLimit/at;if(C<1)if(e.strokeLineJoin!=="miter-clip"){k(xt,lt,G);break}else ut(xt,lt),xt?(_.subVectors(V,M).multiplyScalar(C).add(M),y.subVectors(V,T).multiplyScalar(C).add(T),E(M,G,0),E(_,G,0),E(O,G,.5),E(O,G,.5),E(_,G,0),E(y,G,0),E(O,G,.5),E(y,G,0),E(T,G,0)):(_.subVectors(V,I).multiplyScalar(C).add(I),y.subVectors(V,g).multiplyScalar(C).add(g),E(I,G,1),E(O,G,.5),E(_,G,1),E(O,G,.5),E(y,G,1),E(_,G,1),E(O,G,.5),E(g,G,1),E(y,G,1));else lt?(xt?(E(m,nt,1),E(p,nt,0),E(V,G,0),E(m,nt,1),E(V,G,0),E(S,G,1)):(E(m,nt,1),E(p,nt,0),E(V,G,1),E(p,nt,0),E(S,G,0),E(V,G,1)),xt?T.copy(V):g.copy(V)):xt?(E(M,G,0),E(V,G,0),E(O,G,.5),E(O,G,.5),E(V,G,0),E(T,G,0)):(E(I,G,1),E(O,G,.5),E(V,G,1),E(O,G,.5),E(g,G,1),E(V,G,1)),Ct=!0;break}}else L()}else L();!K&&z===W-1&&ct(t[0],b,P,xt,!0,nt),nt=G,J=O,p.copy(T),m.copy(g)}if(!K)ct(O,M,I,xt,!1,G);else if(lt&&r){let z=V,B=S;Wt!==xt&&(z=S,B=V),xt?(Ct||Wt)&&(B.toArray(r,0),B.toArray(r,9),Ct&&z.toArray(r,3)):(Ct||!Wt)&&(B.toArray(r,3),B.toArray(r,9),Ct&&z.toArray(r,0))}if(r){let z=[new gt,new gt,new gt],B=l*3;for(let X=B;X<St;X+=9)z[0].set(r[X],r[X+1]),z[1].set(r[X+3],r[X+4]),z[2].set(r[X+6],r[X+7]),Ye.area(z)<0&&(r[X+3]=z[0].x,r[X+4]=z[0].y)}return st;function bt(z,B,X){return X.subVectors(B,z),X.set(-X.y,X.x).normalize()}function E(z,B,X){r&&(r[St]=z.x,r[St+1]=z.y,r[St+2]=0,a&&(a[St]=0,a[St+1]=0,a[St+2]=1),St+=3,o&&(o[Dt]=B,o[Dt+1]=X,Dt+=2)),st+=3}function F(z,B,X,Z,at){c.copy(B).sub(z).normalize(),h.copy(X).sub(z).normalize();let dt=Math.PI,A=c.dot(h);Math.abs(A)<1&&(dt=Math.abs(Math.acos(A))),dt/=n,d.copy(B);for(let C=0,Y=n-1;C<Y;C++)u.copy(d).rotateAround(z,dt),E(d,Z,at),E(u,Z,at),E(z,Z,.5),d.copy(u);E(d,Z,at),E(X,Z,at),E(z,Z,.5)}function L(){E(m,nt,1),E(p,nt,0),E(M,G,0),E(m,nt,1),E(M,G,0),E(I,G,1)}function k(z,B,X){B?z?(E(m,nt,1),E(p,nt,0),E(M,G,0),E(m,nt,1),E(M,G,0),E(S,G,1),E(M,X,0),E(T,X,0),E(S,X,.5)):(E(m,nt,1),E(p,nt,0),E(I,G,1),E(p,nt,0),E(S,G,0),E(I,G,1),E(I,X,1),E(S,X,0),E(g,X,1)):z?(E(M,X,0),E(T,X,0),E(O,X,.5)):(E(I,X,1),E(O,X,.5),E(g,X,1))}function ut(z,B){B&&(z?(E(m,nt,1),E(p,nt,0),E(M,G,0),E(m,nt,1),E(M,G,0),E(S,G,1),E(M,nt,0),E(O,G,.5),E(S,G,1),E(O,G,.5),E(T,nt,0),E(S,G,1)):(E(m,nt,1),E(p,nt,0),E(I,G,1),E(p,nt,0),E(S,G,0),E(I,G,1),E(I,nt,1),E(S,G,0),E(O,G,.5),E(O,G,.5),E(S,G,0),E(g,nt,1)))}function ct(z,B,X,Z,at,dt){switch(e.strokeLineCap){case"round":at?F(z,X,B,dt,.5):F(z,B,X,dt,.5);break;case"square":if(at)c.subVectors(B,z),h.set(c.y,-c.x),d.addVectors(c,h).add(z),u.subVectors(h,c).add(z),Z?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(X,z),h.set(c.y,-c.x),d.addVectors(c,h).add(z),u.subVectors(h,c).add(z);let A=r.length;Z?(d.toArray(r,A-3),u.toArray(r,A-6),u.toArray(r,A-12)):(u.toArray(r,A-6),d.toArray(r,A-3),u.toArray(r,A-12))}break;default:break}}function D(z){let B=!1;for(let Z=1,at=z.length-1;Z<at;Z++)if(z[Z].distanceTo(z[Z+1])<s){B=!0;break}if(!B)return z;let X=[];X.push(z[0]);for(let Z=1,at=z.length-1;Z<at;Z++)z[Z].distanceTo(z[Z+1])>=s&&X.push(z[Z]);return X.push(z[z.length-1]),X}}},vu=/^\s*currentcolor\s*$/i,Mu=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function jg(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=t_(t,n),r===null))return null;function a(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,e,0);Su(u,i.stops),d.fillStyle=u,d.fillRect(0,0,e,1);let f=new q,_=new q;a(i.x1,i.y1,f),a(i.x2,i.y2,_);let y=_.x-f.x,p=_.y-f.y,m=y*y+p*p||1e-20,b=y/m,P=p/m,M=-(b*f.x+P*f.y);l=new Yt().set(b,P,M,0,0,.5,0,0,1)}else{let{cx:d,cy:u,fx:f,fy:_,r:y}=i;if(y<=0)return null;o.width=e,o.height=e;let p=o.getContext("2d"),m=d-y,b=u-y,P=2*y,M=e/P;p.setTransform(M,0,0,M,-m*M,-b*M);let I=p.createRadialGradient(f,_,0,d,u,y);Su(I,i.stops),p.fillStyle=I,p.fillRect(m,b,P,P);let T=n?n.clone():new Yt;if(s&&T.multiply(new Yt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&T.multiply(i.gradientTransform),T.determinant()===0)return null;l=new Yt().set(1/P,0,-m/P,0,1/P,-b/P,0,0,1).multiply(T.invert())}let c=new Kn(o);c.colorSpace=sr,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?zi:i.spreadMethod==="repeat"?Bi:tn;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=Re),c}function t_(i,t){let e=t?t.clone().invert():null,n=new gt,s=new ji;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Su(i,t){let e=new te;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,sr);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(sr));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var rr=new q;function sn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;rr.copy(t),rr[n]=0,rr.normalize();let c=.5*a/(a+o),h=1-rr.angleTo(i)/l;return Math.sign(rr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var os=class i extends dn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,h=new q(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,y=new q,p=.5/a;for(let m=0,b=0;m<d.length;m+=3,b+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/_)){case 0:y.set(1,0,0),f[b+0]=sn(y,c,"z","y",r,n),f[b+1]=1-sn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[b+0]=1-sn(y,c,"z","y",r,n),f[b+1]=1-sn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[b+0]=1-sn(y,c,"x","z",r,t),f[b+1]=sn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[b+0]=1-sn(y,c,"x","z",r,t),f[b+1]=1-sn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[b+0]=1-sn(y,c,"x","y",r,t),f[b+1]=1-sn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[b+0]=sn(y,c,"x","y",r,t),f[b+1]=1-sn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var bu="data:image/webp;base64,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";var Tu="data:image/webp;base64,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";var wu="data:image/webp;base64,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";var Eu="data:image/webp;base64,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";var Au=["11111110011011001010101111111","10000010110000110110101000001","10111010100111000001001011101","10111010100100000101001011101","10111010110111011011101011101","10000010101011001110001000001","11111110101010101010101111111","00000000111100110001000000000","11001010101001101111001101001","00011001011101101111111100110","10010110100110110110110011110","11101101100100011100011101100","11111111101101000000111101111","11111101100001001010010100111","01001110001011011100001111011","00011000010011101100000011101","11010010001101000011000010110","11111101001000001000010111110","10110111000100001001110001011","11100100011010110100110001100","10111011001101111000111111001","00000000011000001100100010011","11111110010010001110101010110","10000010000111111000100010000","10111010101101000110111111100","10111010010010010000000011110","10111010011001011101111011001","10000010110001111010101010110","11111110111110111010010000000"];var jl={width:377.8,letters:[{c:"S",x:0,w:72.2,d:"M36.30-70Q49.50-70 58-64.65Q66.50-59.30 66.70-48.80L66.70-47.60L46-47.60L46-48Q46-51 43.80-53Q41.60-55 37.10-55Q32.70-55 30.35-53.70Q28-52.40 28-50.50Q28-47.80 31.20-46.50Q34.40-45.20 41.50-43.80Q49.80-42.10 55.15-40.25Q60.50-38.40 64.50-34.20Q68.50-30 68.60-22.80Q68.60-10.60 60.35-4.70Q52.10 1.20 38.30 1.20Q22.20 1.20 13.25-4.20Q4.30-9.60 4.30-23.30L25.20-23.30Q25.20-18.10 27.90-16.35Q30.60-14.60 36.30-14.60Q40.50-14.60 43.25-15.50Q46-16.40 46-19.20Q46-21.70 42.95-22.95Q39.90-24.20 33-25.60Q24.60-27.40 19.10-29.35Q13.60-31.30 9.50-35.80Q5.40-40.30 5.40-48Q5.40-59.30 14.15-64.65Q22.90-70 36.30-70"},{c:"O",x:72.2,w:83.3,d:"M41.60-70Q59.40-70 69.10-60.90Q78.80-51.80 78.80-34.40Q78.80-17 69.10-7.90Q59.40 1.20 41.60 1.20Q23.80 1.20 14.15-7.85Q4.50-16.90 4.50-34.40Q4.50-51.90 14.15-60.95Q23.80-70 41.60-70M41.60-53.50Q34.50-53.50 30.80-49.20Q27.10-44.90 27.10-37.60L27.10-31.20Q27.10-23.90 30.80-19.60Q34.50-15.30 41.60-15.30Q48.70-15.30 52.45-19.60Q56.20-23.90 56.20-31.20L56.20-37.60Q56.20-44.90 52.45-49.20Q48.70-53.50 41.60-53.50"},{c:"L",x:155.5,w:66.7,d:"M7.40 0L7.40-68.80L29.50-68.80L29.50-17.60L64.80-17.60L64.80 0"},{c:"A",x:222.2,w:77.8,d:"M76.90 0L53.50 0L50.60-9.70L26.50-9.70L23.60 0L1 0L26.10-68.80L51.80-68.80L76.90 0M38.40-49.60L31.10-25.10L46-25.10L38.80-49.60"},{c:"R",x:300,w:77.8,d:"M72.70-47.70Q72.70-41.40 69.30-36.30Q65.90-31.20 59.40-28.80L74.70 0L49.90 0L37.70-25.10L29.50-25.10L29.50 0L7.40 0L7.40-68.80L49.50-68.80Q56.90-68.80 62.15-65.95Q67.40-63.10 70.05-58.25Q72.70-53.40 72.70-47.70M50.20-46.80Q50.20-49.50 48.40-51.30Q46.60-53.10 44-53.10L29.50-53.10L29.50-40.40L44-40.40Q46.60-40.40 48.40-42.25Q50.20-44.10 50.20-46.80"}]};var tc="#FFCC00",uo="#111111",ri=i=>document.querySelector(i),Pu=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Iu=i=>i*i*(3-2*i),We=(i,t,e)=>Pu((i-t)/(e-t)),fo=matchMedia("(prefers-reduced-motion: reduce)"),o_=ri(".hero"),Lu=[...document.querySelectorAll(".passo")],l_=ri(".passos"),nc=ri(".prova"),po=ri(".final"),Ru=ri(".topo"),c_=ri(".fundo-amarelo"),Cu=ri(".cena-b-quadro"),ec=scrollY;function mo(){let i=innerHeight,t=l_.getBoundingClientRect(),e=nc.getBoundingClientRect(),n=e.top<=0?i*2:Math.max(0,t.top);c_.style.transform=`translateY(${n}px)`,Ru.classList.toggle("escuro",t.top<36&&e.bottom>36);let s=scrollY,r=po.getBoundingClientRect();Math.abs(s-ec)>4&&(Ru.classList.toggle("some",s>ec&&s>i*.5&&r.top>0),ec=s),[o_,...Lu].forEach(o=>{let l=o.getBoundingClientRect().bottom;l<-50||l>i*2||(o.querySelector(".hero-texto,.passo-texto").style.opacity=document.documentElement.classList.contains("sem-3d")?1:1-We(l,i*.94,i*.72))});let a=Cu.getBoundingClientRect();fo.matches||Cu.style.setProperty("--p",Iu(We(a.top,i*.85,i*.12)).toFixed(4))}function h_(){let i=scrollY,t=innerHeight,e=s=>s.getBoundingClientRect().top+i;if(nc.getBoundingClientRect().bottom<t){let s=e(po)-t*.6,r=e(po)+po.offsetHeight-t;return 5+We(i,s,s+(r-s)*.85)}let n=[[0,0]];Lu.forEach((s,r)=>{let a=e(s);n.push([a,r+1],[a+s.offsetHeight-t,r+1.5])});for(let s=1;s<n.length;s++)if(i<=n[s][0])return n[s-1][1]+We(i,n[s-1][0],n[s][0])*(n[s][1]-n[s-1][1]);return 4.5}var u_=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});async function d_(){let i=ri("#cena"),t=new oo({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),[e,n,s,r]=await Promise.all([bu,Tu,wu,Eu].map(u_));await Promise.allSettled([document.fonts.load('60px "Archivo Black"'),document.fonts.load("800 60px Inter")]);let a=matchMedia("(max-width: 860px)");t.shadowMap.enabled=!0,t.shadowMap.type=gi,t.toneMapping=Xs;let o=t.capabilities.getMaxAnisotropy(),l=new Xi,c=new Fe(30,1,.1,60);{let A=new Xi;A.background=new te(723723);let C=(w,mt,At,Bt,_t,jt,zt)=>{let Vt=new De(new Vn(At,Bt),new $e({color:new te(w).multiplyScalar(mt),side:ke}));Vt.position.set(_t,jt,zt),Vt.lookAt(0,0,0),A.add(Vt)};C("#ffffff",5,5,2.5,0,7,2),C("#ffffff",3,1.4,6,-7,1,3),C("#ffffff",1.5,7,5,1,2,7),C("#ffc400",9,1.2,7,7,1,-2),C("#ffc400",5,1,6,-6,1,-5);let Y=new ss(t);l.environment=Y.fromScene(A,.03).texture,Y.dispose()}let h=new Ki(16777215,1.9);h.position.set(-2.5,6,5),h.castShadow=!0,h.shadow.mapSize.setScalar(a.matches?1024:2048),h.shadow.radius=7,h.shadow.bias=-6e-4,h.shadow.normalBias=.02,Object.assign(h.shadow.camera,{left:-5,right:5,top:5,bottom:-4,near:1,far:18}),l.add(h);let d=new Ki(16761856,3.2);d.position.set(4,2.5,-5),l.add(d);let u=-1.75,f=new De(new Vn(40,40),new ks({opacity:.3}));f.rotation.x=-Math.PI/2,f.position.y=u,f.receiveShadow=!0,l.add(f);let _=new Ve;{let A=document.createElement("canvas");A.width=A.height=512;let C=A.getContext("2d"),Y=C.createRadialGradient(256,256,0,256,256,256);Y.addColorStop(0,"rgba(255,196,0,.42)"),Y.addColorStop(.45,"rgba(255,190,0,.16)"),Y.addColorStop(1,"rgba(255,190,0,0)"),C.fillStyle=Y,C.fillRect(0,0,512,512);let w=new De(new Vn(9,9),new $e({map:new Kn(A),transparent:!0,depthWrite:!1,toneMapped:!1})),mt=new De(new zs(1.95,.014,10,160),new $e({color:tc,transparent:!0,toneMapped:!1}));mt.position.z=.02,_.add(w,mt),_.position.set(.35,.1,-2.6),l.add(_)}let y=(A,C,Y)=>{let w=new Qn,mt=-A/2,At=-C/2;return w.moveTo(mt+Y,At),w.lineTo(mt+A-Y,At),w.absarc(mt+A-Y,At+Y,Y,-Math.PI/2,0),w.lineTo(mt+A,At+C-Y),w.absarc(mt+A-Y,At+C-Y,Y,0,Math.PI/2),w.lineTo(mt+Y,At+C),w.absarc(mt+Y,At+C-Y,Y,Math.PI/2,Math.PI),w.lineTo(mt,At+Y),w.absarc(mt+Y,At+Y,Y,Math.PI,Math.PI*1.5),w},p=(A,C,Y)=>{let w=new Bs(y(A,C,Y),24),mt=w.attributes.position,At=w.attributes.uv;for(let Bt=0;Bt<mt.count;Bt++)At.setXY(Bt,mt.getX(Bt)/A+.5,mt.getY(Bt)/C+.5);return w},m=(A,C,Y,w,mt)=>{let At=new $i(y(A-2*mt,C-2*mt,w-mt),{depth:Y-2*mt,bevelEnabled:!0,bevelSize:mt,bevelThickness:mt,bevelSegments:5,curveSegments:20});return At.translate(0,0,-(Y-2*mt)/2),At},b=A=>{let C=new Kn(A);return C.colorSpace=Ae,C.anisotropy=o,C},P=(A,C)=>{let Y=document.createElement("canvas");return Y.width=A,Y.height=C,Y},M=(A,C,Y,w=!0)=>{let mt=new De(A,C);return mt.castShadow=w,Y.add(mt),mt},I=new Ve,T=1.34,g=T*2532/1170,S=new Ge({color:2368548,roughness:.46,metalness:.5}),V=new Ge({color:328965,roughness:.25,metalness:.2});M(m(T+.13,g+.13,.17,.235,.035),S,I),M(p(T+.075,g+.075,.205),V,I,!1).position.z=.0855;let N=P(780,1688),W=N.getContext("2d"),K=b(N),O=new $e({map:K,toneMapped:!1});M(p(T,g,.17),O,I,!1).position.z=.088,[[-1,.62,.16],[-1,.3,.28],[-1,-.06,.28],[1,.25,.42]].forEach(([A,C,Y])=>{M(new os(.03,Y,.06,3,.012),S,I,!1).position.set(A*(T/2+.068),C,0)});{M(m(.6,.6,.05,.16,.015),S,I).position.set(.36,g/2-.36,-.1);let C=new Ge({color:2763306,roughness:.25,metalness:.9});[[.22,.14],[.22,-.14],[-.02,0]].forEach(([Y,w])=>{let mt=M(new Ps(.115,.115,.05,36),C,I,!1);mt.rotation.x=Math.PI/2,mt.position.set(.26+Y,g/2-.36+w,-.135);let At=M(new Yi(.082,36),V,I,!1);At.rotation.y=Math.PI,At.position.set(.26+Y,g/2-.36+w,-.1605)})}let J=P(276,276);J.getContext("2d").drawImage(r,0,0);let Q=b(J),rt=(A,C)=>M(new Yi(A/2,48),new $e({map:Q,transparent:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),C,!1);{let A=rt(.62,I);A.rotation.y=Math.PI,A.position.set(0,-.1,-.0865)}l.add(I);let j=document.createElementNS("http://www.w3.org/2000/svg","path"),nt="M330 1925 C350 1800 400 1640 430 1650 C465 1665 385 1880 350 1905 C330 1918 325 1870 390 1840 C440 1815 460 1850 445 1885 C430 1920 485 1915 505 1850 C500 1905 520 1925 545 1870 C550 1845 565 1850 560 1885 C560 1920 590 1905 605 1860 C615 1835 640 1840 632 1865 C612 1920 650 1925 680 1870 C720 1780 745 1690 725 1690 C700 1700 680 1910 705 1912 C745 1910 760 1850 790 1850 C815 1855 780 1915 805 1912 C840 1905 870 1870 930 1850";j.setAttribute("d",nt);let G=new Path2D(nt),lt=j.getTotalLength(),xt="";function Ct(A,C){let Y=A+":"+(A===3?+(C>.02):Math.round(C*160));if(Y===xt)return;xt=Y;let w=W;if(w.setTransform(1,0,0,1,0,0),w.drawImage([e,n,s][A-1],0,0,780,1688),w.scale(780/1170,1688/2532),A===1){let mt=1060+550*(.5-.5*Math.cos(C*Math.PI*3)),At=w.createLinearGradient(0,mt-90,0,mt+90);At.addColorStop(0,"rgba(255,204,0,0)"),At.addColorStop(.5,"rgba(255,204,0,.55)"),At.addColorStop(1,"rgba(255,204,0,0)"),w.fillStyle=At,w.fillRect(249,Math.max(997,mt-90),672,Math.min(1669,mt+90)-Math.max(997,mt-90)),w.fillStyle=tc,w.beginPath(),w.roundRect(201,mt-6,768,12,6),w.fill()}if(A===2){let mt=We(C,.02,.72);mt>0&&(w.save(),w.strokeStyle=uo,w.lineWidth=9,w.lineCap=w.lineJoin="round",w.setLineDash([lt*mt,lt*2]),w.stroke(G),w.restore());let At=18*Math.sin(We(C,.78,1)*Math.PI);if(At>.5){let Bt=.6666666666666666;w.fillStyle="#F5F5F5",w.fillRect(50,2244,1070,212),w.fillStyle=uo,w.beginPath(),w.roundRect(60,2250+At,1050,201-At,54),w.fill(),w.save(),w.beginPath(),w.roundRect(60,2250+At,1050,181,54),w.clip(),w.drawImage(n,60*Bt,2250*Bt,1050*Bt,181*Bt,60,2250+At,1050,181),w.restore()}}A===3&&C>.02&&(w.fillStyle="#fff",w.fillRect(110,1270,950,260)),K.needsUpdate=!0}let Wt=new Ve;{let Y=new Ve;Y.position.y=1.4/2+.06,Y.rotation.x=-.12,Wt.add(Y),M(m(1,1.4,.07,.1,.018),new Ge({color:16052972,roughness:.35}),Y);let w=P(1e3,1400),mt=w.getContext("2d");mt.fillStyle="#fbfaf6",mt.fillRect(0,0,1e3,1400),mt.fillStyle=uo,mt.beginPath(),mt.roundRect(90,100,820,210,105),mt.fill(),mt.drawImage(r,118,123,164,164),mt.fillStyle=tc,mt.font='62px "Archivo Black"',mt.textBaseline="middle",mt.fillText("Z\xC9 RECEBEDOR",312,209,550);let At=26,Bt=29*At,_t=(1e3-Bt)/2,jt=450;mt.fillStyle=uo,Au.forEach((x,$)=>[...x].forEach((yt,pt)=>{yt==="1"&&mt.fillRect(_t+pt*At,jt+$*At,At+.5,At+.5)}));let zt=b(w),Vt=new Ge({map:zt,roughness:.45,emissive:16777215,emissiveMap:zt,emissiveIntensity:.4});M(p(1-.04,1.4-.04,.085),Vt,Y,!1).position.z=.0358,M(new os(1*.8,.07,.42,3,.02),new Ge({color:1710618,roughness:.5}),Wt).position.set(0,.035,-.04)}l.add(Wt);let st=new Ve;{let w=P(512,512),mt=w.getContext("2d");mt.fillStyle="#c58f55",mt.fillRect(0,0,512,512);let At=7,Bt=()=>(At=At*16807%2147483647)/2147483647;for(let Vt=0;Vt<9e3;Vt++)mt.fillStyle=Bt()>.5?"rgba(255,225,175,.10)":"rgba(75,40,10,.10)",mt.fillRect(Bt()*512,Bt()*512,2+Bt()*14,1);let _t=new Ge({map:b(w),roughness:.92});M(new os(1.05,.72,.85,2,.012),_t,st).position.y=.72/2;let jt=new Ge({color:1315860,roughness:.38});M(new dn(.17,.006,.85+.008),jt,st,!1).position.y=.72+.002,[1,-1].forEach(Vt=>M(new dn(.17,.2,.006),jt,st,!1).position.set(0,.72-.098,Vt*(.85/2+.002))),rt(.36,st).position.set(-.29,.29,.85/2+.004),st.traverse(Vt=>{Vt.receiveShadow=!0})}l.add(st);let St=new Ve,Dt=[];{let C=new Ge({color:1118481,roughness:.35,metalness:.1}),Y=new Ge({color:10123008,roughness:.6}),w=new ho;jl.letters.forEach(mt=>{let{paths:At}=w.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${mt.d}"/></svg>`),Bt=new $i(At.flatMap(jt=>jt.toShapes()),{depth:16,bevelEnabled:!0,bevelSize:.7,bevelThickness:.9,bevelSegments:3,curveSegments:14});Bt.translate(-mt.w/2,35,0),Bt.scale(.0108,.0108,.0108),Bt.rotateX(Math.PI);let _t=M(Bt,[C,Y],St);_t.userData.x=(mt.x+mt.w/2-jl.width/2)*.0108,Dt.push(_t)})}l.add(St);let bt=Math.PI*2,E=[[0,[-.75,.1,0,-.04,.32,.07],[.75,0,.35,-.3],[1.75,0,-.1,-.5],[.55,9.6],-.15],[.5,[-.55,.3,0,0,.3+bt/2,0],[1.2,.25,-.7,-.3+bt/2],[-1.15,.15,.75,-.5+bt/2],[.9,10.6],-.1],[1,[-1.3,4.6,-.6,0,.5+bt,.05],[0,0,1.1,-.18+bt],[1.5,0,-.9,-.5+bt],[-.35,6.4],-.98],[1.5,[-1.3,4.6,-.6,0,.5+bt,.05],[0,0,1.3,.14+bt],[1.5,0,-.9,-.42+bt],[-.45,6],-.98],[2,[-.62,.05,1.3,-.05,.38+bt,.05],[1.05,0,-.5,-.22+bt],[2.7,0,-1.9,-.5+bt],[.3,9],-.12],[2.5,[-.5,.05,1.3,-.05,.28+bt,.03],[1.02,0,-.5,-.2+bt],[2.7,0,-1.9,-.45+bt],[.3,8.8],-.12],[3,[0,.05,.6,-.1,-.24+2*bt,-.03],[4.6,0,-2,-.6+bt],[6,0,-3,-.4+bt],[.15,7.6],-.06],[3.5,[0,.05,.6,-.1,-.1+2*bt,0],[4.6,0,-2,-.6+bt],[6,0,-3,-.4+bt],[.15,7.4],-.06],[4,[0,.05,0,0,.12+3*bt,0],[4.6,0,-2,-.6+bt],[6,0,-3,-.4+bt],[.2,8.6],-.06],[4.5,[0,.05,-.3,0,-.08+3*bt,0],[4.6,0,-2,-.6+bt],[6,0,-3,-.4+bt],[.2,8.8],-.06]],F=[[5,[-.75,1.6,-1,.2,.3+2*bt,-.2],[3.4,.2,-1,-1.4+bt],[1.55,5.2,0,-1.6+bt],[.9,11.2],-.1],[5.55,[-.75,.12,0,-.03,.3+3*bt,.06],[.62,0,.4,-.28+bt],[1.6,3,.05,-1+bt],[.6,10],-.1],[6,[-.75,.1,0,-.04,.24+3*bt,.06],[.62,0,.4,-.28+bt],[1.6,0,.05,-.45+bt],[.55,9.8],-.1]],L={mesa:[[0,.235,0],[1,.2,0],[2,.22,0],[3,.2,0],[4,.21,0],[4.5,.21,0],[5,-.03,-.185],[6,-.03,-.185]],movel:[[0,-.06,.2],[1,0,.14],[2,0,.16],[3,0,.17],[4,0,.17],[4.5,0,.17],[5,-.06,-.15],[6,-.06,-.15]]},k=(A,C,Y)=>Array.isArray(A)?A.map((w,mt)=>k(w,C[mt],Y)):A+(C-A)*Y;function ut(A,C){if(C<=A[0][0])return A[0];for(let Y=1;Y<A.length;Y++)if(C<=A[Y][0])return k(A[Y-1],A[Y],Iu(We(C,A[Y-1][0],A[Y][0])));return A[A.length-1]}let ct=0,D=0;function z(){let A=i.clientWidth,C=i.clientHeight;return A===ct&&C===D?!1:(ct=A,D=C,t.setPixelRatio(Math.min(devicePixelRatio,a.matches?1.75:2)),t.setSize(ct,D,!1),c.aspect=ct/D,!0)}function B(A){let[,C,Y,w,mt,At]=ut(A<5?E:F,A);I.position.set(C[0],C[1],C[2]),I.rotation.set(C[3],C[4],C[5]),Wt.position.set(Y[0],u+Y[1],Y[2]),Wt.rotation.y=Y[3],st.position.set(w[0],u+w[1],w[2]),st.rotation.y=w[3];let Bt=A<5?1-We(A,.45,.72):We(A,5,5.6);_.visible=Bt>0,_.children.forEach(Tt=>{Tt.material.opacity=Bt}),_.scale.setScalar((A<5?1:.78)*(.8+.2*Bt)),_.position.y=A<5?.1:-.3;let _t=A>=2.95&&A<5;Wt.visible=st.visible=!_t;let jt=(C[4]+Math.PI)/bt|0,zt=3,Vt=0;A<5&&(zt=jt<1?3:jt<2?1:jt<3?2:3,Vt=zt===1?We(A,2,2.5):zt===2?We(A,3,3.5):We(A,4,4.4)),Ct(zt,Vt);let R=A<5?We(A,4,4.4):0;St.visible=R>.02,Dt.forEach((Tt,kt)=>{let U=We(R,kt*.09,kt*.09+.6),ot=U===0?0:1+2.2*Math.pow(U-1,3)+1.2*Math.pow(U-1,2),vt=.245+.755*ot;Tt.position.set(Tt.userData.x*vt,.02-.12*(1-ot),.13+.92*ot),Tt.scale.set(vt,vt,Math.max(.02,ot)),Tt.rotation.set(0,(1-ot)*-.5,0)}),St.rotation.y=-.2;let x=c.aspect<1,$=A<5?ut([[0,4.7],[.5,4.6],[1,2.2],[2,3.7],[3,2.3],[4,4.2],[4.12,5]],A):[0,4.7],yt=A<5&&!x?.5:.94,pt=$[1]/(2*Math.tan(Il.degToRad(15))*c.aspect*yt),Et=x?1.55:A>=5?1.16:1,Rt=Math.max(mt[1]*(A<5&&!x?1:Et),pt);c.position.set(0,mt[0],Rt),c.lookAt(0,At,0);let[,ht,ft]=ut(x||a.matches?L.movel:L.mesa,A);c.setViewOffset(ct,D,-ht*ct,ft*D,ct,D),f.material.opacity=A>.6&&A<5?.26:.5}let X=null,Z=0,at=!0;function dt(A){requestAnimationFrame(dt);let C=Math.min(.05,(A-Z)/1e3);Z=A;let Y=nc.getBoundingClientRect();if(Y.top<=0&&Y.bottom>=innerHeight)return;let w=h_();fo.matches&&(w=w>=5?6:w<.5?0:Pu(Math.round(w-.25),1,4)+.35,X=w),(X===null||Math.abs(w-X)>1.6||w>=5!=X>=5)&&(X=w,at=!0);let mt=Math.abs(w-X)<4e-4?w:X+(w-X)*(1-Math.exp(-C*9));z()&&(at=!0),!(mt===X&&!at&&!fo.matches)&&(fo.matches&&dt.ultimo===w&&!at||(dt.ultimo=w,X=mt,at=!1,B(X),t.render(l,c)))}z(),i.addEventListener("webglcontextrestored",()=>{at=!0}),requestAnimationFrame(dt)}addEventListener("scroll",mo,{passive:!0});addEventListener("resize",mo);mo();d_().catch(i=>{console.warn("3D indispon\xEDvel, usando imagens",i),document.documentElement.classList.add("sem-3d"),mo()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
