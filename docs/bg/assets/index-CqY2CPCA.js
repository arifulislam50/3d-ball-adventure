(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Oc="180",Jh=0,Cf=1,Qh=2,du=1,uu=2,Si=3,Xi=0,xn=1,mn=2,Bi=0,zi=1,gn=2,Pf=3,Lf=4,ep=5,rs=100,tp=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,lp=203,Ul=204,Nl=205,cp=206,fp=207,dp=208,up=209,hp=210,pp=211,mp=212,gp=213,_p=214,Fl=0,kl=1,Ol=2,fr=3,Bl=4,zl=5,Gl=6,Hl=7,hu=0,xp=1,vp=2,Gi=0,yp=1,bp=2,Mp=3,Sp=4,wp=5,Ep=6,Tp=7,pu=300,dr=301,ur=302,lo=303,Vl=304,Ao=306,Wl=1e3,os=1001,Xl=1002,Fn=1003,Ap=1004,ga=1005,ai=1006,Vo=1007,ls=1008,ui=1009,mu=1010,gu=1011,Zr=1012,Bc=1013,xs=1014,oi=1015,la=1016,zc=1017,Gc=1018,Jr=1020,_u=35902,xu=35899,vu=1021,yu=1022,Jn=1023,Qr=1026,ea=1027,Hc=1028,Vc=1029,bu=1030,Wc=1031,Xc=1033,Za=33776,Ja=33777,Qa=33778,eo=33779,ql=35840,$l=35841,jl=35842,Yl=35843,Kl=36196,Zl=37492,Jl=37496,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,fc=37819,dc=37820,uc=37821,hc=36492,pc=36494,mc=36495,gc=36283,_c=36284,xc=36285,vc=36286,Rp=3200,Cp=3201,Mu=0,Pp=1,Fi="",jt="srgb",hr="srgb-linear",co="linear",St="srgb",Ps=7680,Df=519,Lp=512,Dp=513,Ip=514,Su=515,Up=516,Np=517,Fp=518,kp=519,yc=35044,ta=35048,If="300 es",li=2e3,fo=2001;class Mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uf=1234567;const Vr=Math.PI/180,na=180/Math.PI;function Ei(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function qc(n,e){return(n%e+e)%e}function Op(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bp(n,e,t){return n!==e?(t-n)/(e-n):0}function Wr(n,e,t){return(1-t)*n+t*e}function zp(n,e,t,i){return Wr(n,e,1-Math.exp(-t*i))}function Gp(n,e=1){return e-Math.abs(qc(n,e*2)-e)}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xp(n,e){return n+Math.random()*(e-n)}function qp(n){return n*(.5-Math.random())}function $p(n){n!==void 0&&(Uf=n);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(n){return n*Vr}function Yp(n){return n*na}function Kp(n){return(n&n-1)===0&&n!==0}function Zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ln={DEG2RAD:Vr,RAD2DEG:na,generateUUID:Ei,clamp:ft,euclideanModulo:qc,mapLinear:Op,inverseLerp:Bp,lerp:Wr,damp:zp,pingpong:Gp,smoothstep:Hp,smootherstep:Vp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:$p,degToRad:jp,radToDeg:Yp,isPowerOfTwo:Kp,ceilPowerOfTwo:Zp,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:Qp,normalize:vt,denormalize:Kn};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ws{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3];const u=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==u||c!==p||f!==_){let m=1-o;const h=l*u+c*p+f*_+d*x,y=h>=0?1:-1,g=1-h*h;if(g>Number.EPSILON){const T=Math.sqrt(g),R=Math.atan2(T,h*y);m=Math.sin(m*R)/T,o=Math.sin(o*R)/T}const M=o*y;if(l=l*m+u*M,c=c*m+p*M,f=f*m+_*M,d=d*m+x*M,m===1-o){const T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+f*d+l*p-c*u,e[t+1]=l*_+f*u+c*d-o*p,e[t+2]=c*_+f*p+o*u-l*d,e[t+3]=f*_-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d-u*p*_;break;case"YXZ":this._x=u*f*d+c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d+u*p*_;break;case"ZXY":this._x=u*f*d-c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d-u*p*_;break;case"ZYX":this._x=u*f*d-c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d+u*p*_;break;case"YZX":this._x=u*f*d+c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d-u*p*_;break;case"XZY":this._x=u*f*d-c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new k,Nf=new ws;class st{constructor(e,t,i,s,r,a,o,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],_=i[8],x=s[0],m=s[3],h=s[6],y=s[1],g=s[4],M=s[7],T=s[2],R=s[5],I=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*g+l*R,r[6]=a*h+o*M+l*I,r[1]=c*x+f*y+d*T,r[4]=c*m+f*g+d*R,r[7]=c*h+f*M+d*I,r[2]=u*x+p*y+_*T,r[5]=u*m+p*g+_*R,r[8]=u*h+p*M+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,_=t*d+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new st;function wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){const n=uo("canvas");return n.style.display="block",n}const Ff={};function ia(n){n in Ff||(Ff[n]=!0,console.warn(n))}function t0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const kf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){const n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:e,whitePoint:i,transfer:co,toXYZ:kf,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:kf,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}const _t=n0();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class i0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=uo("canvas")),Ls.width=e.width,Ls.height=e.height;const s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s0=0;class $c{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?i0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let r0=0;const $o=new k;class fn extends Mr{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,i=os,s=os,r=ai,a=ls,o=Jn,l=ui,c=fn.DEFAULT_ANISOTROPY,f=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ei(),this.name="",this.source=new $c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wl:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wl:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=pu;fn.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],_=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,M=(p+1)/2,T=(h+1)/2,R=(f+u)/4,I=(d+x)/4,U=(_+m)/4;return g>M&&g>T?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=R/i,r=I/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=U/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=I/r,s=U/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-x)/y,this.z=(u-f)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a0 extends Mr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new fn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $c(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends a0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Eu extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class o0 extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),xa.subVectors(this.max,Rr),Ds.subVectors(e.a,Rr),Is.subVectors(e.b,Rr),Us.subVectors(e.c,Rr),Pi.subVectors(Is,Ds),Li.subVectors(Us,Is),Yi.subVectors(Ds,Us);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!jo(t,Ds,Is,Us,xa)||(t=[1,0,0,0,1,0,0,0,1],!jo(t,Ds,Is,Us,xa))?!1:(va.crossVectors(Pi,Li),t=[va.x,va.y,va.z],jo(t,Ds,Is,Us,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _i=[new k,new k,new k,new k,new k,new k,new k,new k],Wn=new k,_a=new Es,Ds=new k,Is=new k,Us=new k,Pi=new k,Li=new k,Yi=new k,Rr=new k,xa=new k,va=new k,Ki=new k;function jo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ki.fromArray(n,r);const o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),f=i.dot(Ki);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const l0=new Es,Cr=new k,Yo=new k;class Sr{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):l0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);const t=Cr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Yo)),this.expandByPoint(Cr.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new k,Ko=new k,ya=new k,Di=new k,Zo=new k,ba=new k,Jo=new k;class Tu{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ko.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Ko);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Di.dot(this.direction),l=-Di.dot(ya),c=Di.lengthSq(),f=Math.abs(1-a*a);let d,u,p,_;if(f>0)if(d=a*l-o,u=a*o-l,_=r*f,d>=0)if(u>=-_)if(u<=_){const x=1/f;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ko).addScaledVector(ya,u),p}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){Zo.subVectors(t,e),ba.subVectors(i,e),Jo.crossVectors(Zo,ba);let a=this.direction.dot(Jo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const l=o*this.direction.dot(ba.crossVectors(Di,ba));if(l<0)return null;const c=o*this.direction.dot(Zo.cross(Di));if(c<0||l+c>a)return null;const f=-o*Di.dot(Jo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,_,x,m){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,_,x,m)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,_,x,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=_,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*f,p=a*d,_=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*f,p=l*d,_=c*f,x=c*d;t[0]=u+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-_,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*f,p=l*d,_=c*f,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*f,p=a*d,_=o*f,x=o*d;t[0]=l*f,t[4]=_*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*f,t[4]=x-u*d,t[8]=_*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+_,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+x,t[5]=a*f,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*f,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,f0)}lookAt(e,t,i){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(i,Cn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(i,Cn)),Ii.normalize(),Ma.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=Ma.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=Ma.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=Ma.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],_=i[2],x=i[6],m=i[10],h=i[14],y=i[3],g=i[7],M=i[11],T=i[15],R=s[0],I=s[4],U=s[8],w=s[12],S=s[1],N=s[5],H=s[9],X=s[13],Z=s[2],te=s[6],Q=s[10],le=s[14],j=s[3],ve=s[7],Te=s[11],ze=s[15];return r[0]=a*R+o*S+l*Z+c*j,r[4]=a*I+o*N+l*te+c*ve,r[8]=a*U+o*H+l*Q+c*Te,r[12]=a*w+o*X+l*le+c*ze,r[1]=f*R+d*S+u*Z+p*j,r[5]=f*I+d*N+u*te+p*ve,r[9]=f*U+d*H+u*Q+p*Te,r[13]=f*w+d*X+u*le+p*ze,r[2]=_*R+x*S+m*Z+h*j,r[6]=_*I+x*N+m*te+h*ve,r[10]=_*U+x*H+m*Q+h*Te,r[14]=_*w+x*X+m*le+h*ze,r[3]=y*R+g*S+M*Z+T*j,r[7]=y*I+g*N+M*te+T*ve,r[11]=y*U+g*H+M*Q+T*Te,r[15]=y*w+g*X+M*le+T*ze,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],_=e[3],x=e[7],m=e[11],h=e[15];return _*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+x*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*f-r*l*f)+m*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*f-i*c*f)+h*(-s*o*f-t*l*d+t*o*u+s*a*d-i*a*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],_=e[12],x=e[13],m=e[14],h=e[15],y=d*m*c-x*u*c+x*l*p-o*m*p-d*l*h+o*u*h,g=_*u*c-f*m*c-_*l*p+a*m*p+f*l*h-a*u*h,M=f*x*c-_*d*c+_*o*p-a*x*p-f*o*h+a*d*h,T=_*d*l-f*x*l-_*o*u+a*x*u+f*o*m-a*d*m,R=t*y+i*g+s*M+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return e[0]=y*I,e[1]=(x*u*r-d*m*r-x*s*p+i*m*p+d*s*h-i*u*h)*I,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*h+i*l*h)*I,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*I,e[4]=g*I,e[5]=(f*m*r-_*u*r+_*s*p-t*m*p-f*s*h+t*u*h)*I,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*h-t*l*h)*I,e[7]=(a*u*r-f*l*r+f*s*c-t*u*c-a*s*p+t*l*p)*I,e[8]=M*I,e[9]=(_*d*r-f*x*r-_*i*p+t*x*p+f*i*h-t*d*h)*I,e[10]=(a*x*r-_*o*r+_*i*c-t*x*c-a*i*h+t*o*h)*I,e[11]=(f*o*r-a*d*r-f*i*c+t*d*c+a*i*p-t*o*p)*I,e[12]=T*I,e[13]=(f*x*s-_*d*s+_*i*u-t*x*u-f*i*m+t*d*m)*I,e[14]=(_*o*s-a*x*s-_*i*l+t*x*l+a*i*m-t*o*m)*I,e[15]=(a*d*s-f*o*s+f*i*l-t*d*l-a*i*u+t*o*u)*I,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,_=r*d,x=a*f,m=a*d,h=o*d,y=l*c,g=l*f,M=l*d,T=i.x,R=i.y,I=i.z;return s[0]=(1-(x+h))*T,s[1]=(p+M)*T,s[2]=(_-g)*T,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(u+h))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(_+g)*I,s[9]=(m-y)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);const c=1/r,f=1/a,d=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=li,l=!1){const c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===li)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===fo)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,l=!1){const c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===li)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===fo)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ns=new k,Xn=new Et,c0=new k(0,0,0),f0=new k(1,1,1),Ii=new k,Ma=new k,Cn=new k,Bf=new Et,zf=new ws;class ei{constructor(e=0,t=0,i=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d0=0;const Gf=new k,Fs=new ws,vi=new Et,Sa=new k,Pr=new k,u0=new k,h0=new ws,Hf=new k(1,0,0),Vf=new k(0,1,0),Wf=new k(0,0,1),Xf={type:"added"},p0={type:"removed"},ks={type:"childadded",child:null},Qo={type:"childremoved",child:null};class qt extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new k,t=new ei,i=new ws,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new st}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sa.copy(e):Sa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Pr,Sa,this.up):vi.lookAt(Sa,Pr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(vi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p0),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,h0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}qt.DEFAULT_UP=new k(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new k,yi=new k,el=new k,bi=new k,Os=new k,Bs=new k,qf=new k,tl=new k,nl=new k,il=new k,sl=new wt,rl=new wt,al=new wt;class Hn{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),yi.subVectors(i,t),el.subVectors(e,t);const a=qn.dot(qn),o=qn.dot(yi),l=qn.dot(el),c=yi.dot(yi),f=yi.dot(el),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*f)*u,_=(a*f-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,i),al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),yi.subVectors(e,t),qn.cross(yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Os.subVectors(s,i),Bs.subVectors(r,i),tl.subVectors(e,i);const l=Os.dot(tl),c=Bs.dot(tl);if(l<=0&&c<=0)return t.copy(i);nl.subVectors(e,s);const f=Os.dot(nl),d=Bs.dot(nl);if(f>=0&&d<=f)return t.copy(s);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Os,a);il.subVectors(e,r);const p=Os.dot(il),_=Bs.dot(il);if(_>=0&&p<=_)return t.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Bs,o);const m=f*_-p*d;if(m<=0&&d-f>=0&&p-_>=0)return qf.subVectors(r,s),o=(d-f)/(d-f+(p-_)),t.copy(s).addScaledVector(qf,o);const h=1/(m+x+u);return a=x*h,o=u*h,t.copy(i).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},wa={h:0,s:0,l:0};function ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=qc(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ol(a,r,e+1/3),this.g=ol(a,r,e),this.b=ol(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Ru[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return _t.workingToColorSpace(sn.copy(this),e),Math.round(ft(sn.r*255,0,255))*65536+Math.round(ft(sn.g*255,0,255))*256+Math.round(ft(sn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(sn.copy(this),t);const i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=jt){_t.workingToColorSpace(sn.copy(this),e);const t=sn.r,i=sn.g,s=sn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(wa);const i=Wr(Ui.h,wa.h,t),s=Wr(Ui.s,wa.s,t),r=Wr(Ui.l,wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new nt;nt.NAMES=Ru;let m0=0;class Ts extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=zi,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ul&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class In extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new k,Ea=new Qe;let g0=0;class tn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yc&&(e.usage=this.usage),e}}class Cu extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Pu extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let _0=0;const zn=new Et,ll=new qt,zs=new k,Pn=new Es,Lr=new Es,Jt=new k;class Zt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?Pu:Cu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Pn.min,Lr.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,Lr.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(Lr.min),Pn.expandByPoint(Lr.max))}Pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Jt.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),Jt.add(zs)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new k,l[U]=new k;const c=new k,f=new k,d=new k,u=new Qe,p=new Qe,_=new Qe,x=new k,m=new k;function h(U,w,S){c.fromBufferAttribute(i,U),f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,S),f.sub(c),d.sub(c),p.sub(u),_.sub(u);const N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(N),o[U].add(x),o[w].add(x),o[S].add(x),l[U].add(m),l[w].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,w=y.length;U<w;++U){const S=y[U],N=S.start,H=S.count;for(let X=N,Z=N+H;X<Z;X+=3)h(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const g=new k,M=new k,T=new k,R=new k;function I(U){T.fromBufferAttribute(s,U),R.copy(T);const w=o[U];g.copy(w),g.sub(T.multiplyScalar(T.dot(w))).normalize(),M.crossVectors(R,w);const N=M.dot(l[U])<0?-1:1;a.setXYZW(U,g.x,g.y,g.z,N)}for(let U=0,w=y.length;U<w;++U){const S=y[U],N=S.start,H=S.count;for(let X=N,Z=N+H;X<Z;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,d=new k;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let h=0;h<f;h++)u[_++]=c[p++]}return new tn(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){const u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $f=new Et,Zi=new Tu,Ta=new Sr,jf=new k,Aa=new k,Ra=new k,Ca=new k,cl=new k,Pa=new k,Yf=new k,La=new k;class _e extends qt{constructor(e=new Zt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=o[l],d=r[l];f!==0&&(cl.fromBufferAttribute(d,e),a?Pa.addScaledVector(cl,f):Pa.addScaledVector(cl.sub(t),f))}t.add(Pa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Ta.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ta,jf)===null||Zi.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&($f.copy(r).invert(),Zi.copy(e.ray).applyMatrix4($f),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const m=u[_],h=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,T=g;M<T;M+=3){const R=o.getX(M),I=o.getX(M+1),U=o.getX(M+2);s=Da(this,h,e,i,c,f,d,R,I,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,h=x;m<h;m+=3){const y=o.getX(m),g=o.getX(m+1),M=o.getX(m+2);s=Da(this,a,e,i,c,f,d,y,g,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){const m=u[_],h=a[m.materialIndex],y=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,T=g;M<T;M+=3){const R=M,I=M+1,U=M+2;s=Da(this,h,e,i,c,f,d,R,I,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,h=x;m<h;m+=3){const y=m,g=m+1,M=m+2;s=Da(this,a,e,i,c,f,d,y,g,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function x0(n,e,t,i,s,r,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xi,o),l===null)return null;La.copy(o),La.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);const f=x0(n,e,t,i,Aa,Ra,Ca,Yf);if(f){const d=new k;Hn.getBarycoord(Yf,Aa,Ra,Ca,d),s&&(f.uv=Hn.getInterpolatedAttribute(s,o,l,c,d,new Qe)),r&&(f.uv1=Hn.getInterpolatedAttribute(r,o,l,c,d,new Qe)),a&&(f.normal=Hn.getInterpolatedAttribute(a,o,l,c,d,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};Hn.getNormal(Aa,Ra,Ca,u.normal),f.face=u,f.barycoord=d}return f}class At extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function _(x,m,h,y,g,M,T,R,I,U,w){const S=M/I,N=T/U,H=M/2,X=T/2,Z=R/2,te=I+1,Q=U+1;let le=0,j=0;const ve=new k;for(let Te=0;Te<Q;Te++){const ze=Te*N-X;for(let ot=0;ot<te;ot++){const bt=ot*S-H;ve[x]=bt*y,ve[m]=ze*g,ve[h]=Z,c.push(ve.x,ve.y,ve.z),ve[x]=0,ve[m]=0,ve[h]=R>0?1:-1,f.push(ve.x,ve.y,ve.z),d.push(ot/I),d.push(1-Te/U),le+=1}}for(let Te=0;Te<U;Te++)for(let ze=0;ze<I;ze++){const ot=u+ze+te*Te,bt=u+ze+te*(Te+1),ut=u+(ze+1)+te*(Te+1),F=u+(ze+1)+te*Te;l.push(ot,bt,F),l.push(bt,ut,F),j+=6}o.addGroup(p,j,w),p+=j,u+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=pr(n[t]);for(const s in i)e[s]=i[s]}return e}function v0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const y0={clone:pr,merge:hn};var b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Du extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new k,Kf=new Qe,Zf=new Qe;class Sn extends Du{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Zf),t.subVectors(Zf,Kf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gs=-90,Hs=1;class S0 extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(Gs,Hs,e,t);s.layers=this.layers,this.add(s);const r=new Sn(Gs,Hs,e,t);r.layers=this.layers,this.add(r);const a=new Sn(Gs,Hs,e,t);a.layers=this.layers,this.add(a);const o=new Sn(Gs,Hs,e,t);o.layers=this.layers,this.add(o);const l=new Sn(Gs,Hs,e,t);l.layers=this.layers,this.add(l);const c=new Sn(Gs,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Iu extends fn{constructor(e=[],t=dr,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class w0 extends vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Iu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Bi});r.uniforms.tEquirect.value=t;const a=new _e(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=ai),new S0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class pt extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E0={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class jc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=i}clone(){return new jc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uu extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class T0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new k;class ho{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ho(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rt extends Ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const Dr=new k,Ws=new k,Xs=new k,qs=new Qe,Ir=new Qe,Nu=new Et,Ia=new k,Ur=new k,Ua=new k,Jf=new Qe,dl=new Qe,Qf=new Qe;class Pt extends qt{constructor(e=new Rt){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new T0(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new ho(i,3,0,!1)),Vs.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new Qe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Na(Ia.set(-.5,-.5,0),Xs,a,Ws,s,r),Na(Ur.set(.5,-.5,0),Xs,a,Ws,s,r),Na(Ua.set(.5,.5,0),Xs,a,Ws,s,r),Jf.set(0,0),dl.set(1,0),Qf.set(1,1);let o=e.ray.intersectTriangle(Ia,Ur,Ua,!1,Dr);if(o===null&&(Na(Ur.set(-.5,.5,0),Xs,a,Ws,s,r),dl.set(0,1),o=e.ray.intersectTriangle(Ia,Ua,Ur,!1,Dr),o===null))return;const l=e.ray.origin.distanceTo(Dr);l<e.near||l>e.far||t.push({distance:l,point:Dr.clone(),uv:Hn.getInterpolation(Dr,Ia,Ur,Ua,Jf,dl,Qf,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Na(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ir.x=r*qs.x-s*qs.y,Ir.y=s*qs.x+r*qs.y):Ir.copy(qs),n.copy(e),n.x+=Ir.x,n.y+=Ir.y,n.applyMatrix4(Nu)}class A0 extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Fn,f=Fn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ed extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $s=new Et,td=new Et,Fa=[],nd=new Es,R0=new Et,Nr=new _e,Fr=new Sr;class id extends _e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ed(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),nd.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(nd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Fr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),td.multiplyMatrices(i,$s),Nr.matrixWorld=td,Nr.raycast(e,Fa);for(let a=0,o=Fa.length;a<o;a++){const l=Fa[a];l.instanceId=r,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new A0(new Float32Array(s*this.count),s,this.count,Hc,oi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ul=new k,C0=new k,P0=new st;class is{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ul.subVectors(i,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||P0.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Sr,L0=new Qe(.5,.5),ka=new k;class Yc{constructor(e=new is,t=new is,i=new is,s=new is,r=new is,a=new is){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],_=r[8],x=r[9],m=r[10],h=r[11],y=r[12],g=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-f,h-_,T-y).normalize(),s[1].setComponents(c+a,p+f,h+_,T+y).normalize(),s[2].setComponents(c+o,p+d,h+x,T+g).normalize(),s[3].setComponents(c-o,p-d,h-x,T-g).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,h-m,T-M).normalize();else if(s[4].setComponents(c-l,p-u,h-m,T-M).normalize(),t===li)s[5].setComponents(c+l,p+u,h+m,T+M).normalize();else if(t===fo)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=L0.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fu extends Ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sd=new Et,bc=new Tu,Oa=new Sr,Ba=new k;class ku extends qt{constructor(e=new Zt,t=new Fu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;sd.copy(s).invert(),bc.copy(e.ray).applyMatrix4(sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,x=p;_<x;_++){const m=c.getX(_);Ba.fromBufferAttribute(d,m),rd(Ba,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,x=p;_<x;_++)Ba.fromBufferAttribute(d,_),rd(Ba,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rd(n,e,t,i,s,r,a){const o=bc.distanceSqToPoint(n);if(o<t){const l=new k;bc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ri extends fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ou extends fn{constructor(e,t,i=xs,s,r,a,o=Fn,l=Fn,c,f=Qr,d=1){if(f!==Qr&&f!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bu extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class po extends Zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new k,f=new Qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vt extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],d=[],u=[],p=[];let _=0;const x=[],m=i/2;let h=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(f),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(p,2));function y(){const M=new k,T=new k;let R=0;const I=(t-e)/i;for(let U=0;U<=r;U++){const w=[],S=U/r,N=S*(t-e)+e;for(let H=0;H<=s;H++){const X=H/s,Z=X*l+o,te=Math.sin(Z),Q=Math.cos(Z);T.x=N*te,T.y=-S*i+m,T.z=N*Q,d.push(T.x,T.y,T.z),M.set(te,I,Q).normalize(),u.push(M.x,M.y,M.z),p.push(X,1-S),w.push(_++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const S=x[w][U],N=x[w+1][U],H=x[w+1][U+1],X=x[w][U+1];(e>0||w!==0)&&(f.push(S,N,X),R+=3),(t>0||w!==r-1)&&(f.push(N,H,X),R+=3)}c.addGroup(h,R,0),h+=R}function g(M){const T=_,R=new Qe,I=new k;let U=0;const w=M===!0?e:t,S=M===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),_++;const N=_;for(let H=0;H<=s;H++){const Z=H/s*l+o,te=Math.cos(Z),Q=Math.sin(Z);I.x=w*Q,I.y=m*S,I.z=w*te,d.push(I.x,I.y,I.z),u.push(0,S,0),R.x=te*.5+.5,R.y=Q*.5*S+.5,p.push(R.x,R.y),_++}for(let H=0;H<s;H++){const X=T+H,Z=N+H;M===!0?f.push(Z,Z+1,X):f.push(Z+1,Z,X),U+=3}c.addGroup(h,U,M===!0?1:2),h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hi extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Hi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ca extends Zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const g=new k,M=new k,T=new k;for(let R=0;R<t.length;R+=3)p(t[R+0],g),p(t[R+1],M),p(t[R+2],T),l(g,M,T,y)}function l(y,g,M,T){const R=T+1,I=[];for(let U=0;U<=R;U++){I[U]=[];const w=y.clone().lerp(M,U/R),S=g.clone().lerp(M,U/R),N=R-U;for(let H=0;H<=N;H++)H===0&&U===R?I[U][H]=w:I[U][H]=w.clone().lerp(S,H/N)}for(let U=0;U<R;U++)for(let w=0;w<2*(R-U)-1;w++){const S=Math.floor(w/2);w%2===0?(u(I[U][S+1]),u(I[U+1][S]),u(I[U][S])):(u(I[U][S+1]),u(I[U+1][S+1]),u(I[U+1][S]))}}function c(y){const g=new k;for(let M=0;M<r.length;M+=3)g.x=r[M+0],g.y=r[M+1],g.z=r[M+2],g.normalize().multiplyScalar(y),r[M+0]=g.x,r[M+1]=g.y,r[M+2]=g.z}function f(){const y=new k;for(let g=0;g<r.length;g+=3){y.x=r[g+0],y.y=r[g+1],y.z=r[g+2];const M=m(y)/2/Math.PI+.5,T=h(y)/Math.PI+.5;a.push(M,1-T)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){const g=a[y+0],M=a[y+2],T=a[y+4],R=Math.max(g,M,T),I=Math.min(g,M,T);R>.9&&I<.1&&(g<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,g){const M=y*3;g.x=e[M+0],g.y=e[M+1],g.z=e[M+2]}function _(){const y=new k,g=new k,M=new k,T=new k,R=new Qe,I=new Qe,U=new Qe;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),g.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),R.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),U.set(a[S+4],a[S+5]),T.copy(y).add(g).add(M).divideScalar(3);const N=m(T);x(R,S+0,y,N),x(I,S+2,g,N),x(U,S+4,M,N)}}function x(y,g,M,T){T<0&&y.x===1&&(a[g]=y.x-1),M.x===0&&M.z===0&&(a[g]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.vertices,e.indices,e.radius,e.details)}}class fa extends ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fa(e.radius,e.detail)}}class Ro extends ca{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ro(e.radius,e.detail)}}class Co extends ca{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Co(e.radius,e.detail)}}class Ai extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],_=[],x=[],m=[];for(let h=0;h<f;h++){const y=h*u-a;for(let g=0;g<c;g++){const M=g*d-r;_.push(M,-y,0),x.push(0,0,1),m.push(g/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const g=y+c*h,M=y+c*(h+1),T=y+1+c*(h+1),R=y+1+c*h;p.push(g,M,R),p.push(M,T,R)}this.setIndex(p),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class Po extends Zt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],f=[];let d=e;const u=(t-e)/s,p=new k,_=new Qe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const h=r+m/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,f.push(_.x,_.y)}d+=u}for(let x=0;x<s;x++){const m=x*(i+1);for(let h=0;h<i;h++){const y=h+m,g=y,M=y+i+1,T=y+i+2,R=y+1;o.push(g,M,R),o.push(M,T,R)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kn extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const f=[],d=new k,u=new k,p=[],_=[],x=[],m=[];for(let h=0;h<=i;h++){const y=[],g=h/i;let M=0;h===0&&a===0?M=.5/t:h===i&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){const R=T/t;d.x=-e*Math.cos(s+R*r)*Math.sin(a+g*o),d.y=e*Math.cos(a+g*o),d.z=e*Math.sin(s+R*r)*Math.sin(a+g*o),_.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(R+M,1-g),y.push(c++)}f.push(y)}for(let h=0;h<i;h++)for(let y=0;y<t;y++){const g=f[h][y+1],M=f[h][y],T=f[h+1][y],R=f[h+1][y+1];(h!==0||a>0)&&p.push(g,M,R),(h!==i-1||l<Math.PI)&&p.push(M,T,R)}this.setIndex(p),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wr extends Zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],f=new k,d=new k,u=new k;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){const x=_/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(d,f).normalize(),l.push(u.x,u.y,u.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){const x=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,h=(s+1)*(p-1)+_,y=(s+1)*p+_;a.push(x,m,y),a.push(m,h,y)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class cn extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class D0 extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I0 extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kc extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class zu extends Kc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hl=new Et,ad=new k,od=new k;class Gu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yc,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ld=new Et,kr=new k,pl=new k;class U0 extends Gu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),i.position.copy(kr),pl.copy(i.position),pl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(pl),i.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),ld.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld,i.coordinateSystem,i.reversedDepth)}}class N0 extends Kc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new U0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Hu extends Du{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class F0 extends Gu{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vu extends Kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new F0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class k0 extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class O0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function cd(n,e,t,i){const s=B0(i);switch(t){case vu:return n*e;case Hc:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case bu:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case yu:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case Xc:return n*e*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:case Yl:return Math.max(n,16)*Math.max(e,8)/4;case ql:case jl:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B0(n){switch(n){case ui:case mu:return{byteLength:1,components:1};case Zr:case gu:case la:return{byteLength:2,components:1};case zc:case Gc:return{byteLength:2,components:4};case xs:case Bc:case oi:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function Wu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function z0(n){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const f=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,f);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fm=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#endif`,Im=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,o_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,f_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,__=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:$0,aomap_pars_fragment:j0,batching_pars_vertex:Y0,batching_vertex:K0,begin_vertex:Z0,beginnormal_vertex:J0,bsdfs:Q0,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:fm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:um,displacementmap_pars_vertex:hm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:bm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Im,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:km,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Gm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:jm,map_particle_fragment:Ym,map_particle_pars_fragment:Km,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:hg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:_g,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ig,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:kg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distanceRGBA_vert:jg,distanceRGBA_frag:Yg,equirect_vert:Kg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:e_,meshbasic_frag:t_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:o_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:f_,meshphysical_frag:d_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:__,sprite_vert:x_,sprite_frag:v_},Me={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ii={basic:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:hn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:hn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new nt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:hn([Me.points,Me.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:hn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:hn([Me.common,Me.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:hn([Me.sprite,Me.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:hn([Me.common,Me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:hn([Me.lights,Me.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const za={r:0,b:0,g:0},Qi=new ei,y_=new Et;function b_(n,e,t,i,s,r,a){const o=new nt(0);let l=r===!0?0:1,c,f,d=null,u=0,p=null;function _(g){let M=g.isScene===!0?g.background:null;return M&&M.isTexture&&(M=(g.backgroundBlurriness>0?t:e).get(M)),M}function x(g){let M=!1;const T=_(g);T===null?h(o,l):T&&T.isColor&&(h(T,1),M=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(g,M){const T=_(M);T&&(T.isCubeTexture||T.mapping===Ao)?(f===void 0&&(f=new _e(new At(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:pr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Qi.copy(M.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Qi)),f.material.toneMapped=_t.getTransfer(T.colorSpace)!==St,(d!==T||u!==T.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=T,u=T.version,p=n.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new _e(new Ai(2,2),new hi({name:"BackgroundMaterial",uniforms:pr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_t.getTransfer(T.colorSpace)!==St,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function h(g,M){g.getRGB(za,Lu(n)),i.buffers.color.setClear(za.r,za.g,za.b,M,a)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,h(o,l)},render:x,addToRenderList:m,dispose:y}}function M_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(S,N,H,X,Z){let te=!1;const Q=d(X,H,N);r!==Q&&(r=Q,c(r.object)),te=p(S,X,H,Z),te&&_(S,X,H,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,M(S,N,H,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function d(S,N,H){const X=H.wireframe===!0;let Z=i[S.id];Z===void 0&&(Z={},i[S.id]=Z);let te=Z[N.id];te===void 0&&(te={},Z[N.id]=te);let Q=te[X];return Q===void 0&&(Q=u(l()),te[X]=Q),Q}function u(S){const N=[],H=[],X=[];for(let Z=0;Z<t;Z++)N[Z]=0,H[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:X,object:S,attributes:{},index:null}}function p(S,N,H,X){const Z=r.attributes,te=N.attributes;let Q=0;const le=H.getAttributes();for(const j in le)if(le[j].location>=0){const Te=Z[j];let ze=te[j];if(ze===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ze=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ze=S.instanceColor)),Te===void 0||Te.attribute!==ze||ze&&Te.data!==ze.data)return!0;Q++}return r.attributesNum!==Q||r.index!==X}function _(S,N,H,X){const Z={},te=N.attributes;let Q=0;const le=H.getAttributes();for(const j in le)if(le[j].location>=0){let Te=te[j];Te===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor));const ze={};ze.attribute=Te,Te&&Te.data&&(ze.data=Te.data),Z[j]=ze,Q++}r.attributes=Z,r.attributesNum=Q,r.index=X}function x(){const S=r.newAttributes;for(let N=0,H=S.length;N<H;N++)S[N]=0}function m(S){h(S,0)}function h(S,N){const H=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;H[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),Z[S]!==N&&(n.vertexAttribDivisor(S,N),Z[S]=N)}function y(){const S=r.newAttributes,N=r.enabledAttributes;for(let H=0,X=N.length;H<X;H++)N[H]!==S[H]&&(n.disableVertexAttribArray(H),N[H]=0)}function g(S,N,H,X,Z,te,Q){Q===!0?n.vertexAttribIPointer(S,N,H,Z,te):n.vertexAttribPointer(S,N,H,X,Z,te)}function M(S,N,H,X){x();const Z=X.attributes,te=H.getAttributes(),Q=N.defaultAttributeValues;for(const le in te){const j=te[le];if(j.location>=0){let ve=Z[le];if(ve===void 0&&(le==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),le==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),ve!==void 0){const Te=ve.normalized,ze=ve.itemSize,ot=e.get(ve);if(ot===void 0)continue;const bt=ot.buffer,ut=ot.type,F=ot.bytesPerElement,L=ut===n.INT||ut===n.UNSIGNED_INT||ve.gpuType===Bc;if(ve.isInterleavedBufferAttribute){const z=ve.data,K=z.stride,se=ve.offset;if(z.isInstancedInterleavedBuffer){for(let re=0;re<j.locationSize;re++)h(j.location+re,z.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let re=0;re<j.locationSize;re++)m(j.location+re);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let re=0;re<j.locationSize;re++)g(j.location+re,ze/j.locationSize,ut,Te,K*F,(se+ze/j.locationSize*re)*F,L)}else{if(ve.isInstancedBufferAttribute){for(let z=0;z<j.locationSize;z++)h(j.location+z,ve.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let z=0;z<j.locationSize;z++)m(j.location+z);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let z=0;z<j.locationSize;z++)g(j.location+z,ze/j.locationSize,ut,Te,ze*F,ze/j.locationSize*z*F,L)}}else if(Q!==void 0){const Te=Q[le];if(Te!==void 0)switch(Te.length){case 2:n.vertexAttrib2fv(j.location,Te);break;case 3:n.vertexAttrib3fv(j.location,Te);break;case 4:n.vertexAttrib4fv(j.location,Te);break;default:n.vertexAttrib1fv(j.location,Te)}}}}y()}function T(){U();for(const S in i){const N=i[S];for(const H in N){const X=N[H];for(const Z in X)f(X[Z].object),delete X[Z];delete N[H]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;const N=i[S.id];for(const H in N){const X=N[H];for(const Z in X)f(X[Z].object),delete X[Z];delete N[H]}delete i[S.id]}function I(S){for(const N in i){const H=i[N];if(H[S.id]===void 0)continue;const X=H[S.id];for(const Z in X)f(X[Z].object),delete X[Z];delete H[S.id]}}function U(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function S_(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,d){d!==0&&(n.drawArraysInstanced(i,c,f,d),t.update(f,i,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let _=0;_<d;_++)p+=f[_];t.update(p,i,1)}function l(c,f,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],f[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,d);let _=0;for(let x=0;x<d;x++)_+=f[x]*u[x];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function w_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Jn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const U=I===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ui&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!U)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:M,vertexTextures:T,maxSamples:R}}function E_(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new is,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?f(null):c();else{const y=r?0:i,g=y*4;let M=h.clippingState||null;l.value=M,M=f(_,u,g,p);for(let T=0;T!==g;++T)M[T]=t[T];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const h=p+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let g=0,M=p;g!==x;++g,M+=4)a.copy(d[g]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function T_(n){let e=new WeakMap;function t(a,o){return o===lo?a.mapping=dr:o===Vl&&(a.mapping=ur),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===lo||o===Vl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new w0(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const er=4,fd=[.125,.215,.35,.446,.526,.582],as=20,ml=new Hu,dd=new nt;let gl=null,_l=0,xl=0,vl=!1;const ss=(1+Math.sqrt(5))/2,js=1/ss,ud=[new k(-ss,js,0),new k(ss,js,0),new k(-js,0,ss),new k(js,0,ss),new k(0,ss,-js),new k(0,ss,js),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],A_=new k;class hd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=A_}=r;gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,_l,xl),this._renderer.xr.enabled=vl,e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:la,format:Jn,colorSpace:hr,depthBuffer:!1},s=pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R_(r)),this._blurMaterial=C_(r,e,t)}return s}_compileMaterial(e){const t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,i,s,r){const l=new Sn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(dd),d.toneMapping=Gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new In({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new _e(new At,x);let h=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,h=!0):(x.color.copy(dd),h=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[g],r.y,r.z)):M===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[g]));const T=this._cubeSize;Ga(s,M*T,g>2?T:0,T,T),d.setRenderTarget(s),h&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===dr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ga(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ml)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ud[(s-r-1)%ud.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new _e(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),x=r/_,m=isFinite(r)?1+Math.floor(f*x):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);const h=[];let y=0;for(let I=0;I<as;++I){const U=I/x,w=Math.exp(-U*U/2);h.push(w),I===0?y+=w:I<m&&(y+=2*w)}for(let I=0;I<h.length;I++)h[I]=h[I]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:g}=this;u.dTheta.value=_,u.mipInt.value=g-i;const M=this._sizeLods[s],T=3*M*(s>g-er?s-g+er:0),R=4*(this._cubeSize-M);Ga(t,T,R,3*M,2*M),l.setRenderTarget(t),l.render(d,ml)}}function R_(n){const e=[],t=[],i=[];let s=n;const r=n-er+1+fd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-er?l=fd[a-n+er-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,_=6,x=3,m=2,h=1,y=new Float32Array(x*_*p),g=new Float32Array(m*_*p),M=new Float32Array(h*_*p);for(let R=0;R<p;R++){const I=R%3*2/3-1,U=R>2?0:-1,w=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];y.set(w,x*_*R),g.set(u,m*_*R);const S=[R,R,R,R,R,R];M.set(S,h*_*R)}const T=new Zt;T.setAttribute("position",new tn(y,x)),T.setAttribute("uv",new tn(g,m)),T.setAttribute("faceIndex",new tn(M,h)),e.push(T),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pd(n,e,t){const i=new vs(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function C_(n,e,t){const i=new Float32Array(as),s=new k(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function md(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function gd(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function P_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===lo||l===Vl,f=l===dr||l===ur;if(c||f){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new hd(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new hd(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function L_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ia("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D_(n,e,t,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let g=0,M=y.length;g<M;g+=3){const T=y[g+0],R=y[g+1],I=y[g+2];u.push(T,R,R,I,I,T)}}else if(_!==void 0){const y=_.array;x=_.version;for(let g=0,M=y.length/3-1;g<M;g+=3){const T=g+0,R=g+1,I=g+2;u.push(T,R,R,I,I,T)}}else return;const m=new(wu(u)?Pu:Cu)(u,1);m.version=x;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function f(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function I_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),t.update(p,i,1)}function c(u,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,u*a,_),t.update(p,i,_))}function f(u,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,_);let m=0;for(let h=0;h<_;h++)m+=p[h];t.update(m,i,1)}function d(u,p,_,x){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/a,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,x,0,_);let h=0;for(let y=0;y<_;y++)h+=p[y]*x[y];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function U_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function N_(n,e,t){const i=new WeakMap,s=new wt;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let g=0;p===!0&&(g=1),_===!0&&(g=2),x===!0&&(g=3);let M=o.attributes.position.count*g,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*T*4*d),I=new Eu(R,M,T,d);I.type=oi,I.needsUpdate=!0;const U=g*4;for(let S=0;S<d;S++){const N=m[S],H=h[S],X=y[S],Z=M*T*4*S;for(let te=0;te<N.count;te++){const Q=te*U;p===!0&&(s.fromBufferAttribute(N,te),R[Z+Q+0]=s.x,R[Z+Q+1]=s.y,R[Z+Q+2]=s.z,R[Z+Q+3]=0),_===!0&&(s.fromBufferAttribute(H,te),R[Z+Q+4]=s.x,R[Z+Q+5]=s.y,R[Z+Q+6]=s.z,R[Z+Q+7]=0),x===!0&&(s.fromBufferAttribute(X,te),R[Z+Q+8]=s.x,R[Z+Q+9]=s.y,R[Z+Q+10]=s.z,R[Z+Q+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new Qe(M,T)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function F_(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Xu=new fn,_d=new Ou(1,1),qu=new Eu,$u=new o0,ju=new Iu,xd=[],vd=[],yd=new Float32Array(16),bd=new Float32Array(9),Md=new Float32Array(4);function Er(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lo(n,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function B_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function G_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;Md.set(i),n.uniformMatrix2fv(this.addr,!1,Md),Kt(t,i)}}function H_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;bd.set(i),n.uniformMatrix3fv(this.addr,!1,bd),Kt(t,i)}}function V_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;yd.set(i),n.uniformMatrix4fv(this.addr,!1,yd),Kt(t,i)}}function W_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function $_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function j_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function K_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function J_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_d.compareFunction=Su,r=_d):r=Xu,t.setTexture2D(e||r,s)}function Q_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$u,s)}function ex(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ju,s)}function tx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qu,s)}function nx(n){switch(n){case 5126:return k_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return G_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return $_;case 5125:return j_;case 36294:return Y_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(n,e){n.uniform1fv(this.addr,e)}function sx(n,e){const t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function rx(n,e){const t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function ax(n,e){const t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function ox(n,e){const t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lx(n,e){const t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cx(n,e){const t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fx(n,e){n.uniform1iv(this.addr,e)}function dx(n,e){n.uniform2iv(this.addr,e)}function ux(n,e){n.uniform3iv(this.addr,e)}function hx(n,e){n.uniform4iv(this.addr,e)}function px(n,e){n.uniform1uiv(this.addr,e)}function mx(n,e){n.uniform2uiv(this.addr,e)}function gx(n,e){n.uniform3uiv(this.addr,e)}function _x(n,e){n.uniform4uiv(this.addr,e)}function xx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xu,r[a])}function vx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$u,r[a])}function yx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ju,r[a])}function bx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,r[a])}function Mx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return ux;case 35669:case 35673:return hx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return bx}}class Sx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}}class wx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}}class Ex{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function Sd(n,e){n.seq.push(e),n.map[e.id]=e}function Tx(n,e,t){const i=n.name,s=i.length;for(yl.lastIndex=0;;){const r=yl.exec(i),a=yl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sd(t,c===void 0?new Sx(o,n,e):new wx(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Ex(o),Sd(t,d)),t=d}}}class to{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Tx(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function wd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ax=37297;let Rx=0;function Cx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ed=new st;function Px(n){_t._getMatrix(Ed,_t.workingColorSpace,n);const e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Td(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(n.getShaderSource(e),o)}else return r}function Lx(n,e){const t=Px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dx(n,e){let t;switch(e){case yp:t="Linear";break;case bp:t="Reinhard";break;case Mp:t="Cineon";break;case Sp:t="ACESFilmic";break;case Ep:t="AgX";break;case Tp:t="Neutral";break;case wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ha=new k;function Ix(){_t.getLuminanceCoefficients(Ha);const n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Nx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Gr(n){return n!==""}function Ad(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(kx,Bx)}const Ox=new Map;function Bx(n,e){let t=rt[e];if(t===void 0){const i=Ox.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}const zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(zx,Gx)}function Gx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Hx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case dr:case ur:e="ENVMAP_TYPE_CUBE";break;case Ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function Xx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hu:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function qx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $x(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Hx(t),c=Vx(t),f=Wx(t),d=Xx(t),u=qx(t),p=Ux(t),_=Nx(r),x=s.createProgram();let m,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Gr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Gr).join(`
`),h.length>0&&(h+=`
`)):(m=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),h=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Mc(a),a=Ad(a,t),a=Rd(a,t),o=Mc(o),o=Ad(o,t),o=Rd(o,t),a=Cd(a),o=Cd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const g=y+m+a,M=y+h+o,T=wd(s,s.VERTEX_SHADER,g),R=wd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(N){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(T)||"",Z=s.getShaderInfoLog(R)||"",te=H.trim(),Q=X.trim(),le=Z.trim();let j=!0,ve=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,R);else{const Te=Td(s,T,"vertex"),ze=Td(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+te+`
`+Te+`
`+ze)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(Q===""||le==="")&&(ve=!1);ve&&(N.diagnostics={runnable:j,programLog:te,vertexShader:{log:Q,prefix:m},fragmentShader:{log:le,prefix:h}})}s.deleteShader(T),s.deleteShader(R),U=new to(s,x),w=Fx(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ax)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=R,this}let jx=0;class Yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Kx(e),t.set(e,i)),i}}class Kx{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}}function Zx(n,e,t,i,s,r,a){const o=new Au,l=new Yx,c=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,N,H,X){const Z=H.fog,te=X.geometry,Q=w.isMeshStandardMaterial?H.environment:null,le=(w.isMeshStandardMaterial?t:e).get(w.envMap||Q),j=le&&le.mapping===Ao?le.image.height:null,ve=_[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const Te=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ze=Te!==void 0?Te.length:0;let ot=0;te.morphAttributes.position!==void 0&&(ot=1),te.morphAttributes.normal!==void 0&&(ot=2),te.morphAttributes.color!==void 0&&(ot=3);let bt,ut,F,L;if(ve){const xt=ii[ve];bt=xt.vertexShader,ut=xt.fragmentShader}else bt=w.vertexShader,ut=w.fragmentShader,l.update(w),F=l.getVertexShaderID(w),L=l.getFragmentShaderID(w);const z=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),se=X.isInstancedMesh===!0,re=X.isBatchedMesh===!0,Ue=!!w.map,He=!!w.matcap,D=!!le,Xe=!!w.aoMap,De=!!w.lightMap,Pe=!!w.bumpMap,me=!!w.normalMap,ht=!!w.displacementMap,ye=!!w.emissiveMap,qe=!!w.metalnessMap,Ot=!!w.roughnessMap,Dt=w.anisotropy>0,C=w.clearcoat>0,b=w.dispersion>0,W=w.iridescence>0,ne=w.sheen>0,oe=w.transmission>0,ee=Dt&&!!w.anisotropyMap,Ge=C&&!!w.clearcoatMap,pe=C&&!!w.clearcoatNormalMap,ke=C&&!!w.clearcoatRoughnessMap,Oe=W&&!!w.iridescenceMap,de=W&&!!w.iridescenceThicknessMap,Ee=ne&&!!w.sheenColorMap,je=ne&&!!w.sheenRoughnessMap,Be=!!w.specularMap,Se=!!w.specularColorMap,it=!!w.specularIntensityMap,O=oe&&!!w.transmissionMap,ue=oe&&!!w.thicknessMap,ge=!!w.gradientMap,Ie=!!w.alphaMap,ce=w.alphaTest>0,ie=!!w.alphaHash,Fe=!!w.extensions;let tt=Gi;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tt=n.toneMapping);const Ct={shaderID:ve,shaderType:w.type,shaderName:w.name,vertexShader:bt,fragmentShader:ut,defines:w.defines,customVertexShaderID:F,customFragmentShaderID:L,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:re,batchingColor:re&&X._colorsTexture!==null,instancing:se,instancingColor:se&&X.instanceColor!==null,instancingMorph:se&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:hr,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:He,envMap:D,envMapMode:D&&le.mapping,envMapCubeUVHeight:j,aoMap:Xe,lightMap:De,bumpMap:Pe,normalMap:me,displacementMap:u&&ht,emissiveMap:ye,normalMapObjectSpace:me&&w.normalMapType===Pp,normalMapTangentSpace:me&&w.normalMapType===Mu,metalnessMap:qe,roughnessMap:Ot,anisotropy:Dt,anisotropyMap:ee,clearcoat:C,clearcoatMap:Ge,clearcoatNormalMap:pe,clearcoatRoughnessMap:ke,dispersion:b,iridescence:W,iridescenceMap:Oe,iridescenceThicknessMap:de,sheen:ne,sheenColorMap:Ee,sheenRoughnessMap:je,specularMap:Be,specularColorMap:Se,specularIntensityMap:it,transmission:oe,transmissionMap:O,thicknessMap:ue,gradientMap:ge,opaque:w.transparent===!1&&w.blending===zi&&w.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ce,alphaHash:ie,combine:w.combine,mapUv:Ue&&x(w.map.channel),aoMapUv:Xe&&x(w.aoMap.channel),lightMapUv:De&&x(w.lightMap.channel),bumpMapUv:Pe&&x(w.bumpMap.channel),normalMapUv:me&&x(w.normalMap.channel),displacementMapUv:ht&&x(w.displacementMap.channel),emissiveMapUv:ye&&x(w.emissiveMap.channel),metalnessMapUv:qe&&x(w.metalnessMap.channel),roughnessMapUv:Ot&&x(w.roughnessMap.channel),anisotropyMapUv:ee&&x(w.anisotropyMap.channel),clearcoatMapUv:Ge&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(w.sheenRoughnessMap.channel),specularMapUv:Be&&x(w.specularMap.channel),specularColorMapUv:Se&&x(w.specularColorMap.channel),specularIntensityMapUv:it&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:ue&&x(w.thicknessMap.channel),alphaMapUv:Ie&&x(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(me||Dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(Ue||Ie),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:X.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&_t.getTransfer(w.map.colorSpace)===St,decodeVideoTextureEmissive:ye&&w.emissiveMap.isVideoTexture===!0&&_t.getTransfer(w.emissiveMap.colorSpace)===St,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mn,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Fe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&w.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function h(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(y(S,w),g(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function g(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const S=_[w.type];let N;if(S){const H=ii[S];N=y0.clone(H.uniforms)}else N=w.uniforms;return N}function T(w,S){let N;for(let H=0,X=f.length;H<X;H++){const Z=f[H];if(Z.cacheKey===S){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new $x(n,S,w,r),f.push(N)),N}function R(w){if(--w.usedTimes===0){const S=f.indexOf(w);f[S]=f[f.length-1],f.pop(),w.destroy()}}function I(w){l.remove(w)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:U}}function Jx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ld(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,p,_,x,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=p,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=x,h.group=m),e++,h}function o(d,u,p,_,x,m){const h=a(d,u,p,_,x,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(d,u,p,_,x,m){const h=a(d,u,p,_,x,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,u){t.length>1&&t.sort(d||Qx),i.length>1&&i.sort(u||Ld),s.length>1&&s.sort(u||Ld)}function f(){for(let d=e,u=n.length;d<u;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function ev(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Dd,n.set(i,[a])):s>=r.length?(a=new Dd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function nv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let iv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rv(n){const e=new tv,t=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const s=new k,r=new Et,a=new Et;function o(c){let f=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,_=0,x=0,m=0,h=0,y=0,g=0,M=0,T=0,R=0,I=0;c.sort(sv);for(let w=0,S=c.length;w<S;w++){const N=c[w],H=N.color,X=N.intensity,Z=N.distance,te=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=H.r*X,d+=H.g*X,u+=H.b*X;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(N.sh.coefficients[Q],X);I++}else if(N.isDirectionalLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const le=N.shadow,j=t.get(N);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=te,i.directionalShadowMatrix[p]=N.shadow.matrix,y++}i.directional[p]=Q,p++}else if(N.isSpotLight){const Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(H).multiplyScalar(X),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[x]=Q;const le=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,le.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[x]=le.matrix,N.castShadow){const j=t.get(N);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=te,M++}x++}else if(N.isRectAreaLight){const Q=e.get(N);Q.color.copy(H).multiplyScalar(X),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=Q,m++}else if(N.isPointLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){const le=N.shadow,j=t.get(N);j.shadowIntensity=le.intensity,j.shadowBias=le.bias,j.shadowNormalBias=le.normalBias,j.shadowRadius=le.radius,j.shadowMapSize=le.mapSize,j.shadowCameraNear=le.camera.near,j.shadowCameraFar=le.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=te,i.pointShadowMatrix[_]=N.shadow.matrix,g++}i.point[_]=Q,_++}else if(N.isHemisphereLight){const Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(X),Q.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[h]=Q,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const U=i.hash;(U.directionalLength!==p||U.pointLength!==_||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==h||U.numDirectionalShadows!==y||U.numPointShadows!==g||U.numSpotShadows!==M||U.numSpotMaps!==T||U.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=M+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,U.directionalLength=p,U.pointLength=_,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=h,U.numDirectionalShadows=y,U.numPointShadows=g,U.numSpotShadows=M,U.numSpotMaps=T,U.numLightProbes=I,i.version=iv++)}function l(c,f){let d=0,u=0,p=0,_=0,x=0;const m=f.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const g=c[h];if(g.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(g.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(g.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(g.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(g.width*.5,0,0),M.halfHeight.set(0,g.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),u++}else if(g.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(g.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Id(n){const e=new rv(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function av(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Id(n),e.set(s,[o])):r>=a.length?(o=new Id(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cv(n,e,t){let i=new Yc;const s=new Qe,r=new Qe,a=new wt,o=new D0({depthPacking:Cp}),l=new I0,c={},f=t.maxTextureSize,d={[Xi]:xn,[xn]:Xi,[mn]:mn},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new Zt;_.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _e(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let h=this.type;this.render=function(R,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Bi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const X=h!==Si&&this.type===Si,Z=h===Si&&this.type!==Si;for(let te=0,Q=R.length;te<Q;te++){const le=R[te],j=le.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const ve=j.getFrameExtents();if(s.multiply(ve),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ve.x),s.x=r.x*ve.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ve.y),s.y=r.y*ve.y,j.mapSize.y=r.y)),j.map===null||X===!0||Z===!0){const ze=this.type!==Si?{minFilter:Fn,magFilter:Fn}:{};j.map!==null&&j.map.dispose(),j.map=new vs(s.x,s.y,ze),j.map.texture.name=le.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const Te=j.getViewportCount();for(let ze=0;ze<Te;ze++){const ot=j.getViewport(ze);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),H.viewport(a),j.updateMatrices(le,ze),i=j.getFrustum(),M(I,U,j.camera,le,this.type)}j.isPointLightShadow!==!0&&this.type===Si&&y(j,U),j.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(w,S,N)};function y(R,I){const U=e.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vs(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,U,u,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,U,p,x,null)}function g(R,I,U,w){let S=null;const N=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)S=N;else if(S=U.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const H=S.uuid,X=I.uuid;let Z=c[H];Z===void 0&&(Z={},c[H]=Z);let te=Z[X];te===void 0&&(te=S.clone(),Z[X]=te,I.addEventListener("dispose",T)),S=te}if(S.visible=I.visible,S.wireframe=I.wireframe,w===Si?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:d[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=n.properties.get(S);H.light=U}return S}function M(R,I,U,w,S){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Si)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const X=e.update(R),Z=R.material;if(Array.isArray(Z)){const te=X.groups;for(let Q=0,le=te.length;Q<le;Q++){const j=te[Q],ve=Z[j.materialIndex];if(ve&&ve.visible){const Te=g(R,ve,w,S);R.onBeforeShadow(n,R,I,U,X,Te,j),n.renderBufferDirect(U,null,X,Te,R,j),R.onAfterShadow(n,R,I,U,X,Te,j)}}}else if(Z.visible){const te=g(R,Z,w,S);R.onBeforeShadow(n,R,I,U,X,te,null),n.renderBufferDirect(U,null,X,te,R,null),R.onAfterShadow(n,R,I,U,X,te,null)}}const H=R.children;for(let X=0,Z=H.length;X<Z;X++)M(H[X],I,U,w,S)}function T(R){R.target.removeEventListener("dispose",T);for(const U in c){const w=c[U],S=R.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const fv={[Fl]:kl,[Ol]:Gl,[Bl]:Hl,[fr]:zl,[kl]:Fl,[Gl]:Ol,[Hl]:Bl,[zl]:fr};function dv(n,e){function t(){let O=!1;const ue=new wt;let ge=null;const Ie=new wt(0,0,0,0);return{setMask:function(ce){ge!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){O=ce},setClear:function(ce,ie,Fe,tt,Ct){Ct===!0&&(ce*=tt,ie*=tt,Fe*=tt),ue.set(ce,ie,Fe,tt),Ie.equals(ue)===!1&&(n.clearColor(ce,ie,Fe,tt),Ie.copy(ue))},reset:function(){O=!1,ge=null,Ie.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,ge=null,Ie=null,ce=null;return{setReversed:function(ie){if(ue!==ie){const Fe=e.get("EXT_clip_control");ie?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;const tt=ce;ce=null,this.setClear(tt)}},getReversed:function(){return ue},setTest:function(ie){ie?z(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(ie){ge!==ie&&!O&&(n.depthMask(ie),ge=ie)},setFunc:function(ie){if(ue&&(ie=fv[ie]),Ie!==ie){switch(ie){case Fl:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=ie}},setLocked:function(ie){O=ie},setClear:function(ie){ce!==ie&&(ue&&(ie=1-ie),n.clearDepth(ie),ce=ie)},reset:function(){O=!1,ge=null,Ie=null,ce=null,ue=!1}}}function s(){let O=!1,ue=null,ge=null,Ie=null,ce=null,ie=null,Fe=null,tt=null,Ct=null;return{setTest:function(xt){O||(xt?z(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(xt){ue!==xt&&!O&&(n.stencilMask(xt),ue=xt)},setFunc:function(xt,gi,ti){(ge!==xt||Ie!==gi||ce!==ti)&&(n.stencilFunc(xt,gi,ti),ge=xt,Ie=gi,ce=ti)},setOp:function(xt,gi,ti){(ie!==xt||Fe!==gi||tt!==ti)&&(n.stencilOp(xt,gi,ti),ie=xt,Fe=gi,tt=ti)},setLocked:function(xt){O=xt},setClear:function(xt){Ct!==xt&&(n.clearStencil(xt),Ct=xt)},reset:function(){O=!1,ue=null,ge=null,Ie=null,ce=null,ie=null,Fe=null,tt=null,Ct=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let f={},d={},u=new WeakMap,p=[],_=null,x=!1,m=null,h=null,y=null,g=null,M=null,T=null,R=null,I=new nt(0,0,0),U=0,w=!1,S=null,N=null,H=null,X=null,Z=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,le=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=le>=2);let ve=null,Te={};const ze=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),bt=new wt().fromArray(ze),ut=new wt().fromArray(ot);function F(O,ue,ge,Ie){const ce=new Uint8Array(4),ie=n.createTexture();n.bindTexture(O,ie),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ge;Fe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ue+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ie}const L={};L[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(fr),Pe(!1),me(Cf),z(n.CULL_FACE),Xe(Bi);function z(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function K(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function se(O,ue){return d[O]!==ue?(n.bindFramebuffer(O,ue),d[O]=ue,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function re(O,ue){let ge=p,Ie=!1;if(O){ge=u.get(ue),ge===void 0&&(ge=[],u.set(ue,ge));const ce=O.textures;if(ge.length!==ce.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Fe=ce.length;ie<Fe;ie++)ge[ie]=n.COLOR_ATTACHMENT0+ie;ge.length=ce.length,Ie=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ge)}function Ue(O){return _!==O?(n.useProgram(O),_=O,!0):!1}const He={[rs]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[np]:n.FUNC_REVERSE_SUBTRACT};He[ip]=n.MIN,He[sp]=n.MAX;const D={[rp]:n.ZERO,[ap]:n.ONE,[op]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[hp]:n.SRC_ALPHA_SATURATE,[dp]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[fp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[_p]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(O,ue,ge,Ie,ce,ie,Fe,tt,Ct,xt){if(O===Bi){x===!0&&(K(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),O!==ep){if(O!==m||xt!==w){if((h!==rs||M!==rs)&&(n.blendEquation(n.FUNC_ADD),h=rs,M=rs),xt)switch(O){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,g=null,T=null,R=null,I.set(0,0,0),U=0,m=O,w=xt}return}ce=ce||ue,ie=ie||ge,Fe=Fe||Ie,(ue!==h||ce!==M)&&(n.blendEquationSeparate(He[ue],He[ce]),h=ue,M=ce),(ge!==y||Ie!==g||ie!==T||Fe!==R)&&(n.blendFuncSeparate(D[ge],D[Ie],D[ie],D[Fe]),y=ge,g=Ie,T=ie,R=Fe),(tt.equals(I)===!1||Ct!==U)&&(n.blendColor(tt.r,tt.g,tt.b,Ct),I.copy(tt),U=Ct),m=O,w=!1}function De(O,ue){O.side===mn?K(n.CULL_FACE):z(n.CULL_FACE);let ge=O.side===xn;ue&&(ge=!ge),Pe(ge),O.blending===zi&&O.transparent===!1?Xe(Bi):Xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Ie=O.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function me(O){O!==Jh?(z(n.CULL_FACE),O!==N&&(O===Cf?n.cullFace(n.BACK):O===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),N=O}function ht(O){O!==H&&(Q&&n.lineWidth(O),H=O)}function ye(O,ue,ge){O?(z(n.POLYGON_OFFSET_FILL),(X!==ue||Z!==ge)&&(n.polygonOffset(ue,ge),X=ue,Z=ge)):K(n.POLYGON_OFFSET_FILL)}function qe(O){O?z(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function Ot(O){O===void 0&&(O=n.TEXTURE0+te-1),ve!==O&&(n.activeTexture(O),ve=O)}function Dt(O,ue,ge){ge===void 0&&(ve===null?ge=n.TEXTURE0+te-1:ge=ve);let Ie=Te[ge];Ie===void 0&&(Ie={type:void 0,texture:void 0},Te[ge]=Ie),(Ie.type!==O||Ie.texture!==ue)&&(ve!==ge&&(n.activeTexture(ge),ve=ge),n.bindTexture(O,ue||L[O]),Ie.type=O,Ie.texture=ue)}function C(){const O=Te[ve];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(O){bt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),bt.copy(O))}function je(O){ut.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ut.copy(O))}function Be(O,ue){let ge=c.get(ue);ge===void 0&&(ge=new WeakMap,c.set(ue,ge));let Ie=ge.get(O);Ie===void 0&&(Ie=n.getUniformBlockIndex(ue,O.name),ge.set(O,Ie))}function Se(O,ue){const Ie=c.get(ue).get(O);l.get(ue)!==Ie&&(n.uniformBlockBinding(ue,Ie,O.__bindingPointIndex),l.set(ue,Ie))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ve=null,Te={},d={},u=new WeakMap,p=[],_=null,x=!1,m=null,h=null,y=null,g=null,M=null,T=null,R=null,I=new nt(0,0,0),U=0,w=!1,S=null,N=null,H=null,X=null,Z=null,bt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:K,bindFramebuffer:se,drawBuffers:re,useProgram:Ue,setBlending:Xe,setMaterial:De,setFlipSided:Pe,setCullFace:me,setLineWidth:ht,setPolygonOffset:ye,setScissorTest:qe,activeTexture:Ot,bindTexture:Dt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Oe,texImage3D:de,updateUBOMapping:Be,uniformBlockBinding:Se,texStorage2D:pe,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ge,scissor:Ee,viewport:je,reset:it}}function uv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,f=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return p?new OffscreenCanvas(C,b):uo("canvas")}function x(C,b,W){let ne=1;const oe=Dt(C);if((oe.width>W||oe.height>W)&&(ne=W/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(ne*oe.width),Ge=Math.floor(ne*oe.height);d===void 0&&(d=_(ee,Ge));const pe=b?_(ee,Ge):d;return pe.width=ee,pe.height=Ge,pe.getContext("2d").drawImage(C,0,0,ee,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Ge+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(C,b,W,ne,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=b;if(b===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),b===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),b===n.RGBA){const Ge=oe?co:_t.getTransfer(ne);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=Ge===St?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(C,b){let W;return C?b===null||b===xs||b===Jr?W=n.DEPTH24_STENCIL8:b===oi?W=n.DEPTH32F_STENCIL8:b===Zr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===Jr?W=n.DEPTH_COMPONENT24:b===oi?W=n.DEPTH_COMPONENT32F:b===Zr&&(W=n.DEPTH_COMPONENT16),W}function T(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fn&&C.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=C.target;b.removeEventListener("dispose",R),U(b),b.isVideoTexture&&f.delete(b)}function I(C){const b=C.target;b.removeEventListener("dispose",I),S(b)}function U(C){const b=i.get(C);if(b.__webglInit===void 0)return;const W=C.source,ne=u.get(W);if(ne){const oe=ne[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(C),Object.keys(ne).length===0&&u.delete(W)}i.remove(C)}function w(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const W=C.source,ne=u.get(W);delete ne[b.__cacheKey],a.memory.textures--}function S(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let oe=0;oe<b.__webglFramebuffer[ne].length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[ne][oe]);else n.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)n.deleteFramebuffer(b.__webglFramebuffer[ne]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=C.textures;for(let ne=0,oe=W.length;ne<oe;ne++){const ee=i.get(W[ne]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(W[ne])}i.remove(C)}let N=0;function H(){N=0}function X(){const C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function Z(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function te(C,b){const W=i.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function Q(C,b){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){L(W,C,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function le(C,b){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){L(W,C,b);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function j(C,b){const W=i.get(C);if(C.version>0&&W.__version!==C.version){z(W,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}const ve={[Wl]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Xl]:n.MIRRORED_REPEAT},Te={[Fn]:n.NEAREST,[Ap]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ze={[Lp]:n.NEVER,[kp]:n.ALWAYS,[Dp]:n.LESS,[Su]:n.LEQUAL,[Ip]:n.EQUAL,[Fp]:n.GEQUAL,[Up]:n.GREATER,[Np]:n.NOTEQUAL};function ot(C,b){if(b.type===oi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===Vo||b.magFilter===ga||b.magFilter===ls||b.minFilter===ai||b.minFilter===Vo||b.minFilter===ga||b.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ve[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ve[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ve[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Te[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Te[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fn||b.minFilter!==ga&&b.minFilter!==ls||b.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function bt(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R));const ne=b.source;let oe=u.get(ne);oe===void 0&&(oe={},u.set(ne,oe));const ee=Z(b);if(ee!==C.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),oe[ee].usedTimes++;const Ge=oe[C.__cacheKey];Ge!==void 0&&(oe[C.__cacheKey].usedTimes--,Ge.usedTimes===0&&w(b)),C.__cacheKey=ee,C.__webglTexture=oe[ee].texture}return W}function ut(C,b,W){return Math.floor(Math.floor(C/W)/b)}function F(C,b,W,ne){const ee=C.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,ne,b.data);else{ee.sort((de,Ee)=>de.start-Ee.start);let Ge=0;for(let de=1;de<ee.length;de++){const Ee=ee[Ge],je=ee[de],Be=Ee.start+Ee.count,Se=ut(je.start,b.width,4),it=ut(Ee.start,b.width,4);je.start<=Be+1&&Se===it&&ut(je.start+je.count-1,b.width,4)===Se?Ee.count=Math.max(Ee.count,je.start+je.count-Ee.start):(++Ge,ee[Ge]=je)}ee.length=Ge+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),ke=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let de=0,Ee=ee.length;de<Ee;de++){const je=ee[de],Be=Math.floor(je.start/4),Se=Math.ceil(je.count/4),it=Be%b.width,O=Math.floor(Be/b.width),ue=Se,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,it),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,it,O,ue,ge,W,ne,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function L(C,b,W){let ne=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=n.TEXTURE_3D);const oe=bt(C,b),ee=b.source;t.bindTexture(ne,C.__webglTexture,n.TEXTURE0+W);const Ge=i.get(ee);if(ee.version!==Ge.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);const pe=_t.getPrimaries(_t.workingColorSpace),ke=b.colorSpace===Fi?null:_t.getPrimaries(b.colorSpace),Oe=b.colorSpace===Fi||pe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let de=x(b.image,!1,s.maxTextureSize);de=Ot(b,de);const Ee=r.convert(b.format,b.colorSpace),je=r.convert(b.type);let Be=g(b.internalFormat,Ee,je,b.colorSpace,b.isVideoTexture);ot(ne,b);let Se;const it=b.mipmaps,O=b.isVideoTexture!==!0,ue=Ge.__version===void 0||oe===!0,ge=ee.dataReady,Ie=T(b,de);if(b.isDepthTexture)Be=M(b.format===ea,b.type),ue&&(O?t.texStorage2D(n.TEXTURE_2D,1,Be,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Be,de.width,de.height,0,Ee,je,null));else if(b.isDataTexture)if(it.length>0){O&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,it[0].width,it[0].height);for(let ce=0,ie=it.length;ce<ie;ce++)Se=it[ce],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ee,je,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Be,Se.width,Se.height,0,Ee,je,Se.data);b.generateMipmaps=!1}else O?(ue&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,de.width,de.height),ge&&F(b,de,Ee,je)):t.texImage2D(n.TEXTURE_2D,0,Be,de.width,de.height,0,Ee,je,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Be,it[0].width,it[0].height,de.depth);for(let ce=0,ie=it.length;ce<ie;ce++)if(Se=it[ce],b.format!==Jn)if(Ee!==null)if(O){if(ge)if(b.layerUpdates.size>0){const Fe=cd(Se.width,Se.height,b.format,b.type);for(const tt of b.layerUpdates){const Ct=Se.data.subarray(tt*Fe/Se.data.BYTES_PER_ELEMENT,(tt+1)*Fe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,tt,Se.width,Se.height,1,Ee,Ct)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,Ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Be,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,de.depth,Ee,je,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Be,Se.width,Se.height,de.depth,0,Ee,je,Se.data)}else{O&&ue&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,it[0].width,it[0].height);for(let ce=0,ie=it.length;ce<ie;ce++)Se=it[ce],b.format!==Jn?Ee!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Ee,je,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Be,Se.width,Se.height,0,Ee,je,Se.data)}else if(b.isDataArrayTexture)if(O){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Be,de.width,de.height,de.depth),ge)if(b.layerUpdates.size>0){const ce=cd(de.width,de.height,b.format,b.type);for(const ie of b.layerUpdates){const Fe=de.data.subarray(ie*ce/de.data.BYTES_PER_ELEMENT,(ie+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,de.width,de.height,1,Ee,je,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,je,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,de.width,de.height,de.depth,0,Ee,je,de.data);else if(b.isData3DTexture)O?(ue&&t.texStorage3D(n.TEXTURE_3D,Ie,Be,de.width,de.height,de.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,je,de.data)):t.texImage3D(n.TEXTURE_3D,0,Be,de.width,de.height,de.depth,0,Ee,je,de.data);else if(b.isFramebufferTexture){if(ue)if(O)t.texStorage2D(n.TEXTURE_2D,Ie,Be,de.width,de.height);else{let ce=de.width,ie=de.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,Be,ce,ie,0,Ee,je,null),ce>>=1,ie>>=1}}else if(it.length>0){if(O&&ue){const ce=Dt(it[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Be,ce.width,ce.height)}for(let ce=0,ie=it.length;ce<ie;ce++)Se=it[ce],O?ge&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ee,je,Se):t.texImage2D(n.TEXTURE_2D,ce,Be,Ee,je,Se);b.generateMipmaps=!1}else if(O){if(ue){const ce=Dt(de);t.texStorage2D(n.TEXTURE_2D,Ie,Be,ce.width,ce.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,je,de)}else t.texImage2D(n.TEXTURE_2D,0,Be,Ee,je,de);m(b)&&h(ne),Ge.__version=ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function z(C,b,W){if(b.image.length!==6)return;const ne=bt(C,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const ee=i.get(oe);if(oe.version!==ee.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);const Ge=_t.getPrimaries(_t.workingColorSpace),pe=b.colorSpace===Fi?null:_t.getPrimaries(b.colorSpace),ke=b.colorSpace===Fi||Ge===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let ie=0;ie<6;ie++)!Oe&&!de?Ee[ie]=x(b.image[ie],!0,s.maxCubemapSize):Ee[ie]=de?b.image[ie].image:b.image[ie],Ee[ie]=Ot(b,Ee[ie]);const je=Ee[0],Be=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),it=g(b.internalFormat,Be,Se,b.colorSpace),O=b.isVideoTexture!==!0,ue=ee.__version===void 0||ne===!0,ge=oe.dataReady;let Ie=T(b,je);ot(n.TEXTURE_CUBE_MAP,b);let ce;if(Oe){O&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,it,je.width,je.height);for(let ie=0;ie<6;ie++){ce=Ee[ie].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){const tt=ce[Fe];b.format!==Jn?Be!==null?O?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,tt.width,tt.height,Be,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,it,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,0,0,tt.width,tt.height,Be,Se,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe,it,tt.width,tt.height,0,Be,Se,tt.data)}}}else{if(ce=b.mipmaps,O&&ue){ce.length>0&&Ie++;const ie=Dt(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,it,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(de){O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ee[ie].width,Ee[ie].height,Be,Se,Ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,Ee[ie].width,Ee[ie].height,0,Be,Se,Ee[ie].data);for(let Fe=0;Fe<ce.length;Fe++){const Ct=ce[Fe].image[ie].image;O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,Ct.width,Ct.height,Be,Se,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,it,Ct.width,Ct.height,0,Be,Se,Ct.data)}}else{O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Be,Se,Ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,Be,Se,Ee[ie]);for(let Fe=0;Fe<ce.length;Fe++){const tt=ce[Fe];O?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,0,0,Be,Se,tt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe+1,it,Be,Se,tt.image[ie])}}}m(b)&&h(n.TEXTURE_CUBE_MAP),ee.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function K(C,b,W,ne,oe,ee){const Ge=r.convert(W.format,W.colorSpace),pe=r.convert(W.type),ke=g(W.internalFormat,Ge,pe,W.colorSpace),Oe=i.get(b),de=i.get(W);if(de.__renderTarget=b,!Oe.__hasExternalTextures){const Ee=Math.max(1,b.width>>ee),je=Math.max(1,b.height>>ee);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,ke,Ee,je,b.depth,0,Ge,pe,null):t.texImage2D(oe,ee,ke,Ee,je,0,Ge,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,oe,de.__webglTexture,0,ht(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,oe,de.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(C,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const ne=b.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,ee=M(b.stencilBuffer,oe),Ge=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ht(b);ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ee,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ee,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,C)}else{const ne=b.textures;for(let oe=0;oe<ne.length;oe++){const ee=ne[oe],Ge=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),ke=g(ee.internalFormat,Ge,pe,ee.colorSpace),Oe=ht(b);W&&ye(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ke,b.width,b.height):ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ke,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ke,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(b.depthTexture);ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const oe=ne.__webglTexture,ee=ht(b);if(b.depthTexture.format===Qr)ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(b.depthTexture.format===ea)ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ue(C){const b=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ne}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const ne=C.texture.mipmaps;ne&&ne.length>0?re(b.__webglFramebuffer[0],C):re(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=n.createRenderbuffer(),se(b.__webglDepthbuffer[ne],C,!1);else{const oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ee)}}else{const ne=C.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),se(b.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(C,b,W){const ne=i.get(C);b!==void 0&&K(ne.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ue(C)}function D(C){const b=C.texture,W=i.get(C),ne=i.get(b);C.addEventListener("dispose",I);const oe=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Ge=oe.length>1;if(Ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=b.version,a.memory.textures++),ee){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let ke=0;ke<b.mipmaps.length;ke++)W.__webglFramebuffer[pe][ke]=n.createFramebuffer()}else W.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)W.__webglFramebuffer[pe]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let pe=0,ke=oe.length;pe<ke;pe++){const Oe=i.get(oe[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){const ke=oe[pe];W.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);const Oe=r.convert(ke.format,ke.colorSpace),de=r.convert(ke.type),Ee=g(ke.internalFormat,Oe,de,ke.colorSpace,C.isXRRenderTarget===!0),je=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Ee,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),se(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ot(n.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)K(W.__webglFramebuffer[pe][ke],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke);else K(W.__webglFramebuffer[pe],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let pe=0,ke=oe.length;pe<ke;pe++){const Oe=oe[pe],de=i.get(Oe);let Ee=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),ot(Ee,Oe),K(W.__webglFramebuffer,C,Oe,n.COLOR_ATTACHMENT0+pe,Ee,0),m(Oe)&&h(Ee)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),ot(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let ke=0;ke<b.mipmaps.length;ke++)K(W.__webglFramebuffer[ke],C,b,n.COLOR_ATTACHMENT0,pe,ke);else K(W.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,pe,0);m(b)&&h(pe),t.unbindTexture()}C.depthBuffer&&Ue(C)}function Xe(C){const b=C.textures;for(let W=0,ne=b.length;W<ne;W++){const oe=b[W];if(m(oe)){const ee=y(C),Ge=i.get(oe).__webglTexture;t.bindTexture(ee,Ge),h(ee),t.unbindTexture()}}}const De=[],Pe=[];function me(C){if(C.samples>0){if(ye(C)===!1){const b=C.textures,W=C.width,ne=C.height;let oe=n.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(C),pe=b.length>1;if(pe)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const ke=C.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const de=i.get(b[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,W,ne,0,0,W,ne,oe,n.NEAREST),l===!0&&(De.length=0,Pe.length=0,De.push(n.COLOR_ATTACHMENT0+Oe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(De.push(ee),Pe.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const de=i.get(b[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function ye(C){const b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(C){const b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Ot(C,b){const W=C.colorSpace,ne=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==hr&&W!==Fi&&(_t.getTransfer(W)===St?(ne!==Jn||oe!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=le,this.setTextureCube=j,this.rebindTextures=He,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ye}function hv(n,e){function t(i,s=Fi){let r;const a=_t.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===la)return n.HALF_FLOAT;if(i===vu)return n.ALPHA;if(i===yu)return n.RGB;if(i===Jn)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===bu)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===Za||i===Ja||i===Qa||i===eo)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===$l||i===jl||i===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Zl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===fc||i===dc||i===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===pc||i===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===_c||i===xc||i===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`;class gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new hi({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _v extends Mr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new gv,h={},y=t.getContextAttributes();let g=null,M=null;const T=[],R=[],I=new Qe;let U=null;const w=new Sn;w.viewport=new wt;const S=new Sn;S.viewport=new wt;const N=[w,S],H=new k0;let X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let z=T[L];return z===void 0&&(z=new fl,T[L]=z),z.getTargetRaySpace()},this.getControllerGrip=function(L){let z=T[L];return z===void 0&&(z=new fl,T[L]=z),z.getGripSpace()},this.getHand=function(L){let z=T[L];return z===void 0&&(z=new fl,T[L]=z),z.getHandSpace()};function te(L){const z=R.indexOf(L.inputSource);if(z===-1)return;const K=T[z];K!==void 0&&(K.update(L.inputSource,L.frame,c||a),K.dispatchEvent({type:L.type,data:L.inputSource}))}function Q(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",le);for(let L=0;L<T.length;L++){const z=R[L];z!==null&&(R[L]=null,T[L].disconnect(z))}X=null,Z=null,m.reset();for(const L in h)delete h[L];e.setRenderTarget(g),p=null,u=null,d=null,s=null,M=null,F.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,se=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=y.stencil?ea:Qr,se=y.stencil?Jr:xs);const Ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new vs(u.textureWidth,u.textureHeight,{format:Jn,type:ui,depthTexture:new Ou(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const K={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new vs(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(L){for(let z=0;z<L.removed.length;z++){const K=L.removed[z],se=R.indexOf(K);se>=0&&(R[se]=null,T[se].disconnect(K))}for(let z=0;z<L.added.length;z++){const K=L.added[z];let se=R.indexOf(K);if(se===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=R.length){R.push(K),se=Ue;break}else if(R[Ue]===null){R[Ue]=K,se=Ue;break}if(se===-1)break}const re=T[se];re&&re.connect(K)}}const j=new k,ve=new k;function Te(L,z,K){j.setFromMatrixPosition(z.matrixWorld),ve.setFromMatrixPosition(K.matrixWorld);const se=j.distanceTo(ve),re=z.projectionMatrix.elements,Ue=K.projectionMatrix.elements,He=re[14]/(re[10]-1),D=re[14]/(re[10]+1),Xe=(re[9]+1)/re[5],De=(re[9]-1)/re[5],Pe=(re[8]-1)/re[0],me=(Ue[8]+1)/Ue[0],ht=He*Pe,ye=He*me,qe=se/(-Pe+me),Ot=qe*-Pe;if(z.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Ot),L.translateZ(qe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),re[10]===-1)L.projectionMatrix.copy(z.projectionMatrix),L.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const Dt=He+qe,C=D+qe,b=ht-Ot,W=ye+(se-Ot),ne=Xe*D/C*Dt,oe=De*D/C*Dt;L.projectionMatrix.makePerspective(b,W,ne,oe,Dt,C),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ze(L,z){z===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(z.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let z=L.near,K=L.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(K=m.depthFar)),H.near=S.near=w.near=z,H.far=S.far=w.far=K,(X!==H.near||Z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,Z=H.far),H.layers.mask=L.layers.mask|6,w.layers.mask=H.layers.mask&3,S.layers.mask=H.layers.mask&5;const se=L.parent,re=H.cameras;ze(H,se);for(let Ue=0;Ue<re.length;Ue++)ze(re[Ue],se);re.length===2?Te(H,w,S):H.projectionMatrix.copy(w.projectionMatrix),ot(L,H,se)};function ot(L,z,K){K===null?L.matrix.copy(z.matrixWorld):(L.matrix.copy(K.matrixWorld),L.matrix.invert(),L.matrix.multiply(z.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(z.projectionMatrix),L.projectionMatrixInverse.copy(z.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=na*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(L){l=L,u!==null&&(u.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(L){return h[L]};let bt=null;function ut(L,z){if(f=z.getViewerPose(c||a),_=z,f!==null){const K=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let se=!1;K.length!==H.cameras.length&&(H.cameras.length=0,se=!0);for(let D=0;D<K.length;D++){const Xe=K[D];let De=null;if(p!==null)De=p.getViewport(Xe);else{const me=d.getViewSubImage(u,Xe);De=me.viewport,D===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let Pe=N[D];Pe===void 0&&(Pe=new Sn,Pe.layers.enable(D),Pe.viewport=new wt,N[D]=Pe),Pe.matrix.fromArray(Xe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Xe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(De.x,De.y,De.width,De.height),D===0&&(H.matrix.copy(Pe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),se===!0&&H.cameras.push(Pe)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const D=d.getDepthInformation(K[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<K.length;D++){const Xe=K[D].camera;if(Xe){let De=h[Xe];De||(De=new Bu,h[Xe]=De);const Pe=d.getCameraImage(Xe);De.sourceTexture=Pe}}}}for(let K=0;K<T.length;K++){const se=R[K],re=T[K];se!==null&&re!==void 0&&re.update(se,z,c||a)}bt&&bt(L,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),_=null}const F=new Wu;F.setAnimationLoop(ut),this.setAnimationLoop=function(L){bt=L},this.dispose=function(){}}}const es=new ei,xv=new Et;function vv(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Lu(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,g,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,g):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===xn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===xn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h),g=y.envMap,M=y.envMapRotation;g&&(m.envMap.value=g,es.copy(M),es.x*=-1,es.y*=-1,es.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(es)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,g){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=g*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===xn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){const M=g.program;i.uniformBlockBinding(y,M)}function c(y,g){let M=s[y.id];M===void 0&&(_(y),M=f(y),s[y.id]=M,y.addEventListener("dispose",m));const T=g.program;i.updateUBOMapping(y,T);const R=e.render.frame;r[y.id]!==R&&(u(y),r[y.id]=R)}function f(y){const g=d();y.__bindingPointIndex=g;const M=n.createBuffer(),T=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,M),M}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const g=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let R=0,I=M.length;R<I;R++){const U=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,S=U.length;w<S;w++){const N=U[w];if(p(N,R,w,T)===!0){const H=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let Z=0;for(let te=0;te<X.length;te++){const Q=X[te],le=x(Q);typeof Q=="number"||typeof Q=="boolean"?(N.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,H+Z,N.__data)):Q.isMatrix3?(N.__data[0]=Q.elements[0],N.__data[1]=Q.elements[1],N.__data[2]=Q.elements[2],N.__data[3]=0,N.__data[4]=Q.elements[3],N.__data[5]=Q.elements[4],N.__data[6]=Q.elements[5],N.__data[7]=0,N.__data[8]=Q.elements[6],N.__data[9]=Q.elements[7],N.__data[10]=Q.elements[8],N.__data[11]=0):(Q.toArray(N.__data,Z),Z+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,g,M,T){const R=y.value,I=g+"_"+M;if(T[I]===void 0)return typeof R=="number"||typeof R=="boolean"?T[I]=R:T[I]=R.clone(),!0;{const U=T[I];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return T[I]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function _(y){const g=y.uniforms;let M=0;const T=16;for(let I=0,U=g.length;I<U;I++){const w=Array.isArray(g[I])?g[I]:[g[I]];for(let S=0,N=w.length;S<N;S++){const H=w[S],X=Array.isArray(H.value)?H.value:[H.value];for(let Z=0,te=X.length;Z<te;Z++){const Q=X[Z],le=x(Q),j=M%T,ve=j%le.boundary,Te=j+ve;M+=ve,Te!==0&&T-Te<le.storage&&(M+=T-Te),H.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=le.storage}}}const R=M%T;return R>0&&(M+=T-R),y.__size=M,y.__cache={},this}function x(y){const g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function m(y){const g=y.target;g.removeEventListener("dispose",m);const M=a.indexOf(g.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function h(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Yu{constructor(e={}){const{canvas:t=e0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,h=null;const y=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=jt;let R=0,I=0,U=null,w=-1,S=null;const N=new wt,H=new wt;let X=null;const Z=new nt(0);let te=0,Q=t.width,le=t.height,j=1,ve=null,Te=null;const ze=new wt(0,0,Q,le),ot=new wt(0,0,Q,le);let bt=!1;const ut=new Yc;let F=!1,L=!1;const z=new Et,K=new k,se=new wt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function He(){return U===null?j:1}let D=i;function Xe(E,G){return t.getContext(E,G)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ce,!1),D===null){const G="webgl2";if(D=Xe(G,E),D===null)throw Xe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let De,Pe,me,ht,ye,qe,Ot,Dt,C,b,W,ne,oe,ee,Ge,pe,ke,Oe,de,Ee,je,Be,Se,it;function O(){De=new L_(D),De.init(),Be=new hv(D,De),Pe=new w_(D,De,e,Be),me=new dv(D,De),Pe.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),ht=new U_(D),ye=new Jx,qe=new uv(D,De,me,ye,Pe,Be,ht),Ot=new T_(M),Dt=new P_(M),C=new z0(D),Se=new M_(D,C),b=new D_(D,C,ht,Se),W=new F_(D,b,C,ht),de=new N_(D,Pe,qe),pe=new E_(ye),ne=new Zx(M,Ot,Dt,De,Pe,Se,pe),oe=new vv(M,ye),ee=new ev,Ge=new av(De),Oe=new b_(M,Ot,Dt,me,W,p,l),ke=new cv(M,W,Pe),it=new yv(D,ht,Pe,me),Ee=new S_(D,De,ht),je=new I_(D,De,ht),ht.programs=ne.programs,M.capabilities=Pe,M.extensions=De,M.properties=ye,M.renderLists=ee,M.shadowMap=ke,M.state=me,M.info=ht}O();const ue=new _v(M,D);this.xr=ue,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=De.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=De.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(Q,le,!1))},this.getSize=function(E){return E.set(Q,le)},this.setSize=function(E,G,q=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,le=G,t.width=Math.floor(E*j),t.height=Math.floor(G*j),q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Q*j,le*j).floor()},this.setDrawingBufferSize=function(E,G,q){Q=E,le=G,j=q,t.width=Math.floor(E*q),t.height=Math.floor(G*q),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(ze)},this.setViewport=function(E,G,q,$){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,G,q,$),me.viewport(N.copy(ze).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(ot)},this.setScissor=function(E,G,q,$){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,G,q,$),me.scissor(H.copy(ot).multiplyScalar(j).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(E){me.setScissorTest(bt=E)},this.setOpaqueSort=function(E){ve=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,q=!0){let $=0;if(E){let V=!1;if(U!==null){const fe=U.texture.format;V=fe===Xc||fe===Wc||fe===Vc}if(V){const fe=U.texture.type,we=fe===ui||fe===xs||fe===Zr||fe===Jr||fe===zc||fe===Gc,Ne=Oe.getClearColor(),Le=Oe.getClearAlpha(),$e=Ne.r,Ze=Ne.g,Ve=Ne.b;we?(_[0]=$e,_[1]=Ze,_[2]=Ve,_[3]=Le,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=$e,x[1]=Ze,x[2]=Ve,x[3]=Le,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}G&&($|=D.DEPTH_BUFFER_BIT),q&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Oe.dispose(),ee.dispose(),Ge.dispose(),ye.dispose(),Ot.dispose(),Dt.dispose(),W.dispose(),Se.dispose(),it.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ti),ue.removeEventListener("sessionend",Sf),$i.stop()};function ge(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ht.autoReset,G=ke.enabled,q=ke.autoUpdate,$=ke.needsUpdate,V=ke.type;O(),ht.autoReset=E,ke.enabled=G,ke.autoUpdate=q,ke.needsUpdate=$,ke.type=V}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){const G=E.target;G.removeEventListener("dispose",ie),Fe(G)}function Fe(E){tt(E),ye.remove(E)}function tt(E){const G=ye.get(E).programs;G!==void 0&&(G.forEach(function(q){ne.releaseProgram(q)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,q,$,V,fe){G===null&&(G=re);const we=V.isMesh&&V.matrixWorld.determinant()<0,Ne=qh(E,G,q,$,V);me.setMaterial($,we);let Le=q.index,$e=1;if($.wireframe===!0){if(Le=b.getWireframeAttribute(q),Le===void 0)return;$e=2}const Ze=q.drawRange,Ve=q.attributes.position;let ct=Ze.start*$e,Mt=(Ze.start+Ze.count)*$e;fe!==null&&(ct=Math.max(ct,fe.start*$e),Mt=Math.min(Mt,(fe.start+fe.count)*$e)),Le!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,Le.count)):Ve!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,Ve.count));const Bt=Mt-ct;if(Bt<0||Bt===1/0)return;Se.setup(V,$,Ne,q,Le);let It,Tt=Ee;if(Le!==null&&(It=C.get(Le),Tt=je,Tt.setIndex(It)),V.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*He()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(V.isLine){let We=$.linewidth;We===void 0&&(We=1),me.setLineWidth(We*He()),V.isLineSegments?Tt.setMode(D.LINES):V.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else V.isPoints?Tt.setMode(D.POINTS):V.isSprite&&Tt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const We=V._multiDrawStarts,Nt=V._multiDrawCounts,gt=V._multiDrawCount,An=Le?C.get(Le).bytesPerElement:1,Cs=ye.get($).currentProgram.getUniforms();for(let Rn=0;Rn<gt;Rn++)Cs.setValue(D,"_gl_DrawID",Rn),Tt.render(We[Rn]/An,Nt[Rn])}else if(V.isInstancedMesh)Tt.renderInstances(ct,Bt,V.count);else if(q.isInstancedBufferGeometry){const We=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,We);Tt.renderInstances(ct,Bt,Nt)}else Tt.render(ct,Bt)};function Ct(E,G,q){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,ma(E,G,q),E.side=Xi,E.needsUpdate=!0,ma(E,G,q),E.side=mn):ma(E,G,q)}this.compile=function(E,G,q=null){q===null&&(q=E),h=Ge.get(q),h.init(G),g.push(h),q.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();const $=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const Ne=fe[we];Ct(Ne,q,V),$.add(Ne)}else Ct(fe,q,V),$.add(fe)}),h=g.pop(),$},this.compileAsync=function(E,G,q=null){const $=this.compile(E,G,q);return new Promise(V=>{function fe(){if($.forEach(function(we){ye.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){V(E);return}setTimeout(fe,10)}De.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let xt=null;function gi(E){xt&&xt(E)}function ti(){$i.stop()}function Sf(){$i.start()}const $i=new Wu;$i.setAnimationLoop(gi),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(E){xt=E,ue.setAnimationLoop(E),E===null?$i.stop():$i.start()},ue.addEventListener("sessionstart",ti),ue.addEventListener("sessionend",Sf),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,G,U),h=Ge.get(E,g.length),h.init(G),g.push(h),z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ut.setFromProjectionMatrix(z,li,G.reversedDepth),L=this.localClippingEnabled,F=pe.init(this.clippingPlanes,L),m=ee.get(E,y.length),m.init(),y.push(m),ue.enabled===!0&&ue.isPresenting===!0){const fe=M.xr.getDepthSensingMesh();fe!==null&&Go(fe,G,-1/0,M.sortObjects)}Go(E,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ve,Te),Ue=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ue&&Oe.addToRenderList(m,E),this.info.render.frame++,F===!0&&pe.beginShadows();const q=h.state.shadowsArray;ke.render(q,E,G),F===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,V=m.transmissive;if(h.setupLights(),G.isArrayCamera){const fe=G.cameras;if(V.length>0)for(let we=0,Ne=fe.length;we<Ne;we++){const Le=fe[we];Ef($,V,E,Le)}Ue&&Oe.render(E);for(let we=0,Ne=fe.length;we<Ne;we++){const Le=fe[we];wf(m,E,Le,Le.viewport)}}else V.length>0&&Ef($,V,E,G),Ue&&Oe.render(E),wf(m,E,G);U!==null&&I===0&&(qe.updateMultisampleRenderTarget(U),qe.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(M,E,G),Se.resetDefaultState(),w=-1,S=null,g.pop(),g.length>0?(h=g[g.length-1],F===!0&&pe.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Go(E,G,q,$){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ut.intersectsSprite(E)){$&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(z);const we=W.update(E),Ne=E.material;Ne.visible&&m.push(E,we,Ne,q,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ut.intersectsObject(E))){const we=W.update(E),Ne=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),se.copy(we.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(z)),Array.isArray(Ne)){const Le=we.groups;for(let $e=0,Ze=Le.length;$e<Ze;$e++){const Ve=Le[$e],ct=Ne[Ve.materialIndex];ct&&ct.visible&&m.push(E,we,ct,q,se.z,Ve)}}else Ne.visible&&m.push(E,we,Ne,q,se.z,null)}}const fe=E.children;for(let we=0,Ne=fe.length;we<Ne;we++)Go(fe[we],G,q,$)}function wf(E,G,q,$){const V=E.opaque,fe=E.transmissive,we=E.transparent;h.setupLightsView(q),F===!0&&pe.setGlobalState(M.clippingPlanes,q),$&&me.viewport(N.copy($)),V.length>0&&pa(V,G,q),fe.length>0&&pa(fe,G,q),we.length>0&&pa(we,G,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ef(E,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new vs(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?la:ui,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const fe=h.state.transmissionRenderTarget[$.id],we=$.viewport||N;fe.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);const Ne=M.getRenderTarget(),Le=M.getActiveCubeFace(),$e=M.getActiveMipmapLevel();M.setRenderTarget(fe),M.getClearColor(Z),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&Oe.render(q);const Ze=M.toneMapping;M.toneMapping=Gi;const Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),F===!0&&pe.setGlobalState(M.clippingPlanes,$),pa(E,q,$),qe.updateMultisampleRenderTarget(fe),qe.updateRenderTargetMipmap(fe),De.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Mt=0,Bt=G.length;Mt<Bt;Mt++){const It=G[Mt],Tt=It.object,We=It.geometry,Nt=It.material,gt=It.group;if(Nt.side===mn&&Tt.layers.test($.layers)){const An=Nt.side;Nt.side=xn,Nt.needsUpdate=!0,Tf(Tt,q,$,We,Nt,gt),Nt.side=An,Nt.needsUpdate=!0,ct=!0}}ct===!0&&(qe.updateMultisampleRenderTarget(fe),qe.updateRenderTargetMipmap(fe))}M.setRenderTarget(Ne,Le,$e),M.setClearColor(Z,te),Ve!==void 0&&($.viewport=Ve),M.toneMapping=Ze}function pa(E,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,fe=E.length;V<fe;V++){const we=E[V],Ne=we.object,Le=we.geometry,$e=we.group;let Ze=we.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),Ne.layers.test(q.layers)&&Tf(Ne,G,q,Le,Ze,$e)}}function Tf(E,G,q,$,V,fe){E.onBeforeRender(M,G,q,$,V,fe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(M,G,q,$,E,fe),V.transparent===!0&&V.side===mn&&V.forceSinglePass===!1?(V.side=xn,V.needsUpdate=!0,M.renderBufferDirect(q,G,$,V,E,fe),V.side=Xi,V.needsUpdate=!0,M.renderBufferDirect(q,G,$,V,E,fe),V.side=mn):M.renderBufferDirect(q,G,$,V,E,fe),E.onAfterRender(M,G,q,$,V,fe)}function ma(E,G,q){G.isScene!==!0&&(G=re);const $=ye.get(E),V=h.state.lights,fe=h.state.shadowsArray,we=V.state.version,Ne=ne.getParameters(E,V.state,fe,G,q),Le=ne.getProgramCacheKey(Ne);let $e=$.programs;$.environment=E.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(E.isMeshStandardMaterial?Dt:Ot).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",ie),$e=new Map,$.programs=$e);let Ze=$e.get(Le);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===we)return Rf(E,Ne),Ze}else Ne.uniforms=ne.getUniforms(E),E.onBeforeCompile(Ne,M),Ze=ne.acquireProgram(Ne,Le),$e.set(Le,Ze),$.uniforms=Ne.uniforms;const Ve=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=pe.uniform),Rf(E,Ne),$.needsLights=jh(E),$.lightsStateVersion=we,$.needsLights&&(Ve.ambientLightColor.value=V.state.ambient,Ve.lightProbe.value=V.state.probe,Ve.directionalLights.value=V.state.directional,Ve.directionalLightShadows.value=V.state.directionalShadow,Ve.spotLights.value=V.state.spot,Ve.spotLightShadows.value=V.state.spotShadow,Ve.rectAreaLights.value=V.state.rectArea,Ve.ltc_1.value=V.state.rectAreaLTC1,Ve.ltc_2.value=V.state.rectAreaLTC2,Ve.pointLights.value=V.state.point,Ve.pointLightShadows.value=V.state.pointShadow,Ve.hemisphereLights.value=V.state.hemi,Ve.directionalShadowMap.value=V.state.directionalShadowMap,Ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ve.spotShadowMap.value=V.state.spotShadowMap,Ve.spotLightMatrix.value=V.state.spotLightMatrix,Ve.spotLightMap.value=V.state.spotLightMap,Ve.pointShadowMap.value=V.state.pointShadowMap,Ve.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ze,$.uniformsList=null,Ze}function Af(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=to.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Rf(E,G){const q=ye.get(E);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function qh(E,G,q,$,V){G.isScene!==!0&&(G=re),qe.resetTextureUnits();const fe=G.fog,we=$.isMeshStandardMaterial?G.environment:null,Ne=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:hr,Le=($.isMeshStandardMaterial?Dt:Ot).get($.envMap||we),$e=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color;let Bt=Gi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Bt=M.toneMapping);const It=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=It!==void 0?It.length:0,We=ye.get($),Nt=h.state.lights;if(F===!0&&(L===!0||E!==S)){const dn=E===S&&$.id===w;pe.setState($,E,dn)}let gt=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Nt.state.version||We.outputColorSpace!==Ne||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==Le||$.fog===!0&&We.fog!==fe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==$e||We.vertexTangents!==Ze||We.morphTargets!==Ve||We.morphNormals!==ct||We.morphColors!==Mt||We.toneMapping!==Bt||We.morphTargetsCount!==Tt)&&(gt=!0):(gt=!0,We.__version=$.version);let An=We.currentProgram;gt===!0&&(An=ma($,G,V));let Cs=!1,Rn=!1,Ar=!1;const Ft=An.getUniforms(),On=We.uniforms;if(me.useProgram(An.program)&&(Cs=!0,Rn=!0,Ar=!0),$.id!==w&&(w=$.id,Rn=!0),Cs||S!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",E.projectionMatrix),Ft.setValue(D,"viewMatrix",E.matrixWorldInverse);const vn=Ft.map.cameraPosition;vn!==void 0&&vn.setValue(D,K.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Rn=!0,Ar=!0)}if(V.isSkinnedMesh){Ft.setOptional(D,V,"bindMatrix"),Ft.setOptional(D,V,"bindMatrixInverse");const dn=V.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ft.setValue(D,"boneTexture",dn.boneTexture,qe))}V.isBatchedMesh&&(Ft.setOptional(D,V,"batchingTexture"),Ft.setValue(D,"batchingTexture",V._matricesTexture,qe),Ft.setOptional(D,V,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",V._indirectTexture,qe),Ft.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",V._colorsTexture,qe));const Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&de.update(V,q,An),(Rn||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,Ft.setValue(D,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(On.envMap.value=Le,On.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(On.envMapIntensity.value=G.environmentIntensity),Rn&&(Ft.setValue(D,"toneMappingExposure",M.toneMappingExposure),We.needsLights&&$h(On,Ar),fe&&$.fog===!0&&oe.refreshFogUniforms(On,fe),oe.refreshMaterialUniforms(On,$,j,le,h.state.transmissionRenderTarget[E.id]),to.upload(D,Af(We),On,qe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(to.upload(D,Af(We),On,qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ft.setValue(D,"center",V.center),Ft.setValue(D,"modelViewMatrix",V.modelViewMatrix),Ft.setValue(D,"normalMatrix",V.normalMatrix),Ft.setValue(D,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const dn=$.uniformsGroups;for(let vn=0,Ho=dn.length;vn<Ho;vn++){const ji=dn[vn];it.update(ji,An),it.bind(ji,An)}}return An}function $h(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function jh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,G,q){const $=ye.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=G,ye.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){const q=ye.get(E);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const Yh=D.createFramebuffer();this.setRenderTarget=function(E,G=0,q=0){U=E,R=G,I=q;let $=!0,V=null,fe=!1,we=!1;if(E){const Le=ye.get(E);if(Le.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Le.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(Le.__hasExternalTextures)qe.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ve=E.depthTexture;if(Le.__boundDepthTexture!==Ve){if(Ve!==null&&ye.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}const $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(we=!0);const Ze=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?V=Ze[G][q]:V=Ze[G],fe=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?V=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[q]:V=Ze,N.copy(E.viewport),H.copy(E.scissor),X=E.scissorTest}else N.copy(ze).multiplyScalar(j).floor(),H.copy(ot).multiplyScalar(j).floor(),X=bt;if(q!==0&&(V=Yh),me.bindFramebuffer(D.FRAMEBUFFER,V)&&$&&me.drawBuffers(E,V),me.viewport(N),me.scissor(H),me.setScissorTest(X),fe){const Le=ye.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,q)}else if(we){const Le=G;for(let $e=0;$e<E.textures.length;$e++){const Ze=ye.get(E.textures[$e]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+$e,Ze.__webglTexture,q,Le)}}else if(E!==null&&q!==0){const Le=ye.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(E,G,q,$,V,fe,we,Ne=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){me.bindFramebuffer(D.FRAMEBUFFER,Le);try{const $e=E.textures[Ne],Ze=$e.format,Ve=$e.type;if(!Pe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-$&&q>=0&&q<=E.height-V&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(G,q,$,V,Be.convert(Ze),Be.convert(Ve),fe))}finally{const $e=U!==null?ye.get(U).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,G,q,$,V,fe,we,Ne=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le)if(G>=0&&G<=E.width-$&&q>=0&&q<=E.height-V){me.bindFramebuffer(D.FRAMEBUFFER,Le);const $e=E.textures[Ne],Ze=$e.format,Ve=$e.type;if(!Pe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(G,q,$,V,Be.convert(Ze),Be.convert(Ve),0);const Mt=U!==null?ye.get(U).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Mt);const Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await t0(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.deleteBuffer(ct),D.deleteSync(Bt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,q=0){const $=Math.pow(2,-q),V=Math.floor(E.image.width*$),fe=Math.floor(E.image.height*$),we=G!==null?G.x:0,Ne=G!==null?G.y:0;qe.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,we,Ne,V,fe),me.unbindTexture()};const Kh=D.createFramebuffer(),Zh=D.createFramebuffer();this.copyTextureToTexture=function(E,G,q=null,$=null,V=0,fe=null){fe===null&&(V!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=V,V=0):fe=0);let we,Ne,Le,$e,Ze,Ve,ct,Mt,Bt;const It=E.isCompressedTexture?E.mipmaps[fe]:E.image;if(q!==null)we=q.max.x-q.min.x,Ne=q.max.y-q.min.y,Le=q.isBox3?q.max.z-q.min.z:1,$e=q.min.x,Ze=q.min.y,Ve=q.isBox3?q.min.z:0;else{const Bn=Math.pow(2,-V);we=Math.floor(It.width*Bn),Ne=Math.floor(It.height*Bn),E.isDataArrayTexture?Le=It.depth:E.isData3DTexture?Le=Math.floor(It.depth*Bn):Le=1,$e=0,Ze=0,Ve=0}$!==null?(ct=$.x,Mt=$.y,Bt=$.z):(ct=0,Mt=0,Bt=0);const Tt=Be.convert(G.format),We=Be.convert(G.type);let Nt;G.isData3DTexture?(qe.setTexture3D(G,0),Nt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qe.setTexture2DArray(G,0),Nt=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(G,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const gt=D.getParameter(D.UNPACK_ROW_LENGTH),An=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cs=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),Ar=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const Ft=E.isDataArrayTexture||E.isData3DTexture,On=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){const Bn=ye.get(E),dn=ye.get(G),vn=ye.get(Bn.__renderTarget),Ho=ye.get(dn.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,vn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ho.__webglFramebuffer);for(let ji=0;ji<Le;ji++)Ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,V,Ve+ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(G).__webglTexture,fe,Bt+ji)),D.blitFramebuffer($e,Ze,we,Ne,ct,Mt,we,Ne,D.DEPTH_BUFFER_BIT,D.NEAREST);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ye.has(E)){const Bn=ye.get(E),dn=ye.get(G);me.bindFramebuffer(D.READ_FRAMEBUFFER,Kh),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zh);for(let vn=0;vn<Le;vn++)Ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bn.__webglTexture,V,Ve+vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bn.__webglTexture,V),On?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,fe,Bt+vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,fe),V!==0?D.blitFramebuffer($e,Ze,we,Ne,ct,Mt,we,Ne,D.COLOR_BUFFER_BIT,D.NEAREST):On?D.copyTexSubImage3D(Nt,fe,ct,Mt,Bt+vn,$e,Ze,we,Ne):D.copyTexSubImage2D(Nt,fe,ct,Mt,$e,Ze,we,Ne);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else On?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Nt,fe,ct,Mt,Bt,we,Ne,Le,Tt,We,It.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,fe,ct,Mt,Bt,we,Ne,Le,Tt,It.data):D.texSubImage3D(Nt,fe,ct,Mt,Bt,we,Ne,Le,Tt,We,It):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,ct,Mt,we,Ne,Tt,We,It.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,ct,Mt,It.width,It.height,Tt,It.data):D.texSubImage2D(D.TEXTURE_2D,fe,ct,Mt,we,Ne,Tt,We,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,gt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,An),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ar),fe===0&&G.generateMipmaps&&D.generateMipmap(Nt),me.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}const Nn={name:"Marblo",subtitle:"Island Roll",version:"3.3.0",appId:"com.arifulislam50.marblo",privacyUrl:"https://arifulislam50.github.io/3d-ball-adventure/privacy-policy.html",storeUrl:"https://arifulislam50.github.io/3d-ball-adventure/",contactUrl:"https://github.com/arifulislam50/3d-ball-adventure/issues"},En=6,Xt=[{id:"meadow",price:0,icon:"🌿",name:{en:"Green Meadow",bn:"সবুজ মাঠ"}},{id:"desert",price:0,icon:"🏜️",name:{en:"Sunset Desert",bn:"মরুভূমি"}},{id:"village",price:2e3,icon:"🌾",name:{en:"Bangla Village",bn:"বাংলার গ্রাম"}},{id:"ice",price:3200,icon:"❄️",name:{en:"Frozen Peaks",bn:"বরফের পাহাড়"}},{id:"beach",price:4400,icon:"🏖️",name:{en:"Cox's Bazar Beach",bn:"কক্সবাজার সৈকত"}},{id:"city",price:5600,icon:"🌃",name:{en:"Neon City",bn:"নিয়ন শহর"}},{id:"candy",price:6800,icon:"🍬",name:{en:"Candy Land",bn:"ক্যান্ডি ল্যান্ড"}},{id:"sundarbans",price:8e3,icon:"🐅",name:{en:"Sundarbans",bn:"সুন্দরবন"}},{id:"ocean",price:9600,icon:"🌊",name:{en:"Under the Sea",bn:"সমুদ্রের নিচে"}},{id:"autumn",price:11200,icon:"🍁",name:{en:"Autumn Hills",bn:"শরতের পাহাড়"}},{id:"volcano",price:12800,icon:"🌋",name:{en:"Volcano",bn:"আগ্নেয়গিরি"}},{id:"pirate",price:14400,icon:"🏴‍☠️",name:{en:"Pirate Island",bn:"জলদস্যুর দ্বীপ"}},{id:"cherry",price:16e3,icon:"🌸",name:{en:"Cherry Garden",bn:"চেরি বাগান"}},{id:"jungle",price:18400,icon:"🌴",name:{en:"Deep Jungle",bn:"গভীর জঙ্গল"}},{id:"forest",price:20800,icon:"🍄",name:{en:"Magic Forest",bn:"জাদুর বন"}},{id:"dino",price:24e3,icon:"🦖",name:{en:"Dino Valley",bn:"ডাইনোসর উপত্যকা"}},{id:"halloween",price:27200,icon:"🎃",name:{en:"Spooky Night",bn:"ভূতুড়ে রাত"}},{id:"crystal",price:30400,icon:"💎",name:{en:"Crystal Caves",bn:"ক্রিস্টাল গুহা"}},{id:"festive",price:34400,icon:"🎄",name:{en:"Winter Festival",bn:"শীতের উৎসব"}},{id:"sky",price:38400,icon:"☁️",name:{en:"Sky Kingdom",bn:"মেঘের রাজ্য"}},{id:"factory",price:43200,icon:"🤖",name:{en:"Robot Factory",bn:"রোবট কারখানা"}},{id:"arctic",price:48e3,icon:"🌌",name:{en:"Aurora Arctic",bn:"মেরুজ্যোতি"}},{id:"rainbow",price:56e3,icon:"🌈",name:{en:"Rainbow Land",bn:"রংধনুর দেশ"}},{id:"moon",price:68e3,icon:"🌕",name:{en:"Moon Base",bn:"চাঁদের ঘাঁটি"}},{id:"space",price:8e4,icon:"🚀",name:{en:"Outer Space",bn:"মহাকাশ"}}],Tr=n=>Math.max(0,Xt.findIndex(e=>e.id===n)),Jc=n=>Xt[Tr(n)],mr=(n,e)=>n*En+e,bv=(n,e)=>{const t=mr(n,e),i=Xt.length*En,s=Math.pow((t-1)/(i-1),.9)*.96;return Math.min(1,s+(e===En?.035:0))},Tn=(n=new Date)=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`,Ku=(n=Tn())=>[...n].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7),Gt={gameId:"800460224",testMode:!1,interstitial:"BP_Interstitial_Android",rewarded:"BP_Rewarded_Android",everyLevels:3,everyRuns:3,maxContinues:3,freeCoins:200,freeCoinsPerDay:5},Va=Xt.map(n=>n.id),Zu="marblo-save-v2",Mv=()=>(navigator.language||"").toLowerCase().startsWith("bn")?"bn":"en",Ju=()=>({coins:0,worlds:["meadow","desert"],progress:{},owned:{ball:["classic"],trail:["basic"],style:[],pet:[]},equip:{ball:"classic",trail:"basic",eyes:null,hat:null,face:null,back:null,pet:null},upgrades:{shield:0,magnet:0,speed:0,double:0,combo:0,lives:0,coinValue:0,freeShield:0},items:{tickets:1,startShield:0,skip:0},daily:{last:"",streak:0,best:0},spin:{last:""},missions:{date:"",list:[]},achievements:{},seen:{},chests:{},profile:{name:"",xp:0,level:1,title:"rookie",frame:"none",claimedLevel:1},worldPlays:{},ads:{levels:0,runs:0,coinsDay:"",coinsCount:0},stats:{time:0,coins:0,jumps:0,falls:0,hits:0,levels:0,bosses:0,threeStars:0,endlessBest:0,powerups:0,nodeath:0,chests:0,bestCombo:0,bestLevelCoins:0,fastest:0,purchases:0},lastWorld:"meadow",tutorialDone:!1,settings:{music:!0,sfx:!0,musicVol:.7,sfxVol:.8,vibe:!0,vibeStrength:"normal",control:"drag",sens:9,jump:"tap",difficulty:"normal",ballSpeed:"normal",quality:"auto",fps:60,shadows:!0,trailFx:!0,particles:!0,camera:"normal",shake:!0,showFps:!1,battery:!1,bigText:!1,lang:Mv()}});function Qu(n,e){for(const t in e)e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])&&n[t]&&typeof n[t]=="object"&&!Array.isArray(n[t])?Qu(n[t],e[t]):n[t]=e[t];return n}function Sv(){const n=Ju();try{const e=localStorage.getItem(Zu);if(e){const i=Qu(n,JSON.parse(e));for(const s in i.progress)i.progress[s].unlocked=Math.min(6,i.progress[s].unlocked||1);for(let s=0;s+1<Va.length;s++){const r=i.progress[Va[s]];r&&r.stars&&r.stars[6]&&!i.worlds.includes(Va[s+1])&&i.worlds.push(Va[s+1])}return i}const t=JSON.parse(localStorage.getItem("marblo-save-v1")||"null");if(t){n.coins=t.coins||0,n.owned.ball=Array.from(new Set(["classic",...t.owned||[]])),n.equip.ball=t.skin||"classic",n.tutorialDone=!!t.tutorialDone,Object.assign(n.settings,{music:t.settings?.music??!0,sfx:t.settings?.sfx??!0,vibe:t.settings?.vibe??!0,control:t.settings?.control||"drag"});const i={};for(let s=1;s<=12;s++)t.stars?.[s]&&(i[s]=t.stars[s]);n.progress.meadow={unlocked:Math.min(12,t.unlocked||1),stars:i,best:{}}}else{const i=Number(localStorage.getItem("ba-score")||0);i>0&&(n.coins=i)}}catch{}return n}const A=Sv();function at(){try{localStorage.setItem(Zu,JSON.stringify(A))}catch{}}function wv(){const n={...A.settings},e=Ju();for(const t of Object.keys(A))delete A[t];Object.assign(A,e,{settings:n}),at()}function ys(n){return A.progress[n]||(A.progress[n]={unlocked:1,stars:{},best:{}}),A.progress[n]}let lt=null,Or,hs,Qn,Sc,Ud=null,no=0,Xr=0,sr=null;const eh=()=>A.settings.sfx?.65*(A.settings.sfxVol??.8):0,Qc=()=>A.settings.music?.24*(A.settings.musicVol??.7):0;function Do(){if(lt){lt.state==="suspended"&&lt.resume();return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;lt=new n,Or=lt.createGain(),Or.gain.value=.9,Or.connect(lt.destination),hs=lt.createGain(),hs.gain.value=eh(),hs.connect(Or),Qn=lt.createGain(),Qn.gain.value=Qc(),Qn.connect(Or),sr&&ih(),Sc=lt.createBuffer(1,lt.sampleRate*.5,lt.sampleRate);const e=Sc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}function Ev(){lt&&(hs.gain.setTargetAtTime(eh(),lt.currentTime,.05),Qn.gain.setTargetAtTime(Qc(),lt.currentTime,.05))}function th(){lt&&lt.state==="running"&&lt.suspend()}function nh(){lt&&lt.state==="suspended"&&lt.resume()}function et(n,e,{type:t="sine",vol:i=.4,slide:s=0,delay:r=0,out:a=hs,attack:o=.005}={}){if(!lt)return;const l=lt.currentTime+r,c=lt.createOscillator(),f=lt.createGain();c.type=t,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(30,n+s),l+e),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(i,l+o),f.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(f),f.connect(a),c.start(l),c.stop(l+e+.02)}function Mi(n,e={}){io(n,{...e,out:hs})}function io(n,{vol:e=.3,freq:t=1200,delay:i=0,out:s,hp:r=!1}={}){if(!lt)return;const a=lt.currentTime+i,o=lt.createBufferSource();o.buffer=Sc;const l=lt.createBiquadFilter();l.type=r?"highpass":"lowpass",l.frequency.value=t;const c=lt.createGain();c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(c),c.connect(s||hs),o.start(a),o.stop(a+n)}const yt={coin:()=>{et(988,.08,{type:"square",vol:.18}),et(1319,.14,{type:"square",vol:.18,delay:.06})},gem:()=>[784,988,1175,1568].forEach((n,e)=>et(n,.16,{type:"triangle",vol:.3,delay:e*.06})),jump:()=>et(320,.18,{type:"sine",vol:.35,slide:420}),land:()=>Mi(.08,{vol:.25,freq:500}),hit:()=>{Mi(.3,{vol:.5,freq:900}),et(140,.35,{type:"sawtooth",vol:.25,slide:-80})},fall:()=>et(600,.6,{type:"triangle",vol:.3,slide:-480}),power:()=>[523,659,784,1047].forEach((n,e)=>et(n,.12,{type:"square",vol:.15,delay:e*.05})),shieldBreak:()=>{et(1200,.2,{type:"triangle",vol:.25,slide:-700}),Mi(.15,{vol:.2,freq:3e3})},checkpoint:()=>{et(660,.12,{type:"triangle",vol:.3}),et(990,.2,{type:"triangle",vol:.3,delay:.1})},win:()=>[523,659,784,1047,784,1047].forEach((n,e)=>et(n,e>3?.35:.15,{type:"square",vol:.18,delay:e*.11})),lose:()=>[392,330,262,196].forEach((n,e)=>et(n,.25,{type:"triangle",vol:.3,delay:e*.16})),click:()=>et(1500,.04,{type:"square",vol:.08}),buy:()=>[880,1109,1319].forEach((n,e)=>et(n,.12,{type:"triangle",vol:.3,delay:e*.07})),star:n=>et(880+n*220,.2,{type:"triangle",vol:.3}),boost:()=>{et(400,.25,{type:"sawtooth",vol:.15,slide:900}),Mi(.2,{vol:.15,freq:4e3})},pad:()=>{et(200,.35,{type:"square",vol:.18,slide:900}),et(500,.3,{type:"sine",vol:.2,slide:1200,delay:.05})},crumble:()=>Mi(.35,{vol:.3,freq:700}),meteor:()=>{Mi(.5,{vol:.5,freq:500}),et(90,.5,{type:"sawtooth",vol:.3,slide:-50})},double:()=>et(520,.15,{type:"triangle",vol:.3,slide:600}),tick:()=>et(1800,.025,{type:"square",vol:.06}),gift:()=>[659,784,988,1319,1568].forEach((n,e)=>et(n,.18,{type:"triangle",vol:.25,delay:e*.08})),error:()=>et(180,.18,{type:"square",vol:.15}),combo:n=>{const e=660*Math.pow(2,Math.min(12,n)/12);et(e,.1,{type:"square",vol:.12}),et(e*1.5,.14,{type:"triangle",vol:.14,delay:.05})},cheer:()=>{[523,659,784,1047,1319].forEach((n,e)=>et(n,.12,{type:"triangle",vol:.2,delay:e*.045})),Mi(.5,{vol:.12,freq:5e3,delay:.05})},portal:()=>{et(300,.45,{type:"sine",vol:.3,slide:1400}),et(1600,.35,{type:"triangle",vol:.12,slide:-1200,delay:.1})},reverse:()=>{et(900,.2,{type:"square",vol:.12,slide:-500}),et(400,.2,{type:"square",vol:.12,slide:500,delay:.15})},grow:()=>et(180,.4,{type:"sawtooth",vol:.18,slide:-90}),shrink:()=>et(900,.3,{type:"triangle",vol:.2,slide:1100}),roar:()=>{Mi(.9,{vol:.45,freq:400}),et(70,.9,{type:"sawtooth",vol:.3,slide:40}),et(95,.8,{type:"square",vol:.12,slide:-40,delay:.1})},smash:()=>{Mi(.25,{vol:.45,freq:1500}),et(220,.2,{type:"square",vol:.15,slide:-150})},slip:()=>et(1200,.25,{type:"sine",vol:.12,slide:-700}),levelUp:()=>[523,784,1047,1568].forEach((n,e)=>et(n,.2,{type:"triangle",vol:.22,delay:e*.09}))},Tv={pop:{bpm:[112,124],lead:"triangle",arp:"square",pad:"triangle",drums:"pop",swing:0},chill:{bpm:[84,96],lead:"sine",arp:"triangle",pad:"sine",drums:"soft",swing:.08},rock:{bpm:[128,140],lead:"sawtooth",arp:"square",pad:"sawtooth",drums:"rock",swing:0},space:{bpm:[100,110],lead:"sine",arp:"sine",pad:"triangle",drums:"soft",swing:0},spooky:{bpm:[96,106],lead:"square",arp:"triangle",pad:"sawtooth",drums:"pop",swing:.1},festive:{bpm:[120,132],lead:"square",arp:"triangle",pad:"triangle",drums:"pop",swing:.12},tribal:{bpm:[104,116],lead:"triangle",arp:"sine",pad:"sine",drums:"tribal",swing:.06},folk:{bpm:[100,112],lead:"triangle",arp:"triangle",pad:"sine",drums:"soft",swing:.1}},Av={meadow:["pop",[0,2,4,7,9],60],desert:["tribal",[0,1,4,5,7,8,10],57],village:["folk",[0,2,4,7,9],62],ice:["chill",[0,2,3,7,9],64],beach:["festive",[0,2,4,5,7,9,11],65],city:["rock",[0,3,5,7,10],55],candy:["pop",[0,2,4,5,7,9,11],67],sundarbans:["tribal",[0,2,3,7,8],58],ocean:["chill",[0,2,3,5,7,9,10],62],autumn:["folk",[0,2,3,5,7,8,10],60],volcano:["rock",[0,1,3,5,7,8,10],52],pirate:["festive",[0,2,3,5,7,8,10],57],cherry:["chill",[0,2,3,7,8],69],jungle:["tribal",[0,3,5,7,10],55],forest:["folk",[0,2,3,5,7,8,11],57],dino:["rock",[0,3,5,6,7,10],50],halloween:["spooky",[0,1,3,6,7,8,11],57],crystal:["space",[0,2,4,6,7,9,11],64],festive:["festive",[0,2,4,5,7,9,11],62],sky:["chill",[0,2,4,7,9],67],factory:["rock",[0,2,3,5,7,8,10],53],arctic:["space",[0,2,3,7,9],62],rainbow:["pop",[0,2,4,7,9],64],moon:["space",[0,2,4,6,9],60],space:["space",[0,2,4,6,7,9,11],57],menu:["pop",[0,2,4,7,9],62]},Rv=n=>440*Math.pow(2,(n-69)/12),Wa=(n,e,t=0)=>{const i=n.scale.length,s=Math.floor(e/i),r=(e%i+i)%i;return Rv(n.root+n.scale[r]+12*(s+t))};function Cv(n){const[e,t,i]=Av[n]||["pop",[0,2,4,7,9],60],s=Tv[e];let r=7;for(const p of n)r=r*31+p.charCodeAt(0)>>>0;const a=()=>(r=r*1103515245+12345>>>0)/4294967296,o=t.length,l=Array.from({length:8},(p,_)=>_===7&&a()<.6?-1:Math.floor(a()*(o+3))),c=(p,_)=>p.map((x,m)=>x<0||a()<.65?x<0?x:x+_*(m%2):Math.floor(a()*(o+3))),f=[...l,...c(l,1)],d=[...c(l,2),...c(l,-1)],u=[[0,3,4,0],[0,5,3,4],[0,4,5,3],[5,3,0,4]][Math.floor(a()*4)].map(p=>p%o);return{style:e,bpm:s.bpm[0]+Math.floor(a()*(s.bpm[1]-s.bpm[0])),root:i,scale:t,lead:s.lead,arp:s.arp,pad:s.pad,drums:s.drums,swing:s.swing,A:f,B:d,prog:u}}const Nd={};function ef(n,e=!1){const t=Nd[n]||(Nd[n]=Cv(n)),i=e?{...t,bpm:Math.round(t.bpm*1.15),lead:"sawtooth",drums:"rock",root:t.root-2,boss:!0}:t;sr&&sr!==i&&lt&&(Qn.gain.setTargetAtTime(1e-4,lt.currentTime,.12),setTimeout(()=>{lt&&Qn.gain.setTargetAtTime(Qc(),lt.currentTime,.3)},350)),sr=i,Xr=0,lt&&ih()}function ih(){Ud||(no=lt.currentTime+.1,Xr=0,Ud=setInterval(Pv,60))}function Fd(n,e){const t=Qn;n==="kick"?et(110,.16,{type:"sine",vol:.42,delay:e,out:t,slide:-70}):n==="snare"?(io(.12,{vol:.16,freq:2600,delay:e,out:t}),et(190,.08,{type:"triangle",vol:.1,delay:e,out:t})):n==="hat"?io(.035,{vol:.06,freq:9e3,delay:e,out:t,hp:!0}):n==="tom"?et(170,.18,{type:"sine",vol:.25,delay:e,out:t,slide:-60}):n==="shaker"&&io(.05,{vol:.05,freq:6e3,delay:e,out:t,hp:!0})}const kd={pop:{kick:[0,8,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14]},soft:{kick:[0,10],snare:[8],shaker:[2,6,10,14]},rock:{kick:[0,3,8,11],snare:[4,12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]},tribal:{kick:[0,6,8],tom:[3,11,14],shaker:[1,5,9,13]}};function Pv(){if(!lt||!sr)return;const n=sr,e=60/n.bpm/4;for(;no<lt.currentTime+.25;){const t=Math.max(0,no-lt.currentTime),i=Math.floor(Xr/16),s=Xr%16,r=Math.floor(i/4)%2?n.B:n.A,a=n.prog[i%4];if(s%2===0){const l=r[i%2*8+s/2];l>=0&&et(Wa(n,l+a,1),e*1.8,{type:n.lead,vol:.13,delay:t,out:Qn,attack:.012})}i%8!==0&&et(Wa(n,a+[0,2,4,2][s%4],0),e*.9,{type:n.arp,vol:.045,delay:t,out:Qn}),s===0&&[0,2,4].forEach(l=>et(Wa(n,a+l,0),e*15,{type:n.pad,vol:.035,delay:t,out:Qn,attack:.25})),(s%4===0||n.drums==="rock"&&s%2===0)&&et(Wa(n,a+(s===8&&n.drums!=="soft"?4:0),-1),e*3.2,{type:"triangle",vol:.3,delay:t,out:Qn,attack:.01});const o=kd[n.drums]||kd.pop;for(const l in o)o[l].includes(s)&&Fd(l,t);i%8===7&&s>=12&&Fd(n.drums==="tribal"?"tom":"snare",t),no+=e*(s%2?1-n.swing:1+n.swing),Xr++}}var gr;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(gr||(gr={}));class bl extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const Lv=n=>{var e,t;return n?.androidBridge?"android":!((t=(e=n?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},Dv=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:Lv(n),r=()=>s()!=="web",a=d=>{const u=c.get(d);return!!(u?.platforms.has(s())||o(d))},o=d=>{var u;return(u=t.PluginHeaders)===null||u===void 0?void 0:u.find(p=>p.name===d)},l=d=>n.console.error(d),c=new Map,f=(d,u={})=>{const p=c.get(d);if(p)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),p.proxy;const _=s(),x=o(d);let m;const h=async()=>(!m&&_ in u?m=typeof u[_]=="function"?m=await u[_]():m=u[_]:e!==null&&!m&&"web"in u&&(m=typeof u.web=="function"?m=await u.web():m=u.web),m),y=(U,w)=>{var S,N;if(x){const H=x?.methods.find(X=>w===X.name);if(H)return H.rtype==="promise"?X=>t.nativePromise(d,w.toString(),X):(X,Z)=>t.nativeCallback(d,w.toString(),X,Z);if(U)return(S=U[w])===null||S===void 0?void 0:S.bind(U)}else{if(U)return(N=U[w])===null||N===void 0?void 0:N.bind(U);throw new bl(`"${d}" plugin is not implemented on ${_}`,gr.Unimplemented)}},g=U=>{let w;const S=(...N)=>{const H=h().then(X=>{const Z=y(X,U);if(Z){const te=Z(...N);return w=te?.remove,te}else throw new bl(`"${d}.${U}()" is not implemented on ${_}`,gr.Unimplemented)});return U==="addListener"&&(H.remove=async()=>w()),H};return S.toString=()=>`${U.toString()}() { [capacitor code] }`,Object.defineProperty(S,"name",{value:U,writable:!1,configurable:!1}),S},M=g("addListener"),T=g("removeListener"),R=(U,w)=>{const S=M({eventName:U},w).then(X=>X),N=async()=>{const X=await S;await T({eventName:U,callbackId:X})},H=new Promise(X=>S.then(()=>X({remove:N})));return H.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await N()},H},I=new Proxy({},{get(U,w){switch(w){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return x?R:M;case"removeListener":return T;default:return g(w)}}});return i[d]=I,c.set(d,{name:d,proxy:I,platforms:new Set([...Object.keys(u),...x?[_]:[]])}),I};return t.convertFileSrc||(t.convertFileSrc=d=>d),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=f,t.Exception=bl,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},Iv=n=>n.Capacitor=Dv(n),_r=Iv(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),As=_r.registerPlugin;class tf{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new _r.Exception(e,gr.Unimplemented)}unavailable(e="not available"){return new _r.Exception(e,gr.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const Od=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Bd=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Uv extends tf{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Bd(s).trim(),r=Bd(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=Od(e.key),i=Od(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}As("CapacitorCookies",{web:()=>new Uv});const Nv=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),Fv=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},kv=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,Ov=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=Fv(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class Bv extends tf{async request(e){const t=Ov(e,e.webFetchExtra),i=kv(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await Nv(c);break;case"json":l=await r.json();break;default:l=await r.text()}const f={};return r.headers.forEach((d,u)=>{f[u]=d}),{data:l,headers:f,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}As("CapacitorHttp",{web:()=>new Bv});var zd;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(zd||(zd={}));var Gd;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Gd||(Gd={}));class zv extends tf{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}As("SystemBars",{web:()=>new zv});const Gv="modulepreload",Hv=function(n,e){return new URL(n,e).href},Hd={},nf=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(f=>{if(f=Hv(f,i),f in Hd)return;Hd[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(i)for(let _=a.length-1;_>=0;_--){const x=a[_];if(x.href===f&&(!d||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":Gv,d||(p.as="script"),p.crossOrigin="",p.href=f,l&&p.setAttribute("nonce",l),document.head.appendChild(p),d)return new Promise((_,x)=>{p.addEventListener("load",_),p.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};var mo;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(mo||(mo={}));var Vd;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(Vd||(Vd={}));const Wd=As("Haptics",{web:()=>nf(()=>import("./web-BT-2IODv.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),go=As("App",{web:()=>nf(()=>import("./web-Dt3LMtwm.js"),[],import.meta.url).then(n=>new n.AppWeb)}),Vv=As("Share",{web:()=>nf(()=>import("./web-BEAI66cE.js"),[],import.meta.url).then(n=>new n.ShareWeb)}),da=_r.isNativePlatform();function Zn(n="light"){if(!A.settings.vibe)return;const e=A.settings.vibeStrength||"normal",t={light:0,medium:1,heavy:2}[n]+(e==="light"?-1:e==="strong"?1:0);try{da?t>=2?Wd.vibrate({duration:t>=3?320:200}):t>=0&&Wd.impact({style:t===1?mo.Medium:mo.Light}):navigator.vibrate&&t>=0&&navigator.vibrate([20,50,180,320][t])}catch{}}function Wv(n){da&&go.addListener("backButton",n)}function Xv(n,e){da&&(go.addListener("pause",n),go.addListener("resume",e)),document.addEventListener("visibilitychange",()=>document.hidden?n():e())}function qv(){da&&go.exitApp()}async function sh(n,e,t){try{return da?(await Vv.share({title:n,text:e,url:t,dialogTitle:n}),!0):navigator.share?(await navigator.share({title:n,text:e,url:t}),!0):(await navigator.clipboard?.writeText(`${e} ${t}`),"copied")}catch{return!1}}function Ml(n){window.open(n,"_blank")}const $v=Xt.map(n=>n.id),pi=[{id:"classic",name:"Classic",price:0,trail:16758062},{id:"ocean",name:"Ocean",price:60,trail:4175871},{id:"tennis",name:"Tennis",price:90,trail:14221130},{id:"cricket",name:"Cricket",price:100,trail:16730698},{id:"melon",name:"Melon",price:120,trail:7068762},{id:"beachball",name:"Beach Ball",price:140,trail:16747066},{id:"soccer",name:"Soccer",price:180,trail:16777215},{id:"smiley",name:"Smiley",price:190,trail:16769354},{id:"basket",name:"Basketball",price:200,trail:16747066},{id:"volley",name:"Volleyball",price:210,trail:3836671},{id:"bowling",name:"Bowling",price:220,trail:4877055},{id:"eightball",name:"8-Ball",price:240,trail:16777215},{id:"candy",name:"Candy Swirl",price:250,trail:16743112},{id:"lava",name:"Lava",price:260,trail:16734751},{id:"polka",name:"Polka Dots",price:270,trail:16734858},{id:"donut",name:"Donut",price:280,trail:16751317},{id:"ladybug",name:"Ladybug",price:290,trail:16726586},{id:"icy",name:"Ice",price:300,trail:12580095},{id:"cookie",name:"Cookie",price:310,trail:14196826},{id:"zebra",name:"Zebra",price:320,trail:16777215},{id:"checker",name:"Checker",price:330,trail:16777215},{id:"galaxy",name:"Galaxy",price:340,trail:11893759},{id:"camo",name:"Camo",price:350,trail:8034890},{id:"jelly",name:"Jelly",price:360,trail:7012234},{id:"moon",name:"Moon",price:380,trail:14673134},{id:"earth",name:"Earth",price:400,trail:4895743},{id:"pumpkin",name:"Pumpkin",price:400,trail:16747034},{id:"bubble",name:"Bubble",price:420,trail:13168895},{id:"marble",name:"Glass Marble",price:440,trail:5951999},{id:"gold",name:"Gold",price:450,trail:16769126},{id:"disco",name:"Disco",price:450,trail:16732120},{id:"copper",name:"Copper",price:480,trail:16751194},{id:"bd",name:"Bangladesh",price:500,trail:42577},{id:"rainbow",name:"Rainbow",price:500,trail:16731983},{id:"sunball",name:"Sun",price:550,trail:16762938},{id:"neon",name:"Neon",price:600,trail:3143679},{id:"diamond",name:"Diamond",price:1e3,trail:13170431},{id:"crystal",name:"Crystal",price:1100,trail:12614655},{id:"fire",name:"Fire",price:1200,trail:16738816},{id:"cyber",name:"Cyber",price:1300,trail:3145626},{id:"robot",name:"Robot",price:1500,trail:10137800},{id:"plasma",name:"Plasma",price:2e3,trail:16732120},{id:"mint",name:"Mint",price:150,trail:7002288},{id:"orange",name:"Orange",price:170,trail:16751130},{id:"grape",name:"Grape",price:230,trail:10115800},{id:"strawberry",name:"Strawberry",price:260,trail:16726602},{id:"peach",name:"Peach",price:290,trail:16751226},{id:"sky",name:"Cloudy Sky",price:320,trail:6998271},{id:"leaf",name:"Leafy",price:340,trail:7068762},{id:"coral",name:"Coral",price:360,trail:16743018},{id:"sand",name:"Sand",price:380,trail:15255690},{id:"tiger",name:"Tiger",price:520,trail:16751130},{id:"panda",name:"Panda",price:540,trail:16777215},{id:"steel",name:"Steel",price:900,trail:12109012},{id:"rose",name:"Rose Gold",price:1150,trail:16747184},{id:"emerald",name:"Emerald",price:1400,trail:1759354},{id:"ruby",name:"Ruby",price:1600,trail:15209514},{id:"sapphire",name:"Sapphire",price:1800,trail:2775807},{id:"dragonscale",name:"Dragon Scale",price:3e3,trail:3866506,legendary:!0},{id:"aurora",name:"Aurora",price:3500,trail:5963720,legendary:!0},{id:"royal",name:"Royal Purple",price:4e3,trail:11557631,legendary:!0},{id:"kingdiamond",name:"Diamond King",price:5e3,trail:13170431,legendary:!0},{id:"blackhole",name:"Black Hole",price:6e3,trail:10115839,legendary:!0},{id:"phoenixfire",name:"Phoenix Flame",price:7e3,trail:16734746,legendary:!0},{id:"thunder",name:"Thunder God",price:7500,trail:8050943,legendary:!0},{id:"goldcrown",name:"Golden Crown",price:8e3,trail:16765498,legendary:!0},{id:"nebula",name:"Nebula",price:9e3,trail:16743128,legendary:!0},{id:"rainbowstar",name:"Rainbow Star",price:1e4,trail:16777215,legendary:!0},{id:"lavaking",name:"Lava King",price:6500,trail:16734720,legendary:!0},{id:"frostqueen",name:"Frost Queen",price:7200,trail:12580095,legendary:!0},{id:"candyking",name:"Candy King",price:8200,trail:16726666,legendary:!0},{id:"oceanlord",name:"Ocean Lord",price:8800,trail:3854847,legendary:!0},{id:"starlord",name:"Star Lord",price:9500,trail:16769354,legendary:!0},{id:"cosmic",name:"Cosmic",master:4e5,trail:11565823,legendary:!0},{id:"infinity",name:"Infinity",master:55e4,trail:16777215,legendary:!0},{id:"godball",name:"Golden God",master:75e4,trail:16765498,legendary:!0},{id:"champion",name:"Champion",price:0,rare:"boss1",trail:16765498},{id:"phoenix",name:"Phoenix",price:0,rare:"boss5",trail:16726554},{id:"streak",name:"Lucky Seven",price:0,rare:"streak7",trail:4906624},{id:"starball",name:"Superstar",price:0,rare:"star",trail:16773754},{id:"comet",name:"Comet",price:0,rare:"endless",trail:9099519},{id:"treasure",name:"Treasure",price:0,rare:"chests",trail:16765498},{id:"veteran",name:"Veteran",price:0,rare:"level20",trail:5951999},{id:"combo",name:"Combo Master",price:0,rare:"combo",trail:16747034},{id:"halfway",name:"Halfway Hero",price:0,rare:"level75",trail:11557631},{id:"allstar",name:"All-Star",price:0,rare:"stars100",trail:16769354},{id:"legend150",name:"Legend 150",price:0,rare:"level150",trail:16765498}],Ci=[{id:"basic",name:"Classic",price:0,mode:"ribbon",look:"ball"},{id:"rainbow",name:"Rainbow",price:150,mode:"ribbon",look:"rainbow"},{id:"firetrail",name:"Fire",price:200,mode:"ribbon",look:"fire",spark:16742938},{id:"frost",name:"Frost",price:200,mode:"ribbon",look:"ice",spark:12580095},{id:"oceantrail",name:"Ocean",price:220,mode:"ribbon",look:"ocean"},{id:"toxic",name:"Toxic",price:240,mode:"ribbon",look:"toxic",spark:8060730},{id:"goldtrail",name:"Gold",price:250,mode:"ribbon",look:"gold",spark:16765498},{id:"sunset",name:"Sunset",price:260,mode:"ribbon",look:"sunset"},{id:"candytrail",name:"Candy",price:280,mode:"ribbon",look:"candy"},{id:"bdtrail",name:"Bangladesh",price:300,mode:"ribbon",look:"bd"},{id:"neontrail",name:"Neon",price:300,mode:"ribbon",look:"neon"},{id:"galaxytrail",name:"Galaxy",price:320,mode:"ribbon",look:"galaxy",spark:11565823},{id:"stars",name:"Stars",price:300,mode:"emoji",emoji:"⭐"},{id:"hearts",name:"Hearts",price:300,mode:"emoji",emoji:"❤️"},{id:"bubbles",name:"Bubbles",price:350,mode:"emoji",emoji:"🫧"},{id:"notes",name:"Music",price:400,mode:"emoji",emoji:"🎵"},{id:"snowflakes",name:"Snowflakes",price:420,mode:"emoji",emoji:"❄️"},{id:"petals",name:"Petals",price:450,mode:"emoji",emoji:"🌸"},{id:"coinsTrail",name:"Coins",price:600,mode:"emoji",emoji:"🪙"},{id:"lightning",name:"Lightning",price:800,mode:"spark",spark:8050943},{id:"diamonds",name:"Diamonds",price:1500,mode:"emoji",emoji:"💎"},{id:"butterflies",name:"Butterflies",price:2e3,mode:"emoji",emoji:"🦋"},{id:"money",name:"Money Rain",price:3e3,mode:"emoji",emoji:"💸"},{id:"cometTrail",name:"Comet",price:4e3,mode:"emoji",emoji:"🌠",spark:9099519},{id:"dragonfire",name:"Dragon Fire",price:5e3,mode:"emoji",emoji:"🔥",spark:16734746},{id:"clover",name:"Lucky Clover",price:330,mode:"emoji",emoji:"🍀"},{id:"balloons",name:"Balloons",price:380,mode:"emoji",emoji:"🎈"},{id:"sweets",name:"Sweets",price:420,mode:"emoji",emoji:"🍬"},{id:"moons",name:"Moons",price:500,mode:"emoji",emoji:"🌙"},{id:"ghosts",name:"Ghosts",price:650,mode:"emoji",emoji:"👻"},{id:"fireworks",name:"Fireworks",price:1200,mode:"emoji",emoji:"🎆",spark:16765498},{id:"crowns",name:"Crowns",price:2500,mode:"emoji",emoji:"👑",spark:16765498},{id:"rockets",name:"Rockets",price:3500,mode:"emoji",emoji:"🚀",spark:16747034},{id:"planets",name:"Planets",price:4500,mode:"emoji",emoji:"🪐",spark:11565823},{id:"unicorns",name:"Unicorn Magic",master:4e5,mode:"emoji",emoji:"🦄",spark:16743128}],ua=[{id:"eyes_cute",slot:"eyes",name:"Cute eyes",price:80,icon:"🥺"},{id:"eyes_angry",slot:"eyes",name:"Angry eyes",price:120,icon:"😠"},{id:"eyes_sleepy",slot:"eyes",name:"Sleepy eyes",price:120,icon:"😴"},{id:"eyes_wink",slot:"eyes",name:"Wink",price:150,icon:"😉"},{id:"eyes_cool",slot:"eyes",name:"Cool eyes",price:180,icon:"😏"},{id:"eyes_star",slot:"eyes",name:"Star eyes",price:200,icon:"🤩"},{id:"eyes_heart",slot:"eyes",name:"Heart eyes",price:250,icon:"😍"},{id:"eyes_robot",slot:"eyes",name:"Robot visor",price:600,icon:"🤖"},{id:"hat_cap",slot:"hat",name:"Cap",price:180,icon:"🧢",emojiHat:!0},{id:"hat_bow",slot:"hat",name:"Bow",price:200,icon:"🎀",emojiHat:!0},{id:"hat_flower",slot:"hat",name:"Flower",price:220,icon:"🌼",emojiHat:!0},{id:"hat_top",slot:"hat",name:"Top hat",price:250,icon:"🎩",emojiHat:!0},{id:"hat_sun",slot:"hat",name:"Sun hat",price:280,icon:"👒",emojiHat:!0},{id:"hat_grad",slot:"hat",name:"Graduate",price:300,icon:"🎓",emojiHat:!0},{id:"hat_helmet",slot:"hat",name:"Helmet",price:320,icon:"🪖",emojiHat:!0},{id:"hat_phones",slot:"hat",name:"Headphones",price:350,icon:"🎧",emojiHat:!0},{id:"hat_horns",slot:"hat",name:"Devil horns",price:400,icon:"😈"},{id:"hat_crown",slot:"hat",name:"Crown",price:600,icon:"👑",emojiHat:!0},{id:"hat_halo",slot:"hat",name:"Halo",price:1500,icon:"😇"},{id:"hat_diamond",slot:"hat",name:"Diamond crown",price:4e3,icon:"💎"},{id:"face_blush",slot:"face",name:"Blush",price:100,icon:"☺️"},{id:"face_stache",slot:"face",name:"Mustache",price:140,icon:"🥸"},{id:"face_nerd",slot:"face",name:"Glasses",price:160,icon:"🤓"},{id:"face_shades",slot:"face",name:"Sunglasses",price:220,icon:"😎"},{id:"face_beard",slot:"face",name:"Beard",price:260,icon:"🧔"},{id:"face_monocle",slot:"face",name:"Monocle",price:500,icon:"🧐"},{id:"back_cape",slot:"back",name:"Hero cape",price:1200,icon:"🦸"},{id:"back_jet",slot:"back",name:"Jetpack",price:2500,icon:"🚀"},{id:"back_wings",slot:"back",name:"Angel wings",price:3500,icon:"🪽"},{id:"eyes_laser",slot:"eyes",name:"Laser eyes",price:900,icon:"🔴"},{id:"hat_party",slot:"hat",name:"Party",price:260,icon:"🎉",emojiHat:!0},{id:"hat_sunflower",slot:"hat",name:"Sunflower",price:280,icon:"🌻",emojiHat:!0},{id:"hat_cherry",slot:"hat",name:"Cherries",price:300,icon:"🍒",emojiHat:!0},{id:"hat_cupcake",slot:"hat",name:"Cupcake",price:340,icon:"🧁",emojiHat:!0},{id:"hat_rescue",slot:"hat",name:"Rescue helmet",price:380,icon:"⛑️",emojiHat:!0},{id:"hat_star",slot:"hat",name:"Star",price:450,icon:"⭐",emojiHat:!0},{id:"hat_rainbow",slot:"hat",name:"Rainbow",price:700,icon:"🌈",emojiHat:!0},{id:"hat_fire",slot:"hat",name:"Flame",price:1100,icon:"🔥",emojiHat:!0},{id:"hat_planet",slot:"hat",name:"Planet",price:1800,icon:"🪐",emojiHat:!0},{id:"hat_trophy",slot:"hat",name:"Trophy",price:3e3,icon:"🏆",emojiHat:!0},{id:"back_balloon",slot:"back",name:"Balloon",price:900,icon:"🎈",emojiHat:!0},{id:"back_kite",slot:"back",name:"Kite",price:1300,icon:"🪁",emojiHat:!0},{id:"back_rainbow",slot:"back",name:"Rainbow arc",price:4500,icon:"🌈",emojiHat:!0},{id:"hat_gem",slot:"hat",name:"Gem crown",master:5e5,icon:"💠",emojiHat:!0}],ha=[{id:"pet_chick",name:"Chick",price:800,icon:"🐤"},{id:"pet_cat",name:"Cat",price:1e3,icon:"🐱"},{id:"pet_dog",name:"Puppy",price:1e3,icon:"🐶"},{id:"pet_penguin",name:"Penguin",price:1200,icon:"🐧"},{id:"pet_fly",name:"Butterfly",price:1300,icon:"🦋"},{id:"pet_panda",name:"Panda",price:1500,icon:"🐼"},{id:"pet_fox",name:"Fox",price:1500,icon:"🦊"},{id:"pet_dragon",name:"Dragon",price:2e3,icon:"🐲"},{id:"pet_unicorn",name:"Unicorn",price:3e3,icon:"🦄"},{id:"pet_robot",name:"Robo Buddy",price:3500,icon:"🤖"},{id:"pet_owl",name:"Magic Owl",price:4e3,icon:"🦉"},{id:"pet_golddragon",name:"Golden Dragon",price:6e3,icon:"🐉"},{id:"pet_bunny",name:"Bunny",price:900,icon:"🐰"},{id:"pet_frog",name:"Frog",price:950,icon:"🐸"},{id:"pet_koala",name:"Koala",price:1400,icon:"🐨"},{id:"pet_turtle",name:"Turtle",price:1600,icon:"🐢"},{id:"pet_lion",name:"Lion",price:2500,icon:"🦁"},{id:"pet_tiger",name:"Tiger",price:2800,icon:"🐯"},{id:"pet_whale",name:"Whale",price:3800,icon:"🐳"},{id:"pet_phoenix",name:"Phoenix",master:6e5,icon:"🐦‍🔥"}],jv=[{id:"shield",costs:[800,2500,6e3,15e3,35e3]},{id:"magnet",costs:[800,2500,6e3,15e3,35e3]},{id:"speed",costs:[800,2500,6e3,15e3,35e3]},{id:"double",costs:[1500,5e3,14e3]},{id:"combo",costs:[3e3,9e3,25e3]},{id:"lives",costs:[8e3,25e3,7e4]},{id:"coinValue",costs:[12e3,4e4,12e4]},{id:"freeShield",costs:[8e4]}],Xa=n=>n>=2e4?Math.round(n/1e3)*1e3:Math.round(n/100)*100;function Yv(n,e=!1){return n?e?Xa(1e5+Math.max(0,n-3e3)/7e3*1e5):n<=600?Xa(1e3+Math.max(0,n-60)/540*4e3):n<=2e3?Xa(7500+(n-600)/1400*12500):Xa(2e4+Math.min(4e3,n-2e3)/4e3*4e4):0}for(const n of[pi,Ci,ua,ha])for(const e of n)e.price=e.master||Yv(e.price,!!e.legendary);function wc(){let n=0;for(const[e,t]of Object.entries(A.progress||{})){const i=$v.indexOf(e);if(i<0)continue;const s=Object.keys(t.stars||{}).map(Number).filter(r=>t.stars[r]>0);s.length&&(n=Math.max(n,i*6+Math.max(...s)))}return n}const _o=n=>{const e=A.upgrades;return{speed:4+e.speed,shield:10+3*e.shield,magnet:8+2*e.magnet,double:8+3*(e.double||0),slow:5,ghost:5,x2:10,star:6,fly:4,coinrain:0,giant:5}[n]},Kv=()=>6+.6*A.upgrades.magnet,qr=()=>[1,1.2,1.4,1.7][A.upgrades.coinValue||0],rh=()=>1+.3*(A.upgrades.combo||0),Dn={startShield:1e3,skip:2500,mystery:3e3,spin:400,legendPack:15e4},si={ball:"aurora",trail:"cometTrail",pet:"pet_golddragon"},Ec=[150,200,300,400,500,700,1200],Vi=[{type:"coins",n:100,w:22,label:"100"},{type:"coins",n:200,w:20,label:"200"},{type:"coins",n:400,w:14,label:"400"},{type:"shield",n:1,w:12,label:"🛡️"},{type:"coins",n:800,w:8,label:"800"},{type:"box",n:1,w:8,label:"📦"},{type:"shield",n:1,w:12,label:"🛡️"},{type:"coins",n:2e3,w:4,label:"2000"}],Zv=n=>{const e=A.stats;return{boss1:e.bosses>=1,boss5:e.bosses>=5,streak7:A.daily.best>=7,star:e.threeStars>=30,endless:e.endlessBest>=2e3,chests:(e.chests||0)>=20,level20:(A.profile?.level||1)>=20,combo:(e.bestCombo||0)>=30,level75:wc()>=75,level150:wc()>=150,stars100:(e.threeStars||0)>=100}[n]};function Io(){const n=[];for(const e of pi)e.rare&&Zv(e.rare)&&!A.owned.ball.includes(e.id)&&(A.owned.ball.push(e.id),n.push(e));return n}const Xd=n=>pi.find(e=>e.id===n)||pi[0],ah=n=>Ci.find(e=>e.id===n)||Ci[0],sf=n=>ua.find(e=>e.id===n),qd=n=>ha.find(e=>e.id===n),xr=_r.isNativePlatform(),$r=xr?As("UnityAdsBridge"):null;function Jv(){A.ads||(A.ads={levels:0,runs:0,coinsDay:"",coinsCount:0}),A.ads.spinDay||(A.ads.spinDay=""),A.ads.giftDay||(A.ads.giftDay=""),xr&&Gt.gameId&&($r.addListener("adsReady",n=>{jr.init=n.ok?"OK":"FAIL "+(n.error||"")}),$r.addListener("adLoad",n=>{jr[n.placement]=n.ok?"ready":n.error||"fail"})),xr&&Gt.gameId&&$r.init({gameId:Gt.gameId,testMode:Gt.testMode,placements:[Gt.interstitial,Gt.rewarded]}).catch(()=>{})}const jr={init:xr?"starting…":"demo (browser)"};function bs(){const n=e=>(e||"waiting…").toString().slice(0,70);return`Ads ${Gt.gameId} · init: ${n(jr.init)} · video: ${n(jr[Gt.rewarded])} · full: ${n(jr[Gt.interstitial])}`}let $d=0;function Qv(){!xr||Date.now()-$d<5e3||($d=Date.now(),$r.preload({placements:[Gt.interstitial,Gt.rewarded]}).catch(()=>{}))}let Sl=!1;async function rf(n){if(Sl)return{shown:!1,completed:!1};Sl=!0,th();try{return xr?await $r.show({placement:n}):await ny(n===Gt.rewarded)}catch{return{shown:!1,completed:!1}}finally{Sl=!1,nh()}}async function vr(){const n=await rf(Gt.rewarded);return!!(n&&n.completed)}async function ey(){A.ads.levels=(A.ads.levels||0)+1,at(),A.ads.levels%Gt.everyLevels===0&&await rf(Gt.interstitial)}async function ty(){A.ads.runs=(A.ads.runs||0)+1,at(),A.ads.runs%Gt.everyRuns===0&&await rf(Gt.interstitial)}function Uo(){return A.ads.coinsDay!==Tn()&&(A.ads.coinsDay=Tn(),A.ads.coinsCount=0),Gt.freeCoinsPerDay-A.ads.coinsCount}function rr(){return Math.min(600,Gt.freeCoins+3*wc())}function oh(){Uo(),A.ads.coinsCount++,at()}function ny(n){return new Promise(e=>{const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:99;background:#000d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px sans-serif;gap:14px";let i=3;t.innerHTML=`<div>📺 AD (demo)</div><div id="adN">${i}</div>`,document.body.appendChild(t);const s=setInterval(()=>{i--,t.querySelector("#adN").textContent=i,i<=0&&(clearInterval(s),t.remove(),e({shown:!0,completed:!0}))},700);n||t.addEventListener("click",()=>{clearInterval(s),t.remove(),e({shown:!0,completed:!1})})})}const iy="https://marblogame.goatcounter.com/count";function jd(n,e,t){try{const i=new URLSearchParams({p:n,t:e||n,e:t?"true":"false",s:`${screen.width},${screen.height},${devicePixelRatio||1}`,rnd:Math.random().toString(36).slice(2)}),s=new Image;s.src=`${iy}?${i}`}catch{}}function sy(){if(_r.isNativePlatform()){try{localStorage.getItem("marblo-installed")||(localStorage.setItem("marblo-installed","1"),jd("/app/install","New install",!0))}catch{}jd("/app/open",`Marblo app ${Nn.version}`)}}const lh=new Set;let tr=typeof navigator>"u"?!0:navigator.onLine!==!1;const Tc=()=>tr;function ry(n){lh.add(n)}function Br(n){n!==tr&&(tr=n,document.body.classList.toggle("offline",!tr),lh.forEach(e=>{try{e(tr)}catch{}}))}function ay(){document.body.classList.toggle("offline",!tr),window.addEventListener("online",()=>Br(!0)),window.addEventListener("offline",()=>Br(!1));const n=()=>{if(!navigator.onLine)return Br(!1);const e=new AbortController,t=setTimeout(()=>e.abort(),4e3);fetch("https://www.gstatic.com/generate_204",{mode:"no-cors",cache:"no-store",signal:e.signal}).then(()=>Br(!0)).catch(()=>Br(!1)).finally(()=>clearTimeout(t))};n(),setInterval(n,3e4),document.addEventListener("visibilitychange",()=>{document.hidden||n()})}function oy(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const zt=(n,e,t)=>n+(e-n)*t;function mt(n,e){const t=(n.z0-e)/(n.z0-n.z1);return{t,x:zt(n.cx0,n.cx1,t),y:zt(n.y0,n.y1,t)}}const ly=n=>["speed","shield","magnet","x2","coinrain",...n>=.06?["double"]:[],...n>=.12?["fly"]:[],...n>=.15?["giant"]:[],...n>=.18?["slow"]:[],...n>=.25?["ghost","star"]:[]];class ch{constructor(e,t,i,s=!1){this.r=oy(e),this.theme=t,this.d=i,this.boss=s,this.icy=t==="ice",this.lg={moon:.5,space:.62}[t]||1,this.z=10,this.x=0,this.y=0,this.sincePower=0,this.out=this.fresh()}fresh(){return{segs:[],coins:[],gems:[],powerups:[],obstacles:[],pads:[],deco:[],checkpoints:[],chests:[]}}take(){this.decorate(this.out);const e=this.out;return this.out=this.fresh(),e}pick(e){return e[Math.floor(this.r()*e.length)]}add(e,t={}){const i={z0:this.z,z1:this.z-e,cx0:this.x,cx1:this.x+(t.dx||0),y0:this.y,y1:this.y+(t.dy||0),w:t.w||4.5,type:t.type||(this.icy?"ice":"normal"),amp:t.amp||0,freq:t.freq||0,phase:this.r()*6.28,wind:t.wind||0,reverse:!!t.reverse,belt:t.belt||0,slick:!!t.slick};return this.out.segs.push(i),this.z-=e,this.x+=t.dx||0,this.y+=t.dy||0,i}coinLine(e,t,i=0){for(let s=0;s<t;s++){const r=zt(e.z0-1.5,e.z1+1.5,t===1?.5:s/(t-1)),a=mt(e,r);this.out.coins.push({x:a.x+i,y:a.y+1,z:r,seg:e.type==="moving"?e:null})}}coinArc(e,t=1.8,i=4){for(let s=1;s<=i;s++){const r=s/(i+1);this.out.coins.push({x:this.x,y:this.y+1+Math.sin(r*Math.PI)*t,z:this.z-e*r})}}width(){return zt(5.2,3.4,this.d)+this.r()*.8}lane(e){return this.pick([-1,0,1])*(e/2-1)}power(e,t){const i=mt(e,t);this.out.powerups.push({kind:this.pick(ly(this.d)),x:i.x,y:i.y+1.3,z:t})}start(){const e=this.add(18,{w:6,type:"normal"});this.coinLine(e,3,0)}pieces(){const e=this.d,t=()=>this.r(),i=this.out.obstacles,s=this.boss?.25:0;return[{min:0,w:3,fn:()=>{const r=this.width(),a=this.add(12+t()*6,{w:r});this.coinLine(a,5,this.lane(r));const o=t();if(o<.45+e*.3+s)i.push({type:"bumper",seg:a,z:zt(a.z0,a.z1,.5),range:r/2-.7,speed:1.2+e*1.6,phase:t()*6});else if(e>=.06&&o<.85){const l=zt(a.z0,a.z1,.6),c=mt(a,l),f=this.pick([-1,0,1]);[-1,0,1].filter(d=>d!==f).forEach(d=>i.push({type:"spike",x:c.x+d*(r/3),y:c.y,z:l}))}else{const l=zt(a.z0,a.z1,.3),c=mt(a,l);this.out.pads.push({type:"boost",x:c.x,y:c.y,z:l})}}},{min:.03,w:2,fn:()=>{const r=this.add(9+t()*5,{w:2.3,type:"bridge"});this.coinLine(r,4,0)}},{min:.03,w:2,fn:()=>{const r=2.2+e*1.8+t()*.6;this.coinArc(r),this.z-=r;const a=this.add(this.lg<1?9/this.lg+3:9,{w:4.5});this.coinLine(a,3,0)}},{min:.08,w:2,fn:()=>{const r=this.width()-.3,a=(t()<.5?-1:1)*(1.5+t()*1.8);this.coinLine(this.add(11,{w:r,dx:a}),4,0),this.coinLine(this.add(11,{w:r,dx:-a}),4,0)}},{min:.1,w:1.5,fn:()=>{const r=this.add(9,{w:4.2}),a=r.z1+3,o=mt(r,a),l=6+t()*2.5;this.out.pads.push({type:"jump",x:o.x,y:o.y,z:a,gap:l+3}),this.coinLine(r,2,0),this.coinArc(l,4.2,6),this.z-=l,this.coinLine(this.add(this.lg<1?10/this.lg+3:10,{w:4.8}),3,0)}},{min:.12,w:1.5,fn:()=>{const r=this.width(),a=1.4+t()*1.2;this.coinLine(this.add(9,{w:r,dy:a}),3,0);const o=this.add(7,{w:r});this.coinLine(o,3,this.lane(r)),t()<.5&&this.power(o,zt(o.z0,o.z1,.5)),this.coinLine(this.add(9,{w:r,dy:-a}),3,0)}},{min:.15,w:1.3,fn:()=>{const r=this.add(14,{w:4.4});this.coinLine(r,5,0);const a=zt(r.z0,r.z1,.5),o=mt(r,a);i.push({type:"laser",x:o.x,y:o.y,z:a,w:r.w,period:2.6-e*.6,phase:t()*3})}},{min:.18,w:1.5,fn:()=>{const r=this.add(15,{w:4.2});this.coinLine(r,5,0);const a=zt(r.z0,r.z1,.5),o=mt(r,a);i.push({type:"hammer",x:o.x,y:o.y,z:a,speed:1.6+e*1.3,phase:t()*6})}},{min:.2,w:1.3,fn:()=>{const r=4+Math.floor(t()*3);for(let a=0;a<r;a++){const o=this.add(3,{w:3.6,type:"crumble"});this.coinLine(o,1,0),this.z-=.12}this.add(6,{w:4.5})}},{min:.25,w:1.4,fn:()=>{const r=.9+e*.8,a=1.1+e*.7,o=t()*6.28;for(let l=0;l<3;l++){this.z-=.5;const c=this.add(4.8,{w:3.6,type:"moving",amp:r,freq:a});c.phase=o,this.coinLine(c,2,0)}this.z-=.5,this.add(8,{w:4.5})}},{min:.3,w:1.2,fn:()=>{const a=this.add(26,{w:4.4});this.coinLine(a,6,this.lane(4.4)),i.push({type:"boulder",seg:a,x:mt(a,a.z1+2).x+this.lane(4.4)*.6,z:a.z1+2,speed:5+e*3})}},{min:.1,w:1.3,fn:()=>{const r=this.width(),a=this.add(13,{w:r});this.coinLine(a,4,this.lane(r)),i.push({type:"saw",seg:a,z:zt(a.z0,a.z1,.55),range:r/2-.6,speed:1.4+e*1.8,phase:t()*6})}},{min:.12,w:1.2,fn:()=>{const r=this.add(14,{w:4.6});this.coinLine(r,4,0);const a=zt(r.z0,r.z1,.5),o=mt(r,a);i.push({type:"sweeper",x:o.x,y:o.y,z:a,len:2.1,speed:(t()<.5?-1:1)*(1.4+e*1.4),phase:t()*6})}},{min:.15,w:1.2,fn:()=>{const a=this.add(13,{w:4.6}),o=zt(a.z0,a.z1,.55),l=mt(a,o),c=this.pick([-1,0,1]);this.coinLine(a,4,c*(4.6/3)),i.push({type:"wall",x:l.x,y:l.y,z:o,w:4.6,hole:c*(4.6/3)})}},{min:.18,w:1.2,fn:()=>{const r=this.add(14,{w:4.4});this.coinLine(r,5,0);const a=zt(r.z0,r.z1,.5),o=mt(r,a);i.push({type:"popspikes",x:o.x,y:o.y,z:a,w:r.w,period:2.4-e*.5,phase:t()*3})}},{min:.22,w:1.1,fn:()=>{const a=this.add(14,{w:4.2});this.coinLine(a,5,0);const o=zt(a.z0,a.z1,.5),l=mt(a,o),c=this.pick([-1,0,1])*1.2;i.push({type:"crusher",x:l.x+c,y:l.y,z:o,period:2.6-e*.6,phase:t()*3})}},{min:.28,w:1.1,fn:()=>{const a=this.add(15,{w:4.4});this.coinLine(a,5,0);const o=zt(a.z0,a.z1,.5),l=mt(a,o),c=t()<.5?-1:1;i.push({type:"cannon",x:l.x,y:l.y,z:o,w:4.4,side:c,period:2.2-e*.5,phase:t()*2})}},{min:.2,w:1,fn:()=>{const a=this.add(15,{w:4.4,type:"ice",slick:!0}),o=this.pick([-1,1]);for(let l=0;l<6;l++){const c=zt(a.z0-1,a.z1+1,l/5),f=mt(a,c);this.out.coins.push({x:f.x+(l%2?o:-o)*1.1,y:f.y+1,z:c})}}},{min:.16,w:1,fn:()=>{const r=this.add(14,{w:4.4,belt:this.r()<.6?1:-1});if(this.coinLine(r,5,this.lane(4.4)),e>=.3&&this.r()<.5){const a=zt(r.z0,r.z1,.6);mt(r,a),i.push({type:"bumper",seg:r,z:a,range:1.5,speed:1.4+e,phase:this.r()*6})}}},{min:.3,w:.9,fn:()=>{const a=this.add(17,{w:4.6,reverse:!0}),o=this.pick([-1,1])*1.3;this.coinLine(a,6,o);const l=zt(a.z0,a.z1,.6),c=mt(a,l);i.push({type:"spike",x:c.x-o,y:c.y,z:l})}},{min:.24,w:.9,fn:()=>{const a=this.add(12,{w:4.6}),o=this.pick([-1,1])*1.2;this.coinLine(a,4,o);const l=a.z1+1.6,c=mt(a,l);this.z-=11;const f=this.add(11,{w:4.6});this.coinLine(f,3,0),i.push({type:"portal",x:c.x+o,y:c.y,z:l,ex:f.cx0,ey:f.y0,ez:f.z0-2.5})}},{min:.35,w:1.2,fn:()=>{const r=t()<.5?-1:1,a=this.add(16,{w:4.8,wind:r*(2.2+e*2)});this.coinLine(a,6,-r*1.2)}}]}run(e){const t=this.z-e,i=this.pieces();for(;this.z>t;){const s=i.filter(l=>this.d>=l.min),r=s.reduce((l,c)=>l+c.w,0);let a=this.r()*r,o=s[0];for(const l of s)if(a-=l.w,a<=0){o=l;break}if(o.fn(),this.sincePower++,this.sincePower>=4&&this.r()<.5){const l=this.add(8,{w:4.5});this.power(l,zt(l.z0,l.z1,.5)),this.sincePower=0}}}decorate(e){const t=this.r;for(const i of e.segs)for(let s=i.z0;s>i.z1;s-=7){const r=mt(i,s);for(const a of[-1,1])t()<.75&&e.deco.push({x:r.x+a*(i.w/2+3+t()*4),y:r.y-.6-t()*1.5,z:s+t()*3,r:t(),side:a})}}}const Yd=(n,e)=>8.3+n*6+(e?.4:0);function cy(n,e){const t=Xt.findIndex(u=>u.id===n),i=e===En,s=bv(t,e),r=new ch((t+1)*7919+e*131,n,s,i);r.start();const a=Yd(s,i)*(40+18*s)*(i?1.3:1);for(let u=0;u<4;u++)r.d=Math.max(0,Math.min(1,s-.05+u*(.1/3))),r.run(a/4);r.d=s;const o=r.add(16,{w:7,type:"normal"});r.out.gems.push({x:o.cx0,y:r.y+1.2,z:o.z0-3});const l=o.z0-8;for(const u of[.25,.5,.75]){const p=10-(10-l)*u;let _=null;for(const x of r.out.segs)x.type!=="moving"&&x.type!=="crumble"&&!x.wind&&x.w>=3.5&&x.y0===x.y1&&x.z0<0&&(!_||Math.abs(x.z0-p)<Math.abs(_.z0-p))&&(_=x);_&&!r.out.checkpoints.find(x=>x.seg===_)&&r.out.checkpoints.push({seg:_,x:_.cx0,y:_.y0,z:_.z0-1.5})}const c=r.out.segs.filter(u=>(u.type==="normal"||u.type==="ice")&&u.z0<-40&&u.z1>l+30&&u.cx0===u.cx1&&u.y0===u.y1&&!u.wind&&u.z0-u.z1>10);if(c.length){const u=c[Math.floor(r.r()*c.length)],p=zt(u.z0,u.z1,.5);r.out.chests.push({x:u.cx0+r.pick([-1,1])*(u.w/2-.9),y:u.y0+2.4,z:p})}const f=[2,3,5];for(let u=2;u>0;u--){const p=Math.floor(r.r()*(u+1));[f[u],f[p]]=[f[p],f[u]]}return r.out.gates=f,{...r.take(),gates:f,worldId:n,lvl:e,boss:i,d:s,theme:n,speed:Yd(s,i),finishZ:l,icy:n==="ice"||n==="arctic",length:10-l}}function fy(n){const e=new ch((Date.now()&65535)+99,n,.08,!1);return e.start(),e}function dy(n,e){return n.d=Math.min(1,.08+e/3e3),n.run(70),n.take()}function uy(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Zt;let c=0;for(let f=0;f<n.length;++f){const d=n[f];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0;const d=[];for(let u=0;u<n.length;++u){const p=n[u].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(const f in r){const d=Kd(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in a){const d=a[f][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){const p=[];for(let x=0;x<a[f].length;++x)p.push(a[f][x][u]);const _=Kd(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(_)}}return l}function Kd(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),o=new tn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const d=l/t;for(let u=0,p=f.count;u<p;u++)for(let _=0;_<t;_++){const x=f.getComponent(u,_);o.setComponent(u+d,_,x)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}function Ac(n="#ffffff",e=!0){const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(e?.4:.8,n),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new Ri(t)}const wn=Ac(),wl=new Map;function yn(n,e=96){const t=n+e;if(wl.has(t))return wl.get(t);const i=document.createElement("canvas");i.width=i.height=e;const s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font=`${Math.floor(e*.8)}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`,s.fillText(n,e/2,e/2+e*.05);const r=new Ri(i);return r.colorSpace=jt,wl.set(t,r),r}const hy=`attribute float size; attribute float alpha; attribute vec3 color; uniform float scale;
varying float vA; varying vec3 vC;
void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0);
 gl_PointSize = size * scale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,py=`uniform sampler2D map; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`;class fh{constructor(e,{map:t=wn,additive:i=!0,max:s=500}={}){this.max=s,this.i=0,this.pos=new Float32Array(s*3),this.col=new Float32Array(s*3),this.size=new Float32Array(s),this.alpha=new Float32Array(s),this.vel=new Float32Array(s*3),this.life=new Float32Array(s),this.maxLife=new Float32Array(s),this.grav=new Float32Array(s),this.size0=new Float32Array(s),this.grow=new Float32Array(s);const r=new Zt,a=(o,l)=>new tn(o,l).setUsage(ta);r.setAttribute("position",a(this.pos,3)),r.setAttribute("color",a(this.col,3)),r.setAttribute("size",a(this.size,1)),r.setAttribute("alpha",a(this.alpha,1)),this.mat=new hi({uniforms:{map:{value:t},scale:{value:400}},vertexShader:hy,fragmentShader:py,transparent:!0,depthWrite:!1,blending:i?gn:zi}),this.points=new ku(r,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points),this.enabled=!0}setScale(e){this.mat.uniforms.scale.value=e}emit(e,t,i=12,s=3,r=.7,a=6,o=1,l=.35,c=0){if(!this.enabled)return;const f=t instanceof nt?t:new nt(t);for(let d=0;d<i;d++){const u=this.i;this.i=(this.i+1)%this.max,this.pos[u*3]=e.x,this.pos[u*3+1]=e.y,this.pos[u*3+2]=e.z;const p=Math.random()*Math.PI*2,_=Math.random()*o;this.vel[u*3]=Math.cos(p)*s*(.4+Math.random()*.6),this.vel[u*3+1]=_*s,this.vel[u*3+2]=Math.sin(p)*s*(.4+Math.random()*.6),this.col[u*3]=f.r,this.col[u*3+1]=f.g,this.col[u*3+2]=f.b,this.life[u]=this.maxLife[u]=r*(.6+Math.random()*.6),this.grav[u]=a,this.size0[u]=l*(.7+Math.random()*.6),this.grow[u]=c}}update(e){for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0;continue}this.life[i]-=e,this.vel[i*3+1]-=this.grav[i]*e;for(let r=0;r<3;r++)this.pos[i*3+r]+=this.vel[i*3+r]*e;const s=Math.max(0,this.life[i]/this.maxLife[i]);this.alpha[i]=Math.min(1,s*1.6),this.size[i]=this.size0[i]*(1+this.grow[i]*(1-s))}const t=this.points.geometry.attributes;t.position.needsUpdate=t.alpha.needsUpdate=t.size.needsUpdate=t.color.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}}class my{constructor(e,t=26){this.n=t,this.hist=Array.from({length:t},()=>new k),this.geo=new Zt,this.posArr=new Float32Array(t*2*3),this.colArr=new Float32Array(t*2*3);const i=[];for(let s=0;s<t-1;s++){const r=s*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}this.geo.setIndex(i),this.geo.setAttribute("position",new tn(this.posArr,3).setUsage(ta)),this.geo.setAttribute("color",new tn(this.colArr,3).setUsage(ta)),this.mesh=new _e(this.geo,new In({vertexColors:!0,transparent:!0,depthWrite:!1,blending:gn,side:mn})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.color=new nt(16758062),this.strength=.3,this.look="ball",this.tmp=new nt}reset(e){this.hist.forEach(t=>t.copy(e))}colorAt(e,t){const i=e/this.n,s=this.tmp;switch(this.look){case"rainbow":return s.setHSL((i*1.2+t*.6)%1,1,.55);case"fire":return s.setRGB(1,.85-i*.75,.2-i*.2);case"ice":return s.setRGB(.75-i*.5,.95-i*.2,1);case"gold":return s.setRGB(1,.82-i*.25,.25);case"neon":return s.setHSL(.5+Math.sin(t*4+i*6)*.08,1,.55);case"ocean":return s.setRGB(.1,.6+i*.2,1-i*.3);case"toxic":return s.setRGB(.5-i*.4,1,.1);case"sunset":return s.setRGB(1,.55-i*.3,.3+i*.4);case"candy":return Math.floor(e/3)%2?s.setRGB(1,1,1):s.setRGB(1,.3,.6);case"bd":return e%6<2?s.setRGB(.95,.15,.25):s.setRGB(0,.65,.32);case"galaxy":return s.setHSL(.72+Math.sin(t*2+i*5)*.08,.9,.55);default:return s.copy(this.color)}}update(e,t,i){for(let r=this.n-1;r>0;r--)this.hist[r].copy(this.hist[r-1]);this.hist[0].copy(e);const s=this.look==="ball"?1:1.6;for(let r=0;r<this.n;r++){const a=this.hist[r],o=1-r/this.n,l=t*.6*o;this.posArr.set([a.x-l,a.y-t*.9,a.z,a.x+l,a.y-t*.9,a.z],r*6);const c=this.strength*s*o*o,f=this.colorAt(r,i);this.colArr.set([f.r*c,f.g*c,f.b*c,f.r*c,f.g*c,f.b*c],r*6)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const Ms={meadow:{skyTop:4172287,skyBottom:14349055,fog:12904703,fogFar:150,hemi:[15399167,5208645,1.9],sun:2.3,top:8313175,side:10119738,bridge:13145434,water:3120870,island:6080602,clouds:!0,birds:!0,below:"water"},desert:{skyTop:16747088,skyBottom:16770229,fog:16766624,fogFar:150,hemi:[16773336,10119738,1.8],sun:2.4,sunColor:16773552,top:15910779,side:12154687,bridge:10185534,water:15250542,island:15250542,clouds:!0,birds:!0,below:"dunes"},ice:{skyTop:8372223,skyBottom:15923711,fog:15135743,fogFar:130,hemi:[16777215,8365768,2],sun:2,top:15398911,side:8370396,bridge:10999023,water:7324392,island:16055295,clouds:!0,ambient:"snow",below:"water"},city:{skyTop:329500,skyBottom:3875696,fog:2300493,fogFar:120,hemi:[9076223,1708080,1.1],sun:.7,top:3093328,side:1776947,bridge:4009830,water:855850,island:2764106,ambient:"stars",neon:16732120,edge:3143679,night:!0,below:"water"},candy:{skyTop:16748495,skyBottom:16773370,fog:16766702,fogFar:140,hemi:[16773370,11561610,1.9],sun:2.2,top:16757721,side:8011294,bridge:16769162,water:7027230,island:16762595,clouds:!0,cloudColor:16771830,below:"water"},ocean:{skyTop:406106,skyBottom:2795465,fog:1933224,fogNear:12,fogFar:85,hemi:[10479871,1722986,1.7],sun:1.6,sunColor:12580095,top:15784352,side:16744298,bridge:13145434,water:14270858,island:15257493,ambient:"bubbles",fish:!0,below:"dunes"},volcano:{skyTop:1705221,skyBottom:16734751,fog:6955024,fogFar:110,hemi:[16757642,3805200,1.5],sun:1.8,sunColor:16756848,top:4865084,side:2760736,bridge:5913130,water:16730624,lava:!0,island:4865084,ambient:"embers",neon:16734720,edge:16747034,below:"water"},cherry:{skyTop:9423103,skyBottom:16771312,fog:16769258,fogFar:140,hemi:[16774392,6982234,1.9],sun:2.2,top:16238297,side:9067066,bridge:13777466,water:8374504,island:9426026,clouds:!0,birds:!0,ambient:"petals",below:"water"},forest:{skyTop:662058,skyBottom:2054746,fog:1457989,fogFar:110,hemi:[9109464,1056810,1.3],sun:.8,top:4155978,side:3811871,bridge:5917226,water:993840,island:3103290,ambient:"fireflies",stars:!0,night:!0,edge:9109464,below:"water"},village:{skyTop:6273279,skyBottom:16773576,fog:15266e3,fogFar:150,hemi:[16775400,5208629,1.9],sun:2.3,sunColor:16773312,top:10212954,side:9067050,bridge:11567176,water:4890824,island:8177738,clouds:!0,birds:!0,below:"water",kit:"village"},beach:{skyTop:3123455,skyBottom:15268095,fog:13496063,fogFar:160,hemi:[16777215,14268282,1.9],sun:2.5,top:16113322,side:14198880,bridge:11041354,water:2077912,island:16113322,clouds:!0,birds:!0,below:"water",kit:"beach"},sundarbans:{skyTop:6990008,skyBottom:14215376,fog:12112048,fogNear:20,fogFar:110,hemi:[15268064,3099178,1.7],sun:1.8,top:6986314,side:5914664,bridge:8018488,water:5929562,island:4880954,birds:!0,ambient:"rain",below:"water",kit:"sundarbans"},autumn:{skyTop:8040680,skyBottom:16769720,fog:16308400,fogFar:140,hemi:[16773344,9067050,1.9],sun:2.2,sunColor:16769184,top:14196800,side:9062946,bridge:10115626,water:4886720,island:13142586,clouds:!0,birds:!0,ambient:"leaves",below:"water",kit:"autumn"},pirate:{skyTop:2788064,skyBottom:16773328,fog:14216952,fogFar:150,hemi:[16777215,9071162,1.9],sun:2.4,top:12094034,side:6965802,bridge:9067050,water:1739448,island:15784096,clouds:!0,birds:!0,below:"water",kit:"pirate"},jungle:{skyTop:4889296,skyBottom:14217408,fog:10145930,fogNear:20,fogFar:110,hemi:[15269856,2775594,1.8],sun:2,top:5941322,side:6965802,bridge:9071162,water:3836522,island:3840570,birds:!0,below:"water",kit:"jungle"},dino:{skyTop:15239754,skyBottom:16773312,fog:15779984,fogFar:140,hemi:[16773336,6969898,1.8],sun:2.3,sunColor:16767120,top:10139738,side:8018482,bridge:9071162,water:6987944,island:8034890,clouds:!0,birds:!0,below:"water",kit:"dino"},halloween:{skyTop:1706538,skyBottom:16742954,fog:3807802,fogFar:110,hemi:[16756874,1706538,1.3],sun:1,sunColor:16773312,top:4864586,side:2759210,bridge:5913130,water:1706528,island:3811898,ambient:"stars",neon:16742938,edge:16747034,night:!0,below:"water",kit:"halloween"},crystal:{skyTop:657962,skyBottom:3807850,fog:1708096,fogFar:110,hemi:[12101887,1708096,1.3],sun:.9,top:4868730,side:2763338,bridge:5917322,water:2759258,island:3816042,ambient:"sparkle",neon:11565823,edge:5951999,night:!0,below:"water",kit:"crystal"},festive:{skyTop:1714778,skyBottom:9087192,fog:11059424,fogFar:130,hemi:[15792383,4876938,1.6],sun:1.2,top:16055295,side:9067066,bridge:13777466,water:6983864,island:16055295,ambient:"snow",night:!0,edge:16765498,below:"water",kit:"festive"},sky:{skyTop:5945599,skyBottom:16775423,fog:16777215,fogFar:160,hemi:[16777215,12110079,2],sun:2.4,top:16777215,side:14214399,bridge:16767216,water:16777215,island:16777215,clouds:!0,cloudColor:16777215,birds:!0,below:"cloud",kit:"sky",edge:16757721},factory:{skyTop:3820122,skyBottom:12101776,fog:9079424,fogFar:120,hemi:[15788248,3815994,1.6],sun:1.8,top:6975616,side:3817032,bridge:9071162,water:2764856,island:5922922,below:"water",kit:"factory",edge:16762880,neon:16747008},arctic:{skyTop:133144,skyBottom:1727082,fog:1060922,fogFar:130,hemi:[10551272,1056826,1.4],sun:.8,top:14742783,side:6986424,bridge:10143968,water:666170,island:15792383,ambient:"snow",stars:!0,aurora:!0,night:!0,below:"water",kit:"arctic",edge:5963720},rainbow:{skyTop:10124031,skyBottom:16771322,fog:16769272,fogFar:150,hemi:[16777215,12094168,2],sun:2.3,top:16773280,side:16747208,bridge:9099519,water:9099519,island:12124088,clouds:!0,cloudColor:16773375,ambient:"sparkle",below:"water",kit:"rainbow",edge:16777215},moon:{skyTop:5,skyBottom:1052704,fog:328976,fogFar:170,hemi:[13687039,2105384,1.4],sun:1.9,top:12106952,side:6975098,bridge:9082544,water:0,island:10133160,ambient:"stars",planets:!0,night:!0,below:"none",kit:"moon",gravity:.5,edge:9099519},space:{skyTop:131338,skyBottom:1707834,fog:657440,fogFar:170,hemi:[10529023,1052704,1.3],sun:1.7,top:8030376,side:2764872,bridge:4872826,water:0,island:5921382,ambient:"stars",planets:!0,neon:5951999,edge:5951999,night:!0,below:"none",gravity:.62}},Ae=(n,e={})=>new cn({color:n,roughness:.8,...e}),P=(n,e,t)=>new k(n,e,t),J=(n=0,e=0,t=0)=>new ei(n,e,t);class gy{constructor(){this.map=new Map}add(e,t,i,s=J(),r=P(1,1,1)){const a=e.index?e.toNonIndexed():e.clone();a.applyMatrix4(new Et().compose(i,new ws().setFromEuler(s),r)),this.map.has(t)||this.map.set(t,[]),this.map.get(t).push(a)}build(e){const t=[];for(const[i,s]of this.map){const r=uy(s,!1);s.forEach(a=>a.dispose()),e.add(new _e(r,i)),t.push(r)}return t}}const Y={cyl:new Vt(1,1,1,10),cone:new Hi(1,1,10),ico:new Ro(1,1),dodec:new fa(1,0),sph:new kn(1,12,10),box:new At(1,1,1),octa:new Co(1,0),pyr:new Hi(1,1,4),torus:new wr(1,.28,6,14),half:new kn(1,12,6,0,Math.PI*2,0,Math.PI/2),disc:new Vt(1,1,1,18)},dh=new Set(Object.values(Y));function _y(){const n=document.createElement("canvas");n.width=64,n.height=128;const e=n.getContext("2d");e.fillStyle="#141632",e.fillRect(0,0,64,128);for(let i=6;i<128;i+=12)for(let s=6;s<64;s+=12)Math.random()<.55&&(e.fillStyle=["#ffe28a","#7ff6ff","#ff9bf0"][Math.floor(Math.random()*3)],e.fillRect(s,i,6,7));const t=new Ri(n);return t.colorSpace=jt,t}let Ys=null,Ks=null;function xy(){if(Ys)return Ys;const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),t=128;let i=e.createRadialGradient(t-30,t-30,10,t,t,128);i.addColorStop(0,"#fff6c0"),i.addColorStop(.45,"#ffd23a"),i.addColorStop(1,"#d48a00"),e.fillStyle=i,e.fillRect(0,0,256,256),e.lineWidth=16,e.strokeStyle="#b97800",e.beginPath(),e.arc(t,t,118,0,7),e.stroke(),e.lineWidth=5,e.strokeStyle="#fff0a0",e.beginPath(),e.arc(t,t,102,0,7),e.stroke(),e.fillStyle="#c98a00";for(let r=0;r<24;r++){const a=r/24*Math.PI*2;e.beginPath(),e.arc(t+Math.cos(a)*92,t+Math.sin(a)*92,3,0,7),e.fill()}const s=(r,a)=>{e.beginPath();for(let o=0;o<10;o++){const l=o%2?a:r,c=o*Math.PI/5-Math.PI/2;e.lineTo(t+Math.cos(c)*l,t+6+Math.sin(c)*l)}e.closePath()};return s(66,28),e.fillStyle="rgba(120,70,0,0.55)",e.save(),e.translate(4,5),e.fill(),e.restore(),i=e.createLinearGradient(t-60,t-60,t+60,t+60),i.addColorStop(0,"#fffbe0"),i.addColorStop(.5,"#ffd84a"),i.addColorStop(1,"#e09400"),s(66,28),e.fillStyle=i,e.fill(),e.lineWidth=5,e.strokeStyle="#a86e00",e.stroke(),e.globalCompositeOperation="lighter",i=e.createLinearGradient(40,40,140,140),i.addColorStop(0,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.beginPath(),e.ellipse(95,85,70,34,-.7,0,7),e.fill(),Ys=new Ri(n),Ys.colorSpace=jt,Ys.anisotropy=4,Ys}function vy(){if(Ks)return Ks;const n=document.createElement("canvas");n.width=256,n.height=128;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#ffffff"),t.addColorStop(.35,"#bfe4ff"),t.addColorStop(.5,"#fff4d6"),t.addColorStop(.65,"#6b5a3a"),t.addColorStop(1,"#2a2418"),e.fillStyle=t,e.fillRect(0,0,256,128),e.fillStyle="#ffffff";for(let i=0;i<4;i++)e.fillRect(20+i*62,18,26,22);return Ks=new Ri(n),Ks.mapping=lo,Ks.colorSpace=jt,Ks}function yy(n,e,t){const i=Ms[e]||Ms.meadow,s=new pt;n.add(s);const r=[],a=[],o=t==="low";n.background=new nt(i.skyBottom),n.fog=new jc(i.fog,i.fogNear||30,i.fogFar);const l=new hi({side:xn,depthWrite:!1,fog:!1,uniforms:{top:{value:new nt(i.skyTop)},bottom:{value:new nt(i.skyBottom)}},vertexShader:"varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vp; void main(){ float h = clamp(vp.y*1.4+0.15,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.8)),1.0); }"}),c=new _e(new kn(400,24,12),l);if(c.renderOrder=-1,s.add(c),a.push(c.geometry,l),r.push((d,u,p)=>c.position.copy(p)),e!=="ocean"){const d=new Pt(new Rt({map:Ac(i.night?"#f4f1ff":"#fff6c8",!i.night),color:i.sunColor||16777215,fog:!1,depthWrite:!1}));d.scale.set(i.night?22:46,i.night?22:46,1),s.add(d),a.push(d.material),r.push((u,p,_)=>d.position.set(_.x-60,_.y+70,_.z-260))}if(i.planets&&[[16751194,26,-90,60,!0],[5951999,14,80,40,!1],[12614655,9,40,90,!1]].forEach(([d,u,p,_,x])=>{const m=new pt,h=new _e(new kn(u,32,16),new cn({color:d,roughness:.8,fog:!1,emissive:d,emissiveIntensity:.15}));if(m.add(h),a.push(h.geometry,h.material),x){const y=new _e(new Po(u*1.4,u*2.1,48),new In({color:16767392,side:mn,transparent:!0,opacity:.6,fog:!1}));y.rotation.x=1.2,m.add(y),a.push(y.geometry,y.material)}s.add(m),r.push((y,g,M)=>{m.position.set(M.x+p,M.y+_,M.z-280),h.rotation.y+=y*.05})}),i.below!=="none"){const d=o?20:40,u=new Ai(360,360,d,d);u.rotateX(-Math.PI/2);const p=new cn({color:i.water,roughness:i.below==="dunes"||i.below==="cloud"?1:.25,metalness:i.night?.6:.1,flatShading:!0,emissive:i.lava?16726528:0,emissiveIntensity:i.lava?.8:0}),_=new _e(u,p);_.position.y=-9,s.add(_),a.push(u,p);const x=u.attributes.position,m=Float32Array.from(x.array),h=i.below==="dunes";r.push((y,g,M)=>{_.position.x=Math.round(M.x/9)*9,_.position.z=Math.round(M.z/9)*9;for(let T=0;T<x.count;T++){const R=m[T*3]+_.position.x,I=m[T*3+2]+_.position.z;x.array[T*3+1]=h?Math.sin(R*.05)*Math.cos(I*.04)*3.6:Math.sin(R*.18+g*1.3)*Math.cos(I*.15+g*1.1)*(i.lava?.7:.45)}x.needsUpdate=!0})}if(i.clouds){const d=new cn({color:i.cloudColor||16777215,roughness:1,transparent:!0,opacity:.92}),u=new Ro(1,1);a.push(d,u);for(let p=0;p<(o?8:14);p++){const _=new pt;for(let m=0;m<4;m++){const h=new _e(u,d);h.scale.setScalar(2+Math.random()*2.2),h.position.set(m*2.6-4,Math.random()*1.2,Math.random()*2),_.add(h)}_.position.set((Math.random()-.5)*140,10+Math.random()*18,10-Math.random()*200);const x=.6+Math.random();s.add(_),r.push((m,h,y)=>{_.position.x+=x*m,_.position.x>y.x+80&&(_.position.x=y.x-80),_.position.z>y.z+30&&(_.position.z-=200)})}}if(i.birds||i.fish)for(let d=0;d<(o?4:8);d++){const u=new pt;let p;if(i.birds){const m=Ae(e==="desert"?5913130:2829114,{roughness:1}),h=new At(1.1,.06,.35);a.push(m,h);const y=new pt,g=new pt,M=new _e(h,m),T=new _e(h,m);M.position.x=-.5,T.position.x=.5,y.add(M),g.add(T),u.add(y,g),p=(R,I)=>{const U=Math.sin(R*9+I)*.6;y.rotation.z=U,g.rotation.z=-U}}else{const m=Ae([16754234,16734858,5951999,16769354][d%4],{roughness:.5});a.push(m);const h=new _e(Y.sph,m);h.scale.set(.6,.35,.22);const y=new _e(Y.cone,m);y.scale.set(.25,.35,.1),y.rotation.z=Math.PI/2,y.position.x=-.7,u.add(h,y),p=(g,M)=>{y.rotation.y=Math.sin(g*8+M)*.5}}u.position.set((Math.random()-.5)*60,(i.fish?2:8)+Math.random()*8,-20-Math.random()*120);const _=3+Math.random()*2,x=Math.random()*6;s.add(u),r.push((m,h,y)=>{p(h,x),u.position.x+=_*m,u.position.x>y.x+50&&(u.position.x=y.x-50),u.position.z>y.z+20&&(u.position.z-=150)})}i.aurora&&[3866544,5951999,11565823].forEach((u,p)=>{const _=new Ai(260,26,40,1),x=new In({color:u,transparent:!0,opacity:.28,blending:gn,side:mn,depthWrite:!1,fog:!1}),m=new _e(_,x);s.add(m),a.push(_,x);const h=_.attributes.position,y=Float32Array.from(h.array);r.push((g,M,T)=>{m.position.set(T.x,T.y+55+p*8,T.z-200-p*20);for(let R=0;R<h.count;R++)h.array[R*3+2]=y[R*3+2]+Math.sin(y[R*3]*.03+M*.5+p)*18;h.needsUpdate=!0,x.opacity=.2+Math.sin(M*.7+p)*.08})});const f=[i.ambient,i.stars&&i.ambient!=="stars"?"stars":null].filter(Boolean);for(const d of f){const u=o?220:d==="stars"?500:420,p=new Zt,_=new Float32Array(u*3),x=d==="stars";for(let g=0;g<u;g++)_[g*3]=(Math.random()-.5)*(x?400:80),_[g*3+1]=x?40+Math.random()*120:Math.random()*30-6,_[g*3+2]=x?-Math.random()*300:-Math.random()*80;p.setAttribute("position",new tn(_,3));const m={snow:[16777215,.35,wn,!1],stars:[16777215,1.4,wn,!1],bubbles:[14678271,.4,Ac("rgba(230,250,255,0.9)",!1),!1],embers:[16747050,.3,wn,!0],petals:[16777215,.55,yn("🌸",64),!1],fireflies:[16773754,.45,wn,!0],rain:[11061503,.18,wn,!1],leaves:[16777215,.6,yn("🍁",64),!1],sparkle:[16773375,.35,wn,!0]}[d],h=new Fu({color:m[0],size:m[1],map:m[2],transparent:!0,depthWrite:!1,fog:!x,blending:m[3]?gn:zi,alphaTest:d==="petals"||d==="leaves"?.1:0}),y=new ku(p,h);s.add(y),a.push(p,h),r.push((g,M,T)=>{if(y.position.set(T.x,x?0:T.y,T.z+(x?60:20)),!x){for(let R=0;R<u;R++){const I=R*3;d==="snow"||d==="petals"||d==="leaves"||d==="rain"?(_[I+1]-=g*(d==="rain"?18:d==="snow"?2.2:1.4),d!=="rain"&&(_[I]+=Math.sin(M+R)*g*.6),_[I+1]<-6&&(_[I+1]=25)):d==="bubbles"||d==="embers"?(_[I+1]+=g*(d==="bubbles"?1.6:2.4),_[I]+=Math.sin(M*2+R)*g*.3,_[I+1]>25&&(_[I+1]=-6)):(_[I]+=Math.sin(M*.8+R)*g*.8,_[I+1]+=Math.cos(M*.7+R*1.3)*g*.5)}p.attributes.position.needsUpdate=!0,(d==="fireflies"||d==="sparkle")&&(h.opacity=.6+Math.sin(M*3)*.3)}})}return{root:s,anim:r,theme:i,themeId:e,dispose(){n.remove(s),s.traverse(d=>{(d.isMesh||d.isPoints)&&!dh.has(d.geometry)&&d.geometry?.dispose()}),a.forEach(d=>d.dispose&&d.dispose())}}}const El=new Map;function by(n){if(El.has(n))return El.get(n);const e=Ms[n],t={side:Ae(e.side,e.neon?{emissive:e.neon,emissiveIntensity:.3}:{}),normal:Ae(e.top,{roughness:.75}),ice:Ae(e.top,{roughness:.08,metalness:.2}),bridge:Ae(e.bridge,{roughness:.9}),moving:Ae(e.night?3143679:16764746,{roughness:.6,emissive:e.night?3143679:0,emissiveIntensity:.4}),crumble:Ae(13214570,{roughness:1}),edge:Ae(e.edge||16777215,e.edge?{emissive:e.edge,emissiveIntensity:.9}:{roughness:.5}),island:Ae(e.island),dirt:Ae(e.side),trunk:Ae(9131831),leafA:Ae(4174698),leafB:Ae(7066474),flowerR:Ae(16739210),flowerY:Ae(16769354),cactus:Ae(4169295),rock:Ae(n==="desert"?13933146:10134445),pyramid:Ae(14725226),snow:Ae(16777215,{roughness:.6}),pine:Ae(3112282),crystal:Ae(10414335,{emissive:5820671,emissiveIntensity:.6,roughness:.2}),carrot:Ae(16747034),building:new cn({map:_y(),emissive:16777215,roughness:.7,emissiveIntensity:.9}),stick:Ae(16777215,{roughness:.4}),candyA:Ae(16732058,{roughness:.3}),candyB:Ae(4904703,{roughness:.3}),candyC:Ae(16769354,{roughness:.3}),candyD:Ae(8315770,{roughness:.3}),cupcake:Ae(16765416),cream:Ae(16774896),cherryR:Ae(13898794,{roughness:.3}),coral:Ae(16744298),coralB:Ae(16756810),weed:Ae(3124842),shell:Ae(16771286),darkrock:Ae(2761250),glow:Ae(16734720,{emissive:16734720,emissiveIntensity:1.2}),deadtree:Ae(3811874),pinkA:Ae(16757713),pinkB:Ae(16748479),torii:Ae(13777466),lantern:Ae(16765562,{emissive:16752698,emissiveIntensity:.9}),mushStem:Ae(15919832),mushA:Ae(9109464,{emissive:3866560,emissiveIntensity:.9}),mushB:Ae(13798143,{emissive:10500863,emissiveIntensity:.9}),darkPine:Ae(1522218),asteroid:Ae(6974072,{roughness:1})};return t.building.emissiveMap=t.building.map,El.set(n,t),t}const Tl=new Map,Re=(n,e={})=>{const t=n+JSON.stringify(e);return Tl.has(t)||Tl.set(t,Ae(n,e)),Tl.get(t)},ts=(n,e=.9)=>Re(n,{emissive:n,emissiveIntensity:e,roughness:.4});function My(n,e,t,i,s,r,a){const o=(x,m,h,y=1.3,g=.95)=>{n.add(Y.cyl,Re(x),P(t,i+y/2,s),J(),P(.16,y,.16)),n.add(Y.ico,Re(m),P(t,i+y+.4,s),J(),P(g,g*.9,g)),h&&n.add(Y.ico,Re(h),P(t+.35,i+y+.15,s+.2),J(),P(g*.55,g*.5,g*.55))},l=(x=2.2)=>{for(let m=0;m<4;m++)n.add(Y.cyl,Re(10119738),P(t+m*.08,i+m*x/4+x/8,s),J(0,0,-.08*m),P(.12,x/4+.05,.12));for(let m=0;m<6;m++){const h=m/6*Math.PI*2;n.add(Y.cone,Re(3123274),P(t+.3+Math.cos(h)*.55,i+x+.05,s+Math.sin(h)*.55),J(Math.sin(h)*1.2,0,-Math.cos(h)*1.2),P(.18,1.1,.05))}},c=(x,m)=>{n.add(Y.box,Re(x),P(t,i+.4,s),J(),P(1.1,.8,.9)),n.add(Y.pyr,Re(m),P(t,i+1.05,s),J(0,Math.PI/4,0),P(.95,.6,.95)),n.add(Y.box,Re(5913114),P(t,i+.25,s+.46),J(),P(.25,.45,.02))},f=(x,m=.6)=>n.add(Y.dodec,Re(x,{roughness:1}),P(t,i+m*.6,s),J(r*3,r*5,0),P(m,m*.8,m*.9)),d=(x,m=.5)=>{n.add(Y.octa,ts(x,.7),P(t,i+m*1.4,s),J(0,r*6,.2),P(m*.6,m*1.6,m*.6)),n.add(Y.octa,ts(x,.7),P(t+.35,i+m*.8,s+.2),J(0,r*3,-.4),P(m*.35,m,m*.35))},u=()=>{n.add(Y.sph,Re(16747034,{roughness:.6}),P(t,i+.35,s),J(),P(.5,.38,.5)),n.add(Y.cyl,Re(3828266),P(t,i+.78,s),J(),P(.05,.18,.05))},p=(x,m)=>{n.add(Y.box,Re(x,{roughness:.4}),P(t,i+.3,s),J(0,r*3,0),P(.6,.6,.6)),n.add(Y.box,Re(m),P(t,i+.3,s),J(0,r*3,0),P(.64,.62,.12)),n.add(Y.box,Re(m),P(t,i+.3,s),J(0,r*3,0),P(.12,.62,.64))},_=(x,m)=>{n.add(Y.cyl,Re(6965802),P(t,i+.3,s),J(),P(.13,.6,.13)),n.add(Y.cone,Re(x),P(t,i+1.2,s),J(),P(.8,1.6,.8)),n.add(Y.cone,Re(16777215),P(t,i+1.8,s),J(),P(.45,.6,.45))};switch(e){case"village":if(r<.3)c(14200952,9067050);else if(r<.55)o(8014370,4168250,5945418,1.5);else if(r<.8)for(let x=0;x<5;x++)n.add(Y.cone,Re(x%2?10147418:8177738),P(t+(x-2)*.28,i+.3,s+x%2*.25),J(),P(.1,.6,.1));else n.add(Y.box,Re(9067050),P(t+a*2,-8.4,s),J(),P(.8,.3,2.4)),n.add(Y.cyl,Re(6965802),P(t+a*2,-7.6,s),J(),P(.05,1.4,.05)),n.add(Y.box,Re(16774360),P(t+a*2,-7.4,s+.3),J(),P(.04,.8,.6));break;case"beach":r<.45?l():r<.65?(n.add(Y.cyl,Re(16734810),P(t,i+.9,s),J(),P(.04,1.8,.04)),n.add(Y.cone,Re(16769354),P(t,i+1.7,s),J(),P(.9,.35,.9))):r<.85?(n.add(Y.half,Re(16771286),P(t,i,s),J(),P(.4,.25,.3)),n.add(Y.sph,Re(16747098),P(t+.5,i+.15,s),J(),P(.18,.08,.18))):n.add(Y.sph,Re(16777215),P(t,i+.25,s),J(),P(.25,.25,.25));break;case"sundarbans":if(r<.6){for(let x=0;x<4;x++)n.add(Y.cyl,Re(5913122),P(t+Math.cos(x*1.6)*.3,i+.25,s+Math.sin(x*1.6)*.3),J(Math.sin(x*1.6)*.5,0,-Math.cos(x*1.6)*.5),P(.05,.6,.05));o(4861984,2779690,3832378,1.2,1.05)}else if(r<.85)for(let x=0;x<4;x++)n.add(Y.cone,Re(3836474),P(t+(x-1.5)*.3,i+.4,s),J(0,0,(x-1.5)*.2),P(.08,.8,.08));else f(5921354);break;case"autumn":r<.65?o(6961690,r<.3?15227418:16754218,14170138,1.4):r<.85?n.add(Y.ico,Re(14191146),P(t,i+.3,s),J(),P(.55,.35,.55)):u();break;case"pirate":if(r<.4)l(2);else if(r<.65)n.add(Y.cyl,Re(9067050),P(t,i+.35,s),J(),P(.3,.7,.3)),n.add(Y.torus,Re(4864554),P(t,i+.2,s),J(Math.PI/2),P(.3,.3,.3));else if(r<.85)n.add(Y.box,Re(8014362),P(t,i+.25,s),J(),P(.7,.45,.45)),n.add(Y.box,Re(16765498,{metalness:.7,roughness:.3}),P(t,i+.36,s),J(),P(.72,.08,.47));else{const x=t+a*6;n.add(Y.box,Re(6961690),P(x,-8,s),J(),P(1.6,1,5)),n.add(Y.cyl,Re(4860434),P(x,-5.5,s),J(),P(.1,4,.1)),n.add(Y.box,Re(1710618),P(x,-5,s+.1),J(),P(.05,2,2.2))}break;case"jungle":if(r<.45)o(5913114,2067002,3124810,2,1.2);else if(r<.8)for(let x=0;x<5;x++){const m=x/5*Math.PI*2;n.add(Y.cone,Re(3124810),P(t+Math.cos(m)*.3,i+.5,s+Math.sin(m)*.3),J(Math.sin(m)*.7,0,-Math.cos(m)*.7),P(.15,1.2,.05))}else n.add(Y.sph,Re(16730762),P(t,i+.3,s),J(),P(.2,.2,.2)),n.add(Y.sph,Re(16765498),P(t+.3,i+.25,s+.1),J(),P(.18,.18,.18));break;case"dino":if(r<.35)for(let x=0;x<5;x++){const m=x/5*Math.PI*2;n.add(Y.cone,Re(4885034),P(t+Math.cos(m)*.25,i+.5,s+Math.sin(m)*.25),J(Math.sin(m)*.9,0,-Math.cos(m)*.9),P(.18,1.1,.05))}else if(r<.6)n.add(Y.sph,Re(15788232),P(t,i+.35,s),J(),P(.28,.38,.28)),n.add(Y.sph,Re(14215336),P(t+.4,i+.3,s+.1),J(),P(.22,.3,.22));else if(r<.85)f(9075290,.7);else{const x=t+a*16;n.add(Y.cone,Re(5917242),P(x,-4,s-18),J(),P(8,10,8)),n.add(Y.sph,ts(16734720,1),P(x,1,s-18),J(),P(1.5,.6,1.5))}break;case"halloween":r<.4?u():r<.6?(n.add(Y.box,Re(9079440),P(t,i+.4,s),J(0,0,(r-.5)*.6),P(.5,.8,.15)),n.add(Y.cyl,Re(9079440),P(t,i+.8,s),J(Math.PI/2),P(.25,.15,.25))):r<.85?(n.add(Y.cyl,Re(2759194),P(t,i+.8,s),J(),P(.1,1.6,.1)),n.add(Y.cyl,Re(2759194),P(t+.3,i+1.2,s),J(0,0,-.9),P(.05,.7,.05)),n.add(Y.cyl,Re(2759194),P(t-.25,i+1.4,s),J(0,0,.8),P(.05,.6,.05))):c(3811898,1706522);break;case"crystal":d([5951999,11565823,16743128,8060848][Math.floor(r*40)%4],.6+r*.4);break;case"festive":r<.45?(_(2062906),n.add(Y.sph,ts(16765498,1),P(t,i+2.3,s),J(),P(.12,.12,.12)),n.add(Y.sph,ts(16726586,.9),P(t+.3,i+1.2,s+.3),J(),P(.08,.08,.08))):r<.75?p([16726618,3836671,4906624][Math.floor(r*30)%3],16765498):(n.add(Y.sph,Re(16777215),P(t,i+.45,s),J(),P(.45,.45,.45)),n.add(Y.sph,Re(16777215),P(t,i+1.05,s),J(),P(.3,.3,.3)),n.add(Y.cone,Re(13898794),P(t,i+1.45,s),J(),P(.22,.4,.22)));break;case"sky":for(let x=0;x<3;x++)n.add(Y.ico,Re(16777215,{roughness:1}),P(t+(x-1)*.7,i+.2+x%2*.2,s),J(),P(.6,.5,.6));r>.7&&n.add(Y.torus,Re([16743034,16765498,8050943][Math.floor(r*30)%3],{emissive:16777215,emissiveIntensity:.15}),P(t+a*3,i+1,s),J(0,Math.PI/2,0),P(1.4,1.4,1.4));break;case"factory":if(r<.4){n.add(Y.disc,Re(9080472,{metalness:.7,roughness:.35}),P(t,i+.7,s),J(Math.PI/2,0,0),P(.6,.15,.6));for(let x=0;x<8;x++){const m=x/8*Math.PI*2;n.add(Y.box,Re(9080472,{metalness:.7}),P(t+Math.cos(m)*.68,i+.7+Math.sin(m)*.68,s),J(0,0,m),P(.18,.15,.15))}}else r<.7?(n.add(Y.cyl,Re(5922922,{metalness:.5}),P(t,i+1.2,s),J(),P(.3,2.4,.3)),n.add(Y.cyl,ts(16762880,.6),P(t,i+2.45,s),J(),P(.32,.1,.32))):(n.add(Y.box,Re(16762880),P(t,i+.3,s),J(),P(.6,.6,.6)),n.add(Y.box,Re(1710618),P(t,i+.3,s),J(),P(.62,.15,.62)));break;case"arctic":r<.45?n.add(Y.octa,Re(14218495,{roughness:.2}),P(t,i+.6,s),J(0,r*5,0),P(.6,.9,.6)):r<.75?_(2775626):(n.add(Y.sph,Re(1710634),P(t,i+.35,s),J(),P(.25,.35,.22)),n.add(Y.sph,Re(16777215),P(t,i+.33,s+.08),J(),P(.18,.28,.16)),n.add(Y.cone,Re(16752672),P(t,i+.55,s+.25),J(Math.PI/2),P(.05,.12,.05)));break;case"rainbow":r<.4?o(16777215,[16747224,9099519,16773258,12124042][Math.floor(r*40)%4],16777215,1.2):r<.7?(n.add(Y.cyl,Re(16777215),P(t,i+.6,s),J(),P(.05,1.2,.05)),n.add(Y.disc,Re([16732058,4904703,16769354][Math.floor(r*30)%3]),P(t,i+1.3,s),J(Math.PI/2,0,0),P(.45,.1,.45))):d(16751344,.5);break;case"moon":r<.6?f(10133160,.5+r*.6):r<.8?(n.add(Y.cyl,Re(14540253),P(t,i+.7,s),J(),P(.03,1.4,.03)),n.add(Y.box,Re(3828479),P(t+.25,i+1.2,s),J(),P(.5,.3,.02))):(n.add(Y.half,Re(15265012,{metalness:.4,roughness:.4}),P(t,i,s),J(),P(.8,.6,.8)),n.add(Y.sph,ts(5951999,.8),P(t,i+.65,s),J(),P(.08,.08,.08)));break}}function Sy(n,e,t,i){const{x:s,y:r,z:a,r:o}=i,l=Ms[t].kit;if(l){l!=="moon"&&l!=="sky"?(n.add(Y.cyl,e.island,P(s,r,a),J(),P(1.6,.35,1.6)),n.add(Y.cone,e.dirt,P(s,r-1.1,a),J(Math.PI,0,0),P(1.55,1.9,1.55))):l==="moon"&&n.add(Y.dodec,e.island,P(s,r-.4,a),J(o,o*2,0),P(1.5,.7,1.4)),My(n,l,s,r+.17,a,o,i.side);return}if(t==="city"){const f=6+o*22,d=2.5+o*2.5;n.add(Y.box,e.building,P(s+i.side*(4+o*8),-9+f/2+r,a),J(),P(d,f,d));return}if(t==="space"){n.add(Y.dodec,e.asteroid,P(s+i.side*o*4,r+o*3,a),J(o*5,o*3,o),P(.6+o*1.4,.5+o,.6+o*1.2));return}n.add(Y.cyl,e.island,P(s,r,a),J(),P(1.6,.35,1.6)),n.add(Y.cone,e.dirt,P(s,r-1.1,a),J(Math.PI,0,0),P(1.55,1.9,1.55));const c=r+.17;switch(t){case"meadow":if(o<.55)n.add(Y.cyl,e.trunk,P(s,c+.65,a),J(),P(.18,1.3,.18)),n.add(Y.ico,o<.3?e.leafA:e.leafB,P(s,c+1.75,a),J(),P(.95,.95,.95));else if(o<.8)for(let f=0;f<3;f++)n.add(Y.cyl,e.leafA,P(s+f*.4-.4,c+.25,a),J(),P(.04,.5,.04)),n.add(Y.sph,f%2?e.flowerR:e.flowerY,P(s+f*.4-.4,c+.55,a),J(),P(.17,.17,.17));else n.add(Y.ico,e.leafB,P(s,c+.4,a),J(),P(.7,.55,.7));break;case"desert":o<.5?(n.add(Y.cyl,e.cactus,P(s,c+.9,a),J(),P(.28,1.8,.28)),n.add(Y.cyl,e.cactus,P(s+.45,c+1.1,a),J(),P(.16,.7,.16)),n.add(Y.cyl,e.cactus,P(s-.4,c+1.3,a),J(),P(.15,.6,.15))):o<.85?n.add(Y.dodec,e.rock,P(s,c+.4,a),J(o*3,o*5,0),P(.7,.55,.6)):n.add(Y.cone,e.pyramid,P(s+i.side*18,-6,a-20),J(0,Math.PI/4,0),P(9,12,9));break;case"ice":o<.55?(n.add(Y.cyl,e.trunk,P(s,c+.3,a),J(),P(.14,.6,.14)),n.add(Y.cone,e.pine,P(s,c+1.2,a),J(),P(.8,1.4,.8)),n.add(Y.cone,e.snow,P(s,c+1.75,a),J(),P(.5,.7,.5))):o<.75?(n.add(Y.sph,e.snow,P(s,c+.45,a),J(),P(.48,.48,.48)),n.add(Y.sph,e.snow,P(s,c+1.1,a),J(),P(.32,.32,.32)),n.add(Y.cone,e.carrot,P(s,c+1.1,a+.4),J(Math.PI/2),P(.06,.3,.06))):n.add(Y.octa,e.crystal,P(s,c+.7,a),J(0,o*6,0),P(.4,.8,.4));break;case"candy":{const f=[e.candyA,e.candyB,e.candyC,e.candyD],d=f[Math.floor(o*40)%4];if(o<.45)n.add(Y.cyl,e.stick,P(s,c+.8,a),J(),P(.06,1.6,.06)),n.add(Y.disc,d,P(s,c+1.7,a),J(Math.PI/2,0,0),P(.6,.12,.6));else if(o<.75)n.add(Y.cyl,e.cupcake,P(s,c+.3,a),J(),P(.45,.6,.45)),n.add(Y.half,e.cream,P(s,c+.6,a),J(),P(.5,.45,.5)),n.add(Y.sph,e.cherryR,P(s,c+1.1,a),J(),P(.13,.13,.13));else for(let u=0;u<3;u++)n.add(Y.half,f[u%4],P(s+u*.5-.5,c,a+u%2*.3),J(),P(.28,.35,.28));break}case"ocean":if(o<.45)for(let f=0;f<3;f++)n.add(Y.cyl,f%2?e.coralB:e.coral,P(s+(f-1)*.3,c+.6,a),J(0,0,(f-1)*.4),P(.09,1.2+f*.2,.09));else if(o<.8)for(let f=0;f<3;f++)n.add(Y.cone,e.weed,P(s+(f-1)*.35,c+1,a+f%2*.2),J(0,0,(f-1)*.15),P(.12,2+f*.3,.12));else n.add(Y.half,e.shell,P(s,c,a),J(),P(.45,.3,.35));break;case"volcano":o<.4?n.add(Y.dodec,e.darkrock,P(s,c+.4,a),J(o*3,o*5,0),P(.7,.55,.6)):o<.7?(n.add(Y.cyl,e.deadtree,P(s,c+.8,a),J(0,0,.1),P(.1,1.6,.1)),n.add(Y.cyl,e.deadtree,P(s+.3,c+1.2,a),J(0,0,-.8),P(.06,.7,.06))):(n.add(Y.cone,e.darkrock,P(s+i.side*14,-5,a-15),J(),P(7,10,7)),n.add(Y.sph,e.glow,P(s+i.side*14,.2,a-15),J(),P(1.6,.8,1.6)));break;case"cherry":if(o<.6)n.add(Y.cyl,e.trunk,P(s,c+.65,a),J(),P(.15,1.3,.15)),n.add(Y.ico,e.pinkA,P(s,c+1.7,a),J(),P(.95,.8,.95)),n.add(Y.ico,e.pinkB,P(s+.4,c+1.5,a+.2),J(),P(.55,.5,.55));else if(o<.85)n.add(Y.cyl,e.trunk,P(s,c+.4,a),J(),P(.05,.8,.05)),n.add(Y.box,e.lantern,P(s,c+.95,a),J(),P(.35,.45,.35));else{const f=s+i.side*3;n.add(Y.cyl,e.torii,P(f-1,c+1.3,a),J(),P(.12,2.6,.12)),n.add(Y.cyl,e.torii,P(f+1,c+1.3,a),J(),P(.12,2.6,.12)),n.add(Y.box,e.torii,P(f,c+2.6,a),J(),P(2.8,.18,.25)),n.add(Y.box,e.torii,P(f,c+2.2,a),J(),P(2.3,.12,.18))}break;case"forest":if(o<.5){const f=o<.25?e.mushA:e.mushB;n.add(Y.cyl,e.mushStem,P(s,c+.35,a),J(),P(.12,.7,.12)),n.add(Y.half,f,P(s,c+.7,a),J(),P(.5,.35,.5)),n.add(Y.cyl,e.mushStem,P(s+.5,c+.2,a+.2),J(),P(.07,.4,.07)),n.add(Y.half,f,P(s+.5,c+.4,a+.2),J(),P(.26,.2,.26))}else o<.85?(n.add(Y.cyl,e.trunk,P(s,c+.4,a),J(),P(.14,.8,.14)),n.add(Y.cone,e.darkPine,P(s,c+1.6,a),J(),P(.8,2.2,.8))):n.add(Y.octa,e.mushA,P(s,c+.6,a),J(0,o*6,0),P(.3,.6,.3));break}}function uh(n,e,t,i){const s=Ms[t],r=by(t),a=i==="high",o=new pt;n.add(o);const l=[],c=[],f=1.2,d=[];for(const F of e.segs){const L=F.z0-F.z1,z=F.cx0!==F.cx1||F.y0!==F.y1,K=new At(F.w,f,L,1,1,z?8:1);K.translate(0,-f/2,0);const se=K.attributes.position,re=(F.z0+F.z1)/2;for(let Xe=0;Xe<se.count;Xe++){const De=se.getZ(Xe)+re,Pe=mt(F,De);se.setXYZ(Xe,se.getX(Xe)+Pe.x,se.getY(Xe)+Pe.y,De)}K.computeVertexNormals();const Ue=F.reverse?r.reverse||(r.reverse=Ae(11565823,{roughness:.5,emissive:6957823,emissiveIntensity:.25})):F.belt?r.belt||(r.belt=Ae(4870238,{roughness:.6})):r[F.type]||r.normal,He=new _e(K,[r.side,r.side,Ue,r.side,r.side,r.side]);if(He.receiveShadow=a,o.add(He),c.push(K),F.type!=="crumble")for(const Xe of[-1,1]){const De=new At(.14,.12,L,1,1,z?8:1);De.translate(0,.02,0);const Pe=De.attributes.position;for(let me=0;me<Pe.count;me++){const ht=Pe.getZ(me)+re,ye=mt(F,ht);Pe.setXYZ(me,Pe.getX(me)+ye.x+Xe*(F.w/2-.07),Pe.getY(me)+ye.y,ht)}De.computeVertexNormals(),He.add(new _e(De,r.edge)),c.push(De)}F.mesh=He,d.push(F);const D=(Xe,De,Pe,me=.8,ht=.7)=>{for(let ye=0;ye<De;ye++){const qe=new Pt(new Rt({map:yn(Xe,64),transparent:!0,opacity:.9,depthWrite:!1}));qe.scale.set(me,me,1),o.add(qe),c.push(qe.material);const Ot=ye/De;if(Pe)l.push((Dt,C)=>{const b=(C*.6*Pe+Ot+10)%1,W=F.z0-b*L,ne=mt(F,W);qe.position.set(ne.x+(ye%3-1)*F.w/3,ne.y+.25,W)});else{const Dt=F.z0-(ye+.5)*L/De,C=mt(F,Dt);qe.position.set(C.x+(ye%2?1:-1)*(F.w/2+.4),C.y+ht,Dt),l.push((b,W)=>{qe.material.rotation=Math.sin(W*2+ye)*.3})}}};if(F.reverse&&D("🔄",4,0,.9,1),F.belt&&D(F.belt>0?"⏫":"⏬",6,F.belt,.55),F.slick&&t!=="ice"&&t!=="arctic"&&D("❄️",4,0,.7,.9),F.wind)for(let Xe=0;Xe<5;Xe++){const De=new Pt(new Rt({map:yn("💨",64),transparent:!0,opacity:.85,depthWrite:!1}));De.scale.set(.9,.9,1),F.wind<0&&(De.material.rotation=Math.PI),o.add(De),c.push(De.material);const Pe=F.z0-(Xe+.5)*L/5,me=mt(F,Pe),ht=Xe/5;l.push((ye,qe)=>{const Ot=(qe*.5+ht)%1;De.position.set(me.x+Math.sign(F.wind)*(Ot-.5)*F.w,me.y+.8+Math.sin(qe*3+Xe)*.2,Pe)})}}l.push((F,L)=>{for(const z of d)if(z.type==="moving"){const K=Math.sin(L*z.freq+z.phase)*z.amp;z.delta=K-(z.offset||0),z.offset=K,z.mesh.position.x=K}else z.type==="crumble"&&(z.fallen?(z.fallV=(z.fallV||0)+25*F,z.mesh.position.y-=z.fallV*F,z.mesh.visible=z.mesh.position.y>-20):z.triggered?z.mesh.position.x=Math.sin(L*60)*.05:(z.mesh.position.set(0,0,0),z.mesh.visible=!0,z.fallV=0))});const u=new gy;for(const F of e.deco)Sy(u,r,t,F);c.push(...u.build(o));const p=new Vt(.36,.36,.09,32,1);p.rotateX(Math.PI/2);const _=vy(),x=new cn({color:16763176,metalness:.9,roughness:.22,envMap:_,envMapIntensity:1.1,emissive:6963712,emissiveIntensity:.12}),m=new cn({map:xy(),metalness:.65,roughness:.28,envMap:_,envMapIntensity:1,emissive:8016384,emissiveIntensity:.1}),h=Math.max(1,e.coins.length),y=new id(p,[x,m,m],h);y.instanceMatrix.setUsage(ta),y.castShadow=a,y.frustumCulled=!1;const g=new Ai(1.05,1.05),M=new In({map:wn,color:s.night?16761402:16769658,transparent:!0,opacity:s.night?.16:.1,blending:gn,depthWrite:!1}),T=new id(g,M,h);T.instanceMatrix.setUsage(ta),T.frustumCulled=!1,o.add(y,T),c.push(p,x,m,g,M);const R=e.coins.map(F=>({...F,home:P(F.x,F.y,F.z),pos:P(F.x,F.y,F.z),taken:!1,pop:0})),I=new Co(.45),U=Ae(3532511,{roughness:.15,metalness:.2,emissive:1746592,emissiveIntensity:.6});c.push(I,U);const w=e.gems.map(F=>{const L=new _e(I,U);return L.position.set(F.x,F.y,F.z),o.add(L),{mesh:L,taken:!1}}),S={speed:16765770,shield:5951999,magnet:16734826,double:16777215,slow:8315770,ghost:13154559,x2:16758062,star:16773754,fly:9099519,coinrain:16765498,giant:16742970},N={speed:"⚡",shield:"🛡️",magnet:"🧲",double:"🪽",slow:"🐢",ghost:"👻",x2:"✖️",star:"🌟",fly:"🎈",coinrain:"🪙",giant:"💪"},H=new kn(.55,20,14);c.push(H);const X=e.powerups.map(F=>{const L=new pt,z=new cn({color:S[F.kind],transparent:!0,opacity:.35,roughness:.1,emissive:S[F.kind],emissiveIntensity:.5,depthWrite:!1}),K=new Pt(new Rt({map:yn(N[F.kind],96),depthWrite:!1}));K.scale.set(.75,.75,1);const se=new Pt(new Rt({map:wn,color:S[F.kind],transparent:!0,opacity:.5,depthWrite:!1,blending:gn}));return se.scale.set(2,2,1),L.add(new _e(H,z),se,K),c.push(z,K.material,se.material),L.position.set(F.x,F.y,F.z),o.add(L),{...F,mesh:L,taken:!1}}),Z=e.pads.map(F=>{let L;if(F.type==="jump"){L=new pt;const K=new _e(new Vt(.75,.85,.16,20),Ae(2787898));K.position.y=.08;const se=new _e(new Vt(.6,.6,.06,20),Ae(8322922,{emissive:3866426,emissiveIntensity:.7}));se.position.y=.18;const re=new Pt(new Rt({map:yn("⏫",64),depthWrite:!1}));re.scale.set(.7,.7,1),re.position.y=.8,L.add(K,se,re),c.push(K.geometry,K.material,se.geometry,se.material,re.material),l.push((Ue,He)=>{re.position.y=.8+Math.sin(He*6)*.15})}else{const K=document.createElement("canvas");K.width=64,K.height=128;const se=K.getContext("2d");se.fillStyle="#2a2a2a",se.fillRect(0,0,64,128),se.fillStyle="#ffd23a";for(let He=0;He<3;He++)se.beginPath(),se.moveTo(8,40+He*36),se.lineTo(32,16+He*36),se.lineTo(56,40+He*36),se.lineTo(56,52+He*36),se.lineTo(32,28+He*36),se.lineTo(8,52+He*36),se.fill();const re=new Ri(K);re.colorSpace=jt;const Ue=new cn({map:re,emissive:16777215,emissiveMap:re,emissiveIntensity:.6,roughness:.6});L=new _e(new Ai(1.6,3),Ue),L.rotation.x=-Math.PI/2,L.position.y=.03,c.push(L.geometry,Ue,re)}const z=new pt;return z.add(L),z.position.set(F.x,F.y,F.z),o.add(z),{...F,mesh:z}}),te=Ae(16734810,{roughness:.5}),Q=Ae(16777215),le=Ae(9081766,{metalness:.7,roughness:.35}),j=Ae(3817295),ve=Ae(9206635,{roughness:1}),Te=new In({color:16722490,transparent:!0,opacity:.9});c.push(te,Q,le,j,ve,Te);const ze=e.obstacles.map(F=>{const L={...F};if(F.type==="bumper"){L.mesh=new _e(new At(1.2,.8,.9),te),L.mesh.add(new _e(new At(1.22,.16,.92),Q));const z=mt(F.seg,F.z);L.mesh.position.set(z.x,z.y+.4,F.z)}else if(F.type==="spike"){L.mesh=new _e(new Hi(.38,.9,8),le),L.mesh.position.set(F.x,F.y+.45,F.z);const z=new _e(new Vt(.45,.45,.1,10),j);z.position.y=-.45,L.mesh.add(z)}else if(F.type==="hammer"){L.len=3.6,L.mesh=new pt;const z=new _e(new Vt(.12,.12,4.6,8),j);z.position.set(-2.6,2.3,0);const K=z.clone();K.position.x=2.6;const se=new _e(new At(5.4,.25,.25),j);se.position.y=4.6,L.pivot=new pt,L.pivot.position.y=4.6;const re=new _e(new Vt(.07,.07,L.len,6),le);re.position.y=-L.len/2;const Ue=new _e(new Vt(.45,.45,1.3,14),te);Ue.rotation.x=Math.PI/2,Ue.position.y=-L.len,L.pivot.add(re,Ue),L.mesh.add(z,K,se,L.pivot),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="boulder")L.mesh=new _e(new fa(.85,1),ve),L.home=F.z,L.cur=F.z,L.active=!1,L.mesh.visible=!1,L.mesh.position.set(F.x,mt(F.seg,F.z).y+.85,F.z);else if(F.type==="laser"){L.mesh=new pt;for(const z of[-1,1]){const K=new _e(new At(.25,1.2,.25),j);K.position.set(z*(F.w/2+.05),.6,0);const se=new _e(new kn(.14,8,6),Te);se.position.set(z*(F.w/2+.05),1.25,0),L.mesh.add(K,se)}L.beam=new _e(new Vt(.06,.06,F.w,8),Te),L.beam.rotation.z=Math.PI/2,L.beam.position.y=.45,L.glow=new Pt(new Rt({map:wn,color:16726586,transparent:!0,opacity:.6,blending:gn,depthWrite:!1})),L.glow.scale.set(F.w,.8,1),L.glow.position.y=.45,L.mesh.add(L.beam,L.glow),c.push(L.glow.material),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="saw"){L.mesh=new pt;const z=new _e(new Vt(.55,.55,.08,16),le);z.rotation.x=Math.PI/2;for(let re=0;re<10;re++){const Ue=re/10*Math.PI*2,He=new _e(new Hi(.1,.22,4),le);He.position.set(Math.cos(Ue)*.6,Math.sin(Ue)*.6,0),He.rotation.z=Ue-Math.PI/2,z.add(He)}const K=new _e(new Vt(.15,.15,.12,10),te);K.rotation.x=Math.PI/2,L.blade=new pt,L.blade.add(z,K),L.blade.position.y=.5,L.mesh.add(L.blade);const se=mt(F.seg,F.z);L.mesh.position.set(se.x,se.y,F.z)}else if(F.type==="sweeper"){L.mesh=new pt;const z=new _e(new Vt(.18,.22,.6,10),j);z.position.y=.3,L.bar=new pt,L.bar.position.y=.38;const K=new _e(new At(F.len*2,.22,.22),te);K.add(new _e(new At(F.len*2+.02,.08,.24),Q)),L.bar.add(K),L.mesh.add(z,L.bar),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="wall"){L.mesh=new pt;const z=1.6,K=F.hole-z/2+F.w/2,se=F.w/2-(F.hole+z/2),re=Ae(13129802,{roughness:.9}),Ue=Ae(16777215);if(K>.05){const Xe=new _e(new At(K,1.4,.4),re);Xe.position.set(-F.w/2+K/2,.7,0),L.mesh.add(Xe)}if(se>.05){const Xe=new _e(new At(se,1.4,.4),re);Xe.position.set(F.w/2-se/2,.7,0),L.mesh.add(Xe)}const He=new _e(new At(F.w,.3,.44),Ue);He.position.y=2.1,L.mesh.add(He);const D=new Pt(new Rt({map:yn("⬇️",64),depthWrite:!1}));D.scale.set(.6,.6,1),D.position.set(F.hole,1.6,0),L.mesh.add(D),c.push(re,Ue,D.material),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="popspikes"){L.mesh=new pt;const z=new _e(new At(F.w-.2,.06,1.2),j);z.position.y=.03,L.mesh.add(z),L.spikes=new pt;for(let K=0;K<Math.floor(F.w/.6);K++)for(const se of[-.3,.3]){const re=new _e(new Hi(.16,.6,6),le);re.position.set(-F.w/2+.4+K*.6,.3,se),L.spikes.add(re)}L.mesh.add(L.spikes),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="crusher"){L.mesh=new pt;const z=j;for(const re of[-.9,.9]){const Ue=new _e(new At(.15,4,.15),z);Ue.position.set(re,2,0),L.mesh.add(Ue)}const K=new _e(new At(2,.2,.3),z);K.position.y=4,L.mesh.add(K),L.block=new _e(new At(1.5,1,1.3),Ae(8027786,{metalness:.5,roughness:.5}));const se=new Pt(new Rt({map:yn("😠",64),depthWrite:!1}));se.scale.set(.7,.7,1),se.position.z=.7,L.block.add(se),c.push(se.material),L.block.position.y=3.3,L.mesh.add(L.block),L.shadow=new _e(new po(.8,16),new In({color:0,transparent:!0,opacity:.3,depthWrite:!1})),L.shadow.rotation.x=-Math.PI/2,L.shadow.position.y=.03,L.mesh.add(L.shadow),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="cannon"){L.mesh=new pt;const z=new _e(new At(.6,.4,.6),j);z.position.set(F.side*(F.w/2+.5),.2,0);const K=new _e(new Vt(.22,.28,.9,12),Ae(2763306,{metalness:.6}));K.rotation.z=Math.PI/2,K.position.set(F.side*(F.w/2+.3),.55,0),L.ball=new _e(new kn(.32,12,10),Ae(1710618,{metalness:.5,roughness:.4})),L.ball.visible=!1,L.mesh.add(z,K,L.ball),L.mesh.position.set(F.x,F.y,F.z)}else if(F.type==="portal"){const z=se=>{const re=new pt,Ue=new _e(new wr(.95,.16,10,28),new cn({color:se,emissive:se,emissiveIntensity:.9,roughness:.3})),He=new _e(new po(.85,24),new In({color:se,transparent:!0,opacity:.45,side:mn,depthWrite:!1,blending:gn}));return re.add(Ue,He),c.push(Ue.geometry,Ue.material,He.geometry,He.material),re};L.mesh=z(11565823),L.mesh.position.set(F.x,F.y+1.05,F.z),L.exit=z(3866544),L.exit.position.set(F.ex,F.ey+1.05,F.ez+1.5),o.add(L.exit);const K=new Pt(new Rt({map:yn("🌀",64),depthWrite:!1}));K.scale.set(.7,.7,1),K.position.y=1.6,L.mesh.add(K),c.push(K.material),l.push((se,re)=>{L.mesh.children[0].rotation.z=re*2,L.exit.children[0].rotation.z=-re*2,L.mesh.children[1].material.opacity=.35+Math.sin(re*5)*.15})}return L.mesh.traverse(z=>{z.isMesh&&(z.castShadow=a)}),o.add(L.mesh),L}),ot=(e.chests||[]).map(F=>{const L=new pt,z=new _e(new At(.7,.45,.5),Ae(9062938,{roughness:.7})),K=new _e(new Vt(.25,.25,.7,12,1,!1,0,Math.PI),Ae(10115618,{roughness:.7}));K.rotation.z=Math.PI/2,K.position.y=.22;const se=new _e(new At(.72,.08,.52),Ae(16765498,{metalness:.8,roughness:.3}));se.position.y=.05;const re=new Pt(new Rt({map:wn,color:16769658,transparent:!0,opacity:.35,blending:gn,depthWrite:!1}));return re.scale.set(1.6,1.6,1),L.add(z,K,se,re),c.push(z.geometry,z.material,K.geometry,K.material,se.geometry,se.material,re.material),L.position.set(F.x,F.y,F.z),o.add(L),{...F,mesh:L,taken:!1}}),bt=e.checkpoints.map(F=>{const L=new pt,z=Ae(4906624,{emissive:1483594,emissiveIntensity:.3});c.push(z);for(const K of[-1,1]){const se=new _e(new Vt(.07,.07,2.4,6),Q);se.position.set(K*(F.seg.w/2-.2),1.2,0);const re=new _e(new At(.7,.45,.04),z);re.position.set(K*(F.seg.w/2-.2)-K*.38,2.1,0),L.add(se,re)}return L.position.set(F.x,F.y,F.z),o.add(L),{...F,mesh:L,reached:!1,flagMat:z}});let ut=null;if(e.finishZ!==void 0){ut=new pt;const F=e.segs[e.segs.length-1],L=Ae(e.boss?16765498:9266687,{emissive:e.boss?16751104:5974783,emissiveIntensity:.4}),z=new In({color:16773792,transparent:!0,opacity:.35,side:mn,depthWrite:!1}),K=Ae(16769883,{emissive:16756736,emissiveIntensity:.5});c.push(L,z,K);const se=e.gates||[2,5,3],re={2:4906624,3:4175871,5:16758062};for(const He of[-3.45,-1.15,1.15,3.45]){const D=new _e(new Vt(.14,.14,3,10),L);D.position.set(He,1.5,0),ut.add(D)}const Ue=new _e(new At(7.1,.3,.3),K);if(Ue.position.y=3,ut.add(Ue),se.forEach((He,D)=>{const Xe=new In({color:re[He]||16777215,transparent:!0,opacity:.32,side:mn,depthWrite:!1}),De=new _e(new Ai(2.1,2.8),Xe);De.position.set((D-1)*2.3,1.45,0),ut.add(De);const Pe=document.createElement("canvas");Pe.width=128,Pe.height=64;const me=Pe.getContext("2d");me.fillStyle="#fff",me.font="bold 52px sans-serif",me.textAlign="center",me.textBaseline="middle",me.lineWidth=6,me.strokeStyle="rgba(0,0,0,.45)",me.strokeText("×"+He,64,34),me.fillText("×"+He,64,34);const ht=new Ri(Pe),ye=new Pt(new Rt({map:ht,depthWrite:!1}));ye.scale.set(1.3,.65,1),ye.position.set((D-1)*2.3,2.4,.1),ut.add(ye),c.push(Xe,ht,ye.material)}),e.boss){const He=new Pt(new Rt({map:yn("👑",96)}));He.scale.set(1.4,1.4,1),He.position.y=4.2,ut.add(He),c.push(He.material)}ut.position.set(F.cx1,F.y1,e.finishZ),o.add(ut)}return{root:o,anim:l,segs:e.segs,coins:R,coinMesh:y,coinGlow:T,gems:w,powerups:X,pads:Z,obstacles:ze,checkpoints:bt,finish:ut,chests:ot,gates:e.gates||[2,5,3],minZ:e.segs.length?e.segs[e.segs.length-1].z1:0,dispose(){n.remove(o),o.traverse(F=>{(F.isMesh||F.isPoints)&&!dh.has(F.geometry)&&F.geometry?.dispose()}),c.forEach(F=>F.dispose&&F.dispose())}}}const Al=new Map;function Ke(n,e,t=512,i=256){if(Al.has(n))return Al.get(n);const s=document.createElement("canvas");s.width=t,s.height=i,e(s.getContext("2d"),t,i);const r=new Ri(s);return r.colorSpace=jt,r.anisotropy=4,Al.set(n,r),r}const be=(()=>{let n=12345;return()=>(n=n*16807%2147483647)/2147483647})(),he=n=>new cn({roughness:.4,...n}),qa=(n,e,t,i)=>{n.beginPath();for(let s=0;s<=12;s++){const r=s/12*Math.PI*2,a=i*(.7+be()*.5);n.lineTo(e+Math.cos(r)*a,t+Math.sin(r)*a*.8)}n.fill()},Yr=(n,e,t,i,s)=>{n.beginPath();for(let r=0;r<10;r++){const a=r%2?s:i,o=r*Math.PI/5-Math.PI/2;n.lineTo(e+Math.cos(o)*a,t+Math.sin(o)*a)}n.closePath(),n.fill()},xo={classic:()=>he({color:16758062,roughness:.35}),ocean:()=>he({color:4175871,roughness:.25,metalness:.1}),tennis:()=>he({roughness:.9,map:Ke("tennis",(n,e,t)=>{n.fillStyle="#d4f53c",n.fillRect(0,0,e,t),n.strokeStyle="#fff",n.lineWidth=9;for(const i of[0,Math.PI]){n.beginPath();for(let s=0;s<=e;s+=4)n.lineTo(s,t/2+Math.sin(s/e*Math.PI*4+i)*t*.28);n.stroke()}})}),melon:()=>he({roughness:.45,map:Ke("melon",(n,e,t)=>{n.fillStyle="#9be37f",n.fillRect(0,0,e,t),n.fillStyle="#2e8b3a";for(let i=0;i<12;i++){n.beginPath();const s=i*e/12;n.moveTo(s,0);for(let r=0;r<=t;r+=16)n.lineTo(s+Math.sin(r*.08+i)*6,r);n.lineTo(s+18,t),n.lineTo(s+18,0),n.fill()}})}),soccer:()=>he({roughness:.5,map:Ke("soccer",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#1b1b1b";const i=(s,r,a)=>{n.beginPath();for(let o=0;o<5;o++){const l=o*Math.PI*2/5-Math.PI/2;n.lineTo(s+Math.cos(l)*a,r+Math.sin(l)*a)}n.fill()};for(let s=0;s<3;s++)for(let r=0;r<6;r++)i(r*e/6+s%2*e/12+40,45+s*85,26)})}),basket:()=>he({roughness:.75,map:Ke("basket",(n,e,t)=>{n.fillStyle="#e8732a",n.fillRect(0,0,e,t),n.strokeStyle="#2a1206",n.lineWidth=6,[e/4,e*3/4].forEach(i=>{n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke()}),n.beginPath(),n.moveTo(0,t/2),n.lineTo(e,t/2),n.stroke();for(const i of[0,e/2,e])n.beginPath(),n.ellipse(i,t/2,e/8,t/2.3,0,0,7),n.stroke()})}),bowling:()=>he({roughness:.08,metalness:.2,map:Ke("bowling",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#2a3cff"),i.addColorStop(1,"#5a1aa8"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#0a0a18",[[220,70],[262,64],[244,108]].forEach(([s,r])=>{n.beginPath(),n.arc(s,r,12,0,7),n.fill()})})}),candy:()=>he({roughness:.25,map:Ke("candy",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#ff4f9a";for(let i=-8;i<16;i++)n.beginPath(),n.moveTo(i*40,0),n.lineTo(i*40+20,0),n.lineTo(i*40+20+t,t),n.lineTo(i*40+t,t),n.fill()})}),lava:()=>he({roughness:.7,emissive:16777215,emissiveIntensity:.9,map:Ke("lavaBase",(n,e,t)=>{n.fillStyle="#2a0800",n.fillRect(0,0,e,t)}),emissiveMap:Ke("lavaGlow",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t),n.strokeStyle="#ff6a1a",n.lineWidth=5,n.shadowColor="#ffcc33",n.shadowBlur=10;for(let i=0;i<40;i++){n.beginPath();let s=be()*e,r=be()*t;n.moveTo(s,r);for(let a=0;a<5;a++)s+=(be()-.5)*70,r+=(be()-.5)*50,n.lineTo(s,r);n.stroke()}})}),donut:()=>he({roughness:.5,map:Ke("donut",(n,e,t)=>{n.fillStyle="#e0a45a",n.fillRect(0,0,e,t),n.fillStyle="#ff8fc8",n.beginPath(),n.moveTo(0,0);for(let s=0;s<=e;s+=8)n.lineTo(s,t*.55+Math.sin(s*.07)*10);n.lineTo(e,0),n.fill();const i=["#fff","#ffe14a","#4ad6ff","#7ee37a","#ff5a5a"];for(let s=0;s<140;s++)n.save(),n.translate(be()*e,be()*t*.5),n.rotate(be()*3),n.fillStyle=i[s%5],n.fillRect(-5,-1.5,10,3),n.restore()})}),icy:()=>he({color:12580095,roughness:.05,metalness:.1,transparent:!0,opacity:.82,emissive:2779776,emissiveIntensity:.3}),zebra:()=>he({roughness:.6,map:Ke("zebra",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#111";for(let i=0;i<18;i++){const s=i*e/18;n.beginPath(),n.moveTo(s,0);for(let r=0;r<=t;r+=10)n.lineTo(s+Math.sin(r*.05+i*1.7)*9,r);for(let r=t;r>=0;r-=10)n.lineTo(s+10+Math.sin(r*.05+i)*7,r);n.fill()}})}),galaxy:()=>he({roughness:.3,emissive:16777215,emissiveIntensity:.6,map:Ke("galaxyBase",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1a0b3a"),i.addColorStop(.5,"#5b2a9e"),i.addColorStop(1,"#0e1a4a"),n.fillStyle=i,n.fillRect(0,0,e,t)}),emissiveMap:Ke("galaxyStars",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t);for(let i=0;i<260;i++)n.fillStyle=`hsl(${200+be()*100},100%,${70+be()*30}%)`,n.beginPath(),n.arc(be()*e,be()*t,be()*2.2,0,7),n.fill()})}),camo:()=>he({roughness:.85,map:Ke("camo",(n,e,t)=>{n.fillStyle="#7a8a4a",n.fillRect(0,0,e,t),["#4f5f2a","#a89a6a","#3a2f1f","#6a7a3a"].forEach(i=>{n.fillStyle=i;for(let s=0;s<26;s++)qa(n,be()*e,be()*t,14+be()*20)})})}),moon:()=>he({roughness:.95,map:Ke("moon",(n,e,t)=>{n.fillStyle="#c9ccd4",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){const s=be()*e,r=be()*t,a=3+be()*16;n.fillStyle="rgba(90,95,110,.45)",n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=2,n.beginPath(),n.arc(s-1,r-1,a,3.6,5.6),n.stroke()}})}),earth:()=>he({roughness:.6,map:Ke("earth",(n,e,t)=>{n.fillStyle="#1f6fd6",n.fillRect(0,0,e,t),n.fillStyle="#3fae55";for(let i=0;i<14;i++)qa(n,be()*e,30+be()*(t-60),18+be()*30);n.fillStyle="#b98a4a";for(let i=0;i<6;i++)qa(n,be()*e,60+be()*(t-120),10+be()*12);n.fillStyle="#fff",n.fillRect(0,0,e,14),n.fillRect(0,t-14,e,14),n.fillStyle="rgba(255,255,255,.7)";for(let i=0;i<18;i++)qa(n,be()*e,be()*t,6+be()*10)})}),bubble:()=>he({roughness:0,metalness:.3,transparent:!0,opacity:.5,emissive:3364198,emissiveIntensity:.4,map:Ke("bubble",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);["#ff9af0","#9adfff","#b5ff9a","#fff59a","#ff9af0"].forEach((s,r)=>i.addColorStop(r/4,s)),n.fillStyle=i,n.fillRect(0,0,e,t)})}),pumpkin:()=>he({roughness:.6,map:Ke("pumpkin",(n,e,t)=>{n.fillStyle="#ff8a1a",n.fillRect(0,0,e,t),n.strokeStyle="#c85a00",n.lineWidth=8;for(let i=0;i<10;i++)n.beginPath(),n.moveTo(i*e/10,0),n.lineTo(i*e/10,t),n.stroke()})}),gold:()=>he({color:16765498,roughness:.18,metalness:.9}),disco:()=>he({roughness:.15,metalness:.85,map:Ke("disco",(n,e,t)=>{for(let i=0;i<t;i+=16)for(let s=0;s<e;s+=16){const r=150+be()*105;n.fillStyle=`rgb(${r},${r},${r+be()*30})`,n.fillRect(s,i,15,15)}}),emissive:5579349,emissiveIntensity:.3}),bd:()=>he({roughness:.5,map:Ke("bd",(n,e,t)=>{n.fillStyle="#006a4e",n.fillRect(0,0,e,t),n.fillStyle="#f42a41",n.beginPath(),n.arc(e*.45,t/2,55,0,7),n.fill(),n.beginPath(),n.arc(e*.95,t/2,55,0,7),n.fill()})}),rainbow:()=>he({roughness:.3,map:Ke("rainbow",(n,e,t)=>{["#ff4f4f","#ff9a3a","#ffe14a","#5ad65a","#3fb7ff","#5a5aff","#b05aff"].forEach((s,r)=>{n.fillStyle=s,n.fillRect(0,r*t/7,e,t/7+1)})})}),neon:()=>he({color:670298,roughness:.2,emissive:3143679,emissiveIntensity:1.1}),diamond:()=>he({color:14220287,roughness:.04,metalness:.95,flatShading:!0,emissive:3828346,emissiveIntensity:.35}),crystal:()=>he({color:12614655,roughness:.05,metalness:.3,flatShading:!0,transparent:!0,opacity:.85,emissive:4856442,emissiveIntensity:.6}),fire:()=>he({roughness:.6,emissive:16777215,emissiveIntensity:1,map:Ke("fireBase",(n,e,t)=>{n.fillStyle="#5a0a00",n.fillRect(0,0,e,t)}),emissiveMap:Ke("fireGlow",(n,e,t)=>{const i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"#ffef6a"),i.addColorStop(.5,"#ff7a1a"),i.addColorStop(1,"#a81a00"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,240,140,.6)";for(let s=0;s<30;s++){const r=be()*e;n.beginPath(),n.moveTo(r-10,t),n.quadraticCurveTo(r+(be()-.5)*30,t*.4,r,t*(.1+be()*.3)),n.quadraticCurveTo(r+8,t*.5,r+12,t),n.fill()}})}),cyber:()=>he({roughness:.3,metalness:.5,emissive:16777215,emissiveIntensity:1,map:Ke("cyberBase",(n,e,t)=>{n.fillStyle="#0a1418",n.fillRect(0,0,e,t)}),emissiveMap:Ke("cyberGlow",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t),n.strokeStyle="#2fff9a",n.lineWidth=3;for(let i=0;i<e;i+=32)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke();for(let i=0;i<t;i+=32)n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke();n.fillStyle="#2fff9a";for(let i=0;i<40;i++)n.fillRect(Math.floor(be()*16)*32-3,Math.floor(be()*8)*32-3,7,7)})}),robot:()=>he({roughness:.35,metalness:.8,map:Ke("robot",(n,e,t)=>{n.fillStyle="#9aa8ba",n.fillRect(0,0,e,t),n.strokeStyle="#5a6678",n.lineWidth=4;for(let i=0;i<e;i+=64)for(let s=0;s<t;s+=64)n.strokeRect(i+2,s+2,60,60),n.fillStyle="#4a5466",[[8,8],[56,8],[8,56],[56,56]].forEach(([r,a])=>{n.beginPath(),n.arc(i+r,s+a,3,0,7),n.fill()});n.fillStyle="#1a2a3a",n.fillRect(180,100,150,40),n.fillStyle="#2ff7ff",n.fillRect(195,112,40,16),n.fillRect(275,112,40,16)})}),champion:()=>he({color:16765498,metalness:.9,roughness:.2,map:Ke("champ",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),["#ff3a5a","#3ad1ff","#4ade80"].forEach((i,s)=>{n.fillStyle=i;for(let r=0;r<6;r++)n.beginPath(),n.arc(r*e/6+s*28+20,t/2+(s-1)*40,12,0,7),n.fill()})}),emissive:5913088,emissiveIntensity:.4}),phoenix:()=>he({roughness:.4,emissive:16777215,emissiveIntensity:.7,map:Ke("phx",(n,e,t)=>{n.fillStyle="#a81a00",n.fillRect(0,0,e,t)}),emissiveMap:Ke("phxGlow",(n,e,t)=>{n.fillStyle="#3a0500",n.fillRect(0,0,e,t);for(let i=0;i<80;i++){const s=be()*e,r=be()*t,a=n.createLinearGradient(s,r,s+30,r-30);a.addColorStop(0,"#ff3a1a"),a.addColorStop(1,"#ffd23a"),n.fillStyle=a,n.beginPath(),n.ellipse(s,r,26,9,-.8,0,7),n.fill()}})}),streak:()=>he({roughness:.4,map:Ke("streak",(n,e,t)=>{n.fillStyle="#22a85a",n.fillRect(0,0,e,t),n.fillStyle="#fff",n.font="bold 70px sans-serif",n.textAlign="center";for(let i=0;i<4;i++)n.fillText("7",64+i*128,t/2+25)})}),starball:()=>he({roughness:.3,emissive:5917184,emissiveIntensity:.6,map:Ke("starb",(n,e,t)=>{n.fillStyle="#ffd23a",n.fillRect(0,0,e,t),n.fillStyle="#fff6c0";for(let i=0;i<26;i++)Yr(n,be()*e,be()*t,16,7)})}),comet:()=>he({roughness:.2,emissive:16777215,emissiveIntensity:.8,map:Ke("cometB",(n,e,t)=>{n.fillStyle="#123a6a",n.fillRect(0,0,e,t)}),emissiveMap:Ke("cometG",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#000"),i.addColorStop(.5,"#8ad8ff"),i.addColorStop(1,"#000"),n.fillStyle=i,n.fillRect(0,t*.3,e,t*.4)})})},ar=(n,e,t=!0)=>Ke(n,(i,s,r)=>{const a=e.length*2;for(let o=0;o<a;o++)i.fillStyle=e[o%e.length],t?i.fillRect(o*s/a,0,s/a+1,r):i.fillRect(0,o*r/a,s,r/a+1)}),cs=(n,e,t,i=14,s=40)=>Ke(n,(r,a,o)=>{r.fillStyle=e,r.fillRect(0,0,a,o),r.fillStyle=t;for(let l=0;l<s;l++)r.beginPath(),r.arc(l*97%a,(l*53+l%3*30)%o,i,0,7),r.fill()}),$t=(n,e,t)=>({map:Ke(n+"B",(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r)}),emissiveMap:Ke(n+"G",(i,s,r)=>{i.fillStyle="#000",i.fillRect(0,0,s,r),t(i,s,r)})});Object.assign(xo,{cricket:()=>he({roughness:.5,map:Ke("cricket",(n,e,t)=>{n.fillStyle="#b8141e",n.fillRect(0,0,e,t),n.strokeStyle="#fff",n.lineWidth=4,n.setLineDash([8,6]);for(const i of[t/2-8,t/2+8])n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke()})}),beachball:()=>he({roughness:.35,map:ar("beach",["#ff4a4a","#ffffff","#3fb7ff","#ffe14a","#4ade80","#ffffff"])}),smiley:()=>he({roughness:.4,map:Ke("smiley",(n,e,t)=>{n.fillStyle="#ffd23a",n.fillRect(0,0,e,t),n.fillStyle="#2a1a0a";for(const i of[e*.25,e*.75])n.beginPath(),n.ellipse(i-22,t*.42,9,15,0,0,7),n.fill(),n.beginPath(),n.ellipse(i+22,t*.42,9,15,0,0,7),n.fill(),n.lineWidth=8,n.strokeStyle="#2a1a0a",n.beginPath(),n.arc(i,t*.5,40,.3,Math.PI-.3),n.stroke()})}),volley:()=>he({roughness:.5,map:ar("volley",["#ffffff","#3a8aff","#ffd23a"],!1)}),eightball:()=>he({roughness:.08,metalness:.1,map:Ke("eight",(n,e,t)=>{n.fillStyle="#111",n.fillRect(0,0,e,t),n.fillStyle="#fff",n.beginPath(),n.arc(e/2,t/2,34,0,7),n.fill(),n.fillStyle="#111",n.font="bold 44px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("8",e/2,t/2+2)})}),polka:()=>he({roughness:.4,map:cs("polka","#ff5a8a","#ffffff",12,60)}),ladybug:()=>he({roughness:.3,map:Ke("lady",(n,e,t)=>{n.fillStyle="#e8141e",n.fillRect(0,0,e,t),n.fillStyle="#111",n.fillRect(e/2-4,0,8,t);for(let i=0;i<14;i++)n.beginPath(),n.arc(i*83%e,i*41%t,16,0,7),n.fill()})}),cookie:()=>he({roughness:.9,map:cs("cookie","#d8a05a","#4a2a12",10,50)}),checker:()=>he({roughness:.4,map:Ke("checker",(n,e,t)=>{for(let i=0;i<8;i++)for(let s=0;s<16;s++)n.fillStyle=(s+i)%2?"#111":"#fff",n.fillRect(s*e/16,i*t/8,e/16+1,t/8+1)})}),jelly:()=>he({color:7012234,roughness:.05,transparent:!0,opacity:.7,emissive:1739322,emissiveIntensity:.4}),marble:()=>he({roughness:.03,metalness:.1,transparent:!0,opacity:.85,map:Ke("marble",(n,e,t)=>{n.fillStyle="#dff6ff",n.fillRect(0,0,e,t),n.strokeStyle="#2a8aff",n.lineWidth=14,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t/2+Math.sin(i*.03)*60);n.stroke(),n.strokeStyle="#ff4a8a",n.lineWidth=8,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t/2+Math.cos(i*.025)*50);n.stroke()})}),copper:()=>he({color:14189130,metalness:.9,roughness:.25}),sunball:()=>he({roughness:.5,emissive:16777215,emissiveIntensity:.8,...$t("sun","#c86a00",(n,e,t)=>{const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#ffe14a"),i.addColorStop(.5,"#ff9a1a"),i.addColorStop(1,"#ffe14a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,200,.5)";for(let s=0;s<40;s++)n.beginPath(),n.arc(be()*e,be()*t,6+be()*14,0,7),n.fill()})}),plasma:()=>he({roughness:.2,emissive:16777215,emissiveIntensity:1,...$t("plasma","#1a0a2a",(n,e,t)=>{for(let i=0;i<30;i++){n.strokeStyle=`hsl(${280+be()*80},100%,65%)`,n.lineWidth=3,n.beginPath();let s=be()*e,r=be()*t;n.moveTo(s,r);for(let a=0;a<6;a++)s+=(be()-.5)*80,r+=(be()-.5)*60,n.lineTo(s,r);n.stroke()}})}),dragonscale:()=>he({roughness:.3,metalness:.5,emissive:16777215,emissiveIntensity:.5,...$t("dragon","#0a4a2a",(n,e,t)=>{for(let i=0;i<t+20;i+=20)for(let s=0;s<e+20;s+=24)n.strokeStyle="#3aff8a",n.lineWidth=2.5,n.beginPath(),n.arc(s+i/20%2*12,i,12,0,Math.PI),n.stroke()})}),aurora:()=>he({roughness:.15,emissive:16777215,emissiveIntensity:.9,...$t("aurora","#06121a",(n,e,t)=>{["#3affb0","#5ad1ff","#b07aff"].forEach((i,s)=>{n.strokeStyle=i,n.lineWidth=18,n.globalAlpha=.7,n.beginPath();for(let r=0;r<=e;r+=8)n.lineTo(r,t*(.3+s*.2)+Math.sin(r*.02+s)*30);n.stroke()}),n.globalAlpha=1})}),royal:()=>he({roughness:.2,metalness:.6,emissive:16777215,emissiveIntensity:.5,...$t("royal","#3a0a5a",(n,e,t)=>{n.strokeStyle="#ffd23a",n.lineWidth=3;for(let i=0;i<e;i+=32)for(let s=0;s<t;s+=32)n.beginPath(),n.moveTo(i+16,s+4),n.lineTo(i+28,s+16),n.lineTo(i+16,s+28),n.lineTo(i+4,s+16),n.closePath(),n.stroke()})}),kingdiamond:()=>he({color:15269119,roughness:.02,metalness:1,flatShading:!0,emissive:5951999,emissiveIntensity:.45}),blackhole:()=>he({roughness:.1,emissive:16777215,emissiveIntensity:1,...$t("bh","#000000",(n,e,t)=>{for(let i=0;i<6;i++)n.strokeStyle=`rgba(${150+i*15},${80+i*10},255,${.9-i*.12})`,n.lineWidth=10-i,n.beginPath(),n.ellipse(e/2,t/2,60+i*30,14+i*8,.2,0,7),n.stroke()})}),phoenixfire:()=>he({roughness:.4,emissive:16777215,emissiveIntensity:1.1,...$t("pfire","#5a0a00",(n,e,t)=>{for(let i=0;i<70;i++){const s=be()*e,r=be()*t,a=n.createLinearGradient(s,r+20,s,r-30);a.addColorStop(0,"#ff2a00"),a.addColorStop(1,"#ffe14a"),n.fillStyle=a,n.beginPath(),n.moveTo(s-10,r+20),n.quadraticCurveTo(s,r-40,s+10,r+20),n.fill()}})}),thunder:()=>he({roughness:.2,metalness:.4,emissive:16777215,emissiveIntensity:1,...$t("thunder","#0a1a3a",(n,e,t)=>{n.strokeStyle="#bff4ff",n.lineWidth=4,n.shadowColor="#7ad8ff",n.shadowBlur=10;for(let i=0;i<14;i++){let s=be()*e,r=0;for(n.beginPath(),n.moveTo(s,r);r<t;)s+=(be()-.5)*40,r+=20,n.lineTo(s,r);n.stroke()}})}),goldcrown:()=>he({color:16765498,metalness:1,roughness:.12,emissive:6965760,emissiveIntensity:.5,map:Ke("gcrown",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#d4142a";for(let i=0;i<8;i++)n.beginPath(),n.arc(i*e/8+32,t/2,10,0,7),n.fill();n.fillStyle="#2a8aff";for(let i=0;i<8;i++)n.beginPath(),n.arc(i*e/8,t/2-50,7,0,7),n.fill(),n.beginPath(),n.arc(i*e/8,t/2+50,7,0,7),n.fill()})}),nebula:()=>he({roughness:.25,emissive:16777215,emissiveIntensity:.9,...$t("nebula","#0a0420",(n,e,t)=>{["#ff7ad8","#7a5aff","#3ad1ff"].forEach(i=>{for(let s=0;s<14;s++){const r=n.createRadialGradient(0,0,0,0,0,50);r.addColorStop(0,i),r.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.translate(be()*e,be()*t),n.fillStyle=r,n.fillRect(-50,-50,100,100),n.restore()}}),n.fillStyle="#fff";for(let i=0;i<120;i++)n.fillRect(be()*e,be()*t,1.5,1.5)})}),rainbowstar:()=>he({roughness:.2,emissive:16777215,emissiveIntensity:.8,...$t("rstar","#222",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);["#ff4f4f","#ffb52e","#ffe14a","#5ad65a","#3fb7ff","#b05aff","#ff4f4f"].forEach((s,r)=>i.addColorStop(r/6,s)),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#fff";for(let s=0;s<24;s++)Yr(n,be()*e,be()*t,12,5)})}),treasure:()=>he({color:16765498,metalness:.9,roughness:.25,map:cs("treasure","#ffffff","#ffb52e",8,70)}),veteran:()=>he({roughness:.4,map:ar("veteran",["#1a3a8a","#ffd23a","#1a3a8a","#ffffff"],!1)}),combo:()=>he({roughness:.3,emissive:16777215,emissiveIntensity:.7,...$t("combo","#3a0a00",(n,e,t)=>{n.fillStyle="#ff8a1a",n.font="bold 46px sans-serif",n.textAlign="center";for(let i=0;i<4;i++)n.fillText("×3",64+i*128,t/2+16)})})});const Zd=(n,e,t=!1)=>Ke(n,(i,s,r)=>{const a=t?i.createLinearGradient(0,0,0,r):i.createLinearGradient(0,0,s,0);e.forEach((o,l)=>a.addColorStop(l/(e.length-1),o)),i.fillStyle=a,i.fillRect(0,0,s,r)}),Jd=(n,e,t,i=60,s=8)=>$t(n,e,(r,a,o)=>{for(let l=0;l<i;l++)r.fillStyle=t[l%t.length],r.beginPath(),r.arc(be()*a,be()*o,s*(.5+be()),0,7),r.fill()});Object.assign(xo,{mint:()=>he({roughness:.35,map:ar("mint",["#bff5df","#ffffff","#6ad8b0"])}),grape:()=>he({roughness:.3,map:cs("grape","#6a2a9a","#9a5ad8",22,70)}),orange:()=>he({roughness:.7,map:cs("orangeb","#ff9a1a","#ffb54a",4,300)}),strawberry:()=>he({roughness:.5,map:cs("straw","#e8142a","#ffe14a",5,120)}),peach:()=>he({roughness:.6,map:Zd("peach",["#ffb58a","#ff7a6a","#ffb58a"],!0)}),sky:()=>he({roughness:.4,map:Ke("skyb",(n,e,t)=>{n.fillStyle="#6ac8ff",n.fillRect(0,0,e,t),n.fillStyle="#fff";for(let i=0;i<14;i++){const s=be()*e,r=be()*t;for(let a=0;a<4;a++)n.beginPath(),n.arc(s+a*14,r+a%2*6,14,0,7),n.fill()}})}),leaf:()=>he({roughness:.6,map:Ke("leafb",(n,e,t)=>{n.fillStyle="#2e8b3a",n.fillRect(0,0,e,t),n.strokeStyle="#9be37f",n.lineWidth=3;for(let i=0;i<20;i++){const s=be()*e,r=be()*t;n.beginPath(),n.ellipse(s,r,22,9,be()*3,0,7),n.stroke()}})}),coral:()=>he({roughness:.5,map:ar("coral",["#ff7a6a","#ffd0b5","#ff9a8a"],!1)}),sand:()=>he({roughness:.95,map:cs("sandb","#e8c88a","#c8a05a",3,400)}),steel:()=>he({color:12109012,metalness:1,roughness:.18}),rose:()=>he({color:16747184,metalness:.7,roughness:.25}),tiger:()=>he({roughness:.6,map:Ke("tiger",(n,e,t)=>{n.fillStyle="#ff9a1a",n.fillRect(0,0,e,t),n.fillStyle="#1a1206";for(let i=0;i<18;i++){const s=i*e/18;n.beginPath(),n.moveTo(s,0),n.quadraticCurveTo(s+16,t/2,s+4,t),n.lineTo(s+12,t),n.quadraticCurveTo(s+22,t/2,s+10,0),n.fill()}})}),panda:()=>he({roughness:.6,map:Ke("pandab",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#111",[[e*.35,t*.45],[e*.65,t*.45]].forEach(([i,s])=>{n.beginPath(),n.ellipse(i,s,28,36,0,0,7),n.fill()}),n.fillRect(0,0,e,26)})}),emerald:()=>he({color:1759354,roughness:.05,metalness:.6,flatShading:!0}),ruby:()=>he({color:15209514,roughness:.05,metalness:.6,flatShading:!0}),sapphire:()=>he({color:2775807,roughness:.05,metalness:.6,flatShading:!0,emissive:662122,emissiveIntensity:.4}),lavaking:()=>he({roughness:.5,emissive:16777215,emissiveIntensity:1.1,...$t("lavaking","#1a0400",(n,e,t)=>{n.strokeStyle="#ff5a00",n.lineWidth=6;for(let i=0;i<24;i++){let s=be()*e,r=be()*t;n.beginPath(),n.moveTo(s,r);for(let a=0;a<5;a++)s+=(be()-.5)*60,r+=(be()-.5)*50,n.lineTo(s,r);n.stroke()}})}),frostqueen:()=>he({roughness:.05,metalness:.3,emissive:16777215,emissiveIntensity:.9,...$t("frostq","#0a2a4a",(n,e,t)=>{n.fillStyle="#bff4ff";for(let i=0;i<30;i++)Yr(n,be()*e,be()*t,10,3)})}),candyking:()=>he({roughness:.2,emissive:16777215,emissiveIntensity:.6,...$t("candyk","#ff9ad5",(n,e,t)=>{const i=["#ff3a8a","#ffffff","#3ad1ff"];for(let s=0;s<24;s++)n.fillStyle=i[s%3],n.fillRect(s*e/24,0,e/48,t)})}),oceanlord:()=>he({roughness:.1,emissive:16777215,emissiveIntensity:.8,...$t("oceanl","#022a4a",(n,e,t)=>{["#3ad1ff","#5affc8"].forEach((i,s)=>{n.strokeStyle=i,n.lineWidth=8;for(let r=0;r<4;r++){n.beginPath();for(let a=0;a<=e;a+=8)n.lineTo(a,t*(.2+r*.2)+Math.sin(a*.04+s+r)*14);n.stroke()}})})}),starlord:()=>he({roughness:.15,emissive:16777215,emissiveIntensity:1,...Jd("starlord","#050510",["#ffffff","#ffe14a","#7ad8ff"],140,4)}),cosmic:()=>he({roughness:.1,emissive:16777215,emissiveIntensity:1.2,...$t("cosmic","#02000a",(n,e,t)=>{for(let i=0;i<5;i++){const s=n.createRadialGradient(be()*e,be()*t,0,e/2,t/2,e/2);s.addColorStop(0,`hsl(${be()*360},100%,60%)`),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}n.fillStyle="#fff";for(let i=0;i<40;i++)Yr(n,be()*e,be()*t,6,2)})}),infinity:()=>he({roughness:.1,metalness:.5,emissive:16777215,emissiveIntensity:1,...$t("infinity","#1a1a1a",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);["#ff4f4f","#ffe14a","#5ad65a","#3fb7ff","#b05aff"].forEach((s,r)=>i.addColorStop(r/4,s)),n.strokeStyle=i,n.lineWidth=14;for(let s=0;s<3;s++){n.beginPath();for(let r=0;r<=e;r+=6)n.lineTo(r,t/2+Math.sin(r*.05+s*2)*(40+s*20));n.stroke()}})}),godball:()=>he({color:16777215,metalness:1,roughness:.05,emissive:16765498,emissiveIntensity:.9,...$t("godball","#ffd23a",(n,e,t)=>{n.fillStyle="#fff6b0";for(let i=0;i<16;i++)Yr(n,i*e/16+16,t/2+Math.sin(i)*60,16,7)})}),legend150:()=>he({color:16765498,metalness:1,roughness:.1,emissive:16747034,emissiveIntensity:.6,map:ar("l150",["#ffd23a","#ffffff","#ff8a1a"],!1)}),halfway:()=>he({roughness:.3,map:Zd("halfway",["#3fb7ff","#b05aff","#ff4fd8"])}),allstar:()=>he({roughness:.2,emissive:16777215,emissiveIntensity:.7,...Jd("allstar","#2a1a00",["#ffe14a"],50,9)})});function No(n){return(xo[n]||xo.classic)()}const hh=n=>n==="classic"||n==="ocean",wy=[{id:"coins",targets:[100,200,350],reward:[180,300,450]},{id:"levels",targets:[2,3,5],reward:[180,300,450]},{id:"jumps",targets:[30,60,100],reward:[150,240,360]},{id:"power",targets:[3,5,8],reward:[180,270,390]},{id:"nodeath",targets:[1,2,3],reward:[240,390,540]},{id:"endless",targets:[400,800,1500],reward:[210,330,480]},{id:"stars3",targets:[1,2,3],reward:[240,360,510]},{id:"combo",targets:[10,20,30],reward:[210,330,480]},{id:"chest",targets:[1,2,3],reward:[240,390,600]},{id:"boss",targets:[1,1,2],reward:[360,360,750]}];function af(){const n=Tn();if(A.missions.date===n&&A.missions.list.length>=5)return;let e=Ku(n);const t=()=>(e=e*1103515245+12345>>>0)/4294967296,i=[...wy],s=[];for(;s.length<5;){const r=i.splice(Math.floor(t()*i.length),1)[0],a=Math.floor(t()*3);s.push({id:r.id,target:r.targets[a],reward:r.reward[a],progress:0,claimed:!1})}A.missions={date:n,list:s},at()}function Vn(n,e=1){af();for(const t of A.missions.list)t.claimed||t.id!==n||(t.progress=n==="endless"||n==="combo"?Math.max(t.progress,e):Math.min(t.target,t.progress+e))}const rn=(n,e,t,i,s)=>i.map((r,a)=>({id:`${n}${a}`,key:e,n:r,stat:t,reward:s[a]*2})),ln=()=>A.stats,ph=[...rn("coins","a_coins",()=>ln().coins,[500,2500,1e4,25e3,6e4,15e4],[100,250,500,900,1500,3e3]),...rn("levels","a_levels",()=>ln().levels,[10,30,60,100,150],[100,250,500,900,2e3]),...rn("stars","a_stars",()=>ln().threeStars,[10,30,60,100,150],[150,300,600,1e3,2500]),...rn("boss","a_bosses",()=>ln().bosses,[1,5,10,18,25],[150,400,800,1500,3e3]),...rn("endless","a_endless",()=>ln().endlessBest,[500,1500,3e3,6e3,1e4],[100,300,600,1200,2500]),...rn("jumps","a_jumps",()=>ln().jumps,[300,1500,5e3,15e3],[100,300,700,1500]),...rn("worlds","a_worlds",()=>A.worlds.length,[4,8,14,20,25],[200,500,1e3,2e3,5e3]),...rn("balls","a_balls",()=>A.owned.ball.length,[5,15,30,45,60],[100,300,700,1500,4e3]),...rn("trails","a_trails",()=>A.owned.trail.length,[3,10,25],[100,400,1500]),...rn("pets","a_pets",()=>A.owned.pet.length,[1,5,12],[150,500,2e3]),...rn("streak","a_streak",()=>A.daily.best,[3,7,14,30],[100,250,600,1500]),...rn("perfect","a_nodeath",()=>ln().nodeath,[5,20,50,100],[150,400,900,2e3]),...rn("chests","a_chests",()=>ln().chests||0,[1,10,40,100],[100,300,800,2e3]),...rn("combo","a_combo",()=>ln().bestCombo||0,[10,25,50],[100,300,800]),...rn("plevel","a_plevel",()=>A.profile.level,[5,10,20,35,50],[200,400,800,1500,3e3]),...rn("power","a_power",()=>ln().powerups,[25,100,300],[100,300,800])],vo=n=>100+40*n;function Ey(n){const e=A.profile,t=[];for(e.xp+=n;e.xp>=vo(e.level);)e.xp-=vo(e.level),e.level++,t.push(e.level),A.coins+=60*e.level;return t.length&&(Io(),at()),t}const Rc=[{id:"rookie",key:"ti_rookie",ok:()=>!0},{id:"roller",key:"ti_roller",ok:()=>ln().levels>=10},{id:"coinking",key:"ti_coinking",ok:()=>ln().coins>=5e3},{id:"jumper",key:"ti_jumper",ok:()=>ln().jumps>=1500},{id:"hunter",key:"ti_hunter",ok:()=>ln().bosses>=5},{id:"runner",key:"ti_runner",ok:()=>ln().endlessBest>=2e3},{id:"explorer",key:"ti_explorer",ok:()=>A.worlds.length>=10},{id:"collector",key:"ti_collector",ok:()=>A.owned.ball.length>=20},{id:"treasure",key:"ti_treasure",ok:()=>(ln().chests||0)>=20},{id:"legend",key:"ti_legend",ok:()=>A.profile.level>=40}],Rl=[{id:"none",lvl:1,css:"rgba(255,255,255,.35)"},{id:"silver",lvl:5,css:"linear-gradient(135deg,#f4f4f4,#9aa4b0,#f4f4f4)"},{id:"gold",lvl:10,css:"linear-gradient(135deg,#fff3b0,#ffb52e,#c87a00)"},{id:"fire",lvl:20,css:"linear-gradient(135deg,#ffe14a,#ff5a1a,#a81a00)"},{id:"ocean",lvl:25,css:"linear-gradient(135deg,#bff4ff,#3fb7ff,#1a4aa8)"},{id:"rainbow",lvl:30,css:"conic-gradient(#ff4f4f,#ffe14a,#5ad65a,#3fb7ff,#b05aff,#ff4f4f)"},{id:"galaxy",lvl:40,css:"conic-gradient(#1a0b3a,#b07aff,#3fb7ff,#ff7ad8,#1a0b3a)"}];function Ty(){af();let n=A.missions.list.filter(e=>!e.claimed&&e.progress>=e.target).length;return n+=ph.filter(e=>!A.achievements[e.id]&&e.stat()>=e.n).length,n}const mh=()=>{const n=new Date;return n.setDate(n.getDate()-1),Tn(n)},ki=()=>A.daily.last!==Tn();function Ay(){return((A.daily.last===mh()?A.daily.streak+1:A.daily.last===Tn()?A.daily.streak:1)-1)%7+1}function Ry(){if(!ki())return null;const n=A.daily.last===mh()?A.daily.streak+1:1,e=(n-1)%7+1,t=Ec[e-1];A.daily={last:Tn(),streak:n,best:Math.max(A.daily.best||0,n)},A.coins+=t;let i=null;return e===7&&(i=of(!0)),Io(),at(),{coins:t,day:e,box:i}}const ps=()=>A.spin.last!==Tn();function Cy(){const n=Vi.reduce((i,s)=>i+s.w,0);let e=Math.random()*n,t=0;for(let i=0;i<Vi.length;i++)if(e-=Vi[i].w,e<=0){t=i;break}return t}function Py(n){if(n.type==="coins")A.coins+=n.n;else if(n.type==="ticket")A.items.tickets+=n.n;else if(n.type==="shield")A.items.startShield+=n.n;else if(n.type==="box")return of(!0);return at(),null}function of(n=!1){const e=[...pi.filter(i=>!i.rare&&i.price&&i.price<=1500&&!A.owned.ball.includes(i.id)).map(i=>({cat:"ball",item:i})),...Ci.filter(i=>i.price&&!A.owned.trail.includes(i.id)).map(i=>({cat:"trail",item:i})),...ua.filter(i=>!A.owned.style.includes(i.id)).map(i=>({cat:"style",item:i})),...ha.filter(i=>i.price<=1300&&!A.owned.pet.includes(i.id)).map(i=>({cat:"pet",item:i}))];if(!e.length)return A.coins+=300,at(),{cat:"coins",n:300};const t=e[Math.floor(Math.random()*e.length)];return A.owned[t.cat].push(t.item.id),at(),t}function Ly(){const n=[...pi.filter(t=>!t.rare&&t.price>=200&&!A.owned.ball.includes(t.id)).map(t=>({cat:"ball",item:t})),...Ci.filter(t=>t.price>=200&&!A.owned.trail.includes(t.id)).map(t=>({cat:"trail",item:t}))];if(!n.length)return null;const e=n[Ku()%n.length];return{...e,price:Math.round(e.item.price*.7/10)*10}}const fi=n=>A.worlds.includes(n)||Xt.find(e=>e.id===n)?.price===0,so=()=>A.owned.ball.includes(si.ball)&&A.owned.trail.includes(si.trail)&&A.owned.pet.includes(si.pet);function Dy(){if(so()||A.coins<Dn.legendPack)return!1;A.coins-=Dn.legendPack;for(const[n,e]of[["ball",si.ball],["trail",si.trail],["pet",si.pet]])A.owned[n].includes(e)||A.owned[n].push(e);return Object.assign(A.equip,{ball:si.ball,trail:si.trail,pet:si.pet}),at(),!0}function Iy(){return[...pi.filter(e=>!e.rare&&e.price&&!A.owned.ball.includes(e.id)),...Ci.filter(e=>e.price&&!A.owned.trail.includes(e.id))].some(e=>e.price<=A.coins&&!A.seen[e.id])}function Uy(){for(const n of[...pi,...Ci])n.price<=A.coins&&(A.seen[n.id]=!0);at()}const Qd={en:{play:"PLAY",levels:"LEVELS",shop:"SHOP",settings:"SETTINGS",endless:"ENDLESS",missions:"MISSIONS",back:"◀ BACK",offline:"3D OFFLINE GAME",paused:"PAUSED",resume:"RESUME",restart:"RESTART LEVEL",mainMenu:"MAIN MENU",levelComplete:"LEVEL COMPLETE!",bossDefeated:"BOSS DEFEATED!",nextLevel:"NEXT LEVEL",playAgain:"PLAY AGAIN",share:"📤 SHARE",outOfLives:"OUT OF LIVES",tryAgain:"TRY AGAIN",dontGiveUp:"Don't give up!",keepCoins:"You keep {n} coins.",continueTicket:"🎟️ CONTINUE ({n} left)",continueCoins:"CONTINUE · {n}",skipLevel:"⏭️ SKIP LEVEL ({n})",level:"LEVEL {n}",bossLevel:"👑 BOSS LEVEL",lv:"LV",checkpoint:"🚩 CHECKPOINT",livesLeft:"{n} LIVES LEFT",lastLife:"LAST LIFE!",shieldSaved:"🛡️ SHIELD SAVED YOU!",newRecord:"🏅 NEW RECORD!",time:"Time {t}s",best:"Best {t}s",coinsGained:"+{n} coins ({c}/{t} collected)",allDone:"World complete! +{n} coins",tapStart:"Tap to start",tutSteer:"<b>Drag left / right</b> to steer",tutJump:"<b>Tap</b> to jump",p_speed:"⚡ SPEED",p_shield:"🛡️ SHIELD",p_magnet:"🧲 MAGNET",p_double:"🪽 DOUBLE JUMP",p_slow:"🐢 SLOW-MO",p_ghost:"👻 GHOST",p_x2:"✖️2 COINS",world:"WORLD",locked:"LOCKED",buyWorld:"Unlock {w}",boss:"BOSS",orFinish:"Finish level {w} to open it free, or unlock now:",worldOpened:"New world opened!",needNet:"📶 Turn on the internet to use this",offlineNote:"📶 Offline: you can play, but the shop needs internet",adDouble:"▶ ×2 COINS (video)",adContinue:"▶ CONTINUE (video)",adCoins:"📺 Free coins",adCoinsSub:"Watch a video · {n} left today",adGift:"📺 Double today's gift",adGiftSub:"Watch a video for +{n}",adSpin:"▶ EXTRA SPIN (video)",adWatch:"▶ WATCH",adNotReady:"Video not ready, try again soon",adThanks:"Thanks for watching!",t_balls:"BALLS",t_worlds:"WORLDS",t_trails:"TRAILS",t_style:"STYLE",t_upgrades:"UPGRADES",t_special:"SPECIAL",equip:"EQUIP",equipped:"EQUIPPED",remove:"REMOVE",owned:"OWNED",max:"MAX",rare:"RARE",offer:"🔥 TODAY'S OFFER",offerEnds:"ends in {t}",new:"NEW",notEnough:"Not enough coins",bought:"Unlocked!",eyes:"Eyes",hats:"Hats",face:"Face",pets:"Pets",u_shield:"🛡️ Shield time",u_magnet:"🧲 Magnet power",u_speed:"⚡ Speed boost time",u_lives:"❤️ Extra life",u_coinValue:"🪙 Coin value",dailyGift:"🎁 DAILY GIFT",claim:"CLAIM",claimed:"CLAIMED",dayN:"Day {n}",comeBack:"Come back tomorrow!",spin:"🎡 LUCKY SPIN",spinFree:"FREE SPIN",spinCost:"SPIN · {n}",mystery:"📦 MYSTERY BOX",tickets:"🎟️ Continue tickets ×3",startShield:"🛡️ Start shield ×3",skipTicket:"⏭️ Level skip",youHave:"You have {n}",youWon:"YOU WON!",ok:"OK",reward:"REWARD",rareHow:"How to get: {h}",rare_boss1:"Beat any boss",rare_boss5:"Beat 5 bosses",rare_streak7:"7-day gift streak",rare_star:"3 stars on 30 levels",rare_endless:"Endless 2000 m",endlessTitle:"ENDLESS RUN",bestDist:"Best: {n} m",chooseWorld:"Choose a world",start:"START",distance:"{n} m",newBest:"🏅 NEW BEST!",runOver:"RUN OVER",t_daily:"DAILY",t_achieve:"ACHIEVEMENTS",resetIn:"New missions in {t}",m_coins:"Collect {n} coins",m_levels:"Complete {n} levels",m_jumps:"Jump {n} times",m_power:"Pick up {n} power-ups",m_nodeath:"Finish {n} levels without losing a life",m_endless:"Run {n} m in Endless",m_stars3:"Get 3 stars {n} times",a_coins:"Collect {n} coins in total",a_levels:"Complete {n} levels",a_stars:"Get 3 stars on {n} levels",a_bosses:"Defeat {n} bosses",a_endless:"Run {n} m in Endless",a_jumps:"Jump {n} times",a_worlds:"Own {n} worlds",a_balls:"Own {n} balls",a_streak:"Daily gift streak of {n}",a_nodeath:"{n} perfect levels (no life lost)",s_sound:"SOUND",s_controls:"CONTROLS",s_graphics:"GRAPHICS",s_language:"LANGUAGE",s_more:"MORE ▾",s_less:"LESS ▴",music:"🎵 Music",sfx:"🔊 Sound effects",musicVol:"Music volume",sfxVol:"Effects volume",vibe:"📳 Vibration",vibeStrength:"Vibration strength",controls:"🎮 Controls",sens:"Drag sensitivity",jumpBy:"Jump with",difficultyLbl:"🎯 Difficulty",quality:"✨ Graphics",fps:"Frame rate",camera:"🎥 Camera",language:"🌐 Language",shadows:"Shadows",trailFx:"Ball trail",particles:"Sparkles & particles",shake:"Screen shake",showFps:"Show FPS",battery:"🔋 Battery saver",bigText:"Bigger text",stats:"📊 STATISTICS",st_time:"Play time",st_coins:"Coins collected",st_jumps:"Jumps",st_falls:"Falls",st_levels:"Levels completed",st_bosses:"Bosses defeated",st_endless:"Best endless run",howTo:"❓ How to play",tutorialAgain:"🔁 Show tutorial again",rate:"⭐ Rate the game",shareGame:"📤 Share with friends",contact:"✉️ Report a problem",privacy:"🔒 Privacy policy",resetProgress:"⚠️ Reset progress",resetConfirm:"Tap again to ERASE everything",resetDone:"Progress reset",credits:"Made by Ariful Islam · v{v}",on:"ON",off:"OFF",drag:"DRAG",joystick:"JOYSTICK",tap:"TAP",swipe:"SWIPE",button:"BUTTON",easy:"EASY",normal:"NORMAL",hard:"HARD",low:"LOW",medium:"MEDIUM",high:"HIGH",auto:"AUTO",near:"NEAR",far:"FAR",light:"LIGHT",strong:"STRONG",howToText:"<p>🟠 The ball rolls by itself. <b>Drag</b> left/right to steer, <b>tap</b> or swipe up to jump.</p><p>🪙 Collect coins and the 💎 gem at the end. More coins = more ⭐ stars.</p><p>🚩 Checkpoints save your place. You have ❤️ 3 lives.</p><p>⚡ Speed · 🛡️ Shield · 🧲 Magnet · 🪽 Double jump · 🐢 Slow-mo · 👻 Ghost · ✖️2 Coins · 🌟 Super star · 🎈 Fly · 🪙 Coin rain</p><p>🔥 Grab coins quickly for a COMBO. 🧰 Each level hides one treasure chest up high. 🚪 Roll through ×2 / ×3 / ×5 gates at the finish.</p><p>🟢 Jump pads launch you high. 🟡 Arrows give a speed boost.</p><p>⚠️ Watch out: bumpers, saws, spikes, sweepers, walls, crushers, cannons, hammers, boulders, lasers, crumbling tiles, wind and meteors (boss levels).</p><p>🛒 Spend coins on balls, worlds, trails, hats, pets and upgrades.</p>",tips:["Tip: a Shield blocks one hit, even a meteor!","Tip: tap with a second finger to jump while steering.","Tip: 3 stars need 80% of coins and no lives lost.","Tip: Lasers turn off and on, wait or jump over them.","Tip: Crumbling tiles fall soon after you touch them. Keep moving!","Tip: Upgrades make power-ups last longer.","Tip: The daily gift gets bigger every day in a row.","Tip: In space you can jump much higher.","Tip: Pets collect coins near them for you."],helpShield:"🛡️ A free shield to help you!",levelUp:"⭐ PROFILE LEVEL {n}!",combo:"🔥 COMBO ×{n}",chestFound:"🧰 TREASURE! +{n}",hintJump:"👆 TAP TO JUMP!",hintDodge:"↔️ DRAG TO DODGE!",hintPower:"⭐ GRAB THE POWER-UP!",p_star:"🌟 SUPER STAR",p_giant:"💪 GIANT",reverseZone:"🔄 REVERSE!",bossComing:"👹 THE BOSS IS COMING!",p_fly:"🎈 FLY",p_coinrain:"🪙 COIN RAIN",u_double:"🪽 Double jump time",u_combo:"🔥 Combo window",u_freeShield:"🛡️ Free shield every level",a_trails:"Own {n} trails",a_pets:"Own {n} pets",a_chests:"Find {n} treasure chests",a_combo:"Reach a {n} coin combo",a_plevel:"Reach profile level {n}",a_power:"Pick up {n} power-ups",m_combo:"Reach a {n} coin combo",m_chest:"Find {n} treasure chests",m_boss:"Defeat {n} boss",rare_chests:"Find 20 treasure chests",rare_level20:"Reach profile level 20",rare_combo:"Reach a 30 coin combo",rare_level75:"Finish level 75",rare_level150:"Finish level 150",rare_stars100:"3 stars on 100 levels",slow:"SLOW",fast:"FAST",ballSpeed:"⚡ Ball speed",backSlot:"Back",legendary:"LEGENDARY",legendPack:"🏆 LEGEND PACK",legendPackSub:"Aurora ball + Comet trail + Golden Dragon pet",gateBonus:"Bonus gate ×{n}!",bestComboTxt:"Best combo: {n}",profile:"PROFILE",yourName:"Your name",namePh:"Type your name",title:"Title",frame:"Frame",xp:"XP {a} / {b}",records:"🏅 RECORDS",collection:"🎒 COLLECTION",r_combo:"Best combo",r_endless:"Best endless run",r_streak:"Longest daily streak",r_chests:"Chests found",r_levels:"Levels completed",r_plays:"Favourite world",c_balls:"Balls",c_trails:"Trails",c_style:"Style items",c_pets:"Pets",c_worlds:"Worlds",shareProfile:"📤 SHARE PROFILE",locked:"LOCKED",unlockAt:"Level {n}",ti_rookie:"New Roller",ti_roller:"Island Roller",ti_coinking:"Coin King",ti_jumper:"Sky Jumper",ti_hunter:"Boss Hunter",ti_runner:"Endless Runner",ti_explorer:"World Explorer",ti_collector:"Collector",ti_treasure:"Treasure Hunter",ti_legend:"Legend",profileShare:"🟠 {name} · LV {lvl} · {title} — {lv} levels, {coins} coins, best run {run} m in Marblo: Island Roll!",loading:"Loading…",shareText:"I am playing Marblo: Island Roll! 🟠 Can you beat my score of {n}?"},bn:{play:"খেলুন",levels:"লেভেল",shop:"দোকান",settings:"সেটিংস",endless:"অসীম দৌড়",missions:"মিশন",back:"◀ ফিরে যান",offline:"৩ডি অফলাইন গেম",paused:"থামানো আছে",resume:"চালিয়ে যান",restart:"আবার শুরু",mainMenu:"মূল মেনু",levelComplete:"লেভেল শেষ!",bossDefeated:"বস হেরে গেছে!",nextLevel:"পরের লেভেল",playAgain:"আবার খেলুন",share:"📤 শেয়ার",outOfLives:"জীবন শেষ",tryAgain:"আবার চেষ্টা",dontGiveUp:"হাল ছাড়বেন না!",keepCoins:"{n}টা কয়েন আপনার থাকছে।",continueTicket:"🎟️ চালিয়ে যান ({n}টা আছে)",continueCoins:"চালিয়ে যান · {n}",skipLevel:"⏭️ লেভেল বাদ দিন ({n})",level:"লেভেল {n}",bossLevel:"👑 বস লেভেল",lv:"লেভেল",checkpoint:"🚩 চেকপয়েন্ট",livesLeft:"{n}টা জীবন বাকি",lastLife:"শেষ জীবন!",shieldSaved:"🛡️ শিল্ড বাঁচিয়ে দিল!",newRecord:"🏅 নতুন রেকর্ড!",time:"সময় {t} সে.",best:"সেরা {t} সে.",coinsGained:"+{n} কয়েন ({c}/{t} ধরেছেন)",allDone:"জগৎ শেষ! +{n} কয়েন",tapStart:"শুরু করতে ট্যাপ করুন",tutSteer:"<b>আঙুল ডানে-বামে টানুন</b> বল সরাতে",tutJump:"<b>ট্যাপ করুন</b> লাফ দিতে",p_speed:"⚡ গতি",p_shield:"🛡️ শিল্ড",p_magnet:"🧲 চুম্বক",p_double:"🪽 ডাবল লাফ",p_slow:"🐢 ধীর গতি",p_ghost:"👻 ভূত",p_x2:"✖️২ কয়েন",world:"জগৎ",locked:"বন্ধ",buyWorld:"{w} খুলুন",boss:"বস",orFinish:"লেভেল {w} শেষ করলে ফ্রিতে খুলবে, অথবা এখনই খুলুন:",worldOpened:"নতুন জগৎ খুলে গেছে!",needNet:"📶 এটা ব্যবহার করতে ইন্টারনেট চালু করুন",offlineNote:"📶 অফলাইন: খেলা যাবে, কিন্তু শপের জন্য ইন্টারনেট লাগবে",adDouble:"▶ কয়েন ×২ (ভিডিও)",adContinue:"▶ চালিয়ে যান (ভিডিও)",adCoins:"📺 ফ্রি কয়েন",adCoinsSub:"ভিডিও দেখুন · আজ আর {n}বার",adGift:"📺 আজকের উপহার দ্বিগুণ",adGiftSub:"ভিডিও দেখে +{n}",adSpin:"▶ বাড়তি স্পিন (ভিডিও)",adWatch:"▶ দেখুন",adNotReady:"ভিডিও এখনো তৈরি নয়, একটু পরে চেষ্টা করুন",adThanks:"দেখার জন্য ধন্যবাদ!",t_balls:"বল",t_worlds:"জগৎ",t_trails:"লেজ",t_style:"সাজ",t_upgrades:"আপগ্রেড",t_special:"বিশেষ",equip:"লাগান",equipped:"লাগানো",remove:"খুলুন",owned:"কেনা",max:"সর্বোচ্চ",rare:"দুর্লভ",offer:"🔥 আজকের অফার",offerEnds:"শেষ হবে {t}",new:"নতুন",notEnough:"যথেষ্ট কয়েন নেই",bought:"খুলে গেছে!",eyes:"চোখ",hats:"টুপি",face:"মুখ",pets:"পোষা প্রাণী",u_shield:"🛡️ শিল্ডের সময়",u_magnet:"🧲 চুম্বকের শক্তি",u_speed:"⚡ গতির সময়",u_lives:"❤️ বাড়তি জীবন",u_coinValue:"🪙 কয়েনের মান",dailyGift:"🎁 দৈনিক উপহার",claim:"নিন",claimed:"নেওয়া হয়েছে",dayN:"দিন {n}",comeBack:"কাল আবার আসুন!",spin:"🎡 লাকি স্পিন",spinFree:"ফ্রি স্পিন",spinCost:"স্পিন · {n}",mystery:"📦 রহস্য বাক্স",tickets:"🎟️ চালিয়ে যাওয়ার টিকিট ×৩",startShield:"🛡️ শুরুতে শিল্ড ×৩",skipTicket:"⏭️ লেভেল বাদের টিকিট",youHave:"আছে {n}টা",youWon:"আপনি জিতেছেন!",ok:"ঠিক আছে",reward:"পুরস্কার",rareHow:"কীভাবে পাবেন: {h}",rare_boss1:"যেকোনো বস হারান",rare_boss5:"৫টা বস হারান",rare_streak7:"টানা ৭ দিন উপহার নিন",rare_star:"৩০টা লেভেলে ৩ স্টার",rare_endless:"অসীম দৌড়ে ২০০০ মি.",endlessTitle:"অসীম দৌড়",bestDist:"সেরা: {n} মি.",chooseWorld:"একটা জগৎ বাছুন",start:"শুরু",distance:"{n} মি.",newBest:"🏅 নতুন সেরা!",runOver:"দৌড় শেষ",t_daily:"দৈনিক",t_achieve:"অর্জন",resetIn:"নতুন মিশন {t} পরে",m_coins:"{n}টা কয়েন ধরুন",m_levels:"{n}টা লেভেল শেষ করুন",m_jumps:"{n} বার লাফ দিন",m_power:"{n}টা পাওয়ার-আপ নিন",m_nodeath:"জীবন না হারিয়ে {n}টা লেভেল শেষ করুন",m_endless:"অসীম দৌড়ে {n} মি. যান",m_stars3:"{n} বার ৩ স্টার পান",a_coins:"মোট {n}টা কয়েন ধরুন",a_levels:"{n}টা লেভেল শেষ করুন",a_stars:"{n}টা লেভেলে ৩ স্টার",a_bosses:"{n}টা বস হারান",a_endless:"অসীম দৌড়ে {n} মি.",a_jumps:"{n} বার লাফ দিন",a_worlds:"{n}টা জগতের মালিক হন",a_balls:"{n}টা বলের মালিক হন",a_streak:"টানা {n} দিন উপহার",a_nodeath:"{n}টা নিখুঁত লেভেল",s_sound:"শব্দ",s_controls:"কন্ট্রোল",s_graphics:"গ্রাফিক্স",s_language:"ভাষা",s_more:"আরো ▾",s_less:"কম ▴",music:"🎵 মিউজিক",sfx:"🔊 সাউন্ড ইফেক্ট",musicVol:"মিউজিকের ভলিউম",sfxVol:"ইফেক্টের ভলিউম",vibe:"📳 ভাইব্রেশন",vibeStrength:"ভাইব্রেশনের জোর",controls:"🎮 কন্ট্রোল",sens:"টানার সংবেদনশীলতা",jumpBy:"লাফ দেবেন",difficultyLbl:"🎯 কঠিনতা",quality:"✨ গ্রাফিক্স",fps:"ফ্রেম রেট",camera:"🎥 ক্যামেরা",language:"🌐 ভাষা",shadows:"ছায়া",trailFx:"বলের লেজ",particles:"ঝিকমিক ও পার্টিকেল",shake:"স্ক্রিন কাঁপা",showFps:"FPS দেখান",battery:"🔋 ব্যাটারি সেভার",bigText:"বড় লেখা",stats:"📊 পরিসংখ্যান",st_time:"খেলার সময়",st_coins:"মোট কয়েন",st_jumps:"লাফ",st_falls:"পড়ে যাওয়া",st_levels:"শেষ করা লেভেল",st_bosses:"হারানো বস",st_endless:"সেরা অসীম দৌড়",howTo:"❓ কীভাবে খেলবেন",tutorialAgain:"🔁 টিউটোরিয়াল আবার দেখুন",rate:"⭐ রেটিং দিন",shareGame:"📤 বন্ধুদের সাথে শেয়ার",contact:"✉️ সমস্যা জানান",privacy:"🔒 প্রাইভেসি পলিসি",resetProgress:"⚠️ সব প্রগ্রেস মুছুন",resetConfirm:"সব মুছতে আবার ট্যাপ করুন",resetDone:"প্রগ্রেস মুছে ফেলা হয়েছে",credits:"বানিয়েছেন আরিফুল ইসলাম · v{v}",on:"চালু",off:"বন্ধ",drag:"টানা",joystick:"জয়স্টিক",tap:"ট্যাপ",swipe:"সোয়াইপ",button:"বাটন",easy:"সহজ",normal:"সাধারণ",hard:"কঠিন",low:"কম",medium:"মাঝারি",high:"বেশি",auto:"অটো",near:"কাছে",far:"দূরে",light:"হালকা",strong:"জোরে",howToText:"<p>🟠 বল নিজেই গড়ায়। আঙুল <b>ডানে-বামে টানুন</b>, লাফ দিতে <b>ট্যাপ</b> করুন বা উপরে সোয়াইপ করুন।</p><p>🪙 কয়েন আর শেষে 💎 রত্ন ধরুন। বেশি কয়েন = বেশি ⭐ স্টার।</p><p>🚩 চেকপয়েন্ট আপনার জায়গা সেভ করে। ❤️ ৩টা জীবন আছে।</p><p>⚡ গতি · 🛡️ শিল্ড · 🧲 চুম্বক · 🪽 ডাবল লাফ · 🐢 ধীর গতি · 👻 ভূত · ✖️২ কয়েন · 🌟 সুপার স্টার · 🎈 উড়ে যাওয়া · 🪙 কয়েন বৃষ্টি</p><p>🔥 দ্রুত পরপর কয়েন ধরলে কম্বো। 🧰 প্রতি লেভেলে উঁচুতে একটা গুপ্তধনের সিন্দুক লুকানো। 🚪 শেষে ×২ / ×৩ / ×৫ গেটের ভেতর দিয়ে যান।</p><p>🟢 জাম্প প্যাড অনেক উঁচুতে ছুড়ে দেয়। 🟡 তীর চিহ্নে গতি বাড়ে।</p><p>⚠️ সাবধান: বাম্পার, করাত, কাঁটা, ঘুরন্ত দণ্ড, দেয়াল, চাপা দেওয়া ব্লক, কামান, হাতুড়ি, পাথর, লেজার, ভাঙা টাইল, বাতাস আর উল্কা (বস লেভেলে)।</p><p>🛒 কয়েন দিয়ে বল, জগৎ, লেজ, টুপি, পোষা প্রাণী আর আপগ্রেড কিনুন।</p>",tips:["টিপস: শিল্ড একটা আঘাত আটকায়, উল্কাও!","টিপস: বল সরানোর সময় অন্য আঙুলে ট্যাপ করে লাফ দিন।","টিপস: ৩ স্টারের জন্য ৮০% কয়েন আর কোনো জীবন না হারানো লাগবে।","টিপস: লেজার জ্বলে-নেভে, অপেক্ষা করুন বা লাফিয়ে পার হন।","টিপস: ভাঙা টাইল ছোঁয়ার একটু পরেই পড়ে যায়, থামবেন না!","টিপস: আপগ্রেড করলে পাওয়ার-আপ বেশিক্ষণ থাকে।","টিপস: টানা প্রতিদিন উপহার নিলে উপহার বড় হয়।","টিপস: মহাকাশে অনেক উঁচুতে লাফানো যায়।","টিপস: পোষা প্রাণী আশেপাশের কয়েন এনে দেয়।"],helpShield:"🛡️ সাহায্যের জন্য একটা ফ্রি শিল্ড!",levelUp:"⭐ প্রোফাইল লেভেল {n}!",combo:"🔥 কম্বো ×{n}",chestFound:"🧰 গুপ্তধন! +{n}",hintJump:"👆 লাফ দিতে ট্যাপ করুন!",hintDodge:"↔️ টেনে সরে যান!",hintPower:"⭐ পাওয়ার-আপটা নিন!",p_star:"🌟 সুপার স্টার",p_giant:"💪 বিশাল বল",reverseZone:"🔄 উল্টো দিক!",bossComing:"👹 বস আসছে!",p_fly:"🎈 উড়ে যাওয়া",p_coinrain:"🪙 কয়েন বৃষ্টি",u_double:"🪽 ডাবল লাফের সময়",u_combo:"🔥 কম্বোর সময়",u_freeShield:"🛡️ প্রতি লেভেলে ফ্রি শিল্ড",a_trails:"{n}টা লেজের মালিক হন",a_pets:"{n}টা পোষা প্রাণীর মালিক হন",a_chests:"{n}টা গুপ্তধনের সিন্দুক খুঁজুন",a_combo:"{n} কয়েনের কম্বো করুন",a_plevel:"প্রোফাইল লেভেল {n}-এ পৌঁছান",a_power:"{n}টা পাওয়ার-আপ নিন",m_combo:"{n} কয়েনের কম্বো করুন",m_chest:"{n}টা গুপ্তধনের সিন্দুক খুঁজুন",m_boss:"{n}টা বস হারান",rare_chests:"২০টা গুপ্তধনের সিন্দুক খুঁজুন",rare_level20:"প্রোফাইল লেভেল ২০",rare_combo:"৩০ কয়েনের কম্বো",rare_level75:"লেভেল ৭৫ শেষ করুন",rare_level150:"লেভেল ১৫০ শেষ করুন",rare_stars100:"১০০টা লেভেলে ৩ স্টার",slow:"ধীর",fast:"দ্রুত",ballSpeed:"⚡ বলের গতি",backSlot:"পিঠে",legendary:"লেজেন্ডারি",legendPack:"🏆 লেজেন্ড প্যাক",legendPackSub:"অরোরা বল + ধূমকেতু লেজ + সোনালি ড্রাগন",gateBonus:"বোনাস গেট ×{n}!",bestComboTxt:"সেরা কম্বো: {n}",profile:"প্রোফাইল",yourName:"আপনার নাম",namePh:"নাম লিখুন",title:"উপাধি",frame:"ফ্রেম",xp:"XP {a} / {b}",records:"🏅 রেকর্ড",collection:"🎒 সংগ্রহ",r_combo:"সেরা কম্বো",r_endless:"সেরা অসীম দৌড়",r_streak:"সবচেয়ে লম্বা স্ট্রিক",r_chests:"পাওয়া সিন্দুক",r_levels:"শেষ করা লেভেল",r_plays:"প্রিয় জগৎ",c_balls:"বল",c_trails:"লেজ",c_style:"সাজ",c_pets:"পোষা প্রাণী",c_worlds:"জগৎ",shareProfile:"📤 প্রোফাইল শেয়ার",locked:"বন্ধ",unlockAt:"লেভেল {n}",ti_rookie:"নতুন খেলোয়াড়",ti_roller:"দ্বীপের গড়ানো",ti_coinking:"কয়েন রাজা",ti_jumper:"আকাশ লাফানো",ti_hunter:"বস শিকারি",ti_runner:"অসীম দৌড়বিদ",ti_explorer:"জগৎ ভ্রমণকারী",ti_collector:"সংগ্রাহক",ti_treasure:"গুপ্তধন শিকারি",ti_legend:"কিংবদন্তি",profileShare:"🟠 {name} · লেভেল {lvl} · {title} — Marblo: Island Roll-এ {lv}টা লেভেল, {coins} কয়েন, সেরা দৌড় {run} মি.!",loading:"লোড হচ্ছে…",shareText:"আমি Marblo: Island Roll খেলছি! 🟠 আমার {n} স্কোর ভাঙতে পারবেন?"}},lf=()=>A.settings.lang==="bn"?"bn":"en";function B(n,e={}){let t=Qd[lf()][n]??Qd.en[n]??n;if(typeof t=="string")for(const i in e)t=t.split(`{${i}}`).join(e[i]);return t}const ms=n=>n&&typeof n=="object"?n[lf()]||n.en:n;function gh(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=B(e.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(e=>{e.innerHTML=B(e.dataset.i18nHtml)}),document.documentElement.lang=lf()}const ae=n=>document.getElementById(n);let xe=null;const Ny=["menu","levelsPanel","shopPanel","endlessPanel","missionsPanel","settingsPanel","howtoPanel","pausePanel","completePanel","gameoverPanel","profilePanel"];let fs="menu",ro="menu";const eu=n=>"#"+n.toString(16).padStart(6,"0"),Fy=n=>n>=1e4?`${Math.round(n/100)/10}K`.replace(".0K","K"):`${n}`,Mn=n=>`<span class="coin-ico"></span>${Fy(n)}`;function kt(n){n&&Qv(),Ny.forEach(e=>ae(e).classList.toggle("hidden",e!==n)),fs=n,n!=="shopPanel"&&xe?.previewActive(!1)}const Je=(n,e)=>(typeof n=="string"?ae(n):n).addEventListener("click",()=>{xe.initAudio(),xe.sfx.click(),e()});let tu=null;function dt(n,e=1300){const t=ae("message");t.textContent=n,t.classList.remove("hidden"),t.style.animation="none",t.offsetWidth,t.style.animation="",clearTimeout(tu),tu=setTimeout(()=>t.classList.add("hidden"),e)}function cf(n){kt(null),ae("hud").classList.remove("hidden"),ae("hudLevel").textContent=n.endless?"♾️":`${n.boss?"👑 ":""}${B("lv")} ${n.lvl}`,ae("progress").classList.toggle("hidden",!!n.endless),ae("hudDist").classList.toggle("hidden",!n.endless),n.keep||(ae("score").textContent=0,ae("progressFill").style.width="0%",ae("hudDist").textContent=B("distance",{n:0})),df(n.lives,n.max),ae("powers").innerHTML="",ae("controls").classList.toggle("hidden",A.settings.control!=="joystick"),ae("jumpBtn2").classList.toggle("hidden",!(A.settings.control==="drag"&&A.settings.jump==="button"))}function ff(){ae("hud").classList.add("hidden"),ae("controls").classList.add("hidden"),ae("jumpBtn2").classList.add("hidden")}function df(n,e){ae("lives").textContent="❤️".repeat(Math.max(0,n))+"🤍".repeat(Math.max(0,e-n))}function ky(n){ae("score").textContent=n}function Oy(n){ae("progressFill").style.width=`${n*100}%`}function By(n){ae("hudDist").textContent=B("distance",{n})}function zy(n,e=0){ae("powers").innerHTML=Object.keys(n).filter(i=>n[i]>.05).map(i=>`<span class="power">${B("p_"+i)} ${Math.ceil(n[i])}s</span>`).join("");const t=ae("comboPill");t.classList.toggle("hidden",!e),e&&(t.textContent=`🔥 ×${e}`)}function Gy(n){const e=ae("fps");e.classList.toggle("hidden",!A.settings.showFps),e.textContent=`${n} FPS`}function uf(n){ae("tutorial").classList.toggle("hidden",!n)}function _h(n){n?(kt("pausePanel"),ae("controls").classList.add("hidden")):(kt(null),ae("controls").classList.toggle("hidden",A.settings.control!=="joystick"))}let Cc=null;function Ss(n,e,t,i){ae("popupIcon").innerHTML=n,ae("popupTitle").textContent=e,ae("popupText").innerHTML=t||"",ae("popup").classList.remove("hidden"),Cc=i||null}function xh(){ae("popup").classList.add("hidden");const n=Cc;Cc=null,n&&n()}function Pc(n){if(!n)return;if(n.cat==="coins")return Ss("🪙",B("youWon"),Mn(n.n));const e=n.cat==="ball"?`<img src="${xe.ballThumb(n.item.id)}" width="90">`:n.item.icon||n.item.emoji||"✨";Ss(e,B("youWon"),n.item.name)}function vh(n){n?.length&&setTimeout(()=>Ss(`<img src="${xe.ballThumb(n[0].id)}" width="90">`,`${B("rare")}!`,n[0].name),900)}function _n(){document.querySelectorAll(".walletAmt").forEach(n=>n.textContent=A.coins)}function mi(){ae("shopDot").classList.toggle("hidden",!(ki()||ps())),ae("missionDot").classList.toggle("hidden",Ty()===0),ae("shopNew").classList.toggle("hidden",!Iy()||!ae("shopDot").classList.contains("hidden"))}function Kr(){ff(),uf(!1),_n(),mi(),kt("menu"),xe.showMenuScene()}let jn="meadow";function yo(n){const e=Ms[n];return`linear-gradient(180deg, ${eu(e.skyTop)}, ${eu(e.top)})`}function sa(){const n=ae("worldTabs");n.innerHTML="",Xt.forEach(r=>{const a=document.createElement("button"),o=fi(r.id);a.className=`wtab${r.id===jn?" on":""}${o?"":" locked"}`,a.style.background=yo(r.id),a.innerHTML=`<b>${o?r.icon:"🔒"}</b>${ms(r.name)}`,Je(a,()=>{jn=r.id,sa()}),n.appendChild(a)});const e=Jc(jn);ae("worldTitle").textContent=`${e.icon} ${ms(e.name)}`;const t=ae("levelGrid"),i=ae("worldLocked");if(t.innerHTML="",!fi(jn)){t.classList.add("hidden"),i.classList.remove("hidden");const r=Xt[Xt.findIndex(o=>o.id===e.id)-1];i.innerHTML=`<div class="big-emoji">${e.icon}</div><b>${B("buyWorld",{w:ms(e.name)})}</b>`+(r?`<p class="small">${B("orFinish",{w:mr(Xt.indexOf(r),En)})}</p>`:"");const a=document.createElement("button");a.className="main-btn small-btn",a.innerHTML=Mn(e.price),a.disabled=A.coins<e.price,Je(a,()=>$n(e.price,()=>{A.worlds.push(e.id)},()=>sa())),i.appendChild(a);return}t.classList.remove("hidden"),i.classList.add("hidden");const s=ys(jn);for(let r=1;r<=En;r++){const a=document.createElement("button"),o=r>s.unlocked,l=s.stars[r]||0;a.className=`lvl${o?" locked":""}${r===En?" boss":""}`,a.style.background=yo(jn);const c=mr(Xt.findIndex(f=>f.id===jn),r);a.innerHTML=o?"🔒":`${c}<small>${"★".repeat(l)}${"☆".repeat(3-l)}</small>`,o||Je(a,()=>xe.startLevel(jn,r)),t.appendChild(a)}setTimeout(()=>n.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"}),0)}let ni="balls";function ra(){return Tc()?!1:(xe.sfx.error(),dt(B("needNet"),2200),!0)}function $n(n,e,t){return ra()?!1:A.coins<n?(xe.sfx.error(),dt(B("notEnough")),!1):(A.coins-=n,e(),at(),xe.sfx.buy(),xe.vibrate("light"),_n(),t&&t(),!0)}function Cl(n={}){xe.previewSet({ball:A.equip.ball,eyes:A.equip.eyes,hat:A.equip.hat,face:A.equip.face,back:A.equip.back,...n})}function Hy(n){return n.emoji?`<div class="ico" style="background:rgba(255,255,255,.15)">${n.emoji}</div>`:`<div class="ico" style="background:linear-gradient(135deg,${{ball:"#ffb52e,#ffe28a",rainbow:"#ff4f4f,#ffe14a,#5ad65a,#3fb7ff,#b05aff",fire:"#fff27a,#ff7a1a,#c81a00",ice:"#ffffff,#8ad8ff",gold:"#fff6c0,#ffd23a,#c89400",neon:"#2ff7ff,#ff4fd8"}[n.look]||"#7ad8ff,#ffffff"})">${n.mode==="spark"?"⚡":""}</div>`}function zr({thumb:n,name:e,owned:t,equipped:i,price:s,rare:r,rareHow:a,onBuy:o,onEquip:l,onPreview:c,removable:f,legend:d}){const u=document.createElement("div");u.className=`item${i?" equipped":""}${d?" legend":""}`,u.innerHTML=`${r?`<span class="rare">${B("rare")}</span>`:""}${d?`<span class="leg">${B("legendary")}</span>`:""}${n}<b>${e}</b>`;const p=document.createElement("button");if(i)p.textContent=B(f?"remove":"equipped"),p.className=f?"equip":"on",f&&Je(p,l);else if(t)p.textContent=B("equip"),p.className="equip",Je(p,l);else if(r){p.textContent="🔒",p.disabled=!0;const _=document.createElement("span");_.className="how",_.textContent=a,u.appendChild(_)}else p.innerHTML=Mn(s),A.coins<s&&(p.disabled=!0),Je(p,o);return u.appendChild(p),c&&u.addEventListener("click",_=>{_.target!==p&&c()}),u}function Vy(){const n=Ly(),e=ae("offer");if(!n){e.classList.add("hidden");return}e.classList.remove("hidden");const t=new Date,i=new Date(t);i.setHours(24,0,0,0);const s=Math.max(0,i-t),r=Math.floor(s/36e5),a=Math.floor(s/6e4)%60,o=n.cat==="ball"?`<img src="${xe.ballThumb(n.item.id)}">`:`<div class="oi">${n.item.emoji||"✨"}</div>`;e.innerHTML=`${o}<div class="ot">${B("offer")}: ${n.item.name} <s style="opacity:.7">${n.item.price}</s><small>⏱ ${B("offerEnds",{t:`${r}h ${a}m`})}</small></div>`;const l=document.createElement("button");l.innerHTML=Mn(n.price),e.appendChild(l),Je(l,()=>$n(n.price,()=>{A.owned[n.cat].push(n.item.id),A.equip[n.cat]=n.item.id},()=>{xe.applyLook(),an()}))}function yh(){const n=ae("shopAdCoins");if(!n)return;const e=Uo();n.innerHTML=e>0?`📺 +${rr()} <small>(${e})</small>`:"📺 ✔",n.disabled=e<=0}async function Wy(){if(Uo()<=0)return;const n=ae("shopAdCoins");n.disabled=!0,await vr()?(oh(),A.coins+=rr(),at(),xe.sfx.gift(),_n(),dt(`+${rr()} 🪙`),an()):dt(B("adNotReady")+" — "+bs(),6e3),yh()}function an(){yh(),_n(),Vy(),Cl();const n=ae("shopTabs");n.innerHTML="",["balls","worlds","trails","style","upgrades","special"].forEach(i=>{const s=document.createElement("button");s.className=`tab${ni===i?" on":""}`,s.textContent=B("t_"+i)+(i==="special"&&(ki()||ps())?" 🔴":""),Je(s,()=>{ni=i,an()}),n.appendChild(s)});const e=ae("shopGrid");e.innerHTML="",e.classList.toggle("wide",ni==="upgrades"||ni==="special");const t=()=>{xe.applyLook(),an()};if(ni==="balls")for(const i of pi){const s=A.owned.ball.includes(i.id);e.appendChild(zr({thumb:`<img src="${xe.ballThumb(i.id)}" loading="lazy">`,name:i.name,owned:s,equipped:A.equip.ball===i.id,price:i.price,legend:i.legendary,rare:!!i.rare&&!s,rareHow:i.rare?B("rare_"+i.rare):"",onBuy:()=>$n(i.price,()=>{A.owned.ball.push(i.id),A.equip.ball=i.id},t),onEquip:()=>{A.equip.ball=i.id,at(),t()},onPreview:()=>Cl({ball:i.id})}))}else if(ni==="worlds")for(const i of Xt){const s=fi(i.id);e.appendChild(zr({thumb:`<div class="ico" style="background:${yo(i.id)}">${i.icon}</div>`,name:ms(i.name),owned:s,equipped:!1,price:i.price,onBuy:()=>$n(i.price,()=>A.worlds.push(i.id),()=>{an(),dt(`${i.icon} ${B("bought")}`)}),onEquip:()=>{jn=i.id,sa(),kt("levelsPanel")}})),s&&(e.lastChild.querySelector("button").textContent="▶")}else if(ni==="trails")for(const i of Ci){const s=A.owned.trail.includes(i.id);e.appendChild(zr({thumb:Hy(i),name:i.name,owned:s,equipped:A.equip.trail===i.id,price:i.price,onBuy:()=>$n(i.price,()=>{A.owned.trail.push(i.id),A.equip.trail=i.id},t),onEquip:()=>{A.equip.trail=i.id,at(),t()},legend:i.price>=2e3}))}else if(ni==="style"){const i=[["eyes",B("eyes")],["hat",B("hats")],["face",B("face")],["back",B("backSlot")]];for(const[r,a]of i){const o=document.createElement("div");o.className="subhead",o.textContent=a,e.appendChild(o);for(const l of ua.filter(c=>c.slot===r)){const c=A.owned.style.includes(l.id),f=A.equip[r]===l.id;e.appendChild(zr({thumb:`<div class="ico" style="background:rgba(255,255,255,.15)">${l.icon}</div>`,name:l.name,owned:c,equipped:f,price:l.price,removable:!0,legend:l.price>=1500,onBuy:()=>$n(l.price,()=>{A.owned.style.push(l.id),A.equip[r]=l.id},t),onEquip:()=>{A.equip[r]=f?null:l.id,at(),t()},onPreview:()=>Cl({[r]:l.id})}))}}const s=document.createElement("div");s.className="subhead",s.textContent=B("pets"),e.appendChild(s);for(const r of ha){const a=A.owned.pet.includes(r.id),o=A.equip.pet===r.id;e.appendChild(zr({thumb:`<div class="ico" style="background:rgba(255,255,255,.15)">${r.icon}</div>`,name:r.name,owned:a,equipped:o,price:r.price,removable:!0,legend:r.price>=3e3,onBuy:()=>$n(r.price,()=>{A.owned.pet.push(r.id),A.equip.pet=r.id},t),onEquip:()=>{A.equip.pet=o?null:r.id,at(),t()}}))}}else if(ni==="upgrades")for(const i of jv){const s=A.upgrades[i.id]||0,r=i.costs.length,a=document.createElement("div");a.className="row",a.innerHTML=`<div class="rt">${B("u_"+i.id)}<div class="pips">${i.costs.map((l,c)=>`<i class="${c<s?"on":""}"></i>`).join("")}</div></div>`;const o=document.createElement("button");if(s>=r)o.textContent=B("max"),o.className="done";else{const l=i.costs[s];o.innerHTML=Mn(l),o.disabled=A.coins<l,Je(o,()=>$n(l,()=>{A.upgrades[i.id]=s+1},an))}a.appendChild(o),e.appendChild(a)}else if(ni==="special"){const i=(a,o,l,c,f,d="",u=!1)=>{const p=document.createElement("div");p.className="row",p.innerHTML=`<div class="ri">${a}</div><div class="rt">${o}<small>${l}</small></div>`;const _=document.createElement("button");_.innerHTML=c,d&&(_.className=d),_.disabled=u,f&&!u&&Je(_,f),p.appendChild(_),e.appendChild(p)},s=Ay();i("🎁",B("dailyGift"),`${B("dayN",{n:s})} · ${Mn(Ec[s-1])}${s===7?" + 📦":""}`,ki()?B("claim"):B("claimed"),()=>{if(ra())return;const a=Ry();a&&(xe.sfx.gift(),Ss("🎁",B("dailyGift"),`${B("dayN",{n:a.day})}: ${Mn(a.coins)}`,()=>a.box&&Pc(a.box)),an(),mi())},ki()?"green":"done",!ki());const r=Uo();if(Tc()&&i("📺",B("adCoins"),B("adCoinsSub",{n:r}),r>0?`${B("adWatch")} +${rr()}`:"✔",async()=>{await vr()?(oh(),A.coins+=rr(),at(),xe.sfx.gift(),_n(),dt(`+${rr()} 🪙`),an()):dt(B("adNotReady")+" — "+bs(),6e3)},r>0?"green":"done",r<=0),Tc()&&!ki()&&A.ads.giftDay!==Tn()){const a=Ec[((A.daily.streak||1)-1)%7];i("🎁",B("adGift"),B("adGiftSub",{n:a}),B("adWatch"),async()=>{await vr()?(A.ads.giftDay=Tn(),A.coins+=a,at(),xe.sfx.gift(),_n(),dt(`+${a} 🪙`),an()):dt(B("adNotReady")+" — "+bs(),6e3)},"green")}i("🎡",B("spin"),"",ps()?B("spinFree"):B("spinCost",{n:Dn.spin}),qy,ps()?"green":""),i("🏆",B("legendPack"),`${B("legendPackSub")}`,so()?"✔":Mn(Dn.legendPack),()=>{ra()||(Dy()?(xe.sfx.buy(),xe.applyLook(),_n(),Ss(`<img src="${xe.ballThumb(si.ball)}" width="90">`,B("legendPack"),B("legendPackSub")),an()):(xe.sfx.error(),dt(B("notEnough"))))},so()?"done":"",so()),i("📦",B("mystery"),"",Mn(Dn.mystery),()=>$n(Dn.mystery,()=>{},()=>{const a=of();Pc(a),xe.applyLook(),an()})),i("🛡️",B("startShield"),B("youHave",{n:A.items.startShield}),Mn(Dn.startShield),()=>$n(Dn.startShield,()=>{A.items.startShield+=3},an)),i("⏭️",B("skipTicket"),B("youHave",{n:A.items.skip}),Mn(Dn.skip),()=>$n(Dn.skip,()=>{A.items.skip+=1},an))}}let or=!1,Pl=0;function Xy(){const n=Vi.length,e=["#ff5a8a","#ffb52e","#5ad1ff","#7ee37a","#b05aff","#ff7a3a","#3fb7ff","#ffd23a"],t=ae("wheel");t.style.background=`conic-gradient(${Vi.map((i,s)=>`${e[s%e.length]} ${s*360/n}deg ${(s+1)*360/n}deg`).join(",")})`,t.innerHTML=Vi.map((i,s)=>{const r=(s+.5)*360/n;return`<span style="transform:translate(-50%,-50%) rotate(${r}deg) translateY(-84px) rotate(${-r}deg)">${i.type==="coins"?"🪙"+i.label:i.label}</span>`}).join("")}function qy(){ra()||(Xy(),hf(),ae("spinPop").classList.remove("hidden"))}function hf(){ae("spinGo").innerHTML=ps()?B("spinFree"):B("spinCost",{n:Dn.spin});const n=ae("spinAd");n.textContent=B("adSpin"),n.classList.toggle("hidden",ps()||A.ads.spinDay===Tn())}function nu(n){if(or||ra())return;if(n!==!0)if(ps())A.spin.last=Tn();else{if(A.coins<Dn.spin){xe.sfx.error(),dt(B("notEnough"));return}A.coins-=Dn.spin}at(),_n(),or=!0;const e=Cy(),t=Vi.length,i=360/t,s=360-(e+.5)*i;Pl+=360*5+(s-Pl%360+360)%360,ae("wheel").style.transform=`rotate(${Pl}deg)`;let r=0;const a=setInterval(()=>{xe.sfx.tick(),++r>24&&clearInterval(a)},120);setTimeout(()=>{or=!1;const o=Vi[e],l=Py(o);at(),_n(),hf(),xe.sfx.gift(),l?Pc(l):Ss(o.type==="coins"?"🪙":o.label,B("youWon"),o.type==="coins"?Mn(o.n):o.type==="ticket"?B("tickets").replace("×3","×1"):B("startShield").replace("×3","×1")),fs==="shopPanel"&&an(),mi()},3300)}let Qs=null;function bh(){ae("endlessBest").textContent=B("bestDist",{n:A.stats.endlessBest}),(!Qs||!fi(Qs))&&(Qs=fi(A.lastWorld)?A.lastWorld:"meadow");const n=ae("endlessWorlds");n.innerHTML="",Xt.filter(e=>fi(e.id)).forEach(e=>{const t=document.createElement("button");t.className=`chip${e.id===Qs?" on":""}`,t.style.background=yo(e.id),t.innerHTML=`${e.icon} ${ms(e.name)}`,Je(t,()=>{Qs=e.id,bh()}),n.appendChild(t)})}let ao="daily";function Lc(){af(),document.querySelectorAll("[data-mtab]").forEach(a=>a.classList.toggle("on",a.dataset.mtab===ao));const n=ae("missionList");n.innerHTML="";const e=new Date,t=new Date(e);t.setHours(24,0,0,0);const i=t-e;ae("missionReset").textContent=ao==="daily"?B("resetIn",{t:`${Math.floor(i/36e5)}h ${Math.floor(i/6e4)%60}m`}):"";const s=(a,o,l,c,f,d)=>{const u=document.createElement("div");u.className="row";const p=Math.min(1,o/l);u.innerHTML=`<div class="rt">${a}<small>${Math.min(o,l)} / ${l}</small><div class="bar"><i style="width:${p*100}%"></i></div></div>`;const _=document.createElement("button");f?(_.textContent="✔",_.className="done"):o>=l?(_.innerHTML=`${B("claim")} ${Mn(c)}`,_.className="green",Je(_,d)):(_.innerHTML=Mn(c),_.className="done"),u.appendChild(_),n.appendChild(u)},r=a=>{A.coins+=a,at(),xe.sfx.gift(),xe.vibrate("light"),_n(),mi(),Lc(),dt(`+${a} 🪙`)};ao==="daily"?A.missions.list.forEach(a=>s(B("m_"+a.id,{n:a.target}),a.progress,a.target,a.reward,a.claimed,()=>{a.claimed=!0,r(a.reward)})):ph.forEach(a=>s(B(a.key,{n:a.n}),a.stat(),a.n,a.reward,!!A.achievements[a.id],()=>{A.achievements[a.id]=!0,r(a.reward)}))}let $a=!1,Zs=0;function nr(){const n=ae("settingsBody"),e=A.settings;n.innerHTML="";const t=f=>{const d=document.createElement("div");d.className="sec",d.textContent=B(f),n.appendChild(d)},i=(f,d)=>{const u=document.createElement("div");u.className="setting",u.innerHTML=`<span>${f}</span>`,u.appendChild(d),n.appendChild(u)},s=f=>{at(),["music","sfx","musicVol","sfxVol"].includes(f)&&xe.applyAudioSettings(),["quality","shadows","particles","trailFx","battery"].includes(f)&&(xe.applyGraphics(),(f==="quality"||f==="battery")&&xe.reloadScene()),f==="vibe"&&e.vibe&&xe.vibrate("medium"),f==="lang"&&(gh(),Sh()),f==="bigText"&&document.body.classList.toggle("big",e.bigText),f==="showFps"&&ae("fps").classList.toggle("hidden",!e.showFps)},r=(f,d)=>{const u=document.createElement("button");u.className=`toggle${e[f]?" on":""}`,u.textContent=e[f]?B("on"):B("off"),Je(u,()=>{e[f]=!e[f],s(f),nr()}),i(d,u)},a=(f,d,u,p)=>{const _=document.createElement("button");_.className="choice",_.textContent=p?p[u.indexOf(e[f])]??e[f]:B(String(e[f])),Je(_,()=>{e[f]=u[(u.indexOf(e[f])+1)%u.length],s(f),nr()}),i(d,_)},o=(f,d,u,p,_)=>{const x=document.createElement("input");x.type="range",x.min=u,x.max=p,x.step=_,x.value=e[f],x.addEventListener("input",()=>{e[f]=Number(x.value),s(f)}),i(d,x)},l=(f,d,u="")=>{const p=document.createElement("button");return p.className=`linkbtn ${u}`,p.textContent=f,Je(p,d),n.appendChild(p),p};t("s_language"),a("lang",B("language"),["en","bn"],["English","বাংলা"]),t("s_sound"),r("music",B("music")),o("musicVol",B("musicVol"),0,1,.05),r("sfx",B("sfx")),o("sfxVol",B("sfxVol"),0,1,.05),r("vibe",B("vibe")),t("s_controls"),a("control",B("controls"),["drag","joystick"]),o("sens",B("sens"),5,14,.5),a("jump",B("jumpBy"),["tap","swipe","button"]),a("difficulty",B("difficultyLbl"),["easy","normal","hard"]),a("ballSpeed",B("ballSpeed"),["slow","normal","fast"]),t("s_graphics"),a("quality",B("quality"),["auto","low","medium","high"]),r("battery",B("battery"));const c=l(B($a?"s_less":"s_more"),()=>{$a=!$a,nr()});if(c.style.textAlign="center",$a){a("vibeStrength",B("vibeStrength"),["light","normal","strong"]),a("fps",B("fps"),[60,30],["60","30"]),a("camera",B("camera"),["near","normal","far"]),r("shadows",B("shadows")),r("trailFx",B("trailFx")),r("particles",B("particles")),r("shake",B("shake")),r("showFps",B("showFps")),r("bigText",B("bigText")),t("stats");const f=A.stats,d=document.createElement("div");d.className="statgrid";const u=Math.floor(f.time/3600),p=Math.floor(f.time/60)%60;[[B("st_time"),`${u}h ${p}m`],[B("st_coins"),f.coins],[B("st_jumps"),f.jumps],[B("st_falls"),f.falls],[B("st_levels"),f.levels],[B("st_bosses"),f.bosses],[B("st_endless"),`${f.endlessBest} m`]].forEach(([m,h])=>{d.innerHTML+=`<span>${m}</span><b>${h}</b>`}),n.appendChild(d),l(B("howTo"),()=>kt("howtoPanel")),l(B("tutorialAgain"),()=>{A.tutorialDone=!1,at(),dt("✔")}),l(B("rate"),()=>Ml(Nn.storeUrl)),l(B("shareGame"),()=>Mh(A.stats.levels)),l(B("contact"),()=>Ml(Nn.contactUrl)),l(B("privacy"),()=>Ml(Nn.privacyUrl)),l(Zs&&Date.now()-Zs<3e3?B("resetConfirm"):B("resetProgress"),()=>{Zs&&Date.now()-Zs<3e3?(wv(),Zs=0,dt(B("resetDone")),xe.applyLook(),_n(),mi()):Zs=Date.now(),nr()},"danger");const _=document.createElement("p");_.className="credits",_.textContent=B("credits",{v:Nn.version}),n.appendChild(_);const x=document.createElement("p");x.className="credits",x.style.fontSize="11px",x.style.opacity=".75",x.textContent=bs(),n.appendChild(x)}}async function $y(n){await sh(Nn.name,n,Nn.storeUrl)==="copied"&&dt("📋 ✔")}function Dc(){const n=A.profile,e=A.stats;ae("profName").value=n.name||"",ae("profName").placeholder=B("namePh");const t=Rl.find(f=>f.id===n.frame)||Rl[0];ae("profAvatar").style.background=t.css,ae("profAvatar").innerHTML=`<img src="${xe.ballThumb(A.equip.ball)}">`,ae("profTitle").textContent="🏷️ "+B(Rc.find(f=>f.id===n.title)?.key||"ti_rookie"),ae("profLv").textContent=`${B("lv")} ${n.level}`,ae("profXpTxt").textContent=B("xp",{a:n.xp,b:vo(n.level)}),ae("profXp").style.width=`${Math.min(100,n.xp/vo(n.level)*100)}%`;const i=ae("profBody");i.innerHTML="";const s=f=>{const d=document.createElement("div");d.className="sec",d.textContent=B(f),i.appendChild(d)};s("title");let r=document.createElement("div");r.className="opts",i.appendChild(r),Rc.forEach(f=>{const d=document.createElement("button"),u=f.ok();d.className=`opt${n.title===f.id?" on":""}`,d.textContent=(u?"":"🔒 ")+B(f.key),d.disabled=!u,Je(d,()=>{n.title=f.id,at(),Dc()}),r.appendChild(d)}),s("frame"),r=document.createElement("div"),r.className="opts",i.appendChild(r),Rl.forEach(f=>{const d=document.createElement("button"),u=n.level>=f.lvl;d.className=`opt fr${n.frame===f.id?" on":""}`,d.style.background=f.css,d.title=u?"":B("unlockAt",{n:f.lvl}),d.disabled=!u,u||(d.textContent="🔒"),Je(d,()=>{n.frame=f.id,at(),Dc()}),r.appendChild(d)}),s("records");const a=Object.entries(A.worldPlays||{}).sort((f,d)=>d[1]-f[1])[0],o=a?Jc(a[0]):null,l=document.createElement("div");l.className="statgrid",[[B("r_levels"),e.levels],[B("r_combo"),e.bestCombo||0],[B("r_endless"),`${e.endlessBest} m`],[B("r_streak"),`🔥 ${A.daily.best||0}`],[B("r_chests"),`🧰 ${e.chests||0}`],[B("r_plays"),o?`${o.icon} ${ms(o.name)}`:"—"]].forEach(([f,d])=>{l.innerHTML+=`<span>${f}</span><b>${d}</b>`}),i.appendChild(l),s("collection");const c=document.createElement("div");c.className="statgrid",[[B("c_balls"),`${A.owned.ball.length} / ${pi.length}`],[B("c_trails"),`${A.owned.trail.length} / ${Ci.length}`],[B("c_style"),`${A.owned.style.length} / ${ua.length}`],[B("c_pets"),`${A.owned.pet.length} / ${ha.length}`],[B("c_worlds"),`${Xt.filter(f=>fi(f.id)).length} / ${Xt.length}`]].forEach(([f,d])=>{c.innerHTML+=`<span>${f}</span><b>${d}</b>`}),i.appendChild(c)}async function Mh(n){await sh(Nn.name,B("shareText",{n}),Nn.storeUrl)==="copied"&&dt("📋 ✔")}let Ic=!1,bo=!1;async function Uc(n){Ic&&(Ic=!1,await ey()),n()}async function iu(n){bo&&(bo=!1,await ty()),n()}function jy(n){ae("completeIcon").textContent=n.boss?"👑":"🏆",ae("completeTitle").textContent=n.boss?B("bossDefeated"):B("levelComplete");const e=ae("starRow").children;[...e].forEach(a=>a.classList.remove("on"));for(let a=0;a<n.stars;a++)setTimeout(()=>{e[a].classList.add("on"),xe.sfx.star(a)},400+a*350);ae("completeText").innerHTML=(n.boss?B("allDone",{n:n.earned+n.bonus}):B("coinsGained",{n:n.earned+n.bonus,c:n.earned,t:n.collected}))+(n.gateMult>1?`<br>🚪 ${B("gateBonus",{n:n.gateMult})}`:"")+(n.combo>=5?` · 🔥 ${B("bestComboTxt",{n:n.combo})}`:""),ae("completeTime").textContent=`${B("time",{t:n.time})} · ${n.record?B("newRecord"):B("best",{t:n.best})}`;const t=n.lvl>=En,i=Xt.findIndex(a=>a.id===n.worldId),s=Xt[i+1];ae("nextBtn").textContent=B(t&&!s?"playAgain":"nextLevel");const r=ae("adDoubleBtn");if(r.textContent=B("adDouble"),r.disabled=!1,r.classList.toggle("hidden",!(n.earned+n.bonus>0)),r.onclick=async()=>{if(r.disabled=!0,await vr()){const a=n.earned+n.bonus;A.coins+=a,at(),_n(),xe.sfx.gift(),dt(`+${a} 🪙 ${B("adThanks")}`,1800),r.classList.add("hidden")}else r.disabled=!1,dt(B("adNotReady")+" — "+bs(),6e3)},Ic=!0,n.newWorld){const a=Jc(n.newWorld);setTimeout(()=>Ss(a.icon,B("worldOpened"),ms(a.name)),1500)}ae("nextBtn").onclick=()=>Uc(()=>{if(xe.sfx.click(),!t)return xe.startLevel(n.worldId,n.lvl+1);if(s&&fi(s.id))return xe.startLevel(s.id,ys(s.id).unlocked);if(s){Kr(),jn=s.id,sa(),kt("levelsPanel");return}xe.startLevel(n.worldId,1)}),ae("replayBtn").onclick=()=>Uc(()=>{xe.sfx.click(),xe.startLevel(n.worldId,n.lvl)}),ae("shareBtn").onclick=()=>{xe.sfx.click(),Mh(n.earned+n.bonus)},kt("completePanel"),vh(n.rares),mi()}function su(n){ae("goIcon").textContent=n.endless?n.isBest?"🏅":"♾️":"💥",ae("goTitle").textContent=n.endless?B("runOver"):B("outOfLives"),ae("gameoverText").innerHTML=n.endless?`${B("distance",{n:n.dist})} ${n.isBest?"· "+B("newBest"):""}<br>${B("bestDist",{n:n.best})} · +${n.coins} 🪙`:n.coins?B("keepCoins",{n:n.coins}):B("dontGiveUp");const e=ae("contTicket"),t=ae("contCoins"),i=ae("skipBtn");e.classList.add("hidden"),t.classList.add("hidden"),i.classList.toggle("hidden",n.endless||A.items.skip<=0),i.textContent=B("skipLevel",{n:A.items.skip});const s=xe.state.adConts||0,r=Gt.maxContinues-s,a=ae("contAd");a.textContent=`${B("adContinue")} · ${r}/${Gt.maxContinues}`,a.disabled=!1,a.classList.toggle("hidden",r<=0),bo=!!n.endless;const o=B("tips");ae("goTip").textContent=o[Math.floor(Math.random()*o.length)],kt("gameoverPanel"),vh(n.rares)}function Yy(){if(!ae("popup").classList.contains("hidden"))return xh();if(!ae("spinPop").classList.contains("hidden")){or||ae("spinPop").classList.add("hidden");return}const n=xe.state;if(n.mode==="playing"||n.mode==="intro")return xe.pauseGame();if(fs==="settingsPanel"&&ro==="pausePanel")return kt("pausePanel");if(n.mode==="paused")return xe.resumeGame();if(n.mode==="tutorial"||n.mode==="complete"||n.mode==="gameover")return Kr();if(fs==="howtoPanel")return kt("settingsPanel");if(fs&&fs!=="menu")return _n(),mi(),kt("menu");xe.exitApp()}function Sh(){ae("gameName").textContent=Nn.name.toUpperCase(),ae("gameSub").textContent=Nn.subtitle.toUpperCase(),ae("menuFoot").textContent=`${B("offline")} · v${Nn.version}`}function Ky(n){xe=n,gh(),Sh(),document.body.classList.toggle("big",!!A.settings.bigText);const e=B("tips");ae("loadTip").textContent=e[Math.floor(Math.random()*e.length)],ae("previewBox").appendChild(xe.previewCanvas()),Je("playBtn",()=>{const t=fi(A.lastWorld)?A.lastWorld:"meadow";xe.startLevel(t,ys(t).unlocked)}),Je("levelsBtn",()=>{jn=fi(A.lastWorld)?A.lastWorld:"meadow",sa(),kt("levelsPanel")}),Je("shopBtn",()=>{an(),kt("shopPanel"),xe.previewActive(!0),Uy()}),Je("profileBtn",()=>{Dc(),kt("profilePanel")}),Je("profShare",()=>{const t=A.profile;$y(B("profileShare",{name:t.name||"Player",lvl:t.level,title:B(Rc.find(i=>i.id===t.title)?.key||"ti_rookie"),lv:A.stats.levels,coins:A.stats.coins,run:A.stats.endlessBest}))}),ae("profName").addEventListener("change",()=>{A.profile.name=ae("profName").value.trim().slice(0,16),at()}),ae("profName").addEventListener("pointerdown",t=>t.stopPropagation()),Je("endlessBtn",()=>{bh(),kt("endlessPanel")}),Je("missionsBtn",()=>{Lc(),kt("missionsPanel")}),Je("settingsBtn",()=>{ro="menu",nr(),kt("settingsPanel")}),Je("pauseSettings",()=>{ro="pausePanel",nr(),kt("settingsPanel")}),document.querySelectorAll("[data-back]").forEach(t=>t.addEventListener("click",()=>{if(xe.sfx.click(),_n(),mi(),fs==="settingsPanel"&&ro==="pausePanel")return kt("pausePanel");kt("menu")})),Je("howtoBack",()=>kt("settingsPanel")),document.querySelectorAll("[data-mtab]").forEach(t=>Je(t,()=>{ao=t.dataset.mtab,Lc()})),Je("endlessStart",()=>xe.startEndless(Qs||"meadow")),Je("pauseBtn",()=>xe.pauseGame()),Je("resumeBtn",()=>xe.resumeGame()),Je("restartBtn",()=>xe.state.endless?xe.startEndless(xe.state.worldId):xe.startLevel(xe.state.worldId,xe.state.lvl)),Je("homeBtn",Kr),Je("menuBtn",()=>Uc(Kr)),Je("retryBtn",()=>iu(()=>xe.state.endless?xe.startEndless(xe.state.worldId):xe.startLevel(xe.state.worldId,xe.state.lvl))),Je("goMenuBtn",()=>iu(Kr)),Je("shopAdCoins",Wy),ry(t=>{ae("shopPanel").classList.contains("hidden")||an(),mi(),t||dt(B("offlineNote"),2200)}),Je("contAd",async()=>{const t=ae("contAd");t.disabled=!0,await vr()?(bo=!1,xe.state.adConts=(xe.state.adConts||0)+1,xe.continueRun("ad")):(t.disabled=!1,dt(B("adNotReady")+" — "+bs(),6e3))}),Je("spinAd",async()=>{if(or)return;const t=ae("spinAd");t.disabled=!0,await vr()?(A.ads.spinDay=Tn(),at(),nu(!0)):dt(B("adNotReady")+" — "+bs(),6e3),t.disabled=!1,hf()}),Je("contTicket",()=>{xe.continueRun(!0)||dt(B("notEnough"))}),Je("contCoins",()=>{xe.continueRun(!1)||dt(B("notEnough"))}),Je("skipBtn",()=>xe.skipLevel()),Je("popupOk",xh),Je("spinGo",nu),Je("spinClose",()=>{or||ae("spinPop").classList.add("hidden")}),ae("tutorial").addEventListener("pointerdown",()=>xe.tutorialDone()),ae("jumpBtn2").addEventListener("pointerdown",t=>{t.preventDefault(),xe.jump()})}function Zy(){_n(),mi(),setTimeout(()=>{ae("loading").classList.add("fade"),kt("menu"),setTimeout(()=>ae("loading").classList.add("hidden"),450),ki()&&A.stats.levels>0&&setTimeout(()=>dt(B("dailyGift")+" 🎁",2200),800)},1100)}const Fo=n=>document.getElementById(n),Ye=.5,wh=24,ru=8.6,Jy=15;function Eh(){return A.settings.battery?"low":A.settings.quality!=="auto"?A.settings.quality:A.autoQuality?A.autoQuality:(navigator.hardwareConcurrency||4)>=8?"high":"medium"}let ci=Eh();const Qy=Fo("app"),di=new Yu({antialias:ci==="high",powerPreference:"high-performance"});di.setSize(innerWidth,innerHeight);di.shadowMap.type=uu;Qy.prepend(di.domElement);const Qt=new Uu,Wt=new Sn(60,innerWidth/innerHeight,.1,900),oo=new zu(16777215,4478276,1.8);Qt.add(oo);const qi=new Vu(16777215,2.2);qi.shadow.mapSize.set(1024,1024);Object.assign(qi.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50});Qt.add(qi,qi.target);const pf=new N0(16767392,0,9);Qt.add(pf);const Ce=new _e(new kn(Ye,32,24),No("classic"));Ce.castShadow=!0;Qt.add(Ce);const mf=new _e(new wr(Ye*1.03,.05,8,40),new cn({color:16777215,roughness:.3}));mf.rotation.x=Math.PI/2;Ce.add(mf);const Mo=new _e(new kn(Ye*1.55,24,16),new In({color:5951999,transparent:!0,opacity:.28,blending:gn,depthWrite:!1}));Mo.visible=!1;Qt.add(Mo);const So=new pt;Qt.add(So);const lr=new Pt(new Rt({transparent:!0,depthWrite:!1}));lr.scale.set(.78,.39,1);lr.position.set(0,.06,.52);const cr=new Pt(new Rt({transparent:!0,depthWrite:!1}));cr.scale.set(.8,.4,1);cr.position.set(0,.02,.56);const Oi=new Pt(new Rt({transparent:!0,depthWrite:!1}));Oi.scale.set(.62,.62,1);Oi.position.set(0,Ye+.2,.05);const ds=new Pt(new Rt({transparent:!0,depthWrite:!1}));ds.scale.set(1.5,.75,1);ds.position.set(0,.1,-.1);So.add(lr,cr,Oi,ds);const gs=new Pt(new Rt({map:wn,transparent:!0,opacity:.5,blending:gn,depthWrite:!1}));gs.scale.set(2.1,2.1,1);Qt.add(gs);const wi=new Pt(new Rt({transparent:!0,depthWrite:!1}));wi.scale.set(.75,.75,1);Qt.add(wi);const Lt=new fh(Qt,{max:600});let Un=null;const _s=new my(Qt),ja=new Map;function Hr(n){if(ja.has(n))return ja.get(n);const e=sf(n);if(e?.emojiHat){const a=yn(e.icon,128);return ja.set(n,a),a}const t=document.createElement("canvas");t.width=256,t.height=128;const i=t.getContext("2d"),s=(a,o)=>{i.save(),i.translate(a,64),o(),i.restore()};n==="eyes_cute"||n==="eyes_angry"?[80,176].forEach((a,o)=>s(a,()=>{if(i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,34,42,0,0,7),i.fill(),i.lineWidth=4,i.strokeStyle="#222",i.stroke(),i.fillStyle="#1b1b2f",i.beginPath(),i.ellipse(4,10,19,23,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(10,2,7,0,7),i.fill(),n==="eyes_angry"){i.fillStyle="#1b1b2f",i.beginPath();const l=o?-1:1;i.moveTo(-40,-48+(l>0?0:22)),i.lineTo(40,-48+(l>0?22:0)),i.lineTo(40,-60),i.lineTo(-40,-60),i.fill()}})):n==="eyes_sleepy"?([80,176].forEach(a=>s(a,()=>{i.lineWidth=9,i.strokeStyle="#1b1b2f",i.lineCap="round",i.beginPath(),i.arc(0,-6,26,.2,Math.PI-.2),i.stroke()})),i.fillStyle="#5ad1ff",i.font="bold 30px sans-serif",i.fillText("z",216,30),i.font="bold 22px sans-serif",i.fillText("z",236,14)):n==="eyes_star"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#ffd23a",i.strokeStyle="#a86e00",i.lineWidth=4,i.beginPath();for(let o=0;o<10;o++){const l=o%2?16:40,c=o*Math.PI/5-Math.PI/2;i.lineTo(Math.cos(c)*l,Math.sin(c)*l)}i.closePath(),i.fill(),i.stroke()})):n==="face_shades"?(i.fillStyle="#111",[70,186].forEach(a=>{i.beginPath(),i.ellipse(a,60,50,34,0,0,7),i.fill()}),i.fillRect(110,46,36,10),i.fillStyle="rgba(255,255,255,.35)",[55,171].forEach(a=>{i.beginPath(),i.ellipse(a,48,16,8,-.4,0,7),i.fill()})):n==="face_nerd"?(i.strokeStyle="#2a2a2a",i.lineWidth=9,[76,180].forEach(a=>{i.beginPath(),i.arc(a,60,38,0,7),i.stroke()}),i.beginPath(),i.moveTo(114,56),i.lineTo(142,56),i.stroke()):n==="face_stache"?(i.fillStyle="#3a2416",i.beginPath(),i.moveTo(128,70),i.bezierCurveTo(100,60,60,66,40,96),i.bezierCurveTo(80,92,110,100,128,84),i.bezierCurveTo(146,100,176,92,216,96),i.bezierCurveTo(196,66,156,60,128,70),i.fill()):n==="eyes_heart"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#ff3a6a",i.beginPath(),i.moveTo(0,30),i.bezierCurveTo(-46,-4,-26,-44,0,-18),i.bezierCurveTo(26,-44,46,-4,0,30),i.fill()})):n==="eyes_wink"?(s(80,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,34,42,0,0,7),i.fill(),i.lineWidth=4,i.strokeStyle="#222",i.stroke(),i.fillStyle="#1b1b2f",i.beginPath(),i.ellipse(4,10,19,23,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(10,2,7,0,7),i.fill()}),s(176,()=>{i.lineWidth=9,i.strokeStyle="#1b1b2f",i.lineCap="round",i.beginPath(),i.moveTo(-28,-4),i.lineTo(24,6),i.lineTo(-24,18),i.stroke()})):n==="eyes_cool"?[80,176].forEach((a,o)=>s(a,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,6,34,26,0,0,7),i.fill(),i.fillStyle="#1b1b2f",i.beginPath(),i.arc(o?-8:8,10,15,0,7),i.fill(),i.fillStyle="#1b1b2f",i.fillRect(-38,-26,76,12)})):n==="eyes_robot"?(i.fillStyle="#1a1a2a",i.beginPath(),i.roundRect(24,34,208,60,30),i.fill(),i.fillStyle="#ff2a3a",i.shadowColor="#ff2a3a",i.shadowBlur=18,i.fillRect(56,56,144,16)):n==="eyes_laser"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,32,38,0,0,7),i.fill(),i.shadowColor="#ff0000",i.shadowBlur=24,i.fillStyle="#ff1a1a",i.beginPath(),i.arc(0,6,18,0,7),i.fill(),i.shadowBlur=0})):n==="face_blush"?(i.fillStyle="rgba(255,110,150,.75)",[44,212].forEach(a=>{i.beginPath(),i.ellipse(a,70,30,18,0,0,7),i.fill()})):n==="face_monocle"?(i.strokeStyle="#c8a000",i.lineWidth=8,i.beginPath(),i.arc(176,60,40,0,7),i.stroke(),i.fillStyle="rgba(200,240,255,.35)",i.fill(),i.beginPath(),i.moveTo(206,90),i.quadraticCurveTo(230,120,220,128),i.stroke()):n==="face_beard"?(i.fillStyle="#6a4022",i.beginPath(),i.moveTo(30,20),i.quadraticCurveTo(128,70,226,20),i.quadraticCurveTo(230,128,128,128),i.quadraticCurveTo(26,128,30,20),i.fill()):n==="hat_halo"?(i.strokeStyle="#ffe35b",i.lineWidth=14,i.shadowColor="#fff6a0",i.shadowBlur=20,i.beginPath(),i.ellipse(128,70,90,26,0,0,7),i.stroke()):n==="hat_diamond"?(i.fillStyle="#ffd23a",i.beginPath(),i.moveTo(30,120),i.lineTo(30,50),i.lineTo(80,85),i.lineTo(128,20),i.lineTo(176,85),i.lineTo(226,50),i.lineTo(226,120),i.fill(),[[80,98,"#5ad1ff"],[128,70,"#c8f6ff"],[176,98,"#ff5a8a"]].forEach(([a,o,l])=>{i.fillStyle=l,i.beginPath(),i.moveTo(a,o-18),i.lineTo(a+14,o),i.lineTo(a,o+18),i.lineTo(a-14,o),i.fill()})):n==="back_wings"?[[-1,60],[1,196]].forEach(([a,o])=>{i.fillStyle="#ffffff",i.strokeStyle="#b8d8ff",i.lineWidth=4;for(let l=0;l<3;l++)i.beginPath(),i.ellipse(o+a*l*10,50+l*18,56-l*10,22,a*-.4,0,7),i.fill(),i.stroke()}):n==="back_cape"?(i.fillStyle="#d4142a",i.beginPath(),i.moveTo(60,0),i.lineTo(196,0),i.quadraticCurveTo(230,70,210,128),i.lineTo(46,128),i.quadraticCurveTo(26,70,60,0),i.fill(),i.fillStyle="#ffd23a",i.fillRect(60,0,136,10)):n==="back_jet"?(i.fillStyle="#8a96aa",i.beginPath(),i.roundRect(62,10,52,90,20),i.fill(),i.beginPath(),i.roundRect(142,10,52,90,20),i.fill(),i.fillStyle="#ff8a1a",[88,168].forEach(a=>{i.beginPath(),i.moveTo(a-18,100),i.lineTo(a,128),i.lineTo(a+18,100),i.fill()})):n==="hat_horns"&&(i.fillStyle="#d4142a",[[70,-1],[186,1]].forEach(([a,o])=>{i.beginPath(),i.moveTo(a-30,120),i.quadraticCurveTo(a-o*10,50,a+o*30,6),i.quadraticCurveTo(a+o*10,70,a+30,120),i.fill()}));const r=new Ri(t);return r.colorSpace=jt,ja.set(n,r),r}function Th(n,e){const t={back_wings:[1.75,.88,.15],back_cape:[1.35,1.35,-.2],back_jet:[1.45,1.1,-.15]}[e]||[1.4,1,0];n.scale.set(t[0],t[1],1),n.position.set(0,t[2],-.2)}function Ah(){const n=Ce.material;Ce.material=No(A.equip.ball),n.dispose(),Ce.userData.baseOpacity=Ce.material.opacity,Ce.userData.baseTransparent=Ce.material.transparent,mf.visible=hh(A.equip.ball);const e=ah(A.equip.trail);_s.look=e.look||"ball",_s.color.setHex(Xd(A.equip.ball).trail),_s.mesh.visible=A.settings.trailFx,Un&&(Qt.remove(Un.points),Un.points.geometry.dispose(),Un.mat.dispose(),Un=null),e.emoji&&(Un=new fh(Qt,{map:yn(e.emoji,96),additive:!1,max:160}));const t=A.equip;if(lr.visible=!!t.eyes,t.eyes&&(lr.material.map=Hr(t.eyes)),cr.visible=!!t.face,t.face&&(cr.material.map=Hr(t.face)),Oi.visible=!!t.hat,t.hat){Oi.material.map=Hr(t.hat);const s=!sf(t.hat)?.emojiHat;Oi.scale.set(s?.8:.62,s?.4:.62,1),Oi.position.y=s?Ye+.08:Ye+.2}if([lr,cr,Oi].forEach(s=>s.material.needsUpdate=!0),wi.visible=!!t.pet,t.pet){wi.material.map=yn(qd(t.pet).icon,128),wi.material.needsUpdate=!0;const s=qd(t.pet).price>=3e3;wi.scale.setScalar(s?.95:.75)}ds.visible=!!t.back,t.back&&(ds.material.map=Hr(t.back),ds.material.needsUpdate=!0,Th(ds,t.back));const i=Xd(t.ball);gs.visible=!!i.legendary,gs.material.color.setHex(i.trail),zo()}const v={mode:"loading",worldId:"meadow",lvl:1,endless:!1,level:null,env:null,contents:[],gen:null,lives:3,maxLives:3,lostLives:0,coinsF:0,coinTotal:0,gemTaken:!1,vx:0,vy:0,onGround:!0,coyote:0,usedDouble:!1,desiredX:0,seg:null,lastGroundY:0,checkpoint:new k,lastSafe:new k,invuln:0,power:{speed:0,shield:0,magnet:0,double:0,slow:0,ghost:0,x2:0},time:0,wt:0,deadTimer:0,deathReason:"",startZ:6,hudTimer:0,speedNow:7,gravity:wh,introT:0,shake:0,continues:0,meteorT:2,trailT:0,distance:0,combo:0,lastCoinT:-9,bestCombo:0,cullT:0,hints:{},gateMult:1},aa=[],wo={},yr={x:0,y:0},ri={left:!1,right:!1},e1=new O0;let pn=0,Ll=0;function Rh(){v.contents.forEach(n=>n.dispose()),v.contents=[],v.env&&v.env.dispose(),v.env=null,aa.forEach(n=>{n.active=!1,n.g.visible=!1})}function Ch(n){v.env=yy(Qt,n,ci);const e=v.env.theme;oo.color.setHex(e.hemi[0]),oo.groundColor.setHex(e.hemi[1]),oo.intensity=e.hemi[2],qi.intensity=e.sun,pf.intensity=e.night?18:0,v.gravity=wh*(e.gravity||1)}function ko(n,e,t){Ce.position.set(n,e,t),v.desiredX=n,v.vx=0,v.vy=0,v.onGround=!0,v.lastGroundY=e-Ye,_s.reset(Ce.position),wi.position.set(n+.9,e+1,t+.6)}function Eo(n,e){Rh(),v.worldId=n,v.lvl=e,v.endless=!1,v.level=cy(n,e),Ch(n),v.contents.push(uh(Qt,v.level,n,ci));const t=v.level.segs[0];ko(t.cx0,t.y0+Ye,v.startZ),v.checkpoint.copy(Ce.position),v.lastSafe.copy(Ce.position)}function Oo(){const n=A.settings.difficulty;return{speed:n==="easy"?.85:n==="hard"?1.12:1,lives:n==="easy"?1:n==="hard"?-1:0,coins:n==="hard"?1.2:1}}function Ph(){const n=Oo();v.maxLives=v.endless?1:Math.max(1,3+(A.upgrades.lives||0)+n.lives),v.lives=v.maxLives,v.lostLives=0,v.coinsF=0,v.invuln=0,v.time=0,v.wt=0,v.continues=0,v.adConts=0,v.distance=0,v.power={speed:0,shield:0,magnet:0,double:0,slow:0,ghost:0,x2:0,star:0,fly:0,giant:0},v.reverse=!1,v.lastSlick=null,v.meteorT=2.5,v.bossThrows=0,v.bossThrow=0,Ce.scale.setScalar(1),Lt.clear(),v.combo=0,v.bestCombo=0,v.hints={},A.upgrades.freeShield&&(v.power.shield=_o("shield")),A.items.startShield>0&&(A.items.startShield--,v.power.shield=_o("shield"),at())}function Lh(n,e){Do(),e=Math.max(1,Math.min(En,e)),A.lastWorld=n,A.worldPlays[n]=(A.worldPlays[n]||0)+1,at(),Eo(n,e),Ph(),v.coinTotal=v.level.coins.length+5*v.level.gems.length;const t=`${n}:${e}`;A.chests[t]&&v.contents[0].chests.forEach(i=>{i.taken=!0,i.mesh.visible=!1}),cf({endless:!1,lvl:mr(Tr(n),e),boss:v.level.boss,lives:v.lives,max:v.maxLives}),ef(n,v.level.boss),(wo[t]||0)>=3&&(v.power.shield=Math.max(v.power.shield,_o("shield")),wo[t]=0,setTimeout(()=>dt(B("helpShield"),2e3),1900)),!A.tutorialDone&&A.settings.control==="drag"?(v.mode="tutorial",uf(!0)):gf()}function gf(){v.mode="intro",v.introT=v.endless?.9:1.7,v.level.boss&&!v.endless&&setTimeout(()=>{yt.roar()},600),dt(v.endless?B("endlessTitle"):v.level.boss?B("bossLevel"):B("level",{n:mr(Tr(v.worldId),v.lvl)}),1500)}function Dh(){v.mode==="intro"&&(v.introT=0)}function t1(){A.tutorialDone=!0,at(),uf(!1),gf()}function n1(n){Do(),Rh(),v.worldId=n,v.endless=!0,v.level={speed:7.5,icy:n==="ice",boss:!1,theme:n},Ch(n),v.gen=fy(n),Nc(),Nc();const e=v.contents[0].segs[0];ko(e.cx0,e.y0+Ye,v.startZ),v.checkpoint.copy(Ce.position),v.lastSafe.copy(Ce.position),Ph(),cf({endless:!0,lives:v.lives,max:v.maxLives}),ef(n),gf()}function Nc(){const n=dy(v.gen,Math.max(0,v.startZ-v.gen.z));v.contents.push(uh(Qt,n,v.worldId,ci))}function _f(){v.mode="menu",Eo(A.lastWorld||"meadow",Math.min(ys(A.lastWorld||"meadow").unlocked,En)),ef("menu")}function xf(){(v.mode==="playing"||v.mode==="intro")&&(v.prevMode=v.mode,v.mode="paused",_h(!0))}function Ih(){v.mode==="paused"&&(v.mode=v.prevMode||"playing",_h(!1))}function*Wi(){for(const n of v.contents)yield*n.segs}function vf(n,e,t){let i=null;for(const s of Wi()){if(e>s.z0||e<s.z1||s.fallen)continue;const r=mt(s,e),a=r.x+(s.offset||0);Math.abs(n-a)>s.w/2+Ye*.25||r.y>t+.45||(!i||r.y>i.y)&&(i={y:r.y,seg:s,cx:a})}return i}function Rs(){v.mode==="playing"&&(v.onGround||v.coyote>0?(v.vy=ru,v.onGround=!1,v.coyote=0,v.usedDouble=!1,yt.jump(),Zn("light"),A.stats.jumps++,Vn("jumps"),Lt.emit(new k(Ce.position.x,Ce.position.y-Ye,Ce.position.z),v.env.theme.top,10,2.5,.5,4,.6,.35)):v.power.double>0&&!v.usedDouble&&(v.vy=Math.max(v.vy,ru*.92),v.usedDouble=!0,yt.double(),A.stats.jumps++,Vn("jumps"),Lt.emit(Ce.position,16777215,16,3,.5,2,1,.3)))}function Uh(){if(v.power.giant>0){v.wt-(v.lastSmash||0)>.4&&(v.lastSmash=v.wt,yt.smash(),Zn("light"),Lt.emit(Ce.position,16751194,20,5,.6,6));return}if(!(v.invuln>0||v.power.ghost>0||v.power.star>0)){if(v.power.shield>0){v.power.shield=0,v.invuln=1.2,yt.shieldBreak(),Zn("medium"),Lt.emit(Ce.position,5951999,30,5,.7,2),dt(B("shieldSaved"));return}yf("hit")}}function yf(n){v.lives--,v.lostLives++,df(v.lives,v.maxLives),v.mode="dying",v.deathReason=n,v.deadTimer=n==="fall"?1:.9,Zn("heavy"),A.settings.shake&&(v.shake=.4),n==="hit"?(yt.hit(),v.vy=7,A.stats.hits++,Lt.emit(Ce.position,16734810,30,6,.8,8)):(yt.fall(),A.stats.falls++)}function Nh(){for(const n of Wi())n.type==="crumble"&&(n.triggered=0,n.fallen=!1);for(const n of v.contents)for(const e of n.obstacles)e.type==="boulder"&&(e.active=!1,e.cur=e.home);aa.forEach(n=>{n.active=!1,n.g.visible=!1})}function i1(){if(v.lives<=0)return s1();Nh();const n=v.endless?v.lastSafe:v.checkpoint;ko(n.x,n.y,n.z),v.invuln=2,v.power.speed=0,v.mode="playing",dt(v.lives===1?B("lastLife"):B("livesLeft",{n:v.lives}))}function us(){return Math.floor(v.coinsF)}function Bo(n){const e=Ey(n);e.length&&(yt.gift(),setTimeout(()=>dt(B("levelUp",{n:e[e.length-1]}),1800),600))}function s1(){if(v.mode="gameover",yt.lose(),ff(),v.endless){const n=Math.floor(v.distance),e=A.stats.endlessBest,t=n>e;A.stats.bestCombo=Math.max(A.stats.bestCombo||0,v.bestCombo),Vn("combo",v.bestCombo),A.stats.endlessBest=Math.max(e,n),Vn("endless",n),Bo(Math.floor(n/10)),A.coins+=us(),v.coinsF=0;const i=Io();at(),su({endless:!0,dist:n,best:A.stats.endlessBest,isBest:t,coins:us(),continues:v.continues,rares:i})}else{const n=`${v.worldId}:${v.lvl}`;wo[n]=(wo[n]||0)+1,A.coins+=us();const e=us();v.coinsF=0,at(),su({endless:!1,coins:e,continues:v.continues})}}function r1(n){if(v.mode!=="gameover")return!1;const e=50*(v.continues+1);if(n!=="ad")if(n){if(A.items.tickets<=0)return!1;A.items.tickets--}else{if(A.coins<e)return!1;A.coins-=e}v.continues++,at(),v.lives=1,cf({endless:v.endless,lvl:mr(Tr(v.worldId),v.lvl),boss:v.level.boss,lives:1,max:v.maxLives,keep:!0}),df(1,v.maxLives),Nh();const t=v.endless?v.lastSafe:v.checkpoint;return ko(t.x,t.y,t.z),v.invuln=2.5,v.mode="playing",!0}const a1=()=>50*(v.continues+1);function o1(){if(A.items.skip<=0||v.endless)return!1;A.items.skip--;const n=ys(v.worldId);return n.unlocked=Math.max(n.unlocked,Math.min(En,v.lvl+1)),at(),Lh(v.worldId,Math.min(En,v.lvl+1)),!0}function l1(){v.mode="complete",ff(),yt.win(),setTimeout(()=>yt.cheer(),650),Zn("medium");const n=v.level,e=(ys(v.worldId).stars[v.lvl]||0)>0,t=us();e&&(v.coinsF*=.5);const i=us(),s=v.coinTotal?t/(v.coinTotal*qr()*Oo().coins):1,r=1+(s>=.5?1:0)+(s>=.8&&v.lostLives===0?1:0),a=v.contents[0].finish,o=a?Ce.position.x-a.position.x:0,l=o<-1.15?0:o>1.15?2:1,c=v.contents[0].gates[l]||1,f=Math.round((n.boss?120:20)*c*(e?.5:1)),d=ys(v.worldId),u=d.stars[v.lvl]||0;d.stars[v.lvl]=Math.max(u,r);const p=Math.round(v.time*10)/10,_=d.best[v.lvl],x=!_||p<_;x&&(d.best[v.lvl]=p),d.unlocked=Math.max(d.unlocked,Math.min(En,v.lvl+1)),A.coins+=i+f,A.stats.levels++,Vn("levels"),v.lostLives===0&&(A.stats.nodeath++,Vn("nodeath")),r===3&&(Vn("stars3"),u<3&&A.stats.threeStars++),n.boss&&(A.stats.bosses++,Vn("boss")),Vn("combo",v.bestCombo),A.stats.bestCombo=Math.max(A.stats.bestCombo||0,v.bestCombo),Bo(n.boss?80:25);const m=Io();let h=null;if(v.lvl>=En){const y=Xt[Tr(v.worldId)+1];y&&!A.worlds.includes(y.id)&&(A.worlds.push(y.id),h=y.id)}at();for(let y=0;y<4;y++)Lt.emit(new k(Ce.position.x+(y-1.5),Ce.position.y+2,Ce.position.z-2),[16765498,16734858,5951999,8315770][y],25,6,1.2,5,1,.45);v.lastReward=i+f,jy({stars:r,earned:i,bonus:f,gateMult:c,combo:v.bestCombo,collected:v.coinTotal,boss:n.boss,time:p,best:d.best[v.lvl],record:x&&!!_,worldId:v.worldId,lvl:v.lvl,rares:m,newWorld:h})}const c1=new fa(.7,1),f1=new cn({color:5909018,emissive:16734720,emissiveIntensity:.9,roughness:.8}),Fh=new Po(.9,1.25,32);Fh.rotateX(-Math.PI/2);for(let n=0;n<6;n++){const e=new pt,t=new _e(c1,f1),i=new _e(Fh,new In({color:16722474,transparent:!0,opacity:.7,depthWrite:!1})),s=new Pt(new Rt({map:wn,color:16742938,transparent:!0,blending:gn,depthWrite:!1}));s.scale.set(2.4,2.4,1),t.add(s),e.add(t,i),e.visible=!1,Qt.add(e),aa.push({g:e,rock:t,ring:i,active:!1,t:0,target:new k})}const bn=new pt;{const n=new _e(new kn(1.7,24,18),new cn({color:5904938,roughness:.5,emissive:3801104,emissiveIntensity:.6})),e=new Pt(new Rt({map:yn("👹",128),depthWrite:!1}));e.scale.set(3.1,3.1,1),e.position.set(0,.05,1.9);const t=new cn({color:16773328,roughness:.4});for(const s of[-1,1]){const r=new _e(new Hi(.35,1.2,10),t);r.position.set(s*.95,1.55,0),r.rotation.z=-s*.45,bn.add(r)}const i=new Pt(new Rt({map:wn,color:16726554,transparent:!0,opacity:.55,depthWrite:!1,blending:gn}));i.scale.set(7,7,1),bn.add(i,n,e),bn.visible=!1,bn.userData={aura:i,body:n}}const au=new k;function d1(n){const e=!!(v.level?.boss&&!v.endless&&(v.mode==="playing"||v.mode==="intro"||v.mode==="dying"||v.mode==="paused"));if(bn.parent||Qt.add(bn),bn.visible=e,!e)return;const t=Ce.position,i=t.z-24;let s=t.x,r=t.y;for(const o of Wi())if(i<=o.z0&&i>=o.z1&&!o.fallen){const l=mt(o,i);s=l.x+(o.offset||0),r=l.y;break}au.set(Ln.damp(bn.position.x||s,s,2,n),Math.max(r,t.y)+4.6+Math.sin(pn*2.2)*.4,i),bn.position.copy(au),bn.rotation.z=Math.sin(pn*1.6)*.12;const a=v.bossThrow>0?1+v.bossThrow*.25:1;v.bossThrow=Math.max(0,(v.bossThrow||0)-n*3),bn.scale.setScalar(a),bn.userData.aura.material.opacity=.4+Math.sin(pn*4)*.15}function u1(n){if(v.level?.boss){if(v.meteorT-=n,v.meteorT<=0){v.meteorT=1.7-v.level.d*.6+Math.random()*.5;const e=Ce.position.z-(v.speedNow*1.3+3);vf(Ce.position.x,e,99);let t=null;for(const s of Wi())e<=s.z0&&e>=s.z1&&!s.fallen&&(t=s);const i=aa.find(s=>!s.active);if(t&&i){const s=mt(t,e);i.target.set(s.x+(t.offset||0)+(Math.random()-.5)*(t.w-1),s.y,e),Math.random()<.45&&(i.target.x=Ce.position.x+(Math.random()-.5)*.6),i.active=!0,i.t=0,i.g.visible=!0,i.ring.position.copy(i.target).y+=.04,i.from=bn.visible?bn.position.clone():null,v.bossThrow=1,v.bossThrows=(v.bossThrows||0)+1,v.bossThrows%6===1&&yt.roar()}}for(const e of aa){if(!e.active)continue;e.t+=n/1.3;const t=Math.min(1,e.t);if(e.from?(e.rock.position.lerpVectors(e.from,e.target,t),e.rock.position.y+=.7*t+5*t*(1-t)):e.rock.position.set(e.target.x+6*(1-t),e.target.y+.7+26*(1-t)*(1-t),e.target.z-9*(1-t)),e.rock.rotation.x+=n*5,e.ring.material.opacity=.4+Math.sin(e.t*30)*.3,e.ring.scale.setScalar(1.2-t*.3),t>=1){e.active=!1,e.g.visible=!1,Lt.emit(e.target.clone().setY(e.target.y+.5),16742938,30,6,.8,8,1,.5),yt.meteor();const i=Math.hypot(Ce.position.x-e.target.x,Ce.position.z-e.target.z);i<6&&A.settings.shake&&(v.shake=Math.max(v.shake,.25*(1-i/6)+.05)),i<1.4&&Ce.position.y-Ye<e.target.y+1.3&&v.mode==="playing"&&Uh()}}}}const on=new k,ou=new k,lu=new ws,Gn=new qt;function kh(n){pn+=n;const e=v.power.slow>0?.6:1,t=v.mode==="paused"?0:n*e;v.wt+=t,v.env&&v.env.anim.forEach(s=>s(n,pn,Ce.position));for(const s of v.contents)s.anim.forEach(r=>r(t,v.wt,Ce.position));d1(n),v.mode==="playing"?(m1(n,e),u1(n*e)):v.mode==="intro"?(v.introT-=n,v.introT<=0&&(v.mode="playing")):v.mode==="dying"&&(v.vy-=v.gravity*n,Ce.position.y+=v.vy*n,v.deathReason==="hit"&&(Ce.position.z+=3*n),v.deadTimer-=n,v.deadTimer<=0&&i1()),h1(n),Lt.update(n),Un&&Un.update(n),_s.strength=v.power.speed>0?.6:Un?.14:.28,_s.update(Ce.position,Ye,pn),Mo.position.copy(Ce.position),Mo.visible=v.power.shield>0&&(v.power.shield>2||Math.sin(pn*20)>0),Ce.visible=!(v.invuln>0&&v.mode==="playing"&&Math.sin(pn*30)>.3);const i=v.power.ghost>0;if(Ce.material.transparent=i||Ce.userData.baseTransparent,Ce.material.opacity=i?.4:Ce.userData.baseOpacity,So.position.copy(Ce.position),So.visible=Ce.visible,gs.visible&&(gs.position.copy(Ce.position),gs.material.opacity=.35+Math.sin(pn*4)*.15),v.power.star>0&&Math.random()<.5&&Lt.emit(Ce.position,new nt().setHSL(Math.random(),1,.6),1,2,.4,0,1,.3),v.cullT-=n,v.cullT<=0){v.cullT=.25;const s=Ce.position.z;for(const r of v.contents){for(const a of r.segs)a.mesh&&(a.mesh.visible=a.z1<s+25&&a.z0>s-175&&!(a.fallen&&a.mesh.position.y<-20));for(const a of r.obstacles)a.type!=="boulder"&&(a.mesh.visible=Math.abs(a.z-s)<175);for(const a of r.checkpoints)a.mesh.visible=Math.abs(a.z-s)<175;for(const a of r.pads)a.mesh.visible=Math.abs(a.z-s)<175}}on.set(Ce.position.x+.95,Ce.position.y+.95+Math.sin(pn*4)*.15,Ce.position.z+.5),wi.position.lerp(on,1-Math.pow(.002,n)),pf.position.set(Ce.position.x,Ce.position.y+1.5,Ce.position.z+1),qi.position.set(Ce.position.x-6,Ce.position.y+14,Ce.position.z+8),qi.target.position.copy(Ce.position),x1(n)}function h1(n){for(const e of v.contents)e.coins.forEach((t,i)=>{let s=1,r=1;Gn.position.copy(t.pos),t.seg&&!t.taken&&!t.magnet&&(Gn.position.x=t.home.x+(t.seg.offset||0)),Gn.position.y+=Math.sin(pn*3+i*.7)*.1;let a=pn*2.6+i*.5;if(t.taken){t.pop=Math.max(0,t.pop-n);const o=1-t.pop/.35;Gn.position.y+=o*1.2,a+=o*12,s=t.pop>0?o<.5?1+o*.8:(1-o)*2.8:0,r=s*1.6}Gn.rotation.set(0,a,0),Gn.scale.setScalar(s),Gn.updateMatrix(),e.coinMesh.setMatrixAt(i,Gn.matrix),Gn.quaternion.copy(Wt.quaternion),Gn.scale.setScalar(r*(.85+Math.sin(pn*4+i)*.15)),Gn.updateMatrix(),e.coinGlow.setMatrixAt(i,Gn.matrix)}),e.coinMesh.instanceMatrix.needsUpdate=!0,e.coinGlow.instanceMatrix.needsUpdate=!0,e.gems.forEach(t=>{t.mesh.rotation.y+=n*2,t.mesh.visible=!t.taken}),e.powerups.forEach((t,i)=>{t.mesh.rotation.y+=n*1.5,t.mesh.position.y=t.y+Math.sin(pn*3+i)*.15,t.mesh.visible=!t.taken});if(Ll-=n,Ll<=0&&v.contents.length&&A.settings.particles){Ll=.4;const e=v.contents[Math.floor(Math.random()*v.contents.length)],t=e.coins[Math.floor(Math.random()*e.coins.length)];t&&!t.taken&&Math.abs(t.pos.z-Ce.position.z)<30&&Lt.emit(on.set(t.pos.x+(Math.random()-.5)*.5,t.pos.y+.25,t.pos.z),16777215,1,.4,.45,0,1,.25)}}function Fc(){return v.combo>=20?2:v.combo>=10?1.5:v.combo>=5?1.25:1}function p1(n){n.taken=!0,n.pop=.35,v.combo=v.time-v.lastCoinT<rh()?v.combo+1:1,v.lastCoinT=v.time,v.bestCombo=Math.max(v.bestCombo,v.combo),(v.combo===5||v.combo===10||v.combo===20)&&(dt(B("combo",{n:Fc()}),900),yt.cheer()),v.combo%10===0&&Bo(1);const e=qr()*(v.power.x2>0?2:1)*Oo().coins*Fc();v.coinsF+=e,A.stats.coins+=1,Vn("coins"),v.combo>=3?yt.combo(v.combo):yt.coin(),Lt.emit(n.pos,16765498,7,2.6,.45,4,1,.26),Lt.emit(n.pos,16777215,3,1.6,.3,0,1,.2)}function m1(n,e){const t=v.level,i=Ce.position;v.time+=n,A.stats.time+=n;const s=A.settings.control==="joystick";let r=(v.endless?8.5+Math.min(6,v.distance/330):t.speed)*Oo().speed*({slow:.85,normal:1,fast:1.15}[A.settings.ballSpeed]||1);v.power.star>0&&(r*=1.25),v.power.speed>0&&(r*=1.55),s&&(r*=1+yr.y*.35),r*=e===1?1:.7,v.speedNow=r,i.z-=r*n;const a=(t.icy||v.worldId==="ice"||v.seg&&v.seg.type==="ice")&&v.onGround;let o=null;for(const y of Wi())if((y.reverse||y.belt)&&i.z<=y.z0&&i.z>=y.z1){o=y;break}const l=!!(o&&o.reverse);l&&!v.reverse&&(yt.reverse(),dt(B("reverseZone"),1e3)),v.reverse=l,o&&o.belt&&v.onGround&&(i.z-=r*n*(o.belt>0?.4:-.3)),v.seg&&v.seg.slick&&v.onGround&&v.lastSlick!==v.seg&&(v.lastSlick=v.seg,yt.slip());const c=l?-1:1;ri.left&&(v.desiredX-=7*n*c),ri.right&&(v.desiredX+=7*n*c),s?(v.vx=Ln.damp(v.vx,yr.x*7*c,a?2.5:8,n),(ri.left||ri.right)&&(v.vx=(ri.right-ri.left)*7*c)):(v.desiredX=Ln.clamp(v.desiredX,i.x-4,i.x+4),v.vx=Ln.damp(v.vx,Ln.clamp((v.desiredX-i.x)*14,-13,13),a?3:18,n)),i.x+=v.vx*n,s&&(v.desiredX=i.x);for(const y of Wi())y.wind&&i.z<=y.z0&&i.z>=y.z1&&(i.x+=y.wind*n,v.desiredX+=y.wind*n);v.onGround&&v.seg&&v.seg.type==="moving"&&(i.x+=v.seg.delta||0,v.desiredX+=v.seg.delta||0);const f=v.onGround;if(v.power.fly>0){const y=v.lastGroundY+Ye+1.4;(i.y<y||v.vy<0)&&(v.vy=Math.max(v.vy,0),i.y=Ln.damp(i.y,y,4,n))}v.vy-=v.gravity*n*(v.power.fly>0?.25:1),i.y+=v.vy*n;const d=vf(i.x,i.z,i.y-Ye),u=i.y-Ye;if(d&&v.vy<=0&&(u<=d.y||f&&u-d.y<.3)){!f&&v.vy<-5&&(yt.land(),Lt.emit(new k(i.x,d.y,i.z),v.env.theme.top,8,2,.4,3,.5,.35)),i.y=d.y+Ye,v.vy=0,v.onGround=!0,v.coyote=.12,v.seg=d.seg,v.lastGroundY=d.y,v.usedDouble=!1;const y=d.seg;y.type==="crumble"&&!y.triggered&&(y.triggered=v.wt),(y.type==="normal"||y.type==="ice"||y.type==="bridge")&&!y.wind&&y.w>=3&&v.lastSafe.set(d.cx,d.y+Ye,Math.min(y.z0-.5,i.z+1))}else v.onGround=!1,v.coyote-=n;if(i.y<v.lastGroundY-6&&v.power.fly<=0){yf("fall");return}for(const y of Wi())y.type==="crumble"&&y.triggered&&!y.fallen&&v.wt-y.triggered>.5&&(y.fallen=!0,yt.crumble(),Lt.emit(on.set(mt(y,(y.z0+y.z1)/2).x,y.y0,(y.z0+y.z1)/2),13214570,14,2,.6,6,.5,.4));on.set(v.vx,0,-r),ou.set(on.z,0,-on.x).normalize(),lu.setFromAxisAngle(ou,on.length()*n/Ye),Ce.quaternion.premultiply(lu),v.trailT-=n;const p=ah(A.equip.trail);if(v.trailT<=0&&A.settings.trailFx){v.trailT=.06;const y=on.set(i.x+(Math.random()-.5)*.4,i.y-.1,i.z+.6);Un&&Math.random()<.6&&Un.emit(y.setY(i.y-.25),16777215,1,.4,.7,-.5,.6,.28),p.spark&&Lt.emit(y,p.spark,p.mode==="spark"?4:2,p.mode==="spark"?2.5:1,.4,0,1,.22)}const _=!!A.equip.pet,x=v.power.magnet>0,m=Kv();for(const y of v.contents){for(const g of y.coins)g.taken||Math.abs(g.pos.z-i.z)>m+2||(g.seg&&!g.magnet&&(g.pos.x=g.home.x+(g.seg.offset||0)),x&&g.pos.distanceTo(i)<m&&(g.magnet=!0,g.pos.lerp(i,Math.min(1,n*9))),(g.pos.distanceTo(i)<.9||_&&g.pos.distanceTo(wi.position)<1.6)&&p1(g));for(const g of y.gems)!g.taken&&g.mesh.position.distanceTo(i)<1.1&&(g.taken=!0,v.coinsF+=5*qr(),yt.gem(),Zn("light"),Lt.emit(g.mesh.position,3532511,30,5,.9,3,1,.4),dt("💎 +5"));for(const g of y.powerups)if(!g.taken&&g.mesh.position.distanceTo(i)<1.2){if(g.taken=!0,yt.power(),Zn("light"),g.kind==="coinrain"){const M=Math.round(20*qr());v.coinsF+=M;for(let T=0;T<6;T++)Lt.emit(on.set(i.x+(Math.random()-.5)*3,i.y+3,i.z-2),16765498,8,2,1.2,6,.3,.4)}else v.power[g.kind]=_o(g.kind);A.stats.powerups++,Vn("power"),Lt.emit(g.mesh.position,16777215,26,5,.8,2,1,.35),dt(B("p_"+g.kind)+"!")}for(const g of y.pads)g.type==="jump"&&v.vy<=1&&i.y-Ye<g.y+1.3&&Math.hypot(g.x-i.x,g.z-i.z)<.95&&(!g.used||v.wt-g.used>1)?(g.used=v.wt,v.vy=Ln.clamp(v.gravity*((g.gap+3)/Math.max(4,r))/2,Jy*.8,24),v.onGround=!1,v.coyote=0,yt.pad(),Zn("medium"),Lt.emit(on.set(g.x,g.y+.3,g.z),8322922,24,4,.6,3,1,.35)):g.type==="boost"&&Math.abs(g.x-i.x)<.95&&Math.abs(g.z-i.z)<1.6&&i.y-Ye<g.y+.4&&((!g.used||v.wt-g.used>1.5)&&(g.used=v.wt,yt.boost()),v.power.speed=Math.max(v.power.speed,1.6))}ky(us()),v.combo&&v.time-v.lastCoinT>rh()&&(v.combo=0);for(const y of v.contents)for(const g of y.chests)if(!g.taken&&g.mesh.position.distanceTo(i)<1.05){g.taken=!0,g.mesh.visible=!1;const M=Math.round((60+Math.random()*90)*qr());v.coinsF+=M,A.stats.chests=(A.stats.chests||0)+1,A.chests[`${v.worldId}:${v.lvl}`]=!0,Vn("chest"),at(),yt.gift(),Zn("medium"),Lt.emit(g.mesh.position,16765498,40,6,1,4,1,.45),dt(B("chestFound",{n:M}),1800),Bo(10)}v.worldId==="meadow"&&v.lvl<=3&&!v.endless&&g1(i);const h=v.wt;for(const y of v.contents)for(const g of y.obstacles){if(Math.abs(g.z-i.z)>40&&g.type!=="boulder")continue;let M=!1;if(g.type==="bumper"){const T=mt(g.seg,g.z);g.mesh.position.set(T.x+Math.sin(h*g.speed+g.phase)*g.range,T.y+.4,g.z),M=Math.abs(g.mesh.position.x-i.x)<.6+Ye*.85&&Math.abs(g.z-i.z)<.45+Ye*.85&&i.y-Ye<T.y+.8}else if(g.type==="spike")M=Math.hypot(g.x-i.x,g.z-i.z)<.55+Ye*.6&&i.y-Ye<g.y+.75;else if(g.type==="hammer"){const T=Math.sin(h*g.speed+g.phase)*1.15;g.pivot.rotation.z=T,on.set(g.x+Math.sin(T)*g.len,g.y+4.6-Math.cos(T)*g.len,g.z),M=on.distanceTo(i)<Ye+.62}else if(g.type==="boulder"){!g.active&&i.z>g.home&&i.z-g.home<38&&(g.active=!0,g.cur=g.home),g.active&&(g.cur+=g.speed*n*e,g.cur>g.seg.z0+1&&(g.active=!1,g.cur=g.home));const T=mt(g.seg,Math.min(g.cur,g.seg.z0));g.mesh.position.set(g.x,T.y+.85,g.cur),g.mesh.rotation.x+=(g.active?g.speed:0)*n/.85,g.mesh.visible=g.active,M=g.active&&g.mesh.position.distanceTo(i)<Ye+.8}else if(g.type==="saw"){const T=mt(g.seg,g.z),R=T.x+Math.sin(h*g.speed+g.phase)*g.range;g.mesh.position.set(R,T.y,g.z),g.blade.rotation.z-=n*14,M=Math.abs(R-i.x)<.55+Ye*.75&&Math.abs(g.z-i.z)<.15+Ye*.8&&i.y-Ye<T.y+1.05}else if(g.type==="sweeper"){const T=h*g.speed+g.phase;g.bar.rotation.y=T;const R=Math.cos(T),I=-Math.sin(T),U=i.x-g.x,w=i.z-g.z,S=Ln.clamp(U*R+w*I,-g.len,g.len);M=Math.hypot(U-S*R,w-S*I)<Ye*.75+.11&&i.y-Ye<g.y+.48}else if(g.type==="wall")M=Math.abs(g.z-i.z)<.2+Ye*.9&&i.y-Ye<g.y+1.4&&Math.abs(i.x-g.x-g.hole)>.8-Ye*.55;else if(g.type==="popspikes"){const T=(h+g.phase)%g.period<g.period*.45;g.spikes.position.y=Ln.damp(g.spikes.position.y,T?0:-.62,14,n),M=g.spikes.position.y>-.3&&Math.abs(g.z-i.z)<.6+Ye*.6&&Math.abs(i.x-g.x)<g.w/2&&i.y-Ye<g.y+.5}else if(g.type==="crusher"){const T=(h+g.phase)%g.period/g.period,R=T<.45?3.3:T<.53?3.3-(T-.45)/.08*2.8:T<.75?.5:.5+(T-.75)/.25*2.8;T>=.53&&T<.6&&!g.slam&&(g.slam=!0,Math.abs(g.z-i.z)<12&&(yt.crumble(),A.settings.shake&&Math.abs(g.z-i.z)<6&&(v.shake=Math.max(v.shake,.15)))),T<.5&&(g.slam=!1),g.block.position.y=R,g.shadow.material.opacity=.15+(1-(R-.5)/2.8)*.4,M=R<1.5&&Math.abs(i.x-g.x)<.75+Ye*.7&&Math.abs(i.z-g.z)<.65+Ye*.7}else if(g.type==="cannon"){const T=(h+g.phase)%g.period/g.period;if(g.ball.visible=T<.5,g.ball.visible){const R=T/.5,I=g.side*(g.w/2+.6),U=-g.side*(g.w/2+1.2);g.ball.position.set(I+(U-I)*R,.42,0),M=Math.hypot(g.x+g.ball.position.x-i.x,g.z-i.z)<Ye*.8+.32&&i.y-Ye<g.y+.75}}else if(g.type==="portal")!g.used&&Math.hypot(g.x-i.x,g.z-i.z)<1.15&&Math.abs(i.y-Ye-g.y)<1.6&&(g.used=!0,yt.portal(),Zn("light"),Lt.emit(i,11565823,30,5,.6,2,1,.35),i.set(g.ex,g.ey+Ye,g.ez),v.desiredX=g.ex,v.vx=0,v.vy=0,v.onGround=!0,v.lastGroundY=g.ey,v.lastSafe.copy(i),Lt.emit(i,3866544,30,5,.6,2,1,.35)),g.used&&i.z>g.z+3&&(g.used=!1);else if(g.type==="laser"){const T=(h+g.phase)%g.period<g.period*.55;g.beam.visible=T,g.glow.visible=T,M=T&&Math.abs(g.z-i.z)<.3+Ye*.6&&i.y-Ye<g.y+.62&&Math.abs(g.x-i.x)<g.w/2}if(M&&(Uh(),v.mode!=="playing"))return}for(const y of v.contents)for(const g of y.checkpoints)!g.reached&&i.z<g.z&&(g.reached=!0,v.checkpoint.set(g.x,g.y+Ye,g.z),g.flagMat.color.setHex(16765498),g.flagMat.emissive.setHex(16752640),yt.checkpoint(),dt(B("checkpoint")),Lt.emit(on.set(g.x,g.y+2,g.z),4906624,24,4,.8,4,1,.35));for(const y in v.power)v.power[y]=Math.max(0,v.power[y]-n);{const y=Ln.damp(Ce.scale.x,v.power.giant>0?1.55:1,8,n);Ce.scale.setScalar(y)}if(v.invuln=Math.max(0,v.invuln-n),v.endless){for(v.distance=Math.max(v.distance,v.startZ-i.z);v.gen.z>i.z-170;)Nc();for(;v.contents.length>1&&v.contents[0].minZ>i.z+30;)v.contents.shift().dispose()}v.hudTimer-=n,v.hudTimer<=0&&(v.hudTimer=.2,zy(v.power,v.combo>=5?Fc():0),v.endless?By(Math.floor(v.distance)):Oy(Ln.clamp((v.startZ-i.z)/(v.startZ-t.finishZ),0,1))),!v.endless&&i.z<t.finishZ&&l1()}function g1(n){const e=i=>{const s=n.z-i;for(const r of Wi())if(s<=r.z0&&s>=r.z1)return!0;return!1},t=i=>{!v.hints[i]&&!A.hintsSeen?.[i+v.lvl]&&(v.hints[i]=!0,dt(B(i),1800))};!e(v.speedNow*.6)&&e(0)&&t("hintJump");for(const i of v.contents){for(const s of i.obstacles)s.z<n.z&&n.z-s.z<v.speedNow*1.1&&t("hintDodge");for(const s of i.powerups)!s.taken&&s.z<n.z&&n.z-s.z<v.speedNow*1.1&&t("hintPower")}}const ns=new k,cu=new k,_1=new URLSearchParams(location.search).has("bg"),fu={near:[2.7,6.2],normal:[3.3,7.6],far:[4.3,9.8]};function x1(n){const e=Ce.position;if(v.mode==="menu"||v.mode==="loading"){const a=pn*.12;if(_1){ns.set(e.x+Math.sin(a)*15,e.y+8.5,e.z+Math.cos(a)*15-6),Wt.position.lerp(ns,1-Math.pow(.02,n)),Wt.lookAt(e.x,e.y-1.5,e.z-6);return}ns.set(e.x+Math.sin(a)*10,e.y+4.5,e.z+Math.cos(a)*10-4),Wt.position.lerp(ns,1-Math.pow(.02,n)),Wt.lookAt(e.x,e.y+.5,e.z-4);return}if(v.mode==="dying"&&v.deathReason==="fall"){Wt.lookAt(e.x*.5+Wt.position.x*.5,e.y,e.z-3);return}const[t,i]=fu[A.settings.camera]||fu.normal,s=Math.max(e.y,v.lastGroundY+Ye-1);if(ns.set(e.x*.75,s+t,e.z+i),v.mode==="intro"){const a=1-Math.max(0,v.introT)/(v.endless?.9:1.7),o=a*a*(3-2*a);on.set(e.x+6,e.y+13,e.z-18).lerp(ns,o),Wt.position.copy(on)}else Wt.position.lerp(ns,1-Math.pow(5e-4,n));if(cu.set(e.x*.9,(v.mode==="dying"?e.y:s)+.3,e.z-5),Wt.lookAt(cu),v.shake>0){v.shake=Math.max(0,v.shake-n);const a=v.shake*.6;Wt.position.x+=(Math.random()-.5)*a,Wt.position.y+=(Math.random()-.5)*a}const r=v.power.speed>0&&v.mode==="playing"?70:60;Math.abs(Wt.fov-r)>.1&&(Wt.fov=Ln.damp(Wt.fov,r,4,n),Wt.updateProjectionMatrix(),zo())}function zo(){const n=di.domElement.height/(2*Math.tan(Ln.degToRad(Wt.fov/2)));Lt.setScale(n),Un&&Un.setScale(n)}const oa=di.domElement;let en=null;addEventListener("pointerdown",()=>Do(),!0);oa.addEventListener("pointerdown",n=>{if(v.mode==="intro"){Dh();return}if(!(v.mode!=="playing"||A.settings.control!=="drag")){if(en){Rs();return}en={id:n.pointerId,x0:n.clientX,y0:n.clientY,last:n.clientX,t0:performance.now(),moved:!1,jumped:!1},oa.setPointerCapture(n.pointerId)}});oa.addEventListener("pointermove",n=>{!en||n.pointerId!==en.id||(v.desiredX+=(v.reverse?-1:1)*(n.clientX-en.last)*((A.settings.sens||9)/innerWidth),en.last=n.clientX,Math.abs(n.clientX-en.x0)>12&&(en.moved=!0),A.settings.jump!=="button"&&!en.jumped&&en.y0-n.clientY>55&&(en.jumped=!0,Rs()))});const Oh=n=>{!en||n.pointerId!==en.id||(A.settings.jump==="tap"&&!en.moved&&!en.jumped&&performance.now()-en.t0<280&&Rs(),en=null)};oa.addEventListener("pointerup",Oh);oa.addEventListener("pointercancel",Oh);const br=Fo("joystick"),Bh=Fo("stick");let To=null;function zh(n){const e=br.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2;let s=n.clientX-t,r=n.clientY-i;const a=35,o=Math.hypot(s,r)||1;o>a&&(s=s/o*a,r=r/o*a),yr.x=s/a,yr.y=-r/a,Bh.style.transform=`translate(${s}px,${r}px)`}br.addEventListener("pointerdown",n=>{To=n.pointerId,br.setPointerCapture(To),zh(n)});br.addEventListener("pointermove",n=>{n.pointerId===To&&zh(n)});const Gh=()=>{To=null,yr.x=0,yr.y=0,Bh.style.transform="translate(0,0)"};br.addEventListener("pointerup",Gh);br.addEventListener("pointercancel",Gh);Fo("jumpBtn").addEventListener("pointerdown",n=>{n.preventDefault(),Rs()});addEventListener("keydown",n=>{(n.key==="ArrowLeft"||n.key==="a")&&(ri.left=!0),(n.key==="ArrowRight"||n.key==="d")&&(ri.right=!0),(n.key===" "||n.key==="ArrowUp"||n.key==="w")&&Rs(),(n.key==="Escape"||n.key==="p")&&(v.mode==="paused"?Ih():xf())});addEventListener("keyup",n=>{(n.key==="ArrowLeft"||n.key==="a")&&(ri.left=!1),(n.key==="ArrowRight"||n.key==="d")&&(ri.right=!1)});function bf(){ci=Eh(),di.setPixelRatio(Math.min(devicePixelRatio,ci==="high"?2:ci==="medium"?1.5:1));const n=ci==="high"&&A.settings.shadows;di.shadowMap.enabled=n,qi.castShadow=n,Lt.enabled=A.settings.particles,_s.mesh.visible=A.settings.trailFx,di.setSize(innerWidth,innerHeight),zo()}function v1(){v.mode==="menu"&&_f()}let Yn=null;function Mf(){if(Yn)return Yn;const n=new Yu({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setPixelRatio(1),n.setSize(160,160);const e=new Uu,t=new Sn(35,1,.1,20);t.position.set(0,.35,2.4),t.lookAt(0,.05,0),e.add(new zu(16777215,4478310,2.2));const i=new Vu(16777215,2.2);i.position.set(-2,3,3),e.add(i);const s=new _e(new kn(.5,32,24),No("classic")),r=new _e(new wr(.515,.05,8,40),new cn({color:16777215}));r.rotation.x=Math.PI/2,s.add(r);const a=new Pt(new Rt({transparent:!0}));a.scale.set(.78,.39,1),a.position.set(0,.06,.52);const o=new Pt(new Rt({transparent:!0}));o.scale.set(.8,.4,1),o.position.set(0,.02,.56);const l=new Pt(new Rt({transparent:!0}));l.scale.set(.62,.62,1),l.position.set(0,.7,.05);const c=new Pt(new Rt({transparent:!0}));return c.position.set(0,.1,-.1),e.add(s,a,o,l,c),Yn={r:n,sc:e,cam:t,b:s,rg:r,eyes:a,face:o,hat:l,back:c,cfg:null,spin:0},Yn}function kc(n){const e=Mf();if(!e.cfg||e.cfg.ball!==n.ball){const t=e.b.material;e.b.material=No(n.ball),t.dispose(),e.rg.visible=hh(n.ball)}for(const[t,i]of[["eyes",e.eyes],["face",e.face],["hat",e.hat],["back",e.back]])i.visible=!!n[t],n[t]&&(i.material.map=Hr(n[t]),i.material.needsUpdate=!0);n.hat&&!sf(n.hat)?.emojiHat?(e.hat.scale.set(.8,.4,1),e.hat.position.y=.58):(e.hat.scale.set(.62,.62,1),e.hat.position.y=.7),n.back&&Th(e.back,n.back),e.cfg={...n}}const Dl=new Map;function y1(n){if(Dl.has(n))return Dl.get(n);const e=Mf(),t=e.cfg,i=e.b.rotation.clone();kc({ball:n}),e.b.rotation.set(.3,.6,0),e.r.render(e.sc,e.cam);const s=e.r.domElement.toDataURL();return Dl.set(n,s),t&&kc(t),e.b.rotation.copy(i),s}let Hh=!1;function b1(){return Mf().r.domElement}function M1(n){kc(n)}function S1(n){Hh=n}const Js={samples:[]};function w1(n){if(A.settings.quality!=="auto"||A.settings.battery||v.mode!=="playing"){Js.samples=[];return}if(Js.samples.push(n),Js.samples.length<8)return;const e=Js.samples.reduce((i,s)=>i+s,0)/Js.samples.length;Js.samples=[];const t=(A.settings.fps||60)>=60?45:26;e<t&&ci!=="low"&&(A.autoQuality=ci==="high"?"medium":"low",at(),bf())}Wv(()=>Yy());Xv(()=>{xf(),th()},()=>nh());let Ya=0,Il=0,Ka=0;function Vh(){requestAnimationFrame(Vh);const n=e1.getDelta();if(document.hidden)return;const e=A.settings.battery||A.settings.fps===30;if(Ya+=n,e&&Ya<1/31)return;const t=Math.min(Ya,1/20);if(Ya=0,kh(t),di.render(Qt,Wt),Hh&&Yn&&(Yn.spin+=t,Yn.b.rotation.set(.25,Yn.spin*1.2,0),Yn.r.render(Yn.sc,Yn.cam)),Il++,Ka+=t,Ka>=.5){const i=Il/Ka;Gy(Math.round(i)),w1(i),Il=0,Ka=0}}addEventListener("resize",()=>{Wt.aspect=innerWidth/innerHeight,Wt.updateProjectionMatrix(),di.setSize(innerWidth,innerHeight),zo()});const Wh={startLevel:Lh,startEndless:n1,showMenuScene:_f,pauseGame:xf,resumeGame:Ih,continueRun:r1,continueCost:a1,skipLevel:o1,skipIntro:Dh,tutorialDone:t1,applyLook:Ah,applyGraphics:bf,applyAudioSettings:Ev,reloadScene:v1,ballThumb:y1,previewCanvas:b1,previewSet:M1,previewActive:S1,exitApp:qv,state:v,initAudio:Do,sfx:yt,vibrate:Zn,jump:Rs},Xh=new URLSearchParams(location.search).has("bg");Ky(Wh);Xh||(ay(),Jv(),sy());bf();Ah();if(Xh){document.body.classList.add("bgmode");const n=["meadow","candy","beach","sundarbans","space","cherry","ice","volcano","rainbow"];let e=0;v.mode="menu",Eo(n[0],1),setInterval(()=>{e=(e+1)%n.length,v.mode="menu",Eo(n[e],1)},9e3)}else _f();Zy();Vh();window.__game={S:v,API:Wh,save:A,update:kh,loseLife:yf,jump:Rs,groundAt:vf,ball:Ce,ballZ:()=>Ce.position.z,THEMES:Ms,WORLDS:Xt,worldIndex:Tr,GAME:Nn};export{mo as I,Vd as N,tf as W};
